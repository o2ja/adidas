import requests
import json

def test_api():
    base_url = "http://localhost:8000"
    
    print("Testing /health...")
    try:
        r = requests.get(f"{base_url}/health")
        print(f"Status: {r.status_code}, Response: {r.json()}")
    except Exception as e:
        print(f"Error: {e}")

    print("\nTesting /products...")
    try:
        r = requests.get(f"{base_url}/products")
        print(f"Status: {r.status_code}, Found {len(r.json())} products")
    except Exception as e:
        print(f"Error: {e}")

    print("\nTesting /products/1...")
    try:
        r = requests.get(f"{base_url}/products/1")
        print(f"Status: {r.status_code}, Response: {r.json().get('name')}")
    except Exception as e:
        print(f"Error: {e}")

    print("\nTesting /chat...")
    try:
        payload = {"message": "I need running shoes under $150"}
        r = requests.post(f"{base_url}/chat", json=payload, timeout=30)
        print(f"Status: {r.status_code}")
        if r.status_code == 200:
            resp = r.json()
            print(f"Reply: {resp.get('reply')[:100]}...")
            print(f"Products found: {len(resp.get('products_found', []))}")
        else:
            print(f"Response: {r.text}")
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    test_api()
