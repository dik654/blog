import type { ReactNode } from "react";
import TcbSceneShell from "./TcbSceneShell";

/**
 * 본문 대응: #secure-measured-boot — Secure Boot는 허용 여부만 정하고,
 * Measured Boot는 PCR_i = H(PCR_{i-1} || H(e_i))로 실제 선택과 순서를 접는다.
 * bootloader A·B와 revoked image는 장면을 위한 이름이다(가정).
 */
const SCENES = [
  {
    label: "보안 부팅과 실행 허가",
    summary: "A와 B 허용 · 철회한 이미지 차단",
    note: "보안 부팅은 다음 이미지의 서명과 허용·철회 정책을 확인해 실행 여부를 결정한다. 부트로더 A와 B가 모두 허용 대상이라면 둘 중 어느 쪽이든 실행할 수 있다. 여기까지는 실제로 무엇을 실행했는지 기록이 남지 않는다.",
  },
  {
    label: "측정 부팅 1 · 펌웨어",
    summary: "PCR₁ = H(PCR₀ ‖ H(펌웨어))",
    note: "측정 부팅은 실행 여부를 결정하지 않고 실제로 선택한 항목을 기록한다. 초기값 PCR₀ 뒤에 펌웨어의 해시값을 붙이고 다시 해시를 계산하면 PCR₁이다. 이벤트 로그에는 ‘펌웨어’라는 설명이 한 줄 남는다.",
  },
  {
    label: "측정 부팅 2 · 부트로더 A",
    summary: "PCR₂ = H(PCR₁ ‖ H(A))",
    note: "PCR₁ 뒤에 부트로더 A의 해시값을 붙여 다시 계산한다. 펌웨어 다음에 A를 측정한 순서가 PCR₂에 반영된다.",
  },
  {
    label: "B를 실행한 경우",
    summary: "H(PCR₁ ‖ H(B)) · A와 다른 값",
    note: "보안 부팅에서는 A와 B를 모두 허용했다. 측정 부팅에서는 H(A) 자리에 H(B)가 들어가 PCR₂도 달라진다. 이 차이로 실제로 고른 이미지를 구별한다.",
  },
  {
    label: "순서를 뒤집은 경우",
    summary: "같은 두 해시값, 보통 다른 PCR₂",
    note: "부트로더를 먼저 측정하고 펌웨어를 나중에 측정하면 안쪽과 바깥쪽 상자의 항목이 바뀐다. 같은 두 해시값도 최종 PCR 값은 보통 달라진다. 최종값만으로는 측정 항목을 복원할 수 없어 순서를 설명하는 이벤트 로그가 필요하다.",
  },
] as const;

function Chip({ children, tone = "plain" }: { children: ReactNode; tone?: "plain" | "accent" | "changed" }) {
  const cls =
    tone === "accent"
      ? "border-[#2563eb] text-[#1d4ed8] dark:text-[#93c5fd]"
      : tone === "changed"
        ? "border-[#d97706] text-[#b45309] dark:text-[#fbbf24]"
        : "border-border text-foreground";
  return <span className={`inline-block rounded-md border bg-background px-2 py-1 font-mono text-xs ${cls}`}>{children}</span>;
}

/** H( inner ‖ digest ) 한 번의 extend를 상자 하나로 그립니다. 안쪽 상자가 이전 PCR입니다. */
function Fold({ name, inner, digest, tone }: { name: string; inner: ReactNode; digest: ReactNode; tone: "plain" | "accent" | "changed" }) {
  return (
    <div className="min-w-0 rounded-lg border border-border p-2 sm:p-3">
      <p className="text-xs font-bold text-muted-foreground">
        {name} = H( … ‖ … )
      </p>
      <div className="mt-2 flex min-w-0 flex-wrap items-center gap-2">
        <div className="min-w-0 w-full sm:w-auto sm:flex-1">{inner}</div>
        <span className="font-mono text-xs text-muted-foreground">‖</span>
        <Chip tone={tone}>{digest}</Chip>
      </div>
    </div>
  );
}

function EventLog({ rows }: { rows: readonly string[] }) {
  return (
    <div className="min-w-0 rounded-lg border border-dashed border-border p-3">
      <p className="text-xs font-bold text-muted-foreground">이벤트 로그</p>
      <ol className="mt-2 space-y-1 text-xs">
        {rows.map((row, index) => (
          <li key={row} className="font-mono">
            {index + 1}. {row}
          </li>
        ))}
      </ol>
    </div>
  );
}

function SecureBootPanel() {
  const rows = [
    ["부트로더 A", "허용 목록에 있음", "실행 허용", "#16a34a"],
    ["부트로더 B", "허용 목록에 있음", "실행 허용", "#16a34a"],
    ["승인을 철회한 이미지", "철회 목록에 있음", "실행 차단", "#dc2626"],
  ] as const;
  return (
    <div className="grid min-w-0 gap-3">
      {rows.map(([name, reason, verdict, color]) => (
        <div key={name} className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg border border-border p-3">
          <div className="min-w-0">
            <p className="font-mono text-sm font-semibold">{name}</p>
            <p className="text-xs text-muted-foreground">서명 검사 · {reason}</p>
          </div>
          <span className="rounded-md border px-2 py-1 text-xs font-bold" style={{ borderColor: color, color }}>
            {verdict}
          </span>
        </div>
      ))}
      <p className="text-xs text-muted-foreground">보안 부팅 기록만으로는 A와 B 중 어느 쪽을 실행했는지 알 수 없다.</p>
    </div>
  );
}

function Stage({ fold, log }: { fold: ReactNode; log: readonly string[] }) {
  return (
    <div className="grid min-w-0 gap-3 lg:grid-cols-[minmax(0,1fr)_10rem]">
      <div className="min-w-0">{fold}</div>
      <EventLog rows={log} />
    </div>
  );
}

const PCR0 = <Chip>PCR₀ (초기값)</Chip>;

function render(active: number) {
  if (active === 0) return <SecureBootPanel />;
  if (active === 1) return <Stage fold={<Fold name="PCR₁" inner={PCR0} digest="H(펌웨어)" tone="accent" />} log={["펌웨어"]} />;
  if (active === 2 || active === 3) {
    const isB = active === 3;
    return (
      <Stage
        fold={
          <Fold
            name="PCR₂"
            inner={<Fold name="PCR₁" inner={PCR0} digest="H(펌웨어)" tone="plain" />}
            digest={isB ? "H(B)" : "H(A)"}
            tone={isB ? "changed" : "accent"}
          />
        }
        log={["펌웨어", isB ? "부트로더 B" : "부트로더 A"]}
      />
    );
  }
  return (
    <div className="grid min-w-0 gap-3">
      <div className="min-w-0">
        <p className="mb-2 text-xs font-bold text-muted-foreground">펌웨어 → 부트로더 A</p>
        <Fold name="PCR₂" inner={<Fold name="PCR₁" inner={PCR0} digest="H(펌웨어)" tone="plain" />} digest="H(A)" tone="plain" />
      </div>
      <div className="min-w-0">
        <p className="mb-2 text-xs font-bold text-muted-foreground">부트로더 A → 펌웨어</p>
        <Fold name="PCR₂" inner={<Fold name="PCR₁" inner={PCR0} digest="H(A)" tone="changed" />} digest="H(펌웨어)" tone="changed" />
      </div>
    </div>
  );
}

export default function PcrExtendOrderViz() {
  return (
    <TcbSceneShell
      eyebrow="보안 부팅과 측정 부팅"
      title="두 이미지를 모두 허용해도 PCR에는 실제로 고른 이미지와 측정 순서가 반영된다"
      description="PCR(Platform Configuration Register)은 신뢰 플랫폼 모듈(TPM) 안에서 측정값을 쌓는 레지스터다. 여기서는 값을 덮어쓰지 않고 확장한다. 현재 값 뒤에 새 항목의 해시값을 붙인 다음(‖) 해시를 다시 계산하는 연산이다. 상자 하나는 확장 한 번을, 안쪽 상자는 이전 PCR 값을 나타낸다. 부트로더 A와 B, 승인을 철회한 이미지는 설명을 위해 가정했다."
      ariaLabel="보안 부팅에서 허용한 이미지와 측정 부팅에서 선택과 순서에 따라 달라지는 PCR 값"
      scenes={SCENES}
      render={render}
    />
  );
}
