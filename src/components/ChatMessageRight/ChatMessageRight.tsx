/*
We're constantly improving the code you see. 
Please share your feedback here: https://form.asana.com/?k=uvp-HPgd3_hyoXRBw1IcNg&d=1152665201300829
*/

import PropTypes from "prop-types";
import React from "react";
import { Avatar } from "../Avatar";
import { Label } from "../Label";
import "./style.css";

interface Props {
  className: any;
  hasDiv: boolean;
  divClassName: any;
  text: string;
  frameClassName: any;
  avatarColor: string;
}

export const ChatMessageRight = ({
  className,
  hasDiv = true,
  divClassName,
  text = "Hafta sonu için bir planın var mı? Belki bir kahve içmeye çıkabiliriz, uzun zamandır görüşemedik.",
  frameClassName,
  avatarColor = "grey",
}: Props): JSX.Element => {
  return (
    <div className={`chat-message-right ${className}`}>
      <div className="message-baloon">
        <div className="message">
          <div className="frame">
            {hasDiv && <div className="div">Kişi Adı</div>}

            <p className={`p ${divClassName}`}>{text}</p>
          </div>
        </div>
      </div>

      <div className={`frame-2 ${frameClassName}`}>
        <Avatar
          color={avatarColor}
          letter="AB"
          size="medium"
          status="default"
          version="default"
        />
        <Label
          bold="off"
          className="design-component-instance-node"
          color="black"
          size="small"
          spacing="off"
          stroke="off"
          text="9.11"
          version="secondary"
          withLeftIcon={false}
          withRightIcon={false}
        />
      </div>
    </div>
  );
};

ChatMessageRight.propTypes = {
  hasDiv: PropTypes.bool,
  text: PropTypes.string,
  avatarColor: PropTypes.string,
};
