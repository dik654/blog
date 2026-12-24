import ShortExplainer from "@/components/viz/ShortExplainer";
import { QUBIT_CLOCK_SHORT } from "./viz/clock.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 4(platforms) → 5(clock). 수치는 2026-12-24에 논문 초록을 직접 열어 확인한 보고값이며 머리 주석은 ../qubit-hardware-metrics-and-platforms.tsx. */
export default function Platforms() {
  return (
    <>
      <section id="platforms" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 여섯 방식은 큐비트로 쓰는 물리량이 서로 다릅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            초전도 큐비트는 칩 위에 만든 전기 발진 회로입니다. 축전기와 조셉슨 접합(초전도체 두 조각 사이의 아주 얇은 절연막)으로 이루어지고, 접합이 에너지 계단의 간격을 조금씩 다르게 만들어 가장 낮은 두 단만 골라 0과 1로 쓸 수 있습니다. 크기는 수백 마이크로미터라 눈에 보입니다.
          </p>
          <p className="leading-7">
            게이트는 약 5 GHz의 마이크로파 펄스로 걸고, 5 GHz의 에너지는 온도로 약 0.24 K에 해당하므로 열이 큐비트를 들뜨게 하지 않으려면 0.01 K 안팎의 희석 냉동기에 넣습니다. 보고된 값으로, 표면 부호 실험의 한 주기는 1.1 마이크로초였고 연구용 단일 소자의 T1은 탄탈 막과 고저항 실리콘 기판으로 최대 1.68 밀리초에 이르렀습니다.
          </p>
          <p className="leading-7">
            이온 트랩은 전자 하나를 뗀 원자를 진공 속 전극의 진동 전기장이 만든 그릇에 띄웁니다. 모든 이온이 자연이 만든 같은 큐비트라 제작 편차가 없고, 같은 그릇의 이온들이 서로 밀며 함께 흔들리는 것을 매개로 두 이온을 얽습니다. 한 연구팀은 바륨 이온 98개 장치에서 2큐비트 게이트 오류 평균 7.9×10⁻⁴를 보고했습니다.
          </p>
          <p className="leading-7">
            중성 원자는 전하 없는 원자를 렌즈로 모은 레이저 초점(광 핀셋)에 하나씩 붙잡아 격자로 늘어놓습니다. 2큐비트 게이트는 원자를 아주 부풀어 오른 상태로 잠깐 올려, 이웃이 부풀면 나는 못 올라간다는 조건부 동작으로 만듭니다. 한 실험은 약 12,000개 자리에 원자 6,100개 넘게 가두고 결맞음 12.6초를 보고했고, 다른 실험은 게이트 충실도 99.854%(손실을 걸러 내면 99.941%)를 보고했습니다.
          </p>
          <p className="leading-7">
            광자 방식은 빛 알갱이가 두 경로 중 어디에 있는지를 큐비트로 씁니다. 1큐비트 게이트는 쉽지만 광자끼리는 서로 영향을 주지 않아 2큐비트 게이트가 어렵습니다. 그래서 게이트를 차례로 거는 대신 작은 얽힘 덩어리를 많이 만들고 두 광자를 함께 재는 융합 측정으로 이어 붙이는데, 융합은 확률적으로 실패해 여러 번 시도해 성공한 것을 고르는 스위치가 필요합니다.
          </p>
          <p className="leading-7">
            한 광집적 연구는 상태 준비·측정 99.98%, 독립 광원 간섭 가시도 99.50%, 2큐비트 융합 99.22%, 칩 간 연결 99.72%를 보고했는데 모두 손실을 뺀 수치입니다. 광자는 손실이 지배적인 오류라서 이 값만으로 방식을 평가할 수 없습니다.
          </p>
          <p className="leading-7">
            실리콘 스핀은 트랜지스터와 같은 구조 위에 전극 전압으로 작은 우물(양자점)을 만들고 전자 하나의 스핀 방향을 0과 1로 씁니다. 300 mm 반도체 공정으로 만든 2큐비트 소자가 모든 연산 충실도 99% 초과, 준비·측정 99.9% 초과, T1 6.3초, 스핀 메아리 T2 803 마이크로초를 보고했습니다. 99% 초과는 오류가 1% 미만이라는 뜻이어서 문턱 근처이지 한참 아래가 아닙니다.
          </p>
          <p className="leading-7">
            위상 큐비트는 초전도체와 반도체 나노선 양 끝에 생긴다는 특수한 상태 한 쌍에 정보를 나눠 담아, 한쪽 끝만 건드리는 잡음으로는 정보가 바뀌지 않게 하려는 발상입니다. 한 대형 공급자가 2025년에 단일 큐비트, 2큐비트, 8큐비트, 논리 큐비트 2개로 이어지는 네 장치 세대의 로드맵을 논문으로 냈는데, 로드맵 초록은 실험 결과가 아니라 계획입니다.
          </p>
          <p className="leading-7">
            이 방식은 중첩이 유지되는 시간이나 게이트 충실도가 공개된 적이 없어 다른 방식과 같은 표에 숫자를 넣을 수 없습니다. 하드웨어 수준의 보호라는 발상 자체는 타당하고, 실증이 논쟁 중이라는 정도로만 적습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">방식</th>
                <th className="py-2 pr-3">큐비트의 실체</th>
                <th className="py-2 pr-3">연결</th>
                <th className="py-2 pr-3">한 주기</th>
                <th className="py-2 pr-3">이 글이 확인한 보고값</th>
                <th className="py-2">큰 병목</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">초전도</td>
                <td className="py-2 pr-3">칩 위 발진 회로</td>
                <td className="py-2 pr-3">평면 이웃</td>
                <td className="py-2 pr-3">약 1 µs</td>
                <td className="py-2 pr-3">주기 1.1 µs, 소자 T1 1.68 ms</td>
                <td className="py-2">배선·냉각</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">이온 트랩</td>
                <td className="py-2 pr-3">떠 있는 이온</td>
                <td className="py-2 pr-3">전부(운반)</td>
                <td className="py-2 pr-3">느림(밀리초대 추정)</td>
                <td className="py-2 pr-3">2큐비트 오류 7.9×10⁻⁴, 98개</td>
                <td className="py-2">속도, 트랩 확장</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">중성 원자</td>
                <td className="py-2 pr-3">광 핀셋 속 원자</td>
                <td className="py-2 pr-3">이동으로 임의</td>
                <td className="py-2 pr-3">측정 1 ms 가정(추정서)</td>
                <td className="py-2 pr-3">충실도 99.854%, 6,100개 가둠</td>
                <td className="py-2">속도, 원자 손실</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">광자</td>
                <td className="py-2 pr-3">빛 알갱이의 경로</td>
                <td className="py-2 pr-3">광섬유로 임의</td>
                <td className="py-2 pr-3">해당 없음(융합)</td>
                <td className="py-2 pr-3">융합 99.22%(손실 제외)</td>
                <td className="py-2">손실</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">실리콘 스핀</td>
                <td className="py-2 pr-3">양자점 속 전자 스핀</td>
                <td className="py-2 pr-3">이웃</td>
                <td className="py-2 pr-3">확인하지 못함</td>
                <td className="py-2 pr-3">연산 99% 초과, T1 6.3 s</td>
                <td className="py-2">균일성·배선</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">위상(주장)</td>
                <td className="py-2 pr-3">나노선 양 끝의 상태 쌍</td>
                <td className="py-2 pr-3">-</td>
                <td className="py-2 pr-3">-</td>
                <td className="py-2 pr-3">공개된 게이트 수치 없음</td>
                <td className="py-2">실증</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표를 읽는 법은 한 가지입니다. 세로로 비교할 수 있는 칸은 별로 없고, 같은 행을 가로로 읽어 어떤 지표가 그 방식의 자랑이고 어떤 지표가 그 방식의 병목인지를 보는 것입니다.
          </p>
        </div>
      </section>

      <section id="clock" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 빠른 시계와 느린 시계는 위협의 모양까지 바꿀 수 있습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            한 주기의 길이를 시계 속도라 부르면 초전도와 광자는 빠른 시계, 이온과 원자는 느린 시계에 놓입니다. 2026년의 한 타원곡선 자원 추정서는 이 둘을 구분하는 것이 중요하다고 초록에서 밝히고, 빠른 시계인 초전도 장치에서 물리 오류 10⁻³과 평면 연결을 가정하면 256비트 타원곡선 키를 분 단위에 물리 큐비트 50만 개 미만으로 풀 수 있는 회로를 제시합니다.
          </p>
        </div>
        <ShortExplainer spec={QUBIT_CLOCK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림은 구조가 같다는 가정에서 시간이 그대로 1,000배가 되는 극단입니다. 실제 느린 시계 설계는 연결이 자유로운 부호와 병렬화로 이 격차를 줄이려 하고, 한 원자 모듈형 추정서는 인수분해에 필요한 물리 큐비트를 약 50만 개로 적었지만 초록에는 절대 시간이 없어 소요 시간을 확인하지 못했습니다.
          </p>
          <p className="leading-7">
            위협의 모양이 갈린다는 말은 이 시간 차이에서 나오는 추론입니다. 키 하나를 분 단위로 풀 수 있는 기계라면 전송 중인 거래의 서명이 과녁이 될 수 있고, 며칠 이상 걸리는 기계라면 오래 공개된 키부터 노릴 것입니다. 이 구분이 맞는지는 방식별 추정서가 더 나와야 알 수 있습니다.
          </p>
        </div>
      </section>
    </>
  );
}
