"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";

const easeOut = [0.16, 1, 0.3, 1] as const;

export default function Hero() {
  return (
    <section
      id="top"
      className="px-6 md:px-10 pt-20 pb-2"
    >
      <div className="max-w-6xl mx-auto">

        <div className="relative flex items-start justify-between">

          {/* LEFT CONTENT */}

          <div className="max-w-2xl pt-8 z-10">

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, ease: easeOut }}
              className="text-[48px] md:text-[72px] font-semibold tracking-tight leading-[0.95] text-[#111]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {profile.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, delay: .05 }}
              className="mt-4 text-[18px] md:text-[22px] text-[#6E6E73]"
              style={{ fontFamily: "var(--font-display)" }}
            >
              {profile.title}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: .7, delay: .12 }}
              className="mt-10 max-w-lg text-[18px] leading-8 text-[#6E6E73]"
            >
              {profile.tagline}
            </motion.p>

          </div>

          {/* IMAGE */}

          <motion.div
            initial={{ opacity: 0, x: 25 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8, delay: .15 }}
            className="hidden lg:block absolute right-0 top-0"
          >
            <Image
              src="/images/hero.png"
              alt={profile.name}
              width={370}
              height={560}
              priority
              unoptimized
              className="w-[360px] h-auto"
            />
          </motion.div>

        </div>

      </div>
    </section>
  );
}