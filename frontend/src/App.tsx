import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Products from './pages/Products'
import ProductDetails from './pages/ProductDetails'
import Services from './pages/Services'
import Technologies from './pages/Technologies'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Login from './pages/Login'
import Admin from './pages/Admin'
import NotFound from './pages/NotFound'

export default function App() {
  return <Routes><Route element={<Layout/>}>
    <Route index element={<Home/>}/>
    <Route path="about" element={<About/>}/>
    <Route path="products" element={<Products/>}/>
    <Route path="products/:slug" element={<ProductDetails/>}/>
    <Route path="projects" element={<Navigate to="/products" replace/>}/>
    <Route path="services" element={<Services/>}/>
    <Route path="technologies" element={<Technologies/>}/>
    <Route path="careers" element={<Careers/>}/>
    <Route path="contact" element={<Contact/>}/>
    <Route path="login" element={<Login/>}/>
    <Route path="admin" element={<Admin/>}/>
    <Route path="register" element={<Login mode="register"/>}/>
    <Route path="*" element={<NotFound/>}/>
  </Route></Routes>
}
