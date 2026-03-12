export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 py-10">
      <div className="glass-panel max-w-5xl w-full grid md:grid-cols-[1.3fr,1fr] gap-10 p-8 md:p-10">
        <section className="space-y-6">
          <p className="inline-flex items-center gap-2 rounded-full bg-white/60 dark:bg-slate-900/60 px-3 py-1 text-xs font-medium text-slate-700 dark:text-slate-300 shadow-sm">
            ✨ Bienvenida a
            <span className="text-pinkAccent font-semibold">Habit Garden</span>
          </p>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-semibold tracking-tight text-navy dark:text-slate-50">
            Haz crecer tus hábitos como un{" "}
            <span className="bg-gradient-to-r from-pinkAccent to-lavender bg-clip-text text-transparent">
              jardín digital en calma
            </span>
            .
          </h1>
          <p className="text-slate-600 dark:text-slate-300 text-sm md:text-base max-w-xl">
            Un panel minimalista en tonos suaves que convierte tus rutinas diarias en un jardín de
            progreso. Sigue tus rachas, mira cómo crecen tus plantas y mantente motivada sin ruido.
          </p>
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="/dashboard"
              className="inline-flex items-center justify-center rounded-full bg-navy text-white px-6 py-3 text-sm font-medium shadow-soft transition hover:shadow-lg hover:-translate-y-0.5"
            >
              Entrar al panel
            </a>
            <a
              href="/dashboard#garden"
              className="inline-flex items-center justify-center rounded-full border border-slate-300/70 dark:border-slate-600 px-6 py-3 text-sm font-medium text-navy dark:text-slate-50 bg-white/70 dark:bg-slate-900/60 hover:bg-white"
            >
              Ver cómo crece tu jardín 🌱
            </a>
          </div>
          <div className="grid grid-cols-2 gap-3 pt-4 text-xs md:text-sm text-slate-500 dark:text-slate-400">
            <div className="rounded-2xl border border-white/70 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 px-4 py-3 shadow-soft-inner">
              <p className="font-semibold text-navy dark:text-slate-50">Analítica suave de hábitos</p>
              <p>Rachas semanales, porcentaje de completado y una visión tranquila.</p>
            </div>
            <div className="rounded-2xl border border-white/70 dark:border-slate-700 bg-white/70 dark:bg-slate-900/70 px-4 py-3 shadow-soft-inner">
              <p className="font-semibold text-navy dark:text-slate-50">Vista jardín</p>
              <p>Cada hábito crece de brote a árbol cuando apareces cada día.</p>
            </div>
          </div>
        </section>

        <section className="relative hidden md:flex flex-col gap-4">
          <div className="glass-panel relative w-full h-full flex flex-col gap-4 p-5 overflow-hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-2xl bg-pinkAccent/10 text-pinkAccent text-lg">
                  🌱
                </span>
                <div>
                  <p className="text-xs text-slate-500">Foco de hoy</p>
                  <p className="text-sm font-semibold text-navy dark:text-slate-50">Mañana consciente</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-slate-500">Racha</p>
                <p className="text-base font-semibold text-pinkAccent">7 días 🔥</p>
              </div>
            </div>

            <div className="mt-1 space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Esta semana</span>
                <span>86% completado</span>
              </div>
              <div className="h-2 w-full rounded-full bg-slate-200/70 dark:bg-slate-800 overflow-hidden">
                <div className="h-full w-[86%] rounded-full bg-gradient-to-r from-pinkAccent to-lavender" />
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-[11px] text-center">
                {["L", "M", "X", "J", "V", "S", "D"].map((d, idx) => (
                  <div
                    key={d + idx}
                    className={`rounded-full py-1 ${
                      idx < 5
                        ? "bg-pinkAccent/15 text-pinkAccent"
                        : "bg-slate-200/70 dark:bg-slate-800 text-slate-500"
                    }`}
                  >
                    {d}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-3 text-xs">
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-white/70 dark:border-slate-700 p-3">
                <p className="text-slate-500">Hábitos</p>
                <p className="text-lg font-semibold text-navy dark:text-slate-50">5</p>
              </div>
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-white/70 dark:border-slate-700 p-3">
                <p className="text-slate-500">Racha más larga</p>
                <p className="text-lg font-semibold text-navy dark:text-slate-50">30</p>
              </div>
              <div className="rounded-2xl bg-white/80 dark:bg-slate-900/80 border border-white/70 dark:border-slate-700 p-3">
                <p className="text-slate-500">Jardín</p>
                <p className="text-lg font-semibold text-navy dark:text-slate-50">12 plantas</p>
              </div>
            </div>

            <div className="absolute -bottom-10 -right-6 h-32 w-32 rounded-full bg-gradient-to-tr from-pinkAccent/40 via-lavender/60 to-transparent blur-3xl pointer-events-none" />
          </div>
        </section>
      </div>
    </main>
  );
}

