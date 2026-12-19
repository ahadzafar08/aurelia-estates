
import { X, MapPin, ArrowUpRight } from 'lucide-react'

export default function PropertyModal({ property, onClose }) {
    if (!property) return null

    const whatsappMessage = encodeURIComponent(
        `Hello, I'm interested in ${property.name}. Please share more details.`
    )

    const imageUrl = `https://images.unsplash.com/${property.image}?auto=format&fit=crop&w=1200&q=85`

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <div
                className="property-modal"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    className="modal-close"
                    onClick={onClose}
                    aria-label="Close property details"
                >
                    <X />
                </button>

                <img
                    src={imageUrl}
                    alt={property.name}
                />

                <div className="modal-content">
                    <p className="eyebrow">{property.type}</p>

                    <h2>{property.name}</h2>

                    <p className="modal-location">
                        <MapPin size={15} /> {property.location}
                    </p>

                    <h3>{property.price}</h3>

                    <p>
                        Discover an exceptional property designed for
                        contemporary luxury living. Contact our team
                        to arrange a private viewing.
                    </p>

                    <a
                        className="hero-button"
                        href={`https://wa.me/?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noreferrer"
                    >
                        Enquire on WhatsApp <ArrowUpRight size={18} />
                    </a>
                </div>
            </div>
        </div>
    )
}
