import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Product from './components/product/Product'
import AOS from 'aos'
import TopProduct from './components/topProducts/TopProduct'
import Banner from './components/Banner/Banner'
import Subscribe from './components/Subscribe/Subscribe'
import Testimonials from './components/Testimonials/Testimonials'
import Footer from './components/footer/Footer'
import Popup from './components/top/Popup'
// import Top from "./components/top/Top";
// import Popup from "./components/Popup/Popup";





const App = () => {
 
  const [orderPopup, setOrderPopup] = React.useState(false);

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };
  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <>
      <div className='bg-white dark:bg-gray-900 dark:text-white duration-200'>
        <Navbar handleOrderPopup={handleOrderPopup}/>
        <Hero handleOrderPopup={handleOrderPopup}/>
        <Product/>
        <TopProduct handleOrderPopup={handleOrderPopup}/>
        <Banner/>
        <Subscribe/>
        <Product/>
        <Testimonials/>
        <Footer/>
        {/* <Top orderTop={orderTop} setOrderTop={setOrderTop} /> */}
        <Popup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
    
      </div>
    </>
  )
}

export default App
