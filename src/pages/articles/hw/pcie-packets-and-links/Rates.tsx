import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import RateBarsViz from "./viz/RateBarsViz";
import { PCIE_LANE_MATH_SHORT, PCIE_ROUTING_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 6(routing) → 7(rate-table) → 8(overhead). 세대별 값은 위키백과 PCIe 비교표(2026-12-25 확인), x4·x8·6세대 레인 곱은 계산. */
export default function Rates() {
  return (
    <>
      <section id="routing" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 주소로 가고 번호로 돌아오는 패킷</h2>
        <ShortExplainer spec={PCIE_ROUTING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            튜토리얼에 따르면 길 찾는 방식은 패킷 종류마다 다르다. 메모리와 I/O 요청은 주소로 가고, 완료를 비롯한 나머지 대부분은 번호(보낸 이 번호)로 가며, 일부 메시지만 묵시적으로 간다. 주소로 가는 대표가 4절의 쓰기라면, 번호로 돌아오는 대표는 무엇일까? 5절의 완료다.
          </p>
          <p className="leading-7">
            주소로 간다는 것은 스위치가 패킷의 주소를 보고 자기 아래 어느 포트로 보낼지 정한다는 뜻이다. 스위치마다 아래쪽 포트 밑 장치들의 메모리 창이 차지한 주소 범위를 알고 있고, 들어온 주소가 어느 범위에도 안 들면 위로 올린다고 알려져 있다.
          </p>
          <p className="leading-7">
            다만 이 포트별 범위 규칙은 규격 원문을 열지 못해 일반적인 설명으로만 적는다. 2절 나무 그림의 마지막 장면이 이 규칙에서 나온다.
          </p>
          <p className="leading-7">
            P2P(장치끼리 직접 주고받기)가 되는 까닭이 여기 있다. NIC가 GPU의 메모리 창 안 주소로 쓰기 패킷을 내면, 둘이 매달린 스위치가 그 주소를 GPU 쪽 포트 범위에서 찾아 꺾는다.
          </p>
          <p className="leading-7">
            이 길에 IOMMU 같은 문지기가 끼면 사정이 달라지는데 그것은 뒤따르는 글들에서 다룬다. GPU가 자기 메모리를 BAR라는 창으로 내놓는 방식은 앞 글의 <Link to="/cs/gpu/device-addresses-and-pinning#bus-address">버스 주소 이야기</Link>와 이어진다.
          </p>
        </div>
      </section>

      <section id="rate-table" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 레인과 세대로 곱하는 처리량 표</h2>
        <ShortExplainer spec={PCIE_LANE_MATH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            링크의 폭 x16은 레인이 16줄이라는 뜻이고, 세대는 레인 한 줄의 전송 속도를 정한다. 아래 표는 위키백과 비교표의 값(전송률, 부호화 방식, 레인당 처리량)에 레인 수를 곱한 것이다.
          </p>
          <p className="leading-7">
            부호화는 전송하는 비트 가운데 일부를 신호 균형용으로 쓰는 방식이다. 1·2세대의 8b/10b는 80%, 3~5세대의 128b/130b는 약 98.5%만 데이터다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">세대</th>
                <th className="py-2 pr-3">레인당 전송률</th>
                <th className="py-2 pr-3">부호화</th>
                <th className="py-2 pr-3">레인당</th>
                <th className="py-2 pr-3">x4</th>
                <th className="py-2 pr-3">x8</th>
                <th className="py-2">x16</th>
              </tr>
            </thead>
            <tbody className="align-top">
              {[
                ["1", "2.5GT/s", "8b/10b", "0.25", "1.0", "2.0", "4"],
                ["2", "5GT/s", "8b/10b", "0.5", "2.0", "4.0", "8"],
                ["3", "8GT/s", "128b/130b", "0.985", "3.94", "7.88", "15.75"],
                ["4", "16GT/s", "128b/130b", "1.969", "7.88", "15.75", "31.51"],
                ["5", "32GT/s", "128b/130b", "3.938", "15.75", "31.51", "63.02"],
                ["6", "64GT/s", "PAM4, FLIT", "7.563", "30.3", "60.5", "121"],
              ].map((row) => (
                <tr key={row[0]} className="border-b">
                  {row.map((cell, i) => (
                    <td key={i} className="py-2 pr-3 tabular-nums">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-sm text-muted-foreground">
            단위는 한 방향 GB/s이고 패킷 헤더와 확인 패킷을 빼기 전의 값이다. 레인당과 x16은 위키백과 표, x4·x8은 레인당 값에 4와 8을 곱한 계산이며 6세대 x4·x8도 같은 곱이다(2026-12-25).
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            레인 한 줄은 전송률 × 부호화 비율 ÷ 8이다. 4세대라면 16 × 128/130 ÷ 8 = 1.969GB/s이고, 16줄이면 1.969 × 16 = 31.51이 된다.
          </p>
          <p className="leading-7">
            6세대는 부호화 대신 256바이트 고정 덩어리(FLIT)를 쓴다. 위키백과 설명으로는 그 안의 242바이트가 데이터와 TLP·DLLP를 싣는 몫이라 8 × 242/256 = 7.563GB/s가 나온다. 헤더가 FLIT 안에 이미 들어 있으니 다음 절의 계산을 그대로 옮기면 안 된다.
          </p>
        </div>
      </section>

      <section id="overhead" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 31.5GB/s는 헤더를 빼기 전의 천장</h2>
        <RateBarsViz />
        <div className={PROSE}>
          <p className="leading-7">
            표의 값은 링크가 비트를 나르는 속도일 뿐 응용이 받는 속도가 아니다. 패킷마다 헤더와 링크 계층의 덧붙임이 따라가는데, 그 크기가 값 크기에 비해 작지 않기 때문이다.
          </p>
          <p className="leading-7">
            3세대 이후 패킷 덧붙임의 정확한 바이트 수는 규격 원문을 열지 못했다. 그래서 아래에서는 패킷당 24바이트(64비트 주소 헤더 16바이트에 프레이밍·일련번호·링크 CRC 합 8바이트)를 가정하고 효율이 어떻게 갈리는지만 본다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 헤더를 빼면 4세대 x16은 몇 GB/s일까"
          question="최대 페이로드 크기별 효율과 4·5세대 x16에 남는 처리량은 얼마이고, 100·200·400·800Gb/s 네트워크와 견주면 어떨까?"
          scope="설명용 가정이다. 패킷당 덧붙임은 24바이트, 한 방향이며 완료·확인 패킷과 정렬 부호는 넣지 않았다. 4세대 x16 31.508, 5세대 x16 63.015GB/s는 7절 표의 값이다."
          steps={[
            {
              label: "페이로드 128바이트의 효율",
              expression: "128 ÷ (128 + 24)",
              result: "약 84.2%",
              reason: "패킷이 작을수록 같은 덧붙임이 더 큰 몫을 차지한다.",
            },
            {
              label: "페이로드 256바이트의 효율",
              expression: "256 ÷ (256 + 24)",
              result: "약 91.4%",
              reason: "튜토리얼이 든 흔한 값 128, 256, 512바이트 가운데 중간 크기다.",
            },
            {
              label: "페이로드 512바이트의 효율",
              expression: "512 ÷ (512 + 24)",
              result: "약 95.5%",
              reason: "패킷이 클수록 덧붙임의 몫은 줄지만, 장치가 그 크기를 허용해야 쓸 수 있다.",
            },
            {
              label: "4세대 x16, 256바이트일 때",
              expression: "31.508 × 0.914",
              result: "약 28.8GB/s",
              reason: "31.5GB/s는 헤더를 빼기 전의 천장이라 256바이트 패킷이면 실제로는 이 정도까지만 오른다. 128바이트면 26.5, 512바이트면 30.1이다.",
            },
            {
              label: "200Gb/s와 400Gb/s의 크기",
              expression: "200 ÷ 8, 400 ÷ 8",
              result: "25GB/s, 50GB/s",
              reason: "네트워크 속도는 비트 단위여서 8로 나눠야 단위가 맞는다. 4세대 x16의 28.8은 200G(25)를 담지만 400G(50)는 못 담는다.",
            },
            {
              label: "5세대 x16, 256바이트일 때",
              expression: "63.015 × 0.914",
              result: "약 57.6GB/s",
              reason: "400G(50)는 담아도 800Gb/s(100GB/s)는 못 담는다. 여유는 50 대비 약 15%인데 완료와 확인 패킷을 더 빼면 줄어든다.",
            },
          ]}
          conclusion="31.5GB/s와 63.0GB/s는 헤더를 빼기 전의 천장이다. 256바이트 패킷 기준으로는 약 28.8GB/s와 57.6GB/s가 남아서, 4세대 x16은 200G까지, 5세대 x16은 400G까지 담는다."
          caveats={[
            "덧붙임 24바이트와 효율은 가정이며 실제 값은 세대와 장치 설정마다 다르다. 그러니 정확한 한 값으로 읽지 말고, 패킷 크기에 따라 천장의 84~96% 안쪽이라는 범위로만 읽어야 한다.",
            "6세대는 FLIT 방식이라 이 식을 쓰지 않는다. 완료 패킷이 반대 방향으로 흐르는 읽기 중심 작업은 방향별 몫이 다르게 나온다.",
          ]}
        />
      </section>
    </>
  );
}
