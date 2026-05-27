import './ProductCard.css';

export default function ProductCard({ product, onAddToCart, cartQuantity }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-name">{product.name}</div>
      <div className="product-weight">{product.weight}</div>
      <div className="product-action" onClick={onAddToCart}>
        {cartQuantity === 0 ? (
          <div className="action-default-hover">
            <span className="price-text">{product.price} грн</span>
            <div className="add-btn-hover">Добавити в кошик</div>
          </div>
        ) : (
          <div className="action-added">
            <img src="/im/u_check-circle.svg" alt="Check" className="check-icon" />
            <span>
              В кошику <b>{cartQuantity} шт</b> за <b>{product.price * cartQuantity} грн</b>
            </span>
          </div>
        )}
      </div>
    </div>
  );
}