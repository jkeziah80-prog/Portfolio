export function Backdrop() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0">
      <div className="grid-fade absolute inset-0" />
      <div className="drift absolute -top-32 left-[-8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,230,160,0.2),transparent_68%)] blur-2xl" />
      <div className="absolute top-[18%] right-[-6%] h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(182,255,108,0.12),transparent_70%)] blur-3xl" />
      <div className="absolute bottom-[-10%] left-[30%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(0,230,160,0.1),transparent_70%)] blur-3xl" />
    </div>
  )
}
