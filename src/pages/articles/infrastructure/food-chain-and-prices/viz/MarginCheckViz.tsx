import SceneShell from "./SceneShell";

/**
 * 본문 대응: #limits — 가격 차이만으로는 폭리가 확정되지 않습니다. 같은 품질·수량·기간으로 맞추고,
 * 비용을 보고, 특정 단계의 순마진만 커졌는지 봅니다. 4절 사례: 출하 10, 판매 8, 폐기 2, 총액 2,000(가정).
 */
const GATES = [
  { ask: "품질과 수량, 기간을 맞췄나?", side: "아니면", out: "출하량·판매량·폐기량과 원가·지급일을 먼저 적는다" },
  { ask: "비용은 그대로인가?", side: "아니면", out: "폐기율·연료비·임금이 오르면 소매가격이 바뀐다" },
  { ask: "특정 단계의 순마진만 커졌나?", side: "그렇다면", out: "계약과 구매자 집중도를 살핀다. 폭리라고 단정할 수는 없다" },
] as const;

const SCENES = [
  { label: "가격 차이만 보면", summary: "200원 → 250원, 아직 모름", note: "가격 차이만으로 누가 폭리를 취했는지 알 수 없다. 세 질문에 차례로 답해 보자." },
  { label: "같은 단위로 비교", summary: "출하 10 · 판매 8 · 폐기 2", note: "4절의 가정에서는 10개를 출하해 8개를 팔고 2개를 버렸다. 이 수량을 확인해야 개당 250원이 된 이유를 알 수 있다." },
  { label: "비용의 변화", summary: "2,000 ÷ 8 = 250원", note: "4절의 가정에서는 총액 2,000원이 그대로인데 팔 수 있는 수량만 줄어 개당 250원이 됐다. 이때 총이익이 늘었다고 볼 수는 없다." },
  { label: "순마진만 커졌다면", summary: "조사할 이유 ≠ 확정", note: "순마진은 판매액에서 비용을 빼고 남은 몫이다. 이 몫만 늘었다면 더 조사할 이유는 있지만 폭리라고 단정할 수는 없다." },
] as const;

export default function MarginCheckViz() {
  return (
    <SceneShell
      eyebrow="폭리를 말하기 전에"
      title="가격 차이를 발견했을 때 확인할 세 가지"
      description="왼쪽은 질문이고 오른쪽은 그 답에 따라 살펴볼 내용이다. 순마진은 판매액에서 비용을 뺀 몫이다."
      ariaLabel="같은 단위 맞추기, 비용 확인, 순마진 확인으로 이어지는 판단 순서"
      scenes={SCENES}
      render={(scene) => (
        <ol className="space-y-2">
          {GATES.map((gate, index) => {
            const on = scene === index + 1;
            return (
              <li key={gate.ask} className={`grid grid-cols-[minmax(0,5fr)_minmax(0,6fr)] items-stretch gap-2 ${on ? "" : "opacity-45"}`}>
                <div className={`rounded-lg border p-2 text-xs font-bold leading-5 sm:p-2.5 sm:text-sm sm:leading-6 ${on ? "border-primary" : "border-border/60"}`}>
                  {index + 1}. {gate.ask}
                </div>
                <div className={`rounded-lg border border-dashed p-2 text-xs leading-5 sm:p-2.5 ${on ? "border-primary" : "border-border/60"}`}>
                  <span className="font-bold">{gate.side} → </span>
                  <span className="text-muted-foreground">{gate.out}</span>
                </div>
              </li>
            );
          })}
        </ol>
      )}
    />
  );
}
