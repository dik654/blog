import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BUDGET_SHORT } from "./viz/budget.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: 5(link-budget, 그림 B와 손계산). 숫자: 송신 최소 -2.9, 수신 최소 -5.9, 허용 손실 3dB, (가정) 0.4dB/km·0.5dB/쌍. */
export default function Budget() {
  return (
    <section id="link-budget" data-teach-level="5" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 500m라고 적혀 있어도 닿지 않는 이유: 손실 예산</h2>
      <div className={PROSE}>
        <p className="text-lg leading-8">
          DR4는 500m까지 간다고 했는데 건물 안에서 80m짜리 선이 안 올라오는 일이 실제로 생깁니다. 거리 숫자는 광섬유가 먹는 빛만 센 것이 아니라, 중간 패치 패널과 커넥터가 먹는 몫까지 포함한 허용 손실 안에서의 숫자이기 때문입니다.
        </p>
        <p className="leading-7">
          Cisco의 400G 모듈 표에는 송신 세기와 수신 세기가 레인당 최솟값과 최댓값으로 적혀 있습니다. DR4는 송신 최소가 -2.9 dBm이고 수신 최소가 -5.9 dBm이며, 같은 표의 최대 허용 손실이 3 dB입니다. 두 최솟값을 빼면 3.0이라, 이 표의 허용 손실은 &quot;가장 약하게 보내도 가장 약하게 받을 수 있는 간격&quot;으로 읽으면 됩니다.
        </p>
      </div>
      <ShortExplainer spec={BUDGET_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          같은 방식으로 다른 모듈도 맞춰 보면 FR4는 -3.2에서 -7.3을 빼 약 4.1이고 표에는 4 dB, LR4는 -2.7에서 -9.0을 빼 6.3이고 표에도 6.3 dB, SR8은 -6.5에서 -8.4를 빼 1.9이고 표에도 1.9 dB입니다. 거리가 길수록 허용 손실이 큰 순서(DR4 3, FR4 4, LR4 6.3)이고 다중 모드 SR8이 가장 빡빡합니다.
        </p>
        <p className="leading-7">
          예산은 두 군데에서 줄어듭니다. 광섬유 자체는 길이에 비례해 빛을 먹는데 단일 모드에서는 킬로미터당 몇 분의 1 dB 정도이고, 커넥터가 맞물린 곳마다 생기는 손실은 아래 가정에서 이쪽이 훨씬 큽니다. 아래 계산의 0.4 dB/km와 0.5 dB는 설명용 가정이므로, 실제 값은 케이블과 패치 패널 데이터시트에서 가져와야 합니다.
        </p>
      </div>
      <CalculationWalkthrough
        title="DR4 링크의 손실 예산(가정)"
        question="허용 손실 3 dB 안에 패치 패널 연결점이 몇 쌍까지 들어갈까?"
        scope="Cisco 400G DR4 표의 값(송신 최소 -2.9 dBm, 수신 최소 -5.9 dBm, 허용 손실 3 dB)에 설명용 가정 두 개를 더합니다. 단일 모드 광섬유 0.4 dB/km, 맞물린 커넥터 한 쌍 0.5 dB, 거리는 300m입니다."
        steps={[
          { label: "허용 손실", expression: "-2.9 - (-5.9)", result: "3.0 dB", reason: "송신 최소에서 수신 최소를 빼면 공급자 표의 최대 허용 손실과 같습니다." },
          { label: "광섬유 몫", expression: "0.3 km × 0.4 dB/km", result: "0.12 dB", reason: "300m는 예산 3 dB 가운데 거의 쓰지 않습니다." },
          { label: "연결점 4쌍", expression: "4쌍 × 0.5 dB", result: "2.0 dB", reason: "패치 패널을 두 번 거치는 경로에서 커넥터가 맞물린 곳을 모두 세면 네 쌍이라고 가정합니다." },
          { label: "남는 값", expression: "3.0 - (0.12 + 2.0)", result: "0.88 dB", reason: "먼지와 노후, 케이블 교체 때의 오차를 견딜 몫입니다." },
          { label: "연결점 한계", expression: "(3.0 - 0.12) ÷ 0.5", result: "5.76 → 5쌍", reason: "6쌍이면 3.12 dB로 예산을 넘으니 5쌍까지이고, 이때 남는 값은 0.38 dB입니다." },
          { label: "FR4 1.5km", expression: "(4 - 0.6) ÷ 0.5", result: "6.8 → 6쌍", reason: "허용 손실이 4 dB로 늘어도 광섬유가 0.6 dB를 먹어 연결점은 1쌍 늘어난 정도입니다." },
        ]}
        conclusion="DR4는 300m에서도 연결점 5쌍이 한계라서, 거리보다 패치 패널을 몇 번 거치는지가 먼저 예산을 씁니다."
        caveats={["0.4 dB/km와 0.5 dB는 설명용 가정이고 실제 값은 케이블 데이터시트로 바꿔야 합니다.", "허용 손실은 합격선이지 보장치가 아니라서 남는 값 없이 설계하지 않습니다."]}
      />
      <div className={PROSE}>
        <p className="leading-7">
          다중 모드 SR 쪽은 사정이 조금 다릅니다. SR8이 OM4에서 100m를 넘지 못하는 것은 손실보다 빛이 섬유 안에서 퍼지는 정도 때문이라, 허용 손실이 남아 있어도 거리를 늘릴 수 없다고 합니다. OM3에서 OM4로 바뀔 때 거리가 늘어나는 것도 같은 이유로 설명되는데, 일반적으로 알려진 설명일 뿐 이번에 연 문서에서 확인한 것은 아니고 퍼짐 정도의 수치도 열어 보지 못했습니다.
        </p>
        <p className="leading-7">
          10G 모듈의 같은 표를 보면 SFP-10G-SR의 송신 최소가 -7.3 dBm이고 수신 최소가 -9.9 dBm이니 2.6 dB, SFP-10G-LR은 -8.2에서 -14.4를 빼 6.2 dB입니다. 이 두 값은 공급자가 손실 예산으로 적은 것이 아니라 제가 두 줄을 뺀 근삿값이니, 설계에는 쓰지 말고 감각을 잡는 데만 쓰십시오.
        </p>
      </div>
      <RefTable
        caption="송신 최소에서 수신 최소를 뺀 값과 공급자 표의 허용 손실(Cisco 400G 광 모듈 표)"
        head={["모듈", "송신 최소 - 수신 최소", "표의 최대 허용 손실"]}
        rows={[
          ["400G SR8", "-6.5 - (-8.4) = 1.9 dB", "1.9 dB"],
          ["400G DR4", "-2.9 - (-5.9) = 3.0 dB", "3 dB"],
          ["400G FR4", "-3.2 - (-7.3) = 4.1 dB", "4 dB"],
          ["400G LR4", "-2.7 - (-9.0) = 6.3 dB", "6.3 dB"],
        ]}
      />
    </section>
  );
}
