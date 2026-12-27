import SceneShell from "./SceneShell";

/**
 * 본문 대응: #source-pipeline — g_out[idx] = g_in[idx] + 1을 inner_reps번 반복해도 입력은 그대로다.
 * 7 + 1 = 8을 다섯 번. 누적이었다면 8·9·10·11·12. 원문 기본값은 0 + 1 = 1.
 */
const ROUNDS = [1, 2, 3, 4, 5] as const;

const SCENES = [
  { label: "실제 반복", summary: "다섯 번 모두 7 + 1 = 8", input: [7, 7, 7, 7, 7], output: [8, 8, 8, 8, 8], wrong: false, note: "입력은 그대로 두고 출력만 다시 쓴다. inner_reps=5여도 매번 7에 1을 더해 같은 8을 쓴다." },
  { label: "누적한다면", summary: "실제 결과는 12가 아님", input: [7, 8, 9, 10, 11], output: [8, 9, 10, 11, 12], wrong: true, note: "앞 결과를 다음 입력으로 쓴다면 12가 되겠지만 원문 커널에는 출력을 입력으로 돌리는 코드가 없다." },
  { label: "원문 기본값", summary: "0 + 1 = 1", input: [0, 0, 0, 0, 0], output: [1, 1, 1, 1, 1], wrong: false, note: "원문에서 입력의 기본값은 0이므로 자체 검사는 출력 1을 기대한다. 7은 계산을 따라가려고 대입한 입력이다. 여기서는 예제를 실행하지 않았다." },
] as const;

function Row({ name, values, wrong }: { name: string; values: readonly number[]; wrong: boolean }) {
  return (
    <div className="grid grid-cols-[5.25rem_repeat(5,minmax(0,1fr))] items-center gap-1.5">
      <span className="font-mono text-xs font-semibold leading-tight">{name}</span>
      {values.map((value, index) => (
        <span
          key={index}
          className={`rounded-sm border py-1.5 text-center font-mono text-sm font-bold ${wrong ? "border-dashed border-red-600 text-red-700 dark:text-red-400" : "border-primary bg-primary/15"}`}
        >
          {value}
        </span>
      ))}
    </div>
  );
}

export default function InnerRepsViz() {
  return (
    <SceneShell
      eyebrow="다섯 번 반복"
      title="다섯 번 더해도 왜 결과가 8일까?"
      description="inner_reps는 커널 안에서 계산을 반복하는 횟수다. 원문에서는 5다. 가로는 회차, 위 칸은 입력 g_in, 아래 칸은 출력 g_out이다."
      ariaLabel="다섯 번 반복할 때의 입력과 출력을 원문의 계산식, 누적할 때의 식, 원문의 기본값으로 비교한 그림"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="space-y-2">
            <div className="grid grid-cols-[5.25rem_repeat(5,minmax(0,1fr))] gap-1.5 text-center text-xs text-muted-foreground">
              <span />
              {ROUNDS.map((round) => <span key={round}>{round}회</span>)}
            </div>
            <Row name="g_in[idx]" values={scene.input} wrong={scene.wrong} />
            <Row name="g_out[idx]" values={scene.output} wrong={scene.wrong} />
          </div>
        );
      }}
    />
  );
}
