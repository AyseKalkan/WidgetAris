
import { useEffect, useRef, useState } from "react";
import type React from "react";
import { TabButton } from "../../components/TabButton";
import { Label } from "../../components/Label";
import { ProductInfoCard } from "../../components/ProductInfoCard";
import "./style.css";
import { IconChevronDown, IconPlus, IconMicrophone, IconArrowUp } from "@tabler/icons-react";
import { InputField } from "../../components/InputField";
import { SecondaryButton } from "../../components/SecondaryButton";
import { SelectionButton } from "../../components/SelectionButton";

interface ChatFrameProps {
  onClose?: () => void;
}

export const ChatFrame = ({ onClose }: ChatFrameProps): JSX.Element => {
  interface Message {
    id: string;
    type: "ai" | "user" | "error" | "done";
    text: string;
    timestamp: string;
  }

  interface ArisScrapeResponse {
    resim?: string;
    baslik?: string;
    urun_kodu?: string;
    fiyat?: string;
    ozellikler?: string;
  }

  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState("");
  const [isDisabled, setIsDisabled] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const streamingRef = useRef(false);
  const bufferRef = useRef("");
  const lastIdRef = useRef<string>("");
  const [scrapedByUrl, setScrapedByUrl] = useState<Record<string, ArisScrapeResponse>>({});
  const userKey = sessionStorage.getItem("user_key");
  const apiBaseWSURL = import.meta.env.VITE_API_WS_URL || "ws://localhost:8000";
  const ARIS_SCRAPE_BASE_URL = "https://monchat.aisapi.com.tr/product/scrape/aris";

  const getFallbackCardData = (urlStr: string) => {
    try {
      const u = new URL(urlStr);
      const skuParam = u.searchParams.get("sku") || "";
      let productCode = skuParam;
      if (!productCode) {
        const segments = u.pathname.split("/").filter(Boolean);
        const last = segments[segments.length - 1] || "";
        productCode = last.replace(/\.[a-z0-9]+$/i, "");
      }
      return {
        baslik: "Ürün Önerisi",
        urun_kodu: productCode || undefined,
        fiyat: "",
        ozellikler: "",
      } as ArisScrapeResponse;
    } catch {
      return {
        baslik: "Ürün",
        urun_kodu: undefined,
        fiyat: "",
        ozellikler: "",
      } as ArisScrapeResponse;
    }
  };

  const isCtaUrl = (urlStr: string): boolean => {
    try {
      const u = new URL(urlStr);
      const host = u.hostname.toLowerCase();
      const path = u.pathname.toLowerCase();
      if (host === "wa.me" || host.includes("whatsapp")) return true;
      if (path.includes("sepete") || path.includes("sepet") || path.includes("cart") || path.includes("add-to-cart") || path.includes("checkout")) return true;
      return false;
    } catch {
      return false;
    }
  };

  const formatMessage = (text: string, scrapedMap: Record<string, ArisScrapeResponse>) => {
    return text ? text.split("\n").map((line, idx) => {
      if (line.startsWith("### ")) {
        return (
          <div key={idx} style={{ fontWeight: "bold", marginTop: 10, marginBottom: 5 }}>
            {line.replace("### ", "")}
          </div>
        );
      } else if (line.startsWith("- ")) {
        const content = line.replace("- ", "");
        const boldRegex = /\*\*(.*?)\*\*/g;
        const boldParts = content.split(boldRegex);
        const processedParts = boldParts.map((part, partIdx) => {
          if (partIdx % 2 === 1) {
            return <strong style={{fontWeight: "bold"}} key={partIdx}>{part}</strong>;
          }
          return part;
        });
        return (
          <div key={idx}>
            • {processedParts}
          </div>
        );
      } else if (line.startsWith("  - ")) {
        const content = line.replace("  - ", "");
        const boldRegex = /\*\*(.*?)\*\*/g;
        const boldParts = content.split(boldRegex);
        const processedParts = boldParts.map((part, partIdx) => {
          if (partIdx % 2 === 1) {
            return <strong style={{fontWeight: "bold"}} key={partIdx}>{part}</strong>;
          }
          return part;
        });
        return (
          <div key={idx} style={{ marginLeft: 12 }}>
            - {processedParts}
          </div>
        );
      } else if (line.trim() === "") {
        return <div key={idx} style={{ height: 8 }} />;
      } else {
        const urlRegex = /(https?:\/\/[^\s\)]+)/g;
        const boldRegex = /\*\*(.*?)\*\*/g;
        const urlParts = line.split(urlRegex);
        const processedUrlParts = urlParts.map((part, partIdx) => {
          if (urlRegex.test(part)) {
            const isArisProductLink = /arispirlanta\.com/i.test(part) && !isCtaUrl(part);
            const cardData = scrapedMap[part] || getFallbackCardData(part);
            if (isArisProductLink) {
              return (
                <div key={partIdx} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <a
                    href={part}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ textDecoration: 'none', color: 'inherit' }}
                  >
                    <ProductInfoCard
                      className="product-info-card-instance"
                      labelText={cardData.baslik || "Ürün"}
                      labelText1={`Ürün Kodu: ${cardData.urun_kodu || '-'}`}
                      labelText2={cardData.ozellikler || ''}
                      labelText3={cardData.fiyat || ''}
                      rNGRseliClassName="product-info-card-2"
                      imageUrl={cardData.resim}
                    />
                  </a>
                </div>
              );
            }
            return (
              <a
                key={partIdx}
                href={part}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#007bff', textDecoration: 'underline' }}
              >
                {part}
              </a>
            );
          }
          return part;
        });
        const finalParts = processedUrlParts.map((part, partIdx) => {
          if (typeof part === 'string') {
            const boldParts = part.split(boldRegex);
            return boldParts.map((boldPart, boldIdx) => {
              if (boldIdx % 2 === 1) {
                return <strong style={{fontWeight: "bold"}} key={`${partIdx}-${boldIdx}`}>{boldPart}</strong>;
              }
              return boldPart;
            });
          }
          return part;
        });
        return (
          <div key={idx}>
            {finalParts.flat()}
          </div>
        );
      }
    }) : "";
  };

  const extractUrls = (text: string): string[] => {
    const urlRegex = /(https?:\/\/[^\s)]+)\/??/g;
    const matches = text.match(urlRegex) || [];
    return Array.from(new Set(matches));
  };

  const scrapeArisProduct = async (productUrl: string): Promise<ArisScrapeResponse | null> => {
    try {
      if (!/arispirlanta\.com/i.test(productUrl)) {
        return null;
      }
      const url = `${ARIS_SCRAPE_BASE_URL}?url=${encodeURIComponent(productUrl)}`;
      const resp = await fetch(url, {
        method: "GET",
        headers: { accept: "application/json" },
      });
      if (!resp.ok) {
        throw new Error(`Scrape hata durumu: ${resp.status}`);
      }
      const data = (await resp.json()) as ArisScrapeResponse;
      setScrapedByUrl(prev => ({ ...prev, [productUrl]: data }));
      return data;
    } catch (err) {
      setMessages(prev => [
        ...prev,
        {
          id: Date.now().toString(),
          type: "error",
          text: `Ürün bilgisi alınamadı: ${String(err)}`,
          timestamp: new Date().toLocaleTimeString("tr-TR", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
      return null;
    }
  };

  useEffect(() => {
    const ws = new WebSocket(`wss://monchat.aisapi.com.tr/agents/ws/aris?username=akif`);
    wsRef.current = ws;

    ws.onmessage = (event) => {
      let msg: any;
      try {
        msg = JSON.parse(event.data);
      } catch {
        msg = { message: event.data };
      }

      if (msg.message) {
        if (!streamingRef.current) {
          streamingRef.current = true;
          bufferRef.current = msg.message;
          lastIdRef.current = Date.now().toString();

          setMessages(prev => [
            ...prev,
            {
              id: lastIdRef.current,
              type: "ai",
              text: msg.message,
              timestamp: new Date().toLocaleTimeString("tr-TR", {
                hour: "2-digit",
                minute: "2-digit",
              }),
            },
          ]);
        } else {
          bufferRef.current += msg.message;
          setMessages(prev => {
            const copy = [...prev];
            const idx = copy.findIndex(m => m.id === lastIdRef.current);
            if (idx !== -1) {
              copy[idx] = {
                ...copy[idx],
                text: bufferRef.current,
              } as Message;
            }
            return copy;
          });
        }
      }

      if (msg.stream_end) {
        streamingRef.current = false;
        setIsDisabled(false);

        const fullText = bufferRef.current;
        const urls = extractUrls(fullText);
        if (urls.length > 0) {
          (async () => {
            const arisUrls = urls.filter(u => /arispirlanta\.com/i.test(u) && !isCtaUrl(u));
            const toRequest = arisUrls.filter(u => !(u in scrapedByUrl));
            await Promise.all(toRequest.map(u => scrapeArisProduct(u)));
          })();
        }
      }

      if (msg.error) {
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            type: "error",
            text: `Hata: ${msg.error}`,
            timestamp: new Date().toLocaleTimeString("tr-TR", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);
      }

      if (msg.done) {
        setIsDisabled(true);
        setMessages(prev => [
          ...prev,
          {
            id: Date.now().toString(),
            type: "done",
            text: "Konuşma sonlandırıldı",
            timestamp: new Date().toLocaleTimeString("tr-TR", {
              hour: "2-digit",
              minute: "2-digit",
            }),
          },
        ]);

        const fullText = bufferRef.current;
        const urls = extractUrls(fullText);
        if (urls.length > 0) {
          (async () => {
            const arisUrls = urls.filter(u => /arispirlanta\.com/i.test(u) && !isCtaUrl(u));
            const toRequest = arisUrls.filter(u => !(u in scrapedByUrl));
            await Promise.all(toRequest.map(u => scrapeArisProduct(u)));
          })();
        }
      }
    };

    return () => {
      ws.close();
    };
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = () => {
    if (inputValue.trim() && !isDisabled) {
      const newMessage: Message = {
        id: Date.now().toString(),
        type: "user",
        text: inputValue,
        timestamp: new Date().toLocaleTimeString("tr-TR", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages(prev => [...prev, newMessage]);
      if (wsRef.current) {
        wsRef.current.send(JSON.stringify({
          action: "user_chat_message",
          message: inputValue,
        }));
      }
      setInputValue("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const renderMessage = (message: Message) => {
    if (message.type === "ai") {
      return (
        <div className="chat-frame-AI-message-wrapper" key={message.id}>
          <div className="AI-message-2">
            <div className="flexcontainer">
              <div className="text-i">{formatMessage(message.text, scrapedByUrl)}</div>
            </div>
            <div className="chat-frame-frame-7">
              <Label
                bold="off"
                className="label-2"
                color="black"
                size="small"
                spacing="off"
                stroke="off"
                text={message.timestamp}
                version="secondary"
                withLeftIcon={false}
                withRightIcon={false}
              />
            </div>
          </div>
        </div>
      );
    }

    if (message.type === "user") {
      return (
        <div className="chat-frame-chat-message-right-wrapper" key={message.id}>
          <div className="chat-frame-chat-message-right-2">
            <div className="chat-frame-message-wrapper">
              <div className="chat-frame-frame-6">
                <div className="chat-frame-text-wrapper-2">{message.text}</div>
              </div>
              <div className="chat-frame-frame-7">
                <Label
                  bold="off"
                  className="label-2"
                  color="black"
                  size="small"
                  spacing="off"
                  stroke="off"
                  text={message.timestamp}
                  version="secondary"
                  withLeftIcon={false}
                  withRightIcon={false}
                />
              </div>
            </div>
          </div>
        </div>
      );
    }

    if (message.type === "error" || message.type === "done") {
      return (
        <div className="chat-frame-AI-message-wrapper" key={message.id}>
          <div className="AI-message-2">
            <div className="flexcontainer">
              <div className="text-i">{message.text}</div>
            </div>
            <div className="chat-frame-frame-7">
              <Label
                bold={message.type === "error" ? "on" : "off"}
                className="label-2"
                color="black"
                size="small"
                spacing="off"
                stroke="off"
                text={message.timestamp}
                version="secondary"
                withLeftIcon={false}
                withRightIcon={false}
              />
            </div>
          </div>
        </div>
      );
    }

    return null;
  };

  return (
    <div className="chat-frame" data-model-id="7622:88310" style={{ position: 'relative' }}>
      <div className="chat-frame-frame-3">
        <div className="frame-4">
          <img
            className="lumchat-small-logo"
            alt="LumChat"
            src="/img/ariş.jpg"
          />

          <TabButton
            align="left-align"
            className="tab-button-instance"
            divClassName="tab-button-2"
            size="medium"
            status="default"
            text="ARİŞ Asistan"
            version="no-background"
            withLeftIcon={false}
            withRightIcon={false}
            withText={true}
          />
        </div>

        <IconChevronDown
          className="icons-9"
          onClick={onClose}
          style={{ cursor: 'pointer' }}
        />
      </div>

      <div className="chat-frame-wrapper">
        <div className="chat-frame-frame-5" style={{ height: '100%' }}>
          {messages.map(renderMessage)}
          <div ref={messagesEndRef} />
        </div>
      </div>

      <div className="lumchat-chat-input-bar">
        <InputField
          className="lumchat-chat-input-field chat-input-fields"
          text="Herhangi bir şey sor."
          withHeader={false}
          size="large"
          status="default"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <div className="lumchat-chat-input-icons">
          <SecondaryButton
            className="lumchat-chat-input-icon"
            icon={<IconPlus size={18} color="rgba(61, 61, 61, 1)" />}
            size="medium"
            color="black"
            withLeftIcon={true}
            withText={false}
            onClick={() => { }}
          />
          <div className="lumchat-chat-input-icon-wrapper">
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <SecondaryButton
                className="lumchat-chat-input-icon"
                icon={<IconMicrophone size={18} color="rgba(61, 61, 61, 1)" />}
                size="medium"
                color="black"
                withLeftIcon={true}
                withText={false}
                onClick={() => { }}
              />
            </div>
            <SelectionButton
              className="lumchat-chat-input-send"
              icon={<IconArrowUp size={20} color="#fff" />}
              size="small"
              color="black"
              withLeftIcon={true}
              withRightIcon={false}
              withText={false}
              onClick={handleSendMessage}
            />
          </div>
        </div>
      </div>

    </div>
  );
};
