import { Link } from 'react-router-dom'
import { useState } from 'react'
import { Sun, User, Mountain, Sliders, Camera, ArrowLeft, Sparkles } from 'lucide-react'
import data1 from '../data/posts.json'
import CardItem from '../components/CardItem'

function Home() {
  const [mail, setMail] = useState('')
  const [ok, setOk] = useState(false)

  const featArr = data1.posts.filter((x) => x.featured).slice(0, 3)
  const latestArr = data1.posts.slice(0, 6)

  const icons = {
    'إضاءة': <Sun size={22} />,
    'بورتريه': <User size={22} />,
    'مناظر طبيعية': <Mountain size={22} />,
    'تقنيات': <Sliders size={22} />,
    'معدات': <Camera size={22} />
  }


  function sendMail(e) {
    e.preventDefault()
    if (!mail.trim()) return
    setOk(true)
    setMail('')
  }

  return (
    <div>
      <section className="hero_sec">
        <div className="wrap">
          <div className="pill_badge">
            <Sparkles size={15} /> مرحباً بك في عدسة
          </div>

          <h1 className="hero_h1">
            اكتشف <span className="org_txt">فن</span> التصوير الفوتوغرافي
          </h1>

          <p className="hero_p">
            انغمس في أسرار المحترفين وتعلم تقنيات الإضاءة، التكوين، واختيار العدسات المناسبة لالتقاط صور لا تُنسى.
          </p>

          <div className="hero_btns">
            <Link to="/blog" className="main_btn">
              استكشف المقالات <ArrowLeft size={16} />
            </Link>
            <Link to="/about" className="sec_btn">
              اعرف المزيد
            </Link>
          </div>


          <div className="stats_grid">
            <div className="stat_box">
              <div className="stat_num">+50</div>
              <div className="stat_lbl">مقالة متخصصة</div>
            </div>
            <div className="stat_box">
              <div className="stat_num">+10ألف</div>
              <div className="stat_lbl">قارئ شهرياً</div>
            </div>
            <div className="stat_box">
              <div className="stat_num">5</div>
              <div className="stat_lbl">تصنيفات رئيسية</div>
            </div>
            <div className="stat_box">
              <div className="stat_num">6</div>
              <div className="stat_lbl">كتاب محترفون</div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec_pad">
        <div className="wrap">
          <div className="sec_head">
            <div>
              <div className="pill_badge" style={{ marginBottom: 10 }}>مميز</div>
              <h2 className="sec_title">مقالات مختارة</h2>
              <p className="sec_sub">محتوى منتقى بعناية لتطوير مهاراتك في التصوير</p>
            </div>

            <Link to="/blog" className="read_more">
              عرض الكل <ArrowLeft size={16} />
            </Link>
          </div>

          <div className="cards_3">
            {featArr.map((x) => (
              <CardItem key={x.id} item={x} mode="g" />
            ))}
          </div>
        </div>
      </section>


      <section className="sec_pad" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="sec_head">
            <div>
              <div className="pill_badge" style={{ marginBottom: 10 }}>التصنيفات</div>
              <h2 className="sec_title">استكشف حسب الموضوع</h2>
              <p className="sec_sub">اختر المجال الذي تريد التعمق فيه اليوم</p>
            </div>
          </div>

          <div className="cats_grid">
            {data1.categories.map((c) => (
              <Link key={c.name} to={`/blog?category=${encodeURIComponent(c.name)}`} className="cat_card">
                <div className="cat_ico">{icons[c.name] || <Camera size={22} />}</div>
                <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 4 }}>{c.name}</div>
                <div style={{ color: '#a3a3a3', fontSize: 13 }}>{c.count} مقالات</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec_pad">
        <div className="wrap">
          <div className="sec_head">
            <div>
              <div className="pill_badge" style={{ marginBottom: 10 }}>الأحدث</div>
              <h2 className="sec_title">أحدث المقالات</h2>
              <p className="sec_sub">تحديثات أسبوعية في عالم الكاميرات والتصوير</p>
            </div>

            <Link to="/blog" className="read_more">
              عرض جميع المقالات <ArrowLeft size={16} />
            </Link>
          </div>

          <div className="cards_3">
            {latestArr.map((x) => (
              <CardItem key={x.id} item={x} mode="g" />
            ))}
          </div>
        </div>
      </section>

      <section className="sec_pad" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="news_box">
            <h2 className="sec_title" style={{ marginBottom: 10 }}>اشترك في نشرتنا الإخبارية</h2>
            <p style={{ color: '#a3a3a3', maxWidth: 540, margin: '0 auto' }}>
              احصل على أحدث الدروس والنصائح العملية مباشرة إلى بريدك الإلكتروني كل أسبوع.
            </p>

            <form className="news_form" onSubmit={sendMail}>
              <input
                type="email"
                className="txt_inp"
                placeholder="أدخل بريدك الإلكتروني..."
                value={mail}
                onChange={(e) => setMail(e.target.value)}
              />
              <button type="submit" className="main_btn">
                اشترك الآن
              </button>
            </form>

            {ok && <div style={{ color: '#fb923c', fontWeight: 700, marginBottom: 8 }}>شكراً لاشتراكك معنا!</div>}
            <div style={{ color: '#737373', fontSize: 13 }}>
              انضم لـ +10,000 مصور • بدون إزعاج • إلغاء الاشتراك في أي وقت
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
