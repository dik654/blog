import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BAR_SIZING_SHORT } from "./viz/bar.shorts";
import { GPU_WINDOW_SHORT } from "./viz/window.shorts";
import { MMIO_POSTED_SHORT } from "./viz/mmio.shorts";
import { RESIZABLE_BITMAP_SHORT } from "./viz/resize.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(sizing) → 4(mmio) → 5(gpu-window) → 6(resizable). */
export default function Window() {
  return (
    <>
      <section id="sizing" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 전부 1을 써서 되읽으면 크기가 나온다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            BAR 칸에 크기 필드가 없는데 운영체제는 어떻게 이 창이 16GiB라는 것을 알까요?
          </p>
          <p className="leading-7">
            리눅스 헤더의 설명이 그대로 답인데, 칸에 0xffffffff를 쓰고 되읽으면 1인 비트만 해석되어 돌아온다는 것입니다. 장치는 창 크기에 해당하는 아래 비트를 0으로 붙잡아 두니 쓴 1이 그 자리에서 사라지고, 남은 1 가운데 가장 낮은 자리가 창의 크기입니다.
          </p>
          <p className="leading-7">
            커널의 drivers/pci/probe.c가 같은 순서로 일하는데, 원래 값을 읽어 두고, 전부 1을 쓰고, 되읽고, 원래 값을 되돌려 쓴 뒤 켜진 비트 중 가장 낮은 것을 고릅니다(2026-12-25 소스 확인).
          </p>
        </div>
        <ShortExplainer spec={BAR_SIZING_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 64비트 창 하나의 크기"
          question="전부 1을 쓴 뒤 아래 칸에서 0x0000000C, 위 칸에서 0xFFFFFFFC를 되읽었습니다. 창의 크기는 얼마인가요?"
          scope="설명용으로 고른 값입니다. 실제 장치의 되읽은 값은 장치마다 다르고, 이 계산은 리눅스 pci_size()가 하는 일(가장 낮은 켜진 비트를 찾는 것)을 손으로 따라 한 것입니다."
          steps={[
            {
              label: "두 칸을 이어 붙이기",
              expression: "0xFFFFFFFC << 32 | 0x0000000C",
              result: "0xFFFFFFFC_0000000C",
              reason: "아래 칸의 0x4 비트가 64비트 창을 뜻하므로 다음 칸이 위쪽 32비트입니다. 둘을 한 숫자로 이어 봅니다.",
            },
            {
              label: "아래 4비트 종류 표시 지우기",
              expression: "0xFFFFFFFC_0000000C & ~0xF",
              result: "0xFFFFFFFC_00000000",
              reason: "0xC는 64비트(0x4)와 프리페치(0x8) 표시일 뿐 주소가 아닙니다. 지우지 않으면 크기 계산이 어긋납니다.",
            },
            {
              label: "켜진 비트 가운데 가장 낮은 것",
              expression: "위 칸 0xFFFFFFFC의 낮은 두 비트(0, 1)는 0, 비트 2가 처음 1",
              result: "32 + 2 = 34번 비트",
              reason: "위 칸 아래 두 비트가 0이라는 것은 장치가 그 두 비트를 붙잡아 두었다는 뜻이고, 그 자리까지가 창 안의 주소입니다.",
            },
            {
              label: "크기",
              expression: "2^34 B",
              result: "16GiB",
              reason: "2^30이 1GiB이므로 2^34 = 16 × 2^30입니다. 창 안의 주소는 34비트로 표현되고, 시작 주소는 이 크기의 배수여야 합니다.",
            },
            {
              label: "원래 값 되돌리기",
              expression: "원래 값을 두 칸에 다시 씀",
              result: "칸 복구",
              reason: "측정 동안 칸은 1로 채워져 있었고, 그대로 두면 아직 배정 전인 창이 엉뚱한 주소를 디코딩합니다. 소스는 측정 전에 디코딩을 끄는 것으로 이 위험을 줄입니다.",
            },
          ]}
          conclusion="되읽은 값의 가장 낮은 켜진 비트가 34번이므로 창은 2^34 = 16GiB이고, 운영체제는 16GiB 단위로 정렬된 빈 주소 범위를 찾아 칸에 적어 줍니다."
          caveats={[
            "크기가 2의 거듭제곱인 이유가 이 방식에서 나옵니다. 아래 비트를 0으로 붙잡는 방식은 2의 거듭제곱 크기만 표현할 수 있습니다.",
            "여기서 소스를 읽어 확인한 것은 칸을 세는 절차와 크기 계산이고, PCI 규격 원문은 열지 못했습니다.",
          ]}
        />
      </section>

      <section id="mmio" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 메모리처럼 읽고 쓰지만 메모리가 아니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            창에 주소가 배정되면 CPU는 그 범위를 가상 주소에 매핑해 읽고 쓰는데, 이것이 MMIO(Memory-Mapped I/O)입니다. 닿는 곳은 RAM이 아니라 장치의 레지스터나 장치가 내놓은 메모리라서 평범한 메모리처럼 다루면 깨집니다. 커널 문서는 ioremap()으로 얻은 주소를 이식 가능한 코드에서는 가상 주소로 바로 쓰지 말고 readl·writel 같은 도우미로만 접근하라고 하고, memset이나 memcpy는 순서를 보장하지 않으니 쓰지 말라고 합니다.
          </p>
          <p className="leading-7">
            또 다른 차이는 쓰기가 게시된다(posted)는 점입니다. 같은 문서가 PCI에서는 ioremap 매핑에 한 쓰기가 게시되므로 쓰기가 반영됐는지 알려면 같은 장치에서 읽기를 한 번 해 봐야 한다고 적는데, 앞 글에서 본 대로 쓰기 패킷에는 완료 응답이 없기 때문입니다.
          </p>
        </div>
        <ShortExplainer spec={MMIO_POSTED_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 구조가 가장 흔하게 쓰이는 곳이 도어벨입니다. 큐에 일을 적어 둔 뒤 장치 레지스터 한 칸에 숫자를 쓰는 것이 초인종이고, NVMe와 RDMA NIC, GPU의 명령 제출이 같은 모양이라 다음 글들이 이 한 번의 쓰기를 따로 뜯어봅니다.
          </p>
        </div>
      </section>

      <section id="gpu-window" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. GPU의 창은 메모리 전체가 아니라 붙인 만큼만 보인다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            NVIDIA 문서는 GPU의 BAR를 물리 주소 공간 안의 선형 창이라 부르고, GPUDirect RDMA에 쓸 수 있는 최대 크기는 GPU마다 다르며 그 가운데 32MB는 드라이버가 내부용으로 예약한다고 적습니다(v13.5, 2026-12-25 확인). 일부 Tesla급 GPU는 BAR1이 16GB를 넘습니다.
          </p>
          <p className="leading-7">
            그렇다면 GPU 메모리 80GiB가 BAR1로 늘 통째로 보이는 것은 아닙니다. 창이 GPU 메모리보다 작으면 드라이버가 필요한 범위만 그때그때 창에 붙이고 붙은 범위만 외부 장치가 주소로 부를 수 있으니, 다른 장치가 GPU 메모리에 직접 쓰려고 버퍼를 등록하는 순간에 창이 모자라면 등록이 실패합니다. 커널 소스의 주석도 BAR1이 프레임버퍼보다 작은 GPU에서는 할당이 아직 창에 매핑되지 않았을 수 있다고 적습니다.
          </p>
          <p className="leading-7">
            BAR1이 GPU 메모리 창이라는 것까지는 문서로 확인했지만, 나머지 칸이 각각 무엇에 쓰이는지는 확인하지 못했습니다.
          </p>
        </div>
        <ShortExplainer spec={GPU_WINDOW_SHORT} />
        <CalculationWalkthrough
          title="계산 장부 · 창에 들어가는 버퍼 크기"
          question="BAR1 창이 256MiB인 GPU에서 NIC가 직접 읽고 쓰게 등록할 수 있는 버퍼의 최대 크기는 얼마이고, 1GiB 버퍼를 한 번에 등록하면 어떻게 되나요?"
          scope="설명용 가정입니다. 창 256MiB는 실제 제품의 값이 아니고, 예약 32MB는 위 문서가 적은 값을 단순히 대입했습니다. 문서의 32MB가 MB인지 MiB인지는 구분하지 않았습니다."
          steps={[
            {
              label: "예약을 뺀 쓸 수 있는 창",
              expression: "256MiB − 32MiB",
              result: "224MiB",
              reason: "드라이버가 내부용으로 가져가는 만큼은 외부 장치에 줄 수 없습니다.",
            },
            {
              label: "1GiB 버퍼와 비교",
              expression: "1,024MiB ÷ 224MiB",
              result: "약 4.6배",
              reason: "버퍼가 한 번에 붙일 수 있는 창보다 4.6배 큽니다. 등록이 실패하는 것은 데이터가 틀렸기 때문이 아니라 붙일 자리가 없기 때문입니다.",
            },
            {
              label: "해법: 쪼개 등록",
              expression: "ceil(1,024 ÷ 224)",
              result: "5조각",
              reason: "224MiB씩 나눠 등록하면 5조각이 필요하고 동시에 붙여 둘 수 있는 양도 창 크기 이하로 묶입니다. 창이 큰 GPU가 값진 까닭이 이것입니다.",
            },
          ]}
          conclusion="창이 224MiB뿐이면 직접 등록할 수 있는 버퍼는 그 이하이고, 1GiB는 최소 5조각으로 나눠야 하며 동시에 열 수 있는 양이 창 크기에 묶입니다."
          caveats={[
            "실제로는 창 안의 다른 사용(드라이버가 이미 붙인 범위)과 페이지 정렬 단위가 더 줄입니다. NVIDIA 문서는 최대 크기가 GPU마다 다르다고만 적고 조각 수를 정하는 규칙은 적지 않았습니다.",
          ]}
        />
      </section>

      <section id="resizable" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 창을 키우는 기능이 있으면 목록에서 골라 키운다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            창 크기는 원래 장치가 정해 둔 고정값이지만 Resizable BAR 기능이 있는 장치는 지원하는 크기의 목록을 내놓고, 운영체제가 그 가운데 하나를 골라 키울 수 있습니다.
          </p>
          <p className="leading-7">
            리눅스는 이를 resourceN_resize 파일로 보여 줍니다. sysfs 문서(2022년 9월 항목)의 예에서는 resource1_resize를 읽으면 00000000000001c0이 나오는데, 이 값이 지원 크기의 비트맵이라 비트 0은 1MB, 비트 1은 2MB, 비트 2는 4MB 하는 식으로 읽습니다. 그렇게 읽으면 그 장치는 64MB, 128MB, 256MB를 지원한다는 것이 문서의 설명입니다.
          </p>
        </div>
        <ShortExplainer spec={RESIZABLE_BITMAP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            손으로 읽어 보면 0x1c0은 이진수로 1 1100 0000이고 켜진 비트가 6, 7, 8번이니 1MB × 2의 6제곱 = 64MB, 128MB, 256MB로 문서와 맞습니다. NVIDIA 오픈 커널 모듈에도 이 기능을 다루는 코드와 켜고 끄는 설정이 있다고 앞선 조사가 기록했지만 이번에 소스를 다시 열지 않아 이름은 적지 않습니다. 큰 창을 놓을 주소 공간을 펌웨어가 내줘야 키울 수 있다는 흔한 설명도 원문으로 확인하지 못해 사실로 적지 않습니다.
          </p>
        </div>
      </section>
    </>
  );
}
