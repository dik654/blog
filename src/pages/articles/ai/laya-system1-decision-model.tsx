import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import LayaSystem1DecisionModelViz from "./laya-system1-decision-model/viz/LayaSystem1DecisionModelViz";
import LayaDecisionPathViz from "./laya-system1-decision-model/viz/LayaDecisionPathViz";
import ScoringRuleViz from "./laya-system1-decision-model/viz/ScoringRuleViz";
import RlcdSampleViz from "./laya-system1-decision-model/viz/RlcdSampleViz";
import CalibrationViz from "./laya-system1-decision-model/viz/CalibrationViz";
import RouterCascadeViz from "./laya-system1-decision-model/viz/RouterCascadeViz";
import BenchmarkBaselineViz from "./laya-system1-decision-model/viz/BenchmarkBaselineViz";
import LayaPathLocator, { LayaPathReturn } from "./laya-system1-decision-model/LayaPathLocator";
import { codeRefs } from "./laya-system1-decision-model/codeRefs";
import { layaTrees } from "./laya-system1-decision-model/fileTree";

const prose = "prose prose-neutral max-w-none dark:prose-invert";

export default function LayaSystem1DecisionModelArticle() {
  const sidebar = useCodeSidebar();
  const code = (key: string, label: string) => (
    <CodeViewButton label={label} onClick={() => sidebar.open(key, codeRefs[key])} />
  );

  return (
    <>
      <div className="space-y-16">
        <LayaPathLocator />

        <section id="overview" data-teach-level="S" className="scroll-mt-20">
          <h2 className="mb-4 text-2xl font-bold">전체 경로</h2>
          <p className="max-w-3xl text-sm leading-7 text-muted-foreground">
            아래 그림에서 같은 청구 문의를 왼쪽부터 따라가면, Router가 checkpoint를 고르는 일과 모델이 선택지 확률을 계산하는 일이 분리되어 보입니다.
          </p>

          <LayaDecisionPathViz />

          <div className={prose}>
            <p>
              &quot;3월에 두 번 청구됐어요. 오늘 환불해 주지 않으면 해지하겠습니다.&quot;라는 문의가 왔다고 합시다. 서비스가 알고 싶은 것은 세 가지입니다. 어느 부서로
              보낼지, 얼마나 급한지, 해지하겠다고 말했는지입니다. 이 일을 생성형 LLM에 맡기면 모델이 답을 글로 쓰고, 서비스는 그 글을 다시 파싱해야 합니다. 글이 형식을 벗어나면
              파싱이 실패하고 token을 하나씩 만드는 시간도 듭니다.
            </p>
            <p>
              Laya는 Convai Innovations가 Apache 2.0으로 공개한 모델로, 이 일을 생성 없이 처리합니다. 상태 글과 질문·선택지를 한 줄로
              이어 encoder에 넣고 선택지마다 붙인 [MASK] 자리의 점수를 그 질문 안에서 softmax하는 분류기입니다.
            </p>
            <p>
              선택지를 입력으로 받으므로 질문의 선택지 수가 바뀌어도 출력 head를 다시 만들 필요는 없습니다. 하지만 새 업무에서 정확하다는 뜻은 아닙니다. 학습 보상은
              strictly proper scoring rule을 사용하지만, 공개 checkpoint의 확률도 그대로 믿지 않고 별도 데이터로 보정해야 합니다.
            </p>
            <p>
              이 글은 청구 문의 하나를 따라 checkpoint 선택, 시퀀스 구성, marker 점수, 학습 보상, 확률 보정을 차례로 봅니다. 내부 계산은 보관해 둔 GitHub 커밋
              432312b와 Hugging Face 리비전 7b928d8의 원문으로 증명하고, 현재 사용 경계는 2026년 10월 24일 공개된 v0.4.15와 독립 평가를 따로 대조합니다.
            </p>
          </div>

          <aside className="not-prose mt-8 border border-border bg-muted/20 p-4 text-xs leading-6 text-muted-foreground">
            <strong className="text-foreground">근거 경계</strong>
            <p className="mt-1">
              구조와 수식은 고정한 원문에서 확인했습니다. 제작사 정확도·지연·ECE는 제작사 측정이고, 이 글은 checkpoint를 실행하지 않았습니다. 외부 논문의 paired evaluation은 별도 연구 결과로만 다룹니다.
            </p>
          </aside>
        </section>

        <section id="black-box" data-teach-level="B" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">질문과 답</h2>
          <div className={prose}>
            <p>
              입력은 둘입니다. 하나는 판단할 대상인 상태로, 글이나 이메일이나 JSON입니다. 다른 하나는 질문 묶음이고 질문마다 유형이 있습니다. choice는 정해 준 선택지
              중 하나를, score는 순서가 있는 단계 중 어디쯤인지를, noul은 예·아니오를 묻습니다.
            </p>
            <p>
              출력은 질문마다 확률입니다. choice는 선택지별 확률과 가장 큰 선택지, score는 단계별 확률과 그 기대값, noul은 예일 확률을 돌려줍니다. 글을 만들지 않으므로
              파싱할 문자열이 없고 모든 질문을 한 번의 forward pass로 답합니다. 카드는 T4 GPU에서 질문 하나에 39.5 ms(English)라고 적습니다.
            </p>
          </div>
        </section>

        <section id="small-case" data-teach-level="0" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">문의 하나, 질문 세 개</h2>
          <div className={prose}>
            <p>
              카드의 예제와 같은 질문 세 개를 씁니다. department는 choice이고 선택지가 billing·technical·other 세 개입니다. urgency는 score이고 단계가 &quot;급하지
              않음&quot;, &quot;곧&quot;, &quot;막힘&quot; 세 개입니다. churn_risk는 noul이고 &quot;해지하겠다고 말했는가&quot;를 묻습니다.
            </p>
            <p>
              모델이 department에서 billing을 0.916, urgency의 세 단계를 0.04·0.08·0.88, churn_risk를 0.73으로 냈다고 둡니다. 이 숫자들은 계산을 따라가기 위한
              가정입니다. urgency는 단계 번호 0·1·2의 기대값으로 답하므로 0.08 + 2 × 0.88 = 1.84가 됩니다. (가정)
            </p>
            <p>
              같은 상태에 질문이 세 개라면 상태 글도 세 번 읽힐까요? 그리고 선택지가 세 개가 아니라 77개라면 어떻게 될까요? 다음 절이 그 구조를 그림으로 봅니다.
            </p>
          </div>
        </section>

        <section id="sequence" data-teach-level="1" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">입력 시퀀스</h2>
          <div className={prose}>
            <p>
              질문 하나는 encoder에 들어가는 한 줄이 됩니다. 앞에 질문 유형과 지시문이 오고 그 뒤에 선택지마다 [MASK] 하나와 선택지 글이 이어지며 마지막에 상태 글이
              붙습니다. 질문 세 개는 같은 상태 글을 붙인 세 줄이 되어 한 batch로 함께 계산됩니다. 상태 글을 token으로 바꾸는 일은 한 번만 하고 줄마다 다시 씁니다.
            </p>
            <p>
              English checkpoint는 한 줄이 512 token이고 <code>head_max_len</code> 기본값은 192입니다. 하지만 192는 실제 질문 길이가 아니라 option prompt를
              만들 때 쓰는 목표 상한입니다. 상태 글이 쓸 자리는 <code>512 − 실제 head 길이 − 끝 [SEP] 1칸</code>으로 계산해야 합니다.
            </p>
            <p>
              선택지가 적으면 실제 head가 192보다 짧아 상태 공간이 더 큽니다. 반대로 선택지가 많으면 선택지당 4-token 하한 때문에 실제 head가 192를 넘을 수 있습니다.
              공식 v0.4.15 문서의 English 77-option 예에서는 head가 319 token이 되어 상태에 192 token만 남습니다.
            </p>
          </div>
          <LayaSystem1DecisionModelViz />
          <CalculationWalkthrough
            title="한 줄의 token 예산"
            question="실제 head 길이가 바뀌면 상태 글이 읽히는 범위는 어떻게 달라지나요?"
            scope="English 기본 max_len 512와 v0.4.15 공식 문서의 3-option·77-option 예를 비교합니다. 이 글에서 checkpoint를 실행하지는 않았습니다."
            steps={[
              { label: "상태 공간 식", expression: "512 − head_len − 1", result: "실제 head 길이에 따라 변함", reason: "끝의 [SEP] 한 칸을 빼며 head_max_len 자체를 대입하지 않습니다." },
              { label: "3-option 예", expression: "512 − 48 − 1", result: "463 token", reason: "공식 문서의 기본 department 질문은 실제 head가 48 token입니다." },
              { label: "77-option 배분", expression: "max(4, (192 − 16) ÷ 77)", result: "선택지당 4 token", reason: "몫은 2지만 선택지당 하한 4가 적용됩니다." },
              { label: "이름에 남는 token", expression: "4 − 1([MASK])", result: "3 token", reason: "선택지 앞의 [MASK]도 네 칸 안에 들어갑니다." },
              { label: "77-option head", expression: "실제 head_len = 319", result: "상태 512 − 319 − 1 = 192", reason: "4-token 하한 때문에 head가 목표 상한 192를 넘습니다." },
            ]}
            conclusion="상태 공간은 고정된 319 token이 아닙니다. 질문이 짧으면 463 token까지 읽지만, 77개 선택지를 한 번에 넣으면 192 token만 남고 이름도 3 token으로 잘립니다."
            caveats={["제작사는 Banking77(77개)에서 정확도 0.425를 보고하며 option budget을 원인으로 듭니다.", "head_max_len과 max_len을 늘리거나 shortlist·두 단계 질문을 쓸 수 있지만, 정확도와 비용은 다시 측정해야 합니다."]}
          />
          <div className="flex flex-wrap gap-2">
            {code("build-head", "질문 부분과 선택지 예산")}
            {code("build-sequence", "상태 글을 붙이고 자르는 곳")}
          </div>
        </section>

        <section id="why-markers" data-teach-level="2" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Marker 방식</h2>
          <div className={prose}>
            <p>
              일반적인 BERT 분류기는 마지막에 class 수만큼 출력 칸이 있는 head를 붙입니다. billing·technical·other 세 칸으로 학습하면 sales를 추가할 때 head를 바꾸고
              다시 학습해야 합니다. <Link to="/cs/ai/bert-task-heads#task-head">BERT task head</Link>가 그 구조입니다.
            </p>
            <p>
              Laya는 선택지를 입력 글로 넣고 선택지마다 붙인 [MASK] 자리의 hidden vector를 같은 scorer에 통과시켜 점수 하나씩을 얻습니다. 출력 칸의 수는 그 질문에
              넣은 [MASK]의 수이므로, sales를 추가하려면 선택지 글 하나를 더 넣으면 됩니다. softmax는 그 질문의 [MASK]끼리만 합니다.
            </p>
            <p>
              생성형 LLM과 비교하면 출력이 처음부터 확률 분포라는 점이 다릅니다. LLM에게 JSON으로 답하게 하면 형식을 지키게 하는 별도 장치가 필요한데,{" "}
              <Link to="/cs/ai/structured-generation-serving">구조화 생성</Link>이 그 장치를 다룹니다. Laya는 그 대신 고를 수 있는 답의 모양을 처음부터 질문 유형으로
              제한했습니다. 자유로운 글이 필요한 일은 할 수 없습니다.
            </p>
          </div>
        </section>

        <section id="names" data-teach-level="3" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">이름과 범위</h2>
          <div className={prose}>
            <p>
              선택지마다 점수를 읽는 자리인 [MASK]를 카드는 option marker라고 부릅니다. encoder 위에 얹어 marker의 점수를 내는 transformer 2층과 scorer를 decision head라고
              부릅니다. encoder는 English가 ModernBERT-large, multilingual이 mmBERT-base입니다.
            </p>
            <p>
              choice·score·noul 세 유형은 카드가 typed question이라고 부르는 단위입니다. 제작사는 이 모델을 사람이 빠르게 직관으로 판단하는
              &quot;System 1&quot;에 빗대어 System 1 decision model이라고 부르지만 이 글은 그 비유를 메커니즘의 근거로 쓰지 않습니다. (가정)
            </p>
          </div>
        </section>

        <section id="trace" data-teach-level="4" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">한 요청의 내부</h2>
          <div className={prose}>
            <p>
              요청이 오면 Router가 먼저 어느 checkpoint로 보낼지 정합니다. 문의가 영어 라틴 문자이면 English, 다른 문자나 다른 언어이면 multilingual로 보냅니다. 다음에
              질문 세 개를 세 줄로 만들고 encoder와 decision head를 한 번 통과시킵니다.
            </p>
            <p>
              줄마다 marker 위치의 hidden을 모아 scorer로 점수를 내고 그 질문의 marker끼리만 softmax합니다. 이때 (질문 유형, 선택지 수)마다 저장된
              temperature로 점수를 나눕니다. department는 choice:3-5 칸의 1.760, churn_risk는 noul:2 칸의 1.983입니다. 마지막으로
              유형별 답을 만듭니다. urgency는 단계 번호의 기대값 1.84를 돌려줍니다.
            </p>
            <p>
              답에는 confidence가 두 가지 붙습니다. answer_confidence는 가장 큰 확률이고, choice·score의 confidence는 분포가 얼마나 몰렸는지를 엔트로피로 잰 값입니다.
              temperature로 맞추는 것은 앞의 것뿐이라 둘을 같은 문턱으로 비교하지 않습니다.
            </p>
            <h3 id="candidate-probability" className="scroll-mt-20">선택지 점수를 보면 어떤 판단을 더 할 수 있나요?</h3>
            <p>
              청구 담당과 기술 담당의 점수가 비슷하다면, 결제 오류인지 기기 고장인지 되묻는 경로를 만들 수 있습니다.
              이때 비교하는 대상은 애플리케이션이 넣은 업무 선택지입니다. 생성 설정의 <code>top_k</code>는 다음에 출력할
              토큰의 후보를 제한합니다. 따라서 “업무 후보 세 개와 점수를 보여 달라”는 프롬프트만으로
              모델 내부의 다음 토큰 확률이 공개되지는 않습니다. 출력 문자열로 적힌 숫자는 그 생성 경로와 검증 방법을 먼저 확인해야 합니다.
            </p>
            <p>
              후보 전체에서 계산한 확률이 청구 0.6, 기술 0.3, 기타 0.1이라고 가정하겠습니다.
              상위 두 항목만 화면에 보여 주면 0.6과 0.3을 그대로 표시할 수 있습니다.
              두 값의 합으로 다시 나누면 청구는 0.6 ÷ 0.9 = 약 0.667이 됩니다.
              이 값의 분모는 표시한 두 후보입니다. 원래 세 후보 사이에서 계산한 0.6과는 질문의 범위가 달라졌습니다. (가정)
            </p>
            <p>
              선택지 자체를 줄여 모델을 다시 실행하면 입력과 점수도 바뀔 수 있습니다. 후보 목록과 순서, 질문 문구를 버전으로 남겨야
              같은 기준의 점수를 비교할 수 있습니다. 확률이 0.9인 요청을 자동 처리하려면, 같은 조건에서 0.9 부근의 점수를 받은
              요청이 실제로 얼마나 맞았는지 확인하는 보정 과정이 필요합니다.
            </p>
            <p>
              토큰 샘플링 설정과 반환 점수의 정의는 Transformers의 생성 API에서 확인할 수 있습니다.{" "}
              <a href="https://huggingface.co/docs/transformers/main_classes/text_generation">Transformers 공식 문서</a>
            </p>
          </div>
          <div className="flex flex-wrap gap-2">{code("decode-answers", "temperature로 나누고 답을 만드는 곳")}</div>
        </section>

        <section id="model-source" data-teach-level="5" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">모델 구조</h2>
          <div className={prose}>
            <p>
              common.py 574–658행의 DecisionModel이 구조 전체입니다. encoder의 출력에 질문 유형 embedding을 더하고 PyTorch
              TransformerEncoderLayer 두 층을 통과시킨 뒤, marker 위치의 hidden만 골라 LayerNorm·Linear·GELU·Linear로 점수 하나를
              만듭니다. 다른 질문의 자리는 −1e4로 막아 softmax에서 빠집니다.
            </p>
            <p>
              hidden 크기는 ModernBERT-large의 1024입니다. 카드의 421M은 encoder 395M과 head를 더한 값인데, 아래 장부처럼 head의 크기를 세어 보면 약 26M이 나와 합이
              맞습니다. head는 처음부터 학습했고 encoder도 함께 미세조정했다고 카드는 적습니다.
            </p>
          </div>
          <CalculationWalkthrough
            title="decision head의 parameter 수"
            question="encoder 395M에 무엇을 더해 421M이 되나요?"
            scope="common.py의 층 정의에서 weight와 bias를 근사로 셉니다. LayerNorm 같은 작은 항은 반올림 안에 들어갑니다. 이 글의 계산입니다."
            steps={[
              { label: "attention", expression: "4 × 1024 × 1024", result: "약 4.2M", reason: "query·key·value·출력 투영 네 개가 d×d입니다." },
              { label: "feed-forward", expression: "2 × 1024 × 4096", result: "약 8.4M", reason: "dim_feedforward가 4d이고 들어가고 나오는 두 행렬이 있습니다." },
              { label: "head 한 층", expression: "4.2M + 8.4M + bias·norm", result: "약 12.6M", reason: "transformer 층 하나의 합입니다." },
              { label: "두 층과 scorer", expression: "2 × 12.6M + 1.05M + 0.26M", result: "약 26.5M", reason: "scorer의 d×d Linear와 act head의 (d+4)×256이 더해집니다." },
              { label: "전체", expression: "395M + 26.5M", result: "약 421M", reason: "카드의 421M과 맞습니다." },
            ]}
            conclusion="Laya의 크기는 거의 encoder이고 decision head는 그 위의 6% 정도입니다."
            caveats={["encoder 395M은 카드의 값입니다.", "multilingual은 mmBERT-base 위에 같은 구조의 head를 얹어 전체 322M입니다."]}
          />
          <div className="flex flex-wrap gap-2">{code("decision-model", "DecisionModel 전체")}</div>
        </section>

        <section id="rlcd" data-teach-level="5" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">학습 보상</h2>
          <div className={prose}>
            <p>
              확률을 내는 모델에 정답만 맞히면 1점을 주면, 0.6이라고 하든 0.99라고 하든 같은 점수를 받습니다. 그러면 모델이 확률을 정직하게 낼 이유가 없습니다. 실제로
              맞을 확률을 그대로 보고할 때만 기대 점수가 가장 큰 채점 규칙을{" "}
              <Link to="/cs/ai/classification-metrics#proper-score">strictly proper scoring rule</Link>이라고 부릅니다.
            </p>
            <p>
              Laya는 이 규칙을 강화학습의 보상으로 쓰고 이 방식을 RLCD(Reinforcement Learning for Calibrated Decisions)라고 부릅니다. 보상은 log score에 구면 score를
              더하고, 순서가 있는 score 유형에는 누적분포 차이(RPS)를 뺍니다. 참 확률 0.7인 예·아니오 질문에서 0.7을 보고하면 log score의 기대값이 −0.611, 0.9를 보고하면
              −0.765입니다.
            </p>
          </div>
          <ExplainedFormula
            question="보고한 분포 q는 어떤 보상을 받나요?"
            idea={<p>정답 쪽 확률의 log와 정답 쪽 확률을 분포 길이로 나눈 값을 더하고, 순서형 질문이면 누적분포가 얼마나 어긋났는지를 뺍니다.</p>}
            formula={String.raw`r(q,y)=\log q_y+w_{\mathrm{sph}}\frac{q_y}{\lVert q\rVert}-w_{\mathrm{rps}}\frac{\sum_k (Q_k-Y_k)^2}{K-1}`}
            annotatedFormula={String.raw`r(q,y)=\underbrace{\log q_y}_{\text{정답 쪽 확률의 log}}+w_{\mathrm{sph}}\underbrace{\frac{q_y}{\lVert q\rVert}}_{\text{구면 score}}-w_{\mathrm{rps}}\underbrace{\frac{\sum_k (Q_k-Y_k)^2}{K-1}}_{\text{score 유형만: 누적분포 차이}}`}
            operations={[
              { expression: String.raw`\log q_y`, annotation: ["정답에 준 확률이 작을수록", "크게 깎는 log score입니다."] },
              { expression: String.raw`q_y/\lVert q\rVert`, annotation: ["정답 쪽 확률을 분포 길이로 나눠", "완만하게 채점합니다."] },
              { expression: String.raw`\sum_k (Q_k-Y_k)^2/(K-1)`, annotation: ["단계형 질문에서 누적분포 차이를 빼", "가까운 단계를 덜 깎습니다."] },
            ]}
            terms={[
              { symbol: "q", name: "보고 분포", description: "모델이 선택지마다 낸 확률입니다." },
              { symbol: "y", name: "정답", description: "학습 표본의 답입니다. 교사 모델의 부드러운 분포일 수도 있습니다." },
              { symbol: String.raw`w_{\mathrm{sph}}`, name: "구면 가중치", description: "train.py 기본값 0.75, proper_reward 함수의 기본값은 0.5입니다." },
              { symbol: "Q, Y", name: "누적분포", description: "단계 순서대로 확률을 더한 값입니다." },
            ]}
            assumptions={["log와 구면 score는 각각 strictly proper이고 양수 가중합도 그렇습니다.", "정직한 보고가 기대 보상을 최대로 한다는 것은 학습 목표의 성질이지 결과 모델의 보정을 보장하지 않습니다."]}
            interpretation="참 확률 0.7에서 0.7을 보고하면 −0.611 + 0.75 × 0.762 = −0.040, 0.9를 보고하면 −0.765 + 0.75 × 0.729 = −0.218입니다."
          />
          <ScoringRuleViz />
          <div className={prose}>
            <p>
              강화학습 부분은 다음 순서로 돕니다. 현재 logit에 평균 0인 Gaussian noise를 더해 표본 4개를 만들고 표본마다 보상을 매긴 뒤 표본 평균보다 나은 표본
              쪽으로 logit을 옮깁니다. 아래 절차의 note는 표본 2개짜리 작은 예를 따라갑니다. 코드의 기본값은 4개입니다.
            </p>
          </div>
          <RlcdSampleViz />
          <AlgorithmBlock
            title="RLCD 한 batch (train.py rlcd_loss)"
            input={["질문 하나의 logit (no 0.0, yes 0.4)", "정답 yes, 표본 수 S, noise 크기 σ = 0.4"]}
            steps={[
              { code: "ε_s ~ N(0, σ²)을 선택지 위에서 평균 0으로 맞춘다", note: "두 선택지면 (−a, +a) 꼴입니다. 예: 표본1 a = +0.3, 표본2 a = −0.3." },
              { code: "z_s = logit + ε_s, q_s = softmax(z_s)", note: "표본1 z = (−0.3, 0.7)로 yes 0.731, 표본2 z = (0.3, 0.1)로 yes 0.450입니다." },
              { code: "r_s = proper_reward(q_s, 정답)", note: "log + 0.75·구면으로 표본1 0.391, 표본2 −0.323입니다." },
              { code: "adv_s = (r_s − mean(r)) / std(r)", note: "평균 0.034를 빼고 표준편차로 나눠 +0.707, −0.707입니다." },
              { code: "loss = −mean(adv_s · log N(z_s; logit, σ²)) + soft CE", note: "좋은 표본1의 방향(yes logit 위로)으로 끌고 나쁜 표본2의 방향에서 밀어내므로 둘 다 yes logit을 올립니다." },
              { code: "epoch마다 σ를 0.4에서 0.1로 줄인다", note: "sigma_at이 선형으로 줄여 뒤로 갈수록 탐색 폭이 좁아집니다." },
            ]}
            output="정답 쪽 logit이 오른 모델. 보상이 proper하므로 확률을 부풀리는 방향의 표본은 평균보다 낮은 보상을 받습니다."
          />
          <div className={prose}>
            <p>
              손실에는 정책 경사 항과 함께 목표 분포에 대한 soft cross-entropy가 더해집니다. cross-entropy도 log score이므로 proper한 목표입니다. train.py 머리말은
              typed-decisions 과제에서 정책 경사 항을 더해도 soft cross-entropy만 쓸 때보다 나아지지 않았다고 적습니다(#741). 그래서 &quot;강화학습이라 보정된다&quot;보다
              &quot;proper한 목표로 학습했다&quot;가 더 정확한 요약입니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {code("proper-reward", "proper_reward 원문")}
            {code("rlcd-loss", "rlcd_loss 원문")}
            {code("sigma-schedule", "표본 수·σ 기본값")}
          </div>
        </section>

        <section id="calibration" data-teach-level="6" data-calculation-explained className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">확률 보정</h2>
          <div className={prose}>
            <p>
              proper한 목표로 학습했어도 결과 모델이 보정되어 있다는 보장은 없습니다. 카드는 출시 checkpoint가 과신한다고 적고 질문 유형과 선택지 수의 칸마다
              temperature 하나를 다시 맞추면 English의 평균 ECE가 0.466에서 0.081로, multilingual은 0.314에서 0.106으로 내려간다고
              보고합니다.
            </p>
            <p>
              temperature T는 softmax 전에 logit을 T로 나누는 수입니다. noul:2 칸의 T는 1.983이라 logit 차이 2.0이 1.008로 줄고, 예일 확률이 0.881에서 0.733으로
              내려갑니다. calibrate.py는 보정 표본의 음의 log 우도를 최소화하는 T를 LBFGS로 찾고 0.5~5 범위로 자릅니다. 일반적인 temperature scaling은{" "}
              <Link to="/cs/ai/image-probability-decisions#temperature">이미지 확률 판단</Link>에서 다룹니다.
            </p>
            <p>
              출시 설정에는 이상한 칸도 있습니다. choice:11+의 T는 0.1006이라 logit을 오히려 10배 키웁니다. common.py의 주석은 이 값이 0.24인 최고
              확률을 0.9999로 부풀린다고 적고 그래서 0.5보다 작은 T를 쓰지 않고 0.5로 묶습니다. 0.5로 묶어도 같은 0.24가 0.4993이 되므로 선택지가 11개 이상인
              질문의 확률로 문턱을 정하면 안 됩니다.
            </p>
          </div>
          <CalibrationViz />
          <CalculationWalkthrough
            title="temperature와 ECE"
            question="T = 1.983은 확률을 얼마나 낮추고, 보정이 잘 됐는지는 어떻게 재나요?"
            scope="noul 질문 하나와 답 10개짜리 가상의 묶음입니다. ECE 칸은 코드처럼 15개지만 예에서는 두 칸만 찹니다. (가정)"
            steps={[
              { label: "보정 전", expression: "σ(2.0)", result: "0.881", reason: "yes와 no의 logit 차이 2.0을 sigmoid에 넣은 값입니다." },
              { label: "T로 나누기", expression: "2.0 ÷ 1.983", result: "1.008", reason: "noul:2 칸의 출시 temperature입니다." },
              { label: "보정 후", expression: "σ(1.008)", result: "0.733", reason: "확신이 0.881에서 0.733으로 내려갑니다." },
              { label: "ECE 첫 칸", expression: "0.5 × |0.95 − 0.6|", result: "0.175", reason: "답 10개 중 5개가 평균 확신 0.95인데 3개만 맞았습니다." },
              { label: "ECE 둘째 칸", expression: "0.5 × |0.65 − 0.6|", result: "0.025", reason: "나머지 5개는 평균 확신 0.65에 3개가 맞았습니다." },
              { label: "ECE", expression: "0.175 + 0.025", result: "0.2", reason: "칸의 비중을 곱해 확신과 정답률의 차이를 더합니다." },
            ]}
            conclusion="T가 1보다 크면 확신을 낮추고, ECE는 그 확신이 실제 정답률과 얼마나 어긋나는지를 잽니다."
            caveats={["ECE 0.466→0.081은 제작사가 보고한 값입니다.", "calibrate.py는 표본이 적은 칸은 맞추지 않고 1.0이나 유형 단위 값을 씁니다."]}
          />
          <div className="flex flex-wrap gap-2">
            {code("fit-temperature", "temperature를 맞추는 LBFGS")}
            {code("shipped-temps", "출시된 temperature 표")}
            {code("temp-clamp", "0.5 미만을 거부하는 이유")}
            {code("ece-score", "ECE 계산")}
          </div>
        </section>

        <section id="router" data-teach-level="6" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">Checkpoint 선택</h2>
          <div className={prose}>
            <p>
              Hugging Face 저장소에는 checkpoint가 셋 있습니다. English(ModernBERT-large, 421M, 512 token), multilingual(mmBERT-base, 322M, 1024 token, 8,192까지
              확장), typed-decisions(English를 네 가지 업무 흐름으로 미세조정)입니다. Router는 이 중 하나를 요청마다 고릅니다.
            </p>
          </div>
          <RouterCascadeViz />
          <div className={prose}>
            <p>
              카드는 English checkpoint가 크메르어에서 정답률 0.000을 내면서 확신은 0.952였다고 적습니다. 틀리면서도 확신하므로 확신도 문턱으로는 걸러지지
              않습니다. 그래서 Router는 forward 전에 실행할 checkpoint를 따로 고릅니다. v0.4.15에서는 <code>model</code>, <code>task</code>, 선택적으로 켠 업무 자동
              선택, <code>lang</code>, 애플리케이션의 언어 힌트, 내장 문자·언어 분석 순서로 확인하며 먼저 일치한 규칙을 사용합니다.
            </p>
            <p>
              짧거나 모호한 글에서 언어를 확정하지 못하면 0.4.0부터 기본값인 multilingual로 보냅니다. <code>route()</code>는 모델을 올리지 않고 선택한
              <code>model</code>과 <code>reason</code>, 검출 정보를 돌려주므로 추론 전에도 선택 근거를 확인할 수 있습니다.
            </p>
            <p>
              checkpoint는 처음 쓸 때 내려받고 메모리에 올립니다. 기본 Router는 Agent를 두 개까지 상주시켜 보통 English와 multilingual을 함께 유지합니다. typed-decisions까지
              섞으면 작은 <code>max_loaded</code>에서 축출과 재로딩이 생길 수 있습니다. 모델 전환 시간은 설치·cache·장치에 따라 달라지므로 운영 환경에서 따로 재야 합니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">{code("route", "checkpoint를 고르는 순서")}</div>
          <div className="not-prose my-8">
            <CitationBlock source="Laya v0.4.15 · Routing" citeKey={3} href="https://github.com/NandhaKishorM/laya/blob/v0.4.15/docs/routing.md">
              <code>route()</code>의 우선순위, multilingual 기본값, lazy load와 기본 상주 Agent 수 2개를 확인했습니다. 이 문서는 2026년 10월 24일 공개된 v0.4.15에 고정했습니다.
            </CitationBlock>
          </div>
        </section>

        <section id="benchmarks" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">성능 경계</h2>
          <BenchmarkBaselineViz />
          <div className={prose}>
            <p>
              카드가 앞세우는 0.766은 typed-decisions 과제의 학습 분할로 미세조정한 checkpoint의 정확도입니다. 같은 2,000개 결정에서 기본 English checkpoint는 0.362,
              multilingual은 0.3515였습니다. 무작위가 0.318, 질문마다 가장 흔한 답을 고르는 기준이 0.461이므로 기본 checkpoint는 이 과제에서 다수 class보다 낮습니다.
              카드도 Laya를 &quot;미세조정할 빠른 바탕&quot;이라고 적습니다.
            </p>
            <p>
              비교 대상인 TypeSafe Jev의 수치는 제3자가 공개한 값이며 Laya 제작사가 직접 재지 않았고 표본과 prompt도 다르다고 카드가 밝힙니다. 그 표에서 Laya는
              AG News 0.950 대 0.910으로 앞서지만 선택지 77개인 Banking77에서는 0.425 대 0.870으로 뒤집힙니다. 4절처럼 선택지 하나에 4 token만 주고
              [MASK]를 뺀 이름에는 3 token만 남는 제약이 그
              이유입니다.
            </p>
            <p>
              2026년 10월 공개된 외부 paired evaluation은 더 넓은 경계를 보여 줍니다. 같은 입력으로 11개 agent decision point를 비교한 연구에서 Laya는 선택지 순서를
              뒤집었을 때 답의 30%를 바꿨고, 후보가 많고 비슷할수록 크게 약해졌습니다. 두 모델 모두 zero-shot model routing에서 우연 수준을 넘지 못했습니다. 이 결과는
              제작사 표와 다른 데이터·과제를 쓴 별도 연구이므로 숫자를 한 순위표로 합치지 않습니다.
            </p>
            <h3 id="reranking-evidence" className="scroll-mt-20">검색 문서의 순서를 정할 때도 같은 모델을 쓰면 될까요?</h3>
            <p>
              문의를 부서 하나로 보내는 일에서 좋은 모델도, 관련 문서 여러 개를 위로 올리는 일에서는 다시 비교해야 합니다.
            </p>
            <p>
              2026년 10월의 <em>System One Models Are Not Better Rerankers</em>는 같은 Qwen 기반 모델에서
              판단용 학습과 재순위화 학습을 비교했습니다. 여섯 모델 크기와 열 개 검색 자료에서 0.6B~9B 구간은
              재순위화용 모델이 앞섰고 27B에서는 비슷했습니다. 보정의 우위도 질문 문구에 따라 달라졌습니다.
              이는 해당 기반 모델과 학습법에서 얻은 결과입니다.{" "}
              <a href="https://arxiv.org/abs/2610.32318">Dinzinger 외, 2026년 10월 연구</a>
            </p>
            <p>
              11월 연구는 비교할 질문을 더 넓힙니다. <em>SOARS</em>는 긴 문서에서 질의 관련 구절을 먼저 고르고,
              검색 에이전트가 만든 하위 질의까지 함께 입력하는 구성으로 답변 품질과 전체 지연을 평가했습니다.
            </p>
            <p>
              <em>Decision Models as Rerankers</em>는 여러 회사의 판단 모델과 상용 재순위화 API를 비교해,
              일부 판단 모델이 해당 평가에서 비슷한 순위 품질을 더 낮은 비용으로 얻었다고 보고했습니다.
              전자는 에이전트 검색 구성의 효과를, 후자는 완성된 서비스의 품질과 비용을 묻습니다.
              같은 기반 모델의 학습 효과를 묻는 10월 실험과 비교 조건이 다릅니다.{" "}
              <a href="https://arxiv.org/abs/2611.32917">SOARS, 2026년 11월 24일</a>{" · "}
              <a href="https://arxiv.org/abs/2611.35121">Gruber, 2026년 11월 25일</a>
            </p>
            <p>
              2026년 12월 1일 확인한 이 연구들을 실제 선택에 쓰려면 같은 질의와 검색 후보를 고정하고,
              문서별 질문과 후보 전체 질문을 각각 시험해야 합니다. 입력 순서도 바꿔 보고, 순위 품질과 지연,
              비용, 응답 거절률을 함께 기록합니다. 학습 목적과 입력 방식이 결과를 바꾸므로 모델 이름 하나로
              재순위화 성능을 예상하기는 어렵습니다. 검색 후보 누락과 순위 평가의 연결은{" "}
              <Link to="/cs/ai/retrieval-ranking-funnel#ranking-evaluation">검색 평가 글</Link>에서 이어집니다.
            </p>
          </div>
          <ProgressiveDetail
            title="카드의 다른 한계는 무엇인가요?"
            preview="noul이 상태 대신 선택지 이름을 따라가는 문제와, 행동 확률에 신호가 없다는 점을 카드가 스스로 적습니다."
          >
            <p>
              noul은 두 선택지를 false:와 true:로 그리는데, English checkpoint에서는 이 이름 쌍이 상태보다 강하게 작용해 분명히 긍정인 입력에도 확신 있는 &quot;아니오&quot;를
              낼 수 있다고 적습니다(#156). 카드는 같은 질문을 중립적인 키의 두 선택지 choice로 바꿔 보라고 권합니다.
            </p>
            <p>
              decision head의 act_probability는 거의 모든 입력에서 1.0이고 정답 여부와 AUROC 0.30으로 오히려 반대로 움직인다고 적습니다(#185). 문턱은 confidence로 걸라고
              하며 그 AUROC는 0.77입니다. 현재 v0.4.15의 일반 gating 문서는 보정 대상인 <code>answer_confidence</code>에 업무별 문턱을 맞추라고 더 구체적으로 설명합니다.
              두 필드와 다른 선택지 수의 확률을 같은 문턱으로 섞으면 안 됩니다.
            </p>
          </ProgressiveDetail>
          <div className="flex flex-wrap gap-2">{code("card-limits", "모델 카드의 Honest Limits")}</div>
          <div className="not-prose my-8">
            <CitationBlock source="Convai Innovations · convaiinnovations/laya model card (Hugging Face rev 7b928d8)" citeKey={1} href="https://huggingface.co/convaiinnovations/laya">
              <q>Laya is a fast base to specialise, not a zero-shot decision engine.</q> 같은 절은 기본 checkpoint가 typed-decisions에서 0.362로 다수 class 0.461보다
              낮고 0.766은 미세조정한 checkpoint의 값이라고 적습니다. 속도·정확도·ECE는 모두 제작사의 T4 측정입니다.
            </CitationBlock>
            <CitationBlock source="NandhaKishorM/laya · GitHub (commit 432312b)" citeKey={2} href="https://github.com/NandhaKishorM/laya/tree/432312b36714d8889eba405507b37eda25257d9c">
              DecisionModel·proper_reward·rlcd_loss·temperature 맞춤·Router의 원문입니다. Apache-2.0이며 저장소는 2026-09-18에 만들어졌습니다.
            </CitationBlock>
            <CitationBlock source="Li · Fast Models, Slow Evidence (arXiv 2610.02267)" citeKey={4} href="https://arxiv.org/abs/2610.02267">
              11개 agent decision point에서 7,283개 기본 사례와 6,640개 변형을 byte-identical 입력으로 비교한 외부 연구입니다. Laya의 선택지 순서 민감도와 많은 유사 후보에서의 저하를 확인했습니다. 이 연구가 모든 업무와 fine-tuned checkpoint의 성능을 대신하지는 않습니다.
            </CitationBlock>
          </div>
        </section>

        <section id="boundary" data-teach-level="7" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">쓰임과 한계</h2>
          <div className={prose}>
            <p>
              이 구조가 맞는 자리는 답의 모양이 정해진 반복 판단입니다. 문의를 부서로 나누기, 위험 문구 거르기, 다음 단계로 올릴지 정하기처럼 자유로운 설명보다 확률 분포가
              먼저 필요한 곳입니다. 생성형 모델을 부르기 전에 요청을 고르는 자리라면{" "}
              <Link to="/cs/ai/llm-gateway-and-model-routing">LLM gateway의 routing</Link>과 함께 놓을 수 있습니다. (가정)
            </p>
            <p>
              중요한 경계는 모델의 확률과 업무 행동이 같지 않다는 점입니다. 어떤 확률에서 자동 처리하고, 어느 구간을 더 느린 모델이나 사람에게 넘길지는 업무의 오류 비용과
              검증 데이터로 정합니다. 카드의 수치와 외부 평가가 보여 주듯 기본 checkpoint만으로는 단순 기준도 넘지 못할 수 있습니다.
            </p>
            <p>
              긴 설명, 근거 인용, 여러 단계의 추론이 필요한 판단은 이 모델의 일이 아닙니다. 일반 <code>predict()</code>는 창 밖의 상태를 자릅니다. 현재 버전에는 겹치는 창을
              훑는 <code>predict_long()</code>도 있지만, 반환 확률은 문서 전체에 다시 보정된 값이 아니며 창 수가 늘면 최대 확률도 달라질 수 있습니다.
            </p>
          </div>
          <ContentBoundary article="laya-system1-decision-model" />
          <LayaPathReturn />
        </section>

        <section id="review" data-teach-level="review" className="scroll-mt-20">
          <h2 className="mb-6 text-2xl font-bold">확인 질문</h2>
          <div className={prose}>
            <p>department 질문에 선택지 sales를 하나 더하려면 무엇을 바꿔야 하나요? BERT 분류 head와 비교해 답해 보세요. (답: 5절)</p>
            <p>참 확률 0.7인 질문에서 0.8을 보고하면 log score의 기대값은 0.7을 보고할 때보다 높을까요, 낮을까요? (답: 9절)</p>
            <p>선택지 15개짜리 choice 질문의 확률 0.9를 그대로 문턱으로 쓰면 어떤 위험이 있나요? (답: 10절)</p>
          </div>
        </section>
      </div>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={layaTrees}
        projectMetas={{
          laya: { id: "laya", label: "Laya 432312b 원문", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
          "laya-hf": { id: "laya-hf", label: "Hugging Face rev 7b928d8", badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700" },
        }}
      />
    </>
  );
}
