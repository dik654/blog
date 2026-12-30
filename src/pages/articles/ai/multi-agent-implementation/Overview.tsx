import ContentBoundary from "@/components/articles/content-boundary";
import ExplainedFormula from "@/components/ui/explained-formula";
import MultiAgentRequestFlowViz from "./viz/MultiAgentRequestFlowViz";

export default function Overview() {
  return <section id="overview" className="scroll-mt-20">
    <h2 className="mb-6 text-2xl font-bold">에이전트를 늘리기 전에 분리 이유부터</h2>
    <MultiAgentRequestFlowViz />
    <p className="max-w-3xl text-sm leading-6 text-muted-foreground">배포 후보 하나를 기준선에서 시작해 세 worker에게 나누고, 검증 가능한 결과로 다시 합치는 과정을 먼저 살펴본다.</p>
    <div className="prose prose-neutral max-w-none dark:prose-invert"><p className="text-lg leading-8">같은 자료와 도구로 결과 하나만 만든다면 에이전트를 늘려도 호출·조정·검증 비용만 커질 수 있다. 분리가 유용한 것은 서로 독립적인 저장소를 조사하거나 작성자와 검증자에게 다른 맥락과 권한을 줄 때이고, 여러 설비의 분석 결과를 동시에 만들 때도 마찬가지다.</p><p>서로 다른 맥락·권한·결과물 소유권을 가진 에이전트들이 한 작업을 나눠 맡는 구성을 <strong>멀티에이전트 시스템</strong>이라고 한다.</p><p>어떤 작업자를 부르고 결과를 어디로 넘길지 정하는 역할은 <strong>에이전트 오케스트레이터</strong>가 맡는데, 뒤의 아키텍처·LangGraph·CrewAI 절에서 이 역할을 실제 실행 계약으로 바꾼다.</p><p><a href="/cs/ai/agent-delegation-contracts">에이전트 위임 개념 글</a>에서는 관리자·인계·병렬 처리·작성자와 검증자 구조를 비교한다.</p><p>여기서 다루는 범위는 선택한 위임 구조를 실행 상태, 작업자 계약, 결과 합치기, 재시도, 외부 동작의 중복 방지로 구현하는 데까지다.</p></div>
    <ContentBoundary article="multi-agent-implementation" />
    <ExplainedFormula question="여러 agent를 썼을 때 얻은 이득을 추가 비용과 분리해 어떻게 판단할까?" idea={<>같은 task set과 quality gate에서 single-agent baseline의 wall time·cost를 먼저 재고, multi-agent의 join·retry·검증을 모두 포함한 값을 뺀다.</>} formula={String.raw`\begin{aligned}
G_T&=T_{\mathrm{single}}-T_{\mathrm{multi}}\\
G_C&=C_{\mathrm{single}}-C_{\mathrm{multi}}\\
\Delta Q&=Q_{\mathrm{multi}}-Q_{\mathrm{single}}
\end{aligned}`}
    annotatedFormula={String.raw`\begin{aligned}
G_T&=\underbrace{T_{\mathrm{single}}}_{\text{단일 agent 대기}}-\underbrace{T_{\mathrm{multi}}}_{\text{join·retry 포함}}\\
G_C&=\underbrace{C_{\mathrm{single}}-C_{\mathrm{multi}}}_{\text{줄어든 과금량}}\\
\Delta Q&=\underbrace{Q_{\mathrm{multi}}-Q_{\mathrm{single}}}_{\text{같은 rubric 품질 차}}
\end{aligned}`}
    mobileFormula={String.raw`\begin{gathered}G_T=\underbrace{T_{\mathrm{single}}}_{\substack{\text{단일 agent}\\[2pt]\text{대기}}}-\underbrace{T_{\mathrm{multi}}}_{\substack{\text{join·retry}\\[2pt]\text{포함}}}\\[9pt]G_C=\underbrace{C_{\mathrm{single}}-C_{\mathrm{multi}}}_{\text{줄어든 과금량}}\\[9pt]\Delta Q=\underbrace{Q_{\mathrm{multi}}-Q_{\mathrm{single}}}_{\text{같은 rubric 품질 차}}\end{gathered}`}
    operations={[
      { expression: String.raw`T_{\mathrm{single}}-T_{\mathrm{multi}}`, annotation: ["사용자가 실제로 기다린 end-to-end", "시간 차이, 양수면 multi가 빠름", "예: 병렬화로 20분 단축"] },
      { expression: String.raw`C_{\mathrm{single}}-C_{\mathrm{multi}}`, annotation: ["tool·model·retry·join 비용을 모두 포함", "호출비가 두 배면 음수가 된다"] },
      { expression: String.raw`Q_{\mathrm{multi}}-Q_{\mathrm{single}}`, annotation: ["같은 test·rubric에서 품질 차이", "0이고 비용만 늘면 latency가", "중요한 workload에서만 이득"] },
    ]} terms={[{symbol:"G_T",name:"time gain",description:"양수면 multi-agent가 end-to-end wall time을 줄인 것이다."},{symbol:"G_C",name:"cost gain",description:"양수면 tool·model·retry·join을 포함한 비용이 줄어든 것이다."},{symbol:"Delta Q",name:"quality gain",description:"같은 rubric·test에서 quality가 얼마나 달라졌는지를 나타낸다."}]} assumptions={["입력 snapshot·tool 권한·model·완료 조건과 quality gate를 같게 둔다.","Worker 합계 시간이 아니라 사용자가 기다린 end-to-end 시간과 실제 과금량을 잰다.","독립 run과 task slice에서 분산·부분 실패율도 함께 보되 test를 보고 구조를 재선택하지 않는다."]} interpretation="병렬화로 20분을 줄였지만 호출비가 두 배이고 quality가 같다면 latency가 중요한 workload에서만 이득이다. 세 값이 모두 나빠지면 단일 agent로 되돌린다." />
    <div className="not-prose my-8 overflow-hidden rounded-xl border border-border bg-background"><div className="grid divide-y divide-border sm:grid-cols-4 sm:divide-x sm:divide-y-0">{[["Partition","독립 범위·owner"],["Execute","격리 context·권한"],["Verify","test·evidence"],["Join","충돌·부분 실패"]].map(([a,b],i)=><div key={a} className="p-4"><p className="text-xs font-semibold text-muted-foreground">0{i+1}</p><p className="mt-1 font-semibold">{a}</p><p className="mt-2 text-sm text-muted-foreground">{b}</p></div>)}</div></div>
  </section>;
}
