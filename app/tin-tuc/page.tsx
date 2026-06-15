import { NewsExplorer } from "@/components/NewsExplorer";

export default function NewsPage() {
  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">TIN TỨC VINFAST</span>
        <h1>CẬP NHẬT MỚI NHẤT</h1>
        <p>Danh sách tin tức có tìm kiếm, filter danh mục và pagination mock.</p>
      </section>
      <section className="section">
        <NewsExplorer />
      </section>
    </>
  );
}
