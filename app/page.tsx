'use client'

import { useState } from 'react'

const stages = [
  { number: '01', title: 'Thu gom', text: 'Vỏ sầu riêng được thu gom từ vựa trái cây và cơ sở chế biến địa phương.' },
  { number: '02', title: 'Hoạt hóa', text: 'Sơ chế, nhiệt phân và hoạt hóa để tạo than giàu carbon, mịn và ổn định.' },
  { number: '03', title: 'Phối chế', text: 'Kết hợp than hoạt tính với chất kết dính tự nhiên để tạo mực sinh học.' },
  { number: '04', title: 'Thử nghiệm', text: 'Kiểm tra độ bám, độ bền màu và độ an toàn trước khi đưa vào sử dụng.' },
]

export default function Page() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <main className="site-shell">
      <nav className="nav-wrap" aria-label="Điều hướng chính">
        <a className="brand" href="#top" aria-label="Durian Bio-Ink trang chủ">
          <span className="brand-mark">D<span>·</span>B</span>
          <span className="brand-name">Durian Bio-Ink</span>
        </a>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Mở menu">
          <span /><span /><span />
        </button>
        <div className={`nav-links ${menuOpen ? 'is-open' : ''}`}>
          <a href="#story" onClick={() => setMenuOpen(false)}>Câu chuyện</a>
          <a href="#process" onClick={() => setMenuOpen(false)}>Quy trình</a>
          <a href="#impact" onClick={() => setMenuOpen(false)}>Tác động</a>
          <a href="#team" onClick={() => setMenuOpen(false)}>Đội ngũ</a>
          <a className="nav-cta" href="#contact" onClick={() => setMenuOpen(false)}>Kết nối <span>↗</span></a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> Ý tưởng xanh · 2026</p>
          <h1>Biến lớp vỏ<br /><em>thành</em> nét mực.</h1>
          <p className="hero-lead">Một sáng kiến tuần hoàn biến phế phẩm sầu riêng thành mực sinh học bản địa — cho nghệ thuật, cho cộng đồng, cho một tương lai nhẹ hơn với Trái Đất.</p>
          <div className="hero-actions">
            <a className="button button-dark" href="#story">Khám phá dự án <span>↓</span></a>
            <a className="text-link" href="#contact">Xem hồ sơ dự án <span>↗</span></a>
          </div>
        </div>
        <div className="hero-art" aria-label="Minh họa vòng tuần hoàn vỏ sầu riêng thành mực">
          <div className="sun-disc" />
          <div className="ink-circle" />
          <div className="leaf leaf-one" />
          <div className="leaf leaf-two" />
          <div className="durian-shell"><div className="shell-ridges" /></div>
          <div className="ink-bottle"><div className="bottle-neck" /><div className="bottle-cap" /><div className="bottle-label">BIO<br /><small>INK</small></div></div>
          <span className="art-caption">TỪ PHẾ PHẨM<br /><strong>THÀNH GIÁ TRỊ</strong></span>
          <span className="art-number">01 / 04</span>
        </div>
      </section>

      <section className="manifesto" id="story">
        <div className="section-kicker">01 — Vấn đề</div>
        <div className="manifesto-grid">
          <h2>Không có thứ gì<br /><span>thật sự</span> là rác.</h2>
          <div className="manifesto-body">
            <p className="big-copy">Mỗi mùa vụ, <strong>60–70%</strong> trọng lượng quả sầu riêng trở thành vỏ bị bỏ đi — cồng kềnh, phân hủy chậm và gây mùi hôi.</p>
            <p>Trong khi đó, nghệ nhân, câu lạc bộ thư pháp và giáo viên mỹ thuật vẫn phụ thuộc vào mực gốc dầu mỏ hoặc mực nhập khẩu. Green Minds nhìn thấy một vòng tròn có thể được nối lại.</p>
            <div className="quote-mark">“</div>
            <p className="pull-quote">Một phụ phẩm bản địa.<br />Một dòng mực mới.</p>
          </div>
        </div>
      </section>

      <section className="process-section" id="process">
        <div className="section-heading">
          <div><div className="section-kicker">02 — Cách chúng tôi làm</div><h2>Từ vỏ cây đến<br /><em>nét chữ.</em></h2></div>
          <p>Quy trình phòng thí nghiệm nhỏ, lấy cảm hứng từ tự nhiên và được xây dựng để có thể nhân rộng tại địa phương.</p>
        </div>
        <div className="process-line" aria-label="Bốn bước sản xuất">
          {stages.map((stage, index) => <article className="stage" key={stage.number}><div className="stage-top"><span>{stage.number}</span><span className="stage-arrow">{index < 3 ? '→' : '✦'}</span></div><h3>{stage.title}</h3><p>{stage.text}</p></article>)}
        </div>
        <div className="process-note"><span>Quy trình khép kín</span><span>●</span><span>Vật liệu bản địa</span><span>●</span><span>Không dung môi độc hại</span></div>
      </section>

      <section className="impact-section" id="impact">
        <div className="impact-image"><div className="impact-orbit orbit-a" /><div className="impact-orbit orbit-b" /><div className="impact-stem" /><div className="impact-leaf" /><div className="impact-label">CARBON<br /><strong>REIMAGINED</strong></div></div>
        <div className="impact-content"><div className="section-kicker">03 — Tác động kỳ vọng</div><h2>Những con số<br /><em>biết kể chuyện.</em></h2><div className="metric-grid"><div><strong>50<span>kg</span></strong><p>vỏ sầu riêng được xử lý thử nghiệm</p></div><div><strong>02</strong><p>mẫu mực sinh học đầu tiên</p></div><div><strong>03</strong><p>cơ sở thủ công kết nối</p></div><div><strong>06<span>tháng</span></strong><p>để hoàn thiện quy trình</p></div></div></div>
      </section>

      <section className="team-section" id="team"><div className="section-kicker">04 — Green Minds</div><div className="team-intro"><h2>Được làm nên<br /><em>bởi những người trẻ.</em></h2><p>Một đội ngũ năm thành viên với nền tảng truyền thông, thiết kế và công nghệ — cùng niềm tin rằng đổi mới bắt đầu từ nơi mình đang đứng.</p></div><div className="team-list"><div><span>01</span><strong>Lê Thành Nam</strong><small>Quản lý · Đối ngoại</small></div><div><span>02</span><strong>Trương Gia Hào</strong><small>PO · Nghiên cứu · Công nghệ</small></div><div><span>03</span><strong>Nguyễn Ngọc Minh Châu</strong><small>Nghiên cứu · Công nghệ</small></div><div><span>04</span><strong>Trương Minh Ngọc</strong><small>Thiết kế · Truyền thông</small></div><div><span>05</span><strong>Hà Phương Nhi</strong><small>Thiết kế · Truyền thông</small></div></div></section>

      <section className="contact-section" id="contact"><div className="contact-inner"><div className="section-kicker">05 — Đồng hành cùng chúng tôi</div><h2>Một nét mực<br /><em>có thể bắt đầu</em><br />một thay đổi.</h2><a className="button button-coral" href="mailto:greenminds@example.com">Kết nối với Green Minds <span>↗</span></a><p>Đơn vị đồng hành: GreenU · Tháng 8/2026 – Tháng 3/2027</p></div><div className="contact-mark">D<span>·</span>B</div></section>

      <footer><span>© 2026 Green Minds</span><span>Durian Bio-Ink / Đại sứ Gen G</span><a href="#top">Về đầu trang ↑</a></footer>
    </main>
  )
}
