"use client";

import { motion } from "framer-motion";
import { skills, software } from "@/data/profile";

const easeOut = [0.16, 1, 0.3, 1] as const;

function ChipRow({
  label,
  items,
  delayBase,
}: {
  label: string;
  items: string[];
  delayBase: number;
}) {
  return (
    <div>
      <p className="text-[13px] text-[#6E6E73] mb-5 tracking-wide">{label}</p>
      <div className="flex flex-wrap gap-2.5">
        {items.map((item, idx) => (
          <motion.span
            key={item}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{
              duration: 0.5,
              ease: easeOut,
              delay: delayBase + idx * 0.025,
            }}
            className="px-4 py-2 rounded-full border border-[#EAEAEA] text-[13.5px] text-[#111111] hover:border-[#111111]/25 hover:bg-[#FAFAFA] transition-colors duration-200"
          >
            {item}
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export default function Skills() {
  return (
    <section id="skills" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="text-[13px] text-[#6E6E73] mb-4 tracking-wide"
        >
          Skills &amp; Tools
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.05 }}
          className="text-[32px] sm:text-[40px] font-semibold tracking-tight text-[#111111] max-w-xl leading-[1.1] mb-14 md:mb-16"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Craft and the tools behind it.
        </motion.h2>

        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-0">
          <div className="md:pr-12 lg:pr-16">
            <ChipRow label="Creative Skills" items={skills} delayBase={0.05} />
          </div>
          <div className="border-t border-[#EAEAEA] pt-12 md:border-t-0 md:border-l md:pt-0 md:pl-12 lg:pl-16">
            <ChipRow label="Software & Tools" items={software} delayBase={0.1} />
          </div>
        </div>
      </div>
    </section>
  );
}
