import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2 } from "./viz/sectionHeads.shorts";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";

interface Props {
  onCodeRef: (key: string, ref: CodeRef) => void;
}

export default function ExecutionTrace({ onCodeRef }: Props) {
  return (
    <section id="execution-trace" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">ProofDB에 없는 값을 채우는 순서</h2>
      <ShortExplainer spec={SECTION_2} />
      <div
        id="proof-db"
        className="prose [overflow-wrap:anywhere] prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>동기 실행을 멈추고 필요한 자료를 비동기로 받는다</h3>
        <p>revm의 <code>Database</code> 인터페이스는 계정과 저장값, 블록 해시를 동기 함수로 읽는다. 원격 증명을 받아 확인하는 일은 비동기다. 필요한 값이 없으면 네트워크를 기다리는 대신 <code>StateMissing</code>을 알리고 그 시도를 끝낸다. 빠진 항목은 <code>Basic(address)</code>, <code className="whitespace-normal [overflow-wrap:anywhere]">Storage(address, slot)</code>, <code>BlockHash(number)</code> 중 하나로 기록한다.</p>
        <p>EVM을 내려놓아 데이터베이스에 대한 가변 참조가 끝나면 <code>update_state()</code>가 같은 블록 해시 <code>H</code>에서 계정이나 슬롯을 가져온다. 앞에서 살핀 <code>get_account</code>가 계정과 저장값, 코드를 검증한다. ProofDB에 확인한 값만 넣고 revm을 새로 만들어 같은 입력으로 다시 실행한다. 예를 들어 첫 시도에 계정 A가, 둘째 시도에 슬롯 5가 빠졌다면 두 번 보충한 뒤 셋째 시도에서 결과가 나온다.</p>
      </div>

      <div className="not-prose mt-5 flex flex-wrap gap-3">
        <CodeViewButton
          label="ProofDB에 빠진 항목을 기록하는 코드 보기"
          onClick={() => onCodeRef("hl-proofdb-state", codeRefs["hl-proofdb-state"])}
        />
        <CodeViewButton
          label="비동기 요청과 재실행 코드 보기"
          onClick={() => onCodeRef("hl-evm-transact", codeRefs["hl-evm-transact"])}
        />
      </div>

      <div
        id="prefetch"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>접근 목록으로 필요한 값을 미리 가져온다</h3>
        <p>헬리오스 0.11.1의 RPC 제공자는 먼저 <code className="whitespace-normal [overflow-wrap:anywhere]">eth_createAccessList</code>로 실행에 필요할 주소와 저장 키를 예상한다. 보낸 이와 받는 이, 블록 생산자까지 목록에 더한다. 각 항목을 <code className="whitespace-normal [overflow-wrap:anywhere]">get_account(..., H)</code>로 가져와 ProofDB를 미리 채우면 재실행 횟수를 줄일 수 있다.</p>
        <p>접근 목록은 원격 제공자의 예상이다. 빠진 키는 실행 중에 드러나고 불필요한 키는 증명 요청만 늘린다. 각 값은 <code>get_account</code>로 증명을 대조해야 한다. 예상이 틀리면 일이 늘어날 수 있지만 그 예상만으로 상태를 채택하지는 않는다.</p>
      </div>

      <div className="not-prose mt-5">
        <CodeViewButton
          label="접근 목록으로 미리 가져오는 코드 보기"
          onClick={() => onCodeRef("hl-execution-hint", codeRefs["hl-execution-hint"])}
        />
      </div>

      <div id="eth-call" className="mt-10 scroll-mt-24">
        <ExplainedFormula
          question="검증한 상태로 eth_call을 실행할 때 어떤 입력이 결과를 정할까?"
          idea="같은 출력과 가스 사용량, 접근한 키 목록을 얻으려면 호출과 함께 검증한 상태, 블록 환경과 적용할 포크도 고정해야 한다."
          formula={String.raw`(o,g,A)={\rm EVM}_{f}(T,E_H,D_R,O)`}
            mobileFormula={String.raw`\begin{aligned}&(o,g,A)\\&={\rm EVM}_{f}(T,E_H,D_R,O)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}&\underbrace{(o,g,A)}_{\text{출력과 가스, 접근 키}}\\&=\underbrace{{\rm EVM}_{f}}_{\text{포크 f의 연산과 가스 규칙}}\\&(\underbrace{T}_{\text{호출}},\underbrace{E_H}_{\text{블록 H 환경}},\\&\quad\underbrace{D_R}_{\text{루트 R의 상태}},\underbrace{O}_{\text{대체 상태}})\end{aligned}`}
          operations={[
            {
              expression: String.raw`{\rm EVM}_{f}`,
              annotation: [
                "헤더의 시각과 체인 일정으로 포크 f를 고른다",
                "연산과 가스 규칙이 달라지면 같은 호출의 결과도 달라진다",
              ],
            },
            {
              expression: String.raw`(T,E_H,D_R,O)`,
              annotation: [
                "호출과 블록 환경, 검증한 상태와 대체 상태를 고정한다",
                "재실행 사이에 하나라도 바뀌면 다른 계산이 된다",
              ],
            },
            {
              expression: String.raw`(o,g,A)`,
              annotation: [
                "출력과 사용한 가스, 접근한 키가 실행 결과다",
                "빠진 키를 증명으로 채워 같은 입력으로 다시 계산한다",
              ],
            },
          ]}
          terms={[
            { symbol: "T", name: "호출 요청", description: "from과 to, value와 data, gas와 fee를 담은 모의실행 입력이다." },
            { symbol: "E_H", name: "블록 환경", description: "H의 블록 번호와 시각, 보상 수령인, 기본 수수료와 난숫값이다." },
            { symbol: "D_R", name: "증명한 상태", description: "H의 상태 루트 R에서 확인한 계정과 코드, 저장값이다." },
            { symbol: "O", name: "대체 상태", description: "호출자가 모의실행을 위해 명시한 값이다. 체인 증명과 구분한다." },
            { symbol: "f", name: "적용할 포크", description: "헤더 시각과 포크 일정으로 고른 연산과 가스 규칙이다." },
            { symbol: "o,g,A", name: "결과", description: "반환하거나 되돌린 바이트와 사용한 가스, 실제로 접근한 키의 집합이다. 여기서 A는 이 집합을 뜻한다." },
          ]}
          assumptions={[
          "블록 해시 H와 호출 T, 포크 일정과 대체 상태는 처음부터 마지막 시도까지 고정한다.",
          "체인 상태는 H에 대한 유효한 증명으로 채운다. 대체 상태는 호출자가 따로 넣은 값으로 표시한다.",
          "로컬 모의실행과 거래 대기열의 수락, 순서와 추후 블록 포함은 별개다.",
        ]}
          interpretation="블록 H와 실행 입력을 함께 알아야 같은 출력을 재현할 수 있다. 재실행 중 latest를 다시 해석했거나 대체 상태를 밝히지 않았다면 같은 조건의 결과로 비교할 수 없다."
        />
      </div>

      <div
        id="failure-boundary"
        className="prose [overflow-wrap:anywhere] prose-neutral mt-10 max-w-none scroll-mt-24 dark:prose-invert"
      >
        <h3>자료가 부족한 경우와 검증 실패를 구분한다</h3>
        <p><code>StateMissing</code>은 ProofDB에 해당 자료가 아직 없다는 신호다. 체인에도 그 키가 없다는 뜻은 아니다. 이때는 자료를 보충하고 다시 실행한다. 반면 보충할 때 제공자가 오류를 돌려주거나 계정과 저장값, 코드의 증명이 맞지 않거나 블록이 없으면 오류로 끝난다.</p>
        <p>실행이 끝나면 revm의 <code>Success</code>에서만 출력 바이트를 돌려준다. <code>Revert</code>는 되돌린 이유를 담은 데이터가 있는 오류가 된다. <code>Halt</code>도 성공으로 바뀌지 않는다. 증명을 모두 받았어도 계약 호출 자체는 실패할 수 있다.</p>
      </div>
    </section>
  );
}
