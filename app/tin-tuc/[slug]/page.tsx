import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { news } from "@/data/site";

export function generateStaticParams() {
  return news.map((item) => ({ slug: item.slug }));
}

export default function ArticlePage({ params }: { params: { slug: string } }) {
  const article = news.find((item) => item.slug === params.slug);
  if (!article) notFound();

  return (
    <>
      <section className="page-hero">
        <span className="eyebrow">{article.category} · {article.date}</span>
        <h1>{article.title}</h1>
        <p>{article.excerpt}</p>
      </section>
      <section className="section">
        <article className="article-body">
          <Image src={article.image} alt={article.title} width={1100} height={620} />
          <p>Đây là nội dung mock được dựng để clone flow đọc tin của website gốc. Người dùng có thể mở bài viết, xem ảnh, nội dung và quay lại danh sách tin tức.</p>
          <p>Với khách hàng đang tìm hiểu xe điện VinFast, đại lý hỗ trợ tư vấn chi tiết về chi phí lăn bánh, hồ sơ trả góp, lịch lái thử và các ưu đãi hiện hành.</p>
          <p>Thông tin chính thức về giá bán, khuyến mãi và chương trình ngân hàng sẽ được xác nhận bởi tư vấn viên trước khi ký hợp đồng.</p>
          <Link className="btn btn-primary" href="/tin-tuc">QUAY LẠI TIN TỨC</Link>
        </article>
      </section>
    </>
  );
}
