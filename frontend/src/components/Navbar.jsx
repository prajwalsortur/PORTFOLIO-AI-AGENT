
import GooeyNav from './GooeyNav'

function Navbar() {
  const items = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#' },
  { label: 'Skills', href: '#' },
  { label: 'Projects', href: '#' },
  { label: 'Experience', href: '#' },
  { label: 'Contact', href: '#' },
  { label: 'CV', href: '#' },
]

  const handleNavigation = (index, item) => {
    if (item.label === 'CV') {
      window.open('/Prajwal_Sortur_CV.pdf', '_blank')
      return
    }

    if (item.label === 'Home') {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
      return
    }

    const section = document.getElementById(item.label.toLowerCase())

    section?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  return (
    <nav className="navbar">
      <div
        className="navbar-logo"
        onClick={() => {
          window.scrollTo({
            top: 0,
            behavior: 'smooth',
          })
        }}
        role="button"
        tabIndex={0}
      >
        PRAJWAL
      </div>

      <GooeyNav
        items={items}
        initialActiveIndex={0}
        theme="dark"
        color="#00AEBB"
        activeTextColor="#031211"
        size="md"
        frame
        particleCount={15}
        spread={56}
        animationTime={600}
        timeVariance={300}
        gooeyness={0.5}
        wobble={0.5}
        hoverEffect
        onChange={handleNavigation}
      />
    </nav>
  )
}

export default Navbar
