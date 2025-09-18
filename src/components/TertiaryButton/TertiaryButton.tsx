import PropTypes from "prop-types";
import { useReducer } from "react";
import "./style.css";
import { IconLayoutDashboard } from "@tabler/icons-react";

interface Props {
  text?: string;
  withLeftIcon?: boolean;
  withText?: boolean;
  withRightIcon?: boolean;
  size?: "medium" | "small";
  color?: "black";
  status?: "hover" | "default";
  className?: any;
  icon?: JSX.Element;
  divClassName?: any;
  onClick?: () => void;
}

export const TertiaryButton = ({
  text = "Button",
  withLeftIcon = true,
  withText = true,
  withRightIcon = true,
  size,
  color,
  status,
  className,
  icon = (
    <IconLayoutDashboard
      className="line-icons-dashboard-filled-icons-default"
      color="#6D6D6D"
    />
  ),
  divClassName,
  onClick,
}: Props): JSX.Element => {
  const [state, dispatch] = useReducer(reducer, {
    size: size || "medium",

    color: color || "black",

    status: status || "default",
  });

  return (
    <div
      className={`tertiary-button ${className}`}
      onMouseLeave={() => {
        dispatch("mouse_leave");
      }}
      onMouseEnter={() => {
        dispatch("mouse_enter");
      }}
      onClick={onClick}
    >
      {withLeftIcon && <>{icon}</>}

      {withText && (
        <div className={`button-2 status-${state.status} ${divClassName}`}>
          {text}
        </div>
      )}

      {withRightIcon && (
        <IconLayoutDashboard
          className="line-icons-dashboard-filled-icons-default"
          color={state.status === "hover" ? "#454545" : "#6D6D6D"}
        />
      )}
    </div>
  );
};

function reducer(state: any, action: any) {
  switch (action) {
    case "mouse_enter":
      return {
        ...state,
        status: "hover",
      };

    case "mouse_leave":
      return {
        ...state,
        status: "default",
      };
  }

  return state;
}

TertiaryButton.propTypes = {
  text: PropTypes.string,
  withLeftIcon: PropTypes.bool,
  withText: PropTypes.bool,
  withRightIcon: PropTypes.bool,
  size: PropTypes.oneOf(["medium"]),
  color: PropTypes.oneOf(["black"]),
  status: PropTypes.oneOf(["hover", "default"]),
};
