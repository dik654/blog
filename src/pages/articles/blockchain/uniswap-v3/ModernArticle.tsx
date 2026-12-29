import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_3, SECTION_5, SECTION_6 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import DefiDexLocator, { DefiDexMapReturn } from "../DefiDexLocator";
import { officialUniswapV3CodeRefs } from "./officialCodeRefs";
import { uniswapV3Tree } from "./fileTrees";
import { PriceEncodingViz, UniswapV3LifecycleViz } from "./viz/UniswapV3LifecycleViz";
import TokenCompositionViz from "./viz/TokenCompositionViz";
import FeeInsideViz from "./viz/FeeInsideViz";

const TAG_OBJECT = "ef64f51d0f0dca5346c903484f3e6a771dd69d59";
const COMMIT = "e3589b192d0be27e100cd0daaf6c97204fdb1899";
const SOURCE = `https://github.com/Uniswap/v3-core/tree/${COMMIT}/contracts`;
const TAG = "https://github.com/Uniswap/v3-core/releases/tag/v1.0.0";

export default function ModernUniswapV3Article() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">가격이 경계를 넘으면 누가 수수료를 받을까?</h2>
        <UniswapV3LifecycleViz />
        <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">Alice는 제곱근 가격 1부터 3까지 유동성 60을 공급하고 Bob은 2.5부터 3.5까지 40을 공급한다. 현재 제곱근 가격이 2일 때 한 사람이 token1을 40개 넣어 교환하면 두 사람에게 수수료가 얼마나 돌아갈까?</p>
        <DefiDexLocator
          currentSlug="uniswap-v3"
          region="가격 구간·활성 유동성·구간별 수수료·단계별 교환"
          question="token1 40개가 두 구간을 지날 때 어느 유동성을 쓰고 누구에게 수수료가 돌아갈까?"
        />

        <p className="text-lg leading-8"><strong>Uniswap V3에서는 현재 가격을 포함하는 구간의 유동성만 교환에 쓰인다.</strong> 출발점 2에서는 Alice의 60만 쓴다. 2.5를 지나면 Bob의 40이 더해져 100을 쓸 수 있다.</p>
        <p>앞서 <Link to="/cs/blockchain/uniswap-v2#overview" className="font-bold text-primary hover:underline">Uniswap V2</Link>에서는 두 잔액의 곱을 일정하게 유지하는 곡선을 봤다. V3의 유동성 공급자(LP)는 자산을 맡길 가격 구간을 고른다. 구간 안에서만 이 곡선을 쓰면 계약이 기록하는 가격과 수수료는 어떻게 바뀔까?</p>
      </section>

      <section id="tick-math" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">현재 가격과 구간의 양 끝에서 보유량을 구한다</h2>
        <PriceEncodingViz />
        <p>가격 <strong>P</strong>는 token0 한 단위를 몇 단위의 token1과 교환하는지를 나타낸다. 핵심 계약은 가격이 어느 눈금 사이에 있는지 정수 번호 <strong>tick</strong>으로 찾는다. 수량 계산에는 가격의 제곱근을 2<sup>96</sup>배 한 정수 <strong>sqrtPriceX96</strong>을 쓴다.</p><p>유동성을 공급한 구간과 몫을 합쳐 포지션이라고 부른다. 포지션 양 끝의 눈금 번호는 정해 둔 간격(tick spacing)의 배수여야 한다. 교환 중 현재 가격을 나타내는 눈금은 그 사이에도 놓일 수 있다.</p>
        <ExplainedFormula
          question="가격과 저장한 제곱근 가격은 어떻게 이어질까?"
          idea="비율이 일정한 가격 눈금을 정수로 나타내고 제곱근 가격을 Q64.96 정수로 저장하면 EVM에서 같은 계산을 재현할 수 있다."
          formula={String.raw`P(i)=1.0001^i,\qquad \texttt{sqrtPriceX96}=\left\lfloor\sqrt P\,2^{96}\right\rfloor`}
            mobileFormula={String.raw`\begin{aligned}P(i)&=1.0001^i,\\ \texttt{sqrtPriceX96}&=\lfloor\sqrt P\,2^{96}\rfloor\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}P(i)&=\underbrace{1.0001^i}_{\text{정수 가격 눈금}},\\\texttt{sqrtPriceX96}&=\Bigl\lfloor\underbrace{\sqrt P}_{\text{가격의 제곱근}}\,\underbrace{2^{96}}_{\text{Q64.96 배율}}\Bigr\rfloor\end{aligned}`}
          operations={[
            { expression: String.raw`1.0001^0=1`, annotation: ["눈금 0은 토큰의 최소 단위로 계산한 가격 P=1을 가리킨다."] },
            { expression: String.raw`\sqrt 1\times2^{96}=2^{96}`, annotation: ["P=1일 때 저장하는 sqrtPriceX96은 정확히 2⁹⁶이다."] },
            { expression: String.raw`i\approx\log_{1.0001}(4)\approx13864`, annotation: ["설명용 √P=2는 P=4다. 가장 가까운 눈금은 약 13,864이며 실제 경계에는 정수 반올림과 눈금 간격을 적용한다."] },
          ]}
          terms={[
            { symbol: "P", name: "토큰 최소 단위의 가격", description: "token1/token0 방향의 가격이다. 화면에 표시할 때 토큰의 소수 자릿수를 보정하기 전의 값이다." },
            { symbol: "i", name: "가격 눈금", description: "밑이 1.0001인 거듭제곱의 정수 지수로 나타낸 가격 눈금이다." },
            { symbol: "2^{96}", name: "Q64.96 배율", description: "제곱근 가격에서 소수 부분 96비트를 정수 안에 보존하기 위한 배율이다." },
          ]}
          assumptions={["token0과 token1의 순서와 원래 소수 자릿수, 가격 방향을 먼저 고정한다.", "본문의 1·2·2.5·3.5는 연속값 예시다. 실제 경계는 눈금 간격의 배수여야 한다.", "식에서는 설명을 위해 내림한다. 실제 TickMath.getSqrtRatioAtTick은 눈금에서 경곗값을 구할 때 마지막 나눗셈에서 올림해 역변환 결과를 맞춘다."]}
          interpretation="눈금, sqrtPriceX96과 화면의 가격은 같은 가격을 나타내는 방법이다. 서로 변환할 때는 토큰 순서와 반올림 규칙을 확인해야 한다."
        />

        <TokenCompositionViz />

        <ExplainedFormula
          question="현재 √P=2일 때 Alice의 구간에는 token0과 token1이 얼마나 있을까?"
          idea="구간 안에서 token0의 양은 현재 값과 오른쪽 경계의 역수 차이로 구한다. token1의 양은 왼쪽 경계에서 지금까지 이동한 제곱근 가격의 차이로 계산한다."
          formula={String.raw`x=L\frac{\sqrt{p_b}-\sqrt P}{\sqrt P\sqrt{p_b}},\qquad y=L(\sqrt P-\sqrt{p_a})`}
            mobileFormula={String.raw`\begin{aligned}x&=L\frac{\sqrt{p_b}-\sqrt P}{\sqrt P\sqrt{p_b}},\\ y&=L(\sqrt P-\sqrt{p_a})\end{aligned}`}
          annotatedFormula={String.raw`x=\underbrace{60\frac{3-2}{2\times3}}_{\text{token0 10}},\qquad y=\underbrace{60(2-1)}_{\text{token1 60}}`}
          operations={[
            { expression: String.raw`60\times(3-2)/(2\times3)=10`, annotation: ["오른쪽 경계 √pᵦ=3에 가까워질수록 token0은 0으로 줄어든다."] },
            { expression: String.raw`60\times(2-1)=60`, annotation: ["왼쪽 경계 √pₐ=1에서 멀어지는 만큼 token1이 늘어난다."] },
            { expression: String.raw`P\le p_a:\ (x,y)=(40,0)`, annotation: ["구간보다 왼쪽이면 전부 token0이다. 오른쪽이면 (0,120)이 된다."] },
          ]}
          terms={[
            { symbol: "L", name: "유동성", description: "포지션이 자기 구간 안에서 제공하는 유동성이다." },
            { symbol: "p_a,p_b", name: "가격 구간의 양 끝", description: "포지션의 시작 가격과 끝 가격이다." },
            { symbol: "x,y", name: "토큰 수량", description: "현재 가격에서 포지션이 보유한 token0과 token1의 수량이다." },
          ]}
          assumptions={["구간 안에서 pₐ<P<pᵦ일 때 쓰는 식이다.", "실제 발행과 소각은 지급 방향에 따라 정수 반올림 규칙을 달리한다."]}
          interpretation="지금 Alice는 두 토큰을 함께 보유한다. 가격이 구간 밖으로 나가면 한쪽 토큰만 남는다. 이때 포지션은 교환과 새 수수료 배분에서 빠진다."
        />
        <ContentBoundary article="uniswap-v3" />
      </section>

      <section id="swap-algorithm" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">한 구간을 지나고 남은 입력으로 다음 구간을 계산한다</h2>
        <ShortExplainer spec={SECTION_3} />
        <p>입력량 40에서 수수료 0.3%를 한 번에 빼고 끝까지 같은 유동성을 쓰면 경계에서 일어나는 변화를 놓친다. 계약은 유동성이 바뀌는 다음 눈금과 사용자가 정한 가격 한도 중 먼저 닿는 곳까지 계산한다. 경계를 통과했다면 유동성을 바꿔 남은 입력으로 계산을 이어 간다.</p>
        <ExplainedFormula
          question="두 구간의 입력과 출력은 어떻게 이어질까?"
          idea="token1을 넣어 가격이 오른쪽으로 갈 때 순입력은 유동성 L에 제곱근 가격의 차이를 곱한 값이다. token0 출력은 역수의 차이에 L을 곱해 구한다."
          formula={String.raw`\Delta y=L(\sqrt P_1-\sqrt P_0),\qquad \Delta x=L\left(\frac1{\sqrt P_0}-\frac1{\sqrt P_1}\right)`}
            mobileFormula={String.raw`\begin{aligned}\Delta y&=L(\sqrt P_1-\sqrt P_0),\\ \Delta x&=L\left(\frac1{\sqrt P_0}-\frac1{\sqrt P_1}\right)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\Delta y_1&=\underbrace{60(2.5-2)}_{30},\\ \Delta x_1&=\underbrace{60(1/2-1/2.5)}_{6},\\ \sqrt P_2&=\underbrace{2.5+9.88/100}_{2.5988}\end{aligned}`}
          operations={[
            { expression: String.raw`30/(1-0.003)\approx30.0903`, annotation: ["첫 경계까지 순입력 30이 필요하다. 수수료를 포함한 총입력은 약 30.0903이다."] },
            { expression: String.raw`40-30.0903\approx9.9097`, annotation: ["경계를 지나고 남아 다음 구간에서 쓸 총입력이다."] },
            { expression: String.raw`9.9097\times0.997\approx9.88`, annotation: ["두 번째 구간에서 가격을 움직이는 데 쓰인 순입력이다."] },
            { expression: String.raw`6+100(1/2.5-1/2.5988)\approx7.5207`, annotation: ["두 구간의 token0 출력을 연속값으로 계산해 더한 설명용 수량이다."] },
          ]}
          terms={[
            { symbol: String.raw`\Delta y`, name: "token1 순입력", description: "수수료를 빼고 가격을 움직이는 데 쓴 token1이다." },
            { symbol: String.raw`\Delta x`, name: "token0 출력", description: "이 구간에서 풀이 내주는 token0이다." },
            { symbol: String.raw`\sqrt P_0,\sqrt P_1`, name: "구간별 가격", description: "한 단계가 시작할 때와 목표 지점의 제곱근 가격이다." },
          ]}
          assumptions={["순서를 설명하기 위한 연속값이다. 실제 Q64.96 정수 반올림 결과와 같다고 가정하지 않는다.", "프로토콜 수수료가 0이고 LP 수수료율은 0.3%라고 가정한다.", "첫 경계를 오른쪽으로 넘을 때 Bob의 liquidityNet +40을 더한다."]}
          interpretation="첫 구간은 L=60, 다음 구간은 L=100이다. 총입력이 40이고 수수료가 0.12여도 어느 구간에서 수수료가 생겼는지에 따라 Alice와 Bob의 몫이 다르다."
        />
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="Pool의 반복문" onClick={() => sidebar.open("v3-swap-loop", officialUniswapV3CodeRefs["v3-swap-loop"])} />
          <CodeViewButton label="한 단계의 가격과 수수료 계산" onClick={() => sidebar.open("v3-compute-step", officialUniswapV3CodeRefs["v3-compute-step"])} />
        </div>
        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground"><code>while</code>은 남은 입력과 가격 한도를 함께 확인한다. 반복할 때마다 비트맵에서 다음 경계를 찾고 <code>computeSwapStep</code>으로 목표 가격에 닿는지 입력이 먼저 바닥나는지 판정한다. 전체 경로의 유동성을 평균 내면 경계에서 달라지는 값을 놓친다.</aside>
      </section>

      <section id="position-nft" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">새로 참여한 사람은 경계를 넘은 뒤의 수수료를 나눠 받는다</h2>
        <FeeInsideViz />
        <p>유동성이 시작하거나 끝나는 눈금을 <strong>initialized tick</strong>이라고 부른다. 이 눈금을 오른쪽으로 지날 때 더하거나 뺄 양을 <strong>liquidityNet</strong>에 저장한다. 경계 바깥에 쌓인 수수료를 구별할 때 쓰는 값이 <strong>feeGrowthOutside</strong>다.</p>

        <p>첫 구간에서 수수료 약 0.0903이 생길 때 참여한 사람은 유동성 60을 제공한 Alice뿐이다. 경계 뒤에서 생긴 약 0.0297은 Alice의 60과 Bob의 40에 따라 60 대 40으로 나눈다. 연속값으로 계산하면 Alice가 약 0.1081, Bob이 약 0.0119를 받는다.</p>
        <ExplainedFormula
          question="한 포지션에 쌓인 수수료만 어떻게 구할까?"
          idea="풀에서 유동성 한 단위에 쌓인 값 중 구간 아래와 위의 몫을 뺀다. 남은 값에서 마지막 기록 이후 늘어난 부분에만 포지션의 유동성을 곱한다."
          formula={String.raw`f_{inside}=f_{global}-f_{below}-f_{above},\qquad fee=L\,(f_{inside}-f_{last})/2^{128}`}
          mobileFormula={String.raw`\begin{aligned}
f_{inside}&=f_{global}-f_{below}\\
&\quad -f_{above},\\[3pt]
fee&=\frac{L(f_{inside}-f_{last})}{2^{128}}
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}f_{inside}&=\underbrace{f_{global}}_{\text{풀 전체}}-\underbrace{(f_{below}+f_{above})}_{\text{구간 밖}},\\fee&=\underbrace{L}_{\text{포지션의 유동성}}\underbrace{(f_{inside}-f_{last})}_{\text{마지막 갱신 이후}}/\underbrace{2^{128}}_{\text{Q128 해제}}\end{aligned}`}
          operations={[
            { expression: String.raw`f_{global}-f_{below}-f_{above}`, annotation: ["현재 눈금 위치에 따라 위와 아래 경계 밖의 몫을 빼고 구간 안에서 늘어난 몫만 남긴다."] },
            { expression: String.raw`L(f_{inside}-f_{last})/2^{128}`, annotation: ["이전 기록 이후의 증가분에 포지션의 유동성을 곱해 받을 수량(tokensOwed)을 구한다."] },
            { expression: String.raw`0.0903+0.0297\times0.6\approx0.1081`, annotation: ["이 예에서 Alice는 첫 구간 수수료 전부와 둘째 구간 수수료의 60%를 받는다."] },
          ]}
          terms={[
            { symbol: String.raw`f_{global}`, name: "풀 전체의 수수료 누적값", description: "입력 토큰별로 유동성 한 단위당 풀 전체에 쌓인 Q128 값이다." },
            { symbol: String.raw`f_{below},f_{above}`, name: "구간 밖 누적분", description: "현재 눈금에 따라 구분한 구간 아래와 위의 누적분이다." },
            { symbol: String.raw`f_{last}`, name: "포지션의 직전 기록", description: "포지션을 마지막으로 갱신했을 때 구간 안에 쌓여 있던 값이다." },
          ]}
          assumptions={["같은 입력 토큰의 누적값을 비교한다.", "uint256의 모듈러 뺄셈과 눈금을 넘을 때 바깥쪽 누적값을 전환하는 규칙은 버전을 고정한 핵심 계약을 따른다."]}
          interpretation="교환할 때마다 풀 전체와 눈금 경계의 누적값이 바뀐다. 포지션을 갱신할 때 두 기록의 차이로 받을 수량(tokensOwed)을 늘린다. NFT를 보유해도 교환 때마다 자동으로 토큰이 전송되지는 않는다."
        />
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="경계 통과와 바깥쪽 누적값 전환" onClick={() => sidebar.open("v3-tick-cross", officialUniswapV3CodeRefs["v3-tick-cross"])} />
          <CodeViewButton label="포지션에 쌓인 수수료" onClick={() => sidebar.open("v3-position-update", officialUniswapV3CodeRefs["v3-position-update"])} />
        </div>
      </section>

      <section id="uniswap-v3-release-gate" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">대금이 모자라면 새 가격과 전송 내역도 되돌린다</h2>
        <ShortExplainer spec={SECTION_5} />
        <p>풀은 수신자에게 token0을 약 7.5207개 먼저 보내고 호출자의 콜백을 실행한다. 호출자는 같은 거래 안에서 약속한 token1 40개를 풀에 보내야 한다. 콜백 뒤 실제 잔액이 계산한 만큼 늘지 않으면 <code>IIA</code> 오류가 난다. 이 호출에서 바꾼 가격과 눈금, 수수료 누적값과 출력 전송이 모두 취소된다.</p>
        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="콜백에서 대금 확인" onClick={() => sidebar.open("v3-callback-settlement", officialUniswapV3CodeRefs["v3-callback-settlement"])} />
        </div>
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["입력 0", "교환 시작", "AS로 취소", "상태 변화 없음"],
            ["가격 한도 방향 오류", "초기 검사", "SPL로 취소", "반복문 진입 전"],
            ["콜백 재진입", "잠금 상태", "LOK로 취소", "중첩 교환 차단"],
            ["콜백 미납", "잔액 검사", "IIA로 취소", "출력·가격도 복원"],
          ].map(([cause, stage, result, state]) => (
            <div key={cause} className="min-w-0 bg-background p-4">
              <strong className="break-keep text-xs">{cause}</strong>
              <p className="mt-2 text-xs leading-5 text-muted-foreground">지점 · {stage}</p>
              <p className="mt-1 text-xs leading-5 text-primary">{result}</p>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{state}</p>
            </div>
          ))}
        </div>
        <p className="text-sm leading-6 text-muted-foreground">여기까지는 계약이 어떤 조건에서 실패하는지 살펴봤다. 특정 배포의 가스 비용과 수익률, 운영 목표(SLO), 버전 교체 절차는 이 사례로 정할 수 없다.</p>
      </section>

      <section id="paper-uniswap-v3-whitepaper" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">백서의 설계와 코드로 검증한 범위를 구분한다</h2>
        <ShortExplainer spec={SECTION_6} />
        <CitationBlock type="paper" citeKey={1} source="Adams et al. · Uniswap v3 Core whitepaper" href="https://uniswap.org/whitepaper-v3.pdf">
          <p>백서는 LP가 원하는 가격 구간에 자산을 집중할 때 포지션별 수수료와 가격 정보(오라클)를 어떻게 기록할지 다룬다.</p>
          <p>가상 잔액으로 이동한 곡선과 가격 눈금, 유동성에 따른 자산 수량, 구간 안의 수수료 누적 방식을 제시한다.</p>
          <p>앞에서 본 구간별 수식과 회계 구조를 이해하는 근거다.</p>
          <p>구간을 좁히면 언제나 순수익이 높아지거나 단순 보유 대비 손실이 사라진다는 뜻은 아니다.</p>
        </CitationBlock>

        <div id="paper-uniswap-v3-core-source" className="scroll-mt-24">
          <CitationBlock type="code" citeKey={2} source="Uniswap/v3-core · v1.0.0 · commit e3589b1" href={SOURCE}>
            <p>코드는 구간과 눈금, 제곱근 가격, 수수료 누적과 콜백 정산을 EVM 정수 연산으로 처리한다.</p>
            <p>Pool, SwapMath, Tick, Position에서 진행 방향에 따른 반올림과 상태 변화를 확인할 수 있다.</p>
            <p>주석 태그 객체 <code>{TAG_OBJECT.slice(0, 12)}</code>가 가리키는 실제 커밋 <code>{COMMIT.slice(0, 12)}</code>을 기준으로 삼았다.</p>
            <p>주변 계약의 NFT와 Router, 현재 배포 주소와 프로토콜 수수료, 토큰별 소수 자릿수와 대상 환경의 성능은 이 근거만으로 정할 수 없다.</p>
          </CitationBlock>
        </div>
        <p className="text-sm leading-6 text-muted-foreground">이전 글은 태그 객체를 커밋이라고 적었다. GitHub에서 주석 태그가 가리키는 소스 커밋을 찾아 기준을 고쳤다. <a href={TAG} className="font-bold text-primary hover:underline">v1.0.0 태그 보기</a></p>
        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground"><strong>[M] 기존 검증 기록</strong>에서 사용한 환경은 macOS arm64와 Node 24.13.0이다. 커밋 <code>e3589b1</code>의 Solidity 0.7.6 계약 62개를 컴파일했다. 공식 <code>SwapMath.spec.ts</code>, <code>Tick.spec.ts</code>, <code>UniswapV3Pool.swaps.spec.ts</code>의 테스트 283개가 모두 통과했다.<br />테스트는 29.22초가 걸렸고 최대 RSS는 1,112,539,136바이트, 스왑 사용량은 0이었다. 2021년 TypeChain 선언과 현재 TypeScript 실행기의 호환 문제로 타입 검사만 건너뛰었다. 본문의 연속값 40→7.5207을 그대로 EVM에서 실행한 결과나 메인넷 성능 측정값은 아니다.</aside>
      </section>

      <DefiDexMapReturn
        currentSlug="uniswap-v3"
        closure="Uniswap V3에서는 여러 사람이 같은 풀에 서로 겹치는 가격 구간을 정한다. 다음 경계까지 같은 유동성으로 계산하고 나서 liquidityNet과 바깥쪽 수수료 누적값을 갱신한다. 남은 입력을 처리한 뒤 콜백에서 대금까지 확인해야 이 변화가 한 거래의 최종 상태로 남는다."
      />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={officialUniswapV3CodeRefs}
        fileTrees={{ "uniswap-v3": uniswapV3Tree }}
        projectMetas={{
          "uniswap-v3": {
            id: "uniswap-v3",
            label: "Uniswap v3-core · v1.0.0 · e3589b1",
            badgeClass: "border-pink-500 bg-pink-500/10 text-pink-700",
          },
        }}
      />
    </article>
  );
}
