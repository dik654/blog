import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import FloorViz from "./viz/FloorViz";

export default function FloorLoad() {
  return (
    <section id="floor-load" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">가속기 랙은 바닥 허용치부터 넘는다</h2>
      <FloorViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          가속기를 가득 채운 랙은 1톤을 훌쩍 넘는다. 랙 자체에 섀시와 전원 모듈, 케이블이 얹히고 액체 냉각
          구성이면 배관과 냉각수까지 더해지는데, 이 무게가 좁은 바닥에 몰리니 일반 사무실 기준으로는 들일 수
          없는 경우가 생긴다.
        </p>

        <p className="leading-7">
          바닥 허용치는 고르게 퍼진 하중을 단위 면적당 얼마까지 견디는지, 그리고 한 점에 몰린 하중을 얼마까지
          견디는지 두 가지로 주어진다. 랙은 보통 레벨러나 캐스터 네 개로만 바닥에 닿으므로 먼저 걸리는 쪽은
          집중 하중이다.
        </p>

        <p className="leading-7">
          계산도 그래서 두 번 한다. 랙 전체 무게를 바닥 투영 면적으로 나누면 면하중, 접지점 수로 나누면
          점하중이 나온다. 둘 다 건물 도면의 허용치와 맞대어 보고, 하나라도 넘으면 하중 분산판을 깔거나 위치를
          바꿔야 한다.
        </p>
      </div>

      <ExplainedFormula
        question="이 랙이 이 바닥에 들어가는지는 어떻게 계산할까?"
        idea="같은 무게를 면적으로 한 번, 접지점 수로 한 번 나눠 각각의 허용치와 비교한다."
        formula={String.raw`q = \frac{W}{A},\qquad F = \frac{W}{n}`}
        annotatedFormula={String.raw`\underbrace{q = \frac{W}{A}}_{\text{면하중}},\qquad \underbrace{F = \frac{W}{n}}_{\text{접지점당 점하중}}`}
        operations={[
          {
            expression: "W",
            annotation: [
              "랙 자체 무게에 섀시·전원 모듈·케이블을 더한 총 무게다",
              "액체 냉각 구성이면 배관과 냉각수 무게도 넣는다",
            ],
          },
          {
            expression: String.raw`q = \frac{W}{A}`,
            annotation: "바닥 투영 면적으로 나눠 단위 면적당 하중을 구한다. 폭 0.6 m · 깊이 1.2 m면 0.72 m²다",
          },
          {
            expression: String.raw`F = \frac{W}{n}`,
            annotation: "접지점 수로 나눠 한 점이 받는 힘을 구한다. 레벨러 네 개면 n은 4다",
          },
        ]}
        terms={[
          { symbol: "W", name: "랙 총 무게", description: "장비와 부속을 모두 넣은 값이다." },
          { symbol: "A", name: "바닥 투영 면적", description: "랙 외형 치수로 계산한 면적이다." },
          { symbol: "n", name: "접지점 수", description: "레벨러나 캐스터의 개수다." },
          { symbol: "q", name: "면하중", description: "단위 면적당 하중으로, 건물의 분포 하중 허용치와 비교한다." },
          { symbol: "F", name: "점하중", description: "접지점 하나가 받는 힘으로, 집중 하중 허용치와 비교한다." },
        ]}
        assumptions={[
          "무게가 접지점에 고르게 나뉜다고 가정한다. 실제로는 장비를 어떻게 넣었느냐에 따라 한쪽으로 치우친다.",
          "옮기는 동안에는 캐스터에 하중이 실려 접지 면적이 더 작아지므로 운반 경로도 따로 확인해야 한다.",
        ]}
        interpretation="두 값 가운데 하나만 넘어도 그대로는 들일 수 없다. 면하중이 문제면 랙을 띄엄띄엄 놓아 평균을 낮추고, 점하중이 문제면 하중 분산판으로 접지 면적을 넓힌다."
      />

      <h3 id="load-arithmetic" className="mt-10 mb-3 scroll-mt-24 text-xl font-semibold">
        랙 무게와 바닥 면적으로 하중을 계산한다
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          가속기를 가득 채운 랙의 총 무게를 1,400 kg으로 잡아 보자. 폭 0.6 m, 깊이 1.2 m면 바닥 투영 면적은
          0.72 m²이고, 1,400을 0.72로 나눈 면하중은 약 1,944 kg/m²다. 비교 상대는 해당 설치 구역의 구조 도면에
          적힌 허용치이며, 다른 건물의 값이나 일반적인 숫자를 대신 넣어 판정해서는 안 된다.
        </p>

        <p className="leading-7">
          점하중은 더 극적이다. 같은 무게를 레벨러 네 개로 나누면 한 점이 350 kg을 받는데, 접지면이 작을수록 그
          좁은 자리에 힘이 고스란히 실린다. 결국 이 값이 이중 바닥 패널이나 슬래브의 집중 하중 허용치를 넘는지가
          실제 판정 기준이다.
        </p>

        <p className="leading-7">
          넘는다면 현실적으로 쓸 수 있는 방법은 셋이다. 랙 사이를 띄워 평균 면하중을 낮추거나, 하중 분산판을
          깔아 접지 면적을 넓히거나, 구조를 보강한 구역에 놓는다. 어느 쪽이든 건물 도면과 구조 담당의 확인이
          필요해서 IT 조직이 혼자 정할 수 없다.
        </p>

        <p className="leading-7">
          숫자는 구성마다 다르다. 여기 쓴 값은 계산 방법을 보이려는 예시일 뿐이고, 실제로는 랙 제조사가 주는
          무게에 장비별 실측 무게를 합해 구해야 한다. 랙에 무엇을 넣을지에 관한 기구 점검 항목은{" "}
          <Link to="/cs/gpu/hw-power-cooling#rack-power">전력과 냉각</Link>의 체크리스트와 함께 본다.
        </p>
      </div>
    </section>
  );
}
