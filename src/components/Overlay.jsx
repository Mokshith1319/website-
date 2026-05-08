import { motion } from "framer-motion";

const Section = ({ title, description, reverse }) => {
  return (
    <section className={`h-screen flex items-center p-10 md:p-24 ${reverse ? "justify-end text-right" : "justify-start text-left"}`}>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        viewport={{ once: false, margin: "-100px" }}
        className="max-w-md"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-gray-100 to-gray-500">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed">
          {description}
        </p>
      </motion.div>
    </section>
  );
};

const Overlay = () => {
  return (
    <div className="w-full absolute top-0 left-0 pointer-events-none z-10">
      <Section
        title="iPhone Pro"
        description="Titanium. So strong. So light. So Pro. The most advanced camera system we've ever created, paired with an all-new design."
      />

      <Section
        title="iPad Air"
        description="Supercharged by M2. Two sizes. Infinite possibilities. Liquid Retina display brings everything you do to life."
        reverse={true}
      />

      <Section
        title="MacBook Pro"
        description="Mind-blowing. Head-turning. The most advanced Mac ever built. Featuring the breathtaking M3 Max chip."
      />
    </div>
  );
};

export default Overlay;
