import type { ReactNode } from "react";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #why — 묶음 세 개가 자리가 날 때마다 올라가고 완료 순서는 가정하지 않는다.
 * 묶음 0: 0–3, 묶음 1: 4–7, 묶음 2: 8–11(10·11은 건너뜀). 실행 구역 2곳과 순서는 그림의 가정.
 */
interface OrderScene {
  label: string;
  summary: string;
  note: string;
  waiting: readonly number[];
  slots: readonly (number | null)[];
  done: readonly number[];
}

const RANGE = ["0–3번", "4–7번", "8–9번"];

const SCENES: readonly OrderScene[] = [
  { label: "제출 직후", summary: "대기 3 · 실행 0", waiting: [0, 1, 2], slots: [null, null], done: [], note: "세 묶음이 기다린다. 묶음 2는 8~11번을 계산하지만 실제로 쓸 수 있는 곳은 8번과 9번뿐이다. 그림에는 그 두 칸만 적었다." },
  { label: "두 묶음이 먼저 실행된다", summary: "실행 2 · 대기 1", waiting: [2], slots: [0, 1], done: [], note: "6절에서 SM이라고 부르는 처리 구역이 두 곳 비어 있다고 하자. 묶음 0과 1을 실행하는 동안 묶음 2는 기다린다." },
  { label: "빈 곳에 다음 묶음 배치", summary: "완료 1 · 실행 2", waiting: [], slots: [0, 2], done: [1], note: "묶음 1이 먼저 끝나 자리가 비면 묶음 2를 실행할 수 있다. 번호만으로 끝나는 순서를 정할 수는 없다." },
  { label: "첫 번째 완료 순서", summary: "완료 순서 1 → 0 → 2", waiting: [], slots: [null, null], done: [1, 0, 2], note: "결과 열 칸을 모두 채웠다. 묶음 2의 내부 번호 2와 3이 가리키는 10번과 11번에는 접근하지 않는다." },
  { label: "순서를 바꿔도 같은 값", summary: "완료 순서 2 → 0 → 1", waiting: [], slots: [null, null], done: [2, 0, 1], note: "각자 다른 결과 칸에 써서 완료 순서가 달라도 결과 9번은 99다. 한 묶음 안에서 값을 주고받을 때는 별도의 동기화가 필요하다." },
];

function Chip({ block, tone }: { block: number; tone: "wait" | "run" | "done" }) {
  const style = tone === "run" ? "border-blue-600 text-blue-700 dark:text-blue-300" : tone === "done" ? "border-emerald-600 text-emerald-700 dark:text-emerald-300" : "border-border text-muted-foreground";
  return (
    <span className={`inline-flex min-w-0 flex-col rounded-lg border px-2 py-1 text-center text-xs leading-5 ${style}`}>
      <strong>묶음 {block}</strong>
      <span>{RANGE[block]}</span>
    </span>
  );
}

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="text-xs font-semibold text-muted-foreground">{title}</p>
      <div className="mt-1 flex min-h-[3.75rem] flex-wrap items-center gap-2">{children}</div>
    </div>
  );
}

export default function BlockOrderViz() {
  return (
    <SceneShell
      eyebrow="묶음의 실행 순서"
      title="자리가 빌 때마다 다음 묶음을 실행한다"
      description="열 칸을 네 자리씩 나눠 세 묶음을 만들었다. 아래 숫자는 배열 번호이고 칠한 칸에는 결과가 들어 있다."
      note="처리 구역 수와 실행 및 완료 순서는 예를 들어 정했다. 실제 배치는 장치가 결정한다."
      ariaLabel="세 묶음이 처리 구역에 올라가고 다른 순서로 끝나도 결과 칸이 같아지는 과정"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const filled = new Set(scene.done);
        return (
          <div className="space-y-3">
            <Row title="대기">
              {scene.waiting.length ? scene.waiting.map((block) => <Chip key={block} block={block} tone="wait" />) : <span className="text-xs text-muted-foreground">대기 중인 묶음 없음</span>}
            </Row>
            <div className="grid grid-cols-2 gap-2">
              {scene.slots.map((block, slot) => (
                <div key={slot} className="rounded-lg border border-dashed border-border p-2">
                  <p className="text-xs font-semibold text-muted-foreground">처리 구역 {slot === 0 ? "A" : "B"}</p>
                  <div className="mt-1 flex min-h-[3.25rem] items-center">
                    {block === null ? <span className="text-xs text-muted-foreground">비어 있음</span> : <Chip block={block} tone="run" />}
                  </div>
                </div>
              ))}
            </div>
            <div>
              <p className="text-xs font-semibold text-muted-foreground">
                결과 배열{scene.done.length ? ` · 완료 순서 · 묶음 ${scene.done.join(" → ")}` : ""}
              </p>
              <div className="mt-1 grid grid-cols-10 gap-1">
                {Array.from({ length: 10 }, (_, cell) => {
                  const written = filled.has(Math.floor(cell / 4));
                  return (
                    <span
                      key={cell}
                      className={`flex h-8 items-center justify-center rounded border font-mono text-xs ${written ? "border-emerald-600 bg-emerald-50 font-bold text-emerald-900 dark:bg-emerald-950 dark:text-emerald-100" : "border-border text-muted-foreground"}`}
                    >
                      {cell}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>
        );
      }}
    />
  );
}
