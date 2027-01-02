import { Routes, Route, Outlet } from "react-router";
import About from "./about.tsx";
import HomePage from "./homepage.tsx";
import Header from "./component/header.tsx";
import Footer from "./component/footer.tsx";
import ScrollToTop from "./utilities/utility.ts";
import { ABOUT } from "./utilities/constants.ts";

function HomeLayout() {
  return (
    <>
      <Header scrolledDisabled = {false} />
      <Outlet /> {/* the current page */}
      <Footer />
    </>
  );
}

function DefaultLayout() {
  return (
    <>
      <Header />
      <Outlet /> {/* the current page */}
      <Footer />
    </>
  );
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<HomeLayout />}>
          <Route path="/" element={<HomePage />} /> 
        </Route>

        <Route element={<DefaultLayout />}> 
          <Route path={ABOUT} element={<About />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
