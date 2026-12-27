import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import { ImageTransformViz } from "../data-augmentation/viz/ModernAugmentationViz";
import BoxCornerVisibilityViz from "./viz/BoxCornerVisibilityViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { IMG_PHOTO, IMG_NORM } from "./viz/section-flows.shorts";

export default function ImageAugmentationTransformsArticle() {
  return <div className="space-y-16">
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">오른쪽으로 20px 옮긴 box, 남는 것은 절반</h2>
      <ImageTransformViz/>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">100×80 image에 box <strong>(60,20)–(100,60)</strong>이 있다. Image를 오른쪽으로 20px 옮기면 box도 <strong>(80,20)–(120,60)</strong>으로 따라가야 한다. Canvas와 겹치는 폭이 20px뿐이어서 visible ratio는 20×40÷(40×40)=<strong>0.5</strong>가 된다.</p>
        <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
        <ol>
          <li>Image만 옮기고 box 좌표는 그대로 두어도 될까?</li>
          <li>회전까지 낀 변환에서 원래 box의 대각선 두 점만 옮기면 충분할까?</li>
          <li>Keep threshold가 0.6일 때 visible ratio 0.5인 box를 남길까?</li>
        </ol>
        <p>세 답은 모두 <strong>아니요</strong>다. Image와 annotation은 같은 좌표 변환을 함께 써야 하고, 판정은 네 corner를 옮긴 뒤 clip한 면적으로 한다.</p>
      </div>
      <ContentBoundary article="image-augmentation-transforms"/>
      <TermBreakdown title="Image transform의 네 계약" items={[
      {term:"Affine annotation transform",description:"Image point에 적용한 matrix와 translation을 box corner·mask·keypoint에도 똑같이 적용한다.",example:"오른쪽 12px 이동이면 모든 x coordinate에도 +12."},
      {term:"Visibility rule",description:"Transform·crop·clip을 거쳐 남은 annotation 면적으로 keep·drop·ignore를 가른다.",boundary:"원래 object가 있었다는 이유만으로 거의 보이지 않는 box를 남기지 않는다."},
      {term:"Photometric augmentation",description:"Camera와 조명이 바뀌며 생길 pixel-value 변동 범위를 sampling한다.",boundary:"색 자체가 label signal이면 hue change를 invariance로 둘 수 없다."},
      {term:"Normalization",description:"Random sample을 만드는 일이 아니라, model이 기대하는 고정 channel 좌표로 바꾸는 preprocessing이다."},
      ]}/>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>Rotation·crop·translation은 <strong>어디에 있는가</strong>를 바꾸므로 annotation도 함께 옮긴다. 반면 brightness·contrast·hue·noise는 같은 pixel 위치의 값만 바꾸니, label signal을 지우지 않는 범위를 따로 정한다.</p>
      </div>
    </section>

    <section id="visibility" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">두 점이 아닌 네 corner, 그리고 다시 계산하는 visibility</h2><BoxCornerVisibilityViz/><ExplainedFormula question="Affine transform과 crop 뒤 annotation을 유지할지 어떻게 계산하나요?" idea={<p>네 corner에 같은 map을 적용해 새 box를 만들고 canvas와 교차시킨 다음, 변환된 box 가운데 보이는 면적의 비율을 계산한다.</p>} formula={String.raw`p_j'=Ap_j+t,\quad B'=\operatorname{bbox}(\{p_j'\}_{j=1}^4),\quad r_{\rm vis}=\operatorname{area}(B'\cap C)/\operatorname{area}(B')`} annotatedFormula={String.raw`\begin{aligned}q_j&=\underbrace{Ap_j}_{\text{회전·scale·shear}}\\p_j'&=\underbrace{q_j+t}_{\text{crop·translation 추가}}\\B'&=\underbrace{\operatorname{bbox}(\{p_j'\}_{j=1}^{4})}_{\text{네 corner의 min·max}}\\B_{\rm clip}&=\underbrace{B'\cap C}_{\text{canvas 안으로 clip}}\\a_{\rm visible}&=\underbrace{\operatorname{area}(B_{\rm clip})}_{\text{보이는 면적}}\\a_{\rm object}&=\underbrace{\operatorname{area}(B')}_{\text{변환 뒤 bbox 전체 면적}}\\r_{\rm vis}&=\underbrace{a_{\rm visible}/a_{\rm object}}_{\text{visible ratio}}\end{aligned}`} operations={[
      {expression:String.raw`Ap_j+t`,annotation:["corner를 같은 coordinate map으로 옮겨","image와 annotation을 동기화"]},
      {expression:String.raw`\operatorname{bbox}(\{p_j'\})`,annotation:["네 transformed corner의 min/max를 찾아","새 axis-aligned box 생성"]},
      {expression:String.raw`B'\cap C`,annotation:["canvas와 교차시켜","화면 밖 좌표를 제거"]},
      {expression:String.raw`\operatorname{area}(B_{\rm clip})/\operatorname{area}(B')`,annotation:["남은 면적을 전체 면적으로 나눠","keep·drop 판단용 visible ratio 계산"]},
    ]} terms={[
      {symbol:"A",name:"Linear map",description:"Rotation·scale·shear를 조합한 2×2 matrix다."},{symbol:"t",name:"Translation",description:"Canvas 이동과 crop origin을 나타내는 2D vector다."},{symbol:"C",name:"Output canvas",description:"최종 image가 담을 수 있는 좌표 영역이다."},{symbol:String.raw`r_{\rm vis}`,name:"Visible ratio",description:"변환된 bbox 가운데 canvas 안에 남은 면적의 비율이다(물체의 실제 모양이 아니라 bbox 기준)."},
    ]} assumptions={["Image·box·mask·keypoint가 같은 A와 t를 함께 쓴다.","Coordinate convention과 boundary inclusion 규칙이 고정되어 있다.","Keep threshold와 tiny-object rule을 policy revision에 기록한다."]} interpretation="회전한 box는 원래의 두 corner만 옮기면 틀릴 수 있다. 네 corner→bbox→clip→visibility 순서를 fixture로 검증한다."/></section>

    <section id="photometric" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">Label signal 앞에서 멈추는 photometric range</h2>
        <ShortExplainer spec={IMG_PHOTO} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>낮과 밤, exposure, white balance, compression noise처럼 실제 camera path에서 생기는 범위를 측정한다. 피부 병변 색·신호등 상태·위성 spectral band처럼 색 자체가 target이면 그 축은 강하게 흔들지 않는다. Random erasing도 작은 object를 통째로 가릴 수 있어서 object-size slice를 확인한다.</p></div></section>

    <section id="normalization" className="scroll-mt-20"><h2 className="mb-5 text-2xl font-bold">첫 layer가 기대하는 좌표, normalization</h2>
        <ShortExplainer spec={IMG_NORM} /><ExplainedFormula question="Channel 값을 왜 center로 빼고 scale로 나누며, 순서는 왜 고정해야 하나요?" idea={<p>Photometric transform은 raw pixel 단위에서 끝난다. 그다음에 pretrained weight가 기대하는 channel origin과 scale로 좌표를 옮긴다.</p>} formula={String.raw`x'_{c,h,w}=(x_{c,h,w}-\mu_c)/\sigma_c`} annotatedFormula={String.raw`\begin{aligned}d_{c,h,w}&=\underbrace{x_{c,h,w}-\mu_c}_{\text{channel 기준점을 0으로 이동}}\\x'_{c,h,w}&=\underbrace{d_{c,h,w}/\sigma_c}_{\text{고정 channel scale로 환산}}\end{aligned}`} operations={[
      {expression:String.raw`x_{c,h,w}-\mu_c`,annotation:["channel 기준값을 빼서","model 좌표의 origin을 맞춤"]},
      {expression:String.raw`(x-\mu_c)/\sigma_c`,annotation:["남은 차이를 고정 scale로 나눠","train·validation·serving의 단위를 일치"]},
    ]} terms={[
      {symbol:String.raw`x_{c,h,w}`,name:"Pixel channel value",description:"Color transform이 끝난 뒤 c channel의 값이다."},{symbol:String.raw`\mu_c`,name:"Channel center",description:"Weight·training contract가 요구하는 기준값이다."},{symbol:String.raw`\sigma_c`,name:"Channel scale",description:"Channel마다 두는 환산 scale이며 0이 아니다."},{symbol:String.raw`x'_{c,h,w}`,name:"Model input coordinate",description:"첫 layer가 실제로 받는 값이다."},
    ]} assumptions={["x·μ·σ는 모두 0–1이면 0–1, 0–255면 0–255로 같은 단위를 쓴다.","Training·validation·serving이 같은 normalization revision을 쓴다.","Random photometric transform과 deterministic normalization의 순서를 고정한다."]} interpretation="Normalization은 sample 수를 늘리지 않는다. ImageNet mean·std 역시 특정 weight의 input contract일 뿐, 모든 sensor에 통하는 상수가 아니다."/><div id="paper-albumentations" className="not-prose mt-8 scroll-mt-24"><CitationBlock type="paper" citeKey={1} source="Buslaev et al. — Albumentations" href="https://doi.org/10.3390/info11020125">Image와 여러 annotation type에 transform을 조합하는 library와 benchmark를 설명한다. API가 있다고 해서 지금 task의 label preservation·range·순서가 보장되지는 않는다.</CitationBlock></div></section>
  </div>;
}
