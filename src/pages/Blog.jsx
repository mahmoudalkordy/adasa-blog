import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Search, LayoutGrid, List, ChevronRight, ChevronLeft } from 'lucide-react'
import data1 from '../data/posts.json'
import CardItem from '../components/CardItem'

function Blog() {
  const [sp, setSp] = useSearchParams()
  const initCat = sp.get('category') || 'الكل'

  const [inp, setInp] = useState('')
  const [cat, setCat] = useState(initCat)
  const [v, setV] = useState('g')
  const [pg, setPg] = useState(1)

  const perPg = 6

  useEffect(() => {
    const c = sp.get('category') || 'الكل'
    setCat(c)
    setPg(1)
  }, [sp])


  const cats = ['الكل', ...data1.categories.map((x) => x.name)]

  const res = data1.posts.filter((x) => {
    const matchCat = cat === 'الكل' || x.category === cat
    const q = inp.trim().toLowerCase()
    const matchTxt =
      !q ||
      x.title.toLowerCase().includes(q) ||
      x.excerpt.toLowerCase().includes(q) ||
      x.tags.some((t) => t.toLowerCase().includes(q))
    return matchCat && matchTxt
  })

  const totalPg = Math.max(1, Math.ceil(res.length / perPg))
  const curPg = pg > totalPg ? 1 : pg
  const start = (curPg - 1) * perPg
  const shown = res.slice(start, start + perPg)

  function pickCat(c) {
    setCat(c)
    setPg(1)
    if (c === 'الكل') {
      setSp({})
    } else {
      setSp({ category: c })
    }
  }


  function onType(e) {
    setInp(e.target.value)
    setPg(1)
  }

  const nums = []
  for (let i = 1; i <= totalPg; i++) {
    nums.push(i)
  }

  return (
    <div className="sec_pad">
      <div className="wrap">
        <div style={{ textAlign: 'center', marginBottom: 42 }}>
          <div className="pill_badge" style={{ marginBottom: 12 }}>مدونتنا</div>
          <h1 className="hero_h1" style={{ fontSize: 'clamp(30px, 4vw, 46px)' }}>
            استكشف <span className="org_txt">مقالاتنا</span>
          </h1>
          <p style={{ color: '#a3a3a3', maxWidth: 560, margin: '0 auto' }}>
            ابحث في مكتبة المقالات التعليمية حول التصوير الفوتوغرافي، الإضاءة، والمعدات.
          </p>
        </div>

        <div className="blog_controls">
          <div className="search_wrap">
            <Search size={18} />
            <input
              type="text"
              className="search_inp"
              placeholder="ابحث في المقالات..."
              value={inp}
              onChange={onType}
            />
          </div>

          <div className="cat_pills">
            {cats.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => pickCat(c)}
                className={cat === c ? 'cat_btn act' : 'cat_btn'}
              >
                {c === 'الكل' ? 'جميع المقالات' : c}
              </button>
            ))}
          </div>
        </div>


        <div className="view_bar">
          <div style={{ color: '#a3a3a3', fontSize: 14 }}>
            عرض <strong style={{ color: '#fff' }}>{res.length}</strong> مقالات
          </div>

          <div className="view_btns">
            <button
              type="button"
              onClick={() => setV('g')}
              className={v === 'g' ? 'v_btn act' : 'v_btn'}
              aria-label="grid view"
            >
              <LayoutGrid size={18} />
            </button>
            <button
              type="button"
              onClick={() => setV('l')}
              className={v === 'l' ? 'v_btn act' : 'v_btn'}
              aria-label="list view"
            >
              <List size={18} />
            </button>
          </div>
        </div>

        {shown.length === 0 ? (
          <div className="side_card" style={{ textAlign: 'center', padding: 48 }}>
            <h3 style={{ marginBottom: 8 }}>لا توجد نتائج مطابقة</h3>
            <p style={{ color: '#a3a3a3', marginBottom: 18 }}>جرب البحث بكلمة أخرى أو اختر تصنيفاً مختلفاً.</p>
            <button
              type="button"
              className="main_btn"
              onClick={() => {
                setInp('')
                pickCat('الكل')
              }}
            >
              إعادة ضبط البحث
            </button>
          </div>
        ) : v === 'g' ? (
          <div className="cards_3">
            {shown.map((x) => (
              <CardItem key={x.id} item={x} mode="g" />
            ))}
          </div>
        ) : (
          <div className="list_wrap">
            {shown.map((x) => (
              <CardItem key={x.id} item={x} mode="l" />
            ))}
          </div>
        )}


        {totalPg > 1 && (
          <div>
            <div className="pg_row">
              <button
                type="button"
                className="pg_btn"
                disabled={curPg === 1}
                onClick={() => setPg(curPg - 1)}
              >
                <ChevronRight size={18} />
              </button>

              {nums.map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPg(n)}
                  className={curPg === n ? 'pg_btn act' : 'pg_btn'}
                >
                  {n}
                </button>
              ))}

              <button
                type="button"
                className="pg_btn"
                disabled={curPg === totalPg}
                onClick={() => setPg(curPg + 1)}
              >
                <ChevronLeft size={18} />
              </button>
            </div>
            <div style={{ textAlign: 'center', color: '#a3a3a3', fontSize: 13, marginTop: 12 }}>
              صفحة {curPg} من {totalPg}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default Blog
