import Accordion from "./Accordion";

export default function PageRenderer({ sections }) {
  return sections.map((s, i) => {
    switch (s.type) {
      case "text":
        return (
          <section className={`section ${s.alt ? "alt" : ""}`} key={i}>
            <div className="section-head">
              {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
              <h2>{s.title}</h2>
              <p>{s.body}</p>
            </div>
          </section>
        );

      case "gallery-preview":
        return (
          <section className="section alt" key={i}>
            <div className="section-head">
              <span className="eyebrow">{s.eyebrow}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
            <div className="grid cols-4 gallery-grid">
              {(s.icons || ["🍳", "🧩", "🎭", "🖍️"]).map((ic, j) => (
                <div className="imgph" key={j}>{ic}</div>
              ))}
            </div>
            <p style={{ textAlign: "center", marginTop: 20 }}>
              <a href={s.linkHref} className="btn link-btn">{s.linkText}</a>
            </p>
          </section>
        );

      case "programs":
        return (
          <section className="section" key={i}>
            <div className="section-head">
              <span className="eyebrow">{s.eyebrow}</span>
              <h2>{s.title}</h2>
              <p>{s.text}</p>
            </div>
            <div className="pill-row">
              {s.pills.map((p, j) => <span className="pill" key={j}>{p}</span>)}
            </div>
            <p style={{ textAlign: "center", marginTop: 26 }}>
              <a href={s.buttonLink} className="btn">{s.button}</a>
            </p>
          </section>
        );

      case "reviews":
        return (
          <section className="section alt" key={i}>
            <div className="section-head">
              <span className="eyebrow">{s.eyebrow}</span>
              <h2>{s.title}</h2>
            </div>
            <div className="grid cols-3">
              {s.items.map((r, j) => (
                <div className="card review-card" key={j}>
                  <div className="stars">★★★★★</div>
                  <p>{r.text}</p>
                  <span className="review-name">{r.name}</span>
                </div>
              ))}
            </div>
          </section>
        );

      case "cta":
        return (
          <section className={`section ${s.style === "navy" ? "navy" : ""}`} key={i}>
            <h2>{s.title}</h2>
            <p style={{ maxWidth: 600, margin: "14px auto 26px" }}>{s.text}</p>
            {s.button && <a href={s.buttonLink} className="btn">{s.button}</a>}
          </section>
        );

      case "cards":
        return (
          <section className={`section ${s.alt ? "alt" : ""}`} key={i}>
            <div className="section-head">
              {s.eyebrow && <span className="eyebrow">{s.eyebrow}</span>}
              {s.title && <h2>{s.title}</h2>}
              {s.text && <p>{s.text}</p>}
            </div>
            <div className={`grid ${s.cols === 4 ? "cols-4" : "cols-3"}`}>
              {s.items.map((c, j) => (
                <div className="card" key={j} style={c.center ? { textAlign: "center" } : {}}>
                  <div className="icon" style={c.center ? { margin: "0 auto 14px" } : {}}>{c.icon}</div>
                  <h3>{c.title}</h3>
                  {c.age && <div className="age">{c.age}</div>}
                  {c.text && <p>{c.text}</p>}
                  {c.price && <span className="price">{c.price}</span>}
                </div>
              ))}
            </div>
          </section>
        );

      case "gallery":
        return (
          <section className="section" key={i}>
            <div className="grid cols-4 gallery-grid">
              {s.items.map((ic, j) => <div className="imgph" key={j}>{ic}</div>)}
            </div>
          </section>
        );

      case "callout":
        return (
          <section className="section" key={i}>
            {s.body && <div style={{ maxWidth: 700, margin: "0 auto", lineHeight: 1.8 }}><p>{s.body}</p></div>}
            <div className="callout" dangerouslySetInnerHTML={{ __html: s.text }} />
          </section>
        );

      case "accordion":
        return (
          <section className="section" style={{ paddingTop: 0 }} key={i}>
            <Accordion items={s.items} />
          </section>
        );

      case "contact-cards":
        return (
          <section className="section" style={{ paddingTop: 0 }} key={i}>
            <div className="grid cols-3">
              {s.items.map((c, j) => (
                <div className="card contact-card" key={j}>
                  <div className="icon" style={{ margin: "0 auto 14px" }}>{c.icon}</div>
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                </div>
              ))}
            </div>
          </section>
        );

      case "hours":
        return (
          <section className="section alt" key={i}>
            <div className="section-head"><h2>{s.title}</h2></div>
            <div className="hours-box" style={{ maxWidth: 500, margin: "0 auto" }}>
              {s.rows.map((r, j) => (
                <div className="hours-row" key={j}><span>{r.day}</span><span>{r.time}</span></div>
              ))}
            </div>
            {s.social && (
              <>
                <div className="section-head" style={{ marginTop: 40 }}>
                  <h3>{s.social.title}</h3>
                  <p>{s.social.text}</p>
                </div>
                <p style={{ textAlign: "center" }}>
                  {s.social.links.map((l, j) => (
                    <span className="pill" style={{ marginRight: 10 }} key={j}>{l}</span>
                  ))}
                </p>
              </>
            )}
          </section>
        );

      case "map":
        return (
          <section className="section" key={i}>
            <div className="section-head"><h2>{s.title}</h2></div>
            <div className="map-box">
              <div className="map-ph">🗺️ {s.address}</div>
              <div className="hours-box">
                <p>{s.note}</p>
                <button className="btn" style={{ marginTop: 14 }}>Open in Maps</button>
              </div>
            </div>
          </section>
        );

      default:
        return null;
    }
  });
}
