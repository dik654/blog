import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import Capacity from "./hybrid-attention-serving/Capacity";
import VllmCapacityLogViz from "./hybrid-attention-serving/viz/VllmCapacityLogViz";
import {
  InferenceRuntimeMapReturn,
  InferenceRuntimeSeriesLocator,
} from "./shared/InferenceRuntimeSeriesLocator";

export default function LLMServingCapacityArticle() {
  return (
    <>
      <InferenceRuntimeSeriesLocator current="capacity" />
      <section id="overview" className="mb-16 scroll-mt-20 space-y-5">
        <p className="text-sm font-semibold text-primary">Memory → admission</p>
        <h2 className="text-3xl font-bold tracking-tight">
          startup log의 KV cache 두 줄로 몇 명을 받을 수 있는지 어떻게 판단할까요
        </h2>
        <VllmCapacityLogViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            서버를 띄우면 <code>GPU KV cache size: N tokens</code>와 <code>Maximum concurrency for 65,536 tokens per request: X.XXx</code>가 찍힙니다.
          </p>
          <p>
            아래 값은 모두 (가정)입니다. 남은 KV 예산 80 GiB, <code>max_model_len=65,536</code>, 공개 config로 구한 token당 byte를 N=예산÷byte와 X=N÷65,536에 넣은 결과입니다.
          </p>
          <CalculationWalkthrough
            title="계산 장부 · 80 GiB가 몇 배의 요청이 되나"
            question="남은 KV 예산 80 GiB를 token당 byte로 나누면 몇 token이고, max_model_len 65,536의 몇 배인가요?"
            scope="설명용 가정입니다. 예산 80 GiB, BF16, K와 V 별도 저장, 공개 config로 구한 token당 byte. Gemma 4 31B는 모든 층을 full로 할당한 경우입니다."
            steps={[
              { label: "예산을 KiB로", expression: "80 × 1,024 × 1,024", result: "83,886,080 KiB", reason: "GiB를 KiB로 바꿔 token당 KiB와 단위를 맞춥니다." },
              { label: "Gemma 4 31B의 token 수", expression: "83,886,080 ÷ 880", result: "약 95,325 token", reason: "token당 880 KiB로 나눕니다." },
              { label: "Gemma 4 31B의 배수", expression: "95,325 ÷ 65,536", result: "1.45배", reason: "한 요청이 최대 길이를 쓴다고 보고 몇 요청이 들어가는지 셉니다." },
              { label: "Muse Glimmer 30B", expression: "83,886,080 ÷ 52 ÷ 65,536", result: "24.61배", reason: "token당 52 KiB로 같은 순서로 계산합니다." },
            ]}
            conclusion="같은 80 GiB도 token당 byte와 할당 방식에 따라 1.45배에서 24.61배까지 달라집니다."
          />
          <p className="font-semibold">그림의 세 계산을 먼저 예상해 보세요.</p>
          <ol>
            <li>token당 880 KiB인 Gemma 4 31B를 모든 층 full로 할당하면 80 GiB는 몇 배일까요?</li>
            <li>token당 52 KiB인 Muse Glimmer 30B는 24배를 넘을까요?</li>
            <li>Gemma의 sliding 층 block을 window 밖에서 회수하면 같은 80 GiB가 1.45×에 머물까요?</li>
          </ol>
          <p>
            답은 <strong>1.45×, 예(24.61×), 아니요(13.84×)</strong>입니다. 같은 byte인데 할당 방식 하나로 배수가 9.5배 달라지므로, 로그의 배수를 읽기 전에 어떤 cache group이 만들어졌는지부터 확인합니다.
          </p>
        </div>
        <ContentBoundary article="llm-serving-capacity" />
        <p className="text-lg leading-8 text-foreground/90">
          KV pool은 저장 공간이고 admission은 실제 요청을 받을지 정하는 운영 결정입니다.
          남은 GPU memory를 token slot으로 바꾼 뒤에도 prompt·output 길이, latency,
          preemption, headroom을 함께 봐야 합니다. 뒤 절은 byte→token→request 순서로
          단위를 바꿉니다.
        </p>
      </section>
      <Capacity />
      <InferenceRuntimeMapReturn current="capacity" />
    </>
  );
}
