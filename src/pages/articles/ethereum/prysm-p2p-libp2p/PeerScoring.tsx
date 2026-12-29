import { CodeViewButton } from "@/components/code";
import type { CodeRef } from "@/components/code/types";
import ExplainedFormula from "@/components/ui/explained-formula";
import { codeRefs } from "./codeRefs";
import ScoreDecayViz from "./viz/ScoreDecayViz";
import ScoreVsBadPeerViz from "./viz/ScoreVsBadPeerViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SCORING_HEAD } from "./viz/sectionHeads.shorts";

export default function PeerScoring({
  onCodeRef,
}: {
  onCodeRef: (key: string, ref: CodeRef) => void;
}) {
  return (
    <section id="peer-scoring" className="mb-16 scroll-mt-20">
      <h2 className="mb-5 break-keep text-2xl font-bold">
        Active가 된 뒤의 행동 기록: 계속 둘 것인가, 내보낼 것인가
      </h2>
      <ShortExplainer spec={SCORING_HEAD} />
      <div className="not-prose my-5 flex flex-wrap gap-2">
        <CodeViewButton
          onClick={() => onCodeRef("score-weights", codeRefs["score-weights"])}
        />
        <CodeViewButton
          onClick={() => onCodeRef("peer-score", codeRefs["peer-score"])}
        />
        <CodeViewButton
          onClick={() => onCodeRef("score-decay", codeRefs["score-decay"])}
        />
        <CodeViewButton
          onClick={() => onCodeRef("is-bad-peer", codeRefs["is-bad-peer"])}
        />
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          N42가 Status를 통과하고 나면 비로소 실제 행동을 볼 수 있다. Prysm
          v7.3.1은{" "}
          <strong>bad response, block provider, peer status, gossip</strong> 네
          하위 점수를 계산하는데, 네 값을 같은 비중으로 더하지는 않는다. 기본
          가중치가 차례로<strong> 0.3, 0.0, 0.3, 0.4</strong>이기 때문이다. block
          provider 기록은 피어를 고를 때 따로 쓰이지만, 이 aggregate score에는 기본
          가중치가 0이라 더해지지 않는다.
        </p>
      </div>
      <ExplainedFormula
        question="N42의 네 하위 점수는 peer score 하나로 어떻게 합쳐질까?"
        idea="하위 점수마다 현재 source가 정한 가중치를 곱해 더하고 소수 넷째 자리까지 반올림한다. 차단 여부는 이 합계 하나로 정하지 않고, terminal 상태를 가진 하위 scorer를 따로 확인한다."
        formula={String.raw`S=\operatorname{round}_4(0.3s_{bad}+0.0s_{block}+0.3s_{status}+0.4s_{gossip})`}
        annotatedFormula={String.raw`S=\operatorname{round}_4(\underbrace{0.3s_{bad}}_{\text{잘못된 응답}}+\underbrace{0.0s_{block}}_{\text{블록 제공}}+\underbrace{0.3s_{status}}_{\text{체인 상태}}+\underbrace{0.4s_{gossip}}_{\text{GossipSub 행동}})`}
        operations={[
          {
            expression: String.raw`0.3\times(-3.3333)=-1.0000`,
            annotation: [
              "bad response 2회, threshold 6이면 하위 점수는 -(2/6)×10=-3.3333",
              "가중치 0.3을 곱하면 -1.0000",
            ],
          },
          {
            expression: String.raw`0.3\times0.9=0.27`,
            annotation: ["예시 status 점수 0.9", "가중치 0.3을 곱하면 +0.27"],
          },
          {
            expression: String.raw`0.4\times(-2)=-0.8`,
            annotation: ["예시 GossipSub 점수 -2", "가중치 0.4를 곱하면 -0.8"],
          },
          {
            expression: String.raw`S=-1+0+0.27-0.8=-1.53`,
            annotation: [
              "block provider는 예시 점수가 있어도 기본 가중치 0",
              "합계를 소수 넷째 자리까지 반올림",
            ],
          },
        ]}
        terms={[
          {
            symbol: "s_{bad}",
            name: "잘못된 응답 점수",
            description: "bad response 횟수와 threshold로 만든 음수 penalty",
          },
          {
            symbol: "s_{block}",
            name: "블록 제공 점수",
            description:
              "처리한 block batch 이력. 현재 aggregate 기본 가중치는 0",
          },
          {
            symbol: "s_{status}",
            name: "체인 상태 점수",
            description: "알고 있는 최고 head slot에 견준 상대 head의 비율",
          },
          {
            symbol: "s_{gossip}",
            name: "gossip 점수",
            description: "libp2p GossipSub가 계산해 peer store에 넣은 점수",
          },
        ]}
        assumptions={[
          "Prysm v7.3.1 commit 96d418cd의 기본 가중치를 쓴다.",
          "status 0.9와 gossip -2는 계산 흐름을 보여 주려고 둔 예시 값이다.",
          "wrong fork·invalid finalized root 같은 terminal 오류는 aggregate가 좋아도 IsBadPeer에서 따로 거절한다.",
        ]}
        interpretation="예시 N42의 aggregate score는 -1.53이다. 합의 투표의 가중치가 아니라 피어를 운영할 때 쓰는 신호이므로, 어떤 하위 원인이 이 값을 만들었는지 함께 봐야 한다."
      />
      <ScoreDecayViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>감쇠도 λ 공식 하나가 아니다</h3>
        <p>
          현재 Prysm 구현은 모든 점수에 같은 지수 감쇠를 적용하지 않는다. bad
          response count는 기본적으로 한 시간마다 1씩 줄이고, block provider의
          processed block count는 30초마다 기본 64개씩 빼되 0 아래로는 내려가지 않게
          한다. gossip 점수는 또 libp2p pubsub의 별도 규칙으로 계산한다. 그래서
          “λ=0.8로 전체 score를 감쇠한다”는 식으로는 이 source의 동작을 설명할 수
          없다.
        </p>
      </div>
      <ScoreVsBadPeerViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>합계와 bad 판정을 따로 두는 까닭</h3>
        <p>
          평균만 보면 치명적인 오류가 다른 좋은 행동에 가려질 수 있다. 그래서 Prysm의{" "}
          <code>IsBadPeer</code>는 bad response threshold, wrong fork·invalid
          finalized root·invalid request 같은 peer status 오류, 그리고 기능을 켠
          경우의 gossip threshold를 따로 확인한다. terminal 오류는 aggregate score가
          아무리 좋아도 상쇄되지 않는다.
        </p>
        <p>
          운영할 때도 최종 숫자 하나만 남기면 모자란다. N42를 끊었다면 bad response
          count, 마지막 Status 오류, GossipSub score, 판단한 release와 시각을 함께
          적어 두어야 “상대가 잘못한 것인지, local overload로 timeout이 난 것인지”를
          나중에 가려낼 수 있다.
        </p>

        <h3>여기까지 읽고 답해 볼 질문</h3>
        <ul>
          <li>
            Discv5에서 보인 노드 수와 실제 Connected peer 수는 왜 다를까?
          </li>
          <li>보안 handshake에 성공했는데도 Status에서 연결이 끊길 수 있는 까닭은?</li>
          <li>
            aggregate score가 괜찮아도 곧바로 bad peer가 되는 사건에는 무엇이
            있을까?
          </li>
          <li>
            연결 오류가 늘었다면 discovery, transport, Status 가운데 어느 기록부터
            비교해야 할까?
          </li>
        </ul>
      </div>
    </section>
  );
}
