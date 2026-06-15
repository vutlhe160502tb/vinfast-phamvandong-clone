"use client";

import { useState } from "react";
import { formatPrice, vehicles } from "@/data/site";

export function PriceTabs() {
  const [type, setType] = useState<"passenger" | "service" | "all">("passenger");
  const [rolling, setRolling] = useState(true);
  const list = vehicles.filter((car) => type === "all" || car.type === type);

  return (
    <section className="price-section">
      <div className="browser-toolbar">
        <div className="tabs">
          <button className={type === "passenger" ? "active" : ""} onClick={() => setType("passenger")} type="button">XE Ô TÔ ĐIỆN</button>
          <button className={type === "service" ? "active" : ""} onClick={() => setType("service")} type="button">DÒNG XE DỊCH VỤ</button>
          <button className={type === "all" ? "active" : ""} onClick={() => setType("all")} type="button">TẤT CẢ</button>
        </div>
        <label className="toggle-line">
          <input type="checkbox" checked={rolling} onChange={(event) => setRolling(event.target.checked)} />
          Tạm tính lăn bánh Hà Nội
        </label>
      </div>
      <div className="price-table">
        <div className="price-row heading">
          <span>Mẫu xe</span><span>Phân khúc</span><span>Giá niêm yết</span><span>{rolling ? "Tạm tính lăn bánh" : "Ưu đãi"}</span>
        </div>
        {list.map((car) => {
          const rollingPrice = car.price ? car.price + 25000000 : 0;
          return (
            <a className="price-row" href={`/${car.slug}`} key={car.slug}>
              <span><strong>{car.name}</strong><small>{car.range} · {car.warranty}</small></span>
              <span>{car.segment}</span>
              <span>{formatPrice(car.price)}</span>
              <span>{rolling ? formatPrice(rollingPrice) : "Liên hệ đại lý"}</span>
            </a>
          );
        })}
      </div>
    </section>
  );
}
