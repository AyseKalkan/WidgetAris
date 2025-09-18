import PropTypes from "prop-types";
import "./style.css";
import { IconLayoutDashboard } from "@tabler/icons-react";

interface Props {
  className?: string;
  color?: "black" | "lime" | "borderless" | "red";
  divClassName?: string;
  icon?: JSX.Element;
  override?: JSX.Element;
  size?: "small" | "medium" | "large";
  status?: "default" | "hover" | "selected";
  text?: string;
  withLeftIcon?: boolean;
  withRightIcon?: boolean;
  onClick?: () => void;
  withText?: boolean;
}

export const SecondaryButton: React.FC<Props> = ({
  text = "Button",
  size = "medium",
  color = "black",
  status = "default",
  className,
  divClassName,
  icon = <IconLayoutDashboard className="icons-15" color="#454545" />,
  override = <IconLayoutDashboard className="icons-15" color="#454545" />,
  withLeftIcon = false,
  withRightIcon = false,
  onClick,
  withText = true,
}: Props): JSX.Element => {
  return (
    <button
      className={`secondary-button ${size} ${color} ${status} ${className || ""}`}
      onClick={onClick}
    >
      {withLeftIcon && <div>{icon}</div>}
      {withText && <div className="text-wrapper">{text}</div>}
      {withRightIcon && <div>{override}</div>}
    </button>
  );
};

SecondaryButton.propTypes = {
  text: PropTypes.string,
  size: PropTypes.oneOf(["small", "medium", "large"]),
  color: PropTypes.oneOf(["black", "lime", "borderless", "red"]),
  status: PropTypes.oneOf(["default", "hover", "selected"]),
  className: PropTypes.string,
  divClassName: PropTypes.string,
  icon: PropTypes.node,
  override: PropTypes.node,
  withLeftIcon: PropTypes.bool,
  onClick: PropTypes.func,
};
