// Photos from Unsplash (free under the Unsplash License)
const unsplash = id =>
  `https://unsplash.com/photos/${id}/download?force=true&w=600`;
const photo = id =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=600&h=600&q=75`;

export const products = [
  { id: 1, name: "Wireless Headphones", category: "Audio", price: 59.99, rating: 4.5, icon: "🎧", description: "Over-ear Bluetooth headphones with 30-hour battery.", image: photo("1559743345-24713f59f5e3") },
  { id: 2, name: "Smart Watch", category: "Wearables", price: 99.00, rating: 4.2, icon: "⌚", description: "Fitness tracking, heart-rate monitor and notifications.", image: photo("1653806319418-dfe1590f96b2") },
  { id: 3, name: "Camera", category: "Cameras", price: 320.00, rating: 4.6, icon: "📷", description: "24MP camera with 18-55mm lens.", image: photo("1651922985926-c8fb8c1fe8c4") },
  { id: 4, name: "Bluetooth Speaker", category: "Audio", price: 39.99, rating: 4.3, icon: "🔊", description: "Portable waterproof speaker with 12-hour playtime.", image: photo("1518671678551-911467efe539") },
  { id: 5, name: "Gaming Mouse", category: "Computing", price: 34.50, rating: 4.4, icon: "🖱️", description: "Ergonomic mouse with adjustable DPI and RGB lighting.", image: photo("1779174932715-7ccccb201db3") },
  { id: 6, name: "Mechanical Keyboard", category: "Computing", price: 79.00, rating: 4.6, icon: "⌨️", description: "Hot-swappable keys with tactile blue switches.", image: photo("1520092352425-9699926a9b0b") },
  { id: 7, name: "Power Bank", category: "Mobile", price: 25.99, rating: 4.2, icon: "🔋", description: "20,000mAh fast-charging portable battery.", image: photo("1613070541337-b40942ee6527") },
  { id: 8, name: "Tablet", category: "Mobile", price: 249.00, rating: 4.5, icon: "📱", description: "10-inch display tablet with 128GB storage.", image: photo("1666964991741-ba1fa9b9bdb1") },
  { id: 9, name: "Laptop 15.6\"", category: "Computing", price: 649.00, rating: 4.5, icon: "💻", description: "Thin 15.6-inch laptop with 16GB RAM and 512GB SSD.", image: photo("1657524433787-a30cefc92661") },
  { id: 10, name: "Smartphone", category: "Mobile", price: 399.00, rating: 4.4, icon: "📱", description: "6.5-inch AMOLED phone with 128GB storage and dual cameras.", image: photo("1585699928370-7007e6c7f0da") },
  { id: 11, name: "Wireless Earbuds", category: "Audio", price: 44.99, rating: 4.3, icon: "🎧", description: "True wireless earbuds with noise reduction and charging case.", image: photo("1512221472476-7e439affc029") },
  { id: 12, name: "Gaming Monitor 27\"", category: "Computing", price: 189.00, rating: 4.6, icon: "🖥️", description: "27-inch 144Hz Full HD monitor with 1ms response.", image: photo("1620607845876-214068622f8c") },
  { id: 13, name: "Game Controller", category: "Gaming", price: 49.00, rating: 4.5, icon: "🎮", description: "Wireless controller with vibration and 40-hour battery.", image: photo("1598931587008-88cc8a5e3a40") },
  { id: 14, name: "Camera Drone", category: "Cameras", price: 429.00, rating: 4.4, icon: "🚁", description: "Foldable 4K drone with 30-minute flight time.", image: photo("1514144385048-7d9b93766a5b") },
  { id: 15, name: "Smart Speaker", category: "Smart Home", price: 34.99, rating: 4.2, icon: "🔈", description: "Voice-controlled speaker for music, timers and smart devices.", image: photo("1594419015530-4676f41c4bb9") },
  { id: 16, name: "HD Webcam", category: "Computing", price: 39.00, rating: 4.1, icon: "📹", description: "1080p webcam with autofocus and built-in microphone.", image: photo("1500726726099-3f759a2eaa99") },
  { id: 17, name: "External Hard Drive 2TB", category: "Computing", price: 64.99, rating: 4.5, icon: "💾", description: "Portable 2TB USB 3.0 drive for backups.", image: photo("1593448848024-77a27f0690b1") },
  { id: 18, name: "WiFi 6 Router", category: "Smart Home", price: 72.00, rating: 4.3, icon: "📶", description: "Dual-band WiFi 6 router with strong whole-home coverage.", image: photo("1745847768408-b7b83796cae6") },
  { id: 19, name: "E-Reader", category: "Mobile", price: 89.00, rating: 4.6, icon: "📖", description: "Glare-free 6-inch e-ink display with weeks of battery.", image: photo("1455541504462-57ebb2a9cec1") },
  { id: 20, name: "Fitness Band", category: "Wearables", price: 29.99, rating: 4.2, icon: "⌚", description: "Slim tracker with heart-rate, sleep and step tracking.", image: photo("1557935728-e6d1eaabe558") },
  { id: 21, name: "USB Studio Microphone", category: "Audio", price: 59.00, rating: 4.5, icon: "🎙️", description: "Condenser microphone for streaming, podcasts and calls.", image: photo("1478737270239-2f02b77fc618") },
  { id: 22, name: "VR Headset", category: "Gaming", price: 299.00, rating: 4.4, icon: "🥽", description: "Standalone virtual reality headset with two controllers.", image: photo("1761521538789-bd477946a639") },
  { id: 23, name: "Action Camera", category: "Cameras", price: 119.00, rating: 4.5, icon: "📸", description: "Waterproof 4K action camera with image stabilization.", image: photo("1571190144364-1da84d9ca448") },
  { id: 24, name: "Portable SSD 1TB", category: "Computing", price: 94.00, rating: 4.7, icon: "💽", description: "Pocket-sized solid state drive with 1000MB/s speeds.", image: photo("1518547606470-00ac2ae882af") },
  { id: 25, name: "Mini Projector", category: "Home Theater", price: 139.00, rating: 4.1, icon: "📽️", description: "Portable Full HD projector for movies and presentations.", image: photo("1579036095242-fe07594274ca") },
  { id: 26, name: "Smart TV 43\"", category: "Home Theater", price: 329.00, rating: 4.5, icon: "📺", description: "43-inch 4K smart TV with built-in streaming apps.", image: photo("1604914416956-38b08c516877") },
  { id: 27, name: "USB-C Cable 2m", category: "Mobile", price: 9.99, rating: 4.4, icon: "🔌", description: "Braided USB-C cable with fast charging support.", image: photo("1603539444875-76e7684265f6") },
  { id: 28, name: "Fast Wall Charger 30W", category: "Mobile", price: 18.99, rating: 4.3, icon: "🔋", description: "Compact USB-C wall charger for phones and tablets.", image: photo("1603899122911-27c0cb85824a") },
  { id: 29, name: "Smart LED Bulb", category: "Smart Home", price: 12.50, rating: 4.2, icon: "💡", description: "WiFi bulb with 16 million colors and app control.", image: photo("1535868463750-c78d9543614f") },
  { id: 30, name: "Powered Speaker", category: "Audio", price: 99.00, rating: 4.4, icon: "🔊", description: "Powered stage-style speaker with deep bass and Bluetooth.", image: photo("1544981037-82284dcf0a0f") },
  { id: 31, name: "Mirrorless Camera", category: "Cameras", price: 579.00, rating: 4.7, icon: "📷", description: "24MP mirrorless camera with 4K video and tilt screen.", image: photo("1775308432802-b50914a1d408") },
  { id: 32, name: "Camera Tripod Kit", category: "Cameras", price: 35.00, rating: 4.3, icon: "🎞️", description: "Adjustable aluminum tripod with ball head and carry bag.", image: photo("1536245802005-4ac4ba836e84") },
  { id: 33, name: "Sport Smartwatch", category: "Wearables", price: 149.00, rating: 4.5, icon: "⌚", description: "GPS smartwatch with fitness modes and AMOLED display.", image: photo("1609096458733-95b38583ac4e") },
];

export const money = n => "$" + n.toFixed(2);
