import React from "react";
import style from "./Dashboard.module.css";
import skillsData from "../../data/skillsData.json";

const Dashboard = () => {
  return (
    <div className={style.dashboardContainer}>
      <div className={style.mySkills}>
        <h3 className="text-purple-lightPurple lg:text-3xl text-2xl font-semibold">
          My <span className="text-white lg:text-3xl text-2xl font-thin">Skills</span>
        </h3>
        <p className="text-white lg:text-lg text-base mt-2 mb-6">
          The tools I use every day. I build full-stack web apps with React,
          Laravel and MySQL, and I build AI apps in Python.
        </p>
        <a
          href="/ArfaKhan_Software_Developer_Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className={style.cvBtn}
        >
          Download CV
        </a>
      </div>

      {/* skills in groups, no percentages */}
      <div className={style.skillGroups}>
        {skillsData.map((item) => (
          <div key={item.group} className={style.group}>
            <h4 className={style.groupTitle}>{item.group}</h4>
            <div className={style.chips}>
              {item.skills.map((skill) => (
                <span key={skill} className={style.chip}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
