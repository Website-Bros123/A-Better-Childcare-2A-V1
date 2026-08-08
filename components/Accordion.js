import { useState } from "react";

export default function Accordion({ items }) {
  const [openIndex, setOpenIndex] = useState(0);
  return (
    <div>
      {items.map((item, i) => (
        <div key={i} className={`accordion-item ${openIndex === i ? "open" : ""}`}>
          <div className="accordion-q" onClick={() => setOpenIndex(openIndex === i ? -1 : i)}>
            {item.q}<span className="plus">+</span>
          </div>
          <div className="accordion-a">{item.a}</div>
        </div>
      ))}
    </div>
  );
}
