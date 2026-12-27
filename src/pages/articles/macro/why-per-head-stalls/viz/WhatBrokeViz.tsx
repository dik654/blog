import { StableSceneStack } from "@/components/viz/StableSceneStack";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: what-broke 절. 숫자는 본문과 인용 2·3의 값 그대로입니다.
 * 1820 → 2022: 인구 1,042,017 → 7,802,034(천 명) = 약 7.5배, 1인당 GDP 1,127.7 → 16,676.7(2011년 달러) = 약 15배.
 * 1950 → 2022: 1인당 GDP 3,360.2 → 16,676.7(약 5배). 합계출산율 1950년 4.85 → 2023년 2.25(절반 아래).
 */
const POP_1820 = 1042017;
const POP_2022 = 7802034;
const GDP_1820 = 1127.7;
const GDP_1950 = 3360.2;
const GDP_2022 = 16676.7;
const TFR_1950 = 4.85;
const TFR_2023 = 2.25;

const POP_X = POP_2022 / POP_1820;
const GDP_X = GDP_2022 / GDP_1820;
const GDP_X_1950 = GDP_2022 / GDP_1950;
const TFR_X = TFR_2023 / TFR_1950;

const SCENES = [
  {
    label: "1820년부터 2022년까지 둘 다 올랐다",
    summary: `사람 ×${POP_X.toFixed(1)} · 한 사람 몫 ×${GDP_X.toFixed(1)}`,
    note: "1820년을 1로 둔 배수다. 모형대로라면 한 사람 몫이 오르내려도 장기적으로 제자리 근처에 머물러야 했다. 실제로는 인구가 약 7.5배가 되는 동안 한 사람 몫은 약 15배가 됐다. 여기서 한 사람 몫은 식량을 포함한 생산 전체를 인구로 나눈 1인당 GDP다.",
  },
  {
    label: "한 사람 몫이 늘던 시기에 출산율은 내렸다",
    summary: `1인당 GDP ×${GDP_X_1950.toFixed(1)} · 출산율 ×${TFR_X.toFixed(2)}`,
    note: "모형은 몫이 늘면 인구도 더 는다고 봤다. 1950년 이후 세계 1인당 GDP는 2022년까지 약 5배가 됐다. 여성 한 명이 평생 낳을 것으로 보는 아이 수인 합계출산율은 2023년까지 절반 아래로 내려갔다. 두 표로 같은 시기 변화를 볼 수 있지만 소득이 출산을 줄였다는 인과까지 확인할 수는 없다.",
  },
  {
    label: "세 가지 가정 중 둘이 맞지 않았다",
    summary: "깨짐 2 · 유지 1",
    note: "첫째, 수확량이 배수를 곱하듯 늘었다는 설명은 이 글에서 통계로 따로 확인하지 않은 일반적인 서술이다. 둘째 가정은 앞 장면의 수치와 비교할 수 있다. 셋째인 땅의 제약은 그대로다. 같은 땅에서 거두는 양이 늘었다.",
  },
] as const;

const POP = "#ef4444";
const FOOD = "#0ea5e9";
const MUTED = "#94a3b8";

function Row({
  label,
  detail,
  value,
  max,
  color,
  text,
}: {
  label: string;
  detail: string;
  value: number;
  max: number;
  color: string;
  text: string;
}) {
  return (
    <div className="grid grid-cols-[minmax(0,1fr)_4rem] items-end gap-x-3 gap-y-1 text-xs sm:text-sm">
      <span className="col-span-2 font-semibold">
        {label} <span className="font-normal text-muted-foreground">{detail}</span>
      </span>
      <div className="relative h-4 min-w-0 rounded-sm bg-muted/40">
        <div className="h-full rounded-sm" style={{ width: `${(value / max) * 100}%`, backgroundColor: color }} />
        <div className="absolute -top-1 h-6 border-l border-dashed" style={{ left: `${(1 / max) * 100}%`, borderColor: "#334155" }} />
      </div>
      <span className="text-right font-mono font-bold">{text}</span>
    </div>
  );
}

function SinceIndustry() {
  const max = 16;
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">막대 = 1820년을 1로 놓은 배수 (눈금 0 ~ {max})</p>
      <div className="space-y-4">
        <Row label="사람 수" detail="약 10억 4천만 → 약 78억 명" value={POP_X} max={max} color={POP} text={`×${POP_X.toFixed(1)}`} />
        <Row
          label="한 사람 몫(1인당 GDP)"
          detail="1,128 → 16,677달러(2011년 달러)"
          value={GDP_X}
          max={max}
          color={FOOD}
          text={`×${GDP_X.toFixed(1)}`}
        />
        <p className="text-xs text-muted-foreground">세로 점선은 1820년 수준(×1)이다. 이 모형대로라면 한 사람 몫은 오르내려도 장기적으로 제자리에 머문다.</p>
      </div>
    </div>
  );
}

function FertilityRow({
  label,
  unit,
  from,
  to,
  max,
  fromYear,
  toYear,
  color,
}: {
  label: string;
  unit: string;
  from: number;
  to: number;
  max: number;
  fromYear: string;
  toYear: string;
  color: string;
}) {
  return (
    <div className="space-y-1 text-xs sm:text-sm">
      <p className="font-semibold">
        {label} <span className="font-normal text-muted-foreground">{unit}</span>
      </p>
      {[
        { year: fromYear, v: from, strong: false },
        { year: toYear, v: to, strong: true },
      ].map((r) => (
        <div key={r.year} className="grid grid-cols-[3rem_minmax(0,1fr)_4.5rem] items-center gap-2">
          <span className="text-muted-foreground">{r.year}</span>
          <div className="h-4 min-w-0 rounded-sm bg-muted/40">
            <div className="h-full rounded-sm" style={{ width: `${(r.v / max) * 100}%`, backgroundColor: color, opacity: r.strong ? 0.9 : 0.45 }} />
          </div>
          <span className={`text-right font-mono ${r.strong ? "font-bold" : ""}`}>{r.v.toLocaleString("en-US")}</span>
        </div>
      ))}
    </div>
  );
}

function Fertility() {
  return (
    <div className="space-y-4">
      <p className="text-xs text-muted-foreground">두 줄의 단위가 달라 눈금을 따로 뒀다. 변한 방향만 견준다.</p>
      <FertilityRow label="한 사람 몫(1인당 GDP)" unit="2011년 달러, 세계" from={Math.round(GDP_1950)} to={Math.round(GDP_2022)} max={17000} fromYear="1950" toYear="2022" color={FOOD} />
      <FertilityRow label="합계출산율" unit="여성 1명당 아이 수, 세계 평균" from={TFR_1950} to={TFR_2023} max={5} fromYear="1950" toYear="2023" color={POP} />
      <p className="text-xs text-muted-foreground">고리가 기대한 방향: 몫 ↑ → 사람 수 ↑ · 이 기간 세계 평균: 몫 ↑, 출산율 ↓</p>
    </div>
  );
}

const ASSUMPTIONS = [
  { name: "거두는 양은 같은 양씩 더해진다", verdict: "깨짐", why: "같은 땅에서 거두는 양이 곱해지는 쪽에 가깝게 바뀜 (통계로 따로 확인하지 않은 서술)" },
  { name: "몫이 늘면 사람 수가 그만큼 는다", verdict: "깨짐", why: "마지막 화살표가 약해졌고, 방향이 뒤집힌 곳도 있음" },
  { name: "땅은 늘지 않는다", verdict: "유지", why: "지금도 그렇다. 늘어난 것은 땅이 아니라 같은 땅에서 거두는 양" },
] as const;

function Verdicts() {
  return (
    <ol className="space-y-3 text-xs sm:text-sm">
      {ASSUMPTIONS.map((a, i) => {
        const broke = a.verdict === "깨짐";
        return (
          <li key={a.name} className="grid grid-cols-[1.5rem_minmax(0,1fr)_3rem] items-start gap-2 border-l pl-3" style={{ borderColor: broke ? POP : MUTED }}>
            <span className="font-mono text-muted-foreground">{i + 1}</span>
            <span>
              <span className="block font-semibold">{a.name}</span>
              <span className="block text-muted-foreground">{a.why}</span>
            </span>
            <span className="text-right font-bold" style={{ color: broke ? POP : "#64748b" }}>
              {a.verdict}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export default function WhatBrokeViz() {
  return (
    <SceneShell
      eyebrow="빗나간 예측"
      title="인구도 늘고 한 사람 몫도 올랐다"
      description="모형대로라면 한 사람 몫은 제자리에 머물렀을 것이다. 예측과 실제 수치를 나란히 놓고 어느 가정이 맞지 않았는지 살펴보자."
      note="Maddison Project Database 2023의 세계 추정치와 유엔의 세계인구전망 2024를 사용했다. 배수는 이 수치들을 나눠 구했다."
      ariaLabel="1820년 이후 인구와 1인당 GDP의 배수, 1950년 이후 출산율, 세 가정의 판정"
      scenes={SCENES}
      render={(active) => (
        <StableSceneStack active={active} scenes={[<SinceIndustry key="a" />, <Fertility key="b" />, <Verdicts key="c" />]} />
      )}
    />
  );
}
