import { useParams, Link } from 'react-router-dom'
import { Clock, Calendar, Share2, ArrowLeft, Check } from 'lucide-react'
import { useState } from 'react'
import data1 from '../data/posts.json'
import CardItem from '../components/CardItem'

function BlogDetails() {
  const { slug } = useParams()
  const [copied, setCopied] = useState(false)

  const item = data1.posts.find((x) => x.slug === slug || String(x.id) === slug)

  if (!item) {
    return (
      <div className="not_found">
        <h1 className="hero_h1" style={{ fontSize: 42 }}>المقال غير موجود</h1>
        <p style={{ color: '#a3a3a3', marginBottom: 24 }}>لم نتمكن من العثور على المقال المطلوب.</p>
        <Link to="/blog" className="main_btn">العودة للمدونة</Link>
      </div>
    )
  }

  const rel = data1.posts.filter((x) => x.category === item.category && x.id !== item.id).slice(0, 3)


  function copyLink() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div>
      <section className="det_hero" style={{ backgroundImage: `url(${item.image})` }}>
        <div className="det_overlay"></div>
        <div className="wrap det_head_content">
          <div style={{ display: 'flex', gap: 8, color: '#d4d4d4', fontSize: 13, marginBottom: 16, flexWrap: 'wrap' }}>
            <Link to="/">الرئيسية</Link>
            <span>/</span>
            <Link to="/blog">المدونة</Link>
            <span>/</span>
            <span className="org_txt">{item.category}</span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14, flexWrap: 'wrap' }}>
            <span className="badge_feat" style={{ position: 'static' }}>{item.category}</span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#d4d4d4' }}>
              <Calendar size={15} /> {item.date}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 13, color: '#d4d4d4' }}>
              <Clock size={15} /> {item.readTime}
            </span>
          </div>

          <h1 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, marginBottom: 20, maxWidth: 820 }}>
            {item.title}
          </h1>

          <div className="auth_mini">
            <img src={item.author.avatar} alt={item.author.name} className="auth_av" style={{ width: 44, height: 44 }} />
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{item.author.name}</div>
              <div style={{ color: '#d4d4d4', fontSize: 13 }}>{item.author.role}</div>
            </div>
          </div>
        </div>
      </section>


      <div className="wrap det_grid">
        <div>
          <div className="quote_box">{item.excerpt}</div>

          {item.sections.map((s, idx) => (
            <section key={idx} id={`sec-${idx}`} className="art_sec">
              <h2 className="art_h2">{s.heading}</h2>
              <p className="art_p">{s.text}</p>
            </section>
          ))}

          <div className="side_card" style={{ marginTop: 32 }}>
            <div style={{ fontWeight: 700, marginBottom: 12 }}>الوسوم</div>
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
              {item.tags.map((t) => (
                <span key={t} className="cat_btn" style={{ cursor: 'default' }}>#{t}</span>
              ))}
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
              <span style={{ fontWeight: 700 }}>شارك المقال</span>
              <button type="button" onClick={copyLink} className="sec_btn">
                {copied ? <Check size={16} /> : <Share2 size={16} />}
                {copied ? 'تم نسخ الرابط' : 'نسخ رابط المقال'}
              </button>
            </div>
          </div>

          <div className="side_card" style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <img src={item.author.avatar} alt={item.author.name} className="auth_av" style={{ width: 62, height: 62 }} />
            <div>
              <div style={{ fontSize: 12, color: '#fb923c', fontWeight: 700 }}>كاتب المقال</div>
              <div style={{ fontSize: 18, fontWeight: 800 }}>{item.author.name}</div>
              <div style={{ color: '#a3a3a3', fontSize: 14 }}>{item.author.bio}</div>
            </div>
          </div>
        </div>


        <aside>
          <div className="sticky_side">
            <div className="side_card">
              <h3 style={{ fontSize: 17, marginBottom: 12 }}>محتويات المقال</h3>
              <div>
                {item.sections.map((s, idx) => (
                  <a key={idx} href={`#sec-${idx}`} className="toc_item">
                    {idx + 1}. {s.heading}
                  </a>
                ))}
              </div>
            </div>

            <div className="side_card">
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10, fontSize: 14 }}>
                <span style={{ color: '#a3a3a3' }}>وقت القراءة</span>
                <span>{item.readTime}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
                <span style={{ color: '#a3a3a3' }}>تاريخ النشر</span>
                <span>{item.date}</span>
              </div>
            </div>

            <div className="side_card" style={{ textAlign: 'center', background: 'linear-gradient(135deg, #161616, #1f140e)' }}>
              <h4 style={{ marginBottom: 8 }}>لا تفوّت جديدنا</h4>
              <p style={{ color: '#a3a3a3', fontSize: 13, marginBottom: 14 }}>
                تصفح المزيد من المقالات والدروس العملية في التصوير.
              </p>
              <Link to="/blog" className="main_btn" style={{ width: '100%', justifyContent: 'center' }}>
                تصفح المزيد
              </Link>
            </div>
          </div>
        </aside>
      </div>

      {rel.length > 0 && (
        <section className="sec_pad" style={{ borderTop: '1px solid #262626' }}>
          <div className="wrap">
            <div className="sec_head">
              <h2 className="sec_title">مقالات قد تعجبك</h2>
              <Link to="/blog" className="read_more">
                عرض الكل <ArrowLeft size={16} />
              </Link>
            </div>

            <div className="cards_3">
              {rel.map((x) => (
                <CardItem key={x.id} item={x} mode="g" />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  )
}

export default BlogDetails
