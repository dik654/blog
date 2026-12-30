import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation-block";
import PoSValidatorViz from "./viz/PoSValidatorViz";
import PoSFlowViz from "./viz/PoSFlowViz";
import StakeQuorumViz from "./viz/StakeQuorumViz";

export default function ProofOfStake() {
  return (
    <section id="pos" data-teach-level="6" className="space-y-6 [&_p]:leading-8">
      <h2 className="text-2xl font-bold">9. 지분이 40이면 D가 매번 제안자로 뽑힐까?</h2>
      <PoSValidatorViz />
      <p>
        앞서 등장한 A, B, C, D가 차례로 10·20·30·40을 담보로 맡겼다고 하자(가정).
        지분에 따라 새 블록을 제안할 기회와 투표할 때 표의 무게가 달라진다.
        블록을 검사하는 사람을 검증자(validator)라고 한다. 새 블록을 내놓는 사람은 제안자(proposer)다.
      </p>
      <p>
        제안자와 위원회를 뽑을 때는 프로토콜의 현재 상태를 반영한다. 무작위로 뽑되 그 결과를 검증할 수 있어야 한다.
        한 사람이 검증자 키를 여러 개 갖더라도 표의 무게를 정하는 기준은 프로토콜이 인정한 지분(effective stake)이다.
      </p>
      <ExplainedFormula
        question="지분이 40인 D가 이번에 제안자로 뽑힐 확률은 얼마일까?"
        idea="지분에 비례해 한 명을 뽑는다고 하자. 각 사람의 지분을 전체 지분으로 나누면 뽑힐 확률을 구할 수 있다."
        formula={String.raw`P(i)=\frac{s_i}{\sum_j s_j}`}
        annotatedFormula={String.raw`P(i)=\frac{\overbrace{s_i}^{\text{참여자 한 명의 지분}}}{\underbrace{\sum_j s_j}_{\text{선택 대상의 전체 지분}}}`}
        operations={[
          { expression: String.raw`s_i`, annotation: ["한 사람에게 인정한 지분을 분자로 쓴다."] },
          { expression: String.raw`\sum_j s_j`, annotation: ["선택 대상 모두의 지분을 더해 분모로 쓴다."] },
        ]}
        terms={[
          { symbol: "sᵢ", name: "인정 지분", description: "이번 선택에서 참여자 i에게 인정한 지분이다." },
          { symbol: "P(i)", name: "선택 확률", description: "단순 비례 모형에서 참여자 i가 한 번의 추첨에서 뽑힐 확률이다." },
        ]}
        assumptions={[
          "10·20·30·40은 설명을 위해 같은 단위로 가정한 값이다.",
          "실제 프로토콜에서는 등록 조건과 잔액 제한, 위원회 구성과 무작위 선택 규칙을 따로 확인한다.",
        ]}
        interpretation="지분 합이 100이므로 D가 뽑힐 확률은 40/100=0.4다. 여러 번 추첨하면 D가 뽑힐 비율은 평균 40%로 기대할 수 있지만, 다음 차례에 꼭 뽑히지는 않는다. A가 여러 키에 지분을 나누더라도 인정한 합계가 같으면 표의 무게는 여전히 10이다."
      />
      <p>
        D가 X를 제안해도 다른 참여자들은 잔액이 90인지 다시 계산한다.
        A·B·D가 같은 시점에 같은 대상을 지지하는 유효한 표를 보냈다면 지분은 70이다.
        인원만 세어 3명이라고 적으면 C가 빠졌는지 D가 빠졌는지 알 수 없어 지분 합을 구할 수 없다.
      </p>
      <PoSFlowViz />
      <h3 className="text-xl font-semibold">지분 기준을 충족해도 최종 확정까지는 조건이 더 남는다</h3>
      <p>
        이더리움(Ethereum)에서는 일정한 간격으로 정한 기록 지점을 체크포인트라고 한다.
        올바른 출발 지점에서 대상 지점으로 가는 표의 지분 합이 기준에 이르면 그 대상 지점을 인정한다. 이 단계를 정당화(justification)라고 한다.
        여러 시점의 정당화 결과를 연결해 최종성(finality)을 판단한다.
        따라서 지분 70이 모인 순간에 임의의 블록을 곧바로 확정할 수는 없다.
      </p>
      <div id="paper-ethereum-pos-spec">
        <CitationBlock source="consensus-specs 889a389 · phase0 weigh_justification_and_finalization" citeKey={3} href="https://github.com/ethereum/consensus-specs/blob/889a389f9f95d2aba52aedf233217f370772dd3d/specs/phase0/beacon-chain.md#weigh_justification_and_finalization">
          <p>
            아래 코드는 phase0 규격에서 투표 지분이 기준에 이르렀는지 확인하는 부분이다.
            이 발췌만으로 현재 배포된 모든 규칙을 설명할 수는 없다.
          </p>
          <pre className="overflow-x-auto text-xs leading-6"><code>{`if current_epoch_target_balance * 3 >= total_active_balance * 2:
    state.current_justified_checkpoint = Checkpoint(
        epoch=current_epoch, root=get_block_root(state, current_epoch)
    )
    state.justification_bits[0] = Boolean(True)`}</code></pre>
        </CitationBlock>
      </div>
      <StakeQuorumViz />
      <p>
        서명과 출발 지점, 시점 검사를 모두 통과한 표만 센다고 가정한다.
        전체 지분 100 중 대상 지점에 투표한 지분이 70이면 70×3=210이다. 100×2=200 이상이므로 기준을 충족한다.
        60이면 3을 곱해도 180이라서 200에 못 미친다.
        코드에서 이어지는 최종 확정(finalization) 단계는 앞서 정당화한 지점과 시점 사이의 간격을 다시 확인한다.
      </p>
      <p>
        지금 따를 블록(head)을 고르는 가지 선택(fork choice)과 최종성은 별개의 판단이다.
        서명 규칙을 어긴 검증자에게 경제적 손실을 부과하는 슬래싱(slashing)도 따로 정한다.
        같은 역할과 시점에서 서로 모순된 서명을 남긴 경우처럼 위반 사실을 객관적으로 확인할 증거가 있어야 한다.
        단순히 접속하지 않아 받는 벌점과도 다르다.
      </p>
      <div id="paper-gasper">
        <CitationBlock source="Combining GHOST and Casper (Gasper)" citeKey={2} href="https://arxiv.org/abs/2003.03052">
          <p>
            이 논문은 블록의 가지를 고르는 규칙과 확정한 기록이 충돌할 때 책임을 물을 수 있는 규칙을 결합한다.
            정직하게 참여하는 검증자의 지분과 메시지가 도착하는 시점을 가정한 뒤 안전성과 진행 가능성을 분석한다.
            특정 클라이언트의 최신 변경 사항 전체나 키 보관 방식, 실제 처리량까지 보장하지는 않는다.
          </p>
        </CitationBlock>
      </div>
      <p>
        지분 40을 가진 D가 응답하지 않으면 나머지 지분 60으로는 2/3 기준을 채우지 못한다.
        서로 어긋나는 두 기록을 확정하지 않는 것과 새 기록을 계속 확정하는 것은 다른 문제다.
        두 방식을 비교할 때도 같은 네 사람이 같은 상황에 놓였을 때 어떤 일이 생기는지 살펴야 한다.
      </p>
    </section>
  );
}
