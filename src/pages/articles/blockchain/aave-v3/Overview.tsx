import ShortExplainer from "@/components/viz/ShortExplainer";
import { SECTION_1, SECTION_2, SECTION_3, SECTION_4, SECTION_5, SECTION_7 } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ModernAaveViz from "./viz/ModernAaveViz";
export default function Overview(){return <div className="mb-16 space-y-14 [&_section]:space-y-5 [&_h2]:text-2xl [&_h2]:font-bold [&_p]:leading-8">
<section id="overview" data-teach-level="S"><h2>1. 풀은 돈을 빌려주고 차입자의 담보 가치를 확인한다</h2>
      <ShortExplainer spec={SECTION_1} />
      <p>돈을 맡기는 사람은 이자를 원하고 빌리는 사람은 지금 쓸 자금이 필요하다. 스마트 계약에 돈을 모아 두면 두 사람이 직접 상대를 찾지 않아도 된다. 빌려준 돈을 돌려받으려면 충분한 담보와 상환 규칙도 필요하다.</p><p>Aave V3는 맡긴 돈의 잔액과 빌린 사람의 부채, 담보 가치와 이율을 함께 관리한다. 계약이 있어도 담보 가격이 고정되거나 언제든 돈을 바로 뺄 수 있는 것은 아니다. 풀 하나와 차입자 한 명의 기록을 따라가 보자.</p></section>
<section id="black-box" data-teach-level="B"><h2>2. 돈을 맡기고 빌린 뒤 갚기까지 어떤 기록이 남을까?</h2>
      <ShortExplainer spec={SECTION_2} />
      <ol className="list-decimal space-y-3 pl-6"><li>자산을 받아 공급자의 잔액을 기록한다.</li><li>빌릴 사람이 맡긴 자산의 가치를 매겨 차입 한도를 구한다.</li><li>풀에서 자금을 보내고 차입자의 부채를 기록한다.</li><li>시간이 흐르면 풀 상태와 이율을 반영해 현재 잔액을 계산한다.</li><li>차입자가 돈을 갚거나 위험해진 담보를 청산하면 부채가 줄어든다.</li></ol><p>풀에 남아 있는 돈과 차입자가 맡긴 담보는 서로 다른 자산일 수 있다. 두 기록을 어디에 쓰는지 예로 살펴보자.</p></section>
<section id="case" data-teach-level="0"><h2>3. 10000달러를 모아 8000달러를 빌려준 풀</h2>
      <ShortExplainer spec={SECTION_3} />
      <p>공급자들이 모은 10000달러 중 8000달러를 빌려줘 2000달러가 남았다고 가정하자. C의 부채가 7000달러이고 다른 사람의 부채가 1000달러다. C는 한 개에 100달러인 별도 자산 100개를 담보로 맡겼다. 담보 가치는 10000달러다. 수치와 달러 표시는 계산을 위한 가정이며 실제 시장의 설정값과 구분해야 한다.</p><p>새로 빌릴 수 있는 비율을 75%, 청산을 판단할 때 담보 가치를 인정하는 비율을 80%로 가정한다. 최초 차입액 7000달러는 한도 7500달러 안에 들어간다. 청산 여부를 판단할 때는 10000×80%=8000달러를 부채 7000과 비교한다. 이후 가격이 80달러로 떨어지면 담보 가치는 8000달러, 청산 기준 가치는 6400달러로 줄어든다.</p><p>풀 전체의 8000과 2000은 이율을 정할 때 쓴다. C의 계정은 이자가 붙어 부채가 늘어날 때도, 가격이 내려 담보 가치가 줄어들 때도 위험해질 수 있다.</p></section>
<section id="parts" data-teach-level="1"><h2>4. 자산별 풀과 개인별 계정에 나눠 적는 값</h2>
      <ShortExplainer spec={SECTION_4} />
      <p>자산별 장부에는 남은 자금과 총부채, 이율과 이자를 계산할 누적 계수를 적는다. 개인별 장부에는 맡긴 자산과 부채, 어떤 자산을 담보로 쓸지가 남는다. 외부 가격을 알려 주는 장치와 허용 비율, 차입 한도를 정하는 설정도 필요하다.</p><p>가격이 떨어져 청산 조건을 충족하면 제3자가 C의 부채 일부를 갚고 정해진 보상과 함께 담보를 받을 수 있다. 공급자의 출금과 새 차입, 담보 처분은 각각 확인할 조건이 다르다. 풀에 남은 돈과 담보 가치 중 한 가지만 보면 무엇을 놓칠까?</p></section>
<section id="why-parts" data-teach-level="2"><h2>5. 담보가 충분해도 오늘 인출할 돈이 부족할 수 있다</h2>
      <ShortExplainer spec={SECTION_5} />
      <p>C의 담보가 10000달러여도 공급자들이 곧바로 10000달러를 전부 인출할 수는 없다. 이 풀에 남은 자금은 2000달러다. 더 인출하려면 빌려준 8000이 돌아오거나 새로운 공급이 들어와야 한다.</p><p>반대로 가용 자금이 충분해도 C의 담보 가격이 급락하면 빌려준 돈을 다 회수하지 못할 수 있다. 모든 사용자의 잔액을 매초 새로 저장하는 비용도 크다. 자금 사용률과 계정별 위험, 이자 계수를 따로 관리하는 이유다.</p></section>
<section id="names" data-teach-level="3"><h2>6. 자금 사용률과 이자 계수, 청산 기준을 구분한다</h2>
      <ModernAaveViz mode="pool"/>
      <dl className="space-y-4"><div><dt className="font-semibold">자산별 자금·부채 장부 → reserve</dt><dd>Pool이 자산별 상태를 관리한다. 자금 사용률(utilization)은 빌려준 비중을 나타낸다.</dd></div><div><dt className="font-semibold">공급 잔액·변동 부채 기록 → aToken·variable debt token</dt><dd>처음 맡기거나 빌린 자산을 기초 자산(underlying)이라고 한다. 잔액은 저장 단위와 누적 계수(index)로 구한다.</dd></div><div><dt className="font-semibold">새 차입 비율·청산 판단 비율 → LTV·liquidation threshold</dt><dd>앞의 75%는 새로 빌릴 때, 80%는 청산 여부를 판단할 때 쓴다.</dd></div><div><dt className="font-semibold">청산 기준 담보 가치와 부채의 비율 → health factor, HF</dt><dd>각 담보의 가치에 청산 비율을 곱해 더한 뒤 총부채 가치로 나눈 값이다.</dd></div><div><dt className="font-semibold">외부 가격 입력 → oracle</dt><dd>수량과 가격의 단위를 맞춰 담보와 부채의 가치를 비교할 때 쓴다.</dd></div></dl><ContentBoundary article="aave-v3"/></section>
<section id="account-trace" data-teach-level="4"><h2>7. C가 7000달러를 빌리면 어느 잔액이 바뀔까?</h2>
      <ShortExplainer spec={SECTION_7} />
      <p>C가 담보 사용을 켜고 7000을 요청하면 풀은 담보와 빌릴 수 있는 자산, LTV와 한도, 중지 상태와 남은 자금을 확인한다. 여기서는 7000≤7500이고 가용 자금도 충분해 차입이 성립한다고 가정한다. 변동 부채를 기록하고 자산을 보낸 뒤 다른 차입 1000까지 합하면 총부채는 8000, 남은 자금은 2000이다.</p><p>시간이 흐르면 이자 계수에 따라 부채가 늘고 가격이 바뀌면 담보 가치가 달라진다. 가격이 80달러일 때 C의 부채가 아직 7000이라고 가정하면 HF=6400/7000≈0.914다. 이자가 더 붙었다면 분모도 늘려야 한다. 두 값을 비교할 때는 계수의 기준 시점을 맞춘다.</p><div id="paper-aave-v3-origin-source"><CitationBlock source="Aave DAO · aave-v3-origin cff15de6" citeKey={1} href="https://github.com/aave-dao/aave-v3-origin/tree/cff15de6d1271b0c800fc001f4aea4c263e8a597"><p>이후 계산과 코드 패널은 이 커밋을 기준으로 삼았다. 같은 V3라도 네트워크의 Pool 구현과 자산 설정, 가격 출처에 따라 결과가 달라진다. 원본과 라이선스를 보존했으며 현재 배포 주소나 실행 결과를 추정하지 않았다.</p></CitationBlock></div><p>처음 저장한 단위에서 현재 잔액을 구하는 식을 세우고 실제 함수에 숫자를 넣어 보자.</p></section>
</div>}
