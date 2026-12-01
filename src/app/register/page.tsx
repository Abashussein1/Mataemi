"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { supabase } from "@/lib/supabase/client";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: name } },
    });
    setLoading(false);
    setMessage(error ? error.message : "تم إنشاء الحساب. تحقق من بريدك الإلكتروني إذا كان تأكيد البريد مفعّلاً.");
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-5 py-12">
      <form onSubmit={handleSubmit} className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-900 p-8 shadow-2xl">
        <Link href="/" className="text-sm text-sky-400">← العودة للرئيسية</Link>
        <h1 className="mt-6 text-3xl font-black">سجّل مطعمك</h1>
        <p className="mt-2 text-sm leading-7 text-slate-400">أنشئ حساب صاحب المطعم للبدء.</p>
        <label className="mt-7 block text-sm text-slate-300">اسم صاحب المطعم</label>
        <input required value={name} onChange={(e) => setName(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-sky-400" />
        <label className="mt-5 block text-sm text-slate-300">البريد الإلكتروني</label>
        <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-sky-400" />
        <label className="mt-5 block text-sm text-slate-300">كلمة المرور</label>
        <input required minLength={8} type="password" value={password} onChange={(e) => setPassword(e.target.value)} className="mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 outline-none focus:border-sky-400" />
        <button disabled={loading} className="mt-7 w-full rounded-xl bg-sky-500 px-4 py-3 font-bold text-slate-950 disabled:opacity-60">{loading ? "جارٍ إنشاء الحساب..." : "إنشاء الحساب"}</button>
        {message && <p role="status" className="mt-4 text-sm leading-7 text-sky-300">{message}</p>}
        <p className="mt-6 text-center text-sm text-slate-400">لديك حساب؟ <Link href="/login" className="text-sky-400">تسجيل الدخول</Link></p>
      </form>
    </main>
  );
}