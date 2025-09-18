import { createRoot, Root } from "react-dom/client";
import { ArisAsistanMini } from "./components/ArisAsistanMini";

type ArisAsistanWidgetOptions = {
  container?: HTMLElement | string;
  className?: string;
};

type ArisAsistanWidgetHandle = {
  destroy: () => void;
};

function resolveContainer(container?: HTMLElement | string): HTMLElement {
  if (container instanceof HTMLElement) return container;
  if (typeof container === "string") {
    const found = document.querySelector(container);
    if (!found) throw new Error(`LumchatMiniWidget: container not found: ${container}`);
    return found as HTMLElement;
  }
  const host = document.createElement("div");
  host.id = "lumchat-mini-widget-root";
  document.body.appendChild(host);
  return host;
}

function init(options: ArisAsistanWidgetOptions = {}): ArisAsistanWidgetHandle {
  const mountEl = resolveContainer(options.container);
  const root: Root = createRoot(mountEl);
  root.render(<ArisAsistanMini className={options.className ?? ""} />);
  return {
    destroy: () => root.unmount(),
  };
}

declare global {
  interface Window {
    ArisAsistanWidget?: { init: (options?: ArisAsistanWidgetOptions) => ArisAsistanWidgetHandle };
  }
}

// Expose as global for IIFE build
// eslint-disable-next-line @typescript-eslint/no-explicit-any
(window as any).ArisAsistanWidget = { init };

// Infer script base URL to inject CSS automatically when used via <script src="...">
function getCurrentScriptBaseUrl(): string | null {
  const current = (document.currentScript as HTMLScriptElement) || undefined;
  const src = current?.src;
  if (!src) return null;
  try {
    const url = new URL(src, window.location.href);
    url.pathname = url.pathname.replace(/[^/]+$/g, "");
    return url.toString();
  } catch {
    return null;
  }
}

function ensureCssInjected(cssUrl: string) {
  if (document.querySelector(`link[data-lumchat-css="${cssUrl}"]`)) return;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = cssUrl;
  link.setAttribute("data-lumchat-css", cssUrl);
  document.head.appendChild(link);
}

// Auto inject CSS if found alongside the script
const baseUrl = getCurrentScriptBaseUrl();
if (baseUrl) {
  const cssUrl = baseUrl + "anima-project.css";
  ensureCssInjected(cssUrl);
}

// Custom element usage: <aris-asistan-mini class="..."></aris-asistan-mini>
if (!customElements.get("aris-asistan-mini")) {
  class ArisAsistanElement extends HTMLElement {
    private mountHandle: ArisAsistanWidgetHandle | null = null;
    connectedCallback() {
      const className = this.getAttribute("class") ?? "";
      this.mountHandle = init({ container: this, className });
    }
    disconnectedCallback() {
      this.mountHandle?.destroy();
      this.mountHandle = null;
    }
  }
  customElements.define("aris-asistan-mini", ArisAsistanElement);
}

export { init };
export type { ArisAsistanWidgetOptions, ArisAsistanWidgetHandle };


