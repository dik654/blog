import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COLO_CHECKLIST_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const CHECKLIST = [
  ["전력 수치", "수전·계약·IT MW를 각각 적은 문서가 있는가", "세 값과 기준 날짜", "1절"],
  ["전력 확정", "계통영향평가 통보서의 용량·발급일·유효기간·사업자 이름", "통보서 사본 또는 계약 확인서", "2절"],
  ["증설", "추가분 평가를 받았는가, 언제 받는가", "받았다는 문서 또는 일정과 책임", "2절"],
  ["수전 회선", "두 회선이 어느 변전소·변압기에서 오는가", "변전소와 변압기 구분", "2절"],
  ["랙 전력", "랙당 kW는 평균인가 상한인가", "문구의 정의와 고밀도 구역 한도(kW)·랙 수", "3절"],
  ["랙 급전", "랙에 주는 전압과 방식은 무엇인가", "교류·직류 구분과 전압", "3절"],
  ["하중", "허용 하중과 기준 면적, 집중 하중, 이중마루 여부", "kN/m²(또는 kg/m²)와 면적, 반입 경로 허용치", "4절"],
  ["수냉 인입", "시설 물의 공급 온도·유량·압력, 수질 책임, CDU 소유", "서면 사양과 책임 표", "5절"],
  ["물 금지 조항", "랙 근처 물을 막는 약관이 있는가", "약관 조항 확인과 예외 절차", "5절"],
  ["남는 공기 열", "수냉 랙에서 공기로 나가는 열의 공조 용량이 있는가", "랙당 kW의 공조 용량", "5절"],
  ["등급", "Tier 인증서가 있는가, 냉각도 같은 등급인가", "발급 문서와 범위 또는 구성도", "6절"],
  ["냉각 지속", "펌프와 CDU가 UPS에 물려 있는가, 정전 뒤 재기동 시간은", "구성도와 시험 기록", "6절"],
  ["회선", "관로가 물리적으로 다른 경로 둘 이상인가, 입주 통신사는 몇 곳인가", "관로도와 통신사 목록, 크로스커넥트 요금·기간", "7절"],
  ["배터리", "배터리 종류와 위치, 구획 단위, 선별 차단 범위", "구획도와 최근 화재안전점검 결과", "8절"],
  ["계약", "전력 과금이 계약 kW 정액인가 사용량인가, 기본요금은 누가 지는가", "요금 산식", "요금 글"],
  ["입지", "민원이나 행정 소송이 진행 중인가, 착공신고가 수리됐는가", "진행 상태 확인", "한국 현황 글"],
] as const;

const OPENED = [
  { label: "한 인프라 투자 회사의 하남 데이터센터 자산 소개(사업자 자료)", note: "수전용량 40MW, 목표 IT 부하 25.44MW, 연면적, 서버랙 2,800개, 준공일 확인. 계약 전력이라는 항목은 없음" },
  { label: "Uptime Institute의 Tier 설명 페이지(기관 자료)", note: "네 등급의 정의와 인증을 이 기관만 줄 수 있다는 주장 확인. N+1·2N 표기는 없음" },
  { label: "ASHRAE TC 9.9 백서 「Emergence and Expansion of Liquid Cooling in Mainstream Data Centers」(2021)", note: "코로케이션의 서비스 수준 계약이 랙 가까이 물을 배제하는 경우 확인" },
  { label: "소방청 보도자료(2026년 8월 27일)", note: "163개소 조사 계획, 전산실·배터리실·UPS실 분리 여부 점검 항목 확인. 결과 수치 없음" },
  { label: "전력계통영향평가 관련 법령과 고시", note: "통보서의 1년 유효·양도 불가, 추가 10MW 재평가는 전력계통영향평가 글에서 원문으로 확인한 내용을 가리킴" },
];

/** 본문 대응: 9(checklist) → 10(sources) → review(prediction-questions). */
export default function Limits() {
  return (
    <>
      <section id="checklist" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 점검표 한 장</h2>
        <ShortExplainer spec={COLO_CHECKLIST_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞 절의 질문을 한 장으로 모으면 센터를 비교할 때 같은 줄에 같은 답을 놓을 수 있다. 오른쪽 열이 받을 문서의 모양이며, 말로만 받은 답은 비워 두었다고 표시해 두면 후보를 줄일 때 어느 센터가 어디서 답을 아꼈는지 보인다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">항목</th>
                <th className="py-2 pr-3">되물을 것</th>
                <th className="py-2 pr-3">받을 답</th>
                <th className="py-2">본문</th>
              </tr>
            </thead>
            <tbody className="align-top">
              {CHECKLIST.map(([a, b, c, d]) => (
                <tr key={a} className="border-b">
                  <td className="py-2 pr-3">{a}</td>
                  <td className="py-2 pr-3">{b}</td>
                  <td className="py-2 pr-3">{c}</td>
                  <td className="py-2">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표를 센터의 점수표로 읽으면 안 된다. 비어 있는 칸이 곧 협상에서 무엇을 더 요구할지의 목록이며, 칸마다 가중치를 주는 일은 용도에 따라 달라 여기서 정하지 않는다. 전력 과금의 구조는 <Link to="/cs/gpu/dc-power-usage-billing">전기 사용량과 요금</Link>, 상면 계약 단위는 <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 실무</Link>를 참고한다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 직접 열어 본 것과 열지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래는 2026년 12월 25일에 직접 열어 확인한 것이다. 1절의 100MW 사슬, 3절의 130kW·10kW·650kW, 4절의 1,500kg·5kPa·12kPa, 5절의 15%는 모두 설명용 가정이며 어느 센터나 제조사의 값도 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {OPENED.map((s) => (
            <li key={s.label} className="list-disc">
              {s.label}
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">AI 랙 무게의 공급자 원문, 건축구조기준의 전산실 활하중 값. 그래서 4절은 가정과 역산 식만 썼다.</li>
            <li className="list-disc">Tier Standard 원문과 설계·시공·운영 인증의 구체 정의, TIA-942 최신판의 등급 정의.</li>
            <li className="list-disc">한국 데이터센터의 회선·교환 지점 통계와 지방 센터의 왕복 지연 실측, 국내 가격(찾지 못함).</li>
            <li className="list-disc">소방청 점검의 결과와 배터리실 미분리 비율(조사 계획을 알리는 보도자료만 열었다).</li>
            <li className="list-disc">하남 센터의 두 숫자가 같은 시점의 계획인지, 지금 실제 가동 중인 값인지.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            1절의 사슬에서 계약 전력이 80MW가 아니라 60MW라면 AI 랙은 몇 대 남짓일까? (답: 서버 몫이 같은 비율로 줄면 50 × 60 ÷ 80 = 37.5MW, 37,500 ÷ 130 ≈ 288대, 1절)
          </p>
          <p className="leading-7">
            열 한도가 650kW인 고밀도 구역에 한 대 130kW 랙은 몇 대 들어가고, 한 대 100kW 랙이라면 어떻게 달라질까? (답: 650 ÷ 130 = 5대, 650 ÷ 100 = 6.5이므로 6대, 3절)
          </p>
          <p className="leading-7">
            허용 하중이 5kPa에서 12kPa가 되면 1,500kg 랙 한 대가 차지해야 하는 면적은 얼마나 줄까? (답: 2.9㎡에서 1.2㎡로 줄어 약 2.4배, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
