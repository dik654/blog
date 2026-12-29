import SceneShell from "./SceneShell";

/**
 * 본문 대응: #graph-vs-megakernel — graph·megakernel 하나·경계 일부 남기기를 같은 operator 열에서 비교.
 * operator 열과 register 요구(128·96·128·40·40·40)는 그림용 가정. 각 kernel 의 register = 묶음 최대값.
 * warp = floor(65,536 ÷ (register × 32)): 128 → 16, 96 → 21, 40 → 51.
 */
const OPS: readonly { name: string; need: number }[] = [
  { name: "곱", need: 128 },
  { name: "주", need: 96 },
  { name: "곱", need: 128 },
  { name: "정", need: 40 },
  { name: "정", need: 40 },
  { name: "정", need: 40 },
];

const warps = (registers: number) => Math.floor(65536 / (registers * 32));

const SCENES: readonly { label: string; summary: string; note: string; groups: readonly (readonly number[])[] }[] = [
  { label: "CUDA 그래프", summary: "커널 6개와 경계 5곳", groups: [[0], [1], [2], [3], [4], [5]], note: "연산마다 필요한 만큼 레지스터를 쓴다. 그래프를 쓰면 호출은 2.1µs에서 1.3µs로 줄어든다. 앞 커널의 마지막 블록을 기다리는 의존 관계는 그대로다." },
  { label: "모두 합치기", summary: "커널 1개와 경계 0곳", groups: [[0, 1, 2, 3, 4, 5]], note: "순전파당 한 번만 호출한다. 마지막 블록을 기다리는 시간도 끝에 남는다. 정규화도 128개씩 잡으면서 워프가 최대 51개에서 16개로 준다. 카운터 대기와 코드가 커지는 비용도 든다." },
  { label: "한 곳 남기기", summary: "커널 2개와 경계 1곳", groups: [[0, 1, 2], [3, 4, 5]], note: "정규화를 분리하면 두 번째 커널은 레지스터 40개씩 잡으므로 워프가 최대 51개 들어간다. 대신 호출과 마지막 대기가 한 번 더 생긴다. 두 커널의 작업은 순서대로 실행한다." },
  { label: "어디서 나눌까", summary: "손실을 더 많이 줄이면 나눈다", groups: [[0, 1, 2], [3, 4, 5]], note: "동기화와 자원 공유에서 줄인 시간이 호출과 마지막 대기 때문에 더 든 시간보다 크면 나눈다. 이 두 값은 측정해야 하므로 막대 길이로 나타내지 않았다." },
];

export default function CutPointViz() {
  return (
    <SceneShell
      eyebrow="경계 선택"
      title="나누는 자리에 따라 레지스터 배정량이 달라진다"
      description="곱은 행렬 곱셈, 주는 어텐션, 정은 정규화다. 막대 높이는 실제로 필요한 레지스터 수, 붉은 점선은 커널이 스레드마다 잡는 수다. 아래 숫자는 SM당 가능한 워프 수다."
      note="여섯 연산과 레지스터 수는 예시다. 65,536개를 스레드당 배정량과 워프당 스레드 수 32로 나눠 워프 수를 구한다."
      ariaLabel="연산 여섯 개를 세 방식으로 묶을 때의 레지스터 수와 워프 수"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0">
            <div className="flex gap-1">
              {scene.groups.map((group, groupIndex) => {
                const budget = Math.max(...group.map((op) => OPS[op].need));
                return (
                  <div key={group[0]} className="min-w-0 rounded-md border border-primary/60 px-0.5 pb-1 pt-0.5" style={{ flex: group.length }}>
                    <p className="truncate text-center font-mono text-xs leading-4 text-primary">{scene.groups.length === 6 ? `K${groupIndex + 1}` : `커널 ${groupIndex + 1} · ${budget}`}</p>
                    <div className="flex gap-0.5">
                      {group.map((op) => (
                        <div key={op} className="min-w-0 flex-1">
                          <div className="flex h-20 flex-col justify-end rounded-sm border border-border/50">
                            <div className="relative" style={{ height: `${(budget / 128) * 100}%` }}>
                              <div className="absolute inset-x-0 bottom-0 rounded-sm" style={{ height: `${(OPS[op].need / budget) * 100}%`, backgroundColor: "#2563eb66" }} />
                              <div className="absolute inset-0 border-t border-dashed" style={{ borderColor: "#dc2626" }} />
                            </div>
                          </div>
                          <p className="mt-1 truncate text-center text-xs leading-3">{OPS[op].name}</p>
                          <p className="text-center font-mono text-xs font-bold leading-5">{warps(budget)}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
            <div className={`mt-3 grid grid-cols-2 gap-2 text-center text-xs leading-5 ${active === 3 ? "" : "invisible"}`}>
              <div className="rounded-md border border-dashed px-2 py-1" style={{ borderColor: "#d97706" }}>
                <span className="font-bold">늘어난 비용</span><br />호출과 대기 한 번
              </div>
              <div className="rounded-md border border-dashed px-2 py-1" style={{ borderColor: "#059669" }}>
                <span className="font-bold">줄어든 손실</span><br />동기화와 레지스터<br />공유 메모리와 코드
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
