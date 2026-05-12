import os

files_to_check = [
    "docker-compose.yml",
    "README.md",
    "frontend/package.json",
    "frontend/tailwind.config.ts",
    "frontend/next.config.ts",
    "frontend/.env.local.example",
    "frontend/app/layout.tsx",
    "frontend/app/page.tsx",
    "frontend/app/globals.css",
    "frontend/app/products/page.tsx",
    "frontend/app/products/[id]/page.tsx",
    "frontend/app/style-builder/page.tsx",
    "frontend/components/layout/Header.tsx",
    "frontend/components/layout/Footer.tsx",
    "frontend/components/layout/MobileMenu.tsx",
    "frontend/components/home/HeroBanner.tsx",
    "frontend/components/home/CategoryGrid.tsx",
    "frontend/components/home/TrendingSection.tsx",
    "frontend/components/home/BrandStory.tsx",
    "frontend/components/products/ProductCard.tsx",
    "frontend/components/products/ProductGrid.tsx",
    "frontend/components/products/FilterBar.tsx",
    "frontend/components/products/ColorSwatch.tsx",
    "frontend/components/chatbot/ChatWidget.tsx",
    "frontend/components/chatbot/ChatHeader.tsx",
    "frontend/components/chatbot/ChatMessage.tsx",
    "frontend/components/chatbot/ChatInput.tsx",
    "frontend/components/chatbot/ProductSuggestion.tsx",
    "frontend/components/chatbot/OutfitPreview.tsx",
    "frontend/components/chatbot/QuickActions.tsx",
    "frontend/components/chatbot/TypingIndicator.tsx",
    "frontend/components/chatbot/ErrorBanner.tsx",
    "frontend/store/chatStore.ts",
    "frontend/store/productStore.ts",
    "frontend/lib/api.ts",
    "frontend/lib/types.ts",
    "frontend/lib/constants.ts",
    "frontend/hooks/useChatbot.ts",
    "frontend/hooks/useProducts.ts",
    "backend/main.py",
    "backend/requirements.txt",
    "backend/.env.example",
    "backend/routes/chat.py",
    "backend/routes/products.py",
    "backend/services/ai_assistant.py",
    "backend/services/rag_service.py",
    "backend/services/product_service.py",
    "backend/models/db_models.py",
    "backend/models/schemas.py",
    "backend/db/database.py",
    "backend/db/seed.py",
    "backend/utils/embeddings.py",
    "backend/utils/vector_store.py",
    "scripts/setup.sh"
]

missing_files = []
for file_path in files_to_check:
    full_path = os.path.join("d:\\adidass", file_path.replace("/", os.sep))
    if not os.path.exists(full_path):
        missing_files.append(file_path)

if missing_files:
    print("Missing files:")
    for f in missing_files:
        print(f"- {f}")
else:
    print("All files exist!")
