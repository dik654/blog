import SceneShell from "./SceneShell";

/**
 * 본문 대응: #stream-k — 80 iteration을 worker 8개에 10회씩 나누면 W0 = [0,10), W1 = [10,20).
 * Tile 2는 iteration 8~11(k0~k3)이라 W0이 k0·k1, W1이 k2·k3(마지막 k 구간)을 맡는다.
 * sm90 Stream-K 절차: 마지막 구간이 아닌 W0이 partial을 전역 메모리의 작업 공간에 쓰고 barrier를 2(자기
 * k-iteration 수) 올린다 → W1이 barrier를 기다렸다가 partial을 읽어 더하고 epilogue를 한 번 실행한다.
 * 같은 일이 tile 7(W2·W3), 12(W4·W5), 17(W6·W7)에서도 일어난다.
 */
const ITERS = Array.from({ length: 20 }, (_, i) => i);
const W0 = "#2563eb";
const W1 = "#7c3aed";

const SCENES = [
  {
    label: "2번 타일의 중간에서 갈린다",
    summary: "W0은 k0·k1, W1은 k2·k3",
    note: "W0은 0~9번, W1은 10~19번 반복을 맡는다. 2번 타일은 8~11번이라서 경계인 10번부터 뒤의 두 구간 k2와 k3은 W1이 계산한다.",
  },
  {
    label: "W0이 부분합을 쓴다",
    summary: "부분합 저장 · 배리어 0 → 2",
    note: "W0이 k0과 k1을 더한 값을 전역 메모리의 작업 공간에 쓴다. 두 번 계산했으므로 배리어에 2를 더한다. 2번 타일의 에필로그는 W1에 맡긴다.",
  },
  {
    label: "W1이 완료를 기다린다",
    summary: "배리어의 값이 2가 될 때까지 기다린다",
    note: "마지막 구간을 맡은 W1은 k2와 k3을 더한 채로 기다린다. W0이 두 번 계산하고 부분합을 썼는지 배리어에서 확인한다. 그림처럼 W0이 먼저 썼으면 값이 이미 2라서 바로 다음 단계로 간다.",
  },
  {
    label: "W1이 읽어 더한다",
    summary: "두 부분합을 더해 K 전체를 계산한다",
    note: "W1이 작업 공간의 부분합을 읽어 자신의 부분합에 더하면 2번 타일의 K 네 구간을 모두 합친 셈이다.",
  },
  {
    label: "결과를 한 번만 쓴다",
    summary: "나눠 맡은 네 타일에 한 번씩",
    note: "W1이 에필로그를 한 번 실행해 D의 2번 타일을 쓴다. 7번은 W2와 W3, 12번은 W4와 W5, 17번은 W6과 W7이 같은 순서로 저장하고 신호를 보낸 뒤 읽는다. 여기에 드는 시간과 앞서 아낀 16.7%를 비교한다.",
  },
] as const;

function Lane({ on, title, lines, color }: { on: boolean; title: string; lines: readonly string[]; color: string }) {
  return (
    <div
      className="min-w-0 rounded-lg border bg-background px-3 py-2.5 transition-opacity duration-300 motion-reduce:transition-none"
      style={{ borderColor: on ? color : "#cbd5e1", opacity: on ? 1 : 0.45 }}
    >
      <p className="text-sm font-bold" style={{ color }}>{title}</p>
      {lines.map((line) => (
        <p key={line} className="mt-0.5 break-words font-mono text-xs leading-5">{line}</p>
      ))}
    </div>
  );
}

export default function StreamKFixupViz() {
  return (
    <SceneShell
      eyebrow="Stream-K의 부분합"
      title="W0이 계산한 2번 타일의 앞부분을 W1에 넘겨 합친다"
      description="위 띠의 0~19번 반복은 0~4번 타일에 네 번씩 돌아간다. 한 타일의 네 구간을 k0부터 k3까지로 표시했다. 색은 담당 블록이다. 이 경로에서 배리어는 몇 번의 반복에 해당하는 부분합을 작업 공간에 썼는지 센다."
      ariaLabel="2번 타일에서 W0이 먼저 부분합을 쓰면 W1이 기다렸다 읽어 더하고 결과를 한 번 쓰는 과정"
      scenes={SCENES}
      render={(active) => {
        const barrier = active >= 1 ? 2 : 0;
        return (
          <div className="min-w-0">
            <div className="grid min-w-0 grid-cols-5 gap-1">
              {[0, 1, 2, 3, 4].map((tile) => (
                <div key={tile} className={`min-w-0 rounded-md border p-1 ${tile === 2 ? "border-rose-600" : "border-border"}`}>
                  <p className={`text-center text-[11px] font-bold ${tile === 2 ? "text-rose-700 dark:text-rose-400" : "text-muted-foreground"}`}>t{tile}</p>
                  <div className="mt-1 grid grid-cols-4 gap-0.5">
                    {ITERS.slice(tile * 4, tile * 4 + 4).map((it) => (
                      <span
                        key={it}
                        className="h-5 rounded-sm"
                        style={{ backgroundColor: it < 10 ? W0 : W1, opacity: tile === 2 ? 1 : 0.35 }}
                        title={`${it}번 반복`}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
              <span className="font-bold" style={{ color: W0 }}>W0 · 0~9번</span>
              <span className="font-bold text-foreground">경계 10</span>
              <span className="font-bold" style={{ color: W1 }}>W1 · 10~19번</span>
            </div>
            <div className="mt-4 grid min-w-0 gap-2 sm:grid-cols-3">
              <Lane on={active <= 1} title="W0 · 2번 타일 앞부분" lines={["합 = k0+k1", active >= 1 ? "작업 공간에 저장" : "앞 구간 담당"]} color={W0} />
              <Lane
                on={active >= 1 && active <= 3}
                title="전역 메모리의 작업 공간"
                lines={[active >= 1 ? "부분합 k0+k1" : "비어 있음", `배리어 = ${barrier}`]}
                color="#d97706"
              />
              <Lane
                on={active === 0 || active >= 2}
                title="W1 · 2번 타일 뒷부분"
                lines={[
                  active >= 3 ? "합 = k0+k1+k2+k3" : "합 = k2+k3",
                  active >= 4 ? "에필로그 한 번 → D의 2번" : active === 3 ? "부분합을 읽어 더하기" : active === 2 ? "배리어 값 2 확인" : "마지막 구간 담당",
                ]}
                color={W1}
              />
            </div>
          </div>
        );
      }}
    />
  );
}
