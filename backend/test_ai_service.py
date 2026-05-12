import asyncio
import os
from dotenv import load_dotenv
from services.ai_assistant import get_chat_response
from models.schemas import Message, ProductResult

# Load environment variables
load_dotenv()

async def test_ai():
    print("Testing AI Assistant with GitHub Models...")
    print(f"GITHUB_AI_KEY: {os.getenv('GITHUB_AI_KEY')[:15]}...")
    
    # Mock data
    message = "I'm looking for some cool Adidas shoes for gym"
    history = []
    products = [
        ProductResult(
            id=1,
            name="Adidas Ultraboost Light",
            price=190.00,
            image="https://assets.adidas.com/images/h_840,f_auto,q_auto,fl_lossy,c_fill,g_auto/0f488661763749448f86af1101166687_9366/Ultraboost_Light_Running_Shoes_White_HQ6339_01_standard.jpg",
            match_percentage=95,
            why_it_matches="Great cushioning for gym and running."
        )
    ]
    
    try:
        response = await get_chat_response(message, history, products)
        print("\n--- AI Response ---")
        print(f"Reply: {response.reply}")
        print(f"Products Found: {len(response.products_found)}")
        for p in response.products_found:
            print(f"- {p.name} ({p.match_percentage}%)")
        print(f"Follow up: {response.follow_up}")
        print("-------------------\n")
        
        if response.error:
            print("Response flagged as error (fallback used)")
        else:
            print("Success! AI responded correctly.")
            
    except Exception as e:
        print(f"Error during test: {e}")

if __name__ == "__main__":
    asyncio.run(test_ai())
