// Offline catalogue uses USD prices, converted to INR in App.jsx.
const item = (id, title, category, brand, price, rating, stock, description) => ({
  id, title, category, brand, price, rating, stock, description, thumbnail: '',
});

export default [
  item(1, 'Pulse Running Shoes', 'mens-shoes', 'StrideWorks', 59, 4.4, 40, 'Breathable mesh running shoes with a responsive foam midsole for daily training.'),
  item(2, 'Court Classic Sneakers', 'mens-shoes', 'Northline', 49, 4.2, 31, 'Low-top leather sneakers with a cushioned insole and durable rubber outsole.'),
  item(3, 'Trail Ridge Hikers', 'mens-shoes', 'TerraStep', 89, 4.6, 18, 'Water-resistant hiking shoes with reinforced toes and grippy trail traction.'),
  item(4, 'Nova X Smartphone', 'smartphones', 'Novatek', 399, 4.5, 24, '6.5-inch AMOLED smartphone with a 50 MP camera and all-day battery life.'),
  item(5, 'Orbit Pro 5G Phone', 'smartphones', 'Orbit Mobile', 549, 4.7, 16, 'Fast 5G smartphone with a bright display, 256 GB storage and optical image stabilisation.'),
  item(6, 'Core Lite Smartphone', 'smartphones', 'CoreTech', 249, 4.1, 35, 'Lightweight everyday smartphone with a 6.4-inch display and dual-camera system.'),
  item(7, 'AeroBook 14 Laptop', 'laptops', 'Aero Systems', 749, 4.6, 9, 'Portable 14-inch laptop with 16 GB RAM, 512 GB SSD and an 11-hour battery.'),
  item(8, 'Studio Pro 16 Laptop', 'laptops', 'FrameWorks', 1199, 4.8, 7, '16-inch creator laptop with a high-resolution display, 32 GB RAM and fast SSD storage.'),
  item(9, 'Everyday Chromebook 13', 'laptops', 'CloudNine', 329, 4.2, 22, 'Compact 13-inch Chromebook with quick startup and a long-lasting battery.'),
  item(10, 'Metro Leather Tote', 'womens-bags', 'Marlow & Co.', 79, 4.5, 18, 'Structured leather tote with a zip pocket and room for a 13-inch laptop.'),
  item(11, 'Trail Daypack 22L', 'womens-bags', 'Fieldcraft', 52, 4.6, 27, 'Water-resistant 22-litre daypack with padded straps and a separate laptop sleeve.'),
  item(12, 'City Crossbody Bag', 'womens-bags', 'Linden Lane', 45, 4.3, 25, 'Lightweight crossbody bag with an adjustable strap and secure everyday pockets.'),
  item(13, 'Apex Sports Watch', 'mens-watches', 'Apex Gear', 89, 4.7, 15, 'Water-resistant sports watch with heart-rate tracking and a 10-day battery.'),
  item(14, 'Heritage Automatic Watch', 'mens-watches', 'Westmoor', 219, 4.6, 8, 'Classic stainless-steel automatic watch with a scratch-resistant glass face.'),
  item(15, 'Summit Digital Watch', 'mens-watches', 'Summit Works', 65, 4.2, 32, 'Rugged digital watch with an alarm, stopwatch and water-resistant construction.'),
  item(16, 'Aviator Polarized Sunglasses', 'sunglasses', 'ClearSky', 35, 4.4, 52, 'Lightweight aviator sunglasses with polarized UV400 lenses for outdoor comfort.'),
  item(17, 'Wayfarer Classic Sunglasses', 'sunglasses', 'Harbor Optics', 42, 4.5, 38, 'Timeless acetate frames with UV400 lenses and a comfortable everyday fit.'),
  item(18, 'Trail Sport Sunglasses', 'sunglasses', 'Peak Vision', 58, 4.3, 21, 'Secure wraparound sunglasses with polarized lenses for running and cycling.'),
];
