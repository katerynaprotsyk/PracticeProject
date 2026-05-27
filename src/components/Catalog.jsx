import ProductCard from './ProductCard';
import './Catalog.css';

export default function Catalog({ onAddToCart, cartItems }) {
  const products = Array(8).fill(null).map((_, index) => ({
    id: `prod-${index + 1}`,
    name: `Yumbox ${21 + index} сет`,
    weight: '1500 гр',
    price: 799,
    image: '/im/image-removebg.png' 
  }));

  return (
    <section className="catalog-section">
      <h2 className="catalog-title">Найчастіше замовляють</h2>
      <div className="catalog-grid">
        {products.map((product) => {
          
          const cartItem = cartItems.find(item => item.name === product.name);
          const cartQuantity = cartItem ? cartItem.quantity : 0;
          
          return (
            <ProductCard 
              key={product.id} 
              product={product} 
              cartQuantity={cartQuantity} 
              onAddToCart={() => onAddToCart(product)} 
            />
          );
        })}
      </div>
    </section>
  );
}