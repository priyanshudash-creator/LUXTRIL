import React from 'react';
import { ArrowUpRight, Clock, Heart, MapPin, Star } from 'lucide-react';
import Tilt3D from './Tilt3D';
import { useBooking } from '../context/BookingContext';

export default function SalonCard({ salon }) {
  const { openBooking, favourites, toggleFavourite } = useBooking();
  const isSaved = favourites.includes(salon.id);

  return (
    <Tilt3D className="salon-tilt-wrap" maxTilt={6.5} perspective={1050}>
      <article className="salon-poster-card">
        <img
          src={salon.image}
          alt={`${salon.name} in ${salon.area}`}
          loading="lazy"
          className="salon-poster-img"
        />
        <div className="salon-poster-scrim" aria-hidden="true" />

        <div className="salon-poster-top tilt-layer-mid">
          <span className="salon-poster-status">
            <span className="live-beacon" aria-hidden="true">
              <span className="live-beacon-ring" />
              <span className="live-beacon-core" />
            </span>
            {salon.status}
          </span>

          <button
            type="button"
            className={`salon-heart-btn${isSaved ? ' saved' : ''}`}
            onClick={() => toggleFavourite(salon.id)}
            aria-label={
              isSaved
                ? `Remove ${salon.name} from favourites`
                : `Save ${salon.name} to favourites`
            }
            aria-pressed={isSaved}
          >
            <Heart size={16} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="salon-poster-content tilt-layer-front">
          <div className="salon-poster-eyebrow">
            <span className="salon-poster-area">
              <MapPin size={13} aria-hidden="true" />
              {salon.area} · {salon.distance}
            </span>
            <span
              className="salon-poster-rating"
              aria-label={`Rated ${salon.rating} out of 5 from ${salon.reviews} reviews`}
            >
              <Star size={12} fill="currentColor" aria-hidden="true" />
              {salon.rating}
            </span>
          </div>

          <h3 className="salon-poster-title">{salon.name}</h3>

          {salon.tags?.length > 0 && (
            <div className="salon-poster-tags">
              {salon.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          )}

          <div className="salon-poster-meta">
            <div className="salon-poster-price">
              <small>Starts at</small>
              <strong>{salon.price}</strong>
            </div>
            <span className="salon-poster-next">
              <Clock size={13} aria-hidden="true" />
              Next · {salon.next}
            </span>
          </div>

          <button
            type="button"
            className="salon-card-btn"
            onClick={() => openBooking(salon)}
          >
            View salon &amp; book <ArrowUpRight size={15} aria-hidden="true" />
          </button>
        </div>
      </article>
    </Tilt3D>
  );
}
