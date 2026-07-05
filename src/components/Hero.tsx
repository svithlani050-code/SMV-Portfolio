"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="relative pt-28 pb-8 md:pt-36 md:pb-10 px-6 md:px-10"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12 items-center">

          {/* Left Content */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: easeOut }}
              className="text-[13px] text-[#6E6E73] mb-5 tracking-wide"
            >
              {profile.location}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.05 }}
              className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6 md:gap-8"
            >
              <h1
                className="text-[44px] leading-[1.04] sm:text-[56px] md:text-[64px] font-semibold tracking-tight text-[#111111]"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {profile.name}
              </h1>

              <p
                className="text-[15px] sm:text-[17px] md:text-[18px] font-medium text-[#6E6E73] leading-tight"
                style={{ fontFamily: "var(--font-display)" }}
              >
                {profile.title}
              </p>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: easeOut, delay: 0.18 }}
              className="mt-5 text-[17px] sm:text-[19px] text-[#6E6E73] max-w-xl leading-relaxed"
            >
              {profile.tagline}
            </motion.p>
          </div>

          {/* Right Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: easeOut, delay: 0.15 }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-[300px] h-[420px] md:w-[340px] md:h-[480px]">
              <Image
                src="/images/hero.png"
                alt={profile.name}
                width={340}
                height={480}
                unoptimized
                priority
                className="object-contain object-bottom"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}