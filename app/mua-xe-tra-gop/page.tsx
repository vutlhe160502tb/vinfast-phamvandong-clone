import { FinanceCalculator } from "@/components/FinanceCalculator";

export default function FinancePage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">NGÂN HÀNG ĐỐI TÁC</span>
        <h1>ƯỚC TÍNH TRẢ GÓP</h1>
        <p>Thay đổi mẫu xe, trả trước, thời hạn vay và lãi suất để xem khoản thanh toán dự kiến.</p>
      </section>
      <section className="section">
        <FinanceCalculator />
      </section>
    </>
  );
}
