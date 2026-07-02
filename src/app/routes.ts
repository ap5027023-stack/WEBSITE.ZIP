import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ProductListingPage } from './pages/ProductListingPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { OrderSuccessPage } from './pages/OrderSuccessPage';
import { UserDashboard } from './pages/UserDashboard';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: 'products', Component: ProductListingPage },
      { path: 'products/:id', Component: ProductDetailPage },
      { path: 'checkout', Component: CheckoutPage },
      { path: 'order-success', Component: OrderSuccessPage },
      { path: 'dashboard', Component: UserDashboard },
    ],
  },
]);
