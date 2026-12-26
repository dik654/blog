import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import FreeCoolingViz from "./viz/FreeCoolingViz";
import { OPERATIONS, SOURCE } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const NORMAL_READING = `# CDU-2 2차 루프, 랙 R12 (예시 출력)
공급 온도   32.0°C   설정 32.0°C
실내 노점   14.5°C   → 공급이 노점보다 17.5K 높음   정상
유량        130 L/분  R12 최소 120 L/분(예시)        정상
필터 차압   0.3 bar   교체 기준 0.8 bar(예시)        정상
펌프        P1 운전  P2 운전  P3 대기(N+1, 주간 교대)
글리콜      26%(굴절계, 세 지점 평균)   pH 9.1`;

const FAULT_READING = `# 신규 랙 R13을 같은 CDU에 연결한 이틀 뒤 (예시 출력)
필터 차압   0.9 bar   → 교체 기준 초과
유량        96 L/분   → R12 최소 120 L/분 미만
글리콜      22%       → 25% 미만, 미생물 억제력 약화
GPU R12-07  사용률 100%   클럭 1.38 GHz   thermal slowdown
다른 CDU 계통 랙   스로틀 플래그 없음`;

/** 본문 대응: 5(source) → 6(operations). 원문 인용은 짧게, 나머지는 사례(400kW 방, 115kW 수랭 랙)에 적용한다. */
export default function Field() {
  return (
    <>
      <section id="source" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 백서와 기준과 실험이 실제로 말하는 것</h2>
        <div className="mb-6">
          <ShortExplainer spec={SOURCE} />
        </div>
        <div className={`${PROSE} mb-6`}>
          <p className="text-lg leading-8">
            앞의 숫자는 성격이 셋으로 나뉜다. 공급사 백서의 모델, 학회의 기준표, 대학 실험실의 실측인데, 원문 몇 곳을 펼쳐 그 경계를 확인해 보자.
          </p>
        </div>

        <div id="source-wp179" className="scroll-mt-20">
          <CitationBlock
            source="Schneider Electric White Paper 179 Rev 0 — Data Center Temperature Rise During a Cooling System Outage"
            citeKey={1}
            href="https://www.sustainabilitymatters.net.au/content/sustainability/white-paper/data-centre-temperature-rise-during-a-cooling-system-outage-303657868/download"
          >
            요지: 칠러 제어기는 1/4 사이클의 정전만 견디고, 그보다 길면 재기동에 보통 10~15분이 걸린다. 급속 재기동 칠러는 4~5분이다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              3절과 4절의 12분, 41°C, 17분, 분당 5°C 이상이 모두 이 백서에서 왔다. 41°C와 17분은 실측이 아니라 예시 방을 넣은 열 모델의 결과라서, 구성에 따라 결과가 갈린다는 증거로만 쓴다.
            </p>
            <p className="leading-7">
              같은 백서는 효율을 높이는 흐름이 냉각 정지 때의 상승 속도를 오히려 높일 수 있다고 경고하며, 고밀도화, 높은 급기 온도, 용량을 딱 맞춘 설계, 컨테인먼트를 꼽는다. 평소에 아낀 여유가 비상시의 여유이기도 하기 때문이다.
            </p>
          </div>
        </div>

        <ExplainedFormula
          question="칠러가 쉬는 동안 냉수를 대신 보낼 축열조는 얼마나 커야 할까?"
          idea="칠러가 쉬는 시간 동안 IT가 낸 열을 탱크 물이 공급과 환수 온도차만큼 데워지며 받아야 한다."
          formula={String.raw`V_{\text{tank}} \ge \frac{P_{\text{IT}} \, t_{\text{restart}}}{\rho \, c_p \, \Delta T}`}
          annotatedFormula={String.raw`\underbrace{V_{\text{tank}}}_{\text{탱크 부피}} \ge \frac{\overbrace{P_{\text{IT}}}^{400\text{kW}} \, \overbrace{t_{\text{restart}}}^{720\text{초}}}{\underbrace{\rho \, c_p}_{\text{물 1m}^3\text{의 열용량}} \, \underbrace{\Delta T}_{8.3\text{K}}}`}
          operations={[
            {
              expression: String.raw`P_{\text{IT}} \, t_{\text{restart}}`,
              annotation: "칠러가 쉬는 동안 쌓이는 열이다. 400kW에 720초를 곱해 288MJ이 된다",
            },
            {
              expression: String.raw`\rho \, c_p \, \Delta T`,
              annotation: "물 1m³가 8.3K 데워지며 받는 열이다. 약 34.7MJ이다",
            },
            {
              expression: String.raw`V_{\text{tank}} \ge`,
              annotation: "쌓이는 열을 물 1m³가 받는 열로 나누면 탱크의 최소 부피가 나온다",
            },
          ]}
          terms={[
            { symbol: String.raw`P_{\text{IT}}`, name: "IT 부하", description: "방에서 열로 바뀌는 서버 전력이다. 사례는 400kW다." },
            { symbol: String.raw`t_{\text{restart}}`, name: "칠러 재기동 시간", description: "정전 뒤 다시 냉수를 내기까지의 시간이다. 사례는 12분이다." },
            { symbol: String.raw`\rho \, c_p`, name: "물의 체적 열용량", description: "물 1m³를 1K 올리는 열로 약 4.19MJ이다." },
            { symbol: String.raw`\Delta T`, name: "냉수 공급·환수 온도차", description: "탱크 물이 공조기를 지나며 데워지는 폭이다. 사례는 8.3K다." },
          ]}
          assumptions={[
            "탱크 물이 전부 같은 온도차로 쓰인다고 둔다. 성층이 섞이는 몫과 배관 체적은 더 얹는다.",
            "IT 열이 칠러가 쉬는 동안 줄지 않는다고 둔다.",
          ]}
          interpretation="사례에 넣으면 400kW × 720초 ÷ (4.186 × 8.3) ≈ 8.3m³이고, 재기동 4분이면 약 2.8m³다. 칠러가 빠를수록 탱크가 작아진다."
        />

        <div id="source-ashrae" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="ASHRAE TC 9.9 — 2021 Thermal Guidelines Reference Card, 표 2.1·2.2와 각주 n (5판)"
            citeKey={2}
            href="https://www.ashrae.org/file%20library/technical%20resources/bookstore/supplemental%20files/00-reference-card---spanish-translation.pdf"
          >
            요지: 권장 습도는 노점 −9~15°C이면서 상대습도 70%다. 단 은 쿠폰 월 200Å, 구리 쿠폰 월 300Å 미만일 때이고, 이를 넘으면 상대습도 50% 이하로 둔다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              50%와 70%는 범위의 아래위가 아니라 조건에 따라 고르는 두 상한이다. 4판(2015)은 60% 하나였는데 5판은 깨끗한 곳은 70%로 풀고 오염된 곳은 50%로 조였다. 부식성 가스는 습기와 만나야 구리와 은을 빨리 먹기 때문이다.
            </p>
            <p className="leading-7">
              상한은 노점 15°C와 상대습도 한도 가운데 절대습도가 낮은 쪽이다. 흡기 27°C에서 상대습도 70%면 노점이 약 21°C라 노점 한도가 먼저 걸리고, 흡기 18°C에서는 70% 한도(노점 약 12.5°C)가 먼저 걸린다.
            </p>
            <p className="leading-7">
              변화 한도도 원문을 다시 읽어야 한다. 1시간 안에 20°C, 어떤 15분 동안에도 5°C 이하이고, 테이프 장비는 1시간에 5°C다. 속도가 아니라 그 시간 창 안의 최고 흡기와 최저 흡기의 차이로 세는 값인데, 3절의 분당 6°C는 15분 한도를 1분도 안 돼 넘는다.
            </p>
          </div>
        </div>

        <div id="source-binghamton" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="Alkharabsheh·Ramakrishnan·Sammakia — Failure Analysis of Direct Liquid Cooling System in Data Centers (ASME InterPACK 2017, IPACK2017-74174)"
            citeKey={3}
            href="https://par.nsf.gov/servlets/purl/10058025"
          >
            요지: 2차 루프의 직렬 펌프 2대를 모두 끄자 가장 TDP가 높은 서버의 칩이 부하 100%에서 23초, 25%에서 56초, 유휴에서 305초 만에 스로틀링에 들어갔다(냉각수 45°C).
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              냉각수를 20°C로 차게 두어도 34초, 82.1초, 353초로 수십 % 늘었을 뿐이다. 논문은 사용률이 25%를 넘으면 1분 안에 스로틀링한다고 결론지었고, 펌프 한 대만 선 부분 실패(유량 약 68%)는 영향이 거의 없었다.
            </p>
            <p className="leading-7">
              펌프를 왜 이중화하는지가 이 결과에 숫자로 나온다. 한 대가 서도 남은 한 대가 유량을 유지하면 칩은 모르고 지나가지만, 전부 서면 차게 둔 물도 몇십 초를 넘기지 못한다. 실험 대상은 칩당 수백 W 이하의 CPU 서버다.
            </p>
          </div>
        </div>

        <div id="source-vendor-claim" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="Vertiv 블로그 — Why your liquid cooling investment needs dedicated power protection (2025-08-26, 자사 UPS 홍보 글)"
            citeKey={4}
            href="https://www.vertiv.com/en-cn/insights/articles/blog-posts/why-your-liquid-cooling-investment-needs-dedicated-power-protection/"
          >
            <q>A high-power chip can reach its thermal limit in under a second</q>
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 글의 요약란은 펌프 전원이 끊기면 10초 안에 냉각수 분배가 멈추고 30초를 넘으면 GPU가 열 차단이나 영구 고장을 맞는다고 쓰며, 30초는 발전기가 반응하기에 부족하다고 결론짓는다. 그런데 세 문장 모두 근거 측정이나 시험 조건이 없다.
            </p>
            <p className="leading-7">
              실측과도 맞지 않는다. 빙엄턴대 실험은 스로틀링까지 23~35초였고 칩은 스로틀링으로 스스로를 지켰다. 미국 NFPA 110 Type 10은 발전기 공급을 10초 이내로 요구하며, 한 운영자가 공개한 전환 시간은 8초다. 그 글 끝에는 AI를 작성에 썼다는 고지도 있다.
            </p>
            <p className="leading-7">
              GPU의 열유속이 더 크니 실제로는 23초보다 빠를 수 있다. 그래도 칩 보호 설계의 목적은 영구 손상 전에 스로틀과 보호 차단이 먼저 오게 하는 것이어서, 사고는 칩이 타기보다 작업이 느려지거나 멈추는 모습으로 나타난다. 그래서 벤더 주장과 실측을 나란히 둔다.
            </p>
          </div>
        </div>

        <div id="source-ocp-pg25" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="OCP — PG25 Guidelines V1.0.0 (2026-09)"
            citeKey={5}
            href="https://www.opencompute.org/wp-content/uploads/2026/10/OCP-PG25-Guidelines-V1.0.0.pdf"
          >
            요지: 기준 유체는 프로필렌글리콜 24.5~27.5%와 물, 부식억제제이며, 농도가 25% 아래로 떨어지면 미생물 억제력이 사라진다. 운전 중 필터는 50μm 이하, 가능하면 25μm 이하로 둔다.
          </CitationBlock>
          <div className={`${PROSE} mt-3`}>
            <p className="leading-7">
              같은 문서는 억제제 보충에 원래 유체 공급사가 승인한 첨가제만 쓰고, 루프마다 최소 연 1회 공인 분석기관에 보내 농도와 pH, 염화물, 용존 금속까지 보라고 한다. 현장 측정으로는 억제제 잔량과 분해산을 정확히 보기 어렵기 때문이다.
            </p>
            <p className="leading-7">
              원문을 겹쳐 보면 경계가 드러난다. 온습도 한도는 학회 기준이, 칠러와 탱크의 시간은 공급사 모델이, 펌프 정지의 몇십 초는 대학 실측이 말한다. 그 숫자를 매일 지키는 일은 운영자의 몫이다.
            </p>
          </div>
        </div>
      </section>

      <section id="operations" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 평소 운영: 몇 도로 돌리고 물을 어떻게 지키나</h2>
        <div className="mb-6">
          <ShortExplainer spec={OPERATIONS} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            비상시 숫자가 정해지면 평소 숫자가 따라온다. 냉수를 몇 도로 돌릴지, 습도를 어디까지 허용할지, 수랭 루프의 물을 어떻게 지킬지를 이유와 함께 하나씩 보자.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한국에서 외기냉방은 몇 시간 쓸 수 있나</h3>
          <p className="leading-7">
            현장에서는 외기 습구온도나 노점에 따라 기계식만, 외기와 병행, 외기만 같은 모드를 자동으로 바꾸면서, 바뀌는 구간에서 냉수 온도가 출렁이지 않는지를 본다. 1년 전기요금을 정하는 것은 몇 시간을 외기만으로 돌 수 있느냐다.
          </p>
          <p className="leading-7">
            이 글을 쓰며 공개 기상 자료(Open-Meteo, 2021~2025년 시간별)로 일곱 도시를 직접 셌다. 냉각탑과 열교환기가 외기 습구보다 6K 높은 물을 만든다고 두고, 그 물이 냉수 공급 설정 이하면 완전, 환수보다만 낮으면 부분으로 셌다(계산).
          </p>
        </div>
        <div className="my-6">
          <FreeCoolingViz />
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            전통 냉수 7°C에서 압축기를 완전히 끌 수 있는 시간은 연 1,594~2,399시간, 1년의 18~27%다. 냉수를 18°C로 올리면 4,417~4,913시간으로 약 두 배가 되고, 32°C 물을 쓰는 수랭은 8,500시간을 넘는다.
          </p>
          <p className="leading-7">
            도시 사이 차이는 같은 7°C에서 최대 약 800시간인데, 서울에서 7°C를 18°C로 올리면 약 2,500시간이 늘어난다. 국내 논문의 결론도 같아서, 다섯 지역 연구에서 기후 차이의 영향은 5% 미만이었고 급기 13°C와 25°C의 절감률은 약 21%와 32%였다.
          </p>
          <p className="leading-7">
            숫자 뒤에는 함정이 있다. 7°C 습식의 완전 시간 대부분은 외기 습구가 0°C 아래인 시간이라, 서울은 연 약 2,100시간이 영하다. 냉각탑 동파를 관리하지 못하면 이 시간을 그대로 못 쓰니, 한국의 습식 외기냉방은 겨울 동결 관리 능력과 묶여 있다.
          </p>
          <p className="leading-7">
            검산도 했다. 울산의 7°C 건식을 월별로 보면 외기냉방이 1~4월과 11~12월에 몰리고 6~9월은 0시간인데, 울산 논문이 효과적이라고 한 달과 같다. 국내 한 AI 데이터센터 엔지니어는 외기 5°C 이하면 100% 외기냉방을 한다고 말했다(발표 영상, 냉수 설정은 말하지 않음).
          </p>
          <p className="leading-7">
            외기를 방에 직접 들이면 부담이 하나 더 생긴다. 같은 국내 연구에서 직접 외기냉방은 가습기를 연 170일 넘게 돌려야 했고, 물로만 식히는 방식은 가습이 0일이었다. 한국 겨울 외기는 차고 매우 건조해서, 그대로 들이면 정전기 대책으로 가습을 해야 한다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">습도를 정하는 두 상한과 부식 쿠폰</h3>
          <p className="leading-7">
            현장에서는 구리와 은으로 만든 얇은 쿠폰을 전산실에 한 달 걸어 두었다가 부식 두께를 분석한다. 은 월 200Å, 구리 월 300Å 미만이면 상대습도 70%까지, 넘으면 50%까지다. 쿠폰을 재지 않았다면 50%를 상한으로 보는 것이 원문에 맞다.
          </p>
          <p className="leading-7">
            구리 쿠폰만 걸지 않는 것은 구리 부식이 습도에 너무 민감하고 일부 가스를 놓치기 때문이며, 은은 황 가스에 습기 없이도 부식된다. 또 이산화황과 황화수소는 하나만 있을 땐 괜찮다가 함께 있으면 부식이 심해질 수 있어, 가스 농도표보다 쿠폰 실측을 믿는다.
          </p>
          <p className="leading-7">
            너무 건조해도 정전기가 생겨 문제라서, 겨울에 가습하고 손목 접지와 정전기 방지 바닥을 함께 쓴다. 가습기에는 역삼투로 거른 물을 넣는다. 염분이 많은 물을 증발시키면 그 염분이 낮은 습도에서도 물을 머금는 부식성 먼지가 되기 때문이다.
          </p>
          <p className="leading-7">
            항온항습기 여러 대가 서로 싸우지 않게 설정값과 제어 대역도 통일한다. 센서 편차 때문에 한 대는 가습하고 옆 대는 제습하면 에너지만 쓰고 상태는 그대로다. 국내 업계 발표에는 기존 항온항습기 수전용량의 60% 이상을 재열 히터가 쓰는 구조였다는 언급이 있다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">겨울 동파와 여름 피크</h3>
          <p className="leading-7">
            데이터센터 냉각탑은 겨울에도 쉬지 못한다. 열부하가 낮은 밤에는 물이 외기 습구온도까지 떨어지고, 유량을 줄이면 충전재에 반쯤 마른 구역이 생겨 그곳부터 언다. 그래서 설계 유량을 유지한 채 부하가 낮으면 물을 수조로 바로 돌리고, 수조 히터는 4~7°C 안팎에 맞춘다.
          </p>
          <p className="leading-7">
            여름 전에는 냉각탑 충전재와 드라이쿨러 코일을 청소하고 칠러 응축기 튜브를 세정한다. 드라이쿨러는 대기온도가 설계점을 넘으면 효율이 떨어지고, 코일이 더러우면 더 떨어지기 때문이다. 큰 증설과 정비는 여름 피크를 피해 서늘한 계절과 야간에 잡는다.
          </p>
          <p className="leading-7">
            학습 클러스터는 여름 피크가 겹친다. 서버 제조 현장 쪽이라고 밝힌 한 댓글에 따르면 모델 학습은 클러스터 전체에서 동시에 가장 세게 돌고, 그래서 냉각수가 따뜻하고 팬이 세게 도는 더운 날 최대치에 가까워진다(경험담). IT 피크와 냉각 피크가 같은 시간에 오는 셈이다(해석).
          </p>

          <h3 className="mt-8 text-xl font-semibold">수랭 루프의 물: 100μm 유로 지키기</h3>
          <p className="leading-7">
            콜드플레이트 유로는 약 100μm, 머리카락 굵기다. 공사 잔재와 부식 산화물, 바이오필름이 조금만 쌓여도 유량이 줄고 칩 온도가 오르니, 수질 관리의 모든 항목이 이 한 숫자에서 나온다.
          </p>
          <p className="leading-7">
            글리콜 농도는 굴절계로 재며, 충진 직후 여러 지점에서 떠서 잘 섞였는지 본다. 가장 흔한 희석 원인은 플러싱 뒤 남은 물, 곧 우리가 넣은 물이다. 25% 아래로 묽어지면 바이오필름이 생기고 GPU 스로틀링으로 이어진다.
          </p>
          <p className="leading-7">
            pH가 떨어지면 억제제가 바닥났다는 신호다. 억제제는 금속 표면에 보호막을 만들며 조금씩 소모되기 때문이다. 보충량은 루프 총 유체량으로 계산하므로 그 값과 모든 첨가 이력을 기록하고, 가동 1~3일 안에 뜬 첫 샘플을 유체 수명 동안 보관해 0시점으로 쓴다.
          </p>
          <p className="leading-7">
            필터는 고울수록 좋은 것이 아니다. 공급사 CDU는 보통 50μm 공급 측 필터를 쓰고 OCP는 가능하면 25μm 이하를 권하지만, 너무 고운 필터는 실리콘계 소포제까지 걸러 거품 문제를 만든다. 교체 시점은 날짜가 아니라 필터 차압으로 정한다.
          </p>
          <p className="leading-7">
            채울 때는 낮은 곳에서 천천히 채우면서 높은 곳에서 공기를 뺀다. 공기 주머니가 남으면 그쪽 콜드플레이트로 물이 가지 않고, 펌프가 공기를 빨면 유량이 출렁인다. 가동 때는 최소 30분 순환하며 공기를 빼고, 처음 몇 시간은 수위를 보며 보충한다.
          </p>
          <p className="leading-7">
            배관을 세척할 때는 CDU를 연결하지 않는다. 문서가 CDU 보증 문제를 직접 경고하며, 큰 이물질이 작은 배관으로 들어가지 않게 랙 매니폴드 밸브도 처음엔 닫는다. 플러싱 뒤 24시간 안에 채우는 것은 억제제 없는 물과 공기가 세균과 부식의 출발점이기 때문이다.
          </p>
          <p className="leading-7">
            다른 유체가 든 장비를 새로 넣을 때는 운영 유체로 플러시한 뒤 넣고, 투입 직후 분석 빈도를 올린다. 서로 다른 억제제 묶음이 섞이면 침전이 생길 수 있어서다. 공급과 환수 호스를 거꾸로 꽂는 사고도 실제로 나서, 색으로 구분하고 거꾸로 꽂을 수 없는 커넥터가 만들어지는 중이다.
          </p>
          <p className="leading-7">
            유량 한계도 장비와 함께 바뀐다. 한 CDU 공급사는 kW당 분당 1.5L를 감각값으로 쓰면서도, 시설팀이 유량을 주기적으로 검토하고 IT 장비를 바꿀 때 허용 한계를 다시 맞출 책임이 있다고 쓴다. 랙 교체는 전기 회로만이 아니라 CDU 유량 한계까지 다시 정하는 일이다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">층위가 다른 펌프 이중화와 CDU 이중화</h3>
          <p className="leading-7">
            한 공급사의 열 단위 CDU 사양서를 보면 600kW와 2,300kW 모델에는 펌프 2대(대기 운전 N+N 또는 동시 운전), 1,350kW 모델에는 3대(N+1)를 둔다. N+1에서는 운전 시간을 고르게 하려고 매주 자동으로 펌프를 바꾸는데, 예비 펌프가 몇 년 동안 한 번도 안 돈 채 남지 않게 하려는 것이다.
          </p>
          <p className="leading-7">
            그러나 CDU 한 대 안의 펌프 이중화는 열교환기와 제어기, 배관 같은 공통부가 고장 나면 함께 멈춘다. 같은 공급사의 다른 글에 따르면 열 단위 N+1에는 CDU 두 대가 필요하고 대신 바닥 면적과 비용이 든다. 어느 층위까지 둘로 나눌지가 비용 판단이다.
          </p>
          <p className="leading-7">
            2차 공급 온도는 항상 실내 노점보다 높게 두는데, 이 사양서는 앞문 온습도 센서로 노점을 계산해 결로 위험이 있으면 공급 온도를 자동으로 올리는 기능을 기본으로 갖춘다. 결로가 생기면 누수 센서가 오작동하고 진짜 물방울이 보드에 떨어지므로, 수랭일수록 공조 습도 관리가 더 중요해진다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">CDU 감시 화면을 읽는 법</h3>
          <p className="leading-7">
            아래는 6절의 랙 R12가 물린 CDU를 평소에 읽은 값과, 같은 CDU에 새 랙을 연결한 이틀 뒤의 값이다. 숫자 기준은 설명을 위한 예시다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{NORMAL_READING}</code>
          </pre>
          <pre className="overflow-x-auto text-xs leading-6">
            <code>{FAULT_READING}</code>
          </pre>
          <p className="leading-7">
            GPU 사용률만 보면 100%라 정상으로 읽힌다. 하지만 클럭이 내려가 있고 thermal slowdown 플래그가 같은 CDU 계통 랙에만 몰려 있다. 스로틀이 특정 CDU나 랙 상단에만 몰리면 서버 문제가 아니라 시설 냉각 문제로 본다.
          </p>

          <h3 className="mt-8 text-xl font-semibold">한 장애를 끝까지 따라가는 기록</h3>
          <p className="leading-7">위의 고장 출력이 실제 장애였다고 가정하고 한 줄씩 적어 보자(가정).</p>
          <ol>
            <li>증상: R12 학습 잡의 처리량이 떨어졌는데 GPU 사용률은 100%였고, thermal slowdown 플래그가 CDU-2 계통에만 있었다.</li>
            <li>원인: 물이 든 채 들어온 R13을 플러시 없이 연결해 글리콜이 22%로 묽어지고, 운반 중 생긴 잔재가 필터를 막았다.</li>
            <li>격리: 다른 CDU 계통에 스로틀이 없음을 확인해 시설 문제로 판정하고, R13 매니폴드 밸브를 닫았다.</li>
            <li>복구: 펌프 N+1로 운전을 유지한 채 필터를 바꾸고, 승인된 원액으로 농도를 되돌린 뒤 세 지점을 굴절계로 다시 쟀다.</li>
            <li>재발 방지: 신규 장비 투입 절차에 운영 유체 플러시와 투입 직후 분석을 넣고, 필터 차압 경보를 교체 기준보다 낮게 걸었다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">여름 전과 매일 순회 점검표</h3>
          <ol>
            <li>칠러 재기동 시간과 축열조 수위, 펌프와 팬의 UPS 연결 상태를 확인한다.</li>
            <li>시험 뒤 격리한 예비 칠러와 펌프의 밸브와 차단기가 원위치인지 본다.</li>
            <li>랙 앞면 위아래 흡기 온도와 서버 흡기 센서 값을 랙 높이별로 본다.</li>
            <li>CDU 공급 온도와 실내 노점의 차이, 유량, 필터 차압, 펌프 교대 기록을 본다.</li>
            <li>누수 감지 테이프의 경보와 센서 고장 경보를 같은 무게로 확인한다.</li>
            <li>냉각탑 수조 히터와 히트 트레이싱(겨울), 코일과 충전재 청소(여름 전)를 확인한다.</li>
          </ol>

          <h3 className="mt-8 text-xl font-semibold">현장의 소음과 추위</h3>
          <p className="leading-7">
            NVIDIA 설계 문서는 DGX H100 32대 한 줄의 음향 파워를 113.75dB로 적고 대형 록 콘서트보다 크다고 표현한다. 이 값은 음원이 내는 총 에너지라 귀 위치의 음압(dBA)과 다르지만, 귀가 버티는 시간은 음압으로 센다.
          </p>
          <p className="leading-7">
            NIOSH 기준은 8시간 85dBA에서 시작해 3dB마다 허용 시간이 반으로 줄어, 100dBA에서 15분, 106dBA에서 3분 45초다. 귀마개와 귀덮개를 같이 써도 높은 쪽에 약 5dBA를 더할 뿐이라 시끄러운 구역은 작업 시간 자체를 줄인다.
          </p>
          <p className="leading-7">
            국내 AI 데이터센터 엔지니어는 GPU 전산실 작업을 항상 귀마개를 낀 채로 한다고 말했고(발표 영상), 통로 안에서는 대화가 어렵다는 증언도 여럿이다. 작업 지시를 들어가기 전에 종이나 화면으로 확정하는 습관이 생기는 이유다.
          </p>
          <p className="leading-7">
            찬 통로는 춥고 뜨거운 통로는 덥다. 한 IT 엔지니어는 서버실이 18~24°C로 유지돼 바람막이를 챙긴다고 했다(영상). 흡기를 27°C에 두고 서버가 15~20K를 더하면 뜨거운 통로는 42~47°C인데(계산), NIOSH 표는 보정 온도 43°C에서 가벼운 작업도 15분 일하고 45분 쉬게 한다.
          </p>
          <p className="leading-7">
            평소 운영의 숫자는 여기까지다. 그렇다면 온도는 올려도 될까, 그리고 이 글의 숫자는 어디까지 믿을 수 있을까?
          </p>
        </div>
      </section>
    </>
  );
}
