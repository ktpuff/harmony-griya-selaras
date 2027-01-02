import { Route, Routes, Outlet } from "react-router";
import Header from "./home-header";
import Footer from "./footer";

export default function Layout() {
  return (
    <>
      <Header />
      <Outlet /> {/* the current page appears here */}
      <Footer />
    </>
  );
}
