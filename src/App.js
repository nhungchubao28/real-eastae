import { BrowserRouter, Routes, Route } from "react-router-dom";
import { WagmiProvider } from 'wagmi';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RainbowKitProvider } from '@rainbow-me/rainbowkit';
import { config } from './wagmi';
import { WalletProvider } from './contexts/WalletContext';
import AboutUs from "./pages/AboutUs";
import NavBar from "./components/navbar/Navbar";
import Developers from "./pages/Developers";
import Footer from "./pages/Footer";
import Join from "./pages/Join";
import Loading from "./pages/Header";
import Partners from "./pages/Partners";
import Properties from "./pages/Properties";
import Subscribe from "./pages/Subscribe";
import MarketplaceDemo from "./pages/MarketplaceDemo";
import PropertyDetail from "./pages/PropertyDetail";

const queryClient = new QueryClient();

function App() {
  return (
    <>
      <WagmiProvider config={config}>
        <QueryClientProvider client={queryClient}>
          <RainbowKitProvider>
            <WalletProvider>
                <BrowserRouter>
                  <NavBar />
                  <Routes>
                    <Route path="/marketplace" element={<MarketplaceDemo />} />
                    <Route path="/property/:id" element={<PropertyDetail />} />
                    <Route path="/" element={
                      <>
                        <Loading />
                        <Partners />
                        <Properties />
                        <AboutUs />
                        <Developers />
                        <Join />
                        <Subscribe />
                      </>
                    } />
                  </Routes>
                  <Footer />
                </BrowserRouter>
            </WalletProvider>
          </RainbowKitProvider>
        </QueryClientProvider>
      </WagmiProvider>
    </>
  );
}

export default App;
