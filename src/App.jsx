import { useState, useEffect } from "react";

// ─── DATA ────────────────────────────────────────────────────────────────────
const NAV_ITEMS = [
  { label: "Beranda", id: "beranda" },
  { label: "Tentang", id: "tentang" },
  { label: "Produk", id: "produk" },
  { label: "Testimoni", id: "testimoni" },
  { label: "Kontak", id: "kontak" },
];

const PRODUCTS = [
  {
    emoji: "🎨",
    title: "Batik Tulis",
    desc: "Batik tulis tangan asli Malang dengan motif khas lokal yang unik dan penuh makna budaya.",
    price: "Mulai Rp 250.000",
  },
  {
    emoji: "✨",
    title: "Batik Cap",
    desc: "Batik cap berkualitas tinggi untuk kebutuhan formal dan kasual dengan pilihan motif beragam.",
    price: "Mulai Rp 150.000",
  },
  {
    emoji: "🌺",
    title: "Batik Kombinasi",
    desc: "Perpaduan batik tulis dan cap untuk hasil motif yang unik, mewah, dan bernilai tinggi.",
    price: "Mulai Rp 200.000",
  },
  {
    emoji: "✏️",
    title: "Kustomisasi",
    desc: "Layanan desain motif batik sesuai pesanan untuk korporat, souvenir, dan kebutuhan spesial Anda.",
    price: "Hubungi Kami",
  },
];

const TESTIMONIALS = [
  {
    initial: "B",
    name: "Budi Santoso",
    role: "Pegawai Swasta",
    text: "Kualitas batiknya luar biasa! Motifnya unik dan warnanya tidak mudah pudar. Sangat puas dan pasti akan beli lagi.",
  },
  {
    initial: "S",
    name: "Siti Rahayu",
    role: "Guru SD",
    text: "Saya memesan batik untuk seragam kantor. Hasilnya memuaskan, pengirimannya cepat, dan pelayanannya sangat ramah. Recommended!",
  },
  {
    initial: "A",
    name: "Ahmad Fauzi",
    role: "Pengusaha",
    text: "Sudah beberapa kali pesan di sini. Kualitasnya selalu konsisten dan pelayanannya ramah. Pasti akan terus langganan!",
  },
];

const CONTACT_INFO = [
  {
    emoji: "📍",
    label: "Alamat",
    value: "Jl. Batik Malang No. 45, Kota Malang, Jawa Timur 65100",
  },
  { emoji: "📞", label: "Telepon", value: "+62 812-3456-7890" },
  { emoji: "✉️", label: "Email", value: "info@sekarjati.id" },
  { emoji: "🕐", label: "Jam Buka", value: "Senin–Sabtu, 08.00–17.00 WIB" },
];

const FEATURES = [
  { emoji: "🌿", text: "Bahan alami & ramah lingkungan" },
  { emoji: "🎨", text: "Motif eksklusif khas Malang" },
  { emoji: "🚚", text: "Pengiriman ke seluruh Indonesia" },
  { emoji: "✅", text: "Kualitas terjamin, garansi kepuasan" },
];

const WA_NUMBER = "6281234567890";
const WA_DEFAULT_MSG =
  "Halo, saya ingin bertanya tentang produk Batik Sekar Jati";

// ─── HELPERS ──────────────────────────────────────────────────────────────────
const scrollTo = (id) =>
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

const waLink = (msg = WA_DEFAULT_MSG) =>
  `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

// ─── GLOBAL STYLES ────────────────────────────────────────────────────────────
const GlobalStyles = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
    html { scroll-behavior: smooth; }
    body { font-family: 'Plus Jakarta Sans', sans-serif; color: #1A1A2E; background: #fff; }
    a { text-decoration: none; }

    /* Utility */
    .container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }
    .section    { padding: 90px 0; }
    .section-alt { background: #F7F8FC; }

    /* Typography helpers */
    .eyebrow    { color: #C8820A; font-size: 12px; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 10px; }
    .sec-title  { font-size: clamp(24px, 3.5vw, 34px); font-weight: 800; color: #1A1A2E; line-height: 1.2; margin-bottom: 14px; }
    .sec-desc   { color: #6B7280; font-size: 15px; line-height: 1.75; max-width: 500px; }

    /* Buttons */
    .btn-primary  { display: inline-flex; align-items: center; gap: 8px; background: #C8820A; color: #fff; border: none; padding: 13px 28px; border-radius: 9px; font-size: 15px; font-weight: 700; cursor: pointer; font-family: inherit; transition: background .2s, transform .15s; }
    .btn-primary:hover  { background: #a56c07; transform: translateY(-1px); }
    .btn-outline  { display: inline-flex; align-items: center; gap: 8px; background: transparent; color: #fff; border: 2px solid rgba(255,255,255,.45); padding: 11px 28px; border-radius: 9px; font-size: 15px; font-weight: 600; cursor: pointer; font-family: inherit; transition: border-color .2s, background .2s; }
    .btn-outline:hover  { border-color: #fff; background: rgba(255,255,255,.08); }

    /* Card hover */
    .hover-card { transition: box-shadow .25s, transform .25s; }
    .hover-card:hover { box-shadow: 0 8px 30px rgba(27,58,107,.1); transform: translateY(-3px); }

    /* Form elements */
    .form-input { width: 100%; padding: 11px 14px; border: 1.5px solid #E5E7EB; border-radius: 8px; font-size: 14px; font-family: inherit; outline: none; transition: border-color .2s; background: #fff; color: #1A1A2E; }
    .form-input:focus { border-color: #1B3A6B; }
    textarea.form-input { resize: vertical; min-height: 96px; }

    /* Responsive */
    @media (max-width: 768px) {
      .desktop-nav { display: none !important; }
      .hamburger   { display: block !important; }
      .about-grid,
      .contact-grid { grid-template-columns: 1fr !important; }
      .hero-deco   { display: none; }
      .section     { padding: 64px 0; }
      .footer-grid { grid-template-columns: 1fr !important; gap: 28px !important; }
    }
    @media (min-width: 769px) {
      .hamburger   { display: none !important; }
      .mobile-menu { display: none !important; }
    }
  `}</style>
);

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navStyle = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    background: scrolled ? "rgba(27,58,107,.97)" : "transparent",
    backdropFilter: scrolled ? "blur(12px)" : "none",
    boxShadow: scrolled ? "0 2px 20px rgba(0,0,0,.15)" : "none",
    transition: "background .3s, box-shadow .3s",
  };

  const handleNav = (id) => {
    scrollTo(id);
    setMenuOpen(false);
  };

  return (
    <nav style={navStyle}>
      {/* Desktop bar */}
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          height: 66,
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 38,
              height: 38,
              borderRadius: 10,
              background: "#C8820A",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 18,
            }}
          >
            🌺
          </div>
          <div>
            <div
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: 16,
                lineHeight: 1,
              }}
            >
              Sekar Jati
            </div>
            <div
              style={{
                color: "#C8820A",
                fontSize: 11,
                fontWeight: 500,
                marginTop: 2,
              }}
            >
              Batik Malang
            </div>
          </div>
        </div>

        {/* Desktop links */}
        <div
          className="desktop-nav"
          style={{ display: "flex", alignItems: "center", gap: 28 }}
        >
          {NAV_ITEMS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              style={{
                background: "none",
                border: "none",
                color: "rgba(255,255,255,.8)",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "inherit",
                transition: "color .2s",
              }}
              onMouseEnter={(e) => (e.target.style.color = "#C8820A")}
              onMouseLeave={(e) =>
                (e.target.style.color = "rgba(255,255,255,.8)")
              }
            >
              {label}
            </button>
          ))}
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            style={{
              background: "#C8820A",
              color: "#fff",
              padding: "9px 20px",
              borderRadius: 8,
              fontWeight: 700,
              fontSize: 13,
              transition: "background .2s",
            }}
          >
            Hubungi Kami
          </a>
        </div>

        {/* Hamburger */}
        <button
          className="hamburger"
          onClick={() => setMenuOpen((p) => !p)}
          style={{
            background: "none",
            border: "none",
            color: "#fff",
            fontSize: 22,
            cursor: "pointer",
          }}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div
          className="mobile-menu"
          style={{ background: "#1B3A6B", padding: "12px 24px 20px" }}
        >
          {NAV_ITEMS.map(({ label, id }) => (
            <button
              key={id}
              onClick={() => handleNav(id)}
              style={{
                display: "block",
                width: "100%",
                textAlign: "left",
                background: "none",
                border: "none",
                borderBottom: "1px solid rgba(255,255,255,.08)",
                color: "rgba(255,255,255,.8)",
                padding: "12px 0",
                fontSize: 15,
                fontWeight: 500,
                cursor: "pointer",
                fontFamily: "inherit",
              }}
            >
              {label}
            </button>
          ))}
          <a
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            style={{
              display: "block",
              color: "#C8820A",
              fontWeight: 700,
              fontSize: 15,
              paddingTop: 14,
            }}
          >
            💬 Chat via WhatsApp
          </a>
        </div>
      )}
    </nav>
  );
}

// ─── HERO ────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section
      id="beranda"
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        padding: "100px 0 80px",
        position: "relative",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #1B3A6B 0%, #243f7a 70%, #1e3570 100%)",
      }}
    >
      {/* Batik-inspired dot pattern */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.05,
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='56' height='56' viewBox='0 0 56 56' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23fff'%3E%3Cpolygon points='28,4 32,12 24,12'/%3E%3Cpolygon points='28,44 32,52 24,52'/%3E%3Cpolygon points='4,28 12,24 12,32'/%3E%3Cpolygon points='44,28 52,24 52,32'/%3E%3Ccircle cx='28' cy='28' r='4'/%3E%3C/g%3E%3C/svg%3E")`,
        }}
      />
      {/* Decorative large emoji */}
      <div
        className="hero-deco"
        style={{
          position: "absolute",
          right: -60,
          top: "50%",
          transform: "translateY(-50%)",
          fontSize: 320,
          opacity: 0.04,
          lineHeight: 1,
          pointerEvents: "none",
        }}
      >
        🌺
      </div>

      <div className="container" style={{ position: "relative", zIndex: 1 }}>
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 6,
            background: "rgba(200,130,10,.18)",
            border: "1px solid rgba(200,130,10,.4)",
            color: "#F0A830",
            padding: "6px 16px",
            borderRadius: 100,
            fontSize: 12,
            fontWeight: 600,
            marginBottom: 24,
            letterSpacing: 0.5,
          }}
        >
          🌺 Pengrajin Batik Asli Malang
        </div>

        <h1
          style={{
            color: "#fff",
            fontSize: "clamp(34px, 5.5vw, 60px)",
            fontWeight: 800,
            lineHeight: 1.1,
            marginBottom: 20,
          }}
        >
          Batik Tulis <span style={{ color: "#C8820A" }}>Berkualitas</span>
          <br />
          dari Kota Malang
        </h1>
        <p
          style={{
            color: "rgba(255,255,255,.72)",
            fontSize: 17,
            lineHeight: 1.75,
            maxWidth: 520,
            marginBottom: 36,
          }}
        >
          Kami menghadirkan batik tulis dan cap pilihan dengan motif khas Malang
          — dibuat tangan oleh pengrajin berpengalaman untuk tampilan elegan dan
          berkarakter.
        </p>

        {/* CTA */}
        <div
          style={{
            display: "flex",
            gap: 14,
            flexWrap: "wrap",
            marginBottom: 52,
          }}
        >
          <button className="btn-primary" onClick={() => scrollTo("produk")}>
            Lihat Koleksi
          </button>
          <button className="btn-outline" onClick={() => scrollTo("kontak")}>
            Hubungi Kami
          </button>
        </div>

        {/* Stats */}
        <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
          {[
            ["200+", "Pelanggan Puas"],
            ["10+", "Tahun Pengalaman"],
            ["50+", "Motif Tersedia"],
          ].map(([num, label]) => (
            <div key={label}>
              <div
                style={{
                  color: "#C8820A",
                  fontSize: 28,
                  fontWeight: 800,
                  lineHeight: 1,
                }}
              >
                {num}
              </div>
              <div
                style={{
                  color: "rgba(255,255,255,.55)",
                  fontSize: 13,
                  marginTop: 3,
                }}
              >
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT ───────────────────────────────────────────────────────────────────
function About() {
  return (
    <section id="tentang" className="section section-alt">
      <div className="container">
        <div
          className="about-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 60,
            alignItems: "center",
          }}
        >
          {/* Left card */}
          <div
            style={{
              background: "#1B3A6B",
              borderRadius: 18,
              padding: 44,
              color: "#fff",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                position: "absolute",
                bottom: -28,
                right: -24,
                fontSize: 130,
                opacity: 0.06,
                lineHeight: 1,
                pointerEvents: "none",
              }}
            >
              🌺
            </div>
            <div style={{ fontSize: 52, marginBottom: 18 }}>🧵</div>
            <h3 style={{ fontSize: 22, fontWeight: 800, marginBottom: 12 }}>
              Warisan Budaya Lokal
            </h3>
            <p
              style={{
                color: "rgba(255,255,255,.7)",
                fontSize: 14,
                lineHeight: 1.8,
              }}
            >
              Setiap helai batik kami dibuat dengan cinta, mengabadikan kekayaan
              motif tradisional Malang yang telah diwariskan turun-temurun oleh
              para pengrajin handal.
            </p>
          </div>

          {/* Right text */}
          <div>
            <div className="eyebrow">Tentang Kami</div>
            <h2 className="sec-title">
              Mengangkat Kearifan
              <br />
              Lokal Malang
            </h2>
            <p className="sec-desc" style={{ marginBottom: 24 }}>
              Batik Sekar Jati adalah usaha kerajinan batik yang berpusat di
              Kota Malang, Jawa Timur. Berdiri sejak 2014, kami berkomitmen
              melestarikan seni batik tradisional sekaligus memperkenalkannya ke
              generasi modern.
            </p>
            <ul
              style={{
                listStyle: "none",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {FEATURES.map(({ emoji, text }) => (
                <li
                  key={text}
                  style={{ display: "flex", alignItems: "center", gap: 12 }}
                >
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 9,
                      background: "#FEF3DC",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 16,
                      flexShrink: 0,
                    }}
                  >
                    {emoji}
                  </div>
                  <span
                    style={{ color: "#374151", fontSize: 14, fontWeight: 500 }}
                  >
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PRODUCTS ────────────────────────────────────────────────────────────────
function Products() {
  return (
    <section id="produk" className="section">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="eyebrow">Produk & Layanan</div>
          <h2 className="sec-title">Koleksi Batik Pilihan</h2>
          <p className="sec-desc" style={{ margin: "0 auto" }}>
            Temukan koleksi batik terbaik kami yang dibuat dengan keahlian dan
            dedikasi tinggi oleh pengrajin berpengalaman
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))",
            gap: 22,
          }}
        >
          {PRODUCTS.map(({ emoji, title, desc, price }) => (
            <div
              key={title}
              className="hover-card"
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: 28,
                border: "1px solid #EEEFF2",
              }}
            >
              <div style={{ fontSize: 38, marginBottom: 16 }}>{emoji}</div>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 700,
                  color: "#1A1A2E",
                  marginBottom: 8,
                }}
              >
                {title}
              </h3>
              <p
                style={{
                  color: "#6B7280",
                  fontSize: 13,
                  lineHeight: 1.7,
                  marginBottom: 16,
                }}
              >
                {desc}
              </p>
              <div style={{ color: "#C8820A", fontSize: 14, fontWeight: 700 }}>
                {price}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
function Testimonials() {
  return (
    <section id="testimoni" className="section section-alt">
      <div className="container">
        <div style={{ textAlign: "center", marginBottom: 48 }}>
          <div className="eyebrow">Testimoni</div>
          <h2 className="sec-title">Kata Pelanggan Kami</h2>
          <p className="sec-desc" style={{ margin: "0 auto" }}>
            Kepuasan pelanggan adalah prioritas utama kami dalam setiap produk
            dan layanan
          </p>
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
            gap: 22,
          }}
        >
          {TESTIMONIALS.map(({ initial, name, role, text }) => (
            <div
              key={name}
              className="hover-card"
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: 28,
                border: "1px solid #EEEFF2",
              }}
            >
              <div
                style={{
                  color: "#C8820A",
                  fontSize: 16,
                  letterSpacing: 2,
                  marginBottom: 14,
                }}
              >
                ★★★★★
              </div>
              <p
                style={{
                  color: "#374151",
                  fontSize: 14,
                  lineHeight: 1.8,
                  fontStyle: "italic",
                  marginBottom: 20,
                }}
              >
                "{text}"
              </p>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div
                  style={{
                    width: 42,
                    height: 42,
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, #1B3A6B, #C8820A)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: 16,
                    flexShrink: 0,
                  }}
                >
                  {initial}
                </div>
                <div>
                  <div
                    style={{ fontWeight: 700, fontSize: 14, color: "#1A1A2E" }}
                  >
                    {name}
                  </div>
                  <div style={{ color: "#9CA3AF", fontSize: 12, marginTop: 2 }}>
                    {role}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CONTACT ─────────────────────────────────────────────────────────────────
function Contact() {
  const [form, setForm] = useState({ nama: "", email: "", pesan: "" });
  const set = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));

  const handleSend = () => {
    const msg = `Halo, nama saya ${form.nama}. ${form.pesan}`;
    window.open(waLink(msg), "_blank");
  };

  return (
    <section id="kontak" className="section">
      <div className="container">
        <div
          className="contact-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "start",
          }}
        >
          {/* Left info */}
          <div>
            <div className="eyebrow">Hubungi Kami</div>
            <h2 className="sec-title">Siap Membantu Anda</h2>
            <p className="sec-desc" style={{ marginBottom: 28 }}>
              Ada pertanyaan atau ingin memesan? Hubungi kami via WhatsApp atau
              isi formulir di samping.
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 18,
                marginBottom: 32,
              }}
            >
              {CONTACT_INFO.map(({ emoji, label, value }) => (
                <div
                  key={label}
                  style={{ display: "flex", gap: 14, alignItems: "flex-start" }}
                >
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 12,
                      background: "#FEF3DC",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 19,
                      flexShrink: 0,
                      marginTop: 1,
                    }}
                  >
                    {emoji}
                  </div>
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 600,
                        color: "#9CA3AF",
                        marginBottom: 3,
                      }}
                    >
                      {label}
                    </div>
                    <div
                      style={{
                        fontSize: 14,
                        fontWeight: 500,
                        color: "#374151",
                      }}
                    >
                      {value}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <a
              href={waLink()}
              target="_blank"
              rel="noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                background: "#25D366",
                color: "#fff",
                padding: "14px 26px",
                borderRadius: 10,
                fontWeight: 700,
                fontSize: 15,
              }}
            >
              💬 Chat via WhatsApp
            </a>
          </div>

          {/* Right form */}
          <div style={{ background: "#F7F8FC", borderRadius: 18, padding: 32 }}>
            <h3
              style={{
                fontSize: 19,
                fontWeight: 700,
                color: "#1A1A2E",
                marginBottom: 24,
              }}
            >
              Kirim Pesan
            </h3>
            <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
              {[
                {
                  id: "nama",
                  label: "Nama Lengkap",
                  type: "text",
                  placeholder: "Masukkan nama Anda",
                },
                {
                  id: "email",
                  label: "Email",
                  type: "email",
                  placeholder: "email@contoh.com",
                },
              ].map(({ id, label, type, placeholder }) => (
                <div key={id}>
                  <label
                    style={{
                      display: "block",
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#374151",
                      marginBottom: 6,
                    }}
                  >
                    {label}
                  </label>
                  <input
                    className="form-input"
                    type={type}
                    placeholder={placeholder}
                    value={form[id]}
                    onChange={set(id)}
                  />
                </div>
              ))}
              <div>
                <label
                  style={{
                    display: "block",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#374151",
                    marginBottom: 6,
                  }}
                >
                  Pesan
                </label>
                <textarea
                  className="form-input"
                  placeholder="Ceritakan kebutuhan Anda..."
                  value={form.pesan}
                  onChange={set("pesan")}
                />
              </div>
              <button
                onClick={handleSend}
                style={{
                  background: "#1B3A6B",
                  color: "#fff",
                  border: "none",
                  padding: 14,
                  borderRadius: 9,
                  fontWeight: 700,
                  fontSize: 15,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  transition: "background .2s",
                  marginTop: 4,
                }}
                onMouseEnter={(e) => (e.target.style.background = "#142e57")}
                onMouseLeave={(e) => (e.target.style.background = "#1B3A6B")}
              >
                Kirim via WhatsApp →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
function Footer() {
  return (
    <footer style={{ background: "#111827", padding: "56px 0 28px" }}>
      <div className="container">
        <div
          className="footer-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: 48,
            marginBottom: 40,
          }}
        >
          {/* Brand */}
          <div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  background: "#C8820A",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 18,
                }}
              >
                🌺
              </div>
              <div>
                <div
                  style={{
                    color: "#fff",
                    fontWeight: 800,
                    fontSize: 16,
                    lineHeight: 1,
                  }}
                >
                  Sekar Jati
                </div>
                <div
                  style={{
                    color: "#C8820A",
                    fontSize: 11,
                    fontWeight: 500,
                    marginTop: 2,
                  }}
                >
                  Batik Malang
                </div>
              </div>
            </div>
            <p
              style={{
                color: "rgba(255,255,255,.45)",
                fontSize: 14,
                lineHeight: 1.7,
                maxWidth: 280,
              }}
            >
              Menghadirkan keindahan batik tulis asli Malang ke seluruh penjuru
              Indonesia dengan kualitas terbaik.
            </p>
          </div>
          {/* Nav links */}
          <div>
            <div
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 16,
              }}
            >
              Navigasi
            </div>
            {NAV_ITEMS.map(({ label, id }) => (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{
                  display: "block",
                  background: "none",
                  border: "none",
                  color: "rgba(255,255,255,.45)",
                  fontSize: 13,
                  marginBottom: 10,
                  cursor: "pointer",
                  fontFamily: "inherit",
                  padding: 0,
                  textAlign: "left",
                  transition: "color .2s",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#C8820A")}
                onMouseLeave={(e) =>
                  (e.target.style.color = "rgba(255,255,255,.45)")
                }
              >
                {label}
              </button>
            ))}
          </div>
          {/* Contact mini */}
          <div>
            <div
              style={{
                color: "#fff",
                fontWeight: 700,
                fontSize: 14,
                marginBottom: 16,
              }}
            >
              Kontak
            </div>
            {[
              "📞 +62 812-3456-7890",
              "✉️ info@sekarjati.id",
              "📍 Malang, Jawa Timur",
            ].map((c) => (
              <div
                key={c}
                style={{
                  color: "rgba(255,255,255,.45)",
                  fontSize: 13,
                  marginBottom: 10,
                }}
              >
                {c}
              </div>
            ))}
          </div>
        </div>
        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,.08)",
            paddingTop: 24,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: 12,
          }}
        >
          <div style={{ color: "rgba(255,255,255,.3)", fontSize: 13 }}>
            © 2024 Batik Sekar Jati. Hak cipta dilindungi.
          </div>
          <div style={{ color: "rgba(255,255,255,.3)", fontSize: 13 }}>
            Made with ❤️ in Malang
          </div>
        </div>
      </div>
    </footer>
  );
}

// ─── APP (ROOT COMPONENT) ────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <GlobalStyles />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Products />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
