import ShortExplainer from "@/components/viz/ShortExplainer";
import { VT_PATCH } from "./viz/section-flows.shorts";
import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import ConvPatchProjectionViz from "./viz/ConvPatchProjectionViz";
import PositionResizeViz from "./viz/PositionResizeViz";

export default function PatchEmbedding({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="patch-embedding" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">Patch sequence</h2>
      <ShortExplainer spec={VT_PATCH} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          앞의 전체 경로에서 첫 두 단계를 확대한다. 높이 H, 너비 W, channel C인 image를 겹치지 않는 P×P patch로 나누면 patch마다 숫자가 P²C개 생긴다. 같은 projection이 이 값을 길이 D인 token으로 바꾸고, image 전체를 읽을
          <code>[CLS]</code> token을 맨 앞에 더한다.
        </p>
      </div>
      <ExplainedFormula
        question="한 장의 image는 몇 개의 token이 되고 각 token은 어떤 shape를 가질까?"
        idea={<>Patch 한 변 P가 spatial sampling 간격을 정한다. patch마다 펼친 vector에 shared projection 하나를 적용하고 position vector를 더하면 Transformer input이 된다.</>}
        formula={String.raw`\begin{aligned}
N&=\frac HP\frac WP,\qquad x_p^{(i)}\in\mathbb R^{P^2C},\\
e_i&=x_p^{(i)}E+p_i,\qquad E\in\mathbb R^{P^2C\times D},\\
Z_0&=[e_{\mathrm{cls}};e_1;\ldots;e_N]\in\mathbb R^{(N+1)\times D}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
N&=\underbrace{\frac HP\frac WP}_{\text{patch token 개수}},\qquad x_p^{(i)}\in\underbrace{\mathbb R^{P^2C}}_{\text{펼친 patch 길이}},\\
e_i&=\underbrace{x_p^{(i)}E}_{\text{D차원 투영}}+\underbrace{p_i}_{\text{grid 위치}},\qquad E\in\mathbb R^{P^2C\times D},\\
Z_0&=\underbrace{[e_{\mathrm{cls}};e_1;\ldots;e_N]}_{\text{[CLS]+patch N개}}\in\mathbb R^{(N+1)\times D}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}N=\underbrace{\frac HP\frac WP}_{\text{patch token 개수}},\\[8pt]x_p^{(i)}\in\underbrace{\mathbb R^{P^2C}}_{\text{펼친 patch 길이}},\\[9pt]e_i=\underbrace{x_p^{(i)}E}_{\text{D차원 투영}}+\underbrace{p_i}_{\text{grid 위치}},\\[8pt]E\in\mathbb R^{P^2C\times D},\\[9pt]Z_0=\underbrace{[e_{\mathrm{cls}};e_1;\ldots;e_N]}_{\text{[CLS]+patch N개}}\\[8pt]\in\mathbb R^{(N+1)\times D}.\end{gathered}`}
        operations={[
          { expression: String.raw`\frac HP\frac WP`, annotation: ["세로·가로를 P 간격으로 잘라", "patch 수 N을 센다", "224×224, P=16이면 14×14=196"] },
          { expression: String.raw`x_p^{(i)}E+p_i`, annotation: ["펼친 P²C 값을 모든 patch가 공유하는", "E로 D차원에 투영한 뒤", "i번째 grid 위치 벡터 p_i를 더한다"] },
          { expression: String.raw`[e_{\mathrm{cls}};e_1;\ldots;e_N]`, annotation: ["[CLS] 하나와 patch token N개를 쌓아", "길이 N+1 sequence를 만든다", "N=196이면 197"] },
        ]}
        terms={[
          { symbol: "H,W,C", name: "image shape", description: "높이·너비·channel 수. batch axis를 뺀 image 한 장의 tensor shape다." },
          { symbol: "P,N", name: "patch size and count", description: "Patch 한 변의 길이와 image에서 나오는 patch token 개수." },
          { symbol: "E", name: "shared patch projection", description: "모든 patch에 똑같이 적용해 P²C 값을 model dimension D로 바꾸는 learned matrix." },
          { symbol: "p_i", name: "position embedding", description: "내용만으로는 구분되지 않는 i번째 patch의 grid 위치를 token에 더하는 vector." },
          { symbol: "Z₀", name: "encoder input sequence", description: "선택적인 class token과 patch token N개를 쌓은 Transformer 입력." },
        ]}
        assumptions={["H와 W는 P로 나누어떨어지며, non-overlapping raster-order patch를 쓴다.", "Batch axis는 생략했고, projection E와 position의 차원은 D로 같다.", "[CLS] token은 선택 사항이며, mean pooling을 쓰는 model은 sequence contract가 다르다."]}
        interpretation="224×224 image에 P=16이면 N=196이고 [CLS]까지 sequence length는 197이다. P를 바꾸면 detail만이 아니라 pretrained projection의 shape와 position grid도 함께 달라진다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          torchvision v0.28.0은 이 sequence를 그대로 만든다. patch token 196개 앞에 batch마다 복제한 class token을 붙이면 두 번째 axis가 197이 되고, encoder를 지난 뒤에는 첫 token만 classification head로 보낸다.
        </p>
      </div>
      <CodeViewButton
        onClick={() =>
          onCodeRef("class-token-concat", codeRefs["class-token-concat"])
        }
      />
      <ConvPatchProjectionViz />
      <ExplainedFormula
        question="Patch를 펼쳐 matrix와 곱하는 구현을 Conv2d 한 층으로 바꿀 수 있는 이유는 무엇일까?"
        idea={<>Kernel size와 stride를 P로 둔 convolution은 P×P 영역을 겹치지 않게 읽는다. kernel D개의 weight를 E의 output column D개와 같은 순서로 놓으면 grid 전체에서 똑같은 dot product가 계산된다.</>}
        formula={String.raw`\begin{aligned}
k_d&=\operatorname{flatten}(K_d),\\
v_{r,s}&=\operatorname{patch}_{P}(x;r,s),\\
y_{r,s,d}&=k_d^\top v_{r,s}+b_d,\\
\operatorname{flatten}(K_d)&=E_{:,d}.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
k_d&=\underbrace{\operatorname{flatten}(K_d)}_{\text{kernel을 벡터로}},\\
v_{r,s}&=\underbrace{\operatorname{patch}_{P}(x;r,s)}_{\text{(r,s) patch를 벡터로}},\\
y_{r,s,d}&=\underbrace{k_d^\top v_{r,s}+b_d}_{\text{patch 하나의 d번째 좌표}},\\
\operatorname{flatten}(K_d)&=\underbrace{E_{:,d}}_{\text{E의 d번째 열과 동일}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}k_d=\underbrace{\operatorname{flatten}(K_d)}_{\text{kernel을 벡터로}},\\[9pt]v_{r,s}=\underbrace{\operatorname{patch}_{P}(x;r,s)}_{\text{(r,s) patch를 벡터로}},\\[9pt]y_{r,s,d}=\underbrace{k_d^\top v_{r,s}+b_d}_{\text{patch 하나의 d번째 좌표}},\\[9pt]\operatorname{flatten}(K_d)=\underbrace{E_{:,d}}_{\substack{\text{E의 d번째}\\[2pt]\text{열과 동일}}}.\end{gathered}`}
        operations={[
          { expression: String.raw`\operatorname{flatten}(K_d)`, annotation: ["d번째 P×P×C conv kernel을", "patch와 같은 순서로 펼친 벡터"] },
          { expression: String.raw`\operatorname{patch}_{P}(x;r,s)`, annotation: ["stride P로 (r,s)칸의 P×P×C 값을", "겹침 없이 읽어 펼친다"] },
          { expression: String.raw`k_d^\top v_{r,s}+b_d`, annotation: ["kernel과 patch의 dot product + bias", "= 펼친 patch × E의 열 d와 같은 값"] },
          { expression: String.raw`E_{:,d}`, annotation: ["conv weight D개를 E의 열 순서대로", "놓으면 두 구현의 출력이 일치한다", "flatten 순서가 다르면 깨진다"] },
        ]}
        terms={[
          { symbol: "K_d", name: "d-th convolution kernel", description: "output token coordinate D개 가운데 d번째 값을 만드는 P×P×C weight." },
          { symbol: "r,s", name: "patch-grid coordinate", description: "Stride P로 움직이는 patch의 세로·가로 index." },
          { symbol: "v_{r,s}", name: "flattened patch", description: "Grid (r,s)의 P×P×C 값을 checkpoint와 같은 순서로 펼친 vector." },
          { symbol: "E_:,d", name: "projection column", description: "펼친 patch vector에서 d번째 embedding coordinate를 만드는 weight." },
        ]}
        assumptions={["Kernel size=stride=P, dilation=1, padding=0인 non-overlapping convolution이다.", "Patch를 펼치는 순서와 kernel을 펼치는 순서가 정확히 같아야 한다.", "Bias를 쓰는지와 tensor layout은 checkpoint schema에 맞춘다."]}
        interpretation="두 구현의 차이는 parameter를 배치하는 방식뿐일 수 있다. 그래서 checkpoint를 변환할 때는 shape가 맞는지만 보지 말고 flatten order와 numerical output parity까지 검사해야 한다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          같은 구현에서 <code>kernel_size</code>와 <code>stride</code>는 모두 16이다.
          <code>Conv2d</code> 출력 <code>[B,768,14,14]</code>를 reshape하면
          <code>[B,768,196]</code>, permute하면 encoder가 읽는 <code>[B,196,768]</code>이 된다.
        </p>
      </div>
      <CodeViewButton
        onClick={() =>
          onCodeRef("conv-as-patch-proj", codeRefs["conv-as-patch-proj"])
        }
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3 id="position-resize" className="scroll-mt-24">해상도를 바꾸면 position grid도 달라진다</h3>
      </div>
      <PositionResizeViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          224px·P=16 checkpoint의 14×14 position grid를 384px 입력의 24×24 grid에 그대로 더할 수는 없다. Class token을 spatial grid에서 떼어 두고 patch position만 2D interpolation한 다음 다시 붙인다. 보간은 기존 위치 신호를 새 좌표로 옮길 뿐, 새 위치 관계를 배우지는 않는다. 어떤 보간법과 fine-tuning 조건을 쓸지는 <Link to="/cs/ai/transfer-learning-practice">checkpoint 인계 실무 글</Link>에서 정한다.
        </p>
      </div>
    </section>
  );
}
