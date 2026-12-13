import { Link } from 'react-router-dom'
import { Camera } from 'lucide-react'

function NotFound() {
  return (
    <div className="not_found">
      <div className="logo_sq" style={{ width: 64, height: 64, marginBottom: 20 }}>
        <Camera size={32} />
      </div>
      <div className="org_txt" style={{ fontSize: 72, fontWeight: 800, lineHeight: 1 }}>404</div>
      <h1 style={{ fontSize: 28, margin: '12px 0 8px' }}>الصفحة غير موجودة</h1>
      <p style={{ color: '#a3a3a3', maxWidth: 420, marginBottom: 24 }}>
        عذراً، الصفحة التي تحاول الوصول إليها غير متوفرة أو ربما تم نقلها.
      </p>
      <div style={{ display: 'flex', gap: 12 }}>
        <Link to="/" className="main_btn">العودة للرئيسية</Link>
        <Link to="/blog" className="sec_btn">تصفح المدونة</Link>
      </div>
    </div>
  )
}

export default NotFound
