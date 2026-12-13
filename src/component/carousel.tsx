import { useEffect, useRef } from "react";
import { Carousel as BsCarousel } from "bootstrap";
import "./carousel.css";
import {
  CAPITOL_SUITES_KWITANG_IMG_2_PATH,
  CAPITOL_SUITES_KWITANG_IMG_3_PATH,
  CAPITOL_SUITES_KWITANG_IMG_HOMEPAGE_MOBILE_PATH,
  CAPITOL_SUITES_KWITANG_IMG_HOMEPAGE_PATH,
  KLINIK_SEHAT_UTAMA_IMG_1_PATH,
  KLINIK_SEHAT_UTAMA_IMG_2_PATH,
} from "../utilities/constants";
import { useIsMobile } from "../utilities/utility";

function Carousel() {
  const isMobile = useIsMobile();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const carousel = new BsCarousel(ref.current, {
      interval: 6000,
      ride: "carousel",
      pause: false,
    });
    return () => carousel.dispose();
  }, []);

  return (
    <div
      ref={ref}
      id="carouselExampleSlidesOnly"
      className="homepage-carousel carousel slide"
    >
      <div className="carousel-inner">
        <div className="carousel-item active">
          <img
            className="carousel-img d-block w-100" 
            src={
              isMobile
                ? CAPITOL_SUITES_KWITANG_IMG_HOMEPAGE_MOBILE_PATH
                : CAPITOL_SUITES_KWITANG_IMG_HOMEPAGE_PATH
            }
            alt="First slide"
          />
        </div>
        <div className="carousel-item">
          <img
            className="carousel-img d-block w-100"
            src={
              isMobile
                ? CAPITOL_SUITES_KWITANG_IMG_3_PATH
                : CAPITOL_SUITES_KWITANG_IMG_2_PATH
            }
            alt="Second slide"
          />
        </div>
        <div className="carousel-item">
          <img
            className="carousel-img d-block w-100"
            src={
              isMobile
                ? KLINIK_SEHAT_UTAMA_IMG_2_PATH
                : KLINIK_SEHAT_UTAMA_IMG_1_PATH
            } 
            alt="Third slide"
          />
        </div>
      </div>

      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#carouselExampleSlidesOnly"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        data-bs-target="#carouselExampleSlidesOnly"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  );
}

export default Carousel;
