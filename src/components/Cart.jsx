import React, { useEffect } from 'react';
import './Cart.css';

export default function Cart({ isCartOpen, onClose, cartItems, onIncrease, onDecrease, onRemove }) {
  
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('cart-open-modal'); 
    } else {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('cart-open-modal');
    }
    
    return () => { 
      document.body.style.overflow = 'auto'; 
      document.body.classList.remove('cart-open-modal');
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const itemsTotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  
  const hasDiscount = itemsTotal >= 1000;
  const rawDiscount = hasDiscount ? itemsTotal * 0.1 : 0;
  const discountAmount = Number(rawDiscount.toFixed(2));
  const itemsTotalWithDiscount = itemsTotal - discountAmount;
  
  const deliveryPrice = 50;
  const finalTotal = itemsTotalWithDiscount + deliveryPrice;

  // Виводимо в консоль ТІЛЬКИ чистий масив замовлення, як вимагалося в завданні
  const handleCheckout = () => {
    console.log(cartItems);
  };

  return (
    <div className="cart-overlay">
      <div className="cart-sidebar">
        <div className="cart-header">
          <h2 className="cart-title">Корзина</h2>
          <button className="cart-close-btn" onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="cart-empty-message">
            Корзина порожня
          </div>
        ) : (
          <>
            <div className="cart-list">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-item">
                  <div className="cart-item-top">
                    <div className="cart-item-img-container">
                      <img src="/im/image_cart.png" alt={item.name} className="cart-item-img" />
                    </div>
                    <div className="cart-item-info">
                      <div className="cart-item-name">{item.name}</div>
                      <div className="cart-item-weight">{item.weight}</div>
                    </div>
                    <button className="cart-item-remove" onClick={() => onRemove(item.id)}>
                      <img src="/im/d.svg" alt="remove" />
                    </button>
                  </div>
                  <div className="cart-item-divider"></div>
                  <div className="cart-item-bottom">
                    <div className="cart-item-price">{item.price * item.quantity} ₴</div>
                    <div className="cart-item-controls">
                      <button onClick={() => onDecrease(item.id)} className="control-btn">-</button>
                      <span className="control-count">{item.quantity}</span>
                      <button onClick={() => onIncrease(item.id)} className="control-btn">+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="cart-footer">
              <div className="cart-footer-info">
                <span className="delivery-label">Доставка</span>
                <span className="delivery-price">{deliveryPrice} ₴</span>
              </div>
              
              {hasDiscount && (
                <div style={{ color: '#FCB852', fontSize: '14px', marginTop: '8px' }}>
                  Застосовано знижку 10% (-{discountAmount.toFixed(2)} ₴)
                </div>
              )}

              <button className="cart-checkout-btn" onClick={handleCheckout}>
                оформити за {finalTotal.toFixed(2)} ₴
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}