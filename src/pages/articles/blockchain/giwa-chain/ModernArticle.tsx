import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_6 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import { giwaNodeTree } from "./fileTrees";
import DerivationPathViz from "./viz/DerivationPathViz";
import GenerationCompareViz from "./viz/GenerationCompareViz";
import HeadCursorsViz from "./viz/HeadCursorsViz";
import ModernGiwaNodeViz from "./viz/ModernGiwaNodeViz";
import ReorgRewindViz from "./viz/ReorgRewindViz";
import UnsafePayoutViz from "./viz/UnsafePayoutViz";

const GIWA_COMMIT = "dcb59ac76a2b1aa7ec5dbc236c03053895b040b8";
const GIWA_DOCS = "https://docs.giwa.io/giwa-chain/en";
const GIWA_DIFFS =
  "https://docs.giwa.io/giwa-chain/en/network-information/diffs-ethereum-giwa";
const OP_DERIVATION = "https://specs.optimism.io/protocol/derivation.html";
const GIWA_NODE = `https://github.com/giwa-io/node/tree/${GIWA_COMMIT}`;
const GIWA_RELEASE = "https://github.com/giwa-io/node/releases/tag/v0.6.1";

export default function ModernGiwaChainArticle() {
  const sidebar = useCodeSidebar();

  return (
    <>
      <article className="space-y-14">
        <section id="overview" className="space-y-6">
          <p className="text-sm font-semibold text-primary">GIWA Sepolia에서 거래 T가 보인 순간</p>
          <h2 className="break-keep text-3xl font-bold tracking-tight">블록 120의 거래는 언제 확정될까?</h2>
          <ModernGiwaNodeViz />
          <p className="text-lg leading-8 text-foreground/90"><strong>op-node</strong>는 두 번째 계층(L2)에서 어떤 거래와 입력을 어떤 순서로 실행할지 정한다. 이 입력 묶음이 페이로드다. <strong>op-reth</strong>는 페이로드를 실행한 뒤 어떤 상태가 되는지 계산한다. 거래 순서를 정해 블록을 먼저 보여 주는 시퀀서가 있는데도 노드는 왜 같은 블록을 다시 만들까? 화면에 보인 거래로 다른 곳에 돈을 지급해도 되는 시점은 언제일까?</p>

          <p>거래 T는 먼저 시퀀서가 보여 준 블록 120에 나타난다. 이때 노드가 가장 최근에 본 블록을 <strong>unsafe 헤드</strong>라고 한다. 이후 op-node가 첫 번째 계층(L1)인 Sepolia에 올라온 거래 묶음에서 같은 페이로드를 재구성하고, op-reth가 같은 영수증과 상태 루트를 계산해야 safe로 넘어간다. 마지막으로 기준이 된 L1 블록의 확정 여부와 앱의 정책까지 확인한다.</p>

          <ContentBoundary article="giwa-chain" />

          <aside className="rounded-lg border border-primary/30 bg-primary/5 p-5 text-sm leading-6"><strong>확인할 항목</strong> RPC가 응답하는지, Engine JWT가 맞는지, 거래가 unsafe에서 보이는지, L1 데이터로 재현됐는지, 외부 지급을 허용할 수 있는지는 각각 따로 판단한다.</aside>

          <div id="paper-giwa-docs">
            <CitationBlock
              citeKey={1}
              source="GIWA Documentation · Introducing GIWA"
              href={GIWA_DOCS}
            >
              <p><strong>구조</strong> GIWA는 OP Stack을 기반으로 이더리움 가상 머신(EVM)과 호환되는 계층 2 네트워크다. 확인일 기준 공개 노드는 GIWA Sepolia를 대상으로 했다.</p>
              <p><strong>확인 범위</strong> 2026-11-01에 공식 문서와 공개 노드 저장소를 확인했을 때 메인넷은 개발 중이었다. Sepolia의 체인 ID는 91342다.</p>
              <p><strong>한계</strong> 문서에 적힌 블록 간격 1초와 가스 한도 60,000,000은 당시 네트워크 설정이다. 미래 메인넷에서 영구적으로 지킬 서비스 수준 목표(SLO)를 뜻하지 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="node-envelope" className="space-y-6">
          <p className="text-sm font-semibold text-primary">01 · 같은 체인을 실행할 입력 묶기</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">체인 ID와 노드의 실행 조건을 함께 기록한다</h2>
          <GenerationCompareViz />
          <p>GIWA 노드를 실행했다는 말만으로는 어느 규칙을 검증했는지 알 수 없다. GIWA Sepolia 체인 ID 91342에 맞는 실행 계층의 초기 상태(genesis), 롤업 설정, Sepolia L1 실행 계층과 비콘 체인의 접속 주소, op-node와 op-reth 버전을 함께 기록한다. 여기서는 이 묶음을 <strong>실행 세대(network generation)</strong>라고 부른다.</p>

          <ExplainedFormula
            question="두 노드가 같은 GIWA 실행 세대를 쓴다는 것을 어떻게 확인할까?"
            idea={
              <>체인의 식별 정보, 롤업 규칙, L1 원천과 두 실행 파일의 버전을 정해진 순서로 묶고 하나의 요약값으로 비교한다.</>
            }
            formula={String.raw`G=H(chainID\|genesis\|rollupCfg\|L1\|v_{node}\|v_{reth})`}
            mobileFormula={String.raw`\begin{aligned}
G=H\big(&chainID\|genesis\\
&\|rollupCfg\|L1\\
&\|v_{node}\|v_{reth}\big)
\end{aligned}`}
            annotatedFormula={String.raw`\underbrace{G}_{\text{실행 세대}}=H\left(\begin{aligned}
&\underbrace{chainID\|genesis}_{\text{체인 식별 정보}}\|\underbrace{rollupCfg}_{\text{L2 재구성 규칙}}\\
&\|\underbrace{L1}_{\text{L1 출처}}\|\underbrace{v_{node}\|v_{reth}}_{\text{실행 파일}}
\end{aligned}\right)`}
            operations={[
              {
                expression: String.raw`chainID=91342`,
                annotation: [
                  "GIWA Sepolia의 주소 공간을 고른다",
                  "이 값만 같아서는 전체 규칙이 같다고 할 수 없다",
                ],
              },
              {
                expression: String.raw`G=H(91342\|genesis\|rollupCfg\|L1\|v_{node}\|v_{reth})`,
                annotation: [
                  "여섯 입력을 정해진 인코딩 규칙에 따라 묶는다",
                  "하나라도 바뀌면 새 실행 세대로 본다",
                ],
              },
            ]}
            terms={[
              {
                symbol: "G",
                name: "실행 세대",
                description:
                  "시험 배포나 이전 버전 복구 때 비교할 노드의 실행 세대다.",
              },
              {
                symbol: "H",
                name: "해시 함수",
                description: "항목 순서와 길이를 고정한 구성 목록에서 요약값을 얻는 함수다.",
              },
              {
                symbol: "rollupCfg",
                name: "롤업 설정",
                description:
                  "L1 거래 묶음에서 L2 페이로드를 만드는 규칙과 기능 활성화 조건이다.",
              },
              {
                symbol: "L1",
                name: "L1 데이터 출처",
                description: "Sepolia의 실행 계층과 비콘 데이터 출처, 신뢰 설정이다.",
              },
              {
                symbol: "v_{node},v_{reth}",
                name: "실행 파일 버전",
                description: "op-node와 op-reth에서 지정한 판본이다.",
              },
            ]}
            assumptions={[
              "구성 목록에 넣을 항목의 순서와 길이, 인코딩과 용도 구분 표지를 고정한다.",
              "요약값이 같아도 L1 접속 지점의 응답이 믿을 만하다거나 실행 파일에 결함이 없다고 할 수는 없다.",
            ]}
            interpretation="초기 상태가 같아도 롤업 설정이나 L1 원천, 실행 파일이 다르면 새 세대다. 프로세스가 작동하는지와 체인 이름만으로는 이 비교를 대신할 수 없다."
          />

          <p>2026-10-13에 공개된 GIWA 노드 v0.6.1은 op-node v1.19.5와 op-reth v2.3.3을 쓴다. Sepolia가 Glamsterdam 하드포크를 거치면서 L1 블록 헤더에 새 필드가 생겼다. 이전 op-node로는 새 헤더를 검증할 수 없어 블록 재구성이 멈추고 safe와 finalized 헤드가 더는 전진하지 않을 수 있다.</p>

          <div className="not-prose flex flex-wrap gap-3">
            <CodeViewButton
              label="실제 GIWA v0.6.1 Compose · op-node와 op-reth 연결"
              onClick={() =>
                sidebar.open("giwa-node-compose", codeRefs["giwa-node-compose"])
              }
            />
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <article className="rounded-lg border border-border p-4">
              <h3 className="font-semibold">Engine API에서 JWT로 확인하는 권한</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">op-node가 op-reth의 비공개 Engine API를 호출할 권한을 확인한다. 페이로드의 유효성, L1 RPC 응답의 신뢰성, 블록의 확정 여부까지 증명하지는 않는다.</p>
            </article>
            <article className="rounded-lg border border-border p-4">
              <h3 className="font-semibold">동기화 방식에 따른 차이</h3>
              <p className="mt-2 text-sm leading-6 text-muted-foreground">스냅(snap), 전체 이력 보관(archive), 합의 계층 주도(consensus-driven) 방식은 시작 시간과 디스크 사용량, 이력 보존 범위, 무엇을 신뢰하는지가 다르다. 어느 방식을 써도 실행 세대와 결과가 일치하는지는 따로 확인해야 한다.</p>
            </article>
          </div>

          <div id="paper-giwa-node-source">
            <CitationBlock
              type="code"
              citeKey={2}
              source="giwa-io/node v0.6.1 · commit dcb59ac"
              href={GIWA_NODE}
            >
              <p><strong>구성</strong> 배포 묶음에는 JWT 생성기, op-reth v2.3.3, op-node v1.19.5와 Sepolia 환경 설정이 들어 있다.</p>
              <p><strong>변경 사항</strong>{" "} <a className="text-primary hover:underline" href={GIWA_RELEASE}>v0.6.1 릴리스</a>에는 Glamsterdam 호환성, 비어 있는 JWT 비밀값 재생성, HTTPS 시퀀서용 인증 기관(CA)과 이웃 노드 설정 수정이 포함됐다.</p>
              <p><strong>한계</strong> 이 구성만으로 메인넷 준비 상태나 접속 지점의 가용성, 특정 하드웨어 용량을 보장할 수 없다. 보안 결함이 없다는 뜻도 아니다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="derivation-heads" className="space-y-6">
          <p className="text-sm font-semibold text-primary">02 · 같은 거래를 L1 입력에서 다시 만들기</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">L1에서 블록 120을 다시 만들어 실행한다</h2>
          <DerivationPathViz />
          <p>시퀀서가 거래 T를 담은 블록 120을 먼저 배포하면 사용자는 빠르게 결과를 보지만 이 블록이 속한 갈래는 아직 바뀔 수 있다. op-node는 L1 블록, 영수증, 비콘 데이터와 거래 묶음의 조각인 프레임을 읽는다. 그 시점에 활성화된 롤업 규칙에 따라 블록 120의 페이로드를 다시 만든다.</p>

          <p>op-node가 입력 순서와 규칙에 따라 페이로드를 정하면 op-reth가 직전 상태에서 EVM으로 실행한다. 그 결과로 영수증과 상태 루트를 계산한다. 같은 L1 기록에서 시작했는데 재구성한 입력이나 실행 결과가 기준 노드와 다르면 safe 헤드를 전진시켜서는 안 된다.</p>

          <ExplainedFormula
            question="거래 T가 든 블록 120을 재현하려면 무엇이 같아야 할까?"
            idea={
              <>기준이 되는 L1 입력과 거래 묶음, 롤업 설정으로 페이로드를 만든 뒤 같은 직전 상태에서 실행한다.</>
            }
            formula={String.raw`P_{120}=Derive_v(L1_{o:k},B_{o:k},C),\quad S_{120}=Exec_v(S_{119},P_{120})`}
            mobileFormula={String.raw`\begin{aligned}
P_{120}&=Derive_v(L1_{o:k},\\
&\qquad B_{o:k},C),\\
S_{120}&=Exec_v(S_{119},P_{120})
\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
\underbrace{P_{120}}_{\text{재구성 입력}}&=Derive_v(\underbrace{L1_{o:k}}_{\text{기준 L1}},\underbrace{B_{o:k}}_{\text{거래 묶음}},\underbrace{C}_{\text{롤업 설정}}),\\
\underbrace{S_{120}}_{\text{실행 뒤 상태}}&=Exec_v(\underbrace{S_{119}}_{\text{직전 상태}},P_{120})
\end{aligned}`}
            operations={[
              {
                expression: String.raw`P_{120}=Derive_v(L1_{o:k},B_{o:k},C)`,
                annotation: [
                  "op-node가 L1 데이터와 설정을 읽는다",
                  "블록 120에서 실행할 입력의 순서를 정한다",
                ],
              },
              {
                expression: String.raw`S_{120}=Exec_v(S_{119},P_{120})`,
                annotation: [
                  "op-reth가 직전 블록 119의 상태에서 페이로드를 실행한다",
                  "영수증과 상태 루트를 기준 노드의 결과에 대조한다",
                ],
              },
            ]}
            terms={[
              {
                symbol: "P_{120}",
                name: "재구성한 페이로드",
                description:
                  "블록 120에 들어갈 거래와 시스템 입력의 순서다.",
              },
              {
                symbol: "L1_{o:k}",
                name: "기준 L1 입력",
                description:
                  "기준 블록 o부터 k까지의 블록, 영수증과 비콘 데이터다.",
              },
              {
                symbol: "B_{o:k}",
                name: "거래 묶음",
                description: "프레임과 채널에서 복원한 L2 거래 입력이다.",
              },
              {
                symbol: "C",
                name: "롤업 설정",
                description:
                  "초기 상태, 블록 간격, 주소와 기능 활성화 일정이다.",
              },
              {
                symbol: "S_{119},S_{120}",
                name: "실행 전후 상태",
                description: "직전 블록의 상태와 실행한 뒤의 상태다.",
              },
            ]}
            assumptions={[
              "두 노드가 같은 기준 L1 기록, 입력 순서와 프로토콜 판본을 사용한다.",
              "필요한 데이터를 읽을 수 있고 입력이 같으면 재구성한 값과 EVM 실행 결과도 같다고 가정한다.",
            ]}
            interpretation="시퀀서가 같은 응답을 돌려줘도 safe 단계에서 결과가 같다고 볼 수는 없다. L1 입력에서 재구성한 페이로드, 영수증과 상태 루트가 모두 일치해야 한다."
          />

          <ReorgRewindViz />

          <p>L1에서 기준으로 삼는 갈래가 바뀌는 재구성(reorg)이 일어나면 최근 블록 몇 개만 지워서는 안 된다. op-node는 현재 기준 L1 블록과 새 갈래의 공통 조상을 찾아 그 지점까지 되감고 거래 묶음을 다시 읽는다. 그래서 운영 기록에는 L2 높이 외에 블록 해시와 기준 L1 블록(L1 origin)도 남겨야 한다.</p>

          <div id="paper-op-derivation">
            <CitationBlock
              citeKey={3}
              source="OP Stack Specification · Derivation"
              href={OP_DERIVATION}
            >
              <p><strong>규칙</strong> L1의 거래 묶음과 이를 담는 프레임과 채널, 거래 순서를 정하는 시간 범위, 재구성 절차가 safe 상태의 L2 페이로드를 재현하는 방식을 정한다.</p>
              <p><strong>가정</strong> 정확한 프로토콜 버전, 체인 설정, 기준이 되는 L1 갈래와 기능 활성화 일정을 고정한다.</p>
              <p><strong>한계</strong> OP 공통 규격은 GIWA만의 설정이나 시퀀서의 지속적인 동작을 보장하지 않는다. 실행 클라이언트에 결함이 없는지와 앱의 안전성도 따로 확인해야 한다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="head-policy" className="space-y-6">
          <p className="text-sm font-semibold text-primary">03 · 관측과 확정 구분하기</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">120과 118, 115는 어디까지 확인했다는 뜻일까?</h2>
          <HeadCursorsViz />
          <p>처음에는 unsafe가 120, safe가 118, finalized가 115라고 하자. 같은 갈래에서 115는 118의 조상이고 118은 120의 조상이다. 높이 차이 5가 5초를 뜻하지는 않는다. finalized가 115까지 왔다고 해서 거래 T까지 확정된 것도 아니다.</p>

          <ExplainedFormula
            question="unsafe 120, safe 118, finalized 115를 어떻게 읽을까?"
            idea={
              <>세 높이는 같은 갈래 위의 확인 위치를 나타낸다. 높이를 모두 더해 확인 점수로 쓰지 않는다.</>
            }
            formula={String.raw`H_{finalized}\preceq H_{safe}\preceq H_{unsafe},\quad 115\preceq118\preceq120`}
            mobileFormula={String.raw`\begin{gathered}
H_{finalized}\preceq H_{safe}\preceq H_{unsafe},\\
115\preceq118\preceq120
\end{gathered}`}
            annotatedFormula={String.raw`\begin{gathered}
\underbrace{H_{finalized}}_{\text{L1까지 확정}}\preceq\underbrace{H_{safe}}_{\text{L1에서 재구성}}\preceq\underbrace{H_{unsafe}}_{\text{시퀀서 최신}},\\
115\preceq118\preceq120
\end{gathered}`}
            operations={[
              {
                expression: String.raw`115\preceq118`,
                annotation: [
                  "같은 갈래에서 finalized 115는 safe 118의 조상이다",
                ],
              },
              {
                expression: String.raw`118\preceq120`,
                annotation: [
                  "같은 갈래에서 safe 118은 unsafe 120의 조상이다",
                  "블록 120의 거래 T는 아직 safe가 아니다",
                ],
              },
            ]}
            terms={[
              {
                symbol: "H_{unsafe}",
                name: "시퀀서가 보여 준 위치",
                description: "시퀀서가 만든 최신 L2 헤드다.",
              },
              {
                symbol: "H_{safe}",
                name: "L1에서 재구성한 위치",
                description: "기준 L1 거래 묶음으로 재구성한 L2 헤드다.",
              },
              {
                symbol: "H_{finalized}",
                name: "L1까지 확정된 위치",
                description: "연결된 기준 L1 블록까지 확정된 L2 헤드다.",
              },
              {
                symbol: "\\preceq",
                name: "조상 관계",
                description:
                  "왼쪽 블록은 오른쪽 블록과 같은 갈래의 조상이거나 같은 블록이라는 뜻이다.",
              },
            ]}
            assumptions={[
              "예시의 높이는 조상 관계를 보여 준다. 실제로는 해시와 기준 L1 블록으로 판단한다.",
              "각 헤드의 명칭은 사용 중인 GIWA와 OP 노드가 보고하는 정확한 의미를 따른다.",
            ]}
            interpretation="거래 T가 든 블록 120은 safe 헤드가 120 이상이 되고 같은 갈래에 있다는 점까지 확인해야 safe로 볼 수 있다."
          />

          <div id="paper-giwa-network-diffs">
            <CitationBlock
              citeKey={4}
              source="GIWA Documentation · Differences from Ethereum"
              href={GIWA_DIFFS}
            >
              <p><strong>범위</strong> GIWA의 시퀀서, 브리지, 대기 중인 거래를 모은 메모리 풀과 unsafe·safe·finalized 상태가 이더리움 L1과 어떻게 다른지 설명한다.</p>
              <p><strong>한계</strong> safe나 finalized로 표시돼도 출금 절차가 끝났는지, 검열에 견디는지, 앱에서 되돌릴 수 없는 결과로 정했는지까지 보장하지는 않는다.</p>
            </CitationBlock>
          </div>
        </section>

        <section id="application-boundary" className="space-y-6">
          <p className="text-sm font-semibold text-primary">04 · 거래 확인과 외부 지급 승인 나누기</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">거래를 보여 줄 때와 외부로 지급할 때의 기준을 나눈다</h2>
          <UnsafePayoutViz />
          <p>되돌릴 수 있는 미리보기에는 unsafe 120을 써도 된다. 상품 출고나 다른 네트워크로의 지급처럼 되돌리기 어려운 일은 safe 또는 finalized를 요구하도록 정한다. 거래 T의 영수증에는 L2 블록 해시, 기준 L1 블록, 관측한 헤드와 앱의 외부 처리 식별자(effect ID)를 함께 적는다.</p>

          <ExplainedFormula
            question="거래 T를 근거로 외부 지급을 승인하려면 무엇이 필요할까?"
            idea={
              <>실행 세대와 실행 영수증이 맞고 요구한 헤드까지 확인했으며 중복 실행을 막을 수 있어야 승인한다.</>
            }
            formula={String.raw`A_T=A_G\land A_{exec}\land A_{head\ge p}\land A_{effect}`}
            mobileFormula={String.raw`\begin{aligned}
A_T&=A_G\land A_{exec}\\
&\quad\land A_{head\ge p}\land A_{effect}
\end{aligned}`}
            annotatedFormula={String.raw`\begin{aligned}
\underbrace{A_T}_{\text{외부 처리 승인}}&=\underbrace{A_G}_{\text{세대 일치}}\land\underbrace{A_{exec}}_{\text{영수증 일치}}\\
&\quad\land\underbrace{A_{head\ge p}}_{\text{헤드 조건 충족}}\land\underbrace{A_{effect}}_{\text{중복 실행 방지}}
\end{aligned}`}
            operations={[
              {
                expression: String.raw`A_{head\ge safe}=0`,
                annotation: [
                  "T는 아직 unsafe 120에만 있다",
                  "실행 영수증이 성공이어도 safe가 필요한 조건을 통과하지 못한다",
                ],
              },
              {
                expression: String.raw`1\land1\land1\land1=1`,
                annotation: [
                  "네 조건이 모두 참일 때만 외부 처리를 한 번 실행한다",
                ],
              },
            ]}
            terms={[
              {
                symbol: "A_G",
                name: "실행 세대 일치",
                description:
                  "체인, 설정, 실행 파일 세대가 기대한 값과 같으면 1이다.",
              },
              {
                symbol: "A_{exec}",
                name: "실행 영수증",
                description: "거래 상태, 로그와 블록 정보가 맞으면 1이다.",
              },
              {
                symbol: "A_{head\\ge p}",
                name: "헤드 정책",
                description:
                  "앱이 요구한 unsafe·safe·finalized 단계에 도달하면 1이다.",
              },
              {
                symbol: "A_{effect}",
                name: "중복 방지",
                description: "같은 처리 식별자를 아직 실행하지 않았으면 1이다.",
              },
            ]}
            assumptions={[
              "외부 처리의 금액과 되돌릴 수 있는지에 따라 정책 p를 미리 정한다.",
              "블록 번호 외에 해시와 조상 관계, 기준 L1 블록을 확인한다.",
            ]}
            interpretation="unsafe 영수증에 성공으로 나와도 앱이 safe를 요구하면 승인은 0이다. 승인이 1이어도 스테이블코인 준비금이나 상환 능력까지 보장하지는 않는다."
          />

          <p>앱이 unsafe 상태의 입금 T를 보자마자 다른 지급망으로 돈을 보냈는데 L1 갈래가 바뀌어 T가 사라졌다고 가정하자. GIWA 안의 잔액은 돌아가도 외부로 이미 지급한 돈은 자동으로 돌아오지 않는다. 확인 단계별 정책, 외부 처리 식별자와 보상 절차가 필요한 이유다.</p>
        </section>

        <section id="release-gate" className="space-y-6">
          <p className="text-sm font-semibold text-primary">05 · 시험 배포에서 정식 배포까지</p>
          <h2 className="mt-2 break-keep text-2xl font-bold">같은 결과를 재현하고 장애에서 복구한 버전을 배포한다</h2>
          <ShortExplainer spec={SECTION_6} />
          <p>소수 노드로 시험하는 카나리 배포에는 소스 SHA, 두 클라이언트의 버전, 초기 상태와 롤업 설정의 요약값, L1 접속 주소와 신뢰 설정, JWT 세대, 동기화 방식과 스냅숏 세대를 함께 기록한다. 같은 기준 L1 블록 구간에서 페이로드 해시, 영수증, 상태 루트와 헤드의 변화가 기준 노드와 일치하는지 살핀 뒤에 지연 시간과 디스크 사용량을 측정한다.</p>

          <ol className="grid gap-3 sm:grid-cols-2">
            {[
              [
                "체인 식별 오류 검사",
                "체인 ID가 다르거나 초기 상태와 롤업 설정이 맞지 않으면 거부한다. 지원이 끝난 op-geth와 예상하지 못한 기능 활성화도 걸러 낸다.",
              ],
              [
                "엔진 연결 오류 검사",
                "JWT 불일치, 엔진 연결 끊김, 잘못된 페이로드, L1 접속 지점 불일치를 각각 구분해 기록한다.",
              ],
              [
                "갈래 변경과 재시작 후 복구",
                "L1 갈래 변경이나 프로세스 중단, 스냅숏 손상이 생기면 공통 기준 블록부터 다시 구성해 기준 노드와 같은 결과를 얻는다.",
              ],
              [
                "이전 버전 복귀와 외부 처리",
                "새 기록을 중단하고 바로 전 호환 세대로 돌아간다. 이미 처리한 외부 지급 등의 기록부터 대조한다.",
              ],
            ].map(([title, description]) => (
              <li key={title} className="rounded-lg border border-border p-4">
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">
                  {description}
                </p>
              </li>
            ))}
          </ol>

          <p>테스트넷에서 시험 배포에 성공해도 메인넷 준비를 마쳤다고 볼 수 없다. 성능을 비교할 때는 L1 데이터 출처, 헤드 간 거리, 동기화 방식, 스냅숏이 얼마나 오래됐는지, 하드웨어와 요청 조합을 맞춘다. 지연 시간의 p50·p95·p99와 갈래 변경 후 따라잡는 속도, 디스크 사용량 증가를 함께 비교한다.</p>

          <aside className="rounded-lg border border-border bg-muted/20 p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">거래 T를 다시 보면</strong> op-node는 시퀀서의 응답을 그대로 저장하지 않고 L1 입력에서 페이로드를 다시 만든다. op-reth는 그 결과를 재현한다. 앱은 헤드의 위치와 외부 처리를 되돌릴 수 있는지에 따라 승인 기준을 따로 정한다.</aside>
        </section>
      </article>

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ "giwa-node": giwaNodeTree }}
        projectMetas={{
          "giwa-node": {
            id: "giwa-node",
            label: "GIWA node · Compose",
            badgeClass: "border-blue-500 bg-blue-500/10 text-blue-700",
          },
        }}
      />
    </>
  );
}
