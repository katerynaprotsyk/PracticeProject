import React, { useState, useEffect } from 'react';
import './Header.css';

export default function Header({ onOpenCart, cartCount, cartSum }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
      document.body.classList.add('menu-open');
    } else {
      document.body.style.overflow = 'auto';
      document.body.classList.remove('menu-open');
    }
  }, [isMenuOpen]);

  return (
    <>
      <header className="header" style={{ zIndex: isMenuOpen ? 3000 : 1000 }}>
        <img src="/im/logo.svg" alt="Yumbox" className="logo" /> 

        <nav className="nav-menu">
          <a href="#">Каталог</a>
          <a href="#">Кейтеринг</a>
          <a href="#">Про нас</a>
          <a href="#">Контакти</a>
        </nav>

        <div className="header-controls">
          <button className="cart-btn desktop-cart-btn" onClick={onOpenCart}>
            <span className="cart-badge">{cartCount}</span>
            <span className="cart-sum">{cartSum} ₴</span>
          </button>

          <button className="burger-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <span className="burger-text">Меню</span>
            <div className="burger-icon">
              {isMenuOpen ? (
                
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18 6L6 18M6 6L18 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <>
                  <span></span>
                  <span></span>
                  <span></span>
                </>
              )}
            </div>
          </button>
        </div>
      </header>

      {isMenuOpen && (
        <div className="mobile-menu-overlay">
          <div className="mobile-menu-content">
            <button 
              className="menu-cart-btn" 
              onClick={() => { setIsMenuOpen(false); onOpenCart(); }}
            >
              Кошик <span className="cart-badge">{cartCount}</span>
            </button>

            <nav className="menu-nav-links">
              <a href="#">Каталог</a>
              <a href="#">Кейтеринг</a>
              <a href="#">Про нас</a>
              <a href="#">Контакти</a>
            </nav>

            <div className="menu-contacts">
              <a href="mailto:yumbox.lutsk@gmail.com" className="menu-email">yumbox.lutsk@gmail.com</a>
              <a href="tel:+380938239293" className="menu-phone">+380 93 823 92 93</a>
            </div>

            <div className="menu-socials">
              <a href="#"><img src="/im/in.svg" alt="LinkedIn" className="soc-icon-in" /></a>
              <a href="#"><img src="/im/inst.svg" alt="Instagram" className="soc-icon-inst" /></a>
              <a href="#"><img src="/im/f.svg" alt="Facebook" className="soc-icon-f" /></a>
            </div>
            
          </div>
        </div>
      )}
    </>
  );
}