import PropTypes from "prop-types";
import "./style.css";
import { IconLayoutDashboard, IconChevronDown } from "@tabler/icons-react";

interface Props {
  text?: string;
  withLeftIcon?: boolean;
  withText?: boolean;
  withRightIcon?: boolean;
  size?: "large" | "medium" | "small";
  status?: "selected" | "default";
  align: "left-align" | "center-align";
  version?: "no-background";
  className?: any;
  icon?: JSX.Element;
  divClassName?: any;
  isDropdownOpen?: boolean;
}

export const TabButton = ({
  text,
  withLeftIcon = true,  
  withText = true,
  withRightIcon = true,
  size,
  status,
  align,
  version,
  className,
  icon = <IconLayoutDashboard className="icons-18" color="#6D6D6D" />,
  divClassName,
  isDropdownOpen = false,
}: Props): JSX.Element => {
  return (
    <div className={`tab-button ${align} ${size} ${className} ${divClassName}`}>
      {withLeftIcon && <>{icon}</>}

      {withText && (
        <div className={`button size-${size} align-${align} ${status} ${divClassName}`}>
          {text}
        </div>
      )}

      {withRightIcon && (
        <IconChevronDown
          size={16}
          color={status === "selected" ? "#3D3D3D" : "#6D6D6D"}
          style={{ 
            transform: isDropdownOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease"
          }}
        />
      )}
    </div>
  );
};

TabButton.propTypes = {
  text: PropTypes.string,
  withLeftIcon: PropTypes.bool,
  withText: PropTypes.bool,
  withRightIcon: PropTypes.bool,
  size: PropTypes.oneOf(["large", "medium", "small"]),
  status: PropTypes.oneOf(["selected", "default"]),
  align: PropTypes.oneOf(["center-align", "left-align"]),
  version: PropTypes.oneOf(["no-background"]),
  className: PropTypes.string,
  icon: PropTypes.element,
  divClassName: PropTypes.string,
  isDropdownOpen: PropTypes.bool,
};
