import type { ReactNode } from "react";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #bia-rpo-rto 첫 문단 "목표가 10분이라고 적었더라도 … 실현한 RPO는 30분입니다"와
 * #backup-restore의 RPO_real·RTO_real 식(12:00 장애, 11:50 검증 log, 13:20 업무 승인, 목표 5분·60분).
 * 가로축은 12:00 기준 분(−40 ~ +90). 30분 예는 글이 절대 시각을 주지 않아 사고를 12:00에 둔 가정입니다.
 */
const MIN = -40;
const SPAN = 130;
const pct = (minute: number) => ((minute - MIN) / SPAN) * 100;

const TICKS = [
  { m: -30, t: "11:30" },
  { m: 0, t: "12:00" },
  { m: 30, t: "12:30" },
  { m: 60, t: "13:00" },
  { m: 90, t: "13:30" },
] as const;

type Scene = {
  label: string;
  summary: string;
  note: string;
  /** 검증된 마지막 복구 지점(분). null이면 표시하지 않음 */
  point: number | null;
  /** RPO 목표(분). null이면 표시하지 않음 */
  rpoTarget: number | null;
  showRpo: boolean;
  showRto: boolean;
};

const SCENES: readonly Scene[] = [
  {
    label: "복구 지점과 장애 시각",
    summary: "11시 50분까지 확인하고 정오에 중단",
    note: "급여 데이터베이스가 정오에 멈췄다. 자료를 복원해 확인한 마지막 시점은 오전 11시 50분이다. 시간축의 파란 점에서 빨간 선까지 들어온 요청은 별도로 대조해야 한다.",
    point: -10,
    rpoTarget: null,
    showRpo: false,
    showRto: false,
  },
  {
    label: "장애 시각에서 뒤로 잰다",
    summary: "12:00 − 11:50 = 10분",
    note: "정오에서 오전 11시 50분까지 거슬러 가면 10분이다. 허용한 공백은 5분이므로 목표보다 5분 길다. 이때 몇 건이 빠졌는지는 다른 기록과 대조해야 알 수 있다.",
    point: -10,
    rpoTarget: 5,
    showRpo: true,
    showRto: false,
  },
  {
    label: "11시 30분까지만 복구했다면",
    summary: "별도 사례 · 목표 10분과 결과 30분",
    note: "이번에는 목표가 10분인 다른 훈련을 가정한다. 정오에 멈췄고 복원과 검증을 통과한 마지막 지점이 오전 11시 30분이라면 공백은 30분이다. 더 최근에 저장한 파일이 있어도 복원할 수 없으면 복구 지점으로 쓸 수 없다.",
    point: -30,
    rpoTarget: 10,
    showRpo: true,
    showRto: false,
  },
  {
    label: "장애 시각에서 앞으로 잰다",
    summary: "13:20 − 12:00 = 80분",
    note: "첫 훈련으로 돌아가자. 정오부터 오후 1시 20분에 업무 재개를 승인할 때까지 80분이 걸렸다. 이 시간에는 격리된 환경에서 복원한 뒤 자료와 권한, 업무 결과를 확인하고 일부 요청을 시험한 시간도 들어 있다.",
    point: -10,
    rpoTarget: 5,
    showRpo: true,
    showRto: true,
  },
];

function Bar({ from, to, show, color, label }: { from: number; to: number; show: boolean; color: string; label: string }) {
  return (
    <div
      className={`absolute top-1/2 h-4 -translate-y-1/2 rounded-sm transition-opacity duration-300 motion-reduce:transition-none ${show ? "opacity-100" : "opacity-0"}`}
      style={{ left: `${pct(from)}%`, width: `${pct(to) - pct(from)}%`, backgroundColor: color }}
      aria-label={label}
    />
  );
}

function Target({ from, to, show }: { from: number; to: number; show: boolean }) {
  return (
    <div
      className={`absolute top-1/2 h-7 -translate-y-1/2 rounded-sm border border-dashed border-[#64748b] transition-opacity duration-300 motion-reduce:transition-none ${show ? "opacity-100" : "opacity-0"}`}
      style={{ left: `${pct(from)}%`, width: `${pct(to) - pct(from)}%` }}
    />
  );
}

function Row({ title, value, verdict, children }: { title: string; value: string; verdict: string; children: ReactNode }) {
  return (
    <div className="space-y-1">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 text-xs">
        <span className="font-bold">{title}</span>
        <span className="font-mono">
          {value} <span className="font-bold text-[#b91c1c] dark:text-[#f87171]">{verdict}</span>
        </span>
      </div>
      <div className="relative h-9 rounded-sm bg-muted/40">{children}</div>
    </div>
  );
}

export default function RecoveryTimelineViz() {
  return (
    <SceneShell
      eyebrow="복구 목표와 훈련 결과"
      title="자료의 공백은 장애 시각에서 뒤로, 업무 중단은 앞으로 잰다"
      description="빨간 선은 장애 시각이다. 파란 막대는 복원한 지점까지의 간격이고 보라색 막대는 업무 재개까지 걸린 시간이다. 각각 복구 시점 목표(RPO), 복구 시간 목표(RTO)와 비교한다."
      ariaLabel="정오의 장애에서 마지막 복구 지점과 업무 재개까지 각각 시간을 재는 그림"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const rpo = scene.point === null ? 0 : -scene.point;
        const target = scene.rpoTarget ?? 0;
        return (
          <div className="min-w-0 space-y-4">
            <div className="relative h-14">
              <div className="absolute inset-x-0 top-7 h-px bg-border" />
              {TICKS.map((tick) => {
                const last = tick.m === MIN + SPAN;
                return (
                  <div
                    key={tick.t}
                    className={last ? "absolute right-0 top-5" : "absolute top-5 -translate-x-1/2"}
                    style={last ? undefined : { left: `${pct(tick.m)}%` }}
                  >
                    <div className={`${last ? "ml-auto" : "mx-auto"} h-4 w-px bg-[#94a3b8]`} />
                    <span className="mt-1 block font-mono text-[10px] text-muted-foreground">{tick.t}</span>
                  </div>
                );
              })}
              <div className="absolute top-0 -translate-x-1/2 text-[11px] font-bold text-[#b91c1c] dark:text-[#f87171]" style={{ left: `${pct(0)}%` }}>
                장애
              </div>
              {scene.point !== null && (
                <div
                  className="absolute top-[22px] h-3 w-3 -translate-x-1/2 rounded-full border border-background bg-[#2563eb] transition-[left] duration-300 motion-reduce:transition-none"
                  style={{ left: `${pct(scene.point)}%` }}
                  aria-label="검증된 마지막 복구 지점"
                />
              )}
              <div className="absolute top-4 h-5 w-px bg-[#dc2626]" style={{ left: `${pct(0)}%` }} />
            </div>

            <Row
              title="RPO · 자료의 공백"
              value={scene.showRpo ? `실제 ${rpo}분 / 목표 ${target}분` : "−"}
              verdict={scene.showRpo && rpo > target ? "미달" : ""}
            >
              <Target from={-target} to={0} show={scene.showRpo} />
              <Bar from={scene.point ?? 0} to={0} show={scene.showRpo} color="#2563eb" label={`자료의 공백 ${rpo}분`} />
              <div className="absolute top-0 h-full w-px bg-[#dc2626]" style={{ left: `${pct(0)}%` }} />
            </Row>

            <Row
              title="RTO · 업무 재개까지"
              value={scene.showRto ? "실제 80분 / 목표 60분" : "−"}
              verdict={scene.showRto ? "미달" : ""}
            >
              <Target from={0} to={60} show={scene.showRto} />
              <Bar from={0} to={80} show={scene.showRto} color="#7c3aed" label="업무 중단 80분" />
              <div className="absolute top-0 h-full w-px bg-[#dc2626]" style={{ left: `${pct(0)}%` }} />
              <div
                className={`absolute top-1/2 -translate-x-full -translate-y-1/2 pr-1 font-mono text-[10px] font-bold transition-opacity duration-300 motion-reduce:transition-none ${scene.showRto ? "opacity-100" : "opacity-0"}`}
                style={{ left: `${pct(0)}%` }}
              >
                12:00
              </div>
            </Row>

            <p className={`text-[11px] leading-5 text-muted-foreground transition-opacity duration-300 motion-reduce:transition-none ${scene.showRto ? "opacity-100" : "opacity-0"}`}>
              격리 복원과 기술 점검, 모의 급여 처리와 권한 확인, 일부 요청의 시험, 업무 재개 승인까지 걸린 시간을 합해 80분이다.
            </p>
          </div>
        );
      }}
    />
  );
}
