import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import EvidenceLadderViz from "./viz/EvidenceLadderViz";
import { STEER_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import SteeringDoseViz from "./viz/SteeringDoseViz";
export default function FeatureSteering(){return <section id="feature-steering" className="mb-16 scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">관찰한 특징에 이름을 붙인 뒤 값을 바꿔 해석을 검증한다</h2><ShortExplainer spec={STEER_HEAD_SHORT}/><div className="prose prose-neutral dark:prose-invert max-w-none"><p className="leading-7">
            상위 activation example 몇 개를 보고 붙인 label은 설명 후보일 뿐이다. lexical shortcut을 줄이려면 held-out example, 거의
            켜지지 않는 negative example, 비슷한 token을 가진 matched control과 다른 feature까지 나란히 놓고 확인해야 한다. 자동 해석 LLM을
            썼다면 label 생성과 label 평가 prompt·model을 분리한다.
          </p></div><EvidenceLadderViz/><ExplainedFormula question="한 feature가 behavior에 관여한다는 가설을 inference에서 어떻게 시험할까?" idea={<>원 activation에 decoder direction을 α만큼 더하거나 SAE latent 하나를 바꾼 reconstruction으로 교체한 뒤 이후 layer를 실행한다. α=0 control과 여러 강도를 함께 비교한다.</>} formula={String.raw`\begin{aligned}\mathbf x'&=\mathbf x+\alpha\mathbf d_j\\\Delta y(\alpha)&=y(\mathbf x')-y(\mathbf x)\end{aligned}`}
annotatedFormula={String.raw`\begin{aligned}\underbrace{\mathbf x'}_{\text{개입한 activation}}&=\underbrace{\mathbf x}_{\text{원 activation}}+\underbrace{\alpha}_{\text{개입 강도}}\underbrace{\mathbf d_j}_{\text{시험할 feature 방향}}\\\Delta y(\alpha)&=\underbrace{y(\mathbf x')-y(\mathbf x)}_{\text{사전에 정한 outcome 변화}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\underbrace{\mathbf x'}_{\text{개입한 activation}}\\[8pt]=\underbrace{\mathbf x}_{\substack{\text{원}\\[2pt]\text{activation}}}+\underbrace{\alpha}_{\substack{\text{개입}\\[2pt]\text{강도}}}\;\underbrace{\mathbf d_j}_{\substack{\text{시험할}\\[2pt]\text{feature 방향}}}\\[8pt]\Delta y(\alpha)=\underbrace{y(\mathbf x')-y(\mathbf x)}_{\substack{\text{사전에 정한}\\[2pt]\text{outcome 변화}}}\end{gathered}`}
operations={[
  { expression: String.raw`\mathbf x+\alpha\mathbf d_j`, annotation: ["j번째 decoder direction을 α만큼 더해", "이후 layer를 그대로 실행하고", "α=0 control과 여러 강도를 함께 비교"] },
  { expression: String.raw`y(\mathbf x')-y(\mathbf x)`, annotation: ["logit·task accuracy·rubric 변화", "예측한 방향으로 반복되면 causal 근거", "큰 α의 변화는 corruption일 수 있음"] },
]} terms={[{symbol:String.raw`\mathbf d_j`,name:"steering direction",description:"가설을 시험할 j번째 SAE decoder direction이다."},{symbol:String.raw`\alpha`,name:"intervention strength",description:"Feature를 더하거나 빼는 크기이며 정상 activation 분포와 비교해 정한다."},{symbol:String.raw`\Delta y`,name:"behavioral effect",description:"Logit·task accuracy·generation rubric 등 사전에 정한 outcome 변화이다."}]} assumptions={["Matched random direction·다른 feature·sham intervention 같은 control을 둔다.","큰 α에서 생긴 변화는 out-of-distribution corruption일 수 있으므로 dose–response와 capability side effect를 함께 본다."]} interpretation="예측한 방향의 변화가 반복되면 해당 direction과 behavior의 causal 연결 근거가 강해진다. 그러나 feature가 그 개념의 유일한 표현이라는 사실이나 자연스러운 activation 범위에서도 충분조건이라는 사실까지 증명하지는 않는다."/><SteeringDoseViz/><div className="prose prose-neutral dark:prose-invert max-w-none"><p><a href="https://transformer-circuits.pub/2024/scaling-monosemanticity" target="_blank" rel="noreferrer">Scaling Monosemanticity</a>의 Golden Gate Bridge 시연은 큰 positive steering에서 Claude 3 Sonnet의 출력이 해당 주제로 강하게 이동하는 사례를 보였다. 시연의 극적인 결과와 정상 분포에서 feature가 수행하는 역할은 구분해 해석해야 한다.</p><h3>특징 수만큼 개념을 해석했다고 볼 수 있을까?</h3><p>
            OpenAI의 GPT-4 연구는 1,600만 latent SAE를, Anthropic과 Gemma Scope는 여러 scale·layer의 큰 dictionary를 다뤘다.
            Width가 커지면 feature splitting이 생기고 일부 latent는 해석되지 않거나 죽을 수 있다. latent 수를 독립 개념 수로 바꿔 말하지 않는 이유가
            이것이다.
          </p></div></section>}
