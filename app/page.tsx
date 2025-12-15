import { WaitlistForm } from "@/components/waitlist-form";

const highlights = [
  { title: "Saoco 智能运营", detail: "一站式帮你托管增长、运营与复购。" },
  { title: "AI 助理加持", detail: "自动化客户分层、消息触达与个性化建议。" },
  { title: "安全可靠", detail: "企业级加密与合规，数据专属存储。" },
];

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-black px-6 py-16 text-white">
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_10%_20%,rgba(34,211,238,0.18),transparent_25%),radial-gradient(circle_at_90%_30%,rgba(52,211,153,0.18),transparent_22%),radial-gradient(circle_at_50%_80%,rgba(59,130,246,0.18),transparent_18%)]" />

      <main className="relative z-10 mx-auto flex w-full max-w-5xl flex-col gap-10 text-center sm:text-left">
        <div className="flex flex-col gap-6 sm:gap-8">
          <span className="mx-auto w-fit rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-medium uppercase tracking-[0.2em] text-emerald-200 shadow-sm ring-1 ring-white/10 sm:mx-0">
            Saoco Waitlist
          </span>
          <h1 className="text-4xl font-semibold leading-tight sm:text-5xl md:text-6xl">
            让 AI 做增长运营，<span className="text-emerald-300">你专注产品</span>。
          </h1>
          <p className="max-w-2xl text-lg text-slate-200 sm:text-xl">
            Saoco 是面向新一代品牌与团队的智能运营中枢。加入候补名单，抢先体验自动化运营、个性化洞察与安全的增长基础设施。
          </p>
        </div>

        <WaitlistForm />

        <section className="grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-white/5 p-4 text-left shadow-inner shadow-black/20 backdrop-blur-sm"
            >
              <h3 className="text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-200/80">{item.detail}</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
