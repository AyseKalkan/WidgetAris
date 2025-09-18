import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ChatOnly } from "./screens/ChatOnly";


createRoot(document.getElementById("app") as HTMLElement).render(
  <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/chat-only" replace />} />
          <Route path="/chat-only" element={<ChatOnly />} />

        </Routes>
  </BrowserRouter>
);