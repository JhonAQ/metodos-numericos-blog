export function Background() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none bg-[#0f172a]">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-[#0f172a] to-slate-950" />

      {/* Diagonal Pill Shapes - Blowfish Style */}
      {/* Large soft gradients */}
      <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] bg-blue-600/10 rounded-full rotate-12 blur-[100px]"></div>
      <div className="absolute top-[20%] -right-[20%] w-[60%] h-[60%] bg-teal-500/10 rounded-full -rotate-12 blur-[100px]"></div>

      {/* Distinct diagonal pills */}
      <div className="absolute top-[10%] left-[15%] w-[500px] h-[120px] bg-white/[0.02] rounded-full -rotate-45 transform origin-center"></div>
      <div className="absolute top-[30%] left-[35%] w-[300px] h-[80px] bg-white/[0.02] rounded-full -rotate-45 transform origin-center"></div>
      <div className="absolute top-[50%] right-[10%] w-[600px] h-[150px] bg-white/[0.03] rounded-full -rotate-45 transform origin-center"></div>
      <div className="absolute bottom-[10%] left-[20%] w-[400px] h-[100px] bg-white/[0.02] rounded-full -rotate-45 transform origin-center"></div>
      <div className="absolute -bottom-[10%] right-[30%] w-[500px] h-[120px] bg-white/[0.02] rounded-full -rotate-45 transform origin-center"></div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.02]"></div>
    </div>
  );
}
