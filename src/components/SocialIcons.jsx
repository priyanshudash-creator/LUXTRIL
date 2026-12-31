import React, { useId } from 'react';

export function InstagramBrandIcon() {
  const rawId = useId();
  const gradId = `ig-${rawId.replace(/:/g, '')}`;
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <radialGradient id={gradId} cx="30%" cy="107%" r="150%">
          <stop offset="0%" stopColor="#fdf497" />
          <stop offset="5%" stopColor="#fdf497" />
          <stop offset="45%" stopColor="#fd5949" />
          <stop offset="60%" stopColor="#d6249f" />
          <stop offset="90%" stopColor="#285aeb" />
        </radialGradient>
      </defs>
      <rect width="24" height="24" fill={`url(#${gradId})`} />
      <rect
        x="4.8"
        y="4.8"
        width="14.4"
        height="14.4"
        rx="4.2"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.9"
      />
      <circle
        cx="12"
        cy="12"
        r="3.3"
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.9"
      />
      <circle cx="16.3" cy="7.7" r="1.1" fill="#ffffff" />
    </svg>
  );
}

export function LinkedInBrandIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" fill="#0a66c2" />
      <path
        fill="#ffffff"
        d="M8.1 18.6H5.2V9.3h2.9v9.3zM6.65 8.05a1.68 1.68 0 1 1 0-3.36 1.68 1.68 0 0 1 0 3.36zm12.25 10.55h-2.88v-4.53c0-1.08-.02-2.47-1.51-2.47-1.51 0-1.74 1.18-1.74 2.39v4.61H9.89V9.3h2.76v1.27h.04c.38-.73 1.32-1.5 2.72-1.5 2.91 0 3.49 1.92 3.49 4.42v5.11z"
      />
    </svg>
  );
}

export function XBrandIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" fill="#050505" />
      <path
        fill="#ffffff"
        d="M16.15 4.8h2.4l-5.24 5.99 6.16 8.15h-4.82l-3.78-4.94-4.32 4.94H4.15l5.6-6.4L3.85 4.8h4.94l3.42 4.52 3.94-4.52zm-.84 12.7h1.33L8.08 6.17H6.65l8.66 11.33z"
      />
    </svg>
  );
}

export function WhatsAppBrandIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" fill="#25d366" />
      <path
        fill="#ffffff"
        d="M12.04 4.3c-4.23 0-7.66 3.4-7.66 7.58 0 1.34.35 2.64 1.02 3.79L4.32 19.7l4.18-1.07a7.7 7.7 0 0 0 3.54.88h.01c4.22 0 7.65-3.4 7.65-7.58 0-2.03-.79-3.93-2.24-5.37a7.62 7.62 0 0 0-5.42-2.26zm0 13.87h-.01a6.33 6.33 0 0 1-3.22-.88l-.23-.14-2.48.64.66-2.4-.15-.25a6.26 6.26 0 0 1-.97-3.36c0-3.47 2.85-6.29 6.36-6.29 1.7 0 3.3.66 4.5 1.85a6.24 6.24 0 0 1 1.86 4.45c0 3.48-2.86 6.28-6.32 6.28zm3.49-4.71c-.19-.1-1.14-.56-1.31-.62-.17-.06-.3-.1-.43.1-.13.19-.49.62-.6.75-.11.13-.22.14-.42.04-.19-.1-.81-.3-1.54-.94-.57-.51-.95-1.13-1.06-1.32-.11-.19-.01-.29.09-.39.09-.09.19-.22.29-.33.1-.11.13-.19.19-.32.06-.13.03-.24-.01-.33-.04-.1-.43-1.03-.59-1.41-.15-.36-.31-.32-.43-.32h-.37c-.13 0-.33.04-.5.24-.17.19-.67.64-.67 1.58s.69 1.83.78 1.96c.1.13 1.35 2.04 3.27 2.85.46.2.82.31 1.1.4.46.14.88.12 1.21.07.37-.05 1.14-.46 1.3-.9.16-.44.16-.83.11-.9-.04-.09-.17-.13-.37-.23z"
      />
    </svg>
  );
}

export function GmailBrandIcon() {
  return (
    <svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true">
      <rect width="24" height="24" fill="#ffffff" />
      <path fill="#4285f4" d="M5.4 17.6h2.7v-6.15L4.3 8.6v7.9c0 .6.5 1.1 1.1 1.1z" />
      <path fill="#34a853" d="M15.9 17.6h2.7c.6 0 1.1-.5 1.1-1.1V8.6l-3.8 2.85v6.15z" />
      <path fill="#fbbc04" d="M15.9 7.25v4.2l3.8-2.85V7.1c0-1.36-1.55-2.14-2.64-1.32L15.9 6.65v.6z" />
      <path fill="#ea4335" d="M8.1 11.45v-4.2L12 10.17l3.9-2.92v4.2L12 14.37l-3.9-2.92z" />
      <path fill="#c5221f" d="M4.3 7.1v1.5l3.8 2.85v-4.2l-1.16-.87C5.85 5.56 4.3 6.34 4.3 7.1z" />
    </svg>
  );
}
