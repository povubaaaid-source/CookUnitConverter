import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with the CookingConverter team.",
};

export default function ContactPage() {
  return (
    <div className="container" style={{ padding: "3rem 0", maxWidth: 600, margin: "0 auto" }}>
      <h1 style={{ fontSize: "2.5rem", marginBottom: "0.5rem", textAlign: "center" }}>Contact Us</h1>
      <p style={{ color: "var(--color-text-secondary)", marginBottom: "2rem", textAlign: "center" }}>
        Have a question, spotted a measurement error, or want to suggest a new ingredient? We&apos;d love to hear from you.
      </p>

      <div className="card" style={{ padding: "2rem" }}>
        <form style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div>
            <label htmlFor="name" style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "var(--color-text)" }}>
              Name
            </label>
            <input 
              type="text" 
              id="name" 
              name="name" 
              className="input-field" 
              style={{ fontSize: "1rem", padding: "0.75rem 1rem" }}
              required 
            />
          </div>
          <div>
            <label htmlFor="email" style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "var(--color-text)" }}>
              Email
            </label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              className="input-field"
              style={{ fontSize: "1rem", padding: "0.75rem 1rem" }}
              required 
            />
          </div>
          <div>
            <label htmlFor="subject" style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "var(--color-text)" }}>
              Subject
            </label>
            <select 
              id="subject" 
              name="subject" 
              className="select-field"
              style={{ fontSize: "1rem", padding: "0.75rem 1rem" }}
            >
              <option value="general">General Inquiry</option>
              <option value="ingredient">Suggest an Ingredient</option>
              <option value="correction">Report a Data Correction</option>
              <option value="business">Business / Partnership</option>
            </select>
          </div>
          <div>
            <label htmlFor="message" style={{ display: "block", marginBottom: "0.5rem", fontWeight: 600, color: "var(--color-text)" }}>
              Message
            </label>
            <textarea 
              id="message" 
              name="message" 
              className="input-field" 
              rows={5}
              style={{ fontSize: "1rem", padding: "0.75rem 1rem", resize: "vertical" }}
              required 
            />
          </div>
          <button type="submit" className="btn-primary" style={{ width: "100%", marginTop: "0.5rem" }}>
            Send Message
          </button>
        </form>
      </div>
      
      <p style={{ textAlign: "center", color: "var(--color-text-secondary)", fontSize: "0.875rem", marginTop: "2rem" }}>
        Or email us directly at <a href="mailto:hello@cookingconverter.app" style={{ color: "var(--color-primary)", textDecoration: "underline" }}>hello@cookingconverter.app</a>
      </p>
    </div>
  );
}
