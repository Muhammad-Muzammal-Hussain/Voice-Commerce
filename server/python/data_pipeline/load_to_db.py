import os
from pymongo import MongoClient
from dotenv import load_dotenv
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[2]
ENV_FILE = BASE_DIR / "node" / ".env"

load_dotenv(ENV_FILE)

MONGO_URI = os.getenv("MONGO_URI", "mongodb://127.0.0.1:27017/voice-commerce")


def load_products_to_mongo(products):
    client = MongoClient(MONGO_URI)

    db = client.get_default_database()
    collection = db["products"]

    inserted_count = 0
    updated_count = 0

    for product in products:
        result = collection.update_one(
            {"title": product["title"], "brand": product["brand"]},
            {"$set": product},
            upsert=True
        )

        if result.upserted_id is not None:
            inserted_count += 1
        elif result.modified_count > 0:
            updated_count += 1

    client.close()

    return {
        "inserted_count": inserted_count,
        "updated_count": updated_count
    }