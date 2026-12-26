import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PTQ_AXES_SHORT } from "./viz/axes.shorts";
import { PTQ_DYNAMIC_SHORT } from "./viz/dynamic.shorts";
import { PTQ_RELEASE_SHORT } from "./viz/release.shorts";
import QuantizationPathLocator, { QuantizationMapReturn } from "../quantization/QuantizationPathLocator";
import { CalibrationPipelineViz } from "../quantization/viz/ModernQuantizationViz";
import PtqGroupScaleViz from "./viz/PtqGroupScaleViz";
import PtqOutlierRangeViz from "./viz/PtqOutlierRangeViz";
import PtqWorstSliceViz from "./viz/PtqWorstSliceViz";

export default function PtqCalibrationArticle() {
  return (
    <div className="space-y-16">
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          학습 없이 scale만 고르는 배포 전 변환
        </h2>
        <CalibrationPipelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Post-training quantization</strong>은 학습이 끝난
            checkpoint를 그대로 둔 채 대표 입력으로 tensor range를 관측해
            quantized artifact를 만드는 절차다.
          </p>
          <p>
            <a href="/cs/ai/quantization">quantizer의 scale·clipping</a>을 먼저
            알아야 하고, 여기서는 scale을 어디까지 함께 쓰며 어떤 표본으로
            검증하는지만 따진다.
          </p>
        </div>
        <p className="font-semibold">먼저 세 가지를 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>PTQ calibration은 optimizer로 원래 checkpoint의 weight를 다시 학습할까?</li>
          <li>4096개 weight를 128개씩 묶으면 독립 scale은 32개일까?</li>
          <li>Calibration set이 실제 traffic의 언어·길이를 놓쳤다면 배포 오차를 잘못 추정할 수 있을까?</li>
        </ol>
        <p>답은 <strong>아니요, 예, 예</strong>다. Checkpoint는 고정한 채 대표 표본을 관측해 scale을 정하고, 변환한 artifact는 실제 workload에서 다시 검증한다.</p>
        <ContentBoundary article="ptq-calibration" />
        <TermBreakdown
          title="Calibration pipeline의 네 역할"
          items={[
            {
              term: "Checkpoint",
              description: "변환하기 전의 float weights와 graph다.",
              example: "모든 candidate가 같은 base revision을 함께 쓴다.",
              boundary: "PTQ에서는 optimizer로 다시 학습하지 않는다.",
            },
            {
              term: "Observer",
              description:
                "Tensor의 min/max·histogram·amax 같은 통계를 모은다.",
              example:
                "Layer 20의 activation range를 calibration input에서 기록한다.",
              boundary: "Observer 출력이 곧 task quality는 아니다.",
            },
            {
              term: "Calibration set",
              description: "Scale을 정하는 데 쓰는 대표 입력이다.",
              example: "언어·길이·modality별 traffic slice를 담는다.",
              boundary: "최종 test를 다시 쓰면 선택에 정보가 새어 든다.",
            },
            {
              term: "Converted artifact",
              description:
                "Scale·packing·변환한 operator까지 담긴 실행 단위다.",
              example: "지원하지 않는 op의 fallback 목록도 receipt에 남긴다.",
              boundary: "Fake observer graph와 실제로 배포하는 binary는 다르다.",
            },
          ]}
        />
        <QuantizationPathLocator current="ptq-calibration" />
      </section>
      <section id="quantization-axes" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          언제 바꾸나, 무엇을 바꾸나
        </h2>
        <ShortExplainer spec={PTQ_AXES_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>PTQ(post-training quantization)</strong>가 학습이 끝난
            checkpoint를 그대로 둔 채 calibration만으로 scale을 정한다면,{" "}
            <strong>QAT(quantization-aware training)</strong>는 forward에
            fake quantization을 넣고 optimizer가 오차를 직접 보면서 weight를
            다시 학습하게 한다. 둘은 quantization error를 학습이 끝난 뒤에
            다루느냐 학습 도중에 다루느냐에서 갈린다.
          </p>
          <p>
            같은 quantizer를 어느 tensor에 거느냐는 또 다른 축이다.{" "}
            <strong>Weight quantization</strong>은 학습이 끝나 값이 굳은
            weight tensor만 낮은 정밀도로 바꾸지만,{" "}
            <strong>activation quantization</strong>은 forward 때마다 새로
            계산되는 activation tensor까지 바꾼다. Activation은 입력에 따라
            range가 흔들려서 weight보다 다루기 까다롭다.
          </p>
          <p>
            Weight만 4bit로 저장하고 activation은 그대로 두는 것을{" "}
            <Link to="/cs/ai/weight-only-quantization#overview">
              weight-only quantization
            </Link>
            이라 부르고, 둘 다 8bit로 낮추면 W8A8이라고 적는다. 여기서 말하는
            calibration pipeline은 weight와 activation 어느 쪽에도 쓸 수 있다.
          </p>
        </div>
      </section>
      <section id="scale-granularity" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          Scale을 함께 쓰는 범위: error·metadata·kernel layout
        </h2>
        <PtqGroupScaleViz />
        <ExplainedFormula
          question="4096 weights를 group 128로 나누면 scale metadata는 왜 늘어날까?"
          idea={
            <p>
              group마다 scale과 zero-point를 따로 저장하니, group 수를 먼저
              구한 다음 group 하나의 metadata byte를 곱한다.
            </p>
          }
          formula={String.raw`G=\lceil N/n_g\rceil,\quad M_{\rm meta}=G(b_s+b_z)`}
          annotatedFormula={String.raw`\begin{aligned}G&=\underbrace{\left\lceil N/n_g\right\rceil}_{\text{scale group 수}}\\M_s&=\underbrace{G b_s}_{\text{scale bytes}}\\M_z&=\underbrace{G b_z}_{\text{zero-point bytes}}\\M_{\rm meta}&=\underbrace{M_s+M_z}_{\text{metadata 합계}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\lceil N/n_g\rceil`,
              annotation: ["원소 수를 group 크기로 나눠", "scale 개수 계산"],
            },
            {
              expression: String.raw`G(b_s+b_z)`,
              annotation: [
                "group당 metadata를 합하고",
                "전체 group 수만큼 반복",
              ],
            },
          ]}
          terms={[
            {
              symbol: "N",
              name: "원소 수",
              description: "Quantized tensor의 scalar 개수다.",
            },
            {
              symbol: String.raw`n_g`,
              name: "Group size",
              description: "Scale 하나를 함께 쓰는 연속 원소 수다.",
            },
            {
              symbol: String.raw`b_s,b_z`,
              name: "Metadata bytes",
              description: "Scale과 zero-point 하나의 byte 수다.",
            },
          ]}
          assumptions={[
            "Padding·alignment·header를 뺀 raw 계산이다.",
            "Group axis가 target kernel packing과 일치한다.",
            "group을 작게 잡는다고 task quality가 저절로 보장되지는 않는다.",
          ]}
          interpretation="4096/128=32 groups이고 scale 2 byte·zero-point 1 byte라면 raw metadata는 96 byte다."
        />
      </section>
      <section id="dynamic-static-outliers" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          scale은 배포 전에 정할까, 실행 때 정할까
        </h2>
        <ShortExplainer spec={PTQ_DYNAMIC_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Activation quantization은 scale을 정하는 시점에서 둘로 갈린다.{" "}
            <strong>Static quantization</strong>은 배포 전에{" "}
            <strong>calibration dataset</strong>을 흘려 관측한 range로 scale을
            고정하고, <strong>dynamic quantization</strong>은 forward 때마다
            그 순간의 min/max를 보고 scale을 바로 계산한다.
          </p>
          <p>
            앞에서 말한 calibration set이 바로 static quantization이 쓰는
            calibration dataset이다. Dynamic quantization은 이 표본을 두지 않는
            대신 호출할 때마다 관측 비용을 낸다.
          </p>
        </div>
        <PtqOutlierRangeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            곤란해지는 것은 calibration dataset이 정한 range 안에{" "}
            <strong>outlier activation</strong>이 끼어 있을 때다. 한 channel의
            값이 나머지보다 훨씬 크면 그 channel이 tensor 전체의 min/max를
            정해 버려서, 나머지 channel의 rounding error가 커진다.
          </p>
          <p>
            <strong>Outlier handling</strong>은 이 난이도를 다른 곳으로 옮기는
            방법들을 말한다. SmoothQuant는 activation과 weight 사이에 동등한
            channel scaling을 넣어 난이도를 activation에서 weight로 옮기고
            (식과 코드는{" "}
            <Link to="/cs/ai/smoothquant-activation-smoothing">SmoothQuant</Link>
            에서 다룬다), AWQ는 channel마다 활성화 크기에
            비례한 scale을 따로 두어 salient weight를 지킨다.
          </p>
        </div>
        <div id="paper-awq" className="scroll-mt-24">
          <CitationBlock
            source="AWQ"
            citeKey={1}
            href="https://arxiv.org/abs/2306.00978"
          >
            <strong>문제:</strong> Weight-only PTQ에서 몇 % salient weight를
            잘못 다루면 품질이 크게 떨어진다. <strong>기여:</strong> Activation
            크기를 기준으로 channel마다 다른 scale을 주어 salient weight를
            지키는 channel-wise scaling. <strong>전제:</strong> 논문의
            model·calibration·kernel 조건. <strong>근거 범위:</strong> AWQ
            변환과 실험. <strong>과장 금지:</strong> 모든 model·bit width에서
            같은 품질과 속도가 보장되지는 않는다.
          </CitationBlock>
        </div>
      </section>
      <section id="coverage" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          평균 대신 layer와 slice의 최악 포화를 찾기
        </h2>
        <PtqWorstSliceViz />
        <ExplainedFormula
          question="Calibration range가 실제 입력을 덮는지는 어떻게 잴까?"
          idea={
            <p>
              Validation input에서 range를 벗어난 element를 indicator로 표시해 layer와 slice별 비율을 구하고, 그중 최대값을 남긴다.
            </p>
          }
          formula={String.raw`I_i^{\ell,c}=\mathbf1[x_i\notin R_\ell],\quad \rho_{\ell,c}=N_{\ell,c}^{-1}\sum_i I_i^{\ell,c},\quad \rho_{\rm worst}=\max_{\ell,c}\rho_{\ell,c}`}
          annotatedFormula={String.raw`\begin{aligned}I_i^{\ell,c}&=\underbrace{\mathbf1[x_i\notin R_\ell]}_{\text{range 밖이면 1}}\\C_{\ell,c}&=\underbrace{\sum_i I_i^{\ell,c}}_{\text{포화 개수}}\\\rho_{\ell,c}&=\underbrace{C_{\ell,c}/N_{\ell,c}}_{\text{slice 크기로 정규화}}\\\rho_{\rm worst}&=\underbrace{\max_{\ell,c}\rho_{\ell,c}}_{\text{최악 layer·slice}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\mathbf1[x_i\notin R_\ell]`,
              annotation: ["range 밖인지 판정해", "포화 사건을 0/1로 기록"],
            },
            {
              expression: String.raw`\sum_i I_i/N`,
              annotation: [
                "포화 사건을 세고",
                "서로 다른 크기를 비율로 정규화",
              ],
            },
            {
              expression: String.raw`\max_{\ell,c}\rho_{\ell,c}`,
              annotation: [
                "모든 layer·slice를 비교해",
                "가장 취약한 구간 선택",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`\ell`,
              name: "Layer",
              description: "Range를 따로 기록한 operator 위치다.",
            },
            {
              symbol: "c",
              name: "Traffic slice",
              description: "언어·길이·modality 같은 배포 구간이다.",
            },
            {
              symbol: String.raw`R_\ell`,
              name: "Representable range",
              description: "현재 layer scale이 복원할 수 있는 구간이다.",
            },
          ]}
          assumptions={[
            "Calibration과 validation은 따로 둔다.",
            "NaN·fallback은 saturation과 따로 센다.",
            "saturation이 낮다고 task quality가 보장되지는 않는다.",
          ]}
          interpretation="여기서 0.01%는 글 앞쪽 calibration 흐름 그림에 나온 영어·짧은 입력 slice 값이 아니라 validation 원소 전체의 saturation 비율이다. 전체가 0.01%여도 긴 한국어 slice의 layer 20이 4%라면, 그 표본을 보강하는 방법과 higher precision bypass를 같은 validation에서 비교한다."
        />
      </section>
      <section id="release" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          Scale을 고른 것과 artifact를 내보내는 것은 다른 일
        </h2>
        <ShortExplainer spec={PTQ_RELEASE_SHORT} />
        <div id="paper-smoothquant" className="scroll-mt-24">
          <CitationBlock
            source="SmoothQuant"
            citeKey={2}
            href="https://proceedings.mlr.press/v202/xiao23c.html"
          >
            <strong>문제:</strong> LLM activation outlier가 W8A8 PTQ를 어렵게
            만든다. <strong>기여:</strong> 동등한 channel scaling으로 난이도를
            activation에서 weight로 옮긴다. <strong>전제:</strong> 논문의
            model·calibration·INT8 kernel 조건. <strong>근거 범위:</strong>{" "}
            SmoothQuant 변환과 실험. <strong>과장 금지:</strong> 모든 model·bit
            width에서 같은 품질과 속도가 보장되지는 않는다.
          </CitationBlock>
        </div>
      </section>
      <QuantizationMapReturn current="ptq-calibration" />
    </div>
  );
}
