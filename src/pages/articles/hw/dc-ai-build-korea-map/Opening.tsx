import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DC_BUILD_GATES_SHORT } from "./viz/gates.shorts";
import { DC_MAP_OVERVIEW_SHORT, DC_MAP_RACK_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const GATES = [
  { gate: "전기를 받는 일", who: "한전·정부(계통 평가)", example: "10MW 이상이면 평가를 통과해야 한다" },
  { gate: "허가와 민원", who: "지자체·주민", example: "착공신고가 반려되기도 한다" },
  { gate: "건물", who: "사업자·구조 기술자", example: "바닥 하중과 층고가 랙을 받아야 한다" },
  { gate: "냉각과 물", who: "사업자·용수 공급자", example: "물길이 건물 안까지 들어와야 한다" },
  { gate: "통신 인입", who: "통신사", example: "경로를 둘로 받아야 한다" },
  { gate: "장비", who: "공급사·수출 통제", example: "GPU와 변압기가 제때 와야 한다" },
];

const RACK_ROWS = [
  { gate: "전기", old: "랙당 4~5kW가 가장 많은 구간(Uptime 2026 조사)", ai: "공급자가 공개한 NVL72급 랙 120~135kW", note: "120÷5 = 24배(계산)" },
  { gate: "건물(바닥)", old: "설계 도면의 허용 하중(값은 건물마다 다름)", ai: "1.5t 가정 시 발자국 기준 20.4kPa", note: "3절 계산, 비교는 ② 글" },
  { gate: "냉각", old: "공기로 열을 뺌", ai: "100kW를 ΔT 10K로 빼면 공기 약 3만 m³/h, 물 약 144L/분", note: "계산, 풀이는 ③ 글" },
  { gate: "통신", old: "도심·수도권 접속점 근처", ai: "학습은 전력이 싼 지방, 추론은 사용자 가까운 도심이 맞다는 한 시장 보고서의 구분", note: "시장 보고서 주장" },
  { gate: "장비", old: "서버를 나눠 들여옴", ai: "정부 GPU 사업이 부품가 상승으로 B200 1.5만 장 목표를 9,704장의 상위 기종으로 바꿈", note: "보도 기준" },
];

/** 본문 대응: 1(overview) → 2(gates) → 3(rack-overflow). 숫자는 dc-ai-build-korea-map.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 건물은 다 섰는데 전기는 절반뿐</h2>
        <ShortExplainer spec={DC_MAP_OVERVIEW_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            보도에 따르면 경기 안양의 한 통신사 센터는 한전에서 받을 수 있는 수전 용량을 90MW로 지었지만 계약한 전기는 45MW에 그쳤다. 추가 45MW 요청이 2025년 6월 산업부 계통평가 분과위원회를 넘지 못한 탓에 건물은 반쪽만 켤 수 있었다(한국경제 2025-07-04 보도).
          </p>
          <p className="leading-7">
            건물은 사업자가 짓는 만큼 올라가는데, 그 안에 흐를 전기를 정한 것은 건물 밖의 심사였다. 그래서 이 글이 붙드는 질문은 하나다. 한국에서 AI 데이터센터를 지을 때, 일정은 건물 안과 밖 가운데 어느 쪽이 정할까?
          </p>
          <p className="leading-7">
            전기가 들어온 뒤의 일, 곧 두 회선을 받고 배터리로 버티는 방법은{" "}
            <Link to="/cs/gpu/dc-power-intake-path">데이터센터 전기 인입 경로</Link>에서 다뤘고, 랙 한 대의 하중과 전력을 입주 전에 맞춰 보는 법은{" "}
            <Link to="/cs/gpu/datacenter-site-readiness">데이터센터 현장 준비</Link>에 있다. 여기서는 그보다 앞서, 건물이 서기 전에 무엇이 일정을 쥐는지를 한 장에 모은다.
          </p>
          <p className="leading-7">
            법과 사업 현황은 금세 낡는다. 그래서 이 글의 현재는 2026년 12월 25일로 고정하고, 언론으로만 확인한 수치에는 보도 기준이라고 적어 둔다.
          </p>
        </div>
        <ContentBoundary article="dc-ai-build-korea-map" />
      </section>

      <section id="gates" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 센터 하나가 지나야 하는 여섯 문</h2>
        <ShortExplainer spec={DC_BUILD_GATES_SHORT} />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            센터가 실제로 돌기까지는 전기, 허가, 건물, 냉각과 물, 통신, 장비가 모두 맞아야 한다. 이 여섯 항목을 여기서는 문이라고 부르고, 문마다 누가 열쇠를 쥐는지 나눠 본다.
          </p>
          <p className="leading-7">
            그림에서 건물은 문 하나일 뿐이고 나머지 다섯 문은 한전, 지자체, 통신사, 장비 공급사처럼 사업자 밖의 손에 있다. 사업자가 서두를 수 있는 것은 건물 문 하나뿐인 셈이다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[520px] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">문</th>
                <th className="py-2 pr-3">열쇠를 쥔 쪽</th>
                <th className="py-2">막히는 모습</th>
              </tr>
            </thead>
            <tbody>
              {GATES.map((g) => (
                <tr key={g.gate} className="border-b align-top">
                  <td className="py-2 pr-3 font-semibold">{g.gate}</td>
                  <td className="py-2 pr-3">{g.who}</td>
                  <td className="py-2">{g.example}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            여섯 문은 병렬로 열리지만 가동은 여섯이 모두 열린 시점에야 시작된다. 전체 일정이 문별 일정의 합이 아니라 가장 느린 문의 일정이 되는 까닭인데, 한국에서는 대체로 그 문이 전기다. 왜 그런지는 4절에서 따져 본다.
          </p>
          <p className="leading-7">
            그 전에 AI 랙이 기존 건물의 가정을 어디서 넘는지부터 숫자로 보자. 문이 왜 예전보다 좁아졌는지가 거기서 드러난다.
          </p>
        </div>
      </section>

      <section id="rack-overflow" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. AI 랙 한 대가 문마다 옛 가정을 넘는 자리</h2>
        <ShortExplainer spec={DC_MAP_RACK_SHORT} />
        <div className={`${PROSE} mb-6 mt-6`}>
          <p className="text-lg leading-8">
            옛 전산실은 랙 하나가 몇 kW를 내고 몇백 kg이라는 전제 위에 지었다. AI 랙은 이 전제를 한 문에서가 아니라 여러 문에서 동시에 넘어선다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">문</th>
                <th className="py-2 pr-3">옛 전제</th>
                <th className="py-2 pr-3">AI 랙</th>
                <th className="py-2">근거 상태</th>
              </tr>
            </thead>
            <tbody>
              {RACK_ROWS.map((r) => (
                <tr key={r.gate} className="border-b align-top">
                  <td className="py-2 pr-3 font-semibold">{r.gate}</td>
                  <td className="py-2 pr-3">{r.old}</td>
                  <td className="py-2 pr-3">{r.ai}</td>
                  <td className="py-2">{r.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="leading-7">
            이 표는 지도일 뿐이어서 값마다 풀이가 따로 있어야 한다. 바닥은 ②, 물길은 ③ 글이 계산으로 닫고, 여기서는 가장 쉬운 바닥 한 줄만 손으로 따라가 본다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 랙 한 대가 바닥을 누르는 힘"
          question="1,500kg짜리 랙은 바닥을 몇 kPa로 누를까?"
          scope="랙 한 대의 무게만 센다. 바닥판, 배관, 장비는 넣지 않는다. 랙 무게는 공급자 문서에서 확인하지 못해 가정한 값이다."
          steps={[
            {
              label: "무게를 힘으로",
              expression: "1,500kg × 9.81m/s²",
              result: "약 14.7kN",
              reason: "바닥 하중은 질량이 아니라 힘으로 적는다.",
            },
            {
              label: "랙 발자국으로 나눔",
              expression: "14.7kN ÷ 0.72m²(0.6m × 1.2m)",
              result: "약 20.4kPa",
              reason: "랙이 바닥에 실제로 닿는 면적을 기준으로 한 가장 보수적인 값이다.",
            },
            {
              label: "통로 절반씩 더한 면적으로 나눔",
              expression: "14.7kN ÷ 1.44m²(발자국 0.72m²의 두 배)",
              result: "약 10.2kPa",
              reason: "랙을 줄지어 놓으면 앞뒤 통로가 하중을 나눠 받는다고 보는 값이다. 2배는 이 글의 가정이다.",
            },
          ]}
          conclusion="같은 랙이 바닥을 20.4kPa(발자국 기준) 또는 10.2kPa(통로 포함)로 누른다. 어느 값과 비교해야 하는지는 구조 기술자의 설계 도면이 정한다."
          caveats={[
            "1.5t, 0.6m×1.2m, 분담 면적 1.44m²는 계산을 보이려고 정한 가정이다. 엔비디아와 한 서버 제조사의 공개 문서에서 랙 무게를 확인하지 못했다.",
            "옛 전산실의 설계 활하중 값은 국가건설기준 원문을 열어 확인하지 못해 이 글에서 숫자로 쓰지 않는다.",
          ]}
        />
        <div className={`${PROSE} mt-6`}>
          <p className="leading-7">
            숫자 하나가 건물의 설계 가정을 넘는 것과 그 건물을 고쳐 쓸 수 있는지는 다른 문제다. 다음 절에서는 한국에서 이 여섯 문이 각각 무엇에 걸리는지를 확인된 만큼만 정리한다.
          </p>
        </div>
      </section>
    </>
  );
}
