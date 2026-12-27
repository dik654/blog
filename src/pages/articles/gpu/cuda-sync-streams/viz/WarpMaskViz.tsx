import SceneShell from "./SceneShell";

/**
 * 본문 대응: #warp-sync — 32개 lane, register 직접 교환과 메모리 전달, mask=0x3의 bit.
 * 칸 하나 = lane 하나. mask의 bit 0·1이 lane 0·1을 가리키므로 2⁰ + 2¹ = 3 = 0x3입니다.
 */
type Flow = readonly (readonly [string, "plain" | "good" | "bad" | "sync"])[];

const SCENES: readonly { label: string; summary: string; note: string; on: readonly number[]; off?: readonly number[]; bits?: string; flow: Flow }[] = [
  { label: "워프 하나", summary: "lane 0–31", on: [], flow: [["스레드 32개 = 워프 1개", "plain"], ["칸의 위치 = 레인", "plain"]], note: "NVIDIA GPU는 스레드 32개를 워프로 묶고 각 위치를 레인이라고 부른다." },
  { label: "레지스터에서 직접", summary: "0번 레인의 7 → 1번 레인", on: [0, 1], flow: [["lane 0 register 7", "plain"], ["__shfl_sync", "sync"], ["lane 1 register 7", "good"]], note: "레지스터는 스레드가 계산할 때 바로 쓰는 작은 저장 공간이다. 여기서 값을 직접 가져온다. _sync가 붙어도 임의의 메모리 쓰기를 다른 레인에 알리는 배리어로 쓸 수는 없다." },
  { label: "조건을 비트로", summary: "레인마다 한 비트", on: [0, 1], bits: "0000 … 0011", flow: [["레인별 참과 거짓", "plain"], ["__ballot_sync", "sync"], ["비트 집합", "good"]], note: "각 레인의 참과 거짓을 비트로 모은다. 0번과 1번만 참이라면 아래 두 비트만 1이다." },
  { label: "mask 0x3", summary: "2⁰ + 2¹ = 3 = 0x3", on: [0, 1], bits: "0000 … 0011", flow: [["bit 0 → lane 0", "good"], ["bit 1 → lane 1", "good"], ["호출자 비트 포함", "plain"]], note: "마스크의 비트는 참여할 레인을 가리킨다. 호출한 레인의 비트도 포함해야 한다. 0번과 1번이 참여하면 0x3이다." },
  { label: "메모리로 전달", summary: "쓰기 → __syncwarp(0x3) → 읽기", on: [0, 1], flow: [["0번이 공유 칸에 7 쓰기", "plain"], ["두 레인이 0x3으로 동기화", "sync"], ["1번이 7 읽기", "good"]], note: "공유 메모리를 거치면 __syncwarp(mask)로 참여 레인의 도착을 기다리고 메모리 접근 순서를 맞춘다. 레지스터에서 바로 값을 받는 셔플과 다르다." },
  { label: "상대가 빠지면", summary: "짝이 없는 호출", on: [0], off: [1], flow: [["0번만 0x3으로 호출", "plain"], ["1번은 호출하지 않음", "bad"], ["누락된 값은 사용 불가", "bad"]], note: "마스크에 든 레인 중 종료하지 않은 레인은 모두 같은 마스크로 해당 호출을 실행해야 한다. 셔플에서도 값을 내주는 레인이 참여해야 한다." },
];

const FLOW_TONE = {
  plain: "border-border text-foreground",
  good: "border-primary bg-primary/15 text-foreground",
  bad: "border-dashed border-red-600 text-red-700 dark:text-red-400",
  sync: "border-amber-600 text-amber-700 dark:text-amber-400",
} as const;

const LANES = Array.from({ length: 32 }, (_, id) => id);

export default function WarpMaskViz() {
  return (
    <SceneShell
      eyebrow="32칸 세기"
      title="0번과 1번 레인만 값을 주고받으면 마스크는 얼마일까?"
      description="한 칸은 레인 하나이고 숫자는 레인 번호다. 진한 칸은 참여하는 레인을, 점선 칸은 빠진 레인을 가리킨다."
      ariaLabel="워프의 레인 32개에서 셔플과 투표, 마스크 0x3과 __syncwarp로 값과 순서를 맞추는 과정"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-8 gap-1 sm:grid-cols-16">
              {LANES.map((id) => {
                const on = scene.on.includes(id);
                const off = scene.off?.includes(id);
                return (
                  <span
                    key={id}
                    className={`rounded-sm border py-0.5 text-center font-mono text-xs ${on ? "border-primary bg-primary font-bold text-primary-foreground" : off ? "border-dashed border-red-600 font-bold text-red-700 dark:text-red-400" : "border-border/70 text-muted-foreground"}`}
                  >
                    {id}
                  </span>
                );
              })}
            </div>
            <p className="mt-2 min-h-5 font-mono text-sm font-bold">{scene.bits ? `bit 31 → 0 : ${scene.bits}` : ""}</p>
            <ol className="mt-1 grid grid-cols-3 gap-1">
              {scene.flow.map(([text, tone]) => (
                <li key={text} className={`flex items-center justify-center rounded border px-1 py-1 text-center text-xs leading-4 ${FLOW_TONE[tone]}`}>{text}</li>
              ))}
            </ol>
          </div>
        );
      }}
    />
  );
}
