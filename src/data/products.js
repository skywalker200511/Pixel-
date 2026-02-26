export const PRODUCTS = [
  // ── GPUs ──
  {
    id: 1,
    name: "NVIDIA GeForce RTX 4090 Founders Edition",
    brand: "NVIDIA", category: "GPU", price: 1599, oldPrice: 1699, rating: 4.9, reviews: 1452, stock: 2, tag: "hot",
    img: "https://m.media-amazon.com/images/I/71R2oE1fF-L._AC_SX679_.jpg",
    fallback: "🖥️", retailer: "Best Buy",
    specs: { VRAM: "24GB GDDR6X", CUDA_Cores: "16,384", Boost_Clock: "2.52 GHz", TDP: "450W", Interface: "PCIe 4.0 x16", Display: "1x HDMI 2.1a, 3x DP 1.4a", Length: "304mm" },
    description: "The NVIDIA GeForce RTX 4090 is the ultimate GeForce GPU. It brings an enormous leap in performance, efficiency, and AI-powered graphics. Experience ultra-high performance gaming, incredibly detailed virtual worlds with ray tracing, and DLSS 3."
  },
  {
    id: 2,
    name: "GIGABYTE GeForce RTX 4070 Ti SUPER WINDFORCE OC",
    brand: "GIGABYTE", category: "GPU", price: 799, oldPrice: 849, rating: 4.7, reviews: 892, stock: 15, tag: "sale",
    img: "https://m.media-amazon.com/images/I/71+eM0GZZ0L._AC_SX679_.jpg",
    fallback: "🖥️", retailer: "Amazon",
    specs: { VRAM: "16GB GDDR6X", CUDA_Cores: "8,448", Boost_Clock: "2.62 GHz", TDP: "285W", Interface: "PCIe 4.0 x16", Display: "1x HDMI 2.1, 3x DP 1.4", Length: "261mm" },
    description: "Powered by NVIDIA DLSS 3, ultra-efficient Ada Lovelace arch, and full ray tracing. Features WINDFORCE cooling system, RGB Fusion, and a protection metal backplate."
  },
  {
    id: 3,
    name: "XFX Speedster MERC310 AMD Radeon RX 7900XTX Black",
    brand: "AMD", category: "GPU", price: 929, oldPrice: 999, rating: 4.8, reviews: 1105, stock: 8, tag: null,
    img: "https://m.media-amazon.com/images/I/71XmH22MbdL._AC_SX679_.jpg",
    fallback: "🖥️", retailer: "Amazon",
    specs: { VRAM: "24GB GDDR6", Stream_Processors: "6,144", Boost_Clock: "2.61 GHz", TDP: "355W", Interface: "PCIe 4.0 x16", Display: "1x HDMI 2.1, 3x DP 2.1", Length: "344mm" },
    description: "Experience unprecedented performance, visuals, and efficiency at 4K and beyond with AMD Radeon™ RX 7000 Series graphics cards, the world's first gaming GPUs powered by AMD RDNA™ 3 chiplet technology."
  },

  // ── CPUs ──
  {
    id: 4,
    name: "Intel Core i9-14900K",
    brand: "Intel", category: "CPU", price: 549, oldPrice: 589, rating: 4.8, reviews: 2154, stock: 20, tag: "sale",
    img: "https://m.media-amazon.com/images/I/51A3Y08s+cL._AC_SX679_.jpg",
    fallback: "⚙️", retailer: "Amazon",
    specs: { Cores: "24 (8P + 16E)", Threads: "32", Base_Clock: "3.2 GHz", Boost_Clock: "6.0 GHz", TDP: "125W", L3_Cache: "36MB", Socket: "LGA1700" },
    description: "Intel Core i9-14900K desktop processor. Featuring Intel Thermal Velocity Boost, Intel Turbo Boost Max Technology 3.0, and PCIe 5.0 & 4.0 support."
  },
  {
    id: 5,
    name: "AMD Ryzen 7 7800X3D",
    brand: "AMD", category: "CPU", price: 399, oldPrice: 449, rating: 4.9, reviews: 4532, stock: 45, tag: "hot",
    img: "https://m.media-amazon.com/images/I/61k1Jm1Q5xL._AC_SX679_.jpg",
    fallback: "⚙️", retailer: "Micro Center",
    specs: { Cores: "8", Threads: "16", Base_Clock: "4.2 GHz", Boost_Clock: "5.0 GHz", TDP: "120W", L3_Cache: "96MB", Socket: "AM5" },
    description: "The Ultimate Processor for Gaming, with AMD 3D V-Cache Technology for even more game performance. 8 Cores and 16 processing threads, based on AMD 'Zen 4' architecture."
  },

  // ── MONITORS ──
  {
    id: 6,
    name: "Alienware AW3423DWF 34\" QD-OLED Curved Gaming Monitor",
    brand: "Alienware", category: "Monitor", price: 799, oldPrice: 899, rating: 4.8, reviews: 1890, stock: 12, tag: "sale",
    img: "https://m.media-amazon.com/images/I/71X11-T1SdL._AC_SX679_.jpg",
    fallback: "📺", retailer: "Dell",
    specs: { Panel: "QD-OLED UWQHD (3440x1440)", Refresh_Rate: "165Hz", Response_Time: "0.1ms GtG", HDR: "DisplayHDR True Black 400", Sync: "AMD FreeSync Premium Pro", Curvature: "1800R" },
    description: "Take your gaming experience to the next level with the AW3423DWF. Featuring infinite contrast and stunning color performance, all wrapped in a sleek 1800R curved design."
  },
  {
    id: 7,
    name: "LG 27GR95QE-B 27\" Ultragear OLED",
    brand: "LG", category: "Monitor", price: 749, oldPrice: 999, rating: 4.7, reviews: 854, stock: 5, tag: null,
    img: "https://m.media-amazon.com/images/I/81x0K9v8f3L._AC_SX679_.jpg",
    fallback: "📺", retailer: "Amazon",
    specs: { Panel: "OLED QHD (2560x1440)", Refresh_Rate: "240Hz", Response_Time: "0.03ms GtG", HDR: "HDR10", Sync: "NVIDIA G-Sync & AMD FreeSync", Ports: "2x HDMI 2.1, 1x DP 1.4" },
    description: "Step up your gaming with LG UltraGear OLED. This 27-inch display boasts a blistering 240Hz refresh rate and near-instantaneous 0.03ms response time."
  },

  // ── KEYBOARDS ──
  {
    id: 8,
    name: "Wooting 60HE+",
    brand: "Wooting", category: "Keyboard", price: 175, oldPrice: 175, rating: 4.9, reviews: 3120, stock: 0, tag: "hot",
    img: "https://wooting.io/_next/image?url=https%3A%2F%2Fcdn.shopify.com%2Fs%2Ffiles%2F1%2F0663%2F2156%2F5938%2Ffiles%2FWooting_60he_hero_2023_w.webp%3Fv%3D1695287233&w=1920&q=75",
    fallback: "⌨️", retailer: "Wooting",
    specs: { Switch: "Lekker Linear60 (Magnetic)", Layout: "60% ANSI", Connectivity: "USB-C Detachable", Polling_Rate: "1000Hz", Features: "Rapid Trigger, Adjustable Actuation", Sound_Dampening: "Silicone pad + Poron foam" },
    description: "The Wooting 60HE+ is an analog mechanical keyboard that gives you unparalleled control over your movement in-game. Features Rapid Trigger and fully adjustable actuation points."
  },
  {
    id: 9,
    name: "Keychron Q1 Pro Wireless Custom Mechanical Keyboard",
    brand: "Keychron", category: "Keyboard", price: 199, oldPrice: 219, rating: 4.8, reviews: 1420, stock: 24, tag: null,
    img: "https://m.media-amazon.com/images/I/61L1B4VbXLL._AC_SX679_.jpg",
    fallback: "⌨️", retailer: "Keychron",
    specs: { Switch: "Keychron K Pro Red", Layout: "75% ANSI", Connectivity: "Bluetooth 5.1 / Type-C Wired", Material: "CNC Machined Aluminum", Mount: "Double-Gasket", OS: "Mac / Windows" },
    description: "The Keychron Q1 Pro is a grounded, fully customizable 75% mechanical keyboard with wireless connectivity, a full aluminum body, and double-gasket design for a premium typing experience."
  },

  // ── MICE ──
  {
    id: 10,
    name: "Logitech G PRO X SUPERLIGHT 2",
    brand: "Logitech", category: "Mouse", price: 149, oldPrice: 159, rating: 4.8, reviews: 5210, stock: 45, tag: "hot",
    img: "https://m.media-amazon.com/images/I/41zEbZz7D3L._AC_SX679_.jpg",
    fallback: "🖱️", retailer: "Amazon",
    specs: { Sensor: "HERO 2", Max_DPI: "32,000", Polling_Rate: "2000Hz via LIGHTSPEED", Switches: "LIGHTFORCE Hybrid", Weight: "60g", Battery: "95 hours" },
    description: "The ultimate esports gaming mouse just got better. Featuring LIGHTFORCE hybrid switches, HERO 2 sensor, and an ultra-lightweight 60-gram design."
  },
  {
    id: 11,
    name: "Razer DeathAdder V3 Pro Wireless",
    brand: "Razer", category: "Mouse", price: 139, oldPrice: 149, rating: 4.7, reviews: 3450, stock: 32, tag: null,
    img: "https://m.media-amazon.com/images/I/51A4H3dM5aL._AC_SX679_.jpg",
    fallback: "🖱️", retailer: "Amazon",
    specs: { Sensor: "Focus Pro 30K Optical", Max_DPI: "30,000", Polling_Rate: "up to 4000Hz (with HyperPolling Wireless Dongle)", Switches: "Optical Gen-3", Weight: "63g", Battery: "90 hours" },
    description: "Victory takes on a new shape with the Razer DeathAdder V3 Pro. Used by the world's top esports pros, it features a refined ergonomic form, Focus Pro 30K Optical sensor, and Optical Mouse Switches Gen-3."
  },

  // ── HEADSETS ──
  {
    id: 12,
    name: "SteelSeries Arctis Nova Pro Wireless",
    brand: "SteelSeries", category: "Headset", price: 349, oldPrice: 349, rating: 4.8, reviews: 2980, stock: 18, tag: null,
    img: "https://m.media-amazon.com/images/I/71YvR+-sRjL._AC_SX679_.jpg",
    fallback: "🎧", retailer: "Amazon",
    specs: { Drivers: "40mm Neodymium", Connectivity: "2.4GHz Wireless / Bluetooth", Noise_Cancellation: "Active (ANC) with Transparency Mode", Battery: "Infinity Power System (dual hot-swap batteries)", Mic: "ClearCast Gen 2 Retractable" },
    description: "Almighty Audio is here. The Arctis Nova Pro Wireless features Premium High Fidelity Drivers, 360° Spatial Audio, Active Noise Cancellation, and the Infinity Power System with hot-swappable batteries."
  },

  // ── MOTHERBOARDS ──
  {
    id: 13,
    name: "ASUS ROG Strix B650E-F Gaming WiFi",
    brand: "ASUS", category: "Motherboard", price: 259, oldPrice: 289, rating: 4.6, reviews: 1045, stock: 22, tag: "sale",
    img: "https://m.media-amazon.com/images/I/81kH2N8e+1L._AC_SX679_.jpg",
    fallback: "🔧", retailer: "Newegg",
    specs: { Socket: "AM5", Form_Factor: "ATX", Memory: "4x DDR5 Slots, Max 192GB", PCIe: "1x PCIe 5.0 x16", Storage: "3x M.2 (1x PCIe 5.0, 2x PCIe 4.0)", Network: "WiFi 6E, 2.5Gb Ethernet" },
    description: "Built for AMD Ryzen 7000 Series Processors, the ROG Strix B650E-F brings robust power delivery, exceptional cooling, and PCIe 5.0 connectivity to the AM5 platform."
  }
];

export const CATEGORIES = ["All", "GPU", "CPU", "Monitor", "Keyboard", "Mouse", "Headset", "Motherboard"];

export const BRANDS = ["All Brands", "NVIDIA", "AMD", "Intel", "GIGABYTE", "Alienware", "LG", "Wooting", "Keychron", "Logitech", "Razer", "SteelSeries", "ASUS"];
