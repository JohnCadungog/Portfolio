export function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 opacity-70 grid-backdrop" />
      <div className="hero-orb absolute -left-24 top-28 h-72 w-72 rounded-full bg-[radial-gradient(circle,var(--color-accent-soft),transparent_68%)] blur-3xl" />
      <div className="hero-orb hero-orb-delay absolute right-[-6rem] top-[28rem] h-80 w-80 rounded-full bg-[radial-gradient(circle,var(--color-accent-violet),transparent_72%)] blur-3xl" />
      <div className="absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,var(--color-bg-overlay),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(0deg,var(--color-bg-overlay),transparent)]" />
    </div>
  );
}
