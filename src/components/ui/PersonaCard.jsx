import { motion } from "framer-motion";

export default function PersonaCard({ icon: Icon, title, description, delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6 }}
      className="group flex flex-col gap-5 rounded-xl2 border border-line bg-white p-7 shadow-card transition-colors duration-200 hover:border-momentum-300"
    >
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-momentum-50 text-momentum-600 transition-colors duration-200 group-hover:bg-momentum-500 group-hover:text-white">
        <Icon size={22} strokeWidth={1.8} />
      </div>
      <div className="flex flex-col gap-2">
        <h3 className="text-lg font-semibold text-ink">{title}</h3>
        <p className="text-sm leading-relaxed text-ink-soft">{description}</p>
      </div>
    </motion.div>
  );
}
