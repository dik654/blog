import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_2, SECTION_3, SECTION_4, SECTION_6 } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import DefiDexLocator, { DefiDexMapReturn } from "../DefiDexLocator";
import { curveStableTree } from "./fileTrees";
import { officialCurveStableCodeRefs } from "./officialCodeRefs";
import DepegInventoryViz from "./viz/DepegInventoryViz";
import ModernCurveStableViz from "./viz/ModernCurveStableViz";

const COMMIT = "2abe778f40206a6c0fd108a0a53ad3266cbedeee";
const SOURCE = `https://github.com/curvefi/stableswap-ng/tree/${COMMIT}`;

export default function ModernCurveStableArticle() {
  const sidebar = useCodeSidebar();

  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-5 scroll-mt-20">
        <h2 className="mt-2 max-w-4xl break-keep text-3xl font-bold">두 자산의 잔액에서 실수령량까지 무엇이 바뀔까?</h2>
        <ModernCurveStableViz />
        <p className="mt-3 max-w-3xl break-keep text-base leading-7 text-muted-foreground">공식 StableSwap-NG 테스트에서 일반 토큰 두 종류가 각각 1,500,000개씩 들어 있는 풀을 살펴보자. 증폭 계수의 표시값 A=2000, 수수료율 0.01%일 때 token0 1,000개를 넣는다. 계약은 한 거래 안에서 잔액의 단위를 맞추고 정수 계산을 반복한 뒤 수수료를 뺀다. 최저 수령량 조건을 만족하면 토큰을 보낸다.</p>
        <DefiDexLocator
          currentSlug="curve-stable"
          region="잔액의 단위와 불변량, 실제 교환"
          question="두 잔액이 같은 풀에 token0을 1,000개 넣으면 token1을 약 999.899666개 받기까지 어떤 값이 바뀔까?"
        />

        <p className="text-lg leading-8">StableSwap은 비슷한 가치로 거래될 것으로 예상하는 자산을 교환할 때 균형점 근처에서 가격이 덜 변하도록 만든 곡선이다. <strong>교환 가격이 1에 가까워도 외부 가치가 1로 유지된다는 보장은 없다.</strong> 목표 가격에서 벗어나면 가치가 떨어진 자산이 풀에 더 많이 남아 손실이 생길 수 있다.</p>
        <p>앞서 <Link to="/cs/blockchain/uniswap-v4#overview" className="font-bold text-primary hover:underline">Uniswap V4</Link>에서 라우터가 주고받을 수량을 정산하는 과정을 봤다. 여기서는 <strong>Curve 풀 하나가 현재 잔액과 환산율, 증폭 계수 A로 출력 수량을 계산해 전송하는 과정</strong>에 집중한다.</p>
        <ContentBoundary article="curve-stable" />
      </section>

      <section id="official-fixture" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">공식 테스트에서 견적과 받은 양을 비교한다</h2>
        <ShortExplainer spec={SECTION_2} />
        <p>공식 테스트의 기본 풀에는 소수 자릿수가 18인 일반 토큰 두 종류가 1,500,000개씩 있다. Bob은 token0을 1,000개 보내기 전 <code>get_dy</code>로 예상 출력을 읽고 이어서 <code>exchange</code>를 실행한다. token1의 실제 증가분과 견적의 차이는 1 wei 이하여야 한다.</p><p>이 테스트는 견적을 min_dy라는 변수에 저장해 비교용으로 쓴다. 실제 교환 호출에 전달한 최저 수령량은 0이다. 토큰의 최소 단위는 여기서 1 wei로 부른다.</p>

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-4">
          {[
            ["풀의 잔액", "1,500,000 / 1,500,000", "두 일반 토큰의 잔액이 같은 상태"],
            ["증폭 계수", "A = 2,000", "테스트에서 사용자에게 보이는 값 · 아래 식의 A는 1,000"],
            ["교환 수수료", "0.01%", "분모가 1e10일 때 수수료 설정 1,000,000"],
            ["요청량", "token0 1,000", "Bob → 풀 → token1 수신자"],
          ].map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-4 [overflow-wrap:anywhere]">
              <span className="text-xs font-bold text-primary">{label}</span>
              <strong className="mt-2 block break-keep text-xs leading-5">{value}</strong>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="공식 풀과 교환의 시험 조건" onClick={() => sidebar.open("curve-fixture", officialCurveStableCodeRefs["curve-fixture"])} />
          <CodeViewButton label="실제 exchange 순서" onClick={() => sidebar.open("curve-exchange", officialCurveStableCodeRefs["curve-exchange"])} />
        </div>

        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground">잔액 1,500,000개와 A 2000, 수수료율 0.01%는 커밋을 고정한 테스트의 조건이다. 현재 메인넷의 모든 풀에 적용되는 설정이나 보편적인 권장값으로 볼 수 없다.</aside>
      </section>

      <section id="normalize-state" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">잔액을 같은 가치 단위로 바꿔 xp를 구한다</h2>
        <ShortExplainer spec={SECTION_3} />
        <p>token0 1개와 token1 1개를 최소 단위로 바꾸면 정수값이 다를 수 있다. 소수 자릿수가 토큰마다 다르고 이자가 쌓이는 토큰이나 ERC-4626 지분은 기초 자산으로 환산한 가치도 바뀐다. StableSwap-NG는 토큰별 환산율 <code>rate</code>로 잔액을 공통 배율 1e18의 <code>xp</code>로 바꾼다.</p>

        <ExplainedFormula
          question="최소 단위로 적은 잔액을 어떻게 xp로 바꿀까?"
          idea="토큰의 소수 자릿수와 오라클 값, ERC-4626 환산을 반영한 환산율을 잔액에 곱한 뒤 1e18로 나눈다."
          formula={String.raw`xp_i=\frac{rate_i\times balance_i}{10^{18}}`}
            mobileFormula={String.raw`xp_i=\frac{rate_i\times balance_i}{10^{18}}`}
          annotatedFormula={String.raw`\begin{aligned}\underbrace{xp_i}_{\text{공통 잔액}}=\frac{\underbrace{rate_i}_{\text{환산율}}\times\underbrace{balance_i}_{\text{원래 잔액}}}{\underbrace{10^{18}}_{\text{공통 배율}}}\end{aligned}`}
          operations={[
            { expression: String.raw`rate_i`, annotation: ["일반 토큰은 소수 자릿수에 따른 배율을 쓴다.", "오라클 연동 토큰과 ERC-4626 토큰은 현재 환산값까지 반영한다."] },
            { expression: String.raw`rate_i\times balance_i`, annotation: ["단위가 다른 잔액을 같은 가치 기준으로 바꾼다."] },
            { expression: String.raw`\div 10^{18}`, annotation: ["계약에서 쓰는 공통 배율로 되돌린다."] },
          ]}
          terms={[
            { symbol: String.raw`balance_i`, name: "최소 단위 잔액", description: "풀이 가진 i번째 토큰의 실제 잔액을 가장 작은 단위로 나타낸 값이다." },
            { symbol: String.raw`rate_i`, name: "환산율", description: "소수 자릿수를 맞추고 필요에 따라 오라클 값이나 지분 환산을 반영한 값이다." },
            { symbol: String.raw`xp_i`, name: "공통 단위 잔액", description: "StableSwap이 불변량을 구할 때 쓰는 공통 단위의 잔액이다." },
          ]}
          assumptions={["두 일반 토큰의 소수 자릿수는 18이고 rate는 1e18이다.", "오라클 연동 토큰이나 ERC-4626 토큰은 실행 중 외부 조회에 성공해야 한다.", "견적 시점과 교환 시점의 환산율과 잔액은 다를 수 있다."]}
          interpretation="이 예의 실질 환산 비율은 1이어서 화면 단위의 xp도 1,500,000과 1,500,000이다. 토큰 유형이 다르면 최소 단위 잔액이 같아도 xp가 달라진다."
        />

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="환산율과 xp를 구하는 코드" onClick={() => sidebar.open("curve-normalize", officialCurveStableCodeRefs["curve-normalize"])} />
          <CodeViewButton label="조정 기간의 현재 A" onClick={() => sidebar.open("curve-ramp-a", officialCurveStableCodeRefs["curve-ramp-a"])} />
        </div>

        <p>계약은 현재 환산율과 유동성 공급자(LP)에게 귀속되는 잔액을 읽는다. 그다음 입력 토큰을 받은 뒤 실제 수량을 같은 단위로 환산한다. 새 x에 더할 수량은 <code>_transfer_in</code>이 확인한 실제 입금량 <code>dx</code>다. 요청 수량인 1,000개와 같은지 여기서 알 수 있다.</p>
      </section>

      <section id="solve-output" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">기준값 D를 유지하는 새 잔액 y를 구하고 수수료를 뺀다</h2>
        <ShortExplainer spec={SECTION_4} />
        <p>계약은 기존 xp와 현재 A에서 교환의 기준이 되는 불변량 <code>D</code>를 구한다. 두 잔액이 같은 이 예에서 첫 추정값은 잔액 합계 3,000,000이다. 여기서 바로 수렴한다. 이미 token0 입금을 반영한 x=1,501,000을 고정하고 같은 D를 만족하도록 남겨 둘 token1 잔액 y를 반복해서 구한다.</p>

        <ExplainedFormula
          question="StableSwap은 합과 곱의 성질을 어떻게 D에 담을까?"
          idea="A를 곱한 합의 항이 균형 부근의 곡선을 평평하게 만든다. 곱이 분모에 있는 항은 한쪽 잔액이 거의 바닥날 때 가격 변화를 키운다."
          formula={String.raw`A n^n\sum_i x_i+D=A D n^n+\frac{D^{n+1}}{n^n\prod_i x_i}`}
            mobileFormula={String.raw`\begin{aligned}&A n^n\sum_i x_i+D\\&\quad=A D n^n+\frac{D^{n+1}}{n^n\prod_i x_i}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}&\underbrace{A n^n\sum_i x_i}_{\text{균형 근처의 합 성질}}+D\\&\quad=\underbrace{A D n^n}_{\text{합 기준}}+\underbrace{\frac{D^{n+1}}{n^n\prod_i x_i}}_{\text{불균형에서 커지는 항}}\end{aligned}`}
          operations={[
            { expression: String.raw`\sum_i x_i`, annotation: ["같은 단위로 맞춘 모든 잔액을 더한다."] },
            { expression: String.raw`A n^n`, annotation: ["균형 부근에서 합을 유지하는 성질을 키운다."] },
            { expression: String.raw`\prod_i x_i`, annotation: ["어느 한 잔액이 줄면 분수 항이 커져 고갈을 억제한다."] },
            { expression: String.raw`D`, annotation: ["교환 전의 잔액에서 구한 뒤 새 y를 찾을 때까지 고정한다."] },
          ]}
          terms={[
            { symbol: String.raw`x_i`, name: "공통 단위 잔액", description: "앞에서 환산율을 적용해 단위를 맞춘 잔액이다." },
            { symbol: "n", name: "자산 수", description: "풀에 들어 있는 자산 종류의 수다. 이 예에서는 2다." },
            { symbol: "A", name: "증폭 계수", description: "균형 부근의 곡선 모양을 정한다. 계약의 표시 단위에서 Ann = A·n을 식의 A n^n과 맞추면 표시값 A=2,000이 이 식의 A=1,000에 해당한다." },
            { symbol: "D", name: "불변량", description: "현재 xp와 A로 정해지는 풀의 불변량이다." },
          ]}
          assumptions={["모든 xp는 양수이고 공통 배율이 같다.", "D와 y는 계약과 같은 정수 나눗셈으로 각각 최대 255번 반복해 구한다.", "y를 구한 다음 반올림 오차에 대비해 1 wei를 빼고 수수료를 적용한다."]}
          interpretation="A가 커도 곱이 있는 항은 사라지지 않는다. 두 잔액이 균형에서 멀어질수록 한쪽이 쉽게 바닥나지 않게 하는 성질이 강해진다."
        />

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-5">
          {[
            ["D", "3,000,000", "잔액이 같아 1회 만에 수렴"],
            ["새 x", "1,501,000", "token0 1,000 반영"],
            ["계산한 y", "1,499,000.000333…", "8회 정수 반복"],
            ["수수료 전 dy", "999.999666833…", "이전 y − 새 y − 1 wei"],
            ["최종 dy", "999.899666866…", "수수료 0.01% 반영"],
          ].map(([label, value, detail]) => (
            <div key={label} className="min-w-0 bg-background p-3 [overflow-wrap:anywhere]">
              <span className="text-xs font-bold text-primary">{label}</span>
              <strong className="mt-2 block break-keep font-mono text-xs leading-5">{value}</strong>
              <p className="mt-1 break-keep text-xs leading-4 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>

        <div className="not-prose flex flex-wrap gap-2">
          <CodeViewButton label="D와 y의 정수 반복" onClick={() => sidebar.open("curve-invariant", officialCurveStableCodeRefs["curve-invariant"])} />
          <CodeViewButton label="1 wei와 수수료, 출력 단위" onClick={() => sidebar.open("curve-output", officialCurveStableCodeRefs["curve-output"])} />
        </div>

        <aside className="border-l-2 border-primary/60 pl-4 text-sm leading-6 text-muted-foreground"><strong>[O] 원문 대조</strong>에서는 코드 버전을 고정하고 위 입력으로 정수 식을 따로 계산했다. 공식 테스트는 <code>get_dy</code>와 실수령량의 차이가 1 wei 이하인지 검사한다. 이 환경에서 Titanoboa로 계약 테스트를 새로 실행하지 않았으므로 위 수치는 성능이나 배포 결과의 [M] 실측값이 아니다.</aside>
      </section>

      <section id="amplification-risk" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">외부 가치가 떨어지면 풀에 어떤 자산이 더 남을까?</h2>
        <DepegInventoryViz />
        <p>증폭 계수 A가 클수록 균형 근처에서 같은 양을 교환할 때 두 잔액의 합이 일정한 곡선에 가까워진다. 한 자산의 외부 가치가 1에서 0.8로 떨어진 뒤에도 풀 안의 교환 비율은 한동안 1 근처라고 가정하자. 값이 떨어진 자산이 들어오고 다른 자산이 나가면 LP가 보유한 자산 중 값이 떨어진 쪽의 비중이 커진다.</p>

        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-3">
          {[
            ["A가 바꾸는 값", "곡선 모양", "현재 잔액과 설정에 따른 가격 변화"],
            ["A가 보장하지 않는 값", "외부 상환 가치", "발행자와 브리지, 오라클, 상환 절차의 안전성"],
            ["LP가 보는 값", "보유 자산의 구성 변화", "잔액과 환산율, 외부 가격과 자산을 꺼낼 때의 유동성"],
          ].map(([scope, subject, detail]) => (
            <div key={scope} className="min-w-0 bg-background p-4 [overflow-wrap:anywhere]">
              <span className="text-xs font-bold text-primary">{scope}</span>
              <strong className="mt-2 block break-keep text-xs leading-5">{subject}</strong>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{detail}</p>
            </div>
          ))}
        </div>

        <p>A를 일정 기간에 걸쳐 바꾸고 있다면 견적을 볼 때와 실행할 때 <code>block.timestamp</code>가 다르기만 해도 A가 달라진다. 오라클이 제공한 환산율이나 ERC-4626의 기초 자산 환산값이 달라질 수도 있고 다른 거래가 잔액을 바꿀 수도 있다. <code>get_dy</code>는 현재 상태에서 계산한 견적이므로 나중에 받을 양을 보장하지 않는다.</p>
      </section>

      <section id="failure-source" className="space-y-5 scroll-mt-20">
        <h2 className="break-keep text-2xl font-bold">최저 수령량에 못 미치면 입금도 취소된다</h2>
        <ShortExplainer spec={SECTION_6} />
        <div className="not-prose grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["min_dy가 1 wei 큼", "출력 검사 실패", "입금과 상태 변화도 취소"],
            ["같은 토큰 번호", "i == j", "계산 전에 거절"],
            ["0개 입력", "dx == 0", "전송과 계산 전에 거절"],
            ["D·y 미수렴", "255회 안에 수렴 실패", "거래 취소와 부분 지급 없음"],
          ].map(([cause, result, effect]) => (
            <div key={cause} className="min-w-0 bg-background p-4 [overflow-wrap:anywhere]">
              <strong className="break-keep text-xs leading-5">{cause}</strong>
              <p className="mt-2 text-xs font-bold leading-5 text-destructive">{result}</p>
              <p className="mt-1 break-keep text-xs leading-5 text-muted-foreground">{effect}</p>
            </div>
          ))}
        </div>

        <p className="text-sm leading-6 text-muted-foreground">한 풀 안에서 거래가 실패할 때의 동작을 살펴봤다. 어떤 Curve 배포를 채택할지, 오라클 허용 목록과 A의 조정 권한은 누가 관리할지, 일부에 먼저 적용하거나 이전 버전으로 복구하는 절차를 어떻게 구성할지는 운영 환경에 따라 달라진다.</p>

        <div id="paper-curve-stableswap" className="scroll-mt-24">
          <CitationBlock type="paper" citeKey={1} source="Curve · StableSwap whitepaper" href="https://curve.fi/files/stableswap-paper.pdf">
            <p>가치가 비슷한 자산을 잔액의 곱이 일정한 곡선에서 교환하면 균형 근처에서도 가격 변화를 줄이기 위해 많은 자본이 필요하다.</p>
            <p>두 잔액의 합이 일정한 곡선과 곱이 일정한 곡선의 성질을 A로 연결하는 불변량과 반복 계산법을 제시한다.</p>
            <p>자산을 공통 단위로 바꿀 수 있고 목표 상대가격이 비슷하다고 가정한다.</p>
            <p>목표 가격 유지나 발행자의 지급 능력, LP의 무손실, 현재 배포 설정을 보장하지 않는다.</p>
          </CitationBlock>
        </div>

        <div id="paper-curve-stableswap-ng" className="scroll-mt-24">
          <CitationBlock type="code" citeKey={2} source="curvefi/stableswap-ng · commit 2abe778f" href={SOURCE}>
            <p>여러 종류의 토큰에서 잔액과 환산율, A와 수수료를 계약의 정수 연산에 반영하는 문제를 다룬다.</p>
            <p>StableSwap-NG의 풀과 환산 규칙, get_D와 get_y, 교환과 실패 조건을 코드로 구현한다.</p>
            <p>커밋 <code>{COMMIT.slice(0, 12)}</code>의 소스와 테스트 조건을 기준으로 삼았다.</p>
            <p>그 뒤의 주 브랜치 변경이나 과거의 모든 풀에 같은 규칙이 적용되거나 임의의 토큰과 오라클, 설정이 안전하다고 보장하지 않는다.</p>
          </CitationBlock>
        </div>

        <div id="paper-curve-exchange-test" className="scroll-mt-24">
          <CitationBlock
            type="code"
            citeKey={3}
            source="stableswap-ng · test_min_dy · commit 2abe778f"
            href={`https://github.com/curvefi/stableswap-ng/blob/${COMMIT}/tests/pools/exchange/test_exchange.py`}
          >
            <p>조회한 견적과 실제 수령량을 같은 기준으로 비교할 수 있는지 확인하는 테스트다.</p>
            <p>1,000개를 입력하고 get_dy의 결과와 교환 뒤 수신자 잔액의 증가분을 비교한다.</p>
            <p>고정한 테스트에서 일반 토큰과 오라클 연동 토큰, 잔액이 자동으로 바뀌는 토큰의 허용 오차와 전송 동작을 확인한다.</p>
            <p>견적 이후에도 상태가 그대로이거나 모든 토큰이 1 wei 안에서 일치한다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <DefiDexMapReturn
        currentSlug="curve-stable"
        closure="Curve StableSwap은 환산율로 잔액의 단위를 맞춘다. 기존 잔액과 현재 A로 D를 구하고 입력을 반영한 x와 함께 같은 D를 만족하는 y를 정수 연산으로 찾는다. 수수료를 빼고 min_dy 조건을 충족해야 출력이 전송된다. A는 균형 부근의 곡선을 바꾸지만 목표 가격 유지와 LP의 무손실을 보장하지는 않는다."
      />

      <CodeSidebar
        codeRefKey={sidebar.codeRefKey}
        codeRef={sidebar.codeRef}
        onClose={sidebar.close}
        onNavigate={sidebar.navigate}
        codeRefs={officialCurveStableCodeRefs}
        fileTrees={{ "curve-stable": curveStableTree }}
      />
    </article>
  );
}
