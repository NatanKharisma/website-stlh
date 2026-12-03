import { ArrowUpRight, MapPin, MessageCircle } from 'lucide-react'

type FooterProps = {
  onTrial: () => void
}

function Footer({ onTrial }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand">
          <a className="wordmark" href="#top" aria-label="Smart Tree Learning House, kembali ke atas">
            <span className="wordmark-main">
              <span className="wordmark-smart">Smart</span>
              <span className="wordmark-tree">Tree</span>
            </span>
            <span className="wordmark-subtitle">Learning House</span>
          </a>
          <p>
            Belajar Bahasa Mandarin, All Mapel, Drawing and Sempoa
            <br />
            for Kindergarten - Primary
          </p>
          <div className="footer-contact">
            <span>
              <MapPin size={15} aria-hidden="true" /> Jl. Ungaran VI no 207c, Semarang, Indonesia
            </span>
          </div>
          <button className="footer-contact-button" type="button" onClick={onTrial}>
            <MessageCircle size={16} aria-hidden="true" /> Tanya kelas
          </button>
        </div>
        <div className="footer-column">
          <h2>Program kami</h2>
          <a href="#program">Discoverers</a>
          <a href="#program">Adventurers</a>
          <a href="#program">PathFinders</a>
          <a href="#program">Voyagers</a>
          <a href="#program">Navigators</a>
        </div>
        <div className="footer-column">
          <h2>Jelajahi</h2>
          <a href="#keunggulan">Keunggulan</a>
          <a href="#galeri">Galeri</a>
          <a href="#lokasi">Lokasi</a>
          <a href="#faq">FAQ</a>
          <a href="#online">Online</a>
        </div>
        <div className="footer-column">
          <h2>Informasi</h2>
          <button type="button" onClick={onTrial}>
            Kelas percobaan <ArrowUpRight size={14} aria-hidden="true" />
          </button>
          <a href="#faq">Biaya dan jadwal</a>
          <a href="#faq">Kontak tim</a>
          <p className="footer-note">Lengkapi kontak resmi sebelum publikasi.</p>
        </div>
      </div>
      <div className="container photo-credits" data-credits>
        <p>
          Photographs:{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Child_draws_on_tablet_while_sitting_indoors.jpg" target="_blank" rel="noreferrer">
            Shixart1985, CC BY 2.0
          </a>
          ,{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Children_playing_in_the_rice_mill_(edited).jpg" target="_blank" rel="noreferrer">
            Azimronnie, CC BY-SA 4.0
          </a>
          ,{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Child_playing_with_a_kite.jpg" target="_blank" rel="noreferrer">
            Wilfredor, CC0
          </a>
          ,{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Father_%26_Son_Sharing_Music_Skills.jpg" target="_blank" rel="noreferrer">
            K15photos, CC BY-SA 4.0
          </a>
          ,{' '}
          <a href="https://commons.wikimedia.org/wiki/File:Mother_holding_child_while_walking_through_a_field_during_golden_hour_undefined.jpg" target="_blank" rel="noreferrer">
            Shixart1985, CC BY 2.0
          </a>
          , Wikimedia Commons.
        </p>
      </div>
      <div className="footer-bottom">
        <div className="container">
          <span>Smart Tree Learning House</span>
          <span>Belajar dengan rasa ingin tahu.</span>
        </div>
      </div>
    </footer>
  )
}

export default Footer
