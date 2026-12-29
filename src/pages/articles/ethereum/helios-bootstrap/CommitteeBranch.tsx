import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import BranchFoldViz from "./viz/BranchFoldViz";
import type { CodeRef } from "@/components/code/types";
import { CodeViewButton } from "@/components/code";
import { codeRefs } from "./codeRefs";

interface Props { onCodeRef: (key: string, ref: CodeRef) => void }

export default function CommitteeBranch({ title, onCodeRef }: Props & { title: string }) {
  return (
    <section id="committee-branch" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">{title}</h2>
      <BranchFoldViz />
      <div className="prose [overflow-wrap:anywhere] prose-neutral max-w-none dark:prose-invert">
        <p>RPC가 보낸 공개 키를 현재 위원회의 키로 쓰려면 헤더의 상태에 실제로 들어 있는지 확인해야 한다. 위원회 항목까지의 좌우 경로를 정하는 값이 SSZ의 일반화 인덱스다. 이웃 값과 차례로 대조한 결과를 헤더의 상태 루트와 비교한다. 위치를 나타내는 규칙은 <Link to="/cs/blockchain/prysm-ssz">프리즘 SSZ 글</Link>에서 다룬다.</p><p>여기서는 두 조건의 의미를 설명하려고 헤더를 먼저 짚었다. 실제 코드는 포크별 헤더 형식과 실행 자료 증명을 확인하고 위원회 검사 결과를 먼저 계산한다. 이어 헤더 루트를 C와 대조한다. 두 결과에서 오류를 반환할 때는 헤더 불일치부터 살핀다.</p>
      </div>

      <ExplainedFormula
        question="위원회가 헤더가 가리키는 상태에 속하는지 어떻게 알까?"
        idea="일반화 인덱스의 각 비트에 따라 현재 값과 이웃 값을 좌우에 놓는다. 정해진 경로의 끝에서 구한 루트를 헤더의 상태 루트와 대조한다."
        formula={String.raw`r_0=HTR(K),\qquad r_{i+1}=H(\operatorname{order}(r_i,b_i,g_i)),\qquad r_d\stackrel{?}{=}R_{state}`}
            mobileFormula={String.raw`\begin{aligned}&r_0=HTR(K)\\&r_{i+1}=H(\operatorname{order}(r_i,b_i,g_i))\\&r_d\stackrel{?}{=}R_{state}\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}&r_0=\underbrace{HTR(K)}_{\text{위원회 루트}}\\&r_{i+1}=\underbrace{H(\operatorname{order}(r_i,b_i,g_i))}_{\text{좌우 순서에 따라 대조}}\\&\underbrace{r_d\stackrel{?}{=}R_{state}}_{\text{헤더의 상태 루트와 대조}}\end{aligned}`}
        operations={[
          { expression: String.raw`HTR(K)`, annotation: ["받은 공개 키 목록과 집계 키로", "해당 포크의 위원회 루트를 구한다"] },
          { expression: String.raw`H(\operatorname{order}(r_i,b_i,g_i))`, annotation: ["방향 비트 g_i에 따라 현재 값 r_i와 이웃 값 b_i의", "좌우를 정하고 해시하는 검사를 d번 반복한다", "한 단계라도 순서가 틀리면 루트가 달라질 수 있다"] },
          { expression: String.raw`r_d\stackrel{?}{=}R_{state}`, annotation: ["깊이 d까지 계산한 루트와", "헤더의 상태 루트가 같아야 한다", "이후의 참여율은 따로 확인한다"] },
        ]}
        terms={[
          { symbol: "K", name: "현재 동기화 위원회", description: "응답에 든 공개 키 목록과 집계 공개 키" },
          { symbol: "HTR(K)", name: "위원회 루트", description: "포크의 SSZ 형식으로 구한 트리의 루트 값" },
          { symbol: "b_i", name: "이웃 해시", description: "머클 경로의 i번째 32바이트 이웃 값" },
          { symbol: "g_i", name: "경로 방향 비트", description: "일반화 인덱스에서 읽은 좌우 배치" },
          { symbol: "d", name: "경로 깊이", description: "자료 형식이 정한 잎에서 루트까지의 단계 수" },
          { symbol: "R_{state}", name: "헤더의 상태 루트", description: "신뢰한 체크포인트 헤더가 가리키는 비콘 상태(BeaconState)의 루트" },
        ]}
        assumptions={[
          "포크별 LightClientHeader 및 BeaconState 형식과 일반화 인덱스, 경로 깊이가 일치한다.",
          "헤더의 트리 루트가 입력한 체크포인트 루트와 일치해야 한다.",
          "해시와 SSZ 직렬화에 표준 규칙을 쓰고 길이가 맞지 않거나 이웃 값이 더 붙으면 거절한다.",
        ]}
        interpretation="깊이 5인 예에서 좌우가 한 번 어긋나면 마지막 루트도 달라진다. 루트가 맞아도 이 위원회가 이후 모든 갱신에 충분히 참여할지는 알 수 없다."
      />
      <div className="not-prose mt-5">
        <CodeViewButton label="두 검사와 오류 반환 순서 보기" onClick={() => onCodeRef("hl-init", codeRefs["hl-init"])} />
      </div>
    </section>
  );
}
