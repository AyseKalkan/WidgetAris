import PropTypes from "prop-types";
import React, { ChangeEvent, useReducer, useState } from "react";
import "./style.css";
import { IconEyeOff, IconLayoutDashboard, IconEye } from "@tabler/icons-react";

interface Props {
  withAlertIcon?: boolean;
  withAlertMessage?: boolean;
  defaultValue?: string;
  withLeftIcon?: boolean;
  alertText?: string;
  withRightIcon?: boolean;
  text?: string;
  headerText?: string;
  withHeader?: boolean;
  size?: "large" | "with-password-eye" | "medium" | "small" | "with-button";
  status?: "active" | "default" | "hover" | "alert" | "disabled";
  radius?: "small" | "ninety-six-px" | "eight-px";
  className?: string;
  frameClassName?: string;
  isPassword?: boolean;
  value?: string;
  divClassName?: string;
  inputFieldsClassName?: string;
  onChange?: (e: ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void;
  icon?: JSX.Element;
  onFocus?: (e: React.FocusEvent<HTMLInputElement>) => void;
  onBlur?: (e: React.FocusEvent<HTMLInputElement>) => void;
}

interface State {
  size: string;
  status: string;
  radius: string;
}

type Action = "mouse_enter" | "click" | "mouse_leave";

const initialState = (size: string, status: string, radius: string): State => ({
  size,
  status,
  radius,
});

const reducer = (state: State, action: Action): State => {
  const { size, radius } = state;

  switch (action) {
    case "mouse_enter":
      return { size, radius, status: "hover" };

    case "click":
      return { size, radius, status: "active" };

    case "mouse_leave":
      return { ...state, status: "default" };

    default:
      return state;
  }
};

export const InputField = ({
  withAlertIcon = true,
  withAlertMessage = true,
  defaultValue = "",
  withLeftIcon = true,
  alertText = "Doldurulması zorunlu alan.",
  withRightIcon = true,
  text = "Placeholder",
  headerText = "Label",
  withHeader = true,
  size = "large",
  status = "default",
  radius = "small",
  className,
  frameClassName,
  isPassword = false,
  value,
  onChange,
  onKeyDown,
  icon,
  onFocus,
  onBlur,
  divClassName,
  inputFieldsClassName,
}: Props): JSX.Element => {
  const [state, dispatch] = useReducer(reducer, initialState(size, status, radius));
  const [inputValue, setInputValue] = useState(defaultValue);
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const isControlled = value !== undefined;

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const newValue = event.target.value;

    if (isControlled) {
      onChange?.(event);
    } else {
      setInputValue(newValue);
    }
  };

  const currentValue = isControlled ? value : inputValue;

  const renderIcon = (iconType: "left" | "right") => (
    <IconLayoutDashboard
      stroke={1.5}
      className={state.size === "small" ? "class-5" : "class-6"}
      color={
        state.status === "hover"
          ? "#5D5D5D"
          : state.status === "active"
            ? "#454545"
            : state.status === "disabled"
              ? "#B0B0B0"
              : state.status === "alert"
                ? "#FF6983"
                : "#888888"
      }
    />
  );

  return (
    <div
      className={`input-field size-2-${state.size} ${className} ${divClassName}`}
      onMouseLeave={() => dispatch("mouse_leave")}
      onMouseEnter={() => dispatch("mouse_enter")}
      onClick={() => dispatch("click")}
    >
      {withHeader && (
        <div
          className={`frame ${["active", "default", "disabled", "hover"].includes(state.status) ? frameClassName : ""
            }`}
        >
          <div className={`label-2 ${state.status}`}>{headerText}</div>
        </div>
      )}

      <div className={`input-fields size-4-${state.size} status-0-${state.status} ${inputFieldsClassName}`}>
        {withLeftIcon && icon && React.cloneElement(icon, { color: state.status === "alert" ? "#FF6983" : "#888888" })}

        <input
          type={isPassword ? (isPasswordVisible ? "text" : "password") : "text"}
          placeholder={text}
          value={currentValue}
          onChange={handleInputChange}
          onKeyDown={onKeyDown}
          onFocus={onFocus}
          onBlur={onBlur}
          className={`input-field-placeholder ${state.status === "alert" ? "alert" : ""}`}
          style={{
            backgroundColor: "transparent",
            border: "none",
            color: state.status === "alert" ? "#FF6983" : "#888888",
            width: "100%",
            outline: "none",
            padding: "0",
          }}
        />

        {withRightIcon && isPassword && (
          isPasswordVisible ? (
            <IconEyeOff
              stroke={1.5}
              className="button-password-eye"
              color={state.status === "alert" ? "#FF6983" : "#888888"}
              onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            />
          ) : (
            <IconEye
              stroke={1.5}
              className="button-password-eye"
              color={state.status === "alert" ? "#FF6983" : "#888888"}
              onClick={() => setIsPasswordVisible(!isPasswordVisible)}
            />
          )
        )}
        {withRightIcon && icon && React.cloneElement(icon, { color: state.status === "alert" ? "#FF6983" : "#888888" })}
      </div>

      {state.status === "alert" && withAlertMessage && (
        <div className="frame-2">
          {withAlertIcon && <IconLayoutDashboard size={20} stroke={1.5} />}
          <div className="doldurulmas-zorunlu">{alertText}</div>
        </div>
      )}
    </div>
  );
};

InputField.propTypes = {
  withAlertIcon: PropTypes.bool,
  withAlertMessage: PropTypes.bool,
  defaultValue: PropTypes.string,
  withLeftIcon: PropTypes.bool,
  alertText: PropTypes.string,
  withRightIcon: PropTypes.bool,
  text: PropTypes.string,
  headerText: PropTypes.string,
  withHeader: PropTypes.bool,
  size: PropTypes.oneOf(["large", "with-password-eye", "medium", "small", "with-button"]),
  status: PropTypes.oneOf(["active", "default", "hover", "alert", "disabled"]),
  radius: PropTypes.oneOf(["small", "ninety-six-px", "eight-px"]),
  className: PropTypes.string,
  frameClassName: PropTypes.string,
  isPassword: PropTypes.bool,
  value: PropTypes.string,
  onChange: PropTypes.func,
  icon: PropTypes.element,
  onFocus: PropTypes.func,
  onBlur: PropTypes.func,
};
