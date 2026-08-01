"use client"
import { useState } from "react"
import { db } from "../app/firebase"
import { collection, addDoc } from "firebase/firestore"

export default function ReviewForm({ id, collectionName = "Business-01" }: { id: string, collectionName?: string }) {
  const [review, setReview] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [errorMessage, setErrorMessage] = useState("")

  const handleSubmit = async () => {
    if (review !== "") {
      await addDoc(collection(db, collectionName, id, "reviews"), { text: review })
      setSubmitted(true)
      setErrorMessage("")
    } else {
      setErrorMessage("Review cannot be empty")
    }
  }

  if (submitted) {
    return (
      <div style={{
        textAlign: "center",
        padding: "32px 0"
      }}>
        <p style={{ fontSize: "40px", margin: "0 0 12px 0" }}>🎉</p>
        <p style={{ color: "#4a7c59", fontSize: "16px", fontWeight: "600", margin: "0 0 4px 0" }}>
          Review submitted!
        </p>
        <p style={{ color: "#6b7280", fontSize: "14px", margin: 0 }}>
          Thank you for helping the community.
        </p>
      </div>
    )
  }

  return (
    <div>
      <textarea
        placeholder="Share your experience with this business..."
        onChange={(event) => setReview(event.target.value)}
        rows={4}
        style={{
          width: "100%",
          padding: "14px 16px",
          fontSize: "15px",
          border: "2px solid #e0e7ff",
          borderRadius: "12px",
          backgroundColor: "#f8fafc",
          fontFamily: "system-ui, sans-serif",
          boxSizing: "border-box",
          marginBottom: "12px",
          resize: "vertical",
          outline: "none",
          color: "#1e1b4b",
          lineHeight: "1.6"
        }}
      />
      {errorMessage !== "" && (
        <p style={{
          color: "#dc2626",
          fontSize: "13px",
          margin: "0 0 12px 0",
          fontWeight: "500"
        }}>⚠️ {errorMessage}</p>
      )}
      <button
        onClick={handleSubmit}
        style={{
          backgroundColor: "#4f46e5",
          color: "white",
          border: "none",
          padding: "12px 28px",
          borderRadius: "12px",
          fontSize: "15px",
          fontWeight: "600",
          fontFamily: "system-ui, sans-serif",
          cursor: "pointer"
        }}
      >
        Submit Review
      </button>
    </div>
  )
}