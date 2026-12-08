export default function FeatureStrip() {
  return (
    <section aria-label="Areas of focus" className="relative isolate overflow-hidden bg-[#1f4431] py-7 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-[0.08]" style={{ backgroundImage: "radial-gradient(#ffffff 1px, transparent 1px)", backgroundSize: "14px 14px" }} />
      <svg aria-hidden="true" className="pointer-events-none absolute -top-px left-0 h-5 w-full text-[#f7f6f0] dark:text-[#101d16]" preserveAspectRatio="none" viewBox="0 0 1440 30" fill="currentColor">
        <path d="M0 0H1440V8C1200 30 1040 0 800 12S360 30 0 8V0Z" />
      </svg>
      <div className="relative mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-7 gap-y-3 px-6 pt-2 text-center sm:gap-x-10">
        <span className="text-[11px] font-bold tracking-[0.18em] text-[#f2d47f] sm:text-xs">WEB DEVELOPMENT</span>
        <span aria-hidden="true" className="text-lg text-[#e2aa28]">✳</span>
        <span className="text-[11px] font-bold tracking-[0.18em] text-white sm:text-xs">SOFTWARE ENGINEERING</span>
        <span aria-hidden="true" className="text-lg text-[#e2aa28]">✳</span>
        <span className="text-[11px] font-bold tracking-[0.18em] text-[#f2d47f] sm:text-xs">AI EXPLORATION</span>
        <span aria-hidden="true" className="text-lg text-[#e2aa28]">✳</span>
        <span className="text-[11px] font-bold tracking-[0.18em] text-white sm:text-xs">PROBLEM SOLVING</span>
      </div>
      <svg aria-hidden="true" className="pointer-events-none absolute -bottom-px left-0 h-4 w-full text-[#f7f6f0] dark:text-[#101d16]" preserveAspectRatio="none" viewBox="0 0 1440 24" fill="currentColor">
        <path d="M0 16C240 0 440 24 720 12S1200 0 1440 16V24H0V16Z" />
      </svg>
    </section>
  );
}
