import "./section-middle-paragraph.css";

type SectionProps = { 
  text: string;
};

function SectionMiddleParagraph({ text }: SectionProps) {
  return (
    <>
      <div className="section container-fluid d-flex align-items-center bg-cream">
        <div className="section-body text-desc text-center text-dark-green">{text}</div>
      </div>
    </>
  );
}

export default SectionMiddleParagraph;
