INSERT INTO users (id, name, email, mobile, created_at) VALUES
(1, 'Ananya', 'ananya@example.com', '9999999001', NOW()),
(2, 'Rahul', 'rahul@example.com', '9999999002', NOW())
ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO products (id, name, description, price, stock, rating, total_sales, created_at, updated_at) VALUES
(1, 'Handmade Saree', 'Traditional handwoven saree', 2999.00, 30, 4.7, 120, NOW(), NOW()),
(2, 'Wooden Lamp', 'Craft lamp from rosewood', 1499.00, 45, 4.4, 95, NOW(), NOW()),
(3, 'Terracotta Vase', 'Decorative terracotta vase', 899.00, 60, 4.8, 180, NOW(), NOW())
ON DUPLICATE KEY UPDATE name = VALUES(name);
