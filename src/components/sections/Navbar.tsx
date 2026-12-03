import { ArrowUpRight, Menu, X } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'

type NavbarProps = {
  onTrial: () => void
}

const links = [
  ['Program', '#program'],
  ['Keunggulan', '#keunggulan'],
  ['Galeri', '#galeri'],
  ['Lokasi', '#lokasi'],
  ['FAQ', '#faq'],
]

function Navbar({ onTrial }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <nav className="nav container" aria-label="Navigasi utama">
        <a className="wordmark" href="#top" aria-label="Smart Tree Learning House, ke halaman utama" onClick={closeMenu}>
          <span className="wordmark-main">
            <span className="wordmark-smart">Smart</span>
            <span className="wordmark-tree">Tree</span>
          </span>
          <span className="wordmark-subtitle">Learning House</span>
        </a>
        <button
          className="nav-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-links"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={`nav-links${menuOpen ? ' is-open' : ''}`} id="primary-links">
          {links.map(([label, href]) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <motion.button
            className="button button--orange nav-cta"
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              closeMenu()
              onTrial()
            }}
          >
            Coba kelas gratis <ArrowUpRight size={16} aria-hidden="true" />
          </motion.button>
        </div>
      </nav>
    </header>
  )
}

export default Navbar
