import { Mail, Instagram, Linkedin, Github } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-container">
        <div className="footer-info">
          <p>&copy; {currentYear} Maria dos Remédios Silva.</p>
          <div className="footer-emails" style={{ marginTop: '0.5rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
            <a href="mailto:mariaremediossilvam15@gmail.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Mail size={16} /> mariaremediossilvam15@gmail.com
            </a>
            <a href="mailto:remedios-silva2011@hotmail.com" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}>
              <Mail size={16} /> remedios-silva2011@hotmail.com
            </a>
          </div>
        </div>
        <div className="social-links">
          <a href="https://instagram.com/mspe_rfumes" target="_blank" rel="noreferrer" aria-label="Instagram MS Perfumes" title="Loja MS Perfumes na rede Instagram">
            <Instagram size={20} />
          </a>
          <a href="#" aria-label="LinkedIn" title="Perfil LinkedIn">
            <Linkedin size={20} />
          </a>
          <a href="#" aria-label="GitHub" title="Perfil GitHub">
            <Github size={20} />
          </a>
        </div>
      </div>
    </footer>
  )
}
