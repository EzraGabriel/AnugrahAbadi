import React from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Award,
  Box,
  Check,
  Menu,
  MessageCircle,
  Minus,
  PackageCheck,
  Plus,
  Search,
  ShieldCheck,
  ShoppingCart,
  Truck,
  X,
} from "lucide-react";
import "./styles.css";
import heroHardwareImage from "./assets/grazel-hero-hardware.png";
import boltHexM8 from "./assets/bolt-hex-m8.png";
import nutHexM10 from "./assets/nut-hex-m10.png";
import screwSdsPan from "./assets/screw-sds-pan.png";
import washerFlatM8 from "./assets/washer-flat-m8.png";
import anchorExpansionM10 from "./assets/anchor-expansion-m10.png";
import wrenchCombination12mm from "./assets/wrench-combination-12mm.png";

function ProductScene() {
  return (
    <div className="scene hero-image-scene">
      <img
        src={heroHardwareImage}
        alt="Baut hexagon baja, mur, ring plat, dan sekrup di atas meja kerja industrial"
      />
    </div>
  );
}
const WA_PHONE = "6281230011297"; // Ganti dengan nomor WhatsApp toko, format internasional tanpa +.
const categories = ["Semua", "Baut", "Mur", "Sekrup", "Ring", "Perkakas"];
const products = [
  {
    id: 1,
    name: "Baut Hexagon Stainless M8",
    category: "Baut",
    detail: "Stainless 304 · 10 pcs",
    price: 18000,
    art: "bolt",
    badge: "Terlaris",
  },
  {
    id: 2,
    name: "Mur Hexagon M10",
    category: "Mur",
    detail: "Galvanis · 20 pcs",
    price: 14000,
    art: "nut",
    badge: "Stok tersedia",
  },
  {
    id: 3,
    name: "Sekrup SDS Kepala Pan",
    category: "Sekrup",
    detail: "Zinc plated · 50 pcs",
    price: 22000,
    art: "screw",
    badge: "Pilihan teknisi",
  },
  {
    id: 4,
    name: "Ring Plat Stainless M8",
    category: "Ring",
    detail: "Stainless 304 · 25 pcs",
    price: 12000,
    art: "washer",
    badge: "Stok tersedia",
  },
  {
    id: 5,
    name: "Baut Angkur Expansion M10",
    category: "Baut",
    detail: "Baja galvanis · 4 pcs",
    price: 28000,
    art: "anchor",
    badge: "Heavy duty",
  },
  {
    id: 6,
    name: "Kunci Pas Kombinasi 12 mm",
    category: "Perkakas",
    detail: "Chrome vanadium · 1 pcs",
    price: 35000,
    art: "tool",
    badge: "Pilihan teknisi",
  },
];
const productImages = {
  1: boltHexM8,
  2: nutHexM10,
  3: screwSdsPan,
  4: washerFlatM8,
  5: anchorExpansionM10,
  6: wrenchCombination12mm,
};
const rupiah = (amount) =>
  new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);

function Logo() {
  return (
    <a href="#home" className="brand" aria-label="Grazel Store, beranda">
      <span className="brand-mark">
        <Box size={24} strokeWidth={2.4} />
      </span>
      <span className="brand-word">
        <b>Anugrah</b>
        <small>Abadi</small>
      </span>
      <span className="brand-divider" />
      <span className="brand-tagline">Toko Baut &amp; Perlengkapan Teknik</span>
    </a>
  );
}

function Header({ page, activeSection, cartCount, onCart }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  return (
    <header className="topbar">
      <Logo />
      <button
        className="mobile-menu"
        aria-label="Buka navigasi"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <Menu />
      </button>
      <nav
        className={`nav-links ${menuOpen ? "nav-open" : ""}`}
        aria-label="Navigasi utama"
      >
        <a
          className={
            page === "home" && activeSection !== "cara-pemesanan"
              ? "active"
              : ""
          }
          href="#home"
          onClick={() => setMenuOpen(false)}
        >
          Home
        </a>
        <a
          className={page === "products" ? "active" : ""}
          href="#/produk"
          onClick={() => setMenuOpen(false)}
        >
          Produk
        </a>
        <a
          className={activeSection === "cara-pemesanan" ? "active" : ""}
          href="#cara-pemesanan"
          onClick={() => setMenuOpen(false)}
        >
          Cara Pemesanan
        </a>
      </nav>
      <div className="header-actions">
        <button
          className="cart"
          onClick={onCart}
          aria-label={`Keranjang, ${cartCount} item`}
        >
          <ShoppingCart size={28} />
          <span>{cartCount}</span>
        </button>
      </div>
    </header>
  );
}

function ProductArt({ type, image, name }) {
  return (
    <div className={`product-art art-${type}`} aria-hidden="true">
      {image ? (
        <img className="product-photo" src={image} alt={name} loading="lazy" />
      ) : (
        <>
          <span className="art-metal" />
          <i />
          <b />
        </>
      )}
    </div>
  );
}

function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-visual">
        <span className="product-badge">{product.badge}</span>
        <ProductArt
          type={product.art}
          image={productImages[product.id]}
          name={product.name}
        />
      </div>
      <div className="product-info">
        <p className="product-category">{product.category}</p>
        <h3>{product.name}</h3>
        <p className="product-detail">{product.detail}</p>
        <div className="product-bottom">
          <strong>{rupiah(product.price)}</strong>
          <button
            onClick={() => onAdd(product)}
            aria-label={`Tambah ${product.name} ke keranjang`}
          >
            <Plus size={18} />
            <span>Tambah</span>
          </button>
        </div>
      </div>
    </article>
  );
}

const categoryDescriptions = {
  Baut: "Hexagon, angkur, dan aneka ukuran untuk konstruksi.",
  Mur: "Mur pengunci dan hexagon untuk sambungan yang kuat.",
  Sekrup: "Sekrup kayu dan SDS dengan pilihan kepala beragam.",
  Ring: "Ring plat dan ring per untuk distribusi beban.",
  Perkakas: "Perkakas tangan untuk pekerjaan teknis sehari-hari.",
};

function CategorySection({ onSelect }) {
  return (
    <section className="category-section" id="categories">
      <div className="section-heading">
        <div>
          <p className="section-kicker">JELAJAHI KATALOG</p>
          <h2>
            Kebutuhan teknik <em>lebih mudah.</em>
          </h2>
          <p className="section-description">
            Pilih kategori untuk melihat pilihan produk yang tersedia.
          </p>
        </div>
        <a className="text-link" href="#/produk">
          Lihat semua produk <ArrowRight size={17} />
        </a>
      </div>
      <div className="home-category-grid">
        {categories
          .filter((item) => item !== "Semua")
          .map((item, index) => (
            <button
              className="home-category-card"
              key={item}
              onClick={() => onSelect(item)}
            >
              <span className="category-number">0{index + 1}</span>
              <span className="category-symbol">
                <Box size={24} />
              </span>
              <b>{item}</b>
              <small>{categoryDescriptions[item]}</small>
              <span className="category-count">
                {products.filter((product) => product.category === item).length}{" "}
                pilihan produk <ArrowRight size={15} />
              </span>
            </button>
          ))}
      </div>
    </section>
  );
}

function OrderGuide() {
  const steps = [
    {
      number: "01",
      title: "Pilih produk",
      description: "Jelajahi kategori dan temukan kebutuhan teknikmu.",
      icon: Box,
    },
    {
      number: "02",
      title: "Atur keranjang",
      description: "Tambahkan produk dan sesuaikan jumlah pesanan.",
      icon: ShoppingCart,
    },
    {
      number: "03",
      title: "Kirim pesanan",
      description: "Checkout lewat WhatsApp untuk konfirmasi stok dan ongkir.",
      icon: MessageCircle,
    },
  ];
  return (
    <section className="order-guide" id="cara-pemesanan">
      <div className="order-guide-heading">
        <p className="section-kicker">MUDAH &amp; PRAKTIS</p>
        <h2>
          Cara <em>Pemesanan</em>
        </h2>
        <p>Belanja kebutuhan baut cukup dalam tiga langkah.</p>
      </div>
      <div className="order-step-grid">
        {steps.map(({ number, title, description, icon: Icon }) => (
          <article className="order-step" key={number}>
            <span className="order-step-number">{number}</span>
            <span className="order-step-icon">
              <Icon size={21} />
            </span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
      <a className="order-guide-link" href="#/produk">
        Mulai pilih produk <ArrowRight size={16} />
      </a>
    </section>
  );
}

function ProductsPage({
  search,
  setSearch,
  onSearch,
  category,
  setCategory,
  onAdd,
}) {
  const visibleProducts = products.filter(
    (product) =>
      (category === "Semua" || product.category === category) &&
      `${product.name} ${product.category} ${product.detail}`
        .toLowerCase()
        .includes(search.toLowerCase()),
  );
  return (
    <section className="products-page" id="products">
      <div className="products-page-heading">
        <div>
          <p className="section-kicker">KATALOG GRAZEL STORE</p>
          <h1>
            Produk untuk <em>setiap kebutuhan.</em>
          </h1>
          <p>
            Temukan baut, mur, sekrup, ring, dan perlengkapan teknik dari
            pilihan kami.
          </p>
        </div>
        <div className="product-total">
          <Box size={20} />
          <span>
            <b>{visibleProducts.length}</b> produk ditemukan
          </span>
        </div>
      </div>
      <form className="product-page-search" role="search" onSubmit={onSearch}>
        <Search size={19} />
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder="Cari nama produk, ukuran, atau kategori..."
          aria-label="Cari produk"
        />
        <button type="submit">Cari Produk</button>
      </form>
      <div className="catalog-layout">
        <aside className="category-sidebar" id="categories">
          <h3>Kategori produk</h3>
          <p>Filter produk berdasarkan kategori</p>
          <div className="category-list">
            {categories.map((item) => (
              <button
                key={item}
                className={category === item ? "selected" : ""}
                onClick={() => setCategory(item)}
              >
                {item}
                <ArrowRight size={15} />
              </button>
            ))}
          </div>
          <div className="sidebar-note">
            <ShieldCheck />
            <b>Butuh ukuran khusus?</b>
            <span>Hubungi tim kami untuk bantuan memilih produk.</span>
            <a
              href={`https://wa.me/${WA_PHONE}`}
              target="_blank"
              rel="noreferrer"
            >
              Tanya via WhatsApp <ArrowRight size={14} />
            </a>
          </div>
        </aside>
        <div className="product-results">
          <div className="results-caption">
            <span>{category === "Semua" ? "Semua kategori" : category}</span>
            <span>{visibleProducts.length} produk</span>
          </div>
          <div className="product-grid">
            {visibleProducts.length ? (
              visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAdd={onAdd} />
              ))
            ) : (
              <div className="no-results">
                <Search />
                <h3>Produk tidak ditemukan</h3>
                <p>Coba kata kunci atau kategori lain.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

function CartDrawer({ cart, onClose, onChange }) {
  const entries = Object.values(cart);
  const total = entries.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const checkout = () => {
    const lines = entries
      .map(
        (item) =>
          `• ${item.name} (${item.detail}) x${item.quantity} — ${rupiah(item.price * item.quantity)}`,
      )
      .join("\n");
    const message = `Halo Grazel Store, saya ingin memesan:\n\n${lines}\n\nTotal sementara: ${rupiah(total)}\n\nMohon konfirmasi ketersediaan dan ongkir. Terima kasih.`;
    window.open(
      `https://wa.me/${WA_PHONE}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };
  return (
    <div
      className="drawer-backdrop"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <aside className="cart-drawer" aria-label="Keranjang belanja">
        <div className="drawer-head">
          <div>
            <p>GRAZEL STORE</p>
            <h2>
              Keranjang Belanja{" "}
              <span>({entries.reduce((n, item) => n + item.quantity, 0)})</span>
            </h2>
          </div>
          <button
            className="icon-button"
            onClick={onClose}
            aria-label="Tutup keranjang"
          >
            <X />
          </button>
        </div>
        {entries.length ? (
          <>
            <div className="cart-items">
              {entries.map((item) => (
                <div className="cart-item" key={item.id}>
                  <div className="cart-thumb">
                    <ProductArt
                      type={item.art}
                      image={productImages[item.id]}
                      name={item.name}
                    />
                  </div>
                  <div className="cart-item-copy">
                    <b>{item.name}</b>
                    <small>{item.detail}</small>
                    <strong>{rupiah(item.price * item.quantity)}</strong>
                    <div className="quantity">
                      <button
                        onClick={() => onChange(item, -1)}
                        aria-label="Kurangi jumlah"
                      >
                        <Minus size={14} />
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() => onChange(item, 1)}
                        aria-label="Tambah jumlah"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                  <button
                    className="remove-item"
                    onClick={() => onChange(item, -item.quantity, true)}
                    aria-label={`Hapus ${item.name}`}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
            <div className="drawer-foot">
              <div className="subtotal">
                <span>Subtotal</span>
                <b>{rupiah(total)}</b>
              </div>
              <p>Ongkir dikonfirmasi melalui WhatsApp.</p>
              <button className="checkout-button" onClick={checkout}>
                <MessageCircle size={19} /> Checkout via WhatsApp{" "}
                <ArrowRight size={18} />
              </button>
            </div>
          </>
        ) : (
          <div className="empty-cart">
            <ShoppingCart size={38} />
            <h3>Keranjang masih kosong</h3>
            <p>Tambahkan produk yang kamu perlukan.</p>
            <button onClick={onClose}>Lihat produk</button>
          </div>
        )}
      </aside>
    </div>
  );
}

function App() {
  const readHash = () => {
    const [route, queryString = ""] = window.location.hash.slice(1).split("?");
    const params = new URLSearchParams(queryString);
    return {
      page: route === "/produk" ? "products" : "home",
      section: route === "cara-pemesanan" ? "cara-pemesanan" : route || "home",
      search: params.get("q") || "",
      category: params.get("kategori") || "Semua",
    };
  };
  const [page, setPage] = React.useState(() => readHash().page);
  const [activeSection, setActiveSection] = React.useState(
    () => readHash().section,
  );
  const [search, setSearch] = React.useState(() => readHash().search);
  const [category, setCategory] = React.useState(() => readHash().category);
  const [cart, setCart] = React.useState({});
  const [cartOpen, setCartOpen] = React.useState(false);

  React.useEffect(() => {
    const syncPage = () => {
      const route = readHash();
      setPage(route.page);
      setActiveSection(route.section);
      setSearch(route.search);
      setCategory(route.category);
    };
    window.addEventListener("hashchange", syncPage);
    return () => window.removeEventListener("hashchange", syncPage);
  }, []);

  const handleSearch = (event) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (search.trim()) params.set("q", search.trim());
    window.location.hash = `/produk${params.size ? `?${params.toString()}` : ""}`;
  };
  const openCategory = (item) => {
    const params = new URLSearchParams({ kategori: item });
    window.location.hash = `/produk?${params.toString()}`;
  };
  const addToCart = (product) =>
    setCart((current) => ({
      ...current,
      [product.id]: {
        ...product,
        quantity: (current[product.id]?.quantity || 0) + 1,
      },
    }));
  const changeQuantity = (item, amount, remove = false) =>
    setCart((current) => {
      const next = { ...current };
      if (remove || (next[item.id]?.quantity || 0) + amount <= 0)
        delete next[item.id];
      else
        next[item.id] = {
          ...next[item.id],
          quantity: next[item.id].quantity + amount,
        };
      return next;
    });
  const cartCount = Object.values(cart).reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  return (
    <main>
      <Header
        page={page}
        activeSection={activeSection}
        cartCount={cartCount}
        onCart={() => setCartOpen(true)}
      />
      {page === "home" ? (
        <>
          <section className="hero" id="home">
            <div className="hero-copy">
              <div className="eyebrow">
                TOKO BAUT &amp; PERLENGKAPAN TEKNIK <span />
              </div>
              <h1>
                <span>Solusi Kebutuhan</span>
                <span>Baut, Mur, dan</span>
                <span className="hero-heading-accent">
                  Perlengkapan Teknik.
                </span>
              </h1>
              <p className="intro">
                Tersedia berbagai jenis baut, mur, sekrup, ring, dan aksesori
                teknik untuk kebutuhan industri, proyek, maupun rumah tangga.
              </p>
              <div className="hero-buttons">
                <a className="button button-primary" href="#categories">
                  <ShoppingCart size={20} /> Belanja Sekarang{" "}
                  <ArrowRight size={20} />
                </a>
                <a
                  className="button button-outline"
                  href={`https://wa.me/${WA_PHONE}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={21} /> Chat via WhatsApp
                </a>
              </div>
              <div className="benefits">
                <div>
                  <Award />
                  <span>
                    Kualitas
                    <br />
                    Terjamin
                  </span>
                </div>
                <div>
                  <Truck />
                  <span>
                    Pengiriman
                    <br />
                    Cepat
                  </span>
                </div>
                <div>
                  <ShieldCheck />
                  <span>
                    Stok
                    <br />
                    Lengkap
                  </span>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="visual-grid" />
              <div className="visual-label">
                <span className="live-dot" /> INDUSTRIAL GRADE <b>FASTENERS</b>
              </div>
              <ProductScene />
              <div className="visual-caption">
                <b>BUILT FOR THE JOB.</b>
                <span>Keandalan untuk setiap kebutuhan.</span>
              </div>
              <div className="visual-corner" />
            </div>
          </section>
          <section className="trust-strip">
            <div>
              <PackageCheck />
              <span>
                <b>Siap untuk kebutuhan proyek</b>
                <small>Produk pilihan dengan spesifikasi jelas</small>
              </span>
            </div>
            <div>
              <Check />
              <span>
                <b>Belanja mudah &amp; cepat</b>
                <small>Pesan langsung melalui WhatsApp</small>
              </span>
            </div>
            <div>
              <Box />
              <span>
                <b>Beragam ukuran tersedia</b>
                <small>Temukan produk yang tepat</small>
              </span>
            </div>
          </section>
          <CategorySection onSelect={openCategory} />
          <OrderGuide />
        </>
      ) : (
        <ProductsPage
          search={search}
          setSearch={setSearch}
          onSearch={handleSearch}
          category={category}
          setCategory={setCategory}
          onAdd={addToCart}
        />
      )}
      <footer className="footer">
        <div className="footer-cta">
          <div className="footer-cta-copy">
            <span className="footer-kicker">BANTUAN PRODUK</span>
            <h2>Butuh baut yang tepat untuk pekerjaanmu?</h2>
            <p>
              Tanyakan ukuran, material, dan ketersediaan produk langsung kepada
              tim Grazel Store.
            </p>
          </div>
          <a
            className="footer-cta-button"
            href={`https://wa.me/${WA_PHONE}`}
            target="_blank"
            rel="noreferrer"
          >
            <MessageCircle size={19} /> Chat via WhatsApp{" "}
            <ArrowRight size={17} />
          </a>
        </div>
        <div className="footer-main">
          <div className="footer-brand-block">
            <Logo />
            <p>
              Solusi baut dan perlengkapan teknik untuk kebutuhan industri,
              proyek, dan rumah tangga.
            </p>
            <span className="footer-promise">
              <ShieldCheck size={17} /> Pilihan produk yang bisa diandalkan
            </span>
          </div>
          <div className="footer-column">
            <h3>Jelajahi</h3>
            <a href="#home">Beranda</a>
            <a href="#/produk">Semua Produk</a>
            <a href="#categories">Kategori</a>
          </div>
          <div className="footer-column">
            <h3>Kategori</h3>
            {categories
              .filter((item) => item !== "Semua")
              .map((item) => (
                <a
                  key={item}
                  href={`#/produk?kategori=${encodeURIComponent(item)}`}
                >
                  {item}
                </a>
              ))}
          </div>
          <div className="footer-contact">
            <h3>Hubungi Kami</h3>
            <p>Perlu rekomendasi produk atau ukuran khusus?</p>
            <a
              href={`https://wa.me/${WA_PHONE}`}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} /> Konsultasi lewat WhatsApp
            </a>
            <small>Senang membantu kebutuhan proyekmu.</small>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Grazel Store. Semua hak dilindungi.</span>
          <span>Toko Baut &amp; Perlengkapan Teknik</span>
        </div>
      </footer>
      {cartOpen && (
        <CartDrawer
          cart={cart}
          onClose={() => setCartOpen(false)}
          onChange={changeQuantity}
        />
      )}
    </main>
  );
}
createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
