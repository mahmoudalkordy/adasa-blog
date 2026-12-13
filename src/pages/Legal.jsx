import { Link } from 'react-router-dom'

function Legal({ kind }) {
  const isPriv = kind === 'privacy'
  const title = isPriv ? 'سياسة الخصوصية' : 'شروط الخدمة'

  const list1 = isPriv
    ? [
        { h: 'جمع البيانات', p: 'نجمع فقط المعلومات التي تقدمها طوعاً مثل البريد الإلكتروني عند الاشتراك في النشرة.' },
        { h: 'استخدام المعلومات', p: 'نستخدم بريدك الإلكتروني لإرسال المقالات والتحديثات المتعلقة بالتصوير الفوتوغرافي.' },
        { h: 'حماية الخصوصية', p: 'لا نبيع أو نشارك بياناتك الشخصية مع أي أطراف خارجية.' }
      ]
    : [
        { h: 'استخدام المحتوى', p: 'جميع المقالات والدروس المنشورة مخصصة للاستخدام الشخصي والتعليمي.' },
        { h: 'حقوق النشر', p: 'يُمنع إعادة نشر المحتوى بالكامل دون الإشارة إلى المصدر أو أخذ إذن مسبق.' },
        { h: 'تحديث الشروط', p: 'قد نقوم بتحديث هذه الشروط من وقت لآخر وسيتم نشر أي تعديل هنا.' }
      ]


  return (
    <div className="sec_pad">
      <div className="wrap" style={{ maxWidth: 820 }}>
        <div style={{ display: 'flex', gap: 8, color: '#a3a3a3', fontSize: 13, marginBottom: 16 }}>
          <Link to="/">الرئيسية</Link>
          <span>/</span>
          <span className="org_txt">{title}</span>
        </div>

        <h1 className="hero_h1" style={{ fontSize: 38, textAlign: 'right' }}>{title}</h1>
        <p style={{ color: '#a3a3a3', marginBottom: 28 }}>آخر تحديث: 15 يناير 2026</p>

        {list1.map((x, idx) => (
          <div key={idx} className="side_card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
              <span className="pg_btn act" style={{ width: 32, height: 32, minWidth: 32 }}>{idx + 1}</span>
              <h2 style={{ fontSize: 19 }}>{x.h}</h2>
            </div>
            <p style={{ color: '#d4d4d4', fontSize: 15 }}>{x.p}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Legal
