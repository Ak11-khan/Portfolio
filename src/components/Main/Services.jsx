import React from "react";
import service from "../../data/service.json";
import style from "./Services.module.css";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCode,
  faRobot,
  faPlug,
  faDatabase,
  faChartLine,
  faVial,
} from "@fortawesome/free-solid-svg-icons";

// FontAwesome icon mapping
const iconMapping = {
  faCode,
  faRobot,
  faPlug,
  faDatabase,
  faChartLine,
  faVial,
};

// cards come in one by one
const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  show: (i) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1 } }),
};

const Services = () => {
  return (
    <div id="service" className="mb-6">
      <motion.div className={style.serviceContainer}>
        <h1 className="lg:text-xl text-base text-white mb-4 tracking-wide capitalize">
          Expertise in Transforming Ideas into Reality
        </h1>
        <p className="text-purple-lightPurple lg:text-3xl text-2xl font-semibold">
          My{" "}
          <span className="text-white lg:text-3xl text-2xl font-thin">Expertise</span>
        </p>
      </motion.div>

      {/* all cards show at once, no scroller */}
      <div className={style.cardsGrid}>
        {service.map((item, index) => (
          <motion.div
            key={item.title}
            className={style.cardDiv}
            custom={index}
            variants={cardVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
          >
            <div className={style.iconRound}>
              <FontAwesomeIcon
                icon={iconMapping[item.icon]}
                size="2x"
                style={{ color: "#777DCC" }}
              />
            </div>
            <h3 className={style.cardTitle}>{item.title}</h3>
            <p className={style.paragraph}>{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Services;
