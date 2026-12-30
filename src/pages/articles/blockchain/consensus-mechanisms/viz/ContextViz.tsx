import VizFrame from "@/components/viz/VizFrame";

export default function ContextViz() {
  return (
    <VizFrame
      eyebrow="같은 돈을 보내는 두 지시 (가정)"
      title="두 지시에 모두 본인이 서명했다면 어느 쪽을 먼저 처리할까?"
      description="A와 B는 첫째 지시를, C와 D는 둘째 지시를 먼저 받았다고 하자."
      note="누가 후보를 내고 어떤 기록을 따를지, 어디까지 확정할지를 함께 정해야 한다."
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {[
          ["A와 B가 받은 순서", "첫째 지시", "둘째 지시"],
          ["C와 D가 받은 순서", "둘째 지시", "첫째 지시"],
        ].map(([who, first, second]) => (
          <div key={who} className="min-w-0 text-sm">
            <strong className="block">{who}</strong>
            <div className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="font-semibold text-primary">{first}</span>
              <span aria-hidden="true">→</span>
              <span>{second}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 border-t border-border pt-4 text-sm">
        <strong>서명 확인</strong> · 둘 다 본인이 승인함
        <br />
        <strong>남은 결정</strong> · 어느 지시를 먼저 처리할까?
      </div>
    </VizFrame>
  );
}
