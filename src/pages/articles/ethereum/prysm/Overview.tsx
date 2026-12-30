import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SeriesReadingMap from "@/components/articles/series-reading-map";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import { SERIES_READING_PATHS } from "@/content/series-reading-paths";
import { codeRefs } from "./codeRefs";
import { prysmTree } from "./fileTrees";
import EngineVerdictViz from "./viz/EngineVerdictViz";
import HeadFinalityPointersViz from "./viz/HeadFinalityPointersViz";
import PrysmArchitectureViz from "./viz/PrysmArchitectureViz";
import {
  PRYSM_CASE,
  PRYSM_CHECK,
  PRYSM_EVIDENCE,
  PRYSM_OWNERS,
  PRYSM_RECEIVE,
  PRYSM_RELEASE,
  PRYSM_RUNTIME,
  PRYSM_VALIDATOR,
} from "./viz/sectionHeads.shorts";

const OWNERS = [
  {
    name: "Beacon node",
    owns: "받은 block·attestation(투표 메시지)을 검증하고 beacon state(합의 상태)와 fork-choice(따라갈 가지 고르기) 후보를 관리한다.",
    doesNotOwn: "Validator의 비밀키와 EVM transaction 실행",
  },
  {
    name: "Validator client",
    owns: "배정된 duty(임무)를 확인해 proposal·attestation에 서명하고, slashing protection(충돌 서명 방지)을 통과한 것만 제출한다.",
    doesNotOwn: "어느 branch를 head로 고를지 결정하는 일",
  },
  {
    name: "Execution client",
    owns: "Execution payload(블록에 담긴 실행 자료)의 transaction과 EVM state transition(상태 전이)을 검증한다.",
    doesNotOwn: "Beacon committee와 finality 규칙",
  },
] as const;

export default function Overview() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <div>
          <p className="text-xs font-bold text-primary">먼저 한 문장으로</p>
          <h2 className="mt-2 break-keep text-3xl font-bold leading-tight">
            받은 블록을 검증 증거로 바꾸는 합의 클라이언트, Prysm
          </h2>
        </div>
        <PrysmArchitectureViz />
        <p className="text-lg leading-8">
          Peer(연결된 다른 노드)에게서 블록을 받는 일, 규칙에 맞는 상태를
          계산하는 일, 그 블록이 지금의 head(따라가는 가지의 끝)가 되는 일,
          되돌리기 어려운 finality(확정)를 얻는 일은 모두 다르다. Prysm은 이
          차이를 보존하면서 거래 실행은 execution client에, 서명 권한은
          validator client에 맡긴다.
        </p>
        <p>
          그러니 패키지 이름부터 외울 필요는 없다. 설명용 block B352 한 건이
          들어온 뒤 어디에서 멈출 수 있고, 어느 결과가 다음 판단의 입력이
          되는지를 먼저 따라가 보자.
        </p>
        <ContentBoundary article="prysm" />
      </section>

      <section id="case" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">끝까지 따라갈 한 건</h2>
        <ShortExplainer spec={PRYSM_CASE} />
        <div
          className="not-prose grid gap-px bg-border p-px sm:grid-cols-4"
          aria-label="Prysm 아키텍처 설명용 block fixture"
        >
          {[
            ["Block", "B352", "slot 352 · parent는 slot 351"],
            ["Consensus", "통과", "post-state S352를 계산"],
            ["Execution", "SYNCING", "아직 EVM 판정이 끝나지 않음"],
            ["Validator", "index 17", "slot 352 attestation duty"],
          ].map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4">
              <span className="text-[9px] font-bold text-muted-foreground">
                {label}
              </span>
              <strong className="mt-1 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">
                {detail}
              </p>
            </div>
          ))}
        </div>
        <p>
          숫자는 설명을 이어 붙이려고 둔 가상 값이다. 눈여겨볼 점은{" "}
          <strong>
            consensus 통과와 execution 확정이 동시에 끝나지 않을 수 있다
          </strong>
          는 것인데, 이 사례의 B352는 버려지지 않고 “실행 판정이 남은 후보”로
          들어간다. 다만 그것만으로 head나 finalized block이 되지는 않는다.
        </p>
      </section>

      <section id="owners" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          왜 세 프로그램으로 나눌까?
        </h2>
        <ShortExplainer spec={PRYSM_OWNERS} />
        <p>
          한 프로세스가 모든 일을 할 수도 있어 보인다. 그러나 장부 합의, 거래
          실행, 비밀키 서명은 실패했을 때의 피해와 복구 방법이 서로 다르다.
          책임을 나눠 두면 execution client가 동기화 중이어도 consensus 후보
          상태를 표시할 수 있고, beacon node가 침해돼도 validator client의
          slashing check가 마지막 방어선으로 남는다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px md:grid-cols-3">
          {OWNERS.map((owner) => (
            <article key={owner.name} className="min-w-0 bg-background p-4">
              <h3 className="break-keep text-sm font-bold">{owner.name}</h3>
              <p className="mt-3 break-keep text-xs leading-6">{owner.owns}</p>
              <p className="mt-3 border-l-2 border-primary/50 pl-3 break-keep text-[10px] leading-5 text-muted-foreground">
                맡지 않는 일 · {owner.doesNotOwn}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="receive" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          블록을 받았는데 왜 바로 상태를 바꾸지 않을까?
        </h2>
        <ShortExplainer spec={PRYSM_RECEIVE} />
        <p>
          같은 root(블록을 가리키는 해시값)를 이미 처리했는지, 금지된
          root인지, 다른 goroutine이 처리 중인지부터 확인해야 하기 때문이다.
          그다음에는 parent의 pre-state(적용 전 상태)를 찾아 consensus
          transition과 execution payload 판정을 수행한다. Blob·data column처럼
          따로 받아야 하는 데이터도 쓸 수 있는 상태여야 한다.
        </p>
        <p>
          이 순서를 건너뛰면 잘못된 블록이 중간 state와 cache를 남길 수 있다.
          반대로 모든 검사를 마친 결과만 저장해 두면, 재시작한 뒤에도 “어디까지
          끝냈는가”를 block root와 post-state root로 다시 확인할 수 있다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() =>
              sidebar.open("block-lifecycle", codeRefs["block-lifecycle"])
            }
          />
          <span className="min-w-0 text-xs text-muted-foreground [overflow-wrap:anywhere]">
            v7.3.1의 실제 ReceiveBlock: 중복
            검사→pre-state→consensus·Engine→DA→후보·checkpoint
          </span>
        </div>
      </section>

      <section id="state-head-finality" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          상태를 계산했는데 왜 아직 head가 아닐까?
        </h2>
        <HeadFinalityPointersViz />
        <p>
          State transition은 “이 parent 위에 B352를 적용하면 S352가 나온다”는
          답을 준다. Fork choice는 유효한 branch(가지) 여럿 가운데 attestation
          weight(투표 무게)와 ancestry(조상 관계)를 보고 지금 따라갈 끝을
          고르며, finality는 epoch(slot을 묶은 기간) 단위의 더 강한 증거가 쌓인
          checkpoint(기준 지점)를 가리킨다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["Post-state", "이 후보를 계산할 수 있는가?", "B352 → S352"],
            [
              "Head",
              "지금 어느 branch를 따라갈 것인가?",
              "vote가 바뀌면 이동 가능",
            ],
            [
              "Finalized",
              "어디까지 되돌리기 어려운가?",
              "head보다 느리게 전진",
            ],
          ].map(([name, question, result]) => (
            <article key={name} className="min-w-0 bg-background p-4">
              <p className="font-mono text-[10px] font-black text-primary">
                {name}
              </p>
              <p className="mt-2 break-keep text-xs font-bold leading-5">
                {question}
              </p>
              <p className="mt-2 break-keep text-[10px] leading-5 text-muted-foreground">
                {result}
              </p>
            </article>
          ))}
        </div>
        <p>
          그래서 API나 로그에 “latest state”라고만 쓰면 어느 포인터인지 알 수
          없다. Block root·state root와 함께 head, justified, finalized 가운데
          무엇을 읽었는지 적어 두어야 짧은 reorg 뒤에도 같은 장면을 복원할 수
          있다.
        </p>
      </section>

      <section id="engine" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          Engine이 SYNCING인데 후보를 남기는 까닭
        </h2>
        <EngineVerdictViz />
        <p>
          SYNCING은 “유효하다”는 답이 아니라 “execution client가 아직 판정을
          끝내지 못했다”는 뜻이다. Consensus transition과 data
          availability(필요한 데이터를 구할 수 있음)가 통과했다면 Prysm은 이
          상태를 optimistic(낙관적 보류) 표시가 붙은 후보로 보존할 수 있다.
          나중에 VALID가 오면 표시를 풀고, INVALID가 오면 관련 branch를
          제거한다. VALID는 그 block과 조상의 표시만 푼다. 그 위에 이어진
          block은 자기 자신이나 그 위의 block이 VALID를 받을 때까지 optimistic
          표시가 남는다.
        </p>
        <p>
          둘을 구분해 두었기 때문에 execution client가 잠시 동기화에 뒤처진
          것과 실제로 규칙을 어긴 것을 같은 장애로 처리하지 않는다. 다만
          optimistic 후보를 finalized execution처럼 사용자에게 내보내서는 안
          된다.
        </p>
      </section>

      <section id="validator" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          Validator client는 왜 head만 보고 바로 서명하지 않을까?
        </h2>
        <ShortExplainer spec={PRYSM_VALIDATOR} />
        <p>
          Validator 17에게 같은 slot의 서로 충돌하는 attestation 두 개를
          보내면 비밀키는 둘 다 정상으로 서명할 수 있다. 암호가 아니라
          duty(임무)와 과거 서명 기록이 문제인 것이다. 그래서 validator client는
          committee duty를 찾고 domain(서명의 용도 구분값)·signing root(서명할
          해시값)를 계산해 서명한 뒤, local slashing-protection DB가 충돌하는 것의 제출을 거절하게 한다.
        </p>
        <p>
          Remote signer(따로 둔 서명기)를 써도 이 경계는 사라지지 않는다.
          요청에는 key·slot·duty type·fork domain·signing root를 넣고, timeout
          뒤에는 새 요청을 무작정 만들지 말고 같은 root의 receipt(처리
          기록)부터 조회해야 한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() =>
              sidebar.open(
                "validator-attestation",
                codeRefs["validator-attestation"],
              )
            }
          />
          <span className="min-w-0 text-xs text-muted-foreground [overflow-wrap:anywhere]">
            v7.3.1의 실제 duty→signing root→서명→slashing check→제출 경로
          </span>
        </div>
      </section>

      <section id="runtime" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          Prysm이라는 한 실행 파일 안은 어떻게 나뉠까?
        </h2>
        <ShortExplainer spec={PRYSM_RUNTIME} />
        <p>
          BeaconNode는 P2P·sync·blockchain·database·API의 세부 로직을 한 함수에
          직접 쓰지 않는다. 등록해 둔 service를 함께 시작하고, 종료 신호가 오면
          service와 DB를 닫을 뿐이다. “한 binary”와 “한 책임”은 같은 말이
          아니다.
        </p>
        <p>
          운영할 때는 이 구분이 재시작과 장애 분석의 기준이 된다. Peer는
          정상인데 block processing이 밀리는지, Engine 응답만 늦는지, DB close가
          끝나지 않는지를 service별 지표와 trace로 나눠 봐야 한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() =>
              sidebar.open("node-lifecycle", codeRefs["node-lifecycle"])
            }
          />
          <span className="min-w-0 text-xs text-muted-foreground [overflow-wrap:anywhere]">
            v7.3.1의 실제 BeaconNode service 시작·종료 경계
          </span>
        </div>
      </section>

      <section id="release-gate" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          새 버전은 무엇이 같아야 통과시킬까?
        </h2>
        <ShortExplainer spec={PRYSM_RELEASE} />
        <p>
          Base(기존 판)와 candidate(새 판)에는 같은 입력과 같은 장애 순서를
          준다. 그래야 결과의 차이가 새 버전에서 생겼다고 말할 수 있다.
        </p>
        <div
          className="not-prose grid gap-px bg-border p-px sm:grid-cols-3"
          aria-label="Prysm 새 버전 비교 순서"
        >
          {[
            [
              "같은 입력",
              "Genesis·network·fork와 block·peer·Engine 응답을 고정한다.",
            ],
            [
              "같은 장애",
              "잘못된 SSZ(직렬화 형식)·서명·전이, reorg(따라가던 가지가 바뀜), Engine 지연·거절, signer timeout(서명기 응답 시간 초과)과 재시작을 반복한다.",
            ],
            [
              "같은 결론",
              "수락·거절, state root, head·finality와 slashing 판단이 같은지 먼저 본다.",
            ],
          ].map(([label, detail]) => (
            <article key={label} className="min-w-0 bg-background p-4">
              <strong className="text-xs">{label}</strong>
              <p className="mt-2 break-keep text-[10px] leading-5 text-muted-foreground">
                {detail}
              </p>
            </article>
          ))}
        </div>
        <p>
          slot 처리 지연의 p95·p99(지연이 긴 쪽 5%·1%의 경계값), 놓친 duty 수,
          peer 상태와 자원 비용은 이 정확성 검사를 통과한 뒤에만 비교한다.
        </p>
        <div className="not-prose border-l-2 border-primary pl-4 text-sm leading-7">
          <strong>버전 영수증</strong>
          <div className="mt-3 grid gap-2 text-xs text-muted-foreground sm:grid-cols-2">
            <span>Prysm v7.3.1 · commit 96d418cd</span>
            <span>Network · genesis root · 활성 fork</span>
            <span>Feature flags · execution-client version</span>
            <span>Validator·slashing DB schema</span>
          </div>
        </div>
      </section>

      <nav id="next" aria-label="이어서 읽을 글" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          이 큰 그림에서 어디로 내려갈까?
        </h2>
        <p>
          Wire(주고받는 byte) 형식은 <Link to="/cs/blockchain/prysm-ssz#overview">SSZ</Link>,
          서명은 <Link to="/cs/blockchain/prysm-bls#overview">BLS</Link>, peer
          경계는{" "}
          <Link to="/cs/blockchain/prysm-p2p-libp2p#overview">P2P·libp2p</Link>
          에서 이어진다. 상태 전이와 후보 등록은{" "}
          <Link to="/cs/blockchain/prysm-block-processing#overview">
            block processing
          </Link>
          , 후보 중 head 선택은{" "}
          <Link to="/cs/blockchain/prysm-forkchoice#overview">fork choice</Link>
          , signing authority는{" "}
          <Link to="/cs/blockchain/prysm-validator-client#overview">
            validator client
          </Link>
          에서 같은 B352 질문을 더 깊게 본다.
        </p>
        <SeriesReadingMap
          categorySlug="blockchain"
          path={SERIES_READING_PATHS.prysm}
        />
      </nav>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">근거와 범위</h2>
        <ShortExplainer spec={PRYSM_EVIDENCE} />
        <div id="paper-prysm-repository" className="scroll-mt-24">
          <CitationBlock
            citeKey={1}
            type="code"
            source="OffchainLabs Prysm v7.3.1 @ 96d418cd"
            href="https://github.com/OffchainLabs/prysm/tree/96d418cd964b083e37519a9df274030a1beac7db"
          >
            <p>
              <code>BeaconNode.Start</code>, <code>Service.ReceiveBlock</code>,{" "}
              <code>validator.SubmitAttestation</code>의 실제 경계를 확인했다.
        </p>
            <p>
              <strong>범위:</strong> 이 release의 구현 snapshot이다. 계속 바뀌는
              master·develop이나 다른 client의 package 구조로 일반화하지
              않는다.
        </p>
          </CitationBlock>
        </div>
        <div id="paper-ethereum-consensus-specs" className="scroll-mt-24">
          <CitationBlock
            citeKey={2}
            source="Ethereum Proof-of-Stake Consensus Specifications"
            href="https://ethereum.github.io/consensus-specs/"
          >
            <p>
              Fork별 state transition, fork choice, validator duty와 execution
              handoff의 protocol 책임을 확인했다.
        </p>
            <p>
              <strong>범위:</strong> Protocol의 정본이다. Prysm의 service
              registry·DB·cache·성능 수치를 규정하지 않는다.
        </p>
          </CitationBlock>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">
          설명할 수 있는지 확인해 보자
        </h2>
        <ShortExplainer spec={PRYSM_CHECK} />
        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li>
            B352의 post-state가 계산됐는데도 head가 아닐 수 있는 이유는
            무엇일까?{" "}
            <strong>
              State transition은 후보 하나의 결과를 만들고, fork choice가 여러
              후보 중 현재 head를 따로 고르기 때문이다.
            </strong>
          </li>
          <li>
            Engine의 SYNCING과 INVALID는 왜 구분할까?{" "}
            <strong>
              SYNCING은 판정이 남았다는 뜻이고, INVALID는 execution 규칙 위반이
              확인됐다는 뜻이기 때문이다.
            </strong>
          </li>
          <li>
            Validator의 BLS 서명이 맞아도 slashing check가 왜 필요할까?{" "}
            <strong>
              암호 서명은 key 소유만 보여 주며, 같은 duty의 충돌 서명 여부는
              과거 기록과 비교해야 알 수 있기 때문이다.
            </strong>
          </li>
        </ol>
      </section>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ prysm: prysmTree }}
        projectMetas={{
          prysm: {
            id: "prysm",
            label: "Prysm v7.3.1 · Go",
            badgeClass: "border-violet-500 bg-violet-500/10 text-violet-700",
          },
        }}
      />
    </article>
  );
}
