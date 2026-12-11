import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import style from "../Hero/Hero.module.css";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};
const itemVariants = {
  hidden: { opacity: 0, y: 50 }, // Starts slightly down and invisible
  visible: { opacity: 1, y: 0 }, // Animates upwards and becomes visible
};

// numbers from my LinkedIn
const stats = [
  { number: "6+", label: "Years Experience" },
  { number: "5", label: "Companies" },
  { number: "20+", label: "Features Delivered" },
];

const Hero = () => {
  return (
    <div className={style.hero}>
      <motion.div
        className={style.heroText}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.p className={style.eyebrow} variants={itemVariants}>
          Software Developer &amp; AI Builder
        </motion.p>

        <motion.h1 className={style.name} variants={itemVariants}>
          <span className={style.hi}>Hi,</span> I'm Arfa Khan
        </motion.h1>

        <motion.p className={style.intro} variants={itemVariants}>
          I build web apps from clean interfaces to the APIs and databases
          behind them. Today I also build AI apps in Python: LLM agents, RAG,
          and workflows on local models.
        </motion.p>

        <motion.div className={style.buttons} variants={itemVariants}>
          <Link to="/projects" className={style.primaryBtn}>
            View Projects
          </Link>
          <Link to="/contact" className={style.secondaryBtn}>
            Get In Touch
          </Link>
        </motion.div>

        <motion.div className={style.stats} variants={itemVariants}>
          {stats.map((stat) => (
            <div key={stat.label} className={style.stat}>
              <span className={style.statNumber}>{stat.number}</span>
              <span className={style.statLabel}>{stat.label}</span>
            </div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        className={style.heroImg}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <img src="./images/arfa-khan.jpg" alt="Arfa Khan" />
      </motion.div>
    </div>
  );
};

export default Hero;
