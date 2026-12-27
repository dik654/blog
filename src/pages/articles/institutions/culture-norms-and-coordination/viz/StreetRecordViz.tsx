import type { ReactNode } from "react";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #picture — 깨끗한 거리만으로는 납부 여부를 구분할 수 없다.
 * 칸 = 가게 1곳. 10×2만원=20만원, 8×2만원=16만원(청소비와 같음). 미납 2곳은 설명용 가정.
 */
type Pay = "hidden" | "paid" | "unpaid" | "check";

const SCENES = [
  { label: "거리만 보고 판단할 수 있을까?", summary: "가게 10곳 · 납부 여부는 안 보임", pay: 0, cleanLog: false, note: "A시장의 가게 10곳이 같은 거리를 쓴다. 아무리 거리가 깨끗해도 어느 가게가 돈을 냈는지는 보이지 않는다." },
  { label: "10곳이 모두 냈을 때", summary: "10×2만원 = 20만원", pay: 10, cleanLog: false, note: "납부 기록에는 10곳이 각각 돈을 냈는지 남는다. 청소비 16만 원을 내고 거리를 치운다." },
  { label: "2곳이 안 냈을 때 (가정)", summary: "8×2만원 = 16만원", pay: 8, cleanLog: false, note: "16만 원이면 청소비를 낼 수 있다. 거리가 앞 장면과 똑같이 깨끗할 수 있어 결과만으로 두 장면을 구분하기 어렵다." },
  { label: "두 기록을 맞춰 본다", summary: "납부 기록 + 청소 기록", pay: 8, cleanLog: true, note: "납부 기록과 청소 기록을 대조해야 약속한 돈을 걷고 그 돈으로 청소를 맡겼는지 알 수 있다." },
  { label: "미납 사정을 먼저 확인한다", summary: "미납 2곳 → 사정 확인", pay: -8, cleanLog: true, note: "회비를 내지 않았어도 일부러 그랬다고 단정할 수 없다. 사정을 확인할 절차가 필요하다." },
] as const;

const CELL: Record<Pay, { cls: string; text: string }> = {
  hidden: { cls: "border border-dashed border-border text-muted-foreground", text: "?" },
  paid: { cls: "bg-[#2563eb] text-white", text: "냄" },
  unpaid: { cls: "border border-dashed border-[#dc2626] text-[#dc2626]", text: "×" },
  check: { cls: "border border-dashed border-[#d97706] font-bold text-[#d97706]", text: "?" },
};

function Row({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div>
      <p className="mb-1 text-xs font-semibold text-muted-foreground">{title}</p>
      {children}
    </div>
  );
}

export default function StreetRecordViz() {
  return (
    <SceneShell
      eyebrow="결과와 기여"
      title="똑같이 깨끗한 거리라도 누가 돈을 냈는지는 다를 수 있다"
      description="한 칸이 가게 한 곳이다. 금액은 본문에서 가정한 값이다. 회비를 내지 않은 2곳을 어느 위치에 그렸는지는 의미가 없다."
      ariaLabel="청소된 거리와 납부 기록, 청소 기록의 관계"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const count = Math.abs(scene.pay);
        const stateOf = (index: number): Pay => {
          if (scene.pay === 0) return "hidden";
          if (index < count) return "paid";
          return scene.pay < 0 ? "check" : "unpaid";
        };
        return (
          <div key={scene.label} className="min-w-0 space-y-3">
            <Row title={scene.pay === 0 ? "납부 기록 · 거리만 봐서는 알 수 없음" : "납부 기록"}>
              <div className="grid grid-cols-10 gap-1">
                {Array.from({ length: 10 }, (_, index) => {
                  const state = CELL[stateOf(index)];
                  return (
                    <span key={index} className={`flex h-8 items-center justify-center rounded-sm text-xs ${state.cls}`}>
                      {state.text}
                    </span>
                  );
                })}
              </div>
            </Row>
            <Row title="함께 쓰는 거리">
              <div className="flex h-9 items-center justify-center rounded-sm border border-[#16a34a] text-xs font-semibold text-[#16a34a]">청소된 거리</div>
            </Row>
            <Row title="청소 기록">
              <div className={`flex h-9 items-center justify-center rounded-sm text-xs ${scene.cleanLog ? "border border-[#2563eb] font-semibold text-[#2563eb]" : "border border-dashed border-border text-muted-foreground"}`}>
                {scene.cleanLog ? "언제 · 어디를 정리했는지" : "아직 대조하지 않음"}
              </div>
            </Row>
          </div>
        );
      }}
    />
  );
}
