const features = [
  { icon: "🍽️", title: "اكتشف المطاعم", text: "تصفح المطاعم والقوائم في مكان واحد." },
  { icon: "🛵", title: "اطلب بسهولة", text: "اختر وجبتك وأرسل طلبك بخطوات بسيطة." },
  { icon: "📅", title: "احجز طاولتك", text: "خطط لزيارتك وتابع حجوزاتك." },
];

export default function HomePage() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex max-w-7xl items-center justify-between px-5 py-6">
        <a href="/" className="text-2xl font-black tracking-tight">مطعمي<span className="text-sky-400">.</span></a>
        <nav className="flex items-center gap-3 text-sm">
          <a href="#features" className="hidden text-slate-300 transition hover:text-white sm:block">المميزات</a>
          <a href="/login" className="rounded-xl border border-slate-700 px-4 py-2 text-slate-200 transition hover:border-sky-400">دخول أصحاب المطاعم</a>
        </nav>
      </header>
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-16 md:grid-cols-2 md:pt-24">
        <div className="absolute -right-32 top-10 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/20 bg-sky-400/10 px-4 py-2 text-sm text-sky-300"><span className="h-2 w-2 rounded-full bg-sky-400" /> منصتك لاكتشاف المطاعم</span>
          <h1 className="mt-7 text-5xl font-black leading-tight sm:text-6xl">كل مذاق تحبه،<br /><span className="text-sky-400">في مكان واحد.</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-9 text-slate-400">اكتشف المطاعم، تصفح الوجبات، واطلب بسهولة من خلال منصة مطعمي.</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#features" className="rounded-xl bg-sky-500 px-6 py-3 font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition hover:bg-sky-400">اكتشف مطعمي</a>
            <a href="/register" className="rounded-xl border border-slate-700 px-6 py-3 font-bold text-white transition hover:border-sky-400">سجّل مطعمك</a>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-md">
          <div className="absolute inset-0 rounded-[2rem] bg-sky-500/20 blur-2xl" />
          <div className="relative rounded-[2rem] border border-slate-700 bg-slate-900/90 p-5 shadow-2xl">
            <div className="flex items-center justify-between"><div><p className="text-sm text-slate-400">مرحباً بك في</p><p className="mt-1 text-2xl font-black">مطعمي</p></div><div className="rounded-2xl bg-sky-400/10 p-4 text-3xl">🍔</div></div>
            <div className="mt-7 rounded-2xl bg-slate-800 p-4">
              <div className="flex items-center justify-between"><span className="font-bold">وجبة اليوم</span><span className="text-xs text-sky-300">اختيار مميز</span></div>
              <div className="my-5 flex h-36 items-center justify-center rounded-xl bg-gradient-to-br from-slate-700 to-slate-800 text-7xl">🍕</div>
              <div className="flex items-center justify-between"><div><p className="font-bold">بيتزا خاصة</p><p className="mt-1 text-sm text-slate-400">طازجة ولذيذة</p></div><span className="font-black text-sky-300">١٢,٠٠٠ د.ع</span></div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs text-slate-400"><div className="rounded-xl bg-slate-800 p-3">🍽️<p className="mt-2">مطاعم</p></div><div className="rounded-xl bg-slate-800 p-3">🛵<p className="mt-2">طلبات</p></div><div className="rounded-xl bg-slate-800 p-3">📅<p className="mt-2">حجوزات</p></div></div>
          </div>
        </div>
      </section>
      <section id="features" className="border-t border-slate-800 bg-slate-950/60 px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="text-center"><p className="font-bold text-sky-400">لماذا مطعمي؟</p><h2 className="mt-3 text-3xl font-black sm:text-4xl">تجربة أسهل للجميع</h2></div>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {features.map((feature) => <article key={feature.title} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-7 transition hover:-translate-y-1 hover:border-sky-500/50"><div className="text-4xl">{feature.icon}</div><h3 className="mt-5 text-xl font-bold">{feature.title}</h3><p className="mt-3 leading-8 text-slate-400">{feature.text}</p></article>)}
          </div>
        </div>
      </section>
      <footer className="border-t border-slate-800 px-5 py-7 text-center text-sm text-slate-500">© {new Date().getFullYear()} مطعمي — جميع الحقوق محفوظة</footer>
    </main>
  );
}