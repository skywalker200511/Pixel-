import { AppProvider, useApp } from "./context/AppContext";
import GlobalStyles from "./components/GlobalStyles";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import Toast from "./components/Toast";
import HomePage from "./pages/HomePage";
import ProductsPage from "./pages/ProductsPage";
import ProductPage from "./pages/ProductPage";
import { DealsPage, AuthPage, CheckoutPage } from "./pages/OtherPages";

const App = () => {
  const { page } = useApp();

  const pages = {
    home:     HomePage,
    products: ProductsPage,
    product:  ProductPage,
    deals:    DealsPage,
    auth:     AuthPage,
    checkout: CheckoutPage,
  };

  const Page = pages[page] || HomePage;

  return (
    <div>
      <GlobalStyles />
      <Navbar />
      <Page />
      <Footer />
      <CartDrawer />
      <Toast />
    </div>
  );
};

export default function Root() {
  return (
    <AppProvider>
      <App />
    </AppProvider>
  );
}
