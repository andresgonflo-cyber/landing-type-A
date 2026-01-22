// npm i framer-motion
"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

const TARGET_AMOUNT = 7395;
const ANIMATION_DURATION_MS = 1100;

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 0.61, 0.36, 1],
    },
  },
};

function useAnimatedAmount(target: number, durationMs: number) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    let frameId: number;
    let startTime: number | null = null;

    const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);

    const frame = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = easeOutCubic(progress);
      const current = target * eased;

      setValue(current);

      if (elapsed < durationMs) {
        frameId = window.requestAnimationFrame(frame);
      }
    };

    frameId = window.requestAnimationFrame(frame);

    return () => window.cancelAnimationFrame(frameId);
  }, [target, durationMs]);

  return value;
}

function AnimatedAmount() {
  const amount = useAnimatedAmount(TARGET_AMOUNT, ANIMATION_DURATION_MS);

  const formatted = amount.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const [whole, fraction] = formatted.split(".");

  return (
    <div
      className="mt-4 inline-flex items-start justify-center text-5xl font-semibold tracking-tight text-emerald-500 sm:text-6xl"
      aria-label={`Total potential grant available up to $${formatted}`}
    >
      <span className="mr-1 text-3xl sm:text-4xl">$</span>
      <span>{whole}</span>
      <span className="ml-1 mt-1 text-base font-semibold text-emerald-500/80 sm:text-lg">
        .
      </span>
      <span className="mt-1 text-base font-medium text-slate-400 sm:text-lg">
        {fraction}
      </span>
    </div>
  );
}

type BadgePillProps = {
  location: string;
};

function BadgePill({ location }: BadgePillProps) {
  return (
    <motion.div
      variants={itemVariants}
      className="inline-flex items-center gap-3 rounded-full bg-white/90 px-4 py-2 text-left text-xs font-medium tracking-[0.18em] text-slate-500 shadow-sm ring-1 ring-slate-200/80 backdrop-blur-sm sm:text-[11px]"
      aria-label={`Residency detected: ${location}`}
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-sky-100 text-sky-500">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="h-4 w-4"
        >
          <path
            fill="currentColor"
            d="M12 2.75c-3.59 0-6.5 2.91-6.5 6.5 0 4.72 5.33 10.45 6.02 11.17.25.27.69.27.94 0 .69-.72 6.04-6.45 6.04-11.17 0-3.59-2.91-6.5-6.5-6.5Zm0 9.13a2.63 2.63 0 1 1 0-5.26 2.63 2.63 0 0 1 0 5.26Z"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
          Residency Detected
        </span>
        <span className="text-[11px] font-semibold tracking-normal text-slate-900">
          {location}
        </span>
      </span>
      <span className="ml-1 flex h-2 w-2 items-center justify-center rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(74,222,128,0.25)]" />
    </motion.div>
  );
}

type ProcessCardProps = {
  step: number;
  title: string;
  subtitle: string;
};

function ProcessCard({ step, title, subtitle }: ProcessCardProps) {
  return (
    <motion.div
      variants={itemVariants}
      className="flex h-full flex-col rounded-2xl bg-white/95 p-4 shadow-sm ring-1 ring-slate-200/90"
    >
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-sky-500 text-xs font-semibold text-white">
          {step}
        </div>
        <div className="flex flex-col">
          <h3 className="text-sm font-semibold text-slate-900">{title}</h3>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
}

type TrustItemProps = {
  variant: "lock" | "shield" | "check";
  primary: string;
  secondary?: string;
};

function TrustItem({ variant, primary, secondary }: TrustItemProps) {
  const icon = (() => {
    switch (variant) {
      case "lock":
        return (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 text-emerald-500"
          >
            <path
              fill="currentColor"
              d="M17 9h-1V7a4 4 0 0 0-8 0v2H7a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7a2 2 0 0 0-2-2Zm-7-2a2 2 0 1 1 4 0v2h-4V7Zm7 11H7v-7h10v7Z"
            />
          </svg>
        );
      case "shield":
        return (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 text-sky-500"
          >
            <path
              fill="currentColor"
              d="M12 3.25 5 6v6.23c0 4.03 2.84 6.9 6.55 8.47.3.12.6.12.9 0C16.16 19.13 19 16.26 19 12.23V6l-7-2.75Z"
            />
          </svg>
        );
      case "check":
      default:
        return (
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            className="h-4 w-4 text-emerald-500"
          >
            <path
              fill="currentColor"
              d="M9.55 16.45 5.8 12.7a.75.75 0 0 1 1.06-1.06l2.69 2.69 7.59-7.59a.75.75 0 1 1 1.06 1.06l-8.12 8.12a.75.75 0 0 1-1.06 0Z"
            />
          </svg>
        );
    }
  })();

  return (
    <div className="flex items-start gap-2 text-left">
      <div className="mt-0.5 rounded-full bg-white/90 p-1.5 shadow-sm ring-1 ring-slate-200/80">
        {icon}
      </div>
      <div className="flex flex-col">
        <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-600">
          {primary}
        </span>
        {secondary ? (
          <span className="mt-0.5 text-[11px] text-slate-500">{secondary}</span>
        ) : null}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-slate-50 font-sans text-slate-900">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,#e5e7eb_1px,transparent_0)] opacity-[0.4] [background-size:40px_40px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(74,222,128,0.20),transparent_55%)]"
      />

      <div className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
        <motion.section
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="w-full max-w-3xl rounded-3xl bg-white/70 px-5 py-8 shadow-[0_18px_60px_rgba(15,23,42,0.08)] ring-1 ring-slate-200/80 backdrop-blur-xl sm:px-8 sm:py-10"
          aria-label="Grant matching experience landing"
        >
          <div className="flex flex-col items-center text-center">
            <BadgePill location="Valle del Cauca Department" />

            <motion.h1
              variants={itemVariants}
              className="mt-6 max-w-xl text-balance text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl md:text-[2.6rem]"
            >
              Looking to earn your degree?
            </motion.h1>

            <motion.p
              variants={itemVariants}
              className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-500"
            >
              Total potential grant available up to
            </motion.p>

            <motion.div variants={itemVariants}>
              <AnimatedAmount />
            </motion.div>

            <motion.div
              variants={itemVariants}
              className="mt-5 w-full max-w-xl rounded-2xl bg-white/95 px-4 py-4 text-left shadow-sm ring-1 ring-slate-200/90"
            >
              <div className="flex items-start gap-3">
                <div className="mt-0.5 h-8 w-0.5 rounded-full bg-gradient-to-b from-sky-400 to-emerald-400" />
                <p className="text-sm text-slate-600">
                  Match with a{" "}
                  <span className="font-semibold text-sky-600">perfect school</span>{" "}
                  then see if you qualify.
                </p>
              </div>
            </motion.div>
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500"
          >
            <div className="h-px flex-1 bg-slate-200" />
            <span>Process Overview</span>
            <div className="h-px flex-1 bg-slate-200" />
          </motion.div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <ProcessCard
              step={1}
              title="Answer"
              subtitle="10 simple questions."
            />
            <ProcessCard
              step={2}
              title="Confirm"
              subtitle="Verify basic details."
            />
            <ProcessCard
              step={3}
              title="Explore"
              subtitle="See your options."
            />
          </div>

          <motion.div
            variants={itemVariants}
            className="mt-9 flex flex-col items-center text-center"
          >
            <motion.button
              type="button"
              whileHover={{ y: -2, boxShadow: "0 18px 45px rgba(22,163,74,0.45)" }}
              whileTap={{ y: 0, scale: 0.98, boxShadow: "0 10px 25px rgba(22,163,74,0.4)" }}
              className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-400 to-lime-400 px-8 py-3.5 text-sm font-semibold uppercase tracking-[0.18em] text-white shadow-[0_18px_40px_rgba(22,163,74,0.5)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-50 sm:w-auto"
              aria-label="Get started now. Takes less than 2 minutes."
            >
              <span>Get Started Now</span>
              <span aria-hidden="true" className="flex h-5 w-5 items-center justify-center rounded-full bg-white/15">
                <svg viewBox="0 0 24 24" className="h-3.5 w-3.5">
                  <path
                    fill="currentColor"
                    d="M8.47 5.47a.75.75 0 0 1 1.06 0l6 6a.75.75 0 0 1 0 1.06l-6 6a.75.75 0 1 1-1.06-1.06L13.94 12 8.47 6.53a.75.75 0 0 1 0-1.06Z"
                  />
                </svg>
              </span>
            </motion.button>

            <p className="mt-2 text-[10px] font-semibold uppercase tracking-[0.28em] text-emerald-700/90">
              Takes less than 2 minutes
            </p>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-8 grid gap-4 text-xs text-slate-600 sm:grid-cols-2"
          >
            <div className="space-y-3">
              <TrustItem
                variant="lock"
                primary="Encrypted & Secure"
                secondary="Bank-level protection on every step."
              />
              <TrustItem
                variant="shield"
                primary="Privacy Protected"
                secondary="Your details are never sold or shared."
              />
            </div>
            <div className="space-y-3">
              <TrustItem
                variant="check"
                primary="No Credit Check"
                secondary="Checking eligibility wont affect your score."
              />
              <TrustItem
                variant="check"
                primary="No Impact to Score"
                secondary="Pre-qualification remains soft on your profile."
              />
            </div>
          </motion.div>
        </motion.section>
      </div>
    </main>
  );
}
