function Cart({
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
  isCheckoutOpen,
  onCloseCheckout,
}) {
  const hasItems = items && items.length > 0
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <section className="page cart-page">
      <h1 className="page-title">Cart</h1>
      {!hasItems && <p>Your cart is empty.</p>}
      {hasItems && (
        <>
          <ul className="cart-list">
            {items.map((item) => (
              <li key={item.id} className="cart-item">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="cart-item-image"
                />
                <div className="cart-item-info">
                  <h2 className="cart-item-title">{item.title}</h2>
                  <p className="cart-item-price">${item.price.toFixed(2)}</p>
                  <div className="cart-item-controls">
                    <label className="quantity-label">
                      Qty:
                      <input
                        type="number"
                        min="1"
                        value={item.quantity}
                        onChange={(e) =>
                          onUpdateQuantity(item.id, Number(e.target.value) || item.quantity)
                        }
                      />
                    </label>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </li>
            ))}
          </ul>
          <div className="cart-summary">
            <span className="cart-total-label">Total:</span>
            <span className="cart-total-value">${total.toFixed(2)}</span>
          </div>
          <button type="button" className="btn btn-primary" onClick={onCheckout}>
            Checkout
          </button>
        </>
      )}

      {isCheckoutOpen && (
        <div className="modal-backdrop" role="dialog" aria-modal="true">
          <div className="modal">
            <h2>Checkout</h2>
            <p>Your order has been placed successfully (demo only).</p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onCloseCheckout}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  )
}

export default Cart
