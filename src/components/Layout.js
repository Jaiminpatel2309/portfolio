import React from "react";
import { Outlet } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import AnimatedBackground from "./AnimatedBackground";

function Layout() {
    return (
        <React.Fragment>
            <AnimatedBackground />
            <Header />
            <Outlet />
            <Footer />
        </React.Fragment>
    );
}

export default Layout;