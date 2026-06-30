import ProductCard from './ProductCard.jsx'

export default function ProductSection() {
  return (
    <section className="product-section">
      <ProductCard
        image="https://images.unsplash.com/photo-1542291026-7eec264c27ff"
        title="Sepatu Sport"
        category="Fashion"
        price="Rp 450.000"
        description="Sepatu nyaman untuk aktivitas harian."
      />
    </section>
  )
}
