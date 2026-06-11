import { useState } from "react";
import type { FormEvent } from "react";
import { sendContactMessage } from "../api/contactApi";

const contactCards = [
  ["Phone", "+94 XX XXX XXXX"],
  ["WhatsApp", "+94 XX XXX XXXX"],
  ["Location", "Sri Lanka"],
  ["Facebook", "Mali Creation"],
  ["Instagram", "Mali Creation"],
];

const ideaPoints = ["Board type", "Size", "Color", "Text/name", "Event date"];

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("");
    setError("");
    setLoading(true);

    try {
      await sendContactMessage({ name, email, message });
      setStatus("Thank you. Your message was sent successfully.");
      setName("");
      setEmail("");
      setMessage("");
    } catch {
      setError("Message sending failed. Please try again or contact us directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="section-padding min-h-[calc(100vh-80px)] bg-background">
      <div className="container-custom">
        <div className="mb-10 max-w-3xl">
          <p className="font-bold text-secondary">Contact</p>
          <h1 className="mt-2 text-4xl font-extrabold text-textMain md:text-5xl">
            Contact Us
          </h1>
          <p className="mt-5 leading-8 text-textMuted">
            Tell us about your light board idea. We can help with the board
            type, wording, color, size, and design direction.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-3xl border border-yellow-100 bg-white p-6 shadow-soft md:p-8">
            {status && (
              <div className="mb-5 rounded-2xl bg-green-50 p-4 text-sm font-semibold text-green-700">
                {status}
              </div>
            )}
            {error && (
              <div className="mb-5 rounded-2xl bg-orange-50 p-4 text-sm font-semibold text-secondary">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-2 block text-sm font-bold text-textMain">
                  Name
                </label>
                <input
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                  placeholder="Your name"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-textMain">
                  Email
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-bold text-textMain">
                  Message
                </label>
                <textarea
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="min-h-40 w-full resize-y rounded-2xl border border-yellow-100 bg-yellow-50/40 px-5 py-4 outline-none focus:ring-2 focus:ring-yellow-300"
                  placeholder="Tell us the board type, text, size, color, and event date."
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-xl bg-primaryContainer px-6 py-4 font-bold text-primary transition hover:shadow-glow disabled:opacity-60"
              >
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>

          <div className="space-y-6">
            <div className="rounded-3xl border border-yellow-100 bg-white p-6 shadow-soft">
              <h2 className="text-2xl font-extrabold text-textMain">
                Send your light board idea
              </h2>
              <p className="mt-3 leading-7 text-textMuted">
                For a faster design plan, include these details in your
                message.
              </p>
              <div className="mt-5 grid gap-3">
                {ideaPoints.map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl bg-yellow-50 px-4 py-3 font-bold text-textMain"
                  >
                    {point}
                  </div>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              {contactCards.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl border border-yellow-100 bg-white p-5 shadow-soft"
                >
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-secondary">
                    {label}
                  </p>
                  <p className="mt-2 font-bold text-textMain">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
