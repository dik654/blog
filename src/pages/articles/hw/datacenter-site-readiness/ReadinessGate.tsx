import { Link } from "react-router-dom";
import GateViz from "./viz/GateViz";

export default function ReadinessGate() {
  return (
    <section id="readiness-gate" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">건물의 제약을 먼저 확인하고 설치 조건을 정한다</h2>
      <GateViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          결론은 확인 순서를 뒤집자는 것이다. 서버를 고른 다음 전산실이 되는지 살피는 대신, 건물이 이미 정해 놓은
          제약을 먼저 적고 그 안에서 고를 수 있는 서버를 찾는다. 바닥 허용치와 회로 용량, 냉각 방식은 바꾸기
          어렵고 서버는 바꾸기 쉽기 때문이다.
        </p>

        <p className="leading-7">
          첫 차례는 바닥의 분포 하중과 집중 하중 허용치이고, 이어서 지진 대응이 요구되는지와 어떤 고정이
          가능한지를 본다. 그다음 랙당 공급할 수 있는 회로 용량과 급전 경로 수를 확인하고, 전산실이 감당할 수 있는
          냉각 방식은 마지막에 확인한다.
        </p>

        <p className="leading-7">
          이 네 숫자가 정해지면 후보는 크게 좁아진다. 랙당 전력이 제한돼 있으면 한 랙에 넣는 섀시 수가 정해지고,
          공랭밖에 안 되면 고를 수 있는 가속기 전력 등급이 정해지며, 바닥 허용치는 랙을 몇 대, 어떤 간격으로
          놓을지를 정한다.
        </p>

        <p className="leading-7">
          거꾸로 진행했을 때 흔한 결말은 이렇다. 장비는 도착했는데 회로 증설에 몇 달이 걸리거나, 액체 냉각
          장비를 샀는데 분배 장치가 없거나, 랙을 놓을 위치가 구조상 제한된다. 셋 다 발주 전 한 시간의 확인이면
          피할 수 있다.
        </p>
      </div>

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          결국 서버 사양서의 숫자와 건물 도면의 숫자를 한 표에 놓는 것이 제안의 전부다. 섀시 지속 부하와 회로
          용량, 랙 총 무게와 바닥 허용치, 요구 냉각 방식과 전산실 설비, 랙 등급과 지역 기준을 짝지어 두면 어긋나는
          칸이 바로 보인다.
        </p>

        <p className="leading-7">
          주장하지 않는 것도 분명히 해 둔다. 구체적인 허용치와 요구 등급은 지역 기준과 건물마다 다르고, 여기 쓴
          숫자는 계산 방법을 보이려는 예시다. 실제 판정은 도면과 구조·전기 담당의 확인으로 해야 한다.
        </p>

        <p className="leading-7">
          가속기를 고르는 일 자체는{" "}
          <Link to="/cs/gpu/ai-accelerator-vendor-comparison">가속기 벤더 비교</Link>, CPU와 레인 예산은{" "}
          <Link to="/cs/gpu/server-cpu-lineup-comparison">서버 CPU 제품군</Link>, 랙 단위 전력 분배와 발열 계산은{" "}
          <Link to="/cs/gpu/hw-power-cooling">전력과 냉각</Link>에서 이어진다. 네 글을 함께 보면 노드 한 대를
          들이는 결정이 닫힌다.
        </p>
      </div>
    </section>
  );
}
