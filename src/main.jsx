import React from "react";
import ReactDOM from "react-dom/client";

import { AuthProvider } from "./context/AuthContext.jsx";
import { StorageProvider } from "./context/StorageContext.jsx";

import App from "./App.jsx";

import "./styles/global.css";

ReactDOM.createRoot(
    document.getElementById("root")
).render(
    <React.StrictMode>

        <AuthProvider>

            <StorageProvider>

                <App />

            </StorageProvider>

        </AuthProvider>

    </React.StrictMode>
);