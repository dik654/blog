import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import BuilderDetailViz from "./viz/BuilderDetailViz";
import StartupRecordViz from "./viz/StartupRecordViz";
import { codeRefs } from "./codeRefs";

export default function NodeBuilder({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  const open = (key: string) => onCodeRef(key, codeRefs[key]);

  return (
    <section id="node-builder" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        조립 순서가 틀리면 컴파일할 때 드러난다
      </h2>
      <BuilderDetailViz onOpenCode={open} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          부품이 있는지 <code>has_components: bool</code> 같은 값으로만 표시하면 잘못된 순서를 실행 직전에야 발견할 수 있다. Reth v2.8.1의 빌더는 조립할 때마다 돌려주는 자료형을 바꾼다. <code>NodeBuilder</code>에서 노드 형식을 고르면 <code>NodeBuilderWithTypes</code>가 된다. 부품까지 정하면 <code>NodeBuilderWithComponents</code>가 된다.
        </p>
        <p>
          각 단계의 자료형에 따라 호출할 수 있는 메서드가 달라진다. 필요한 기능을 정의한 트레이트의 조건도 만족해야 한다. 제네릭 매개변수와 메서드의 이름은 판본마다 다를 수 있다. 정확한 표기는 v2.8.1 태그의 소스에서 확인한다. 이 글의 코드는 흐름을 보이려고 줄였다.{" "}
          <CodeViewButton onClick={() => open("builder-states")} />
        </p>
        <h3>조립 상태를 자료형으로 표현하는 이유</h3>
        <p>
          노드 형식을 정하기 전에 이더리움용 부품을 붙이려고 하면 블록과 거래, 체인 명세에 어떤 형식을 쓸지 알 수 없다. 핵심 부품 없이 시작하려고 해도 거래 풀과 네트워크, 실행기를 만들 방법이 없다.
        </p>
        <p>
          이처럼 현재 상태를 자료형으로 구분하는 방식을 형식 상태(typestate)라고 한다. 잘못된 순서를 쓰면 메서드가 없거나 트레이트 조건을 만족하지 못해 컴파일에 실패한다. 한 구조체에 모든 값을 <code>Option</code>으로 두면 실행 중 조건문이나 시험으로 같은 오류를 찾아야 한다.
        </p>
      </div>


      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>실행할 때 확인할 다섯 단계</h3>
        <p>
          자료형이 맞아도 데이터베이스를 열거나 저장 형식을 바꾸다 멈출 수 있다. 소켓 연결과 이웃 노드 통신, RPC를 시작할 때 부르는 추가 함수인 훅도 실행 도중 실패할 수 있다.
        </p>
      </div>

      <StartupRecordViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          <strong>[A]</strong> 각 단계가 끝날 때 시도 식별자를 고정해 상태와 함께 남긴다. 최소한{" "}
          <code className="break-all">
            config_validated→storage_open→components_initialized→add_ons_started→ready
          </code>
          다섯 상태를 구분한다.
        </p>
        <p>
          중간에 멈추면 마지막으로 저장한 상태를 읽고 열어 둔 자원을 정리한다. 같은 작업이 두 번 반영되지 않도록 확인하고 다시 시작한다. 실행 핸들을 받는 것과 준비 완료 여부도 구분한다.
        </p>
        <h3>훅은 언제 부르고 실패하면 어떻게 할까</h3>
        <p>
          핵심 부품을 초기화한 직후나 노드를 시작한 뒤, RPC를 연 뒤에 훅을 부를 수 있다. 조회 계층이 준비되기 전에 실패할 때와 공개 RPC를 연 뒤 실패할 때는 영향이 다르다.
          </p>
          <p>
          훅마다 받는 값과 외부에 남기는 변경, 제한 시간을 정한다. 실패했을 때 시작을 중단할지, 기능을 줄여 실행할지도 정한다. 재시작할 때 같은 작업이 두 번 실행되지 않도록 하는 방법도 필요하다.{" "}
          <CodeViewButton onClick={() => open("builder-node")} />
        </p>
      </div>

      <div
        id="paper-reth-node-builder"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">[O] 공식 API와 v2.8.1 소스 · 2026-10-27 확인</p>
        <p className="mt-2 text-sm font-semibold">
          Reth NodeBuilder documentation
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          공식 문서는 <code>NodeConfig</code>에서 노드 형식을 정하고 <code>NodeHandle</code>을 얻기까지 거치는 조립 단계와 훅을 설명한다. 다음 판본의 트레이트 이름은 바뀔 수 있다. 실행 중인 서비스가 정상인지는 따로 확인한다.
        </p>
        <a
          className="mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://reth.rs/docs/reth/builder/struct.NodeBuilder.html"
          target="_blank"
          rel="noreferrer"
        >
          NodeBuilder 공식 문서
        </a>
        <a
          className="ml-5 mt-3 inline-block text-sm font-medium text-primary hover:underline"
          href="https://github.com/paradigmxyz/reth/blob/v2.8.1/crates/node/builder/src/builder/mod.rs"
          target="_blank"
          rel="noreferrer"
        >
          v2.8.1 소스
        </a>
      </div>
    </section>
  );
}
