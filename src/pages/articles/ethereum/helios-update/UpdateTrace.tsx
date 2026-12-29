import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2 } from "./viz/sectionHeads.shorts";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function UpdateTrace({
  title,
  onCodeRef,
}: Props & { title: string }) {
  return (
    <section id="store-transition" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <ShortExplainer spec={SECTION_2} />
      <div
        id="candidate-state"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>후보와 참여 최댓값을 먼저 기록한다</h3>
        <p><code>best_valid_update</code>가 비어 있으면 그 자리에 <code>u-8193</code>을 보관한다. 기존 후보와 비교할 때 쓰는 함수는 <code>is_better_update</code>다. 현재 기간의 참여 최댓값은 <code>max(기존값, 이번 참여 수)</code>로 갱신한다.</p>
        <p>두 항목은 확정 기록을 적용하기 전에 바뀐다. 검증을 통과한 자료라면 2/3에 못 미쳐도 더 나은 후보로 남을 수 있다. 이후 잠정 헤더를 갱신할 기준을 계산할 때는 참여 최댓값을, 정체가 길어졌을 때는 보관한 후보를 살핀다.</p>
      </div>

      <div id="optimistic-transition" className="scroll-mt-24">
        <ExplainedFormula
          question="342칸이 참여했을 때 잠정 헤더가 먼저 바뀌는 이유는 무엇일까?"
          idea="이전과 현재 기간의 참여 최댓값 중 큰 값을 골라 2로 나눈 몫이 안전 기준이다. 이번 참여 수가 그보다 많고 서명 대상 슬롯도 더 최근이어야 한다."
          formula={String.raw`q_{safe}=\left\lfloor\frac{\max(p_{prev},p_{cur})}{2}\right\rfloor,\qquad p_u>q_{safe}\;\land\;s_a>s_o`}
            mobileFormula={String.raw`\begin{aligned}q_{safe}&=\left\lfloor\frac{\max(p_{prev},p_{cur})}{2}\right\rfloor\\&p_u>q_{safe}\;\land\;s_a>s_o\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}q_{safe}&=\left\lfloor\frac{\max(380,400)}{2}\right\rfloor\\&=200\\&\underbrace{342>200}_{\text{참여 조건}}\\&\land\;\underbrace{8192>8191}_{\text{새 헤더}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\max(380,400)/2=200`,
              annotation: [
                "두 기간의 최댓값 중 큰 쪽을 고른다",
                "정수 나눗셈으로 절반인 200을 구한다",
                "확정 기록에 쓰는 2/3 기준과 구분한다",
              ],
            },
            {
              expression: String.raw`342>200\;\land\;8192>8191`,
              annotation: [
                "이번 참여 수가 안전 기준보다 크다",
                "서명 대상 슬롯도 기존 잠정 슬롯보다 크다",
                "두 조건이 맞으므로 8,192로 옮겨 간다",
              ],
            },
          ]}
          terms={[
            { symbol: "p_{prev}", name: "이전 기간의 최댓값", description: "직전 위원회 기간에 관측한 가장 큰 참여 칸 수다." },
            { symbol: "p_{cur}", name: "현재 기간의 최댓값", description: "이 기간에 지금까지 관측한 가장 큰 참여 칸 수다." },
            { symbol: "p_u", name: "이번 참여 수", description: "u-8193의 sync_committee_bits에서 1인 칸은 342개다." },
            { symbol: "s_a", name: "서명 대상 슬롯", description: "갱신 자료가 제시한 잠정 헤더의 슬롯이며 이 예에서는 8,192다." },
            { symbol: "s_o", name: "기존 잠정 슬롯", description: "적용 전 저장된 잠정 헤더의 슬롯은 8,191이다." },
          ]}
          assumptions={[
          "u-8193은 앞의 조건과 경로, 서명 검사를 통과했다.",
          "이전과 현재의 최댓값 380과 400은 계산을 위해 가정한 저장 상태다. 실제 메인넷 기록을 측정하지 않았다.",
          "잠정 헤더가 바뀌더라도 확정 헤더의 갱신 여부와 실행 상태의 유효성은 따로 확인해야 한다.",
        ]}
          interpretation="342칸은 안전 기준 200칸을 넘고 서명 대상 슬롯 8,192도 더 최근이다. 따라서 잠정 헤더가 바뀐다. 같은 자료로 확정 헤더까지 바꿀 수 있을지는 다음 2/3 판정에서 따로 살핀다."
        />
      </div>

      <div id="finality-transition" className="scroll-mt-24">
        <ExplainedFormula
          question="같은 자료로 확정 헤더까지 바꾸려면 무엇이 더 필요할까?"
          idea="통상 위원회 2/3 이상의 참여와 더 최근의 확정 헤더가 필요하다. 다음 위원회가 비었다면 위원회와 확정 기록의 증명이 있고 확정 슬롯과 서명 대상 슬롯이 같은 기간에 속해도 두 번째 조건을 충족한다."
          formula={String.raw`apply=(3p_u\ge2N)\;\land\;(s_f>s_F\;\lor\;hasFinalizedNextCommittee)`}
            mobileFormula={String.raw`\begin{gathered}apply=(3p_u\ge2N)\\\land\;(s_f>s_F\\\lor\,{\small\mathit{hasFinalizedNextCommittee}})\end{gathered}`}
          annotatedFormula={String.raw`\begin{aligned}apply&=(3\cdot342=1026\\&\underbrace{\ge1024=2\cdot512)}_{\text{2/3 참여}}\\&\land\;\underbrace{(8192>8191)}_{\text{더 최근의 확정 슬롯}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`3\cdot342=1026\ge2\cdot512=1024`,
              annotation: [
                "342칸은 512칸의 2/3 이상이다",
                "341칸은 1,023<1,024로 미달한다",
                "BLS 서명은 앞 단계에서 확인했다",
              ],
            },
            {
              expression: String.raw`8192>8191`,
              annotation: [
                "새 자료의 확정 슬롯이 기존 값보다 크다",
                "두 조건이 모두 참이므로 적용 함수를 호출한다",
                "기존 값보다 작거나 같으면 확정 헤더가 바뀌지 않는다",
              ],
            },
          ]}
          terms={[
            { symbol: "N", name: "위원회 칸 수", description: "이 예에서 네트워크가 정한 동기화 위원회 크기는 512칸이다." },
            { symbol: "p_u", name: "이번 참여 수", description: "u-8193에 참여한 칸은 342개다." },
            { symbol: "s_f", name: "새 확정 슬롯", description: "u-8193이 증명과 함께 제시한 확정 슬롯은 8,192다." },
            { symbol: "s_F", name: "기존 확정 슬롯", description: "적용 전 T0에 저장한 확정 슬롯은 8,191이다." },
          ]}
          assumptions={[
          "확정 헤더와 다음 위원회의 경로를 서명 대상 상태 루트에 대조했다.",
          "2/3 기준은 참여 칸 수로 계산한다. 같은 검증인이 맡은 여러 칸도 그대로 센다.",
          "이 판정은 경량 클라이언트의 저장 상태에 한정된다. 전체 BeaconState를 실행하지 않는다.",
        ]}
          interpretation="u-8193에는 2/3 이상의 참여와 더 최근의 확정 기록이 모두 있다. 따라서 적용 단계로 넘어간다. 잠정 헤더가 바뀌더라도 두 조건 중 하나가 빠지면 확정 헤더는 T0에 있는 값으로 남는다."
        />
      </div>

      <div
        id="committee-handoff"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>기간이 바뀌면 다음 위원회를 현재 자리로 옮긴다</h3>
        <p>저장된 확정 슬롯 8,191은 기간 0에, 새 확정 슬롯 8,192는 기간 1에 속한다. 다음 위원회였던 <code>K1</code>이 현재 위원회가 된다. 다음 자리에는 <code>u-8193</code>에서 확인한 <code>K2</code>가 들어간다. 참여 최댓값 400을 이전 기간 칸으로 옮기고 현재 값은 0부터 다시 센다.</p>
        <p>시계가 다음 기간을 가리켜도 위원회가 곧바로 바뀌지는 않는다. 확정 슬롯이 속한 기간이 정확히 하나 늘고 검증한 다음 위원회가 있어야 두 명단이 이어진다. 다음 위원회가 비었는데 확정 기간부터 다르면 적용을 맡은 보조 함수는 위원회와 확정 헤더를 옮기지 않고 끝난다.</p>
      </div>

      <div
        id="checkpoint-output"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>에포크 경계에서 체크포인트 루트를 돌려준다</h3>
        <p>확정 슬롯 8,192는 <code>32</code>로 나누어떨어지므로 에포크의 시작점이다. 적용 함수가 확정 헤더의 트리 해시 루트를 돌려주면 상위 합의 클라이언트가 <code>last_checkpoint</code>에 기록해 채널로 알린다. 적용을 마치면 <code>best_valid_update</code>는 다시 빈다.</p>
        <p>지정한 커밋에서 여기까지 바뀐 값은 메모리에 있다. 체크포인트 루트를 받았다고 디스크에 모든 값을 한 번에 썼다거나 재시작 뒤 복구할 수 있다는 뜻은 아니다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="저장 상태 갱신 코드 보기"
          onClick={() =>
            onCodeRef("hl-apply-update", codeRefs["hl-apply-update"])
          }
        />
      </div>
    </section>
  );
}
