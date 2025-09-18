import { useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AriLogo } from "../AriLogo";
import { TabButton } from "../TabButton";
import { ChatFrame } from "../../modalComponents/ChatFrame";
import "./style.css";

interface Props {
  onClick?: () => void;
}

export const ArisAsistanMini = ({ onClick }: Props): JSX.Element => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [anchorPos, setAnchorPos] = useState<{ right: number; bottom: number } | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);

  const handleOpen = () => {
    onClick?.();
    if (isChatOpen) {
      handleClose();
    } else {
      const el = triggerRef.current;
      if (el) {
        const rect = el.getBoundingClientRect();
        const right = Math.max(8, window.innerWidth - rect.right);
        const bottom = Math.max(8, window.innerHeight - rect.top + 8);
        setAnchorPos({ right, bottom });
      }
      setIsChatOpen(true);
      setIsClosing(false);
    }
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsChatOpen(false);
      setIsClosing(false);
    }, 300);
  };

  return (
    <>
      <div className="AR-asistan-mini" data-model-id="9751:172533" onClick={handleOpen} ref={triggerRef}>
        <AriLogo ari="/img/ariş.jpg" className="ari-logo-instance" />
        <TabButton
          align="center-align"
          className="tab-button-instance"
          divClassName="design-component-instance-node"
          size="large"
          status="default"
          text="ARİŞ Asistan"
          version="no-background"
          withLeftIcon={false}
          withRightIcon={false}
        />
      </div>
      {(isChatOpen || isClosing) && createPortal(
        <div
          className={`aris-asistan-chat-window${isClosing ? ' closing' : ''}`}
          style={anchorPos ? { right: anchorPos.right, bottom: anchorPos.bottom } : undefined}
        >
          <div className="aris-asistan-chat-content">
            <ChatFrame onClose={handleClose} />
          </div>
        </div>,
        document.body
      )}
    </>
  );
};


