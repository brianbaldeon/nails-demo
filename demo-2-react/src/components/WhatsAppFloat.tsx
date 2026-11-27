import { motion } from "framer-motion";
import { waLink } from "../data/site";
import { WhatsAppIcon } from "./ui";

export default function WhatsAppFloat() {
  return (
    <motion.a
      href={waLink()}
      target="_blank"
      rel="noopener"
      aria-label="Escribinos por WhatsApp"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.1 }}
      className="fixed right-4 bottom-4 z-50 grid size-14 place-items-center rounded-full bg-[#25D366] text-white shadow-lg sm:right-6 sm:bottom-6"
    >
      <WhatsAppIcon className="size-7" />
    </motion.a>
  );
}
