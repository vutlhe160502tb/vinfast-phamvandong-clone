import { VehicleBrowser } from "@/components/VehicleBrowser";

export default function CarsPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">DANH MỤC XE</span>
        <h1>XE MỚI</h1>
        <p>Lọc, tìm kiếm, sắp xếp và phân trang toàn bộ dòng xe mock giống flow người dùng có thể bấm từ website gốc.</p>
      </section>
      <section className="section">
        <VehicleBrowser />
      </section>
    </>
  );
}
