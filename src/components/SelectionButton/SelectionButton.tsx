import PropTypes from "prop-types";
import { useReducer } from "react";
import "./style.css";
import { IconLayoutDashboard } from "@tabler/icons-react";

interface Props {
  text?: string;
  withLeftIcon?: boolean;
  withText?: boolean;
  withRightIcon?: boolean;
  size?: "large" | "small" | "medium";
  color?: "black";
  status?: "hover" | "selected" | "default";
  className?: any;
  icon?: JSX.Element;
  onClick?: () => void;
}

export const SelectionButton = ({
  text = "Button",
  withLeftIcon = true,
  withText = true,
  withRightIcon = true,
  size,
  color,
  status,
  className,
  icon = <IconLayoutDashboard className="icons-17" color="#5D5D5D" />,
  onClick,
}: Props): JSX.Element => {
  const [state, dispatch] = useReducer(reducer, {
    size: size || "large",
    color: color || "black",
    status: status || "default",
  });

  return (
    <div
      className={`selection-button size-${state.size} status-0-${state.status} ${className}`}
      onMouseLeave={() => {
        dispatch("mouse_leave");
      }}
      onMouseEnter={() => {
        dispatch("mouse_enter");
      }}
      onClick={() => {
        dispatch("click");
        onClick?.();
      }}
    >
      {withLeftIcon && <>{icon}</>}

      {withText && <div className="button-4">{text}</div>}

      {withRightIcon && (
        <IconLayoutDashboard
          className={`${state.size === "small" ? "icons-17" : "class-6"}`}
          color={
            state.status === "hover"
              ? "#454545"
              : state.status === "selected"
                ? "#3D3D3D"
                : "#5D5D5D"
          }
        />
      )}
    </div>
  );
};

function reducer(state: any, action: any) {
  if (
    state.color === "black" &&
    state.size === "large" &&
    state.status === "default"
  ) {
    switch (action) {
      case "mouse_enter":
        return {
          color: "black",
          size: "large",
          status: "hover",
        };
    }
  }

  if (
    state.color === "black" &&
    state.size === "large" &&
    state.status === "hover"
  ) {
    switch (action) {
      case "mouse_leave":
        return {
          color: "black",
          size: "large",
          status: "default",
        };

      case "click":
        return {
          color: "black",
          size: "large",
          status: "selected",
        };
    }
  }

  if (
    state.color === "black" &&
    state.size === "large" &&
    state.status === "selected"
  ) {
    switch (action) {
      case "click":
        return {
          color: "black",
          size: "large",
          status: "default",
        };
    }
  }

  if (
    state.color === "black" &&
    state.size === "small" &&
    state.status === "default"
  ) {
    switch (action) {
      case "mouse_enter":
        return {
          color: "black",
          size: "small",
          status: "hover",
        };
    }
  }

  if (
    state.color === "black" &&
    state.size === "small" &&
    state.status === "hover"
  ) {
    switch (action) {
      case "mouse_leave":
        return {
          color: "black",
          size: "small",
          status: "default",
        };
    }
  }

  return state;
}

SelectionButton.propTypes = {
  text: PropTypes.string,
  withLeftIcon: PropTypes.bool,
  withText: PropTypes.bool,
  withRightIcon: PropTypes.bool,
  size: PropTypes.oneOf(["large", "small"]),
  color: PropTypes.oneOf(["black"]),
  status: PropTypes.oneOf(["hover", "selected", "default"]),
};
