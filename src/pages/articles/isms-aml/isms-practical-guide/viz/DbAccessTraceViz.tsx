import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/** #access-db · 신청부터 작업 기록까지 연결하고 관리 화면과 복제본의 권한을 대조한다. */
const BLUE = "#2563eb";
const AMBER = "#d97706";
const MUTED = "#cbd5e1";

const BYPASS = ["다른 포트", "관리 화면", "복제본", "백업"] as const;

interface Scene {
  label: string;
  summary: string;
  note: string;
  focus: "request" | "credential" | "log" | "bypass";
}

const SCENES: readonly Scene[] = [
  {
    label: "개인 계정으로 신청",
    summary: "접속 목적과 권한 기록",
    note: "운영자가 접속 관문에서 개인 계정으로 본인임을 확인한다. 신청서에 접속 목적과 대상 DB, 필요한 권한과 허용 시간을 적는다.",
    focus: "request",
  },
  {
    label: "승인을 받은 뒤에만 접속",
    summary: "승인과 발급, 만료",
    note: "승인 전에는 접속할 자격이 없다. 승인을 받은 뒤에도 신청서에 적은 시간 동안만 접속할 수 있다.",
    focus: "credential",
  },
  {
    label: "감사 기록 한 줄을 읽는다",
    summary: "신청자와 실제 실행 내역",
    note: "개인 계정과 신청 번호, 접속 위치를 대조한다. 세션 번호로 어떤 작업을 했는지, 대상과 결과, 시각과 적용한 정책 버전을 찾는다.",
    focus: "log",
  },
  {
    label: "다른 경로도 살핀다",
    summary: "관리 화면과 복제본, 백업",
    note: "다른 포트나 클라우드 관리 화면에서도 같은 승인이 필요한지 확인한다. 복제본과 백업을 읽은 내역도 개인 계정까지 추적할 수 있어야 한다.",
    focus: "bypass",
  },
];

function Node({ label, active }: { label: string; active: boolean }) {
  return (
    <span
      className={`min-w-0 rounded-md border px-2 py-1 text-center text-[11px] leading-4 sm:text-xs ${active ? "font-semibold" : "text-muted-foreground"}`}
      style={{ borderColor: active ? BLUE : MUTED }}
    >
      {label}
    </span>
  );
}

function Fields({ items, color }: { items: readonly string[]; color: string }) {
  return (
    <ul className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li key={item} className="rounded-md border px-2 py-0.5 text-[11px] sm:text-xs" style={{ borderColor: color }}>
          {item}
        </li>
      ))}
    </ul>
  );
}

const PANELS = [
  <div key="request" className="space-y-2">
    <p className="text-xs font-semibold sm:text-sm">접속 신청서</p>
    <Fields items={["접속 목적", "대상 DB", "필요한 권한", "허용 시간"]} color={BLUE} />
  </div>,
  <div key="credential" className="space-y-2">
    <p className="text-xs font-semibold sm:text-sm">시간 순서</p>
    <ol className="grid grid-cols-3 gap-1 text-center text-[11px] sm:text-xs">
      <li className="rounded-md border px-1 py-1" style={{ borderColor: MUTED }}>
        승인 전<span className="block text-muted-foreground">접속 불가</span>
      </li>
      <li className="rounded-md border px-1 py-1" style={{ borderColor: BLUE }}>
        승인 후<span className="block">한시적 접속</span>
      </li>
      <li className="rounded-md border px-1 py-1" style={{ borderColor: MUTED }}>
        만료<span className="block text-muted-foreground">더 쓸 수 없음</span>
      </li>
    </ol>
  </div>,
  <div key="log" className="space-y-2">
    <p className="text-xs font-semibold sm:text-sm">한 줄에 연결되는 값</p>
    <Fields items={["누가", "신청 번호", "어디에서"]} color={BLUE} />
    <Fields items={["세션 번호", "행위 유형", "대상", "결과", "시각", "정책 버전"]} color={MUTED} />
  </div>,
  <div key="bypass" className="space-y-2">
    <p className="text-xs font-semibold sm:text-sm">경로마다 시험할 질문</p>
    <p className="text-[11px] text-muted-foreground sm:text-xs">어느 경로에서든 네 가지를 확인할 수 있을까?</p>
    <Fields items={["개인 계정", "승인", "시간 제한", "감사 기록"]} color={AMBER} />
  </div>,
];

export default function DbAccessTraceViz() {
  return (
    <SceneShell
      eyebrow="DB 접속 내역"
      title="접속을 신청한 사람이 실제로 무엇을 했을까?"
      description="윗줄은 승인된 경로다. 아래 네 경로에도 같은 권한 규칙이 적용되는지 확인한다."
      ariaLabel="운영자의 개인 계정과 승인 기록에서 DB 작업을 찾고 다른 네 경로의 권한을 점검하는 과정"
      scenes={SCENES}
      render={(active) => {
        const focus = SCENES[active].focus;
        return (
          <div className="min-w-0 space-y-4">
            <div className="space-y-2">
              <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-1">
                <Node label="개인 계정" active={focus === "request" || focus === "log"} />
                <span className="text-xs text-muted-foreground" aria-hidden>→</span>
                <Node label="접속 관문" active={focus !== "bypass"} />
                <span className="text-xs text-muted-foreground" aria-hidden>→</span>
                <Node label="운영 DB" active={focus === "credential" || focus === "log" || focus === "bypass"} />
              </div>
              <div className="grid grid-cols-2 gap-1 sm:grid-cols-4">
                {BYPASS.map((path) => (
                  <span
                    key={path}
                    className={`rounded-md border border-dashed px-2 py-1 text-center text-[11px] sm:text-xs ${focus === "bypass" ? "font-semibold" : "text-muted-foreground/60"}`}
                    style={{ borderColor: focus === "bypass" ? AMBER : MUTED }}
                  >
                    {path} 경유 접근 ?
                  </span>
                ))}
              </div>
            </div>
            <StableSceneStack active={active} scenes={PANELS} className="rounded-lg border border-border/80 px-3 py-3" />
          </div>
        );
      }}
    />
  );
}
