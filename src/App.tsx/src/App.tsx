import {
  Search,
  ShoppingCart,
  MapPin,
  UserRound,
  Menu,
  ChevronLeft,
  Truck,
  ShieldCheck,
  Headset,
  Sparkles,
} from 'lucide-react';

const categories = [
  { icon: '🥬', name: 'خضروات وفاكهة', color: '#e8f5e9' },
  { icon: '🥩', name: 'لحوم ودواجن', color: '#fff0e8' },
  { icon: '🐟', name: 'أسماك ومأكولات بحرية', color: '#e5f5ff' },
  { icon: '🥛', name: 'ألبان وأجبان وبيض', color: '#fff8df' },
  { icon: '🍚', name: 'أرز وحبوب وبقوليات', color: '#f4edff' },
  { icon: '🧊', name: 'مجمدات', color: '#e8f5ff' },
  { icon: '🧴', name: 'منظفات وعناية', color: '#e9f7f2' },
  { icon: '🏠', name: 'أدوات منزلية', color: '#fff0f1' },
];

const products = [
  { icon: '🫒', name: 'زيت طعام', detail: 'زيت عباد الشمس', price: 'حسب العبوة' },
  { icon: '🍚', name: 'أرز أبيض', detail: 'أرز عالي الجودة', price: 'حسب الوزن' },
  { icon: '🥚', name: 'بيض طازج', detail: 'بيض مزارع', price: 'حسب العبوة' },
  { icon: '🍗', name: 'دجاج', detail: 'دجاج طازج', price: 'حسب الوزن' },
];

function App() {
  return (
    <div className="app" dir="rtl">
      <div className="top-strip">
        <span>أهلاً بك في تافيلا</span>
        <span>توصيل سريع داخل بورسعيد</span>
      </div>

      <header className="header">
        <div className="brand">
          <div className="brand-symbol">T</div>
          <div>
            <div className="brand-name">TAVILA</div>
            <div className="brand-ar">تافيلا</div>
          </div>
        </div>

        <div className="location">
          <MapPin size={17} />
          <span>التوصيل إلى بورسعيد</span>
        </div>

        <div className="header-actions">
          <button aria-label="حسابي"><UserRound /></button>
          <button aria-label="السلة"><ShoppingCart /></button>
        </div>
      </header>

      <nav className="nav">
        <button><Menu size={18} /> جميع الأقسام</button>
        <a href="#categories">الأقسام</a>
        <a href="#offers">العروض</a>
        <a href="#products">الأكثر طلباً</a>
        <a href="#business">قطاع الأعمال والجملة</a>
      </nav>

      <main>
        <section className="hero">
          <div className="hero-content">
            <span className="hero-label">
              <Sparkles size={15} /> عالم متكامل للتسوق
            </span>
            <h1>كل احتياجاتك<br />في مكان واحد</h1>
            <p>
              تسوق بسهولة من آلاف المنتجات، بأسعار التجزئة والجملة،
              واطلب كل ما تحتاجه لباب بيتك أو لنشاطك التجاري.
            </p>
            <a href="#categories" className="hero-button">
              ابدأ التسوق <ChevronLeft size={19} />
            </a>
          </div>
          <div className="hero-art">
            <div className="hero-circle">
              <span>🛒</span>
              <span className="floating f1">🥑</span>
              <span className="floating f2">🍊</span>
              <span className="floating f3">🥛</span>
              <span className="floating f4">🥖</span>
            </div>
          </div>
        </section>

        <section className="search-section">
          <Search size={21} />
          <input
            type="search"
            placeholder="بتدور على إيه؟ ابحث عن منتج أو قسم..."
          />
          <button>بحث</button>
        </section>

        <section className="features">
          <div><Truck /><span>توصيل لباب البيت</span></div>
          <div><ShieldCheck /><span>تسوق بثقة وأمان</span></div>
          <div><Headset /><span>خدمة عملاء</span></div>
        </section>

        <section className="section" id="categories">
          <div className="section-heading">
            <div>
              <span className="eyebrow">اكتشف تافيلا</span>
              <h2>تسوق حسب الأقسام</h2>
            </div>
            <a href="#categories">كل الأقسام <ChevronLeft size={17} /></a>
          </div>

          <div className="category-grid">
            {categories.map((category) => (
              <button className="category-card" key={category.name}>
                <span
                  className="category-icon"
                  style={{ background: category.color }}
                >
                  {category.icon}
                </span>
                <span>{category.name}</span>
                <ChevronLeft size={16} />
              </button>
            ))}
          </div>
        </section>

        <section className="offer-banner" id="offers">
          <div>
            <span>تسوق أوفر مع تافيلا</span>
            <h2>عروض وتخفيضات<br />تستاهلها</h2>
            <p>تابع أحدث العروض على احتياجاتك اليومية.</p>
          </div>
          <div className="offer-emoji">🎁</div>
        </section>

        <section className="section" id="products">
          <div className="section-heading">
            <div>
              <span className="eyebrow">اختيارات مميزة</span>
              <h2>منتجات تستحق التجربة</h2>
            </div>
            <a href="#products">عرض المزيد <ChevronLeft size={17} /></a>
          </div>

          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.name}>
                <div className="product-image">{product.icon}</div>
                <h3>{product.name}</h3>
                <p>{product.detail}</p>
                <strong>{product.price}</strong>
                <button>قريباً</button>
              </article>
            ))}
          </div>
        </section>

        <section className="business-banner" id="business">
          <div>
            <span>للتجار والمطاعم والشركات</span>
            <h2>تافيلا للأعمال B2B</h2>
            <p>حلول توريد وأسعار جملة واحتياجات نشاطك التجاري في مكان واحد.</p>
          </div>
          <button>اكتشف خدمات الجملة</button>
        </section>
      </main>

      <footer>
        <div className="footer-brand">TAVILA | تافيلا</div>
        <p>كل احتياجاتك في مكان واحد</p>
        <small>© 2026 TAVILA. جميع الحقوق محفوظة.</small>
      </footer>
    </div>
  );
}

export default App;
