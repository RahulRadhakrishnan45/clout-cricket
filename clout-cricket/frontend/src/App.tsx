import { Routes, Route } from 'react-router-dom';

import Home from './pages/Home/Home';
import OurStory from './pages/OurStory/OurStory';
import Shop from './pages/Shop/Shop';

import ScrollToTop from './components/ScrollToTop';

import PublicLayout from './layouts/PublicLayout';
import AdminLayout from './layouts/AdminLayout';

import Dashboard from './pages/Admin/Dashboard/Dashboard';
import Products from './pages/Admin/Products/Products';
import AddProduct from './pages/Admin/Products/AddProduct';
import EditProduct from './pages/Admin/Products/EditProduct';
import Login from './pages/Admin/Login';

import AppToaster from "./components/Common/Toaster";

const App = () => {
  return (
    <>
      <AppToaster />
      <ScrollToTop />

      <Routes>

        {/* Public Website Routes */}
        <Route element={<PublicLayout />}>
          <Route path='/' element={<Home />} />
          <Route path='/about-us' element={<OurStory />} />
          <Route path='/shop' element={<Shop />} />
        </Route>

        <Route path='/admin/login' element={<Login />} />

        {/* Admin Routes */}
        <Route path='/admin' element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path='products' element={<Products />} />
          <Route path="products/add" element={<AddProduct />} />
          <Route path='products/edit/:id' element={<EditProduct />} />
        </Route>

      </Routes>
    </>
  );
};

export default App;