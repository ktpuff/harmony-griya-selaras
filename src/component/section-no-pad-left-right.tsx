import "./section-no-pad.css";

type SectionProps = {
  title: string;
  text: string;
  imgPath: string;
  bgColor: string;
};

function SectionNoPadLeftRight({
  imgPath,
  bgColor,
  title,
  text,
}: SectionProps) {
  return (
    <>
      <div className="container-fluid px-0">
        <div className="row g-0">
          <div className="col-12 col-md-6 position-relative">
            <img
              className="section-img"
              width="auto"
              src={imgPath}
              alt="Logo"
              aria-label="Close mobile navigation"
            />
          </div>
          <div className={`col-12 col-md-6 p-4 ${bgColor}`}>
            <div className="paragraph-wrap">
              <h1 className="text-heading text-dark-green">{title}</h1>
              <p className="text-desc text-dark-green">{text}</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SectionNoPadLeftRight;
