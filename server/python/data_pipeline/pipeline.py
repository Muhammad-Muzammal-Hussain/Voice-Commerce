import json
from pathlib import Path
from ingest_products import ingest_products
from transform_products import transform_products
from validate_products import validate_products
from load_to_mongo import load_products_to_mongo

BASE_DIR = Path(__file__).resolve().parent
PROCESSED_DIR = BASE_DIR / "processed"
PROCESSED_DIR.mkdir(exist_ok=True)

CLEAN_FILE = PROCESSED_DIR / "products_clean.json"
INVALID_FILE = PROCESSED_DIR / "invalid_products.json"
REPORT_FILE = PROCESSED_DIR / "pipeline_report.json"


def save_json(path, data):
    with open(path, "w", encoding="utf-8") as file:
        json.dump(data, file, indent=2, ensure_ascii=False)


def run_pipeline():
    raw_products = ingest_products()
    transformed_products = transform_products(raw_products)
    valid_products, invalid_products = validate_products(transformed_products)
    mongo_result = load_products_to_mongo(valid_products)

    save_json(CLEAN_FILE, valid_products)
    save_json(INVALID_FILE, invalid_products)

    report = {
        "total_records": len(raw_products),
        "transformed_records": len(transformed_products),
        "valid_records": len(valid_products),
        "invalid_records": len(invalid_products),
        "inserted_records": mongo_result["inserted_count"],
        "updated_records": mongo_result["updated_count"]
    }

    save_json(REPORT_FILE, report)

    print("Pipeline completed successfully")
    print(json.dumps(report, indent=2))


if __name__ == "__main__":
    run_pipeline()