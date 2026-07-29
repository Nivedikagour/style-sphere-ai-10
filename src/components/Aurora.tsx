/** Ambient animated background: soft gradient blobs + grain. Never an empty page. */
export function Aurora() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[38rem] w-[38rem] rounded-full bg-lilac/40 blur-[110px] animate-blob" />
      <div
        className="absolute -right-32 top-20 h-[32rem] w-[32rem] rounded-full bg-mint/40 blur-[120px] animate-blob"
        style={{ animationDelay: "-7s" }}
      />
      <div
        className="absolute bottom-[-14rem] left-1/3 h-[34rem] w-[34rem] rounded-full bg-peach/40 blur-[120px] animate-blob"
        style={{ animationDelay: "-13s" }}
      />
      <div className="absolute inset-0 bg-background/20" />
    </div>
  );
}
