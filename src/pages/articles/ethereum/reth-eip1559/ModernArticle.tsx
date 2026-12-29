import ShortExplainer from "@/components/viz/ShortExplainer";
import { TX, FLOW, SOURCE, REVIEW } from "./viz/sectionHeads.shorts";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import RethEip1559Locator, {
  RethEip1559MapReturn,
} from "./RethEip1559Locator";
import { rethEip1559V281Tree } from "./fileTree";
import {
  RETH_EIP1559_PROJECT_META,
  rethEip1559CodeRefs,
} from "./modernCodeRefs";
import RethEip1559FlowViz from "./viz/RethEip1559FlowViz";
import BaseFeeChangeRangeViz from "./viz/BaseFeeChangeRangeViz";

export default function ModernArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-3xl font-bold">지난 블록의 사용량이 Alice의 수수료에 어떻게 반영될까?</h2>
        <RethEip1559FlowViz />
        <p className="text-lg leading-8">
          Alice가 가스 한 단위에 최대 40 gwei를 내겠다고 했다. 실제로 쓴 가스가 25,000이면 상한을 그대로 곱할까? 이 거래에서 내는 돈은 587,500 gwei다. 지난 블록의 가스 사용량과 Alice가 정한 팁 상한을 보면 그 차이를 설명할 수 있다.
        </p>
        <RethEip1559Locator current="reth-eip1559" />
        <p className="leading-7">지난 블록을 부모 블록이라고 한다. 가스 한도는 30,000,000, 사용량은 18,000,000, 가스당 기본 수수료는 20 gwei라고 하자. Alice가 정한 팁 상한은 가스당 3 gwei다. 모두 계산을 따라가기 위한 예시다. 현재 네트워크 수치나 Reth 기본값과는 다를 수 있다.</p>
        <p className="leading-7">EIP-1559는 두 단계로 수수료를 정한다. 먼저 부모 블록 헤더와 체인 규칙으로 다음 블록의 기본 수수료를 정한다. 거래가 대기열에 몇 건 쌓였는지, Alice가 얼마까지 내겠다고 했는지는 이 공식에 직접 들어가지 않는다.</p>
        <p>그다음 각 거래의 상한과 기본 수수료로 실제 팁을 정한다. 기본 수수료와 팁을 합쳐 실제 가스 사용량을 곱하면 보낸 사람이 내는 실행 수수료가 나온다.</p>
      </section>

      <section id="base-fee" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">목표보다 20% 많이 쓰면 기본 수수료가 2.5% 오른다</h2>
        <BaseFeeChangeRangeViz />
        <ExplainedFormula
          question="가스 한도 30M, 사용량 18M, 기본 수수료 20 gwei인 부모 블록 다음에는 얼마가 될까?"
          idea="M은 백만을 뜻한다. 부모 블록의 가스 한도를 탄력 계수로 나누면 목표 사용량이 나온다. 이더리움 메인넷 예시에서는 목표를 초과한 비율을 8로 나눈다. 가격은 가스당 정수 wei로 계산한다."
          formula={String.raw`\begin{aligned}T&=L_p/E=15{,}000{,}000\\[2pt]\Delta&=\max\!\bigl(\lfloor\frac{B_p(U_p-T)}{T D}\rfloor,1\ \mathrm{wei}\bigr)\\&=0.5\ \mathrm{gwei}\\[2pt]B_n&=B_p+\Delta=20.5\ \mathrm{gwei}\end{aligned}`}
          mobileFormula={"\\begin{aligned}T&=L_p/E=15M\\\\ d&=\\left\\lfloor\\dfrac{B_p(U_p-T)}{T D}\\right\\rfloor\\\\\\Delta&=\\max(d,1\\ \\mathrm{wei})\\\\&=0.5\\ \\mathrm{gwei}\\\\B_n&=B_p+\\Delta\\\\&=20.5\\ \\mathrm{gwei}\\end{aligned}"}
          annotatedFormula={String.raw`\begin{aligned}T&=\underbrace{L_p/E}_{\text{30M ÷ 2}}=15M\\[2pt]\Delta&=\max\!\bigl(\lfloor\underbrace{\frac{B_p(U_p-T)}{T D}}_{\text{20 gwei × 3M ÷ 15M ÷ 8}}\rfloor,1\ \mathrm{wei}\bigr)\\&=0.5\ \mathrm{gwei}\\[2pt]B_n&=\underbrace{B_p+\Delta}_{\text{다음 헤더의 값}}=20.5\ \mathrm{gwei}\end{aligned}`}
          operations={[
            {
              expression: String.raw`L_p/E`,
              annotation: [
                "가스 한도 30M을 탄력 계수 2로 나눈다.",
                "목표 사용량은 15M이다.",
              ],
            },
            {
              expression: String.raw`(U_p-T)/T`,
              annotation: [
                "18M에서 15M을 빼면 3M이다.",
                "목표보다 20% 많이 썼다.",
              ],
            },
            {
              expression: String.raw`B_p(U_p-T)/(TD)`,
              annotation: [
                "20%를 8로 나누면 2.5%다.",
                "20 gwei의 2.5%는 0.5 gwei다.",
              ],
            },
          ]}
          terms={[
            { symbol: "L_p", name: "가스 한도", description: "부모 블록 헤더에 적힌 가스 한도다." },
            { symbol: "U_p", name: "가스 사용량", description: "부모 블록에서 실제로 쓴 양이다." },
            { symbol: "E", name: "탄력 계수", description: "가스 한도를 이 값으로 나누면 목표 사용량이 나온다." },
            { symbol: "D", name: "변화율의 분모", description: "목표에서 벗어난 비율을 이 값으로 나눠 가격 변화 폭을 정한다." },
            { symbol: "B_p,B_n", name: "두 블록의 기본 수수료", description: "각각 부모 블록과 다음 블록의 가스당 가격이다. 단위는 wei/gas다." },
          ]}
          assumptions={[
            "메인넷 예시의 탄력 계수 2와 분모 8을 쓴다.",
            "런던(London) 전환 이후 부모 블록이 목표를 넘겨 쓴 경우다.",
            "정수 wei로 계산하며 중간 곱을 담을 수 있을 만큼 넓은 정수형을 쓴다.",
          ]}
          interpretation="사용량이 목표를 20% 넘었으므로 기본 수수료가 2.5% 오른다. 목표와 같으면 유지하고 부족하면 감소 규칙을 적용한다. 올릴 때 소수점 아래를 버린 값이 0이면 최소 1 wei를 더한다."
        />
        <div className="not-prose overflow-x-auto border-y border-border">
          <table className="w-full min-w-[46rem] border-collapse text-left text-xs leading-5">
            <thead>
              <tr className="text-muted-foreground">
                <th className="px-3 py-3">부모 블록 사용량</th>
                <th className="px-3 py-3">분기</th>
                <th className="px-3 py-3">정수 규칙</th>
                <th className="px-3 py-3">다음 기본 수수료</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Uₚ > T", "증가", "계산값과 1 wei 중 큰 값", "Bₚ + Δ"],
                ["Uₚ = T", "유지", "추가 연산 없음", "Bₚ"],
                ["Uₚ < T", "감소", "Δ = ⌊Bₚ(T − Uₚ)/(T·D)⌋. 최소 1 wei 규칙은 없다. 뺀 값이 0보다 작으면 0으로 둔다.", "Bₚ − Δ"],
              ].map((row) => (
                <tr key={row[0]} className="border-t border-border">
                  {row.map((cell) => (
                    <td key={cell} className="px-3 py-3">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          메인넷 예시에서 사용량이 한도인 2T에 이르면 비율로는 12.5% 오른다. 가스를 전혀 쓰지 않으면 12.5% 내린다. 기본 수수료가 작을 때는 정수로 버리는 부분과 올릴 때만 더하는 최소 1 wei가 결과를 바꾼다.
          </p>
          <p>다른 체인은 탄력 계수와 분모에 2와 8 대신 다른 값을 쓸 수 있다. 계산할 체인의 <code>ChainSpec</code>에서 두 값을 확인한다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() =>
              sidebar.open(
                "base-fee-calculation",
                rethEip1559CodeRefs["base-fee-calculation"],
              )
            }
          />
          <span className="text-xs text-muted-foreground">
            alloy-eips v2.5.0에서 증가·유지·감소 규칙 확인
          </span>
        </div>
      </section>

      <section id="transaction-fee" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Alice가 낸 587,500 gwei는 어디로 갈까?</h2>
        <ShortExplainer spec={TX} />
        <ExplainedFormula
          question="Alice의 가스 사용량은 25,000이다. 얼마를 소각하고 수수료 수령 주소에는 얼마를 보낼까?"
          idea="가스당 가격 상한에서 기본 수수료를 뺀다. 남은 한도와 팁 상한 중 작은 값이 실제 팁이다."
          formula={String.raw`\begin{aligned}P_e&=\min(P_m,F_m-B)=3\ \mathrm{gwei/gas}\\C_b&=BU=512{,}500\ \mathrm{gwei}\\C_t&=P_eU=75{,}000\ \mathrm{gwei}\\C&=C_b+C_t=587{,}500\ \mathrm{gwei}\end{aligned}`}
          mobileFormula={"\\begin{aligned}P_e&=\\min(P_m,F_m-B)\\\\&=3\\ \\mathrm{gwei/gas}\\\\C_b&=BU=512{,}500\\\\C_t&=P_eU=75{,}000\\\\C&=C_b+C_t\\\\&=587{,}500\\ \\mathrm{gwei}\\end{aligned}"}
          annotatedFormula={String.raw`\begin{aligned}P_e&=\underbrace{\min(P_m,F_m-B)}_{\text{min(3, 40−20.5)}}=3\\C_b&=\underbrace{BU}_{\text{기본 수수료 소각}}=512{,}500\\C_t&=\underbrace{P_eU}_{\text{수령액}}=75{,}000\\C&=\underbrace{C_b+C_t}_{\text{Alice의 실행 수수료}}=587{,}500\ \mathrm{gwei}\end{aligned}`}
          operations={[
            { expression: String.raw`F_m-B`, annotation: ["40−20.5=19.5 gwei/gas", "기본 수수료를 내고 남은 가스당 한도다."] },
            { expression: String.raw`\min(P_m,F_m-B)`, annotation: ["팁 상한 3과 남은 한도 19.5를 비교한다.", "실제 팁은 가스당 3 gwei다."] },
            { expression: String.raw`U(B+P_e)`, annotation: ["실제로 쓴 가스 25,000을 곱한다.", "총 0.0005875 ETH다."] },
          ]}
          terms={[
            { symbol: "F_m", name: "가격 상한", description: "보낸 사람이 가스 한 단위에 낼 수 있는 최대 금액이다." },
            { symbol: "P_m", name: "팁 상한", description: "보낸 사람이 정한 가스당 팁의 최댓값이다." },
            { symbol: "P_e", name: "실제 팁", description: "블록에 지정한 수령 주소로 돌아가는 가스당 금액이다." },
            { symbol: "U", name: "가스 사용량", description: "거래 영수증으로 확인하는 실제 사용량이다." },
          ]}
          assumptions={[
            "가격 상한 40 gwei가 이 블록의 기본 수수료 20.5 gwei 이상이다.",
            "실행에 든 가스만 따진다. 블롭 수수료와 거래로 보낸 금액은 제외한다.",
            "팁은 후보 거래의 순서를 정할 때 고려하는 값이다. 팁을 내도 블록에 들어간다는 보장은 없다.",
          ]}
          interpretation="가격 상한은 40 gwei지만 실제 가격은 가스당 23.5 gwei다. Alice는 사용량 25,000을 곱한 587,500 gwei를 낸다. 기본 수수료에 해당하는 512,500 gwei는 소각한다. 나머지 75,000 gwei는 수수료 수령 주소의 몫이다."
        />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["Fₘ < B", "현재 블록에서는 실행할 수 없다.", "팁을 음수로 계산하지 않는다."],
            ["Fₘ = B", "실제 팁이 0이다.", "기본 수수료만 낸다."],
            ["Fₘ > B", "min(Pₘ, Fₘ−B)", "가격과 팁의 상한을 모두 지킨다."],
          ].map(([title, body, note]) => (
            <div key={title} className="bg-background p-4">
              <strong className="font-mono text-sm text-primary">{title}</strong>
              <p className="mt-2 text-xs leading-5">{body}</p>
              <p className="mt-2 text-[10px] leading-4 text-muted-foreground">{note}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() =>
              sidebar.open("effective-tip", rethEip1559CodeRefs["effective-tip"])
            }
          />
          <span className="text-xs text-muted-foreground">
            alloy-consensus v2.5.0에서 가격 조건과 실제 팁 확인
          </span>
        </div>
      </section>

      <section id="implementation" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">Reth가 계산 조건을 정하고 Alloy가 정수로 계산한다</h2>
        <ShortExplainer spec={FLOW} />
        <div className="not-prose grid gap-px bg-border p-px text-sm leading-6 lg:grid-cols-5">
          {[
            ["ChainSpec", "블록 시각과 포크에 따라 탄력 계수와 분모를 고른다."],
            ["Alloy EIPs", "부모 블록 헤더로 다음 기본 수수료를 계산한다."],
            ["Payload", "다음 블록을 실행할 가상 머신 환경에 기본 수수료를 넣는다."],
            ["Consensus", "받은 헤더의 기본 수수료를 직접 계산한 값과 대조한다."],
            ["TxPool", "다음 블록의 가격 조건에 맞춰 대기 중인 거래를 다시 나눈다."],
          ].map(([title, body], index) => (
            <div key={title} className="bg-background p-4">
              <span className="font-mono text-[9px] font-black text-primary">
                {String(index + 1).padStart(2, "0")}
              </span>
              <strong className="mt-2 block text-sm">{title}</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">{body}</p>
            </div>
          ))}
        </div>
        <p>
          Reth v2.8.1의 <code>EthChainSpec</code>은 다음 블록 시각에 적용할 계수를 고른다. 그 값과 부모 블록 헤더를 바탕으로 Alloy 함수가 정수 계산을 맡는다. Reth의 <code>Cargo.lock</code>은 <code>alloy-eips</code>와 <code>alloy-consensus</code> 모두 v2.5.0으로 고정한다. 같은 계산을 재현하려면 두 프로젝트의 버전을 함께 기록한다.
        </p>
        <p>
          최종 기준은 체인이 채택한 블록의 헤더다. 블록 작성자는 후보를 만들고 검증자는 받은 헤더가 맞는지 판정한다. 거래 대기열은 각 노드가 관리한다. 같은 함수를 호출해도 세 곳에서 관리하는 상태는 서로 다르다.
          </p>
          <p>블록 작성자는 다음 블록에 지정한 시각을, 검증자는 받은 헤더에 적힌 시각을 쓴다. 대기열을 갱신하는 코드에서는 새로 채택한 끝 블록의 시각을 쓴다. 이 차이로 선택한 계수가 달라지면 후보에 넣은 가격과 검증자가 기대한 가격, 대기열에서 거래를 고른 기준이 서로 어긋날 수 있다.
        </p>
        <div className="not-prose flex flex-wrap items-center gap-2">
          <CodeViewButton
            onClick={() => sidebar.open("chain-params", rethEip1559CodeRefs["chain-params"])}
          />
          <span className="text-xs text-muted-foreground">Reth가 Alloy에 계수를 넘기는 곳</span>
          <CodeViewButton
            onClick={() =>
              sidebar.open("header-validation", rethEip1559CodeRefs["header-validation"])
            }
          />
          <span className="text-xs text-muted-foreground">런던 전환과 헤더 검증</span>
          <CodeViewButton
            onClick={() =>
              sidebar.open("shared-consumers", rethEip1559CodeRefs["shared-consumers"])
            }
          />
          <span className="text-xs text-muted-foreground">블록 작성자와 거래 대기열이 기본 수수료를 쓰는 곳</span>
        </div>
      </section>

      <section id="evidence" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">EIP-1559의 규칙을 Reth와 Alloy 코드에서 확인한다</h2>
        <ShortExplainer spec={SOURCE} />
        <div id="paper-eip1559-spec" className="scroll-mt-24">
          <CitationBlock
            source="EIP-1559 · Ethereum fee market change"
            citeKey={1}
            href="https://eips.ethereum.org/EIPS/eip-1559"
          >
            <p>EIP-1559는 다음 헤더의 기본 수수료와 유형 2 거래의 상한, 소각과 팁의 배분을 규정한다.</p>
            <p>Reth의 모듈 구조나 거래 대기열의 순서, 지갑의 수수료 추정 방식과 다른 체인의 계수는 이 문서로 정할 수 없다.</p>
          </CitationBlock>
        </div>
        <div id="paper-reth-eip1559-source" className="scroll-mt-24 space-y-5">
          <CitationBlock
            source="Reth v2.8.1 · d763342fa185"
            citeKey={2}
            type="code"
            href="https://github.com/paradigmxyz/reth/releases/tag/v2.8.1"
          >
            <p>Reth v2.8.1에서 체인별 계수를 정하는 함수와 헤더 검증 코드를 확인했다.</p>
            <p>개발 중인 main 브랜치나 다른 버전은 소스 경로와 의존하는 라이브러리 버전이 다를 수 있다.</p>
          </CitationBlock>
          <CitationBlock
            source="Alloy v2.5.0 · EIP-1559 helpers and Transaction trait"
            citeKey={3}
            type="code"
            href="https://github.com/alloy-rs/alloy/tree/v2.5.0/crates/eips/src/eip1559"
          >
            <p>Reth v2.8.1이 고정한 Alloy에서 기본 수수료의 정수 계산과 실제 팁을 구하는 조건을 확인했다.</p>
            <p>공식 코드를 읽는 것만으로 특정 환경의 성능이나 변경 후의 안전성을 보장할 수는 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="review" className="not-prose border-y border-border py-5" aria-labelledby="reth-eip1559-review">
        <h2 id="reth-eip1559-review" className="mt-2 text-xl font-bold">지난 블록의 사용량부터 Alice의 수수료까지 네 질문으로 짚어 본다</h2>
        <ShortExplainer spec={REVIEW} />
        <ol className="mt-4 grid gap-px bg-border p-px text-sm leading-6 md:grid-cols-4">
          {[
            ["01 · 목표", "가스 한도가 30M일 때 목표가 15M인 이유는 무엇일까?"],
            ["02 · 가격", "가스를 18M 쓰면 왜 기본 수수료가 20.5 gwei가 될까?"],
            ["03 · 팁", "가격 상한 40, 팁 상한 3, 기본 수수료 20.5일 때 왜 팁이 3일까?"],
            ["04 · 역할", "ChainSpec과 Alloy, 헤더 검증자는 각각 무엇을 맡을까?"],
          ].map(([title, body]) => (
            <li key={title} className="bg-background p-4">
              <strong className="block text-xs text-primary">{title}</strong>
              <span className="mt-2 block">{body}</span>
            </li>
          ))}
        </ol>
      </section>

      <RethEip1559MapReturn current="reth-eip1559" />
      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={rethEip1559CodeRefs}
        fileTrees={{ reth: rethEip1559V281Tree }}
        projectMetas={RETH_EIP1559_PROJECT_META}
      />
    </article>
  );
}
