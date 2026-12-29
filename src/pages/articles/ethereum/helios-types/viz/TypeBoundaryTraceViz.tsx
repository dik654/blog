import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const LABELS = [
  "전체 경로",
  "JSON 도착",
  "포크 구분",
  "Electra 타입",
  "Merkle 증명",
  "서명 검증",
  "검증 통과",
] as const;

const NOTES = [
  "U1422는 비콘 API로 받은 JSON이다. 러스트 자료형에 맞춰 읽고 공통 입력으로 바꾼 뒤 SSZ 구조에 맞는 머클 증명과 서명을 확인한다.",
  "get_updates가 응답 바이트를 serde_json으로 읽는다. HTTP로 받는 형식은 JSON이고 객체의 루트를 확인할 때 SSZ를 쓴다.",
  "Serde의 untagged 열거형은 포크 표지 없이 항목과 FixedVector의 길이를 본다. Base의 길이로는 U1422를 읽을 수 없다.",
  "일렉트라에서 다음 위원회의 경로는 값 6개, 확정 기록은 7개다. 실행 경로는 4개다. 자료형이 이 길이를 정한다. 이제 GenericUpdate로 통일한다.",
  "객체의 SSZ 루트와 옆 노드의 값으로 SHA-256을 반복해 계산한다. state_root 또는 body_root와 비교해 결과가 다르면 거절한다.",
  "서명 슬롯으로 기간을 정하고 직전 슬롯으로 포크 버전을 고른다. 참여 비트에 해당하는 위원의 공개 키를 모아 서명 도메인에서 집계 서명을 확인한다.",
  "검증 함수는 Ok(())를 돌려준다. 검증된 U1422를 적용해 잠정 헤더나 확정 헤더, 위원회를 바꾸려면 갱신 조건을 따로 살펴야 한다.",
] as const;

type Stage = "idle" | "active" | "done";

function stage(active: number, at: number): Stage {
  if (active < at) return "idle";
  if (active === at) return "active";
  return "done";
}

const STEPS = [
  ["HTTP", "Beacon API JSON", "응답 본문의 바이트"],
  ["DECODE", "serde_json + untagged", "Base 또는 Electra"],
  ["TYPE", "Update::Electra", "branch 6 · 7 · 4"],
  ["PROOF", "SSZ 트리 해시", "두 루트 대조"],
  ["SIGN", "period · domain · BLS", "참여자 키 확인"],
  ["OUTPUT", "Ok(())", "Store는 아직 그대로"],
] as const;

function Step({
  index,
  active,
  code,
  title,
  detail,
}: {
  index: number;
  active: number;
  code: string;
  title: string;
  detail: string;
}) {
  const current = stage(active, index + 1);
  return (
    <div
      className={`min-w-0 border px-3 py-3 ${
        current === "active"
          ? "border-primary bg-primary/[0.055]"
          : current === "done"
            ? "border-foreground/30 bg-background"
            : "border-border bg-background"
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-xs font-black text-muted-foreground">
          {String(index + 1).padStart(2, "0")} · {code}
        </span>
        <span className={`font-mono text-xs font-bold ${current === "active" ? "text-primary" : "text-muted-foreground"}`}>
          {current === "active" ? "확인 중" : current === "done" ? "통과" : "대기"}
        </span>
      </div>
      <strong className="mt-1.5 block break-keep [overflow-wrap:anywhere] text-xs leading-5">{title}</strong>
      <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{detail}</p>
    </div>
  );
}

function CompactScene({ active }: { active: number }) {
  const summaries = [
    ["U1422 한 건", "JSON → 자료형 → 증명 → 서명 → 후보", "전송 형식과 SSZ 루트를 구분한다."],
    ["HTTP 응답", "application/json · data: Update", "get_updates는 serde_json::from_slice를 호출한다."],
    ["구조로 선택", "Base × · Electra ✓", "다음 위원회 U6와 확정 기록 U7이 Electra 구조에 맞는다."],
    ["고정된 모양", "next 6 · finality 7 · execution 4", "FixedVector의 길이를 확인한 뒤 GenericUpdate로 바꾼다."],
    ["Root 재구성", "leaf root + siblings → trusted root", "길이와 옆 값의 순서가 맞고 두 루트가 같아야 한다."],
    ["서명 문맥", "기간 1422 · 버전 0x05000000", "선택한 공개 키로 해당 도메인의 집계 서명을 확인한다."],
    ["검증 결과", "Ok(()) · U1422", "U1422가 검증을 통과했다. 헤더와 위원회는 그대로다."],
  ] as const;
  const [label, title, detail] = summaries[active];
  return (
    <div className="grid gap-3">
      <div className="border border-primary bg-primary/[0.045] px-3 py-3">
        <p className="font-mono text-xs font-black text-muted-foreground">
          {String(active + 1).padStart(2, "0")} / {LABELS.length} · {label}
        </p>
        <strong className="mt-1.5 block break-keep [overflow-wrap:anywhere] text-sm leading-5">{title}</strong>
        <p className="mt-2 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">{detail}</p>
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 border-y border-border px-2 py-3 text-center">
        <div>
          <p className="font-mono text-xs font-black text-muted-foreground">TRANSPORT</p>
          <p className="mt-1 text-xs font-bold">HTTP JSON</p>
        </div>
        <span aria-hidden className="text-primary">→</span>
        <div>
          <p className="font-mono text-xs font-black text-muted-foreground">CONSENSUS</p>
          <p className="mt-1 text-xs font-bold">SSZ root · BLS</p>
        </div>
      </div>
    </div>
  );
}

function BranchTable({ active }: { active: number }) {
  const typed = active >= 3;
  return (
    <div className="grid gap-px bg-border p-px text-xs">
      <div className="grid grid-cols-[minmax(0,1fr)_4rem_4rem] bg-muted/35 px-2 py-2 font-bold text-muted-foreground">
        <span>증거</span><span className="text-center">Base</span><span className="text-center">Electra</span>
      </div>
      {[
        ["next committee", "5", "6"],
        ["finality", "6", "7"],
        ["execution", "4", "4"],
      ].map(([label, base, electra]) => (
        <div key={label} className="grid grid-cols-[minmax(0,1fr)_4rem_4rem] bg-background px-2 py-2">
          <span className="break-keep [overflow-wrap:anywhere] font-medium">{label}</span>
          <span className={`text-center font-mono ${typed ? "text-muted-foreground/55" : "text-foreground"}`}>{base}</span>
          <span className={`text-center font-mono font-bold ${typed ? "text-primary" : "text-muted-foreground"}`}>{electra}</span>
        </div>
      ))}
    </div>
  );
}

export default function TypeBoundaryTraceViz() {
  const scenes = useAnimatedScenes(LABELS.length, 7600, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="Helios 0.11.1 · Update U1422"
      title="JSON으로 받은 일렉트라 갱신 자료를 확인하는 순서"
      description="HTTP 본문에서 자료형을 고르고 머클 증명과 BLS 서명을 확인한다. 그림에 초점을 두면 방향키로도 장면을 바꿀 수 있다."
      note="U1422는 일렉트라가 시작한 에포크 364,032와 위원회 기간 1,422를 설명하기 위해 붙인 이름이다. 실제 응답을 측정하지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-helios-type-scene={active}
        tabIndex={0}
        role="group"
        aria-label="Beacon API JSON이 검증된 GenericUpdate 후보가 되는 일곱 장면"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="flex min-h-8 items-center justify-between border-b border-border px-1">
          <strong className="text-xs">{String(active + 1).padStart(2, "0")} · {LABELS[active]}</strong>
          <span className="font-mono text-xs text-muted-foreground">U1422 · {active + 1}/{LABELS.length}</span>
        </div>

        <div className="mt-3 xl:hidden">
          <CompactScene active={active} />
        </div>

        <div className="mt-3 hidden gap-4 xl:grid xl:grid-cols-[minmax(0,1.35fr)_minmax(0,0.78fr)]">
          <div className="grid grid-cols-2 gap-2">
            {STEPS.map(([code, title, detail], index) => (
              <Step key={code} index={index} active={active} code={code} title={title} detail={detail} />
            ))}
          </div>

          <div className="grid content-start gap-3">
            <div className="border-y border-border px-3 py-3">
              <p className="font-mono text-xs font-black text-muted-foreground">FORK CONTEXT</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-bold">slot 11,649,024 · epoch 364,032 · period 1,422</p>
              <p className="mt-1 text-xs leading-4 text-muted-foreground">mainnet Electra · fork version 0x05000000</p>
            </div>
            <BranchTable active={active} />
            <div className={`border px-3 py-3 ${active >= 6 ? "border-primary bg-primary/[0.045]" : "border-border"}`}>
              <p className="font-mono text-xs font-black text-muted-foreground">STATE BOUNDARY</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs font-bold">{active >= 6 ? "후보 U1422 준비" : "검증 중"}</p>
              <p className="mt-1 break-keep [overflow-wrap:anywhere] text-xs leading-4 text-muted-foreground">모든 장면에서 LightClientStore는 그대로다.</p>
            </div>
          </div>
        </div>

        <AnimatedSceneControls
          labels={LABELS}
          active={active}
          playing={scenes.playing}
          reducedMotion={scenes.reducedMotion}
          setActive={scenes.setActive}
          setPlaying={scenes.setPlaying}
          playLabel="과정 재생"
        />
      </div>

      <StaticSceneList labels={LABELS} notes={NOTES} />
    </VizFrame>
  );
}
