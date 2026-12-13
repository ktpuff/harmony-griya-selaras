import Carousel from "./component/carousel.tsx";
import Header from "./component/header.tsx"; 
import SectionMiddleParagraph from "./component/section-middle-paragraph.tsx";
import SectionNoPadLeftRight from "./component/section-no-pad-left-right.tsx";
import SectionNoPadRightLeft from "./component/section-no-pad-right-left.tsx";
import { OFFICE_DISTRICT_8_SENOPATI_IMG_1_PATH, PARAGRAPH_1, PARAGRAPH_2, TJOKROAMINOTO_NO_43_MENTENG_IMG_1_PATH } from "./utilities/constants.ts";

function HomePage() {
  return (
    <>
      <Header />
      <Carousel />
      <SectionMiddleParagraph text={PARAGRAPH_1} />
      <SectionNoPadLeftRight imgPath={OFFICE_DISTRICT_8_SENOPATI_IMG_1_PATH} bgColor="bg-orange" title="Lorem ipsum dolor" text={PARAGRAPH_2}/>
      <SectionNoPadRightLeft imgPath={TJOKROAMINOTO_NO_43_MENTENG_IMG_1_PATH} bgColor="bg-orange" title="Lorem ipsum dolor" text={PARAGRAPH_2}/>
    </>
  );
}

export default HomePage; 

