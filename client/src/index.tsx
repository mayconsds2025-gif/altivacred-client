import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import GuiasPage from "./guia/GuiasPage";
import GuiaIniciante from "./guia/GuiaIniciante";
import ReceitasPage from "./guia/ReceitasPage";
import ReceitaPage from "./guia/ReceitaPage";
import "./index.css";

const container = document.getElementById("root");
if (!container) throw new Error("Elemento root não encontrado");

const root = createRoot(container);
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/guias" element={<GuiasPage />} />
        <Route path="/guia/iniciante" element={<GuiaIniciante />} />
        <Route path="/receitas" element={<ReceitasPage />} />
        <Route path="/receitas/:slug" element={<ReceitaPage />} />
        <Route path="*" element={<App />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
