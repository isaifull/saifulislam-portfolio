import { useState } from "react";
import { site, social } from "@/lib/site";

export function Contact() {
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyState("copied");
    } catch {
      setCopyState("error");
    }
  }

  return (
    <section id="contact" className="contact-section" aria-labelledby="contact-heading">
      <div className="shell">
        <div className="contact-panel">
          <div className="contact-message">
            <p className="portfolio-label">CONTACT</p>
            <h2 id="contact-heading">Let’s talk sustainability.</h2>
            <p>
              Have a research question or a sustainability decision to work through? Tell me what
              you’re trying to figure out.
            </p>
          </div>
          <div className="contact-actions">
            <a className="signal-cta" href={`mailto:${site.email}`}>
              Email Saiful
            </a>
            <button type="button" onClick={copyEmail}>
              {copyState === "copied" ? "Email copied" : "Copy email address"}
            </button>
            {social.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
            <p role="status" className="contact-copy-status">
              {copyState === "copied"
                ? "Email address copied."
                : copyState === "error"
                  ? site.email
                  : ""}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
