import { Link } from 'react-router-dom'

function ProductCard({ product, onAddToCart }) {
  const { id, title, price, category, image } = product
  const trimmedTitle = title.length > 50 ? `${title.slice(0, 47)}...` : title

  return (
    <article className="product-card">
      <Link to={`/products/${id}`} className="product-image-wrapper">
        <img src={image} alt={title} loading="lazy" className="product-image" />
      </Link>
      <div className="product-info">
        <Link to={`/products/${id}`} className="product-title">
          {trimmedTitle}
        </Link>
        <p className="product-category">{category}</p>
        <div className="product-bottom-row">
          <span className="product-price">${price.toFixed(2)}</span>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onAddToCart({ id, title, price, image })}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  )
}

export default ProductCard
