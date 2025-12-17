import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageSelector } from '@components/LanguageSelector/LanguageSelector';
import { Welcome } from '@pages/Welcome/Welcome';
import { OrderType } from '@pages/OrderType/OrderType';
import { Menu } from '@pages/Menu/Menu';
import { ProductDetail } from '@pages/ProductDetail/ProductDetail';
import { Cart } from '@pages/Cart/Cart';
import { Payment } from '@pages/Payment/Payment';
import { Confirmation } from '@pages/Confirmation/Confirmation';
import '@/i18n';

function App() {
  return (
    <BrowserRouter>
      <div className="font-body antialiased">
        <Routes>
          <Route path="/" element={<Welcome />} />
          <Route path="/order-type" element={<OrderType />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/confirmation" element={<Confirmation />} />
        </Routes>
        
        <LanguageSelector />
      </div>
    </BrowserRouter>
  );
}

export default App;
