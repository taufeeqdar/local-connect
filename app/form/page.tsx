"use client"
import { useState } from "react"
import { db } from "../firebase"
import { doc, setDoc } from "firebase/firestore"
import Link from "next/link"

export default function FormPage() {
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    location: "",
    price: "",
    contact: "",
    timing: "",
    description: "",
    photoUrls: [""]
  })

  const addPhotoUrl = () => {
    setFormData({ ...formData, photoUrls: [...formData.photoUrls, ""] })
  }

  const removePhotoUrl = (index: number) => {
    const updated = formData.photoUrls.filter((_, i) => i !== index)
    setFormData({ ...formData, photoUrls: updated })
  }

  const updatePhotoUrl = (index: number, value: string) => {
    const updated = formData.photoUrls.map((url, i) => i === index ? value : url)
    setFormData({ ...formData, photoUrls: updated })
  }

  const handleSubmit = async () => {
    if (
      formData.name !== "" &&
      formData.category !== "" &&
      formData.location !== "" &&
      formData.contact !== ""
    ) {
      const slug = formData.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
      await setDoc(doc(db, "Business-01", slug), formData)
      setSubmitted(true)
      setErrorMessage("")
    } else {
      setErrorMessage("Please fill in all required fields marked with *")
    }
  }

  const fields = [
    { label: "Business Name", key: "name", required: true, placeholder: "e.g. Krishna Bakery" },
    { label: "Category", key: "category", required: true, placeholder: "e.g. Bakery, Cafe, Pharmacy" },
    { label: "Location", key: "location", required: true, placeholder: "e.g. Diver Yakhimanpora, SSM College Road" },
    { label: "Contact Number", key: "contact", required: true, placeholder: "e.g. 9876543210" },
    { label: "Price Range", key: "price", required: false, placeholder: "e.g. ₹50 – ₹200" },
    { label: "Timing", key: "timing", required: false, placeholder: "e.g. 09:00 AM – 09:00 PM" },
    { label: "Description", key: "description", required: false, placeholder: "Tell customers what makes your business special..." },
  ]

  const inputStyle = {
    width: "100%",
    padding: "12px 16px",
    fontSize: "15px",
    border: "2px solid #e0e7ff",
    borderRadius: "12px",
    backgroundColor: "#f8fafc",
    fontFamily: "system-ui, sans-serif",
    boxSizing: "border-box" as const,
    outline: "none",
    color: "#1e1b4b",
  }

  const labelStyle = {
    display: "block" as const,
    fontSize: "13px",
    fontWeight: "600" as const,
    color: "#374151",
    marginBottom: "6px"
  }

  // ── Success Page ──
  if (submitted) {
    return (
      <main style={{ minHeight: "100vh", backgroundColor: "#f8fafc", fontFamily: "system-ui, sans-serif" }}>
        
        {/* ── Responsive styles (mobile only) ── */}
      <style>{`
        @media (max-width: 640px) {
          .header-bar {
            flex-direction: column !important;
            align-items: flex-start !important;
            gap: 12px !important;
            padding: 16px 20px !important;
          }
          .form-card {
            padding: 20px !important;
          }
        }
      `}</style>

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
          <Link href="/" style={{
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

        <div style={{ maxWidth: "680px", margin: "0 auto", padding: "60px 24px" }}>
          <div className="form-card" style={{
            backgroundColor: "white",
            borderRadius: "20px",
            padding: "48px 40px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
            textAlign: "center"
          }}>
            <p style={{ fontSize: "56px", margin: "0 0 20px 0" }}>🎉</p>
            <h2 style={{ color: "#1e1b4b", fontSize: "26px", fontWeight: "700", margin: "0 0 10px 0" }}>
              Listing Submitted!
            </h2>
            <p style={{ color: "#6b7280", fontSize: "15px", margin: "0 0 36px 0", lineHeight: "1.6" }}>
              Your business has been listed on Local Connect.<br />Here's what you submitted:
            </p>

            <div style={{
              backgroundColor: "#f8fafc",
              borderRadius: "14px",
              padding: "24px",
              textAlign: "left",
              marginBottom: "32px"
            }}>
              {[
                { label: "Business Name", value: formData.name },
                { label: "Category", value: formData.category },
                { label: "Location", value: formData.location },
                { label: "Contact", value: formData.contact },
                { label: "Price Range", value: formData.price },
                { label: "Timing", value: formData.timing },
                { label: "Description", value: formData.description },
              ].filter(item => item.value !== "").map((item, index, arr) => (
                <div key={item.label} style={{
                  paddingBottom: index < arr.length - 1 ? "14px" : "0",
                  marginBottom: index < arr.length - 1 ? "14px" : "0",
                  borderBottom: index < arr.length - 1 ? "1px solid #e0e7ff" : "none"
                }}>
                  <p style={{ margin: "0 0 3px 0", fontSize: "11px", fontWeight: "700", color: "#9ca3af", textTransform: "uppercase", letterSpacing: "0.5px" }}>
                    {item.label}
                  </p>
                  <p style={{ margin: 0, color: "#1e1b4b", fontSize: "15px", fontWeight: "500", wordBreak: "break-word" }}>
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <Link href="/" style={{
              display: "inline-block",
              backgroundColor: "#4f46e5",
              color: "white",
              padding: "14px 32px",
              borderRadius: "12px",
              textDecoration: "none",
              fontSize: "15px",
              fontWeight: "600"
            }}>
              ← Back to listings
            </Link>
          </div>
        </div>
      </main>
    )
  }

  // ── Form Page ──
  return (
    <main style={{ minHeight: "100vh", backgroundColor: "#f8fafc", fontFamily: "system-ui, sans-serif" }}>
      <style>{`
    @media (max-width: 640px) {
      .header-bar {
        flex-direction: column !important;
        align-items: flex-start !important;
        gap: 12px !important;
        padding: 16px 20px !important;
      }
      .form-card {
        padding: 20px !important;
      }
    }
  `}</style>

      {/* Header */}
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
        <Link href="/" style={{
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

      <div style={{ maxWidth: "680px", margin: "0 auto", padding: "40px 24px" }}>

        {/* Page heading */}
        <div style={{ marginBottom: "28px" }}>
          <h2 style={{ color: "#1e1b4b", fontSize: "28px", fontWeight: "700", margin: "0 0 8px 0" }}>
            List Your Business
          </h2>
          <p style={{ color: "#6b7280", fontSize: "15px", margin: 0 }}>
            Fill in the details below and your business will appear on Local Connect.
          </p>
        </div>

        {/* Form card */}
        <div className="form-card" style={{
          backgroundColor: "white",
          borderRadius: "20px",
          padding: "36px",
          boxShadow: "0 4px 20px rgba(0,0,0,0.08)",
          borderTop: "5px solid #4f46e5"
        }}>

          {/* Regular fields */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px", marginBottom: "24px" }}>
            {fields.map((field) => (
              <div key={field.key}>
                <label style={labelStyle}>
                  {field.label}
                  {field.required && <span style={{ color: "#dc2626", marginLeft: "4px" }}>*</span>}
                </label>
                <input
                  placeholder={field.placeholder}
                  onChange={(event) => setFormData({ ...formData, [field.key]: event.target.value })}
                  style={inputStyle}
                />
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ height: "1px", backgroundColor: "#f1f5f9", marginBottom: "24px" }} />

          {/* Photo URLs section */}
          <div style={{ marginBottom: "28px" }}>
            <label style={{ ...labelStyle, marginBottom: "14px" }}>
              📸 Photo URLs
              <span style={{ color: "#9ca3af", fontWeight: "400", marginLeft: "8px" }}>
                (optional — paste Cloudinary URLs)
              </span>
            </label>

            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              {formData.photoUrls.map((url, index) => (
                <div key={index} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                  <input
                    placeholder={`Photo ${index + 1} URL`}
                    value={url}
                    onChange={(event) => updatePhotoUrl(index, event.target.value)}
                    style={{ ...inputStyle, flex: 1 }}
                  />
                  {formData.photoUrls.length > 1 && (
                    <button
                      onClick={() => removePhotoUrl(index)}
                      style={{
                        width: "40px", height: "40px",
                        backgroundColor: "#fee2e2",
                        color: "#dc2626",
                        border: "none",
                        borderRadius: "10px",
                        cursor: "pointer",
                        fontSize: "16px",
                        flexShrink: 0
                      }}
                    >✕</button>
                  )}
                </div>
              ))}
            </div>

            <button
              onClick={addPhotoUrl}
              style={{
                marginTop: "12px",
                padding: "10px 18px",
                backgroundColor: "#ede9fe",
                color: "#4f46e5",
                border: "none",
                borderRadius: "10px",
                cursor: "pointer",
                fontFamily: "system-ui, sans-serif",
                fontSize: "14px",
                fontWeight: "600"
              }}
            >
              + Add another photo
            </button>
          </div>

          {/* Error message */}
          {errorMessage !== "" && (
            <div style={{
              backgroundColor: "#fef2f2",
              border: "1px solid #fecaca",
              borderRadius: "10px",
              padding: "12px 16px",
              marginBottom: "20px"
            }}>
              <p style={{ color: "#dc2626", fontSize: "14px", margin: 0, fontWeight: "500" }}>
                ⚠️ {errorMessage}
              </p>
            </div>
          )}

          {/* Submit */}
          <button
            onClick={handleSubmit}
            style={{
              width: "100%",
              backgroundColor: "#4f46e5",
              color: "white",
              border: "none",
              padding: "16px",
              borderRadius: "12px",
              fontSize: "16px",
              fontWeight: "700",
              fontFamily: "system-ui, sans-serif",
              cursor: "pointer"
            }}
          >
            Submit Listing →
          </button>

          <p style={{ color: "#9ca3af", fontSize: "13px", textAlign: "center", margin: "16px 0 0 0" }}>
            Fields marked with <span style={{ color: "#dc2626" }}>*</span> are required
          </p>
        </div>
      </div>
    </main>
  )
}
