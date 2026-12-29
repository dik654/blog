import ShortExplainer from "@/components/viz/ShortExplainer";
import { FORM, STATE, RESULT, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import type { ProjectMeta } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import RethEip4844Locator, {
  RethEip4844MapReturn,
} from "../reth-eip4844/RethEip4844Locator";
import AdmissionTraceViz from "./AdmissionTraceViz";
import PoolCapacityViz from "./PoolCapacityViz";
import { codeRefs } from "./codeRefs";
import { rethBlobAdmissionTree } from "./fileTree";

const PROJECT_META: Record<string, ProjectMeta> = {
  reth: {
    id: "reth",
    label: "Reth v2.8.1 · Rust",
    badgeClass: "bg-orange-500/10 border-orange-500 text-orange-700",
  },
};

function CodeLink({
  codeKey,
  label,
  open,
}: {
  codeKey: keyof typeof codeRefs;
  label: string;
  open: (key: string, ref: (typeof codeRefs)[string]) => void;
}) {
  return (
    <div className="not-prose flex flex-wrap items-center gap-2">
      <CodeViewButton onClick={() => open(codeKey, codeRefs[codeKey])} />
      <span className="text-xs text-muted-foreground">{label}</span>
    </div>
  );
}

export default function ModernRethBlobAdmission() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-3xl font-bold">검증을 통과한 블롭 거래가 대기열에서 빠지는 이유</h2>
        <AdmissionTraceViz />
        <p className="text-lg leading-8">
          네 칸이 모두 찬 거래 대기열에 새 거래 T₀가 도착했다. Reth가 검증을 마치고 <code>Valid</code>라고 판정했다. 그런데 대기열에 남은 네 건을 살펴보니 T₀가 없다. 검증과 등록은 어디서 갈라졌을까?
        </p>
        <RethEip4844Locator current="reth-blob-admission" />
        <p className="leading-7">T₀는 외부에서 받은 유형 3 거래다. 본문은 큰 데이터 덩어리인 블롭 하나를 가리킨다. 블롭과 검증에 필요한 자료는 본문과 별도의 묶음인 사이드카(sidecar)로 받는다. 이 예에서는 버전 v0의 사이드카 한 개를 허용하는 시점이라고 하자.</p>
        <p className="leading-7">T₀의 순번인 논스와 보낸 계정의 논스는 모두 7이다. 계정 잔액은 T₀의 최대 비용보다 많다. 네 칸과 순번 7은 설명용 값이다. 실제로는 노드 설정과 기준 체인의 끝 블록에서 값을 읽는다.</p>
        <p>Reth v2.8.1은 거래 자체를 먼저 검사한다. 그다음 계정을 읽어 규칙을 확인하고 새 사이드카의 버전과 거래가 가리키는 값, KZG 증명을 검사한다. 결과는 <code>Valid</code>, <code>Invalid</code>, <code>Error</code> 중 하나다. 검증에 성공하면 그때부터 대기열 등록을 시도할 수 있다.</p>
        <ContentBoundary article="reth-blob-admission" />
      </section>

      <section id="cheap-checks" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">거래 자체에서 알 수 있는 조건부터 확인한다</h2>
        <ShortExplainer spec={FORM} />
        <p>
          <code>validate_stateless</code>는 이미 거래 형식으로 해석한 T₀를 받는다. 이 함수는 원본 바이트를 거래로 해석하는 과정의 크기 제한을 맡지 않는다. 여기서 제한하는 크기는 입력과 접근 목록처럼 길이가 가변적인 거래 영역이다. 131,072바이트인 블롭 원문은 이 크기에 들어가지 않는다.
        </p>
        <TermBreakdown
          title="T₀가 계정 조회 전에 통과해야 하는 조건"
          items={[
            {
              term: "거래 유형과 포크",
              description: "유형 3을 지원하고 칸쿤(Cancun)에서 도입한 EIP-4844가 적용돼야 한다.",
              boundary: "현재 적용할 포크는 ChainSpec과 기준 체인의 끝 블록에 따라 정한다.",
            },
            {
              term: "크기와 가스",
              description: "길이가 달라지는 거래 영역과 블록별·거래별 가스 한도, 거래에 필요한 최소 가스를 확인한다.",
              boundary: "사이드카에 든 블롭 원문의 크기는 여기서 검사하지 않는다.",
            },
            {
              term: "수수료와 체인",
              description: "팁과 가격 상한의 관계, 노드가 정한 수수료 상한과 최소 팁, 체인 식별자를 확인한다.",
              boundary: "블롭 수수료와 실행 수수료는 서로 다른 단위를 쓰므로 각각 확인한다.",
            },
            {
              term: "블롭 개수",
              description: "블롭을 가리키는 값이 1개 이상이고 적용 중인 포크의 한도 이하여야 한다.",
              example: "T₀는 하나이므로 이 조건을 통과한다.",
            },
          ]}
        />
        <p>
          크기가 제한을 넘거나 체인 식별자가 맞지 않으면 <code>Invalid(transaction, reason)</code>을 돌려준다. 이때는 계정을 읽거나 KZG 검증을 요청하지 않는다. 거래만 보고 거절할 수 있으면 데이터베이스 조회와 검증 연산에 자원을 쓰지 않아도 된다.
        </p>
        <CodeLink codeKey="stateless" label="Reth v2.8.1 · validate_stateless의 검사 순서" open={sidebar.open} />
      </section>

      <section id="state-kzg" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">같은 시점의 계정을 읽고 부속 자료를 검증한다</h2>
        <ShortExplainer spec={STATE} />
        <p>
          첫 검사를 통과하면 최신 상태를 제공하는 객체를 한 번 얻어 보낸 사람의 계정을 읽는다. 이 객체를 가져오거나 계정을 읽는 데 실패하면 <code>Error</code>다. 규칙에 맞는지 판단할 자료가 없는 경우다.
          </p>
          <p>계정을 읽은 뒤에는 보낸 사람의 바이트코드와 논스, 잔액을 검사한다. 이 단계에서 규칙을 어긴 사실을 확인하면 <code>Invalid</code>다.
        </p>
        <ExplainedFormula
          question="T₀는 어떤 조건을 통과해야 Valid가 될까?"
          idea="기준 블록 H의 같은 상태에서 T₀를 검사한다. 각 항은 검사를 통과하면 참이고 규칙을 어기면 거짓이다. 상태를 읽지 못한 경우는 이 식의 바깥에서 Error로 구분한다."
          formula={String.raw`V(T_0,H)=I_{stateless}\land I_{account(H)}\land I_{sidecar}\land I_{extra}`}
          mobileFormula={"\\begin{aligned}V(T_0,H)&=I_{stateless}\\\\&\\land I_{account(H)}\\\\&\\land I_{sidecar}\\\\&\\land I_{extra}\\end{aligned}"}
          annotatedFormula={String.raw`\begin{aligned}I_{cheap}&=\underbrace{I_{fork}\land I_{size}\land I_{gas,fee}\land I_{chain}\land I_{blob\ count}}_{\text{상태 조회 전}}\\I_{state}&=\underbrace{I_{bytecode}\land I_{nonce}\land I_{balance}}_{\text{기준 블록 H의 계정}}\\V(T_0,H)&=\underbrace{I_{cheap}\land I_{state}\land I_{sidecar}\land I_{extra}}_{\text{모두 참일 때 Valid}}
\end{aligned}`}
          operations={[
            {
              expression: String.raw`I_{fork}\land I_{size}\land I_{gas,fee}\land I_{chain}\land I_{blob\ count}`,
              annotation: ["거래 자체와 설정으로 판단한다.", "규칙을 어기면 계정을 읽지 않고 Invalid로 판정한다."],
            },
            {
              expression: String.raw`I_{bytecode}\land I_{nonce}\land I_{balance}`,
              annotation: ["기준 블록 H의 계정과 대조한다.", "계정을 읽지 못했다면 이 조건을 판정할 수 없어 Error다."],
            },
            {
              expression: String.raw`I_{sidecar}`,
              annotation: ["새로 받은 자료는 버전과 거래 참조값의 일치 여부를 확인하고 KZG 검증 함수를 호출한다.", "검증 함수가 증명을 확인해야 통과한다."],
            },
          ]}
          terms={[
            { symbol: "T₀", name: "검사할 거래", description: "유형 3 거래와 새 사이드카 한 개다." },
            { symbol: "H", name: "기준 블록", description: "같은 블록의 상태에서 계정 순번과 잔액을 읽는다." },
            { symbol: "V", name: "검증 결과", description: "현재 기준 블록에서 Valid이면 1이다." },
            { symbol: "I_{extra}", name: "추가 조건", description: "노드에 추가 검사가 설정돼 있으면 이 검사도 통과해야 한다." },
          ]}
          assumptions={[
            "Reth 버전과 ChainSpec, 노드 설정과 KZG 검증에 쓸 라이브러리를 고정한다.",
            "계정 조회가 성공했는지와 거래가 규칙에 맞는지를 따로 확인한다.",
            "검증 통과와 대기열 등록 성공을 구분한다.",
          ]}
          interpretation="T₀의 순번이 7인데 기준 블록 H의 계정 순번이 8이면 이미 지난 번호다. 순번 검사가 거짓이므로 Invalid다. 반면 계정을 못 읽었다면 Error다. 조회 실패만으로 T₀가 규칙에 어긋난다고 단정할 수 없다."
        />
        <CodeLink codeKey="validation-path" label="Reth v2.8.1 · 거래 자체의 검사부터 계정 조회까지" open={sidebar.open} />

        <h3 className="break-keep text-xl font-bold">Present · Missing · None</h3>
        <p>
          계정 검사를 통과한 새 거래 T₀에는 <code>Present(sidecar)</code>가 붙어 있다. 현재 포크와 설정에서 허용하는 버전인지 먼저 확인한다. 거래가 가리키는 값이 사이드카의 커밋먼트와 맞는지, KZG 증명이 유효한지는 구현의 검증 함수에 맡긴다. 성공하면 <code>Some(sidecar)</code>로 다음 단계에 넘긴다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px text-sm leading-6 sm:grid-cols-3">
          {[
            ["Present", "새로 받은 사이드카다. 버전과 거래에 대응하는 값, KZG 증명이 맞아야 함께 전달한다."],
            ["Missing", "체인이 바뀌어 다시 넣는 거래일 수 있다. 같은 거래 해시로 이미 검증한 사이드카가 BlobStore에 있어야 한다."],
            ["None", "블롭 거래에 사이드카 상태 자체가 빠진 경우다. 지원할 수 없는 거래로 거절한다."],
          ].map(([title, body]) => (
            <div key={title} className="bg-background p-4">
              <strong className="text-xs text-primary">{title}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          앞 글에서 살핀 블롭의 개수와 거래의 참조값, KZG 검증은 여기서 한 단계로 묶인다. 거래가 계정 검사까지 통과한 다음 이 함수를 호출한다. 그 결과에 따라 대기열로 넘기는 자료가 달라진다.
        </p>
        <CodeLink codeKey="blob-validation" label="Reth v2.8.1 · validate_eip4844에서 다루는 사이드카의 세 상태" open={sidebar.open} />
      </section>

      <section id="outcomes" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">규칙을 어긴 거래와 계정을 읽지 못한 경우를 가린다</h2>
        <ShortExplainer spec={RESULT} />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[44rem] border-collapse text-left text-xs leading-5">
            <thead>
              <tr className="text-muted-foreground">
                <th className="px-3 py-3">결과</th>
                <th className="px-3 py-3">뜻</th>
                <th className="px-3 py-3">T₀의 예</th>
                <th className="px-3 py-3">다음 동작</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Valid", "현재 기준에서 검증 성공", "새 자료를 포함한 ValidWithSidecar", "대기열 등록 시도"],
                ["Invalid", "거래 규칙 위반", "이미 지난 순번, 증명 검증 실패", "invalid 알림과 종류별 오류"],
                ["Error", "검사에 필요한 자료를 가져오지 못함", "최신 상태 조회 실패", "discarded 알림과 노드 오류"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell, index) => index === 0 ? <th key={cell} className="px-3 py-3">{cell}</th> : <td key={cell} className="px-3 py-3">{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          성공과 실패 두 가지로만 기록하면 입력이 잘못된 거래와 노드 장애로 판단을 미룬 거래를 구분하기 어렵다. Reth는 현재 기준에서 유효한 거래와 규칙을 위반한 거래, 검사 도중 발생한 오류를 구분해 대기열과 알림을 받는 쪽에 넘긴다. 재시도 여부를 정할 때도 이 차이가 중요하다.
        </p>
        <CodeLink codeKey="outcomes" label="Reth v2.8.1 · TransactionValidationOutcome과 ValidWithSidecar" open={sidebar.open} />
      </section>

      <section id="pool-insertion" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">네 자리가 찬 대기열에 T₀가 들어오면 어느 거래가 빠질까?</h2>
        <PoolCapacityViz />
        <p>
          T₀가 <code>ValidWithSidecar</code>로 넘어오면 Reth는 거래와 사이드카를 다시 나눈다. 거래를 계정 정보와 함께 <code>pool.add_transaction</code>에 넘긴다. 대기열은 보낸 사람의 논스 순서와 거래 중복, 기존 거래의 교체 조건을 따로 확인한다.
        </p>
        <ol className="not-prose grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          {[
            ["01 · 등록", "검증한 거래와 계정 정보를 받아 보낸 사람별 거래 순서를 관리하는 대기열에 넣는다."],
            ["02 · 용량", "한 묶음을 등록한 뒤 한도를 넘으면 discard_worst가 일부 후보를 뺀다. 방금 넣은 T₀가 빠지면 등록 결과가 DiscardedOnInsert로 바뀐다."],
            ["03 · 자료 보관", "대기열의 쓰기 잠금을 푼 뒤 새로 등록한 거래에 딸린 사이드카를 구독자에게 알리고 BlobStore에 저장한다. 이어서 용량 때문에 빠진 거래의 블롭을 지운다. T₀가 바로 빠진 경우에도 그 자료를 일단 저장한 뒤 지운다."],
          ].map(([title, body]) => (
            <li key={title} className="bg-background p-4">
              <strong className="block text-xs text-primary">{title}</strong>
              <span className="mt-2 block break-keep text-xs leading-5">{body}</span>
            </li>
          ))}
        </ol>
        <p>
          KZG 검증은 거래 검사 안에서 끝난다. 대기열에 거래를 넣고 용량에 맞춰 후보를 줄이는 일과 사이드카를 보관하는 일은 그 뒤에 각각 진행한다. 다음 글에서는 BlobStore가 이 자료를 어떻게 보관하고 정리하는지 살핀다.
        </p>
        <CodeLink codeKey="pool-insertion" label="Reth v2.8.1 · 검증 결과를 대기열과 BlobStore로 넘기는 곳" open={sidebar.open} />
      </section>

      <section id="paper-reth-blob-validation" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">EIP-4844와 Reth 코드에서 확인할 내용이 다르다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock
          type="code"
          citeKey={1}
          source="Reth v2.8.1 · d763342fa185 · transaction-pool"
          href="https://github.com/paradigmxyz/reth/tree/v2.8.1/crates/transaction-pool"
        >
          <p>거래 자체를 검사하고 계정 상태와 블롭을 확인하는 순서, 세 가지 검증 결과, 대기열 등록과 사이드카 저장을 구분하는 지점을 확인했다.</p>
          <p>Reth v2.8.1과 이 버전의 ChainSpec, 활성화한 기능, KZG 검증 라이브러리를 기준으로 삼았다.</p>
          <p>main 브랜치의 함수명과 호출 순서, 모든 노드의 한도, 대상 환경의 처리량이나 공격 비용까지 보장할 수는 없다.</p>
        </CitationBlock>
        <CitationBlock
          type="paper"
          citeKey={2}
          source="EIP-4844 · Shard Blob Transactions"
          href="https://eips.ethereum.org/EIPS/eip-4844"
        >
          <p>EIP-4844에서 유형 3 거래와 버전이 붙은 해시, 블롭에 딸린 자료의 검증 조건을 확인했다.</p>
          <p>노드의 대기 순서와 용량, 보관 기간은 이 명세가 정하지 않는다. 특정 거래가 블록에 들어가거나 최종 확정된다는 보장도 없다.</p>
        </CitationBlock>
      </section>

      <section id="review" className="not-prose border-y border-border py-5" aria-labelledby="reth-blob-admission-review">
        <h2 id="reth-blob-admission-review" className="mt-2 text-xl font-bold">T₀의 접수부터 부속 자료를 저장할 때까지 다시 짚어 본다</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-3">
          {[
            ["01 · 순서", "거래 자체를 검사한 뒤에야 계정을 읽고 KZG 검증을 하는 이유는 무엇일까?"],
            ["02 · 판정", "계정을 못 읽은 경우와 순번이 이미 지난 거래는 각각 어떻게 판정할까?"],
            ["03 · 등록", "검증을 통과한 T₀가 대기열에 남지 못하는 경우는 언제일까?"],
          ].map(([title, body]) => (
            <li key={title} className="bg-background p-4">
              <strong className="block text-xs text-primary">{title}</strong>
              <span className="mt-2 block break-keep">{body}</span>
            </li>
          ))}
        </ol>
      </section>

      <RethEip4844MapReturn current="reth-blob-admission" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={codeRefs}
        fileTrees={{ reth: rethBlobAdmissionTree }}
        projectMetas={PROJECT_META}
      />
    </article>
  );
}
