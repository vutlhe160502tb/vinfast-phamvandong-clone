import { MapPin, Phone } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { address, email, hotline, hotlineRaw } from "@/data/site";

export default function ContactPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">LIÊN HỆ ĐẠI LÝ</span>
        <h1>LÁI THỬ & TƯ VẤN</h1>
        <p>Form liên hệ mock có trạng thái gửi thành công, mô phỏng flow đăng ký lái thử của website gốc.</p>
      </section>
      <section className="section">
        <div className="contact-grid">
          <div>
            <span className="eyebrow">ĐĂNG KÝ LÁI THỬ</span>
            <h2>Để lại thông tin, tư vấn viên sẽ liên hệ.</h2>
            <LeadForm compact />
          </div>
          <div className="promo-panel">
            <h2>VinFast HTA Hai Bà Trưng</h2>
            <p><MapPin size={18} /> {address}</p>
            <p><Phone size={18} /> <a href={`tel:${hotlineRaw}`}>{hotline}</a></p>
            <p>{email}</p>
            <div className="m-stripe" />
            <p>Khung bản đồ được mock ở frontend. Khi có API/backend thật có thể gắn Google Maps hoặc CRM lead.</p>
          </div>
        </div>
      </section>
    </>
  );
}
