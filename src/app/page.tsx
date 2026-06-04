"use client";

import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  CircuitBoard,
  Copy,
  Network,
  ShieldAlert,
  Sparkles,
  Wallet,
  Zap,
} from "lucide-react";

const CONTRACT_ADDRESS = "0x24eb56c50a5dbaf203667db1b3a30847d5799999";
const DISCLAIMER = "仅为模拟演示，不构成投资建议";
const TARGET_MULTIPLES = [10, 100, 1000, 10000] as const;
const LEVEL_ONE_RATE = 0.1;
const LEVEL_TWO_RATE = 0.05;

type MetricCardProps = {
  label: string;
  value: string;
  accent?: string;
};

function formatNumber(value: number, digits = 2) {
  if (!Number.isFinite(value)) {
    return "0";
  }

  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: digits,
    minimumFractionDigits: value > 0 && value < 1 ? 4 : 0,
  }).format(value);
}

function formatCurrency(value: number) {
  return `$${formatNumber(value, 2)} USDT`;
}

function parsePositiveNumber(value: string) {
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
}

function MetricCard({ label, value, accent = "from-sky-400 to-cyan-300" }: MetricCardProps) {
  return (
    <div className="glass-panel rounded-lg p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p
        className={`mt-3 bg-gradient-to-r ${accent} bg-clip-text text-2xl font-semibold text-transparent md:text-3xl`}
      >
        {value}
      </p>
      <p className="mt-3 text-xs leading-5 text-cyan-100/60">{DISCLAIMER}</p>
    </div>
  );
}

export default function Home() {
  const [buyAmount, setBuyAmount] = useState("1000");
  const [currentPrice, setCurrentPrice] = useState("0.01");
  const [targetMultiple, setTargetMultiple] =
    useState<(typeof TARGET_MULTIPLES)[number]>(100);
  const [levelOneCount, setLevelOneCount] = useState("10");
  const [levelTwoCount, setLevelTwoCount] = useState("50");
  const [copyStatus, setCopyStatus] = useState("复制合约地址");

  const results = useMemo(() => {
    const amount = parsePositiveNumber(buyAmount);
    const price = parsePositiveNumber(currentPrice);
    const levelOne = parsePositiveNumber(levelOneCount);
    const levelTwo = parsePositiveNumber(levelTwoCount);
    const aiuAmount = price > 0 ? amount / price : 0;
    const targetValue = amount * targetMultiple;
    const levelOneReward = amount * levelOne * LEVEL_ONE_RATE;
    const levelTwoReward = amount * levelTwo * LEVEL_TWO_RATE;
    const totalPotentialValue = targetValue + levelOneReward + levelTwoReward;

    return {
      aiuAmount,
      targetValue,
      levelOneReward,
      levelTwoReward,
      totalPotentialValue,
    };
  }, [buyAmount, currentPrice, levelOneCount, levelTwoCount, targetMultiple]);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(CONTRACT_ADDRESS);
      setCopyStatus("已复制");
      window.setTimeout(() => setCopyStatus("复制合约地址"), 1800);
    } catch {
      setCopyStatus("复制失败，请手动复制");
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <div className="tech-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full border border-cyan-300/20 blur-3xl" />

      <section className="relative mx-auto flex w-full max-w-7xl flex-col gap-10 px-5 pb-16 pt-8 sm:px-8 lg:px-10">
        <nav className="flex flex-col gap-4 rounded-lg border border-cyan-300/15 bg-slate-950/50 px-4 py-4 backdrop-blur md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <div className="grid h-10 w-10 place-items-center rounded-md border border-cyan-300/30 bg-cyan-300/10 text-cyan-200">
              <CircuitBoard size={21} />
            </div>
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-cyan-200/75">
                AIU Network
              </p>
              <h1 className="text-lg font-semibold text-white">
                AIU Wealth Growth Simulator
              </h1>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-cyan-300/25 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-300/15"
            >
              <Copy size={16} />
              {copyStatus}
            </button>
            <a
              href="#calculator"
              className="inline-flex items-center justify-center gap-2 rounded-md bg-cyan-300 px-4 py-2 text-sm font-semibold text-slate-950 shadow-[0_0_30px_rgba(34,211,238,0.28)] transition hover:bg-cyan-200"
            >
              <Wallet size={16} />
              Buy AIU
            </a>
          </div>
        </nav>

        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div className="pt-8 lg:pt-14">
            <div className="inline-flex items-center gap-2 rounded-md border border-sky-300/20 bg-sky-300/10 px-3 py-2 text-sm text-sky-100">
              <Sparkles size={16} />
              Web3 Financial Growth Lab
            </div>
            <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl lg:text-6xl">
              AI Works 24/7. Your Wealth Network Should Too.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
              输入买入金额、当前 AIU 价格、目标涨幅和社区推荐规模，快速模拟 AIU
              网络增长路径与潜在价值。结果仅用于产品演示和教育场景。
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-lg border border-cyan-300/15 bg-cyan-300/10 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-cyan-100/60">
                  Level 1
                </p>
                <p className="mt-2 text-2xl font-semibold text-cyan-100">10%</p>
              </div>
              <div className="rounded-lg border border-blue-300/15 bg-blue-400/10 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-blue-100/60">
                  Level 2
                </p>
                <p className="mt-2 text-2xl font-semibold text-blue-100">5%</p>
              </div>
              <div className="rounded-lg border border-emerald-300/15 bg-emerald-300/10 p-4">
                <p className="text-xs uppercase tracking-[0.2em] text-emerald-100/60">
                  Targets
                </p>
                <p className="mt-2 text-2xl font-semibold text-emerald-100">10x+</p>
              </div>
            </div>
          </div>

          <div className="glass-panel rounded-lg p-5 md:p-7">
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/70">
              Contract Address
            </p>
            <div className="mt-4 rounded-lg border border-cyan-300/20 bg-slate-950/70 p-4">
              <p className="break-all font-mono text-sm leading-6 text-cyan-100">
                {CONTRACT_ADDRESS}
              </p>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-md border border-cyan-300/30 bg-cyan-300/10 px-4 py-3 text-sm font-semibold text-cyan-100 transition hover:bg-cyan-300/20"
            >
              <Copy size={17} />
              {copyStatus}
            </button>
            <div className="mt-6 rounded-lg border border-amber-300/20 bg-amber-300/10 p-4 text-sm leading-6 text-amber-100/85">
              <ShieldAlert className="mb-3" size={20} />
              本页面不连接钱包、不收集资产信息，也不代表任何链上交易结果。
              所有收益结果均为模拟演示，不构成投资建议。
            </div>
          </div>
        </div>
      </section>

      <section id="calculator" className="relative mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-panel rounded-lg p-5 md:p-7">
            <div className="mb-6 flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-md bg-cyan-300 text-slate-950">
                <Zap size={22} />
              </div>
              <div>
                <p className="text-sm text-cyan-200/70">Simulator Inputs</p>
                <h3 className="text-2xl font-semibold text-white">AIU 增长计算器</h3>
              </div>
            </div>

            <div className="space-y-5">
              <label className="block">
                <span className="text-sm text-slate-300">买入金额（USDT）</span>
                <input
                  value={buyAmount}
                  onChange={(event) => setBuyAmount(event.target.value)}
                  inputMode="decimal"
                  className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/20"
                  placeholder="例如 1000"
                />
              </label>

              <label className="block">
                <span className="text-sm text-slate-300">当前 AIU 价格</span>
                <input
                  value={currentPrice}
                  onChange={(event) => setCurrentPrice(event.target.value)}
                  inputMode="decimal"
                  className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/20"
                  placeholder="例如 0.01"
                />
              </label>

              <div>
                <span className="text-sm text-slate-300">目标涨幅</span>
                <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {TARGET_MULTIPLES.map((multiple) => (
                    <button
                      key={multiple}
                      type="button"
                      onClick={() => setTargetMultiple(multiple)}
                      className={`rounded-md border px-4 py-3 text-sm font-semibold transition ${
                        targetMultiple === multiple
                          ? "border-cyan-200 bg-cyan-300 text-slate-950 shadow-[0_0_28px_rgba(34,211,238,0.24)]"
                          : "border-cyan-300/20 bg-slate-950/60 text-cyan-100 hover:border-cyan-200/60"
                      }`}
                    >
                      {multiple}x
                    </button>
                  ))}
                </div>
              </div>

              <label className="block">
                <span className="text-sm text-slate-300">一级推荐人数</span>
                <input
                  value={levelOneCount}
                  onChange={(event) => setLevelOneCount(event.target.value)}
                  inputMode="numeric"
                  className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/20"
                  placeholder="例如 10"
                />
              </label>

              <label className="block">
                <span className="text-sm text-slate-300">二级推荐人数</span>
                <input
                  value={levelTwoCount}
                  onChange={(event) => setLevelTwoCount(event.target.value)}
                  inputMode="numeric"
                  className="mt-2 w-full rounded-md border border-cyan-300/20 bg-slate-950/75 px-4 py-3 text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-300/70 focus:ring-2 focus:ring-cyan-300/20"
                  placeholder="例如 50"
                />
              </label>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <MetricCard
              label="当前可获得 AIU 数量"
              value={`${formatNumber(results.aiuAmount, 4)} AIU`}
            />
            <MetricCard
              label={`目标 ${targetMultiple}x 后预计价值`}
              value={formatCurrency(results.targetValue)}
              accent="from-emerald-300 to-cyan-200"
            />
            <MetricCard
              label="一级推荐潜在收益（10%）"
              value={formatCurrency(results.levelOneReward)}
              accent="from-blue-300 to-sky-200"
            />
            <MetricCard
              label="二级推荐潜在收益（5%）"
              value={formatCurrency(results.levelTwoReward)}
              accent="from-indigo-300 to-cyan-200"
            />
            <div className="sm:col-span-2">
              <MetricCard
                label="总潜在价值"
                value={formatCurrency(results.totalPotentialValue)}
                accent="from-cyan-200 via-sky-300 to-emerald-200"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-5 py-12 sm:px-8 lg:px-10">
        <div className="mb-7 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/70">
              AIU Mechanism
            </p>
            <h3 className="mt-2 text-3xl font-semibold text-white">AIU 机制解释</h3>
          </div>
          <Network className="hidden text-cyan-200/70 sm:block" size={32} />
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {[
            {
              title: "推荐绑定",
              text: "通过推荐关系形成用户网络，方便演示一级与二级社区增长路径。",
            },
            {
              title: "利润共享",
              text: "模拟一级 10%、二级 5% 的共享比例，用于展示网络参与带来的潜在收益结构。",
            },
            {
              title: "通缩增长",
              text: "以 Web3 金融叙事展示供需变化、稀缺性与长期社区共识的模拟关系。",
            },
            {
              title: "社区飞轮",
              text: "用户、推荐、交易关注度和生态传播形成循环，让增长逻辑更容易被理解。",
            },
          ].map((item, index) => (
            <article key={item.title} className="glass-panel rounded-lg p-5">
              <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-md border border-cyan-300/25 bg-cyan-300/10 font-mono text-sm text-cyan-100">
                0{index + 1}
              </div>
              <h4 className="text-xl font-semibold text-white">{item.title}</h4>
              <p className="mt-3 text-sm leading-7 text-slate-300">{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="relative mx-auto w-full max-w-7xl px-5 pb-16 pt-4 sm:px-8 lg:px-10">
        <div className="rounded-lg border border-red-300/25 bg-red-950/30 p-5 md:p-7">
          <div className="flex flex-col gap-4 md:flex-row md:items-start">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-red-400/15 text-red-100">
              <ShieldAlert size={24} />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white">风险提示</h3>
              <p className="mt-3 max-w-5xl text-sm leading-7 text-red-50/78">
                本网站为 AIU 财富增长模拟器，仅用于展示计算逻辑与页面交互。
                数字资产价格可能出现剧烈波动，推荐关系与潜在收益也会受市场、规则、
                流动性和用户行为影响。所有收益结果均标注“仅为模拟演示，不构成投资建议”，
                请自行评估风险并谨慎决策。
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
