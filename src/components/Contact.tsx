"use client";

import { motion } from "framer-motion";
import { FileText, Mail, Phone } from "lucide-react";
import { profile } from "@/data/profile";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-10 py-24 md:py-32 bg-[#FAFAFA]">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: easeOut }}
          className="max-w-xl"
        >
          <p className="text-[13px] text-[#6E6E73] mb-4 tracking-wide">
            Contact
          </p>
          <h2
            className="text-[32px] sm:text-[40px] font-semibold tracking-tight text-[#111111] leading-[1.1]"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Let&rsquo;s create something cinematic.
          </h2>
          <p className="mt-5 text-[16px] text-[#6E6E73] leading-relaxed">
            Open to creative direction, generative video production, and
            collaboration on narrative-driven visual work.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: easeOut, delay: 0.1 }}
          className="mt-12 md:mt-14 grid grid-cols-1 gap-4 md:grid-cols-3 md:gap-6"
        >
          <a
            href={`tel:${profile.phone.replace(/\s+/g, "")}`}
            className="inline-flex items-center justify-center gap-3 rounded-full border border-[#EAEAEA] bg-white px-6 py-3.5 text-[15px] font-medium text-[#111111] transition-all duration-200 hover:border-[#111111]/25 active:scale-[0.98]"
          >
            <Phone size={16} strokeWidth={1.75} />
            {profile.phone}
          </a>

          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center justify-center gap-3 rounded-full border border-[#EAEAEA] bg-white px-6 py-3.5 text-[15px] font-medium text-[#111111] transition-all duration-200 hover:border-[#111111]/25 active:scale-[0.98]"
          >
            <Mail size={16} strokeWidth={1.75} />
            {profile.email}
          </a>

          <a
            href={profile.resumeFile}
            download
            className="inline-flex items-center justify-center gap-3 rounded-full bg-[#111111] px-6 py-3.5 text-[15px] font-medium text-white transition-all duration-200 hover:bg-[#2b2b2b] active:scale-[0.98]"
          >
            <FileText size={16} strokeWidth={1.75} />
            Download CV
          </a>
        </motion.div>
      </div>
    </section>
  );
}
