import { lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout/Layout'
import { Home } from './pages/Home/Home'

// Главная грузится сразу, остальные страницы — отдельными файлами по требованию,
// чтобы телефон на первом заходе не качал код каталога, калькулятора и т. д.
const Catalog = lazy(() => import('./pages/Catalog/Catalog').then((m) => ({ default: m.Catalog })))
const Product = lazy(() => import('./pages/Product/Product').then((m) => ({ default: m.Product })))
const Guides = lazy(() => import('./pages/Guides/Guides').then((m) => ({ default: m.Guides })))
const Guide = lazy(() => import('./pages/Guide/Guide').then((m) => ({ default: m.Guide })))
const Calculator = lazy(() => import('./pages/Calculator/Calculator').then((m) => ({ default: m.Calculator })))
const Faq = lazy(() => import('./pages/Faq/Faq').then((m) => ({ default: m.Faq })))
const Cart = lazy(() => import('./pages/Cart/Cart').then((m) => ({ default: m.Cart })))
const NotFound = lazy(() => import('./pages/NotFound/NotFound').then((m) => ({ default: m.NotFound })))

/** Маршруты без роутера: в браузере их оборачивает BrowserRouter, при сборке — StaticRouter. */
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="catalog" element={<Catalog />} />
        <Route path="catalog/:slug" element={<Product />} />
        <Route path="guides" element={<Guides />} />
        <Route path="guides/:slug" element={<Guide />} />
        <Route path="calculator" element={<Calculator />} />
        <Route path="faq" element={<Faq />} />
        <Route path="sebet" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}
