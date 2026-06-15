"use client";

import { useState } from "react";
import { vehicles } from "@/data/site";

export function LeadForm({ compact = false }: { compact?: boolean }) {
  const [sent, setSent] = useState(false);
  const [need, setNeed] = useState("Báo giá ưu đãi");

  return (
    <form
      className={`lead-form ${compact ? "compact" : ""}`}
      onSubmit={(event) => {
        event.preventDefault();
        setSent(true);
      }}
    >
      <label>
        HỌ VÀ TÊN
        <input required placeholder="Nguyễn Văn A" />
      </label>
      <label>
        SỐ ĐIỆN THOẠI
        <input required type="tel" placeholder="0985 97 83 97" />
      </label>
      <label>
        MẪU XE QUAN TÂM
        <select defaultValue="">
          <option value="" disabled>Chọn mẫu xe...</option>
          {vehicles.map((car) => <option key={car.slug}>{car.shortName}</option>)}
        </select>
      </label>
      <label>
        NHU CẦU
        <select value={need} onChange={(event) => setNeed(event.target.value)}>
          <option>Báo giá ưu đãi</option>
          <option>Đăng ký lái thử</option>
          <option>Tư vấn trả góp</option>
          <option>Bảo hành / Bảo dưỡng</option>
        </select>
      </label>
      <label className="full">
        GHI CHÚ
        <input placeholder="Thời gian tiện liên hệ" />
      </label>
      <button className="btn btn-primary full" type="submit">
        GỬI YÊU CẦU TƯ VẤN
      </button>
      {sent && (
        <p className="form-toast">
          Đã nhận yêu cầu "{need}". Đây là mock frontend, chưa gửi API thật.
        </p>
      )}
    </form>
  );
}
