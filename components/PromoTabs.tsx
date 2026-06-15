"use client";

import { useState } from "react";
import { promotions } from "@/data/site";

export function PromoTabs() {
  const [active, setActive] = useState(0);
  return (
    <section className="promo-tabs">
      <div className="tabs">
        {promotions.map((item, index) => (
          <button className={active === index ? "active" : ""} key={item.title} onClick={() => setActive(index)} type="button">
            {item.title}
          </button>
        ))}
      </div>
      <div className="promo-panel">
        <span className="eyebrow">{promotions[active].tag}</span>
        <h2>{promotions[active].title}</h2>
        <p>{promotions[active].detail}</p>
        <a className="btn btn-primary" href="/lien-he">NHẬN ƯU ĐÃI</a>
      </div>
    </section>
  );
}
