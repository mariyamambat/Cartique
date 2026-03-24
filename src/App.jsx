import { BrowserRouter } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import { CartProvider } from './context/CartContext'
import { OrdersProvider } from './context/OrdersContext'
import AppRoutes from './routes/AppRoutes'

export default function App() {
  return (
    <BrowserRouter>
      <CartProvider>
        <OrdersProvider>
          <AppRoutes />
        </OrdersProvider>
        <ToastContainer
          position="top-right"
          autoClose={2800}
          closeOnClick
          pauseOnHover
          theme="light"
        />
      </CartProvider>
    </BrowserRouter>
  )
}
