import { useEffect, useMemo, useState } from 'react'

const IMG = {
  hero: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1600&q=80',
  hero2: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
  p1: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=80',
  p2: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=80',
  p3: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
  p4: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=80',
  p5: 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?auto=format&fit=crop&w=1200&q=80',
  p6: 'https://images.unsplash.com/photo-1600210491892-03d54c0aaf87?auto=format&fit=crop&w=1200&q=80',
  about: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80',
  studio: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1400&q=80',
  team1: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=900&q=80',
  team2: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80',
  detail: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80',
}

const PROJECTS = [
  { id: 'nha-pho-hanoi', name: 'Nhà Phố Lê Thánh Tông', category: 'Residential', type: 'Nhà phố', location: 'Hà Nội', year: 2025, area: 280, client: 'Gia đình anh Minh', scope: 'Kiến trúc & Nội thất', lead: 'Nguyễn An', img: IMG.p1, featured: true, story: 'Bài toán đặt ra là một nhà phố hẹp trong đô thị, thiếu sáng và thiếu sự riêng tư. Chúng tôi tổ chức lại mặt bằng bằng một giếng trời trung tâm, kéo ánh sáng tự nhiên xuyên suốt các tầng. Vật liệu chủ đạo là bê tông mài, gỗ sồi và đá tự nhiên, tạo nên một không gian vừa ấm áp vừa tối giản.', materials: 'Bê tông mài, gỗ sồi, đá travertine, kính low-e' },
  { id: 'biet-thu-da-nang', name: 'Biệt Thự Sơn Trà', category: 'Residential', type: 'Biệt thự', location: 'Đà Nẵng', year: 2024, area: 520, client: 'Chị Lan Anh', scope: 'Thiết kế trọn gói (Turnkey)', lead: 'Trần Bình', img: IMG.p2, featured: true, story: 'Căn biệt thự hướng biển được thiết kế để hòa mình vào địa hình dốc. Các khối không gian xếp chồng, mở rộng về phía tầm nhìn biển trong khi vẫn giữ sự kín đáo cần thiết. Hệ lam gỗ lọc nắng giúp ngôi nhà mát mẻ và giàu nhịp điệu.', materials: 'Gỗ teak, đá granite, kính cường lực, thép sơn tĩnh điện' },
  { id: 'van-phong-saigon', name: 'Văn Phòng Saigon Atelier', category: 'Commercial', type: 'Văn phòng', location: 'TP. Hồ Chí Minh', year: 2025, area: 640, client: 'Công ty Nova', scope: 'Thiết kế nội thất', lead: 'Nguyễn An', img: IMG.p3, featured: true, story: 'Không gian làm việc được tổ chức linh hoạt, cân bằng giữa khu tập trung và khu cộng tác. Tông màu trung tính kết hợp cây xanh tạo cảm giác bình tĩnh, giúp nâng cao trải nghiệm làm việc mỗi ngày.', materials: 'Gỗ veneer óc chó, thảm tái chế, kính mờ, sơn khoáng' },
  { id: 'nha-hang-luma', name: 'Nhà Hàng Luma', category: 'Hospitality', type: 'Nhà hàng', location: 'Hà Nội', year: 2024, area: 350, client: 'Luma Group', scope: 'Kiến trúc & Nội thất', lead: 'Lê Chi', img: IMG.p4, featured: true, story: 'Luma được thiết kế như một hành trình của ánh sáng. Trần cao, vật liệu thô mộc và ánh sáng ấm tạo nên bầu không khí thân mật nhưng vẫn sang trọng, phù hợp cho trải nghiệm ẩm thực cao cấp.', materials: 'Đá nung kết, gỗ óc chó, đồng xước, vải linen' },
  { id: 'can-ho-riverside', name: 'Căn Hộ Riverside', category: 'Interior', type: 'Căn hộ', location: 'TP. Hồ Chí Minh', year: 2023, area: 160, client: 'Anh Tuấn', scope: 'Thiết kế nội thất', lead: 'Trần Bình', img: IMG.p5, featured: false, story: 'Căn hộ được cải tạo để mở rộng tầm nhìn ra sông. Các vách ngăn được lược bỏ, thay bằng hệ tủ âm tường tinh gọn, mang lại cảm giác rộng rãi và yên bình.', materials: 'Gỗ ash, đá marble, vải bố, kim loại sơn mờ' },
  { id: 'showroom-acer', name: 'Showroom Acer', category: 'Renovation', type: 'Showroom', location: 'Hà Nội', year: 2023, area: 420, client: 'Acer Vietnam', scope: 'Cải tạo & Nội thất', lead: 'Lê Chi', img: IMG.p6, featured: false, story: 'Cải tạo một mặt bằng cũ thành showroom hiện đại. Cấu trúc hiện hữu được giữ lại và tôn vinh, kết hợp hệ kệ mô-đun linh hoạt để trưng bày sản phẩm.', materials: 'Thép, bê tông, gỗ plywood, acrylic' },
]

const SERVICES = [
  { no: '01', title: 'Kiến trúc', desc: 'Thiết kế kiến trúc công trình dân dụng và thương mại, tối ưu công năng, ánh sáng và bối cảnh.' },
  { no: '02', title: 'Thiết kế nội thất', desc: 'Tạo nên không gian sống giàu cảm xúc, cân bằng giữa thẩm mỹ, vật liệu và trải nghiệm sử dụng.' },
  { no: '03', title: 'Thi công trọn gói (Turnkey)', desc: 'Đồng hành từ ý tưởng đến bàn giao, đảm bảo chất lượng và sự nhất quán của thiết kế.' },
  { no: '04', title: 'Tư vấn thiết kế', desc: 'Định hướng concept, vật liệu và giải pháp không gian phù hợp với nhu cầu và ngân sách.' },
]

const STEPS = [
  { no: '01', title: 'Khảo sát & Brief', desc: 'Lắng nghe nhu cầu, khảo sát hiện trạng và xác định mục tiêu dự án.' },
  { no: '02', title: 'Concept & 3D', desc: 'Phát triển ý tưởng thiết kế, phối cảnh 3D và lựa chọn vật liệu chủ đạo.' },
  { no: '03', title: 'Hồ sơ kỹ thuật', desc: 'Triển khai bản vẽ chi tiết, bóc tách vật liệu và chuẩn bị thi công.' },
  { no: '04', title: 'Thi công & Giám sát', desc: 'Giám sát chất lượng, tiến độ và đảm bảo đúng tinh thần thiết kế.' },
  { no: '05', title: 'Bàn giao', desc: 'Nghiệm thu, hoàn thiện chi tiết và bàn giao không gian sẵn sàng sử dụng.' },
]

const TESTIMONIALS = [
  { quote: 'Atelier Forma đã biến ngôi nhà của chúng tôi thành một không gian thực sự sống động. Mọi chi tiết đều được chăm chút với sự tinh tế hiếm có.', name: 'Anh Minh Nguyễn', role: 'Chủ nhà phố, Hà Nội' },
  { quote: 'Đội ngũ làm việc chuyên nghiệp, lắng nghe và đưa ra giải pháp vượt ngoài mong đợi. Văn phòng mới giúp tinh thần đội ngũ chúng tôi tốt hơn rõ rệt.', name: 'Ms. Hương Trần', role: 'Giám đốc vận hành, Nova' },
]

const CLIENTS = ['Nova Group', 'Luma', 'Acer Vietnam', 'Riverside', 'Song Nam', 'An Gia']

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } })
    }, { threshold: 0.12 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  })
}

function scrollTop() { window.scrollTo({ top: 0, behavior: 'smooth' }) }
function Nav({ page, go, theme, toggleTheme }) {
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const link = (id, label) => (
    <button className={`nav-link ${page === id ? 'active' : ''}`} onClick={() => { go(id); setOpen(false) }}>{label}</button>
  )
  return (
    <header className={`nav ${solid ? 'solid' : ''}`}>
      <div className="nav-inner">
        <button className="brand" onClick={() => go('home')} aria-label="Về trang chủ">
          <span className="brand-mark">AF</span>
          <span className="brand-name">Atelier Forma</span>
        </button>
        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Điều hướng chính">
          {link('home', 'Trang chủ')}
          {link('projects', 'Dự án')}
          {link('about', 'Studio')}
          {link('contact', 'Liên hệ')}
        </nav>
        <div className="nav-actions">
          <button className="theme-toggle" onClick={toggleTheme} aria-label={theme === 'dark' ? 'Chuyến sang chế độ sáng' : 'Chuyển sang chế độ tối'} title={theme === 'dark' ? 'Chế độ sáng' : 'Chế độ tối'}>
            <span className="theme-toggle-icon" aria-hidden="true">{theme === 'dark' ? '☀' : '☾'}</span>
            <span className="theme-toggle-text">{theme === 'dark' ? 'Sáng' : 'Tối'}</span>
          </button>
          <button className="nav-cta" onClick={() => go('contact')}> go('contact')}>Đặt lịch tư vấn</button>
          <button className="nav-toggle" aria-label="Mở menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

function Footer({ go }) {
  return (
    <footer className="footer">
      <div className="container footer-cta">
        <p className="eyebrow">Bắt đầu dự án của bạn</p>
        <h2 className="footer-cta-title">Cùng tạo nên không gian<br />đáng sống.</h2>
        <button className="btn btn-primary" onClick={() => go('contact')}>Đặt lịch tư vấn</button>
      </div>
      <div className="container footer-grid">
        <div>
          <div className="brand brand-footer"><span className="brand-mark">AF</span><span className="brand-name">Atelier Forma</span></div>
          <p className="footer-text">Studio kiến trúc & thiết kế nội thất, tạo nên những không gian tinh tế và bền vững.</p>
        </div>
        <div>
          <p className="footer-head">Văn phòng</p>
          <p className="footer-text">Tầng 8, 42 Lê Thánh Tông<br />Hoàn Kiếm, Hà Nội</p>
          <p className="footer-text">T2 – T6, 9:00 – 18:00</p>
        </div>
        <div>
          <p className="footer-head">Liên hệ</p>
          <p className="footer-text"><a className="inline-link" href="mailto:hello@atelierforma.vn">hello@atelierforma.vn</a></p>
          <p className="footer-text"><a className="inline-link" href="tel:+842412345678">+84 24 1234 5678</a></p>
        </div>
        <div>
          <p className="footer-head">Theo dõi</p>
          <p className="footer-text"><a className="inline-link" href="https://www.instagram.com" target="_blank" rel="noreferrer">Instagram</a></p>
          <p className="footer-text"><a className="inline-link" href="https://www.facebook.com" target="_blank" rel="noreferrer">Facebook</a></p>
          <p className="footer-text"><a className="inline-link" href="https://www.linkedin.com" target="_blank" rel="noreferrer">LinkedIn</a></p>
        </div>
        <div className="footer-news">
          <p className="footer-head">Nhận bản tin</p>
          <p className="footer-text">Cảm hứng và dự án mới từ studio.</p>
          <form className="newsletter" onSubmit={(e) => { e.preventDefault(); e.target.reset(); alert('Cảm ơn bạn đã đăng ký.') }}>
            <label className="sr-only" htmlFor="news-email">Email</label>
            <input id="news-email" type="email" placeholder="Email của bạn" required />
            <button type="submit" aria-label="Đăng ký">→</button>
          </form>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Atelier Forma. All rights reserved.</span>
        <span>Architecture & Interior Design</span>
      </div>
    </footer>
  )
}
function ProjectCard({ p, onOpen, large }) {
  return (
    <button className={`project-card ${large ? 'large' : ''}`} onClick={() => onOpen(p.id)}>
      <div className="project-media">
        <img src={p.img} alt={`${p.name} - ${p.location}`} loading="lazy" />
      </div>
      <div className="project-meta">
        <span className="project-type">{p.type}</span>
        <span className="project-year">{p.year}</span>
      </div>
      <h3 className="project-name">{p.name}</h3>
      <p className="project-sub">{p.location} · {p.area} m²</p>
    </button>
  )
}

function Home({ go }) {
  const featured = PROJECTS.filter((p) => p.featured).slice(0, 6)
  return (
    <main>
      <section className="hero">
        <div className="hero-media">
          <img src={IMG.hero} alt="Không gian kiến trúc đương đại với ánh sáng tự nhiên" fetchPriority="high" />
        </div>
        <div className="hero-overlay" />
        <div className="container hero-content">
          <p className="eyebrow hero-eyebrow">Architecture & Interior Design</p>
          <h1 className="hero-title">Kiến tạo không gian<br /><em>đáng sống.</em></h1>
          <p className="hero-lead">Chúng tôi thiết kế những công trình tinh tế, nơi ánh sáng, vật liệu và công năng hòa làm một.</p>
          <div className="hero-actions">
            <button className="btn btn-primary" onClick={() => go('projects')}>Khám phá dự án</button>
            <button className="btn btn-ghost" onClick={() => go('contact')}>Đặt lịch tư vấn</button>
          </div>
        </div>
        <div className="hero-note">
          <span>Hà Nội & TP. Hồ Chí Minh</span>
          <span>Est. 2016</span>
        </div>
      </section>

      <section className="section container reveal">
        <div className="section-head">
          <div>
            <p className="eyebrow">Dự án tiêu biểu</p>
            <h2 className="section-title">Những không gian<br />kể câu chuyện riêng.</h2>
          </div>
          <button className="link-arrow" onClick={() => go('projects')}>Xem tất cả dự án <span aria-hidden="true">↗</span></button>
        </div>
        <div className="featured-grid">
          {featured.map((p, i) => <ProjectCard key={p.id} p={p} large={i === 0 || i === 3} onOpen={(id) => go('project', id)} />)}
        </div>
      </section>

      <section className="section section-soft reveal">
        <div className="container about-grid">
          <div className="about-media">
            <img src={IMG.about} alt="Không gian nội thất tối giản với ánh sáng tự nhiên" loading="lazy" />
            <div className="about-badge">
              <span className="about-badge-num">10+</span>
              <span className="about-badge-text">năm kiến tạo</span>
            </div>
          </div>
          <div className="about-content">
            <p className="eyebrow">Triết lý thiết kế</p>
            <h2 className="section-title">Không gian sinh ra<br />từ cách bạn sống.</h2>
            <p className="body-text">Với Atelier Forma, kiến trúc không chỉ là hình khối. Đó là cách ánh sáng đi qua một căn phòng, là cảm giác của vật liệu dưới bàn tay, và là sự bình yên khi bạn trở về nhà.</p>
            <p className="body-text">Chúng tôi tiếp cận mỗi dự án bằng sự lắng nghe sâu, tôn trọng bối cảnh và theo đuổi vẻ đẹp bền vững theo thời gian.</p>
            <div className="signature">
              <div className="signature-line" />
              <div>
                <p className="signature-name">Nguyễn An</p>
                <p className="signature-role">Giám đốc sáng tạo</p>
              </div>
            </div>
            <button className="link-arrow" onClick={() => go('about')}>Về studio <span aria-hidden="true">↗</span></button>
          </div>
        </div>
      </section>

      <section className="section container reveal">
        <div className="section-head section-head-center">
          <div>
            <p className="eyebrow">Dịch vụ</p>
            <h2 className="section-title">Giải pháp toàn diện<br />cho không gian của bạn.</h2>
          </div>
        </div>
        <div className="services-grid">
          {SERVICES.map((s) => (
            <div className="service-card" key={s.no}>
              <span className="service-no">{s.no}</span>
              <h3 className="service-title">{s.title}</h3>
              <p className="service-desc">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section section-dark reveal">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow eyebrow-light">Quy trình làm việc</p>
              <h2 className="section-title">Rõ ràng ở mỗi<br />bước đồng hành.</h2>
            </div>
          </div>
          <div className="process-grid">
            {STEPS.map((s) => (
              <div className="process-step" key={s.no}>
                <span className="process-no">{s.no}</span>
                <h3 className="process-title">{s.title}</h3>
                <p className="process-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section container reveal">
        <div className="section-head">
          <div>
            <p className="eyebrow">Niềm tin từ khách hàng</p>
            <h2 className="section-title">Được tin tưởng bởi<br />những người khó tính nhất.</h2>
          </div>
        </div>
        <div className="testi-grid">
          {TESTIMONIALS.map((t) => (
            <figure className="testi-card" key={t.name}>
              <div className="testi-mark">“</div>
              <blockquote className="testi-quote">{t.quote}</blockquote>
              <figcaption className="testi-author">
                <span className="testi-name">{t.name}</span>
                <span className="testi-role">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="clients">
          <p className="clients-label">Đối tác & khách hàng</p>
          <div className="clients-list">
            {CLIENTS.map((c) => <span className="client-item" key={c}>{c}</span>)}
          </div>
        </div>
      </section>
    </main>
  )
}
function ProjectsPage({ go }) {
  const [cat, setCat] = useState('Tất cả')
  const [year, setYear] = useState('Tất cả')
  const [loc, setLoc] = useState('Tất cả')
  const cats = ['Tất cả', 'Residential', 'Commercial', 'Hospitality', 'Interior', 'Renovation']
  const years = ['Tất cả', ...Array.from(new Set(PROJECTS.map((p) => String(p.year)))).sort((a,b)=>b-a)]
  const locs = ['Tất cả', ...Array.from(new Set(PROJECTS.map((p) => p.location)))]
  const list = PROJECTS.filter((p) => (cat === 'Tất cả' || p.category === cat) && (year === 'Tất cả' || String(p.year) === year) && (loc === 'Tất cả' || p.location === loc))
  return (
    <main className="page-top">
      <section className="section container">
        <div className="page-head reveal in">
          <p className="eyebrow">Danh mục dự án</p>
          <h1 className="page-title">Những công trình<br />chúng tôi tự hào.</h1>
          <p className="body-text page-lead">Mỗi dự án là một cuộc đối thoại giữa con người, không gian và bối cảnh.</p>
        </div>
        <div className="filters reveal in">
          <div className="filter-row">
            {cats.map((c) => <button key={c} className={`filter-pill ${cat === c ? 'active' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
          </div>
          <div className="filter-selects">
            <label className="filter-select">
              <span>Năm</span>
              <select value={year} onChange={(e) => setYear(e.target.value)}>{years.map((y) => <option key={y} value={y}>{y}</option>)}</select>
            </label>
            <label className="filter-select">
              <span>Địa điểm</span>
              <select value={loc} onChange={(e) => setLoc(e.target.value)}>{locs.map((l) => <option key={l} value={l}>{l}</option>)}</select>
            </label>
          </div>
        </div>
        <div className="projects-list">
          {list.map((p) => <ProjectCard key={p.id} p={p} onOpen={(id) => go('project', id)} />)}
        </div>
        {list.length === 0 && <p className="empty">Không có dự án phù hợp bộ lọc.</p>}
      </section>
    </main>
  )
}

function ProjectDetail({ id, go }) {
  const p = PROJECTS.find((x) => x.id === id) || PROJECTS[0]
  const [lightbox, setLightbox] = useState(null)
  const gallery = [p.img, IMG.hero2, IMG.p5, IMG.p4]
  const related = PROJECTS.filter((x) => x.id !== p.id && x.category === p.category).slice(0, 2)
  const relatedFinal = related.length ? related : PROJECTS.filter((x) => x.id !== p.id).slice(0, 2)
  return (
    <main className="page-top">
      <section className="detail-hero">
        <img src={p.img} alt={p.name} fetchPriority="high" />
        <div className="detail-hero-overlay" />
        <div className="container detail-hero-content">
          <button className="back-link" onClick={() => go('projects')}>← Tất cả dự án</button>
          <p className="eyebrow hero-eyebrow">{p.category} · {p.year}</p>
          <h1 className="hero-title detail-title">{p.name}</h1>
          <p className="hero-lead">{p.location} — {p.area} m²</p>
        </div>
      </section>

      <section className="section container reveal in">
        <div className="detail-grid">
          <div className="detail-meta">
            <div className="meta-item"><span className="meta-label">Khách hàng</span><span className="meta-value">{p.client}</span></div>
            <div className="meta-item"><span className="meta-label">Địa điểm</span><span className="meta-value">{p.location}</span></div>
            <div className="meta-item"><span className="meta-label">Diện tích</span><span className="meta-value">{p.area} m²</span></div>
            <div className="meta-item"><span className="meta-label">Năm hoàn thành</span><span className="meta-value">{p.year}</span></div>
            <div className="meta-item"><span className="meta-label">Phạm vi công việc</span><span className="meta-value">{p.scope}</span></div>
            <div className="meta-item"><span className="meta-label">Kiến trúc sư chủ trì</span><span className="meta-value">{p.lead}</span></div>
          </div>
          <div className="detail-story">
            <p className="eyebrow">Câu chuyện thiết kế</p>
            <h2 className="section-title">Bài toán & giải pháp.</h2>
            <p className="body-text">{p.story}</p>
            <p className="body-text"><span className="meta-label">Vật liệu chủ đạo: </span>{p.materials}</p>
          </div>
        </div>
      </section>

      <section className="section container reveal">
        <div className="section-head">
          <div>
            <p className="eyebrow">Thư viện hình ảnh</p>
            <h2 className="section-title">Chi tiết không gian.</h2>
          </div>
          <p className="body-text muted">Nhấn vào ảnh để phóng to.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((src, i) => (
            <button className="gallery-item" key={i} onClick={() => setLightbox(src)} aria-label={`Phóng to ảnh ${i + 1}`}>
              <img src={src} alt={`${p.name} - hình ${i + 1}`} loading="lazy" />
            </button>
          ))}
        </div>
      </section>

      <section className="section section-soft reveal">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Dự án liên quan</p>
              <h2 className="section-title">Khám phá thêm.</h2>
            </div>
          </div>
          <div className="related-grid">
            {relatedFinal.map((r) => <ProjectCard key={r.id} p={r} onOpen={(rid) => go('project', rid)} />)}
          </div>
        </div>
      </section>

      {lightbox && (
        <div className="lightbox" role="dialog" aria-label="Xem ảnh phóng to" onClick={() => setLightbox(null)}>
          <button className="lightbox-close" aria-label="Đóng" onClick={() => setLightbox(null)}>×</button>
          <img src={lightbox} alt="Ảnh phóng to" onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </main>
  )
}
function AboutPage({ go }) {
  return (
    <main className="page-top">
      <section className="section container">
        <div className="page-head reveal in">
          <p className="eyebrow">Về studio</p>
          <h1 className="page-title">Kiến trúc bắt đầu<br />từ sự lắng nghe.</h1>
        </div>
        <div className="studio-hero reveal in">
          <img src={IMG.studio} alt="Không gian làm việc của Atelier Forma" loading="lazy" />
        </div>
      </section>

      <section className="section container reveal">
        <div className="about-grid about-grid-studio">
          <div>
            <p className="eyebrow">Lịch sử hình thành</p>
            <h2 className="section-title">Một studio nhỏ,<br />những hoài bão lớn.</h2>
          </div>
          <div>
            <p className="body-text">Atelier Forma được thành lập năm 2016 tại Hà Nội bởi nhóm kiến trúc sư trẻ với niềm tin rằng không gian sống tốt có thể thay đổi chất lượng cuộc sống. Từ những căn nhà phố đầu tiên, chúng tôi dần mở rộng sang biệt thự, văn phòng và các không gian thương mại.</p>
            <p className="body-text">Sau gần một thập kỷ, Atelier Forma đã đồng hành cùng hơn 80 gia đình và doanh nghiệp, với mỗi công trình là một cam kết về sự chỉn chu và bền vững.</p>
            <div className="stats">
              <div className="stat"><span className="stat-num">80+</span><span className="stat-label">Dự án hoàn thành</span></div>
              <div className="stat"><span className="stat-num">10</span><span className="stat-label">Năm kinh nghiệm</span></div>
              <div className="stat"><span className="stat-num">12</span><span className="stat-label">Giải thưởng & công bố</span></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-soft reveal">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="eyebrow">Giá trị cốt lõi</p>
              <h2 className="section-title">Những điều chúng tôi<br />giữ vững.</h2>
            </div>
          </div>
          <div className="values-grid">
            <div className="value-card"><h3 className="service-title">Lắng nghe</h3><p className="service-desc">Mỗi công trình bắt đầu từ câu chuyện và nhu cầu thực sự của người sử dụng.</p></div>
            <div className="value-card"><h3 className="service-title">Chỉn chu</h3><p className="service-desc">Tỉ mỉ trong từng chi tiết, từ bản vẽ kỹ thuật đến vật liệu hoàn thiện.</p></div>
            <div className="value-card"><h3 className="service-title">Bền vững</h3><p className="service-desc">Thiết kế vượt thời gian, tôn trọng bối cảnh và giảm tác động đến môi trường.</p></div>
          </div>
        </div>
      </section>

      <section className="section container reveal">
        <div className="section-head">
          <div>
            <p className="eyebrow">Đội ngũ chủ chốt</p>
            <h2 className="section-title">Những con người<br />phía sau công trình.</h2>
          </div>
        </div>
        <div className="team-grid">
          <div className="team-card">
            <div className="team-media"><img src={IMG.team1} alt="Không gian làm việc của đội ngũ thiết kế" loading="lazy" /></div>
            <h3 className="team-name">Nguyễn An</h3>
            <p className="team-role">Đồng sáng lập · Giám đốc sáng tạo</p>
          </div>
          <div className="team-card">
            <div className="team-media"><img src={IMG.team2} alt="Góc làm việc tại studio" loading="lazy" /></div>
            <h3 className="team-name">Trần Bình</h3>
            <p className="team-role">Đồng sáng lập · Kiến trúc sư trưởng</p>
          </div>
          <div className="team-card team-card-text">
            <p className="eyebrow">Hồ sơ năng lực</p>
            <h3 className="service-title">Tìm hiểu sâu hơn về Atelier Forma</h3>
            <p className="service-desc">Tải hồ sơ năng lực (PDF) với các dự án tiêu biểu, năng lực và quy trình làm việc của studio.</p>
            <a className="btn btn-primary btn-inline" href="/profile-atelier-forma.pdf" download>Tải hồ sơ năng lực (PDF)</a>
            <p className="note">* File mẫu — liên hệ để nhận hồ sơ đầy đủ.</p>
          </div>
        </div>
      </section>
    </main>
  )
}
function ContactPage() {
  const [sent, setSent] = useState(false)
  const onSubmit = (e) => {
    e.preventDefault()
    // shortcut: demo-only, không gửi backend; khi có API thì POST form tại đây.
    setSent(true)
    e.target.reset()
  }
  return (
    <main className="page-top">
      <section className="section container">
        <div className="page-head reveal in">
          <p className="eyebrow">Liên hệ</p>
          <h1 className="page-title">Kể cho chúng tôi<br />về dự án của bạn.</h1>
          <p className="body-text page-lead">Mỗi công trình bắt đầu từ một cuộc trò chuyện. Hãy chia sẻ nhu cầu, chúng tôi sẽ phản hồi trong 24 giờ làm việc.</p>
        </div>
        <div className="contact-grid reveal in">
          <form className="form" onSubmit={onSubmit}>
            <div className="form-row">
              <label className="field"><span>Họ và tên *</span><input name="name" required placeholder="Nguyễn Văn A" /></label>
              <label className="field"><span>Email / Số điện thoại *</span><input name="contact" required placeholder="email@domain.com / 090..." /></label>
            </div>
            <div className="form-row">
              <label className="field"><span>Loại công trình *</span>
                <select name="type" required defaultValue="">
                  <option value="" disabled>Chọn loại công trình</option>
                  <option>Nhà phố</option><option>Biệt thự</option><option>Căn hộ cao cấp</option>
                  <option>Văn phòng</option><option>Showroom</option><option>Khách sạn</option><option>Quán cà phê / Nhà hàng</option><option>Khác</option>
                </select>
              </label>
              <label className="field"><span>Ngân sách ước tính</span>
                <select name="budget" defaultValue="">
                  <option value="">Chọn mức ngân sách</option>
                  <option>Dưới 1 tỷ</option><option>1 – 3 tỷ</option><option>3 – 5 tỷ</option><option>Trên 5 tỷ</option><option>Trao đổi thêm</option>
                </select>
              </label>
            </div>
            <div className="form-row">
              <label className="field"><span>Diện tích (m²)</span><input name="area" type="number" min="1" placeholder="Ví dụ: 250" /></label>
              <label className="field"><span>Thời gian dự kiến</span><input name="timeline" placeholder="Ví dụ: Quý 3/2026" /></label>
            </div>
            <label className="field"><span>Mô tả nhu cầu *</span><textarea name="message" required rows="5" placeholder="Chia sẻ mong muốn, phong cách hoặc câu hỏi của bạn..." /></label>
            <button className="btn btn-primary" type="submit">Gửi yêu cầu tư vấn</button>
            {sent && <p className="form-success" role="status">Cảm ơn bạn! Yêu cầu đã được ghi nhận, chúng tôi sẽ liên hệ sớm.</p>}
          </form>
          <div className="contact-info">
            <div className="contact-block">
              <p className="footer-head">Văn phòng Hà Nội</p>
              <p className="footer-text">Tầng 8, 42 Lê Thánh Tông<br />Hoàn Kiếm, Hà Nội</p>
            </div>
            <div className="contact-block">
              <p className="footer-head">Liên hệ trực tiếp</p>
              <p className="footer-text"><a className="inline-link" href="mailto:hello@atelierforma.vn">hello@atelierforma.vn</a></p>
              <p className="footer-text"><a className="inline-link" href="tel:+842412345678">+84 24 1234 5678</a></p>
            </div>
            <div className="contact-block">
              <p className="footer-head">Giờ làm việc</p>
              <p className="footer-text">Thứ Hai – Thứ Sáu<br />9:00 – 18:00</p>
            </div>
            <div className="map-wrap">
              <iframe title="Bản đồ văn phòng Atelier Forma" loading="lazy" referrerPolicy="no-referrer-when-downgrade"
                src="https://www.openstreetmap.org/export/embed.html?bbox=105.8535%2C21.0205%2C105.8615%2C21.0285&layer=mapnik&marker=21.0245%2C105.8575" />
              <p className="note map-note">42 Lê Thánh Tông, Hoàn Kiếm, Hà Nội</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default function App() {
  const [page, setPage] = useState('home')
  const [projectId, setProjectId] = useState(PROJECTS[0].id)
  const [theme, setTheme] = useState(() => {
    try { return localStorage.getItem('af-theme') === 'dark' ? 'dark' : 'light' } catch { return 'light' }
  })

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('af-theme', theme) } catch {}
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  const go = (to, id) => {
    if (to === 'project' && id) setProjectId(id)
    setPage(to)
    scrollTop()
  }

  useEffect(() => { scrollTop() }, [page, projectId])
  useReveal()

  // re-run reveal when page changes
  useEffect(() => {
    const t = setTimeout(() => {
      document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
        const r = el.getBoundingClientRect()
        if (r.top < window.innerHeight) el.classList.add('in')
      })
    }, 60)
    return () => clearTimeout(t)
  }, [page, projectId])

  const pageEl = useMemo(() => {
    if (page === 'projects') return <ProjectsPage go={go} />
    if (page === 'project') return <ProjectDetail id={projectId} go={go} />
    if (page === 'about') return <AboutPage go={go} />
    if (page === 'contact') return <ContactPage />
    return <Home go={go} />
  }, [page, projectId])

  return (
    <div className="app">
      <Nav page={page === 'project' ? 'projects' : page} go={go} theme={theme} toggleTheme={toggleTheme} />
      {pageEl}
      <Footer go={go} />
    </div>
  )
}
