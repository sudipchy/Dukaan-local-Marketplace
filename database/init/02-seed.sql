-- Dukaan demo data — generated from the original marketplace database.
-- Loaded automatically by the postgres docker image (docker-entrypoint-initdb.d).

-- cities
INSERT INTO cities (id, name, province) VALUES
  (1, 'Kathmandu', 'Bagmati'),
  (2, 'Lalitpur', 'Bagmati'),
  (3, 'Bhaktapur', 'Bagmati'),
  (4, 'Pokhara', 'Gandaki'),
  (5, 'Biratnagar', 'Koshi'),
  (6, 'Birgunj', 'Madhesh'),
  (7, 'Dharan', 'Koshi'),
  (8, 'Chitwan', 'Bagmati'),
  (9, 'Butwal', 'Lumbini'),
  (10, 'Nepalgunj', 'Lumbini'),
  (11, 'Dhangadhi', 'Sudurpashchim'),
  (12, 'Hetauda', 'Bagmati');

-- categories
INSERT INTO categories (id, name, slug) VALUES
  (1, 'Mobiles & Tablets', 'mobiles-tablets'),
  (2, 'Electronics', 'electronics'),
  (3, 'Fashion', 'fashion'),
  (4, 'Home & Kitchen', 'home-kitchen'),
  (5, 'Appliances', 'appliances'),
  (6, 'Beauty & Health', 'beauty-health'),
  (7, 'Sports', 'sports'),
  (8, 'Books', 'books'),
  (9, 'Grocery', 'grocery');

-- users (demo passwords: admin123 / demo123)
INSERT INTO users (id, name, email, phone, password_hash, role) VALUES
  (1, 'Dukaan Admin', 'admin@dukaan.com.np', '9801000000', 'd3595e7462d91a026d1162db0c3780e4:8131604b6c38823080e60d0d0d68f87c539e01aa96104ca78d20fa4aa35001628c78a42d63bbe72b440e7a6688e6d59427fd7509af3116e0355fbdb08f471863', 'admin'),
  (2, 'Sita Karki', 'sita@example.com', '9841234567', 'b8cf58d33a94a6ac4a295bf1ba4f6c2d:39e859f9d8a791441fc721093e2efa397e8ea30d0f8ceb71444685148f95651c095f0d6a70a010d01352ed4b2a76704ff95a19778183c8218e5befa595e06a78', 'customer');

-- vendors
INSERT INTO vendors (id, shop_name, slug, description, phone, city_id, logo_url) VALUES
  (1, 'Himalayan Mobile Center', 'himalayan-mobile-center', 'Kathmandu’s trusted mobile shop since 2012. Genuine phones, tablets and accessories with warranty.', '+977-9801111222', 1, NULL),
  (2, 'Pokhara Fashion House', 'pokhara-fashion-house', 'Latest fashion trends, traditional wear and pashmina by Fewa Lake. Delivery across Pokhara valley.', '+977-9853333444', 4, NULL),
  (3, 'Everest Electronics', 'everest-electronics', 'Audio, wearables and smart gadgets. Authorized reseller for leading brands.', '+977-9815555666', 2, NULL),
  (4, 'Dhangadhi Bazaar Store', 'dhangadhi-bazaar-store', 'Complete home & grocery store in far-west Nepal.', '+977-9947777888', 11, NULL),
  (5, 'Butwal Home & Kitchen', 'butwal-home-kitchen', 'Kitchen appliances, cookware and daily grocery essentials.', '+977-9859999000', 9, NULL),
  (6, 'Chitwan Sports & Books', 'chitwan-sports-books', 'Sports equipment and books for schools and colleges.', '+977-9856666777', 8, NULL);

-- products (is_active=false = hidden/sold out, visible in the admin list)
INSERT INTO products (id, vendor_id, category_id, name, slug, description, price, compare_price, stock, images, is_featured, is_active, views, likes, created_at) VALUES
  (1, 1, 1, 'Samsung Galaxy A15 (8GB/128GB)', 'samsung-galaxy-a15-8gb128gb-bpxt', 'Brand new Samsung Galaxy A15 with official 1-year warranty. Super AMOLED display, 50MP triple camera, 5000mAh battery. Sealed box with all accessories.', 31999, 28499, 15, ARRAY['/storage/products/samsung-galaxy-a15-8gb128gb-bpxt-1.jpg','/storage/products/samsung-galaxy-a15-8gb128gb-bpxt-2.jpg']::text[], true, true, 233, 9, now() - interval '108 days'),
  (2, 1, 1, 'Xiaomi Redmi Note 13 (6GB/128GB)', 'xiaomi-redmi-note-13-6gb128gb-mtbt', 'Redmi Note 13 with 120Hz AMOLED display and 108MP camera. Global version, 1-year Xiaomi Nepal warranty.', 27999, 25999, 22, ARRAY['/storage/products/xiaomi-redmi-note-13-6gb128gb-mtbt-1.png','/storage/products/xiaomi-redmi-note-13-6gb128gb-mtbt-2.jpg']::text[], false, true, 327, 7, now() - interval '115 days'),
  (3, 1, 2, 'Sony WH-CH720N Wireless Headphones', 'sony-wh-ch720n-wireless-headphones-uqvr', 'Noise cancelling over-ear wireless headphones with 35-hour battery. Genuine Sony Nepal stock.', 14999, NULL, 8, ARRAY['/storage/products/sony-wh-ch720n-wireless-headphones-uqvr-1.jpg','/storage/products/sony-wh-ch720n-wireless-headphones-uqvr-2.jpg']::text[], true, true, 836, 22, now() - interval '114 days'),
  (4, 1, 2, 'Anker PowerCore 20000mAh Power Bank', 'anker-powercore-20000mah-power-bank-631y', 'High-capacity 20000mAh power bank with dual USB output and fast charging. Perfect for load-shedding season.', 4599, 3999, 30, ARRAY['/storage/products/anker-powercore-20000mah-power-bank-631y-1.png','/storage/products/anker-powercore-20000mah-power-bank-631y-2.jpg']::text[], false, true, 136, 35, now() - interval '75 days'),
  (5, 1, 2, 'Samsung Galaxy Fit3 Fitness Band', 'samsung-galaxy-fit3-fitness-band-uton', 'Lightweight fitness tracker with AMOLED screen, sleep tracking and 13-day battery life.', 6499, NULL, 12, ARRAY['/storage/products/samsung-galaxy-fit3-fitness-band-uton-1.jpg','/storage/products/samsung-galaxy-fit3-fitness-band-uton-2.jpg']::text[], false, true, 428, 36, now() - interval '17 days'),
  (6, 3, 1, 'Redmi 13C (4GB/128GB)', 'redmi-13c-4gb128gb-jwz8', 'Budget-friendly Redmi 13C with 50MP camera and 90Hz display. Official warranty.', 17999, 16499, 18, ARRAY['/storage/products/redmi-13c-4gb128gb-jwz8-1.jpg','/storage/products/redmi-13c-4gb128gb-jwz8-2.jpg']::text[], false, false, 561, 37, now() - interval '11 days'),
  (7, 3, 2, 'boAt Rockerz 450 Bluetooth Headphones', 'boat-rockerz-450-bluetooth-headphones-v0c9', 'Extra bass wireless headphones with 15-hour playback and cushioned ear cups.', 5499, 4299, 25, ARRAY['/storage/products/boat-rockerz-450-bluetooth-headphones-v0c9-1.jpg','/storage/products/boat-rockerz-450-bluetooth-headphones-v0c9-2.jpg']::text[], false, false, 469, 34, now() - interval '88 days'),
  (8, 3, 2, 'Xiaomi Smart Band 8', 'xiaomi-smart-band-8-t93u', 'Xiaomi Smart Band 8 with 150+ sports modes and 16-day battery. Full touch AMOLED display.', 3999, NULL, 20, ARRAY['/storage/products/xiaomi-smart-band-8-t93u-1.jpg','/storage/products/xiaomi-smart-band-8-t93u-2.jpg']::text[], true, false, 886, 36, now() - interval '74 days'),
  (9, 3, 2, 'Baseus 65W GaN Fast Charger', 'baseus-65w-gan-fast-charger-354g', 'Compact 65W GaN charger with dual USB-C ports. Charges phones, tablets and laptops.', 3499, NULL, 35, ARRAY['/storage/products/baseus-65w-gan-fast-charger-354g-1.jpg','/storage/products/baseus-65w-gan-fast-charger-354g-2.jpeg']::text[], false, false, 482, 23, now() - interval '112 days'),
  (10, 2, 3, 'Men''s Navy Cotton Casual Shirt', 'mens-navy-cotton-casual-shirt-39uv', 'Premium 100% cotton casual shirt. Slim fit, full sleeve. Sizes M-XXL available at the shop.', 2499, 1799, 40, ARRAY['/storage/products/mens-navy-cotton-casual-shirt-39uv-1.png','/storage/products/mens-navy-cotton-casual-shirt-39uv-2.jpg']::text[], false, false, 943, 17, now() - interval '6 days'),
  (11, 2, 3, 'Designer Kurta (Women, Rayon)', 'designer-kurta-women-rayon-7c68', 'Elegant printed rayon kurta, perfect for festivals and casual wear. Multiple colors in stock.', 3299, 2699, 15, ARRAY['/storage/products/designer-kurta-women-rayon-7c68-1.jpg','/storage/products/designer-kurta-women-rayon-7c68-2.jpg']::text[], true, false, 558, 15, now() - interval '16 days'),
  (12, 2, 3, 'Trekking Shoes (Waterproof)', 'trekking-shoes-waterproof-c6jm', 'Durable waterproof trekking shoes ideal for Annapurna and Everest trails. Sizes 39-45.', 5599, 4799, 20, ARRAY['/storage/products/trekking-shoes-waterproof-c6jm-1.jpg','/storage/products/trekking-shoes-waterproof-c6jm-2.jpg']::text[], false, false, 731, 12, now() - interval '101 days'),
  (13, 2, 3, 'Pure Pashmina Shawl (Hand-woven)', 'pure-pashmina-shawl-hand-woven-nlh1', 'Authentic Nepali hand-woven pashmina shawl. Soft, warm and perfect for gifting.', 4500, 3600, 10, ARRAY['/storage/products/pure-pashmina-shawl-hand-woven-nlh1-1.jpg','/storage/products/pure-pashmina-shawl-hand-woven-nlh1-2.jpg']::text[], true, false, 871, 17, now() - interval '113 days'),
  (14, 2, 3, 'Winter Padded Jacket', 'winter-padded-jacket-dn1u', 'Warm padded winter jacket with hood. Water resistant outer shell, sizes S-XXL.', 6999, 5499, 14, ARRAY['/storage/products/winter-padded-jacket-dn1u-1.jpg','/storage/products/winter-padded-jacket-dn1u-2.jpg']::text[], false, false, 762, 44, now() - interval '35 days'),
  (15, 2, 3, 'Laptop Backpack (Water Resistant)', 'laptop-backpack-water-resistant-uktg', 'Spacious 30L laptop backpack with USB charging port and anti-theft pocket.', 2999, 2299, 30, ARRAY['/storage/products/laptop-backpack-water-resistant-uktg-1.jpg','/storage/products/laptop-backpack-water-resistant-uktg-2.jpg']::text[], false, false, 539, 31, now() - interval '26 days'),
  (16, 2, 6, 'Himalayan Herbals Face Cream', 'himalayan-herbals-face-cream-j2fm', 'Natural herbal face cream with Nepali herbs. Suitable for all skin types.', 850, NULL, 50, ARRAY['/storage/products/himalayan-herbals-face-cream-j2fm-1.jpg','/storage/products/himalayan-herbals-face-cream-j2fm-2.jpg']::text[], false, false, 751, 37, now() - interval '57 days'),
  (17, 5, 5, 'Electric Rice Cooker 2.8L', 'electric-rice-cooker-28l-omvm', '2.8L electric rice cooker with keep-warm function. 1-year warranty.', 3299, 2899, 12, ARRAY['/storage/products/electric-rice-cooker-28l-omvm-1.jpg','/storage/products/electric-rice-cooker-28l-omvm-2.jpg']::text[], false, true, 632, 6, now() - interval '67 days'),
  (18, 5, 4, 'Stainless Steel Pressure Cooker 5L', 'stainless-steel-pressure-cooker-5l-95f0', 'Heavy-bottom 5L stainless steel pressure cooker. ISI marked.', 4199, NULL, 9, ARRAY['/storage/products/stainless-steel-pressure-cooker-5l-95f0-1.jpg','/storage/products/stainless-steel-pressure-cooker-5l-95f0-2.png']::text[], false, true, 431, 8, now() - interval '66 days'),
  (19, 5, 5, 'Mixer Grinder 750W', 'mixer-grinder-750w-ajau', '750W mixer grinder with 3 jars. Ideal for Nepali kitchen.', 5499, 4899, 7, ARRAY['/storage/products/mixer-grinder-750w-ajau-1.jpg','/storage/products/mixer-grinder-750w-ajau-2.jpg']::text[], false, true, 442, 22, now() - interval '32 days'),
  (20, 5, 9, 'Basmati Rice 5kg (Premium)', 'basmati-rice-5kg-premium-c90z', 'Premium long-grain basmati rice, 5kg packed.', 1099, NULL, 60, ARRAY['/storage/products/basmati-rice-5kg-premium-c90z-1.jpg','/storage/products/basmati-rice-5kg-premium-c90z-2.jpg']::text[], false, true, 577, 39, now() - interval '115 days'),
  (21, 5, 9, 'Ilam Orthodox Tea 500g', 'ilam-orthodox-tea-500g-m1k6', 'Fresh Ilam orthodox tea leaves, hand-picked. 500g sealed pack.', 649, NULL, 45, ARRAY['/storage/products/ilam-orthodox-tea-500g-m1k6-1.jpg','/storage/products/ilam-orthodox-tea-500g-m1k6-2.jpg']::text[], false, true, 661, 33, now() - interval '56 days'),
  (22, 6, 7, 'Kashmir Willow Cricket Bat', 'kashmir-willow-cricket-bat-f5xi', 'Kashmir willow cricket bat, full size. Ideal for tape-ball and leather ball cricket.', 4500, 3899, 11, ARRAY['/storage/products/kashmir-willow-cricket-bat-f5xi-1.webp','/storage/products/kashmir-willow-cricket-bat-f5xi-2.jpg']::text[], true, true, 309, 37, now() - interval '120 days'),
  (23, 6, 7, 'Football (Size 5, Match Ball)', 'football-size-5-match-ball-bhjk', 'Hand-stitched size 5 match football. Good grip, water resistant.', 1899, 1599, 16, ARRAY['/storage/products/football-size-5-match-ball-bhjk-1.jpg','/storage/products/football-size-5-match-ball-bhjk-2.jpg']::text[], false, true, 497, 32, now() - interval '12 days'),
  (24, 6, 8, 'Seto Dharti (Nepali Novel)', 'seto-dharti-nepali-novel-yryc', 'Award-winning Nepali novel by Amar Neupane. Ratna Pustak Bhandar edition.', 550, NULL, 25, ARRAY['/storage/products/seto-dharti-nepali-novel-yryc-1.jpg','/storage/products/seto-dharti-nepali-novel-yryc-2.jpg']::text[], false, true, 600, 10, now() - interval '26 days'),
  (25, 6, 8, 'Karnali Blues (Nepali Novel)', 'karnali-blues-nepali-novel-u9vi', 'Bestselling Nepali novel by Buddhisagar. Original edition.', 595, NULL, 20, ARRAY['/storage/products/karnali-blues-nepali-novel-u9vi-1.jpeg','/storage/products/karnali-blues-nepali-novel-u9vi-2.jpg']::text[], false, true, 345, 39, now() - interval '53 days'),
  (26, 1, 1, 'iPhone 12 (64GB, Used)', 'iphone-12-64gb-used-tu4g', 'Well-maintained used iPhone 12 with 87% battery health. Box and charger included.', 54999, 49999, 4, ARRAY['/storage/products/iphone-12-64gb-used-tu4g-1.jpg','/storage/products/iphone-12-64gb-used-tu4g-2.jpg']::text[], false, true, 3, 0, now() - interval '5 days');

-- reviews
INSERT INTO reviews (product_id, author_name, rating, comment, created_at) VALUES
  (3, 'Gita Karki', 5, 'Reserved online and got delivery next morning. Product was sealed with official warranty. Highly recommended shop in New Road!', now() - interval '25 days'),
  (1, 'Rita Basnet', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '17 days'),
  (1, 'Nabin Joshi', 5, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '60 days'),
  (1, 'Suman Shrestha', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '51 days'),
  (2, 'Deepak Gurung', 5, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '51 days'),
  (2, 'Kabita Rai', 5, 'Quality is exactly as shown in the photos. Delivery to Baneshwor took two days.', now() - interval '30 days'),
  (2, 'Rita Basnet', 5, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '19 days'),
  (3, 'Deepak Gurung', 5, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '28 days'),
  (3, 'Suman Shrestha', 3, 'Good value for money. Cash on delivery made it easy to trust the shop.', now() - interval '45 days'),
  (3, 'Suman Shrestha', 4, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '47 days'),
  (4, 'Rita Basnet', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '51 days'),
  (4, 'Kabita Rai', 4, 'Works perfectly, packaging was solid. Would order from this dukaan again.', now() - interval '36 days'),
  (5, 'Suman Shrestha', 4, 'Quality is exactly as shown in the photos. Delivery to Baneshwor took two days.', now() - interval '43 days'),
  (6, 'Kabita Rai', 5, 'Works perfectly, packaging was solid. Would order from this dukaan again.', now() - interval '46 days'),
  (7, 'Deepak Gurung', 4, 'Quality is exactly as shown in the photos. Delivery to Baneshwor took two days.', now() - interval '32 days'),
  (7, 'Mina Thapa', 4, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '10 days'),
  (8, 'Kabita Rai', 5, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '13 days'),
  (9, 'Mina Thapa', 3, 'Works perfectly, packaging was solid. Would order from this dukaan again.', now() - interval '19 days'),
  (9, 'Deepak Gurung', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '14 days'),
  (10, 'Rita Basnet', 5, 'Works perfectly, packaging was solid. Would order from this dukaan again.', now() - interval '4 days'),
  (11, 'Suman Shrestha', 5, 'Good value for money. Cash on delivery made it easy to trust the shop.', now() - interval '38 days'),
  (12, 'Kabita Rai', 4, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '48 days'),
  (12, 'Nabin Joshi', 4, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '35 days'),
  (13, 'Nabin Joshi', 5, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '4 days'),
  (13, 'Mina Thapa', 5, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '48 days'),
  (13, 'Mina Thapa', 5, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '21 days'),
  (14, 'Kabita Rai', 4, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '4 days'),
  (14, 'Mina Thapa', 3, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '4 days'),
  (15, 'Nabin Joshi', 5, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '38 days'),
  (15, 'Rita Basnet', 4, 'Good value for money. Cash on delivery made it easy to trust the shop.', now() - interval '31 days'),
  (15, 'Nabin Joshi', 5, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '33 days'),
  (16, 'Mina Thapa', 4, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '59 days'),
  (16, 'Mina Thapa', 4, 'Good value for money. Cash on delivery made it easy to trust the shop.', now() - interval '55 days'),
  (16, 'Mina Thapa', 4, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '34 days'),
  (17, 'Suman Shrestha', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '11 days'),
  (17, 'Deepak Gurung', 3, 'Works perfectly, packaging was solid. Would order from this dukaan again.', now() - interval '4 days'),
  (18, 'Deepak Gurung', 4, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '33 days'),
  (18, 'Kabita Rai', 4, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '6 days'),
  (18, 'Suman Shrestha', 3, 'Good value for money. Cash on delivery made it easy to trust the shop.', now() - interval '55 days'),
  (19, 'Rita Basnet', 5, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '12 days'),
  (20, 'Suman Shrestha', 4, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '5 days'),
  (20, 'Rita Basnet', 4, 'Good value for money. Cash on delivery made it easy to trust the shop.', now() - interval '39 days'),
  (20, 'Deepak Gurung', 4, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '5 days'),
  (21, 'Deepak Gurung', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '44 days'),
  (21, 'Mina Thapa', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '56 days'),
  (22, 'Nabin Joshi', 4, 'Quality is exactly as shown in the photos. Delivery to Baneshwor took two days.', now() - interval '16 days'),
  (22, 'Nabin Joshi', 4, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '26 days'),
  (22, 'Kabita Rai', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '8 days'),
  (23, 'Nabin Joshi', 3, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '57 days'),
  (23, 'Deepak Gurung', 5, 'Satisfied with the purchase, though delivery was one day late.', now() - interval '37 days'),
  (23, 'Nabin Joshi', 3, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '16 days'),
  (24, 'Suman Shrestha', 4, 'Bahal good product, worth the price. Shop owner was friendly on the phone.', now() - interval '38 days'),
  (25, 'Deepak Gurung', 5, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '39 days'),
  (25, 'Nabin Joshi', 4, 'Quality is exactly as shown in the photos. Delivery to Baneshwor took two days.', now() - interval '3 days'),
  (25, 'Rita Basnet', 4, 'Works perfectly, packaging was solid. Would order from this dukaan again.', now() - interval '40 days'),
  (26, 'Rita Basnet', 5, 'Exactly what I was looking for. Seller called to confirm the order quickly.', now() - interval '6 days');

-- demo orders
INSERT INTO orders (code, customer_name, phone, address, city_id, total, status, created_at) VALUES ('DK-1000', 'Aarav Shrestha', '9881498611', 'Lakeside, near main road', 3, 29998, 'delivered', now() - interval '5 days');
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 3, 2, 14999 FROM orders WHERE code = 'DK-1000';
INSERT INTO orders (code, customer_name, phone, address, city_id, total, status, created_at) VALUES ('DK-1001', 'Bibek Tamang', '9863551839', 'Zero KM, near main road', 11, 39396, 'delivered', now() - interval '20 days');
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 6, 2, 16499 FROM orders WHERE code = 'DK-1001';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 9, 1, 3499 FROM orders WHERE code = 'DK-1001';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 17, 1, 2899 FROM orders WHERE code = 'DK-1001';
INSERT INTO orders (code, customer_name, phone, address, city_id, total, status, created_at) VALUES ('DK-1002', 'Anisha Gurung', '9818593410', 'Kalimati, near main road', 1, 5198, 'confirmed', now() - interval '15 days');
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 17, 1, 2899 FROM orders WHERE code = 'DK-1002';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 15, 1, 2299 FROM orders WHERE code = 'DK-1002';
INSERT INTO orders (code, customer_name, phone, address, city_id, total, status, created_at) VALUES ('DK-1003', 'Ramesh Adhikari', '9854349361', 'Baneshwor, near main road', 9, 47497, 'confirmed', now() - interval '3 days');
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 8, 1, 3999 FROM orders WHERE code = 'DK-1003';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 1, 1, 28499 FROM orders WHERE code = 'DK-1003';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 3, 1, 14999 FROM orders WHERE code = 'DK-1003';
INSERT INTO orders (code, customer_name, phone, address, city_id, total, status, created_at) VALUES ('DK-1004', 'Puja Maharjan', '9887337818', 'Pulchowk, near main road', 4, 4749, 'delivered', now() - interval '37 days');
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 22, 1, 3899 FROM orders WHERE code = 'DK-1004';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 16, 1, 850 FROM orders WHERE code = 'DK-1004';
INSERT INTO orders (code, customer_name, phone, address, city_id, total, status, created_at) VALUES ('DK-1005', 'Niraj Thapa', '9866851760', 'Pulchowk, near main road', 8, 12297, 'pending', now() - interval '23 days');
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 7, 1, 4299 FROM orders WHERE code = 'DK-1005';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 4, 2, 3999 FROM orders WHERE code = 'DK-1005';
INSERT INTO orders (code, customer_name, phone, address, city_id, total, status, created_at) VALUES ('DK-1006', 'Kiran Bhandari', '9835714784', 'Lakeside, near main road', 9, 35295, 'delivered', now() - interval '16 days');
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 21, 2, 649 FROM orders WHERE code = 'DK-1006';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 4, 2, 3999 FROM orders WHERE code = 'DK-1006';
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 2, 1, 25999 FROM orders WHERE code = 'DK-1006';
INSERT INTO orders (code, customer_name, phone, address, city_id, total, status, created_at) VALUES ('DK-1007', 'Maya Lama', '9872092888', 'Lakeside, near main road', 2, 5499, 'delivered', now() - interval '18 days');
INSERT INTO order_items (order_id, product_id, qty, price) SELECT id, 14, 1, 5499 FROM orders WHERE code = 'DK-1007';

-- settings
INSERT INTO settings (key, value) VALUES ('tagline', 'Explore Plus') ON CONFLICT (key) DO NOTHING;
INSERT INTO settings (key, value) VALUES ('currency', 'NPR') ON CONFLICT (key) DO NOTHING;
INSERT INTO settings (key, value) VALUES ('contactEmail', 'support@dukaan.com.np') ON CONFLICT (key) DO NOTHING;
INSERT INTO settings (key, value) VALUES ('contactPhone', '+977-1-5970000') ON CONFLICT (key) DO NOTHING;
INSERT INTO settings (key, value) VALUES ('address', 'Durbarmarg, Kathmandu 44600, Nepal') ON CONFLICT (key) DO NOTHING;
INSERT INTO settings (key, value) VALUES ('shopName', 'Dukaan') ON CONFLICT (key) DO NOTHING;

-- fix id sequences after explicit-id inserts
SELECT setval(pg_get_serial_sequence('cities', 'id'), COALESCE((SELECT MAX(id) FROM cities), 1));
SELECT setval(pg_get_serial_sequence('categories', 'id'), COALESCE((SELECT MAX(id) FROM categories), 1));
SELECT setval(pg_get_serial_sequence('users', 'id'), COALESCE((SELECT MAX(id) FROM users), 1));
SELECT setval(pg_get_serial_sequence('vendors', 'id'), COALESCE((SELECT MAX(id) FROM vendors), 1));
SELECT setval(pg_get_serial_sequence('products', 'id'), COALESCE((SELECT MAX(id) FROM products), 1));
SELECT setval(pg_get_serial_sequence('reviews', 'id'), COALESCE((SELECT MAX(id) FROM reviews), 1));
SELECT setval(pg_get_serial_sequence('orders', 'id'), COALESCE((SELECT MAX(id) FROM orders), 1));
