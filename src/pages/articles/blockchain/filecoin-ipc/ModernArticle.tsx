import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { IpcFinalityViz } from "./IpcFinalityViz";
import ParentFinalityCheckViz from "./viz/ParentFinalityCheckViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BOTTOMUP_HEAD, DONE_HEAD, SUBNET_HEAD } from "./viz/sectionHeads.shorts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs } from "./codeRefs";
import { ipcTree } from "./fileTrees";

const PARENT_CHILD =
  "https://github.com/consensus-shipyard/ipc/blob/bcd7c0d10a93a95b6d28954d482169da4b12479d/docs-gitbook/concepts/subnets/parent-child-interactions.md";
const MEMBERSHIP =
  "https://github.com/consensus-shipyard/ipc/blob/bcd7c0d10a93a95b6d28954d482169da4b12479d/specs/subnet-validator-membership.md";
const CHECKPOINT =
  "https://github.com/consensus-shipyard/ipc/blob/bcd7c0d10a93a95b6d28954d482169da4b12479d/contracts/contracts/gateway/router/CheckpointingFacet.sol";
const FINALITY =
  "https://github.com/consensus-shipyard/ipc/blob/bcd7c0d10a93a95b6d28954d482169da4b12479d/contracts/contracts/gateway/router/TopDownFinalityFacet.sol";
const FINALITY_PROVIDER =
  "https://github.com/consensus-shipyard/ipc/blob/bcd7c0d10a93a95b6d28954d482169da4b12479d/fendermint/vm/topdown/src/finality/null.rs";
const IPC_REPO =
  "https://github.com/consensus-shipyard/ipc/tree/bcd7c0d10a93a95b6d28954d482169da4b12479d";
const STUCK_PARENT_FINALITY =
  "https://github.com/consensus-shipyard/ipc/blob/bcd7c0d10a93a95b6d28954d482169da4b12479d/scripts/fix-parent-finality-stuck.md";

export default function ModernFilecoinIpc() {
  const sidebar = useCodeSidebar();
  return (
    <>
      <article className="space-y-14">
        <section id="overview" className="space-y-6">
          <header className="space-y-3">
            <p className="text-sm font-semibold text-primary">부모 체인 P 아래 자식 서브넷 C에서 Alice가 Bob에게 보내는 체인 간 메시지 하나</p>
            <h2 className="text-3xl font-bold tracking-tight">자식 체인에서 성공해도 부모 체인의 일은 남는다</h2>
          </header>
          <IpcFinalityViz />
          <p className="text-lg leading-8 text-foreground/90">IPC의 서브넷은 검증자와 상태를 따로 가진 별도의 체인이다. 그래서 Alice가 자식 체인에서 부모 체인의 Bob에게 토큰을 돌려보내면, 자식 체인이 실행하고 체크포인트가 정족수를 모으고 릴레이어가 제출한 뒤 부모 체인에 담겨 Bob의 잔액이 바뀌기까지의 일이 저마다 다른 때에 일어난다.</p>
          <p>위에서 아래로 가는 top-down 경로가 이 과정을 거꾸로 돌린 것은 아니다. 자식 체인의 검증자들이 어느 부모 블록을 믿을지 먼저 합의하고, 그다음에 그 구간의 메시지와 검증자 변경을 실행한다. 부모 체인이 있다고 해서 자식 체인의 안전성과 가용성이 저절로 보장되는 것도 아니다.</p>
          <aside className="border-l-4 border-destructive bg-destructive/5 p-4 text-sm leading-6">
            <strong>현재 프로젝트 경계:</strong> IPC 공식 저장소는 모든 module이
            충분한 감사와 심층 검증을 거치지 않았고 장애 복구 기능도 부족하니
            메인넷이나 실제 가치가 있는 토큰에는 쓰지 말라고 경고한다. 여기서는
            구조를 설명할 뿐이며 운영 환경에서 안전하다고 주장하지 않는다.{" "}
            <a
              className="font-semibold text-primary hover:underline"
              href={IPC_REPO}
            >
              pinned official README
            </a>
          </aside>
          <div className="not-prose flex flex-wrap gap-3">
            <CodeViewButton
              label="실제 CheckpointingFacet 발췌"
              onClick={() => sidebar.open("ipc-subnet", codeRefs["ipc-subnet"])}
            />
          </div>
          <ContentBoundary article="filecoin-ipc" />
          <div id="paper-ipc-parent-child">
            <CitationBlock
              type="code"
              citeKey={1}
              source="IPC parent–child interactions · commit bcd7c0d"
              href={PARENT_CHILD}
            >
              <p>
                <strong>문제:</strong> 부모 체인과 자식 체인은 검증자 변경, 체인 사이 메시지, 상태 체크포인트를 양방향으로 주고받아야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 판본의 IPC 문서는 체크포인트, 부모 최종성, 위에서 내려오는 대기열(top-down queue), 아래에서 올라가는 전달(bottom-up)이 각각 맡는 일을 구분한다.
              </p>
              <p>
                <strong>중요 가정:</strong> 커밋 bcd7c0d의 문서와, 그에 맞는 계약 및 Fendermint 배포 설정을 함께 고정해야 한다.
              </p>
              <p>
                <strong>근거 범위:</strong> 해당 IPC 저장소 판본의 부모·자식 구조 설명에만 해당한다.
              </p>
              <p>
                <strong>일반화 금지:</strong> 이 구조가 모든 서브넷의 경제적 안전성, 부모 체인 장애를 견디는 능력, 체인 사이의 고정된 지연 시간을 보장하지는 않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="subnet-artifact" className="space-y-6">
          <header>
            <p className="text-sm font-semibold text-primary">
              01 · 서브넷 설정 묶음
            </p>
            <h2 className="mt-2 text-2xl font-bold">같은 서브넷을 다시 띄우려면 무엇을 고정할까?</h2>
          </header>
          <ShortExplainer spec={SUBNET_HEAD} />
          <p>서브넷을 “새 RPC URL” 정도로만 다루면 어느 부모 아래에서 어떤 검증자 집합이 합의하는지 알 수 없다. 그러니 부모 서브넷 ID, 경로(route), chain ID, genesis 상태와 app hash, 허가 방식(permission mode)부터 적어 둔다.</p>
          <p>여기에 검증자 순서와 투표력, gateway와 subnet actor의 주소, 계약 commit, node 실행 파일과 설정의 지문(digest)을 한데 묶는다. genesis 전에 바꾼 것과, 실행을 시작한 뒤 top-down·bottom-up으로 반영된 투표력 변경은 따로 구분한다.</p>
          <ExplainedFormula
            question="검증자 갱신 하나가 자식 체인의 정족수에 들어갔는지 어떻게 확인할까?"
            idea={
              <>
                서명자 수를 세지 않고, 지금 인정된 검증자 집합에서 서명한
                투표력을 더해 기준값 함수와 비교한다.
              </>
            }
            formula={String.raw`W_{sig}=\sum_{v\in V_{valid}}w_v,\qquad accept\iff W_{sig}\ge Q(P)`}
            annotatedFormula={String.raw`\underbrace{W_{sig}}_{\text{서명한 투표력}}=\sum_{v\in V_{valid}}\underbrace{w_v}_{\text{인정된 투표력}},\qquad accept\iff W_{sig}\ge \underbrace{Q(P)}_{\text{배포된 정족수 함수}}`}
            operations={[
              {
                expression: String.raw`\sum_{v\in V_{valid}}w_v`,
                annotation: [
                  "서명자 수가 아니라 투표력을 더함",
                  "중복 서명자는 한 번만, 같은 개정 번호",
                  "3명이 80·10·10이면 두 명이라는 수로 판단 불가",
                ],
              },
              {
                expression: String.raw`W_{sig}\ge Q(P)`,
                annotation: [
                  "배포된 IPC 설정의 기준값과 비교",
                  "2/3으로 고정하지 않고 해당 판본에서 읽음",
                ],
              },
            ]}
            terms={[
              {
                symbol: "W_{sig}",
                name: "서명한 투표력",
                description:
                  "서로 다른 검증자의 유효한 서명에 해당하는 투표력을 더한 값이다.",
              },
              {
                symbol: "V_{valid}",
                name: "유효한 서명자",
                description:
                  "해당 높이와 구성 개정 번호에 속하고 서명 검증을 통과한 검증자들이다.",
              },
              {
                symbol: "w_v",
                name: "검증자 투표력",
                description: "검증자 v에게 인정된 투표력이다.",
              },
              {
                symbol: "P",
                name: "전체 투표력",
                description:
                  "같은 구성 개정 번호에서 활성 검증자들이 가진 투표력의 합이다.",
              },
              {
                symbol: "Q(P)",
                name: "정족수 함수",
                description:
                  "배포한 IPC 계약과 합의 설정이 정한, 필요한 투표력이다.",
              },
              {
                symbol: "accept",
                name: "정족수 통과",
                description: "정해진 기준값을 정확히 만족할 때만 1이다.",
              },
            ]}
            assumptions={[
              "중복 서명자는 한 번만 세고, 구성 개정 번호와 체크포인트 높이를 고정한다.",
              "Q(P)를 어떻게 반올림하는지, 초과여야 하는지 이상이면 되는지는 배포한 판본에서 읽는다. 여기서 임의로 2/3으로 고정하지 않는다.",
            ]}
            interpretation="검증자가 3명이어도 투표력이 80·10·10이면 두 명이라는 수만으로는 정족수를 판단할 수 없다. 그래서 인정된 투표력과 설정을 정확히 기록해 둔다."
          />
          <div id="paper-ipc-membership">
            <CitationBlock
              type="code"
              citeKey={2}
              source="IPC validator membership specification · commit bcd7c0d"
              href={MEMBERSHIP}
            >
              <p>
                <strong>문제:</strong> 부모에서 시작한 검증자 투표력 변경은 자식 체인의 기존 검증자 정족수가 확인한 뒤 다시 부모에 확정해야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 판본의 명세는 단계별 genesis 구성, 위에서 내려온 변경의 수집, 자식 체인의 확인 응답, 체크포인트가 부모로 돌아가는 왕복 과정을 설명한다.
              </p>
              <p>
                <strong>중요 가정:</strong> 허가 방식, 활성 검증자 수 한도, 배포한 gateway와 subnet actor의 판본, 합의에 참여하는 구성원을 정확히 그대로 써야 한다.
              </p>
              <p>
                <strong>근거 범위:</strong> 커밋 bcd7c0d에 담긴 검증자 구성 설계에만 해당한다.
              </p>
              <p>
                <strong>일반화 금지:</strong> 문서의 설계가 모든 배포의 진행 보장(liveness), 누구나 참여할 때의 안전성, 고정된 검증자 수까지 보장하지는 않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="topdown" className="space-y-6">
          <header>
            <p className="text-sm font-semibold text-primary">
              02 · 부모 최종성과 top-down 영수증
            </p>
            <h2 className="mt-2 text-2xl font-bold">자식 체인은 부모의 어느 블록을 믿을까?</h2>
          </header>
          <ParentFinalityCheckViz />
          <p>부모 최종성 제안(parent finality proposal)을 보았다는 것과 자식 체인의 합의가 그것을 블록 실행에 반영했다는 것은 다른 일이다. 먼저 이전과 새 부모 블록의 높이와 해시, 그리고 둘이 이어지는지를 확인한다.</p>
          <p>다음으로 top-down 대기열의 어느 범위를 가져왔는지, 검증자 변경이 무엇인지, 자식 체인의 어느 합의 블록에서 처리했고 결과가 어땠는지를 남긴다. 이미 commit한 높이, 부모 cache가 아직 보지 못한 높이, 같은 높이인데 해시가 다른 제안은 거절한다.</p>
          <aside className="border-l-4 border-primary bg-primary/5 p-4 text-sm leading-6">
            <strong>코드가 직접 맡는 범위:</strong>{" "}
            <code>TopDownFinalityFacet</code>과 <code>LibGateway</code>는
            이전보다 높은 높이만 저장하고, 직전 최종성을 호출자에게
            돌려준다. 두 해시가 일치하는지와 부모 체인을 본 내용이 맞는지는
            facet 혼자가 아니라 자식 체인의 합의와 finality provider가 확인해야
            한다. 아래 식은 고정한 Fendermint provider의 제안 검사와 저장 상태
            변경을 함께 읽어 정리한 조건이다.
          </aside>
          <ExplainedFormula
            question="자식 체인의 검증자는 부모 최종성 제안을 무엇과 비교할까?"
            idea={
              <>
                마지막 commit보다 높은 높이인지, cache가 그 높이를 실제로
                보았는지, 제안한 해시가 cache의 것과 같은지를 검사한다.
              </>
            }
            formula={String.raw`Accept(F)\iff h_{old}<h\le h_{cache}\land H=CacheHash(h)`}
            annotatedFormula={String.raw`\underbrace{Accept(F)}_{\text{제안 승인}}\iff \underbrace{h_{old}<h}_{\text{아직 commit 전인 높이}}\land \underbrace{h\le h_{cache}}_{\text{cache가 본 범위}}\land \underbrace{H=CacheHash(h)}_{\text{같은 블록 해시}}`}
            operations={[
              {
                expression: String.raw`h_{old}<h\le h_{cache}`,
                annotation: [
                  "저장한 120보다 높고",
                  "믿는 부모 cache가 본 높이 이하여야 함",
                ],
              },
              {
                expression: String.raw`H=CacheHash(h)`,
                annotation: [
                  "제안된 121의 해시를",
                  "cache에 있는 121의 해시와 직접 비교",
                ],
              },
            ]}
            terms={[
              {
                symbol: "F=(h,H)",
                name: "제안된 부모 최종성",
                description: "자식 체인의 블록이 제안한 부모 높이와 해시다.",
              },
              {
                symbol: "h_{old}",
                name: "마지막으로 commit한 높이",
                description:
                  "자식 체인이 이미 commit한 가장 최근의 부모 높이다.",
              },
              {
                symbol: "h_{cache}",
                name: "cache의 최신 높이",
                description:
                  "설정한 부모 조회처에서 cache가 확인한 최신 높이다.",
              },
              {
                symbol: "H",
                name: "제안된 블록 해시",
                description: "높이 h의 부모 블록 해시로 제안된 값이다.",
              },
              {
                symbol: "CacheHash(h)",
                name: "관찰한 블록 해시",
                description:
                  "같은 높이에 대해 로컬 부모 cache가 보관한 해시다.",
              },
            ]}
            assumptions={[
              "부모 최종성 조회처, chain head에서 늦춰 읽는 간격, cache 범위는 설정에 따라 다르다.",
              "해시가 일치한다는 말은 설정된 부모 체인 조회 결과와 같다는 뜻일 뿐, 부모 체인 전체의 경제적 최종성을 따로 증명하지는 않는다.",
            ]}
            interpretation="마지막 commit이 120이고 cache가 125까지 보았다면 121은 후보가 될 수 있다. 다만 제안한 해시가 cache의 121 해시와 다르면 검증자는 그 제안을 거절한다."
          />
          <div className="not-prose flex flex-wrap gap-3">
            <CodeViewButton
              label="Fendermint proposal 검사"
              onClick={() =>
                sidebar.open(
                  "ipc-finality-provider",
                  codeRefs["ipc-finality-provider"],
                )
              }
            />
            <CodeViewButton
              label="TopDownFinalityFacet 호출 경계"
              onClick={() =>
                sidebar.open("ipc-finality", codeRefs["ipc-finality"])
              }
            />
            <CodeViewButton
              label="LibGateway height guard"
              onClick={() =>
                sidebar.open(
                  "ipc-finality-storage",
                  codeRefs["ipc-finality-storage"],
                )
              }
            />
          </div>
          <div id="paper-ipc-finality-provider">
            <CitationBlock
              type="code"
              citeKey={3}
              source="Fendermint FinalityWithNull proposal check · commit bcd7c0d"
              href={FINALITY_PROVIDER}
            >
              <p>
                <strong>직접 확인한 검사:</strong> 마지막 commit보다 높은 높이인지, cache가 본 범위 안인지, 같은 높이의 블록 해시가 같은지를 차례로 확인한다.
              </p>
              <p>
                <strong>경계:</strong> 이 검사가 보여 주는 것은 제안이 설정된 부모 체인 조회 결과와 일치하는지까지다. 부모 체인 자체의 모든 최종성 가정을 대신하지는 않는다.
              </p>
            </CitationBlock>
          </div>
          <div id="paper-ipc-topdown">
            <CitationBlock
              type="code"
              citeKey={4}
              source="IPC TopDownFinalityFacet · commit bcd7c0d"
              href={FINALITY}
            >
              <p>
                <strong>문제:</strong> 부모 최종성과 거기에 딸린 검증자 변경은 자식 체인의 gateway 상태에 순서대로 반영해야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 계약 소스에는 부모 최종성을 commit하고 대기 중인 투표력 변경을 적용할 때 system actor만 넘을 수 있는 경계가 구현돼 있다.
              </p>
              <p>
                <strong>중요 가정:</strong> 서로 맞는 diamond facet, LibGateway 저장 배치, system actor 호출자, 현재 구성원 상태를 전제로 한다.
              </p>
              <p>
                <strong>근거 범위:</strong> 해당 Solidity 판본에서 gateway 상태가 바뀌는 부분에만 해당한다.
              </p>
              <p>
                <strong>일반화 금지:</strong> 계약 호출이 성공했다는 것만으로 부모 RPC 응답이 참인지, 자식 체인 합의가 확정됐는지, 목적지 애플리케이션이 성공했는지까지 증명되지는 않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="bottomup" className="space-y-6">
          <header>
            <p className="text-sm font-semibold text-primary">
              03 · bottom-up 체크포인트 영수증
            </p>
            <h2 className="mt-2 text-2xl font-bold">자식 체인에서 확정한 메시지가 부모에 닿는 때</h2>
          </header>
          <ShortExplainer spec={BOTTOMUP_HEAD} />
          <p>아래에서 올라가는 체크포인트(bottom-up checkpoint)에는 자식 체인의 상태 약속, 메시지 묶음, 활동 기록이 한데 담긴다. 서명자와 투표력을 검증한 결과는 반드시 같은 체크포인트와 같은 구성 개정 번호에 묶여 있어야 한다.</p>
          <p>
            릴레이어는 이미 만들어진 증거를 부모 체인으로 나를 뿐, 정족수를
            만들지 않는다. 고정한 <code>CheckpointingFacet</code>은 암호학적
            검증을 통과한 체크포인트가 system actor 경계를 넘어왔다고 보고 상태
            약속, 메시지 묶음, 활동 이벤트를 기록한다. 실제 메시지는 별도의{" "}
            <code>execBottomUpMsgBatch</code> 경로에서 실행되니, 체크포인트가
            기록된 것과 Bob의 잔액이 바뀐 것을 같은 완료로 보면 안 된다.
          </p>
          <ExplainedFormula
            question="체인 사이 메시지가 끝나는 시간은 왜 숫자 하나로 잘라 말할 수 없을까?"
            idea={
              <>
                서로 독립인 단계마다 기다린 시간과 처리한 시간을 더하고, 어느
                단계까지를 완료라고 부르는지 영수증에 밝힌다.
              </>
            }
            formula={String.raw`T_{xnet}=T_{local}+T_{quorum}+T_{relay}+T_{parent}+T_{dest}`}
            annotatedFormula={String.raw`T_{xnet}=\underbrace{T_{local}}_{\text{출발지 포함}}+\underbrace{T_{quorum}}_{\text{체크포인트 서명}}+\underbrace{T_{relay}}_{\text{릴레이어 대기}}+\underbrace{T_{parent}}_{\text{부모 확정}}+\underbrace{T_{dest}}_{\text{목적지 실행}}`}
            operations={[
              {
                expression: String.raw`T_{local}+T_{quorum}`,
                annotation: [
                  "출발지 실행과 체크포인트 정족수 수집",
                  "자식 체인 정족수까지 8초인 예",
                ],
              },
              {
                expression: String.raw`T_{relay}+T_{parent}+T_{dest}`,
                annotation: [
                  "릴레이어 제출, 부모 포함, 목적지 반영",
                  "릴레이어가 40초 기다리면 최소 48초",
                  "어느 단계를 완료로 볼지 영수증에 명시",
                ],
              },
            ]}
            terms={[
              {
                symbol: "T_{xnet}",
                name: "처음부터 끝까지 시간",
                description:
                  "자식 체인에 제출한 때부터 완료로 정한 목적지 효과가 생길 때까지 실제로 흐른 시간이다.",
              },
              {
                symbol: "T_{local}",
                name: "자식 체인 포함",
                description:
                  "출발 서브넷에서 메시지가 실행돼 대기열에 들어가기까지의 시간이다.",
              },
              {
                symbol: "T_{quorum}",
                name: "체크포인트 정족수",
                description:
                  "체크포인트를 만들고 필요한 검증자 투표력을 모으는 시간이다.",
              },
              {
                symbol: "T_{relay}",
                name: "릴레이 지연",
                description:
                  "자격 있는 릴레이어가 부모 체인에 트랜잭션을 제출할 때까지의 시간이다.",
              },
              {
                symbol: "T_{parent}",
                name: "부모 체인 포함",
                description:
                  "부모 gateway가 체크포인트를 담아 확정하는 시간이다.",
              },
              {
                symbol: "T_{dest}",
                name: "목적지 실행",
                description:
                  "다음 서브넷이 메시지를 받아 최종 효과를 만드는 시간이다.",
              },
            ]}
            assumptions={[
              "각 시간은 같은 message ID를 두고 거꾸로 가지 않는 시계(monotonic timestamp)로 잰다.",
              "체크포인트 주기, 부하, 수수료, 체인 재구성(reorg), 릴레이어가 동작하는지 여부가 바뀌면 값도 바뀐다.",
            ]}
            interpretation="자식 체인 정족수까지 8초가 걸려도 릴레이어가 40초 기다리면 부모 영수증은 빨라야 48초에 나온다. 출발지의 성공을 목적지의 성공으로 표시하면 안 된다."
          />
          <div id="paper-ipc-checkpoint">
            <CitationBlock
              type="code"
              citeKey={5}
              source="IPC CheckpointingFacet · commit bcd7c0d"
              href={CHECKPOINT}
            >
              <p>
                <strong>문제:</strong> 암호학적으로 검증한 자식 체크포인트를 부모 gateway의 상태와 메시지·활동 묶음에 반영해야 한다.
              </p>
              <p>
                <strong>핵심 기여:</strong> 고정한 facet에는 system actor만 부를 수 있는 체크포인트 commit, 중복과 높이를 막는 검사, 상태·메시지·활동 이벤트가 구현돼 있다.
              </p>
              <p>
                <strong>중요 가정:</strong> 서명과 정족수 검증은 호출하는 쪽 경로에서 이미 끝났고, gateway 저장 배치와 계약 facet이 서로 맞아야 한다.
              </p>
              <p>
                <strong>근거 범위:</strong> 부모 gateway의 commitCheckpoint가 남기는 부수 효과에만 해당하는 판본이다.
              </p>
              <p>
                <strong>일반화 금지:</strong> facet 하나가 자식 체인 정족수의 정확성, 릴레이어가 계속 동작하는 것, 부모 최종성, 목적지 실행을 모두 보장하지는 않는다.
              </p>
            </CitationBlock>
          </div>
        </section>

        <section id="completion-boundary" className="space-y-6">
          <span id="release-gate" className="sr-only" aria-hidden="true" />
          <header>
            <p className="text-sm font-semibold text-primary">
              04 · 완료 상태의 경계
            </p>
            <h2 className="mt-2 text-2xl font-bold">한 단계의 성공은 전체 완료가 아니다</h2>
          </header>
          <ShortExplainer spec={DONE_HEAD} />
          <p>메시지 하나에도 자식 체인 실행, 체크포인트 정족수, 릴레이어 제출, 부모 체인의 정식(canonical) 포함, 목적지 반영이라는 서로 다른 상태가 생긴다. 뒤 상태는 앞 단계가 있어야 성립하지만, 앞 상태가 성립했다고 뒤 단계까지 증명되지는 않는다.</p>
          <p>정족수 영수증이 있어도 릴레이어가 멈추면 부모 영수증은 생기지 않는다. 부모 트랜잭션이 담겼더라도 메시지 묶음 실행이 실패하면 Bob에게는 아직 아무 변화가 없다. 거꾸로 목적지가 같은 nonce를 이미 실행했다면, 다시 전달해도 효과가 두 번 생기지 않아야 한다.</p>
          <ExplainedFormula
            question="메시지 하나가 끝났다고 말하려면 무엇이 필요할까?"
            idea={
              <>
                서로 다른 영수증 다섯 개를 같은 메시지 식별자로 잇고, 다섯이
                모두 성립할 때만 완료라고 부른다.
              </>
            }
            formula={String.raw`Complete(m)\iff L_m\land Q_m\land R_m\land P_m\land D_m`}
            annotatedFormula={String.raw`\underbrace{Complete(m)}_{\text{message }m\text{의 완료}}\iff \underbrace{L_m}_{\text{자식 실행}}\land \underbrace{Q_m}_{\text{정족수}}\land \underbrace{R_m}_{\text{릴레이}}\land \underbrace{P_m}_{\text{부모}}\land \underbrace{D_m}_{\text{목적지}}`}
            operations={[
              {
                expression: String.raw`L_m\land Q_m\land R_m\land P_m\land D_m`,
                annotation: [
                  "같은 message ID의 영수증 다섯 개가",
                  "모두 참일 때만 완료",
                  "Q=1이어도 릴레이가 멈추면 P=0",
                ],
              },
            ]}
            terms={[
              {
                symbol: "Complete(m)",
                name: "메시지 완료",
                description:
                  "같은 메시지 m이 목적지에 효과를 낸 것까지 확인하면 참이다.",
              },
              {
                symbol: "L_m",
                name: "자식 체인 영수증",
                description:
                  "출발 서브넷에 담겨 실행됐고 대기열의 message ID가 유효하면 1이다.",
              },
              {
                symbol: "Q_m",
                name: "정족수 영수증",
                description:
                  "정확히 그 구성원 기준으로 체크포인트의 투표력 정족수가 유효하면 1이다.",
              },
              {
                symbol: "R_m",
                name: "릴레이 영수증",
                description:
                  "부모 트랜잭션이 기대한 그 체크포인트를 실어 나르면 1이다.",
              },
              {
                symbol: "P_m",
                name: "부모 영수증",
                description:
                  "gateway commit이 필요한 확정 수준까지 정식 체인에 남으면 1이다.",
              },
              {
                symbol: "D_m",
                name: "목적지 영수증",
                description:
                  "목적지가 같은 메시지를 한 번 실행하고 효과를 기록하면 1이다.",
              },
            ]}
            assumptions={[
              "모든 영수증이 같은 정식 서브넷 경로와 같은 메시지 nonce·해시를 쓴다.",
              "참·거짓 값 하나하나는 로그가 있다는 것만이 아니라 그 단계의 정당성 검사를 통과했다는 뜻이다.",
            ]}
            interpretation="Q=1이어도 릴레이어가 멈추거나 부모 트랜잭션이 정식 체인에 남지 않으면 P=0이니 완료가 아니다. 이 식은 어떤 상태가 아직 남았는지 보여 주는 논리식이며 자동 복구 절차를 정하지는 않는다."
          />
          <div className="grid gap-px bg-border p-px md:grid-cols-2">
            <article className="bg-background p-5">
              <p className="text-xs font-black text-primary">Q=1, P=0</p>
              <h3 className="mt-2 text-base font-bold">
                자식 체인의 증거는 있는데 부모에는 없다
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">체크포인트 정족수를 모은 뒤 릴레이어가 멈추거나 수수료가 모자란 경우다. 자식 체인의 합의 결과는 남지만 부모 체인에 담긴 것도, Bob에게 생긴 변화도 아직 없다.</p>
            </article>
            <article className="bg-background p-5">
              <p className="text-xs font-black text-primary">P=1, D=0</p>
              <h3 className="mt-2 text-base font-bold">
                부모에 기록됐지만 효과가 없다
              </h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">체크포인트는 기록됐는데 메시지 묶음 실행이 실패한 경우다. commit 이벤트를 본 것과 목적지 상태가 바뀐 것은 서로 다른 관측값이다.</p>
            </article>
          </div>
          <div id="paper-ipc-parent-finality-stuck">
            <CitationBlock
              type="code"
              citeKey={6}
              source="IPC parent finality stuck 진단 · commit bcd7c0d"
              href={STUCK_PARENT_FINALITY}
            >
              <p>
                <strong>구체적인 실패:</strong> 공식 저장소의 진단 문서에는 자식 체인이 오래 멈춘 사이 공개 부모 RPC가 거슬러 조회할 수 있는 범위를 벗어나, 부모 최종성이 앞으로 나아가지 못한 사례가 나온다.
              </p>
              <p>
                <strong>보이는 결과:</strong> 부모 최종성과 체인 사이의 자금 이동은 멈출 수 있지만, 이것만으로 자식 체인의 자체 실행 전체가 같은 식으로 실패했다고 결론 낼 수는 없다.
              </p>
              <p>
                <strong>근거 범위:</strong> 고정 커밋에 든 운영 진단 문서가 다룬 실패 유형 하나이며, 모든 IPC 배포의 복구 절차를 뜻하지는 않는다.
              </p>
            </CitationBlock>
          </div>
        </section>
      </article>
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ ipc: ipcTree }}
        projectMetas={{
          ipc: {
            id: "ipc",
            label: "IPC · Solidity",
            badgeClass: "bg-blue-500/10 border-blue-500 text-blue-700",
          },
        }}
      />
    </>
  );
}
