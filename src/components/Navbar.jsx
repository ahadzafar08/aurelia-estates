
import { useState, useEffect, useRef } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import gsap from 'gsap'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)
    const mobileMenuRef = useRef(null)

    // Animate mobile navigation
    useEffect(() => {
        const menu = mobileMenuRef.current

        if (!menu) return

        const links = menu.querySelectorAll('.mobile-nav-link')

        if (menuOpen) {
            gsap.fromTo(
                menu,
                { autoAlpha: 0, y: -15 },
                {
                    autoAlpha: 1,
                    y: 0,
                    duration: 0.4,
                    ease: 'power3.out'
                }
            )

            gsap.fromTo(
                links,
                { y: 20, autoAlpha: 0 },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.45,
                    stagger: 0.08,
                    delay: 0.12,
                    ease: 'power2.out'
                }
            )
        } else {
            gsap.to(menu, {
                autoAlpha: 0,
                y: -15,
                duration: 0.25,
                ease: 'power2.in',
                onComplete: () => {
                    gsap.set(menu, { visibility: 'hidden' })
                }
            })
        }
    }, [menuOpen])

    // Lock background scrolling and handle Escape
    useEffect(() => {
        document.body.style.overflow = menuOpen ? 'hidden' : ''

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setMenuOpen(false)
            }
        }

        if (menuOpen) {
            document.addEventListener('keydown', handleEscape)
        }

        return () => {
            document.body.style.overflow = ''
            document.removeEventListener('keydown', handleEscape)
        }
    }, [menuOpen])

    const closeMenu = () => setMenuOpen(false)

    return (
        <nav className="navbar">

            {/* Logo */}
            <a href="/" className="logo" onClick={closeMenu}>
                AURELIA<span>.</span>
            </a>

            {/* Desktop navigation */}
            <div className="nav-links">
                <a href="/#properties">Properties</a>
                <a href="/#about">Our Story</a>
                <a href="/#contact">Contact</a>
            </div>

            <a href="/#contact" className="nav-cta">
                Let's Talk <ArrowUpRight size={16} />
            </a>


            {/* Mobile menu button */}
            <button
                className="mobile-menu"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation"
            >
                {menuOpen ? <X size={25} /> : <Menu size={25} />}
            </button>

            {/* Mobile navigation panel */}
            <div
                ref={mobileMenuRef}
                id="mobile-navigation"
                className="mobile-nav-panel"
                aria-hidden={!menuOpen}
                inert={!menuOpen}
            >
                <div className="mobile-nav-content">

                    <p className="eyebrow">EXPLORE AURELIA</p>

                    <a
                        href="/#properties"
                        className="mobile-nav-link"
                        onClick={closeMenu}
                    >
                        Properties <ArrowUpRight size={20} />
                    </a>

                    <a
                        href="/#about"
                        className="mobile-nav-link"
                        onClick={closeMenu}
                    >
                        Our Story <ArrowUpRight size={20} />
                    </a>

                    <a
                        href="/#contact"
                        className="mobile-nav-link"
                        onClick={closeMenu}
                    >
                        Contact <ArrowUpRight size={20} />
                    </a>

                    <div className="mobile-nav-footer">
                        <span>EXCEPTIONAL HOMES.</span>
                        <span>EXTRAORDINARY LIVING.</span>
                    </div>


                </div>
            </div>

        </nav>
    )
}
