import { Fragment } from "react";
import SceneShell from "./SceneShell";

const TIMES = ["₁", "₂", "₃", "₄"];
const LAYERS = ["입력", "1층", "2층"];
const SCENES = [
  {
    label: "한 층에 네 시점",
    summary: "가로로 한 칸씩 전달",
    note: "첫째 층의 셀이 입력을 네 번 받는다. 상태의 아래 숫자는 시점, 위의 (1)은 첫째 층을 뜻한다.",
  },
  {
    label: "둘째 층 추가",
    summary: "아래층에서 위층으로",
    note: "첫째 층에서 계산한 상태가 같은 시점에 둘째 층으로 올라간다. 둘째 층도 직전 상태를 오른쪽으로 넘긴다.",
  },
  {
    label: "두 값이 만나는 곳",
    summary: "h₃⁽²⁾가 기다리는 두 값",
    note: "둘째 층의 세 번째 칸은 왼쪽의 h₂⁽²⁾와 아래의 h₃⁽¹⁾가 모두 준비돼야 새 상태를 계산할 수 있다.",
  },
  {
    label: "거꾸로 따라가기",
    summary: "가로 3칸과 세로 1칸",
    note: "h₄⁽²⁾에서 먼저 한 층 내려간 뒤 왼쪽으로 세 칸을 가면 h₁⁽¹⁾에 닿는다. 내려가는 위치를 바꿔도 지나는 칸 수는 같다.",
  },
];

function Row({ layer, active }: { layer: number; active: number }) {
  const reverse = active === 3;
  const hidden = layer === 2 && active === 0;
  return (
    <div className={`grid grid-cols-[2.25rem_1fr] ${hidden ? "invisible" : ""}`} aria-hidden={hidden}>
      <p className="pt-3 text-sm font-semibold">{LAYERS[layer]}</p>
      <div className="grid grid-cols-[1fr_1rem_1fr_1rem_1fr_1rem_1fr] items-center text-center">
        {TIMES.map((sub, i) => {
          const focus = active === 2 && layer === 2 && i === 2;
          const left = active === 2 && layer === 2 && i === 1;
          const below = active === 2 && layer === 1 && i === 2;
          const path = reverse && (layer === 1 || (layer === 2 && i === 3));
          const style = focus
            ? "border-primary bg-primary font-bold text-primary-foreground"
            : left || below || path
              ? "border-primary bg-primary/10 font-bold text-primary"
              : "border-border";
          return (
            <Fragment key={sub}>
              <div className={`border py-2 text-sm sm:text-base ${style}`}>
                {layer ? `h${sub}${layer === 2 ? "⁽²⁾" : "⁽¹⁾"}` : `x${sub}`}
              </div>
              {i < 3 && (
                <span aria-hidden="true" className={left || path ? "font-bold text-primary" : "text-muted-foreground"}>
                  {layer === 0 ? null : reverse ? (layer === 1 ? "←" : null) : "→"}
                </span>
              )}
            </Fragment>
          );
        })}
        {layer > 0 && TIMES.map((sub, i) => (
          <span
            key={sub + "arrow"}
            style={{ gridColumn: i * 2 + 1 }}
            aria-hidden="true"
            className={`h-7 text-xl ${layer === 2 && ((active === 2 && i === 2) || (reverse && i === 3)) ? "font-bold text-primary" : "text-muted-foreground"}`}
          >
            {reverse ? (layer === 2 && i === 3 ? "↓" : null) : "↑"}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function StackedRnnGridViz() {
  return (
    <SceneShell
      eyebrow="두 층과 네 시점"
      title="둘째 층은 왼쪽과 아래에서 오는 값을 기다린다"
      description="가로로 한 칸 옮기면 시점이 달라지고, 세로로 한 칸 옮기면 층이 달라진다. 맨 아래 줄은 각 시점의 입력이다."
      ariaLabel="두 층의 순환 신경망에 네 번 입력할 때 상태를 전달하는 방향과 미분할 때 거슬러 가는 길"
      scenes={SCENES}
      render={(active) => (
        <div className="mx-auto max-w-lg">
          {[2, 1, 0].map((layer) => <Row key={layer} layer={layer} active={active} />)}
        </div>
      )}
    />
  );
}
