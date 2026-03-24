import './App.css'

function App() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Mesajınız alındı! (Bu bir demo gösterimidir)");
  };

  return (
    <div className="app-container">
      <a href="#main-content" className="skip-link">Ana içeriğe atla</a>

      <header className="main-header">
        <nav aria-label="Ana navigasyon">
          <ul className="nav-list">
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        <section id="hakkimda" className="content-section">
          <h1>Hakan Kuru - Kişisel Portföy</h1>
          <h2>Hakkımda</h2>
          
          <div className="profile-area">
            <figure>
              <img 
                src="/profil.jpg" 
                alt="Hakan Kuru profil fotoğrafı"
                className="profile-img"
              />
              <figcaption>Hakan Kuru</figcaption>
            </figure>
            <p className="bio-text">
              Merhaba! Ben Hakan Kuru. Fırat Üniversitesi'nde 3. sınıf öğrencisiyim. 
              Aynı zamanda Kotlin kullanarak Android uygulamaları geliştiren bir yazılım geliştiriciyim.
            </p>
          </div>

          <h3>Yetenekler</h3>
          <ul className="skills-grid">
            <li>Kotlin</li>
            <li>Java</li>
            <li>Jetpack Compose</li>
            <li>Flutter</li>
            <li>TypeScript</li>
            <li>React</li>
            <li>Git & GitHub</li>
          </ul>
        </section>

        <section id="projeler" className="content-section">
          <h2>Projelerim</h2>
          <div className="projects-container">
            <article className="project-card">
              <h3>Web LAB-1: React Giriş</h3>
              <p>Vite, React ve TypeScript kullanarak geliştirdiğim ilk modern web projem.</p>
              <span className="tech-stack">React, TypeScript, Vite</span>
            </article>

            <article className="project-card">
              <h3>Web LAB-2: Semantik HTML</h3>
              <p>Erişilebilirlik standartlarına uygun, Lighthouse testinden geçmiş portföy sayfası.</p>
              <span className="tech-stack">HTML5, CSS3, ARIA</span>
            </article>
          </div>
        </section>

        <section id="iletisim" className="content-section">
          <h2>İletişim</h2>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-group">
              <label htmlFor="name">Ad Soyad:</label>
              <input type="text" id="name" required minLength={2} />
            </div>
            <div className="form-group">
              <label htmlFor="email">E-posta:</label>
              <input type="email" id="email" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Mesajınız:</label>
              <textarea id="message" rows={4} required minLength={10}></textarea>
            </div>
            <button type="submit" className="submit-btn">Gönder</button>
          </form>
        </section>
      </main>

      <footer className="main-footer">
        <p>&copy; 2026 Hakan Kuru. Tüm hakları saklıdır.</p>
        <a href="https://github.com/hakan-kuru" target="_blank" rel="noopener noreferrer">GitHub Profilim</a>
      </footer>
    </div>
  )
}

export default App