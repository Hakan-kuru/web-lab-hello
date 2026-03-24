import './App.css'

function App() {

   return (
    <>
      <a href="#main-content" className="skip-link">
        Ana içeriğe atla
      </a>

      <header>
        <nav aria-label="Ana navigasyon">
          <ul>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        <section id="hakkimda">
          <h1>Hakan Kuru- Kişisel Portföy</h1>
          <h2>Hakkımda</h2>
          
          <figure>
            <img 
              src="/profil.jpg"
              alt="Hakan Kuru profil fotoğrafı"
              width="200"
              height="200"
            />
            <figcaption>Hakan Kuru</figcaption>
          </figure>

          <p>
            Merhaba! I'm Hakan Kuru. I'm a third year student at the University of fırat. 
            At the same time, software developer working on developing Android applications.
             I’m currently work on android development with kotlin.
          </p>

          <h3>Languages and Tools</h3>
          <ul>
            <li>Kotlin</li>
            <li>Java</li>
            <li>Jetpack Compose</li>
            <li>Flutter</li>
            <li>TypeScript</li>
            <li>HTML5 & CSS3</li>
            <li>Git & GitHub</li>
          </ul>
        </section>

        <section id="projeler">
          <h2>Projelerim</h2>

          <article>
            <h3>Web LAB-1: React Giriş Projesi</h3>
            <figure>
              <img 
                src="project1.png"
                alt="Web LAB-1 projesi ekran görüntüsü - React ve Vite ile oluşturulmuş kişisel tanıtım sayfası"
                width="400"
                height="250"
              />
              <figcaption>LAB-1 Proje Ekran Görüntüsü</figcaption>
            </figure>
            <p>
              My first modern web project built using Vite, React, and TypeScript.
              I learned Git workflow and the fundamentals of React components.
            </p>
            <p><strong>technologies used:</strong> React, TypeScript, Vite, Git</p>
          </article>
 <article>
            <h3>Web LAB-2: Semantik HTML ve Erişilebilirlik</h3>
            <figure>
              <img 
               src="/project2.png"
                alt="Web LAB-2 projesi ekran görüntüsü - semantik HTML5 ile yapılandırılmış portföy sayfası"
                width="400"
                height="250"
              />
              <figcaption>LAB-2 Proje Ekran Görüntüsü</figcaption>
            </figure>
            <p>
              By implementing semantic HTML5 tags and accessibility standards, 
              I developed a professional portfolio page. It has been validated using the Lighthouse test.
            </p>
            <p><strong>technologies used:</strong> HTML5, CSS3, ARIA, Lighthouse</p>
          </article>
         
        </section>

        <section id="iletisim">
          <h2>İletişim</h2>
          
          <form action="#" method="POST">
            <fieldset>
              <legend>İletişim Formu</legend>

              <div className="form-group">
                <label htmlFor="name">Ad Soyad:</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name"
                  required 
                  minLength={2}
                  aria-describedby="name-error"
                />
                <small id="name-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="email">E-posta:</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email"
                  required
                  aria-describedby="email-error"
                />
                <small id="email-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="subject">Konu:</label>
                <select 
                  id="subject" 
                  name="subject" 
                  required
                  aria-describedby="subject-error"
                >
                  <option value="">-- Seçiniz --</option>
                  <option value="is">İş Teklifi</option>
                  <option value="soru">Soru</option>
                  <option value="oneri">Öneri</option>
                </select>
                <small id="subject-error" className="error-msg" role="alert"></small>
              </div>

              <div className="form-group">
                <label htmlFor="message">Mesajınız:</label>
                <textarea 
                  id="message" 
                  name="message"
                  rows={5} 
                  required 
                  minLength={10}
                  aria-describedby="message-error"
                />
                <small id="message-error" className="error-msg" role="alert"></small>
              </div>

              <button type="submit">Gönder</button>
            </fieldset>
          </form>
        </section>
      </main>

      <footer>
        <p>&copy; 2025 Hakan Kuru. Tüm hakları saklıdır.</p>
        <p>
          <a href="https://github.com/hakan-kuru" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </p>
      </footer>
    </>
  )
}

export default App