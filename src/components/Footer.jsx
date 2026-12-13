import { Link } from 'react-router-dom'
import { Camera } from 'lucide-react'
import { useState } from 'react'

function Footer() {
  const [mail, setMail] = useState('')
  const [done, setDone] = useState(false)

  function handleSub(e) {
    e.preventDefault()
    if (!mail.trim()) return
    setDone(true)
    setMail('')
  }


  return (
    <footer className="foot_wrap">
      <div className="wrap">
        <div className="foot_grid">
          <div>
            <div className="brand_box" style={{ marginBottom: 14 }}>
              <div className="logo_sq">
                <Camera size={22} />
              </div>
              <div>
                <div className="brand_title">عدسة</div>
                <div className="brand_sub">عالم التصوير الفوتوغرافي</div>
              </div>
            </div>
            <p style={{ color: '#a3a3a3', fontSize: 14 }}>
              منصة عربية متخصصة في فنون التصوير الفوتوغرافي، الإضاءة، واختيار المعدات المناسبة لكل مصور.
            </p>
          </div>

          <div>
            <h4 style={{ marginBottom: 14, fontSize: 16 }}>استكشف</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, color: '#a3a3a3', fontSize: 14 }}>
              <Link to="/">الرئيسية</Link>
              <Link to="/blog">المدونة</Link>
              <Link to="/about">من نحن</Link>
            </div>
          </div>


          <div>
            <h4 style={{ marginBottom: 14, fontSize: 16 }}>التصنيفات</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8, color: '#a3a3a3', fontSize: 14 }}>
              <Link to="/blog?category=إضاءة">إضاءة</Link>
              <Link to="/blog?category=بورتريه">بورتريه</Link>
              <Link to="/blog?category=مناظر طبيعية">مناظر طبيعية</Link>
              <Link to="/blog?category=تقنيات">تقنيات</Link>
            </div>
          </div>

          <div>
            <h4 style={{ marginBottom: 14, fontSize: 16 }}>ابقى على اطلاع</h4>
            <p style={{ color: '#a3a3a3', fontSize: 13, marginBottom: 12 }}>
              اشترك ليصلك أحدث المقالات والنصائح الأسبوعية.
            </p>
            <form onSubmit={handleSub} style={{ display: 'flex', gap: 8 }}>
              <input
                type="email"
                className="txt_inp"
                placeholder="بريدك الإلكتروني"
                value={mail}
                onChange={(e) => setMail(e.target.value)}
              />
              <button type="submit" className="main_btn">
                اشترك
              </button>
            </form>
            {done && <div style={{ color: '#fb923c', fontSize: 12, marginTop: 8 }}>تم الاشتراك بنجاح</div>}
          </div>
        </div>

        <div className="foot_bottom">
          <div>© 2026 عدسة. جميع الحقوق محفوظة.</div>
          <div style={{ display: 'flex', gap: 16 }}>
            <Link to="/privacy">سياسة الخصوصية</Link>
            <Link to="/terms">شروط الخدمة</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
