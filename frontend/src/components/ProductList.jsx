import useFetch from '../hooks/useFetch'
import ProductCard from './ProductCard'

function ProductList({ onAddToCart }) {
  const { data: products, loading, error } = useFetch('/api/products')

  if (loading) {
    return (
      <section className="page">
        <div className="loader" aria-label="Loading products" />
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

  return (
    <section className="page">
      <h1 className="page-title">Products</h1>
      <div className="product-grid">
        {products &&
          products.map((product) => (
            <ProductCard key={product.id} product={product} onAddToCart={onAddToCart} />
          ))}
      </div>
    </section>
  )
}

export default ProductList
