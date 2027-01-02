import Carousel from "./component/carousel.tsx";
import Footer from "./component/footer.tsx";
import Header from "./component/header.tsx";
import PhotoCollageSlider from "./component/photo-collage-slider.tsx";
import SectionMiddleParagraph from "./component/section-middle-paragraph.tsx";
import SectionNoPadLeftRight from "./component/section-no-pad-left-right.tsx";
import SectionNoPadRightLeft from "./component/section-no-pad-right-left.tsx";
import {
  OFFICE_DISTRICT_8_SENOPATI_IMG_1_PATH,
  PARAGRAPH_1,
  PARAGRAPH_2,
  TJOKROAMINOTO_NO_43_MENTENG_IMG_1_PATH,
} from "./utilities/constants.ts";

export default function HomePage() {
  return (
    <>
      <Carousel />
      <SectionMiddleParagraph text={PARAGRAPH_1} />
      <SectionNoPadLeftRight
        imgPath={OFFICE_DISTRICT_8_SENOPATI_IMG_1_PATH}
        bgColor="bg-orange"
        title="Lorem ipsum dolor"
        text={PARAGRAPH_2}
      />
      <SectionNoPadRightLeft
        imgPath={TJOKROAMINOTO_NO_43_MENTENG_IMG_1_PATH}
        bgColor="bg-orange"
        title="Lorem ipsum dolor"
        text={PARAGRAPH_2}
      />
      <div className="bg-cream">
        <div className="pt-5 pb-1 px-4 text-sub-heading text-center text-dark-green">
          Our Works
        </div>
        <PhotoCollageSlider />
        <div className="pb-5 pt-2 px-4 text-center">
          <a className="text-link text-dark-green">VIEW ALL</a>
        </div>
      </div>
    </>
  );
}
