import ShortExplainer from "@/components/viz/ShortExplainer";
import { STATE, EXCESS, RULE, GO, CHECK, SOURCE } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import type { ProjectMeta } from "@/components/code/types";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ReviewPrompts from "../../world-systems/ReviewPrompts";
import RethEip4844Locator, {
  RethEip4844MapReturn,
} from "../reth-eip4844/RethEip4844Locator";
import BlobFeeCurveChart from "./BlobFeeCurveChart";
import BlobFeeTraceViz from "./BlobFeeTraceViz";
import FakeExponentialTermsViz from "./FakeExponentialTermsViz";
import { codeRefs } from "./codeRefs";
import { eip4844BlobFeeTree } from "./fileTree";

const PROJECT_META: Record<string, ProjectMeta> = {
  "go-ethereum": {
    id: "go-ethereum",
    label: "go-ethereum v1.17.10 · Go",
    badgeClass: "bg-sky-500/10 border-sky-500 text-sky-700",
  },
};

function CodeLink({ codeKey, label, open }: {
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

export default function ModernBlobFee() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-3xl font-bold">지난 블록이 블롭을 18개 썼는데 다음 기본료가 그대로인 이유</h2>
        <BlobFeeTraceViz />
        <p className="text-lg leading-8">
          지난 블록은 목표 14개보다 많은 블롭 18개를 썼다. 그런데 다음 블록에서도 블롭 가스 한 단위의 기본료는 1 wei 그대로다. 사용량을 기록하는 값은 2개분에서 8개분으로 늘었는데 가격은 왜 그대로일까?
        </p>
        <RethEip4844Locator current="eip4844-blob-fee" />
        <p className="leading-7">지난 블록을 부모, 다음 블록을 자식이라고 하자. 부모가 남긴 <strong>누적 초과분 2개분</strong>과 <strong>사용량 18개분</strong>, 실행 기본료 1 Gwei를 읽는다. 자식 시각에 적용되는 설정은 BPO2다. 이 네 가지로 자식 헤더에 적을 <code>excess_blob_gas</code>와 블롭 기본료를 구한다.</p>
        <p><strong>부모가 쓴 양은 자식의 기본료 계산에 들어간다.</strong> 부모 자신의 가격은 이미 정해져 있다. 마찬가지로 자식이 실제로 쓴 양은 그다음 블록에서 가격을 계산할 때 쓴다.</p>
        <ContentBoundary article="eip4844-blob-fee" />
      </section>

      <section id="state-ledger" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">헤더에 이번 사용량과 이전까지의 초과분을 따로 적는다</h2>
        <ShortExplainer spec={STATE} />
        <p>
          블롭 하나가 쓰는 <strong>블롭 가스(blob gas)</strong>는 131,072다. 가상 머신에서 프로그램을 실행할 때 쓰는 가스와 따로 센다. 계산을 쉽게 읽도록 2개분이라고 적어도 실제 헤더에는 블롭 가스 단위로 바꾼 정수 262,144가 들어간다.
        </p>
        <TermBreakdown
          title="부모에서 자식으로 넘어가는 상태"
          items={[
            { term: "parent.excess_blob_gas", description: "이전 블록의 사용량이 목표에서 얼마나 벗어났는지 반영해 온 가격 계산용 기록이다.", boundary: "대기 중인 거래 수나 보관 중인 블롭 파일 수와는 다르다." },
            { term: "parent.blob_gas_used", description: "부모 블록의 거래가 실제로 쓴 블롭 가스의 합이다.", boundary: "이 값으로 자식의 누적 초과분을 갱신한다. 부모의 기본료는 바뀌지 않는다." },
            { term: "child.excess_blob_gas", description: "부모 헤더의 초과분과 사용량, 실행 기본료를 읽고 자식 시각의 설정을 적용한 결과다.", boundary: "작성자와 검증자가 같은 값을 얻어야 한다." },
            { term: "자식의 블롭 기본료", description: "자식의 초과분으로 지수함수에 가까운 값을 정수로 계산해 얻은 블롭 가스 한 단위의 기본료다.", boundary: "이 값만으로 롤업 서비스의 증명, 압축과 운영 비용까지 포함한 고객 요금은 알 수 없다." },
          ]}
        />
        <p>
          <strong>목표(target)</strong>는 장기적으로 맞추려는 사용량이고 <strong>한도(max)</strong>는 한 블록에서 넘을 수 없는 상한이다. BPO2의 목표는 14, 한도는 21이다. 부모가 쓴 18은 목표보다 많지만 한도 안에 있다. 목표를 넘었다는 이유만으로 이 블록을 거절하지 않는다.
        </p>
      </section>

      <section id="excess-update" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">부모 블록의 실행 기본료를 바꾸면 왜 8개분이 6개분이 될까?</h2>
        <ShortExplainer spec={EXCESS} />
        <p>
          먼저 누적 초과분 E와 사용량 U를 더해 목표 T와 비교한다. <code>E+U&lt;T</code>이면 자식의 초과분은 0이다. 합이 목표 이상이면 EIP-7918의 가격 조건을 확인한다.
          </p>
          <p>부모 실행 기본료로 계산한 기준 가격이 블롭 하나의 명목 가격보다 크면 사용량의 일부만 이전 초과분에 더한다. 한도 M과 목표 T의 차이를 M으로 나눈 비율을 쓴다.
        </p>
        <ExplainedFormula
          question="부모의 초과분이 2개분이고 사용량이 18개분이면 자식의 초과분은 왜 8개분일까?"
          idea="실행 기본료 1 Gwei에 8,192를 곱한 기준 가격이 블롭 하나의 명목 가격보다 크다. 이때는 EIP-7918에서 추가한 규칙을 쓴다."
          formula={String.raw`E_{child}=E_{parent}+\left\lfloor U_{parent}\frac{M-T}{M}\right\rfloor`}
          mobileFormula={"\\begin{aligned}E_{child}&=E+\\left\\lfloor U\\dfrac{M-T}{M}\\right\\rfloor\\\\&=2+\\left\\lfloor18\\dfrac{7}{21}\\right\\rfloor\\\\&=8\\end{aligned}"}
          annotatedFormula={String.raw`E_{child}=\underbrace{2}_{\text{이전 초과분}}+\underbrace{\left\lfloor18\frac{21-14}{21}\right\rfloor}_{\text{현재 사용량에서 더할 6}}=8`}
          operations={[
            { expression: "E+U=2+18=20", annotation: ["20은 목표 14보다 크다.", "0을 돌려주는 첫 조건에 해당하지 않는다."] },
            { expression: String.raw`8192\times 10^9 > 131072\times 1`, annotation: ["부모의 실행 기본료로 구한 기준 가격을 왼쪽에 둔다.", "오른쪽은 부모 초과분으로 구한 블롭 하나의 명목 가격이다."] },
            { expression: String.raw`2+\lfloor18\times7/21\rfloor=8`, annotation: ["사용량에서 6개분만 더한다.", "자식의 초과분은 8개분이다."] },
          ]}
          terms={[
            { symbol: "E", name: "부모의 초과분", description: "가격 계산을 위해 부모 헤더에 남은 블롭 가스다." },
            { symbol: "U", name: "부모의 사용량", description: "부모 블록에서 실제로 쓴 블롭 가스다." },
            { symbol: "T", name: "목표", description: "자식 시각에 적용할 BPO2의 목표 14개분이다." },
            { symbol: "M", name: "한도", description: "자식 시각에 적용할 BPO2의 상한 21개분이다." },
          ]}
          assumptions={[
            "실제로는 2와 18, 14와 21에 각각 131,072를 곱해 블롭 가스 단위로 계산한다.",
            "부모의 실행 기본료는 1 Gwei, 초과분은 2개분이다. EIP-7918의 가격 조건이 참이다.",
          ]}
          interpretation="이전 규칙대로 합계에서 목표를 빼면 6개분이 나온다. 여기서는 가격 조건에 따라 8개분이 된다. 검증자가 같은 입력으로 두 결과를 임의로 고를 수는 없다."
        />
        <p>
          기준 가격이 명목 가격 이하라면 원래 식 <code>max(0, E+U−T)</code>를 쓴다. 다른 조건은 그대로 두고 부모 실행 기본료만 1 wei로 낮추면 기준 가격은 8,192 wei다. 블롭 하나의 명목 가격 131,072 wei보다 낮으므로 2+18−14=6개분이 나온다. 부모의 사용량만으로 어느 식을 쓸지 정할 수 없는 이유다.
        </p>
        <CodeLink codeKey="calc-excess-blob-gas" label="Geth v1.17.10 · 자식 시각에 맞는 설정과 가격 조건" open={sidebar.open} />
      </section>

      <section id="integer-fee" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">8개분과 61개분은 1 wei, 62개분은 2 wei다</h2>
        <FakeExponentialTermsViz />
        <p>
          자식의 초과분 8개분은 블롭 가스 1,048,576이다. 노드는 <code className="break-all">fake_exponential(1, 1_048_576, 11_684_671)</code>을 계산한다. 수학적으로는 <code>e^(excess/fraction)</code>에 가까운 곡선이다. 모든 노드가 같은 정수를 얻기 위해 곱하고 나누는 순서를 정해 둔다.
        </p>
        <ExplainedFormula
          question="같은 입력에서 어느 노드나 같은 정수 가격을 얻으려면 어떻게 계산할까?"
          idea="첫 항을 분모 d만큼 키워 놓고 앞 항에서 다음 항을 구한다. 정수로 나눌 때마다 나머지를 버린다."
          formula={String.raw`a_0=fd,\quad a_i=\left\lfloor\frac{a_{i-1}n}{d}\right\rfloor\div i,\quad P=\left\lfloor\frac{\sum_i a_i}{d}\right\rfloor`}
          mobileFormula={"\\begin{aligned}a_0&=fd\\\\a_i&=\\left\\lfloor\\dfrac{a_{i-1}n}{d\\,i}\\right\\rfloor\\\\P&=\\left\\lfloor\\dfrac{\\sum_i a_i}{d}\\right\\rfloor\\end{aligned}"}
          annotatedFormula={String.raw`P=\underbrace{\left\lfloor\frac{a_0+a_1+\cdots}{d}\right\rfloor}_{\text{각 항과 마지막 나눗셈을 모두 정수로 계산}}`}
          operations={[
            { expression: "a₀ = 1 × 11,684,671", annotation: ["최소 가격 1에 분모를 곱한다.", "이 값이 첫 항이다."] },
            { expression: "n = 8 × 131,072", annotation: ["자식의 초과분은 8개분이다.", "블롭 가스 단위로 바꾸면 1,048,576이다."] },
            { expression: "P = 1 wei / blob gas", annotation: ["다음 항이 0이 될 때까지 더한다.", "합을 분모로 나눈 몫은 아직 2에 이르지 못했다."] },
          ]}
          terms={[
            { symbol: "f", name: "최소 가격", description: "이 규칙에서는 블롭 가스 한 단위에 1 wei다." },
            { symbol: "n", name: "자식의 초과분", description: "블롭 가스로 1,048,576이다." },
            { symbol: "d", name: "가격 갱신 분모", description: "BPO2의 update fraction 값인 11,684,671이다." },
            { symbol: "P", name: "블롭 기본료", description: "자식 블록의 블롭 가스 한 단위에 매긴 정수 가격이다." },
          ]}
          assumptions={["입력은 음수가 아닌 정수이고 분모는 양수다.", "중간 나눗셈을 실수 연산으로 합치지 않는다. 마지막에만 반올림해도 결과가 달라질 수 있다."]}
          interpretation="자식의 기본료는 블롭 가스 한 단위에 1 wei다. 블롭 하나에 131,072 wei를 낸다. 초과분은 8개분으로 늘었지만 정수 가격은 그대로다."
        />
        <BlobFeeCurveChart />
        <p>
          Geth와 같은 순서로 직접 정수 계산을 반복했다. BPO2에서 초과분을 블롭 한 개분씩 늘리면 0~61개분은 블롭 가스당 1 wei, 62개분부터 2 wei, 98개분부터 3 wei다. 앞으로 분모가 달라지면 경계도 다시 계산해야 한다.
        </p>
        <CodeLink codeKey="calc-blob-fee" label="Geth v1.17.10 · fakeExponential의 정수 항과 종료 조건" open={sidebar.open} />
      </section>

      <section id="schedule" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">자식 블록의 시각에 맞춰 목표와 한도를 고른다</h2>
        <ShortExplainer spec={RULE} />
        <p>
          EIP-4844 문서의 목표 3과 한도 6은 칸쿤에서 블롭을 도입할 당시의 값이다. 자식 블록을 만드는 시점에 어떤 규칙이 적용되는지 확인하고 그때의 설정을 고른다.
        </p>
        <div className="not-prose overflow-x-auto border-y border-border py-4">
          <table className="w-full min-w-[42rem] text-left text-sm leading-6">
            <thead><tr className="border-b border-border text-xs text-muted-foreground"><th className="px-3 py-2">설정</th><th className="px-3 py-2">목표</th><th className="px-3 py-2">한도</th><th className="px-3 py-2">갱신 분모</th><th className="px-3 py-2">이 글에서의 역할</th></tr></thead>
            <tbody>
              {[
                ["Cancun", "3", "6", "3,338,477", "EIP-4844 도입"],
                ["Prague", "6", "9", "5,007,716", "펙트라 이후의 설정"],
                ["BPO1", "10", "15", "8,346,193", "블롭 계수만 바꾼 첫 증가"],
                ["BPO2", "14", "21", "11,684,671", "이 예에서 고정한 메인넷 설정"],
              ].map((row) => (
                <tr key={row[0]} className="border-b border-border/70 last:border-b-0">
                  {row.map((cell, index) => <td key={cell} className={`px-3 py-2 ${index === 0 ? "font-bold text-primary" : ""}`}>{cell}</td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          푸사카(Fusaka)의 실행 계층 규칙인 오사카(Osaka)에서 EIP-7918의 가격 조건을 적용하기 시작했다. 이후 BPO1과 BPO2에서 블롭의 목표와 한도, 가격 갱신 분모를 올렸다. 계산 방법과 계산에 쓰는 숫자가 서로 다른 문서에 있어 따로 확인한다.
        </p>
      </section>

      <section id="source" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">Geth가 초과분을 계산하고 받은 헤더를 검증하는 순서</h2>
        <ShortExplainer spec={GO} />
        <p>
          보존한 코드는 go-ethereum v1.17.10의 커밋 <code className="break-all">1df30b18d9ed35ee9d28ffd4648442c2204554ad</code>에 있는 <code className="break-all">consensus/misc/eip4844/eip4844.go</code>다. 원문을 작성할 때 이 버전 태그에서 파일을 다시 내려받아 이전에 확인한 커밋의 파일과 바이트 단위로 대조했다. SHA-256 값도 같았다.
        </p>
        <div className="not-prose grid gap-px bg-border p-px text-sm leading-6 sm:grid-cols-3">
          {[
            ["1 · CalcExcessBlobGas", "자식 시각으로 설정을 정한 뒤 부모의 초과분 E와 사용량 U를 읽는다."],
            ["2 · CalcBlobFee", "자식 헤더의 초과분과 같은 시각의 가격 갱신 분모를 써서 기본료를 구한다."],
            ["3 · VerifyEIP4844Header", "사용량이 한도 이내이고 131,072의 배수인지 본다. 초과분도 다시 계산해 헤더에 적힌 값과 맞춰 본다."],
          ].map(([title, description]) => <div key={title} className="bg-background p-4"><strong className="block text-primary">{title}</strong><span className="mt-2 block text-muted-foreground">{description}</span></div>)}
        </div>
        <CodeLink codeKey="verify-header" label="Geth v1.17.10 · 자식의 블롭 사용량과 초과분 재계산" open={sidebar.open} />
        <p>
          여기서 실행한 것은 보존한 함수와 같은 정수 계산이다. Geth 노드 전체를 동기화하거나 메인넷의 실제 블록을 재현한 결과로 볼 수는 없다. 현재 수요나 가격도 측정하지 않았다. 실제 수요는 <Link className="ml-1 underline underline-offset-4" to="/cs/blockchain/robinhood-chain-blob-demand#source">블롭 수요를 측정한 글</Link>에서 대상 블록을 정해 따로 다룬다.
        </p>
      </section>

      <section id="failure-boundaries" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">계산할 때 단위와 시점, 요금의 범위를 구분한다</h2>
        <ShortExplainer spec={CHECK} />
        <TermBreakdown
          title="헤더와 요금 계산에서 확인할 다섯 가지"
          items={[
            { term: "규칙을 고르는 시각", description: "부모의 시각을 쓰면 전환 직후에 이전 목표와 한도, 분모가 적용될 수 있다.", boundary: "계산할 자식 블록의 시각을 쓴다." },
            { term: "개수와 가스", description: "2와 18, 14 가운데 일부만 131,072배 하면 단위가 다른 값끼리 더하게 된다.", boundary: "실제 함수에는 모두 블롭 가스 단위의 정수를 넣는다." },
            { term: "EIP-7918의 가격 조건", description: "이 조건을 빼면 자식의 초과분으로 8개분 대신 6개분을 적게 된다.", boundary: "검증자가 다시 계산한 결과와 다르면 헤더를 거절한다." },
            { term: "정수 연산", description: "실수 지수함수로 바꾸면 중간 나눗셈과 정수 범위 초과 처리에 따라 노드마다 값이 달라질 수 있다.", boundary: "정해진 순서를 지키고 중간 곱을 담을 만큼 큰 정수형을 쓴다." },
            { term: "기본료와 고객 요금", description: "블롭 수수료만으로 롤업의 증명, 압축, 실행과 운영 비용을 계산할 수 없다.", boundary: "실행 가스와 블롭 가스는 따로 센다. 실제 고객 요금은 서비스에서 정한다." },
          ]}
        />
        <p>
          거래의 <code className="break-all">max_fee_per_blob_gas</code>가 자식의 블롭 기본료보다 낮으면 그 블록에 거래를 넣을 수 없다. 포함된 거래의 블롭 요금은 실행 전에 차감하고 소각한다. 실행이 실패해도 이 요금을 돌려주지 않는다. 서비스에서 고객의 크레딧을 환급할지는 별도 정책에 달려 있다.
        </p>
        <ReviewPrompts questions={[
          "부모의 E=2, U=18, BPO2의 목표가 14일 때 가격 조건이 참이면 왜 자식 초과분이 8개분이 될까?",
          "자식의 초과분이 8개분으로 늘었는데 기본료는 왜 여전히 블롭 가스당 1 wei일까?",
          "자식 블록이 실제로 쓴 블롭 가스는 언제 기본료 계산에 들어갈까?",
        ]} />
      </section>

      <section id="paper-eip4844-fee" className="scroll-mt-20 space-y-5">
        <h2 className="break-keep text-2xl font-bold">수수료 규칙과 BPO2 설정, 정수 계산을 따로 확인한다</h2>
        <ShortExplainer spec={SOURCE} />
        <CitationBlock citeKey={1} source="EIP-4844 · Blob transaction과 별도 fee market" href="https://eips.ethereum.org/EIPS/eip-4844">
          블롭 가스 131,072 단위와 헤더의 <code>blob_gas_used</code>, <code>excess_blob_gas</code>, 정수 계산인 <code>fake_exponential</code>, 요금을 빼고 소각하는 규칙을 확인했다. 목표 3과 한도 6은 칸쿤 도입 당시의 값이다.
        </CitationBlock>
        <CitationBlock citeKey={2} source="EIP-7918 · Blob base fee bounded by execution cost" href="https://eips.ethereum.org/EIPS/eip-7918">
          실행 기본료로 구한 기준 가격이 블롭의 명목 가격보다 클 때 적용하는 초과분 갱신식을 확인했다. 이 예만으로 실제 블록에서 이 조건이 성립했는지는 알 수 없다.
        </CitationBlock>
        <CitationBlock citeKey={3} source="EIP-8135 · BPO2 mainnet parameters" href="https://eips.ethereum.org/EIPS/eip-8135">
          BPO2가 적용된 시각 1767747671과 목표 14, 한도 21, 가격 갱신 분모 11,684,671을 확인했다. 이후 설정에서도 같은 값이 유지된다고 단정할 수 없다.
        </CitationBlock>
        <CitationBlock type="code" citeKey={4} source="go-ethereum v1.17.10 · 1df30b18 · eip4844.go" href="https://github.com/ethereum/go-ethereum/blob/v1.17.10/consensus/misc/eip4844/eip4844.go">
          <p>자식 시각의 설정 선택과 EIP-7918 조건에 따른 두 계산, 정수 가격 함수와 헤더 검증을 확인했다.</p>
          <p>v1.17.10과 BPO2 설정에서 2·18·14·21개분과 1 Gwei를 넣었다.</p>
          <p>같은 정수 계산을 반복해 8개분의 기본료가 1이고 62개분부터 2, 98개분부터 3으로 오르는 것을 확인했다.</p>
          <p>전체 노드 동기화, 메인넷 블록 재실행, 현재 수요와 가격 측정은 진행하지 않았다.</p>
        </CitationBlock>
      </section>

      <RethEip4844MapReturn current="eip4844-blob-fee" />

      <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={{ "go-ethereum": eip4844BlobFeeTree }} projectMetas={PROJECT_META} />
    </article>
  );
}
