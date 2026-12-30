import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DRAIN_SHORT } from "./inference-failure-absorption/viz/drain.shorts";
import { STATE_SHORT } from "./inference-failure-absorption/viz/state.shorts";
import { MEASURE_SHORT } from "./inference-failure-absorption/viz/measure.shorts";
import FailureLadderViz from "./inference-failure-absorption/viz/FailureLadderViz";
import FleetSizeViz from "./inference-failure-absorption/viz/FleetSizeViz";
import LayerTimeViz from "./inference-failure-absorption/viz/LayerTimeViz";
import SaturationCascadeViz from "./inference-failure-absorption/viz/SaturationCascadeViz";
import QuotaLedgerViz from "./inference-failure-absorption/viz/QuotaLedgerViz";
import QuorumSiteViz from "./inference-failure-absorption/viz/QuorumSiteViz";
import {
  InferenceOperationsMapReturn,
  InferenceOperationsSeriesLocator,
} from "./shared/InferenceOperationsSeriesLocator";

/**
 * 같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈린다
 *
 * 앞 글이 접힌 상세로만 넘긴 장애 흡수를 본문으로 펼친다. 계층별 시간 상수,
 * 요청 상태라는 둘째 축, 수용량을 readiness로 표현하면 안 되는 이유, 상태별
 * 권위 저장소까지가 범위다. 장애를 줄이는 하드웨어 이야기는 다루지 않는다.
 */
export default function InferenceFailureAbsorptionArticle() {
  return (
    <div className="space-y-16">
      <InferenceOperationsSeriesLocator current="failure" />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          GPU 한 장이 죽으면 세 요청의 운명이 갈린다
        </h2>
        <FailureLadderViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            같은 GPU에 막 들어온 신규 요청, 아직 첫 token을 내보내지 않은 요청,
            이미 token을 보내고 있는 stream이 하나씩 걸려 있다고 하자. 이 GPU가
            죽으면 준비된 다른 replica가 남아 있어도 셋이 같은 방식으로 복구되지는
            않는다.
          </p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 먼저 맞혀 보자.</p>
          <ol>
            <li>죽은 GPU를 후보에서 빼기만 하면 신규 요청은 영향 없이 보낼 수 있을까?</li>
            <li>첫 token 전이라 응답이 아직 커밋되지 않았다면 다시 시도해도 될까?</li>
            <li>이미 출력하던 stream은 다른 replica가 중간 KV state를 알아서 되살릴까?</li>
          </ol>
          <p>
            답은 <strong>예, 예, 아니요</strong>다. 앞의 두 요청은 다른 replica에서
            시작하면 되지만, 이미 보낸 글자와 생성 중이던 KV state는 새 replica에
            없어서 출력 중 stream은 끊긴다.
          </p>
        </div>

        <ContentBoundary article="inference-failure-absorption" />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="leading-7">
            공개된 대규모 실측을 보면 16,384장을 54일 돌리는 동안 계획에 없던
            중단이 419번, 평균 3.1시간에 한 번꼴로 일어났다. 장애가 되풀이된다는
            사실보다 각 계층이 그 영향을 어디서 멈춰 세우느냐가 운영 결과를
            정한다.
          </p>
          <p className="leading-7">
            먼저 한 가지를 묻는다.{" "}
            <strong>
              어느 구성 요소가 멈추면 처리 중이던 요청은 어디까지 이어질까?
            </strong>{" "}
            계층마다 흡수에 걸리는 시간이 왜 다른지 보고 나면, 대수를 늘릴 때
            좋아지는 것과 나빠지는 것, 포화를 장애처럼 다루다 연쇄로 무너지는
            과정, 상태마다 버틸 수 있는 한계를 차례로 따져 보게 된다.
          </p>

          <p className="leading-7">
            요청이 어느 길로 흘러가는지는 앞 글{" "}
            <Link to="/cs/ai/region-agnostic-inference-routing">
              리전과 모델 버전을 숨긴 요청 경로
            </Link>
            가 맡는다. 여기서는 그 길 위의 무언가가 죽었을 때를 본다.
          </p>
        </div>
      </section>

      <section id="time-constants" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 1. 계층마다 흡수 시간의 자릿수가 다르다
        </h2>
        <LayerTimeViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            장애를 흡수한다고 해서 그 장애를 못 본 척하는 것은 아니다. 어느
            계층이 알아차리고, 대신할 곳을 골라, 거기로 보내기까지 시간이 든다.
          </p>

          <p className="leading-7">
            그 시간은 계층마다 자릿수가 다른데, 한 클러스터 안에서 파드를 다시
            고르는 일은 밀리초면 되고 리전 게이트웨이가 다른 클러스터로 넘기는
            데는 초가 든다. 엣지가 리전을 바꾸면 초에서 분까지 걸리며, DNS로
            넘기는 경우에는 전파 시간이 더 붙는다.
          </p>

          <p className="leading-7">
            이보다 느린 층도 있어서, 중앙이 배치를 다시 계산해 파드를 옮기려면
            분 단위가 필요하고 새 클러스터를 띄우려면 시간 단위가 필요하다.
          </p>

          <p className="leading-7">
            설계는 이 차이에서 정해진다. 어떤 장애를 어느 층에 맡길지는 그 층의
            시간 상수가 장애가 만드는 손해보다 짧은지를 보고 고르는데, 밀리초
            안에 대신할 수 있는 일을 분 단위 층에 넘기면 그 시간만큼 요청이
            떨어져 나간다.
          </p>

          <p className="leading-7">
            목표도 층마다 따로 적어 두어야 한다. 가용성 숫자 하나로 묶어 버리면
            어느 층이 느려서 그 숫자가 깨졌는지 알 길이 없다.
          </p>
        </div>

        <TermBreakdown
          title="어느 층이 얼마 안에 흡수하는가"
          description="빠른 층이 맡을 수 있는 장애를 느린 층에 미루면 그 시간 차이만큼 요청이 떨어진다."
          items={[
            {
              term: "파드 고르기 (밀리초)",
              description:
                "같은 클러스터 안의 다른 파드로 보내며, 요청 경로 안에서 일어난다.",
              example:
                "파드가 죽거나 준비 상태에서 벗어나면 다음 요청부터는 후보에 오르지 않는다.",
              boundary:
                "같은 클러스터에 대신할 파드가 있을 때만 통한다. 클러스터 전체가 문제라면 이 층이 할 수 있는 일은 없다.",
            },
            {
              term: "게이트웨이 fallback (초)",
              description:
                "리전 안의 다른 클러스터나 인접 리전, 아니면 외부로 넘긴다.",
              example:
                "클러스터로 가는 길이 끊기면 헬스체크가 알아차려 다음 요청을 다른 곳으로 보낸다.",
              boundary:
                "상주 제약이 걸린 요청은 넘길 곳이 없으면 넘기지 않는다. 이때는 흡수하지 말고 명시적으로 실패시키는 편이 맞다.",
            },
            {
              term: "엣지 우회 (초~분)",
              description:
                "리전 자체를 바꾼다. Anycast면 빠르고 DNS면 전파 시간이 붙는다.",
              example:
                "리전 하나가 사라지면 새 요청은 가장 가까운 다른 리전으로 간다.",
              boundary:
                "DNS 방식은 느린 대신 새 연결만 옮겨서 진행 중인 스트림을 끊지 않는다. 느리다고 늘 나쁜 것은 아니다.",
            },
            {
              term: "재스케줄과 프로비저닝 (분~시간)",
              description:
                "중앙이 배치를 다시 계산해 파드를 옮기거나 새 클러스터를 띄운다.",
              example:
                "노드가 오래 돌아오지 않으면 그 위의 파드를 다른 노드로 옮기고, 용량이 모자라면 노드를 더 붙인다.",
              boundary:
                "요청 경로 밖에 있어서 이 층이 멈춰도 요청은 흐른다. 그 대신 멈춘 사실을 알아차릴 관측이 따로 있어야 한다.",
            },
          ]}
        />
      </section>

      <section id="fleet-size" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 2. 대수를 늘리면 장애는 잦고 감당은 쉽다
        </h2>
        <FleetSizeViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            작게 시작해야 안전할 것처럼 보인다. 두 대뿐이면 고장 날 것도 두
            대뿐이라 사고가 드물 테니까. 앞부분은 맞는 말이지만 뒷부분이 틀렸다.
          </p>

          <p className="leading-7">
            고장이 서로 독립이라고 두면 플릿 전체의 장애 간격은 대수에 반비례해
            줄어든다. 대수를 여덟 배로 늘리면 장애도 여덟 배 자주 온다는 데까지는
            직관 그대로다.
          </p>

          <p className="leading-7">
            그런데 같은 대수가 반대쪽으로도 작용해서, 한 대가 빠졌을 때 남은 대가
            더 떠안는 몫은 대수가 늘수록 작아진다. 두 대라면 남은 한 대가 두 배를
            받지만 예순네 대라면 남은 예순셋이 1.6퍼센트만 더 받는다.
          </p>

          <p className="leading-7">
            각 대를 60퍼센트로 돌리다 한 대를 잃는 경우를 숫자로 넣어 보자. 두
            대일 때는 남은 한 대가 120퍼센트를 받아 넘치는데, 여덟 대면
            68.6퍼센트, 예순네 대면 61퍼센트라 표가 거의 나지 않는다.
          </p>

          <p className="leading-7">
            3.1시간에 한 번 고장 나는 시스템이 돌아가는 까닭이 여기 있다. 잦아지는
            쪽과 가벼워지는 쪽이 같은 변수에 매여 있고, 규모가 커질수록 뒤쪽이
            이긴다.
          </p>

          <p className="leading-7">
            여기서 운영 규칙 하나가 나온다. 팔 수 있는 용량은 전체 처리량이 아니라{" "}
            <strong>한 대가 빠진 상태에서 지킬 수 있는 부하</strong>이고, 두
            대짜리 클러스터라면 그 값은 절반이다.
          </p>
        </div>

        <ExplainedFormula
          question="대수를 늘리면 장애는 얼마나 잦아지고, 한 대를 잃었을 때는 얼마나 버틸까?"
          idea="고장이 서로 독립이라고 두면 플릿의 장애 간격은 한 대의 평균 무고장 시간을 대수로 나눈 값이다. 같은 대수는 다른 쪽에도 들어가서, 한 대를 잃고 남는 비율이 대수가 커질수록 1에 가까워진다. 그러니 대수를 늘리면 장애가 잦아지는 동시에 한 번의 장애는 가벼워진다."
          formula={String.raw`T_{\text{fleet}} = \frac{\mathrm{MTBF}}{N}, \qquad U_{\text{safe}} = \frac{N-1}{N}`}
          annotatedFormula={String.raw`\underbrace{T_{\text{fleet}} = \frac{\mathrm{MTBF}}{N}}_{\text{대수에 반비례해 잦아진다}}, \qquad \underbrace{U_{\text{safe}} = \frac{N-1}{N}}_{\text{대수에 따라 1에 가까워진다}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{T_{\text{fleet}} = \frac{\mathrm{MTBF}}{N}}_{\text{대수에 반비례해 잦아진다}},\\[14pt]\underbrace{U_{\text{safe}} = \frac{N-1}{N}}_{\text{대수에 따라 1에 가까워진다}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`T_{\text{fleet}} = \frac{\mathrm{MTBF}}{N}`,
              annotation: [
                "한 대의 평균 무고장 시간을 대수로 나눈 값으로, 어느 대든 하나가 죽기까지의 평균 간격이다.",
                "고장이 서로 독립이라는 전제 위에서만 성립한다. 스위치나 전원처럼 여러 대를 한꺼번에 묶는 공통 장애점이 있으면 같은 대당 고장률이라도 장애는 이보다 드물게, 대신 한 번에 크게 온다.",
              ],
            },
            {
              expression: String.raw`U_{\text{safe}} = \frac{N-1}{N}`,
              annotation: [
                "한 대를 잃어도 남은 대들이 감당할 수 있는, 전체 대비 가동률이다.",
                "N이 2이면 0.5, 8이면 0.875, 64이면 0.984다. 이 값을 넘겨 돌리고 있었다면 한 대를 잃는 순간 남은 대가 100퍼센트를 넘긴다.",
              ],
            },
            {
              expression: String.raw`\frac{u\,N}{N-1}`,
              annotation: [
                "각 대를 u로 돌리다 한 대를 잃었을 때 남은 대가 받는 부하다.",
                "u가 0.6이면 N=2에서 1.2, N=8에서 0.686, N=64에서 0.610이다. 이 값이 1을 넘으면 그 장애는 흡수되지 않고 남은 대까지 밀어 넘긴다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\mathrm{MTBF}`,
              name: "한 대의 평균 무고장 시간",
              description:
                "가속기 한 장이 평균 얼마나 돌다 죽는지를 말하며, 세대와 냉각 방식에 따라 달라진다.",
            },
            {
              symbol: String.raw`N`,
              name: "플릿의 대수",
              description:
                "같은 역할을 나눠 맡는 단위의 수다. 노드로 셀지 가속기로 셀지는 무엇이 한꺼번에 빠지는가를 보고 정한다.",
            },
            {
              symbol: String.raw`u`,
              name: "평소 가동률",
              description:
                "한 대를 잃기 전에 각 대가 실제로 쓰이고 있던 비율이다.",
            },
          ]}
          assumptions={[
            "고장이 서로 독립이라고 둔다. 실제로는 한 스위치 아래, 한 랙 안, 한 전원 계통에 묶인 대들이 함께 빠지므로 이 식은 낙관 쪽으로 치우친다.",
            "빠진 대의 몫이 남은 대들에 고르게 나뉜다고 둔다. 특정 모델이 특정 노드에만 떠 있으면 그 모델의 부하는 나뉘지 않는다.",
            "평균 무고장 시간은 대마다 같다고 둔다. 실제 플릿에서는 고장이 일부 노드에 쏠릴 수 있으니, 자기 플릿의 노드별 고장 횟수를 따로 세어 이 가정을 확인해야 한다.",
          ]}
          interpretation="공개 실측에서는 16,384장을 54일 돌려 계획에 없던 중단 419건이 나왔으니, 1,296시간을 419로 나눈 3.09시간이 플릿 장애 간격이다. 한 장의 평균 무고장 시간은 3.09 곱하기 16,384로 역산해 약 50,677시간, 5.8년이다. 이 값을 고정한 채 대수를 줄여 보면 예순네 대는 792시간이라 한 달에 한 번, 여덟 대는 6,335시간이라 아홉 달에 한 번, 두 대는 25,339시간이라 3년에 한 번이다. 눈여겨볼 점은 두 대짜리가 겪는 장애가 3년에 한 번뿐인데도 위험하다는 것이다. 안전 가동률이 50퍼센트밖에 안 되므로 60퍼센트로 돌리고 있었다면 그 한 번에 남은 한 대가 120퍼센트를 받는다. 반대로 읽어서는 안 되는 것은 이 역산값을 다른 하드웨어에 그대로 가져다 쓰는 일이다. 대당 무고장 시간은 세대와 냉각 방식에 따라 달라지고, 독립 가정 자체도 공통 장애점 앞에서는 성립하지 않는다."
        />

        <CitationBlock
          source="Meta · The Llama 3 Herd of Models (arXiv:2407.21783) — 16,384 H100 학습 클러스터 54일 운영 기록"
          citeKey={1}
          href="https://arxiv.org/abs/2407.21783"
        >
          학습 중 신뢰성을 다룬 절에서 &ldquo;During a 54-day snapshot period of
          pre-training, we experienced a total of 466 job interruptions&rdquo;
          라고 적고, 그중 &ldquo;The remaining 419 were unexpected
          interruptions&rdquo;라고 분류한다. 원인은
          &ldquo;Approximately 78% of the unexpected interruptions are
          attributed to confirmed hardware issues, such as GPU or host component
          failures&rdquo;라고 적혀 있으며, CPU 관련 중단은 두 건이다. 이 글이
          가져다 쓰는 것은 기간과 건수, 거기서 역산한 대당 무고장 시간까지이고
          가속기 종류별 세부 비율은 쓰지 않는다. 학습 클러스터의 기록이라는 점도
          짚어 둔다. 추론에는 복제본이 있어 장애가 곧 작업 손실이 아니라 용량
          손실이므로, 고장률이 같다고 피해까지 같지는 않다.
        </CitationBlock>
      </section>

      <section id="saturation" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 3. 포화를 장애로 다루면 남은 것까지 무너진다
        </h2>
        <SaturationCascadeViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            실제로 자주 틀리는 대목이 하나 있다. 파드가 지금 요청을 더 받을 수
            없을 때, 그 파드를 준비되지 않았다고 표시해 풀에서 빼 버리는 방식이다.
          </p>

          <p className="leading-7">
            얼핏 자연스럽다. 이미 있는 장치를 그대로 쓰는 데다, 빠진 동안에는
            요청이 가지 않으니 그 파드가 숨을 돌릴 수 있다.
          </p>

          <p className="leading-7">
            문제는 빠진 파드의 몫이 남은 파드로 간다는 데 있다. 남은 파드도 이미
            바빴으므로 차례로 같은 임계를 넘고, 하나씩 빠지다가 결국 전부 빠진다.
            포화를 장애로 신고했더니 포화가 진짜 장애가 되는 셈이다.
          </p>

          <p className="leading-7">
            그래서 프로세스가 살아 있는가, 모델을 서빙할 준비가 됐는가, 지금
            요청을 더 받을 수 있는가를 갈라 물어야 한다. 앞의 둘은 파드를 넣고
            빼는 신호지만 셋째는 파드를 빼는 신호가 아니다.
          </p>

          <p className="leading-7">
            셋째는 요청 단위로 처리한다. 파드를 통째로 빼지 않고 우선순위가 낮은
            요청부터 거절하면, 남은 용량이 어디로 갈지를 고를 수 있게 된다.
          </p>

          <p className="leading-7">
            다만 거절 장치를 켰다고 일이 끝나지는 않는다. 기본으로 꺼져 있는
            구현이 있고, 대기 큐가 메모리에만 있어 그 컴포넌트가 재시작하면 큐가
            사라지기도 한다. 큐 한도와 수명, 그 컴포넌트가 죽었을 때의 동작까지
            명시적으로 정해 두어야 한다.
          </p>

          <p className="leading-7">
            같은 이유로 상위 등급에 &ldquo;절대 거절하지 않음&rdquo;을 약속해서는
            안 된다. 실제로 지킬 수 있는 것은 요청 크기, 몰림 정도, 장애 조건이
            함께 붙은 목표값이다.
          </p>
        </div>

        <AlgorithmBlock
          title="파드가 바쁠 때 무엇을 하는가"
          input={[
            "파드가 내보내는 큐 깊이와 KV 사용률",
            "요청에 붙은 등급",
            "거절 장치의 큐 한도와 수명",
          ]}
          steps={[
            {
              code: "if 프로세스가 죽었다: 파드를 뺀다",
              note: "살아 있는지를 알리는 신호다. 파드 재시작은 여기서만 한다.",
            },
            {
              code: "if 모델이 아직 안 올라왔다: 파드를 넣지 않는다",
              note: "준비됐는지를 알리는 신호다. 가중치를 읽는 중이거나 컴파일 캐시를 붙이는 중이면 아직 넣지 않는다.",
            },
            {
              code: "if 큐가 길거나 KV가 찼다: 파드는 그대로 두고 순위만 내린다",
              note: "수용량은 파드를 빼는 신호가 아니다. 빼는 순간 그 몫이 남은 파드로 가서 연쇄가 시작된다.",
            },
            {
              code: "전체가 포화면 낮은 등급 요청부터 거절한다",
              note: "요청 단위로 처리해야 남은 용량을 어디에 쓸지 고를 수 있다.",
            },
            {
              code: "거절 장치의 큐 한도·수명·장애 시 동작을 확인한다",
              note: "기본으로 꺼져 있을 수 있고 큐가 메모리에만 있을 수 있다. 과부하·재시작·노드 장애 시나리오를 실제로 돌려 봐야 한다.",
            },
          ]}
          output="파드 집합은 유지한 채 거절된 요청 목록과 남은 용량의 배분"
        />

        <CitationBlock
          source="Kubernetes Docs — Liveness, Readiness, and Startup Probes"
          citeKey={2}
          href="https://kubernetes.io/docs/concepts/configuration/liveness-readiness-startup-probes/"
        >
          &ldquo;If the readiness probe returns a failed state, the EndpointSlice
          controller removes the Pod&apos;s IP address from the EndpointSlices of
          all Services that match the Pod.&rdquo;라고 적혀 있고, 같은 문서는
          readiness probe를 &ldquo;recovering from temporary faults or
          overloads&rdquo;에도 쓸 수 있다고 말한다. 문서 페이지를 직접 열어
          확인했다. 여기서 확인한 것은 준비에 실패한 파드가 서비스 후보에서
          빠지는 동작까지다. 그 때문에 남은 파드로 부하가 몰려 연쇄가 생긴다는
          것은 위의 부하 식에서 끌어낸 추론이며 문서가 그렇게 말하지는 않는다.
          과부하 때 준비 상태를 쓰는 편이 맞는 경우도 있어서, 이 글의 권고는
          요청 단위 거절 장치가 있다는 전제를 둔다.
        </CitationBlock>

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            그러니 이 경로는 문서로 정해 두는 것으로 끝낼 수 없다. 복제본 하나를
            죽이고, 지연을 주입하고, KV를 일부러 채워 보면서 거절과 흘려보내기가
            실제로 작동하는지 주기적으로 확인해야 한다. 요청 믹스와 등급 비율은
            고정하고, 살아 있는 복제본 수와 입력 부하를 바꾸며, 등급별 거절률과
            남은 파드의 큐 깊이를 읽는다.
          </p>
        </div>
      </section>

      <section id="state-authority" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          부품 4. 상태마다 버티는 방식이 다르다
        </h2>
        <ShortExplainer spec={STATE_SHORT} />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            중앙이 죽어도 마지막 설정으로 계속 돈다는 말이 모든 상태에 통하는 것은
            아니다. 낡은 값으로 버텨도 괜찮은 상태가 있는가 하면, 낡은 값으로
            버틸수록 손해가 쌓이는 상태도 있다.
          </p>

          <p className="leading-7">
            배치와 라우팅 가중치는 앞쪽이어서, 낡은 배치로 도는 동안 최적은
            아니어도 요청은 처리된다. 모델 가중치 역시 미리 모든 리전에 복제해
            두기 때문에 중앙이 없어도 이미 손에 있다.
          </p>

          <p className="leading-7">
            KV 캐시는 또 다르다. 리전 로컬이고 잃어도 다시 계산하면 그만인데,
            리전 사이로 옮기려 들면 옮기는 비용이 다시 계산하는 비용보다 크다.
          </p>
        </div>

        <QuotaLedgerViz />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-7">
            잔액과 한도는 뒤쪽에 든다. 낡은 값을 믿고 계속 받으면 쓴 만큼 돈을 못
            받게 되므로, 열어 두지 말고 닫는 쪽으로 기울여야 한다.
          </p>

          <p className="leading-7">
            글로벌 원장을 요청 경로에 넣으면 될 것 같지만 그러면 리전 간 쓰기
            지연이 모든 요청에 붙는다. 리전마다 미리 배정해 두고 그 안에서만
            차감하면, 연결이 끊긴 동안에도 합계가 잔액을 넘지 않는다.
          </p>
        </div>

        <TermBreakdown
          title="상태별 권위와 단절 시 동작"
          description="한 시스템 안에서도 상태마다 기울여야 하는 방향이 다르다."
          items={[
            {
              term: "배치와 라우팅 가중치",
              description:
                "중앙이 계산해 밀어 넣고, 각 클러스터와 라우터가 사본을 갖는다.",
              example:
                "중앙이 죽으면 마지막 스냅샷으로 계속 돌고 갱신만 멈춘다.",
              boundary:
                "열어 두는 쪽이다. 다만 갱신이 멈춘 것을 알아차릴 관측이 없으면 낡은 배치로 오래 도는 줄도 모른다.",
            },
            {
              term: "모델 가중치",
              description:
                "미리 모든 리전에 복제해 두고 노드에 내려놓는다.",
              example:
                "새 레플리카를 띄울 때 중앙 저장소에서 다시 받지 않고 리전 안에서 가져온다.",
              boundary:
                "복제해 두지 않으면 콜드 상태에서 큰 모델 하나를 올리는 데 분 단위가 걸려 오토스케일이 의미를 잃는다.",
            },
            {
              term: "KV 캐시",
              description:
                "리전 로컬이며 잃는 것을 전제로 둔다.",
              example:
                "파드가 죽으면 그 안의 진행 중 상태는 복원되지 않고 다시 계산한다.",
              boundary:
                "리전 사이로 옮기려 들면 옮기는 값이 다시 계산하는 값보다 커진다. 리전 사이에서는 캐시를 옮기지 않고 같은 대화를 같은 곳으로 보내는 방식으로 다룬다.",
            },
            {
              term: "잔액과 한도",
              description:
                "트랜잭션이 되는 원장이 권위이고, 리전마다 배정액을 미리 받는다.",
              example:
                "단절 중에는 자기 리전 배정액 안에서만 차감하고, 다 쓰면 차단한다.",
              boundary:
                "보수적으로 제한하는 쪽이다. 배정 합계가 잔액을 넘지 않아 단절 중에도 초과 지출이 생기지 않는 대신, 다른 리전의 배정액을 당장 쓰지는 못한다.",
            },
          ]}
        />

        <ProgressiveDetail
          defaultOpen
          title="두 곳에 나눠 두면 한쪽만 견딘다"
          preview="합의 저장소를 두 사이트에 나누면 어느 쪽을 잃어도 모두 견디는 배치는 만들 수 없다."
        >
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              합의로 중앙 상태를 지키는 저장소는 과반이 살아 있어야 쓰기를 받는다.
              두 사이트에 나눌 때 멤버가 홀수면 한 사이트에 과반이 몰리고, 짝수를
              반씩 나누면 어느 사이트에도 과반이 없어 어느 쪽을 잃어도 쓰기가
              멈춘다.
            </p>

          </div>

          <QuorumSiteViz />

          <CitationBlock
            source="etcd Docs — FAQ (failure tolerance and odd-sized clusters)"
            citeKey={3}
            href="https://etcd.io/docs/v3.5/faq/"
          >
            &ldquo;An etcd cluster needs a majority of nodes, a quorum, to agree
            on updates to the cluster state.&rdquo;와 &ldquo;Adding a member to
            bring the size of cluster up to an even number doesn&apos;t buy
            additional fault tolerance.&rdquo;는 문서에서 직접 확인했다. 사이트
            두 곳에 나누는 경우의 해석은 이 과반 규칙을 적용해 끌어낸 것이다.
          </CitationBlock>

          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p className="leading-7">
              홀수로 나누면 과반이 없는 쪽이 사라질 때는 견디지만 과반이 있는 쪽이
              사라지면 쓰기가 멈춘다. 리전을 두 곳 두었다고 두 리전의 장애를 모두
              견디게 되는 것은 아니다.
            </p>

            <p className="leading-7">
              길은 두 가지다. 세 번째 사이트를 두어 과반이 한쪽에 몰리지 않게
              하거나, 독립된 중앙 둘을 두되 둘이 동시에 지시하지 않도록 승격과
              복구 규칙을 따로 써야 한다.
            </p>

            <p className="leading-7">
              규모가 작을 때는 세 번째 사이트를 두기보다 중앙 자체를 가볍게 만드는
              편이 정당화되기 쉽다. 클러스터 수와 운영 인력에 달린 판단이라
              일반해는 없다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          흡수는 여기까지, 줄이는 일은 다른 글에서
        </h2>
        <ShortExplainer spec={DRAIN_SHORT} />

        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            네 부품을 합쳐 보자. 흡수 시간은 계층마다 자릿수가 다르고, 대수는
            장애를 잦게 만들면서 동시에 가볍게 만든다. 포화는 장애로 치지 말고
            요청 단위로 다뤄야 하며, 상태마다 기울일 방향이 다르다.
          </p>

          <p className="leading-7">
            그래도 무엇이 죽었든, 요청이 어디까지 갔느냐로 보면 어느 계층도 어쩌지
            못하는 칸이 하나 남는다. 이미 출력이 나간 요청인데, 앞 글의 표현대로
            첫 청크가 나가면 되돌릴 수 없다. 장애 설계가 줄일 수 있는 것은 그
            상태에 있는 요청의<strong> 수</strong>이지 그 요청들의 결과가 아니다.
          </p>

          <p className="leading-7">
            배포와 종료가 같은 문제로 묶이는 것도 이 때문이다. 새 요청을 먼저 막고
            진행 중인 것이 끝나기를 기다렸다가 내리면 계획된 종료는 출력 중 요청을
            만들지 않고, 계획되지 않은 종료만 남는다.
          </p>

          <p className="leading-7">
            여기서 다루지 않은 것도 밝혀 둔다. 고장 자체를 줄이는 하드웨어와 시설
            이야기, 장애가 난 노드를 진단해 되돌릴지 교체할지 정하는 절차는 이
            글의 범위 밖이다. 다만 특정 오류 코드만 보고 교체를 판정하지는
            않는다는 점은 적어 둔다. 격리한 뒤 진단하고, 되돌려 보고, 통과하면
            복귀시킨다.
          </p>

          <p className="leading-7">
            요청이 어느 길로 흐르는지는{" "}
            <Link to="/cs/ai/region-agnostic-inference-routing#commit-point">
              앞 글
            </Link>
            이, 한 클러스터 안에서 파드와 GPU를 다루는 일은{" "}
            <Link to="/cs/ai/onprem-k8s-inference-platform">
              온프레미스 추론 인프라
            </Link>
            가 맡는다.
          </p>
        </div>
      </section>
      <section id="unverified" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">확인하지 못한 것</h2>
        <ShortExplainer spec={MEASURE_SHORT} />

        <div className="mt-8 rounded-lg border border-dashed p-4 text-sm leading-7">
          <p>
            계층별 흡수 시간(밀리초, 초, 분)은 구조에서 끌어낸 크기 순서일 뿐
            공개 측정값이 아니다. 상태별 권위 저장소 구분과 포화 처리 권고 역시
            글쓴이의 설계 추론이다. 직접 재려면 복제본을 하나씩 죽이면서 요청이
            다시 정상 응답을 받기까지의 시간을 계층별로 기록하면 된다.
          </p>
        </div>
      </section>
      <InferenceOperationsMapReturn current="failure" />
    </div>
  );
}
