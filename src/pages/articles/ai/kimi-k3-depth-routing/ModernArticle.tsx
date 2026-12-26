import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KDR_ATTENTION, KDR_EVIDENCE } from "./viz/section-flows.shorts";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import { EvidenceGrid, LessonHeader, TermLesson } from "../kimi-k3-shared";
import { DepthRoutingViz } from "../kimi-k3-viz";
import BlockSourceBoundViz from "./viz/BlockSourceBoundViz";
import {
  ModelArchitectureCaseLocator,
  ModelArchitectureCaseMapReturn,
} from "../shared/ModelArchitectureCaseLocator";

export default function KimiK3DepthRoutingArticle() {
  return <article className="space-y-16">
    <ModelArchitectureCaseLocator current="depth" />
    <section id="overview" className="scroll-mt-20 space-y-6">
      <LessonHeader number="00" eyebrow="표준 residual부터" title="Residual은 이전 층을 보존하는 통로이고, depth attention은 그 통로의 source를 고른다" figure={<DepthRoutingViz />}>보통의 residual에서 layer는 직전 state에 update를 더해 넘길 뿐이다. Attention Residuals는 이 입력 자리를 embedding과 앞선 depth state를 비율대로 읽은 값으로 바꾼다.</LessonHeader>
      <TermLesson name="Standard residual stream" oneLine="직전 representation을 identity path로 보존한 채 현재 sublayer가 만든 update를 더해 가는 depth 전달 경로다." shape="hₗ₊₁ = hₗ + Fₗ(norm(hₗ))" example="Fₗ가 0에 가까우면 다음 층은 hₗ을 거의 그대로 받는다." boundary="Residual은 과거의 모든 layer를 다시 골라 오는 mechanism이 아니고, 직전 state에 쌓인 결과를 넘긴다." />
    </section>
    <section id="depth-attention" className="space-y-6">
      <LessonHeader number="01" eyebrow="Token이 아니라 layer source 선택" title="현재 layer의 pseudo-query가 이전 depth representation의 key를 비교한다" figure={<ShortExplainer spec={KDR_ATTENTION} />}>source마다 key와 value가 하나씩 있다. 현재 layer가 학습해 둔 pseudo-query로 key의 점수를 매기면, 그 점수를 softmax한 weight가 value를 섞는 비율이 된다.</LessonHeader>
      <TermLesson name="Attention Residuals · depth attention" oneLine="현재 layer의 learned query가 embedding과 이전 depth source를 골라 weighted sum한 값을 layer input으로 쓰는, residual을 대신하는 경로다." shape="layer query uₗ ↔ source keys kⱼ → weights aₗⱼ → Σⱼaₗⱼvⱼ" example="Weight [0.5,0.3,0.2]면 세 depth value를 50%·30%·20%로 섞는다." boundary="Weight는 사용 비율일 뿐이며 source의 인간적 의미나 causal 중요도를 저절로 증명하지 않는다." />
      <ExplainedFormula question="왜 depth source score에 softmax를 적용한 뒤 value를 합할까?" idea="source score가 몇 개든 양수이면서 합이 1인 비율로 바꿔 두면, 현재 layer input을 안정된 weighted combination으로 만들 수 있다." formula={String.raw`a_{\ell j}=\operatorname{softmax}_j(u_\ell^\top k_j),\quad x_\ell=\sum_j a_{\ell j}v_j`} annotatedFormula={String.raw`\begin{aligned}s_{\ell j}&=\underbrace{u_\ell^\top k_j}_{\substack{\text{query와 key를}\text{내적해 적합도 계산}}}\\a_{\ell j}&=\underbrace{\frac{e^{s_{\ell j}}}{\sum_r e^{s_{\ell r}}}}_{\substack{\text{score를}\text{합 1로 정규화}}}\\x_\ell&=\underbrace{\sum_j a_{\ell j}v_j}_{\substack{\text{source value를}\text{weight로 합성}}}\end{aligned}`} operations={[{expression:String.raw`u_\ell^\top k_j`,annotation:["현재 layer query와 source key를 내적해","depth source 적합도 계산"]},{expression:String.raw`e^{s_{\ell j}}/\sum_r e^{s_{\ell r}}`,annotation:["모든 score를 exponentiate·정규화해","합이 1인 선택 비율 생성"]},{expression:String.raw`\sum_j a_{\ell j}v_j`,annotation:["source value를 weight로 곱해 더해","현재 layer input 합성"]}]} terms={[{symbol:String.raw`u_\ell`,name:"Layer pseudo-query",description:"Layer ℓ가 어떤 depth source를 읽을지 정하는 learned vector다."},{symbol:String.raw`k_j,v_j`,name:"Depth key and value",description:"Source j를 고르는 주소와 실제로 전달할 representation이다."},{symbol:String.raw`a_{\ell j}`,name:"Depth attention weight",description:"현재 layer가 source j를 쓰는 정규화된 비율이다."}]} assumptions={["Token position별 계산은 표기에서 생략했다.","Source key/value는 같은 hidden width에 맞춰져 있다."]} interpretation="[0.5,0.3,0.2]는 세 source를 다 쓰되 첫 source를 가장 크게 반영한다는 뜻이다. Token attention에서 과거 token에 주는 weight와는 다른 것이다." />
    </section>
    <section id="block-bound" className="space-y-6">
      <LessonHeader number="02" eyebrow="93개 source를 모두 들고 있지 않기" title="Block AttnRes는 최대 12층의 결과를 한 source로 묶는다" figure={<BlockSourceBoundViz />}>Full 방식에서는 source state가 layer 수에 비례해 늘어난다. 그래서 K3는 93 main layer를 8개 block으로 묶은 뒤 block output과 embedding만 장기 source로 남긴다.</LessonHeader>
      <TermLesson name="Block AttnRes state bound" oneLine="Layer마다의 depth source를 block 단위 representation으로 묶어, 오래 두는 source state가 layer 수 L이 아닌 block 수 N에 비례하게 만드는 구현이다." shape="93 layers ÷ max 12 layers/block → 8 block sources + embedding" example="Hidden width가 d라면 Full source는 약 93d, block 단위 장기 source는 약 9d 규모다." boundary="source state의 비례 관계를 견준 것이지 model 전체 memory가 93/9로 줄었다는 뜻은 아니며, block 안의 개별 layer를 고를 자유도 줄어든다." />
      <ExplainedFormula question="왜 93층을 12층 block으로 묶으면 8개 block source가 될까?" idea="마지막 block은 12층을 다 못 채워도 필요하니 floor가 아닌 ceiling을 쓰고, 여기에 embedding source 하나를 더한다." formula={String.raw`N=\left\lceil L/B\right\rceil,\quad M_{\rm source}\propto(N+1)d`} annotatedFormula={String.raw`\begin{aligned}N&=\underbrace{\left\lceil\frac{93}{12}\right\rceil}_{\substack{\text{남은 층도 세도록}\text{올림}}}=8\\S_{\rm block}&=\underbrace{N}_{\text{block source}}=8\\S_{\rm total}&=\underbrace{S_{\rm block}+1}_{\text{embedding 추가}}=9\\M_{\rm source}&\propto\underbrace{S_{\rm total}d}_{\text{source state 차수}}=9d\end{aligned}`} operations={[{expression:String.raw`\lceil93/12\rceil`,annotation:["layer 수를 block capacity로 나누고 올림해","partial 마지막 block 포함"]},{expression:String.raw`N+1`,annotation:["block source에 embedding을 더해","long-lived source 수 계산"]},{expression:String.raw`S\times d`,annotation:["source 개수에 hidden width를 곱해","source-state 크기의 차수 계산"]}]} terms={[{symbol:String.raw`L`,name:"Main-layer count",description:"Block으로 묶을 전체 layer 수다."},{symbol:String.raw`B`,name:"Maximum block depth",description:"Source 하나로 합칠 최대 layer 수다."},{symbol:String.raw`d`,name:"Hidden width",description:"각 source representation의 coordinate 수다."}]} assumptions={["Key/value projection과 optimizer·activation memory는 비교에서 뺐다.","마지막 partial block도 source 하나를 만든다."]} interpretation="93d 대 9d는 depth-source storage의 차수를 견준 값이다. Total parameter·KV cache·MoE state까지 같은 비율로 줄지는 않는다." />
    </section>
    <section id="evidence" className="space-y-6">
      <LessonHeader number="03" eyebrow="선택 자유도와 비용 경계" title="더 많은 source를 고르는 표현력과 source state 비용을 함께 기록한다" figure={<ShortExplainer spec={KDR_EVIDENCE} />}>Full AttnRes는 세밀하게 고를 수 있는 만큼 state와 통신이 크다. Block 방식은 비용을 묶어 두는 대신 block 안의 layer를 따로 고르는 자유를 내놓는다.</LessonHeader>
      <div id="paper-attention-residuals" className="scroll-mt-24"><CitationBlock source="Attention Residuals" citeKey={1} href="https://arxiv.org/abs/2603.15031"><EvidenceGrid problem="깊은 network에서 residual이 직전 누적 state에만 의존하는 depth bottleneck" contribution="Layer pseudo-query와 Full·Block depth attention 경로" assumptions="논문의 architecture·scale·block 설계·training 조건" scope="방법 식·복잡도·보고된 실험 범위" notClaim="Attention weight가 semantic causality를 증명하거나 모든 깊이에서 같은 이득을 낸다는 주장" /></CitationBlock></div>
      <ConceptLadderViz title="Depth routing 학습 순서" description="표준 residual에서 출발해 source selection과 block bound를 쌓는다." steps={[{label:"Residual",detail:"직전 state를 보존하는 통로를 확인한다."},{label:"Source",detail:"이전 depth representation에 key/value를 붙인다."},{label:"Select",detail:"Pseudo-query로 source를 가중합한다."},{label:"Bound",detail:"Block으로 long-lived source 수를 제한한다."}]} />
      <ContentBoundary article="kimi-k3-depth-routing" />
    </section>
    <ModelArchitectureCaseMapReturn current="depth" />
  </article>;
}
