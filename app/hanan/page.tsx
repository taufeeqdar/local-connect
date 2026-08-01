"use client"
import { useState, useEffect } from "react"
import { db } from "../firebase"
import { collection, getDocs } from "firebase/firestore"
import Link from "next/link"

export default function Home() {
  const [businesses, setBusinesses] = useState<any[]>([])
  const [category, setCategory] = useState<string | null>(null)
  const [searchtext, setSearchtext] = useState("")
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchBusinesses = async () => {
      const snapshot = await getDocs(collection(db, "hanan"))
      const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      setBusinesses(data)
      setLoading(false)
    }
    fetchBusinesses()
  }, [])

  const filteredBusinesses = category === null && searchtext === ""
    ? businesses
    : businesses.filter((business) =>
        (business.category === category || category === null) &&
        (
          business.name.toLowerCase().includes(searchtext.toLowerCase()) ||
          (business.category || "").toLowerCase().includes(searchtext.toLowerCase())
        )
      )
      const PRIORITY_CATEGORIES = [
  "Cafe & Restaurant",
  "Hostels",
  "Snacks & Refreshments",
  "Printing and Stationary",
  "Grocery"
]
const CATEGORY_ICONS: Record<string, string> = {
  "Cafe & Restaurant": "☕",
  "Hostels": "🏠",
  "Snacks & Refreshments": "🍿",
  "Printing and Stationary": "🖨️",
  "Grocery": "🛒"
}

const categories = Array.from(new Set(businesses.map((b) => b.category).filter(Boolean)))

const visibleCategories = PRIORITY_CATEGORIES.filter((cat) => categories.includes(cat))
const moreCategories = categories.filter((cat) => !PRIORITY_CATEGORIES.includes(cat)).sort()

  return (
    <main style={{
      minHeight: "100vh",
      backgroundColor: "#f8fafc",
      fontFamily: "system-ui, sans-serif",
      padding: "0"
    }}>
      
      {/* ── Responsive styles (mobile only) ── */}

      <style>{`
        @media (max-width: 640px) {
          .header-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
            padding: 16px 20px !important;
          }
          .hero-section {
            padding: 40px 20px 60px !important;
          }
          .hero-heading {
            font-size: 28px !important;
          }
          .hero-stats {
            gap: 24px !important;
            flex-wrap: wrap !important;
          }
          .business-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>


      {/* ── Header ── */}
      <div className="header-bar" style={{
        backgroundColor: "#1e1b4b",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
        padding: "24px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center"
      }}>
        <div>
          <h1 style={{ color: "#f5e6d0", fontSize: "28px", margin: "0 0 4px 0", letterSpacing: "1px" }}>
            🤝 Local Connect
          </h1>
          <p style={{ color: "#a5b4fc", margin: 0, fontSize: "14px" }}>
            Discover trusted local businesses in your community
          </p>
        </div>
        <Link href="/hanan/form" style={{
          backgroundColor: "#4f46e5",
          color: "#f5e6d0",
          padding: "12px 24px",
          borderRadius: "12px",
          fontWeight: "600",
          textDecoration: "none",
          fontSize: "14px",
          fontFamily: "inherit"
        }}>
          + List Your Business
        </Link>
      </div>

      {/* ── Hero Section ── */}
      <div className="hero-section" style={{
        backgroundColor: "#1e1b4b",
        padding: "60px 40px 80px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden"
      }}>
        <div style={{
          position: "absolute", top: "-60px", left: "-60px",
          width: "300px", height: "300px", borderRadius: "50%",
          backgroundColor: "rgba(79, 70, 229, 0.15)", pointerEvents: "none"
        }} />
        <div style={{
          position: "absolute", bottom: "-80px", right: "-40px",
          width: "350px", height: "350px", borderRadius: "50%",
          backgroundColor: "rgba(165, 180, 252, 0.08)", pointerEvents: "none"
        }} />

        <p style={{
          color: "#a5b4fc", fontSize: "14px", fontWeight: "600",
          letterSpacing: "2px", textTransform: "uppercase", margin: "0 0 16px 0"
        }}>
          Your Neighbourhood, Connected
        </p>
        <h2 className="hero-heading" style={{
          color: "#f5e6d0", fontSize: "42px", fontWeight: "700",
          margin: "0 0 16px 0", lineHeight: "1.2"
        }}>
          Find Local Businesses<br />You Can Trust
        </h2>
        <p style={{
          color: "#c7d2fe", fontSize: "17px", margin: "0 0 40px 0",
          maxWidth: "480px", marginLeft: "auto", marginRight: "auto", lineHeight: "1.6"
        }}>
          Your one-stop guide to everything near SSM College.
        </p>

        <div style={{ maxWidth: "600px", margin: "0 auto", position: "relative" }}>
          <span style={{
            position: "absolute", left: "20px", top: "50%",
            transform: "translateY(-50%)", fontSize: "18px", pointerEvents: "none"
          }}>🔍</span>
          <input
            placeholder="Search businesses..."
            onChange={(event) => setSearchtext(event.target.value)}
            style={{
              width: "100%",
              padding: "18px 20px 18px 52px",
              fontSize: "16px",
              border: "2px solid rgba(165, 180, 252, 0.4)",
              borderRadius: "14px",
              boxShadow: "0 4px 32px rgba(0,0,0,0.3), 0 0 0 1px rgba(255,255,255,0.05)",
              outline: "none",
              boxSizing: "border-box",
              backgroundColor: "rgba(255, 255, 255, 0.95)",
              color: "#1e1b4b",
            }}
          />
        </div>

        <div className="hero-stats" style={{ display: "flex", justifyContent: "center", gap: "48px", marginTop: "40px" }}>
          {[
            { number: "40+", label: "Businesses Listed" },
            { number: "10+", label: "Categories" },
            { number: "Free", label: "To List & Browse" }
          ].map((stat) => (
            <div key={stat.label}>
              <p style={{ color: "#f5e6d0", fontSize: "24px", fontWeight: "700", margin: "0 0 4px 0" }}>
                {stat.number}
              </p>
              <p style={{ color: "#a5b4fc", fontSize: "13px", margin: 0 }}>
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Main Content ── */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 24px" }}>

        {/* Category Pills */}
<div style={{
  display: "flex",
  gap: "8px",
  marginBottom: "32px",
  flexWrap: "nowrap",
  overflowX: "auto",
  paddingBottom: "4px",
  alignItems: "center"
}}>
  {visibleCategories.map((cat) => (
    <button
      key={cat}
      onClick={() => setCategory(cat === category ? null : cat)}
      style={{
        padding: "9px 18px",
        borderRadius: "999px",
        fontWeight: "500",
        fontSize: "13.5px",
        border: category === cat ? "1.5px solid #4f46e5" : "1.5px solid #c7d2fe",
        backgroundColor: category === cat ? "#4f46e5" : "#eef2ff",
        color: category === cat ? "white" : "#4338ca",
        cursor: "pointer",
        fontFamily: "inherit",
        whiteSpace: "nowrap",
        flexShrink: 0,
        transition: "all 0.2s ease",
        boxShadow: category === cat ? "0 4px 14px rgba(79,70,229,0.3)" : "0 1px 3px rgba(0,0,0,0.04)"
      }}
    >
      {CATEGORY_ICONS[cat] || "🏷️"} {cat}
    </button>
  ))}

  {moreCategories.length > 0 && (
    <select
      value={moreCategories.includes(category || "") ? category || "" : ""}
      onChange={(event) => setCategory(event.target.value || null)}
      style={{
  padding: "9px 16px",
  borderRadius: "999px",
  fontWeight: "500",
  fontSize: "13.5px",
  border: moreCategories.includes(category || "") ? "1.5px solid #4f46e5" : "1.5px dashed #a5b4fc",
  backgroundColor: moreCategories.includes(category || "") ? "#4f46e5" : "transparent",
  color: moreCategories.includes(category || "") ? "white" : "#4338ca",
  cursor: "pointer",
  fontFamily: "inherit",
  outline: "none",
  flexShrink: 0
}}
    >
      <option value="">More categories</option>
      {moreCategories.map((cat) => (
        <option key={cat} value={cat}>{cat}</option>
      ))}
    </select>
  )}

  {category && (
  <button
    onClick={() => setCategory(null)}
    title="Clear filter"
    style={{
      width: "34px",
      height: "34px",
      borderRadius: "50%",
      border: "1.5px solid #e5e7eb",
      backgroundColor: "white",
      color: "#6b7280",
      cursor: "pointer",
      fontFamily: "inherit",
      fontSize: "15px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
      transition: "all 0.2s ease"
    }}
    onMouseEnter={(e) => {
      e.currentTarget.style.backgroundColor = "#fef2f2"
      e.currentTarget.style.borderColor = "#fca5a5"
      e.currentTarget.style.color = "#dc2626"
    }}
    onMouseLeave={(e) => {
      e.currentTarget.style.backgroundColor = "white"
      e.currentTarget.style.borderColor = "#e5e7eb"
      e.currentTarget.style.color = "#6b7280"
    }}
  >
    ✕
  </button>
)}
</div>

        {/* Results count — only show when not loading */}
        {!loading && (
          <p style={{ color: "#6b7280", fontSize: "14px", marginBottom: "20px" }}>
            Showing {filteredBusinesses.length} {filteredBusinesses.length === 1 ? "business" : "businesses"}
            {category ? ` in "${category}"` : ""}
            {searchtext ? ` matching "${searchtext}"` : ""}
          </p>
        )}

        {/* ── Loading Skeleton ── */}
        {loading && (
          <>
            <style>{`
              @keyframes shimmer {
                0% { background-position: -800px 0; }
                100% { background-position: 800px 0; }
              }
              .skeleton {
                background: linear-gradient(90deg, #e2e8f0 25%, #f1f5f9 50%, #e2e8f0 75%);
                background-size: 800px 100%;
                animation: shimmer 1.5s infinite linear;
                border-radius: 8px;
              }
            `}</style>

            <div className="business-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
              {[...Array(6)].map((_, i) => (
                <div key={i} style={{
                  backgroundColor: "white",
                  borderRadius: "16px",
                  overflow: "hidden",
                  display: "flex",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  height: "130px"
                }}>
                  {/* Image placeholder */}
                  <div className="skeleton" style={{ width: "140px", flexShrink: 0 }} />

                  {/* Text placeholders */}
                  <div style={{ flex: 1, padding: "16px", display: "flex", flexDirection: "column", gap: "10px", justifyContent: "center" }}>
                    <div className="skeleton" style={{ height: "18px", width: "70%" }} />
                    <div className="skeleton" style={{ height: "13px", width: "90%" }} />
                    <div className="skeleton" style={{ height: "13px", width: "55%" }} />
                    <div className="skeleton" style={{ height: "13px", width: "75%" }} />
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* ── Business Cards Grid ── */}
        {!loading && (
          <div className="business-grid" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
            {filteredBusinesses.map((business) => (
              <Link
                key={business.id}
                href={"/hanan/business/" + encodeURIComponent(business.id)}
                style={{ textDecoration: "none", display: "flex", height: "100%" }}
              >
                <div
                  onMouseEnter={() => setHoveredCard(business.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  style={{
                    backgroundColor: "white",
                    overflow: "hidden",
                    display: "flex",
                    height: "100%",
                    alignItems: "flex-start",
                    borderRadius: "16px",
                    padding: "0",
                    border: "none",
                    width: "100%",
                    cursor: "pointer",
                    boxShadow: hoveredCard === business.id
                      ? "0 12px 32px rgba(79,70,229,0.18)"
                      : "0 4px 12px rgba(0,0,0,0.08)",
                    transform: hoveredCard === business.id ? "translateY(-4px)" : "translateY(0)",
                    transition: "box-shadow 0.25s ease, transform 0.25s ease"
                  }}
                >
                  {/* Card Image */}
                  <div style={{
                    width: "140px",
                    flexShrink: 0,
                    backgroundColor: "#e0e7ff",
                    borderRadius: "16px 0 0 16px",
                    overflow: "hidden",
                    alignSelf: "stretch"
                  }}>
                    {business.coverUrl ? (
                      <img
                        src={business.coverUrl}
                        alt={business.name}
                        style={{
                          width: "100%", height: "100%",
                          objectFit: "cover", objectPosition: "center", display: "block"
                        }}
                      />
                    ) : (
                      <div style={{
                        width: "100%", height: "100%",
                        display: "flex", alignItems: "center",
                        justifyContent: "center", fontSize: "32px"
                      }}>🏪</div>
                    )}
                  </div>

                  {/* Card Text */}
                  <div style={{ flex: 1, padding: "14px 14px 14px 16px", display: "flex", flexDirection: "column", gap: "4px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                      <h2 style={{ margin: "0 0 6px 0", padding: "0", color: "#3730a3", fontSize: "18px", fontWeight: "600", lineHeight: "1.3" }}>
                        {business.name}
                      </h2>
                      {business.verified && (
                        <span style={{
                          backgroundColor: "#4a7c59",
                          color: "white",
                          fontSize: "12px",
                          padding: "3px 10px",
                          borderRadius: "12px",
                          whiteSpace: "nowrap"
                        }}>✓ verified</span>
                      )}
                    </div>
                    <p style={{ margin: "0", lineHeight: "1.6", color: "#374151", fontSize: "13px" }}>📍 {business.location}</p>
                    <p style={{ margin: "0", lineHeight: "1.6", color: "#374151", fontSize: "13px" }}>🏡 {business.category}</p>
                    <p style={{ margin: "0", lineHeight: "1.6", color: "#374151", fontSize: "13px" }}>📞 {business.contact || "—"}</p>
                    <p style={{ margin: "0", lineHeight: "1.6", color: "#6b7280", fontSize: "13px" }}>⏰ {business.timing || "—"}</p>
 
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* ── Empty State ── */}
        {!loading && filteredBusinesses.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 20px" }}>
            <p style={{ fontSize: "56px", margin: "0 0 20px 0" }}>🏙️</p>
            <p style={{ color: "#1e1b4b", fontSize: "20px", fontWeight: "700", margin: "0 0 10px 0" }}>
              No businesses found
            </p>
            <p style={{ color: "#6b7280", fontSize: "15px", margin: "0 0 28px 0", lineHeight: "1.6" }}>
              Nothing matched your search. Try different keywords<br />or browse by a different category.
            </p>
            <button
              onClick={() => { setCategory(null); setSearchtext("") }}
              style={{
                backgroundColor: "#4f46e5",
                color: "white",
                border: "none",
                padding: "12px 28px",
                borderRadius: "12px",
                fontSize: "15px",
                fontWeight: "600",
                cursor: "pointer",
                fontFamily: "inherit"
              }}
            >
              Clear all filters
            </button>
          </div>
        )}

      </div>

      {/* ── Footer ── */}
      <footer style={{
        backgroundColor: "#1e1b4b",
        marginTop: "80px",
        padding: "48px 40px",
        textAlign: "center"
      }}>
        <h3 style={{
          color: "#f5e6d0",
          fontSize: "20px",
          fontWeight: "700",
          margin: "0 0 8px 0",
          letterSpacing: "0.5px"
        }}>
          🤝 Local Connect
        </h3>
        <p style={{
          color: "#a5b4fc",
          fontSize: "14px",
          margin: "0 0 24px 0"
        }}>
          Connecting communities, one business at a time.
        </p>

        <div style={{
          height: "1px",
          backgroundColor: "rgba(255,255,255,0.08)",
          maxWidth: "400px",
          margin: "0 auto 24px"
        }} />

        <p style={{
  color: "#c7d2fe",
  fontSize: "14px",
  fontWeight: "600",
  margin: "0 0 6px 0"
}}>
  Built by Hanan Bashir
</p>
<p style={{
  color: "#6b7280",
  fontSize: "13px",
  margin: "0 0 6px 0"
}}>
  Batch 2022
</p>
<p style={{
  color: "#6b7280",
  fontSize: "13px",
  margin: 0
}}>
  Amar Singh College Srinagar · 2026
</p>
      </footer>

    </main>
  )
}

// test push

