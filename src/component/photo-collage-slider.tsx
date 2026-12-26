import { useState } from "react";
import { Swiper, SwiperSlide, type SwiperClass } from "swiper/react"; 
import "swiper/swiper-bundle.css";
import "./photo-collage-slider.css";
import {
  CAPITOL_SUITES_KWITANG_IMG_3_PATH,
  GRAHA_WS_KEBON_JERUK_IMG_1_PATH,
  HAREWOOD_HOUSE_IMG_1_PATH,
  KLINIK_SEHAT_UTAMA_IMG_2_PATH,
  MIAMY_BAY_GFO7_IMG_1_PATH,
  OFFICE_DISTRICT_8_SENOPATI_IMG_2_PATH,
} from "../utilities/constants";

const photos = [
  { src: HAREWOOD_HOUSE_IMG_1_PATH, title: "Harewood House, Jakarta Selatan", path: "Harewood House, Jakarta Selatan" },
  { src: GRAHA_WS_KEBON_JERUK_IMG_1_PATH, title: "Graha WS Director Office Kebon Jeruk" },
  { src: OFFICE_DISTRICT_8_SENOPATI_IMG_2_PATH, title: "Office District 8 Senopati" },
  { src: CAPITOL_SUITES_KWITANG_IMG_3_PATH, title: "Capitol Suites Apartment Kwitang" },
  { src: MIAMY_BAY_GFO7_IMG_1_PATH, title: "Miamy Bay Apartment GF04, MOI Kelapa Gading" },
  { src: KLINIK_SEHAT_UTAMA_IMG_2_PATH, title: "Klinik Sehat Utama Senang, Pasar Minggu" }, 
];

export default function PhotoCollageSlider() {
  const [swiper, setSwiper] = useState<SwiperClass | null>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const sync = (s: SwiperClass) =>
    setEdge({ start: s.isBeginning, end: s.isEnd });

  return (
    <div className="p-4">
        <div className="gallery">
      <Swiper
        slidesPerView="auto"
        spaceBetween={20}
        onSwiper={(s) => {
          setSwiper(s);
          sync(s);
        }}
        onSlideChange={sync}
        onUpdate={sync}
        onResize={sync}
      >
        {photos.map((photo) => (
          <SwiperSlide key={photo.src}>
            <img
              src={photo.src}
              alt={photo.title}
              onLoad={() => swiper?.update()}
            />
            <span className="gallery-caption">{photo.title}</span>
          </SwiperSlide>
        ))}
      </Swiper>

      <button
        className="carousel-control-prev"
        type="button"
        onClick={() => swiper?.slidePrev()}
        disabled={edge.start}
      >
        <span className="carousel-control-prev-icon" aria-hidden="true" />
        <span className="visually-hidden">Previous</span>
      </button>

      <button
        className="carousel-control-next"
        type="button"
        onClick={() => swiper?.slideNext()}
        disabled={edge.end}
      >
        <span className="carousel-control-next-icon" aria-hidden="true" />
        <span className="visually-hidden">Next</span>
      </button>
    </div>
    </div>
  );
}
