import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DCK_STALLED_SHORT, DCK_CAPITAL_SHORT, DCK_CALENDAR_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const DATES = [
  { when: "2027년 1분기", what: "당진 석문산단의 산단계획 변경(업종·용적률) 승인 목표", who: "정부 보도자료(2026-12-09), 목표" },
  { when: "2027년 3월", what: "새만금 165MW 착공", who: "새만금개발청, 예정" },
  { when: "2027년 3월 10일", what: "인공지능 데이터센터 특별법 시행", who: "법률 제21759호, 공포 2026-06-09" },
  { when: "2027년 6월", what: "파주 1동 준공", who: "LG유플러스(사업자 주장), 예정" },
  { when: "2027년", what: "포항 40MW 준공, 해남은 기존 센터에서 일부 자원 선제공", who: "보도, 예정" },
  { when: "2028년", what: "해남 준공, 동해 2분기 첫 100MW", who: "정부·삼성SDS 자료, 보도, 목표" },
  { when: "2029년 3월", what: "구미 60MW 가동", who: "삼성SDS(사업자 주장), 목표" },
];

/** 본문 대응: 7(stalled) → 8(capital) → 9(calendar-2027). 숫자는 ../dc-korea-project-status-2026.tsx 머리 주석의 공유 숫자. */
export default function Field() {
  return (
    <>
      <section id="stalled" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 멈춰 선 곳: 발표에서 서 있는 사업과 아파트 옆 소형 센터</h2>
        <ShortExplainer spec={DCK_STALLED_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            코리아중앙데일리의 2026년 9월 7일 기사는 스타게이트 코리아가 발표 1년이 되도록 제자리라고 전했다. 삼성SDS는 확정된 것이 없고 결정은 오픈AI에 달렸다고 했고, SK텔레콤은 양해각서 이후 진전이 없으며 오픈AI의 수요 규모가 정해지지 않았다고 했다.
          </p>
          <p className="leading-7">
            오픈AI는 한국 프로젝트가 여전히 논의 중이라고만 답했고, 익명의 업계 관계자는 두 회사가 전력과 용수를 댈 부지를 못 구했다고 말했는데, 익명 진술이라 사실로는 쓰지 않는다. 2026년 2월에 장관이 3월 착공을 목표라고 했지만 기사는 그 목표가 지켜졌다는 소식을 전하지 않는다.
          </p>
          <p className="leading-7">
            다른 막힘은 주택가에서 나온다. 주간경향의 2026년 10월 26일 보도에 따르면 서울 금천구 독산동에서는 수전 4.98MW, 20층 높이 센터가 아파트에서 90m 거리에 올라가고 있고, 주민이 2025년 10월에 알게 된 뒤 전자파와 소음, 열, 배터리 화재를 우려해 항의했다.
          </p>
          <p className="leading-7">
            사업 측과 구청은 전자파가 기준의 1% 미만이라고 설명했고, 사업자가 낸 업무방해 금지 가처분은 1심에서 주민 쪽이 이겼으며 서울시 행정심판은 구청 쪽 손을 들어 주민이 구청을 상대로 소송 중이라고 한다. 구청은 건축허가가 기속행위라 취소에 한계가 있다고 답했다고 보도되었다.
          </p>
          <p className="leading-7">
            같은 기사에는 전남 무안 오룡지구 200MW 계획에서 주민설명회가 취소되고 군의회가 불허를 촉구했다는 내용도 있다. 소형 센터가 평가 대상인 10MW에 못 미치는 것이 우연인지는 알 수 없으니 해석으로 남겨 두고, 평가 대상 기준 자체는 <Link to="/cs/gpu/dc-grid-impact-assessment-korea#where-10mw">평가 글의 5절</Link>에 있다.
          </p>
          <p className="leading-7">
            부지 규정에 걸린 곳도 있다. 정부 합동 보도자료(2026-12-09)에 따르면 당진 석문산단의 약 7조 원 AI 데이터센터는 현행 업종으로는 입주할 수 없어서, 업종을 정보서비스로 바꾸고 현재 250%인 용적률을 올리는 계획 변경을 2027년 1분기에 승인하는 것이 목표다.
          </p>
        </div>
      </section>

      <section id="capital" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 수도권은 짓는 대로 차고, 지방의 숫자는 서로 견주기 어렵다</h2>
        <ShortExplainer spec={DCK_CAPITAL_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            LG유플러스의 2026년 6월 8일 자료에 따르면 파주 AI 데이터센터는 전력 200MW가 확정되었고 1동은 2027년 6월 준공 예정이며 임대 계약이 끝나 준공 전에 완판되었다. 연면적은 약 15만㎡이고, 공랭과 칩 직접 수랭을 섞은 구조이며 직접 수랭이 자체 시험에서 공랭보다 에너지 효율이 약 24% 좋았다고 한다(모두 사업자 주장).
          </p>
          <p className="leading-7">
            같은 회사는 이 규모가 수도권에서 유일하다고 밝혔지만 다른 사업자의 용량은 확인하지 못했으므로 그 표현은 회사의 비교로만 읽는다. 수도권에서는 전력이 확정된 부지에 건물을 올려 임차인을 먼저 구하는 순서가 가능해서 건물보다 전기가 앞서는 사례로 읽힌다.
          </p>
          <p className="leading-7">
            지방 사례의 숫자는 성격이 제각각이다. 삼성SDS는 2026년 1월 7일 구미시·경북도와 60MW AI 데이터센터 MOU를 맺고 건물과 설비 4,273억 원을 공시했으며 2029년 3월 가동이 목표다. 포항은 2026년 7월 20일 광명일반산업단지에서 착공식을 열었고 1차분 40MW에 민간투자 약 2조 원, 2027년 준공 예정이라고 한다(투자사 네오AI클라우드, 시공 현대건설, 보도 기준).
          </p>
          <p className="leading-7">
            이 숫자들을 MW로 나누면 사업마다 크게 차이가 나지만, 그 차이를 효율의 차이로 읽으면 안 된다. 아래 계산이 이유를 보여 준다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 투자액을 MW로 나누면 견줄 수 있을까"
          question="구미, 새만금, 포항의 투자액을 MW로 나누면 사업끼리 비싸고 싼 순서를 말할 수 있을까?"
          scope="구미(건물·설비 4,273억 원, 60MW, 삼성SDS 공시), 새만금(건물 약 2.675조, 165MW, 새만금개발청), 포항(약 2조, 40MW, 보도 기준)의 값을 억 원 단위로 나눴다. 각 MW가 수전인지 IT 부하인지, 투자에 GPU가 들어가는지는 자료에 구분이 없다."
          conclusion="나눈 값은 약 71억, 약 162억, 500억 원으로 약 일곱 배로 벌어지지만 무엇을 포함한 투자인지가 달라 사업 사이의 효율 차이로 읽을 수 없다."
          steps={[
            {
              label: "구미",
              expression: "4,273 ÷ 60",
              result: "약 71억 원/MW",
              reason: "공시에서 건물·설비로 밝힌 금액이라 GPU는 들어 있지 않은 것으로 읽힌다.",
            },
            {
              label: "새만금",
              expression: "26,750 ÷ 165",
              result: "약 162억 원/MW",
              reason: "건물만의 금액이다. 같은 사업의 GPU 등 약 2.2조 원은 뺐고, 이 MW가 수전인지 IT 부하인지는 자료에 구분이 없다.",
            },
            {
              label: "포항",
              expression: "20,000 ÷ 40",
              result: "500억 원/MW",
              reason: "약 2조 원이 무엇으로 이루어졌는지 기사에 없어서 GPU 포함 여부를 알 수 없다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            그래서 투자액을 비교하려면 건물, 전력 설비, GPU 중 무엇이 들어 있는지와 MW의 종류가 같아야 한다. 구미 센터의 착공 여부와 포항의 오픈AI·삼성 관련 여부는 이번에 공개 자료에서 확인하지 못했다.
          </p>
        </div>
      </section>

      <section id="calendar-2027" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 2027년 이후에 걸려 있는 날짜들</h2>
        <ShortExplainer spec={DCK_CALENDAR_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            지금까지의 사례에서 앞으로 일어날 일만 날짜순으로 모으면 2027년과 2028년에 몰려 있다. 아래 표의 날짜는 모두 발표된 목표나 예정이어서, 하나라도 밀리면 그 사업의 가동도 같이 밀린다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">날짜</th>
                <th className="py-2 pr-3">무엇이</th>
                <th className="py-2">누가 말했나</th>
              </tr>
            </thead>
            <tbody className="align-top">
              {DATES.map((d) => (
                <tr key={d.when + d.what} className="border-b">
                  <td className="py-2 pr-3">{d.when}</td>
                  <td className="py-2 pr-3">{d.what}</td>
                  <td className="py-2">{d.who}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            2027년 3월 10일 시행되는 인공지능 데이터센터 특별법은 공포만 된 상태로 이 글의 기준일을 지난다. 비수도권의 평가 면제 용량은 시행령이 정해야 하는데 이번에 시행령을 확인하지 못했으므로, 표의 어떤 사업에 면제가 적용될지는 지금 말할 수 없다.
          </p>
          <p className="leading-7">
            이 표는 기준일이 지나면 곧 낡는다. 새로 읽을 때는 같은 사업의 같은 칸(허가, 착공, 가동)이 실제로 채워졌는지부터 보고, 센터를 빌리는 쪽이라면 <Link to="/cs/gpu/dc-colocation-due-diligence-ai">센터를 고를 때 물을 것</Link>으로 이어서 읽으면 된다.
          </p>
        </div>
      </section>
    </>
  );
}
