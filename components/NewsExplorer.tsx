"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { news } from "@/data/site";

export function NewsExplorer() {
  const [category, setCategory] = useState("Tất cả");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const categories = ["Tất cả", ...Array.from(new Set(news.map((item) => item.category)))];
  const filtered = useMemo(
    () =>
      news.filter((item) => (category === "Tất cả" || item.category === category) && item.title.toLowerCase().includes(query.toLowerCase())),
    [category, query]
  );
  const pages = Math.max(1, Math.ceil(filtered.length / 3));
  const visible = filtered.slice((page - 1) * 3, page * 3);

  return (
    <>
      <div className="news-tools">
        <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm tin tức..." />
        <div className="tabs compact-tabs">
          {categories.map((item) => (
            <button
              type="button"
              key={item}
              className={item === category ? "active" : ""}
              onClick={() => {
                setCategory(item);
                setPage(1);
              }}
            >
              {item}
            </button>
          ))}
        </div>
      </div>
      <div className="news-grid">
        {visible.map((item) => (
          <Link className="news-card" href={`/tin-tuc/${item.slug}`} key={item.slug}>
            <Image src={item.image} alt={item.title} width={720} height={405} />
            <span>{item.category} · {item.date}</span>
            <h2>{item.title}</h2>
            <p>{item.excerpt}</p>
            <em>ĐỌC TIẾP →</em>
          </Link>
        ))}
      </div>
      <div className="pagination">
        {Array.from({ length: pages }).map((_, index) => (
          <button className={page === index + 1 ? "active" : ""} key={index} onClick={() => setPage(index + 1)} type="button">
            {index + 1}
          </button>
        ))}
      </div>
    </>
  );
}
