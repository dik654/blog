import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import {
  AvalancheDecisionBoundaryViz,
  AvalancheImplementationBoundaryViz,
  AvalanchePollUpdatePseudocodeViz,
  AvalanchePollTraceViz,
  AvalancheSourceTable,
  AvalancheThresholdViz,
} from "./viz/ModernAvalancheConsensusViz";
import ByzantineSampleTailViz from "./viz/ByzantineSampleTailViz";

export default function ModernAvalancheConsensusArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <h2 className="break-keep text-3xl font-bold tracking-tight">다섯 명의 응답에서 한 노드의 결정까지</h2>
        <AvalanchePollTraceViz />

        <p className="text-lg leading-8 text-foreground/90">
          같은 돈을 서로 다르게 쓰는 블록 A와 B가 한 노드에 도착했다. 둘 다 받아들일 수는 없다.
          A를 고르려던 노드가 다섯 명에게 물었더니 네 명이 A를 골랐다.
          다음 조사에서는 세 명이 B를 골랐다. 이 노드는 이제 B를 선호하지만 아직 결정을 내리지 않았다.
        </p>
        <p>
          노드는 매번 검증자 전체의 답을 기다리는 대신 작은 표본을 새로 뽑아 현재 선택을 묻는다.
          이때 <strong>지금 어느 후보를 선호하는가</strong>와 <strong>그 후보가 몇 번 연속으로 충분한 표를 얻었는가</strong>를 따로 적는다.
          이 예에서는 세 표가 모이면 선호가 바뀔 수 있다. 결정하려면 같은 후보가 네 표 이상을 세 번 연속 얻어야 한다.
        </p>
        <p>
          그림에서는 두 기준의 차이를 보여 주기 위해 작은 수치를 썼다(가정).
          한 번에 묻는 인원은 <code>k=5</code>, 선호 기준은 <code>alphaPreference=3</code>이다.
          연속 성공 기준은 <code>alphaConfidence=4</code>, 결정까지 필요한 연속 횟수는 <code>beta=3</code>이다.
        </p>
        <p>
          이 값들은 AvalancheGo v1.14.2의 조건 <code>K/2 &lt; AlphaPreference ≤ AlphaConfidence ≤ K</code>를 만족한다.
          같은 순서로 이 버전의 기본값을 적으면 20·15·15·20이다. 기본 설정에서는 두 기준이 모두 15표다.
        </p>
        <p>
          한 번 표를 모은 결과에서 한 노드의 결정까지는 이 기록으로 따라갈 수 있다.
          네트워크 전체가 서로 어긋난 결정을 피할 확률을 알려면 별도의 가정이 필요하다.
          여기서는 Snow 계열의 규칙과 AvalancheGo v1.14.2 코드만 살핀다. 특정 네트워크의 확정 시간이나 처리량은 다루지 않는다.
        </p>
      </section>

      <section id="sampling-poll" className="space-y-6">
        <h2 className="break-keep text-2xl font-bold">B가 세 표를 얻을 때와 네 표를 얻을 때</h2>
        <AvalancheThresholdViz />

        <p>
          표본을 뽑아 한 번 묻고 받은 답을 세는 과정을 조사(poll)라고 한다.
          첫 그림의 세 번째 장면에서 B는 3표, A는 1표를 얻었다. 한 명은 제때 답하지 않았다.
          답이 없던 한 자리를 A나 B의 표로 세지 않는다.
        </p>
        <p>
          B는 선호 기준(<code>AlphaPreference</code>)인 3표를 채웠다.
          그래서 노드가 내부에 기록한 선호 후보(<code>preference</code>)는 A에서 B로 바뀐다.
          하지만 연속 성공 기준(<code>AlphaConfidence</code>)인 4표에 못 미쳐 연속 횟수(<code>confidence</code>)는 0이다.
        </p>
        <p>
          다음 조사에서 B가 4표를 받으면 이번에는 두 기준을 모두 충족한다. 노드는 B를 계속 선호하고 첫 성공을 기록한다.
          반대로 두 후보가 모두 3표에 못 미치면 기존 선호를 유지하면서 연속 횟수를 0으로 돌린다.
        </p>
        <p>
          답을 세는 규칙만으로는 매번 누가 표본에 들어가는지 알 수 없다.
          한 번 뽑은 표본의 구성과 여러 번 조사한 뒤의 결정은 범위를 나눠서 봐야 한다.
        </p>

        <ByzantineSampleTailViz />

        <ExplainedFormula
          question="N명 중 F명이 Byzantine일 때 k명 표본에 Byzantine validator가 alpha명 이상 들어올 한 번의 확률은 얼마일까요?"
          idea={<>균일하게 k명을 복원 없이 뽑는 설명용 모델에서는 hypergeometric distribution의 tail을 더합니다. N=100, F=20, k=5, alpha=4이면 약 0.00535, 즉 0.535%입니다. 이 값은 한 poll의 표본 구성만 말합니다.</>}
          formula={String.raw`P[X\ge\alpha]=\sum_{i=\alpha}^{\min(k,F)}\frac{\binom Fi\binom{N-F}{k-i}}{\binom Nk}`}
          annotatedFormula={String.raw`P[X\ge\alpha]=\underbrace{\sum_{i=\alpha}^{\min(k,F)}}_{\text{alpha명 이상인 경우}}\frac{\underbrace{\binom Fi}_{\text{Byzantine i명}}\underbrace{\binom{N-F}{k-i}}_{\text{나머지는 정직}}}{\underbrace{\binom Nk}_{\text{가능한 모든 표본}}}`}
          operations={[
            { expression: String.raw`\sum_{i=4}^{5}`, annotation: ["N=100·F=20·k=5·alpha=4", "i=4와 5인 경우만 더함", "한 poll의 표본 구성"] },
            { expression: String.raw`\binom{20}{i}\binom{80}{5-i}`, annotation: ["Byzantine 집합에서 i명", "정직한 집합에서 나머지", "복원 없는 조합 수"] },
            { expression: String.raw`P\approx0.005354`, annotation: ["약 0.535%", "반복 poll의 독립성은 별도", "network conflict 확률이 아님"] },
          ]}
          terms={[
            { symbol: "N", name: "Validator population", description: "같은 membership snapshot에서 표본을 뽑는 전체 대상 수입니다." },
            { symbol: "F", name: "Faulty population", description: "그 snapshot에서 adversary가 통제한다고 둔 validator 수입니다." },
            { symbol: "k", name: "Sample size", description: "한 poll에서 뽑아 응답을 묻는 validator 수입니다." },
            { symbol: String.raw`\alpha`, name: "Threshold", description: "이 확률식에서 위험 표본으로 세기 위한 faulty validator 수입니다." },
            { symbol: "X", name: "Faulty sample count", description: "뽑힌 k명 안에 들어온 Byzantine validator 수입니다." },
          ]}
          assumptions={[
            "Validator를 같은 확률로, 복원 없이 뽑는 단순 모델입니다.",
            "실제 stake-weighted sampler에는 weight 분포에 맞는 모델이 필요합니다.",
            "Membership과 F는 한 poll 동안 고정되어 있다고 둡니다.",
            "Eclipse, correlated seeds, omission과 adaptive response는 포함하지 않습니다.",
          ]}
          interpretation="한 poll의 tail이 작아도 같은 peer만 되풀이해 뽑거나 공격자가 sampling 경로를 편향시키면 반복 실행의 전제가 깨집니다. 이 수치를 그대로 최종 상충 결정 확률로 읽으면 안 됩니다."
        />

        <div id="paper-avalanchego-parameters">
          <CitationBlock source="AvalancheGo v1.14.2 · snowball/parameters.go" citeKey={1} type="code" href="https://github.com/ava-labs/avalanchego/blob/v1.14.2/snow/consensus/snowball/parameters.go">
            <p>표 수와 연속 횟수의 조합이 유효한지 초기화 전에 확인한다.</p>
            <p><code>K/2 &lt; AlphaPreference ≤ AlphaConfidence ≤ K</code>와 <code>0 &lt; ConcurrentRepolls ≤ Beta</code>를 검사한다.</p>
            <p>기본값과 검사 조건은 v1.14.2가 가리키는 커밋 <code className="break-all">6e5acf909c7a16b991142d6b3979bac5699bdb68</code>에서 확인할 수 있다.</p>
            <p>설정 검사를 통과해도 표본 추출이 공정한지, 네트워크가 안전한지는 따로 확인해야 한다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="confidence" className="space-y-6">
        <h2 className="break-keep text-2xl font-bold">조사가 한 번 실패하면 어떤 기록이 남을까?</h2>
        <AvalancheImplementationBoundaryViz />

        <p>
          B가 4표를 얻은 다음에 B 두 표와 A 한 표만 도착했다. 어느 쪽도 3표를 채우지 못했다.
          그 뒤 B가 4표, 4표, 5표를 받았다면 언제 결정할까? 답은 마지막 5표를 받았을 때다.
        </p>
        <p>
          <strong>Snowflake</strong>는 같은 후보가 연속 성공 기준을 충족한 횟수를 센다.
          선호가 바뀌면 이전 후보의 횟수를 지우고, 새 후보가 그 자리에서 4표를 받았다면 1부터 센다.
          기준에 못 미치면 0이 된다. A 성공, A 성공, 실패, A 성공이라면 마지막 기록은 1이다.
        </p>
        <p>
          <strong>Snowball</strong>은 후보마다 선호 기준을 채운 조사 횟수(<code>preferenceStrength</code>)도 누적한다.
          첫 조사에서 A가 4표, 다음 조사에서 B가 3표를 얻으면 둘 다 한 번씩이다.
          동률일 때는 기존 선호를 유지하므로 밖에서 보이는 선택은 여전히 A다.
          그다음 B가 4표를 받으면 B가 누적 횟수에서 2 대 1로 앞선다. 그때 선호가 B로 바뀐다.
        </p>
        <p>
          조사가 한 번 실패해도 A 1회와 B 2회는 남는다. 이후 B가 세 번 연속 성공하면 누적 횟수는 A 1회와 B 5회다.
          누적 횟수가 5회여도 결정을 내리려면 연속 기록이 <code>beta</code>에 닿아야 한다.
        </p>

        <AvalanchePollUpdatePseudocodeViz />

        <p>
          그럼 실제 노드는 두 방식 중 무엇을 쓸까? AvalancheGo v1.14.2의 <code>chains/manager.go</code> 930~934행에서
          Snowman을 구성할 때 넘기는 값은 <code className="wrap-anywhere">Topological&#123;Factory: snowball.SnowflakeFactory&#125;</code>다.
          같은 패키지에 Snowball 구현도 있지만 이 경로에서는 <code>SnowballFactory</code>를 쓰지 않는다.
        </p>

        <AvalancheSourceTable />

        <div id="paper-avalanche-family">
          <CitationBlock source="Team Rocket · Scalable and Probabilistic Leaderless BFT Consensus through Metastability" citeKey={2} href="https://arxiv.org/abs/1906.08936">
            <p>검증자 모두가 서로 투표를 주고받지 않고도 비잔틴 장애가 있는 환경에서 합의에 다가갈 수 있을까?</p>
            <p>Team Rocket은 작은 무작위 표본을 반복해서 뽑을 때 한쪽 선호가 굳어지는 준안정성(metastability)을 이용한다.</p>
            <p>논문은 Slush에서 Snowflake와 Snowball을 거쳐 Avalanche에 이르는 구성을 제시한다.</p>
            <p>분석은 논문이 가정한 표본 추출 방식과 비잔틴 참여자 비율, 메시지 전달 순서에 한정된다. 실험에서 나온 처리량이나 지연을 모든 Avalanche 네트워크와 설정에 적용할 수 없다.</p>
          </CitationBlock>
        </div>

        <div id="paper-avalanchego-snow-state">
          <CitationBlock source="AvalancheGo v1.14.2 · binary Snowflake와 Snowball" citeKey={3} type="code" href="https://github.com/ava-labs/avalanchego/tree/v1.14.2/snow/consensus/snowball">
            <p>같은 조사 결과를 받아도 연속 성공 횟수와 후보별 누적 횟수는 다르게 갱신한다.</p>
            <p><code>binary_snowflake.go</code>에서 연속 횟수를 지우거나 올리는 조건과 결정을 내리는 조건을 볼 수 있다.</p>
            <p><code>binary_snowball.go</code>는 후보별 누적 횟수를 기록하고 동률이면 기존 선호를 유지한다.</p>
            <p>두 파일은 엔진이 후보별 표 수를 정확히 집계했다고 가정한다. 표본 추출과 메시지 전달, 블록 검증과 체인 수락은 별도 절차다.</p>
          </CitationBlock>
        </div>

        <div id="paper-avalanchego-snowman-factory">
          <CitationBlock source="AvalancheGo v1.14.2 · Snowman factory wiring" citeKey={4} type="code" href="https://github.com/ava-labs/avalanchego/blob/v1.14.2/chains/manager.go#L930-L934">
            <p>블록을 한 줄로 잇는 Snowman이 후보를 고를 때 어떤 구현을 쓰는지 확인한다.</p>
            <p>v1.14.2의 관리자는 <code>Topological</code>에 <code>SnowflakeFactory</code>를 넘긴다.</p>
            <p>이 근거는 해당 버전의 관리자에 한정된다. 다른 버전이나 체인 엔진에서도 같은 구현을 쓴다고 단정하거나 논문의 Snowball 구성이 불필요하다고 결론 내릴 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="limits" className="space-y-6">
        <h2 className="break-keep text-2xl font-bold">한 노드의 결정으로 어디까지 알 수 있을까?</h2>
        <AvalancheDecisionBoundaryViz />

        <p>
          마지막 조사에서 B가 5표를 얻었다. 연속 횟수가 3에 닿아 이 노드는 B로 결정했고 이제 그 선택을 바꾸지 않는다.
          다른 노드가 무엇을 결정했고 아직 결정을 기다리는 노드가 있는지는 여기서 보이지 않는다.
        </p>
        <p>
          정직한 두 노드가 서로 상충하는 결정을 내리지 않는 성질을 안전성(safety)이라고 한다.
          필요한 통신 조건을 갖추면 정직한 노드가 결국 결정을 내리는 성질은 진행성(liveness)이다.
          두 성질을 판단할 때는 비잔틴 참여자의 지분 비율과 지분에 따른 표본 추출 방식, 표본 간 상관관계를 함께 본다.
          메시지가 늦거나 빠지는 조건도 중요하다.
        </p>
        <p>
          가령 통신이 끊겨 어느 후보도 세 표를 받지 못하면 연속 횟수만 0으로 돌아간다.
          선호와 Snowball의 누적 횟수는 남는다. 세 표만 모이면 선호가 바뀔 수 있어도 연속 횟수는 늘지 않는다.
          이런 상황이 계속되면 노드는 결정을 미룬 채 멈출 수 있다.
        </p>
        <p>
          공식 문서에 따르면 주 네트워크(Primary Network)의 P·C·X 체인은 블록을 한 줄로 잇는 Snowman 계열을 쓴다.
          X-Chain이 쓰던 Avalanche DAG 엔진은 2023년 Cortina 업그레이드 이후 주 네트워크에서 쓰지 않는다.
          논문에서 여러 기록의 관계를 그래프로 표현한 DAG, 후보별로 선호를 누적하는 Snowball, 체인을 잇는 Snowman은 맡은 일이 다르다.
        </p>

        <div id="paper-avalanche-current-consensus">
          <CitationBlock source="Avalanche Builder Hub · Consensus Protocols" citeKey={5} href="https://build.avax.network/docs/nodes/architecture/consensus">
            <p>Snow 계열의 구성과 주 네트워크에서 쓰는 합의 방식을 구분한다.</p>
            <p>공식 문서는 P·C·X 체인과 대부분의 Avalanche L1이 Snowman을 쓴다고 설명한다. X-Chain의 예전 DAG 엔진은 Cortina 이후 호환을 위한 경로로 남았다.</p>
            <p>이 설명으로 모든 L1의 설정, 버전별 구현이나 확정 지연이 같다고 볼 수 없다.</p>
          </CitationBlock>
        </div>

        <p>
          한 번의 응답이 선호와 연속 기록을 어떻게 바꾸는지 알면 한 노드가 B를 고른 이유를 설명할 수 있다.
          그 판단이 전체 합의로 이어지는 조건은 <Link to="/cs/blockchain/bft-theory">비잔틴 장애와 합의</Link>에서 살핀다.
          실제 서비스의 설정 변경과 장애 주입, 이전 버전으로 되돌리는 절차는 여기서 다루지 않는다.
        </p>
        <ul>
          <li>B가 3표를 얻고 한 명이 답하지 않았다면 연속 기록은 얼마일까? (답: 2절)</li>
          <li>B가 4표를 얻은 직후 조사가 실패하면 어떤 기록이 남을까? (답: 3절)</li>
          <li>한 노드가 B로 결정했을 때 다른 노드의 상태도 알 수 있을까? (답: 4절)</li>
        </ul>
      </section>
    </article>
  );
}
