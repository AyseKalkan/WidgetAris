import PropTypes from "prop-types";
import "./style.css";

interface Props {
  className: any;
  ari: string;
}

export const AriLogo = ({
  className,
  ari = "/img/aris1.png",
}: Props): JSX.Element => {
  return (
    <div className={`ari-logo ${className}`}>
      <img className="ari" alt="Ari" src={ari} />
    </div>
  );
};

AriLogo.propTypes = {
  ari: PropTypes.string,
};
