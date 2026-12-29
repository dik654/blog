import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import GenesisViz from "./viz/GenesisViz";
import { codeRefs } from "./codeRefs";
import { RethChainSpecMapReturn } from "./RethChainSpecLocator";

export default function Genesis({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);

  return (
    <section id="genesis" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        초기 잔액 100은 어떻게 첫 블록에 남을까
      </h2>
      <GenesisViz onOpenCode={open} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          체인의 초기 계정과 첫 머리글에 넣을 값을 적은 입력을 제네시스(Genesis)라고 한다. 앨리스의 잔액 100을 계정 형식에 맞춰 상태 트리에 넣는다. 전체 트리를 요약한 상태 루트 R₁₀₀을 첫 블록의 머리글에 넣고 이 머리글 전체에서 해시 G₁₀₀을 구한다.
        </p>
        <p>
          앨리스의 주소는 그대로 두고 잔액만 101로 바꾼다. 계정에 기록할 값과 그 경로를 따라 계산한 값이 바뀐다. 이 예에서는 상태 루트 R₁₀₁과 첫 블록 해시 G₁₀₁을 얻는다. 체인 번호는 둘 다 777이지만 처음에 계산한 블록과 다르다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>첫 블록에도 시작 시점의 규칙을 적용한다</h3>
        <p>
          Reth v2.8.1의 <code>make_genesis_header</code>는 초기 계정에서 상태 루트를 구한다. 시작 시점에 London, Shanghai, Cancun, Prague, Amsterdam 중 어떤 규칙이 이미 적용되는지 확인하고 그에 따라 머리글의 필드를 채운다.
          </p>
          <p>
          최신 규칙의 필드를 모두 넣거나 메인넷의 필드 목록을 다른 체인에 그대로 복사하면 의도와 다른 첫 블록을 만들 수 있다.
          <CodeViewButton onClick={() => open("make-genesis")} />
        </p>
        <p>
          내장 메인넷 설정은 계산한 머리글에 이미 알려진 <code>MAINNET_GENESIS_HASH</code>를 짝지어 둔다. 직접 설정을 만드는 빌더는 <code>make_genesis_header</code>의 결과를 해시가 아직 계산되지 않은 봉인 헤더에 넣는다. JSON을 읽은 뒤에는 예상한 첫 블록의 해시와 맞는지 따로 확인한다.
          <CodeViewButton onClick={() => open("mainnet-spec")} />
          <CodeViewButton onClick={() => open("custom-spec-build")} />
        </p>

        <h3>어떤 값부터 달라지는지 확인한다</h3>
        <p>
          초기 잔액이 다르면 시작할 때부터 상태 루트와 제네시스 해시가 달라진다. 적용 시각이 다른 규칙은 그 시점부터 판단이 갈릴 수 있다. 이웃과 포크 식별자를 비교하면 이런 차이 중 일부를 일찍 알 수 있다. 개별 블록의 검증은 여전히 필요하다.
        </p>
        <p>
          같은 입력을 다시 넣어 상태 루트와 첫 블록 해시가 일치하는지 확인한다. 다음으로 초기 잔액 100을 101로 바꿔 두 값이 달라지는지 본다. 시각 999, 1,000, 1,001에서는 네 곳 모두 이전 규칙, 새 규칙, 새 규칙을 고르는지 대조한다. 이 시험은 규칙 선택을 확인하는 데 쓴다. 처리 속도나 배포 가능 여부는 따로 평가한다.
        </p>
      </div>

      <div
        id="paper-reth-chainspec-source"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">[O] 공식 구현 · 2026-10-27 확인</p>
        <p className="mt-2 text-sm font-semibold">Reth v2.8.1 제네시스 헤더 생성</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          이 함수는 초기 계정에서 상태 루트를 계산하고 시작할 때 적용하는 규칙에 따라 머리글의 필드를 채운다. 직접 만든 체인의 경제적 안전성과 다른 클라이언트와의 호환 여부는 따로 확인해야 한다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/chainspec/src/spec.rs#L45-L108"
          target="_blank"
          rel="noreferrer"
        >
          make_genesis_header 소스 보기
        </a>
      </div>

      <aside className="not-prose my-8 border-y border-border py-5" aria-label="읽고 바로 확인할 질문">
        <p className="text-[10px] font-bold text-primary">읽고 바로 확인하기</p>
        <ol className="mt-3 space-y-3 text-sm leading-6">
          <li><strong>1.</strong> 체인 번호 777이 같아도 앨리스의 초기 잔액이 다르면 왜 첫 블록이 달라질까? <span className="text-muted-foreground">(1절과 4절)</span></li>
          <li><strong>2.</strong> 변경 시각 1,000에서 후보 헤더 시각 999와 1,000은 각각 어느 규칙을 고를까? <span className="text-muted-foreground">(3절)</span></li>
          <li><strong>3.</strong> Fork ID가 통과하면 개별 블록 검증을 생략해도 될까? <span className="text-muted-foreground">(3절)</span></li>
        </ol>
      </aside>

      <RethChainSpecMapReturn />
    </section>
  );
}
