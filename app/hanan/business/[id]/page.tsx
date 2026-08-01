import { db } from "../../../firebase"
import { doc, getDoc, collection, getDocs } from "firebase/firestore"
import ReviewForm from "../../../../components/ReviewForm"

import Link from "next/link"

export default async function BusinessPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const decodedId = decodeURIComponent(id)
  const docRef = doc(db, "hanan", decodedId)
  const snapshot = await getDoc(docRef)
  const data = snapshot.data()
  if (!data) return <div>Business not found</div>

  const reviewsSnapshot = await getDocs(collection(db, "hanan", decodedId, "reviews"))
  const reviews = reviewsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))

  const photos: string[] = Array.isArray(data.photoUrls) ? data.photoUrls : []
  const heroPhoto = photos[0] || null
  const thumbPhotos = photos.slice(1)

  // ── College coordinates (fixed starting point) ──
  const COLLEGE_LAT = 34.155454899999995 
  const COLLEGE_LNG = 74.64790959999999

  // ── Business coordinates from Firebase ──
  const businessLat: number | null = data.lat ?? null
  const businessLng: number | null = data.lng ?? null

  // ── Build URLs only if coordinates exist ──
  const mapEmbedUrl = businessLat && businessLng
    ? `https://www.google.com/maps?q=${businessLat},${businessLng}&output=embed`
    : null

  const directionsUrl = businessLat && businessLng
  ? `https://www.google.com/maps/dir/SSM+College+of+Engineering,+Parihaspora,+Pattan,+Jammu+and+Kashmir+193121/${businessLat},${businessLng}`
  : null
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
          .detail-hero-photo {
            height: 220px !important;
          }
          .detail-title {
            font-size: 24px !important;
          }
          .detail-card {
            padding: 20px !important;
          }
          .thumb-row {
            overflow-x: auto !important;
          }
        }
      `}</style>

      {/* ── Header ── */}
      <div className="header-bar" style={{
        backgroundColor: "#1e1b4b",
        padding: "24px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        boxShadow: "0 2px 8px rgba(0,0,0,0.15)"
      }}>
        <div>
          <h1 style={{ color: "#f5e6d0", fontSize: "28px", margin: "0 0 4px 0", letterSpacing: "1px" }}>
            🤝 Local Connect
          </h1>
          <p style={{ color: "#a5b4fc", margin: 0, fontSize: "14px" }}>
            Discover trusted local businesses in your community
          </p>
        </div>
        <Link href="/hanan" style={{
          backgroundColor: "rgba(255,255,255,0.1)",
          color: "#f5e6d0",
          padding: "10px 20px",
          borderRadius: "10px",
          fontWeight: "600",
          textDecoration: "none",
          fontSize: "14px",
          border: "1px solid rgba(255,255,255,0.15)"
        }}>
          ← Back to listings
        </Link>
      </div>

      {/* ── Page Content ── */}
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "40px 24px" }}>

        {/* ── Photo Gallery ── */}
        {heroPhoto && (
          <div style={{ marginBottom: "28px", borderRadius: "20px", overflow: "hidden", boxShadow: "0 8px 32px rgba(0,0,0,0.12)" }}>
            <a href={heroPhoto} target="_blank" rel="noopener noreferrer">
              <img
                src={heroPhoto}
                alt={data.name}
                className="detail-hero-photo" style={{
                  width: "100%",
                  height: "360px",
                  objectFit: "cover",
                  objectPosition: "center",
                  display: "block",
                  cursor: "pointer"
                }}
              />
            </a>
            {thumbPhotos.length > 0 && (
              <div className="thumb-row" style={{ display: "flex", gap: "0", borderTop: "3px solid #f8fafc" }}>
                {thumbPhotos.map((url: string, index: number) => (
                  <a key={index} href={url} target="_blank" rel="noopener noreferrer"
                    style={{ flex: 1, maxWidth: "200px", overflow: "hidden" }}>
                    <img
                      src={url}
                      alt={`${data.name} photo ${index + 2}`}
                      style={{
                        width: "100%",
                        height: "110px",
                        objectFit: "cover",
                        objectPosition: "center",
                        display: "block",
                        cursor: "pointer",
                        transition: "opacity 0.2s",
                        borderRight: "3px solid #f8fafc"
                      }}
                    />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── Business Info Card ── */}
        <div className="detail-card" style={{
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "36px",
          marginBottom: "28px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          borderTop: "5px solid #4f46e5"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "24px" }}>
            <h2 className="detail-title" style={{ margin: 0, color: "#1e1b4b", fontSize: "32px", fontWeight: "700", lineHeight: "1.2" }}>
              {data.name}
            </h2>
            {data.verified && (
              <span style={{
                backgroundColor: "#4a7c59",
                color: "white",
                fontSize: "13px",
                padding: "6px 14px",
                borderRadius: "20px",
                fontWeight: "600",
                whiteSpace: "nowrap",
                marginLeft: "16px",
                marginTop: "4px"
              }}>✓ Verified</span>
            )}
          </div>

          <div style={{ display: "flex", gap: "10px", marginBottom: "28px", flexWrap: "wrap" }}>
            {data.category && (
              <span style={{
                backgroundColor: "#ede9fe",
                color: "#4f46e5",
                padding: "6px 14px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "600"
              }}>🏡 {data.category}</span>
            )}
            {data.timing && (
              <span style={{
                backgroundColor: "#f0fdf4",
                color: "#166534",
                padding: "6px 14px",
                borderRadius: "999px",
                fontSize: "13px",
                fontWeight: "600"
              }}>⏰ {data.timing}</span>
            )}
          </div>

          <div style={{ height: "1px", backgroundColor: "#f1f5f9", marginBottom: "28px" }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {data.location && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <span style={{ fontSize: "20px", marginTop: "1px" }}>📍</span>
                <div>
                  <p style={{ margin: "0 0 2px 0", fontSize: "11px", fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>Location</p>
                  <p style={{ margin: 0, fontSize: "15px", color: "#1e1b4b", fontWeight: "500" }}>{data.location}</p>
                </div>
              </div>
            )}
            {data.phone && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <span style={{ fontSize: "20px", marginTop: "1px" }}>📞</span>
                <div>
                  <p style={{ margin: "0 0 2px 0", fontSize: "11px", fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>Phone</p>
                  <p style={{ margin: 0, fontSize: "15px", color: "#1e1b4b", fontWeight: "500" }}>{data.phone}</p>
                </div>
              </div>
            )}
            {data.price && (
              <div style={{ display: "flex", alignItems: "flex-start", gap: "14px" }}>
                <span style={{ fontSize: "20px", marginTop: "1px" }}>💰</span>
                <div>
                  <p style={{ margin: "0 0 2px 0", fontSize: "11px", fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>Price Range</p>
                  <p style={{ margin: 0, fontSize: "15px", color: "#1e1b4b", fontWeight: "500" }}>{data.price}</p>
                </div>
              </div>
            )}
          </div>

          {data.description && (
            <>
              <div style={{ height: "1px", backgroundColor: "#f1f5f9", margin: "28px 0" }} />
              <div>
                <p style={{ margin: "0 0 10px 0", fontSize: "11px", fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>About</p>
                <p style={{ margin: 0, fontSize: "15px", color: "#374151", lineHeight: "1.7" }}>{data.description}</p>
              </div>
            </>
          )}
        </div>

        {/* ── Location Card ── */}
        {mapEmbedUrl && directionsUrl && (
          <div className="detail-card" style={{
            backgroundColor: "white",
            borderRadius: "20px",
            padding: "36px",
            marginBottom: "28px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            borderTop: "5px solid #4f46e5"
          }}>

            {/* Card heading */}
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
              <span style={{ fontSize: "22px" }}>🗺️</span>
              <h3 style={{ margin: 0, color: "#1e1b4b", fontSize: "20px", fontWeight: "700" }}>
                How to Get Here
              </h3>
            </div>

            {/* Starting point label */}
            <div style={{
              backgroundColor: "#ede9fe",
              borderRadius: "12px",
              padding: "12px 16px",
              marginBottom: "16px",
              display: "flex",
              alignItems: "center",
              gap: "10px"
            }}>
              <span style={{ fontSize: "16px" }}>🎓</span>
              <p style={{ margin: 0, fontSize: "13px", color: "#4f46e5", fontWeight: "600" }}>
                Directions start from: SSM College of Engineering
              </p>
            </div>

            {/* Embedded map */}
            <div style={{
              borderRadius: "14px",
              overflow: "hidden",
              marginBottom: "20px",
              border: "2px solid #e0e7ff"
            }}>
              <iframe
                src={mapEmbedUrl}
                width="100%"
                height="300"
                style={{ border: "none", display: "block" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            {/* Directions button */}
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "10px",
                backgroundColor: "#4f46e5",
                color: "white",
                padding: "14px 24px",
                borderRadius: "12px",
                fontWeight: "700",
                fontSize: "15px",
                textDecoration: "none",
                width: "100%",
                boxSizing: "border-box" as const
              }}
            >
              🧭 Get Directions from SSM College
            </a>

          </div>
        )}

        {/* ── Reviews Section ── */}
        <div className="detail-card" style={{
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "36px",
          marginBottom: "28px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "24px" }}>
            <h3 style={{ margin: 0, color: "#1e1b4b", fontSize: "20px", fontWeight: "700" }}>Reviews</h3>
            <span style={{
              backgroundColor: "#ede9fe",
              color: "#4f46e5",
              fontSize: "13px",
              fontWeight: "700",
              padding: "3px 10px",
              borderRadius: "999px"
            }}>{reviews.length}</span>
          </div>

          {reviews.length === 0 ? (
            <div style={{ textAlign: "center", padding: "32px 0" }}>
              <p style={{ fontSize: "36px", margin: "0 0 12px 0" }}>💬</p>
              <p style={{ color: "#6b7280", fontSize: "15px", margin: 0 }}>No reviews yet — be the first!</p>
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {reviews.map((review: any) => (
                <div key={review.id} style={{
                  backgroundColor: "#f8fafc",
                  borderRadius: "14px",
                  padding: "20px 24px",
                  borderLeft: "4px solid #a5b4fc"
                }}>
                  <p style={{ fontSize: "32px", color: "#c7d2fe", margin: "0 0 8px 0", lineHeight: 1 }}>"</p>
                  <p style={{ margin: 0, color: "#374151", fontSize: "15px", lineHeight: "1.7" }}>{review.text}</p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* ── Leave a Review ── */}
        <div className="detail-card" style={{
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "36px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)"
        }}>
          <h3 style={{ margin: "0 0 20px 0", color: "#1e1b4b", fontSize: "20px", fontWeight: "700" }}>
            Leave a Review
          </h3>
          <ReviewForm id={id} collectionName="hanan" />
        </div>

        {/* ── Bottom back button ── */}
        <div style={{ textAlign: "center", padding: "16px 0 8px" }}>
          <Link href="/hanan" style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#6b7280",
            fontSize: "14px",
            fontWeight: "600",
            textDecoration: "none",
            padding: "12px 24px",
            borderRadius: "12px",
            border: "2px solid #e0e7ff",
            backgroundColor: "white",
            transition: "all 0.2s"
          }}>
            ← Back to all listings
          </Link>
        </div>

      </div>
    </main>
  )
}

    

    