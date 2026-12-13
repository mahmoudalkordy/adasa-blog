import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Camera, Search, Menu, X } from 'lucide-react'

function Navbar() {
  const [open, setOpen] = useState(false)
  const nav = useNavigate()


  function goSearch() {
    setOpen(false)
    nav('/blog')
  }

  return (
    <header className="nav_bar">
      <div className="wrap nav_inner">
        <Link to="/" className="brand_box">
          <div className="logo_sq">
            <Camera size={22} />
          </div>
          <div>
            <div className="brand_title">عدسة</div>
            <div className="brand_sub">عالم التصوير الفوتوغرافي</div>
          </div>
        </Link>


        <nav className="nav_pills">
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'nav_link act' : 'nav_link')}>
            الرئيسية
          </NavLink>
          <NavLink to="/blog" className={({ isActive }) => (isActive ? 'nav_link act' : 'nav_link')}>
            المدونة
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav_link act' : 'nav_link')}>
            من نحن
          </NavLink>
        </nav>

        <div className="nav_actions">
          <button className="icon_btn" onClick={goSearch} aria-label="search">
            <Search size={18} />
          </button>
          <Link to="/blog" className="main_btn">
            ابدأ القراءة
          </Link>
        </div>


        <button className="mob_btn" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="mob_menu">
          <NavLink to="/" end onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'nav_link act' : 'nav_link')}>
            الرئيسية
          </NavLink>
          <NavLink to="/blog" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'nav_link act' : 'nav_link')}>
            المدونة
          </NavLink>
          <NavLink to="/about" onClick={() => setOpen(false)} className={({ isActive }) => (isActive ? 'nav_link act' : 'nav_link')}>
            من نحن
          </NavLink>
          <Link to="/blog" onClick={() => setOpen(false)} className="main_btn" style={{ justifyContent: 'center' }}>
            ابدأ القراءة
          </Link>
        </div>
      )}
    </header>
  )
}

export default Navbar
