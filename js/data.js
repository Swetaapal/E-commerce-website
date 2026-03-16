/**
 * Bazaarly India - Product data, cart, wishlist, currency (INR default), categories
 */

const STORAGE_KEYS = {
  CART: 'bazaarly_cart',
  WISHLIST: 'bazaarly_wishlist',
  ADMIN_PRODUCTS: 'bazaarly_admin_products',
  USER: 'bazaarly_user',
  CURRENCY: 'bazaarly_currency',
  LANGUAGE: 'bazaarly_language',
  ADDRESSES: 'bazaarly_addresses',
  ORDERS: 'bazaarly_orders'
};

// Currency: only INR and USD
const CURRENCIES = {
  INR: { symbol: '₹', rate: 1 },
  USD: { symbol: '$', rate: 1 / 83 }
};

const LANGUAGES = {
  en: 'English',
  hi: 'हिन्दी'
};

// UI strings for language switch (en / hi)
const TRANSLATIONS = {
  en: {
    topBarMessage: 'Free delivery across India on orders over ₹999',
    navHome: 'Home',
    navShop: 'Shop',
    navWishlist: 'Wishlist',
    navCart: 'Cart',
    navLogin: 'Login',
    navForSellers: 'For Sellers',
    navSellerDashboard: 'Seller Dashboard',
    btnShopNow: 'Shop now',
    btnAddToCart: 'Add to Cart',
    showAll: 'Show all',
    sectionNewArrivals: 'New Arrivals',
    sectionTrending: 'Trending',
    sectionDealOfDay: 'Deal of the day',
    sectionNewProducts: 'New Products',
    sectionAllProducts: 'All Products',
    viewAllProducts: 'View all products',
    yourCart: 'Your Cart',
    total: 'Total',
    checkout: 'Checkout',
    yourWishlist: 'Your Wishlist',
    noItemsCart: 'No items in your cart yet.',
    browseProducts: 'Browse products',
    noItemsWishlist: 'No items in your wishlist yet.',
    loginRequired: 'Login required',
    loginRequiredMessage: 'Please log in to add items to your cart or wishlist.',
    login: 'Login',
    signUp: 'Sign Up',
    sellerDashboard: 'Seller Dashboard',
    sellerTagline: 'Add and manage your products. They will appear in the store for buyers.',
    addNewProduct: 'Add New Product',
    productName: 'Product name',
    price: 'Price (₹)',
    description: 'Description',
    imageUrl: 'Image URL',
    addProduct: 'Add Product',
    yourProducts: 'Your Products',
    remove: 'Remove',
    noProductsYet: 'No products added yet. Add one below.',
    loginAsShopkeeper: 'Login as shopkeeper to manage your products',
    popularCategories: 'Popular Categories',
    products: 'Products',
    contact: 'Contact',
    copyright: 'Copyright © Bazaarly. All rights reserved.',
    noProductsInCategory: 'No products in this category yet.'
  },
  hi: {
    topBarMessage: '₹999 से अधिक ऑर्डर पर पूरे भारत में मुफ्त डिलीवरी',
    navHome: 'होम',
    navShop: 'शॉप',
    navWishlist: 'विशलिस्ट',
    navCart: 'कार्ट',
    navLogin: 'लॉगिन',
    navForSellers: 'विक्रेताओं के लिए',
    navSellerDashboard: 'सेलर डैशबोर्ड',
    btnShopNow: 'अभी खरीदें',
    btnAddToCart: 'कार्ट में डालें',
    showAll: 'सभी देखें',
    sectionNewArrivals: 'नए आगमन',
    sectionTrending: 'ट्रेंडिंग',
    sectionDealOfDay: 'आज का डील',
    sectionNewProducts: 'नए उत्पाद',
    sectionAllProducts: 'सभी उत्पाद',
    viewAllProducts: 'सभी उत्पाद देखें',
    yourCart: 'आपका कार्ट',
    total: 'कुल',
    checkout: 'चेकआउट',
    yourWishlist: 'आपकी विशलिस्ट',
    noItemsCart: 'अभी तक आपके कार्ट में कोई आइटम नहीं।',
    browseProducts: 'उत्पाद देखें',
    noItemsWishlist: 'अभी तक आपकी विशलिस्ट में कोई आइटम नहीं।',
    loginRequired: 'लॉगिन आवश्यक',
    loginRequiredMessage: 'कार्ट या विशलिस्ट में आइटम जोड़ने के लिए कृपया लॉगिन करें।',
    login: 'लॉगिन',
    signUp: 'साइन अप',
    sellerDashboard: 'सेलर डैशबोर्ड',
    sellerTagline: 'अपने उत्पाद जोड़ें और प्रबंधित करें। वे खरीदारों के लिए स्टोर में दिखेंगे।',
    addNewProduct: 'नया उत्पाद जोड़ें',
    productName: 'उत्पाद का नाम',
    price: 'कीमत (₹)',
    description: 'विवरण',
    imageUrl: 'इमेज URL',
    addProduct: 'उत्पाद जोड़ें',
    yourProducts: 'आपके उत्पाद',
    remove: 'हटाएं',
    noProductsYet: 'अभी तक कोई उत्पाद नहीं। नीचे जोड़ें।',
    loginAsShopkeeper: 'अपने उत्पाद प्रबंधित करने के लिए शॉपकीपर के रूप में लॉगिन करें',
    popularCategories: 'लोकप्रिय श्रेणियां',
    products: 'उत्पाद',
    contact: 'संपर्क',
    copyright: 'कॉपीराइट © Bazaarly। सर्वाधिकार सुरक्षित।',
    noProductsInCategory: 'इस श्रेणी में अभी कोई उत्पाद नहीं।'
  }
};

function t(key) {
  const lang = getPreferredLanguage();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
}

// Category slug -> product categories (for filtering shop)
const CATEGORY_SLUG_MAP = {
  'dress-frock': ['Clothes', 'Mens Fashion'],
  'winter-wear': ['Winter wear'],
  'glasses': ['Glasses'],
  'shorts-jeans': ['Shorts'],
  't-shirts': ['Clothes', 'Mens Fashion'],
  'jacket': ['Jackets', 'Winter wear'],
  'watch': ['Watches'],
  'hat-caps': ['Hat & caps'],
  'cosmetics': ['Cosmetics', 'Perfume'],
  'jewellery': ['Jewellery', 'jewellery'],
  'sports': ['Sports'],
  'party-wear': ['Party wear'],
  'electronics': ['Electronics']
};

// Category slug -> display name (for shop page title)
const CATEGORY_LABELS = {
  'dress-frock': 'Dress & Frock',
  'winter-wear': 'Winter Wear',
  'glasses': 'Glasses & Lens',
  'shorts-jeans': 'Shorts & Jeans',
  't-shirts': 'T-Shirts',
  'jacket': 'Jackets',
  'watch': 'Watches',
  'hat-caps': 'Hat & Caps',
  'cosmetics': 'Cosmetics',
  'jewellery': 'Jewellery',
  'sports': 'Sports',
  'party-wear': 'Party Wear',
  'electronics': 'Electronics'
};

// Default product details: description, features, materials, specifications (used when product has no description)
const DEFAULT_DESCRIPTIONS = {
  'Clothes': { description: 'Comfortable and stylish wear for everyday use. Perfect fit and premium finish.', features: ['Premium quality', 'Easy care', 'Trendy design'], materials: 'Cotton blend' },
  'Mens Fashion': { description: 'Classic menswear with a modern touch. Versatile and durable.', features: ['Durable', 'Wrinkle-resistant', 'Machine washable'], materials: 'Cotton' },
  'Winter wear': { description: 'Stay warm in style. Quality winter wear for the season.', features: ['Warm', 'Comfortable', 'Stylish'], materials: 'Wool blend / Synthetic' },
  'Jackets': { description: 'Trendy jackets for all occasions. Great layering piece.', features: ['Lightweight', 'Durable', 'Multiple pockets'], materials: 'Polyester / Cotton' },
  'Shorts': { description: 'Comfortable shorts for casual wear. Breathable fabric.', features: ['Breathable', 'Comfortable', 'Quick dry'], materials: 'Cotton' },
  'Sports': { description: 'Designed for performance and comfort during sports and outdoor activities.', features: ['Lightweight', 'Flexible', 'Supportive'], materials: 'Synthetic mesh' },
  'Party wear': { description: 'Elegant footwear for parties and special occasions.', features: ['Comfortable heel', 'Stylish', 'Durable sole'], materials: 'Synthetic / Leather' },
  'Watches': { description: 'Timeless style with reliable timekeeping.', features: ['Water resistant', 'Quality movement', 'Comfortable strap'], materials: 'Stainless steel / Leather' },
  'Jewellery': { description: 'Elegant jewellery to complement your look.', features: ['Hypoallergenic', 'Quality finish', 'Elegant design'], materials: 'Silver / Gold plated' },
  'Perfume': { description: 'Long-lasting fragrance for all-day freshness.', features: ['Long-lasting', 'Pleasant scent', '50ml–100ml'], materials: 'Premium fragrance oils' },
  'Glasses': { description: 'Stylish eyewear with UV protection.', features: ['UV protection', 'Lightweight frame', 'Scratch-resistant'], materials: 'Acetate / Metal' },
  'Cosmetics': { description: 'Quality cosmetics for your beauty routine.', features: ['Dermatologically tested', 'Long-lasting', 'Easy to use'], materials: 'Safe cosmetic ingredients' },
  'Hat & caps': { description: 'Comfortable headwear for sun and style.', features: ['Adjustable', 'Breathable', 'One size fits most'], materials: 'Cotton / Polyester' },
  'Electronics': { description: 'Quality electronics for daily use. Reliable and feature-rich.', features: ['Brand warranty', 'Quality build', 'Latest features'], materials: 'Plastic / Metal' }
};

// Product images: Unsplash (matching product type), w=400
const U = (id) => `https://images.unsplash.com/photo-${id}?w=400&q=80`;

const DEFAULT_PRODUCTS = [
  { id: '1', name: 'Women\'s Cotton Printed Kurti', price: 899, oldPrice: 1299, category: 'Clothes', image: 'images/kurti_product.png' },
  { id: '2', name: 'Girls Pink Embroidered Top', price: 649, oldPrice: 899, category: 'Clothes', image: 'images/pink_top_product.png' },
  { id: '3', name: 'Black Floral Wrap Midi Skirt', price: 999, oldPrice: 1499, category: 'Clothes', image: 'images/floral_skirt_product.png' },
  { id: '4', name: 'Men\'s Formal Cotton Shirt', price: 1199, oldPrice: 1699, category: 'Mens Fashion', image: 'images/mens_shirt_product.png' },
  { id: '5', name: 'Men\'s Fleece Full-Zip Jacket', price: 1499, oldPrice: 1999, category: 'Winter wear', image: U('1591047139829-d91aecb6caea') },
  { id: '6', name: 'Men\'s Winter Leather Jacket', price: 3499, oldPrice: 4499, category: 'Winter wear', image: U('1551028719-00167b16eac5') },
  { id: '7', name: 'Men\'s Bomber Jacket', price: 1899, oldPrice: 2499, category: 'Jackets', image: U('1544441890-a97d33d40ec6') },
  { id: '8', name: 'Women\'s High-Waist Shorts', price: 599, oldPrice: 899, category: 'Shorts', image: U('1591195853828-11db59a44f6b') },
  { id: '9', name: 'Running & Trekking Shoes White', price: 2499, oldPrice: 3299, category: 'Sports', image: U('1542291026-7eec264c27ff') },
  { id: '10', name: 'Trekking Shoes Black', price: 2799, oldPrice: 3599, category: 'Sports', image: U('1606107557195-0e29a4b5b4aa') },
  { id: '11', name: 'Women\'s Party Wear Heels', price: 1899, oldPrice: 2499, category: 'Party wear', image: U('1543163521-20bf42b8185d') },
  { id: '12', name: 'Sports Claw Women\'s Shoes', price: 2199, oldPrice: 2899, category: 'Sports', image: U('1595950653107-6c9ebefbcab2') },
  { id: '13', name: 'Leather Strap Watch', price: 1999, oldPrice: 2799, category: 'Watches', image: U('1523170335236-47c474e64f02') },
  { id: '14', name: 'Silver Oxidised Necklace', price: 749, oldPrice: 999, category: 'Jewellery', image: U('1599643478518-a784e5dc4c8f') },
  { id: '15', name: 'Women\'s Perfume 100 ml', price: 699, oldPrice: 999, category: 'Perfume', image: U('1541643600914-78b084683601') },
  { id: '16', name: 'Rose Gold Peacock Earrings', price: 449, oldPrice: 699, category: 'Jewellery', image: U('1535632066927-ab7c9ab60908') },
  { id: '17', name: 'Men\'s Casual T-Shirt', price: 499, oldPrice: 799, category: 'Clothes', image: U('1521572163474-6864f9cf17ab') },
  { id: '18', name: 'Aviator Sunglasses', price: 899, oldPrice: 1299, category: 'Glasses', image: U('1588768897961-332c50c55d18') },
  { id: '19', name: 'Lipstick Set - 4 Shades', price: 599, oldPrice: 899, category: 'Cosmetics', image: U('1586445580004-98403d6423a8') },
  { id: '20', name: 'Face Cream & Serum Combo', price: 849, oldPrice: 1199, category: 'Cosmetics', image: U('1620916566398-39f1143ab7be') },
  { id: '21', name: 'Unisex Cap - Navy', price: 349, oldPrice: 499, category: 'Hat & caps', image: U('1588850561407-97c6f2c46095') },
  { id: '22', name: 'Women\'s Anarkali Dress', price: 1299, oldPrice: 1799, category: 'Clothes', image: U('1567401808152-bfabe53456ee') },
  { id: '23', name: 'Cotton Palazzo Set', price: 999, oldPrice: 1399, category: 'Clothes', image: U('1612450800052-27e1d74dccc4') },
  { id: '24', name: 'Men\'s Checkered Shirt', price: 899, oldPrice: 1199, category: 'Mens Fashion', image: U('1598413340248-3b1f22c7c635') },
  { id: '25', name: 'Women\'s Woollen Cardigan', price: 1199, oldPrice: 1599, category: 'Winter wear', image: U('1611603588264-b5b481617415') },
  { id: '26', name: 'Men\'s Puffer Jacket', price: 2299, oldPrice: 2999, category: 'Winter wear', image: U('1545591306-96025043bf72') },
  { id: '27', name: 'Classic Wayfarer Sunglasses', price: 749, oldPrice: 999, category: 'Glasses', image: U('1711223499758-8aef018b720e') },
  { id: '28', name: 'Men\'s Cargo Shorts', price: 799, oldPrice: 1099, category: 'Shorts', image: U('1561556943618-502a83852074') },
  { id: '29', name: 'Women\'s Graphic T-Shirt', price: 449, oldPrice: 649, category: 'Clothes', image: U('1503342217485-97f33d42d7da') },
  { id: '30', name: 'Smart Watch - Black', price: 2499, oldPrice: 3299, category: 'Watches', image: U('1508685096489-7cfde5211b6d') },
  { id: '31', name: 'Kajal & Eyeliner Combo', price: 349, oldPrice: 499, category: 'Cosmetics', image: U('1599305090598-fe179d501227') },
  { id: '32', name: 'Gold Plated Bracelet', price: 599, oldPrice: 899, category: 'Jewellery', image: U('1611591437247-ca3f5ad68938') },
  { id: '33', name: 'Men\'s Sports Shoes', price: 1999, oldPrice: 2699, category: 'Sports', image: U('1560769629-9d512cf51102') },
  { id: '34', name: 'Women\'s Saree Blouse', price: 549, oldPrice: 799, category: 'Clothes', image: U('1617019114533-b1d0ff9600d8') },
  { id: '35', name: 'Men\'s Denim Jacket', price: 1699, oldPrice: 2199, category: 'Jackets', image: U('1516257984596-77c5c44c79f4') },
  // Electronics
  { id: '36', name: 'Wireless Bluetooth Earbuds', price: 1999, oldPrice: 2799, category: 'Electronics', image: 'images/earbuds.png', description: 'Crystal-clear sound with active noise cancellation. Long battery life and comfortable fit for all-day use.', features: ['Active noise cancellation', '20hr total battery', 'IPX5 water resistant', 'Touch controls'], materials: 'Plastic, silicone tips', specifications: 'Driver: 10mm | Bluetooth 5.2 | Charging: USB-C' },
  { id: '37', name: 'Portable Power Bank 20000mAh', price: 1499, oldPrice: 1999, category: 'Electronics', image: 'images/power_bank.png', description: 'Fast-charging power bank for phones and tablets. Dual USB output and LED indicator.', features: ['20000mAh capacity', 'Dual USB output', 'Fast charge 18W', 'LED display'], materials: 'ABS plastic, lithium polymer', specifications: 'Input: 5V/2A | Output: 5V/3A | Weight: 380g' },
  { id: '38', name: 'USB-C Laptop Charger 65W', price: 1299, oldPrice: 1699, category: 'Electronics', image: 'images/laptop_charger.png', description: 'Universal 65W USB-C PD charger for laptops, tablets and phones. Compact and travel-friendly.', features: ['65W Power Delivery', 'Multi-device compatible', 'Foldable pins', 'Overheat protection'], materials: 'Plastic, copper', specifications: 'Input: 100–240V | Output: 5V–20V | Cable: 1.5m' },
  { id: '39', name: 'Wireless Mouse - Ergonomic', price: 699, oldPrice: 999, category: 'Electronics', image: 'images/wireless_mouse.png', description: 'Comfortable wireless mouse with precise tracking. Silent clicks and long battery life.', features: ['2.4GHz wireless', 'Ergonomic design', '18 months battery', 'Silent clicks'], materials: 'Plastic, rubber', specifications: 'DPI: 1600 | Connection: USB receiver | Range: 10m' },
  { id: '40', name: 'Mechanical Gaming Keyboard', price: 3499, oldPrice: 4499, category: 'Electronics', image: 'images/gaming_keyboard.png', description: 'RGB backlit mechanical keyboard with responsive keys. Ideal for gaming and typing.', features: ['RGB backlight', 'Mechanical switches', 'N-key rollover', 'Dedicated media keys'], materials: 'ABS keycaps, metal plate', specifications: 'Layout: Full size | Switch: Blue/Red | USB wired' },
  { id: '41', name: 'HD Webcam 1080p', price: 2499, oldPrice: 3299, category: 'Electronics', image: 'images/webcam.png', description: 'Full HD webcam with built-in microphone. Perfect for video calls and streaming.', features: ['1080p 30fps', 'Built-in mic', 'Auto focus', 'Clip-on design'], materials: 'Plastic', specifications: 'Resolution: 1920×1080 | Interface: USB 2.0' },
  { id: '42', name: 'Tablet Stand - Adjustable', price: 599, oldPrice: 849, category: 'Electronics', image: 'https://placehold.co/400x400/eeeeee/333333?text=Tablet+Stand', description: 'Sturdy adjustable stand for tablets and phones. Multiple viewing angles.', features: ['360° rotation', 'Non-slip base', 'Fits 4–12" devices', 'Aluminium build'], materials: 'Aluminium, silicone', specifications: 'Max load: 2kg | Height: 8–25cm' },
  { id: '43', name: 'Phone Holder with Ring Light', price: 899, oldPrice: 1299, category: 'Electronics', image: 'https://placehold.co/400x400/eeeeee/333333?text=Ring+Light', description: 'Adjustable phone holder with built-in ring light for vlogs and video calls.', features: ['3-level ring light', 'Flexible gooseneck', 'Universal phone clip', 'USB powered'], materials: 'Plastic, metal', specifications: 'Light: LED | Power: 5V USB' }
];

// ——— Currency (default INR for India) ———
function getPreferredCurrency() {
  return localStorage.getItem(STORAGE_KEYS.CURRENCY) || 'INR';
}

function setPreferredCurrency(code) {
  if (CURRENCIES[code]) localStorage.setItem(STORAGE_KEYS.CURRENCY, code);
}

function formatPrice(amount) {
  const code = getPreferredCurrency();
  const c = CURRENCIES[code] || CURRENCIES.INR;
  const value = (Number(amount) * c.rate);
  const formatted = code === 'INR' ? Math.round(value).toLocaleString('en-IN') : value.toFixed(2);
  return c.symbol + formatted;
}

// ——— Language ———
function getPreferredLanguage() {
  return localStorage.getItem(STORAGE_KEYS.LANGUAGE) || 'en';
}

function setPreferredLanguage(code) {
  if (LANGUAGES[code] !== undefined) localStorage.setItem(STORAGE_KEYS.LANGUAGE, code);
}

// ——— Categories: get products by slug ———
function getProductsByCategory(slug) {
  const categories = CATEGORY_SLUG_MAP[slug];
  if (!categories || !categories.length) return getAllProducts();
  const all = getAllProducts();
  return all.filter(p => categories.includes(p.category));
}

function getCategoryLabel(slug) {
  return CATEGORY_LABELS[slug] || 'All Products';
}

function getCategoryProductCount(slug) {
  return getProductsByCategory(slug).length;
}

// ——— Product display details (description, features, materials, specifications) ———
function getProductDisplayDetails(product) {
  if (!product) return { description: '', features: [], materials: '', specifications: '' };
  const def = DEFAULT_DESCRIPTIONS[product.category];
  return {
    description: product.description || (def && def.description) || product.category || '',
    features: Array.isArray(product.features) ? product.features : (def && def.features) || [],
    materials: product.materials || (def && def.materials) || '',
    specifications: product.specifications || (def && def.specifications) || ''
  };
}

// ——— Wishlist ———
function getWishlist() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.WISHLIST);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setWishlist(ids) {
  localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(ids));
}

function addToWishlist(productId) {
  const list = getWishlist();
  const id = String(productId);
  if (list.includes(id)) return;
  list.push(id);
  setWishlist(list);
}

function removeFromWishlist(productId) {
  setWishlist(getWishlist().filter(id => String(id) !== String(productId)));
}

function isInWishlist(productId) {
  return getWishlist().includes(String(productId));
}

function getWishlistCount() {
  return getWishlist().length;
}

// ——— Admin products ———
function getAdminProducts() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ADMIN_PRODUCTS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAdminProducts(products) {
  localStorage.setItem(STORAGE_KEYS.ADMIN_PRODUCTS, JSON.stringify(products));
}

function getAllProducts() {
  return [...DEFAULT_PRODUCTS, ...getAdminProducts()];
}

function getProductById(id) {
  const found = DEFAULT_PRODUCTS.find(p => String(p.id) === String(id));
  if (found) return found;
  return getAdminProducts().find(p => String(p.id) === String(id)) || null;
}

function addAdminProduct(product) {
  const admin = getAdminProducts();
  const maxId = Math.max(0, ...DEFAULT_PRODUCTS.map(p => parseInt(p.id, 10) || 0), ...admin.map(p => parseInt(p.id, 10) || 0));
  const newId = String(maxId + 1);
  const newProduct = { id: newId, ...product, oldPrice: product.oldPrice || product.price };
  if (!newProduct.image) newProduct.image = U('1542291026-7eec264c27ff');
  admin.push(newProduct);
  saveAdminProducts(admin);
  return newProduct;
}

function removeAdminProduct(id) {
  saveAdminProducts(getAdminProducts().filter(p => String(p.id) !== String(id)));
}

// ——— Cart ———
function getCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CART);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setCart(items) {
  localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(items));
}

function addToCart(productId, quantity = 1) {
  const cart = getCart();
  const existing = cart.find(item => String(item.id) === String(productId));
  if (existing) existing.quantity += quantity;
  else cart.push({ id: String(productId), quantity });
  setCart(cart);
}

function updateCartItemQuantity(productId, quantity) {
  if (quantity <= 0) return removeFromCart(productId);
  const cart = getCart();
  const item = cart.find(i => String(i.id) === String(productId));
  if (item) item.quantity = quantity;
  setCart(cart);
}

function removeFromCart(productId) {
  setCart(getCart().filter(i => String(i.id) !== String(productId)));
}

function clearCart() {
  setCart([]);
}

function getCartCount() {
  return getCart().reduce((sum, i) => sum + (i.quantity || 0), 0);
}

// ——— User ———
function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function setCurrentUser(user) {
  if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
  else localStorage.removeItem(STORAGE_KEYS.USER);
}

// ——— Checkout: addresses & orders ———
function getAddresses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ADDRESSES);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveAddresses(list) {
  localStorage.setItem(STORAGE_KEYS.ADDRESSES, JSON.stringify(list || []));
}

function getOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveOrders(list) {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(list || []));
}

function addOrder(order) {
  const all = getOrders();
  const id = 'ORD-' + String(all.length + 1).padStart(4, '0');
  const createdAt = new Date().toISOString();
  const steps = ['Order Placed', 'Order Confirmed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered'];
  const newOrder = {
    id,
    createdAt,
    steps,
    currentStepIndex: 1,
    ...order
  };
  all.unshift(newOrder);
  saveOrders(all);
  return newOrder;
}
