export default function GridBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-base">
      <div className="absolute inset-0 grid-bg [mask-image:radial-gradient(ellipse_80%_60%_at_50%_10%,black_40%,transparent_100%)]" />
      <div className="absolute -top-40 -left-40 h-[36rem] w-[36rem] rounded-full bg-accent/10 blur-[120px] animate-float-a" />
      <div className="absolute top-1/3 -right-40 h-[32rem] w-[32rem] rounded-full bg-accent-2/20 blur-[130px] animate-float-b" />
      <div className="absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full bg-accent/5 blur-[110px] animate-float-a" />
    </div>
  );
}
