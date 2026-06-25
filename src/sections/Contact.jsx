import { useState } from "react";
import SplitHeading from "../components/SplitHeading";
import AnimatedContent from "../components/AnimatedContent";
import StarBorder from "../components/StarBorder";
import { FiMail, FiInstagram, FiLinkedin, FiSend } from "react-icons/fi";
import "./Contact.css";

// Placeholder — replace with Afsheen's real WhatsApp number (country code, no spaces/+)
const WHATSAPP_NUMBER = "923000000000";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const text = `Hi Afsheen, my name is ${form.name || "—"}.%0A%0A${form.message || ""}%0A%0A(Reply to: ${form.email || "—"})`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, "_blank");
  };

  return (
    <section className="contact section-pad" id="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <p className="eyebrow">Contact</p>
          <SplitHeading text="Let's build something" mode="word" className="contact__heading" />
          <SplitHeading text="thoughtful" mode="word" className="contact__heading" delay={0.08} />
          <p className="contact__note">
            Have a project in mind? Send a message and it'll land straight in
            WhatsApp — no inbox waiting.
          </p>

          <div className="contact__direct">
            <a href="mailto:afshe.dev10@gmail.com" className="contact__direct-link">
              <FiMail size={16} /> afshe.dev10@gmail.com
            </a>
          </div>

          <div className="contact__social">
            <a href="https://www.instagram.com/afshe.dev10/" target="_blank" rel="noreferrer" aria-label="Instagram">
              <FiInstagram size={17} />
            </a>
            <a href="https://linkedin.com/in/afsheen-khan-b4b003408" target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={17} />
            </a>
          </div>
        </div>

        <AnimatedContent direction="up" className="contact__form-wrap">
          <form className="contact__form" onSubmit={handleSubmit}>
            <div className="contact__field">
              <label htmlFor="name">Name</label>
              <input id="name" name="name" type="text" required value={form.name} onChange={handleChange} placeholder="Your name" />
            </div>
            <div className="contact__field">
              <label htmlFor="email">Email</label>
              <input id="email" name="email" type="email" required value={form.email} onChange={handleChange} placeholder="you@email.com" />
            </div>
            <div className="contact__field contact__field--grow">
              <label htmlFor="message">Message</label>
              <textarea id="message" name="message" rows="6" required value={form.message} onChange={handleChange} placeholder="Tell me about your project" />
            </div>

            <StarBorder as="button" type="submit" className="contact__submit">
              Send via WhatsApp <FiSend size={14} />
            </StarBorder>
          </form>
        </AnimatedContent>
      </div>
    </section>
  );
}
