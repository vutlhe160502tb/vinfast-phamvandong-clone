"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ProductCard } from "@/components/ProductCard";
import { mainVehicles, vehicles } from "@/data/site";

export function VehicleBrowser({ home = false }: { home?: boolean }) {
  const [type, setType] = useState<"passenger" | "service" | "all">(home ? "passenger" : "all");
  const [sort, setSort] = useState("featured");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);

  const list = useMemo(() => {
    const source = home ? mainVehicles : vehicles;
    const filtered = source
      .filter((car) => (type === "all" ? true : car.type === type))
      .filter((car) => car.name.toLowerCase().includes(query.toLowerCase()));
    if (sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    return filtered;
  }, [home, query, sort, type]);

  const pageSize = home ? 9 : 6;
  const pages = Math.max(1, Math.ceil(list.length / pageSize));
  const visible = list.slice((page - 1) * pageSize, page * pageSize);

  return (
    <div>
      <div className="browser-toolbar">
        <div className="tabs">
          {(home
            ? [
                ["passenger", "XE Ô TÔ ĐIỆN"],
                ["service", "DÒNG XE DỊCH VỤ"]
              ]
            : [
                ["passenger", "XE Ô TÔ ĐIỆN"],
                ["service", "DÒNG XE DỊCH VỤ"],
                ["all", "TẤT CẢ"]
              ]
          ).map(([value, label]) => (
            <button
              className={type === value ? "active" : ""}
              key={value}
              onClick={() => {
                setType(value as typeof type);
                setPage(1);
              }}
              type="button"
            >
              {label}
            </button>
          ))}
        </div>
        {!home && (
          <div className="filter-controls">
            <label className="search-field">
              <Search size={17} />
              <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Tìm mẫu xe" />
            </label>
            <select value={sort} onChange={(event) => setSort(event.target.value)}>
              <option value="featured">Sắp xếp nổi bật</option>
              <option value="price-asc">Giá tăng dần</option>
              <option value="price-desc">Giá giảm dần</option>
            </select>
          </div>
        )}
      </div>
      <div className="model-grid">
        {visible.map((car) => <ProductCard car={car} key={car.slug} />)}
      </div>
      {!home && (
        <div className="pagination">
          {Array.from({ length: pages }).map((_, index) => (
            <button
              key={index}
              className={page === index + 1 ? "active" : ""}
              onClick={() => setPage(index + 1)}
              type="button"
            >
              {index + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
