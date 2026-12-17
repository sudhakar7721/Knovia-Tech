import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Effects from './Effects'

export default function Layout() {
  const { pathname } = useLocation()
  return (
    <>
      <Navbar />
      <Effects />
      <main key={pathname} className="page-enter">
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
