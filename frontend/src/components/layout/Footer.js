
import Image from "next/image";
import Link from "next/link";
import { siInstagram, siWhatsapp } from "simple-icons";

const socialPlatforms = [
  {
    icon: siInstagram,
    url: "https://www.instagram.com/p/DgZ-V8NCJBZ/?knvt=MXYyMnM0djExYWVvcQ==",
    label: "Visit Future Voice Network on Instagram",
  },
  {
    icon: siWhatsapp,
    url: "https://wa.me/254782729130",
    label: "Chat with Future Voice Network on WhatsApp",
  },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">
        <div className="footer-brand">
          <Link href="/" aria-label="Future Voice Network home">
            <Image
              src="/logos/fvn-logo.png"
              alt="Future Voice Network logo"
              width={150}
              height={58}
            />
          </Link>

          <p>
            Supporting young refugee students in accessing and continuing
            their education.
          </p>

          <div className="footer-socials" aria-label="Social media platforms">
            {socialPlatforms.map((platform) => (
              <a
                href={platform.url}
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-icon"
                key={platform.icon.slug}
                aria-label={platform.label}
                title={platform.icon.title}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d={platform.icon.path} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="footer-links">
          <h2>Explore</h2>
          <Link href="/">Home</Link>
          <Link href="/programmes">Programmes</Link>
          <Link href="/about">About Us</Link>
          <Link href="/get-involved">Get Involved</Link>
          <Link href="/contact">Contact</Link>
        </div>

        <div className="footer-mission">
          <h2>Our Mission</h2>
          <p>
            To support young refugee students in accessing and continuing
            their education.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; 2026 Future Voice Network. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
