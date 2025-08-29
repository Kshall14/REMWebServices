import React from "react";
import ReactDOM from "react-dom/client"; 
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./Components/Layout.jsx"
import MainPage from "./Pages/MainPage.jsx"
import WebPromotions from "./Pages/WebPromotions.jsx";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
    <React.StrictMode>
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Layout />}>
                    <Route index element={<MainPage />} />
                    <Route path="webpromotions" element={<WebPromotions />} />
                </Route>
            </Routes>
        </BrowserRouter>
    </React.StrictMode>
);
