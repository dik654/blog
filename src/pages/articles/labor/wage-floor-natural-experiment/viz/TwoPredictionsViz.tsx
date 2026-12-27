import LaborSceneFrame from "./LaborSceneFrame";
import { competitiveHours, laborPlan, monopsonyHours, numberLabel as f } from "../model";
const floors = [0, 7, 8, 9, 12, 13] as const;
const labels = ["인상 전", "7", "8", "9", "12", "13"] as const;
const notes = [
  "경쟁 기준은 노동 5시간에 시급 8이다. 모든 시간에 같은 시급을 줘야 하는 고용주는 10/3시간에 시급 19/3을 고른다. 고용주 수만으로는 이 조건을 확인할 수 없다.",
  "최저시급 7에서 동일 임금 고용주는 그 시급으로 구할 수 있는 4시간을 고른다. 임금 총액의 기울기가 꺾이는 곳이므로 미분한 두 값이 같다는 식을 그대로 쓰지 않는다. 경쟁 기준의 시급은 8로 그대로다.",
  "최저시급 8에서는 두 모형 모두 5시간을 고른다. 이때 동일 임금 모형의 노동시간이 가장 길다. 실제 시장에서 가장 좋은 정책을 추정한 값은 아니다.",
  "최저시급 9에서는 두 모형 모두 4시간을 고른다. 경쟁 기준의 인상 전 5시간보다는 짧고 동일 임금 고용주의 인상 전 10/3시간보다는 길다.",
  "최저시급 12에서는 두 모형 모두 1시간을 고른다. 동일 임금 고용주도 인상 전보다 짧게 일을 맡긴다. 최저시급을 올릴 때마다 고용이 늘지는 않는다.",
  "연속 모형에서 최저시급이 13이면 노동을 조금이라도 쓸 때 손해를 보므로 0시간을 고른다. 별도의 정수 수입 사례에서는 경계에서 동률이 생기는지 따로 확인한다.",
] as const;
export default function TwoPredictionsViz() {
  return <LaborSceneFrame title="같은 최저시급을 서로 다른 출발점에 적용한다"
    description="여섯 조건에서 경쟁 기준의 노동시간과 동일 임금 고용주가 고른 시간을 비교한다."
    note="(가정) 생산과 노동공급의 관계를 그대로 둔 연속 시간 모형이다. 1992년의 관측치를 예측한 그래프는 아니다."
    labels={labels} notes={notes}
    renderClassName="min-h-[17rem] min-[390px]:min-h-[13.5rem] sm:min-h-0" noteClassName="min-h-[10.5rem] min-[390px]:min-h-[8.75rem] sm:min-h-0"
    render={s => {
      const F = floors[s], n = monopsonyHours(F), p = laborPlan(n, F);
      return <div className="space-y-4 text-sm leading-7">
        <p className="font-bold">{F === 0 ? "최저시급 제한 없음" : `최저시급 ${F}`}</p>
        <div className="grid grid-cols-2 gap-3">
          <div className="border-l-2 border-primary/50 pl-3"><p>경쟁 기준</p><p className="text-xl font-bold">{f(competitiveHours(F))}시간</p></div>
          <div className="border-l-2 border-primary/50 pl-3"><p>동일 임금 고용주</p><p className="text-xl font-bold">{f(n)}시간</p></div>
        </div>
        <p>동일 임금 모형의 임금 합계 {f(p.cost)} · 이익 {f(p.profit)}</p>
        <p>{n === 0 ? "고용하지 않으므로 실제 지급한 임금이 없다." : `지급 시급 ${f(p.wage)}`}</p>
      </div>;
    }} />;
}
