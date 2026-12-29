import type { ReactNode } from "react";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #bundle — BundleState는 부모 상태 전체 snapshot이 아니라 변경분과 되돌림 기록이고,
 * bundle·cache에 없는 account는 backing database에서 읽는다.
 * 숫자는 본문 fixture: Alice 10 → 10 − 3 − 0.000021 = 6.999979, Bob 0 → 3 → 3 − 2 − 0.000021 = 0.999979, Carol 0 → 2.
 */

const SCENES: readonly {
  label: string;
  summary: string;
  note: string;
  read: string;
  cache: readonly { name: string; value: string }[];
  bundle: readonly { name: string; original: string; present: string }[];
}[] = [
  {
    label: "실행 전",
    summary: "비어 있는 변경 묶음과 캐시",
    note: "부모 상태는 데이터베이스에 있다. 세 사람의 계정은 아직 변경 묶음과 캐시에 없다.",
    read: "—",
    cache: [],
    bundle: [],
  },
  {
    label: "첫 거래에서 두 계정을 읽는다",
    summary: "캐시에 없어 데이터베이스 조회",
    note: "첫 송금에는 Alice와 Bob의 계정이 필요하다. 변경 묶음과 캐시에 없으므로 revm이 데이터베이스에서 읽어 캐시에 올린다.",
    read: "Alice, Bob ← DB",
    cache: [
      { name: "Alice", value: "10" },
      { name: "Bob", value: "0" },
    ],
    bundle: [],
  },
  {
    label: "첫 송금을 마친 뒤",
    summary: "Alice 6.999979 · Bob 3",
    note: "Alice가 3 ETH와 수수료 0.000021 ETH를 내고 Bob은 3 ETH를 받는다. 실행 중인 상태에 두 계정의 바뀐 잔액이 반영된다.",
    read: "—",
    cache: [
      { name: "Alice", value: "6.999979" },
      { name: "Bob", value: "3" },
    ],
    bundle: [],
  },
  {
    label: "Bob은 캐시, Carol은 저장소",
    summary: "Bob 0.999979 · Carol 2",
    note: "둘째 송금은 캐시에서 Bob의 새 잔액 3 ETH를 읽는다. Carol의 계정은 처음 읽으므로 데이터베이스에서 가져온다. Bob이 2 ETH와 수수료를 내면 0.999979 ETH가 남는다.",
    read: "Bob ← cache · Carol ← DB",
    cache: [
      { name: "Alice", value: "6.999979" },
      { name: "Bob", value: "0.999979" },
      { name: "Carol", value: "2" },
    ],
    bundle: [],
  },
  {
    label: "변경분을 합친다",
    summary: "BundleRetention::Reverts",
    note: "사후 변경을 마치고 BundleRetention::Reverts로 변경분을 합친다. 계정별로 변경 전후의 값과 되돌릴 기록이 남는다. 다른 계정까지 모두 복사하지 않으므로 나중에 변경 묶음과 캐시에서 찾지 못한 계정은 데이터베이스에서 읽는다.",
    read: "—",
    cache: [
      { name: "Alice", value: "6.999979" },
      { name: "Bob", value: "0.999979" },
      { name: "Carol", value: "2" },
    ],
    bundle: [
      { name: "Alice", original: "10", present: "6.999979" },
      { name: "Bob", original: "0", present: "0.999979" },
      { name: "Carol", original: "0", present: "2" },
    ],
  },
];

function Panel({ title, sub, children }: { title: string; sub: string; children: ReactNode }) {
  return (
    <div className="min-w-0 rounded-lg border border-border bg-background p-2">
      <p className="text-[10px] font-black tracking-[0.06em] text-muted-foreground">{title}</p>
      <p className="text-[10px] leading-4 text-muted-foreground">{sub}</p>
      <div className="mt-2 space-y-1">{children}</div>
    </div>
  );
}

function Line({ left, right, dim = false }: { left: string; right: string; dim?: boolean }) {
  return (
    <div className={`flex min-w-0 flex-col gap-0.5 rounded border px-1.5 py-1 font-mono text-[10px] sm:flex-row sm:items-baseline sm:justify-between sm:gap-2 sm:text-[11px] ${dim ? "border-dashed border-border text-muted-foreground" : "border-primary/60"}`}>
      <span className="break-words">{left}</span>
      <span className="break-words sm:text-right">{right}</span>
    </div>
  );
}

export default function BundleLookupViz() {
  return (
    <SceneShell
      eyebrow="변경 묶음의 범위"
      title="변경 묶음에 바뀐 계정의 값을 담는다"
      description="세 칸은 부모 상태가 있는 데이터베이스와 캐시, 변경 묶음이다. 캐시는 이번 실행에서 읽은 계정을 기억해 두는 메모리다. 예시 금액의 단위는 ETH다."
      note="세 사람의 잔액만 표시했다. 논스와 저장 공간, 코드와 포크별 시스템 계정의 변경은 생략했다."
      ariaLabel="두 차례 송금하며 데이터베이스에서 계정을 읽어 캐시에 올리고 변경분을 모은다."
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="rounded-lg border border-dashed border-border px-2 py-2 font-mono text-xs">
              <span className="text-muted-foreground">이번 장면의 읽기 · </span>
              <strong>{scene.read}</strong>
            </div>
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              <Panel title="BACKING DATABASE" sub="부모 상태 · 그대로">
                <Line left="Alice" right="10" />
                <Line left="Bob" right="0" />
                <Line left="Carol" right="0" />
                <Line left="그 밖의 계정" right="…" dim />
              </Panel>
              <Panel title="CACHE" sub="이미 읽은 계정">
                {[0, 1, 2].map((slot) => {
                  const row = scene.cache[slot];
                  return row ? <Line key={slot} left={row.name} right={row.value} /> : <Line key={slot} left="·" right="비어 있음" dim />;
                })}
              </Panel>
              <Panel title="BUNDLESTATE" sub="original → present · reverts">
                {[0, 1, 2].map((slot) => {
                  const row = scene.bundle[slot];
                  return row ? (
                    <Line key={slot} left={row.name} right={`${row.original} → ${row.present}`} />
                  ) : (
                    <Line key={slot} left="·" right="비어 있음" dim />
                  );
                })}
              </Panel>
            </div>
          </div>
        );
      }}
    />
  );
}
