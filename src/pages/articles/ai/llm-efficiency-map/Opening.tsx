import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import StackTable from "@/components/articles/stack-table";
import { EFFICIENCY_PLACES_SHORT } from "./viz/places.shorts";
import { OVERVIEW_HEAD_SHORT, THREE_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(1절) → three-numbers(2절) → four-places(3절). 숫자는 ../llm-efficiency-map.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 새 모델이 더 작고 빠르다는데, 무엇이 얼마나 줄었다는 걸까</h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            모델 발표 글에는 "활성 파라미터 12B", "4비트 배포", "추론 속도 3배" 같은 말이 한 줄에 같이 나온다. 셋은 서로 다른 것을 줄인 이야기인데도 한꺼번에 읽으면 전부 "가벼워졌다"로 뭉개지고, 정작 내 서비스의 비용이 어디서 얼마나 내려갈지는 아무도 계산해 주지 않는다.
          </p>
          <p className="leading-7">
            그래서 효율을 높이는 수단마다 무엇이 줄고 어디서 이득이 나오는지를 먼저 나누고, 자세한 동작은 이미 쓴 글로 연결해 두었다. 한동안 유행했다가 조건이 붙거나 반론이 나온 주장은 따로 모아서, 어떤 조건에서 숫자가 깨졌는지 적었다.
          </p>
          <p className="leading-7">
            이 글에서 가져갈 것은 점수를 고정하지 않으면 비용을 비교할 수 없다는 점과, 이득이 나오는 곳이 네 군데이고 서로 곱해지거나 상쇄될 수 있다는 점이다. 토큰이 한 개씩 나오는 과정은 <Link to="/cs/ai/llm-token-big-picture">토큰 하나가 나오기까지</Link>에서, 서빙 쪽 층은 <Link to="/cs/ai/inference-optimization-layers">추론 최적화의 네 층</Link>에서 이미 다루었으니 여기서는 되풀이하지 않는다.
          </p>
        </div>
        <ContentBoundary article="llm-efficiency-map" />
      </section>

      <section id="three-numbers" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 줄어드는 양은 셋, 줄이는 수단은 제각각</h2>
        <ShortExplainer spec={THREE_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            가장 흔한 혼동은 총 파라미터, 활성 파라미터, 과제당 토큰 수를 같은 "크기"로 읽는 것이다. 총 파라미터는 가중치를 얼마나 메모리에 올려 두어야 하는지를 정하고, 활성 파라미터는 토큰 하나를 만들 때 실제로 읽고 곱하는 양을 정하며, 과제당 토큰 수는 한 문제를 푸는 동안 그 일을 몇 번 반복하는지를 정한다.
          </p>
          <p className="leading-7">
            전문가 여러 개 가운데 일부만 켜는 구조는 둘째 숫자를 총량보다 훨씬 작게 만들지만, 첫째 숫자는 그대로 두거나 오히려 키운다. 비트 수를 낮추는 압축은 첫째와 둘째를 함께 줄이고 셋째에는 손대지 않는다. 반대로 생각을 길게 쓰게 하면 셋째가 늘어, 앞의 둘이 줄어든 것을 도로 가져간다. 어떤 수단의 이득이든 어느 숫자가 줄었는지부터 물어야 하는 이유다.
          </p>
        </div>
        <StackTable
          columns={["숫자", "무엇이 정하나", "줄이는 수단", "다시 늘어나는 경우"]}
          rows={[
            ["총 파라미터(메모리)", "올려 둘 가중치의 바이트 수", "비트 수 낮추기, 가지치기, 더 작은 모델", "전문가 풀을 키우면 총량이 먼저 늘어남"],
            ["활성 파라미터(토큰당 연산·읽기)", "토큰 하나가 거치는 가중치", "전문가 일부만 켜기, 얕은 구조, 읽을 칸을 고르는 어텐션", "배치가 커져 서로 다른 전문가를 다 읽게 되면 이득이 줄어듦"],
            ["과제당 토큰 수(비용·지연)", "생각과 답을 합친 출력 길이, 호출 횟수", "노력 단계 낮추기, 생각 건너뛰기, 접두 캐시", "단가 싼 작은 모델이 생각을 길게 쓰면 도로 늘어남"],
          ]}
          caption="셋은 서로 다른 수단이 줄이므로, 한 숫자의 감소를 다른 숫자의 감소로 읽지 않는다."
        />
      </section>

      <section id="four-places" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 이득이 나오는 네 곳과, 각각을 자세히 다룬 글</h2>
        <ShortExplainer spec={EFFICIENCY_PLACES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이득이 나오는 곳은 시간 순서로 네 군데다. 모델을 설계할 때, 학습할 때, 학습이 끝난 가중치를 압축할 때, 요청이 들어온 뒤다. 앞쪽일수록 한번 정하면 바꾸기 어렵고 이득이 구조에 박히며, 뒤쪽일수록 같은 모델을 두고 요청마다 조절할 수 있다.
          </p>
        </div>
        <StackTable
          columns={["곳", "줄이는 것", "수단과 자세히 보는 글", "치르는 값"]}
          rows={[
            [
              "설계",
              "토큰당 연산, KV 바이트",
              <>
                <Link to="/cs/ai/learned-sparse-attention">학습된 희소 어텐션</Link>, <Link to="/cs/ai/sparse-windowed-attention-patterns">슬라이딩 윈도와 블록 희소</Link>, <Link to="/cs/ai/multi-head-latent-attention-mechanics">잠재 어텐션</Link>, <Link to="/cs/ai/mixture-of-experts">전문가 혼합(MoE)</Link>, <Link to="/cs/ai/linear-attention-and-state-space-models">선형 어텐션</Link>, <Link to="/cs/ai/small-language-model-design">소형 모델 설계</Link>
              </>,
              "고르는 쪽의 오류, 전문가 풀의 메모리와 통신, 정확히 되찾는 능력",
            ],
            [
              "학습",
              "파라미터당 능력",
              <>
                <Link to="/cs/ai/knowledge-distillation">증류</Link>, <Link to="/cs/ai/rl-foundations-for-llm-post-training">사후 강화학습</Link>, <Link to="/cs/ai/reward-design-for-verifiable-rl">검증 가능한 보상</Link>, <Link to="/cs/ai/dpo">선호 학습</Link>. 내 일에 맞춰 고치는 절차는 <Link to="/cs/ai/model-adaptation-project-map">공개 모델 적응 프로젝트 지도</Link>가 맡는다
              </>,
              "학습 연산, 교사 의존, 범위가 좁아지는 것",
            ],
            [
              "압축",
              "가중치 바이트, 읽는 양",
              <>
                <Link to="/cs/ai/quantization-formats-and-granularity">양자화 형식과 단위</Link>, <Link to="/cs/ai/block-scaled-fp4-formats">배율을 나눠 쓰는 4비트 형식</Link>, <Link to="/cs/ai/kv-cache-quantization">KV 캐시 양자화</Link>, <Link to="/cs/ai/quantization-aware-training">양자화 인지 학습</Link>, <Link to="/cs/ai/pruning">가지치기</Link>
              </>,
              "낮은 비트에서 추론 정확도, 하드웨어 지원 조건",
            ],
            [
              "요청 시점",
              "과제당 토큰, 지연, 입력 비용",
              <>
                <Link to="/cs/ai/thinking-tokens-and-effort">생각 토큰과 노력 단계</Link>, <Link to="/cs/ai/cost-per-solved-task">과제 하나의 값</Link>, <Link to="/cs/ai/vllm-spec-decode">추측 디코딩</Link>과 <Link to="/cs/ai/speculation-length-adaptation">그 길이 조절</Link>, <Link to="/cs/ai/prefix-caching-radix-attention">접두 캐시</Link>, <Link to="/cs/ai/search-based-reasoning-and-test-time-compute">바깥 탐색</Link>
              </>,
              "지연, 비용의 변동, 큰 배치에서의 이득 감소",
            ],
          ]}
          caption="표는 길잡이다. 각 수단의 동작과 한계는 링크한 글에 있고 여기서는 다시 쓰지 않는다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            표에서 눈에 들어오는 것은 맨 아래 줄이다. 가장 늦게 정해지는데도 가장 크게 움직인다. 같은 모델이라도 생각을 쓰게 하느냐에 따라 과제당 출력이 몇 배씩 갈리기 때문에, 구조나 비트 수를 아무리 다듬어도 이 줄을 보지 않으면 청구서는 설명되지 않는다. 서빙 엔진 쪽 최적화(캐시 재사용, 커널, 스케줄링)는 2권이 맡고, 여기서는 그 결과가 비용 숫자에 어떻게 나타나는지까지만 본다.
          </p>
        </div>
      </section>
    </>
  );
}
