import { CodeViewButton } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import OverlayReadViz from "./viz/OverlayReadViz";

export default function StateRoot({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="state-root" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">부모 상태에 변경분을 반영한 뒤 헤더와 비교한다</h2>
      <OverlayReadViz />
      <ExplainedFormula
        question="이더리움 계정 하나는 상태 루트에 어떻게 반영될까?"
        idea={
          <>
            주소의 해시가 계정에 이르는 경로를 정한다. 그 끝에 RLP로 묶은 네 필드를 둔다. 그중 하나가 저장 트라이의 뿌리다. 모든 계정을 담은 트라이의 뿌리가 헤더의 상태 루트다.
          </>
        }
        formula={
          "r_{\\rm state}={\\rm TrieRoot}\\!\\left\\{ {\\rm keccak}(a)\\mapsto {\\rm RLP}(n,b,r_{\\rm storage},h_{\\rm code}) \\right\\}"
        }
        annotatedFormula={String.raw`\underbrace{r_{\rm state}}_{\text{헤더의 상태 루트}}={\rm TrieRoot}\!\left\{ \underbrace{{\rm keccak}(a)}_{\text{주소의 해시}}\mapsto \underbrace{{\rm RLP}(n,b,r_{\rm storage},h_{\rm code})}_{\text{계정의 잎에 넣는 값}} \right\}`}
        mobileFormula={"\\begin{aligned} k_a&=\\mathrm{keccak}(a)\\\\v_a&=\\mathrm{RLP}(n,b,\\\\&\\qquad r_{\\rm storage},h_{\\rm code})\\\\r_{\\rm state}&=\\mathrm{TrieRoot}\\{k_a\\mapsto v_a\\}\\end{aligned}"}
        operations={[
          { expression: String.raw`{\rm keccak}(a)`, annotation: ["주소 a에 Keccak-256을 적용한다.", "결과를 계정으로 가는 경로로 쓴다."] },
          { expression: String.raw`{\rm RLP}(n,b,r_{\rm storage},h_{\rm code})`, annotation: ["논스와 잔액, 저장 루트와 코드 해시를 쓴다.", "네 값을 RLP로 묶어 잎에 넣는다.", "저장 트라이의 뿌리도 이 안에 들어간다."] },
          { expression: String.raw`r_{\rm state}`, annotation: ["모든 계정을 담은 트라이의 루트다.", "잔액이 바뀌면 새로 계산한다.", "헤더의 값과 다르면 블록을 거절한다."] },
        ]}
        terms={[
          {
            symbol: "a",
            name: "주소",
            description: "계정의 20바이트 주소다.",
          },
          {
            symbol: "n,b",
            name: "논스와 잔액",
            description: "계정의 논스와 웨이(wei) 단위의 잔액이다.",
          },
          {
            symbol: "r_{\\rm storage}",
            name: "저장 루트",
            description: "해당 계정의 저장 트라이를 요약한 32바이트 값이다.",
          },
          {
            symbol: "h_{\\rm code}",
            name: "코드 해시",
            description: "계약의 바이트코드에 Keccak-256을 적용한 값이다.",
          },
          {
            symbol: "r_{\\rm state}",
            name: "상태 루트",
            description:
              "모든 계정의 상태를 요약한 32바이트 헤더 필드다.",
          },
        ]}
        assumptions={[
          "해당 블록에 적용하는 계정과 노드의 인코딩 규칙을 따른다. 작은 화면의 k와 v는 각 계정의 키와 값이다.",
          "부모 상태의 스냅숏과 그 위에서 얻은 변경분은 같은 블록을 실행하기 위한 자료여야 한다.",
          "Keccak의 충돌 저항성을 전제한다. 루트가 일치한다는 사실만으로 이 블록이 기준 체인에 속한다고 볼 수는 없다.",
        ]}
        interpretation="A의 잔액이 달라지면 계정의 RLP도 바뀐다. 바뀐 경로를 다시 계산하고 다른 하위 트리의 해시를 재사용한다. 어떤 방법으로 계산했든 헤더의 루트와 다르면 블록을 거절한다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>부모 상태와 이번에 바뀐 값을 함께 읽는다</h3>
        <p>
          부모 루트를 기준으로 고정한 트라이 위에 새 블록을 실행하면서 얻은 계정과 저장 칸의 변경분을 얹는다. 이 변경분을 오버레이라고 한다. 같은 키에 대해 오버레이를 먼저 본다.
          </p>
          <p>
            삭제했다는 기록이 있으면 이전 값이 남아 있어도 되살리지 않는다. 같은 시점의 바뀌지 않은 하위 트리는 기존 해시를 그대로 쓸 수 있다. 서로 다른 시점의 저장 자료를 섞으면 안 된다.
        </p>
        <h3>계산한 루트를 확인하고 나서 결과를 공개한다</h3>
        <p>
          헤더의 루트와 일치해야 변경 내역과 트라이 갱신 결과, 단계별 처리 지점을 공개할 수 있다. 다르면 주소와 저장 칸의 키, 변경 전후의 값, 방문한 경로, 노드 표현과 적용한 규칙을 기록한다. 잘못 계산한 루트를 기준 체인에 연결하지 않는다.
        </p>
      </div>
      <div className="not-prose my-4">
        <CodeViewButton
          onClick={() => onCodeRef("state-root", codeRefs["state-root"])}
        />
      </div>
    </section>
  );
}
