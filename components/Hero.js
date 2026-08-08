export default function Hero({ hero }) {
  if (!hero) return null;
  return (
    <section className="hero">
      <div className="star" style={{ top: 60, left: "8%" }}>★</div>
      <div className="star teal" style={{ top: 120, right: "10%" }}>★</div>
      {hero.eyebrow && <span className="eyebrow">{hero.eyebrow}</span>}
      <h1>{hero.title}</h1>
      {hero.tagline && <div className="tagline">{hero.tagline}</div>}
      {hero.desc && <p className="desc">{hero.desc}</p>}
      {hero.button && (
        <a href={hero.buttonLink || "/contact"} className="btn">{hero.button}</a>
      )}
      {hero.photoCaption && (
        <div className="hero-photo">
          <div className="imgph">🧸📚🎨</div>
          <div className="caption-bar">{hero.photoCaption}</div>
        </div>
      )}
    </section>
  );
}
