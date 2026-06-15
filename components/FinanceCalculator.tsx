"use client";

import { useMemo, useState } from "react";
import { formatPrice, vehicles } from "@/data/site";

export function FinanceCalculator() {
  const [slug, setSlug] = useState("vinfast-vf6");
  const [down, setDown] = useState(20);
  const [months, setMonths] = useState(84);
  const [rate, setRate] = useState(8.5);

  const car = vehicles.find((item) => item.slug === slug) ?? vehicles[0];
  const result = useMemo(() => {
    const price = car.price || 500000000;
    const loan = price * (1 - down / 100);
    const monthlyRate = rate / 100 / 12;
    const payment = loan * (monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
    return { loan, payment, upfront: price - loan };
  }, [car.price, down, months, rate]);

  return (
    <section className="finance-box">
      <div className="finance-controls">
        <label>
          MẪU XE
          <select value={slug} onChange={(event) => setSlug(event.target.value)}>
            {vehicles.filter((car) => car.price > 0).map((item) => (
              <option value={item.slug} key={item.slug}>{item.name}</option>
            ))}
          </select>
        </label>
        <label>
          TRẢ TRƯỚC {down}%
          <input type="range" min={15} max={85} step={5} value={down} onChange={(event) => setDown(Number(event.target.value))} />
        </label>
        <label>
          THỜI HẠN {months} THÁNG
          <input type="range" min={24} max={96} step={12} value={months} onChange={(event) => setMonths(Number(event.target.value))} />
        </label>
        <label>
          LÃI SUẤT / NĂM
          <input type="number" value={rate} min={1} max={16} step={0.1} onChange={(event) => setRate(Number(event.target.value))} />
        </label>
      </div>
      <div className="finance-result">
        <span className="eyebrow">KẾT QUẢ TẠM TÍNH</span>
        <h2>{car.name}</h2>
        <div><span>Giá xe</span><strong>{formatPrice(car.price)}</strong></div>
        <div><span>Trả trước</span><strong>{formatPrice(result.upfront)}</strong></div>
        <div><span>Khoản vay</span><strong>{formatPrice(result.loan)}</strong></div>
        <div className="highlight"><span>Dự kiến / tháng</span><strong>{formatPrice(result.payment)}</strong></div>
        <p>Kết quả là mock frontend, ngân hàng sẽ thẩm định và báo số chính thức.</p>
      </div>
    </section>
  );
}
