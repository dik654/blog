import VizFrame from "@/components/viz/VizFrame";
import { CodeViewButton } from "@/components/code";

export default function HardforkDetailViz({
  onOpenCode,
}: {
  onOpenCode?: (key: string) => void;
}) {
  return (
    <VizFrame
      eyebrow="경계 판정 · 같은 조건의 앞과 뒤"
      title="후보 블록의 머리글에 적힌 시각을 기준과 비교한다"
      description="규칙을 바꾸는 시각이 1,000이라면 999와 1,000을 넣었을 때 결과가 다르다."
      note="1,000은 설명을 위해 정한 시각이다. 실제 일정은 사용할 체인의 명세와 공식 네트워크 규격에서 확인한다."
    >
      <div className="grid gap-3 md:grid-cols-2">
        {[
          { time: "999", expression: "999 ≥ 1,000", answer: "거짓", rule: "이전 규칙 유지" },
          { time: "1,000", expression: "1,000 ≥ 1,000", answer: "참", rule: "새 규칙 선택" },
        ].map((item) => (
          <section key={item.time} className="border border-border p-4">
            <div className="flex items-center justify-between gap-3 border-b border-border pb-3">
              <span className="text-[10px] font-bold text-muted-foreground">후보 헤더 시각</span>
              <strong className="font-mono text-lg">{item.time}</strong>
            </div>
            <div className="mt-3 grid grid-cols-[minmax(0,1fr)_5rem] gap-px bg-border p-px">
              <div className="min-w-0 bg-background px-3 py-3 font-mono text-sm font-black">{item.expression}</div>
              <div className="min-w-0 bg-background px-3 py-3 text-center text-sm font-black text-primary">{item.answer}</div>
            </div>
            <p className="mt-3 break-keep text-sm font-bold">{item.rule}</p>
          </section>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-4" aria-label="ForkCondition이 구분하는 네 조건">
        {[
          ["블록 번호", "n ≥ N"],
          ["누적 난이도", "max(D−d,0) ≥ Df"],
          ["헤더 시각", "t ≥ T"],
          ["비활성", "항상 거짓"],
        ].map(([label, value]) => (
          <div key={label} className="min-w-0 bg-background px-3 py-3">
            <strong className="block break-keep text-xs">{label}</strong>
            <span className="mt-1 block font-mono text-[10px] text-muted-foreground">{value}</span>
          </div>
        ))}
      </div>
      {onOpenCode && (
        <div className="mt-6 flex justify-end border-t border-border pt-4">
          <CodeViewButton onClick={() => onOpenCode("fork-condition")} />
        </div>
      )}
    </VizFrame>
  );
}
