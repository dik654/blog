import ShortExplainer from "@/components/viz/ShortExplainer";
import { CV_OVERVIEW, CV_CONTRACT, CV_INSIDE, CV_WHY, CV_RISK, CV_PAPER, CV_BOUNDARY } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ValidationRiskViz } from "./viz/ModernCrossValidationViz";
import PatientWeightViz from "./viz/PatientWeightViz";
import SplitFamilyGridViz from "./viz/SplitFamilyGridViz";
export default function Article() { return <div className="space-y-16"><section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 처음 만나는 대상도 맞힐까</h2><ShortExplainer spec={CV_OVERVIEW} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>과거 자료를 잘 맞혔다는 점수만 보고 처음 만나는 대상에도 잘 작동한다고 말할 수는 없다. 한 사람의 비슷한 기록을 학습과 평가 양쪽에 나눠 넣으면, 이미 익숙한 사람을 다시 알아본 성과가 점수에 섞일 수 있기 때문이다.</p><p>처음 보는 사람에게 쓸 예측기를 평가한다고 해 보자. 새로 만나는 것이 무엇이고 누구의 실패를 같은 무게로 셀지부터 정해야 자료를 왜 그렇게 나누는지가 풀린다.</p></div></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 사용할 장면을 정하고 작은 예행연습</h2><ShortExplainer spec={CV_CONTRACT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>먼저 정할 것은 실제 사용에서 새로 나타날 대상과 틀림을 세는 방식이다. 그 대상의 기록은 학습에서 빼 두었다가 예측한 뒤 정답과 견주고, 마지막에는 처음에 정한 단위와 무게 그대로 평균을 낸다.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>실제 사용에서 새로 만날 대상을 정한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>그 대상의 기록을 학습에서 빼 둔다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>처음 보는 기록을 예측한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>정해 둔 단위별로 실패를 평균낸다</span></li></ol></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 기록은 4개, 사람은 2명</h2><PatientWeightViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>환자 A·B·C·D에게서 기록을 각각 2·2·3·1개 얻었다고 하자. A·B의 4개로 학습하고, 처음 보는 C·D의 4개로 평가한다. 질병의 실제 진단 성능을 주장하려는 자료가 아니라 계산을 따라가려고 만든 사례다. (가정)</p></div><div className="prose prose-neutral max-w-none dark:prose-invert"><p>
            틀리면 1, 맞으면 0을 매긴다. C의 세 기록은 모두 맞고 D의 한 기록은 틀려 손실은 [0,0,0,1]이다. 기록마다 같은 무게를 주면 1/4=0.25인데 사람마다 같은 무게를 주면 (0+1)/2=0.50이니, 예측이 똑같아도 묻는 질문에 따라 평균이 달라지는 셈이다. (가정)
          </p></div></section>

<section id="inside-evaluation" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 학습 대상·평가 대상·평균 단위의 연결</h2><ShortExplainer spec={CV_INSIDE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>A·B로 만든 예측기는 C·D의 기록을 하나도 배우지 않았다. C의 세 결과를 먼저 묶으려면 예측 결과마다 누구의 기록인지 남겨 두어야 한다. 정답과 견준 다음 사람별 평균을 구하고, 두 사람을 같은 무게로 합친다.</p><p>여기서 자료를 나누는 일과 결과를 합치는 일은 서로 다른 몫을 맡는다. 사람을 분리해 놓고도 마지막에 모든 행을 그냥 평균하면 기록이 많은 C에게 더 큰 무게를 준 셈이 된다.</p></div></section>

<section id="why-unit" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 평균을 나중에 고르면 질문이 바뀐다</h2><ShortExplainer spec={CV_WHY} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>새로 온 사람 한 명이 평균적으로 얼마나 실패를 겪는지 알고 싶다면, C와 D를 같은 무게로 세는 0.50이 이 사례의 목표에 맞는다. 업무 비용이 기록 하나마다 생기는 상황이라면 기록 비중을 반영한 0.25가 목적에 맞을 수도 있다.</p><p>
            어느 한쪽이 늘 옳지는 않으니, 평가 결과를 보기 전에 대상이 얼마나 자주 나타나고 실패 비용이 얼마인지 정해 둔다. 점수를 낮춰 보이려고 0.50 대신 0.25를 골라 보고한다면 같은 질문에 답한 것이 아니다.
          </p></div></section>

<section id="validation-terms" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 예행연습의 대상과 목표에 붙는 이름</h2><ValidationRiskViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>배포에서 새로 만나는 것은 deployment unit, 실패의 크기를 숫자로 바꾸는 규칙은 loss라고 부른다. 무엇을 어떤 분포와 무게로 평균낼지까지 정해 놓은 목표가 estimand다.</p></div><TermBreakdown title="역할을 알고 나서 붙이는 이름" items={[{"term": "Deployment distribution", "description": "실제 사용에서 대상과 조건이 얼마나 자주 나타나는가를 말한다.", "boundary": "과거 자료의 빈도와 저절로 같아지지는 않는다."}, {"term": "Cross-validation", "description": "자료 일부를 평가용으로 남기는 자리를 바꿔 가며 반복해 학습 절차를 평가한다.", "boundary": "분할 방식과 집계 단위는 목적에 맞춰 따로 정한다."}, {"term": "Validation risk", "description": "정해 둔 배포 단위의 손실을 평균내려는 위험 값이다.", "boundary": "한 번 관측한 점수는 미지의 기대값을 추정한 것이다."}]} /></section>

<section id="risk" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. C와 D의 평균을 학습 절차의 식으로</h2><ShortExplainer spec={CV_RISK} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>우리 사례의 학습 자료 D에는 A·B가 들어간다. 절차 A가 전처리와 학습을 실행해 모델 f_D를 만들면, 이 모델이 새 대상 Z인 C와 D를 예측한다. 환자 D라는 이름과 식에서 학습 자료를 뜻하는 기호 D는 다른 것이다.</p><p>C의 평균 손실은 (0+0+0)/3=0, D의 평균 손실은 1이다. 두 사람을 같은 확률로 뽑는 평가에서는 (0+1)/2=0.50이 되지만, 행을 고르게 뽑으면 C의 비중이 3/4이라 0.25가 된다. (가정)</p><p>아래 식은 학습 자료까지 다시 얻어 절차를 새로 돌린다고 보고 낸 평균이다. 이미 고정한 모델 하나를 평가할 때는 그 모델을 그대로 둔 채 새 대상만 평균낸다. 작은 자료로 학습한 여러 모델의 점수가 전체 자료로 다시 학습한 최종 모델의 위험과 정확히 같다는 보장은 없다.</p></div><ExplainedFormula
          question="validation risk 식에 training data와 새 배포 단위가 모두 들어가는 까닭은?"
          idea={<p>
            학습 절차 A는 training sample D를 model로 바꾼다. 배포 분포에서 새로 뽑은 Z에 그 model을 적용해 loss를 계산하고, D와 Z가 달라지는 경우를 모두 평균낸다.
          </p>}
          formula={String.raw`R_{\mathrm{deploy}}(A)=\mathbb E_{D,Z}[\ell(A(D),Z)]`}
          annotatedFormula={String.raw`\begin{aligned}f_D&=\underbrace{A(D)}_{\text{training data로 model을 학습}}\\e_{D,Z}&=\underbrace{\ell(f_D,Z)}_{\text{새 배포 단위에서 실패를 측정}}\\R_{\mathrm{deploy}}(A)&=\underbrace{\mathbb E_{D,Z}[e_{D,Z}]}_{\text{D와 Z의 변동을 평균}} \end{aligned}`} mobileFormula={String.raw`\begin{gathered}f_D=\underbrace{A(D)}_{\substack{\text{training data로}\\[2pt]\text{model을 학습}}}\\[9pt]e_{D,Z}=\underbrace{\ell(f_D,Z)}_{\substack{\text{새 배포 단위에서}\\[2pt]\text{실패를 측정}}}\\[9pt]R_{\mathrm{deploy}}(A)=\underbrace{\mathbb E_{D,Z}[e_{D,Z}]}_{\substack{\text{D와 Z의}\\[2pt]\text{변동을 평균}}}\end{gathered}`}
          operations={[
            { expression: String.raw`A(D)`, annotation: ["training sample을 입력해", "평가할 model을 생성"] },
            { expression: String.raw`\ell(f_D,Z)`, annotation: ["새 배포 단위의 prediction을", "업무 loss로 변환"] },
            { expression: String.raw`\mathbb E_{D,Z}`, annotation: ["가능한 학습 data와 배포 단위에 걸쳐", "절차의 평균 risk를 정의"] },
          ]}
          terms={[
            { symbol: "A", name: "Learning procedure", description: "전처리·학습·선택 규칙까지 담아 다시 실행할 수 있는 절차다." },
            { symbol: "D", name: "Training sample", description: "과거 분포에서 관측한 학습 data다." },
            { symbol: "Z", name: "Deployment unit", description: "운영에서 새로 예측하게 될 row·entity·period·site다." },
          ]}
          assumptions={["Loss와 averaging unit은 split 전에 고정한다.","D를 뽑는 학습 표본의 분포·크기와 Z를 뽑는 배포 분포를 명시한 절차 평균이다.", "Historical data가 미래 배포 분포를 어느 정도는 재현할 수 있어야 한다."]}
          interpretation="새 환자마다 같은 가중치를 주는 목표라면 C의 평균 0과 D의 평균 1을 평균해 0.50을 얻는다. 다만 이번 평가에서 나온 추정값일 뿐, 미지의 기대 위험 자체를 알아낸 것은 아니다."
        /></section>

<section id="paper-cv-foundation" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 공식 문서의 보지 못한 그룹 조건</h2><ShortExplainer spec={CV_PAPER} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>scikit-learn 1.7.2 문서 §3.1.2.4는 같은 대상에서 나온 반복 기록을 떼어 놓지 않으면 관측 사이의 독립 가정이 깨질 수 있다고 설명한다. 새 대상에 대한 평가라면 평가 대상이 짝이 되는 학습 집합에 나타나지 않아야 한다고 요구한다.</p></div><div id="source-unseen-groups" className="mt-8 scroll-mt-20"><CitationBlock source="scikit-learn 1.7.2 — grouped data" citeKey={1} href="https://scikit-learn.org/1.7/modules/cross_validation.html#cross-validation-iterators-for-grouped-data"><q>unseen groups</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>여기서는 C·D를 처음 보는 대상으로 삼았으니 C의 기록이 하나라도 A·B 쪽에 섞이면 이 요구를 어기게 된다. GroupKFold는 주어진 대상 식별자를 한꺼번에 옮겨 주는 도구다. 최종 집계까지 환자별 같은 무게로 바꿔 주지는 않아서 0.50 계산은 따로 구현한다.</p></div></div></section>

<section id="split-family" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 다음 달과 새 병원은 예행연습이 다르다</h2><SplitFamilyGridViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>행들이 서로 독립이고 같은 분포에서 왔다고 볼 수 있다면 일반 K-fold가 출발점이다. 새 대상이 질문이면 그룹을 통째로 격리하고, 미래 기간이 질문이면 과거로 학습해 이후를 평가하는 walk-forward를 쓴다. 새 병원의 미래를 묻는다면 대상 조건과 시간 조건을 함께 지킨다.</p><p>행 순서를 바꿔도 분포가 같다는 교환가능성만으로 독립성이 저절로 성립하지는 않으므로 어떤 의존성이 남는지 확인해야 한다. 대상 분리와 시간 방향 가운데 하나를 잘 지켰다고 누수가 모두 사라지지도 않는다.</p></div></section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 새 환경에서는 다시 확인할 것</h2><ShortExplainer spec={CV_BOUNDARY} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>나라가 새로 더해지거나 센서가 바뀌고 기록 정책이 달라지면 과거 자료가 새 사용 장면을 대표하지 못할 수 있다. 그럴 때는 새 기간·새 장소의 자료로 다시 평가하고 운영 중에 생기는 실패도 확인한다.</p><p>지금 계산한 0.50은 C·D 두 명의 결과다. 두 명만 보고 모든 새 환자의 위험을 정밀하게 알아냈다고 말할 수는 없으니, 대상 수와 기록 수를 함께 보고해야 근거가 얼마나 큰지 드러난다.</p></div><ContentBoundary article="cross-validation" /></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 평균을 바꾸면 무슨 질문이 바뀔까</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>C의 세 손실이 0이고 D의 한 손실이 1일 때 행 평균과 사람 평균은 각각 얼마일까? (답: 7절)</p><p>GroupKFold로 사람을 분리했다면 최종 점수도 저절로 사람별 같은 무게가 될까? (답: 8절)</p><p>다음 달의 기존 환자와 새 병원의 미래 환자에게는 어떤 분할 조건이 다르게 필요할까? (답: 9절)</p></div></section></div>; }
