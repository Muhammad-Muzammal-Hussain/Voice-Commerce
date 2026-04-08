ALLOWED_CATEGORIES = {"running", "sneakers", "casual", "uncategorized"}


def validate_products(products):
    valid_products = []
    invalid_products = []
    seen_keys = set()

    for product in products:
        errors = []

        title = product.get("title")
        brand = product.get("brand")
        category = product.get("category")
        price = product.get("price")
        image = product.get("image")
        stock = product.get("stock")

        if not title:
            errors.append("missing_title")

        if not brand:
            errors.append("missing_brand")

        if not category:
            errors.append("missing_category")
        elif category not in ALLOWED_CATEGORIES:
            errors.append("invalid_category")

        if price is None:
            errors.append("invalid_price_format")
        elif price <= 0:
            errors.append("non_positive_price")

        if not image:
            errors.append("missing_image")

        if not isinstance(stock, int) or stock < 0:
            errors.append("invalid_stock")

        unique_key = (title.lower(), brand.lower()) if title and brand else None
        if unique_key:
            if unique_key in seen_keys:
                errors.append("duplicate_product")
            else:
                seen_keys.add(unique_key)

        if errors:
            invalid_products.append({
                "product": product,
                "errors": errors
            })
        else:
            valid_products.append(product)

    return valid_products, invalid_products