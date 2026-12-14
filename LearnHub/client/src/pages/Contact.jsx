import Page from "../components/Page.jsx";
import { api, formValues } from "../api.js";
import { useApp } from "../context.jsx";

export default function Contact() {
  const { flash } = useApp();

  async function submit(e) {
    e.preventDefault();
    const form = e.target;
    try {
      const res = await api("/contact", { method: "POST", body: formValues(form) });
      flash(res.message);
      form.reset();
    } catch (error) {
      flash(error.message, "error");
    }
  }

  return (
    <Page title="Contact Us" css="contact" nav footer>
      <section className="hero">
        <h2>Contact Us</h2>
        <p>We’d love to hear from you! Get in touch for support, feedback, or partnership inquiries.</p>
      </section>

      <section className="contact">
        <div className="contact-form">
          <h3>Send Us a Message</h3>
          <form id="contactForm" onSubmit={submit}>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <input type="text" name="subject" placeholder="Subject" required />
            <textarea name="message" placeholder="Your Message" required />
            <button type="submit">Send Message</button>
          </form>
        </div>

        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p><i>📍</i> 123 Edu Street, Knowledge City, India</p>
          <p><i>📞</i> +91 98765 43210</p>
          <p><i>📧</i> support@learnhub.com</p>
          <h3>Follow Us</h3>
          <p>🌐 Facebook | Twitter | Instagram | LinkedIn</p>
        </div>
      </section>
    </Page>
  );
}
