import { ArrowUpRight, MapPin } from 'lucide-react'

const branches = [
  {
    city: 'Semarang',
    address: 'Jl. Ungaran VI no 207c, Semarang, Indonesia',
  },
]

function LocationsSection() {
  return (
    <section className="locations-section section-pad" id="lokasi" aria-labelledby="locations-title">
      <div className="container">
        <div className="section-heading section-heading--center">
          <span className="locations-pill">Cabang Smart Tree</span>
          <h2 id="locations-title">Lokasi Kami</h2>
          <p>Kunjungi kami di Semarang, siap jadi tempat belajar seru untuk anak Anda.</p>
        </div>
        <div className="branch-grid">
          {branches.map(({ city, address }) => (
            <a
              className="branch-card"
              key={city}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Buka ${city} di Google Maps`}
            >
              <span className="branch-icon">
                <MapPin size={22} aria-hidden="true" />
              </span>
              <div className="branch-copy">
                <h3>{city}</h3>
                <p>{address}</p>
              </div>
              <span className="branch-arrow" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LocationsSection
