import Carousel from "./component/carousel.tsx";
import Header from "./component/header.tsx";
import SectionMiddleParagraph from "./component/section-middle-paragraph.tsx";
import { paragraph1 } from "./utilities/constants.ts";

function HomePage() {
  return (
    <>
      <Header />
      <Carousel /> 
      <SectionMiddleParagraph title="Services" text={paragraph1} />
    </>
  );
}

export default HomePage;
