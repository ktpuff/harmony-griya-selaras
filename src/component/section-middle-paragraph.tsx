import { paragraph1 } from "../utilities/constants";
import "./section-middle-paragraph.css";

type SectionProps = {
  title: string;
  text: string;
};

function SectionMiddleParagraph({ title, text }: SectionProps) {
  return (
    <>
      <div className="section container-fluid d-flex align-items-center">
        <div className="section-body text-desc text-center">{text}</div>
      </div>
    </>
  );
}

export default SectionMiddleParagraph;
