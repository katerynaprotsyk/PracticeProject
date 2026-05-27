import { useState } from 'react';
import Header from './components/Header';
import Banner from './components/Banner';
import Catalog from './components/Catalog';
import Cart from './components/Cart';

export default function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState([]); 
  const totalQuantity = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const itemsSum = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const handleAddToCart = (product) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.name === product.name);
      if (existingItem) {
        return prevItems.map((item) =>
          item.name === product.name ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...product, id: Date.now(), quantity: 1 }];
    });
  };

  const handleIncrease = (id) => {
    setCartItems(prev => prev.map(item => item.id === id ? { ...item, quantity: item.quantity + 1 } : item));
  };

  const handleDecrease = (id) => {
    setCartItems(prev => prev.map(item => {
      if (item.id === id && item.quantity > 1) {
        return { ...item, quantity: item.quantity - 1 };
      }
      return item;
    }));
  };

  const handleRemove = (id) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

 return (
    <div className="app-container">
      <Header 
        onOpenCart={() => setIsCartOpen(true)} 
        cartCount={totalQuantity} 
        cartSum={itemsSum} 
      /> 
      
      <main>
        <Banner />
        <Catalog onAddToCart={handleAddToCart} cartItems={cartItems} />
      </main>

      <Cart 
        isCartOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onIncrease={handleIncrease}
        onDecrease={handleDecrease}
        onRemove={handleRemove}
      />
    </div>
  );
}