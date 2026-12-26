
import SectionNoPadLeftRight from "./component/section-no-pad-left-right.tsx";
import { OFFICE_DISTRICT_8_SENOPATI_IMG_1_PATH, PARAGRAPH_2 } from "./utilities/constants.ts";

export default function About() {
  return (
    <>
      <SectionNoPadLeftRight imgPath={OFFICE_DISTRICT_8_SENOPATI_IMG_1_PATH} bgColor="bg-orange" title="Lorem ipsum dolor" text={PARAGRAPH_2}/>  
    </>
  );
}
