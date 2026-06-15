import Image from "next/image";
import Link from "next/link";
import { Facebook, Mail, MessageCircle, Phone } from "lucide-react";
import { email, hotline, hotlineRaw } from "@/data/site";

export function FloatingContacts() {
  return (
    <>
      <aside className="floating-contact" aria-label="Liên hệ nhanh">
        <Link href={`tel:${hotlineRaw}`} aria-label="Gọi điện"><Phone size={21} /></Link>
        <Link href="https://www.facebook.com/vfauco/" aria-label="Facebook"><Facebook size={21} /></Link>
        <Link href={`mailto:${email}`} aria-label="Email"><Mail size={21} /></Link>
        <Link href={`https://zalo.me/${hotlineRaw}`} aria-label="Zalo">
          <Image src="/assets/icons/zalo.svg" alt="" width={30} height={30} />
        </Link>
      </aside>
      <nav className="mobile-contact-bar" aria-label="Liên hệ nhanh mobile">
        <Link href={`tel:${hotlineRaw}`}><Phone size={17} />Gọi Điện</Link>
        <Link href={`sms:${hotlineRaw}`}><MessageCircle size={17} />Nhắn Tin</Link>
        <Link href={`https://zalo.me/${hotlineRaw}`}>
          <Image src="/assets/icons/zalo.svg" alt="" width={17} height={17} />Zalo
        </Link>
        <Link href="/#lead-form"><Mail size={17} />Tư Vấn</Link>
      </nav>
    </>
  );
}
