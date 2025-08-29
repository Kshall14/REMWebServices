// Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import REMHeader from "./REMHeader";

function Layout() {
    return (
        <>
            <REMHeader />
            <Outlet /> {/* This is where child pages render */}
        </>
    );
}

export default Layout;
