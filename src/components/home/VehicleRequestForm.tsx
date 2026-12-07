"use client";

import { useId, type FormEvent } from "react";
import {
  ArrowRight,
  CarFront,
  Clock3,
  Handshake,
  Mail,
  MessageSquareText,
  Phone,
  Send,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { whatsappContactUrl } from "@/lib/contact";

export function VehicleRequestForm() {
  const consentId = useId();

  function submitInquiry(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = [
      "Здравствуйте! Не нашёл автомобиль в каталоге TL Auto и хочу попросить менеджера помочь с подбором.",
      `Имя: ${String(data.get("name") ?? "").trim()}`,
      `Телефон: ${String(data.get("phone") ?? "").trim()}`,
      `E-mail: ${String(data.get("email") ?? "").trim() || "не указан"}`,
      `Ссылка на объявление Encar: ${String(data.get("mkarLink") ?? "").trim()}`,
      `Дополнительные пожелания: ${String(data.get("wishes") ?? "").trim() || "не указаны"}`,
    ].join("\n");

    window.location.assign(whatsappContactUrl(message));
  }

  return (
    <section className="mx-auto max-w-7xl px-4 pb-8 pt-2 sm:px-5 sm:pb-12">
      <div className="overflow-hidden rounded-2xl border border-[#d4d9e2] bg-[#101827] p-4 text-white shadow-[0_18px_50px_rgba(16,24,39,0.16)] sm:rounded-[24px] sm:p-6 lg:p-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#d5b66e]">
          Оставьте заявку
        </p>
        <h2 className="mt-1.5 text-xl font-semibold leading-tight sm:text-2xl">
          Не нашли автомобиль в каталоге?
        </h2>

        <form className="mt-4 grid gap-2.5 sm:mt-5 sm:grid-cols-2 sm:gap-3" onSubmit={submitInquiry}>
          <RequestField autoComplete="name" icon={UserRound} label="Ваше имя*" name="name" placeholder="Как к вам обращаться" />
          <RequestField autoComplete="tel" icon={Phone} label="Телефон*" name="phone" placeholder="+7" type="tel" />
          <RequestField autoComplete="email" className="sm:col-span-2" icon={Mail} label="E-mail (необязательно)" name="email" placeholder="name@example.com" type="email" />
          <RequestField className="sm:col-span-2" icon={CarFront} label="Ссылка на объявление Encar*" name="mkarLink" placeholder="Вставьте ссылку на автомобиль" type="url" />
          <label className="grid gap-1.5 text-sm font-medium text-slate-200 sm:col-span-2">
            Дополнительные пожелания (необязательно)
            <span className="relative">
              <MessageSquareText aria-hidden="true" className="absolute left-4 top-4 text-[#5b6472]" size={19} />
              <textarea
                className="min-h-20 w-full resize-y rounded-xl border border-white/15 bg-white px-12 py-3 text-sm font-normal text-[#101827] outline-none transition placeholder:text-[#9299a4] focus:border-[#d5b66e] focus:ring-2 focus:ring-[#d5b66e]/25 sm:min-h-24"
                name="wishes"
                placeholder="Бюджет, комплектация и другие пожелания"
                rows={3}
              />
            </span>
          </label>

          <label className="flex items-start gap-3 text-xs leading-5 text-slate-300 sm:col-span-2">
            <input className="mt-0.5 size-4 shrink-0 accent-[#c7a55a]" id={consentId} name="personalDataConsent" required type="checkbox" />
            <span>
              Я согласен(а) на обработку персональных данных. Ознакомлен(а) с{" "}
              <a className="text-[#e2c879] underline underline-offset-2 hover:text-white" href="/privacy" target="_blank" rel="noreferrer">
                Политикой конфиденциальности
              </a>.
            </span>
          </label>

          <button className="mt-0.5 inline-flex min-h-12 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-[#d9bd78] to-[#c7a55a] px-5 text-sm font-semibold text-[#17130c] transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#101827] sm:col-span-2">
            <Send aria-hidden="true" size={18} /> Отправить заявку <ArrowRight aria-hidden="true" size={18} />
          </button>
        </form>

        <div className="mt-4 grid grid-cols-3 border-t border-white/15 pt-4 text-[10px] leading-tight text-slate-300 sm:mt-5 sm:pt-5 sm:text-xs">
          <TrustItem icon={Clock3} label="Быстрая обратная связь" />
          <TrustItem icon={ShieldCheck} label="Конфиденциальность ваших данных" />
          <TrustItem icon={Handshake} label="Индивидуальный подход" />
        </div>
      </div>
    </section>
  );
}

function RequestField({
  autoComplete,
  className = "",
  icon: Icon,
  label,
  name,
  placeholder,
  type = "text",
}: {
  autoComplete?: string;
  className?: string;
  icon: typeof UserRound;
  label: string;
  name: string;
  placeholder: string;
  type?: "email" | "tel" | "text" | "url";
}) {
  const required = name === "name" || name === "phone" || name === "mkarLink";
  return (
    <label className={`grid gap-1.5 text-xs font-medium text-slate-200 sm:text-sm ${className}`}>
      {label}
      <span className="relative">
        <Icon aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-[#5b6472]" size={19} />
        <input
          autoComplete={autoComplete}
          className="min-h-11 w-full rounded-xl border border-white/15 bg-white px-11 text-sm font-normal text-[#101827] outline-none transition placeholder:text-[#9299a4] focus:border-[#d5b66e] focus:ring-2 focus:ring-[#d5b66e]/25 sm:min-h-12 sm:text-base"
          name={name}
          placeholder={placeholder}
          required={required}
          type={type}
        />
      </span>
    </label>
  );
}

function TrustItem({ icon: Icon, label }: { icon: typeof Clock3; label: string }) {
  return (
    <div className="flex min-w-0 items-center justify-center gap-1.5 px-1 first:justify-start first:pl-0 last:justify-end last:pr-0 [&:not(:first-child)]:border-l [&:not(:first-child)]:border-white/15 sm:gap-2.5 sm:px-4">
      <Icon aria-hidden="true" className="size-4 shrink-0 text-[#d5b66e] sm:size-5" />
      <span>{label}</span>
    </div>
  );
}
