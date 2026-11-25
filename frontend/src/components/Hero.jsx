
import { useEffect } from 'react'
import gsap from 'gsap'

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
    timeline.fromTo(
  '.hero-subtitle-word',
  {
    y: -window.innerHeight,
    opacity: 0,
  },
  {
    y: 0,
    opacity: 1,
    duration: 1.1,
    stagger: {
      each: 0.25,
      from: 'random',
    },
    ease: 'bounce.out',
  }
)
    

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
        {subtitle.split(' ').map((word, index) => (
        <span className="hero-subtitle-word" key={index}>
        {word}{' '}
        </span>
        ))}
        </h2>

        <div className="hero-buttons">
          <button
            onClick={() =>
              document.getElementById('projects')?.scrollIntoView({
                behavior: 'smooth',
              })
            }
          >
            Explore My Work
          </button>

          <button
            onClick={() => window.open('/Prajwal_Sortur_CV.pdf', '_blank')}
          >
            View CV
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero
