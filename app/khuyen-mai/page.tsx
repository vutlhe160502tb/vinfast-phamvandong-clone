import { PromoTabs } from "@/components/PromoTabs";

export default function PromotionsPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">ƯU ĐÃI VINFAST</span>
        <h1>KHUYẾN MÃI</h1>
        <p>Các tab ưu đãi mock mô phỏng khu vực khuyến mãi, người dùng có thể chuyển chương trình và bấm nhận tư vấn.</p>
      </section>
      <section className="section">
        <PromoTabs />
      </section>
    </>
  );
}
