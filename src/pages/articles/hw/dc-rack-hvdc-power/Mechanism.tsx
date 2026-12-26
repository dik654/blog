import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SIDECAR_POWER_SHORT } from "./viz/sidecar.shorts";
import { CLAIMS_HEAD_SHORT } from "./viz/claims.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(claims) → 3(sidecar). 54V 한계 수치는 모두 엔비디아의 주장이고 독립 검증이 아니다. */
export default function Mechanism() {
  return (
    <>
      <section id="claims" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 50V 방식이 어디서 한계에 닿는다고들 하나</h2>
        <ShortExplainer spec={CLAIMS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            지금의 NVL72는 랙 안 전력 선반 8개가 교류를 50~51V 직류로 바꾸고(개당 입력 33kW, N+N 이중화), 선반에서 GPU 트레이까지는 모선이 전류를 나른다. 랙 약 120kW를 50V로 나누면 2,400A이니, 앞 절의 20,000A와 견주면 십분의 일 남짓한 규모다.
          </p>
          <p className="leading-7">
            엔비디아는 2025년 5월 글에서 랙이 200kW를 넘으면 이 방식이 물리적 한계에 닿기 시작한다고 주장한다. MW급 Kyber를 54V로 하면 전력 선반만 64U(랙 높이 단위)를 차지해 컴퓨트를 넣을 자리가 없고, 1MW 랙 하나의 54V 모선에는 구리가 최대 200kg 든다는 것이다.
          </p>
          <p className="leading-7">
            같은 글은 800V 직류가 같은 굵기의 도체로 전송 전력을 85% 늘리고, 현재 54V 방식보다 종단 효율을 최대 5% 높이며, 구리를 45% 줄인다고 말한다. 모두 "최대"나 "목표"가 붙은 공급자의 서술이며, 조건과 측정 방법은 글에 자세히 없다.
          </p>
          <p className="leading-7">
            그래서 이 숫자들은 방향만 가리키는 신호로 받고, 값 자체는 "엔비디아가 주장한다"로만 적는다. 전압을 올리면 얼마나 줄어드는지는 식으로 직접 확인할 수 있으니 구리 45%가 어떤 비교에서 나올 수 있는지는 7절에서 따져 보자.
          </p>
        </div>
      </section>

      <section id="sidecar" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 변환 장치를 랙 옆으로 빼고, 전압은 400V와 800V로 갈린다</h2>
        <ShortExplainer spec={SIDECAR_POWER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            전압을 올리면 문제가 하나 따라온다. 교류를 직류로 바꾸는 전력 선반이 랙 안에 있는 한, 랙이 커질수록 선반이 GPU 자리를 먹는다. 그래서 변환 장치를 IT 랙 옆의 별도 랙(옆 랙, 영어로 sidecar)으로 빼고 거기서 고전압 직류를 IT 랙으로 보내는 구성이 나온다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            구글은 2025년 OCP EMEA 행사에서 48V에서 ±400V 직류로 옮겨 IT 랙을 100kW에서 1MW까지 키우겠다고 밝혔다. 첫 구현이 교류-직류 옆 랙인데, 구글의 설명으로는 이렇게 전력 부품을 IT 랙에서 빼면 종단 효율이 약 3% 좋아지고 IT 랙 전체를 가속기에 쓸 수 있다. 400V를 고른 이유로는 전기차 부품 공급망을 쓸 수 있다는 점을 든다.
          </p>
          <p className="leading-7">
            마이크로소프트는 메타와 함께 만든 Mt Diablo를 같은 방향으로 소개한다. 분리한 400V 직류 전원 장치를 수백 kW에서 1MW까지 키울 수 있고 서버 랙당 AI 가속기를 15~35% 더 넣을 수 있다고 한다. 다만 마이크로소프트 글은 기준과 시험 조건을 적지 않았으며, 1MW는 전원 장치의 확장 범위를 말한 것이지 랙의 전력이 1MW라는 뜻이 아니다.
          </p>
          <p className="leading-7">
            엔비디아의 선택은 800V다. 2025년 GTC에서 Rubin Ultra GPU 576개를 한 Kyber 랙에 넣는 800V 옆 랙을 전시했고, 800V 직류가 1MW IT 랙을 2027년부터 지원한다고 말한다. 같은 글은 결함 감지와 시설 안전 같은 일이 더 혁신해야 할 영역으로 남아 있음도 인정한다.
          </p>
          <p className="leading-7">
            전압이 하나로 정해진 것은 아니다. 개방 하드웨어 단체 OCP의 Open Rack 문서 목록에는 Mt Diablo 분리형 전력 랙 사양 V1.0.0과 ±400V에서 50V로 바꾸는 18kW 전원 장치, 100kW와 160kW 직류 전력 선반 사양이 올라와 있다. 확인한 것은 목록의 제목뿐이고 본문은 읽지 않아서, 사양의 구체 값은 적지 않았다.
          </p>
          <p className="leading-7">
            랙 안에서 GPU 부하가 출렁이는 문제는 전압과 별개로 남는다. 랙 안에서 완충하는 방법은 다음 절에서 보고, 계통 쪽에서 받아 내는 방법은 <Link to="/cs/gpu/dc-power-usage-billing#operations">데이터센터 전기요금</Link>에 이미 있다.
          </p>
        </div>
      </section>
    </>
  );
}
