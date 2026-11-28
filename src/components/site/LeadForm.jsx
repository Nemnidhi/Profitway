"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CheckCircle2Icon } from "lucide-react";

const MESSAGES = {
  en: { name: "Please enter your name.", phone: "Please enter a valid 10-digit mobile number.", email: "Please check the email address.", busy: "Too many requests from this connection. Please call us instead." },
  hi: { name: "कृपया अपना नाम लिखें।", phone: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें।", email: "कृपया ईमेल पता जाँच लें।", busy: "इस कनेक्शन से बहुत सारे अनुरोध आए हैं। कृपया हमें कॉल करें।" },
};

export default function LeadForm({ t, lang, interest = "", context = "", compact = false }) {
  const f = t.form;
  const pathname = usePathname();
  const [state, setState] = useState({ status: "idle", error: "" });

  async function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (!data.get("consent")) {
      setState({ status: "idle", error: f.errors.consent });
      return;
    }
    setState({ status: "sending", error: "" });
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name: data.get("name"),
          phone: data.get("phone"),
          email: data.get("email"),
          interest: data.get("interest"),
          message: data.get("message"),
          consent: Boolean(data.get("consent")),
          consentText: f.consent,
          marketing: Boolean(data.get("marketing")),
          website: data.get("website"),
          lang,
          page: pathname,
          context,
        }),
      });
      const result = await response.json().catch(() => ({}));
      if (response.ok && result.ok) setState({ status: "done", error: "" });
      else setState({ status: "idle", error: result.error === "consent" ? f.errors.consent : MESSAGES[lang]?.[result.error] || f.errors.generic });
    } catch {
      setState({ status: "idle", error: f.errors.generic });
    }
  }

  if (state.status === "done") {
    return (
      <div className="flex flex-col items-start gap-4 rounded-2xl bg-brand-50 p-6" role="status">
        <CheckCircle2Icon className="h-10 w-10 text-brand-700" aria-hidden="true" />
        <p className="text-lg font-semibold text-brand-900">{f.thanks}</p>
        <button type="button" className="btn-ghost" onClick={() => setState({ status: "idle", error: "" })}>
          {f.again}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4" noValidate>
      <div className={compact ? "space-y-4" : "grid gap-4 sm:grid-cols-2"}>
        <label className="block">
          <span className="label">{f.name} *</span>
          <input name="name" required minLength={2} maxLength={120} autoComplete="name" className="field" />
        </label>
        <label className="block">
          <span className="label">{f.phone} *</span>
          <input name="phone" required inputMode="tel" autoComplete="tel" placeholder="98XXXXXXXX" className="field" />
        </label>
      </div>
      {compact ? null : (
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="label">{f.email}</span>
            <input name="email" type="email" autoComplete="email" className="field" />
          </label>
          <label className="block">
            <span className="label">{f.interest}</span>
            <select name="interest" defaultValue={interest} className="field">
              <option value="">{f.choose}</option>
              {Object.entries(f.interests).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}
      {compact ? <input type="hidden" name="interest" value={interest} /> : (
        <label className="block">
          <span className="label">{f.message}</span>
          <textarea name="message" rows={3} maxLength={1000} className="field" />
        </label>
      )}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="flex items-start gap-3 text-sm text-ink/90">
        <input type="checkbox" name="consent" className="mt-1 h-4 w-4 shrink-0 accent-brand-700" />
        <span>
          {f.consent}{" "}
          <Link href={`/${lang}/privacy`} className="font-semibold text-brand-700 underline">
            {f.privacy}
          </Link>
        </span>
      </label>
      <label className="flex items-start gap-3 text-sm text-ink/90">
        <input type="checkbox" name="marketing" className="mt-1 h-4 w-4 shrink-0 accent-brand-700" />
        <span>{f.marketing}</span>
      </label>
      {state.error ? (
        <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-semibold text-red-800" role="alert">
          {state.error}
        </p>
      ) : null}
      <button type="submit" disabled={state.status === "sending"} className="btn-primary w-full sm:w-auto disabled:opacity-60">
        {state.status === "sending" ? f.sending : f.submit}
      </button>
    </form>
  );
}
