"use client";

import { motion } from "framer-motion";
import { about, experience } from "@/data/profile";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 pt-8 pb-24 md:pt-10 md:pb-32">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="max-w-2xl"
        >
          <p className="text-[13px] text-[#6E6E73] mb-4 tracking-wide">
            About
          </p>
          <p
            className="text-[21px] sm:text-[25px] md:text-[28px] leading-[1.45] text-[#111111] font-normal"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {about.paragraph}
          </p>
        </motion.div>

        {/* Experience timeline */}
        <div id="experience" className="mt-20 md:mt-24 scroll-mt-24">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: easeOut }}
            className="text-[13px] text-[#6E6E73] mb-10 tracking-wide"
          >
            Experience
          </motion.p>

          <div className="flex flex-col">
            {experience.map((item, idx) => (
              <motion.div
                key={item.company}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: easeOut, delay: idx * 0.06 }}
                className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-2 md:gap-10 py-8 border-t border-[#EAEAEA] first:border-t-0 md:first:border-t"
              >
                <div className="text-[13px] text-[#6E6E73]">{item.period}</div>
                <div>
                  <h3
                    className="text-[18px] font-medium text-[#111111]"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {item.role}
                  </h3>
                  <p className="text-[15px] text-[#6E6E73] mt-1">
                    {item.company}
                  </p>
                  <ul className="mt-4 space-y-2">
                    {item.points.map((point) => (
                      <li
                        key={point}
                        className="text-[14px] text-[#111111]/80 leading-relaxed flex gap-2.5"
                      >
                        <span className="text-[#6E6E73] mt-[7px] w-1 h-1 rounded-full bg-[#6E6E73] shrink-0" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
