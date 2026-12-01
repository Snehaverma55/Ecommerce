const createDemoProduct = (
  slug,
  name,
  description,
  price,
  category,
  stock,
  photoId
) => ({
  _id: `demo-${slug}`,
  name,
  description,
  price,
  category,
  stock,
  images: [`https://images.unsplash.com/${photoId}?w=700`],
});

const demoProducts = [
  createDemoProduct("iphone-15-pro", "iPhone 15 Pro", "Apple smartphone with a pro camera system and 256GB storage.", 134900, "Mobiles", 12, "photo-1726587912121-ea21fcc57ff8"),
  createDemoProduct("galaxy-s24", "Samsung Galaxy S24", "Samsung flagship smartphone with a bright display and 256GB storage.", 79999, "Mobiles", 18, "photo-1605236453806-6ff36851218e"),
  createDemoProduct("pixel-8", "Google Pixel 8", "Google smartphone with helpful AI features and a high-resolution camera.", 75999, "Mobiles", 14, "photo-1724322535079-11b08f7f5c88"),
  createDemoProduct("oneplus-12", "OnePlus 12", "Fast-charging smartphone with a vivid display and ample storage.", 64999, "Mobiles", 16, "photo-1610945265064-0e34e5519bbf"),
  createDemoProduct("redmi-note-13", "Redmi Note 13", "Everyday smartphone with a large screen and all-day battery.", 18999, "Mobiles", 30, "photo-1592899677977-9c10ca588bbd"),
  createDemoProduct("motorola-edge-50", "Motorola Edge 50", "Slim Android smartphone with a versatile camera setup.", 27999, "Mobiles", 21, "photo-1512499617640-c74ae3a79d37"),
  createDemoProduct("hp-pavilion", "HP Pavilion Laptop", "15-inch laptop with 16GB RAM and a 512GB SSD.", 65999, "Laptops", 15, "photo-1496181133206-80ce9b88a853"),
  createDemoProduct("macbook-air", "MacBook Air", "Lightweight laptop for work, study and everyday browsing.", 114900, "Laptops", 9, "photo-1498050108023-c5249f4df085"),
  createDemoProduct("dell-xps-13", "Dell XPS 13", "Compact laptop with a crisp display and premium build.", 129999, "Laptops", 7, "photo-1515879218367-8466d910aaa4"),
  createDemoProduct("thinkpad-e14", "Lenovo ThinkPad E14", "Reliable productivity laptop with a comfortable keyboard.", 74999, "Laptops", 11, "photo-1519389950473-47ba0277781c"),
  createDemoProduct("rockerz-450", "BoAt Rockerz 450", "Wireless over-ear headphones for music on the move.", 1999, "Accessories", 100, "photo-1546435770-a3e426bf472b"),
  createDemoProduct("sony-wh1000xm5", "Sony WH-1000XM5", "Comfortable wireless headphones with immersive sound.", 29990, "Accessories", 24, "photo-1590658268037-6bf12165a8df"),
  createDemoProduct("airpods-pro", "AirPods Pro", "Compact wireless earbuds with a pocket-sized charging case.", 24900, "Accessories", 19, "photo-1572569511254-d8f925fe2cbb"),
  createDemoProduct("jbl-tune-buds", "JBL Tune Buds", "True wireless earbuds for listening throughout the day.", 4999, "Accessories", 42, "photo-1583394838336-acd977736f90"),
  createDemoProduct("everyday-jacket", "Everyday Denim Jacket", "A versatile denim layer designed for casual outfits.", 3499, "Fashion", 26, "photo-1483985988355-763728e1935b"),
  createDemoProduct("classic-tshirt", "Classic Cotton T-Shirt", "Soft cotton everyday tee with an easy relaxed fit.", 899, "Fashion", 50, "photo-1489987707025-afc232f7ea0f"),
  createDemoProduct("denim-shirt", "Relaxed Denim Shirt", "A comfortable button-up denim shirt for daily wear.", 2299, "Fashion", 22, "photo-1490481651871-ab68de25d43d"),
  createDemoProduct("summer-dress", "Summer Day Dress", "Lightweight dress with a breezy silhouette.", 2799, "Fashion", 17, "photo-1539109136881-3be0616acf4b"),
  createDemoProduct("air-max", "Air Max Running Shoes", "Cushioned everyday trainers for walks and workouts.", 8999, "Footwear", 20, "photo-1542291026-7eec264c27ff"),
  createDemoProduct("street-sneakers", "Streetwear Sneakers", "Low-profile sneakers with a clean, versatile look.", 4299, "Footwear", 31, "photo-1543163521-1bf539c55dd2"),
  createDemoProduct("minimal-watch", "Minimalist Wristwatch", "A clean analog watch with a simple everyday design.", 5499, "Watches", 13, "photo-1523275335684-37898b6baf30"),
  createDemoProduct("sport-watch", "Sport Chronograph Watch", "A durable chronograph style watch for daily wear.", 7999, "Watches", 10, "photo-1524592094714-0f0654e20314"),
  createDemoProduct("mirrorless-camera", "Mirrorless Travel Camera", "Compact camera for capturing trips, portraits and everyday moments.", 58999, "Cameras", 6, "photo-1516035069371-29a1b244cc32"),
  createDemoProduct("crossbody-bag", "Everyday Crossbody Bag", "A compact carry-all bag for daily essentials.", 3299, "Bags", 28, "photo-1548036328-c9fa89d128fa"),
  createDemoProduct("accent-chair", "Modern Accent Chair", "A contemporary accent chair for a cozy reading corner.", 18999, "Home", 5, "photo-1600210492486-724fe5c67fb0"),
];

export default demoProducts;
