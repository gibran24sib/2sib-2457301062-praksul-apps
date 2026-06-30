import Card from './Card.jsx'

export default function ProductCard({ image, title, category, price, description }) {
  return (
    <Card>
      <img className="product-image" src={image} alt={title} />
      <div className="product-body">
        <span className="product-category">{category}</span>
        <h3>{title}</h3>
        <p>{description}</p>
        <div className="product-footer">
          <strong>{price}</strong>
          <button>Detail</button>
        </div>
      </div>
    </Card>
  )
}
