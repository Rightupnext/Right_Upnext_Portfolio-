import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import { motion } from "framer-motion";

const WhatsAppButton = () => {
  const whatsappNumber = "919159260221"; // Replace with your WhatsApp number
  const message = "Hi! I would like to know more about your services.";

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
        bottom-24
        right-6
        max-[767px]:bottom-20
        max-[767px]:right-4
        md:right-8
        z-[9998]
        w-[58px]
        h-[58px]
        md:w-[64px]
        md:h-[64px]
        rounded-full
        bg-[#25D366]
        flex
        items-center
        justify-center
        text-white
        shadow-[0_10px_35px_rgba(37,211,102,0.35)]
        hover:shadow-[0_12px_45px_rgba(37,211,102,0.55)]
        transition-shadow
        duration-300
      "
      animate={{
        y: [0, -8, 0],
      }}
      transition={{
        duration: 1.8,
        repeat: Infinity,
        ease: "easeInOut",
        repeatDelay: 1,
      }}
      whileHover={{
        scale: 1.08,
        y: -4,
      }}
      whileTap={{
        scale: 0.94,
      }}
    >
      <FaWhatsapp className="text-[32px] md:text-[36px]" />

      {/* Soft animated ring */}
      <motion.span
        className="
          absolute
          inset-0
          rounded-full
          border-2
          border-[#25D366]/40
        "
        animate={{
          scale: [1, 1.35, 1],
          opacity: [0.5, 0, 0.5],
        }}
        transition={{
          duration: 2.2,
          repeat: Infinity,
          ease: "easeOut",
        }}
      />
    </motion.a>
  );
};

export default WhatsAppButton;