
import { useEffect } from 'react'
import gsap from 'gsap'
import SpecularButton from '../component/SpecularButton'

function Hero() {
  useEffect(() => {
    const timeline = gsap.timeline()

    // All letters fall vertically from above and bounce into position
    const animateLetters = (selector) => {
      timeline.fromTo(
        selector,
        {
          y: -window.innerHeight,
          opacity: 0,
        },
        {
          y: 0,
          opacity: 1,
          duration: 1.1,
          stagger: {
          each: 0.045,
          from: 'random',
},
          ease: 'bounce.out',
        }
      )
    }

    // Animation sequence
    animateLetters('.hero-greeting .hero-letter')
    animateLetters('.hero-title .hero-letter')
// Buttons appear after all letters settle
    timeline.fromTo(
      '.hero-buttons',
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
      }
    )

    // Existing background animation
    const backgroundAnimation = gsap.to('.hero-background', {
      scale: 1.08,
      duration: 8,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })

    return () => {
      timeline.kill()
      backgroundAnimation.kill()
    }
  }, [])

  const renderLetters = (text) =>
    Array.from(text).map((letter, index) => (
      <span
        key={index}
        className={letter === ' ' ? 'hero-letter hero-space' : 'hero-letter'}
        aria-hidden="true"
      >
        {letter === ' ' ? '\u00A0' : letter}
      </span>
    ))

  const subtitle =
    'AI/ML Engineer | Data Science | Generative AI & LLM Applications'

  return (
    <section className="hero">
      <div className="hero-background" />
      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="hero-greeting" aria-label="WELCOME!">
          {renderLetters('WELCOME!')}
        </p>

        <h1 className="hero-title" aria-label="PRAJWAL SORTUR">
          {renderLetters('PRAJWAL SORTUR')}
        </h1>

        <h2 className="hero-subtitle">
        {subtitle}
        </h2>

        <div className="hero-buttons">
  <SpecularButton
    className="hero-action-button"
    size="md"
    radius={16}
    tint="#ffffff"
    tintOpacity={0.04}
    textColor="#f5f5f5"
    lineColor="#e5e7eb"
    baseColor="#52565b"
    intensity={1}
    idleIntensity={0.35}
    shineSize={10}
      shineFade={34}
      proximity={250}
    onClick={() =>
      document.getElementById('projects')?.scrollIntoView({
        behavior: 'smooth',
      })
    }
  >
    Explore My Work
  </SpecularButton>

  <SpecularButton
    className="hero-action-button"
    size="md"
    radius={16}
    tint="#ffffff"
    tintOpacity={0.04}
    textColor="#f5f5f5"
    lineColor="#e5e7eb"
    baseColor="#52565b"
    intensity={1}
    idleIntensity={0.35}
    shineSize={10}
      shineFade={34}
      proximity={250}
    onClick={() => window.open('/Prajwal_Sortur_CV.pdf', '_blank')}
  >
    View CV
  </SpecularButton>
</div>
      </div>
    </section>
  )
}

export default Hero






