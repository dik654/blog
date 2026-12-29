import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_3, SECTION_5, SECTION_6 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import DefiDexLocator, { DefiDexMapReturn } from "../DefiDexLocator";
import { uniswapV4Tree } from "./fileTrees";
import { officialUniswapV4CodeRefs } from "./officialCodeRefs";
import HookFlagBitsViz from "./viz/HookFlagBitsViz";
import UniswapV4FlowViz from "./viz/UniswapV4FlowViz";

const COMMIT = "e50237c43811bd9b526eff40f26772152a42daba";
const SOURCE = `https://github.com/Uniswap/v4-core/tree/${COMMIT}`;

export default function ModernUniswapV4Article() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">토큰별로 기록한 −100과 +98을 어떻게 0으로 만들까?</h2>
        <UniswapV4FlowViz />
        <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">공식 v4.0.0 테스트에서 입력량을 정해 두고 교환한 예를 살펴보자. 교환을 연결하는 라우터(Router)의 장부에 두 값이 생긴다. 음수는 낼 양으로 token0 100개이고 양수는 받을 양으로 token1 98개다. 토큰을 어떻게 옮겨야 두 값이 모두 0이 되고 거래가 끝날까?</p>
        <DefiDexLocator
          currentSlug="uniswap-v4"
          region="단일 관리 계약과 훅, 콜백 정산"
          question="라우터가 token0 100개를 내고 token1 98개를 받으면 장부가 어떻게 바뀔까?"
        />

        <p className="text-lg leading-8">V4도 V3처럼 가격 구간과 현재 교환에 쓰이는 유동성을 계산한다. 달라진 점은 <strong>관리 계약 <code>PoolManager</code> 하나에 여러 풀의 상태를 둔다</strong>는 것이다. 풀에서 계산할 때마다 바로 송금할 필요 없이 라우터별 임시 장부에 기록했다가 마지막에 정산할 수 있다.</p>
        <p>앞서 <Link to="/cs/blockchain/uniswap-v3#overview" className="font-bold text-primary hover:underline">Uniswap V3</Link>에서 가격이 눈금 경계를 넘을 때 교환량이 어떻게 바뀌는지 살펴봤다. 이제 어떤 풀의 상태를 고르는지, 확장 기능을 맡은 계약인 훅(hook)을 언제 부르는지, 계산 결과를 실제 전송으로 어떻게 옮기는지 따라가 보자.</p>
        <ContentBoundary article="uniswap-v4" />
      </section>

      <section id="singleton-pool-key" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">하나의 계약에서 풀마다 가격과 유동성을 따로 기록한다</h2>
        <ShortExplainer spec={SECTION_2} />
        <p>관리 계약은 하나지만 풀의 상태는 <code>PoolId</code>로 구별한다. 두 통화 <code>currency0</code>과 <code>currency1</code>, 수수료 <code>fee</code>, 눈금 간격 <code>tickSpacing</code>, 훅 주소 <code>hooks</code>가 PoolKey를 이룬다. 이 다섯 값을 함께 해시한 값이 PoolId다. 토큰 쌍이 같아도 수수료나 훅 주소가 다르면 다른 풀이다.</p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["계약 주소", "PoolManager 하나", "모든 풀 작업의 공통 진입점"],
            ["풀 구분", "PoolId마다 별도", "가격과 눈금, 유동성을 따로 기록"],
            ["호출 자료", "PoolKey를 매번 전달", "값이 틀리면 다른 풀을 가리킴"],
          ].map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4 [overflow-wrap:anywhere]">
              <span className="text-xs font-bold text-primary">{label}</span>
              <strong className="mt-2 block break-keep text-sm">{value}</strong>
              <p className="mt-2 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="PoolKey에서 PoolId 만들기" onClick={() => sidebar.open("v4-pool-key", officialUniswapV4CodeRefs["v4-pool-key"])} />
        </div>
        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground">호출자가 매번 PoolKey를 정확히 전달해야 한다. 관리 계약은 이 값을 원본 그대로 저장하지 않는다. 훅 주소를 바꾸면 PoolId도 달라져 다른 풀을 가리킨다.</aside>
      </section>

      <section id="unlock-callback" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">라우터가 콜백을 마치면 관리 계약이 남은 차액을 검사한다</h2>
        <ShortExplainer spec={SECTION_3} />
        <p>잠긴 상태에서 관리 계약의 <code>swap</code>을 바로 호출하면 실패한다. 먼저 라우터가 <code>unlock(data)</code>을 부른다. 관리 계약은 잠금을 풀고 같은 라우터의 <code>unlockCallback(data)</code>을 호출한다. 이 콜백 안에서 라우터는 교환과 정산, 인출을 이어 갈 수 있다.</p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">
          {[
            ["1", "Router", "unlock(data)"],
            ["2", "PoolManager", "잠금 풀기"],
            ["3", "라우터 콜백", "swap·settle·take"],
            ["4", "PoolManager", "남은 차액 수 확인"],
            ["5", "거래 결과", "성공 또는 전체 취소"],
          ].map(([order, owner, action]) => (
            <div key={order} className="relative min-w-0 bg-background p-4 [overflow-wrap:anywhere]">
              <span className="font-mono text-xs font-black text-primary">{order}</span>
              <strong className="mt-2 block break-keep text-xs leading-5">{owner}</strong>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{action}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="Unlock의 마지막 검사" onClick={() => sidebar.open("v4-unlock", officialUniswapV4CodeRefs["v4-unlock"])} />
          <CodeViewButton label="공식 테스트 라우터의 콜백" onClick={() => sidebar.open("v4-router-settlement", officialUniswapV4CodeRefs["v4-router-settlement"])} />
        </div>
        <p>라우터가 작업 순서를 정해도 차액을 남길 수는 없다. 관리 계약은 호출자와 통화별로 차액을 임시 기록한다. 콜백이 끝날 때 차액이 남은 항목 수가 0이 아니면 <code>CurrencyNotSettled</code> 오류로 이번 거래 전체가 취소된다.</p>
      </section>

      <section id="hook-permission-boundary" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">훅 주소에서 알 수 있는 호출 시점과 권한</h2>
        <HookFlagBitsViz />
        <p>훅 주소의 하위 14비트에는 초기화, 유동성 변경, 교환, 기부 전후에 어떤 콜백을 부를지 표시한다. 별도의 권한 표시가 있으면 훅이 교환이나 유동성 변경에서 생긴 차액을 조정해 돌려줄 수도 있다.</p><p>관리 계약은 이 표시들의 조합과 콜백이 반환하는 함수 식별자(selector)를 검사한다. 훅의 가격 정책과 접근 권한, 업그레이드가 사용자에게 안전한지는 별도의 문제다.</p>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["핵심 계약이 확인", "주소의 권한 표시와 콜백 조합", "함수가 올바른 식별자를 반환하는지"],
            ["훅이 결정", "수수료·접근 정책·추가 회계", "허용한 콜백 안에서 처리할 작업"],
            ["통합자가 확인", "코드 해시와 권한, 업그레이드", "사용자 신원과 불리한 차액 가능성"],
          ].map(([owner, subject, detail]) => (
            <div key={owner} className="min-w-0 bg-background p-4 [overflow-wrap:anywhere]">
              <span className="text-xs font-bold text-primary">{owner}</span>
              <strong className="mt-2 block break-keep text-xs leading-5">{subject}</strong>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="훅 주소의 14개 권한 표시" onClick={() => sidebar.open("v4-hook-flags", officialUniswapV4CodeRefs["v4-hook-flags"])} />
          <CodeViewButton label="교환과 훅 호출 순서" onClick={() => sidebar.open("v4-swap-account", officialUniswapV4CodeRefs["v4-swap-account"])} />
        </div>
        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground">지갑 권한을 검사하는 Permissioned Pools도 훅을 활용한 예다. V4 핵심 계약이 모든 풀의 사용자 신원을 확인해 주지는 않는다. 어떤 주소를 최종 사용자로 볼지, 모든 라우터에서 동일한 권한을 검사하는지, 권한이 바뀐 뒤 LP의 포지션을 어떻게 처리할지는 응용 계약이 맡는다.</aside>
      </section>

      <section id="flash-accounting-settlement" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">낼 양과 받을 양을 실제로 옮겨 차액을 없앤다</h2>
        <ShortExplainer spec={SECTION_5} />
        <p>공식 예시에서 <code>zeroForOne=true</code>, <code>amountSpecified=-100</code>은 token0 100개를 입력으로 고정한다는 뜻이다. 교환 결과는 <code>amount0=-100</code>, <code>amount1=+98</code>이다. 이 부호는 라우터가 주고받을 양을 나타낸다. 라우터는 token0 100개를 내고 token1 98개를 받을 수 있다.</p>
        <ExplainedFormula
          question="라우터의 두 통화 차액은 어떻게 0이 될까?"
          idea="낼 양에 입금한 수량을 더하고 받을 양에서 인출한 수량을 뺀다. 콜백이 끝날 때 각 통화의 차액이 0이어야 한다."
          formula={String.raw`\Delta_0=-100+100=0,\qquad \Delta_1=+98-98=0`}
            mobileFormula={String.raw`\begin{aligned}\Delta_0&=-100+100=0,\\\Delta_1&=+98-98=0\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\Delta_0&=\underbrace{-100}_{\text{낼 수량}}+\underbrace{100}_{\text{입금 확인}}=0,\\\Delta_1&=\underbrace{+98}_{\text{받을 수량}}-\underbrace{98}_{\text{인출}}=0\end{aligned}`}
          operations={[
            { expression: String.raw`\Delta_0=-100`, annotation: ["라우터는 관리 계약에 token0 100개를 내야 한다."] },
            { expression: String.raw`-100+100=0`, annotation: ["sync 뒤 실제 잔액이 100개 늘었는지 settle에서 확인한다."] },
            { expression: String.raw`\Delta_1=+98`, annotation: ["라우터는 token1 98개를 꺼낼 권리가 있다."] },
            { expression: String.raw`+98-98=0`, annotation: ["take로 받을 수량을 줄이고 사용자에게 token1을 보낸다."] },
          ]}
          terms={[
            { symbol: String.raw`\Delta_0`, name: "라우터의 token0 차액", description: "음수면 관리 계약에 지급할 수량이다." },
            { symbol: String.raw`\Delta_1`, name: "라우터의 token1 차액", description: "양수면 관리 계약에서 꺼낼 수량이다." },
            { symbol: "NonzeroDeltaCount", name: "미정산 통화 수", description: "차액이 0이 됐거나 0에서 다른 값으로 바뀔 때만 증감하는 임시 집계값이다." },
          ]}
          assumptions={["공식 v4.0.0 테스트에서 초기화한 풀과 유동성 1e18, 수수료 설정 3000, 가격 한도를 쓴다.", "훅이 교환 차액을 추가로 바꾸지 않는 예다.", "ERC-20 입금은 sync 이후 관리 계약의 실제 잔액 증가분으로 확인한다."]}
          interpretation="교환 직후에는 차액이 남은 통화가 둘이다. token0을 정산하면 하나가 남고 token1을 인출하면 0이 된다. 입금이 부족하거나 한 단계를 빼면 콜백에서 처리한 다른 작업도 함께 취소된다."
        />
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="Sync·settle·take의 장부 변화" onClick={() => sidebar.open("v4-settle-take", officialUniswapV4CodeRefs["v4-settle-take"])} />
          <CodeViewButton label="교환 결과를 라우터에 기록" onClick={() => sidebar.open("v4-swap-account", officialUniswapV4CodeRefs["v4-swap-account"])} />
        </div>
        <p>한 콜백에서 여러 작업을 하면 통화별로 주고받을 양을 상계한 뒤 남은 금액만 정산할 수 있다. 중간 전송을 줄이는 이 방식을 플래시 회계(flash accounting)라고 한다. 이 글의 교환 한 건으로 확인한 범위는 상계 구조까지다. 여러 풀을 거치는 경로에서 줄어드는 가스 비용과 특정 훅이 제시하는 가격은 따로 측정해야 한다.</p>
      </section>

      <section id="failure-source" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">미정산액이 남으면 가격과 전송이 모두 원래대로 돌아간다</h2>
        <ShortExplainer spec={SECTION_6} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["잠긴 상태에서 swap", "ManagerLocked", "잠금을 푼 뒤의 콜백 전에 거절"],
            ["중첩 unlock", "AlreadyUnlocked", "이미 열려 있어 거절"],
            ["token0 99개만 입금", "delta0=-1", "CurrencyNotSettled로 전체 취소"],
            ["token1 인출 생략", "delta1=+98", "풀의 가격과 지급 내역 복원"],
          ].map(([cause, result, effect]) => (
            <div key={cause} className="min-w-0 bg-background p-4 [overflow-wrap:anywhere]">
              <strong className="break-keep text-xs leading-5">{cause}</strong>
              <p className="mt-2 text-xs font-bold leading-5 text-destructive">{result}</p>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{effect}</p>
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-muted-foreground">여기서는 거래가 실패할 때의 동작을 살펴봤다. 배포한 라우터의 이전 버전 복구와 훅 감사, 가스 비용 기준, 메인넷 주소 교체와 장애 대응 절차는 운영 환경에 따라 달라진다.</p>

        <div id="paper-uniswap-v4-core" className="scroll-mt-24">
          <CitationBlock type="code" citeKey={1} source="Uniswap/v4-core · v4.0.0 · commit e50237c" href={SOURCE}>
            <p>한 계약에서 여러 풀의 작업과 훅의 결과를 처리할 때 마지막에 토큰 지급 의무가 모두 이행돼야 한다.</p>
            <p>PoolManager, PoolKey와 PoolId, 잠금을 푼 뒤의 콜백, 임시 차액, 훅 권한을 처리하는 코드를 제공한다.</p>
            <p>경량 태그 <code>v4.0.0</code>이 직접 가리키는 커밋 <code>{COMMIT.slice(0, 12)}</code>을 기준으로 삼았다.</p>
            <p>임의의 라우터와 훅의 안전성, 현재 배포 주소와 유동성 공급자(LP)의 수익, 특정 경로의 가스 절감을 보장하지 않는다.</p>
          </CitationBlock>
        </div>

        <div id="paper-uniswap-v4-hooks" className="scroll-mt-24">
          <CitationBlock type="code" citeKey={2} source="Uniswap/v4-core · Hooks.sol · commit e50237c" href={`https://github.com/Uniswap/v4-core/blob/${COMMIT}/src/libraries/Hooks.sol`}>
            <p>어느 단계에서 콜백을 부를지, 차액을 돌려줄 권한이 있는지를 풀을 구별하는 값에 포함해야 한다.</p>
            <p>하위 14비트 표시와 권한 및 주소 검사, 콜백의 응답 검사를 구현한다.</p>
            <p>핵심 계약이 어떤 훅 함수를 언제 부르고 어떤 응답을 거절하는지 확인할 수 있다.</p>
            <p>훅의 경제 정책이나 접근 제어, 업그레이드, 가격 정보 제공 방식의 안전성까지 보장하지 않는다.</p>
          </CitationBlock>
        </div>

        <div id="paper-uniswap-v4-whitepaper" className="scroll-mt-24">
          <CitationBlock type="paper" citeKey={3} source="Adams et al. · Uniswap v4 Core whitepaper" href="https://app.uniswap.org/whitepaper-v4.pdf">
            <p>자동화된 시장 조성자(AMM)를 확장하고 여러 작업을 묶을 때 반복 배포와 중간 전송 비용을 줄이는 문제를 다룬다.</p>
            <p>단일 관리 계약과 훅, 플래시 회계와 맞춤형 회계의 설계를 제시한다.</p>
            <p>V4의 구조를 선택한 이유와 회계 모형을 이해하는 근거다.</p>
            <p>모든 훅과 경로가 저렴하고 안전하거나 유리한 가격을 제공한다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>

        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground"><strong>[O] 원문 대조 범위</strong>는 GitHub의 <code>v4.0.0</code> 태그와 커밋 <code>e50237c</code>의 일치 여부 및 공식 테스트의 기대값이다. <code className="[overflow-wrap:anywhere]">PoolManagerTest.test_swap_succeedsIfInitialized</code>에서 기대하는 이벤트는 amount0 −100, amount1 +98, fee 3000이다. 당시 환경에 <code>forge</code>가 없어 공식 테스트를 다시 실행하지 못했다. 이 값은 [M] 실측 결과가 아니다.</aside>
      </section>

      <DefiDexMapReturn
        currentSlug="uniswap-v4"
        closure="Uniswap V4에서는 관리 계약 하나에 여러 풀을 두고 PoolKey로 각 풀의 상태를 구별한다. 라우터가 잠금을 푼 뒤 콜백 안에서 교환하면 호출자별로 낼 양과 받을 양이 통화별 장부에 남는다. settle과 take로 모두 0이 돼야 가격 변화와 토큰 이동이 함께 확정된다. 훅 주소의 표시는 확장 기능을 부를 지점을 정할 뿐 훅의 안전성까지 보장하지는 않는다."
      />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={officialUniswapV4CodeRefs}
        fileTrees={{ "uniswap-v4": uniswapV4Tree }}
        projectMetas={{
          "uniswap-v4": {
            id: "uniswap-v4",
            label: "Uniswap v4-core · v4.0.0 · e50237c",
            badgeClass: "border-pink-500 bg-pink-500/10 text-pink-700",
          },
        }}
      />
    </article>
  );
}
