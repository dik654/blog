import VizFrame from "@/components/viz/VizFrame";
import { CodeViewButton } from "@/components/code";

export default function GenesisViz({
  onOpenCode,
}: {
  onOpenCode?: (key: string) => void;
}) {
  return (
    <VizFrame
      eyebrow="초기값 하나의 전파"
      title="앨리스의 잔액을 100에서 101로 바꾸면 첫 블록도 달라진다"
      description="두 설정의 체인 번호는 777이다. 앨리스의 초기 잔액 외에 다른 값은 그대로 둔다."
      note="R₁₀₀과 G₁₀₀은 실제 계산값에 붙인 설명용 기호다."
    >
      <div className="grid gap-3">
        {[
          ["설정 A", "Alice=100", "계정 인코딩 A", "상태 루트 R₁₀₀", "첫 블록 해시 G₁₀₀"],
          ["설정 B", "Alice=101", "계정 인코딩 B", "상태 루트 R₁₀₁", "첫 블록 해시 G₁₀₁"],
        ].map(([name, balance, account, root, genesis], branchIndex) => (
          <section key={name} className="grid gap-px bg-border p-px sm:grid-cols-[6rem_repeat(4,minmax(0,1fr))] sm:items-stretch">
            <div className="min-w-0 bg-background px-3 py-3">
              <span className="text-[9px] font-bold text-muted-foreground">체인 777</span>
              <strong className="mt-1 block text-xs">{name}</strong>
            </div>
            {[balance, account, root, genesis].map((value, index) => (
              <div key={value} className="min-w-0 bg-background px-3 py-3">
                <span className="block text-[9px] font-bold text-muted-foreground">
                  {index === 0 ? "초기 계정" : index === 1 ? "정규화" : index === 2 ? "상태 약속" : "체인 정체성"}
                </span>
                <strong className={`mt-1 block break-keep text-xs leading-5 ${branchIndex === 1 && index >= 2 ? "text-primary" : ""}`}>{value}</strong>
              </div>
            ))}
          </section>
        ))}
      </div>
      <div className="mt-4 border-y border-border py-3 text-center">
        <p className="break-keep text-sm font-black">이 예에서는 R₁₀₀ ≠ R₁₀₁이고 G₁₀₀ ≠ G₁₀₁이다.</p>
        <p className="mt-1 text-xs leading-5 text-muted-foreground">같은 체인 번호로도 서로 다른 장부에서 출발할 수 있다.</p>
      </div>
      {onOpenCode && (
        <div className="mt-6 flex justify-end border-t border-border pt-4">
          <CodeViewButton onClick={() => onOpenCode("make-genesis")} />
        </div>
      )}
    </VizFrame>
  );
}
