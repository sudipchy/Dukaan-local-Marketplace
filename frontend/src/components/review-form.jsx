"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

// Review form at the bottom of the product page.
export default function ReviewForm({ productId }) {
  const router = useRouter();
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [authorName, setAuthorName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // logged-in users don't need to type their name
  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then((d) => d.user && setAuthorName(d.user.name))
      .catch(() => null);
  }, []);

  async function submit(e) {
    e.preventDefault();
    setError("");
    setBusy(true);
    const res = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ productId, rating, comment, authorName }),
    });
    setBusy(false);
    if (res.ok) {
      setComment("");
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || "Could not post the review.");
    }
  }

  return (
    <form onSubmit={submit} className="card p-4">
      <div className="section-title">Write a review</div>

      <div className="mb-3">
        <label className="label">Rating</label>
        <select value={rating} onChange={(e) => setRating(Number(e.target.value))} className="input max-w-32">
          <option value={5}>★★★★★ (5)</option>
          <option value={4}>★★★★ (4)</option>
          <option value={3}>★★★ (3)</option>
          <option value={2}>★★ (2)</option>
          <option value={1}>★ (1)</option>
        </select>
      </div>

      {!authorName && (
        <div className="mb-3">
          <label className="label">Your name</label>
          <input value={authorName} onChange={(e) => setAuthorName(e.target.value)} className="input" required />
        </div>
      )}

      <div className="mb-3">
        <label className="label">Comment</label>
        <textarea
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          rows={3}
          className="input"
          placeholder="How was the product and the delivery?"
          required
        />
      </div>

      {error && <p className="mb-3 text-sm text-red-600">{error}</p>}

      <button className="btn-yellow" disabled={busy}>
        {busy ? "Posting…" : "Post review"}
      </button>
    </form>
  );
}
