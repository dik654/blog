import SceneShell from "./SceneShell";

/**
 * 본문 대응: #picture — 구매자가 실물을 되팔거나 가공해도 은 6미나의 의무는 상환 때까지 남는다.
 * 6미나 = 2미나(다음 수확, 3분의 1) + 4미나(나중). 칸 하나가 1미나.
 * 단계 칸의 간격은 순서만 나타낸다. 글에 상환까지의 기간이 없다.
 */
const ACCENT = "#2563eb";

const SCENES = [
  { label: "약속이 생기는 때", summary: "실물 넘어감 · 의무 6미나", left: 6, goods: 0, note: "(가정) 7절의 경로대로, 상인이 카네시에서 물건을 팔았는데 구매자가 은을 다 내지 못한 경우로 따라간다. 물건 판매는 이 글이 둔 설정이다. 물건은 넘어갔고 점토판에는 은 6미나(약 3kg)의 의무가 생긴다." },
  { label: "실물이 달라져도", summary: "실물 변화 · 의무 6미나 그대로", left: 6, goods: 1, note: "구매자가 직물을 이미 되팔고 주석을 가공했을 수 있다. 실물의 위치와 소유가 바뀌어도 의무는 한 칸도 줄지 않는다." },
  { label: "다음 수확", summary: "6 − 2 = 4미나 남음", left: 4, goods: 1, note: "약속대로라면 전체의 3분의 1인 2미나를 다음 수확 때 갚는다. 기한까지 못 갚으면 달마다 이자가 붙는 조항이 있지만(8절) 이자율은 글에 없어서 칸에 넣지 않았다." },
  { label: "뒤 상환", summary: "4 − 4 = 0미나", left: 0, goods: 1, note: "나머지 4미나까지 실제 은으로 갚으면 의무가 끝난다. 실물과 따로 움직이던 청구권이 이때 닫힌다." },
] as const;

const STEPS = ["판매(가정)", "실물 변화", "다음 수확", "뒤 상환"];

function Good({ name, state, gone }: { name: string; state: string; gone: boolean }) {
  return (
    <div className={`rounded-lg border px-2 py-2 text-center text-xs leading-5 ${gone ? "border-dashed border-border" : "border-border bg-background"}`}>
      <span className={`block font-semibold ${gone ? "text-muted-foreground" : ""}`}>{name}</span>
      <span className="block text-muted-foreground">{state}</span>
    </div>
  );
}

export default function ClaimVsGoodsViz() {
  return (
    <SceneShell
      eyebrow="실물과 청구권"
      title="구매자가 물건을 되팔고 가공해도 점토판의 6칸은 그대로다"
      description="청구권은 나중에 은을 받을 권리, 미나는 은의 무게 단위다. 칸 하나가 1미나이고 네 단계는 순서만 나타낼 뿐 실제 기간이 아니다."
      ariaLabel="실물 상태와 점토판 의무 6미나가 네 단계에서 따로 변하는 모습"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const paid = 6 - scene.left;
        return (
          <div className="min-w-0">
            <div className="grid grid-cols-4 gap-1 text-center text-xs">
              {STEPS.map((step, index) => (
                <span key={step} className={`border-t pt-1 ${index === active ? "font-bold" : "text-muted-foreground"}`} style={{ borderTopColor: index <= active ? ACCENT : "#cbd5e1" }}>
                  {step}
                </span>
              ))}
            </div>
            <p className="mt-4 text-xs font-bold">실물</p>
            <div className="mt-1.5 grid grid-cols-2 gap-2">
              <Good name="직물" state={scene.goods ? "구매자가 되팖" : "구매자에게 넘어감"} gone={scene.goods > 0} />
              <Good name="주석" state={scene.goods ? "가공했을 수 있음" : "구매자에게 넘어감"} gone={scene.goods > 0} />
            </div>
            <div className="mt-4 flex items-baseline justify-between text-xs">
              <span className="font-bold">점토판의 의무</span>
              <span className="font-mono font-bold">남은 {scene.left}미나</span>
            </div>
            <div className="mt-1.5 grid grid-cols-6 gap-1.5">
              {[0, 1, 2, 3, 4, 5].map((slot) => {
                const done = slot < paid;
                return (
                  <div
                    key={slot}
                    className="h-9 rounded-md border transition-colors duration-300 motion-reduce:transition-none"
                    style={{ backgroundColor: done ? "transparent" : ACCENT, borderColor: done ? "#94a3b8" : ACCENT, borderStyle: done ? "dashed" : "solid" }}
                  />
                );
              })}
              <span className="col-span-2 text-center text-xs text-muted-foreground">다음 수확 2미나</span>
              <span className="col-span-4 text-center text-xs text-muted-foreground">나중 상환 4미나</span>
            </div>
          </div>
        );
      }}
    />
  );
}
