import { motion } from "framer-motion";
import { FaArrowRight, FaDownload } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative isolate flex min-h-screen items-center overflow-hidden bg-[#f7f6f0] px-6 pb-20 pt-28 text-[#173a29] transition-colors duration-300 dark:bg-[#101d16] dark:text-white sm:pt-32 md:pt-24"
    >
      {/* Warm editorial background details */}
      <div className="pointer-events-none absolute -left-28 top-1/4 -z-10 h-72 w-72 rounded-full bg-[#e2aa28]/15 blur-[100px]" />
      <div className="pointer-events-none absolute -right-20 bottom-10 -z-10 h-80 w-80 rounded-full bg-[#1f4431]/10 blur-[110px] dark:bg-[#e2aa28]/10" />
      <div className="pointer-events-none absolute right-[8%] top-28 -z-10 hidden h-24 w-24 opacity-30 md:block" style={{ backgroundImage: "radial-gradient(#b88a26 1.5px, transparent 1.5px)", backgroundSize: "12px 12px" }} />

      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-10 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="order-2 text-center md:order-1 md:text-left"
        >
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d8dfd6] bg-white/80 px-4 py-2 shadow-sm dark:border-white/10 dark:bg-white/[0.06]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#d4a126] opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#b98512]" />
            </span>
            <span className="text-sm font-semibold tracking-wide text-[#315740] dark:text-[#f3cf70]">Software Engineering Student</span>
          </div>

          <p className="mb-3 text-lg font-medium text-[#66766a] dark:text-gray-400">Hello, I'm</p>

          <h1 className="mb-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#173a29] dark:text-white sm:text-5xl lg:text-6xl xl:text-7xl">
            Roysmith
            <span className="mt-1 block text-[#bd8a19] dark:text-[#e9bd51]">Bukamu.</span>
          </h1>

          <h2 className="mb-6 text-lg font-semibold leading-relaxed text-[#315740] dark:text-gray-200 sm:text-xl lg:text-2xl">
            Software Developer
            <span className="text-[#bd8a19]"> · </span>
            AI Enthusiast
            <span className="text-[#bd8a19]"> · </span>
            Problem Solver
          </h2>

          <p className="mx-auto mb-8 max-w-xl text-base leading-8 text-[#66766a] dark:text-gray-400 sm:text-lg md:mx-0">
            I build modern web experiences, explore AI-powered ideas, and turn
            concepts into practical digital solutions. I'm constantly learning,
            experimenting, and sharpening my skills to create technology that
            makes a difference.
          </p>

          <div className="mb-9 flex flex-wrap justify-center gap-3 md:justify-start">
            <span className="rounded-full border border-[#d8dfd6] bg-white px-4 py-2 text-sm font-medium text-[#315740] shadow-sm transition-colors dark:border-white/10 dark:bg-white/[0.04] dark:text-gray-300">Web Development</span>
            <span className="rounded-full border border-[#e2c77e] bg-[#fff4d5] px-4 py-2 text-sm font-medium text-[#755613] shadow-sm transition-colors dark:border-[#8d6b22]/50 dark:bg-[#e2aa28]/10 dark:text-[#f3cf70]">Artificial Intelligence</span>
          </div>

          <div className="flex flex-wrap justify-center gap-4 md:justify-start">
            <a href="#projects" className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#1f4431] px-7 py-3 font-semibold text-white shadow-lg shadow-[#1f4431]/20 transition duration-300 hover:-translate-y-1 hover:bg-[#28583d] hover:shadow-[#1f4431]/30 dark:bg-[#e2aa28] dark:text-[#173a29] dark:hover:bg-[#efc65e]">
              View Projects
              <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
            <a href="/CV.pdf" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full border border-[#b9c5b9] bg-white/70 px-7 py-3 font-semibold text-[#234631] transition duration-300 hover:-translate-y-1 hover:border-[#d4a126] hover:bg-[#fff8e7] dark:border-white/20 dark:bg-white/[0.03] dark:text-gray-200 dark:hover:border-[#e2aa28]/60 dark:hover:bg-[#e2aa28]/10">
              <FaDownload className="text-[#bd8a19] dark:text-[#e9bd51]" />
              View My CV
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.92, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
          className="order-1 flex justify-center md:order-2"
        >
          <div className="relative mx-auto w-full max-w-[260px] sm:max-w-[320px] lg:max-w-[380px]">
            <div className="absolute inset-5 rounded-full bg-[#d9a72d]/25 blur-3xl" />
            <div className="absolute -inset-3 rounded-full border border-[#bd8a19]/35" />
            <div className="absolute -inset-6 rounded-full border border-[#1f4431]/15 dark:border-[#e2aa28]/20" />
            <div className="absolute -right-5 top-10 z-10 hidden rounded-2xl border border-[#e7d39d] bg-white px-4 py-3 text-xs font-bold text-[#315740] shadow-xl shadow-[#173a29]/10 lg:block">
              <span className="mr-2 text-[#bd8a19]">✦</span>Building with purpose
            </div>
            <div className="relative aspect-square rounded-full bg-gradient-to-br from-[#e9c45f] via-[#1f4431] to-[#315740] p-[5px] shadow-[0_22px_65px_rgba(31,68,49,0.22)]">
              <div className="h-full w-full overflow-hidden rounded-full bg-[#f7f6f0] p-2 dark:bg-[#14271b]">
                <img src="/roysmith-bukamu.jpeg" alt="Roysmith Bukamu, Software Engineer" fetchPriority="high" className="h-full w-full rounded-full object-cover object-center transition duration-700 hover:scale-105" />
              </div>
            </div>
            <div className="absolute -bottom-2 -left-8 z-10 hidden rounded-2xl border border-[#e3e8df] bg-white px-4 py-3 text-xs font-bold text-[#315740] shadow-xl shadow-[#173a29]/10 sm:block">
              <span className="mr-2 text-[#bd8a19]">✳</span>Learn · Build · Create
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
