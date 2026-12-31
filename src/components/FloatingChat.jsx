import React from 'react';
import WhatsAppIcon from './WhatsAppIcon';
import { BRAND } from '../data/luxtrilData';

export default function FloatingChat() {
  return (
    <a
      href={BRAND.contacts.whatsappChatUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="floating-chat"
      aria-label="Chat with LUXTRIL on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="floating-wa-orb-wrap" aria-hidden="true">
        <span className="floating-wa-ripple" />
        <span className="floating-wa-bezel" />
        <span className="floating-wa-orb">
          <WhatsAppIcon size={24} />
        </span>
      </span>
    </a>
  );
}
