import ShortExplainer from "@/components/viz/ShortExplainer";
import { OOF_CONTRACT, OOF_INSIDE, OOF_TERMS, OOF_POOL, OOF_PAPER, OOF_ESTIMAND } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { OofRiskViz } from "../cross-validation/viz/ModernCrossValidationViz";
import FoldWeightViz from "./viz/FoldWeightViz";
import OofSwapViz from "./viz/OofSwapViz";
import PooledAucViz from "./viz/PooledAucViz";
export default function Article() { return <div className="space-y-16"><section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 안 배운 행의 답을 모아 평가하기</h2><OofRiskViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>학습에 쓴 기록을 다시 맞힌 결과는 처음 보는 기록의 성능보다 좋게 보일 수 있다. 그러니 각 행을 평가할 때는 그 행을 배우지 않은 모델의 답을 받아야 한다.</p><p>자료를 나눠 서로 바꿔 가며 평가하면 모든 행에 이런 답이 붙는다. 여기서는 크기가 다른 두 묶음의 예측을 원래 행에 모아 전체 실패를 계산해 본다.</p></div><p className="font-semibold">답을 읽기 전에 세 가지를 먼저 예측해 보자.</p><ol className="list-decimal space-y-2 pl-6"><li>20행의 평균 손실 0.2와 80행의 0.4를 행별로 합치면 전체 평균은 0.36일까?</li><li>두 fold 평균을 같은 비중으로 평균한 0.30도 행마다 같은 무게를 준 결과일까?</li><li>각 행의 예측은 그 행을 학습에서 뺀 모델이 만들어야 할까?</li></ol><p>답은 <strong>예, 아니요, 예</strong>다. OOF 평가는 각 행을 보지 않은 모델의 답을 원래 행 ID에 붙인 뒤, 정해 둔 행 가중치로 다시 합친다.</p><ContentBoundary article="oof-risk-estimation" /></section>

<section id="black-box" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 한 묶음을 빼고 예측한 뒤 자리 바꾸기</h2><ShortExplainer spec={OOF_CONTRACT} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>자료 한 묶음은 평가용으로 빼 두고 나머지로 학습해, 빼 둔 행만 예측해서 원래 위치에 붙인다. 다른 묶음에서도 똑같이 한 다음 같은 행의 정답과 답을 견줘 처음 정한 가중치로 평균낸다.</p></div><ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2"><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">1</span><span>평가할 묶음을 학습에서 뺀다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">2</span><span>나머지로 배우고 뺀 행을 예측한다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">3</span><span>행 ID로 원래 위치에 붙인다</span></li><li className="border-l border-border pl-4"><span className="block text-sm text-muted-foreground">4</span><span>모든 행의 실패를 가중 평균한다</span></li></ol></section>

<section id="small-case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 20행과 80행의 실패 합치기</h2><OofSwapViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>자료 100행을 첫 20행과 나머지 80행으로 나눴다고 하자. 첫 모델은 80행으로 학습해 빼 둔 20행을 예측하고, 두 번째 모델은 20행으로 학습해 빼 둔 80행을 예측한다. (가정)</p><p>첫 평가의 평균 손실은 0.2, 둘째는 0.4라고 하자. 손실 합은 각각 4와 32다. 모든 행에 같은 무게를 주면 합계 36을 100으로 나눠 0.36이 되는데, 두 평균만 더해 2로 나누면 0.30으로 달라진다. (가정)</p></div></section>

<section id="inside-oof" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 예측마다 어느 행, 어느 학습 모델인지</h2><ShortExplainer spec={OOF_INSIDE} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>각 출력에는 행 ID와 평가 묶음 ID를 붙인다. 첫 20행의 출력은 학습 80행으로 만든 모델을, 나머지 80행은 반대쪽 모델을 가리켜야 한다. 전처리의 평균이나 단어장도 해당 학습 행에서만 만든다.</p><p>출력 파일이 처리 순서대로 나와도 정답은 행 ID로 맞춘다. 길이가 100이라고 누락·중복이 없다는 뜻은 아니어서, 평가 행마다 출력이 정확히 하나인지 검사한다.</p></div></section>

<section id="why-weight" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 묶음마다 같은 무게면 작은 묶음이 커진다</h2><FoldWeightViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>두 묶음에 절반씩 무게를 주면 전체 평균에서 첫 20행의 각 행은 1/40, 뒤 80행의 각 행은 1/160의 무게를 받는다. 첫 묶음의 한 행이 다른 묶음의 행보다 4배 크게 반영되는 셈이다. (가정)</p><p>행마다 같은 무게를 주려던 것이라면 각 행은 1/100이어야 한다. 묶음마다 같은 중요도를 주는 다른 목적도 있을 수 있지만, 그 목적을 미리 밝혀 두어야 0.30과 0.36을 헷갈리지 않는다.</p></div></section>

<section id="oof-terms" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 자신을 안 배운 답에 붙는 이름</h2><ShortExplainer spec={OOF_TERMS} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>그 행이 빠진 모델에서 얻은 답은 out-of-fold prediction, 줄여서 OOF 예측이라고 부른다. 평가 묶음의 번호는 fold ID이고, 모든 행의 손실을 다시 합쳐 구한 위험은 pooled OOF risk다.</p></div><TermBreakdown title="역할을 알고 나서 붙이는 이름" items={[{"term": "Row ID", "description": "예측을 원래 입력·정답과 짝지어 주는, 바뀌지 않는 행 식별자다.", "boundary": "출력 순서가 같겠거니 하지 않고 실제 대응을 확인한다."}, {"term": "OOF loss", "description": "그 행을 보지 않은 모델의 예측을 정답과 견준 손실이다.", "boundary": "학습에 쓴 행을 다시 예측한 값은 섞지 않는다."}, {"term": "Evaluation weight", "description": "각 행이나 대상이 전체 평가에서 차지하는 중요도다.", "boundary": "같은 행 가중치와 같은 대상 가중치는 다를 수 있다."}]} /></section>

<section id="pooling" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. 손실 합 4와 32를 원래 분모 100으로</h2><ShortExplainer spec={OOF_POOL} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>첫 모델의 평가 20행에서는 총 4, 두 번째 모델의 평가 80행에서는 총 32의 손실이 났다. 각 가중치가 w=1이면 분자는 4+32=36, 분모는 20+80=100이라 0.36이다. 두 fold 평균의 단순 평균인 0.30은 다른 무게를 쓴 결과다. (가정)</p><p>가중치가 달라지면 행별 가중 손실을 합산해 가중치 합으로 나눈다. 이 식에서는 가중치가 비음수이고 합이 양수여야 한다. 가중치를 모두 0으로 두면 분모가 없어 결과를 계산할 수 없다.</p></div><ExplainedFormula
          question="fold score의 단순 평균보다 pooled OOF risk가 필요한 까닭은?"
          idea={<p>
            Fold 크기가 다른데 fold 평균에 같은 weight를 주면 작은 fold의 행이 더 큰 영향력을 얻는다. 그래서 행별 loss와 업무 weight는 원래 단위 그대로 합친다.
          </p>}
          formula={String.raw`\widehat R_{\mathrm{OOF}}=\frac{\sum_i w_i\ell(y_i,\widehat y_i^{(-f(i))})}{\sum_i w_i}`}
          annotatedFormula={String.raw`\begin{aligned}\widehat y_i^{\mathrm{OOF}}&=\underbrace{A(D\setminus V_{f(i)})(x_i)}_{\text{row i의 fold를 제외해 prediction}}\\e_i&=\underbrace{\ell(y_i,\widehat y_i^{\mathrm{OOF}})}_{\text{같은 row의 target과 비교}}\\\widehat R_{\mathrm{OOF}}&=\underbrace{\frac{\sum_i w_ie_i}{\sum_iw_i}}_{\text{원래 row weight로 pooled 평균}}
\end{aligned}`}
          operations={[
            { expression: String.raw`D\setminus V_{f(i)}`, annotation: ["row i가 속한 fold 전체를 빼", "unseen training set을 생성"] },
            { expression: String.raw`\ell(y_i,\widehat y_i^{\mathrm{OOF}})`, annotation: ["OOF prediction을 target과 비교해", "행별 loss로 변환"] },
            { expression: String.raw`\sum_iw_ie_i/\sum_iw_i`, annotation: ["업무 weight를 적용하고", "전체 held-out rows로 정규화"] },
          ]}
          terms={[
            { symbol: String.raw`f(i)`, name: "Fold assignment", description: "Row i가 validation이 되는 fold 번호다." },
            { symbol: String.raw`\widehat y_i^{\mathrm{OOF}}`, name: "OOF prediction", description: "Row i를 보지 않은 model의 prediction이다." },
            { symbol: String.raw`w_i`, name: "Evaluation weight", description: "Metric이 row i에 주는 업무 weight다." },
          ]}
          assumptions={["모든 eligible row에 OOF prediction이 정확히 하나 있다.", "가중치 w_i는 비음수이고 전체 합이 양수다.","이 식은 행별 손실로 분해되는 가중 평균에 적용한다. AUC 같은 지표에는 이 식을 쓰지 않으며, 전체 OOF 계산에서는 점수를 서로 비교할 수 있는지도 따로 확인한다."]}
          interpretation="20행 평균 .2와 80행 평균 .4이면 equal-fold 평균은 .3, pooled row 평균은 (.2×20+.4×80)/100=.36이다."
        /></section>

<section id="paper-cv-estimand" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 논문의 행별 평균 식에 같은 손실 넣기</h2><ShortExplainer spec={OOF_PAPER} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>Bates·Hastie·Tibshirani의 arXiv v4 §2 식 (2)는 각 행을 뺀 모델의 오차 eᵢ를 모아 전체 행 수로 나눈다. 논문은 fold 크기가 같다고 가정하지만 행별 합산 자체를 확인하는 데는 쓸 수 있다. 이 글의 20/80 설계가 논문의 정리를 모두 그대로 만족한다는 뜻은 아니다.</p></div><div id="source-cv-mean" className="mt-8 scroll-mt-20"><CitationBlock source="Bates·Hastie·Tibshirani v4 §2, 식 (2)" citeKey={1} href="https://arxiv.org/html/2104.00673v4#S2"><q>ē = (1/n) ∑ᵢ eᵢ</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>같은 가중치에서 n=100, ∑eᵢ=4+32=36을 넣으면 ē=0.36이다. 원문은 이어서 학습·평가에 자료를 다시 쓰기 때문에 행과 fold의 오차가 서로 의존한다는 점을 다룬다. 그래서 독립 표본처럼 표준오차를 계산하면 구간이 너무 좁게 나올 수 있다.</p></div></div></section>

<section id="estimand" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 전체 자료로 다시 배운 모델은 별개</h2><ShortExplainer spec={OOF_ESTIMAND} /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>이 사례의 0.36은 학습 크기 80과 20인 두 모델의 평가를 섞은 값이다. 전체 100행으로 다시 학습한 최종 모델은 어느 쪽과도 같지 않으니, 그 모델의 미래 손실이 정확히 0.36이라고 단정할 수 없다.</p><p>논문은 동분산 Gaussian 선형 모형과 OLS, 제곱 손실 등의 조건에서 CV의 추정 대상이 특정 최종 모델의 오차와 어떻게 다른지 엄밀히 분석한다. 일반 학습기에서도 어떤 절차와 학습 크기를 평가했는지 밝혀야 한다는 교훈은 가져올 수 있지만, 그 정리를 모든 모델의 정확한 등식으로 넓히지는 않는다.</p></div></section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 순위 지표에는 행 평균식이 안 통한다</h2><PooledAucViz /><div className="prose prose-neutral max-w-none dark:prose-invert"><p>AUC는 양성과 음성의 점수 순서를 견주는 지표라 행별 손실 평균식으로 분해되지 않는다. 두 fold의 음성·양성 점수가 각각 [0.1,0.2]와 [0.8,0.9]라면 AUC는 둘 다 1이다. 그런데 합치면 네 양성·음성 비교 중 셋만 맞아 pooled AUC는 0.75가 된다. 서로 다른 모델은 점수 범위가 달라질 수 있다는 것을 보이는 경계 사례다. (가정)</p><p>scikit-learn 1.7.2 cross_val_predict 문서도 모은 예측으로 낸 지표가 다른 교차검증 방식과 일반적으로 같지 않다고 설명한다. 전체 벡터로 계산했다고 늘 더 올바른 추정량이 되는 것은 아니다. 목표 지표의 의미와 점수를 비교할 수 있는지를 확인하고, 학습 자료가 겹치는 fold를 독립 반복처럼 다루지 않는다.</p></div><div id="paper-oof-api" className="mt-8 scroll-mt-20"><CitationBlock source="scikit-learn 1.7.2 — cross_val_predict" citeKey={1} href="https://scikit-learn.org/1.7/modules/generated/sklearn.model_selection.cross_val_predict.html"><q>may not be a valid way to measure generalization performance</q></CitationBlock><div className="prose prose-neutral max-w-none dark:prose-invert"><p>0.36은 어디까지나 명시한 행 평균 손실을 계산한 결과다. AUC처럼 모델 사이의 점수를 견주는 지표에 같은 해석을 저절로 옮기지는 않는다.</p></div></div></section>

<section id="prediction-questions" data-teach-level="review" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 어느 평균, 어느 모델의 점수일까</h2><div className="prose prose-neutral max-w-none dark:prose-invert"><p>20행 평균 0.2와 80행 평균 0.4의 손실 합과 전체 행 평균은 각각 얼마일까? (답: 7절)</p><p>전체 100행으로 다시 학습한 모델의 미래 손실이 반드시 0.36이라고 할 수 있을까? (답: 9절)</p><p>두 fold의 AUC가 모두 1인데 합친 AUC가 0.75가 되는 예에서는 어떤 경계가 드러날까? (답: 10절)</p></div></section></div>; }
