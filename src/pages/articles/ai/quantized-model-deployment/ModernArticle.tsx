import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import QuantizationPathLocator, { QuantizationMapReturn } from "../quantization/QuantizationPathLocator";
import { QuantizedDeploymentViz } from "../quantization/viz/ModernQuantizationViz";
import PartialSpeedupViz from "./viz/PartialSpeedupViz";
import ResidentLedgerViz from "./viz/ResidentLedgerViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { WEIGHT_BUDGET } from "./viz/weight-budget.shorts";

export default function QuantizedModelDeploymentArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          27B라는 parameter 수는 GPU에서 몇 byte가 될까
        </h2>
        <QuantizedDeploymentViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            Model 크기를 볼 때 첫 직관은{" "}
            <strong>parameter count × parameter당 byte</strong>이다. 27B를 BF16으로 담으면 약 54 GB라서 48 GB 카드 한 장에는 raw weights조차 들어가지 않는다. 숫자 하나에 1byte를 쓰는 FP8로 바꾸면 약 27 GB에서 출발하지만, 그 위에 mixed-dtype tensor·scale metadata·KV·workspace를 더 얹어야 한다.
          </p>
          <p>
            정확한 checkpoint 계산은{" "}
            <a href="/cs/ai/model-vram-budgeting">모델 VRAM 계산</a>, hybrid
            KV·recurrent state는{" "}
            <a href="/cs/ai/qwen36-hybrid-runtime">Qwen 하이브리드 런타임</a>에서 더 깊게 다룬다. 여기서는 quantized artifact를 release하는 공통 절차를 세우는 데 집중한다.
          </p>
        </div>
        <p className="font-semibold">읽기 전에 세 가지를 먼저 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>27B parameter를 모두 BF16으로 저장하면 raw weight만 약 54GB일까?</li>
          <li>같은 27B를 FP8로 저장하면 전체 실행 VRAM도 정확히 27GB일까?</li>
          <li>Checkpoint가 GPU에 들어갔는데도 KV·workspace 때문에 실제 요청 실행이 실패할 수 있을까?</li>
        </ol>
        <p>답은 <strong>예, 아니요, 예</strong>다. Parameter payload는 바닥값일 뿐이어서 mixed dtype·scale metadata·요청 상태·실행 중 peak를 차례로 더해 봐야 한다.</p>
        <QuantizationPathLocator current="deployment" />
        <ContentBoundary article="quantized-model-deployment" />
        <TermBreakdown
          title="VRAM을 서로 다른 성장축으로 분리"
          items={[
            {
              term: "Weight payload",
              description:
                "Request가 없어도 GPU에 상주하는 checkpoint tensors다.",
              example: "BF16이면 27B×2 byte≈54 GB가 바닥이다.",
              boundary:
                "Optimizer state까지 필요한 training과 inference는 구분해야 한다.",
            },
            {
              term: "Quantization metadata",
              description: "Scale·zero-point·block header·alignment를 말한다.",
              example: "Group size가 작아지면 scale 수가 늘어날 수 있다.",
              boundary: "Nominal bit width만으로 계산하면 빠지기 쉽다.",
            },
            {
              term: "Request state",
              description:
                "Context·batch·concurrency에 따라 생기는 KV·recurrent state다.",
              example: "Full attention KV는 token 수에 비례한다.",
              boundary: "Weight가 FP8이라고 KV까지 FP8인 것은 아니다.",
            },
            {
              term: "Runtime overhead",
              description: (
                <>
                  Activation·workspace·allocator reserve·
                  <Link to="/cs/ai/cuda-graph-capture">CUDA graph</Link>가 여기에 든다.
                </>
              ),
              example: "Engine이 뜬 뒤 peak를 실제로 재야 한다.",
              boundary: "Checkpoint file 크기만 봐서는 알 수 없다.",
            },
          ]}
        />
      </section>
      <section id="weight-budget" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Parameter 수는 weight 바닥값의 첫 항일 뿐
        </h2>
        <ShortExplainer spec={WEIGHT_BUDGET} />
        <ExplainedFormula
          question="27B model의 raw weights는 BF16·FP8·INT4에서 대략 몇 GB일까?"
          idea={
            <p>
              Parameter 수에 element 하나의 bit를 곱한 뒤 8로 나누면 byte가 된다. Scale과 mixed dtype 예외는 별도 항으로 뒤에 더한다.
            </p>
          }
          formula={String.raw`M_{W,\rm raw}=P\,b/8,\quad M_W=\sum_d P_d b_d/8+M_{\rm meta}`}
          annotatedFormula={String.raw`\begin{aligned}B_d&=\underbrace{P_d b_d}_{\text{dtype별 total bits}}\\R_d&=\underbrace{B_d/8}_{\text{bits를 bytes로}}\\M_{\rm raw}&=\underbrace{\sum_d R_d}_{\text{dtype payload 합산}}\\M_W&=\underbrace{M_{\rm raw}+M_{\rm meta}}_{\text{metadata 추가}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`P b`,
              annotation: [
                "parameter 개수마다 bit 폭을 적용해",
                "전체 bit 수 계산",
              ],
            },
            {
              expression: String.raw`P b/8`,
              annotation: ["8 bit가 1 byte이므로", "raw byte payload로 변환"],
            },
            {
              expression: String.raw`\sum_d P_d b_d/8`,
              annotation: [
                "dtype별 tensor payload를 계산한 뒤",
                "mixed checkpoint 전체를 합산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "P",
              name: "Parameter count",
              description: "Checkpoint tensor 원소를 모두 더한 수다.",
            },
            {
              symbol: "b",
              name: "Bits per element",
              description:
                "BF16=16, FP8=8, packed INT4=4처럼 겉으로 내세우는 bit 폭이다.",
            },
            {
              symbol: "d",
              name: "Dtype class",
              description: "FP8 tensor, BF16 예외처럼 dtype이 같은 tensor 묶음이다.",
            },
            {
              symbol: String.raw`M_{\rm meta}`,
              name: "Quantization metadata",
              description: "Scale·zero-point·packing에 드는 추가분이다.",
            },
          ]}
          assumptions={[
            "Decimal GB로 감을 잡는 계산이며, GiB는 2^30으로 다시 나눈다.",
            "Tied/shared weights는 checkpoint tensor ledger에서 확인한다.",
            "Runtime dequant buffer와 workspace는 이 항에 들어가지 않는다.",
          ]}
          interpretation="27B의 raw weight 바닥값은 BF16 약 54 GB, FP8 약 27 GB, packed INT4 약 13.5 GB다. 실제 artifact는 tensor dtype histogram으로 다시 계산해야 한다."
        />
      </section>
      <section id="resident-ledger" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Weights와 context에 따라 커지는 state는 따로 더한다
        </h2>
        <ResidentLedgerViz />
        <ExplainedFormula
          question="Weight-only quantization을 해도 peak VRAM이 4분의 1이 되지 않는 까닭은 무엇일까?"
          idea={
            <p>
              줄어든 weight 항 위에 scale metadata와 activation, KV·recurrent state, workspace, headroom이 다시 얹힌다.
            </p>
          }
          formula={String.raw`M_{\rm peak}=M_{W,q}+M_{\rm meta}+M_{\rm act}+M_{\rm request}+M_{\rm workspace}+M_{\rm headroom}`}
          annotatedFormula={String.raw`\begin{aligned}M_{\rm peak}=&\underbrace{M_{W,q}+M_{\rm meta}}_{\text{artifact가 고정하는 resident model}}\\&+\underbrace{M_{\rm act}+M_{\rm request}}_{\substack{\text{batch·context·concurrency가 만드는}\\\text{activation·KV·recurrent state}}}\\&+\underbrace{M_{\rm workspace}+M_{\rm headroom}}_{\text{kernel·allocator 실행 여유}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}M_{\rm peak}=\underbrace{M_{W,q}+M_{\rm meta}}_{\substack{\text{artifact가 고정하는}\\[2pt]\text{resident model}}}\\[9pt]{}+\underbrace{M_{\rm act}+M_{\rm request}}_{\substack{\text{batch·context·concurrency가}\\[2pt]\text{만드는}\\[2pt]\text{activation·KV·recurrent state}}}\\[9pt]{}+\underbrace{M_{\rm workspace}+M_{\rm headroom}}_{\text{kernel·allocator 실행 여유}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`M_{W,q}+M_{\rm meta}`,
              annotation: [
                "low-bit weights와 필수 metadata를 더해",
                "model resident floor 계산",
              ],
            },
            {
              expression: String.raw`M_{\rm act}+M_{\rm request}`,
              annotation: [
                "실행 중 tensor와 request state를 더해",
                "workload-dependent memory 계산",
              ],
            },
            {
              expression: String.raw`M_{\rm workspace}+M_{\rm headroom}`,
              annotation: [
                "kernel scratch와 안전 여유를 포함해",
                "실제 admission 예산 완성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`M_{W,q}`,
              name: "Quantized weights",
              description: "Packed 형태로 담은 weight tensors다.",
            },
            {
              symbol: String.raw`M_{\rm request}`,
              name: "Request state",
              description: "Attention KV와 recurrent state 따위다.",
            },
            {
              symbol: String.raw`M_{\rm workspace}`,
              name: "Workspace",
              description:
                "Kernel scratch·temporary buffer·CUDA graph reserve를 말한다.",
            },
            {
              symbol: String.raw`M_{\rm headroom}`,
              name: "Headroom",
              description: "Fragmentation과 runtime 변동에 대비한 여유분이다.",
            },
          ]}
          assumptions={[
            "Batch·context·concurrency를 같게 두고 비교한다.",
            "Offload가 있으면 host와 device의 resident, 그리고 transfer를 나눠 센다.",
            "Startup 뒤에 실제로 잰 peak로 계산을 바로잡는다.",
          ]}
          interpretation="(가정) 앞 절의 27B가 아니라 BF16 weight가 약 14 GB인 더 작은 설명용 model을 두고 계산한다. Weights가 14→3.5 GB로 줄어도 metadata .3, activation+state 7, workspace+headroom 3 GB가 더해지니 peak는 24→13.8 GB에 그친다."
        />
      </section>
      <section id="runtime-release" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          압축률과 request speedup은 따로 판정한다
        </h2>
        <PartialSpeedupViz />
        <ExplainedFormula
          question="Low-bit kernel이 2배 빠른데 전체는 왜 2배보다 느릴까?"
          idea={
            <p>
              빨라지는 것은 baseline 가운데 실제로 교체된 구간 p뿐이고, sampling·communication·fallback에 드는 시간은 그대로 남기 때문이다.
            </p>
          }
          formula={String.raw`S_{\rm e2e}\le[(1-p)+p/S_q]^{-1}`}
          annotatedFormula={String.raw`\begin{aligned}T_{\rm keep}&=\underbrace{1-p}_{\text{그대로 남은 시간}}\\T_{\rm fast}&=\underbrace{p/S_q}_{\text{가속 뒤 대상 시간}}\\T_{\rm new}&=\underbrace{T_{\rm keep}+T_{\rm fast}}_{\text{새 total time}}\\S_{\rm e2e}&\le\underbrace{1/T_{\rm new}}_{\text{time의 역수}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`1-p`,
              annotation: ["가속되지 않은 baseline 비율을", "그대로 남김"],
            },
            {
              expression: String.raw`p/S_q`,
              annotation: [
                "가속 대상 시간만 speedup으로 나눠",
                "개선 뒤 시간 계산",
              ],
            },
            {
              expression: String.raw`[(1-p)+p/S_q]^{-1}`,
              annotation: [
                "개선 뒤 전체 시간을 합하고 역수로 바꿔",
                "end-to-end speedup 상한 계산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "p",
              name: "Accelerated fraction",
              description:
                "Baseline 시간 가운데 실제로 low-bit kernel로 대체된 비율이다.",
            },
            {
              symbol: String.raw`S_q`,
              name: "Kernel speedup",
              description: "같은 shape의 대상 operator가 몇 배 빨라지는지다.",
            },
            {
              symbol: String.raw`S_{\rm e2e}`,
              name: "Request speedup",
              description: "전체 요청 latency가 최대 몇 배 나아지는지다.",
            },
          ]}
          assumptions={[
            "Output workload와 quality 조건이 같다고 둔다.",
            "Overlap과 batch topology의 변화는 단순하게 처리한다.",
            "Fallback·dequant 비용은 p와 measured trace에 반영한다.",
          ]}
          interpretation="p=.6, Sq=2이면 1/(.4+.3)=1.43배다. File size가 4배 줄었다는 말과 latency가 4배 좋아졌다는 말은 전혀 다른 주장이다."
        />
        <div id="paper-transformer-engine-fp8" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA Transformer Engine · FP8 and FP4"
            citeKey={1}
            href="https://docs.nvidia.com/deeplearning/transformer-engine/user-guide/examples/fp8_primer.html"
          >
            <strong>문제:</strong> Transformer의 low-precision 실행에서
            format·scale·hardware recipe를 연결함. <strong>기여:</strong>{" "}
            FP8·MXFP8·NVFP4 scaling granularity와 지원 조건을 문서화.{" "}
            <strong>전제:</strong> Transformer Engine 2.16과 대상 GPU.{" "}
            <strong>근거 범위:</strong> 지원 recipe·format·shape.{" "}
            <strong>과장 금지:</strong> Model 이름표에 적혀 있다고 모든 operator가 해당 kernel을 쓴다는 뜻은 아니다.
          </CitationBlock>
        </div>
      </section>
      <QuantizationMapReturn current="deployment" />
    </div>
  );
}
