import { Link } from 'react-router-dom'
import { Clock, Calendar, ArrowLeft } from 'lucide-react'

function CardItem({ item, mode }) {
  if (mode === 'l') {
    return (
      <article className="list_card">
        <div className="list_img_wrap">
          <img src={item.image} alt={item.title} className="card_img" />
          <span className="badge_top">{item.category}</span>
          {item.featured && <span className="badge_feat">مميز</span>}
        </div>


        <div className="card_body">
          <div className="meta_row">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Clock size={14} /> {item.readTime}
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
              <Calendar size={14} /> {item.date}
            </span>
          </div>

          <h3 className="card_h3">
            <Link to={`/blog/${item.slug}`}>{item.title}</Link>
          </h3>
          <p className="card_exc">{item.excerpt}</p>

          <div className="card_foot">
            <div className="auth_mini">
              <img src={item.author.avatar} alt={item.author.name} className="auth_av" />
              <div>
                <div className="auth_nm">{item.author.name}</div>
                <div className="auth_rl">{item.author.role}</div>
              </div>
            </div>

            <Link to={`/blog/${item.slug}`} className="read_more">
              اقرأ المقال <ArrowLeft size={15} />
            </Link>
          </div>
        </div>
      </article>
    )
  }


  return (
    <article className="post_card">
      <div className="card_img_wrap">
        <img src={item.image} alt={item.title} className="card_img" />
        <span className="badge_top">{item.category}</span>
        {item.featured && <span className="badge_feat">مميز</span>}
      </div>

      <div className="card_body">
        <div className="meta_row">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Clock size={14} /> {item.readTime}
          </span>
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
            <Calendar size={14} /> {item.date}
          </span>
        </div>

        <h3 className="card_h3">
          <Link to={`/blog/${item.slug}`}>{item.title}</Link>
        </h3>
        <p className="card_exc">{item.excerpt}</p>

        <div className="card_foot">
          <div className="auth_mini">
            <img src={item.author.avatar} alt={item.author.name} className="auth_av" />
            <div>
              <div className="auth_nm">{item.author.name}</div>
              <div className="auth_rl">{item.author.role}</div>
            </div>
          </div>

          <Link to={`/blog/${item.slug}`} className="read_more">
            اقرأ المقال <ArrowLeft size={15} />
          </Link>
        </div>
      </div>
    </article>
  )
}

export default CardItem
