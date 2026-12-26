import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/** 본문 대응: fleet-size 절의 ExplainedFormula — 대수를 늘리면 장애는 잦아지고 안전 가동률은 올라간다 */
const SCENES = [
  "두 대 · 드물지만 못 버틴다",
  "여덟 대 · 하나 빠져도 안 넘친다",
  "예순네 대 · 한 달에 한 번쯤",
  "만 육천 장 · 세 시간에 한 번",
] as const;

/** 실측에서 역산한 가속기 한 장의 평균 무고장 시간 (시간) */
const MTBF_UNIT = 50677;
/** 장면마다의 플릿 크기 */
const SIZES = [2, 8, 64, 16384] as const;
/** 한 대가 빠지기 전 각 대의 가동률 */
const BASE_LOAD = 0.6;

const interval = (n: number) => MTBF_UNIT / n;
const safeUtil = (n: number) => (n - 1) / n;
const loadAfterLoss = (n: number) => (BASE_LOAD * n) / (n - 1);

const fmtInterval = (h: number) =>
  h >= 48 ? `${Math.round(h / 24)}일` : `${h.toFixed(1)}시간`;
const pct = (v: number) => {
  const x = v * 100;
  const s = x >= 99.9 && x < 100 ? x.toFixed(2) : x.toFixed(1);
  return s.endsWith(".0") ? s.slice(0, -2) : s;
};

const NOTES = [
  `두 대를 각각 ${Math.round(BASE_LOAD * 100)}퍼센트로 돌리다 한 대가 죽으면 남은 한 대가 ${pct(loadAfterLoss(2))}퍼센트를 받는다. 장애는 평균 ${fmtInterval(interval(2))}에 한 번으로 드문데 올 때마다 감당이 안 되니, 안전하게 팔 수 있는 것은 절반뿐이다.`,
  `여덟 대면 한 대가 빠져도 남은 일곱이 ${pct(loadAfterLoss(8))}퍼센트로 버티고 안전 가동률은 ${pct(safeUtil(8))}퍼센트까지 올라간다. 그 대신 장애 간격이 ${fmtInterval(interval(8))}로 줄어 아홉 달에 한 번쯤 겪게 된다.`,
  `예순네 대에서는 한 대가 빠져도 ${pct(loadAfterLoss(64))}퍼센트라 표가 거의 안 나고 안전 가동률은 ${pct(safeUtil(64))}퍼센트다. 대가는 ${fmtInterval(interval(64))}에 한 번, 한 달에 한 번꼴로 오는 장애다. 이 규모부터 장애 처리는 사건이 아니라 일과가 된다.`,
  `만 육천 장 규모에서는 장애가 ${fmtInterval(interval(16384))}에 한 번 온다. 그런데도 돌아가는 것은 안전 가동률이 ${pct(safeUtil(16384))}퍼센트라 한 장쯤 빠져도 표가 나지 않기 때문이다. 잦음과 감당은 반대로 움직인다.`,
] as const;

const SUMMARY = SIZES.map((n) => `${fmtInterval(interval(n))}마다 한 번`);
const ITEMS = SIZES.map((_, i) => ({ label: SCENES[i], summary: SUMMARY[i], note: NOTES[i] }));
/** 부하 막대의 가로 끝은 130퍼센트 */
const BAR_MAX = 1.3;

export default function FleetSizeViz() {
  return (
    <SceneShell
      eyebrow="대수를 늘리면 좋아지는 것과 나빠지는 것"
      title="장애는 잦아지고 한 대가 빠진 뒤의 부담은 가벼워진다"
      description="대수 하나가 두 값을 반대 방향으로 움직여서, 작은 플릿이 안전하다는 직관이 뒤집힌다."
      note="가속기 한 장의 평균 무고장 시간을 공개된 대규모 실측에서 역산해 고정하고, 고장이 서로 독립이라고 두고 계산했다."
      ariaLabel="플릿 크기에 따른 장애 간격과 안전 가동률"
      scenes={ITEMS}
      render={(active) => (
        <StableSceneStack
          active={active}
          scenes={SIZES.map((n) => {
            const load = loadAfterLoss(n);
            const over = load > 1;
            return (
              <div key={n} className="min-w-0">
                <table className="w-full table-fixed border-collapse text-center text-xs leading-5">
                  <thead>
                    <tr className="border-b border-border text-muted-foreground">
                      <th className="py-1 font-bold">플릿</th>
                      <th className="py-1 font-bold">장애 간격</th>
                      <th className="py-1 font-bold">안전 가동률</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIZES.map((size) => (
                      <tr key={size} className={size === n ? "bg-primary/10 text-sm font-bold text-foreground" : "text-muted-foreground"}>
                        <td className="h-7">{size}대</td>
                        <td>{fmtInterval(interval(size))}</td>
                        <td>{pct(safeUtil(size))}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4 text-xs leading-5 text-muted-foreground">
                  각 {Math.round(BASE_LOAD * 100)}퍼센트로 돌리다 한 대를 잃으면 남은 대가 받는 부하
                </p>
                <div className="relative mt-2 h-5 rounded-sm bg-muted/40">
                  <div
                    className={`absolute inset-y-0 left-0 rounded-sm ${over ? "bg-red-600" : "bg-emerald-600"}`}
                    style={{ width: `${(Math.min(load, BAR_MAX) / BAR_MAX) * 100}%` }}
                  />
                  <div className="absolute -inset-y-1 border-l border-dashed border-foreground" style={{ left: `${100 / BAR_MAX}%` }} />
                </div>
                <p className={`mt-2 text-sm font-bold ${over ? "text-red-700 dark:text-red-400" : "text-emerald-700 dark:text-emerald-400"}`}>
                  {pct(load)}% · {over ? "넘친다" : "버틴다"} (점선 100%)
                </p>
              </div>
            );
          })}
        />
      )}
    />
  );
}
