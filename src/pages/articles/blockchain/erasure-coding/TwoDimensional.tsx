import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import PeerDasLayoutViz from "./viz/PeerDasLayoutViz";
import SamplingDecayViz from "./viz/SamplingDecayViz";
import TwoDErasureViz from "./viz/TwoDErasureViz";
import TwoDRecoveryViz from "./viz/TwoDRecoveryViz";

export default function TwoDimensional() {
  return (
    <section id="two-dimensional" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        행과 열로 빈칸을 채우고, 일부 칸을 골라 응답을 확인한다
      </h2>
      <TwoDErasureViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          앞에서는 조각을 한 줄에 놓았다. 이번에는 원본을 k×k 정사각형으로
          놓고 각 행을 2k칸까지 늘린 뒤 각 열도 2k칸까지 늘린다. k=4라면
          4×4에서 4×8을 거쳐 8×8이 된다. 원본 16칸이 총 64칸으로 늘어
          부호율은 1/4이고 추가 저장량은 원본의 3배다.
        </p>
        <p>
          한 칸은 가로 한 줄과 세로 한 줄에 함께 속한다. 각 줄에 8칸 중
          4칸이 남으면 복원할 수 있다고 가정하자. 아래 예에서 빈칸 17개 중
          2개는 먼저 행을 따라 채울 수 있다. 그러고 나면 열마다 충분한 값이 남아
          나머지 15개도 채울 수 있다. 부호화 규칙에 맞는지 확인할 때도
          문제가 있는 행이나 열에 범위를 좁혀 증명할 수 있다.
        </p>
      </div>
      <TwoDRecoveryViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          전체 자료를 내려받기 전에 몇 칸만 골라 요청하면 어떤 정보를 얻을까?
          데이터 가용성 표본 검사(DAS)에서는 일부 칸의 응답을 살핀다.
          아래 계산은 그중 응답을 받을 수 없는 칸을 한 번이라도 고를 확률을 다룬다.
        </p>
      </div>
      <SamplingDecayViz />

      <ExplainedFormula
        question="전체 칸 중 응답받을 수 없는 비율이 β일 때 s번 중 한 번이라도 그런 칸을 고를 확률은 얼마일까?"
        idea="한 번에 응답받을 수 있는 칸을 고를 확률은 1-β다. 독립적으로 s번 모두 응답받을 확률을 구해 1에서 뺀다."
        formula={String.raw`P_{detect}=1-(1-\beta)^s`}
        mobileFormula={String.raw`P_{detect}=1-\underbrace{(1-\beta)^s}_{\text{모두 놓침}}`}
        annotatedFormula={String.raw`P_{detect}=\underbrace{1}_{\text{전체 확률}}-\underbrace{(1-\beta)^s}_{\text{s번 모두 놓침}}`}
        operations={[
          {
            expression: String.raw`(1-\beta)^s`,
            annotation: [
              "한 번 응답받을 확률 1-β를",
              "s번 곱하면 모두 응답받을 확률",
              "β=1/2, s=10이면 0.5^10≈0.098%",
            ],
          },
          {
            expression: String.raw`1-(1-\beta)^s`,
            annotation: [
              "한 번이라도 응답받지 못할 확률",
              "1-0.5^10≈99.902%(단순 예시)",
            ],
          },
        ]}
        terms={[
          {
            symbol: String.raw`\beta`,
            name: "응답받을 수 없는 비율",
            description:
              "각 칸을 같은 확률로 고를 때 응답을 받을 수 없는 칸의 비율이다.",
          },
          {
            symbol: "s",
            name: "표본 수",
            description: "서로 독립적으로 고른 칸을 요청한 횟수다.",
          },
          {
            symbol: "P_{detect}",
            name: "미응답을 발견할 확률",
            description:
              "단순한 모형에서 적어도 한 번 응답을 받을 수 없는 칸을 고를 확률이다.",
          },
        ]}
        assumptions={[
          "모든 칸을 같은 확률로 독립적으로 고르고, 어느 칸을 고를지 응답자가 미리 알 수 없다고 가정한다.",
          "매번 응답과 시간 초과를 정확히 기록한다. 연결이 고립되거나 여러 노드에 함께 장애가 난 경우는 별도로 다룬다.",
          "받은 값은 커밋먼트에 맞는지 증명으로 확인한다. 올바른 부호화와 복원 기준은 각 프로토콜이 별도로 보장해야 한다.",
        ]}
        interpretation="β=1/2, s=10이면 Pdetect=1-0.5^10≈99.902%다. 자료의 절반에 응답이 없고 표본의 독립성과 통신 조건을 모두 가정한 예다. 이 99.9%를 네트워크 전체에서 자료를 복원할 확률로 읽을 수는 없다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>표본을 받은 뒤 확인하는 세 가지</h3>
        <ol>
          <li>
            <strong>받은 값의 일치 여부.</strong> 받은 칸의 값이 블록에 기록한
            커밋먼트의 해당 위치와 일치하는가?
          </li>
          <li>
            <strong>부호화의 정확성.</strong> 자료를 만든 쪽이 정해진 복원
            규칙에 맞게 조각을 계산하고 그 결과를 기록했는가?
          </li>
          <li>
            <strong>실제 가용성.</strong> 충분히 많은 서로 다른 참여자가
            복원에 필요한 수만큼 조각을 실제로 받을 수 있는가?
          </li>
        </ol>
        <p>
          머클(Merkle) 증명이나 KZG 증명이 맞으면 주로 첫째 질문에 답할 수
          있다. 나머지 두 가지는 별도로 살펴야 한다. 특히 요청할 칸이 미리
          알려지거나 여러 요청이 같은 노드에 몰리면 표본 검사의 전제를 다시
          살펴야 한다. 응답한 노드가 얼마나 다양한지, 누가 어느 조각을
          보관했는지, 시간 초과와 복원 시도가 있었는지 수신 기록과 함께 확인한다.
        </p>
        <h3>셀레스티아와 이더리움에서 한 열이 뜻하는 것</h3>
        <p>
          두 방향으로 늘린 리드·솔로몬 격자는 알바삼(Al-Bassam), 손니노(Sonnino),
          부테린(Buterin)의 데이터 가용성 논문과 셀레스티아(Celestia) 설계에서
          쓰인다. 행과 열 모두에 복구용 값을 더하는 방식이다.
        </p>
      </div>
      <PeerDasLayoutViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          이더리움의 EIP-7594(PeerDAS)는 EIP-4844 블롭을 한 행으로 놓고{" "}
          <strong>행만 1차원으로 늘린다.</strong> 여러 행에서 같은 위치에 있는
          칸을 모으면 보관하고 표본으로 요청하는 열이 된다.
        </p>
        <p>
          두 방식 모두 일부만 내려받아 자료를 구할 수 있는지 살핀다.
          격자를 만드는 방식과 커밋먼트, 표본을 요청하는 단위와 복원 기준은
          서로 다르다.
        </p>
      </div>

      <div id="paper-fraud-data-availability" className="scroll-mt-24">
        <CitationBlock
          source="Fraud and Data Availability Proofs · Al-Bassam, Sonnino, Buterin"
          href="https://arxiv.org/abs/1809.09044"
          citeKey={2}
          type="paper"
        >
          블록 전체를 받지 않는 경량 클라이언트는 자료를 받을 수 없는 경우와
          처음부터 부호화가 잘못된 경우를 구별해야 한다. 이 논문은 2차원으로
          확장한 자료의 머클 트리, 표본 검사, 잘못된 부호화를 보이는 증명을
          결합한다. 커밋먼트와 표본 검사, 참여자의 정상적인 재전파와 프로토콜의
          복원 기준을 전제로 한다. 이 논문의 2차원 구성을 모든 데이터 가용성
          프로토콜이나 이더리움에 그대로 적용할 수는 없다.
        </CitationBlock>
      </div>
      <div id="paper-eip7594-peerdas" className="scroll-mt-24">
        <CitationBlock
          source="EIP-7594 · PeerDAS (Final)"
          href="https://eips.ethereum.org/EIPS/eip-7594"
          citeKey={3}
        >
          EIP-7594는 모든 노드가 모든 블롭을 내려받을 필요를 줄여 더 많은
          데이터를 처리하려는 제안이다. 블롭 행의 1차원 확장, 각 칸의 KZG 증명,
          열의 보관과 전파, 다른 노드에 대한 표본 요청과 복원 규칙을 정한다.
          EIP-4844와 해당 합의 명세의 설정값을 전제로 한다. 셀레스티아의 2차원
          격자와 구성이 다르며, 한 참여자의 독립 표본 계산만으로 네트워크 전체의
          가용성을 판단할 수 없다.
        </CitationBlock>
      </div>
    </section>
  );
}
