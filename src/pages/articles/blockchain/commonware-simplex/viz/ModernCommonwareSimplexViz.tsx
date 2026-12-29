import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "같은 블록 해시",
  "제안 검증",
  "Notarize",
  "Notarization",
  "Certification",
  "Journal",
  "Finalize",
  "Finalization",
] as const;

const NOTES = [
  "인덱서에 Random(42) 원문이 저장된 것을 확인했다. 이제 네 검증자에게 같은 값 hash(encode(Random(42)))를 담은 제안이 전달된다.",
  "검증자는 리더의 제안을 받아 라운드와 부모 블록, 제안 내용을 검사한다. 이 예에서는 세 명이 유효하다고 판단하고 나머지 한 명은 늦는다고 가정한다.",
  "A·B·C가 같은 라운드의 같은 해시에 지지표를 보낸다. n=4, f=1에서 정족수를 채우려면 서로 다른 세 명이 서명해야 한다.",
  "Batcher가 검증을 마친 표 세 장으로 지지 증서를 만든다. 이 해시를 지지하는 검증자가 정족수만큼 모였다. 블록을 확정하려면 아직 절차가 남아 있다.",
  "검증자마다 자기 애플리케이션에 같은 라운드와 해시를 보내 판정을 요청한다. 중앙에서 한 번에 판단해 주는 곳은 없다. A·B·C가 각자 true를 받았다고 가정한다.",
  "각 검증자는 자신의 판정 결과와 표를 저널에 기록한다. 전파 전에 저장을 마치면 재시작할 때 그 기록을 읽어 상태를 복구할 수 있다. 남은 결과가 없으면 다시 판정을 요청한다.",
  "A·B·C는 서로 충돌하는 제안이 없고 건너뛰기 표를 내지 않았는지 확인한다. 지지 증서와 애플리케이션의 승인까지 있어야 처음으로 확정표를 보낼 수 있다.",
  "검증을 마친 확정표 세 장이 모여 확정 증서가 된다. 합의로 이 해시를 확정했다. 애플리케이션의 상태 변경이나 클라이언트의 성공 응답은 따로 확인해야 한다.",
] as const;

const VOTERS = ["A", "B", "C", "D"] as const;

function statusFor(active: number, index: number) {
  if (active === 0) return "해시 수신";
  if (active === 1) return index < 3 ? "제안 확인" : "전달 지연";
  if (active === 2) return index < 3 ? "지지표 전송" : "전달 지연";
  if (active === 3) return index < 3 ? "지지 증서 확인" : "뒤늦게 관찰";
  if (active === 4) return index < 3 ? "certify=true" : "판정 대기";
  if (active === 5) return index < 3 ? "journal sync" : "아직 대기";
  if (active === 6) return index < 3 ? "확정표 전송" : "아직 대기";
  return index < 3 ? "확정 증서 확인" : "증서 수신 가능";
}

function isActive(active: number, index: number) {
  return active === 0 || index < 3 || active >= 3;
}

export function SimplexFinalizationViz() {
  const scenes = useAnimatedScenes(SCENES.length, 4300, { loop: false });
  const active = scenes.active;
  const certificate = active < 3 ? "없음" : active < 7 ? "Notarization" : "Finalization";

  return (
    <VizFrame
      eyebrow="블록 해시 하나 추적 · n=4, f=1"
      title="지지표 세 장이 모이면 각자 판정을 받아 확정표를 보낸다"
      description="앞서 살펴본 Random(42)의 해시가 제안에 담겨 확정 증서를 얻을 때까지 따라가 보자."
      note="정족수가 채워지는 과정을 보여 주려고 D가 늦는다고 가정했다. 특정 검증자만 항상 늦게 참여하는 규칙은 없다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-simplex-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Simplex가 해시 하나에 대한 지지표와 검증자별 판정을 거쳐 확정 증서를 만드는 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-px bg-border p-px text-[10px] sm:text-xs">
          <div className="min-w-0 bg-background px-3 py-2">
            <span className="font-bold text-muted-foreground">PAYLOAD</span>
            <strong className="ml-2 break-all font-mono">hash(encode(Random(42)))</strong>
          </div>
          <div className="bg-background px-3 py-2 text-right">
            <span className="font-bold text-muted-foreground">CERT</span>
            <strong className="ml-2 text-primary">{certificate}</strong>
          </div>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="검증자별 상태">
          {VOTERS.map((voter, index) => (
            <div
              key={voter}
              className={`min-w-0 border px-2 py-2 transition-colors sm:px-3 sm:py-3 ${
                isActive(active, index)
                  ? index < 3
                    ? "border-primary/55 bg-primary/[0.05]"
                    : "border-border bg-background"
                  : "border-border bg-background text-muted-foreground"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <strong className="text-xs text-primary">검증자 {voter}</strong>
                <span className="text-[9px] text-muted-foreground">{index < 3 ? "정족수" : "지연"}</span>
              </div>
              <p className="mt-2 break-keep text-[11px] font-bold leading-5 sm:text-xs">{statusFor(active, index)}</p>
              <div className="mt-2 border-t border-border/70 pt-2 text-[9px] leading-4 text-muted-foreground sm:text-[10px]">
                <span className="block">Application · {active >= 4 && index < 3 ? "true" : "—"}</span>
                <span className="block">Journal · {active >= 5 && index < 3 ? "synced" : "—"}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-px bg-border p-px text-center text-[10px] leading-4 sm:grid-cols-4 sm:text-[11px]">
          {([
            ["notarize", active >= 2 ? "3/3" : "0/3"],
            ["notarization", active >= 3 ? "완성" : "대기"],
            ["finalize", active >= 6 ? "3/3" : "0/3"],
            ["finalization", active >= 7 ? "완성" : "대기"],
          ] as const).map(([label, value]) => (
            <div key={label} className="min-w-0 bg-background px-1.5 py-2">
              <span className="block font-mono text-muted-foreground">{label}</span>
              <strong className="mt-1 block break-keep">{value}</strong>
            </div>
          ))}
        </div>

        <div className="mt-3 border-l-2 border-primary/50 pl-3 sm:mt-4 sm:pl-4">
          <p className="text-[10px] font-black text-primary">{String(active + 1).padStart(2, "0")} · {SCENES[active]}</p>
          <p className="mt-1 min-h-24 break-keep text-xs leading-5 text-muted-foreground sm:min-h-14 sm:text-sm sm:leading-6">{NOTES[active]}</p>
        </div>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["digest", "검증", "N 표", "N 증서", "판정", "기록", "F 표", "F 증서"]}
          playLabel="Simplex 확정 과정 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}

export function QuorumIntersectionViz() {
  return (
    <VizFrame
      eyebrow="서명자 비교 · n=4, q=3"
      title="세 명씩 두 집단을 고르면 최소 두 명이 겹친다"
      description="검증자 네 명 중에서 Q₁과 Q₂에 각각 세 명씩 고르면 양쪽에 모두 속한 사람이 생긴다."
      note="색으로 각 검증자가 속한 집단을 표시했다. 원문이 남아 있는지, 애플리케이션이 블록을 실행했는지는 이 그림만으로 알 수 없다."
      canvasClassName="p-3 sm:p-5"
    >
      <div className="grid grid-cols-4 gap-2 text-center" aria-label="Q1과 Q2 양쪽에 속한 검증자">
        {([
          ["A", "Q₁"],
          ["B", "Q₁ ∩ Q₂"],
          ["C", "Q₁ ∩ Q₂"],
          ["D", "Q₂"],
        ] as const).map(([name, membership], index) => (
          <div key={name} className={`min-w-0 border px-1.5 py-3 ${index === 1 || index === 2 ? "border-primary bg-primary/[0.06]" : "border-border bg-background"}`}>
            <strong className="font-mono text-base">{name}</strong>
            <span className="mt-1 block break-keep text-[9px] font-bold text-muted-foreground sm:text-xs">{membership}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-px bg-border p-px text-center text-xs">
        <p className="bg-background px-2 py-3"><strong className="block text-primary">Q₁</strong>A · B · C</p>
        <p className="bg-background px-2 py-3"><strong className="block text-primary">교집합</strong>B · C = 2명</p>
        <p className="bg-background px-2 py-3"><strong className="block text-primary">Q₂</strong>B · C · D</p>
      </div>
    </VizFrame>
  );
}

export function SimplexFailureViz() {
  const rows = [
    ["certify=false 또는 시간 초과", "nullify vote", "세 표", "Nullification", "next_term_start(v)"],
    ["판정 채널 오류", "false로 바꾸지 않음", "결과 없음", "restart/replay", "판정 재요청"],
  ] as const;
  return (
    <VizFrame
      eyebrow="실패 분기"
      title="명시적으로 거절한 경우와 판정이 오지 않은 경우"
      description="판정 결과가 false이거나 시간이 다 되면 현재 구간을 건너뛸 증서를 만든다. 결과 채널에서 오류가 났다면 영구 거절로 기록하지 않고 복구 후 판정을 다시 요청한다."
      note="다음 구간의 시작점은 next_term_start(v)로 구한다. term_length=1이면 next_term_start(v)는 v+1이다."
      canvasClassName="p-2 sm:p-5"
    >
      <div className="space-y-2" aria-label="Simplex에서 판정 거절과 채널 오류를 처리하는 두 절차">
        {rows.map((row, rowIndex) => (
          <div key={row[0]} className="grid grid-cols-[repeat(5,minmax(0,1fr))] gap-px bg-border p-px text-center text-[9px] leading-4 sm:text-xs sm:leading-5">
            {row.map((cell, index) => (
              <div key={cell} className={`min-w-0 bg-background px-1.5 py-3 ${index === 0 || index === 3 ? "font-bold" : "text-muted-foreground"}`}>
                {index > 0 && <span className="mb-1 block text-primary" aria-hidden>→</span>}
                <span className="break-keep">{cell}</span>
              </div>
            ))}
            <span className="sr-only">{rowIndex === 0 ? "인증 실패 경로" : "채널 오류 복구 경로"}</span>
          </div>
        ))}
      </div>
    </VizFrame>
  );
}
