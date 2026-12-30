import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";
import ChunkBudgetGridViz from "./viz/ChunkBudgetGridViz";
import KvHeadBlockViz from "./viz/KvHeadBlockViz";
import ServiceShareViz from "./viz/ServiceShareViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { VS_PRIORITY } from "./viz/section-flows.shorts";
const CHUNK_TERMS = [
  {
    symbol: "P",
    name: "남은 prompt token",
    description: "아직 prefill하지 않은 prompt 구간의 길이.",
  },
  {
    symbol: "c",
    name: "Prefill chunk 상한",
    description:
      "긴 prefill 요청 하나에 한 iteration에서 배정할 수 있는 최대 token 수.",
  },
  {
    symbol: "C",
    name: "필요한 chunk 수",
    description:
      "남은 prompt를 c 이하의 조각으로 처리할 때 필요한 iteration 수의 하한.",
  },
  {
    symbol: "t_{launch+sched}",
    name: "조각마다 드는 고정 비용",
    description:
      "Scheduling·batch 준비·kernel launch처럼 chunk가 늘면 되풀이되는 비용.",
  },
] as const;

const PRIORITY_TERMS = [
  {
    symbol: "p_r",
    name: "Request priority",
    description: "vLLM priority policy에서는 값이 작을수록 먼저 살핀다.",
  },
  {
    symbol: "a_r",
    name: "Arrival time",
    description:
      "Priority가 같을 때 먼저 온 요청을 앞세우는 tie-break 값.",
  },
] as const;

export default function PrefillDecode({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <div className="space-y-16">
      <section
        id="prefill-decode"
        data-teach-level="5"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          9. 상한이 4여도 12개를 읽는 데는 네 번
        </h2>
        <ChunkBudgetGridViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            P=12를 c=4로 나눠 올리면 3이다. 그런데 이는 최소 조각 수일 뿐이어서, 매번 4개씩 받아야만 3번에 끝난다. 두 decode가 예산 2개를 먼저 쓰는 이 사례에서는 P가 3개씩 네 번을 받는다. 조각을 모두 더하면 12이고 어느 조각도 상한 4를 넘지 않는다. (가정)
          </p>
          <p>
            조각이 작으면 그 사이에 기존 답이 나아갈 기회가 생기지만 선택, 준비, 실행 시작 비용도 그만큼 되풀이된다. 아래 총비용 식은 P에게 나눠 준 계산과 준비 비용만 분해한 것이라, 다른 요청의 계산·대기와 겹침까지 들어간 실제 첫 출력 시간은 따로 잰다.
          </p>
        </div>
        <ExplainedFormula
          question="입력 12 token에 chunk 상한이 4인데 매번 3만 배정되면 몇 번이 필요할까?"
          idea={
            <>
              Chunk 수의 하한은 prompt 길이를 chunk 상한으로 나눈 올림이다.
              조각 사이마다 decode를 끼울 기회가 생기는 대신, scheduler와 batch
              준비 같은 고정 비용도 C번 되풀이된다.
            </>
          }
          formula={String.raw`\begin{aligned}
C &\ge \left\lceil \frac{P}{c} \right\rceil \\
T_{prefill,total} &\approx \sum_{j=1}^{C}T_{model}(c_j)
 + C\,t_{launch+sched}
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
C &\ge \underbrace{\left\lceil \frac{P}{c} \right\rceil}_{\text{최소 필요한 조각 수}} \\
T_{prefill,total} &\approx \sum_{j=1}^{C}T_{model}(c_j)
 + C\,t_{launch+sched}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}C \ge \underbrace{\left\lceil \frac{P}{c} \right\rceil}_{\text{최소 필요한 조각 수}}\\[8pt]T_{prefill,total}\\[8pt]\approx \sum_{j=1}^{C}T_{model}(c_j)\\[8pt]+ C\,t_{launch+sched}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\left\lceil \frac{P}{c} \right\rceil`,
              annotation: [
                "입력을 상한으로 나누고 나머지가 있으면 한 조각을 더 센다.",
                "Chunk 수는 prompt 길이를 chunk 상한으로 나눈",
                "올림이다.",
              ],
            },
          ]}
          terms={CHUNK_TERMS}
          assumptions={[
            "각 chunk 크기 c_j는 c 이하이고, 모두 더하면 P다.",
            "두 번째 식은 비용을 이해하려고 쪼갠 것이라 kernel overlap·CUDA Graph·batch composition은 따로 잰다.",
            "Chunk 사이에 decode가 실제로 배정되는지는 arrival·priority·token/KV budget에 달렸다.",
          ]}
          interpretation="P=12, c=4라면 chunk는 최소 3개다. 그런데 두 decode가 계속 예산 2개씩을 쓰면 P는 매번 3개만 처리해 실제로는 4개가 되니, 최소 횟수와 실제 횟수를 구분해야 한다. (가정)"
          title="Chunk 수와 반복 overhead의 맞바꿈"
        />
        <div id="paper-sarathi" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="Sarathi-Serve — chunked prefills and stall-free scheduling"
            citeKey={1}
            href="https://arxiv.org/abs/2403.02310"
          >
            <q>stall-free</q>
          </CitationBlock>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              Sarathi-Serve는 진행 중인 decode를 먼저 놓고 남은 양에 prefill
              조각을 맞춘다. 사례에서 예산 5개 중 2개를 먼저 쓰고 P에 3개를 주는
              구성은 이 눈으로 읽을 수 있다. 다만 논문이 그 시스템·장비·부하에서
              얻은 개선을 지금 설정 하나의 보장값으로 옮기지는 않는다.
            </p>
          </div>
        </div>
      </section>
      <section
        id="priority-order"
        data-teach-level="5"
        className="scroll-mt-20"
      >
        <span id="hol-blocking" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          10. 우선순위가 높아도 공간이 있는지 확인한다
        </h2>
        <ShortExplainer spec={VS_PRIORITY} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Priority 정책에서 P의 값이 1이고 Q의 값이 2라면 P가 늦게 왔어도 먼저 살핀다. 값이 같으면 먼저 도착한 요청 차례다. Request.__lt__ 원문은 이 두 값까지 같을 때 request_id, 객체 id를 차례로 비교한다. (가정)
          </p>
          <p>
            Request queue 원문을 보면 FCFS는 새 요청을 뒤에 붙이고 선점한 요청의 prepend는 앞에 넣는다. Priority queue의 prepend는 이름과 달리 같은 heap 정렬 규칙으로 다시 넣으므로, 선점한 요청이 언제나 맨 앞이라는 설명은 priority 정책에는 맞지 않는다.
          </p>
        </div>
        <KvHeadBlockViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            빈 KV 블록이 200개인데 앞 요청은 500개, 뒤 요청은 20개가 필요하다고
            하자. 앞의 할당 실패에서 순회가 멈추는 경로라면 둘 다 기다린다.
            다만 다른 상태를 건너뛰는 분기도 있어서, V1의 대기 원인이 모두 같은
            break라고 넓혀 말할 수는 없다. (가정)
          </p>
        </div>
        <ExplainedFormula
          question="Priority scheduling에서 두 요청의 우선순위가 같으면 무엇으로 순서를 정할까?"
          idea={
            <>
              현재 공식 설정은 작은 priority 값을 먼저 보고, 값이 같으면
              arrival time이 이른 요청을 먼저 보는 lexicographic order를 쓴다.
              동률을 더 가르는 조건은 원문에서 확인하면 된다. FCFS에서 새 요청은
              대기열 뒤에 붙고, 선점된 요청을 다시 넣는 일은 별도 연산이다.
            </>
          }
          formula={String.raw`r_i \prec_{p,a} r_j
\quad\Longleftrightarrow\quad
(p_i,a_i)<_{\mathrm{lex}}(p_j,a_j)`}
          annotatedFormula={String.raw`\underbrace{r_i \prec_{p,a} r_j}_{\text{왼쪽 요청을 먼저 검토}}\quad\Longleftrightarrow\quad\underbrace{(p_i,a_i)<_{\mathrm{lex}}(p_j,a_j)}_{\text{priority 먼저, 같으면 도착 순}}`} mobileFormula={String.raw`\begin{gathered}\underbrace{r_i \prec_{p,a} r_j}_{\text{왼쪽 요청을 먼저 검토}}\\[8pt]\Longleftrightarrow \underbrace{(p_i,a_i)<_{\mathrm{lex}}(p_j,a_j)}_{\text{priority 먼저, 같으면 도착 순}}\end{gathered}`}
          operations={[
            { expression: String.raw`r_i \prec_{p,a} r_j`, annotation: ["대기열에서 r_i를 r_j보다 먼저 꺼내","admission을 검토한다는 뜻이다"] },
            { expression: String.raw`(p_i,a_i)<_{\mathrm{lex}}(p_j,a_j)`, annotation: ["priority 값이 작은 쪽이 먼저","같으면 arrival이 이른 쪽이 먼저","예: 늦게 온 P(1)가 이른 Q(2)를 앞섬"] },
          ]}
          terms={PRIORITY_TERMS}
          assumptions={[
            "식은 priority와 arrival이라는 주요 두 키의 부분 순서를 나타낸다. 두 키가 같으면 원문은 request_id와 객체 id를 더 비교한다.",
            "작은 priority 숫자가 더 높은 우선순위라는 vLLM 계약을 따른다.",
            "우선순위가 조절하는 것은 admission 순서뿐이며 token·KV hard constraint는 무시하지 못한다.",
          ]}
          interpretation="늦게 온 priority=1의 P와 일찍 온 priority=2의 Q를 견주면 P가 앞선다. 둘의 priority와 arrival이 모두 같을 때 원문은 request_id와 객체 id까지 비교하므로, 두 값만 담은 이 식은 주요 비교 축만 보인다. (가정)"
          title="Priority policy의 정렬 기준"
        />
        <CodeViewButton
          label="Request의 실제 비교 순서"
          onClick={() =>
            onCodeRef("priority-ordering", codeRefs["priority-ordering"])
          }
        />
        <CodeViewButton
          label="FCFS와 priority 재삽입 원문"
          onClick={() =>
            onCodeRef("priority-queue", codeRefs["priority-queue"])
          }
        />
      </section>
      <section
        id="scheduler-fairness"
        data-teach-level="5"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          11. 요청 2 대 1이 서비스 2 대 1은 아니다
        </h2>
        <ServiceShareViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            R1·R2가 사용자 X의 요청이고 P가 사용자 Y의 요청이라고 하자. token 비용은 입력 1, 출력 2로 둔다. 한 실행에서 X가 출력 2개를 받고 Y가 입력 3개를 처리했다면 서비스는 X=4, Y=3 단위다. 요청 개수 2 대 1만 봐서는 받은 계산 서비스를 견줄 수 없다. (가정)
          </p>
          <p>
            4,000 token 요청 100개와 200 token 요청 100개를 따로 합치면 400,000 대 20,000 token이 된다. 큰 쪽 비중이 약 95.2%지만 이것은 token 비중이다. 입력·출력과 묶음 모양이 다른 상황이라면 GPU 시간까지 95.2%라고 단정할 수 없다. (가정)
          </p>
          <p>
            VTC는 사용자별 서비스 counter를 갱신하면서 덜 받은 사용자부터 살핀다. 대기열에 새로 들어온 사용자는 counter를 조정해, 오래 쉬었다는 이유로 끝없는 우선권을 얻지 못하게 한다. 할 수 있는 작업이 있는데 공정성만을 내세워 자원을 놀리지 않는다는 조건도 함께 다룬다.
          </p>
        </div>
        <div id="paper-vtc" className="mt-8 scroll-mt-20">
          <CitationBlock
            source="Fairness in Serving Large Language Models — Theorem 4.4"
            citeKey={1}
            href="https://arxiv.org/pdf/2401.00588"
          >
            <q>backlogged</q>
          </CitationBlock>
          <div className="prose prose-neutral max-w-none dark:prose-invert">
            <p>
              정리 4.4가 상한을 두는 것은 서비스의 절대 차이이고, 두 사용자가
              비교 구간 내내 대기 요청을 가진다는 조건이 붙는다. 논문의 2×는 이
              상한과 관련 하한의 관계라서 두 사용자의 GPU 시간이나 서비스 비율을
              뜻하지 않는다. 고정한 vLLM 코드의 priority 비교가 곧 VTC 구현인
              것도 아니다.
            </p>
          </div>
        </div>
        <ExplainedFormula
          title="VTC 정리 4.4의 서비스 차이 상한"
          question="두 사용자가 받은 서비스 차이에 붙은 2는 무엇의 두 배일까?"
          idea="입력과 출력의 단위 비용, 최대 입력 길이, 실행 묶음의 token 용량을 가지고 서비스 단위의 상한을 만든다. 두 사용자의 서비스 비율이 두 배 이내라는 말은 아니다."
          formula={String.raw`|W_f-W_g|\le 2\max(w_p L_{input},w_q M)`}
          annotatedFormula={String.raw`|W_f-W_g|\le \underbrace{2\max(w_p L_{input},w_q M)}_{\text{서비스 단위의 절대 차이 상한}}`} mobileFormula={String.raw`\begin{gathered}|W_f-W_g|\\[8pt]\le \underbrace{2\max(w_p L_{input},w_q M)}_{\text{서비스 단위의 절대 차이 상한}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`2\max(w_p L_{input},w_q M)`,
              annotation: [
                "입력 비용 상한과 실행 묶음의 출력 비용 상한 중 큰 것을 고른다.",
                "그 값의 두 배가 서비스 차이의 상한이다.",
              ],
            },
          ]}
          terms={[
            {
              symbol: "W_f,W_g",
              name: "두 사용자의 누적 서비스",
              description:
                "같은 시간 구간에 받은 입력·출력 token 비용을 합친 값.",
            },
            {
              symbol: "w_p,w_q",
              name: "입력·출력 단위 비용",
              description:
                "정한 서비스 함수가 각 token에 매긴 가중치.",
            },
            {
              symbol: "L_{input}",
              name: "최대 입력 길이",
              description: "정리가 제한한 한 요청의 입력 token 상한.",
            },
            {
              symbol: "M",
              name: "실행 묶음의 token 용량",
              description:
                "논문의 메모리 용량 모델에서 실행 묶음이 품을 수 있는 token 수.",
            },
          ]}
          assumptions={[
            "두 사용자 모두 비교 구간 내내 대기 요청을 가진 backlogged 조건이다.",
            "논문 Algorithm 2와 서비스 함수·메모리 모델을 따른다. 임의의 선점 정책은 이 정리에 들어 있지 않다.",
            "실제 GPU 시간이나 개별 응답 지연의 비율을 보장하는 식은 아니다.",
          ]}
          interpretation="w_p=1, w_q=2, L_input=12, M=20이면 2×max(12,40)=80 서비스 단위다. 앞 사례의 한 실행에서 X가 4, Y가 3을 받았다는 값은 차이 1을 보여 줄 뿐, 전체 구간의 공정성을 증명하지는 않는다. (가정)"
        />
      </section>
    </div>
  );
}
