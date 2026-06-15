import Image from "next/image";
import Link from "next/link";
import { Award, BadgeCheck, BatteryCharging, Car, Clock, CreditCard, ShieldCheck, Sparkles } from "lucide-react";
import { LeadForm } from "@/components/LeadForm";
import { VehicleBrowser } from "@/components/VehicleBrowser";
import { formatPrice, hotline, hotlineRaw, mainVehicles } from "@/data/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <video className="hero-video" src="/assets/media/hero-vinfast.mp4" autoPlay muted loop playsInline />
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="eyebrow">ĐẠI LÝ CHÍNH HÃNG · HÀ NỘI</span>
          <h1>XE ĐIỆN<br />VINFAST.</h1>
          <p>Trải nghiệm thế hệ xe điện mới nhất tại showroom chính hãng Hai Bà Trưng, tư vấn tận tâm, giao xe tận nhà.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="#model-lineup">KHÁM PHÁ XE</Link>
            <Link className="btn btn-outline" href="#lead-form">ĐĂNG KÝ LÁI THỬ</Link>
          </div>
        </div>
        <div className="hero-stats">
          <div><strong>4</strong><span>Mẫu xe điện</span></div>
          <div><strong>10</strong><span>Năm bảo hành</span></div>
          <div><strong>19%</strong><span>Hỗ trợ trả góp</span></div>
          <div><strong>24/7</strong><span>Tư vấn lập tức</span></div>
        </div>
      </section>

      <div className="model-rail">
        {mainVehicles.slice(0, 6).map((car) => (
          <Link href={`/${car.slug}`} key={car.slug}>
            {car.name}<span>{formatPrice(car.price)}</span>
          </Link>
        ))}
      </div>

      <section className="section" id="model-lineup">
        <div className="section-head">
          <div>
            <span className="eyebrow">DÒNG XE VINFAST</span>
            <h2>CHỌN XE<br />CỦA BẠN.</h2>
          </div>
          <Link className="text-link" href="/xe-moi">XEM TẤT CẢ →</Link>
        </div>
        <VehicleBrowser home />
      </section>

      <section className="section soft">
        <div className="dealer-grid">
          <div className="dealer-copy">
            <span className="eyebrow">SHOWROOM CHÍNH HÃNG</span>
            <h2>ĐẠI LÝ VINFAST UY TÍN TẠI HÀ NỘI.</h2>
            <p>VinFast HTA Hai Bà Trưng hỗ trợ khách hàng từ chọn xe, lái thử, hồ sơ trả góp đến bàn giao và bảo dưỡng. Giao diện này mô phỏng website gốc, mọi form đang xử lý mock.</p>
            <Link className="text-link" href="/gioi-thieu">TÌM HIỂU THÊM →</Link>
          </div>
          <div className="dealer-image">
            <Image src="/assets/showroom/showroom.jpg" alt="Showroom VinFast HTA Hai Bà Trưng" width={900} height={675} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">CAM KẾT ĐẠI LÝ</span>
            <h2>MUA XE<br />KHÔNG LO.</h2>
          </div>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><Clock /><h3>GIAO XE NHANH CHÓNG</h3><p>Lịch giao xe rõ ràng, hỗ trợ đăng ký và bàn giao tận nơi theo nhu cầu.</p></article>
          <article className="feature-card"><BadgeCheck /><h3>XE CHÍNH HÃNG 100%</h3><p>Thông tin xe, giá, khuyến mãi và bảo hành minh bạch.</p></article>
          <article className="feature-card"><ShieldCheck /><h3>BẢO HÀNH - BẢO DƯỠNG</h3><p>Hệ sinh thái dịch vụ VinFast, tư vấn lịch chăm sóc xe sau bán.</p></article>
          <article className="feature-card"><CreditCard /><h3>HỖ TRỢ TRẢ GÓP 85%</h3><p>Mock calculator giúp ước tính nhanh khoản vay trước khi làm hồ sơ thật.</p></article>
        </div>
      </section>

      <section className="section soft">
        <div className="section-head">
          <div>
            <span className="eyebrow">QUY TRÌNH MUA XE</span>
            <h2>ĐƠN GIẢN.<br />NHANH CHÓNG.</h2>
          </div>
        </div>
        <div className="process-steps">
          <article className="process-step"><strong>01</strong><Car /><h3>TÌM KIẾM THÔNG TIN XE</h3><p>Chọn mẫu xe, phiên bản, giá và thông số nổi bật.</p></article>
          <article className="process-step"><strong>02</strong><BatteryCharging /><h3>TƯ VẤN & LÁI THỬ XE</h3><p>Đặt lịch lái thử hoặc nhận tư vấn tại showroom.</p></article>
          <article className="process-step"><strong>03</strong><Award /><h3>KÝ HỢP ĐỒNG</h3><p>Chốt cấu hình, ưu đãi, hồ sơ trả góp và lịch bàn giao.</p></article>
          <article className="process-step"><strong>04</strong><Sparkles /><h3>TIẾN HÀNH GIAO XE</h3><p>Nhận xe, hướng dẫn sử dụng, sạc và bảo hành.</p></article>
        </div>
      </section>

      <section className="cta-band">
        <div>
          <span className="eyebrow">LÁI THỬ MIỄN PHÍ TẬN NHÀ</span>
          <h2>Đặt lịch trong hôm nay.</h2>
          <p>Hotline tư vấn nhanh: <a href={`tel:${hotlineRaw}`}>{hotline}</a></p>
        </div>
        <div className="cta-actions">
          <Link className="btn btn-light" href="#lead-form">ĐĂNG KÝ LÁI THỬ</Link>
          <Link className="btn btn-ghost" href="/khuyen-mai">XEM KHUYẾN MÃI</Link>
        </div>
      </section>

      <section className="section" id="lead-form">
        <div className="section-head">
          <div>
            <span className="eyebrow">LIÊN HỆ ĐẠI LÝ</span>
            <h2>ĐĂNG KÝ NHẬN<br />BÁO GIÁ & TƯ VẤN.</h2>
          </div>
        </div>
        <LeadForm />
      </section>
    </>
  );
}
