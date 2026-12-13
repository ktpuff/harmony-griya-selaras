import { useEffect, useRef } from "react";
import { Carousel as BsCarousel } from "bootstrap";
import "./carousel.css";

function Carousel() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const carousel = new BsCarousel(ref.current, {
      interval: 5000,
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
            src="images/capitol-suites-kwitang-homepage.JPG"
            alt="First slide"
          />
        </div>
        <div className="carousel-item">
          <img
            className="carousel-img d-block w-100"
            src="images/capitol-suites-kwitang-2.JPG"
            alt="Second slide"
          />
        </div>
        <div className="carousel-item">
          <img
            className="carousel-img d-block w-100"
            src="images/klinik-sehat-utama-1.jpg"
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
