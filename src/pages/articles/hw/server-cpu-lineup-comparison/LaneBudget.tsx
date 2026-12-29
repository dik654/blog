import { LANE_CHECK } from "./viz/calculation.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import LaneViz from "./viz/LaneViz";

export default function LaneBudget() {
  return (
    <section id="lane-budget" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">장치를 모두 직접 연결하려면 몇 레인이 필요할까?</h2>
      <LaneViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          CPU가 제공하는 PCIe 레인 수에는 한도가 있다. 가속기와 네트워크 카드, 저장 장치가 이 레인을 쓴다. 필요한 레인 수가 한도를 넘으면 연결 폭을 줄이거나 스위치를 넣어 여러 장치가 한 통로를 나눠 쓰게 할 수 있다.
        </p>

        <p className="leading-7">
          가속기 한 장에 보통 16레인을 쓴다. 여덟 장이면 128레인이다. 고속 네트워크 카드는 장당 16레인, 부팅용과 데이터용 저장 장치는 각각 4레인씩 쓴다고 가정한다. 네트워크 카드 한 장과 저장 장치 두 개만 붙여도 합이 152레인이고, 앞에서 든 구성(네트워크 카드 2장, NVMe 4개)은 176레인이다. 어느 쪽이든 한 소켓에서 128레인을 내는 CPU로는 부족하다.
        </p>

        <p className="leading-7">
          소켓을 둘로 늘리면 각 CPU가 제공하는 레인의 단순 합계는 두 배가 된다. 이 중 소켓 사이 연결에 쓰는 몫은 빼야 한다. 스위치로 상위 레인을 나누거나 일부 장치의 연결 폭을 줄이는 방법도 있다. 방법마다 비용과 성능이 달라 장치 배치도 함께 정한다.
        </p>
      </div>

      <ExplainedFormula
        operationExample={<ShortExplainer spec={LANE_CHECK} />}
        question="이 구성을 모두 직접 연결할 수 있을까?"
        idea="장치마다 필요한 레인을 더해 CPU가 제공하는 레인 수와 비교한다. 부족하면 어느 구간을 나눠 쓸지 정한다."
        formula={String.raw`L_{\text{req}} = \sum_{d} n_d\,\ell_d \le S \cdot L_{\text{cpu}}`}
        mobileFormula={String.raw`\begin{aligned}L_{\text{req}} &= \sum_d n_d\,\ell_d\\ &\le S\cdot L_{\text{cpu}}\end{aligned}`}
        annotatedFormula={String.raw`\underbrace{L_{\text{req}} = \sum_{d} n_d\,\ell_d}_{\text{필요한 레인 합}} \le \underbrace{S \cdot L_{\text{cpu}}}_{\text{소켓 수 × 소켓당 레인}}`}
        operations={[
          {
            expression: String.raw`n_d\,\ell_d`,
            annotation: [
              "장치 종류 d의 개수에 한 대당 레인 수를 곱한다",
              "흔히 가속기에 16레인, 고속 NIC에 16레인, NVMe에 4레인을 쓴다",
            ],
          },
          {
            expression: String.raw`\sum_{d} n_d\,\ell_d`,
            annotation: "각 장치에 필요한 레인을 더한다. 관리 포트와 보드 내장 장치도 일부를 쓴다",
          },
          {
            expression: String.raw`S \cdot L_{\text{cpu}}`,
            annotation: "소켓 수에 소켓당 레인 수를 곱한다. 두 소켓을 잇는 데 쓰는 몫은 따로 뺀다",
          },
        ]}
        terms={[
          { symbol: String.raw`L_{\text{req}}`, name: "필요 레인 합", description: "모든 장치가 직접 연결에 요구하는 레인 수의 합이다." },
          { symbol: String.raw`\ell_d`, name: "장치당 레인 수", description: "가속기 16레인, NVMe 4레인처럼 장치 한 대에 필요한 레인 수다." },
          { symbol: "S", name: "소켓 수", description: "소켓이 하나면 1, 둘이면 2다." },
          { symbol: String.raw`L_{\text{cpu}}`, name: "소켓당 레인 수", description: "제품군에 따라 다르다. 같은 제조사의 서버용과 워크스테이션용도 다를 수 있다." },
        ]}
        assumptions={[
          "모든 장치를 최대 폭으로 연결한다고 가정한다. 연결 폭을 줄이면 레인 요구량과 그 장치의 대역폭이 함께 줄어든다.",
          "소켓 사이 연결이나 칩셋용으로 예약한 레인 수는 제품마다 달라 따로 확인한다.",
        ]}
        interpretation="부등식이 성립하지 않아도 스위치로 여러 장치를 묶으면 연결할 수 있다. 다만 스위치 아래 장치가 동시에 전송하면 상위 통로의 대역폭을 나눠 쓴다."
      />

      <h3 id="lane-arithmetic" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        네 장치가 16레인을 나눠 쓰면 각자 얼마나 쓸 수 있을까?
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          스위치로 네 장치를 16레인짜리 상위 통로 하나에 연결한다. 한 장치만 전송할 때는 16레인을 모두 쓸 수 있다. 네 장치가 동시에 같은 방향으로 전송하고 대역폭을 똑같이 나눈다면 장치당 4레인 분량으로 줄어든다.
        </p>

        <p className="leading-7">
          성능에 미치는 영향은 전송이 얼마나 오래 겹치는지에 달렸다. 저장 장치를 가끔 짧게 읽는다면 차이가 작을 수 있다. 가속기 사이의 통신이나 네트워크 전송이 오래 겹치면 상황이 달라진다. 같은 대역폭을 균등하게 나눠 쓴다고 가정하면 두 장치일 때 절반, 네 장치일 때 4분의 1이다.
        </p>

        <p className="leading-7">
          서로 자주 통신하는 장치를 같은 스위치에 연결하면 경로가 허용하는 경우 상위 통로를 거치지 않고 데이터를 주고받을 수 있다. 대역폭을 두고 경쟁하는 장치는 경로를 분리한다. 실제 대역폭이 연결에 따라 달라지는 이유는 <Link to="/cs/gpu/gpu-interconnects#pcie-topology-peer-path">PCIe 토폴로지</Link>에서 다룬다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="사양표에서 레인 수를 읽는 법"
          preview="슬롯이 x16 길이여도 실제 배선은 x8인 경우가 흔하다."
        >
          <p className="leading-7">
            사양표에 적힌 물리적 크기와 전기적 연결 폭을 구별한다. 슬롯이 길어도 실제 연결된 레인 수만큼만 전송할 수 있다.
          </p>
          <p className="leading-7">
            어떤 보드에서는 특정 슬롯을 쓰면 다른 슬롯의 레인 수가 줄거나 슬롯을 아예 쓸 수 없다. 메인보드와 라이저의 설계가 정하는 제약이므로 장착 안내를 따로 읽어야 한다.
          </p>
          <p className="leading-7">
            PCIe 세대도 확인한다. 같은 16레인이라도 세대가 한 단계 달라지면 이론 대역폭이 두 배까지 차이 날 수 있다. 세대별 전송률과 인코딩을 반영하려면 <Link to="/cs/gpu/gpu-interconnects#pcie-transaction-bandwidth-latency">PCIe 대역폭 공식</Link>을 쓴다.
          </p>
        </ProgressiveDetail>
      </div>
    </section>
  );
}
