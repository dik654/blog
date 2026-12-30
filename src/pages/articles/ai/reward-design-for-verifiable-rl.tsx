import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import PaperReading from "./research-audit-sources/PaperReading";
import { codeRefs, fileTrees, projectMetas } from "./reward-design-for-verifiable-rl/codeRefs";
import RewardDesignForVerifiableRlViz from "./reward-design-for-verifiable-rl/viz/RewardDesignForVerifiableRlViz";
import PassCountViz from "./reward-design-for-verifiable-rl/viz/PassCountViz";
import RewardLoopViz from "./reward-design-for-verifiable-rl/viz/RewardLoopViz";
import ScoreAxesViz from "./reward-design-for-verifiable-rl/viz/ScoreAxesViz";
import GroupSignalViz from "./reward-design-for-verifiable-rl/viz/GroupSignalViz";
import PotentialPathViz from "./reward-design-for-verifiable-rl/viz/PotentialPathViz";
import ProcessTraceViz from "./reward-design-for-verifiable-rl/viz/ProcessTraceViz";
import { LlmTrainingLocator, LlmTrainingMapReturn } from "./shared/LlmTrainingLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RWD_OVERVIEW, RWD_CONTRACT, RWD_SOURCE, RWD_LIMITS } from "./reward-design-for-verifiable-rl/viz/section-flows.shorts";

export default function Article(){
  const sidebar=useCodeSidebar();
  return <div className="space-y-16">
    <LlmTrainingLocator
      current="reward"
      question="마지막 정답만 채점할 때와 중간 행동까지 채점할 때 학습 신호는 어떻게 달라질까?"
      fixture="정답 40개·오답 60개인 응답 100개에서 검증기가 정답 38개와 오답 12개를 통과시킨 사례를 끝까지 따라간다."
      parentHref="/cs/ai/rl-foundations-for-llm-post-training#credit-assignment"
      parentLabel="마지막 보상을 앞선 행동에 나누는 문제"
    />
    <section id="overview" data-teach-level="S" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1 · 채점기가 통과시킨 답과 실제 정답을 나눠 센다</h2>
      <ShortExplainer spec={RWD_OVERVIEW} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">정답 여부를 따로 확인해 둔 답 100개가 있다고 하자(가정). 채점기는 실제 정답 40개 중 38개를 통과시켰고, 오답 60개에서도 12개를 통과시켰다. 점수 1을 받은 답이 50개지만 그 전부가 정답은 아니다.</p>
        <p className="leading-8">이 채점 결과가 어떤 길로 학습 신호가 되는지를 따라가면서, 최종 답과 중간 과정을 어디서 확인하는지, 보상을 자주 주면 왜 어떤 때는 돕고 어떤 때는 실패하는지, 2026년 과정 검증 논문은 어느 범위까지 성립하는지 살펴본다.</p>
      </div>


      <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">점수와 정답이 어긋나는 사례를 고정했으니, 먼저 채점기의 입출력부터 보자.</p>
    </section>
    <section id="black-box" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2 · 문제·응답·환경 증거를 받아 점수를 만든다</h2>
      <ShortExplainer spec={RWD_CONTRACT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">채점기에는 문제와 모델 응답만 들어가지 않는다. 정답 규칙, 확인용 문제, 응답에서 답을 뽑는 규칙, 환경 실행 결과도 함께 들어가고, 나오는 것은 보상 점수와 채점 실패 여부다. 학습기는 이 점수가 높아지는 방향을 찾으므로, 점수가 실제 목표를 얼마나 잘 재는지가 중요하다.</p>
        <p className="leading-8">자동 채점으로 학습해도 답 추출 규칙의 오류, 불완전한 확인용 문제, 정답 데이터의 오류는 그대로 끼어든다. 형식을 통과했다고 정답을 통과한 것도 아니다. 그래서 채점 결과에는 무엇을 확인했고 무엇을 보지 못했는지를 함께 남겨야 한다.</p>
      </div>

      <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">채점기가 할 수 있는 일에 선을 그었으니, 이제 100개 결과의 분모를 직접 세어 보자.</p>
    </section>
    <section id="case" data-teach-level="0" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3 · 통과 50개 중 정답은 38개다</h2>
      <PassCountViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">정답 40개 가운데 38개가 통과하고 2개가 탈락했으며, 오답 60개 가운데 12개가 통과하고 48개가 탈락했다. 통과율은 50/100=50%, 실제 정답률은 40/100=40%로, 두 비율은 서로 다른 질문에 답한다.</p>
        <p className="leading-8">통과한 답 가운데 정답의 비율은 38/50=76%이고, 실제 정답을 놓치지 않는 비율은 38/40=95%다. 보상 평균만 보고 모델이 50%를 해결한다고 말하면, 잘못 통과한 12개까지 성공으로 세는 셈이다.</p>
      </div>
<NumericPath title="응답이 학습 신호가 되는 길" steps={[{"label": "모델 응답", "value": "100개", "detail": "정답 여부는 별도 검수"}, {"label": "자동 채점", "value": "50개 통과", "detail": "정답 38 + 오답 12"}, {"label": "학습 신호", "value": "통과 답을 강화", "detail": "틀린 통과도 함께 강화될 수 있음"}, {"label": "독립 평가", "value": "정답률 40%", "detail": "채점기의 통과율과 별도 기록"}]} />
      <p className="leading-8">통과한 50개에는 원하는 답 38개와 원하지 않는 답 12개가 섞여 있다. 학습기가 통과 여부만 받으면 둘을 같은 방향으로 강화할 수 있다. 탈락한 50개 가운데 2개는 실제로 맞았으니 좋은 답을 줄이는 신호도 섞인다. 통과한 집합을 다시 읽는 검사뿐 아니라 전체 정답 집합을 다시 읽는 검사도 필요한 까닭이다.</p><p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">보상 점수와 성공률이 얼마나 다른지 세었으니, 그 차이가 학습 안으로 들어가는 길을 그려 보자.</p>
    </section>
    <section id="picture" data-teach-level="1" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4 · 보상 오류도 최적화 경로를 따라 확대될 수 있다</h2>
      <RewardLoopViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">문제에서 응답을 만들고, 채점하고, 유리한 응답의 확률을 올린 뒤 다시 응답을 만드는 고리가 되풀이된다. 틀린 답 12개가 우연한 오류라면 노이즈에 그치지만, 특정 형식이나 행동으로 반복해서 재현할 수 있다면 모델이 그 길을 배울 수 있다.</p>
        <p className="leading-8">학습 때 쓴 답 추출 규칙과 확인용 문제를 평가에도 그대로 쓰면, 이 오류가 두 곳에서 함께 숨을 수 있다. 그래서 정답을 따로 검수하고, 새 확인용 문제를 두고, 실패 사례를 분류해 최적화한 지표와 실제 작업 성공을 다시 비교한다.</p>
      </div>

      <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">점수 오류가 왜 위험한지 보았다. 이제 보상을 나누어 부르는 이름을 정할 차례다.</p>
    </section>
    <section id="need" data-teach-level="2" className="scroll-mt-20">
      <span id="problem" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">5 · 마지막 0점만으로 어느 행동이 틀렸는지 알기 어렵다</h2>
      <RewardDesignForVerifiableRlViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">여섯 번 행동한 끝에 작업이 실패했다고 하자(가정). 마지막 보상 0만으로는 앞의 다섯 행동이 옳았는지, 중간에 잘못된 행동이 있었는지 알 수 없다. 중간 행동이 올바른지 확인할 수 있다면 더 가까운 학습 신호를 줄 수 있다.</p>
        <p className="leading-8">그렇다고 중간 점수를 많이 주기만 하면 풀리는 것은 아니다. 같은 칸을 방문할 때마다 점수를 주면 목표로 가지 않고 빙빙 돌 수도 있다. 그래서 중간 점수가 최종 목표와 어떤 관계인지부터 정해야 한다.</p>
      </div>

      <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">희소 신호의 문제와 잘못 준 중간 신호의 대가를 함께 확인했다. 이제 용어를 구분해 보자.</p>
    </section>
    <section id="names" data-teach-level="3" className="scroll-mt-20">
      <span id="rlvr" className="scroll-mt-20" />
      <span id="sparse-vs-dense" className="scroll-mt-20" />
      <span id="outcome-vs-process" className="scroll-mt-20" />
      <span id="reward-shape-and-calibration" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">6 · 언제 점수를 주는지와 무엇을 채점하는지는 다른 축이다</h2>
      <ScoreAxesViz />
      <div className="overflow-x-auto"><table className="min-w-[640px] w-full text-left text-sm"><thead><tr><th>이미 본 역할</th><th>이름과 뜻</th><th>이 글의 값·조건</th></tr></thead><tbody><tr><td className="min-w-[180px] p-3">답에 붙이는 학습용 점수·점수를 만드는 검사</td><td className="min-w-[180px] p-3">Reward · verifier</td><td className="min-w-[180px] p-3">100개 중 50개 통과</td></tr><tr><td className="min-w-[180px] p-3">응답에서 답을 뽑는 규칙·확인용 문제</td><td className="min-w-[180px] p-3">Parser · test</td><td className="min-w-[180px] p-3">추출 오류와 문제 누락을 따로 검사</td></tr><tr><td className="min-w-[180px] p-3">점수를 드물게·자주 주기</td><td className="min-w-[180px] p-3">Sparse · dense</td><td className="min-w-[180px] p-3">마지막 0점·여섯 단계별 점수</td></tr><tr><td className="min-w-[180px] p-3">마지막 결과·중간 행동을 채점</td><td className="min-w-[180px] p-3">Outcome · process</td><td className="min-w-[180px] p-3">빈도와 다른 축</td></tr><tr><td className="min-w-[180px] p-3">0/1·정도에 따른 점수</td><td className="min-w-[180px] p-3">Binary · continuous reward</td><td className="min-w-[180px] p-3">점수의 척도도 별도 선택</td></tr><tr><td className="min-w-[180px] p-3">점수와 관측 성공률을 맞대어 확인</td><td className="min-w-[180px] p-3">Calibration, 보정 상태 확인</td><td className="min-w-[180px] p-3">학습과 별도 표본 사용</td></tr><tr><td className="min-w-[180px] p-3">규칙으로 확인한 보상으로 학습</td><td className="min-w-[180px] p-3">RLVR: reinforcement learning with verifiable rewards</td><td className="min-w-[180px] p-3">검사 범위 밖의 정답은 보장하지 않음</td></tr></tbody></table></div><div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">Sparse/dense는 점수를 얼마나 자주 주느냐이고, outcome/process는 무엇을 채점하느냐다. 최종 결과를 한 번 채점하면 sparse outcome, 중간 행동을 자주 검사하면 dense process가 된다. 다만 중간 검사를 일부 단계에만 둘 수도 있으므로 두 분류는 똑같지 않다.</p>
        <p className="leading-8">Binary reward는 0과 1이고 continuous reward는 정도를 나타낸다. 연속 점수라고 저절로 더 정확하거나 더 잘 보정되는 것은 아니다. Calibration은 점수와 관측 성공률의 관계를 별도 표본에서 확인하는 일이다.</p>
        <p className="leading-8">RLVR은 자동으로 검증할 수 있는 규칙을 보상에 쓰는 방식이다. 사람 선호 모델이 없어도 검증기 자체의 범위와 오류는 확인해야 한다. <Link to="/cs/ai/open-r1#reward-system">Open-R1의 보상 구성</Link>에서 실제 예를 볼 수 있다.</p>
        <p className="leading-8">같은 100개 응답에서 형식 통과에는 10점, 정답에는 1점을 준다고 해 보자(가정). 그러면 형식만 맞춘 오답의 10점이 형식을 어긴 정답의 1점보다 높아진다. 서로 다른 reward를 합칠 때는 척도와 가중치를 맞춰야 하고, 이 조정과는 별개로 점수가 실제 성공을 얼마나 반영하는지도 검사한다.</p>
      </div>

      <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">빈도·대상·점수의 모양을 구분했다. 이제 같은 채점 결과가 학습 신호로 바뀌는 계산을 보자.</p>
    </section>
    <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
      <span id="hacking" className="scroll-mt-20" />
      <span id="shaping" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">7 · 그룹의 점수가 모두 같으면 상대 신호가 사라진다</h2>
      <GroupSignalViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">앞의 100개에서 네 응답을 뽑아 작은 묶음을 만든다고 하자(가정). 네 reward가 [0,0,0,0]이면 평균을 뺀 값은 모두 0이고, [1,1,1,1]도 마찬가지다. 순수한 group-relative advantage로는 어느 답을 더 강화할지 가릴 수 없다. 그렇다고 기존 모델에서 멀어지는 정도를 벌하는 별도 손실 항까지 0이 되는 것은 아니다.</p>
        <p className="leading-8">통과와 탈락을 둘씩 뽑은 [0,0,1,1]이라면 평균 0.5를 빼 [−0.5,−0.5,0.5,0.5]가 된다. 양의 신호를 받은 두 답 가운데 하나가 앞의 잘못 통과한 12개에 속하면 오답도 강화하는 방향이 된다. 표준편차로 나누는지, 어떤 추정량을 쓰는지는 trainer 설정에 달려 있으니, 보상을 나누는 규칙과 실제 loss를 같은 버전에서 확인해야 한다.</p>
      </div>
      <PotentialPathViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">Reward shaping은 중간 점수를 더해 학습을 돕는 방법이며, 그 한 가지가 γΦ(s′)−Φ(s)를 기존 reward에 더하는 것이다. 경로를 따라 할인합을 구하면 중간의 potential이 서로 지워진다. 상태에 붙이는 보조값인 potential이 γ=1에서 0→0.5→0.2→0으로 움직이면 변화량의 합은 0.5−0.3−0.2=0이다(가정). 반면 방문할 때마다 +0.5를 주면 빙빙 돌기만 해도 양의 점수가 쌓인다.</p>
        <p className="leading-8">정책이 보존된다는 이 설명은 할인율이 같고 종료 상태 조건이 적절할 때의 이론이다. 아무 과정 점수나 LLM judge의 선호를 더해도 저절로 보존된다는 말은 아니다.</p>
      </div>
<ExplainedFormula question={"검증기를 통과한 답 가운데 실제로 맞은 비율은 얼마일까?"} idea={"검증기의 점수와 정답 라벨을 따로 모으면 잘못 통과한 답을 셀 수 있다. 통과 집합의 분모는 전체 답의 개수와 다르다."} formula={"\\mathrm{precision}=\\frac{TP}{TP+FP}=\\frac{38}{38+12}=0.76"} annotatedFormula={String.raw`\begin{gathered}\mathrm{precision}=\frac{TP}{TP+FP}=\frac{38}{38+12}=0.76\\[8pt]\frac{\underbrace{38}_{\text{맞고 통과}}}{\underbrace{38+12}_{\text{통과한 답 전부}}}=76\%\end{gathered}`} mobileFormula={String.raw`\begin{gathered}\mathrm{precision}=\frac{TP}{TP+FP}\\[8pt]=\frac{38}{38+12}=0.76\\[9pt]\frac{\underbrace{38}_{\text{맞고 통과}}}{\underbrace{38+12}_{\text{통과한 답 전부}}}=76\%\end{gathered}`} operations={[{"expression": "TP+FP", "annotation": ["통과 50개에는 정답 38개와 오답 12개가 함께 있다."]}, {"expression": "38/50", "annotation": ["점수 1을 받은 답 가운데 실제 정답의 비율이다."]}]} terms={[{"symbol": "TP", "name": "옳게 통과", "description": "정답이면서 verifier도 통과시킨 38개다."}, {"symbol": "FP", "name": "잘못 통과", "description": "오답인데 verifier가 통과시킨 12개다."}]} assumptions={["정답 라벨을 따로 검수한 100개 평가 표본을 가정한다.", "학습 데이터와 독립된 평가에서 오류의 종류와 표본 불확실성을 함께 봐야 한다."]} interpretation={"reward 평균은 50%지만 실제 정답률은 40%다. 정답 가운데 통과한 비율은 38/40=95%로, 통과한 답의 정답 비율 76%와는 다른 지표다."} /><PaperReading id="paper-shaping-theorem" title={"Policy invariance under reward transformations · 1999"} href={"https://people.eecs.berkeley.edu/~russell/papers/icml99-shaping.pdf"} problem={"중간 보상을 더했을 때 원래 최적 정책이 달라지는 문제"} idea={"같은 할인율의 potential 차이로 보상 변환을 제한"} assumption={"논문의 MDP 조건과 할인율, 종료 상태의 potential 조건"} experiment={"정책 보존 정리와 논문이 보고한 제한된 환경 실험"} boundary={"추가 보상의 합이 언제나 0이라는 주장은 아니다. 적절한 경계 조건에서는 행동 선택과 무관한 항으로 남아 정책을 보존한다."} />
<AlgorithmBlock title={"검증 점수와 실제 정답을 따로 집계한다 (의사코드)"} input={["정답을 아는 응답 100개: 실제 정답 40개, 오답 60개", "검증기 통과: 정답 38개와 오답 12개. 이번 사례에 미채점 응답은 없다."]} steps={[{"code": "TP=FP=FN=TN=0; unscored=[]", "note": "참값과 검증 점수의 두 축을 유지한다."}, {"code": "for response in responses: score = verifier(response)", "note": "검증기는 1, 0 또는 None을 돌려줄 수 있다고 둔다."}, {"code": "  if score is None: unscored.append(response); continue", "note": "미채점은 오답 0으로 바꾸지 않고 따로 기록한다."}, {"code": "  increment cell[gold_correct(response), score == 1]", "note": "정답·통과 38, 오답·통과 12, 정답·실패 2, 오답·실패 48이다."}, {"code": "precision = TP/(TP+FP); recall = TP/(TP+FN)", "note": "분모가 0이면 정의할 수 없다고 기록한다. 이번에는 모두 양수다."}, {"code": "r=[0,0,1,1]; centered_advantage = r − mean(r)", "note": "네 응답 group의 평균을 빼는 별도 예다. 구현마다 다른 표준화·KL 항은 이 식에 넣지 않는다."}]} output={"통과율 50%, 정답률 40%, precision 76%, recall 95%이고, 네 응답에서 평균을 뺀 신호는 [−.5,−.5,.5,.5]다."} />
      <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">학습 신호가 생기고 사라지는 조건을 보았다. 이번에는 실제 채점 함수 두 종류를 맞대어 보자.</p>
    </section>
    <section id="source" data-teach-level="5" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">8 · 공식 코드도 정답 검사와 형식 검사를 따로 둔다</h2>
      <ShortExplainer spec={RWD_SOURCE} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">Open-R1 commit 5b6ff22의 accuracy_reward는 정답과 응답을 파싱한 뒤 verify를 부른다. 정답 파싱에 실패하거나 검증 중 예외가 나면 None을 돌려주는 길이 있는데, 이 값은 오답 0과 다르므로 실제 trainer가 어떻게 빼는지도 함께 확인해야 한다.</p>
        <p className="leading-8">format_reward가 확인하는 것은 think·answer 태그의 정규식뿐이다. 앞의 오답 60개 중 하나가 그 형식을 지키면 형식 점수는 1이 될 수 있고, 그 점수를 정확성 점수에 더해도 오답이 정답으로 바뀌지는 않는다.</p><p className="leading-8">예를 들어 1+1의 답을 3이라고 쓰면서 think·answer 태그와 필요한 줄바꿈을 맞춘 응답은 실제 format_reward 함수에서 1점을 받는다(가정). 태그 없이 3만 쓰면 0점이다. 고정한 원문의 형식 함수만 Python 정규식으로 돌려 확인한 결과이며, 수학적 동치 검사 전체나 모델 학습을 재현한 것은 아니다.</p>
        <p className="leading-8">사이드바의 원문 전체를 100개 평가 표와 함께 보자. 코드가 무엇을 검사하는지는 원문으로 확인할 수 있지만, false acceptance가 12개인지 같은 값은 독립된 실행·평가 데이터로 재야 한다. 여기의 100개는 설명용 가정이다.</p>
      </div>
<CodeViewButton label="공식 소스 · 정답 파싱 40–64행" onClick={() => sidebar.open("reward-parse", codeRefs["reward-parse"])} /><CodeViewButton label="공식 소스 · 검증과 예외 66–82행" onClick={() => sidebar.open("reward-verify", codeRefs["reward-verify"])} /><CodeViewButton label="공식 소스 · 형식 검사 85–91행" onClick={() => sidebar.open("reward-format", codeRefs["reward-format"])} /><SourceApplication source={"Open-R1의 동치 검사"} excerpt={"reward = float(verify(gold_parsed, answer_parsed))"} application={"이 함수가 통과시킨 50개가 실제 정답 40개와 같은 집합인지는 따로 검수한다. 형식 검사는 별도 함수다."} /><CitationBlock source={"Open-R1의 동치 검사"} citeKey={2} href={"https://github.com/huggingface/open-r1/blob/5b6ff22b3fb7aa069c54866e517f39dfc3160e09/src/open_r1/rewards.py"}>2026-10-04에 고정한 공식 원문이다.</CitationBlock><PaperReading id="paper-verifier-code" title={"Open-R1 rewards.py · 5b6ff22"} href={"https://github.com/huggingface/open-r1/blob/5b6ff22b3fb7aa069c54866e517f39dfc3160e09/src/open_r1/rewards.py"} problem={"학습에 사용할 correctness와 format 점수를 구현"} idea={"parser·symbolic verifier와 형식 함수를 분리"} assumption={"의존성·정답 표현·예외 처리와 trainer의 None 처리"} experiment={"공식 코드 경로를 대조했을 뿐 모델 학습은 재현하지 않음"} boundary={"자동으로 실행된다고 verifier가 정답을 완벽하게 판정한다는 보장은 없다."} />
      <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">함수 이름만 믿지 않고 실제 검사 범위를 확인했다. 다음은 과정 검증과 judge를 비교할 차례다.</p>
    </section>
    <section id="comparison" data-teach-level="6" className="scroll-mt-20">
      <span id="paper-prm" className="scroll-mt-20" />
      <span id="paper-reward-hacking" className="scroll-mt-20" />
      <span id="paper-concrete-problems" className="scroll-mt-20" />
      <span id="paper-reward-shaping" className="scroll-mt-20" />
      <h2 className="mb-6 text-2xl font-bold">9 · 중간 단계를 확인하는 규칙과 학습한 판정 모델은 무엇을 알려 줄까?</h2>
      <ProcessTraceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">VPR의 식 (2)는 상태·행동마다 verifier V(sₜ,aₜ)를 적용하고 그 결과를 과정 reward로 둔다. 여섯 행동의 검사 결과가 [1,1,0,1,1,0]이면 어느 시점이 통과하지 못했는지 여섯 값으로 남는다. 합계 4만 남기면 위치 정보가 다시 사라진다.</p>
        <p className="leading-8">논문의 Sudoku 사례는 유일한 정답 격자와 현재 칸의 값을 견준다. 형식만 맞는 풀이 설명이나 임의의 실제 업무 행동까지 판정할 수 있다는 뜻은 아니다. Tic-Tac-Toe·Minesweeper도 환경마다의 검색·제약·belief 조건에 기대고 있다.</p>
        <p className="leading-8">Reasoning Arena는 다른 길을 택해, 그룹의 outcome reward가 전부 같을 때 trace끼리 비교하는 judge를 쓴다. 상대 점수는 생기지만 학습된 판정자의 오류·순서 효과·편향이 새로 들어온다. 첫 100개 사례에서 잘못 통과한 12개를 가려낸 것 같은 검사를 과정 점수에도 되풀이해야 한다.</p>
      </div>
<SourceApplication source={"VPR 식 (2)"} excerpt={"rₜ = V(sₜ, aₜ)"} application={"여섯 행동에 [1,1,0,1,1,0]을 남겨 두면, 마지막 실패 0만 줄 때보다 오류 위치를 잘 가릴 수 있다."} /><CitationBlock source={"VPR 식 (2)"} citeKey={2} href={"https://arxiv.org/html/2605.10325v1"}>2026-10-04에 고정한 공식 원문이다.</CitationBlock><PaperReading id="paper-vpr" title={"Verifiable Process Rewards · arXiv 2605.10325v1"} href={"https://arxiv.org/html/2605.10325v1"} problem={"긴 경로에서 마지막 결과만 주는 credit assignment 문제"} idea={"환경별 oracle로 행동 단계마다 검증 신호를 생성"} assumption={"중간 행동을 신뢰성 있게 검사할 구조가 존재해야 함"} experiment={"Tic-Tac-Toe·Sudoku·Minesweeper와 전이 benchmark의 저자 실험"} boundary={"과정 verifier의 품질에 달려 있다. 열린 환경에서 두루 정확한 oracle을 준다는 결과는 아니다."} /><PaperReading id="paper-reasoning-arena" title={"Reasoning Arena · arXiv 2606.09380v1"} href={"https://arxiv.org/html/2606.09380v1"} problem={"reward가 모두 같은 그룹의 상대 신호 부재"} idea={"trace 비교를 통한 상대 학습 신호"} assumption={"judge가 비교해야 할 이유와 평가 기준이 타당해야 함"} experiment={"논문의 수학·코드 benchmark 비교에 대한 저자 자기보고"} boundary={"판정자 점수를 객관적인 정답 증명으로 바꿔 읽지 않는다."} />
      <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">점수가 촘촘해지는 것과 증거가 정확해지는 것은 별개였다. 마지막으로 평가의 경계를 정해 두자.</p>
    </section>
    <section id="limits" data-teach-level="7" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">10 · 좋은 점수가 실제 성공을 뜻하는지 계속 검증한다</h2>
      <ShortExplainer spec={RWD_LIMITS} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">평가에는 문제 출처·중복·정답 라벨, parser와 test의 버전, 실패·시간초과·채점 불가의 분모를 함께 적는다. 학습용 reward가 올라도 독립 held-out 성공과 실제 효과가 나아졌는지는 따로 확인한다. <Link to="/cs/ai/agent-verification">에이전트 결과 검증</Link>은 최종 artifact와 외부 효과까지 이어진다.</p>
        <p className="leading-8">100개 표본의 precision 76%는 모든 분포에 통하는 고정 상수가 아니다. 모델은 최적화되면서 새 오류를 찾아낼 수 있고, 문제 종류나 출력 형식도 바뀐다. 같은 verifier를 쓰더라도 오류 집합은 주기적으로 다시 읽어야 한다.</p>
        <p className="leading-8">점수 1인 답이 50개에서 70개로 늘면 정답률도 20%p 올랐을까? 추가로 통과한 20개 가운데 실제 정답이 몇 개인지 모르면 답할 수 없다. 3절의 정답·통과 교차표를 다시 만들어 보면 풀린다.</p>
      </div>

      <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">보상의 계산, 검사의 범위, 독립 성공률을 함께 확인하면 여기서 시작한 추적이 끝난다.</p>
    </section>
    <LlmTrainingMapReturn
      title="보상은 정답 그 자체가 아니라 검증기가 본 신호다. 그러므로 통과율과 실제 성공률은 따로 기록해야 한다."
      detail="Sparse·dense는 점수를 주는 빈도이고 outcome·process는 채점 대상이다. 다음 글에서는 사람이나 판정자가 고른 응답 쌍을 별도 reward model 없이 policy loss로 바꾸는 DPO를 따라간다."
      nextHref="/cs/ai/dpo"
      nextLabel="Chosen·rejected 쌍이 DPO loss가 되는 과정"
    />
    <ContentBoundary article="reward-design-for-verifiable-rl" />
    <ReviewPrompts questions={["통과 답이 50개에서 70개로 늘면 정답률도 20%p 올랐을까? (답: 3절)", "reward가 모두 1이면 group-relative 학습 신호는 어떻게 될까? (답: 7절)", "과정 oracle과 learned judge가 주는 증거는 어떻게 다를까? (답: 9절)"]} />
    <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={projectMetas} />
  </div>;
}
