"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function AdminPage() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    supabase.auth.getUser().then(({ data, error }) => {
      if (!active) return;
      if (error || !data.user) {
        window.location.href = "/login";
        return;
      }
      setEmail(data.user.email ?? "");
      setLoading(false);
    });
    return () => { active = false; };
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    window.location.href = "/login";
  }

  if (loading) {
    return <main className="flex min-h-screen items-center justify-center text-slate-300">جارٍ التحقق من الحساب...</main>;
  }

  return (
    <main className="min-h-screen px-5 py-8">
      <header className="mx-auto flex max-w-6xl items-center justify-between border-b border-slate-800 pb-6">
        <Link href="/" className="text-2xl font-black">مطعمي<span className="text-sky-400">.</span></Link>
        <button onClick={signOut} className="rounded-xl border border-slate-700 px-4 py-2 text-sm hover:border-sky-400">تسجيل الخروج</button>
      </header>
      <section className="mx-auto max-w-6xl py-12">
        <p className="text-sm text-sky-400">لوحة التحكم</p>
        <h1 className="mt-2 text-4xl font-black">أهلاً بك في مطعمي</h1>
        <p className="mt-3 text-slate-400">الحساب الحالي: {email}</p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["🍽️", "إدارة المطعم", "إعداد بيانات مطعمك"],
            ["🥗", "المنتجات", "إضافة الوجبات والأسعار"],
            ["🛵", "الطلبات", "متابعة طلبات الزبائن"],
            ["📅", "الحجوزات", "إدارة حجوزات الطاولات"],
          ].map(([icon, title, description]) => (
            <article key={title} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <div className="text-3xl">{icon}</div>
              <h2 className="mt-4 text-lg font-bold">{title}</h2>
              <p className="mt-2 text-sm leading-7 text-slate-400">{description}</p>
              <span className="mt-4 inline-block text-xs text-sky-400">قريباً</span>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}