
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Autoplay,
  A11y,
} from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import slide1 from "../../assets/slide1.png";
import slide2 from "../../assets/slide2.png";
import slide3 from "../../assets/slide3.png";

import "./Carousel.css";

const slides = [
  {
    id: 1,
    image: slide1,
    alt: "Natural botanical landscape",
  },
  {
    id: 2,
    image: slide2,
    alt: "Natural bark texture",
  },
  {
    id: 3,
    image: slide3,
    alt: "Botanical textile materials",
  },
];

const Carousel = () => {
  return (
    <section className="orbbo-carousel">
      <div className="carousel-container">

        <Swiper
          modules={[
            Navigation,
            Pagination,
            Autoplay,
            A11y,
          ]}
          slidesPerView={1}
          spaceBetween={0}
          navigation
          pagination={{ clickable: true }}
          autoplay={{
            delay: 4000,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          loop={true}
          speed={800}
          className="orbbo-swiper"
        >
          {slides.map((slide) => (
            <SwiperSlide key={slide.id}>
              <div className="carousel-slide">
                <img
                  src={slide.image}
                  alt={slide.alt}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

      </div>
    </section>
  );
};

export default Carousel;
