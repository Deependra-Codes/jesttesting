import { useParams } from 'react-router-dom'
import useFetch from '../hooks/useFetch'

function ProductDetail({ onAddToCart }) {
  const { id } = useParams()
  const { data: product, loading, error } = useFetch(`/api/products/${id}`)

  if (loading) {
    return (
      <section className="page">
        <div className="loader" aria-label="Loading product" />
      </section>
    )
  }

  if (error) {
    return (
      <section className="page">
        <p className="error-message">{error}</p>
      </section>
    )
  }

  if (!product) {
    return null
  }

  return (
    <section className="page product-detail">
      <div className="product-detail-image-wrapper">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="product-detail-image"
        />
      </div>
      <div className="product-detail-info">
        <h1 className="product-detail-title">{product.title}</h1>
        <p className="product-detail-category">Category: {product.category}</p>
        <p className="product-detail-description">{product.description}</p>
        <div className="product-detail-bottom-row">
          <span className="product-detail-price">${product.price.toFixed(2)}</span>
          <button
            type="button"
            className="btn btn-primary"
            onClick={() =>
              onAddToCart({
                id: product.id,
                title: product.title,
                price: product.price,
                image: product.image,
              })
            }
          >
            Add to cart
          </button>
        </div>
      </div>
    </section>
  )
}

export default ProductDetail
