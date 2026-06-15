import Image from "next/image";
import Link from "next/link";
import { formatPrice, type Vehicle } from "@/data/site";

export function ProductCard({ car }: { car: Vehicle }) {
  return (
    <Link className="model-card" href={`/${car.slug}`}>
      <div className="model-image">
        <Image src={car.image} alt={car.name} width={760} height={428} />
        <span>{car.segment}</span>
      </div>
      <div className="model-body">
        <h3>{car.name}</h3>
        <p>{car.description}</p>
        <div className="spec-row">
          <div><strong>{car.range}</strong><span>QUÃNG ĐƯỜNG</span></div>
          <div><strong>{car.warranty}</strong><span>BẢO HÀNH</span></div>
        </div>
        <div className="model-bottom">
          <span><small>GIÁ XE</small><strong>{formatPrice(car.price)}</strong></span>
          <em>XEM CHI TIẾT →</em>
        </div>
      </div>
    </Link>
  );
}
