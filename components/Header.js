import Link from "next/link";
import { useRouter } from "next/router";
import navLinks from "./navLinks";

export default function Header() {
  const router = useRouter();
  return (
    <header>
      <Link href="/" className="logo">
        {/* Replace /public/logo-placeholder.svg with the real A Better Childcare 2A logo when ready */}
        <img src="/logo-placeholder.svg" alt="A Better Childcare 2A logo placeholder" />
        A Better Childcare 2A
      </Link>
      <nav>
        {navLinks.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={router.pathname === l.href ? "active" : ""}
          >
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="header-right">
        <div className="lang-toggle">
          <span className="on">EN</span>
          <span>ES</span>
        </div>
        <Link href="/contact" className="btn">Schedule a Tour</Link>
      </div>
    </header>
  );
}
