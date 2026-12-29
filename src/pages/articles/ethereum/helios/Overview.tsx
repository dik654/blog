import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_4, SECTION_5, SECTION_6 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import HeliosLocator, { HeliosMapReturn } from "./HeliosLocator";
import HeliosTrustTraceViz from "./viz/HeliosTrustTraceViz";
import LatestPinViz from "./viz/LatestPinViz";

const HELIOS_SHA = "43a8c9f3cdda41a6f383c4db41d9a83f102638b1";
const CONSENSUS_SPECS_SHA = "5fa6edcca8ab4cf548653e6680b17b9d3e04d225";

function TrustBoundaryTable() {
  const rows = [
    ["체크포인트 C", "사용자와 설정", "합의 이력에서 검증을 시작할 지점을 정한다.", "출처가 믿을 만하고 충분히 최근인가?"],
    ["LightClientStore", "합의 클라이언트", "검사를 통과한 잠정 헤더와 확정 헤더, 위원회를 유지한다.", "경로와 BLS 서명, 기간과 네트워크가 맞는가?"],
    ["블록 H와 상태 루트 R", "검증한 헤더", "실행 증명을 대조할 블록과 루트를 정한다.", "합의 헤더가 가리키는 실행 자료인가?"],
    ["계정 증명 P", "실행 RPC가 제공하고 헬리오스가 판정", "주소 A의 계정 항목이 R에 속하는지 확인한다.", "머클 패트리샤 증명과 R이 맞는가?"],
    ["응답 q-7", "로컬 JSON-RPC", "검증한 잔액을 호출자에게 돌려준다.", "같은 H와 R, P에서 얻은 값인가?"],
  ] as const;

  return (
    <div className="not-prose overflow-x-auto border-y border-border">
      <table className="w-full max-md:block border-collapse text-left text-xs leading-5">
        <thead className="max-md:sr-only">
          <tr className="text-muted-foreground">
            <th className="px-3 py-3">상태와 증거</th>
            <th className="px-3 py-3">기록 주체</th>
            <th className="px-3 py-3">맡은 일</th>
            <th className="px-3 py-3">확인할 질문</th>
          </tr>
        </thead>
        <tbody className="max-md:block">
          {rows.map((row) => (
            <tr key={row[0]} className="max-md:block max-md:py-2 border-t border-border align-top">
              {row.map((cell, index) => <td key={cell} className={`px-3 py-3 [overflow-wrap:anywhere] max-md:block max-md:py-1 ${index === 0 ? "font-bold" : ""}`}><span aria-hidden="true" className="mr-2 font-bold md:hidden">{["상태와 증거", "기록 주체", "맡은 일", "확인할 질문"][index]}</span>{cell}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export default function Overview({ title: _title }: { title: string }) {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6 scroll-mt-20">
        <h2 className="mt-2 break-keep text-3xl font-bold tracking-tight">주소 A의 잔액 7 ETH는 어느 블록에서 확인했을까?</h2>
        <HeliosTrustTraceViz />
        <p className="text-lg leading-8 text-foreground/90">지갑이 주소 A의 잔액을 물었더니 7 ETH라는 답이 왔다. 이 숫자가 내가 읽으려는 블록의 값인지 어떻게 알까? 이더리움 경량 클라이언트인 헬리오스(Helios)는 잔액을 물을 때마다 처음부터 검증하지 않는다.</p><p>헬리오스가 먼저 고르는 기준값은 신뢰할 수 있다고 판단한 블록의 체크포인트다. 이더리움의 슬롯 간격인 12초에 맞춰 합의 갱신 자료를 검증하고 잠정 블록과 확정 블록을 유지한다. 잔액 요청 <code>q-7</code>이 오면 검증한 블록의 해시 <code>H</code>로 계정 증명을 요청한다. 증명을 대조할 대상은 그 블록의 실행 상태를 요약한 루트 <code>R</code>이다.</p>
        <p>합의 서명을 확인해도 계정 값은 아직 확인하지 못했다. 반대로 계정 증명이 맞아도 그 상태 루트가 선택한 이더리움 이력에 속하는지는 모른다. 같은 블록에서 두 검사를 모두 통과해야 7 ETH를 돌려줄 수 있다.</p>
        <HeliosLocator current="helios" />
      </section>

      <section id="trust-preparation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">요청이 오기 전에 블록 H와 상태 루트 R을 준비한다</h2>
        <ShortExplainer spec={SECTION_2} />
        <p>커밋 <code>{HELIOS_SHA.slice(0, 7)}</code>의 이더리움 클라이언트는 시작할 때 설정이나 로컬 데이터베이스에서 체크포인트를 고른다. 합의 서버의 원격 호출(RPC)로 초기 자료와 갱신 자료를 받으면 네트워크와 머클 경로, 동기화 위원회 서명과 기간 규칙을 검사한다. 통과한 갱신 자료만 저장소 <code>LightClientStore</code>에 반영한다.</p>
        <p>저장소에는 잠정 헤더(optimistic header)와 확정 헤더(finalized header)가 있다. 이 헤더를 기준으로 실행 자료를 가져올 때도 블록 루트를 다시 대조한다. 실행 RPC가 최신 블록이라고 알려 줘도 합의 규칙을 통과한 블록만 조회 기준으로 쓸 수 있다.</p>
        <TrustBoundaryTable />
        <p>체크포인트 C는 프로토콜을 실행하기 전에 고르는 첫 입력이다. 그 값은 어디서 받고 얼마나 오래된 값까지 허용할까? <Link to="/cs/blockchain/helios-bootstrap#overview">초기화 글</Link>과 <Link to="/cs/blockchain/helios-config#overview">설정과 운영 글</Link>에서 각각 살펴본다.</p>
      </section>

      <section id="request-path" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">최신 블록이 바뀌어도 H의 증명을 요청한다</h2>
        <LatestPinViz />
        <p>로컬 JSON-RPC가 <code>eth_getBalance(A, latest)</code>를 받으면 노드는 최신 블록이 너무 오래되지 않았는지 확인한다. 이어 실행 자료를 가져오는 쪽에서 블록을 읽고 헤더의 해시를 <code>eth_getProof</code>의 블록 ID로 쓴다. 잔액과 증명을 요청하는 사이에 최신 블록이 바뀌어도 같은 블록을 조회하기 위해서다.</p>
        <pre className="not-prose overflow-x-auto whitespace-pre-wrap [overflow-wrap:anywhere] border-y border-border bg-muted/25 p-4 text-[11px] leading-6"><code>{`// 1. latest 요청이면 최신 블록이 너무 오래되지 않았는지 확인한다.
self.check_blocktag_age(&block_id).await?;

// 2. 주소 A와 블록 ID를 실행 자료 제공자에게 넘긴다.
let account = self.execution
    .get_account(address, &[], false, block_id)
    .await?;

// 3. 제공자가 정확한 블록 헤더를 먼저 읽는다.
let block = self.get_block(block_id, false).await?
    .ok_or(eyre!("block not found"))?;

// 4. 같은 블록 해시의 EIP-1186 증명을 요청한다.
let proof = self.provider
    .get_proof(address, slots.to_vec())
    .block_id(block.header().hash().into())
    .await?;

// 5. 계정 증명은 헤더의 상태 루트, 저장소 증명은 계정의 저장소 루트와 대조한다.
verify_account_proof(&proof, block.header().state_root())?;
verify_storage_proof(&proof)?;

// 6. 모든 검사를 마친 계정에서 잔액을 돌려준다.
Ok(account.account.balance)`}</code></pre>
        <p>위 코드는 <code>core/src/client/node.rs</code>와 <code>core/src/execution/providers/rpc.rs</code>에서 관련 부분을 뽑아 요청 순서대로 놓은 것이다. 머클 패트리샤 증명 검사는 <Link to="/cs/blockchain/helios-state#overview">계정 조회 글</Link>에서, 증명으로 확인한 상태에 EVM을 실행하는 과정은 <Link to="/cs/blockchain/helios-execution#overview">실행 요청 글</Link>에서 이어진다.</p>
      </section>

      <section id="evidence-boundary" className="space-y-6 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">두 검사를 모두 통과해야 잔액을 돌려준다</h2>
        <ShortExplainer spec={SECTION_4} />
        <ExplainedFormula
          question="요청 q-7에 7 ETH를 돌려주려면 무엇을 확인해야 할까?"
          idea="체크포인트 C에서 블록 H까지 이은 합의 검증과 H의 상태 루트 R에 대한 계정 증명 검사를 논리곱으로 묶는다. 두 값이 모두 참이어야 한다."
          formula={String.raw`Accept(q_7,7)=LC(C,H)\land MPT(R_H,A,7)`}
            mobileFormula={String.raw`\begin{aligned}&\operatorname{Accept}(q_7,7)\\&=LC(C,H)\\&\quad{}\land MPT(R_H,A,7)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}&\operatorname{Accept}(q_7,7)\\&=\underbrace{LC(C,H)}_{\text{C에서 H까지 검증}}\\&\quad{}\land\underbrace{MPT(R_H,A,7)}_{\text{H의 루트로 잔액 7 확인}}\end{aligned}`}
          operations={[
            { expression: String.raw`LC(C,H)=true`, annotation: ["네트워크와 경로, 위원회, BLS 서명과 기간을 검사해", "체크포인트 C와 블록 H를 잇는다"] },
            { expression: String.raw`R_H=execution\_state\_root(H)`, annotation: ["검증한 H의 실행 자료에서", "계정 증명을 대조할 루트 R을 얻는다"] },
            { expression: String.raw`MPT(R_H,A,7)=true`, annotation: ["주소 A의 계정 항목을 R과 대조하고", "같은 증명에서 잔액 7을 읽는다"] },
            { expression: String.raw`true\land true=true`, annotation: ["두 판정이 같은 H에서 나와야", "q-7에 7 ETH를 돌려준다"] },
          ]}
          terms={[
            { symbol: "C", name: "신뢰한 체크포인트", description: "경량 클라이언트가 합의를 검증할 때 출발점으로 삼는 최근 비콘 블록의 루트다." },
            { symbol: "H", name: "검증한 블록", description: "저장소의 잠정 헤더나 확정 헤더가 가리키는 실행 블록이다." },
            { symbol: "R_H", name: "실행 상태 루트", description: "블록 H의 계정과 각 계정의 저장소 트라이를 요약하는 루트다." },
            { symbol: "A,7", name: "조회할 주소와 값", description: "가상 조회의 주소 A와 잔액 7 ETH다." },
          ]}
          assumptions={[
            "체크포인트 C의 출처가 믿을 만하고 충분히 최근인지 프로토콜 밖에서 먼저 판단한다.",
            "네트워크와 최초 검증자 집합의 루트, 포크 일정과 SSZ 형식을 같은 설정에 고정한다.",
            `헬리오스는 커밋 ${HELIOS_SHA.slice(0, 7)}, 합의 규격은 v1.6.1 커밋 ${CONSENSUS_SPECS_SHA.slice(0, 7)}을 기준으로 한다.`,
          ]}
          interpretation="동기화 위원회 검사를 통과해도 계정 증명이 다른 상태 루트를 가리키면 두 번째 항이 거짓이다. 계정 증명이 맞아도 블록 H를 신뢰한 체크포인트와 연결할 수 없으면 첫 항이 거짓이다. 어느 쪽이든 잔액을 돌려주지 않는다."
        />
      </section>

      <section id="boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">틀린 응답과 응답 지연, 지원하지 않는 기능을 구분한다</h2>
        <ShortExplainer spec={SECTION_5} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full max-md:block border-collapse text-left text-xs leading-5">
            <thead className="max-md:sr-only"><tr className="text-muted-foreground"><th className="px-3 py-3">결과</th><th className="px-3 py-3">잔액 사례</th><th className="px-3 py-3">의미</th><th className="px-3 py-3">다음 상태</th></tr></thead>
            <tbody className="max-md:block">{[
              ["유효(Valid)", "H와 R이 맞고 증명이 잔액 7을 뒷받침함", "값 검증을 마침", "7 ETH를 반환하고 검증 기록에는 H와 R, PASS를 남긴다."],
              ["무효(Invalid)", "증명 경로나 루트가 맞지 않음", "응답이 왔지만 검증 실패", "값을 공개하지 않고 기존에 확인한 상태를 유지한다."],
              ["응답 없음(Unavailable)", "합의 또는 실행 서버의 응답 시간 초과", "진위를 판정할 응답이 없음", "일부 결과를 버리고 같은 조회 조건으로 다시 시도한다."],
              ["미지원(Unsupported)", "해당 기능의 결과를 검증할 증거가 없음", "지원 범위 밖", "제공자를 신뢰한 결과와 직접 검증한 결과를 구분한다."],
            ].map((row) => <tr key={row[0]} className="max-md:block max-md:py-2 border-t border-border align-top">{row.map((cell, index) => <td key={cell} className={`px-3 py-3 [overflow-wrap:anywhere] max-md:block max-md:py-1 ${index === 0 ? "font-bold" : ""}`}><span aria-hidden="true" className="mr-2 font-bold md:hidden">{["결과", "잔액 사례", "의미", "다음 상태"][index]}</span>{cell}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <p>모든 블록을 직접 실행하는 노드와는 어떤 차이가 있을까? 전체 실행 노드는 블록 본문을 실행해 상태 변화와 상태 루트를 다시 계산한다. 헬리오스는 최근 체크포인트와 경량 클라이언트의 합의 규칙을 바탕으로 선택한 블록과 증명이 있는 조회 결과를 검증한다. 이 차이를 염두에 두고 어느 부분을 검증했고 어떤 출처를 신뢰했는지 구별해 보자.</p>
      </section>

      <section id="sources" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">구현과 합의 규격, 증명 형식의 근거</h2>
        <div id="paper-helios-source">
          <CitationBlock source={`a16z/helios · ${HELIOS_SHA.slice(0, 7)}`} href={`https://github.com/a16z/helios/tree/${HELIOS_SHA}`} citeKey={1} type="code">
            <p><strong>확인한 내용</strong> 2026-06-22 커밋에서 합의를 확인한 저장 상태와 블록 전달, 잔액 요청과 계정 증명 검사를 대조했다.</p>
            <p><strong>범위</strong> 해당 버전의 동작을 다룬다. 감사를 마쳤거나 모든 제공자와 조회 방식을 지원한다고 전제하지 않으며 일정한 성능도 보장하지 않는다.</p>
          </CitationBlock>
        </div>
        <div id="paper-consensus-light-client-spec">
          <CitationBlock source="Ethereum consensus-specs v1.6.1 · Light client" href={`https://github.com/ethereum/consensus-specs/tree/${CONSENSUS_SPECS_SHA}/specs/altair/light-client`} citeKey={2}>
            <p><strong>확인한 내용</strong> 초기화와 갱신, 경량 클라이언트 저장 상태와 동기화 위원회 교체에 적용하는 규칙을 확인했다.</p>
            <p><strong>범위</strong> 경량 클라이언트의 합의 규격이다. 실행 증명이나 헬리오스의 HTTP 통신과 디스크 관리 방침은 따로 확인해야 한다.</p>
          </CitationBlock>
        </div>
        <div id="paper-eip1186-proof">
          <CitationBlock source="EIP-1186 · eth_getProof" href="https://eips.ethereum.org/EIPS/eip-1186" citeKey={3}>
            <p><strong>확인한 내용</strong> 상태 루트에 계정과 저장소 값을 대조하기 위해 필요한 증명 응답 형식을 확인했다.</p>
            <p><strong>범위</strong> 증명을 담은 실행 RPC 형식을 다룬다. 블록의 합의 검증과 접속점에서 응답을 구할 수 있는지는 별도 문제다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="self-check" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">세 질문으로 잔액 검사를 다시 짚는다</h2>
        <ShortExplainer spec={SECTION_6} />
        <ol className="space-y-3 pl-5 text-sm leading-7">
          <li>합의 검증과 계정 잔액 증명 검사를 둘 다 해야 하는 이유는 무엇일까? <span className="text-muted-foreground">(두 가지 검사)</span></li>
          <li><code>eth_getProof</code>에서 블록 번호만 쓰지 않고 검증한 블록 해시 H를 지정하는 이유는 무엇일까? <span className="text-muted-foreground">(최신 블록과 조회 기준)</span></li>
          <li>무효, 응답 없음, 미지원을 구별하지 않으면 검증한 범위를 어떻게 과장하게 될까? <span className="text-muted-foreground">(결과별 판정)</span></li>
        </ol>
      </section>

      <HeliosMapReturn current="helios" />
    </article>
  );
}
