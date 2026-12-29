import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ComponentsViz from "./viz/ComponentsViz";
import RollbackPairViz from "./viz/RollbackPairViz";
import { codeRefs } from "./codeRefs";
import { RethCliMapReturn } from "./RethCliLocator";

export default function Components({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);

  return (
    <section id="components" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        거래 풀을 바꾸면 어떤 부품을 함께 확인할까
      </h2>
      <ComponentsViz onOpenCode={open} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          거래 풀은 블록에 담길 거래를 보관하는 대기열이다. 거래 풀을 바꾸면 네트워크가 그 거래를 전파할 수 있는지, 페이로드 빌더가 후보로 고를 수 있는지 확인한다. 실행기가 받는 블록의 형식까지 함께 맞춰야 한다. 네 부품은 각자 정한 연관 형식과 트레이트의 조건으로 연결돼 있다.{" "}
          <CodeViewButton onClick={() => open("node-components")} />
        </p>
      </div>


      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>핵심 부품과 부가 기능에서 생긴 문제를 구분한다</h3>
        <p>
          블록을 처리하는 핵심 부품은 실행기와 거래 풀, 네트워크와 페이로드 빌더다. RPC 모듈과 실행 확장(ExEx), 상태를 관찰하는 훅은 핵심 부품이 제공하는 기능을 쓴다.
        </p>
        <p>
          직접 구성한 체인에서 EVM 설정을 바꾸면 그 체인에서 쓸 거래나 실행 영수증의 규칙도 바꿔야 할 수 있다. 네트워크 전송 방식이 호환되면 그대로 쓸 수 있다.
        </p>
        <p>
          RPC 확장 하나가 멈춰도 합의 규칙을 적용하는 실행기는 정상일 수 있다. 어느 부품이 어떤 일에 실패했는지 알아야 필요한 부분만 다시 시도하거나 되돌릴 수 있다.
        </p>

        <h3>두 판본을 같은 조건에서 비교하는 방법</h3>
        <p>
          <strong>[A]</strong> 조립 순서가 틀리거나 연관 형식이 맞지 않거나 부가 기능의 조건이 빠졌을 때 컴파일이 실패하는지 작은 예제로 확인한다.
        </p>
        <p>
          실행 단계에서는 기존판과 후보판에 같은 체인 명세와 저장소 복사본, 설정을 쓴다. 격리한 시험 환경에서 JWT 누락과 포트 점유, 저장 형식 불일치, 부품 초기화 실패와 훅 제한 시간 초과에 어떻게 대응하는지 대조한다. 갑자기 멈춘 경우와 정상 종료한 경우도 포함한다.
        </p>
        <p>
          최종 설정과 서비스 상태, 정본 해시와 상태 루트가 일치하는지 먼저 확인한다. 그다음 시작하는 데 걸린 시간과 자원 사용량을 비교한다.
        </p>
      </div>

      <RollbackPairViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이전 판으로 복구하려면 이전 실행 파일과 설정 요약값, 호환되는 저장소 복사본과 저장 형식 변경 기록이 필요하다. 새 판이 저장소를 되돌릴 수 없게 바꿨다면 예전 실행 파일을 가져와도 그 저장소를 열지 못할 수 있다.{" "}
          <CodeViewButton onClick={() => open("components-struct")} />
        </p>
      </div>

      <div className="not-prose my-8 border-y border-border py-4" aria-label="현재 측정 상태">
        <p className="text-[10px] font-bold text-primary">[M] 미측정</p>
        <p className="mt-2 max-w-3xl break-keep text-sm leading-6 text-muted-foreground">
          공식 자료를 바탕으로 시험 방법을 정리했다. 이 저장소에서는 v2.8.1을 시작하는 데 든 시간과 실패 뒤 자원 정리, 상태 일치 여부를 직접 측정하지 않았다.
        </p>
      </div>

      <div
        id="paper-reth-v281-release"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">[O] 공식 릴리스 · 2026-10-23</p>
        <p className="mt-2 text-sm font-semibold">Reth v2.8.1</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          v2.8.1은 후디(Hoodi)에서 취소된 암스테르담(Amsterdam) 활성화 일정을 뺐다. 릴리스 노트에는 예정 시각 전까지 갱신해야 한다고 적혀 있다. 데이터베이스 변경이 없어 v2.8.0으로 내릴 수 있지만, 후디에서 v2.8.0을 쓰면 잘못된 일정이 다시 적용된다. 저장 형식과 체인 규칙은 따로 확인한다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1"
          target="_blank"
          rel="noreferrer"
        >
          v2.8.1 릴리스 노트
        </a>
      </div>

      <RethCliMapReturn />
    </section>
  );
}
