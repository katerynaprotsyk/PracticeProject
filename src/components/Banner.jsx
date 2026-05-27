import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import './Banner.css';

export default function Banner() {
  return (
    <section className="banner-section">
      <Swiper
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ el: '.custom-pagination', clickable: true }}
        loop={true}
        slidesPerView={1} 
        spaceBetween={20}
        className="my-banner-slider"
      >
        <SwiperSlide>
          <div className="slide-content">
            <img src="/im/yumbox.svg" alt="Фон комп" className="bg-text-yumbox desktop-yumbox" />
            <img src="/im/yumbox-mobile.svg" alt="Фон телефон" className="bg-text-yumbox mobile-yumbox" />
            <img src="/im/wave.svg" alt="Хвиля" className="wave-line" />
            
            <img src="/im/image-removebg.png" alt="Сет суші" className="main-photo" />
            <img src="/im/sticker.svg" alt="Стікер" className="slide-sticker" />

            <div className="slide-tags">
              <div className="label-set-name">Сет 21</div>
              <button className="button-price">934 грн</button>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="slide-content">
            <img src="/im/yumbox.svg" alt="Фон комп" className="bg-text-yumbox desktop-yumbox" />
            <img src="/im/yumbox-mobile.svg" alt="Фон телефон" className="bg-text-yumbox mobile-yumbox" />
            <img src="/im/wave.svg" alt="Хвиля" className="wave-line" />
            
            <img src="/im/image-removebg.png" alt="Сет суші" className="main-photo" />
            <img src="/im/sticker.svg" alt="Стікер" className="slide-sticker" />

            <div className="slide-tags">
              <div className="label-set-name">Сет 22</div>
              <button className="button-price">865 грн</button>
            </div>
          </div>
        </SwiperSlide>

        <SwiperSlide>
          <div className="slide-content">
            <img src="/im/yumbox.svg" alt="Фон комп" className="bg-text-yumbox desktop-yumbox" />
            <img src="/im/yumbox-mobile.svg" alt="Фон телефон" className="bg-text-yumbox mobile-yumbox" />
            <img src="/im/wave.svg" alt="Хвиля" className="wave-line" />
            
            <img src="/im/image-removebg.png" alt="Сет суші" className="main-photo" />
            <img src="/im/sticker.svg" alt="Стікер" className="slide-sticker" />

            <div className="slide-tags">
              <div className="label-set-name">Сет 23</div>
              <button className="button-price">999 грн</button>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
      <div className="custom-pagination"></div>
    </section>
  );
}