import { Outlet } from "react-router-dom";
import Header from "../components/Header";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div
      className="min-h-screen bg-cover bg-no-repeat bg-fixed bg-center"
    >
      <div className="bg-transparent min-h-screen">
        <div className="pt-14 md:pt-18 bg-[#A1BD02]">
          <Header />
        </div>
        <main className="min-h-screen ">
          <Outlet />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;
