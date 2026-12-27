import type { ReactNode } from "react";
import SceneShell from "./SceneShell";
import TimeLanes, { type LaneRow } from "./TimeLanes";

/**
 * 본문 대응: #memory-fence — fence 범위 셋, fence만 둔 경우, 보통 flag의 race, release/acquire 전달, 재사용.
 * 가로는 진행 순서이며 시간 수치가 아닙니다. 의사코드 원리이고 flag 초기값 0은 본문 조건입니다.
 */
const SCOPES = [
  ["__threadfence_system", "system"],
  ["__threadfence", "device"],
  ["__threadfence_block", "block"],
] as const;

const DATA = { from: 0, to: 4, label: "data=7", tone: "send" } as const;

const SCENES: readonly { label: string; summary: string; note: string; lanes?: readonly LaneRow[] }[] = [
  { label: "순서가 적용되는 범위", summary: "block ⊂ device ⊂ system", note: "세 함수의 범위는 각각 블록, 장치, 시스템이다. 주소가 공유 메모리와 전역 메모리 중 어디에 속하는지와는 별개다." },
  {
    label: "펜스만 두면",
    summary: "읽는 쪽의 도착은 미정",
    note: "펜스는 호출한 스레드의 메모리 접근 순서를 정한다. 쓰는 쪽이 펜스를 지났어도 읽는 쪽이 어디까지 왔는지 알 수 없다. 읽을 시점도 정해지지 않는다.",
    lanes: [
      { name: "producer", segs: [DATA, { from: 4, to: 7, label: "fence", tone: "barrier" }, { from: 7, to: 14, label: "상대를 기다리지 않음", tone: "idle" }] },
      { name: "consumer", segs: [{ from: 1, to: 5, label: "읽기?", tone: "bad" }] },
    ],
  },
  {
    label: "일반 플래그를 더하면",
    summary: "동시 읽기와 쓰기로 데이터 경쟁",
    note: "펜스 뒤에서 일반 플래그를 동시에 읽고 쓰면 데이터 경쟁이 남아 동작이 정의되지 않을 수 있다. volatile로 바꿔도 원자적 연산의 보장을 얻지 못한다.",
    lanes: [
      { name: "producer", segs: [DATA, { from: 4, to: 7, label: "fence", tone: "barrier" }, { from: 7, to: 11, label: "flag=1", tone: "bad" }] },
      { name: "consumer", segs: [{ from: 7, to: 11, label: "플래그 읽기", tone: "bad" }] },
    ],
  },
  {
    label: "release → acquire",
    summary: "1을 본 뒤 data 읽기 → 7",
    note: "release로 1을 저장하면 앞선 쓰기가 그 뒤로 넘어가지 않는다. 같은 범위에서 acquire로 그 1을 확인한 뒤 data를 읽으면 읽기가 확인보다 앞서지 않는다. 플래그는 처음에 0이고 다른 쓰기와 충돌하지 않아야 한다. 7도 덮어쓰지 않는다.",
    lanes: [
      { name: "producer", segs: [DATA, { from: 4, to: 8, label: "flag=1 release", tone: "flag" }] },
      { name: "consumer", segs: [{ from: 0, to: 3, label: "0", tone: "idle" }, { from: 3, to: 6, label: "0", tone: "idle" }, { from: 8, to: 11, label: "1 봄", tone: "flag" }, { from: 11, to: 14, label: "7", tone: "run" }] },
    ],
  },
  {
    label: "다시 쓰려면",
    summary: "소비 완료 → 다음 세대",
    note: "앞의 예에서는 한 번만 값을 전달했다. 반복하려면 읽기 완료와 다음 회차까지 연결해야 한다. 그 전에 7을 덮어쓰면 안 된다.",
    lanes: [
      { name: "producer", segs: [DATA, { from: 4, to: 7, label: "공개", tone: "flag" }, { from: 11, to: 14, label: "다음 세대", tone: "send" }] },
      { name: "consumer", segs: [{ from: 7, to: 9, label: "7", tone: "run" }, { from: 9, to: 11, label: "소비 알림", tone: "flag" }] },
    ],
  },
];

function ScopeNest() {
  return (
    <div className="min-w-0">
      {SCOPES.reduceRight<ReactNode>(
        (inner, [fn, scope]) => (
          <div className="rounded-lg border border-border p-2 sm:p-3">
            <p className="break-words text-xs leading-5 sm:text-sm"><strong>{scope}</strong> · <code className="font-mono">{fn}</code></p>
            {inner && <div className="mt-2">{inner}</div>}
          </div>
        ),
        null,
      )}
    </div>
  );
}

export default function FencePublishViz() {
  return (
    <SceneShell
      eyebrow="값 공개하기"
      title="data=7 뒤에 펜스만 두면 언제 읽을 수 있을까?"
      description="의사 코드의 진행 순서를 가로로 그렸다. 시간 값은 정하지 않았다. 점선 칸은 안전하지 않은 접근이다."
      ariaLabel="펜스의 범위와 한계, 일반 플래그의 데이터 경쟁, release와 acquire로 값을 전달하고 다시 쓰는 조건"
      scenes={SCENES}
      render={(index) => {
        const lanes = SCENES[index].lanes;
        return lanes ? <TimeLanes lanes={lanes} max={14} /> : <ScopeNest />;
      }}
    />
  );
}
