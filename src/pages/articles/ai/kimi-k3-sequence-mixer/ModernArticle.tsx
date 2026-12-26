import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { KSM_HYBRID } from "./viz/hybrid.shorts";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ConceptLadderViz from "@/components/viz/ConceptLadderViz";
import { EvidenceGrid, LessonHeader, TermLesson } from "../kimi-k3-shared";
import { SequenceMixerViz } from "../kimi-k3-viz";
import {
  ModelArchitectureCaseLocator,
  ModelArchitectureCaseMapReturn,
} from "../shared/ModelArchitectureCaseLocator";
import CumulativeRetentionViz from "./viz/CumulativeRetentionViz";
import DeltaWriteViz from "./viz/DeltaWriteViz";
import UpdateOrderViz from "./viz/UpdateOrderViz";

export default function KimiK3SequenceMixerArticle() {
  return <article className="space-y-16">
    <ModelArchitectureCaseLocator current="sequence" />
    <section id="overview" className="scroll-mt-20 space-y-6"><LessonHeader number="00" eyebrow="과거를 보관하는 두 방식" title="KDA state는 token 목록이 아니라 계속 수정되는 key–value 기억이다" figure={<SequenceMixerViz />}>Attention은 과거 K/V를 token마다 쌓아 두지만, KDA는 과거에 본 key–value 짝을 고정 크기 matrix <code>Sₜ</code>에 눌러 담고 새 token이 올 때마다 그 안을 고친다.</LessonHeader>
      <TermLesson name="KDA channelwise delta state" oneLine="과거의 key–value 짝을 고정 state에 요약해 두고, 현재 key에서 예측이 빗나간 만큼만 고쳐 쓰는 recurrent memory다." shape="retain old state → erase old association → write new value → query read" example="S=2는 key 1에서 value 2를 예측하는데 새 value가 4로 들어오면, 차이 2의 일부만 write한다." boundary="State는 sequence가 길어져도 늘지 않지만, 그 대신 서로 다른 과거가 같은 coordinate에서 부딪칠 수 있다." />
      <DeltaWriteViz />
      <ExplainedFormula question="왜 새 value vₜ를 그대로 더하지 않고 Sₜ₋₁kₜ와의 차이를 곱할까?" idea="같은 key에 이미 저장된 예측을 먼저 읽어 보고 빗나간 만큼만 고쳐야, 같은 write를 되풀이해도 값이 끝없이 쌓이지 않는다." formula={String.raw`S_t=\alpha_tS_{t-1}+\beta_t(v_t-S_{t-1}k_t)k_t^\top,\quad y_t=S_tq_t`} annotatedFormula={String.raw`\begin{aligned}\widetilde S&=\underbrace{\alpha_tS_{t-1}}_{\text{과거 기억을 일부 유지}}\\e_t&=\underbrace{v_t-S_{t-1}k_t}_{\substack{\text{현재 key에서의}\text{예측 오차 계산}}}\\S_t&=\underbrace{\widetilde S+\beta_te_tk_t^\top}_{\substack{\text{오차 방향만 골라}\text{state를 수정}}}\\y_t&=\underbrace{S_tq_t}_{\text{현재 query로 기억 읽기}}\end{aligned}`} operations={[{expression:String.raw`\alpha_tS_{t-1}`,annotation:["이전 state에 retention을 곱해","이번 step까지 남길 기억 계산"]},{expression:String.raw`v_t-S_{t-1}k_t`,annotation:["새 value에서 기존 예측을 빼","같은 key의 correction만 계산"]},{expression:String.raw`\beta_te_tk_t^\top`,annotation:["오차를 key 방향 outer product로 써","관련 state coordinate만 수정"]},{expression:String.raw`S_tq_t`,annotation:["현재 query 방향으로 state를 투영해","이번 token output 생성"]}]} terms={[{symbol:String.raw`S_t`,name:"Fast-weight state",description:"Sequence를 처리하는 동안 갱신되는 고정 크기 association memory다."},{symbol:String.raw`\alpha_t`,name:"Retention gate",description:"과거 state를 남기는 channel별 비율이다."},{symbol:String.raw`\beta_t`,name:"Write gate",description:"예측 오차를 얼마나 반영할지 정한다."},{symbol:String.raw`k_t,q_t,v_t`,name:"Address·read·content",description:"쓸 주소, 읽을 방향, 새로 저장할 내용이다."}]} assumptions={["설명을 위해 head·channel index를 생략했다.","실제 KDA는 vector·matrix를 다루고 kernel용 chunk formulation을 쓴다."]} interpretation="S_prev=2, α=.5, β=.25, k=1, v=4면 남긴 값 1에 correction .5를 더해 1.5가 된다. 단순식에서 지우는 항을 어디에 두느냐에 따라 논문 구현의 erase parameterization과 수치가 달라질 수 있으니 식 version을 함께 고정해야 한다." />
    </section>
    <section id="decay" className="space-y-6"><LessonHeader number="01" eyebrow="기억을 남기는 비율" title="Decay 하한은 장기 기억 보장이 아니라 한 step 수치 범위다" figure={<CumulativeRetentionViz />}>Logit을 범위 안에 가둔 뒤 exponentiate하면 retention이 0과 1 사이에 놓인다. 그렇게 한 번에 확 지워지는 일은 막아도, 여러 번 곱하면 값은 여전히 작아질 수 있다.</LessonHeader>
      <TermLesson name="KDA lower-bounded log decay" oneLine="Channelwise log decay를 gmin과 0 사이에 가둬 한 step retention의 수치 범위를 안정시키는 parameterization이다." shape="gₜ∈[gmin,0] → αₜ=e^{gₜ}∈[e^{gmin},1]" example="α=0.9는 한 step에 90%를 남기지만 100 step 뒤에는 0.9¹⁰⁰≈0.000027만 남는다." boundary="하한은 numerical range를 정할 뿐이고 어떤 semantic fact가 오래 남을지는 보장하지 않는다." />
      <ExplainedFormula question="왜 log decay를 제한한 뒤 exp를 취할까?" idea="다루기 쉬운 log 공간에서 범위를 자른 다음 exponentiate해 곱셈 retention으로 바꾸면, 값이 늘 양수이면서 1을 넘지 않는다." formula={String.raw`g_t\in[g_{\min},0],\quad \alpha_t=e^{g_t},\quad R_T=\prod_{t=1}^{T}\alpha_t`} annotatedFormula={String.raw`\begin{aligned}g_t&=\underbrace{\operatorname{clip}(\widetilde g_t,g_{\min},0)}_{\text{한 step log 범위를 제한}}\\\alpha_t&=\underbrace{e^{g_t}}_{\substack{\text{log 값을 양의}\text{retention으로 변환}}}\\R_T&=\underbrace{\prod_{t=1}^{T}\alpha_t}_{\text{여러 step의 잔존율 누적}}\end{aligned}`} operations={[{expression:String.raw`\operatorname{clip}(\widetilde g_t,g_{\min},0)`,annotation:["raw logit을 허용 구간에 넣어","급격한 one-step decay 제한"]},{expression:String.raw`e^{g_t}`,annotation:["log decay를 exponentiate해","0보다 크고 1 이하인 retention 생성"]},{expression:String.raw`\prod_{t=1}^{T}\alpha_t`,annotation:["각 step 잔존율을 곱해","T step 뒤 memory scale 계산"]}]} terms={[{symbol:String.raw`g_{\min}`,name:"Log-decay floor",description:"한 step decay parameter의 하한이다."},{symbol:String.raw`R_T`,name:"Cumulative retention",description:"T번의 update 뒤 남는 multiplicative scale이다."}]} assumptions={["α를 scalar처럼 적은 예이고 실제로는 channel별 값이다.","추가 write와 normalization은 빼고 retention만 계산한다."]} interpretation="gmin=−5면 한 step에서 α가 e⁻⁵보다 작아지지는 않는다. 다만 반복 곱으로 오래 지난 값이 사라지는 일은 여전히 일어날 수 있다." />
    </section>
    <section id="hybrid" className="space-y-6"><LessonHeader number="02" eyebrow="압축 기억과 직접 조회 조합" title="세 KDA 뒤 Gated MLA를 두어 collision을 global token memory로 보강한다" figure={<ShortExplainer spec={KSM_HYBRID} />}>KDA만 쌓으면 특정 token을 정확히 되찾는 힘이 약해질 수 있다. 그래서 MLA가 압축한 KV cache로 causal token memory를 직접 읽고, output gate가 residual에 보태는 양을 조절한다.</LessonHeader>
      <TermLesson name="KDA–MLA hybrid schedule" oneLine="고정 state를 쓰는 KDA 세 층마다 token memory를 보는 MLA 한 층을 두고, 끝에 global MLA 하나를 더하는 sequence schedule이다." shape="[KDA→KDA→KDA→Gated MLA]×23 → final Gated MLA" example="69 KDA와 24 MLA를 합치면 main layer가 93개다." boundary="3:1은 K3가 공개한 구성이며, 모든 workload에 최적인 비율이라는 뜻은 아니다." />
      <TermLesson name="Gated MLA latent cache" oneLine="K/V 정보를 작은 latent로 저장해 cache 폭을 줄이고, 읽어 낸 output은 sigmoid gate를 거쳐 residual에 보낼 양을 정하는 global attention path다." shape="token → latent c → causal attention o → σ(g)⊙o" example="gate coordinate가 0.15면 그 output coordinate의 15%가 projection 쪽으로 넘어간다." boundary="KV compression과 output gating은 서로 다른 장치이고, gate가 causal mask를 바꾸지는 않는다." />
    </section>
    <section id="position" className="space-y-6"><LessonHeader number="03" eyebrow="NoPE의 정확한 뜻" title="명시적 위치 embedding이 없어도 순서와 미래 차단은 남는다" figure={<UpdateOrderViz />}>KDA는 A→B와 B→A를 다른 순서로 갱신하고, MLA의 causal mask는 미래 key를 가린다. NoPE라고 해서 순서 정보가 0이라는 말은 아니다.</LessonHeader>
      <TermLesson name="NoPE hybrid position signal" oneLine="명시적 positional transform을 두지 않고 causal mask·ordered recurrence·length curriculum에서 순서에 민감한 성질을 얻는 방식이다." shape="No explicit PE ≠ no order · recurrence order + causal mask" example="A 다음 B면 state를 A로 갱신한 뒤 B를 쓰지만, B 다음 A는 거꾸로 된 state 경로를 만든다." boundary="임의의 긴 문맥을 이해한다거나 거리를 정확히 잰다는 것까지 저절로 보장되지는 않아서, 8K→64K→256K→1M training schedule이 따로 필요하다." />
      <div id="paper-kimi-linear" className="scroll-mt-24"><CitationBlock source="Kimi Linear" citeKey={1} href="https://arxiv.org/abs/2510.26692"><EvidenceGrid problem="Softmax attention의 long-context KV·compute와 recurrent state collision" contribution="Channelwise KDA·bounded decay·chunk algorithm과 KDA–MLA hybrid" assumptions="논문의 model scale·kernel·hardware·evaluation 조건" scope="KDA method와 논문이 보고한 KV·throughput·quality 비교" notClaim="K3 전체가 모든 context에서 똑같이 75% KV 감소나 6× throughput을 낸다는 주장" /></CitationBlock></div>
      <ConceptLadderViz title="K3 sequence mixer 조립 순서" description="고정 state를 먼저 이해한 뒤 global token read를 붙인다." steps={[{label:"State",detail:"고정 association memory를 정의한다."},{label:"Delta",detail:"기존 예측이 빗나간 만큼만 고친다."},{label:"Decay",detail:"한 step retention 범위를 제한한다."},{label:"MLA",detail:"주기적으로 token memory를 직접 조회한다."}]} />
      <ContentBoundary article="kimi-k3-sequence-mixer" />
    </section>
    <ModelArchitectureCaseMapReturn current="sequence" />
  </article>;
}
