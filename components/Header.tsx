"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, Moon, Phone, Search, X } from "lucide-react";
import { useMemo, useState } from "react";
import { formatPrice, hotline, hotlineRaw, vehicles } from "@/data/site";

const nav = [
  { href: "/", label: "Trang Chủ" },
  { href: "/gioi-thieu", label: "Giới Thiệu" },
  { href: "/mua-xe-tra-gop", label: "Mua Xe Trả Góp" },
  { href: "/tin-tuc", label: "Tin Tức" },
  { href: "/lien-he", label: "Liên Hệ" }
];

export function Header() {
  const pathname = usePathname();
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");
  const cars = vehicles.slice(0, 9);

  const results = useMemo(() => {
    if (!query.trim()) return vehicles.slice(0, 5);
    return vehicles
      .filter((car) => car.name.toLowerCase().includes(query.toLowerCase()))
      .slice(0, 5);
  }, [query]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Link className="brand" href="/" aria-label="VinFast HTA Hai Bà Trưng">
            <Image src="/assets/vinfast-logo.png" alt="VinFast" width={132} height={44} priority />
            <span>HTA HAI BA<br />TRƯNG</span>
          </Link>

          <nav className="desktop-nav" aria-label="Điều hướng chính">
            <Link className={`nav-link ${isActive("/") ? "active" : ""}`} href="/">
              Trang Chủ
            </Link>
            <button
              className={`nav-link nav-button ${megaOpen ? "active" : ""}`}
              onClick={() => setMegaOpen((value) => !value)}
              onMouseEnter={() => setMegaOpen(true)}
              type="button"
            >
              Sản Phẩm <ChevronDown size={13} />
            </button>
            {nav.slice(1).map((item) => (
              <Link className={`nav-link ${isActive(item.href) ? "active" : ""}`} href={item.href} key={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button className="icon-button" aria-label="Tìm kiếm" onClick={() => setSearchOpen(true)} type="button">
              <Search size={18} />
            </button>
            <button
              className="icon-button"
              aria-label="Đổi giao diện tối"
              onClick={() => document.documentElement.classList.toggle("theme-dark")}
              type="button"
            >
              <Moon size={18} />
            </button>
            <Link className="price-button" href="/bang-gia">BẢNG GIÁ</Link>
            <Link className="hotline-button" href={`tel:${hotlineRaw}`}>
              <Phone size={18} /> {hotline}
            </Link>
            <button className="mobile-menu-button" onClick={() => setMobileOpen(true)} type="button" aria-label="Menu">
              <Menu size={24} />
            </button>
          </div>
        </div>
        <div className="brand-stripe" />

        {megaOpen && (
          <div className="mega-menu" onMouseLeave={() => setMegaOpen(false)}>
            <div className="mega-grid">
              {cars.map((car) => (
                <Link href={`/${car.slug}`} className="mega-card" key={car.slug} onClick={() => setMegaOpen(false)}>
                  <Image src={car.exterior} alt={car.name} width={190} height={102} />
                  <strong>{car.name}</strong>
                  <span>{formatPrice(car.price)}</span>
                </Link>
              ))}
            </div>
            <div className="mega-footer">
              <Link href="/xe-moi">Xem tất cả xe</Link>
              <Link href="/bang-gia">Bảng giá lăn bánh</Link>
              <Link href="/lien-he">Đăng ký lái thử</Link>
            </div>
          </div>
        )}
      </header>

      {mobileOpen && (
        <div className="drawer-backdrop" role="presentation" onClick={() => setMobileOpen(false)}>
          <aside className="mobile-drawer" onClick={(event) => event.stopPropagation()}>
            <div className="drawer-head">
              <Image src="/assets/vinfast-logo.png" alt="VinFast" width={116} height={38} />
              <button className="icon-button" onClick={() => setMobileOpen(false)} aria-label="Đóng menu" type="button">
                <X size={22} />
              </button>
            </div>
            <div className="drawer-links">
              {nav.map((item) => (
                <Link href={item.href} key={item.href} onClick={() => setMobileOpen(false)}>
                  {item.label}
                </Link>
              ))}
              <Link href="/xe-moi" onClick={() => setMobileOpen(false)}>Sản Phẩm</Link>
              <Link href="/bang-gia" onClick={() => setMobileOpen(false)}>Bảng Giá</Link>
            </div>
            <div className="drawer-products">
              {vehicles.slice(0, 8).map((car) => (
                <Link href={`/${car.slug}`} key={car.slug} onClick={() => setMobileOpen(false)}>
                  <span>{car.name}</span>
                  <small>{formatPrice(car.price)}</small>
                </Link>
              ))}
            </div>
          </aside>
        </div>
      )}

      {searchOpen && (
        <div className="search-overlay" role="dialog" aria-label="Tìm kiếm xe">
          <div className="search-panel">
            <button className="icon-button close-search" onClick={() => setSearchOpen(false)} aria-label="Đóng tìm kiếm" type="button">
              <X size={22} />
            </button>
            <span className="eyebrow">TÌM KIẾM NHANH</span>
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Nhập VF3, VF8, Green..."
            />
            <div className="search-results">
              {results.map((car) => (
                <Link href={`/${car.slug}`} key={car.slug} onClick={() => setSearchOpen(false)}>
                  <Image src={car.exterior} alt={car.name} width={130} height={72} />
                  <span>
                    <strong>{car.name}</strong>
                    <small>{formatPrice(car.price)}</small>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
