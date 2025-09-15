-- Seeding initial data for the pharmacy app
-- Insert default store settings
INSERT INTO store_settings (key, value, type, description) VALUES
('store_name', 'PharmaCare Online', 'string', 'Store name displayed on the website'),
('store_description', 'Your trusted online pharmacy providing quality medications and health products.', 'string', 'Store description for SEO'),
('store_email', 'support@pharmacare.com', 'string', 'Primary store contact email'),
('store_phone', '1-800-PHARMA-1', 'string', 'Store contact phone number'),
('currency', 'USD', 'string', 'Default store currency'),
('timezone', 'America/New_York', 'string', 'Store timezone'),
('tax_rate', '0.08', 'number', 'Default tax rate (8%)'),
('enable_reviews', 'true', 'boolean', 'Enable product reviews'),
('enable_wishlist', 'true', 'boolean', 'Enable customer wishlists'),
('enable_guest_checkout', 'true', 'boolean', 'Allow guest checkout'),
('require_prescription_upload', 'true', 'boolean', 'Require prescription upload for Rx products'),
('min_order_amount', '10.00', 'number', 'Minimum order amount'),
('free_shipping_threshold', '50.00', 'number', 'Free shipping threshold'),
('max_order_quantity', '10', 'number', 'Maximum quantity per product per order');

-- Insert default payment methods
INSERT INTO payment_methods (name, type, is_active, supported_currencies) VALUES
('Credit Card', 'credit_card', true, ARRAY['USD', 'CAD']),
('Debit Card', 'debit_card', true, ARRAY['USD', 'CAD']),
('PayPal', 'paypal', true, ARRAY['USD', 'CAD', 'EUR']),
('Cash on Delivery', 'cash_on_delivery', true, ARRAY['USD']);

-- Insert default shipping rules
INSERT INTO shipping_rules (name, regions, shipping_cost, free_shipping_threshold, estimated_days, is_active) VALUES
('Standard Shipping', ARRAY['US', 'CA'], 5.99, 50.00, 5, true),
('Express Shipping', ARRAY['US', 'CA'], 12.99, 100.00, 2, true),
('Overnight Shipping', ARRAY['US'], 24.99, 200.00, 1, true),
('International Shipping', ARRAY['MX', 'UK', 'AU'], 19.99, 100.00, 10, true);

-- Insert sample categories (matching existing mock data)
INSERT INTO categories (id, name, slug, description, image, is_active, sort_order) VALUES
('550e8400-e29b-41d4-a716-446655440001', 'Pain Relief', 'pain-relief', 'Over-the-counter and prescription pain medications', '/pain-relief-medication.jpg', true, 1),
('550e8400-e29b-41d4-a716-446655440002', 'Cold & Flu', 'cold-flu', 'Medications for cold and flu symptoms', '/cold-flu-medicine.jpg', true, 2),
('550e8400-e29b-41d4-a716-446655440003', 'Vitamins & Supplements', 'vitamins-supplements', 'Daily vitamins and nutritional supplements', '/vitamins-supplements.jpg', true, 3),
('550e8400-e29b-41d4-a716-446655440004', 'First Aid', 'first-aid', 'Bandages, antiseptics, and first aid supplies', '/first-aid-supplies.png', true, 4),
('550e8400-e29b-41d4-a716-446655440005', 'Prescription Medications', 'prescription-medications', 'Prescription drugs requiring valid prescription', '/prescription-medication.png', true, 5);

-- Insert sample products (matching existing mock data)
INSERT INTO products (id, name, slug, description, price, discount_price, category_id, brand, sku, stock, min_stock, is_prescription_required, is_digital, weight, status, seo_title, seo_description) VALUES
('550e8400-e29b-41d4-a716-446655440011', 'Ibuprofen 200mg', 'ibuprofen-200mg', 'Fast-acting pain relief for headaches, muscle aches, and fever reduction.', 12.99, 9.99, '550e8400-e29b-41d4-a716-446655440001', 'PharmaCare', 'IBU-200-100', 150, 20, false, false, 0.1, 'active', 'Ibuprofen 200mg - Fast Pain Relief | PharmaCare', 'Effective pain relief with Ibuprofen 200mg tablets. Fast-acting formula for headaches, muscle pain, and fever.'),
('550e8400-e29b-41d4-a716-446655440012', 'Vitamin D3 1000 IU', 'vitamin-d3-1000-iu', 'Essential vitamin D3 supplement for bone health and immune system support.', 24.99, null, '550e8400-e29b-41d4-a716-446655440003', 'HealthPlus', 'VD3-1000-60', 200, 30, false, false, 0.15, 'active', null, null),
('550e8400-e29b-41d4-a716-446655440013', 'Lisinopril 10mg', 'lisinopril-10mg', 'ACE inhibitor for treating high blood pressure and heart failure.', 45.99, null, '550e8400-e29b-41d4-a716-446655440005', 'CardioMed', 'LIS-10-30', 75, 15, true, false, 0.05, 'active', null, null),
('550e8400-e29b-41d4-a716-446655440014', 'Digital Thermometer', 'digital-thermometer', 'Accurate digital thermometer with fever alert and memory function.', 19.99, 15.99, '550e8400-e29b-41d4-a716-446655440004', 'MediTech', 'THERM-DIG-001', 80, 10, false, false, 0.2, 'active', null, null),
('550e8400-e29b-41d4-a716-446655440015', 'Cold & Flu Relief Syrup', 'cold-flu-relief-syrup', 'Multi-symptom relief for cough, congestion, and sore throat.', 16.99, null, '550e8400-e29b-41d4-a716-446655440002', 'CoughCare', 'CF-SYR-250', 120, 25, false, false, 0.3, 'active', null, null);

-- Insert product images
INSERT INTO product_images (product_id, image_url, alt_text, sort_order, is_primary) VALUES
('550e8400-e29b-41d4-a716-446655440011', '/ibuprofen-medication-bottle.jpg', 'Ibuprofen 200mg bottle', 0, true),
('550e8400-e29b-41d4-a716-446655440012', '/vitamin-d3-supplement-bottle.jpg', 'Vitamin D3 supplement bottle', 0, true),
('550e8400-e29b-41d4-a716-446655440013', '/lisinopril-prescription-medication.jpg', 'Lisinopril prescription medication', 0, true),
('550e8400-e29b-41d4-a716-446655440014', '/digital-thermometer-medical-device.jpg', 'Digital thermometer medical device', 0, true),
('550e8400-e29b-41d4-a716-446655440015', '/cold-flu-syrup-medicine-bottle.jpg', 'Cold and flu syrup bottle', 0, true);

-- Insert product tags
INSERT INTO product_tags (product_id, tag) VALUES
('550e8400-e29b-41d4-a716-446655440011', 'pain relief'),
('550e8400-e29b-41d4-a716-446655440011', 'fever reducer'),
('550e8400-e29b-41d4-a716-446655440011', 'anti-inflammatory'),
('550e8400-e29b-41d4-a716-446655440012', 'vitamin d'),
('550e8400-e29b-41d4-a716-446655440012', 'bone health'),
('550e8400-e29b-41d4-a716-446655440012', 'immune support'),
('550e8400-e29b-41d4-a716-446655440013', 'blood pressure'),
('550e8400-e29b-41d4-a716-446655440013', 'heart medication'),
('550e8400-e29b-41d4-a716-446655440013', 'ACE inhibitor'),
('550e8400-e29b-41d4-a716-446655440014', 'thermometer'),
('550e8400-e29b-41d4-a716-446655440014', 'fever'),
('550e8400-e29b-41d4-a716-446655440014', 'medical device'),
('550e8400-e29b-41d4-a716-446655440015', 'cold relief'),
('550e8400-e29b-41d4-a716-446655440015', 'cough syrup'),
('550e8400-e29b-41d4-a716-446655440015', 'flu treatment');

-- Insert sample coupon
INSERT INTO coupons (code, name, description, type, value, minimum_amount, usage_limit, valid_from, valid_to, is_active) VALUES
('WELCOME10', 'Welcome Discount', 'Get 10% off your first order', 'percentage', 10.00, 25.00, 100, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '30 days', true),
('FREESHIP', 'Free Shipping', 'Free shipping on any order', 'free_shipping', 0.00, 0.00, null, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '90 days', true);
