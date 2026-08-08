import Link from "next/link";
import navLinks from "./navLinks";

export default function Footer() {
  return (
    <footer>
      <div className="footer-grid">
        <div>
          <div className="footer-logo">
            <img src="/logo-placeholder.svg" alt="logo" style={{ width: 28, height: 28 }} />
            A Better Childcare 2A
          </div>
          <p style={{ color: "#cdd8e6" }}>
            Safe, nurturing childcare where children learn, play, and grow.<br />
            Licensed family child care serving Bothell, WA since 2024.
          </p>
        </div>
        <div>
          <h4>Explore</h4>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href}>{l.label}</Link>
          ))}
        </div>
        <div>
          <h4>Get in Touch</h4>
          <a>Phone: 425-219-2075</a>
          <a>Email: yaelabccare@outlook.com</a>
          <a>Address: 19228 25th Dr SE, Bothell, WA 98012</a>
          <a>Hours: Mon–Fri 7:30am–5:30pm, Closed Sat & Sun</a>
        </div>
      </div>
      <div className="foot-bottom">© 2026 A Better Childcare 2A. All Rights Reserved.</div>
    </footer>
  );
}
