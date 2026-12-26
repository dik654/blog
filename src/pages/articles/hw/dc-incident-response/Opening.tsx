import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import MopChecklistViz from "./viz/MopChecklistViz";
import { BLACK_BOX, OVERVIEW } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 dc-incident-response.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 배터리를 옮기던 밤, 끊어야 할 곳 대부분이 살아 있었다</h2>
        <div className="mb-6">
          <ShortExplainer spec={OVERVIEW} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            2025년 9월 26일 밤 8시 무렵, 대전 국가정보자원관리원 5층 전산실에서 작업자들이 리튬 배터리 묶음을 옮기고 있었다. 정전 때 서버를 받치는 배터리였고 랙 여덟 개에 나뉘어 있었는데, 그중 다섯째 랙을 만지던 중 불이 났다.
          </p>
          <p className="leading-7">
            경찰이 두 달 뒤 내놓은 결론은 배터리 자체의 문제가 아니라는 것이었다. 정해진 순서대로라면 배터리를 품은 장치의 전원과 랙 여덟 개의 제어 전원을 모두 끊고 전선을 떼어 감싼 뒤 옮겨야 했지만, 실제로는 장치 본체와 첫째 랙만 끊었다.
          </p>
          <p className="leading-7">
            순서는 종이에 있었고, 지키지 않았을 뿐이다. 장애 통계도 같은 쪽을 가리킨다. 업계 조사에서 응답자의 92%가 최근 큰 장애에 사람의 실수가 적어도 조금은 끼어 있었다고 답했고, 그 실수의 59%가 정해진 절차를 따르지 않은 것이었다.
          </p>
          <p className="leading-7">
            그래서 여기서 묻는 것은 장비가 아니라 사람이다. 시설에 이상이 생기면 사람은 어떤 순서로 움직이고, 그 순서는 왜 그렇게 정해져 있으며, 실제로 지켜지는지는 어떻게 확인할까? 전기가 어디서 함께 끊기는지는{" "}
            <Link to="/cs/gpu/dc-power-intake-path#why-two">데이터센터 전기 인입 경로</Link>에서 다뤘다.
          </p>
          <p className="leading-7">
            지금은 절차서가 있다는 사실과 절차가 지켜졌다는 사실이 다르다는 것만 들고 가면 된다. 그 차이를 어디서 잡는지는 사람이 움직이는 장면을 먼저 나눠 봐야 보인다.
          </p>
        </div>
        <ContentBoundary article="dc-incident-response" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 사람의 대응은 평소, 작업, 비상, 복구 네 장면이다</h2>
        <div className="mb-6">
          <ShortExplainer spec={BLACK_BOX} />
        </div>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            바깥에서 보면 데이터센터 운영 인력은 네 장면을 오간다. 장면마다 손에 드는 문서와 판단하는 방식이 다르다.
          </p>
          <ol>
            <li>평소: 교대로 상주하며 설비를 돌아보고 경보를 받는다.</li>
            <li>계획 작업: 정비나 교체처럼 미리 정한 일을 대본대로 한 동작씩 한다.</li>
            <li>비상: 불, 정전, 냉방 정지처럼 예고 없이 온 일을 정해진 갈림길대로 처리한다.</li>
            <li>복구: 끈 것을 다시 켜고, 다른 곳으로 넘긴 서비스를 되돌리고, 무엇이 왜 틀렸는지 돌아본다.</li>
          </ol>
          <p className="leading-7">
            사고는 장면이 바뀌는 자리에서 잘 난다. 대전 화재는 계획 작업 도중에 비상으로 넘어갔고, 2022년 판교 화재는 비상에서 복구로 넘어가며 오래 막혔다. 평소에 덜 해 본 장면일수록 사람은 대본보다 기억에 기대게 된다.
          </p>
          <p className="leading-7">
            큰 흐름은 이 네 장면이면 충분하다. 그중 계획 작업 하나, 대전의 배터리 이전 작업을 칸으로 나누면 무엇이 빠졌을까?
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 열여덟 칸 중 두 칸만 채워진 작업 대본</h2>
        <MopChecklistViz />
        <div className={`${PROSE} mt-6`}>
          <p className="text-lg leading-8">
            배터리 묶음을 옮기는 작업을 한 동작 한 칸으로 나누면 몇 칸이 되고, 그날은 몇 칸이 채워졌을까?
          </p>
          <p className="leading-7">
            경찰 발표가 밝힌 순서는 네 덩어리다. 배터리 장치 본체 전원을 끊고, 랙 1~8번 위의 제어함 전원을 하나씩 끊고, 제어함 전선을 떼어 절연하고, 그다음에 옮긴다. 이를 랙마다 한 칸으로 나누면 끊기 9칸과 절연 8칸이 나온다(이 글의 해석).
          </p>
          <p className="leading-7">
            여기에 시작 전 조건이 한 칸 붙는다. 업계 지침은 배터리를 떼기 전에 충전량을 30% 이하로 낮추라고 하는데 그날은 약 80%였고, 경찰은 이것이 불을 일으킨 원인은 아니지만 불을 키웠다고 봤다.
          </p>
          <p className="leading-7">
            랙마다 칸을 따로 두는 것은 랙마다 전원이 따로 있기 때문이다. 본체를 끊어도 각 랙의 제어함은 배터리에서 직접 전기를 받아 살아 있을 수 있으니, 위에서 한 번 끊었다는 사실이 아래의 여덟 곳을 대신하지 못한다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 확인 칸"
          question="배터리 이전 작업의 확인 칸은 몇 개이고, 그날 몇 개가 비어 있었을까?"
          scope="경찰 발표의 작업 순서를 한 동작 한 칸으로 나눈 것이다. 칸 나누기와 서명 수는 이 글의 해석이며 실제 작업 문서의 칸 수는 공개되지 않았다."
          steps={[
            {
              label: "끊기 칸",
              expression: "본체 1칸 + 랙 제어함 8칸",
              result: "9칸",
              reason: "본체를 끊어도 랙마다 제어 전원이 따로 살아 있을 수 있어 랙마다 칸을 둔다.",
            },
            {
              label: "절연 칸",
              expression: "랙 8개 × 1칸",
              result: "8칸",
              reason: "떼어 낸 전선 끝이 다른 금속에 닿지 않게 랙마다 감쌌는지 확인한다.",
            },
            {
              label: "모든 칸",
              expression: "시작 조건 1칸 + 9칸 + 8칸",
              result: "18칸",
              reason: "충전량 30% 이하 확인을 맨 앞에 둔다. 이 칸이 비면 나머지를 시작하지 않는다.",
            },
            {
              label: "그날 채워진 칸",
              expression: "본체 1칸 + 1번 랙 1칸",
              result: "2칸",
              reason: "경찰 발표 기준이다. 충전량 칸은 80%라 통과하지 못했고, 절연 칸은 하나도 채워지지 않았다.",
            },
            {
              label: "살아 있던 랙",
              expression: "8개 − 1개",
              result: "7개",
              reason: "2~8번 랙 제어함이 살아 있었고, 작업자는 4번 랙을 마치고 5번 랙을 만지던 중이었다.",
            },
            {
              label: "두 사람 서명",
              expression: "18칸 × 2명",
              result: "36개",
              reason: "칸마다 작업자와 확인자가 따로 서명하면, 칸을 건너뛰려면 두 사람이 함께 틀려야 한다.",
            },
          ]}
          conclusion="18칸 가운데 2칸만 채워진 채 작업이 이어졌다. 첫 칸에서 멈추는 장치가 있었다면 작업은 시작되지 않았고, 넷째 칸에서 다시 걸렸다."
          caveats={[
            "랙 작업 순서가 1번부터 번호 순이라는 것은 4번을 마치고 5번 중이었다는 보도에서 읽은 것이다.",
            "두 사람 서명은 업계 학습 자료의 관행이며, 의무로 적은 공개 표준 문서는 찾지 못했다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            칸 하나를 빠뜨리는 데에도 이유가 있었다. 경찰에 따르면 작업자들은 전기공사 경력은 있었지만 배터리 분리 경험은 없었고, 절차를 설명할 때 두 명이 사다리를 가지러 자리를 비워 설명을 듣지 못했다. 칸의 의미는 설명을 들은 사람만 안다.
          </p>
          <p className="leading-7">
            이제 손에는 18칸, 채워진 2칸, 살아 있던 7개 랙이라는 숫자 셋이 있다. 그런데 칸 하나를 왜 한 사람이 아니라 두 사람이 맡아야 할까? 판교의 14분이 그 답을 준다.
          </p>
        </div>
      </section>
    </>
  );
}
