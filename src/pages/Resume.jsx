import { useEffect } from 'react'

// Match public/_redirects; this fallback also works in Vite's local preview.
const resumeUrl = '/Jason_Gallagher-Resume_27.pdf'

export default function Resume() {
  useEffect(() => {
    window.location.replace(resumeUrl)
  }, [])

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <a href={resumeUrl} className="text-link">Open Jason Gallagher's résumé</a>
    </main>
  )
}
