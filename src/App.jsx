// import React from "react";
// import { Routes, Route } from "react-router-dom";
// import Header from "./Components/Header/Header";
// import Footer from "./Components/Footer/Footer";
// import Hero from "./Components/Hero/Hero";
// import  ProductPage from "./Components/Product/Product"
// import Checkout from "./Components/Checkout/Checkout";
// import Contact from "./Components/Contact/Contact";

// function Home() {
//   return (
//     <>
//       <Header />
//       <main>
//         <Hero />
//         <ProductPage/>

//       </main>
//        <Footer />
//     </>
//   );

// }

// function App() {

//   return (

//     <Routes>

//       <Route
//         path="/"
//         element={<Home />}
//       />
//  <Route
//         path="/checkout"
//         element={<Checkout/>}
//       />

//        <Route
//             path="/contact"
//             element={<Contact />}
//           />

//     </Routes>

//   );

// }

// export default App;

import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./Components/Header/Header";
import Footer from "./Components/Footer/Footer";
import Hero from "./Components/Hero/Hero";
import ProductPage from "./Components/Product/Product";
import Checkout from "./Components/Checkout/Checkout";
import Contact from "./Components/Contact/Contact";
import FAQ from "./Components/FAQ/faq";
import Carousel from "./Components/Carousel/Carousel";
// import About from "./Components/Pages/About";
import Terms from "./Components/Pages/Terms";
import Privacy from "./Components/Pages/Privacy";
import Shipping from "./Components/Pages/Shipping";
import Banner from "./Components/Banner/Banner";
import SourcingBanner from "./Components/Sourcing/Sourcing";

function Home() {
  return (
    <>
      <Carousel />
      <Hero />
      <Banner></Banner>
      <ProductPage />
      <SourcingBanner/>
      <FAQ />
    </>
  );
}

function App() {
  return (
    <>
      <Header />

      <main>
        <Routes>
          <Route path="/" element={<Home />} />

          <Route path="/checkout" element={<Checkout />} />

          <Route path="/contact" element={<Contact />} />
          {/* <Route path="/about" element={<About />} /> */}

          <Route path="/terms-and-conditions" element={<Terms />} />

          <Route path="/privacy-policy" element={<Privacy />} />

          <Route path="/shipping-policy" element={<Shipping />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
