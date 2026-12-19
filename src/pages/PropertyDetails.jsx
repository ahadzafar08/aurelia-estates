gsap.registerPlugin(ScrollTrigger)
import { useRef,useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

import {
    ArrowLeft,
    ArrowUpRight,
    MapPin,
    BedDouble,
    Bath,
    Maximize,
    Check,
    X,
    ChevronLeft,
    ChevronRight
} from 'lucide-react'

import Navbar from '../components/Navbar'
import business from '../config/business';
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Keep this data consistent with your property cards in App.jsx
const properties = [
    {
        id: 'glass-residence',
        name: 'The Glass Residence',
        location: 'Gurugram, Haryana',
        price: '₹4.8 Cr',
        type: 'CONTEMPORARY VILLA',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800',
        bedrooms: 4,
        bathrooms: 5,
        area: '4,200 sq. ft.',
        description: 'A striking contemporary residence where architectural elegance meets modern luxury. Designed with expansive glass walls, open living spaces and seamless indoor-outdoor connections.',
        features: ['Private Swimming Pool', 'Landscaped Garden', 'Smart Home Automation', 'Private Parking', 'Modular Kitchen', '24/7 Security'],
        gallery: [
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
            'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
            'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200'
        ],
    },
    {
        id: 'modern-sanctuary',
        name: 'The Modern Sanctuary',
        location: 'New Delhi',
        price: '₹6.2 Cr',
        type: 'LUXURY RESIDENCE',
        image: 'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1800',
        bedrooms: 5,
        bathrooms: 6,
        area: '5,500 sq. ft.',
        description: 'An exceptional luxury residence combining refined interiors, generous living spaces and timeless architecture in a prestigious location.',
        features: ['Private Terrace', 'Designer Interiors', 'Smart Home Automation', 'Premium Kitchen', 'Private Parking', '24/7 Security'],
        gallery: [
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
            'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
            'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200'
        ],
    },
    {
        id: 'hillside-estate',
        name: 'The Hillside Estate',
        location: 'Lonavala, Maharashtra',
        price: '₹3.5 Cr',
        type: 'PRIVATE ESTATE',
        image: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1800',
        bedrooms: 4,
        bathrooms: 4,
        area: '3,800 sq. ft.',
        description: 'A peaceful private estate surrounded by natural beauty. Enjoy privacy, open spaces and a relaxed lifestyle away from the city.',
        features: ['Mountain Views', 'Private Garden', 'Swimming Pool', 'Outdoor Lounge', 'Private Parking', 'Security'],
        gallery: [
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200',
            'https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1200',
            'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=1200'
        ],
    }
]

export default function PropertyDetails() {
    const { id } = useParams()
    const property = properties.find(item => item.id === id)

    const [activeImage, setActiveImage] = useState(null)
    const [inquiryName, setInquiryName] = useState('')
    const [inquiryPhone, setInquiryPhone] = useState('')
    const [inquiryMessage, setInquiryMessage] = useState('')

    const pageRef = useRef(null)
    const gallery = property?.gallery || [property?.image].filter(Boolean)

    const nextImage = () => {
        setActiveImage(current => (current + 1) % gallery.length)
    }

    const previousImage = () => {
        setActiveImage(current => (current - 1 + gallery.length) % gallery.length)
    }

    // Keyboard navigation useEffect here

    // Single GSAP useEffect here


    useEffect(() => {
        if (!property || !pageRef.current) return;

        const ctx = gsap.context(() => {

            // 1. HERO IMAGE ZOOM - preserve existing effect
            gsap.fromTo(
                '.details-hero img',
                { scale: 1.15 },
                {
                    scale: 1,
                    duration: 1.5,
                    ease: 'power3.out'
                }
            );

            // 2. HERO TEXT - fade up
            gsap.fromTo(
                '.details-hero-overlay > *',
                {
                    y: 40,
                    autoAlpha: 0
                },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 1,
                    stagger: 0.2,
                    delay: 0.3,
                    ease: 'power3.out'
                }
            );

            // 3. GALLERY IMAGES - fade up + stagger
            gsap.fromTo(
                '.gallery-image',
                {
                    y: 60,
                    autoAlpha: 0,
                    scale: 0.95
                },
                {
                    y: 0,
                    autoAlpha: 1,
                    scale: 1,
                    duration: 1,
                    stagger: 0.2,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.property-gallery',
                        start: 'top 80%',
                        once: true
                    }
                }
            );

            // 4. PROPERTY INFORMATION - fade up + stagger
            gsap.fromTo(
                '.details-main > *',
                {
                    y: 50,
                    autoAlpha: 0
                },
                {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.9,
                    stagger: 0.15,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.details-main',
                        start: 'top 80%',
                        once: true
                    }
                }
            );

            // 5. INQUIRY CARD - slide in from right
            gsap.fromTo(
                '.inquiry-card',
                {
                    x: 60,
                    autoAlpha: 0
                },
                {
                    x: 0,
                    autoAlpha: 1,
                    duration: 1,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.inquiry-card',
                        start: 'top 85%',
                        once: true
                    }
                }
            );

        }, pageRef);

        // Refresh after initial layout and image loading
        const refresh = () => ScrollTrigger.refresh();

        const images = pageRef.current.querySelectorAll('img');

        images.forEach(img => {
            if (!img.complete) {
                img.addEventListener('load', refresh);
            }
        });

        const frame = requestAnimationFrame(() => {
            ScrollTrigger.refresh();
        });

        return () => {
            cancelAnimationFrame(frame);

            images.forEach(img => {
                img.removeEventListener('load', refresh);
            });

            ctx.revert();
        };

    }, [property?.id]);


    if (!property) {
        return (
            <main className="property-not-found">
                <h1>Property Not Found</h1>
                <Link to="/">Back to Home</Link>
            </main>
        )
    }

    const pageTitle = `${property.name} | Aurelia Luxury Properties`

    const pageDescription =
        `${property.description} Located in ${property.location}. Explore this exclusive property with Aurelia.`

    const pageUrl = `${business.siteUrl}/property/${property.id}`
    // WhatsApp message here
    const whatsappMessage = encodeURIComponent(
        `Hello ${business.name}, I'm interested in ${property.name}. Please share more details.`
    );

    const whatsappUrl = `https://wa.me/${business.whatsapp}?text=${whatsappMessage}`;
    const handleInquirySubmit = (e) => {
        e.preventDefault()

        const message = `
Hello ${business.name},

I'm interested in ${property.name}.

Name: ${inquiryName}
Phone: ${inquiryPhone}
Property: ${property.name}
Price: ${property.price}

Message: ${inquiryMessage || 'I would like to know more about this property.'}
    `

        const url = `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`

        window.open(url, '_blank', 'noopener,noreferrer')
    }
    return (
        <>
            <Helmet>
                <title>{pageTitle}</title>

                <meta name="description" content={pageDescription} />

                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:image" content={property.image} />
                <meta property="og:url" content={pageUrl} />
                <meta property="og:type" content="website" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={pageTitle} />
                <meta name="twitter:description" content={pageDescription} />
                <meta name="twitter:image" content={property.image} />

                <link rel="canonical" href={pageUrl} />
            </Helmet>
            <Navbar />

            <main className="property-details" ref={pageRef}>
                <Link to="/" className="back-link">
                    <ArrowLeft size={16} /> Back to Properties
                </Link>

                <section className="details-hero">
                    <img src={property.image} alt={property.name}  fetchPriority="high"
                         decoding="async" />
                    <div className="details-hero-overlay">
                        <span>{property.type}</span>
                        <h1>{property.name}</h1>
                        <p><MapPin size={16} /> {property.location}</p>
                    </div>
                </section>
                <section className="property-gallery">
                    <div className="gallery-heading">
                        <span className="eyebrow">A CLOSER LOOK</span>
                        <h2>Explore the Residence</h2>
                    </div>

                    <div className="gallery-grid">
                        {gallery.map((image, index) => (
                            <button
                                className={`gallery-image gallery-image-${index + 1}`}
                                key={image}
                                onClick={() => setActiveImage(index)}
                            >
                                <img
                                    src={image}
                                    alt={`${property.name} - ${index + 1}`}
                                    loading="lazy"
                                    decoding="async"
                                />
                            </button>
                        ))}
                    </div>
                </section>
                <section className="details-content">
                    <div className="details-main">
                        <span className="eyebrow">EXCEPTIONAL LIVING</span>
                        <h2>Designed for a life beyond ordinary.</h2>
                        <p className="property-description">{property.description}</p>

                        <div className="property-specs">
                            <div><BedDouble /><strong>{property.bedrooms}</strong><span>Bedrooms</span></div>
                            <div><Bath /><strong>{property.bathrooms}</strong><span>Bathrooms</span></div>
                            <div><Maximize /><strong>{property.area}</strong><span>Built-up Area</span></div>
                        </div>

                        <div className="amenities-section">
                            <h2>Property Features</h2>
                            <div className="amenities-grid">
                                {property.features.map(feature => (
                                    <div className="amenity" key={feature}>
                                        <Check size={17} />
                                        {feature}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <aside className="inquiry-card">
                        <span>EXCLUSIVE LISTING</span>

                        <h2>{property.price}</h2>
                        <p>{property.name}</p>

                        <div className="inquiry-divider"></div>

                        <h3>Interested in this property?</h3>

                        <p className="inquiry-description">
                            Share your details and our property specialists
                            will help you arrange a private viewing.
                        </p>

                        <form onSubmit={handleInquirySubmit} className="inquiry-form">
                            <label htmlFor="inquiry-name">Full Name</label>
                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={inquiryName}
                                onChange={(e) => setInquiryName(e.target.value)}
                                required
                            />
                            <label htmlFor="inquiry-phone">Phone Number</label>
                            <input
                                type="tel"
                                placeholder="Your phone number"
                                value={inquiryPhone}
                                onChange={(e) => setInquiryPhone(e.target.value)}
                                pattern="[0-9+() -]{7,20}"
                                required
                            />
                            <label htmlFor="inquiry-message">Message (Optional)</label>
                            <textarea
                                placeholder="Your message (optional)"
                                value={inquiryMessage}
                                onChange={(e) => setInquiryMessage(e.target.value)}
                                rows={3}
                            />

                            <button type="submit" className="inquiry-button">
                                Send Inquiry on WhatsApp
                                <ArrowUpRight size={18} />
                            </button>

                        </form>

                        <small>Private enquiries. Personal assistance.</small>
                    </aside>
                </section>
            </main>
            {activeImage !== null && (
                <div
                    className="gallery-lightbox"
                    onClick={() => setActiveImage(null)}
                >
                    <button
                        className="lightbox-close"
                        onClick={() => setActiveImage(null)}
                        aria-label="Close gallery"
                    >
                        <X size={26} />
                    </button>

                    <button
                        className="lightbox-arrow left"
                        onClick={(e) => {
                            e.stopPropagation()
                            previousImage()
                        }}
                        aria-label="Previous image"
                    >
                        <ChevronLeft size={32} />
                    </button>

                    <img
                        src={gallery[activeImage]}
                        alt={property.name}
                        onClick={(e) => e.stopPropagation()}
                    />

                    <button
                        className="lightbox-arrow right"
                        onClick={(e) => {
                            e.stopPropagation()
                            nextImage()
                        }}
                        aria-label="Next image"
                    >
                        <ChevronRight size={32} />
                    </button>

                    <div className="lightbox-counter">
                        {activeImage + 1} / {gallery.length}
                    </div>

                </div>
            )}
        </>
    )
}
