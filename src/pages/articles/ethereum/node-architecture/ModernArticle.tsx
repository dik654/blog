import { Link } from "react-router-dom";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { teachCodeRefs } from "./teachCodeRefs";
import {
  ArchitectureLearningPathsViz,
  BalanceTransitionViz,
  DecisionSeparationViz,
  NodeRequestTraceViz,
  PayloadStateViz,
  StateOwnershipViz,
  SystemBlackBoxViz,
  SystemSettledViz,
} from "./viz/ModernNodeArchitectureViz";

export default function ModernNodeArchitectureArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
    <article className="space-y-14 [&_section]:space-y-5 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
      <section id="overview" data-teach-level="S">
        <h2>1. 한 노드에서 계산과 선택을 나눠 맡는 두 프로그램</h2>
        <SystemBlackBoxViz />
        <p><strong>A가 B에게 10 ETH를 보내는 거래가 새 블록 후보에 담겼다고 하자.</strong> 이더리움 노드에서는 한 프로그램이 직전 블록의 잔액을 바탕으로 두 계정의 새 잔액을 계산한다. 다른 프로그램은 여러 후보 중 지금 따를 기록을 고른다.</p>
        <p>두 프로그램은 각각 저장소를 둔다. 네트워크를 통해 다른 노드와 블록 후보와 거래를 주고받고, 지갑과 검증자 도구에는 결과를 읽는 창구를 제공한다.</p>

        <p>기록을 고르는 쪽을 <strong>합의 클라이언트(CL)</strong>, 거래를 계산하는 쪽을 <strong>실행 클라이언트(EL)</strong>라고 한다. 두 프로그램은 <strong>Engine API</strong>로 후보의 실행 내용과 판정을 주고받는다. 주고받은 결과는 각자 맡은 일에 맞춰 따로 저장한다.</p>
        <p>두 프로그램의 자리를 그대로 두고 송금 한 건과 그 거래가 담긴 블록 후보를 따라가 보자.</p>
      </section>

      <section id="black-box" data-teach-level="B">
        <h2>2. 송금과 블록 후보가 서로 다른 길로 들어온다</h2>
        <NodeRequestTraceViz />
        <p>사용자가 A 계정에서 B 계정으로 10 ETH를 보내면 송금 요청은 실행 클라이언트가 받는다. 이 송금을 포함한 새 블록 후보는 합의 클라이언트가 받는다.</p>
        <p>그림을 한 장면씩 넘기면 같은 자리에서 송금과 블록 후보, 실행 판정과 선택 결과가 오가는 순서를 볼 수 있다.</p>

        <p>합의 클라이언트가 실행 클라이언트에 묻는다. “부모 블록의 상태에서 이 송금을 실행하면 후보에 적힌 결과가 나올까?” 답이 VALID여도 현재 기록이 바로 바뀌는 것은 아니다. 합의 클라이언트가 투표와 가지 선택(fork choice) 규칙에 따라 후보를 현재 가지의 끝(head)으로 고르고 그 결과를 알려야 두 프로그램의 기록이 맞는다.</p>
        <p>여기서는 실행 검증을 마친 정상 경로를 따라간다. 동기화 중에는 실행 판정이 끝나기 전에 잠정적으로 정한 낙관적 head가 보일 수 있다. 짧은 시간에는 제안자에게 주는 가중치도 선택에 영향을 미친다.</p>
      </section>

      <section id="case" data-teach-level="0">
        <h2>3. 10 ETH를 보낸 뒤 두 계정에 남은 잔액</h2>
        <BalanceTransitionViz />
        <p>부모 블록의 잔액을 A는 100 ETH, B는 0 ETH로 놓자. 후보에 담긴 거래는 A가 B에게 10 ETH를 보내고 처리 비용 0.000042 ETH를 내는 송금 한 건뿐이라고 가정한다.</p>

        <p>실행 클라이언트가 부모 상태에서 이 거래를 실행하면 A의 잔액은 89.999958 ETH, B의 잔액은 10 ETH가 된다. 이 계산이 맞다는 것과 지금 이 후보를 따른다는 것, 이 기록이 최종 확정됐다는 것은 각각 따로 확인해야 한다.</p>
        <p>금액은 계산을 보여 주기 위해 정했다. 실제 처리 비용은 거래 종류와 적용 규칙에 따라 달라진다.</p>
      </section>

      <section id="parts" data-teach-level="1">
        <h2>4. 두 저장소에 같은 블록을 어떻게 기록할까?</h2>
        <StateOwnershipViz />
        <p>실행 저장소에는 블록별 계정 잔액과 프로그램 상태, 실행 결과가 남는다. 합의 저장소에는 후보와 투표, 현재 따르는 가지, 더 안정적인 지점과 최종 확정 지점이 남는다.</p>

        <p>실행 결과가 VALID여도 최종 확정(finalized)됐다고 볼 수 없다. 합의 클라이언트가 후보를 골라도 틀린 계산이 유효해지지는 않는다. 합의 클라이언트는 head, 더 안전한 지점(safe), finalized를 정한다. 실행 클라이언트도 <code>forkchoiceUpdated</code>로 각 지점을 가리키는 값을 받아 적용하고 저장한 뒤 JSON-RPC 조회에 쓴다.</p>
      </section>

      <section id="why-parts" data-teach-level="2">
        <h2>5. 부모 상태가 없으면 판정을 보류하는 이유</h2>
        <DecisionSeparationViz />
        <p>새 후보의 부모 상태가 없으면 실행 클라이언트가 잔액을 다시 계산할 수 없다. 자료 부족을 오류로 기록하면 나중에 부모 상태를 확보해도 올바른 후보를 버릴 수 있다. 그렇다면 계산하기 전에 성공으로 표시해도 될까? 그러면 틀린 상태를 받아들일 수 있다.</p>

        <p>이 예에서는 자료가 부족하면 SYNCING, 실행 결과가 맞지 않으면 INVALID, 맞으면 VALID로 답한다. 부모 상태를 확보하고 같은 후보를 다시 검증하는 경로는 <Link to="/cs/blockchain/reth-sync">Reth 동기화</Link>에서 살펴본다. 호출 방식별 응답 규칙은 <Link to="/cs/blockchain/reth-rpc">Reth RPC 경계</Link>에서 확인할 수 있다.</p>
      </section>

      <section id="payload-state" data-teach-level="3">
        <h2>6. 실행 검증을 통과하면 어느 기록이 바뀔까?</h2>
        <PayloadStateViz />
        <p>VALID는 후보의 거래를 실행해 결과가 맞는지 확인한 판정이다. head·safe·finalized는 합의 클라이언트가 고른 기록의 위치다. 실행 클라이언트는 이 세 위치를 전달받는다.</p>

        <div className="not-prose flex flex-wrap gap-3">
          <CodeViewButton
            label="VALID와 SYNCING을 결정하는 코드"
            onClick={() => sidebar.open("validation", teachCodeRefs.validation)}
          />
          <CodeViewButton
            label="새 head를 적용하는 코드"
            onClick={() => sidebar.open("choice", teachCodeRefs.choice)}
          />
        </div>
        <p>두 버튼을 열면 Reth v2.2.0에서 실행 결과를 판정하는 부분과 기록 선택을 적용하는 부분이 나온다. 다른 버전에서 구현 이름과 줄 번호가 달라져도 같은 요청을 따라가며 두 역할을 구분해 볼 수 있다.</p>
        <p>ACCEPTED나 latestValidHash처럼 호출 방식과 버전에 따라 달라지는 응답은 해당 규격에서 확인해야 한다. 호출 순서와 버전은 <Link to="/cs/blockchain/prysm-engine-api">Prysm Engine API</Link>, 현재 기록을 정하는 과정은 <Link to="/cs/blockchain/prysm-forkchoice">Prysm 가지 선택</Link>, 확정 조건은 <Link to="/cs/blockchain/prysm-finality">Prysm 최종성</Link>에서 다룬다.</p>
      </section>

      <section id="release" data-teach-level="4">
        <h2>7. 두 프로그램이 기록을 맞춘 뒤 확인할 것</h2>
        <SystemSettledViz />
        <p>실행 저장소에는 검증한 계정 상태와 합의 클라이언트가 알려 준 head·safe·finalized의 위치가 남는다. 합의 저장소에서는 선택의 근거인 후보와 투표, 체크포인트를 찾을 수 있다. 같은 요청이 다시 왔을 때의 처리는 구현과 호출 당시의 상태에 달려 있다. 두 저장소에 어떤 근거가 남는지만으로 재처리 방식까지 확정하기는 어렵다.</p>

        <ul className="list-disc space-y-3 pl-6">
          <li>부모 상태가 없어 계산하지 못한 후보를 INVALID로 저장해도 될까? (5절)</li>
          <li>새 후보가 VALID라면 그 후보를 곧바로 finalized로 표시해도 될까? (6절)</li>
          <li>현재 기록을 누가 결정하고, 실행 클라이언트는 그 결과를 조회에 어떻게 쓸까? (4절)</li>
        </ul>
        <p>세 질문에 답할 때 실행 결과와 기록 선택을 구분했다면 노드 한 대의 동작을 설명할 수 있다. 호출 규격이나 코드에서 확인하고 싶은 부분은 다음 절에서 골라 보자.</p>
      </section>

      <section id="deeper" data-teach-level="5">
        <h2>8. 호출 규격과 구현, 장애 복구를 더 살펴보려면</h2>
        <ArchitectureLearningPathsViz />
        <p>전체 구조를 이해하는 데는 7절까지면 충분하다. 구현과 장애 복구까지 보려면 그림에서 더 알고 싶은 부분을 고르면 된다.</p>

        <div className="grid gap-3 sm:grid-cols-2">
          <div id="paper-engine-api" className="border-l-2 border-border pl-4">
            <h3 className="font-bold">호출 계약의 근거</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground"><a href="https://github.com/ethereum/execution-apis/tree/5aebdfdd45cadeb723be4bd45b4611b71c8b1c85" target="_blank" rel="noreferrer" className="underline underline-offset-4">Ethereum execution-apis의 해당 버전</a>에서 Engine 메서드와 상태값, 버전별 메시지 형식을 확인할 수 있다.</p>
          </div>
          <div id="paper-reth-node" className="border-l-2 border-border pl-4">
            <h3 className="font-bold">실행 구현의 근거</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground"><a href="https://github.com/paradigmxyz/reth/tree/88505c7fcbfdebfd3b56d88c86b62e950043c6c4" target="_blank" rel="noreferrer" className="underline underline-offset-4">Reth v2.2.0 소스</a>에서 실제 모듈과 조건별 처리를 확인한다. 이 글에서 실제 노드 장애 시험을 수행한 것은 아니다.</p>
          </div>
        </div>
      </section>
    </article>
    <CodeSidebar
      codeRefKey={sidebar.codeRefKey}
      codeRef={sidebar.codeRef}
      onClose={sidebar.close}
      onNavigate={sidebar.navigate}
      codeRefs={teachCodeRefs}
      fileTrees={{}}
      projectMetas={{
        reth: {
          id: "reth",
          label: "Reth v2.2.0 · Rust",
          badgeClass: "border-orange-500 bg-orange-500/10 text-orange-700",
        },
      }}
    />
    </>
  );
}
