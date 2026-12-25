export function AmbientCanvas() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div className="ambient-orb-a absolute -left-[12%] -top-[10%] h-[520px] w-[520px] rounded-full sm:h-[680px] sm:w-[680px]" />
      <div className="ambient-orb-b absolute -right-[14%] top-[34%] h-[480px] w-[480px] rounded-full sm:h-[640px] sm:w-[640px]" />
      <div className="ambient-orb-a absolute bottom-[-12%] left-[22%] h-[460px] w-[460px] rounded-full sm:h-[580px] sm:w-[580px]" />
    </div>
  );
}
