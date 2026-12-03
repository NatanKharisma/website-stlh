import { useState } from 'react'
import TrialDialog from './TrialDialog'
import PageMascot from './PageMascot'

function PageMascotPreview() {
  const [trialOpen, setTrialOpen] = useState(false)

  return (
    <main className="page-mascot-preview">
      <h1>Page mascot · Wizard</h1>
      <p>Arahkan kursor agar Wizard mengikuti gerakmu, lalu klik untuk membuka formulir trial.</p>
      <PageMascot onTrial={() => setTrialOpen(true)} />
      <TrialDialog open={trialOpen} onClose={() => setTrialOpen(false)} />
    </main>
  )
}

export default PageMascotPreview
