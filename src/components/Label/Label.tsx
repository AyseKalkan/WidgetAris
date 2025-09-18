import PropTypes from "prop-types";
import React from "react";
import "./style.css";
import { IconLayoutDashboard } from "@tabler/icons-react";

interface Props {
  text?: string;
  withLeftIcon?: boolean;
  withRightIcon?: boolean;
  withText?: boolean;
  size?: "x-large" | "large" | "medium" | "small";
  color?: "black" | "green";
  version?: "primary" | "secondary";
  stroke?: "off" | "on";
  bold?: "off" | "on";
  spacing?: "off" | "on";
  className?: any;
  divClassName?: any;
  icon?: JSX.Element;
}

export const Label = ({
  text = "Label",
  withLeftIcon = true,
  withRightIcon = true,
  withText = true,
  size,
  color,
  version,
  stroke,
  bold,
  spacing,
  className,
  divClassName,
  icon = <IconLayoutDashboard className="icons-26" color="#5D5D5D" />,
}: Props): JSX.Element => {
  const colorClass = color ? `color-${color}` : "";

  const labelColorHex = color === "green"
    ? "#6D987E"
    : color === "black"
      ? "#000000"
      : undefined;

  const fallbackIconColor =
    spacing === "on"
      ? "#5D5D5D"
      : version === "secondary"
        ? "#888888"
        : undefined;

  const computedIconColor = stroke === "on"
    ? (labelColorHex || fallbackIconColor)
    : fallbackIconColor;

  return (
    <div className={`label ${spacing} ${className}`}>
      {withLeftIcon && icon && React.cloneElement(icon, { color: computedIconColor })}

      {withText && (
        <div
          className={`text-wrapper-3 size-0-${size} spacing-${spacing} ${version} bold-${bold} ${colorClass} ${divClassName}`}
          style={stroke === "on" && labelColorHex ? { color: labelColorHex } : undefined}
        >
          {text}
        </div>
      )}

      {withRightIcon && (
        <IconLayoutDashboard
          className={`${size === "large" && "icons-26"} ${size === "medium" && "class-4"} ${version === "secondary" && "class-5"}`}
          color={computedIconColor}
        />
      )}
    </div>
  );
};

Label.propTypes = {
  text: PropTypes.string,
  withLeftIcon: PropTypes.bool,
  withRightIcon: PropTypes.bool,
  withText: PropTypes.bool,
  size: PropTypes.oneOf(["x-large", "large", "medium", "small"]),
  color: PropTypes.oneOf(["black", "green"]),
  version: PropTypes.oneOf(["primary", "secondary"]),
  stroke: PropTypes.oneOf(["off", "on"]),
  bold: PropTypes.oneOf(["off", "on"]),
  spacing: PropTypes.oneOf(["off", "on"]),
};
