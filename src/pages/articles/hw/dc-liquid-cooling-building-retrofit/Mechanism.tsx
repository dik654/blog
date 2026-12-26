import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CAPTURE_POINT_SHORT, RESIDUAL_AIR_SHORT, RETROFIT_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 2(methods) → 3(residual) → 4(retrofit). 숫자는 ../dc-liquid-cooling-building-retrofit.tsx 머리 주석의 공유 숫자. */
export default function Mechanism() {
  return (
    <>
      <section id="methods" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 후면 도어, 칩 직접, 침지가 건물에 바라는 것</h2>
        <ShortExplainer spec={CAPTURE_POINT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            물로 열을 빼는 방법은 열을 어디서 잡느냐에 따라 셋으로 갈리고, 잡는 자리가 곧 건물에 요구하는 것을 바꾼다. 칩에서 잡을수록 물이 서버 가까이 들어오고, 랙 뒤에서 잡을수록 서버는 공랭 그대로다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식</th>
                <th className="py-2 pr-3">열을 잡는 곳</th>
                <th className="py-2 pr-3">건물이 받아야 하는 것</th>
                <th className="py-2">확인하지 못한 것</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">후면 도어 열교환기</td>
                <td className="py-2 pr-3">랙 뒷문의 냉수 코일이 배기를 식힘, 서버는 공랭</td>
                <td className="py-2 pr-3">랙 열까지 냉수 배관, 문이 붙는 만큼 늘어나는 열 간격</td>
                <td className="py-2">문 하나의 용량</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">칩 직접 수냉</td>
                <td className="py-2 pr-3">칩 위 콜드플레이트에 냉각수</td>
                <td className="py-2 pr-3">CDU와 2차 루프, 1차 루프 배관, 남는 공기 몫을 받을 공조</td>
                <td className="py-2">후속 랙의 CDU 용량 규정값</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">침지</td>
                <td className="py-2 pr-3">서버를 유체 통에 담금</td>
                <td className="py-2 pr-3">통을 놓을 바닥과 유체를 다루는 설비</td>
                <td className="py-2">통의 바닥 하중</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            후면 도어는 이중마루 송풍을 보완하거나 대신하는 밀착형 코일이며, ASHRAE 백서는 도어가 붙는 만큼 랙 열의 간격을 더 잡아야 할 수 있다고 적는다. 서버를 바꾸지 않아도 되니 개조에 가장 덜 걸리지만, 문 하나가 받는 열의 크기는 이번에 확인하지 못했다.
          </p>
          <p className="leading-7">
            칩 직접 수냉은 앞 절의 두 물길을 모두 요구한다. 침지는 서버를 통째로 유체에 담그는 방식이라 운영 세부가 <Link to="/cs/gpu/dc-cooling-operations#operations">냉각 운영</Link> 쪽에 가깝고, 통을 놓을 바닥의 하중은 공급자 공개 자료로 확인하지 못해 이 글에서 숫자를 쓰지 않았다. 세 방식의 열 포착 지점을 비교하는 설명은 <Link to="/cs/gpu/b300-rack-power-cooling#names">B300 랙 전력·냉각</Link>에도 있다.
          </p>
          <p className="leading-7">
            NVL72급 AI 랙은 칩 직접 수냉을 쓰니 열이 모두 물로 갈 것 같지만, 실제로는 일부가 공기로 남는다.
          </p>
        </div>
      </section>

      <section id="residual" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 수랭 랙에도 공기로 나가는 열이 남는다</h2>
        <ShortExplainer spec={RESIDUAL_AIR_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            QCT의 GB200 NVL72용 랙 냉각 자료(공급자 사양)는 랙 하나에서 액체가 115kW, 공기가 17kW를 가져가고 냉각수는 최대 분당 130L가 흐른다고 적는다. 17 ÷ (115 + 17)은 약 13%이니 열의 8분의 1이 공기로 나가는 셈이다.
          </p>
          <p className="leading-7">
            칩만 물로 식히기 때문이다. 같은 자료는 SSD와 M.2 보드와 NIC 같은 부품은 공랭이라고 밝히며, 랙이 50대 모인 홀이면 850kW(17 × 50, 가정)가 여전히 공기로 나간다. 수냉 랙만 있는 방이라 공조가 필요 없다고 여기면 이 열이 갈 곳이 없다.
          </p>
          <p className="leading-7">
            랙 전력의 표기도 자료마다 다르다. NVIDIA의 DGX GB200 가이드는 랙 전력을 약 120kW로, Supermicro는 동작 전력 125~135kW로 적고 QCT는 115 + 17 = 132kW인데, 각각 최대와 평균과 조건이 다를 수 있어 서로 맞춰 하나의 값으로 묶지 않았다. 이 글은 위 숫자를 예시로만 쓴다.
          </p>
          <p className="leading-7">
            그래서 수냉 홀에서도 공기 설비는 줄어들 뿐 사라지지 않는다. 얼마나 남아야 하는지는 랙 수에 공기 몫을 곱해 센다. 이제 기존 건물에 이런 랙을 넣을 때 무엇이 막히는지로 넘어가 보자.
          </p>
        </div>
      </section>

      <section id="retrofit" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 기존 건물이 받아 주지 못하는 네 곳</h2>
        <ShortExplainer spec={RETROFIT_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            ASHRAE의 2021년 백서는 이미 지어진 센터에 수냉을 처음 넣을 때 마주치는 걸림돌을 꼽는다. 그 가운데 배관 경로, 바닥, 천장, 계약서 네 곳을 차례로 본다.
          </p>
          <p className="leading-7">
            첫 번째는 배관 경로다. 큰 규모의 수냉은 배관을 전산실 깊숙이 들이는 일이며, 백서는 머리 위로 지나갈 때 배관이 통로 위에 있어야 하고 분기 배관은 양쪽 열을 함께 맡도록 키워야 한다고 말한다. 접속부가 중요하거나 비싼 장비 위를 지날 때의 대비도 권하지만 추출한 문장이 끊겨 구체 조치는 확인하지 못했다. 전력·냉각·네트워크 트레이와도 같은 천장 공간을 다툰다.
          </p>
          <p className="leading-7">
            바닥도 걸린다. 백서는 밀도를 높이는 오래된 시설이 바닥 하중 때문에 겉보기보다 빈 공간이 많아질 수 있고, 랙의 치수뿐 아니라 무게도 받아야 한다고 적는다. 1,500kg 랙이 5kPa 바닥에서 랙당 약 3m²를 차지하는 계산은 <Link to="/cs/gpu/dc-floor-load-structure#design-values">바닥은 몇 톤을 받나</Link>에서 했다.
          </p>
          <p className="leading-7">
            천장 쪽은 높이가 문제다. 랙 높이 2,236mm(Supermicro 사양)와 TIA-942 초판 해설의 최소 천장 8.5ft(약 2.6m)를 놓으면 랙 위에 0.36m만 남아서, 버스웨이와 헤더 배관과 트레이가 들어갈 자리를 만들려면 층고를 올려야 한다. 실제 신축의 층고 통계는 찾지 못했다.
          </p>
          <p className="leading-7">
            마지막은 계약서다. 같은 백서는 코로케이션(남의 센터에 랙을 빌리는 방식)의 서비스 수준 약정이 랙 가까이로 물을 들이지 못하게 써 둔 곳이 있을 수 있다고 한다. 그러면서 그것이 1차 물을 들이는 것을 꺼리는 것인지 물 기반 2차 유체가 장비 위에 놓이는 것을 꺼리는 것인지는 분명치 않다고 덧붙인다. 물이 안 된다면 유전체(전기가 통하지 않는 유체)를 쓰는 냉각을 고려할 수 있다고도 적는다.
          </p>
          <p className="leading-7">
            전기도 따라온다. 백서는 수냉으로 밀도가 오르다 보면 회로 전압을 208V에서 480V로 올리는 편이 유리해지는 변곡점이 온다고 쓰는데, 미국 기준의 서술이다. 위의 네 곳은 지은 뒤에 고치기 어렵다는 점에서 한 묶음이어서, 신축은 처음부터 이 요구를 받아 짓고 개조는 하나씩 협상해야 한다는 것이 이 글의 해석이다.
          </p>
        </div>
      </section>
    </>
  );
}
