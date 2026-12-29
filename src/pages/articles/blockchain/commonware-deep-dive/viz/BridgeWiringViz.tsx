import type { ReactNode } from "react";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #assembly — validator는 indexer에 먼저 연결하고 인증 P2P network를 만든다.
 * channel 0 vote, 1 certificate, 2 resolver. Application mailbox 하나가
 * Simplex 설정의 automaton·relay·reporter 세 자리에 함께 들어간다.
 * 같은 mailbox라도 propose·verify·report는 다른 일이다.
 */
const SCENES = [
  { label: "연결 먼저", summary: "인덱서 연결 → 인증 P2P 네트워크", note: "검증자가 인덱서에 먼저 연결하고 인증 P2P 네트워크를 만든다. 바깥 점선은 각 실행 주체를 만드는 Runtime Context다." },
  { label: "채널 세 개", summary: "0 vote · 1 certificate · 2 resolver", note: "인증 P2P에는 합의 메시지 종류별로 채널 번호를 따로 등록한다. 인증한 노드 사이에서 이 합의 메시지만 전달한다." },
  { label: "수신함 하나와 역할 셋", summary: "automaton · relay · reporter → 같은 수신함", note: "애플리케이션을 만들 때 얻은 수신함 하나를 Simplex 설정의 세 자리에 넣는다. 따라서 Simplex에서 세 경로 모두 같은 애플리케이션으로 이어진다." },
  { label: "요청 세 종류", summary: "propose · verify · report", note: "같은 수신함으로 들어와도 요청에 따라 일이 다르다. propose는 새 요약값을 제공하고 verify는 요약값으로 블록을 확인한다. report는 공증이나 최종 확정과 같은 합의 활동을 알린다." },
] as const;

const CHANNELS = [
  ["0", "vote"],
  ["1", "certificate"],
  ["2", "resolver"],
] as const;
const SLOTS = ["automaton", "relay", "reporter"] as const;
const JOBS = [
  ["propose", "새 요약값 제공"],
  ["verify", "블록 확인"],
  ["report", "합의 활동 통지"],
] as const;

function Cell({ on, children, className = "" }: { on: boolean; children: ReactNode; className?: string }) {
  return (
    <div className={`min-w-0 rounded-lg border px-2 py-2 text-center transition-opacity duration-300 motion-reduce:transition-none ${on ? "border-primary bg-background" : "border-border bg-background opacity-40"} ${className}`}>
      {children}
    </div>
  );
}

export default function BridgeWiringViz() {
  return (
    <SceneShell
      eyebrow="브리지 구성"
      title="Simplex 설정의 세 자리에 한 수신함을 넣는다"
      description="검증자 프로그램이 실행 주체들을 연결하는 순서다. 메시지를 받아 실행 주체로 넘기는 입구가 수신함(mailbox)이다."
      ariaLabel="브리지의 검증자가 인덱서와 인증 P2P 채널, Simplex 설정과 애플리케이션 수신함을 연결하는 네 장면"
      scenes={SCENES}
      render={(active) => (
        <div className="min-w-0 rounded-xl border border-dashed border-slate-400 p-2 sm:p-4">
          <p className="text-[11px] font-bold text-muted-foreground">Runtime Context</p>
          <div className="mt-2 grid min-w-0 grid-cols-2 gap-2 sm:gap-3">
            <Cell on={active === 0}>
              <span className="block text-[10px] font-bold text-muted-foreground">① 먼저</span>
              <strong className="block break-keep text-xs sm:text-sm">인덱서 연결</strong>
            </Cell>
            <Cell on={active <= 1}>
              <span className="block text-[10px] font-bold text-muted-foreground">② 다음</span>
              <strong className="block break-keep text-xs sm:text-sm">인증 P2P 네트워크</strong>
            </Cell>
          </div>
          <div className="mt-2 grid min-w-0 grid-cols-3 gap-1.5 sm:gap-2">
            {CHANNELS.map(([n, kind]) => (
              <Cell key={n} on={active === 1}>
                <span className="block font-mono text-[10px] font-bold text-primary">channel {n}</span>
                <span className="block break-all text-[11px] sm:text-xs">{kind}</span>
              </Cell>
            ))}
          </div>
          <div className="mt-3 rounded-lg border border-border p-2">
            <p className="text-[11px] font-bold text-muted-foreground">Simplex 설정</p>
            <div className="mt-1.5 grid min-w-0 grid-cols-3 gap-1.5 sm:gap-2">
              {SLOTS.map((slot) => (
                <Cell key={slot} on={active === 2}>
                  <span className="block break-all font-mono text-[11px] sm:text-xs">{slot}</span>
                </Cell>
              ))}
            </div>
          </div>
          <svg viewBox="0 0 300 28" preserveAspectRatio="none" className="block h-7 w-full" aria-hidden="true">
            {[50, 150, 250].map((x) => (
              <line key={x} x1={x} y1={0} x2={150} y2={28} stroke={active >= 2 ? "#2563eb" : "#94a3b8"} strokeWidth={1.25} vectorEffect="non-scaling-stroke" opacity={active >= 2 ? 1 : 0.4} />
            ))}
          </svg>
          <Cell on={active >= 2}>
            <strong className="block text-xs sm:text-sm">애플리케이션 수신함 하나</strong>
            <span className="block text-[10px] text-muted-foreground">세 자리에서 같은 수신함으로 들어온 요청</span>
            <div className="mt-1.5 flex min-w-0 flex-wrap justify-center gap-1">
              {JOBS.map(([job, meaning]) => (
                <div key={job} className={`flex min-w-0 items-baseline gap-1.5 rounded-full border px-2 py-0.5 transition-opacity duration-300 motion-reduce:transition-none ${active === 3 ? "border-amber-600" : "border-border opacity-40"}`}>
                  <span className="font-mono text-[11px] font-bold sm:text-xs">{job}</span>
                  <span className="break-keep text-[10px] leading-4 text-muted-foreground sm:text-[11px]">{meaning}</span>
                </div>
              ))}
            </div>
          </Cell>
        </div>
      )}
    />
  );
}
