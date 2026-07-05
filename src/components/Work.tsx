"use client";

import { motion } from "framer-motion";
import { projects } from "@/data/profile";

const easeOut = [0.16, 1, 0.3, 1] as const;

const buttonLabels: Record<string, string> = {
  Showreel: "Watch Showreel",
  Promos: "View Promos",
  YouTube: "Visit Channel",
};

export default function Work() {
  return (
    <section id="work" className="px-6 md:px-10 py-24 md:py-32 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="mb-14 md:mb-16"
        >
          <p className="text-[13px] text-[#6E6E73] mb-4 tracking-wide">
            Featured Work
          </p>
          <h2
            className="text-[32px] sm:text-[40px] font-semibold tracking-tight text-[#111111] max-w-xl leading-[1.1]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Cinematic AI production, from concept to final cut.
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {projects.map((project, idx) => {
            const Card = project.href ? motion.a : motion.div;
            const linkProps = project.href
              ? { href: project.href, target: "_blank", rel: "noopener noreferrer" }
              : {};

            return (
              <Card
                key={project.title}
                {...linkProps}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6, ease: easeOut, delay: idx * 0.08 }}
                className="group flex min-h-[260px] flex-col rounded-[18px] bg-white border border-[#EAEAEA] p-7 md:p-8 hover:border-[#111111]/15 hover:-translate-y-0.5 transition-all duration-300 cursor-pointer"
              >
                <div className="flex flex-col flex-1">
                  <h3
                    className="text-[22px] font-medium text-[#111111] tracking-tight"
                    style={{ fontFamily: "var(--font-display)" }}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-4 text-[15px] text-[#6E6E73] leading-relaxed flex-1">
                    {project.description}
                  </p>

                  {project.href ? (
                    <span className="mt-8 inline-flex w-fit items-center justify-center rounded-full bg-[#111111] px-5 py-2.5 text-[14px] font-medium text-white transition-colors duration-200 group-hover:bg-[#2b2b2b]">
                      {buttonLabels[project.title]}
                    </span>
                  ) : (
                    <span
                      className="mt-8 inline-flex w-fit items-center justify-center rounded-full border border-[#EAEAEA] px-5 py-2.5 text-[14px] font-medium text-[#6E6E73]/60 cursor-not-allowed"
                      title="Link coming soon"
                    >
                      {buttonLabels[project.title] ?? "View Project"}
                    </span>
                  )}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
