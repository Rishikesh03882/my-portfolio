import React from "react";
import { motion } from "framer-motion";

const CONTACT = {
  address: "Pimpalgoan Baswant, Nashik-422209, Maharashtra",
  phoneNo: "+91 7559219366",
  email: "rushisuryawanshi146@gmail.com",
};

const ContactInfo = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="p-6 text-center"
    >
      {/* Headline */}
      <motion.h2
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="text-3xl font-bold text-white-800 mb-4"
      >
       Get In Touch
      </motion.h2>

      {/* Address */}
      <motion.p whileHover={{ scale: 1.05 }} className="mb-3 text-lg font-semibold text-gray-700">
        📍 {CONTACT.address}
      </motion.p>

      {/* Phone */}
      <motion.p whileHover={{ scale: 1.1 }} className="mb-3">
        📞{" "}
        <a
          href={`tel:${CONTACT.phoneNo}`}
          className="text-blue-600 hover:underline"
          style={{ cursor: "pointer" }}
        >
          {CONTACT.phoneNo}
        </a>
      </motion.p>

      {/* Email */}
      <motion.p whileHover={{ scale: 1.1 }}>
        ✉️{" "}
        <a
          href={`mailto:${CONTACT.email}`}
          className="text-blue-600 hover:underline"
          style={{ cursor: "pointer" }}
        >
          {CONTACT.email}
        </a>
      </motion.p>
    </motion.div>
  );
};

export default ContactInfo;
