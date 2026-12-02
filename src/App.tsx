import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from './components/Layout/Layout'
import { Calculator } from './pages/Calculator/Calculator'
import { Cart } from './pages/Cart/Cart'
import { Catalog } from './pages/Catalog/Catalog'
import { Faq } from './pages/Faq/Faq'
import { Guide } from './pages/Guide/Guide'
import { Guides } from './pages/Guides/Guides'
import { Home } from './pages/Home/Home'
import { NotFound } from './pages/NotFound/NotFound'
import { Product } from './pages/Product/Product'

export default function App() {
  return (
    <BrowserRouter>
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
    </BrowserRouter>
  )
}
