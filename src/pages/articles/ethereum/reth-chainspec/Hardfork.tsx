import ExplainedFormula from "@/components/ui/explained-formula";
import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import HardforkDetailViz from "./viz/HardforkDetailViz";
import ForkIdChecksumViz from "./viz/ForkIdChecksumViz";
import { codeRefs } from "./codeRefs";

export default function Hardfork({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);

  return (
    <section id="hardfork" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        시각 1,000에서 어떤 규칙을 적용할까
      </h2>
      <HardforkDetailViz onOpenCode={open} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          규칙을 바꿀 때는 어떤 규칙을 언제부터 적용할지 정한다. Reth v2.8.1은 이름과 적용 조건을 목록에 순서대로 보관한다. 표준 빌드에서 순서를 유지하는 자료구조는 <code>Vec</code>이다. 이름으로 조건을 빨리 찾을 때는 <code>FxHashMap</code>을 쓴다. 이 판에서 <code>BTreeMap</code>의 정렬 순서로 일정을 정하면 안 된다.
          <CodeViewButton onClick={() => open("chain-hardforks")} />
        </p>
        <p>
          <code>ForkCondition</code>은 적용 조건을 네 가지로 구분한다. 번호로 정한 규칙이라면 후보 블록 번호를 보고 시각을 정했다면 머리글에 적힌 시각을 본다. 누적 난이도 조건(TTD)은 현재 블록의 난이도를 뺀 직전 누적값을 기준과 비교한다. 비활성 조건은 언제나 거짓이다.
          <CodeViewButton onClick={() => open("fork-condition")} />
        </p>
      </div>

      <ExplainedFormula
        question="이 블록에 규칙 f를 적용할까?"
        idea="조건에서 지정한 값끼리 비교한다. 시각 조건을 판단하려고 블록 번호와 평균 블록 시간으로 시각을 추정하지 않는다."
        formula={String.raw`\begin{aligned}
          a_B(n)&=[n\ge N_f]\\
          a_T(t)&=[t\ge T_f]\\
          a_D(D,d)&=[\max(D-d,0)\ge D_f]\\
          a_N&=0
        \end{aligned}`}
        mobileFormula={"\\begin{gathered}a_B(n)=[n\\ge N_f]\\\\a_T(t)=[t\\ge T_f]\\\\a_D(D,d)=\\\\{}[\\max(D-d,0)\\ge D_f]\\\\a_N=0\\end{gathered}"}
        annotatedFormula={String.raw`\begin{aligned}
          a_B(n)&=\underbrace{[n\ge N_f]}_{\text{후보 블록 번호}}\\
          a_T(t)&=\underbrace{[t\ge T_f]}_{\text{후보 헤더 시각}}\\
          a_D(D,d)&=\underbrace{[\max(D-d,0)\ge D_f]}_{\text{직전 누적 난이도}}\\
          a_N&=\underbrace{0}_{\text{항상 비활성}}
        \end{aligned}`}
        operations={[
          { expression: String.raw`[n\ge N_f]`, annotation: ["블록 번호 조건은 후보 번호만 비교한다.", "Block(100)이면 n=99는 거짓이고 n=100은 참이다."] },
          { expression: String.raw`[t\ge T_f]`, annotation: ["시각 조건은 후보 헤더의 유닉스 시각을 비교한다.", "Timestamp(1,000)이면 t=999는 거짓이고 t=1,000은 참이다."] },
          { expression: String.raw`[\max(D-d,0)\ge D_f]`, annotation: ["현재 누적 난이도 D에서 현재 블록 난이도 d를 빼 직전 값을 얻는다.", "포화 뺄셈으로 0보다 작아지지 않게 한 뒤 기준과 비교한다."] },
          { expression: String.raw`0`, annotation: ["Never 조건은 어떤 후보 문맥에서도 활성화되지 않는다."] },
        ]}
        terms={[
          { symbol: "n", name: "후보 블록 번호", description: "지금 검사하는 블록의 번호다." },
          { symbol: "t", name: "후보 헤더 시각", description: "지금 검사하는 헤더의 유닉스 시각이다." },
          { symbol: "N_f", name: "활성화 블록", description: "블록 번호 조건이 처음 참이 되는 번호다." },
          { symbol: "T_f", name: "활성화 시각", description: "시각 조건이 처음 참이 되는 값이다." },
          { symbol: "D,d,D_f", name: "난이도 값", description: "현재 누적 난이도, 현재 블록 난이도, 전환 기준값이다." },
          { symbol: "a_B,a_T,a_D,a_N", name: "조건별 결과", description: "각 조건을 선택했을 때 얻는 참과 거짓을 나타낸다." },
        ]}
        assumptions={[
          "판단할 때 같은 체인 명세와 블록 후보의 조건을 쓴다.",
          "TTD 식은 Reth v2.8.1이 사용하는 alloy-hardforks 0.4.11의 active_at_ttd를 따른다.",
        ]}
        interpretation="변경 시각이 1,000이면 후보 시각 999에서는 이전 규칙을 쓰고 1,000부터 새 규칙을 쓴다. 어떤 규칙을 쓸지 정한 뒤 그 규칙으로 블록이 유효한지 검증한다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>변경 직전과 바뀌는 순간, 그다음을 비교한다</h3>
        <p>
          이 예에 시각 999와 1,000, 1,001을 넣으면 차례로 이전 규칙, 새 규칙, 새 규칙이 나온다. 검증기와 EVM, 페이로드 빌더의 판단을 대조하면 어느 쪽에서 다른 조건을 읽었는지 찾는 데 도움이 된다.
        </p>
        <p>
          여러 하드포크가 같은 시각에 시작할 수도 있다. 이때도 Reth의 목록은 적용 순서를 유지한다. 다만 변경 일정을 요약한 포크 식별자(Fork ID)를 계산할 때 같은 번호나 같은 시각은 한 번만 넣는다. 적용 순서는 이름이나 맵의 정렬 순서로 짐작하지 않고 해당 태그의 목록과 시험 코드에서 확인한다.
          <CodeViewButton onClick={() => open("fork-id")} />
        </p>

        <h3>포크 식별자로 이웃의 변경 일정을 확인한다</h3>
      </div>
      <ForkIdChecksumViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          제네시스 해시에서 출발해 이미 적용한 변경의 블록 번호와 시각을 차례로 CRC32에 넣는다. 이 체크섬에 다음 변경 지점을 더해 포크 식별자로 보낸다. 서로 일정을 비교해 호환되지 않는다고 판단하면 블록 본문을 받기 전에 연결을 끊을 수 있다.
        </p>
        <p>
          식별자가 일치해도 이웃이 정직한지, 보내온 블록이 유효한지는 알 수 없다. 받은 블록은 전체 검증을 거친다.
        </p>
      </div>

      <div
        id="paper-eip-6122-forkid"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">[O] Final 표준 · 2026-10-27 확인</p>
        <p className="mt-2 text-sm font-semibold">EIP-6122 — 시각 기반 Fork ID</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          EIP-6122는 블록 번호를 먼저 반영하고 시각을 나중에 반영한다. 같은 번호나 시각은 체크섬에 한 번만 넣는다. 이 규칙은 이웃과 설정이 맞는지 확인하는 데 쓴다. 이웃의 정직성과 개별 블록의 유효성은 보장하지 않는다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://eips.ethereum.org/EIPS/eip-6122"
          target="_blank"
          rel="noreferrer"
        >
          EIP-6122 원문 보기
        </a>
      </div>
    </section>
  );
}
