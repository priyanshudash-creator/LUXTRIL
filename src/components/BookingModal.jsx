import React, { useEffect } from 'react';
import { ArrowRight, CheckCircle2, MapPin, X } from 'lucide-react';
import { ALL_SERVICES_FLAT, BARBERS, TIME_SLOTS } from '../data/luxtrilData';
import { useBooking } from '../context/BookingContext';
import GoldSelect from './GoldSelect';

export default function BookingModal() {
  const {
    bookingSalon,
    selectedService,
    setSelectedService,
    selectedBarber,
    setSelectedBarber,
    selectedSlot,
    setSelectedSlot,
    confirmed,
    setConfirmed,
    closeBooking,
  } = useBooking();

  useEffect(() => {
    if (!bookingSalon) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeBooking();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingSalon, closeBooking]);

  if (!bookingSalon) return null;

  const activeServiceObj = ALL_SERVICES_FLAT.find((s) => s.name === selectedService);

  return (
    <div
      className="modal-backdrop"
      onClick={closeBooking}
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="booking-modal" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={closeBooking}
          aria-label="Close booking dialog"
        >
          <X size={18} />
        </button>

        {!confirmed ? (
          <>
            <span className="eyebrow">Your next appointment</span>
            <h2
              id="booking-modal-title"
              className="display-md"
              style={{ marginTop: 14, marginBottom: 8 }}
            >
              Book your <em>chair.</em>
            </h2>
            <p className="modal-salon-meta">
              <MapPin size={15} aria-hidden="true" />
              {bookingSalon.name} · {bookingSalon.area}
            </p>

            <div className="lux-form">
              <div className="lux-field">
                <label htmlFor="modal-service">Choose a service</label>
                <GoldSelect
                  id="modal-service"
                  value={selectedService}
                  onChange={setSelectedService}
                  options={ALL_SERVICES_FLAT.map((svc) => ({
                    value: svc.name,
                    label: `${svc.name} (${svc.price})`,
                  }))}
                />
              </div>

              <div className="lux-field">
                <label htmlFor="modal-barber">Choose your barber</label>
                <GoldSelect
                  id="modal-barber"
                  value={selectedBarber}
                  onChange={setSelectedBarber}
                  options={BARBERS}
                />
              </div>

              <div className="lux-field">
                <label>Available appointment slots</label>
                <div className="slot-grid">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      type="button"
                      key={slot}
                      aria-pressed={selectedSlot === slot}
                      className={`slot-btn${selectedSlot === slot ? ' selected' : ''}`}
                      onClick={() => setSelectedSlot(slot)}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>

              <div className="modal-summary">
                <span>Estimated service price</span>
                <strong>{activeServiceObj ? activeServiceObj.price : 'From ₹199'}</strong>
              </div>

              <button
                type="button"
                className="btn btn-gold"
                style={{ width: '100%' }}
                onClick={() => setConfirmed(true)}
              >
                Continue booking <ArrowRight size={16} aria-hidden="true" />
              </button>
            </div>

            <small className="modal-disclaimer">
              Demo interaction only. No real appointment is created or payment collected.
            </small>
          </>
        ) : (
          <div className="modal-confirmed">
            <CheckCircle2 size={48} aria-hidden="true" />
            <span className="eyebrow" style={{ display: 'inline-flex', marginBottom: 14 }}>
              Demo booking preview
            </span>
            <h2 className="display-md">
              You&apos;re one step closer to <em>fresh.</em>
            </h2>
            <p className="modal-confirmed-detail">
              {selectedService} at {bookingSalon.name}
            </p>
            <strong className="modal-confirmed-slot">
              {selectedSlot} · {bookingSalon.area} · {selectedBarber}
            </strong>
            <button type="button" className="btn btn-gold" onClick={closeBooking}>
              Done <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
