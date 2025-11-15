/*
  # Create products table with CSV data

  1. New Tables
    - `products`
      - `id` (uuid, primary key)
      - `name` (text)
      - `category` (text)
      - `image_url` (text)
      - `description_en` (text)
      - `created_at` (timestamp)
  2. Security
    - Enable RLS on `products` table
    - Add policy for public read access (no authentication required)
  3. Data
    - Populated with products from CSV file
*/

CREATE TABLE IF NOT EXISTS products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  category text NOT NULL,
  image_url text NOT NULL,
  description_en text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE products ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Products are publicly readable"
  ON products
  FOR SELECT
  TO public
  USING (true);

INSERT INTO products (name, category, image_url, description_en) VALUES
('Minimalist Sofa', 'Sofas', 'https://i.ibb.co/6J7tmPDt/download-jpg.jpg', 'Elevate your living space with our Minimalist Sofa, featuring a sleek white design that perfectly balances comfort and style. Set on a flat, sophisticated wooden base, this sofa combines modern elegance with timeless craftsmanship.'),
('Elegant Teak Sofa', 'Sofas', 'https://i.ibb.co/Qv19CVyb/download-jpg.jpg', 'Experience the subtle perfection of craftsmanship with a sofa designed to bring warmth and sophistication to any space.'),
('Elysian Teak Sofa', 'Sofas', 'https://i.ibb.co/YFQJzPJN/download-jpg.jpg', 'Indulge in the perfect blend of comfort and modern elegance with a sofa designed to enhance any living space.'),
('Royal Teak Comfort Sofa', 'Sofas', 'https://i.ibb.co/ZzKXyJ2w/download-jpg.jpg', 'Embrace the perfect blend of elegance and relaxation with a sofa designed to elevate any living space.'),
('Majestic Teak Sofa', 'Sofas', 'https://i.ibb.co/hF31GkMF/download-jpg.jpg', 'Experience refined comfort and timeless craftsmanship with a sofa that brings both style and warmth to your home.'),
('Warm Teak Plush Sofa', 'Sofas', 'https://i.ibb.co/gLt13mRX/download-jpg.jpg', 'Sink into the inviting comfort of a sofa that combines rich, natural teak with soft, cozy cushions for a truly relaxing experience.'),
('Teak Wood Armchair', 'Side Chairs', 'https://i.ibb.co/GvLHKk8X/download-jpg.jpg', 'Add timeless elegance to any space with our Teak Wood Armchair. Crafted from exotic teak wood and complemented by a comfortable cushion, this chair combines durability with classic style.'),
('Teak Wood Armchair with Back Support', 'Side Chairs', 'https://i.ibb.co/jZW9LWpC/download-jpg.jpg', 'Experience the perfect blend of comfort and elegance with our Teak Wood Armchair, featuring a supportive backrest that cradles you like a cushion without being one.'),
('Mahogany Dining Chair', 'Side Chairs', 'https://i.ibb.co/XZTXP0kp/download-jpg.jpg', 'Elevate your dining experience with our Mahogany Dining Chair, crafted from exotic mahogany wood for durability and style.'),
('Golden Accent Teak Dining Chair', 'Side Chairs', 'https://i.ibb.co/xK4qdwJ0/download-jpg.jpg', 'Experience the perfect blend of elegance and comfort with a chair that brings sophistication to your dining space.'),
('Midnight Teak Armchair', 'Side Chairs', 'https://i.ibb.co/V0CMs0Mc/download-jpg.jpg', 'Discover the bold elegance of a chair that combines deep, dark teak with soft cushions for a sophisticated and comfortable seating experience.'),
('Elegant Teak Lounge Armchair', 'Side Chairs', 'https://i.ibb.co/GQNrrY1Z/download-jpg.jpg', 'Experience refined comfort with a chair designed for both style and relaxation, featuring a warm, inviting fabric that complements its dark teak frame.'),
('Artisan Rattan Rope Lounge Chair', 'Armchairs', 'https://i.ibb.co/20xK3nZt/download-jpg.jpg', 'Elevate your home with a lounge chair that celebrates craftsmanship, elegance, and timeless design.'),
('Shima Rattan Lounge Chair', 'Armchairs', 'https://i.ibb.co/FL7yqJcD/download-jpg.jpg', 'Bring a touch of tropical serenity into your home with a chair that combines natural materials and gentle curves for a light, inviting presence.'),
('Serene Comfort Lazy Chair', 'Armchairs', 'https://i.ibb.co/Zz4MgfQV/download-jpg.jpg', 'Embrace the perfect harmony of modern design and effortless relaxation with a chair crafted to elevate both style and comfort.'),
('Cloud Teak Sofa', 'Armchairs', 'https://i.ibb.co/ycKDyXnD/download-jpg.jpg', 'Experience the perfect blend of minimalism and comfort with a sofa designed to feel both inviting and effortlessly stylish.'),
('Haven Teak Armchair', 'Armchairs', 'https://i.ibb.co/ycKDyXnD/download-jpg.jpg', 'Relax in refined comfort with a chair that combines soft, inviting fabrics and warm teak wood for a cozy yet stylish seating experience.'),
('Harmony Teak Recliner Chair', 'Armchairs', 'https://i.ibb.co/5xcfZDMV/download-jpg.jpg', 'Unwind in a chair designed for gentle movement and ultimate relaxation, combining classic craftsmanship with modern comfort.'),
('Conway Two-Tone Sideboard', 'Sideboards', 'https://i.ibb.co/LXp44wD7/download-jpg.jpg', 'Bring coastal charm and practical elegance into your home with a sideboard designed for both style and storage.'),
('Aura Minimalist Sideboard', 'Sideboards', 'https://i.ibb.co/r2BQkyzx/download-jpg.jpg', 'Elevate your space with a sideboard that combines clean lines, functional design, and timeless elegance.'),
('Luxe Teal Minimalist Sideboard', 'Sideboards', 'https://i.ibb.co/4ZPpRkFV/download-jpg.jpg', 'Transform your space with a sideboard that blends unique color, modern design, and subtle metallic accents for a striking yet elegant presence.'),
('Trio Harmony Minimalist Sideboard', 'Sideboards', 'https://i.ibb.co/XfyhsWrJ/download-jpg.jpg', 'Enhance your home with a sideboard that stands out through its unique design, elegant craftsmanship, and harmonious combination of elements.'),
('Solace Teak Dresser', 'Sideboards', 'https://i.ibb.co/76zpfRC/download-jpg.jpg', 'Bring elegance and practicality to your space with a dresser that combines refined craftsmanship and timeless design.'),
('Lumen White Minimalist Sideboard', 'Sideboards', 'https://i.ibb.co/gL534Y9d/download-jpg.jpg', 'Illuminate your space with a sideboard that combines clean, bright design with timeless teak craftsmanship.'),
('Outdoor Lounge Beds', 'Outdoor Lounge Beds', 'https://i.ibb.co/93NPDmxK/download-jpg.jpg', 'Bring a touch of tropical serenity to your outdoor space with a chair that blends natural materials and thoughtful design.'),
('Outdoor Lounge Beds', 'Outdoor Lounge Beds', 'https://i.ibb.co/wrdmgvPj/download-jpg.jpg', 'Transform your outdoor space into a serene retreat with a chair that combines natural materials and plush comfort.'),
('Shima Egg Rattan Lounge Chair', 'Outdoor Lounge Beds', 'https://i.ibb.co/b5cZQmkf/download-jpg.jpg', 'Bring a touch of tropical elegance to your home with a chair that combines natural craftsmanship and cozy, inviting design.'),
('Ergo Teak Wooden Lounger', 'Outdoor Lounge Beds', 'https://i.ibb.co/5gBQhzVJ/download-jpg.jpg', 'Experience ultimate comfort and timeless elegance with a lounger designed to support your posture while enhancing any space.'),
('Harmony Teak Lounger', 'Outdoor Lounge chairs', 'https://i.ibb.co/TBxNQkxx/download-jpg.jpg', 'Enjoy the perfect blend of comfort and elegance with a lounger thoughtfully designed to support your posture and enhance any space.'),
('Zenith Minimalist Sectional Sofa', 'Sofa Sets & Sectionals', 'https://i.ibb.co/gbJqrSnx/download-jpg.jpg', 'Discover the perfect harmony of modern design and lasting comfort with a sofa that brings understated elegance to any living space.'),
('Serenity Teak Armchair', 'Sofa Sets & Sectionals', 'https://i.ibb.co/Q3Nd60hb/download-jpg.jpg', 'Embrace comfort and style with a chair designed to create a welcoming and cozy atmosphere in any space.'),
('Elegance Marble Sofa Set', 'Sofa Sets & Sectionals', 'https://i.ibb.co/cKfh2P4y/download-jpg.jpg', 'Elevate your living space with a sofa set that blends comfort, style, and sophistication.'),
('Soho Sky Modular Sofa', 'Sofa Sets & Sectionals', 'https://i.ibb.co/My4z1bL6/download-jpg.jpg', 'Experience modern comfort and vibrant style with a modular sofa designed to bring warmth and elegance to any living space.'),
('Nova Modern Sofa Set', 'Sofa Sets & Sectionals', 'https://i.ibb.co/v6KG8PsB/download-jpg.jpg', 'Bring style and comfort to your living room with a sofa set designed for both relaxation and togetherness.'),
('Heavenly Cloud Teak Sofa', 'Sofa Sets & Sectionals', 'https://i.ibb.co/DPByDCMW/download-jpg.jpg', 'Experience the serene elegance of a sofa set that combines dark teak wood with soft white cushions for a truly inviting and sophisticated look.'),
('Majestic Mahogany Dining Set', 'Designer Dining Sets', 'https://i.ibb.co/k6DLGtMc/download-jpg.jpg', 'A timeless blend of craftsmanship and comfort, this dining set turns every meal into an experience of warmth and refined living.'),
('Aurora White Dining Set', 'Designer Dining Sets', 'https://i.ibb.co/1GWJ2gt4/download-jpg.jpg', 'A statement of elegance and modern design, this dining set blends luxurious materials with exceptional craftsmanship.'),
('Dynamic Teak Dining Set', 'Designer Dining Sets', 'https://i.ibb.co/Rpfts5hW/download-jpg.jpg', 'Where elegance meets contemporary design, this dining set transforms every meal into a moment of refined comfort and style.'),
('Luminous Marble & Teak Dining Set', 'Designer Dining Sets', 'https://i.ibb.co/GQ47cDbR/download-jpg.jpg', 'A luxurious dining experience crafted with care, where natural elegance meets exceptional comfort.'),
('Radiant Marble & Teak Dining Set', 'Designer Dining Sets', 'https://i.ibb.co/F4nzY3nj/download-jpg.jpg', 'A refined blend of luxury and warmth, this dining set brings both style and comfort to every gathering.'),
('Cozy Family Lounge Chair', 'TV Consoles', 'https://i.ibb.co/VYB9vJnk/download-jpg.jpg', 'Experience the simple joy of togetherness with a chair designed for comfort, warmth, and memorable moments.'),
('Minimalist Teak Sideboard', 'TV Consoles', 'https://i.ibb.co/8DFScqgj/download-jpg.jpg', 'A seamless blend of elegance and functionality, this sideboard adds understated sophistication to any space.'),
('Teak & Rattan TV Cabinet', 'TV Consoles', 'https://i.ibb.co/Y4vk1tHK/download-jpg.jpg', 'A stylish and functional centerpiece that brings warmth and elegance to your living room.'),
('Japandi Teak Nightstand', 'Bedside Cabinets', 'https://i.ibb.co/ndR6n8f/download-jpg.jpg', 'A perfect blend of simplicity and elegance, this nightstand brings warmth and functionality to your bedroom.'),
('Japandi Elegance Nightstand', 'Bedside Cabinets', 'https://i.ibb.co/8gw4b51R/download-jpg.jpg', 'A refined piece that blends simplicity with subtle sophistication, perfect for enhancing your bedroom''s style.'),
('Kavsilano Marble Nightstand', 'Bedside Cabinets', 'https://i.ibb.co/bMyw8Gxp/download-jpg.jpg', 'A modern statement piece that brings elegance and functionality to your bedroom.'),
('Kavsilano Nightstand', 'Bedside Cabinets', 'https://i.ibb.co/CpZ6J4Hx/download-jpg.jpg', 'A stylish addition to any bedroom, combining modern design with practical elegance.'),
('Auric Teak Nightstand', 'Bedside Cabinets', 'https://i.ibb.co/ZRtw5zKT/download-jpg.jpg', 'A modern minimalist piece that brings elegance and sophistication to your bedroom.'),
('Serene Teak Dining Set', 'Dining Sets', 'https://i.ibb.co/93G0s4BR/download-jpg.jpg', 'A natural and calming dining experience, designed to bring simplicity and warmth into your home.'),
('Selly Outdoor Dining Chair', 'Dining Sets', 'https://i.ibb.co/ksHJ3PRQ/download-jpg.jpg', 'Bring comfort and style to every outdoor meal with this thoughtfully designed chair.'),
('Dynamic Teak Table', 'Dining Sets', 'https://i.ibb.co/ksHJ3PRQ/download-jpg.jpg', 'A perfect balance of craftsmanship and contemporary design, this dining table brings elegance and personality to your space.'),
('Suarwood Elegance Dining Set', 'Dining Sets', 'https://i.ibb.co/3yfKf48b/download-jpg.jpg', 'A striking combination of strength, style, and comfort, this dining set turns every meal into a warm, inviting experience.'),
('Lofi Teak Dining Set', 'Dining Sets', 'https://i.ibb.co/HTSFSrvY/020aaec3-f195-4032-bf3e-df8b083f8af8-jpg.jpg', 'A harmonious blend of natural beauty and comfort, this dining set creates an inviting atmosphere for every meal.'),
('Lofi Teak Elegance Dining Set', 'Dining Sets', 'https://i.ibb.co/8qQxbXg/download-jpg.jpg', 'Where natural craftsmanship meets subtle sophistication, this dining set brings both comfort and style to your dining space.'),
('PgdWood Rounded Side Table', 'Side Tables', 'https://i.ibb.co/SwyYfMr5/download-jpg.jpg', 'A minimalist and modern accent that adds elegance and character to any living space.'),
('PgdWood Duo Side Tables', 'Side Tables', 'https://i.ibb.co/TB890rZn/download-jpg.jpg', 'A modern minimalist duo designed to bring style and functionality to your living space.'),
('PgdWood Modern Side Table', 'Side Tables', 'https://i.ibb.co/qFNsK8PC/download-jpg.jpg', 'A sleek and contemporary piece that brings minimalist elegance to any space.'),
('PgdWood Seamless Side Table', 'Side Tables', 'https://i.ibb.co/b5W4hncX/download-jpg.jpg', 'A minimalist and versatile piece that effortlessly complements any interior style.'),
('Suar Natural Stool & Side Table', 'Side Tables', 'https://i.ibb.co/XZfvRvfH/download-jpg.jpg', 'A versatile and timeless piece that brings organic beauty and functionality to any space.'),
('PgdWood Rounded Coffee Table', 'Coffee Table', 'https://i.ibb.co/cczc0Kd0/download-jpg.jpg', 'A modern minimalist centerpiece that combines style, functionality, and natural beauty.'),
('Curved Teak Coffee Table', 'Coffee Table', 'https://i.ibb.co/ZCMSCXk/download-jpg.jpg', 'A refined piece that blends modern design with natural elegance, perfect for any living space.'),
('Crocodile Carving Suarwood Table', 'Dinning Tables', 'https://i.ibb.co/q3shzpLH/download-jpg.jpg', 'A striking centerpiece that combines artistry, craftsmanship, and natural beauty in a truly unique dining table.'),
('Teak Round Dining Set', 'Dinning Tables', 'https://i.ibb.co/1GcMq71L/download-jpg.jpg', 'A modern and inviting dining set that blends natural warmth with sleek design.'),
('Modern Teak Dining Set', 'Dinning Tables', 'https://i.ibb.co/BK7TtpxW/download-jpg.jpg', 'A contemporary dining set that combines sleek design with natural elegance, perfect for stylish gatherings.'),
('Suar & Teak Round Table', 'Dinning Tables', 'https://i.ibb.co/cSQ4Syhp/download-jpg.jpg', 'A modern and sturdy centerpiece that combines natural beauty with functional design.'),
('Teak Harmony Bedframe', 'Bed Frames', 'https://i.ibb.co/2YPm6G0p/download-jpg.jpg', 'A perfect blend of strength, natural beauty, and minimalist elegance, designed for restful and stylish sleep.'),
('Naufha Teak Bedframe', 'Bed Frames', 'https://i.ibb.co/DD1bJfKF/download-jpg.jpg', 'A stunning blend of strength, functionality, and modern design, crafted for a restful and elegant bedroom experience.'),
('Teak & Beige Harmony Bedframe', 'Bed Frames', 'https://i.ibb.co/FbN0zk85/download-jpg.jpg', 'A warm and inviting bedframe that blends natural beauty, comfort, and minimalist elegance.'),
('Beige Teak Cushioned Bedframe', 'Bed Frames', 'https://i.ibb.co/gMPyCGy0/download-jpg.jpg', 'A warm and inviting bedframe that combines comfort, elegance, and natural strength.'),
('Elevé Teak Bedframe', 'Bed Frames', 'https://i.ibb.co/KpB5skW8/download-jpg.jpg', 'A stylish and functional centerpiece that combines modern design with natural teak elegance.'),
('Teak & Rattan Bedframe', 'Bed Frames', 'https://i.ibb.co/Z1V0XF6L/download-jpg.jpg', 'A natural and elegant centerpiece that blends durability with timeless style.')
ON CONFLICT DO NOTHING;