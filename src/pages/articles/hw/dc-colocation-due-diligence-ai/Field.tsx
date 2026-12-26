import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { COLO_BATTERY_SHORT, COLO_TELECOM_SHORT, COLO_TIER_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(tier) → 7(telecom) → 8(battery-zone). Tier 설명은 Uptime Institute 공식 설명 페이지(2026-12-25 확인)에 기댄다. */
export default function Field() {
  return (
    <>
      <section id="tier" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 등급은 인증서인가, 센터의 자기소개인가</h2>
        <ShortExplainer spec={COLO_TIER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            소개서에 &quot;Tier III급&quot;이라고 적혀 있으면 먼저 인증을 받았다는 뜻인지 그 수준으로 지었다는 뜻인지부터 가려야 한다. Uptime Institute는 Tier 인증을 자기들만 줄 수 있다고 밝히고 있어서(기관 스스로의 주장이다), 인증서가 없다면 &quot;급&quot;은 센터가 쓴 표현이다.
          </p>
          <p className="leading-7">
            네 등급의 차이는 Uptime 설명 페이지에서 읽을 수 있다. Tier I은 UPS와 전용 냉방과 발전기를 갖추되 정비하려면 설비 전체를 세워야 하고, Tier II는 전력과 냉방 구성품에 예비를 더했으나 배전 경로는 하나다. Tier III은 배전 경로까지 이중이어서 어떤 부품도 IT를 세우지 않고 정비할 수 있으며, Tier IV는 물리적으로 분리한 독립 계통을 여러 개 두고 냉방이 끊기지 않는 결함 허용 구성이다.
          </p>
          <p className="leading-7">
            그 페이지에는 N+1이나 2N이라는 표기가 없다. 흔히 N은 부하를 감당하는 데 필요한 대수, N+1은 한 대의 여유, 2N은 같은 계통을 통째로 하나 더 두는 것을 뜻하는데, 이 풀이는 Tier 표준 원문을 열어 확인한 것이 아니라 일반 용어 설명이다. 센터가 N+1이라고 하면 어느 설비(전기만인지 냉각까지인지)의 N+1인지 되물어야 한다.
          </p>
          <p className="leading-7">
            그래서 인증이면 발급 문서를 받아 범위를 보고, 자기 표현이면 구성도를 받아 직접 읽는다. AI 랙에서는 냉각이 특히 중요하다. 수냉 펌프와 CDU가 UPS에 물려 있는지, 정전 뒤 냉동기가 다시 돌아 정상 온도로 돌아오기까지 얼마나 걸리는지(<Link to="/cs/gpu/dc-cooling-operations">냉각 운영</Link>)가 전기 등급만큼 서버를 지키기 때문이다.
          </p>
        </div>
      </section>

      <section id="telecom" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 회선은 건물 밖 관로가 몇 갈래인지부터</h2>
        <ShortExplainer spec={COLO_TELECOM_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            건물 안을 아무리 이중으로 만들어도 밖에서 들어오는 관로가 한 도랑에 함께 묻혀 있으면 굴착 사고 하나에 둘이 같이 끊긴다. 그래서 첫 번째 질문은 인입 관로가 물리적으로 다른 경로로 둘 이상 들어오는가, 각각 다른 인입실로 들어가는가다.
          </p>
          <p className="leading-7">
            다음은 어떤 회선을 쓸 수 있느냐다. 입주한 통신사와 인터넷 교환 지점이 몇 곳인지, 크로스커넥트(같은 건물 안 두 사업자를 잇는 전용 케이블)의 요금과 개통까지 걸리는 기간, 통신사를 바꿀 자유가 있는지를 확인한다. 상면 계약과 크로스커넥트 실무는 <Link to="/cs/gpu/dc-rack-floor-practice">랙 앞 실무</Link> 글에 있다.
          </p>
          <p className="leading-7">
            수도권 밖 센터라면 하나가 더 붙는다. 수도권 교환 지점과 해외 회선까지 가는 경로와 왕복 지연을 실측값으로 받아야 하는데, 학습용 큰 데이터를 옮기는 일이 아니라 서비스 지연이 중요한 용도라면 이 값이 입지 선택을 뒤집기도 한다. 지방 센터의 회선과 인력 문제에 대한 공개 통계는 이번에 확보하지 못했다.
          </p>
        </div>
      </section>

      <section id="battery-zone" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 배터리는 어디에 있고 어디까지 끊기나</h2>
        <ShortExplainer spec={COLO_BATTERY_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            배터리실의 위치와 종류도 입주 전에 묻는다. 납축전지인가 리튬이온인가, 전산실과 분리된 방인가, 불이 났을 때 구역 단위로 골라 전원을 끊을 수 있는가. 판교와 국정자원 화재에서 이 질문이 왜 중요해졌는지는 <Link to="/cs/gpu/dc-incident-response">장애 대응</Link>과 <Link to="/cs/gpu/dc-power-intake-path#limits">전기 인입 경로의 마지막 절</Link>에 있다.
          </p>
          <p className="leading-7">
            소방청은 2026년 8월 27일 보도자료에서 전국 데이터센터 163개소(공공 65, 민간 98)를 9월 1일부터 10월 30일까지 화재안전조사하겠다고 알렸고, 점검 항목에는 전산실과 배터리실과 UPS실의 분리 여부가 들어 있다(보도자료를 열어 확인했고 이 시점에는 조사 계획이어서 결과 수치는 없다).
          </p>
          <p className="leading-7">
            센터에 던질 말은 간단하다. 가장 최근의 화재안전점검 결과와 지적 사항, 배터리 구획 단위와 차단 가능한 범위를 문서로 달라는 것이다. 입주자가 랙 단위로 전원을 잠그고 에너지를 뺄 수 있게 하는 절차가 센터와 입주자 사이에 합의되어 있는지도 함께 확인한다.
          </p>
        </div>
      </section>
    </>
  );
}
