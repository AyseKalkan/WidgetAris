import PropTypes from "prop-types";
import "./style.css";

interface Props {
  letter: string;
  size: "large" | "medium" | "small";
  color: "grey";
  status: "active" | "default";
  version: "default";
  className: any;
  hasDiv: boolean;
}

export const Avatar = ({
  letter = "AB",
  size,
  color,
  status,
  version,
  className = "",
  hasDiv = true,
}: Props): JSX.Element => {
  return (
    <div className={`avatar ${status} ${size} ${className}`}>
      {hasDiv && <div className="AB">{letter}</div>}
    </div>
  );
};

Avatar.propTypes = {
  letter: PropTypes.string,
  size: PropTypes.oneOf(["large", "medium", "small"]),
  color: PropTypes.oneOf(["grey"]),
  status: PropTypes.oneOf(["active", "default"]),
  version: PropTypes.oneOf(["default"]),
  hasDiv: PropTypes.bool,
};
