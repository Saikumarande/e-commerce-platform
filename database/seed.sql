INSERT INTO categories (name) VALUES ('Featured') ON CONFLICT (name) DO NOTHING;
INSERT INTO products (sku, name, description, category_id, brand, price, discount_price, image_url)
SELECT 'SKU-' || n, CASE n WHEN 1 THEN 'Hydra Steel Bottle' WHEN 2 THEN 'Precision Wireless Mouse' WHEN 3 THEN 'Apple Orchard Box' WHEN 4 THEN 'Everyday Canvas Tote' WHEN 5 THEN 'Cedar Desk Organizer' WHEN 6 THEN 'Cloud Knit Cushion' WHEN 7 THEN 'Aero Travel Backpack' WHEN 8 THEN 'Lumen Reading Lamp' WHEN 9 THEN 'Terra Ceramic Mug' ELSE 'Focus Notebook Set' END, 'A thoughtfully selected product from A. Sai Kumar.', c.id, 'Sai Select', 999 + ((n - 1) * 100), CASE WHEN n % 2 = 0 THEN 899 + ((n - 1) * 100) ELSE NULL END, '/assets/product-' || n || '.svg'
FROM generate_series(1, 10) n CROSS JOIN (SELECT id FROM categories WHERE name = 'Featured') c
ON CONFLICT (sku) DO UPDATE SET name=EXCLUDED.name, description=EXCLUDED.description, price=EXCLUDED.price, discount_price=EXCLUDED.discount_price, image_url=EXCLUDED.image_url, updated_at=now();
INSERT INTO inventory (product_id, stock_quantity) SELECT id, 100 FROM products ON CONFLICT (product_id) DO NOTHING;
