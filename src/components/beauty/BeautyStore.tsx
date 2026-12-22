"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import "./beauty.css";

/* ---------- Static illustrations (our own constant markup) ---------- */

const HERO_SCENE = `<svg class="scene" viewBox="0 0 600 560" preserveAspectRatio="xMidYMid slice">
  <defs>
    <linearGradient id="el-beam" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c79c9b"/><stop offset="1" stop-color="#a87778"/></linearGradient>
    <linearGradient id="el-ped1" x1="0" x2="1"><stop offset="0" stop-color="#b08584"/><stop offset=".5" stop-color="#c79f9d"/><stop offset="1" stop-color="#9c7170"/></linearGradient>
    <linearGradient id="el-ped2" x1="0" x2="1"><stop offset="0" stop-color="#7c2b30"/><stop offset="1" stop-color="#5d1d22"/></linearGradient>
    <linearGradient id="el-metal" x1="0" x2="1"><stop offset="0" stop-color="#2b2b2b"/><stop offset=".5" stop-color="#6b6b6b"/><stop offset="1" stop-color="#1e1e1e"/></linearGradient>
    <linearGradient id="el-glass" x1="0" x2="1"><stop offset="0" stop-color="#2a1b17"/><stop offset=".45" stop-color="#5a3a2c"/><stop offset="1" stop-color="#20140f"/></linearGradient>
    <radialGradient id="el-glow" cx=".3" cy=".2" r=".9"><stop offset="0" stop-color="#b78586" stop-opacity=".9"/><stop offset="1" stop-color="#6d4144" stop-opacity="0"/></radialGradient>
  </defs>
  <rect width="600" height="560" fill="url(#el-glow)"/>
  <path d="M180 0 L330 0 L600 260 L600 400 Z" fill="url(#el-beam)" opacity=".9"/>
  <path d="M0 470 L600 330 L600 380 L0 540 Z" fill="#b48988" opacity=".65"/>
  <rect x="210" y="160" width="110" height="420" fill="url(#el-ped1)"/>
  <ellipse cx="265" cy="160" rx="55" ry="10" fill="#d4b0ae"/>
  <rect x="320" y="200" width="200" height="380" fill="url(#el-ped2)"/>
  <rect x="320" y="200" width="200" height="6" fill="#8d3a40"/>
  <rect x="140" y="390" width="150" height="190" fill="#c4a3a1"/>
  <ellipse cx="215" cy="390" rx="75" ry="12" fill="#d8bbb9"/>
  <g transform="translate(240 50)">
    <rect x="0" y="40" width="30" height="70" rx="2" fill="url(#el-metal)"/>
    <rect x="2" y="30" width="26" height="14" fill="#c9c9c9"/>
    <path d="M4 30 L4 6 Q4 0 15 -4 L26 4 L26 30 Z" fill="#b8121d"/>
    <path d="M8 28 L8 8 Q8 4 14 1" stroke="#e44a52" stroke-width="2" fill="none"/>
  </g>
  <g transform="translate(150 140) rotate(-8)"><rect width="66" height="24" rx="3" fill="#a10f19"/><rect width="66" height="6" rx="3" fill="#c7353d"/></g>
  <g transform="translate(400 128)">
    <ellipse cx="45" cy="72" rx="45" ry="9" fill="#111"/>
    <rect x="0" y="36" width="90" height="36" fill="#1c1c1c"/>
    <rect x="0" y="0" width="90" height="38" rx="4" fill="#0f0f0f"/>
    <ellipse cx="45" cy="2" rx="45" ry="9" fill="#2c2c2c"/>
    <text x="45" y="28" text-anchor="middle" font-family="Georgia,serif" font-size="18" fill="#d9d9d9">H</text>
  </g>
  <g transform="translate(248 200)">
    <rect x="8" y="0" width="22" height="28" rx="2" fill="url(#el-metal)"/>
    <rect x="0" y="28" width="38" height="70" rx="4" fill="url(#el-glass)"/>
    <rect x="6" y="50" width="26" height="22" fill="#e8dcd2" opacity=".85"/>
  </g>
  <g transform="translate(150 268) rotate(-3)"><rect width="200" height="14" rx="7" fill="#1a1a1a"/><rect x="150" width="40" height="14" fill="#8c8c8c"/><path d="M200 2 L214 7 L200 12 Z" fill="#111"/></g>
  <g transform="translate(410 330) rotate(18)">
    <rect x="18" y="0" width="34" height="36" rx="4" fill="#0e0e0e"/>
    <rect x="0" y="34" width="70" height="100" rx="12" fill="#151515"/>
    <rect x="6" y="40" width="10" height="88" rx="5" fill="#333" opacity=".6"/>
    <text x="40" y="104" text-anchor="middle" font-family="sans-serif" font-size="8" letter-spacing="3" fill="#bbb">NOIR</text>
  </g>
</svg>`;

const PORTRAIT = `<svg class="portrait" viewBox="0 0 220 210">
  <ellipse cx="110" cy="240" rx="110" ry="70" fill="#f0d1c4"/>
  <path d="M70 100 Q60 30 115 26 Q170 26 160 105 Q165 150 150 175 L80 175 Q60 140 70 100Z" fill="#5b3324"/>
  <rect x="96" y="128" width="30" height="40" fill="#e9b9a3"/>
  <ellipse cx="112" cy="96" rx="36" ry="44" fill="#f2c7b1"/>
  <path d="M76 82 Q90 40 140 58 Q150 66 148 84 Q130 60 100 70 Q84 74 76 82Z" fill="#5b3324"/>
  <path d="M98 94 q6 -4 12 0 M120 94 q6 -4 12 0" stroke="#3a2018" stroke-width="2" fill="none" stroke-linecap="round"/>
  <path d="M104 118 q10 10 22 0" stroke="#b5484f" stroke-width="3" fill="none" stroke-linecap="round"/>
  <circle cx="100" cy="108" r="6" fill="#f0a9a1" opacity=".5"/><circle cx="134" cy="108" r="6" fill="#f0a9a1" opacity=".5"/>
  <ellipse cx="146" cy="112" rx="14" ry="30" fill="#f2c7b1" transform="rotate(-12 146 112)"/>
</svg>`;

const ART = {
  set: `<svg viewBox="0 0 220 130" height="120">
    <rect x="20" y="10" width="44" height="18" rx="2" fill="#111"/><rect x="12" y="26" width="60" height="100" rx="6" fill="#141414"/>
    <text x="42" y="60" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#e6c88f">fiera</text>
    <text x="42" y="74" text-anchor="middle" font-family="sans-serif" font-size="5" fill="#aaa">CITRUS STEM C SERUM</text>
    <rect x="66" y="74" width="74" height="52" rx="4" fill="#efe6d4"/><rect x="62" y="64" width="82" height="16" rx="3" fill="#c9a24e"/>
    <text x="103" y="106" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#8a6b2c">fiera</text>
    <rect x="140" y="80" width="70" height="46" rx="4" fill="#f2ead9"/><rect x="136" y="70" width="78" height="14" rx="3" fill="#c9a24e"/>
    <text x="175" y="108" text-anchor="middle" font-family="Georgia,serif" font-size="13" fill="#8a6b2c">fiera</text></svg>`,
  mascara: `<svg viewBox="0 0 60 130" height="120">
    <rect x="22" y="2" width="16" height="50" rx="3" fill="#c99ca2"/><rect x="22" y="2" width="5" height="50" fill="#e4c2c6"/>
    <rect x="20" y="50" width="20" height="6" fill="#222"/>
    <rect x="20" y="56" width="20" height="72" rx="2" fill="#d6a7ad"/>
    <text transform="translate(33 120) rotate(-90)" font-family="sans-serif" font-size="8" fill="#222" letter-spacing="1">LASH PARADISE</text></svg>`,
  lip: `<svg viewBox="0 0 80 130" height="120">
    <rect x="26" y="0" width="28" height="44" rx="3" fill="#2b2223"/><rect x="34" y="44" width="12" height="10" fill="#555"/>
    <rect x="20" y="54" width="40" height="74" rx="4" fill="#b8545b"/><rect x="24" y="58" width="8" height="66" rx="3" fill="#d27a80" opacity=".7"/>
    <rect x="28" y="96" width="24" height="10" fill="#fff" opacity=".85"/></svg>`,
  found: `<svg viewBox="0 0 100 130" height="120">
    <rect x="8" y="36" width="22" height="90" rx="3" fill="#eef1f3" stroke="#d5dadd"/>
    <rect x="12" y="20" width="14" height="18" fill="#c9d0d4"/>
    <rect x="40" y="0" width="22" height="36" rx="2" fill="#f1f1f1" stroke="#ddd"/>
    <rect x="34" y="34" width="56" height="92" rx="6" fill="#e9c9a3" stroke="#d7b48b"/>
    <rect x="40" y="56" width="20" height="54" fill="#fff" opacity=".9"/>
    <text x="76" y="92" text-anchor="middle" font-family="sans-serif" font-size="12" font-weight="600" fill="#5c4630">30</text></svg>`,
  cream: `<svg viewBox="0 0 120 120" height="110">
    <ellipse cx="60" cy="100" rx="48" ry="8" fill="#000" opacity=".1"/>
    <rect x="14" y="54" width="92" height="44" rx="6" fill="#f4ede6"/>
    <rect x="10" y="34" width="100" height="24" rx="6" fill="#6b1f24"/>
    <text x="60" y="82" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#6b1f24">ELISA</text></svg>`,
} as const;

/* ---------- Data ---------- */

type Category = "For Face" | "For Eyes" | "For Lips";

type Product = { name: string; old: number; price: number; img: keyof typeof ART; cat: Category; feature?: boolean };

const PRODUCTS: Product[] = [
  { name: "Set of Fiera creams", old: 220, price: 110, img: "set", cat: "For Face", feature: true },
  { name: "Lash Paradise", old: 35, price: 28, img: "mascara", cat: "For Eyes" },
  { name: "Velvet Liquid Ink", old: 35, price: 28, img: "lip", cat: "For Lips" },
  { name: "Second Skin Foundation", old: 35, price: 28, img: "found", cat: "For Face" },
  { name: "Rose Repair Cream", old: 48, price: 38, img: "cream", cat: "For Face" },
  { name: "Berry Matte Lipstick", old: 30, price: 24, img: "lip", cat: "For Lips" },
  { name: "Volume Lash Mascara", old: 28, price: 22, img: "mascara", cat: "For Eyes" },
  { name: "Daily Glow Serum", old: 54, price: 43, img: "set", cat: "For Face" },
];

const BRANDS = ["Verdana", "Maison Rose", "Lumière Paris", "PureGlow"];

const CATEGORIES: { name: Category; text: string; icon: React.ReactNode }[] = [
  {
    name: "For Face",
    text: "Serums, creams and cleansers that nourish and restore natural radiance.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3">
        <circle cx="16" cy="15" r="7" /><path d="M9 13c2-5 12-6 14 0" /><path d="M8 28c1-4 4-6 8-6s7 2 8 6" />
        <path d="M24 6l1 2 2 1-2 1-1 2-1-2-2-1 2-1z" />
      </svg>
    ),
  },
  {
    name: "For Eyes",
    text: "Mascaras, liners and palettes for every look, day to night.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M4 18c4-6 12-7 18-2" /><path d="M7 15l-2-3M11 13l-1-3M15 12v-3" /><path d="M20 20l8-8M26 10l3-3" />
        <circle cx="12" cy="19" r="2" />
      </svg>
    ),
  },
  {
    name: "For Lips",
    text: "Long-wear lipsticks, glosses and balms in rich, creamy shades.",
    icon: (
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.3">
        <path d="M4 10c4-3 7-3 12 0 5-3 8-3 12 0-3 5-7 7-12 7S7 15 4 10z" /><path d="M4 10h24" />
        <rect x="13" y="20" width="6" height="9" /><path d="M14 20v-3l3-1v4" />
      </svg>
    ),
  },
];

const HOTSPOTS = [
  { left: "51%", top: "13%", name: "Ruby Satin Lipstick", cat: "For Lips", price: "$48" },
  { left: "80%", top: "30%", name: "Hydra Night Balm", cat: "For Face", price: "$95" },
  { left: "33%", top: "52%", name: "Precision Eyeliner", cat: "For Eyes", price: "$32" },
  { left: "66%", top: "66%", name: "Noir Black Cream", cat: "For Face", price: "$270" },
];

/* ---------- Icons ---------- */

const ArrowUpRight = ({ size = 16, width = 2.2 }: { size?: number; width?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={width}>
    <path d="M7 17 17 7M8 7h9v9" />
  </svg>
);
const CartIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M3 4h2l2.5 11h11L21 7H6.5" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" />
  </svg>
);
const HeartIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
    <path d="M12 20s-7-4.4-9.3-9A5 5 0 0 1 12 6a5 5 0 0 1 9.3 5c-2.3 4.6-9.3 9-9.3 9z" />
  </svg>
);
const LongArrow = () => (
  <svg width="18" height="10" viewBox="0 0 24 12" fill="none" stroke="currentColor" strokeWidth="1.6">
    <path d="M1 6h21M17 1l5 5-5 5" />
  </svg>
);

/* ---------- Page ---------- */

export function BeautyStore() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<Category | "">("");
  const [highlighted, setHighlighted] = useState<Category>("For Face");
  const [brand, setBrand] = useState(BRANDS[0]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [liked, setLiked] = useState<Set<string>>(new Set());
  const [added, setAdded] = useState<Set<string>>(new Set());
  const [cartCount, setCartCount] = useState(0);
  const [spot, setSpot] = useState(3);
  const [tagFading, setTagFading] = useState(false);
  const [toast, setToast] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const dealsRef = useRef<HTMLElement>(null);

  useEffect(() => () => clearTimeout(toastTimer.current), []);

  const notify = (msg: string) => {
    setToast(msg);
    setToastVisible(true);
    clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastVisible(false), 1800);
  };

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = PRODUCTS.filter(
      (p) => (!q || p.name.toLowerCase().includes(q)) && (!category || p.cat === category || p.feature),
    );
    return q || category ? list : list.slice(0, 4);
  }, [query, category]);

  const pickCategory = (name: Category) => {
    const same = category === name;
    setCategory(same ? "" : name);
    setHighlighted(name);
    dealsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const pickSpot = (i: number) => {
    if (i === spot) return;
    setTagFading(true);
    setTimeout(() => {
      setSpot(i);
      setTagFading(false);
    }, 200);
  };

  const toggleLike = (name: string) =>
    setLiked((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });

  const addToCart = (name: string) => {
    setCartCount((c) => c + 1);
    setAdded((prev) => new Set(prev).add(name));
    notify(`${name} added to cart`);
  };

  const tag = HOTSPOTS[spot];

  return (
    <div className="elisa">
      {/* Header */}
      <header>
        <nav className="nav wrap">
          <Link href="/beauty" className="logo">
            <span className="logo-mark">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round">
                <path d="M14 3c-4 0-7 3-7 7 0 2 1 3 1 4l-2 3h2v2c0 1 1 2 2 2h2v2" /><path d="M14 3c3 0 5 2 5 5" />
              </svg>
            </span>
            ELISA
          </Link>
          <div className={`links ${menuOpen ? "open" : ""}`} onClick={() => setMenuOpen(false)}>
            <Link href="/beauty" className="active">Home</Link>
            <a href="#deals">Store</a>
            <a href="#categories">Blog</a>
            <a href="#deals">Sale</a>
          </div>
          <div className="actions">
            <label className="search">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" />
              </svg>
              <input type="search" placeholder="Search" value={query} onChange={(e) => setQuery(e.target.value)} />
            </label>
            <Link href="/profile" className="icon-btn dark" aria-label="Account">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="8" r="4" /><path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
              </svg>
            </Link>
            <button className="icon-btn wine" aria-label="Cart">
              <CartIcon />
              <span className="badge">{cartCount}</span>
            </button>
            <button className="icon-btn menu-btn" aria-label="Menu" onClick={() => setMenuOpen((o) => !o)}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero wrap">
        <div className="hero-left">
          <div>
            <h1 className="serif">Organic Beauty<br />Collection</h1>
            <a href="#deals" className="pill-btn">
              <span className="circle"><ArrowUpRight /></span>
              Open Store
            </a>
          </div>
          <div className="hero-bottom">
            <p>
              Clean, cruelty-free formulas made with botanical ingredients. Discover skincare and makeup crafted to
              care for your skin and the planet — every single day.
            </p>
            <div className="chips">
              {BRANDS.map((b) => (
                <button key={b} className={`chip ${b === brand ? "on" : ""}`} onClick={() => setBrand(b)}>
                  {b}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div dangerouslySetInnerHTML={{ __html: HERO_SCENE }} />
          {HOTSPOTS.map((h, i) => (
            <button
              key={h.name}
              className="hotspot"
              style={{ left: h.left, top: h.top }}
              aria-label={`Show ${h.name}`}
              onClick={() => pickSpot(i)}
            />
          ))}
          <div className={`product-tag ${tagFading ? "fade" : ""}`}>
            <h4>{tag.name}</h4>
            <div className="cat">Category: <b>{tag.cat}</b></div>
            <div className="row">
              <span className="price">Price: <b>{tag.price}</b></span>
              <span className="mini-arrow"><ArrowUpRight size={12} width={2.4} /></span>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="wrap" id="categories">
        <div className="cats-wrap">
          <div className="cats">
            <button className="video-card" onClick={() => notify("Video coming soon ✨")} aria-label="Play video">
              <span dangerouslySetInnerHTML={{ __html: PORTRAIT }} />
              <span className="play">
                <span><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg></span>
              </span>
            </button>
            {CATEGORIES.map((c) => (
              <button
                key={c.name}
                className={`cat-card ${highlighted === c.name ? "on" : ""}`}
                onClick={() => pickCategory(c.name)}
              >
                <span className="cat-icon">{c.icon}</span>
                <h3 className="serif">{c.name}</h3>
                <p>{c.text}</p>
                <span className="arrow-pill"><LongArrow /></span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Discounted products */}
      <section className="wrap" id="deals" ref={dealsRef}>
        <div className="deals">
          <div className="deals-head">
            <h2 className="serif">
              {category ? `${category.replace("For ", "")} offers` : "Discounted products"}
            </h2>
            <Link href="/products" className="btn-wine">
              Open Store <CartIcon size={14} />
            </Link>
          </div>
          <div className="grid">
            {visible.length === 0 && <p className="empty">No products match “{query}”.</p>}
            {visible.map((p) => {
              const pct = Math.round((1 - p.price / p.old) * 100);
              return (
                <article key={p.name} className={`card ${p.feature ? "feature" : ""}`}>
                  <div className="card-top">
                    <button
                      className={`heart ${liked.has(p.name) ? "on" : ""}`}
                      aria-label="Add to wishlist"
                      aria-pressed={liked.has(p.name)}
                      onClick={() => toggleLike(p.name)}
                    >
                      <HeartIcon />
                    </button>
                    {p.feature ? <span className="big-off">{pct}% OFF</span> : <span className="off">{pct}%</span>}
                  </div>
                  <div className="img" dangerouslySetInnerHTML={{ __html: ART[p.img] }} />
                  <div className="card-bottom">
                    <div>
                      <h5>{p.name}</h5>
                      <div className="p">Price: <s>${p.old}</s><b>${p.price}</b></div>
                    </div>
                    <button
                      className={`cart-btn ${added.has(p.name) ? "added" : ""}`}
                      aria-label={`Add ${p.name} to cart`}
                      onClick={() => addToCart(p.name)}
                    >
                      <CartIcon size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <footer>
        <span className="serif">ELISA</span>
        © 2026 ELISA Organic Beauty. All rights reserved.
      </footer>

      <div className={`toast ${toastVisible ? "show" : ""}`} role="status">{toast}</div>
    </div>
  );
}
