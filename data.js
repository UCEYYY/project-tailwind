const SITE_NAME = 'HIMMEL MART';

const products = [
  {
    id: 1,
    name: 'Cute Desk Organizer Set',
    category: 'stationery',
    price: 49000,
    originalPrice: 59000,
    image: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=300&fit=crop',
    description: 'Set organizer meja dengan warna pastel',
    stock: 55,
    rating: 5,
    reviews: 78,
    discount: 17
  },
  {
    id: 2,
    name: 'Power Drill',
    category: 'tools',
    price: 299000,
    image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop',
    description: 'Mesin bor profesional 20V dengan baterai',
    stock: 18,
    rating: 5,
    reviews: 102,
    discount: 0
  },
  {
    id: 3,
    name: 'Cartoon Sticky Notes Pack',
    category: 'stationery',
    price: 18000,
    image: 'https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=400&h=300&fit=crop',
    description: 'Tumpukan sticky notes lucu berbagai warna',
    stock: 150,
    rating: 4,
    reviews: 156,
    discount: 0
  },
  {
    id: 4,
    name: 'Portable Phone Stand',
    category: 'accessories',
    price: 29000,
    image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=400&h=300&fit=crop',
    description: 'Stand HP lipat dengan desain minimalis',
    stock: 120,
    rating: 4,
    reviews: 89,
    discount: 10
  },
  {
    id: 5,
    name: 'Stainless Steel Organizer Box',
    category: 'home',
    price: 89000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    description: 'Kotak penyimpanan stainless steel premium',
    stock: 42,
    rating: 5,
    reviews: 67,
    discount: 12
  },
  {
    id: 6,
    name: 'Complete Tool Set 40pcs',
    category: 'tools',
    price: 199000,
    image: 'https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?w=400&h=300&fit=crop',
    description: 'Set alat lengkap 40 pcs untuk berbagai pekerjaan',
    stock: 28,
    rating: 5,
    reviews: 134,
    discount: 15
  },
  {
    id: 7,
    name: 'Kawaii Gel Pen Set',
    category: 'stationery',
    price: 35000,
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&h=300&fit=crop',
    description: 'Set pulpen gel 12 warna dengan desain lucu',
    stock: 95,
    rating: 4,
    reviews: 112,
    discount: 20
  },
  {
    id: 8,
    name: 'Adjustable Hanging Shelf',
    category: 'home',
    price: 149000,
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop',
    description: 'Rak gantung dapat disesuaikan dengan beban 10kg',
    stock: 35,
    rating: 5,
    reviews: 91,
    discount: 8
  },
  {
    id: 9,
    name: 'Miniature Plant Pot',
    category: 'accessories',
    price: 24000,
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400&h=300&fit=crop',
    description: 'Pot tanaman mini dengan desain aesthetic',
    stock: 110,
    rating: 4,
    reviews: 73,
    discount: 15
  },
  {
    id: 10,
    name: 'LED Work Light',
    category: 'tools',
    price: 159000,
    image: 'https://images.unsplash.com/photo-1621905252472-943afaa20e20?w=400&h=300&fit=crop',
    description: 'Lampu kerja LED 40W dengan tripod',
    stock: 44,
    rating: 5,
    reviews: 126,
    discount: 10
  },
  {
    id: 11,
    name: 'Storage Box Set 3in1',
    category: 'home',
    price: 65000,
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    description: 'Set kotak penyimpanan 3 ukuran berbeda',
    stock: 68,
    rating: 4,
    reviews: 94,
    discount: 18
  },
  {
    id: 12,
    name: 'Decorative Phone Charger Holder',
    category: 'accessories',
    price: 32000,
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&h=300&fit=crop',
    description: 'Tempat pengisian daya dengan tempat hp terintegrasi',
    stock: 86,
    rating: 4,
    reviews: 58,
    discount: 12
  }
];

const cart = {
  items: [],

  init() {
    const saved = localStorage.getItem('cart');
    this.items = saved ? JSON.parse(saved) : [];
  },

  add(product, quantity = 1) {
    const existing = this.items.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ ...product, quantity });
    }
    this.save();
    this.updateUI();
  },

  remove(productId) {
    this.items = this.items.filter(item => item.id !== productId);
    this.save();
    this.updateUI();
  },

  clear() {
    this.items = [];
    this.save();
    this.updateUI();
  },

  getTotal() {
    return this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  },

  getCount() {
    return this.items.reduce((count, item) => count + item.quantity, 0);
  },

  save() {
    localStorage.setItem('cart', JSON.stringify(this.items));
  },

  updateUI() {
    const badges = document.querySelectorAll('[data-cart-count]');
    badges.forEach(badge => badge.textContent = this.getCount());
  }
};

function formatCurrency(amount) {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0
  }).format(amount);
}

function getProduct(id) {
  return products.find(p => p.id === id);
}

function showNotification(message, type = 'success') {
  const id = Date.now();
  const notification = document.createElement('div');
  notification.id = `notification-${id}`;

  const bgColor = type === 'success' ? 'bg-green-500' : 'bg-red-500';
  notification.className = `fixed top-4 right-4 ${bgColor} text-white px-6 py-3 rounded-lg shadow-lg z-50`;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

cart.init();
