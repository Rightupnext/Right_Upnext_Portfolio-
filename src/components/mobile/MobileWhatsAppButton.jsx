import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';

export default function MobileWhatsAppButton() {
  const whatsappNumber = '919159260221';
  const message = 'Hi! I would like to know more about your services.';

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="
        fixed
        bottom-5
        right-5
        max-[767px]:bottom-4
        max-[767px]:right-4
        z-50
        w-12
        h-12
        rounded-full
        bg-[#25D366]
        flex
        items-center
        justify-center
        text-white
        shadow-[0_8px_30px_rgba(37,211,102,0.4)]
        active:scale-95
        transition-transform
      "
      animate={{
        y: [0, -6, 0],
      }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
        ease: 'easeInOut',
        repeatDelay: 1,
      }}
    >
      <FaWhatsapp className="text-3xl" />

      {/* Soft animated pulsing ring */}
      <motion.span
        className="
          absolute
          inset-0
          rounded-full
          border-2
          border-[#25D366]/50
        "
        animate={{
          scale: [1, 1.35, 1],
          opacity: [0.6, 0, 0.6],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: 'easeOut',
        }}
      />
    </motion.a>
  );
}
