/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useReducedMotion } from 'motion/react';

export default function App() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <main
      dir="rtl"
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-black px-6 py-12 text-white"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(255,255,255,0.06)_0%,rgba(0,0,0,0)_58%)]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 border border-white/[0.06] sm:inset-10"
      />

      <motion.section
        initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 flex max-w-2xl flex-col items-center text-center"
      >
        <div
          aria-hidden="true"
          className="mb-8 h-px w-12 bg-gradient-to-r from-transparent via-white/40 to-transparent"
        />

        <h1 className="font-display text-balance text-6xl font-bold tracking-normal text-white sm:text-7xl md:text-8xl">
          قريباً
        </h1>

        <p className="mt-6 max-w-md text-base leading-relaxed text-neutral-400 sm:text-lg">
          نعمل على تجهيز شيء جديد ومميز. ترقبوا الإطلاق قريباً.
        </p>

        <div
          aria-hidden="true"
          className="mt-8 h-px w-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
      </motion.section>
    </main>
  );
}
