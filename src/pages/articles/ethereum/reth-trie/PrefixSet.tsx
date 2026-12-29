import { CodeViewButton } from "@/components/code";
import ExplainedFormula from "@/components/ui/explained-formula";
import type { CodeRef } from "@/components/code/types";
import { codeRefs } from "./codeRefs";
import StorageNestViz from "./viz/StorageNestViz";
import KeySpreadViz from "./viz/KeySpreadViz";

export default function PrefixSet({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="prefix-set" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">계정과 저장 칸에서 다시 계산할 경로를 표시한다</h2>
      <StorageNestViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          계정 A의 잔액을 바꿨다고 하자. 실행 결과에는 A가 바뀌었다고 적힌다. 트라이에서 다시 볼 곳을 찾으려면 해시한 주소가 어느 경로에 있는지 알아야 한다.
          </p>
          <p>
            Reth는 바뀐 계정과 저장 칸의 키를 정렬해 경로의 앞부분이 겹치는지 확인한다. 이때 쓰는 집합이 <code>PrefixSet</code>이다. 순회 코드는 바뀐 경로와 겹치는 곳에서 디스크와 실행 결과의 값을 다시 살핀다.
        </p>
      </div>
      <ExplainedFormula
        question="B바이트의 해시를 경로로 쓰면 16진수로 몇 자리일까?"
        idea={
          <>
            한 바이트는 8비트이고 한 니블은 4비트다. 따라서 한 바이트에서 두 자리를 읽는다.
          </>
        }
        formula={"N_{\\rm nibble}=2B"}
        annotatedFormula={String.raw`N_{\rm nibble}=\underbrace{2B}_{\text{한 바이트에 두 자리}}`}
        operations={[
          { expression: String.raw`2B`, annotation: ["한 바이트는 8비트이고 니블은 4비트다.", "한 바이트는 16진수 두 자리가 된다.", "Keccak-256의 32바이트는 64자리다."] },
        ]}
        terms={[
          {
            symbol: "B",
            name: "니블로 나눌 길이",
            description: "해시한 키의 길이를 바이트로 센다.",
          },
          {
            symbol: "N_{\\rm nibble}",
            name: "경로의 자릿수",
            description: "0부터 15까지의 값을 갖는 16진수 자리의 개수다.",
          },
        ]}
        assumptions={[
          "한 자리로 최대 16갈래를 구분하는 트라이를 가정한다.",
          "경로를 저장할 때 끝 여부와 홀짝을 표시하는 비트는 원래 경로의 자릿수에서 뺀다.",
          "확장 노드 하나에 여러 자리를 담을 수 있어 64자리가 노드 64개를 뜻하지는 않는다.",
        ]}
        interpretation="Keccak-256의 결과는 32바이트이므로 B에 32를 넣으면 64자리가 된다. 공통 경로를 줄여 담는 방식과 캐시 상태에 따라 실제로 읽는 노드 수는 달라진다."
      />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>계정과 저장 칸의 변경은 어디서 이어질까?</h3>
        <p>
          잔액과 논스, 코드가 달라지면 계정의 경로에 표시한다. 계약의 저장 칸이 달라지면 그 계정의 저장 트라이부터 다시 계산한다. 새 저장 루트가 계정의 잎에 들어가므로 표시할 경로는 계정 트라이까지 이어진다.
        </p>
        <p>
          계정을 삭제하거나 저장 공간 전체를 비우면 하위 경로가 사라진다. 키 하나가 바뀐 경우와 구분해 별도로 표시하고 해당 하위 트리 전체를 처리한다.
        </p>
      </div>
      <KeySpreadViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>키 두 개를 바꿔도 다시 읽는 양이 다르다</h3>
        <p>
          경로가 가까운 두 키는 많은 노드를 공유한다. 멀리 떨어지면 뿌리 근처에서만 만난다. 실제 비용은 캐시에서 찾은 비율과 자식을 직접 넣을지 해시로 참조할지, 저장 공간을 비우거나 가지를 줄일 때의 처리에도 달려 있다.
          </p>
          <p>
            바뀐 키 수와 함께 방문한 노드 수, 읽은 바이트와 해시한 횟수도 잰다. 코드 보기의 정렬 집합은 설명을 위한 예다. v2.2.0의 실제 PrefixSet은 정렬한 키를 벡터로 보관한다.
        </p>
      </div>
      <div className="not-prose my-4">
        <CodeViewButton
          onClick={() => onCodeRef("prefix-set", codeRefs["prefix-set"])}
        />
      </div>
    </section>
  );
}
