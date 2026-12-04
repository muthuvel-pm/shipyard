import Link from "next/link";
import type { Product } from "../data/products";

export default function ProductCard({ product }: { product: Product }) {
  return (
    <Link href={`/product/${product.id}`} className="card">
      <div className="card-art" style={{ backgroundColor: product.accent }}>
        <span className="card-emoji" aria-hidden="true">
          {product.emoji}
        </span>
      </div>
      <div className="card-body">
        <h2 className="card-name">{product.name}</h2>
        <span className="card-price">${product.price}</span>
      </div>
    </Link>
  );
}