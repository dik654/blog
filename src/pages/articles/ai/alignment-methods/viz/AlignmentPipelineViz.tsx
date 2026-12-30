import { useState } from "react";
import { StableSceneStack } from "@/components/viz/StableSceneStack";

type Mode = "dpo" | "cai" | "orpo" | "kto";

type Stage = {
  short: string;
  title: string;
  detail: string;
  shape: "document" | "pair" | "model" | "gate";
};

const FLOWS: Record<Mode, { eyebrow: string; question: string; stages: Stage[] }> = {
  dpo: {
    eyebrow: "DPO · fixed pair에서 direct policy update까지",
    question: "보상 모델이나 새 응답 생성 없이 응답 쌍으로 정책의 손실을 어떻게 구할까?",
    stages: [
      { short: "PAIR", title: "Chosen · rejected", detail: "같은 prompt에서 비교된 두 response", shape: "pair" },
      { short: "RATIO", title: "Policy / reference", detail: "각 response의 상대 log-ratio", shape: "model" },
      { short: "MARGIN", title: "Chosen − rejected", detail: "Reference 대비 선호 이동량의 차이", shape: "gate" },
      { short: "AUDIT", title: "Support 밖 검증", detail: "사실성·안전성·길이 shortcut 재평가", shape: "document" },
    ],
  },
  cai: {
    eyebrow: "Constitutional AI · 원칙 적용",
    question: "원칙에 따라 초안을 어떻게 고치고 검증할까?",
    stages: [
      { short: "원칙", title: "기준 정하기", detail: "지킬 원칙과 충돌할 때의 우선순위를 정한다.", shape: "document" },
      { short: "검토", title: "문제 찾기", detail: "초안에서 원칙을 어긴 부분과 그 이유를 짚는다.", shape: "gate" },
      { short: "수정", title: "답 다시 쓰기", detail: "지적한 부분을 고쳐 새 응답을 만든다.", shape: "model" },
      { short: "검증", title: "평가 대조", detail: "사람과 AI의 판단을 견줘 편향과 누락을 찾는다.", shape: "pair" },
    ],
  },
  orpo: {
    eyebrow: "ORPO · 한 번의 학습",
    question: "고른 답을 따라 쓰며 두 답의 차이를 어떻게 키울까?",
    stages: [
      { short: "응답 쌍", title: "두 답 비교", detail: "같은 질문에서 고른 답과 고르지 않은 답을 짝짓는다.", shape: "pair" },
      { short: "모방", title: "고른 답 모방", detail: "고른 답의 토큰을 낼 확률을 높인다.", shape: "model" },
      { short: "선호", title: "오즈 비교", detail: "고른 답의 오즈가 다른 답보다 더 커지도록 학습한다.", shape: "gate" },
      { short: "검증", title: "비용과 품질", detail: "얼마나 절약했는지, 답의 품질이 떨어졌는지 살핀다.", shape: "document" },
    ],
  },
  kto: {
    eyebrow: "KTO · 응답별 평가",
    question: "응답을 짝짓지 않고 좋아요와 싫어요를 어떻게 배울까?",
    stages: [
      { short: "평가", title: "두 가지 평가", detail: "각 응답에 좋아요나 싫어요를 기록한다.", shape: "document" },
      { short: "기준", title: "KL 기준점", detail: "학습 중인 모델이 기준 모델에서 얼마나 멀어졌는지 잰다.", shape: "model" },
      { short: "학습", title: "평가 반영", detail: "좋은 답은 기준점 위로, 나쁜 답은 아래로 옮긴다.", shape: "gate" },
      { short: "점검", title: "기록 점검", detail: "노출 횟수, 무응답, 평가별 표본 수를 따로 살핀다.", shape: "pair" },
    ],
  },
};

function Shape({ stage, active }: { stage: Stage; active: boolean }) {
  const common = `relative grid h-20 w-20 place-items-center border text-center transition-colors motion-reduce:transition-none ${
    active ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground"
  }`;

  if (stage.shape === "document") {
    return <div className={`${common} rounded-lg after:absolute after:right-2 after:top-2 after:h-3 after:w-3 after:border-b after:border-l after:border-current`}><span className="font-mono text-[11px] font-black">{stage.short}</span></div>;
  }
  if (stage.shape === "pair") {
    const circle = `absolute grid h-14 w-14 place-items-center rounded-full border text-center transition-colors motion-reduce:transition-none ${
      active ? "border-primary bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground"
    }`;
    return (
      <div className="relative h-20 w-20" aria-hidden="true">
        <div className={`${circle} left-0 top-1`}><span className="font-mono text-[9px] font-black">A</span></div>
        <div className={`${circle} bottom-1 right-0`}><span className="font-mono text-[9px] font-black">B</span></div>
      </div>
    );
  }
  if (stage.shape === "gate") {
    return <div className={`${common} rotate-45 rounded-xl`}><span className="-rotate-45 font-mono text-[10px] font-black">{stage.short}</span></div>;
  }
  return <div className={`${common} rounded-full`}><span className="font-mono text-[10px] font-black">{stage.short}</span><span className="absolute inset-x-4 bottom-3 h-px bg-current" /></div>;
}

export default function AlignmentPipelineViz({ mode }: { mode: Mode }) {
  return <AlignmentPipeline key={mode} mode={mode} />;
}

function AlignmentPipeline({ mode }: { mode: Mode }) {
  const flow = FLOWS[mode];
  const [active, setActive] = useState(0);
  const last = flow.stages.length - 1;
  const activeStage = flow.stages[active];
  const instructions = "단계를 누르거나 ← → 키로 이동한다.";

  return (
    <figure
      data-viz="alignment-method-pipeline"
      className="not-prose my-4 sm:my-8 overflow-hidden rounded-2xl border border-border bg-card"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        const button = event.target instanceof Element ? event.target.closest("button") : null;
        const step = event.key === "ArrowRight" ? 1 : event.key === "ArrowLeft" ? -1 : 0;
        // 단추의 Enter와 스페이스바는 브라우저의 기본 클릭 동작을 유지한다.
        if (!step && (button || (event.key !== " " && event.key !== "Enter"))) return;
        event.preventDefault();
        const buttons = button?.closest("[data-stage-buttons]")?.querySelectorAll("button");
        const from = button && buttons ? Array.from(buttons).indexOf(button) : active;
        const next = (from + (step || 1) + flow.stages.length) % flow.stages.length;
        setActive(next);
        buttons?.[next]?.focus();
      }}
      aria-label={`${flow.eyebrow}. ${instructions}`}
    >
      <figcaption className="border-b border-border px-3 py-3 sm:px-6 sm:py-4">
        <p className="text-xs font-bold tracking-wide text-primary">{flow.eyebrow}</p>
        <p className="mt-2 text-sm font-semibold text-foreground">{flow.question}</p>
        <p className="mt-1 text-xs text-muted-foreground">{instructions}</p>
      </figcaption>

      <div data-viz-canvas className="relative p-3 sm:p-7">
        <div className="md:hidden">
          <div data-stage-buttons className="grid grid-cols-4 gap-1" aria-label="단계 선택">
            {flow.stages.map((stage, index) => (
              <button
                key={stage.title}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                aria-current={index === active ? "step" : undefined}
                className={`min-h-11 min-w-0 border px-0.5 py-2 text-center ${index === active ? "border-primary bg-primary/10 text-primary" : "border-border text-muted-foreground"}`}
              >
                <span className="block font-mono text-[9px]">0{index + 1}</span>
                <span className="mt-0.5 block text-xs font-bold">{stage.short}</span>
              </button>
            ))}
          </div>
          <StableSceneStack
            active={active}
            className="mt-3"
            scenes={flow.stages.map((stage, index) => (
              <div key={stage.title} className="flex h-full min-h-36 items-center gap-3 border border-primary/50 bg-primary/5 p-3">
                <div className="shrink-0" aria-hidden="true"><Shape stage={stage} active /></div>
                <div className="min-w-0">
                  <span className="font-mono text-[11px] font-black text-primary">0{index + 1}</span>
                  <strong className="mt-1 block text-base">{stage.title}</strong>
                  <span className="mt-2 block text-sm leading-6 text-muted-foreground">{stage.detail}</span>
                </div>
              </div>
            ))}
          />
        </div>

        <div data-stage-buttons className="hidden gap-5 md:grid md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] md:items-start md:gap-3">
          {flow.stages.map((stage, index) => (
            <div className="contents" key={stage.title}>
              <button
                type="button"
                className={`group flex min-w-0 items-center gap-4 rounded-xl border p-4 text-left transition-colors motion-reduce:transition-none md:flex-col md:border-transparent md:p-2 md:text-center ${
                  index === active ? "border-primary/50 bg-primary/5" : "border-border/70 bg-background/60 md:bg-transparent"
                }`}
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                aria-current={index === active ? "step" : undefined}
              >
                <Shape stage={stage} active={index <= active} />
                <span className="min-w-0">
                  <span className="block text-xs font-black text-primary/70">0{index + 1}</span>
                  <span className="mt-1 block text-sm font-bold text-foreground">{stage.title}</span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">{stage.detail}</span>
                </span>
              </button>
              {index < last && (
                <div className="relative hidden h-20 w-8 items-center justify-center md:flex" aria-hidden="true">
                  <span className="h-px w-full bg-border" />
                  <span className={`absolute h-2.5 w-2.5 rounded-full border border-primary bg-background ${index < active ? "translate-x-3" : "-translate-x-3"} transition-transform duration-500 motion-reduce:transition-none`} />
                  <span className="absolute right-0 text-sm text-muted-foreground">›</span>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-3 grid gap-3 border-t border-border pt-2 md:grid-cols-[auto_1fr] md:items-center">
          <div data-stage-buttons className="flex justify-center" aria-label="단계 선택">
            {flow.stages.map((stage, index) => (
              <button
                key={stage.title}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                className="grid size-11 place-items-center"
                aria-label={`${index + 1}단계 ${stage.title}`}
              >
                <span className={`h-2.5 rounded-full border transition-[width,background-color] motion-reduce:transition-none ${index === active ? "w-8 border-primary bg-primary" : "w-2.5 border-border bg-background"}`} />
              </button>
            ))}
          </div>
          <p aria-live="polite" className="sr-only md:not-sr-only md:min-h-12 md:text-sm md:leading-6 md:text-foreground/80">
            <strong>{active + 1}. {activeStage.title}</strong> — {activeStage.detail}
          </p>
        </div>
        <noscript>
          <ol className="mt-5 space-y-2 border-t border-border pt-4 text-sm leading-6">
            {flow.stages.map((stage, index) => (
              <li key={stage.title}><strong>{index + 1}. {stage.title}</strong> — {stage.detail}</li>
            ))}
          </ol>
        </noscript>
      </div>
    </figure>
  );
}
