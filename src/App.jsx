import { useState } from "react";
import { PayProvider } from "./PayContext";
import useReveal from "./hooks/useReveal";
import Nav from "./components/Nav";
import Drawer from "./components/Drawer";
import SocialRail from "./components/SocialRail";
import Hero from "./components/Hero";
import Promise from "./components/Promise";
import Services from "./components/Services";
import Membership from "./components/Membership";
import Vouchers from "./components/Vouchers";
import Products from "./components/Products";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  useReveal();

  return (
    <PayProvider>
      <Nav onOpenDrawer={() => setDrawerOpen(true)} />
      <Drawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <Hero />
      <Promise />
      <Services />
      <Membership />
      <Vouchers />
      <Products />
      <Gallery />
      <Contact />
      <Footer />

      <SocialRail />
    </PayProvider>
  );
}
