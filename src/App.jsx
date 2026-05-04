import { useState, useEffect } from 'react'
import './App.css'

const skills = [
  'System Administration', 'Linux / Unix', 'Network Security',
  'Automation & Scripting', 'Docker / Kubernetes', 'Monitoring & Logging',
  'Incident Response', 'Cloud Infrastructure', 'Shell / Python'
]

const projects = [
  {
    title: 'Hệ thống Giám sát Ngân hàng',
    desc: 'Xây dựng dashboard giám sát hệ thống core banking 24/7 với Prometheus & Grafana',
    tags: ['Prometheus', 'Grafana', 'Linux']
  },
  {
    title: 'Tự động hóa Backup',
    desc: 'Script tự động backup database và logs hàng ngày, giảm 90% thao tác thủ công',
    tags: ['Bash', 'Python', 'Cron']
  },
  {
    title: 'Zero-Downtime Deployment',
    desc: 'CI/CD pipeline cho ứng dụng ngân hàng với health check tự động và rollback',
    tags: ['Ansible', 'GitLab CI', 'Nginx']
  }
]

const socials = [
  { label: 'GitHub', href: '#', icon: '⌨️' },
  { label: 'LinkedIn', href: '#', icon: '💼' },
  { label: 'Email', href: 'mailto:lee@example.com', icon: '📧' }
]

function Typewriter({ text, delay = 0 }) {
  const [displayed, setDisplayed] = useState('')
  useEffect(() => {
    const timer = setTimeout(() => {
      let i = 0
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1))
        i++
        if (i >= text.length) clearInterval(interval)
      }, 60)
      return () => clearInterval(interval)
    }, delay)
    return () => clearTimeout(timer)
  }, [text, delay])
  return <span>{displayed}<span className="cursor">|</span></span>
}

function App() {
  const [activeSection, setActiveSection] = useState('home')

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setActiveSection(id)
  }

  return (
    <div className="app">
      <nav className="navbar">
        <span className="nav-logo">LEE<span className="dot">.</span>dev</span>
        <div className="nav-links">
          {['home', 'about', 'skills', 'work', 'contact'].map(s => (
            <button key={s} className={activeSection === s ? 'active' : ''} onClick={() => scrollTo(s)}>
              {s.toUpperCase()}
            </button>
          ))}
        </div>
      </nav>

      <section id="home" className="hero">
        <div className="hero-bg-grid" />
        <div className="hero-content">
          <div className="hero-badge">👋 Xin chào, tôi là</div>
          <h1 className="hero-name">
            <Typewriter text="NGUYỄN VĂN LEE" delay={800} />
          </h1>
          <div className="hero-title">
            <Typewriter text="Senior System Operations — Ngân hàng" delay={2200} />
          </div>
          <p className="hero-desc">
            Hơn 10 năm vận hành hệ thống mission-critical. Tự động hóa. Giám sát. Bảo mật.
            Đam mê công nghệ & giải pháp sáng tạo cho doanh nghiệp.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo('work')}>
              Xem dự án →
            </button>
            <button className="btn-secondary" onClick={() => scrollTo('contact')}>
              Liên hệ
            </button>
          </div>
        </div>
        <div className="hero-avatar">
          <div className="avatar-ring">
            <div className="avatar-inner">L</div>
          </div>
        </div>
      </section>

      <section id="about" className="about">
        <div className="section-label">// VỀ TÔI</div>
        <h2>Kinh nghiệm & Định hướng</h2>
        <div className="about-grid">
          <div className="about-card">
            <div className="card-number">10<span>+</span></div>
            <div className="card-label">Năm kinh nghiệm System Ops</div>
          </div>
          <div className="about-card">
            <div className="card-number">99.9<span>%</span></div>
            <div className="card-label">Uptime hệ thống</div>
          </div>
          <div className="about-card">
            <div className="card-number">50<span>+</span></div>
            <div className="card-label">Server quản lý</div>
          </div>
        </div>
        <p className="about-text">
          Chuyên gia vận hành hệ thống ngân hàng với kinh nghiệm sâu về Linux, networking, và automation.
          Tập trung vào việc giảm thiểu rủi ro, tối ưu hiệu suất, và xây dựng các giải pháp tự động hóa
          giúp đồng nghiệp làm việc hiệu quả hơn. Luôn học hỏi công nghệ mới và áp dụng vào thực tiễn.
        </p>
      </section>

      <section id="skills" className="skills">
        <div className="section-label">// KỸ NĂNG</div>
        <h2>Thế mạnh kỹ thuật</h2>
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div key={skill} className="skill-tag" style={{ animationDelay: `${i * 100}ms` }}>
              {skill}
            </div>
          ))}
        </div>
        <div className="tools-row">
          {['Linux', 'Docker', 'Kubernetes', 'Ansible', 'Prometheus', 'Grafana', 'Python', 'Bash', 'Nginx', 'Git'].map(tool => (
            <span key={tool} className="tool-badge">{tool}</span>
          ))}
        </div>
      </section>

      <section id="work" className="work">
        <div className="section-label">// DỰ ÁN</div>
        <h2>Thành tựu nổi bật</h2>
        <div className="projects-grid">
          {projects.map((p, i) => (
            <div key={i} className="project-card">
              <div className="project-index">0{i + 1}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="project-tags">
                {p.tags.map(t => <span key={t} className="tag">{t}</span>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <div className="section-label">// LIÊN HỆ</div>
        <h2>Kết nối với tôi</h2>
        <p>Sẵn sàng trao đổi về công nghệ, hợp tác hoặc đơn giản là trò chuyện!</p>
        <div className="social-links">
          {socials.map(s => (
            <a key={s.label} href={s.href} className="social-btn" target="_blank" rel="noopener noreferrer">
              <span>{s.icon}</span> {s.label}
            </a>
          ))}
        </div>
        <div className="contact-form">
          <input type="text" placeholder="Tên của bạn" />
          <input type="email" placeholder="Email" />
          <textarea placeholder="Tin nhắn..." rows={4} />
          <button className="btn-primary">Gửi tin nhắn ✉️</button>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Lee — Built with passion & coffee ☕</p>
        <p className="footer-note">Deployed on Vercel · Powered by React ⚡</p>
      </footer>
    </div>
  )
}

export default App