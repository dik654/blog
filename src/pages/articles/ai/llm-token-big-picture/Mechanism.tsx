import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import TermBreakdown from "@/components/articles/term-breakdown";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ATTENTION_SHORT, LAYERS_SHORT, PREVIOUS_SHORT } from "./viz/layers.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(layers, 2층 확대) → 2(inside-layer, Q=[1,0] 숫자 예) → 3(previous-tokens, 이름 붙이기). */
export default function Mechanism() {
  return (
    <>
      <section id="layers" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 벡터는 32개 층을 지나며 갱신될 뿐 토큰이 되지 않습니다</h2>
        <ShortExplainer spec={LAYERS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가장 흔한 오해는 층마다 토큰이 하나씩 나온다는 생각입니다. 층이 내보내는 것은 같은 자리의 벡터를 고쳐 쓴 결과이고, 크기도 들어올 때와 같은 4,096개입니다. 토큰을 고르는 일은 32층을 다 지난 뒤 마지막 벡터로 단 한 번 합니다.
          </p>
          <p className="leading-7">
            층을 확대하면 두 칸이 보입니다. 어텐션은 다른 토큰의 정보를 가져와 섞고, FFN은 그 결과를 토큰마다 따로 가공합니다. 칸마다 원래 값을 더해 두는 잔차 연결 덕분에 32번을 고쳐 써도 앞 정보가 지워지지 않습니다.
          </p>
          <p className="leading-7">
            같은 모양의 블록을 쌓기 때문에 모델 설정 파일의 층 수 하나가 연산량과 저장량을 함께 키웁니다. 블록 안의 정규화와 위치 정보는 이 지도에서 생략했고,{" "}
            <Link to="/cs/ai/transformer-architecture#transformer-block">트랜스포머 블록 글</Link>이 다룹니다.
          </p>
          <p className="leading-7">
            큰 그림은 여기서 닫힙니다. 다음 절은 확대한 층 안에서도 어텐션 칸 하나를 더 확대해, 숫자 몇 개로 직접 계산합니다.
          </p>
        </div>
      </section>

      <section id="inside-layer" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 한 층 안에서 Q와 K로 채점하고 V를 섞습니다</h2>
        <ShortExplainer spec={ATTENTION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 숫자는 두 칸짜리 벡터로 줄인 설명용 값입니다. 실제 Llama 3.1 8B의 헤드 하나는 128칸이지만 계산 순서는 같습니다. 곱해 더하고, 차원의 제곱근으로 나누고, e^를 씌워 합으로 나누고, 그 비중으로 V를 섞습니다.
          </p>
          <p className="leading-7">
            나누기를 빼면 무슨 일이 생길까요? 칸 수가 128이면 곱해 더한 점수가 수십 단위로 벌어지고, e^를 거치면 거의 모든 비중이 한 토큰에 몰립니다. 그러면 학습 중 기울기가 거의 사라집니다. 제곱근으로 나누면 칸 수가 늘어도 점수의 퍼짐이 비슷하게 유지됩니다.
          </p>
          <p className="leading-7">
            e^를 쓰는 이유도 숫자로 보입니다. 점수는 음수나 0이 될 수 있어서 그대로 합으로 나누면 비중이 음수가 되거나 분모가 0이 됩니다. e^를 거치면 모두 양수가 되고, 큰 점수일수록 더 크게 벌어집니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 어텐션 비중"
          question="Q=[1,0], K_A=[2,0], K_B=[0,2]일 때 V_A와 V_B를 어떤 비율로 섞을까요?"
          scope="헤드 하나, 앞 토큰 A·B 두 개, 두 칸짜리 설명용 벡터만 셉니다(가정)."
          steps={[
            { label: "점수", expression: "Q·K_A = 1×2 + 0×0, Q·K_B = 1×0 + 0×2", result: "2, 0", reason: "자리끼리 곱해 더한 값이 클수록 찾는 것과 가깝습니다." },
            { label: "크기 맞추기", expression: "2 ÷ √2, 0 ÷ √2", result: "1.41, 0", reason: "K의 칸 수 d_k가 2이므로 √2로 나눠 점수의 퍼짐을 줄입니다." },
            { label: "양수로 바꾸기", expression: "e^1.41, e^0", result: "4.11, 1", reason: "음수 점수도 양수가 되고, 합으로 나눌 수 있게 됩니다." },
            { label: "비중", expression: "4.11 ÷ 5.11, 1 ÷ 5.11", result: "0.80, 0.20", reason: "합이 1인 비중이 됩니다. 이 두 단계를 묶어 softmax라 부릅니다." },
            { label: "섞기", expression: "0.80·V_A + 0.20·V_B", result: "어텐션 출력", reason: "K는 채점에만 쓰이고, 출력에 실제로 들어오는 값은 V입니다." },
          ]}
          conclusion="Q가 K_A와 더 가까우므로 출력은 V_A 80%, V_B 20%로 섞입니다."
          caveats={[
            "벡터 값은 계산을 보이려고 정한 것입니다(가정).",
            "실제 모델은 헤드 32개가 이 계산을 따로 하고, 결과를 이어 붙여 다시 섞습니다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            여기서 두 가지 무게를 구분해야 합니다. W_Q, W_K, W_V 같은 모델 가중치는 학습으로 정해진 고정값이라 음수도 됩니다. 반면 0.80과 0.20 같은 어텐션 비중은 요청마다 새로 계산되고, 늘 0과 1 사이이며 합이 1입니다.
          </p>
          <p className="leading-7">
            한 층의 어텐션이 숫자로 닫혔습니다. 이 계산이 앞 토큰이 여러 개일 때 어떻게 넓어지는지가 다음 절의 질문입니다.
          </p>
        </div>
      </section>

      <section id="previous-tokens" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 이전 토큰을 본다는 말은 표의 모든 줄을 다시 채점한다는 뜻입니다</h2>
        <ShortExplainer spec={PREVIOUS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            A, B, C가 들어온 뒤 C를 처리할 때 C의 Q는 A와 B뿐 아니라 자기 자신의 K와도 비교됩니다. 아직 오지 않은 D 이후는 보지 못하게 막습니다. 생성 모델이 앞에서 뒤로만 읽는 이유가 이 가림입니다.
          </p>
          <p className="leading-7">
            표의 한 줄은 두 번 쓰입니다. K로 채점을 받고, V로 출력에 섞입니다. 비중은 Q에 따라 매번 달라지지만 각 줄의 K와 V는 그 토큰이 들어올 때 한 번 정해지면 바뀌지 않습니다. 다음 절의 캐시는 이 성질 위에 서 있습니다.
          </p>
        </div>
        <TermBreakdown
          title="그림에서 본 것에 이름 붙이기"
          description="앞 절들의 그림에 이미 나온 역할에 표준 이름을 붙입니다."
          items={[
            {
              term: "Query·Key·Value (Q·K·V)",
              description: "토큰 벡터에 학습된 가중치를 곱해 만든 세 벡터입니다. Q는 지금 찾는 것, K는 각 토큰의 검색용 설명, V는 가져올 내용입니다.",
              example: "5절에서 Q=[1,0]이 K_A=[2,0]과 점수 2, K_B=[0,2]와 점수 0을 받았습니다.",
              boundary: "Q·K·V의 의미는 학습 결과이고, 사람이 정한 의미 단위가 아닙니다.",
            },
            {
              term: "softmax와 어텐션 비중",
              description: "점수에 e^를 씌우고 합으로 나눠 0과 1 사이, 합 1인 비중을 만드는 계산입니다.",
              example: "4.11과 1을 5.11로 나눠 0.80과 0.20을 얻었습니다.",
              boundary: "비중은 요청과 위치마다 새로 계산하며, 모델 가중치처럼 저장된 값이 아닙니다.",
            },
            {
              term: "causal mask(앞만 보기)",
              description: "각 토큰이 자기와 앞 토큰의 K만 채점하도록 뒤쪽 칸을 가리는 규칙입니다.",
              example: "C는 A·B·C의 세 줄을 보고, 아직 없는 D의 줄은 보지 않습니다.",
              boundary: "인코더형 모델처럼 양쪽을 다 보는 모델에는 이 가림이 없습니다.",
            },
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이름이 붙었으니 이제 같은 사례를 시간 순서로 따라갈 차례입니다. 다음 절은 A·B로 시작한 요청이 C, D, E를 내놓는 동안 표가 어떻게 자라는지 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
