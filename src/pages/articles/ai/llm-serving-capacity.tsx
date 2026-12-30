import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import Capacity from "./hybrid-attention-serving/Capacity";
import VllmCapacityLogViz from "./hybrid-attention-serving/viz/VllmCapacityLogViz";
import {
  InferenceRuntimeMapReturn,
  InferenceRuntimeSeriesLocator,
} from "./shared/InferenceRuntimeSeriesLocator";
import { CAPACITY_BUDGET_SHORT, LOG_JUDGE_SHORT } from "./llm-serving-capacity/viz/capacity.shorts";

export default function LLMServingCapacityArticle() {
  return (
    <>
      <InferenceRuntimeSeriesLocator current="capacity" />
      <section id="overview" className="mb-16 scroll-mt-20 space-y-5">
        <p className="text-sm font-semibold text-primary">Memory → admission</p>
        <h2 className="text-3xl font-bold tracking-tight">
          남은 80 GiB에 최대 길이 요청은 몇 개 들어갈까?
        </h2>
        <ShortExplainer spec={CAPACITY_BUDGET_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            서버를 띄우면 <code>GPU KV cache size: N tokens</code>와 <code>Maximum concurrency for 65,536 tokens per request: X.XXx</code>가 찍힌다. 두 숫자만 보면 곧바로 사용자 수처럼 읽히지만, 그 전에 어떤 byte를 무엇으로 나눈 값인지부터 따져 봐야 한다.
          </p>
          <p>
            아래 값은 모두 (가정)이다. 남은 KV 예산은 80 GiB, <code>max_model_len</code>은 65,536이고, token당 byte는 공개 config에서 구한다.
          </p>
        </div>
      </section>
      <section id="log-judge" className="mb-16 scroll-mt-20 space-y-5">
        <h2 className="text-3xl font-bold tracking-tight">
          시작 로그에 나온 KV 캐시 두 줄로 동시 요청 수를 어떻게 가늠할까?
        </h2>
        <ShortExplainer spec={LOG_JUDGE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            로그의 두 숫자는 N=예산÷byte와 X=N÷65,536에 앞 절의 값을 넣으면 다시 만들 수 있다.
          </p>
          <CalculationWalkthrough
            title="계산 장부 · 80 GiB가 몇 배의 요청이 되나"
            question="남은 KV 예산 80 GiB를 token당 byte로 나누면 몇 token이고, max_model_len 65,536의 몇 배일까?"
            scope="설명용 가정이다. 예산 80 GiB, BF16, K와 V 별도 저장, 공개 config로 구한 token당 byte. Gemma 4 31B는 모든 층을 full로 할당한 경우다."
            steps={[
              { label: "예산을 KiB로", expression: "80 × 1,024 × 1,024", result: "83,886,080 KiB", reason: "GiB를 KiB로 바꿔 token당 KiB와 단위를 맞춘다." },
              { label: "Gemma 4 31B의 token 수", expression: "83,886,080 ÷ 880", result: "약 95,325 token", reason: "token당 880 KiB로 나눈다." },
              { label: "Gemma 4 31B의 배수", expression: "95,325 ÷ 65,536", result: "1.45배", reason: "한 요청이 최대 길이를 쓴다고 보고 몇 요청이 들어가는지 센다." },
              { label: "Muse Glimmer 30B", expression: "83,886,080 ÷ 52 ÷ 65,536", result: "24.61배", reason: "token당 52 KiB를 넣고 같은 순서로 계산한다." },
            ]}
            conclusion="같은 80 GiB도 token당 byte와 할당 방식에 따라 1.45배에서 24.61배까지 달라진다."
          />
          <p className="font-semibold">세 가지를 먼저 예상해 보자.</p>
          <ol>
            <li>token당 880 KiB인 Gemma 4 31B를 모든 층 full로 할당하면 80 GiB는 몇 배일까?</li>
            <li>token당 52 KiB인 Muse Glimmer 30B는 24배를 넘을까?</li>
            <li>Gemma의 sliding 층 block을 window 밖에서 회수하면 같은 80 GiB가 1.45×에 머물까?</li>
          </ol>
          <p>
            답은 차례로 <strong>1.45×, 넘는다(24.61×), 머물지 않는다(13.84×)</strong>이다. 같은 byte인데 할당 방식 하나로 배수가 9.5배 달라지니, 로그의 배수를 읽기 전에 어떤 cache group이 만들어졌는지부터 확인해야 한다.
          </p>
        </div>
        <VllmCapacityLogViz />
        <ContentBoundary article="llm-serving-capacity" />
        <p className="text-lg leading-8 text-foreground/90">
          KV 풀은 캐시를 담는 공간이다. 새 요청을 받아들일지 결정하는 절차를 admission이라고 한다.
          남은 GPU 메모리에 토큰이 몇 개 들어가는지 계산한 뒤에도 입력과 출력 길이, 응답 지연,
          실행 중인 요청을 중단할 가능성과 여유 공간까지 살펴야 동시에 받을 요청 수를 정할 수 있다. 먼저
          바이트를 토큰 수로, 토큰 수를 다시 요청 수로 환산해 보자.
        </p>
      </section>
      <Capacity />
      <InferenceRuntimeMapReturn current="capacity" />
    </>
  );
}
