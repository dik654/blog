import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { POWER_SMOOTHING_SHORT } from "./viz/smooth.shorts";
import { COPPER_HEAD_SHORT } from "./viz/copper.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(smoothing) → 5(boundary). 구리 45% 재현 계산은 이 글의 검산이고 공급자가 쓴 조건이 아니다. */
export default function Field() {
  return (
    <>
      <section id="smoothing" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 부하가 출렁일 때 랙 안에서 먼저 받아 내는 법</h2>
        <ShortExplainer spec={POWER_SMOOTHING_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            동기 학습에서는 계산하다가 통신하는 일이 반복돼서 GPU 전력이 규칙적으로 오르내린다. 그 출렁임이 변압기와 발전기까지 그대로 가면 설비를 그 크기에 맞춰야 하는데, 엔비디아가 2025년 7월에 소개한 GB300 NVL72는 랙 안에서 세 가지 방법으로 이를 줄인다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            시작할 때는 전력 상한을 단계적으로 올리고, 중간에는 전력 선반 안 전해 커패시터가 수요가 낮을 때 충전했다가 높을 때 방전하며, 끝날 때는 GPU를 번 모드로 돌려 전력을 서서히 내린다. 엔비디아는 전원 장치의 남는 공간에 GPU당 65J의 에너지 저장을 채웠다고 하고, Megatron 학습에서 계통이 보는 피크 전력이 최대 30% 줄었다고 밝힌다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 65J이 얼마나 버티나"
          question="GPU당 65J이면 NVL72 랙이 전력 출렁임을 몇 초나 받아 낼 수 있을까?"
          scope="NVL72의 GPU 72개 전체에 같은 저장이 있다고 두고, 출렁임은 1Hz 사각파에 한쪽 ±10kW(가정)로 둔다. 설명용일 뿐 엔비디아의 시험 조건이 아니다."
          steps={[
            { label: "랙의 저장 에너지", expression: "65 × 72", result: "4,680J", reason: "GPU당 65J에 GPU 수 72를 곱했다." },
            { label: "반주기의 길이", expression: "1 ÷ 2", result: "0.5초", reason: "1Hz로 오르내리면 한 번 높은 구간이 0.5초다." },
            { label: "평탄하게 만들려 메울 에너지", expression: "10,000 × 0.5", result: "5,000J", reason: "높은 구간에서 10kW를 0.5초 동안 저장에서 꺼내야 하는 양." },
            { label: "비교", expression: "4,680 ÷ 5,000", result: "약 94%", reason: "65J로 이 정도의 출렁임을 거의 받을 수 있는 규모라는 감각이 잡힌다." },
          ]}
          conclusion="GPU당 65J은 몇 kW의 출렁임을 1초 안쪽으로 받아 내는 크기다. 출렁임을 없애는 장치가 아니라, 짧은 오르내림을 깎아 계통이 보는 변화 속도를 줄이는 장치인 셈이다."
          caveats={[
            "출렁임의 크기와 주기는 설명용 가정이며 엔비디아의 시험 조건이 아니다.",
            "엔비디아가 밝힌 피크 30% 감소는 같은 랙에서 저장 유무만 바꾼 단일 랙 비교다. 반복 횟수와 편차는 글에 없다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            이 방식의 요점은 시설 전체가 순간 최대가 아니라 평균에 가깝게 전기를 받도록 하는 데 있다. 계통과 발전기 쪽의 완충은 <Link to="/cs/gpu/dc-power-usage-billing#operations">전력 상한과 출렁임 운영</Link>에 따로 있으니 여기서는 되풀이하지 않는다. 랙 단위 배터리 백업 장치의 사양도 OCP에 올라와 있지만 본문은 읽지 않았으며, 슈퍼캐패시터 선반의 공급자 수치는 확인하지 못했다.
          </p>
        </div>
      </section>

      <section id="boundary" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 구리 45% 절감과 256분의 1은 어떻게 다른 숫자일까</h2>
        <ShortExplainer spec={COPPER_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            3절의 256분의 1은 같은 모선에 전류만 줄었을 때의 발열이다. 반면 엔비디아의 구리 45% 절감은 교류 415V 배전과 800V 직류를 견준 것이라 비교 대상부터 다르다. 같은 전력을 도체에 같은 전류밀도로 흘린다면, 교류 3상은 도체가 셋이고 직류는 둘이라는 점만으로 차이가 얼마나 날까? 직접 계산해 보자.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 구리 45%에 가까운 값이 나오는가"
          question="1MW를 교류 3상 415V와 직류 800V로 보낼 때 필요한 도체 단면의 비율은 얼마일까?"
          scope="같은 전류밀도이므로 단면이 전류에 비례한다고 둔다. 교류는 도체 3개(선간 전압 415V, 역률 가정), 직류는 도체 2개로 두며 접지, 중성선, 안전 여유는 따지지 않는다."
          steps={[
            { label: "교류 선전류(역률 1)", expression: "1,000,000 ÷ (1.732 × 415)", result: "1,391A", reason: "3상 전력은 √3 × 선간 전압 × 선전류다." },
            { label: "교류 도체 합계", expression: "1,391 × 3", result: "4,173A·도체", reason: "도체 셋에 각각 이 전류가 흐른다." },
            { label: "직류 도체 합계", expression: "1,250 × 2", result: "2,500A·도체", reason: "800V에서 1,250A가 도체 둘로 흐른다." },
            { label: "단면 비", expression: "1 − 2,500 ÷ 4,173", result: "약 40% 절감", reason: "역률이 0.95이면 교류 전류가 커져 약 43%가 된다." },
          ]}
          conclusion="도체 수와 전류만으로 40% 안팎이 나오니 엔비디아의 45%와 방향도 크기도 비슷하다. 하지만 같은 조건에서 구한 값이 아니므로 공급자 값을 검증한 것은 아니다."
          caveats={[
            "이 검산의 비교 조건은 이 글이 가정한 것이며 엔비디아가 쓴 조건이 아니다.",
            "256분의 1은 단면을 고정해 발열을 비교한 값, 40%는 같은 전류밀도로 단면을 비교한 값이라 서로 다른 질문의 답이다.",
          ]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            값마다 어떤 조건에서 나왔는지를 살펴야 공급자 주장을 가려 읽을 수 있다. 구리 45%와 효율 5%와 85%는 엔비디아, 효율 3%는 구글, 가속기 15~35% 추가는 마이크로소프트가 밝힌 값이고 모두 자기 설계에 대한 서술이다. 독립 기관이 같은 조건에서 비교한 값은 이번에 찾지 못했다.
          </p>
          <p className="leading-7">
            아직 비어 있는 질문도 있다. 직류 고전압은 사고 때 전류를 끊는 방식과 작업자 안전 절차가 교류와 달라서, 엔비디아조차 결함 감지와 시설 안전을 더 발전시켜야 할 영역으로 적었다. 남는 물음은 한국에서 이 전압대를 규정하는 안전 기준이 어떻게 되어 있느냐인데, 확인하지 못한 채다.
          </p>
        </div>
      </section>
    </>
  );
}
