import { Link } from 'react-router-dom'
import data1 from '../data/posts.json'

function About() {
  const vals = [
    { t: 'الجودة أولاً', d: 'نحرص على تقديم محتوى عملي مدعوم بأمثلة وتجارب حقيقية.' },
    { t: 'تركيز عملي', d: 'كل مقال يحتوي على خطوات واضحة يمكنك تطبيقها بالكاميرا فوراً.' },
    { t: 'المجتمع', d: 'نبني مساحة للمصورين العرب لتبادل الخبرات والنمو معاً.' },
    { t: 'دائماً محدث', d: 'نواكب أحدث الكاميرات والعدسات وتقنيات المعالجة الحديثة.' }
  ]

  const authors = []
  const seen = {}
  data1.posts.forEach((p) => {
    if (!seen[p.author.name]) {
      seen[p.author.name] = true
      authors.push(p.author)
    }
  })


  return (
    <div>
      <section className="hero_sec">
        <div className="wrap">
          <div className="pill_badge">من نحن</div>
          <h1 className="hero_h1">
            مهمتنا هي <span className="org_txt">الإعلام</span> والإلهام
          </h1>
          <p className="hero_p">
            عدسة هي مدونة عربية تهدف إلى تمكين المصورين من كل المستويات عبر دروس مبسطة ومراجعات دقيقة.
          </p>

          <div className="stats_grid">
            <div className="stat_box">
              <div className="stat_num">+2مليون</div>
              <div className="stat_lbl">قارئ شهرياً</div>
            </div>
            <div className="stat_box">
              <div className="stat_num">+500</div>
              <div className="stat_lbl">مقالة منشورة</div>
            </div>
            <div className="stat_box">
              <div className="stat_num">+50</div>
              <div className="stat_lbl">كاتب خبير</div>
            </div>
            <div className="stat_box">
              <div className="stat_num">+15</div>
              <div className="stat_lbl">تصنيف متخصص</div>
            </div>
          </div>
        </div>
      </section>


      <section className="sec_pad">
        <div className="wrap">
          <h2 className="sec_title" style={{ marginBottom: 24 }}>قيمنا</h2>
          <div className="stats_grid" style={{ maxWidth: '100%' }}>
            {vals.map((v, i) => (
              <div key={i} className="side_card" style={{ marginBottom: 0 }}>
                <h3 style={{ color: '#fb923c', marginBottom: 8 }}>{v.t}</h3>
                <p style={{ color: '#a3a3a3', fontSize: 14 }}>{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec_pad" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <h2 className="sec_title" style={{ marginBottom: 24 }}>تعرف على كتابنا</h2>
          <div className="cards_3">
            {authors.map((a, i) => (
              <div key={i} className="side_card" style={{ textAlign: 'center', marginBottom: 0 }}>
                <img src={a.avatar} alt={a.name} className="auth_av" style={{ width: 72, height: 72, margin: '0 auto 12px' }} />
                <h3 style={{ fontSize: 18 }}>{a.name}</h3>
                <div style={{ color: '#fb923c', fontSize: 13, marginBottom: 8 }}>{a.role}</div>
                <p style={{ color: '#a3a3a3', fontSize: 13 }}>{a.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec_pad" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="news_box">
            <h2 className="sec_title" style={{ marginBottom: 10 }}>لديك أسئلة؟ دعنا نتحدث!</h2>
            <p style={{ color: '#a3a3a3', marginBottom: 22 }}>استكشف مقالاتنا أو تواصل معنا لأي استفسار.</p>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap' }}>
              <Link to="/blog" className="main_btn">تصفح المقالات</Link>
              <Link to="/" className="sec_btn">العودة للرئيسية</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
