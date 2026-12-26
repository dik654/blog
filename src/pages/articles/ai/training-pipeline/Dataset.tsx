import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import DatasetViz from "./viz/DatasetViz";
import { TP_DATASET } from "./viz/sectionHeads.shorts";

export default function Dataset() {
  return (
    <section id="dataset" className="mb-16 scroll-mt-20" data-teach-level="2">
      <h2 className="mb-6 text-2xl font-bold">
        Dataset·sampler·collate, 세 가지 서로 다른 질문
      </h2>
      <div className="not-prose my-8">
        <ShortExplainer spec={TP_DATASET} />
      </div>
      <div className="not-prose my-8">
        <DatasetViz />
      </div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          <code>Dataset</code>은 sample ID 하나를 input·target·metadata 하나로 바꾸는 규칙이다. Map-style dataset은 index로 sample을 찾고,
          <code> IterableDataset</code>은 stream에서 다음 sample을 꺼낸다. Split 전체를 보고 학습하는 scaler·vocabulary·target encoder라면
          <code>__getitem__</code> 안에서 fit해서는 안 되고 training fold artifact로 넘겨받아야 한다.
        </p>
        <p>
          <code>Sampler</code>는 어떤 sample ID를 어느 순서로, 어느 rank에 보낼지 정한다. <code>collate_fn</code>은 여러 sample을 stack·pad해 model input tensor와 validity mask를 만든다. <code>DataLoader</code>는 이 계약들을 worker·prefetch·batching과 연결해 준다. 역할을 나눠 두면 잘못된 label이나 중복된 sample이 어느 경계에서 생겼는지 거슬러 찾을 수 있다.
        </p>
      </div>

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>Batch contract는 shape를 넘어 sample의 의미까지 검사한다</h3>
        <p>
          가장 작은 fixture에서 sample ID, raw label, transform 뒤의 dtype·shape, padding mask를 함께 찍어 본다. Classification이라면 target이 class index인지 probability vector인지 확인하고, sequence라면 loss를 계산할 valid token이 몇 개인지 센다.
        </p>
        <p>
          Distributed sampler에서는 rank별 sample ID의 교집합과 합집합을 검사하고, <code>drop_last</code>가 실제로 버린 sample도 함께 적어 둔다.
        </p>
        <h3>Loader tuning, GPU가 기다린 시간을 줄이는 실험</h3>
        <p>
          <code>num_workers</code>, <code>prefetch_factor</code>,
          <code>persistent_workers</code>, <code>pin_memory</code>는 값을 키운다고 늘 좋아지는 설정이 아니다. Storage latency, CPU transform, host RAM, batch bytes가 바뀌면 병목도 달라지므로, 한 번에 한 조건씩 바꾸며 data wait·compute time·samples/s와 host memory를 함께 본다.
        </p>
      </div>

      <ExplainedFormula
        question="한 training step에서 accelerator가 데이터를 기다린 비율과 실제 처리량을 어떻게 구할까?"
        idea={
          <>
            Step 시간을 batch 대기와 device 계산으로 나눈다. 대기 비율이 큰데 accelerator utilization은 낮다면, model보다 input path를 먼저 손볼 근거가 된다.
          </>
        }
        formula={String.raw`\begin{aligned}t_{\mathrm{step}}&=t_{\mathrm{wait}}+t_{\mathrm{compute}},\\r_{\mathrm{wait}}&=\frac{t_{\mathrm{wait}}}{t_{\mathrm{step}}},\\Q&=\frac{N_{\mathrm{samples}}}{\sum t_{\mathrm{step}}}.\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}t_{\mathrm{step}}&=\underbrace{t_{\mathrm{wait}}}_{\text{batch 대기}}+\underbrace{t_{\mathrm{compute}}}_{\text{device 계산}},\\r_{\mathrm{wait}}&=\underbrace{\frac{t_{\mathrm{wait}}}{t_{\mathrm{step}}}}_{\text{accelerator 놀린 비율}},\\Q&=\underbrace{\frac{N_{\mathrm{samples}}}{\sum t_{\mathrm{step}}}}_{\text{samples/s}}.\end{aligned}`}
        operations={[
          {
            expression: String.raw`t_{\mathrm{wait}}+t_{\mathrm{compute}}`,
            annotation: [
              "batch 기다린 시간과 device 계산 시간의 합",
              "CUDA는 비동기라 event·profiler로 경계 동기화",
            ],
          },
          {
            expression: String.raw`\frac{t_{\mathrm{wait}}}{t_{\mathrm{step}}}`,
            annotation: [
              "step 중 input path 때문에 쉰 비율",
              "크고 accelerator utilization도 낮으면",
              "model보다 input path부터 최적화",
            ],
          },
          {
            expression: String.raw`\frac{N_{\mathrm{samples}}}{\sum t_{\mathrm{step}}}`,
            annotation: [
              "측정 구간의 처리 sample 수를 총 step 시간으로",
              "warmup 제외, sequence면 valid tokens/s도",
              "worker 늘려도 r_wait 그대로면 다른 병목",
            ],
          },
        ]}
        terms={[
          {
            symbol: "t_wait",
            name: "data wait time",
            description:
              "다음 batch가 준비되기를 training process가 기다린 wall-clock 시간이다.",
          },
          {
            symbol: "t_compute",
            name: "device compute time",
            description:
              "Device copy·forward·backward·update를 측정 범위에 맞춰 포함한 시간이다.",
          },
          {
            symbol: "r_wait",
            name: "wait fraction",
            description: "Step 시간 가운데 input path 때문에 쉰 비율이다.",
          },
          {
            symbol: "Q",
            name: "throughput",
            description:
              "측정 구간에 실제로 처리한 sample 수를 전체 step 시간으로 나눈 값이다.",
          },
        ]}
        assumptions={[
          "CUDA 연산은 asynchronous라서 event나 profiler로 측정 경계를 동기화한다.",
          "Warmup step은 빼고 batch·augmentation·hardware 조건을 같게 두어 비교한다.",
          "Sequence task라면 samples/s와 함께 valid tokens/s도 기록한다.",
        ]}
        interpretation="Worker 수를 늘렸는데 r_wait은 그대로이고 host memory만 늘었다면, input 병목은 worker 개수가 아니라 storage·transform·copy 경로에 있을 가능성이 크다."
      />

      <div
        id="docs-pytorch-data"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">
          공식 문서 따라 읽기 · torch.utils.data
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          현재 문서는 map-style·iterable-style dataset, sampler·batch sampler, automatic batching·collation, multi-process loading을 구분한다. 특히 IterableDataset이 worker마다 복제된다는 점과 <code>in_order=False</code>의 재현성·분포 편향 경고는 stream pipeline 설계에 곧바로 영향을 준다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://docs.pytorch.org/docs/stable/data.html"
          target="_blank"
          rel="noreferrer"
        >
          현재 stable API와 주의사항 보기
        </a>
      </div>
    </section>
  );
}
