import { PriceTabs } from "@/components/PriceTabs";

export default function PricePage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">VINFAST HTA HAI BÀ TRƯNG</span>
        <h1>BẢNG GIÁ</h1>
        <p>Bảng giá frontend mock, có tab dòng xe và công tắc tạm tính chi phí lăn bánh Hà Nội.</p>
      </section>
      <section className="section">
        <PriceTabs />
      </section>
    </>
  );
}
