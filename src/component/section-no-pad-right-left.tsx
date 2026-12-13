import "./section-no-pad.css";

type SectionProps = {
  title: string;
  text: string;
  imgPath: string;
  bgColor: string;
};

function SectionNoPadRightLeft({
  imgPath,
  bgColor,
  title,
  text,
}: SectionProps) {
  return (
    <>
      <div className="container-fluid px-0">
        <div className="row g-0">
          <div className={`col-12 col-md-6 order-2 order-md-1 p-4 ${bgColor}`}>
            <div className="paragraph-wrap">
              <h1 className="text-heading text-dark-green">{title}</h1>
              <p className="text-desc text-dark-green">{text}</p>
            </div>
          </div>
          <div className="col-12 col-md-6 order-1 order-md-2 position-relative">
            <img
              className="section-img"
              width="auto"
              src={imgPath}
              alt="Logo"
              aria-label="Close mobile navigation"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default SectionNoPadRightLeft;
