import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import BreakEvenCapexViz from "./own-vs-rent-inference-capacity/viz/BreakEvenCapexViz";
import CostCurveViz from "./own-vs-rent-inference-capacity/viz/CostCurveViz";
import DenominatorViz from "./own-vs-rent-inference-capacity/viz/DenominatorViz";
import AgentApiCostViz from "./own-vs-rent-inference-capacity/viz/AgentApiCostViz";
import CostLeverViz from "./own-vs-rent-inference-capacity/viz/CostLeverViz";
import {
  InferenceOperationsMapReturn,
  InferenceOperationsSeriesLocator,
} from "./shared/InferenceOperationsSeriesLocator";

/**
 * 무엇이 싼지 묻기 전에 분모를 맞춰야 합니다
 *
 * 소유와 임대의 손익분기를 다루되, 결론보다 비교의 단위를 먼저 세운다.
 * 임대 두 종류의 구분, 분모에서 빼야 할 예비 용량, 토큰 원가와 API 가격의
 * 단위 불일치, 그리고 결론을 실제로 움직이는 변수까지가 범위다.
 */
export default function OwnVsRentInferenceCapacityArticle() {
  return (
    <div className="space-y-16">
      <InferenceOperationsSeriesLocator current="capacity" />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 표를 다른 자로 읽으면 결론이 뒤집힙니다
        </h2>
        <CostCurveViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            추론 용량을 사야 할지 빌려야 할지는 표 하나로 정리되는 것처럼
            보입니다. 월 비용을 적고 시간당으로 환산해 견주면 됩니다.
          </p>

          <p className="leading-7">
            그런데 그 환산에서 자주 틀립니다. 한쪽만 가동률로 나누고 다른 쪽은
            정가 그대로 두면 두 숫자가 가까워 보이고, 거기서 나온 결론이
            뒤집힙니다.
          </p>

          <p className="leading-7">
            그래서 무엇이 싼지를 묻기 전에 무엇과 무엇을 같은 자에 올릴지부터
            정해야 합니다. 아래 그림이 그 자를 맞추기 전과 후입니다.
          </p>
        </div>

        <ContentBoundary article="own-vs-rent-inference-capacity" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            이 글이 푸는 질문은 하나입니다.{" "}
            <strong>
              소유와 임대를 견주려면 무엇과 무엇을 같은 자에 올려야 하는가
            </strong>
            입니다.
          </p>

          <p className="leading-7">
            순서는 임대 두 종류를 가르고, 분모에서 팔 수 없는 용량을 빼고,
            토큰당 원가와 API 가격이 왜 같은 자가 아닌지 보고, 마지막으로
            결론을 실제로 움직이는 변수가 무엇인지 봅니다.
          </p>

          <p className="leading-7">
            이 글의 가격과 처리량은 모두 (가정)한 설명용 값이고 어느 시점의 시세도
            아닙니다. 가져갈 것은 값이 아니라 자를 맞추는 방법입니다.
          </p>
        </div>
      </section>

      <section id="two-rentals" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 1. 임대 두 종류 가운데 하나만 가동률에 나뉩니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            임대라고 부르는 것에 성격이 다른 둘이 섞여 있습니다. 월 단위로 잡아
            두는 것과 필요할 때만 확보하는 것입니다.
          </p>

          <p className="leading-7">
            월 단위로 잡아 두면 쉬는 시간도 청구됩니다. 그러면 소유와 똑같은
            일이 벌어집니다. 절반만 쓰면 쓴 만큼의 단가가 두 배가 됩니다.
          </p>

          <p className="leading-7">
            필요할 때만 확보하면 쉬는 시간이 청구되지 않습니다. 이쪽만 가동률과
            무관하게 시간당 단가가 그대로입니다.
          </p>

          <p className="leading-7">
            이 구분을 빠뜨리면 어떻게 되는지 숫자로 보겠습니다. 소유의 월 비용을 가속기 한 장·한 시간으로 나눈 값이
            2.544달러(가정)라면 60퍼센트 가동에서 2.544÷0.6으로 시간당
            4.24달러이고, 임대 정가는 4.60달러(가정)입니다.
            나란히 놓으면 차이가 8퍼센트라 대수롭지 않아 보입니다.
          </p>

          <p className="leading-7">
            그런데 월 단위로 잡아 둔 임대의 정가 4.60달러(가정)를 같은 60퍼센트로 나누면 7.67달러입니다. <strong>차이가 8퍼센트가 아니라 81퍼센트입니다.</strong>{" "}
            앞의 비교는 소유만 가동률로 나누고 임대는 정가를 그대로 둔 것이라
            성립하지 않습니다.
          </p>

          <p className="leading-7">
            자를 맞추면 결론도 달라집니다. 월 단위로 잡아 둔 임대와 견주면
            소유는 어떤 가동률에서도 쌉니다. 두 곡선이 만나지 않으므로 여기에는
            손익분기가 없습니다. 손익분기가 있는 것은 필요할 때만 빌리는
            쪽과의 사이뿐입니다.
          </p>
        </div>

        <ExplainedFormula
          question="가동률이 단가를 어떻게 바꾸고, 사는 쪽과 빌리는 쪽은 어디서 만납니까?"
          idea="한 달에 정해진 돈이 나가는 방식은 얼마나 쓰든 금액이 같으므로, 쓴 시간으로 나눈 단가가 가동률에 반비례해 올라갑니다. 쓴 만큼만 내는 방식은 분자와 분모가 함께 줄어 단가가 변하지 않습니다. 그래서 두 방식은 고정비를 쓴 시간으로 나눈 값이 시간당 단가와 같아지는 한 점에서 만나고, 그 점이 손익분기 가동률입니다."
          formula={String.raw`c(u) = \frac{C_{\text{fixed}}}{H \cdot G \cdot u}, \qquad u^{*} = \frac{C_{\text{fixed}}}{p \cdot H \cdot G}`}
          annotatedFormula={String.raw`\underbrace{c(u) = \frac{C_{\text{fixed}}}{H \cdot G \cdot u}}_{\text{고정비 방식의 단가}}, \qquad \underbrace{u^{*} = \frac{C_{\text{fixed}}}{p \cdot H \cdot G}}_{\text{쓴 만큼 내는 방식과 만나는 지점}}`}
          operations={[
            {
              expression: String.raw`\frac{C_{\text{fixed}}}{H \cdot G \cdot u}`,
              annotation: [
                "한 달 고정비를 그달에 실제로 쓴 가속기 시간으로 나눈 것입니다.",
                "소유만이 아니라 월 단위로 잡아 둔 임대도 여기에 들어갑니다. 유휴가 청구되는 방식은 전부 이 식을 씁니다.",
              ],
            },
            {
              expression: String.raw`p`,
              annotation: [
                "쓴 시간에만 청구되는 방식의 시간당 단가입니다.",
                "분자와 분모가 함께 줄어 가동률과 무관하게 일정합니다. 대신 기동 시간과 최소 청구가 붙으면 실효 단가가 이보다 높아집니다.",
              ],
            },
            {
              expression: String.raw`u^{*} = \frac{C_{\text{fixed}}}{p \cdot H \cdot G}`,
              annotation: [
                "두 식이 같아지는 가동률이며, 고정비를 그 방식으로 한 달 내내 빌렸을 때의 금액으로 나눈 값입니다.",
                "이 값보다 높게 쓸 자신이 있으면 고정비 방식이 싸고, 낮으면 쓴 만큼 내는 쪽이 쌉니다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`C_{\text{fixed}}`,
              name: "한 달 고정비",
              description:
                "상각·상면·전력·운영을 합한 값이며, 쓰든 안 쓰든 같은 금액이 나갑니다.",
            },
            {
              symbol: String.raw`H \cdot G`,
              name: "한 달의 가속기 시간",
              description:
                "월 시간에 노드당 가속기 수를 곱한 것으로, 100퍼센트로 돌렸을 때 쓸 수 있는 최대치입니다.",
            },
            {
              symbol: String.raw`u`,
              name: "가동률",
              description:
                "결제한 시간 가운데 실제로 일을 시킨 비율이며, 최대 처리량 대비 비율과는 다른 값입니다.",
            },
          ]}
          assumptions={[
            "고정비가 가동률과 무관하게 일정하다고 둡니다. 실제로는 전력이 부하에 따라 움직이지만 전체에서 차지하는 몫이 작아 이 식의 결론을 바꾸지 않습니다.",
            "쓴 만큼 내는 방식에 기동 시간과 최소 청구가 없다고 둡니다. 둘을 넣으면 실효 단가가 올라가 손익분기 가동률이 내려갑니다.",
            "가동률이 결제 시간 대비 실행 시간이라고 둡니다. 같은 이름으로 커널 점유율이나 최대 처리량 대비 비율을 재면 다른 숫자가 나옵니다.",
          ]}
          interpretation="8장짜리 노드 한 대의 월 고정비가 14,650달러이고 한 달을 720시간으로 잡으면, 100퍼센트로 돌릴 때 시간당 2.54달러, 60퍼센트면 4.24달러, 40퍼센트면 6.36달러입니다. 월 단위로 잡아 둔 임대가 26,500달러라면 같은 식을 써서 4.60달러, 7.67달러, 11.50달러입니다. 필요할 때만 빌리는 쪽은 4.60달러로 고정입니다. 손익분기는 14,650을 4.60 곱하기 720 곱하기 8로 나눈 55.3퍼센트입니다. 여기서 읽어야 할 것은 월 단위로 잡아 둔 임대와 소유 사이에는 손익분기가 아예 없다는 점입니다. 같은 식에 분자만 다르므로 두 곡선은 평행하게 벌어질 뿐 만나지 않습니다. 읽으면 안 되는 것은 55.3퍼센트를 계약과 무관한 상수로 쓰는 것입니다. 기동 시간과 최소 청구를 넣으면 이 값은 내려가고, 예약 할인을 받으면 올라갑니다."
        />

        <TermBreakdown
          title="세 가지를 같은 자에 올리면"
          description="유휴 시간이 청구되는가가 세 방식을 가르는 축입니다."
          items={[
            {
              term: "소유",
              description:
                "상각·상면·전력·운영이 매달 같은 금액으로 나갑니다.",
              example:
                "60퍼센트 가동이면 시간당 4.24달러, 40퍼센트면 6.36달러입니다.",
              boundary:
                "쉬는 가속기는 매몰비용이 아니라 팔지 못한 재고입니다. 야간 할인이나 배치 작업으로 그 재고를 내놓는 것이 가동률을 올리는 방법입니다.",
            },
            {
              term: "월 단위로 잡아 둔 임대",
              description:
                "예약해 둔 기간 동안 쓰든 안 쓰든 청구됩니다.",
              example:
                "같은 60퍼센트에서 시간당 7.67달러로, 소유보다 81퍼센트 비쌉니다.",
              boundary:
                "소유와 같은 식을 쓰므로 두 곡선이 만나지 않습니다. 이쪽과 견주어 나온 손익분기는 계산이 잘못된 것입니다.",
            },
            {
              term: "필요할 때만 빌리는 임대",
              description:
                "쓴 시간에만 청구되어 단가가 가동률과 무관합니다.",
              example:
                "시간당 4.60달러로 고정이고, 소유와는 55.3퍼센트에서 만납니다.",
              boundary:
                "기동 시간·최소 청구·가용성 리스크가 붙습니다. 웜 상태를 유지하려고 켜 두면 그만큼은 다시 유휴가 청구되는 방식으로 바뀝니다.",
            },
          ]}
        />
      </section>

      <section id="denominator" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 2. 분모에서 팔 수 없는 용량을 먼저 빼야 합니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            자를 맞춰도 아직 하나가 남습니다. 만들 수 있는 양과 팔 수 있는 양이
            다릅니다.
          </p>

          <p className="leading-7">
            앞 글에서 봤듯 한 대가 빠진 상태에서도 약속을 지키려면 그만큼은
            비워 두어야 합니다. 그 비워 둔 몫은 비용에는 들어가는데 파는 양에는
            들어가지 않습니다.
          </p>

          <p className="leading-7">
            숫자로 보겠습니다. 노드 한 대에 GPU 8장이 있고 장당 초당 2,500토큰(가정)을 내면 60퍼센트
            가동에서 한 달(30일)에 8×2,500×0.6×86,400×30 = 31.1B 토큰이 나옵니다.
            월 비용 14,650달러(가정)를 그대로 나누면 100만 토큰당 0.471달러입니다.
          </p>

          <CalculationWalkthrough
            title="계산 장부 · 한 달에 파는 토큰과 100만 토큰당 단가"
            question="GPU 8장 한 대를 한 달 돌리면 몇 토큰을 팔 수 있고, 월 비용을 나누면 100만 토큰당 얼마인가요?"
            scope="설명용 가정입니다. 장당 초당 2,500토큰, 가동률 60퍼센트, 30일, 월 비용 14,650달러. 실제 값은 자기 환경에서 다시 정합니다."
            steps={[
              { label: "한 대의 초당 처리량", expression: "8 × 2,500", result: "20,000 토큰/초", reason: "장당 처리량에 장수를 곱한 최대치입니다." },
              { label: "가동률 반영", expression: "20,000 × 0.6", result: "12,000 토큰/초", reason: "요청이 없거나 여유로 비워 둔 시간은 팔 수 없습니다." },
              { label: "한 달 길이", expression: "86,400 × 30", result: "2,592,000 초", reason: "하루 초 수에 30일을 곱합니다." },
              { label: "한 달에 파는 토큰", expression: "12,000 × 2,592,000", result: "31.1B 토큰", reason: "초당 처리량에 한 달 초 수를 곱합니다." },
              { label: "100만 토큰당 단가", expression: "14,650 ÷ 31,104", result: "0.471달러", reason: "31.1B 토큰은 31,104개의 100만 토큰 묶음이므로 월 비용을 그 수로 나눕니다." },
            ]}
            conclusion="가정한 값에서는 한 대를 60퍼센트로 돌릴 때 100만 토큰당 약 0.471달러입니다."
          />

          <p className="leading-7">
            그런데 한 대뿐이면 그 한 대가 빠졌을 때 대신할 것이 없습니다. 두
            대를 두면 비용은 두 배인데 팔 수 있는 양은 그대로라{" "}
            <strong>단가가 정확히 두 배인 0.942달러</strong>가 됩니다.
          </p>

          <p className="leading-7">
            네 대면 0.628달러, 여덟 대면 0.538달러입니다. 대수를 늘릴수록
            0.471달러에 가까워지지만 닿지는 않습니다. 앞 글의 안전 가동률이
            여기서는 그대로 토큰 단가에 얹힙니다.
          </p>

          <p className="leading-7">
            그래서 작게 시작하는 쪽이 토큰 단가에서 두 번 불리합니다. 가동률을
            채우기 어렵고, 예비 용량의 비중이 큽니다. 두 불리함이 곱해집니다.
          </p>
        </div>

        <DenominatorViz />

        <AlgorithmBlock
          title="토큰당 원가를 낼 때 분모에 넣을 것과 뺄 것"
          input={[
            "월 고정비 또는 청구액",
            "노드 수와 노드당 처리량",
            "결제 시간 대비 실행 시간",
            "지켜야 할 장애 조건",
          ]}
          steps={[
            {
              code: "총 처리량 ← 노드 수 × 노드당 처리량 × 결제 시간",
              note: "여기까지는 만들 수 있는 양입니다. 파는 양이 아닙니다.",
            },
            {
              code: "총 처리량 ← 총 처리량 × 가동률",
              note: "결제한 시간 가운데 실제로 일을 시킨 비율만 남깁니다. 최대 처리량 대비 비율과 혼동하지 않습니다.",
            },
            {
              code: "판매 가능 ← 총 처리량 × (노드 수 - 1) / 노드 수",
              note: "한 대가 빠져도 지킬 수 있는 만큼만 팝니다. 지키기로 한 조건이 두 대 동시 장애면 분자가 하나 더 줄어듭니다.",
            },
            {
              code: "원가 ← 월 비용 / 판매 가능",
              note: "분자는 노드 수 전체의 비용이고 분모는 팔 수 있는 양뿐이라 둘의 대수가 다릅니다.",
            },
            {
              code: "소유와 임대를 섞었으면 각각 따로 계산해 더한다",
              note: "상각과 청구액을 한 줄에 더하면 같은 자원을 두 번 세게 됩니다.",
            },
          ]}
          output="팔 수 있는 양을 분모로 한 100만 토큰당 원가"
        />
      </section>

      <section id="unit-mismatch" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 3. 토큰당 원가와 API 가격은 같은 자가 아닙니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            자체 원가를 냈으면 외부 API 가격과 견주고 싶어집니다. 그런데 두
            숫자가 세는 것이 다릅니다.
          </p>

          <p className="leading-7">
            자체 원가에 들어가는 처리량은 대개 출력 토큰입니다. API 가격표는
            입력과 출력과 캐시 읽기의 단가가 각각 다르고, 요청마다 그 비율이
            다릅니다.
          </p>

          <p className="leading-7">
            그러면 긴 프롬프트에 짧은 답을 받는 사용 패턴에서는 출력 기준
            원가가 실제보다 낮게 보이고, 짧은 프롬프트에 긴 답을 받는 쪽에서는
            반대가 됩니다.
          </p>

          <p className="leading-7">
            그래서 둘을 직접 빼거나 나누면 안 됩니다. 비교는 같은 요청 집합을
            두고, 정한 지연 목표를 만족한 요청 하나당 총비용으로 해야 합니다.
          </p>

          <p className="leading-7">
            지연 목표를 넣어야 하는 이유가 따로 있습니다. 배치를 키우면 가속기
            하나가 내는 토큰은 늘지만 사용자 한 명이 체감하는 속도는
            떨어집니다. 그래서 같은 하드웨어가 목표를 어디에 두느냐에 따라 전혀
            다른 단가를 냅니다.
          </p>

          <p className="leading-7">
            배치가 커질수록 가속기 하나의 총 처리량은 늘고 사용자당 속도는 떨어집니다.
            그래서 지연 목표를 어디에 두느냐에 따라 같은 가속기가 내는 토큰
            단가가 달라지고, 그 폭은 자기 모델과 부하로 처리량 대 지연 곡선을
            직접 그려야 알 수 있습니다. 원가 한 줄로 말할 수 있는 것이 아닙니다.
          </p>

          <p className="leading-7">
            에이전트 부하에서는 이 불일치가 훨씬 커집니다. 코딩 에이전트는 매 턴 긴 대화 기록을 다시 보내고 짧게 답합니다. vLLM 팀이 AgentX 벤치마크(실제 에이전트 코딩 트레이스 기반)로 재생한 부하는 요청 중앙값이 입력 142K, 출력 444토큰이라 두 값을 나누면 약 320:1이고, 같은 글은 프리픽스 캐시 적중률이 96퍼센트를 넘는다고 적습니다. 비율은 이 글이 두 중앙값을 나눈 계산입니다.
          </p>

          <p className="leading-7">
            그래서 API 비용은 출력 단가보다 입력과 캐시 입력 단가가 좌우합니다. 출력 100만 토큰마다 입력이 그 비율만큼 따라붙으므로 출력 기준 실비용을 아래 식으로 다시 셉니다.
          </p>
        </div>

        <ExplainedFormula
          question="에이전트 부하에서 출력 100만 토큰을 받는 데 API에 실제로 얼마를 냅니까?"
          idea="출력 100만 토큰에는 입력 r백만 토큰이 함께 붙습니다. 그 입력 가운데 캐시에 적중한 몫은 캐시 단가로, 나머지는 일반 입력 단가로 냅니다. 셋을 더하면 출력 기준 실비용입니다."
          formula={String.raw`c_{\text{out}} = p_{\text{out}} + r\,\bigl(h\,p_{\text{cache}} + (1-h)\,p_{\text{in}}\bigr)`}
          annotatedFormula={String.raw`\underbrace{c_{\text{out}}}_{\text{출력 1M당 실비용}} = \underbrace{p_{\text{out}}}_{\text{출력 단가}} + \underbrace{r}_{\text{입력:출력}}\,\bigl(\underbrace{h\,p_{\text{cache}}}_{\text{적중 입력}} + \underbrace{(1-h)\,p_{\text{in}}}_{\text{미적중 입력}}\bigr)`}
          operations={[
            {
              expression: String.raw`h\,p_{\text{cache}} + (1-h)\,p_{\text{in}}`,
              annotation: [
                "입력 100만 토큰의 평균 단가입니다.",
                "적중률 h로 캐시 단가와 일반 입력 단가를 가중 평균합니다.",
              ],
            },
            {
              expression: String.raw`r\,(\cdots)`,
              annotation: [
                "출력 100만 토큰에 붙는 입력 r백만 토큰의 값입니다.",
                "r이 수백이면 이 항이 출력 단가보다 몇십 배 커집니다.",
              ],
            },
            {
              expression: String.raw`p_{\text{out}} + r\,(\cdots)`,
              annotation: [
                "출력 단가를 더해 출력 기준 실비용을 냅니다.",
                "자체 호스팅의 토큰당 원가와 견줄 수 있는 자가 이 값입니다.",
              ],
            },
          ]}
          terms={[
            { symbol: "r", name: "입력:출력 비", description: "출력 토큰 하나당 들어간 입력 토큰 수입니다. 설명용으로 30, 100, 320을 씁니다. 320은 AgentX 부하의 두 중앙값을 나눈 값입니다." },
            { symbol: "h", name: "캐시 적중률", description: "입력 가운데 공급자 캐시에서 읽힌 비율입니다. AgentX 글은 96퍼센트 초과라고 적고, 이 글의 계산은 90과 95퍼센트(가정)를 씁니다." },
            { symbol: String.raw`p_{\text{in}}, p_{\text{cache}}, p_{\text{out}}`, name: "100만 토큰당 단가", description: "일반 입력, 캐시 입력, 출력 단가입니다. 공급자마다 다르고 자주 바뀝니다." },
          ]}
          assumptions={[
            "캐시 쓰기 할증과 TTL 만료는 넣지 않았습니다. 넣으면 실비용이 조금 오릅니다.",
            "적중률을 요청마다 같다고 둔 평균 계산입니다.",
          ]}
          interpretation="출력 단가가 같은 두 API라도 캐시 입력 단가가 다르면 에이전트 부하의 실비용은 몇 배 벌어집니다. 그래서 API 가격을 출력 단가 한 줄로 옮겨 적으면 자체 호스팅과의 비교가 처음부터 어긋납니다."
        />

        <AgentApiCostViz />

        <CalculationWalkthrough
          title="입력:출력 비에 따라 출력 1M당 API 실비용"
          question="출력 단가 $2.50인 API A API는 에이전트 부하에서 출력 100만 토큰당 얼마일까요?"
          scope="단가는 모두 (가정)한 설명용 값입니다. API A는 입력 $0.50, 캐시 $0.15, 출력 $2.50이고, 캐시 입력이 싼 API B는 입력 $0.66, 캐시 $0.022, 출력 $1.98입니다."
          steps={[
            { label: "API A, 30:1 · 적중 90%", expression: "2.50 + 30 × (0.9 × 0.15 + 0.1 × 0.50)", result: "$8.05", reason: "입력 30백만 토큰의 평균 단가가 $0.185라 입력 몫이 $5.55입니다." },
            { label: "API A, 100:1 · 적중 95%", expression: "2.50 + 100 × (0.95 × 0.15 + 0.05 × 0.50)", result: "$19.25", reason: "입력이 세 배 넘게 늘어 입력 몫이 $16.75가 됩니다." },
            { label: "API A, 320:1 · 적중 95%", expression: "2.50 + 320 × 0.1675", result: "약 $56 (계산)", reason: "적중률 95퍼센트는 이 계산의 가정입니다. 출력 단가만 본 $2.50의 약 22배입니다." },
            { label: "API B 할인, 같은 두 부하", expression: "1.98 + 30 × 0.0858, 1.98 + 320 × 0.0539", result: "$4.55, 약 $19 (계산)", reason: "캐시 단가가 $0.022라 입력이 많아질수록 API A와의 차이가 벌어집니다." },
          ]}
          conclusion="같은 에이전트 부하라도 30:1이면 $8, 320:1이면 $56입니다. 비교할 API를 바꾸면 $4.55와 $19로 내려갑니다."
          caveats={["단가는 가정이므로 실제 계약 단가로 다시 계산해야 합니다.", "320:1은 한 벤치마크가 고른 세션의 중앙값끼리 나눈 값이라 다른 사용 패턴에 그대로 옮기지 않습니다."]}
        />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            자체 호스팅 쪽은 가격을 넣지 않고 거꾸로 셉니다. 서비스 목표(SLO)를 지키는 처리량과 가동률을 정하고, API와 비용이 같아지는 최대 시스템 가격을 구합니다. 특정 가격으로 낸 결론은 금방 낡기 때문입니다.
          </p>

          <p className="leading-7">
            처리량으로는 서버 합계의 최댓값 대신 요청마다 초당 20~30토큰(가정한 SLO)을 지키는 동시성에서 잰 합계를 써야 합니다. 이 값은 모델·엔진·입력 길이마다 달라서 이 글은 250~650토큰/s를 (가정)으로 두었고, 자기 서버에서는 동시성을 올려 가며 요청당 속도가 목표 아래로 내려가기 직전의 합계를 재야 합니다. 아래 그림이 그 범위에서 역산한 상한입니다.
          </p>
        </div>

        <BreakEvenCapexViz />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            막대보다 실제 시스템 가격이 낮으면 자체 호스팅이 싸다고 읽으면 됩니다. SLO 충족 400토큰/s, 100:1 부하, 가동률 70퍼센트(모두 가정)면 API A와 견줄 때 $331k까지 낼 수 있지만 API B 할인 시간대와 견주면 $112k로 내려갑니다.
          </p>

          <p className="leading-7">
            이 역산은 캐시에 적중한 입력의 자체 비용을 0으로 가정해 자체 호스팅에 유리합니다. 긴 문맥 세션이 많아 KV가 넘치면 적중률이 떨어지므로 실제 상한은 더 낮습니다. 세션 수와 적중률의 관계는{" "} <Link to="/cs/ai/agent-serving-slo-and-capacity"> 에이전트 서빙의 SLO와 용량 </Link> 에 있습니다.
          </p>
        </div>

        <ProgressiveDetail
          title="그래서 자체 인프라의 임계를 숫자 하나로 말할 수 없습니다"
          preview="하루 몇 토큰 이상이면 직접 돌리는 게 싸다는 식의 임계값은 비교 단위를 고정했을 때만 성립합니다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              하루 몇 토큰 미만이면 API가 싸다는 식의 보편 임계값은 이 글이
              제시하지 않습니다. 앞 절의 계산이 보여 주듯 그 값은 비교 단위에
              따라 달라지기 때문입니다.
            </p>

            <p className="leading-7">
              이유는 두 가지입니다. 출력 처리량과 혼합 가격을 직접 견주면 단위가
              어긋나고, 지연 목표를 고정하지 않으면 같은 하드웨어의 단가가
              움직입니다. 둘 중 하나만
              바꿔도 임계값이 몇 배로 움직입니다.
            </p>

            <p className="leading-7">
              대신 남는 것은 절차입니다. 실제 요청 로그를 받아 입력과 출력의
              비율을 재고, 지연 목표를 정하고, 그 목표를 만족하는 구성에서
              요청당 총비용을 양쪽 모두에 대해 계산합니다.
            </p>

            <p className="leading-7">
              그 절차를 밟기 전까지 자체 인프라가 싸다거나 비싸다고 말하는 것은
              어느 쪽이든 근거가 없습니다. 방향을 잡는 데는 쓸 수 있어도 결정을
              내리는 데는 쓸 수 없습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="what-moves-it" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 4. 결론을 움직이는 것은 전기요금이 아닙니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            자를 맞추고 나면 어느 항목이 결론을 흔드는지가 보입니다. 직관과 좀
            다릅니다.
          </p>
        </div>

        <CostLeverViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            전력이 토큰당 원가의 5에서 15퍼센트(가정)를 차지하고 나머지가 하드웨어
            상각과 상면·네트워크·운영이라고 두겠습니다. 전기요금이 절반인 지역으로
            옮기면 원가는 전력 몫의 절반, 곧 2.5에서 7.5퍼센트만 줄어듭니다. 이
            몫은 설비와 요금제마다 다르니 자기 전력 사용량과 요금으로 다시
            계산해야 합니다.
          </p>

          <p className="leading-7">
            가동률은 다릅니다. 앞의 식에서 분모에 그대로 들어가므로 60퍼센트가
            40퍼센트로 떨어지면 단가가 1.5배가 됩니다. 어떤 전기요금 차이보다
            큽니다.
          </p>

          <p className="leading-7">
            그런데 보고되는 가동률은 높지 않습니다. Modal의 가이드는 한 업계 보고서를
            인용해 대다수 조직이 피크에도 GPU 할당 가동률 70퍼센트에 못 미친다고
            적습니다.
          </p>

          <p className="leading-7">
            그래서 순서가 뒤집힙니다. 더 싼 전기를 찾거나 다음 세대 하드웨어를
            사기 전에, 지금 가진 것의 가동률을 올리는 쪽이 훨씬 큽니다. 양자화와
            추측 디코딩처럼 같은 하드웨어에서 처리량을 늘리는 기법도 같은 자리에
            있고, 얼마나 늘지는 모델과 부하로 직접 재야 합니다.
          </p>

          <p className="leading-7">
            쉬는 가속기를 어떻게 볼지도 여기서 갈립니다. 상각과 전력은 이미
            나가므로 되돌릴 수 없지만, 그렇다고 지워도 되는 값은 아닙니다. 쉬는
            시간은{" "}
            <Link to="/economics/scarcity/scarcity-and-opportunity-cost#sunk">
              매몰비용
            </Link>
            이 아니라 팔지 못한 재고입니다. 야간 할인이나 배치 작업으로 그
            재고를 내놓는 것이 가동률을 올리는 실제 방법입니다.
          </p>
        </div>

        <CitationBlock
          source="Modal — Beyond GPU utilization: a guide to measuring what matters"
          citeKey={1}
          href="https://modal.com/blog/gpu-utilization-guide"
        >
          가동률이라는 한 단어가 서로 다른 것을 가리킨다는 점을 정리한
          글입니다. 셋을 각각 &ldquo;GPU-seconds running application code ÷
          GPU-seconds paid for&rdquo;, &ldquo;GPU-seconds running kernels ÷
          GPU-seconds paid for&rdquo;, &ldquo;Model FLOP/s throughput achieved ÷
          FLOP/s bandwidth paid for&rdquo;로 정의하고, 이것들이 &ldquo;very
          different things that all get called &lsquo;GPU
          utilization&rsquo;&rdquo;이라고 적습니다. 위 계층에서 높다고 아래가
          높은 것도 아니어서, 커널 점유율이 높아도 메모리 병목이나 통신
          오버헤드 때문에 마지막 값이 낮을 수 있다고 덧붙입니다. 이 글의 식에
          들어가는 것은 첫째입니다. 같은 구성에서 셋을 재면 서로 크게
          다른 숫자가 나오므로, 가동률 60퍼센트라는 말은 어느 정의인지를 밝히지
          않으면 비교에 쓸 수 없습니다. 이 글이 인용한 것은 정의의 구분까지이며,
          같은 글이 제시하는 개선 방법과 자사 제품에 대한 주장은 다루지
          않습니다.
        </CitationBlock>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          자를 맞추는 것까지가 이 글이고, 결정은 로그를 봐야 합니다
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            네 부품을 합치면 이렇습니다. 임대 두 종류 가운데 유휴가 청구되는
            쪽만 가동률에 나뉘고, 분모에서 예비 용량을 빼야 하며, 토큰 원가와
            API 가격은 요청당 총비용으로만 견줄 수 있고, 결론을 움직이는 것은
            가동률입니다.
          </p>

          <p className="leading-7">
            이것들은 전부 비교를 세우는 방법이지 결론이 아닙니다. 결론은 실제
            요청 로그의 입출력 비율과 지연 목표가 있어야 나오고, 그 둘은
            서비스마다 다릅니다.
          </p>

          <p className="leading-7">
            그리고 큰 리스크가 하나 남습니다. 상각이 끝나기 전에 외부 API
            가격이 크게 떨어지면 계산 전체가 바뀝니다. 중고 시세도 다음 세대가
            나오면 급락합니다. 그래서 소유의 근거는 단가만으로 서지 않고 데이터
            주권이나 커스텀 모델 같은 다른 이유가 함께 있어야 합니다.
          </p>

          <p className="leading-7">
            다루지 않은 것을 밝혀 둡니다. 어떤 가속기를 골라야 하는지, 어떤
            모델이 어느 구성에 들어가는지, 시설과 냉각을 어떻게 잡는지는 이
            글의 범위 밖입니다. 이 글의 수치는 모두 (가정)한 설명용 값이라 계약 전에 실제 견적으로
            다시 계산해야 합니다.
          </p>

          <p className="leading-7">
            한 대가 빠진 상태를 기준으로 삼는 이유는{" "}
            <Link to="/cs/ai/inference-failure-absorption#fleet-size">
              장애 흡수
            </Link>
            가, 확보한 용량의 한계비용이 왜 작은지는{" "}
            <Link to="/cs/ai/region-agnostic-inference-routing#order-matters">
              요청 경로
            </Link>
            가 맡습니다.
          </p>
        </div>
      </section>
      <section id="unverified" className="scroll-mt-20">
        <div className="rounded-lg border border-dashed p-4 text-sm leading-7">
          <p className="mb-2 font-semibold">확인하지 못한 것</p>
          <p>
            확인한 것은 Modal 가이드의 가동률 세 정의와 70퍼센트 인용, vLLM
            AgentX 글의 중앙값과 캐시 적중률입니다. 월 비용, 시간당 단가, API
            단가, 전력 몫, 장당 처리량은 모두 (가정)이고 공개 자료로 받치지
            못했습니다. 소유와 임대의 손익분기는 자기 견적, 요청 로그의
            입출력 비율, 지연 목표를 고정한 처리량 곡선으로 직접 계산해야
            합니다.
          </p>
        </div>
      </section>
      <InferenceOperationsMapReturn current="capacity" />
    </div>
  );
}
