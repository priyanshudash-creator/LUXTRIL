import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { SALONS } from '../data/luxtrilData';

const BookingContext = createContext(null);
const FAV_KEY = 'luxtril_favourites';

export function BookingProvider({ children }) {
  const [bookingSalon, setBookingSalon] = useState(null);
  const [selectedService, setSelectedService] = useState('Classic Haircut');
  const [selectedBarber, setSelectedBarber] = useState('Any available barber');
  const [selectedSlot, setSelectedSlot] = useState('10:30 AM');
  const [confirmed, setConfirmed] = useState(false);
  const [toast, setToast] = useState('');
  const [favourites, setFavourites] = useState(() => {
    try {
      const saved = window.localStorage.getItem(FAV_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(FAV_KEY, JSON.stringify(favourites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favourites]);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const id = window.setTimeout(() => setToast(''), 2800);
    return () => window.clearTimeout(id);
  }, [toast]);

  const openBooking = useCallback((salon = SALONS[0], serviceName) => {
    setBookingSalon(salon || SALONS[0]);
    if (serviceName) setSelectedService(serviceName);
    setSelectedSlot('10:30 AM');
    setConfirmed(false);
  }, []);

  const closeBooking = useCallback(() => {
    setBookingSalon(null);
    setConfirmed(false);
  }, []);

  const toggleFavourite = useCallback(
    (salonId) => {
      setFavourites((prev) => {
        const exists = prev.includes(salonId);
        const next = exists ? prev.filter((id) => id !== salonId) : [...prev, salonId];
        showToast(
          exists ? 'Salon removed from your favourites' : 'Salon saved to your favourites'
        );
        return next;
      });
    },
    [showToast]
  );

  return (
    <BookingContext.Provider
      value={{
        bookingSalon,
        selectedService,
        setSelectedService,
        selectedBarber,
        setSelectedBarber,
        selectedSlot,
        setSelectedSlot,
        confirmed,
        setConfirmed,
        openBooking,
        closeBooking,
        favourites,
        toggleFavourite,
        toast,
        showToast,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error('useBooking must be used within BookingProvider');
  return ctx;
}
