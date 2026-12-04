// app/products/[id]/Reviews.tsx
export default function Reviews({ productId }: { productId: string }) {
  return (
    <section className="reviews">
      <h2>Reviews</h2>
      <p>Reviews for product {productId} go here.</p>
    </section>
  );
}