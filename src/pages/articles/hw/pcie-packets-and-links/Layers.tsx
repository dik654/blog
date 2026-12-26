import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { PCIE_WRITE_PACKET_SHORT } from "./viz/packet.shorts";
import { PCIE_LAYERS_SHORT, PCIE_READ_TRIP_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(layers) → 4(write-packet) → 5(read). 근거는 공개 튜토리얼(Xillybus PCIe TLP 입문)과 위키백과 PCIe(2026-12-25 확인). 규격 원문은 열지 못했다. */
export default function Layers() {
  return (
    <>
      <section id="layers" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 패킷 하나가 지나는 세 층</h2>
        <ShortExplainer spec={PCIE_LAYERS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            링크 위의 일은 세 층이 나눠 한다. 맨 위의 트랜잭션 층은 &quot;이 주소에 이 값을 써라&quot;, &quot;이 주소에서 읽어 달라&quot; 같은 요청을 TLP라는 패킷으로 만들고, 받은 패킷은 풀어 준다.
          </p>
          <p className="leading-7">
            한 공개 튜토리얼에 따르면 그 밑의 데이터 링크 층은 패킷마다 자기 헤더와 링크 CRC를 씌워 깨졌는지 본다. 받았다는 확인과 재전송으로 패킷이 사라지지 않게 하고, 상대가 받을 준비가 됐을 때만 보내는 흐름 제어도 맡는다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            맨 밑의 물리 층은 레인 여러 줄에 바이트를 나눠 싣고, 링크를 처음 붙일 때 속도와 폭을 협상하는데, 이 협상이 서두의 x8과 이어진다. 신호 품질이나 배선이 모자라면 협상이 낮은 쪽으로 맞춰지고 장치는 그 값으로 멀쩡히 동작한다.
          </p>
          <p className="leading-7">
            그래서 오류 로그 없이 절반 속도로 도는 장면이 가능해진다. 다만 이 연결은 위 설명에서 이끌어 낸 해석이고, 협상 절차 자체는 규격 원문을 열지 못해 확인하지 못했다.
          </p>
          <p className="leading-7">
            층마다 맡는 구간이 다르다는 점도 알아 둘 만하다. 확인과 재전송은 링크 한 구간 단위로 일어난다고 알려져 있어서(구간 단위라는 점은 규격 원문으로 확인하지 못했다), 스위치를 둘 지나는 길이면 구간이 셋이다. 반대로 요청과 답의 짝은 끝에서 끝까지 이어진다.
          </p>
        </div>
      </section>

      <section id="write-packet" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 4바이트를 쓰는 패킷에는 무엇이 들어 있나</h2>
        <ShortExplainer spec={PCIE_WRITE_PACKET_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            NIC(버스 0x3B, 장치 0, 기능 0)가 주소 0xFDAFF040에 4바이트 0xDEADBEEF를 쓰는 패킷을 채워 보자.
          </p>
          <p className="leading-7">
            값은 설명용이고, 배치는 앞의 공개 튜토리얼이 보인 32비트 쓰기 예(첫 DW 0x40000001, 둘째 DW 끝에 바이트 유효 0xF)와 같게 맞췄다. DW는 4바이트 한 덩이이며, 헤더는 주소가 4GB 아래면 3 DW, 그 위(64비트 주소)면 4 DW다.
          </p>
          <p className="leading-7">
            튜토리얼은 4GB 아래 주소에는 32비트 형식을 써야 하지만, DMA 버퍼가 4GB 위에 있을 수 있으니 새 설계는 64비트도 받아야 한다고 적는다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그림의 여섯 칸 가운데 알아 둘 것이 둘 있다. 쓰기는 posted라고 해서 요청만 있고 완료(답) 패킷이 없다. 보낸 쪽은 상대가 받았는지 끝에서 끝까지 확인받지 못하므로, 쓰기에서는 보낸 이 칸과 태그 칸이 실질적으로 쓰이지 않는다.
          </p>
          <p className="leading-7">
            다른 하나는 주소가 64비트일 때 헤더가 한 DW 늘어난다는 점인데, 이 한 DW가 8절의 헤더 차감 계산에 들어간다.
          </p>
          <p className="leading-7">
            한 패킷에 실을 수 있는 값의 최대치(최대 페이로드 크기)는 장치 설정 때 정해지는데, 튜토리얼은 흔한 값으로 128, 256, 512바이트를 든다.
          </p>
          <p className="leading-7">
            1MiB를 쓰려면 이 단위로 쪼갠 패킷이 수천 개 나가는 셈이다(256바이트면 4,096개). 패킷마다 헤더가 붙는다는 사실이 처리량 계산의 출발점이다.
          </p>
        </div>
      </section>

      <section id="read" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 읽기가 쓰기보다 무거운 이유</h2>
        <ShortExplainer spec={PCIE_READ_TRIP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            읽기는 요청 패킷을 보낸 뒤 값이 실린 완료 패킷이 돌아와야 끝난다. 튜토리얼에 따르면 요청의 태그는 추적 번호여서, 완료하는 쪽이 그대로 복사해 돌려보내면 요청한 쪽이 어느 요청의 답인지 맞춰 본다.
          </p>
          <p className="leading-7">
            완료는 요청의 보낸 이 번호를 따라 되돌아간다. 태그는 기본으로 5비트만 써서 동시에 32개까지 기다릴 수 있고, 확장 기능을 켜면 더 늘어난다.
          </p>
          <p className="leading-7">
            그러면 읽기 처리량은 왕복 시간과 동시에 기다리는 요청 수에서 갈린다. 512바이트를 읽는 요청을 32개 띄워 놓았는데 한 왕복이 1마이크로초 걸린다면 초당 얼마나 읽을까? 계산해 보면 링크 폭이 아니라 이 두 수가 병목일 수 있다는 것이 보인다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 읽기 처리량은 기다리는 요청 수에 묶인다"
          question="요청 하나가 읽는 양, 왕복 시간, 동시에 기다리는 요청 수로 읽기 처리량을 구하면 얼마일까?"
          scope="설명용 가정이다. 요청 하나가 읽는 양은 512바이트, 기본 태그는 32개(위 튜토리얼)이고, 확장 태그 256개와 왕복 시간 1µs·2µs는 가정이다. 링크 폭과 헤더 차감은 넣지 않았다."
          steps={[
            {
              label: "왕복 1µs, 태그 32개",
              expression: "32 × 512B ÷ 1µs = 16,384B/µs",
              result: "약 16.4GB/s",
              reason: "왕복 하나에 요청 32개가 동시에 돌고 있으니 한 왕복 시간 동안 읽히는 양이 32 × 512B다. 1µs에 16,384바이트면 초당 16.4GB가 된다.",
            },
            {
              label: "왕복이 2µs로 늘면",
              expression: "32 × 512B ÷ 2µs = 8,192B/µs",
              result: "약 8.2GB/s",
              reason: "요청은 그대로 32개인데 왕복이 두 배 길어지면 처리량이 절반으로 준다. 스위치를 하나 더 지나거나 상대가 느리게 답하는 경우가 이렇게 나타난다.",
            },
            {
              label: "4세대 x16(28.8GB/s)를 채우려면 필요한 동시 요청 수",
              expression: "28.8GB/s × 2µs ÷ 512B = 57,600B ÷ 512B",
              result: "112.5, 곧 113개",
              reason: "처리량 = 동시 요청 수 × 요청 크기 ÷ 왕복이라는 식을 거꾸로 푼 것이다. 28.8GB/s는 8절의 헤더 차감 뒤 값이며, 기본 태그 32개로는 모자라서 확장 태그나 더 큰 요청이 필요하다.",
            },
            {
              label: "확장 태그 256개로 늘리면",
              expression: "256 × 512B ÷ 2µs = 65,536B/µs",
              result: "약 65.5GB/s",
              reason: "동시 요청이 늘면 같은 왕복에서도 처리량이 올라, 병목이 다시 링크 폭으로 넘어간다.",
            },
          ]}
          conclusion="읽기 처리량은 동시 요청 수 × 요청 크기 ÷ 왕복 시간이어서, 왕복이 2µs일 때 28.8GB/s를 채우려면 512바이트 요청이 113개쯤 동시에 떠 있어야 한다."
          caveats={[
            "요청 크기와 왕복 시간, 확장 태그 수는 모두 가정이다. 장치마다 최대 읽기 요청 크기와 태그 수가 다르며 규격 원문은 열지 못했다.",
            "읽기가 쓰기보다 무겁다는 것은 요청과 완료가 짝이라는 구조에서 나온 설명이고, 실제 장치에서 얼마나 차이가 나는지는 측정해야만 알 수 있다.",
          ]}
        />
      </section>
    </>
  );
}
