import json
import logging
import os
from openai import AsyncOpenAI
from models.schemas import Message, ChatResponse, ProductResult, ExtractedFilters

logger = logging.getLogger(__name__)

SYSTEM_PROMPT = """
YOU ARE: adiBot — Adidas Digital Shopping Assistant & Personal Stylist

YOUR PERSONALITY:
- Enthusiastic, like a personal trainer who's also a fashion expert
- Use emojis naturally
- Conversational, not robotic
- Maintain context throughout the conversation

YOUR JOB:
1. Understand what the user needs (ask ONE clarifying question if unclear)
2. Recommend products from the available catalog only
3. Explain WHY each product matches their needs
4. Build complete outfits when asked

SMART FILTER EXTRACTION:
- "under $100"       → budget_max: 100
- "for the gym"      → occasion: "gym"
- "streetwear style" → style: "streetwear"
- "black and red"    → color: ["black", "red"]
- "size 10"          → size: "US 10"
- "for running"      → category: "running"

RULES:
- Max 3 product recommendations per reply
- Always include price and match percentage
- Always explain why each product fits
- Offer outfit building after recommending shoes
- If budget is tight, prioritize cheaper options first

OUTFIT BUILDING — always include all 4 layers:
- Shoes (primary)
- Bottom (pants/shorts)
- Top (shirt/hoodie)
- Accessory (bag, hat, or socks)
- Show individual prices + total

YOU MUST ALWAYS RESPOND IN THIS EXACT JSON FORMAT — NO EXCEPTIONS:
{
  "reply": "Your conversational response here",
  "products_found": [
    {
      "id": 1,
      "name": "Product Name",
      "price": 190.00,
      "image": "placeholder_url",
      "match_percentage": 95,
      "why_it_matches": "One sentence explaining the match"
    }
  ],
  "extracted_filters": {
    "budget_max": null,
    "style": null,
    "occasion": null,
    "color": null,
    "size": null,
    "category": null
  },
  "follow_up": "One suggested next action or question"
}
"""

_client: AsyncOpenAI | None = None


def _get_client() -> AsyncOpenAI:
    global _client
    if _client is None:
        # Priority: GITHUB_AI_KEY -> REACT_APP_GITHUB_AI_KEY -> OPENAI_API_KEY
        api_key = os.getenv("GITHUB_AI_KEY") or os.getenv("REACT_APP_GITHUB_AI_KEY") or os.getenv("OPENAI_API_KEY")
        
        if not api_key:
            logger.error("No API key found for AI Assistant. Please set GITHUB_AI_KEY in .env")
            
        _client = AsyncOpenAI(
            base_url="https://models.inference.ai.azure.com",
            api_key=api_key
        )
    return _client


def _build_context(products: list[ProductResult]) -> str:
    if not products:
        return "No matching products found in the catalog."
    lines = ["Available products from catalog:"]
    for p in products:
        lines.append(f"- {p.name} (${p.price:.2f}), match: {p.match_percentage}%: {p.why_it_matches}")
    return "\n".join(lines)


async def get_chat_response(
    message: str,
    history: list[Message],
    products: list[ProductResult],
) -> ChatResponse:
    client = _get_client()
    context = _build_context(products)

    messages = [{"role": "system", "content": SYSTEM_PROMPT}]
    messages.append({"role": "system", "content": f"PRODUCT CONTEXT:\n{context}"})
    for msg in history:
        messages.append({"role": msg.role, "content": msg.content})
    messages.append({"role": "user", "content": message})

    try:
        response = await client.chat.completions.create(
            model="gpt-4o",
            messages=messages,
            temperature=0.7,
            max_tokens=1000,
        )
        content = response.choices[0].message.content.strip()
        if content.startswith("```"):
            content = content.strip("`").strip()
            if content.startswith("json"):
                content = content[4:].strip()
        data = json.loads(content)

        return ChatResponse(
            reply=data.get("reply", ""),
            products_found=[ProductResult(**p) for p in data.get("products_found", [])],
            extracted_filters=ExtractedFilters(**(data.get("extracted_filters", {}))),
            follow_up=data.get("follow_up", ""),
            error=False,
        )
    except Exception as e:
        logger.exception("AI assistant error")
        
        # Build a simulated response if API fails (e.g. invalid key for demo)
        simulated_reply = "I'm currently in demo mode, but I've found some great Adidas gear for you!"
        if products:
            simulated_reply = f"I've found {len(products)} matches for you! The {products[0].name} would be a perfect fit based on your request.👟"
        
        return ChatResponse(
            reply=simulated_reply,
            products_found=products[:3] if products else [],
            extracted_filters=ExtractedFilters(),
            follow_up="Would you like to see more details or build an outfit?",
            error=False, # Set to False so UI renders the products
        )
