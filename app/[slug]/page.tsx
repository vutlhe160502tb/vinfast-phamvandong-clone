import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LeadForm } from "@/components/LeadForm";
import { ProductCard } from "@/components/ProductCard";
import { formatPrice, vehicles } from "@/data/site";

export function generateStaticParams() {
  return vehicles.map((car) => ({ slug: car.slug }));
}

export default function ProductPage({ params }: { params: { slug: string } }) {
  const car = vehicles.find((item) => item.slug === params.slug);
  if (!car) notFound();
  const related = vehicles.filter((item) => item.slug !== car.slug).slice(0, 3);

  return (
    <>
      <section className="product-hero">
        <div className="product-copy">
          <span className="eyebrow">{car.segment}</span>
          <h1>{car.name}</h1>
          <p>{car.description}</p>
          <div className="color-row">
            {car.colors.map((color) => <span className="swatch" style={{ background: color }} key={color} />)}
          </div>
          <div className="hero-actions">
            <Link className="btn btn-primary" href="/lien-he">ĐĂNG KÝ LÁI THỬ</Link>
            <Link className="btn btn-outline" href="/mua-xe-tra-gop">TÍNH TRẢ GÓP</Link>
          </div>
        </div>
        <div className="product-media">
          <Image src={car.exterior} alt={car.name} width={980} height={560} priority />
        </div>
      </section>
      <section className="product-specs">
        <div><span>GIÁ XE</span><strong>{formatPrice(car.price)}</strong></div>
        <div><span>QUÃNG ĐƯỜNG</span><strong>{car.range}</strong></div>
        <div><span>BẢO HÀNH</span><strong>{car.warranty}</strong></div>
        <div><span>SỐ CHỖ</span><strong>{car.seats}</strong></div>
      </section>
      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">THÔNG TIN CHI TIẾT</span>
            <h2>{car.name}</h2>
          </div>
        </div>
        <div className="feature-grid">
          <article className="feature-card"><h3>PIN</h3><p>{car.battery}</p></article>
          <article className="feature-card"><h3>CÔNG SUẤT</h3><p>{car.power}</p></article>
          <article className="feature-card"><h3>ƯU ĐÃI</h3><p>Tư vấn báo giá và chương trình hiện hành tại đại lý.</p></article>
          <article className="feature-card"><h3>GIAO XE</h3><p>Hỗ trợ đăng ký, bảo hiểm và bàn giao theo lịch hẹn.</p></article>
        </div>
      </section>
      <section className="section soft" id="lead-form">
        <div className="section-head">
          <div>
            <span className="eyebrow">NHẬN BÁO GIÁ</span>
            <h2>ĐĂNG KÝ TƯ VẤN.</h2>
          </div>
        </div>
        <LeadForm />
      </section>
      <section className="section">
        <div className="section-head">
          <div>
            <span className="eyebrow">SẢN PHẨM TƯƠNG TỰ</span>
            <h2>CÓ THỂ BẠN QUAN TÂM.</h2>
          </div>
        </div>
        <div className="model-grid">
          {related.map((item) => <ProductCard car={item} key={item.slug} />)}
        </div>
      </section>
    </>
  );
}
