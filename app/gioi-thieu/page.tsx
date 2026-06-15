import Image from "next/image";
import { BadgeCheck, Headphones, ShieldCheck } from "lucide-react";

export default function AboutPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">VINFAST HTA HAI BÀ TRƯNG</span>
        <h1>GIỚI THIỆU</h1>
        <p>Trang giới thiệu đại lý clone theo cấu trúc gốc: hero ngắn, nội dung showroom và các cam kết dịch vụ.</p>
      </section>
      <section className="section soft">
        <div className="dealer-grid">
          <div className="dealer-image">
            <Image src="/assets/showroom/showroom.jpg" alt="Showroom VinFast" width={900} height={675} />
          </div>
          <div className="dealer-copy">
            <span className="eyebrow">SHOWROOM CHÍNH HÃNG</span>
            <h2>ĐẠI LÝ VINFAST UY TÍN TẠI HÀ NỘI</h2>
            <p>Đội ngũ tư vấn hỗ trợ khách hàng chọn xe, lái thử, đăng ký, trả góp, bảo hiểm và chăm sóc sau bán.</p>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="feature-grid">
          <article className="feature-card"><BadgeCheck /><h3>CHÍNH HÃNG 100%</h3><p>Xe và chính sách được tư vấn minh bạch theo hệ thống VinFast.</p></article>
          <article className="feature-card"><Headphones /><h3>TƯ VẤN CHUYÊN NGHIỆP</h3><p>Hỗ trợ so sánh mẫu xe, phiên bản và nhu cầu sử dụng.</p></article>
          <article className="feature-card"><ShieldCheck /><h3>HẬU MÃI ĐẦY ĐỦ</h3><p>Bảo hành, bảo dưỡng và hướng dẫn sử dụng xe điện sau bàn giao.</p></article>
          <article className="feature-card"><BadgeCheck /><h3>GIAO XE NHANH</h3><p>Điều phối hồ sơ và lịch bàn giao theo nhu cầu khách hàng.</p></article>
        </div>
      </section>
    </>
  );
}
