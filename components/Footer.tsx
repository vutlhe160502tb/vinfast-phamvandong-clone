import Link from "next/link";
import { email, formatPrice, hotline, hotlineRaw, vehicles } from "@/data/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="m-stripe" />
      <div className="footer-grid">
        <section>
          <span className="eyebrow">VINFAST HTA HAI BÀ TRƯNG</span>
          <h2>Đại lý VinFast chính hãng tại Hà Nội.</h2>
          <p>Tư vấn xe điện, lái thử, trả góp và bàn giao xe tận tâm. Giao diện clone, mọi dữ liệu đang ở mức frontend mock.</p>
          <Link className="footer-hotline" href={`tel:${hotlineRaw}`}>{hotline}</Link>
          <Link href={`mailto:${email}`}>{email}</Link>
        </section>
        <section>
          <h3>Dòng xe</h3>
          <div className="footer-links">
            {vehicles.slice(0, 14).map((car) => (
              <Link href={`/${car.slug}`} key={car.slug}>{car.name}</Link>
            ))}
          </div>
        </section>
        <section>
          <h3>Dịch vụ</h3>
          <div className="footer-links">
            <Link href="/bang-gia">Bảng Giá Xe</Link>
            <Link href="/mua-xe-tra-gop">Mua Xe Trả Góp</Link>
            <Link href="/lien-he">Đăng Ký Lái Thử</Link>
            <Link href="/khuyen-mai">Khuyến Mãi</Link>
            <Link href="/tin-tuc">Tin Tức</Link>
            <Link href="/gioi-thieu">Giới Thiệu Đại Lý</Link>
          </div>
        </section>
        <section>
          <h3>Giá nổi bật</h3>
          <div className="mini-price-list">
            {vehicles.slice(0, 6).map((car) => (
              <Link href={`/${car.slug}`} key={car.slug}>
                <span>{car.shortName}</span>
                <strong>{formatPrice(car.price)}</strong>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <div className="footer-bottom">
        <span>© 2026 VinFast HTA Hai Bà Trưng mock clone.</span>
        <Link href={`tel:${hotlineRaw}`}>HOTLINE: {hotline}</Link>
      </div>
    </footer>
  );
}
