
import { useState } from 'react';
import OffersSection from './OffersSection';
import {
  Search, ShoppingCart, UserRound, MapPin, Menu,
  ChevronLeft, Truck, ShieldCheck, Headset, Plus,
  Minus, Heart, Tag, Store
} from 'lucide-react';

const categories = [
  { name: 'البقالة والمواد الغذائية', icon: '🛒' },
  { name: 'الخضار والفاكهة', icon: '🥬' },
  { name: 'اللحوم والدواجن', icon: '🥩' },
  { name: 'الأسماك والمأكولات البحرية', icon: '🐟' },
  { name: 'الألبان والبيض', icon: '🥛' },
  { name: 'المجمدات', icon: '🧊' },
  { name: 'المشروبات والعصائر', icon: '🧃' },
  { name: 'المنظفات', icon: '🧼' },
  { name: 'العناية الشخصية', icon: '🧴' },
  { name: 'الأدوات المنزلية', icon: '🏠' },
  { name: 'المطبخ والأجهزة', icon: '🍳' },
  { name: 'التجميل', icon: '💄' },
];

const products = [
  { id: 1, name: 'زيت عباد الشمس', category: 'الزيوت', price: 75, unit: 'زجاجة 1 لتر', emoji: '🫒', oldPrice: 85 },
  { id: 2, name: 'أرز أبيض فاخر', category: 'الحبوب', price: 32, unit: 'كيلو', emoji: '🍚', oldPrice: 38 },
  { id: 3, name: 'لبن كامل الدسم', category: 'الألبان', price: 38, unit: 'عبوة 1 لتر', emoji: '🥛', oldPrice: 42 },
  { id: 4, name: 'سكر أبيض', category: 'البقالة', price: 30, unit: 'كيلو', emoji: '🍬', oldPrice: 35 },
];

type CartItem = typeof products[number] & { quantity: number };

function App() {
  const [search, setSearch] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [menuOpen, setMenuOpen] = useState(false);

  const addToCart = (product: typeof products[number]) => {
    setCart(current => {
      const exists = current.find(item => item.id === product.id);

      if (exists) {
        return current.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...current, { ...product, quantity: 1 }];
    });
  };

  const changeQuantity = (id: number, amount: number) => {
    setCart(current =>
      current
        .map(item =>
          item.id === id
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.includes(search);
    const matchesCategory =
      activeCategory === 'الكل' ||
      product.category === activeCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app" dir="rtl">
      <div className="top-strip">
        أهلاً بك في تافيلا | عروض مميزة وتوصيل لحد باب البيت
      </div>

      <header className="header">
        <div className="header-main">
          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={23} />
          </button>

          <a className="brand" href="#">
            <div className="brand-symbol">T</div>
            <div>
              <strong>TAVILA</strong>
              <span>تافيلا</span>
            </div>
          </a>

          <div className="delivery-location">
            <MapPin size={19} />
            <div>
              <small>التوصيل إلى</small>
              <strong>بورسعيد</strong>
            </div>
          </div>

          <div className="search-box">
            <Search size={20} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="بتدور على إيه؟ ابحث عن منتجك..."
            />
            <button>بحث</button>
          </div>

          <button className="header-action">
            <UserRound size={22} />
            <span>حسابي</span>
          </button>

          <button
            className="header-action cart-action"
            onClick={() =>
              document.getElementById('cart')?.scrollIntoView({
                behavior: 'smooth'
              })
            }
          >
            <ShoppingCart size={23} />
            <span>السلة</span>
            {cartCount > 0 && (
              <b className="cart-count">{cartCount}</b>
            )}
          </button>
        </div>

        <nav className={`navigation ${menuOpen ? 'navigation-open' : ''}`}>
          <a href="#">الرئيسية</a>
          <a href="#categories">الأقسام</a>
          <a href="#offers">العروض</a>
          <a href="#products">المنتجات</a>
          <a href="#business">قطاع الأعمال والجملة</a>
          <a href="#footer">اتصل بنا</a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">مرحباً بك في عالم تافيلا</span>

            <h1>
              كل احتياجاتك
              <br />
              <span>في مكان واحد</span>
            </h1>

            <p>
              تسوق كل ما تحتاجه للبيت أو لنشاطك التجاري،
              بأسعار التجزئة والجملة ومن مكان واحد.
            </p>

            <div className="hero-buttons">
              <a href="#products" className="primary-button">
                تسوق الآن
              </a>
              <a href="#business" className="secondary-button">
                طلبات الجملة
              </a>
            </div>
          </div>

          <div className="hero-art">
            <div className="hero-circle">
              <span>🛍️</span>
              <span>🥬</span>
              <span>🍎</span>
              <span>🥛</span>
              <span>🍞</span>
            </div>
            <div className="hero-badge">تجربة تسوق أسهل</div>
          </div>
        </section>

        <section className="benefits">
          <div>
            <Truck />
            <span>
              <strong>توصيل للمنزل</strong>
              <small>اطلب واحنا نوصلك</small>
            </span>
          </div>

          <div>
            <ShieldCheck />
            <span>
              <strong>جودة موثوقة</strong>
              <small>منتجات مختارة بعناية</small>
            </span>
          </div>

          <div>
            <Tag />
            <span>
              <strong>أسعار منافسة</strong>
              <small>عروض للجملة والتجزئة</small>
            </span>
          </div>

          <div>
            <Headset />
            <span>
              <strong>خدمة العملاء</strong>
              <small>دايماً في خدمتك</small>
            </span>
          </div>
        </section>

        <section className="section" id="categories">
          <div className="section-heading">
            <div>
              <span className="section-kicker">اكتشف تافيلا</span>
              <h2>تسوق حسب الأقسام</h2>
            </div>

            <a href="#products">
              عرض المنتجات <ChevronLeft size={17} />
            </a>
          </div>

          <div className="categories-grid">
            {categories.map(category => (
              <button
                className="category-card"
                key={category.name}
                onClick={() => {
                  setActiveCategory(category.name);
                  document
                    .getElementById('products')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <span className="category-icon">{category.icon}</span>
                <strong>{category.name}</strong>
                <ChevronLeft size={16} />
              </button>
            ))}
          </div>
        </section>

        {/* قسم العروض الجديد */}
        <div id="offers">
          <OffersSection />
        </div>

        <section className="section" id="products">
          <div className="section-heading">
            <div>
              <span className="section-kicker">اختياراتنا ليك</span>
              <h2>منتجات مميزة</h2>
            </div>

            <span className="products-note">
              أسعار تجريبية للعرض
            </span>
          </div>

          <div className="product-filters">
            {['الكل', 'الزيوت', 'الحبوب', 'الألبان', 'البقالة'].map(item => (
              <button
                key={item}
                className={
                  activeCategory === item ? 'filter-active' : ''
                }
                onClick={() => setActiveCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="products-grid">
            {filteredProducts.map(product => (
              <article className="product-card" key={product.id}>
                <button className="favorite">
                  <Heart size={18} />
                </button>

                <div className="product-image">{product.emoji}</div>

                <div className="product-info">
                  <small>{product.category}</small>
                  <h3>{product.name}</h3>
                  <span className="product-unit">{product.unit}</span>

                  <div className="price-line">
                    <strong>{product.price} ج.م</strong>
                    <del>{product.oldPrice} ج.م</del>
                  </div>

                  <button
                    className="add-button"
                    onClick={() => addToCart(product)}
                  >
                    <Plus size={17} /> أضف للسلة
                  </button>
                </div>
              </article>
            ))}

            {filteredProducts.length === 0 && (
              <p className="empty-products">
                لا توجد منتجات مطابقة للبحث حالياً.
              </p>
            )}
          </div>
        </section>

        <section className="business-section" id="business">
          <div className="business-icon">
            <Store size={42} />
          </div>

          <div>
            <span>لأصحاب الأنشطة التجارية</span>
            <h2>تافيلا للأعمال والجملة</h2>
            <p>
              حلول توريد وشراء بالكميات، وأسعار مخصصة للتجار
              والشركات والمطاعم.
            </p>
          </div>

          <a href="mailto:info@tavila.com">تواصل معنا</a>
        </section>

        <section className="cart-section" id="cart">
          <div className="section-heading">
            <div>
              <span className="section-kicker">مشترياتك</span>
              <h2>سلة التسوق</h2>
            </div>

            <span>{cartCount} منتج</span>
          </div>

          {cart.length === 0 ? (
            <p className="empty-cart">
              السلة فارغة حالياً. ابدأ التسوق وأضف منتجاتك.
            </p>
          ) : (
            <>
              {cart.map(item => (
                <div className="cart-row" key={item.id}>
                  <span className="cart-product-emoji">
                    {item.emoji}
                  </span>

                  <strong>{item.name}</strong>

                  <div className="quantity-control">
                    <button
                      onClick={() => changeQuantity(item.id, -1)}
                    >
                      <Minus size={15} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => changeQuantity(item.id, 1)}
                    >
                      <Plus size={15} />
                    </button>
                  </div>

                  <strong>
                    {item.price * item.quantity} ج.م
                  </strong>
                </div>
              ))}

              <div className="cart-total">
                <strong>الإجمالي: {cartTotal} ج.م</strong>

                <button
                  onClick={() =>
                    alert('سيتم تفعيل إتمام الطلب بعد ربط نظام الطلبات.')
                  }
                >
                  إتمام الطلب
                </button>
              </div>
            </>
          )}
        </section>
      </main>

      <footer id="footer">
        <div className="footer-brand">
          <strong>TAVILA | تافيلا</strong>
          <p>كل احتياجاتك في مكان واحد</p>
        </div>

        <p>منصة تسوق إلكترونية للجملة والتجزئة.</p>

        <small>
          © {new Date().getFullYear()} TAVILA. جميع الحقوق محفوظة.
        </small>
      </footer>
    </div>
  );
}

export default App;
