import ShortExplainer from "@/components/viz/ShortExplainer";
import { PCIE_LINK_CHECK_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 9(diagnose) → 10(sources) → review. 서지가 아니라 열어 확인한 문서의 위치와 확인일만 적는다. */
const SOURCES = [
  { label: "Xillybus · PCI Express TLP 입문 튜토리얼", href: "https://xillybus.com/tutorials/pci-express-tlp-pcie-primer-tutorial-guide-1", note: "2026-12-25 열어 확인. 3·4 DW 헤더, 메모리 쓰기 예(0x40000001), posted 쓰기와 완료, 태그와 보낸 이 번호, 주소·번호·묵시적 길 찾기, 최대 페이로드 128·256·512, 데이터 링크 층의 링크 CRC·재전송·흐름 제어. 크레딧과 순서 바꿈은 이 편에 없음" },
  { label: "위키백과 · PCI Express", href: "https://en.wikipedia.org/wiki/PCI_Express", note: "2026-12-25 앞 10만 자까지 열어 확인. 세대별 전송률·부호화·레인당·x16 처리량, 6세대 FLIT 256바이트 중 242바이트, 점대점 구조와 스위치 포트. 패킷 헤더 서술은 이 부분에 없음" },
  { label: "리눅스 커널 문서 · PCIe AER 안내", href: "https://www.kernel.org/doc/html/latest/PCI/pcieaer-howto.html", note: "2026-12-25 열어 확인. 오류 세 등급의 설명, 콘솔 출력 예(PCIe Bus Error: severity=…), 수정 가능 오류는 경고 수준으로 기록" },
  { label: "리눅스 커널 소스 · drivers/pci/pci-sysfs.c", href: "https://github.com/torvalds/linux/blob/master/drivers/pci/pci-sysfs.c", note: "2026-12-25 열어 확인. current_link_speed·current_link_width는 링크 상태 레지스터에서, max_link_speed·max_link_width는 링크 능력에서 읽음" },
];

export default function Closing() {
  return (
    <>
      <section id="diagnose" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 링크가 낮게 붙었는지, 오류가 쌓이는지 읽는 법</h2>
        <ShortExplainer spec={PCIE_LINK_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            처음 장면의 x8 협상은 두 값을 견주면 드러난다. lspci -vv로 장치를 보면 LnkCap 줄이 낼 수 있는 최대 속도와 폭이고 LnkSta 줄이 지금 붙은 값이라서, 둘이 다르면 링크가 낮게 붙은 것이다.
          </p>
          <p className="leading-7">
            sysfs에도 같은 값이 있다. 커널 소스를 열어 보면 max_link_speed와 max_link_width는 링크 능력에서, current_link_speed와 current_link_width는 링크 상태에서 읽어 오고, 폭 파일은 숫자 하나를 돌려준다(2026-12-25 확인).
          </p>
          <p className="leading-7">
            원인은 크게 넷으로 나눠 볼 수 있다. 슬롯은 x16 모양인데 배선이 x8이거나, 라이저나 케이블이 나빠 폭이나 세대가 낮게 협상되는 경우가 앞의 둘이며 숫자로 바로 보인다.
          </p>
          <p className="leading-7">
            셋째는 스위치 아래 장치가 많아 위쪽 링크 하나를 나눠 쓰는 경우로, 2절의 나무를 그려 봐야 보인다. 마지막은 수정 가능 오류가 계속 쌓여 재전송에 가려진 채 느려지는 경우라서 오류 로그에서 찾아야 한다.
          </p>
          <p className="leading-7">
            오류 로그의 등급은 커널 AER 문서가 나눠 설명한다. 수정 가능 오류는 인터페이스 기능에 영향이 없다. 수정 불가 중 비치명은 그 트랜잭션을 믿을 수 없지만 링크 자체는 온전하고, 치명은 링크를 믿을 수 없게 된 경우다.
          </p>
          <p className="leading-7">
            콘솔에는 &quot;PCIe Bus Error: severity=Uncorrectable (Fatal), type=Transaction Layer&quot;로 시작하는 줄이 찍힌다. 수정 가능 오류는 경고 수준, 나머지는 오류 수준으로 기록되므로 로그 수준을 걸러 놓으면 가장 흔한 수정 가능 오류를 놓친다.
          </p>
          <p className="leading-7">
            링크 오류가 느림으로 이어진다는 연결은 위에서 본 재전송 구조에서 나온 추론이며, 오류 횟수와 속도 저하의 정량 관계는 이번에 확인하지 못했다. GPU 쪽에서 nvidia-smi로 현재 세대와 폭을 질의하는 방법도 널리 쓰이지만, 공식 문서와 대조하지 못해 여기서는 쓰지 않았다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">읽을 곳</th>
                <th className="py-2 pr-3">예상 형태</th>
                <th className="py-2">읽는 법</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">lspci -tv</td>
                <td className="py-2 pr-3">장치가 들여쓰기로 이어진 나무</td>
                <td className="py-2">GPU와 NIC가 같은 스위치 밑인지 본다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">lspci -vv의 LnkCap과 LnkSta</td>
                <td className="py-2 pr-3">속도(GT/s)와 폭(x숫자)이 줄마다 하나씩</td>
                <td className="py-2">두 줄이 다르면 낮게 붙은 것</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">/sys/bus/pci/devices/(번호)/current_link_width</td>
                <td className="py-2 pr-3">숫자 하나(예: 8)</td>
                <td className="py-2">max_link_width와 견준다</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">dmesg의 PCIe Bus Error</td>
                <td className="py-2 pr-3">severity와 type이 적힌 줄</td>
                <td className="py-2">Correctable이 반복되는지 본다</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 서버에는 GPU도 RDMA 장비도 없어 lspci와 dmesg의 실제 출력은 실행해 보지 못했다. 위 표의 형태는 문서와 소스에 근거한 예상 형태이고, 실제 줄의 정확한 문구는 장치가 있는 서버에서 읽어 확인해야 한다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문의 주소·값·태그·덧붙임 24바이트·왕복 시간은 설명하려고 정한 가정이지 측정값이 아니다. 아래 문서는 모두 이번에 열어서 확인했고, 문장은 옮기지 않고 뜻만 적었다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">PCI-SIG 규격 원문은 열지 못했다. 종류 칸의 비트 분해, 3세대 이후 프레이밍·일련번호의 바이트 수, 링크 폭·속도 협상 절차, 흐름 제어 크레딧과 구간별 확인 방식은 쓰지 않았거나 일반적 설명으로 적었다.</li>
            <li className="list-disc">스위치가 아래쪽 포트별 주소 범위를 보고 꺾는다는 동작은 널리 알려진 설명이지만 규격으로 확인하지 못했다. ACS 같은 설정이 이 꺾임을 막는 경우는 뒤 글에서 다룬다.</li>
            <li className="list-disc">lspci와 dmesg의 실제 출력 문구, nvidia-smi의 PCIe 질의 항목은 확인하지 못했다. 이 서버에는 장치가 없다.</li>
            <li className="list-disc">6세대의 세부(FLIT 안 몫의 분해)와 최신 세대 현황은 위키백과의 표 수준으로만 봤다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건이 바뀌면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            4세대 x16이 x8로 협상되면 천장은 얼마로 줄까? (답: 31.51의 절반인 약 15.75GB/s, 7절)
          </p>
          <p className="leading-7">
            256바이트 패킷에서 덧붙임이 24바이트라면 5세대 x16에서 쓸 수 있는 양은 얼마이고, 400Gb/s NIC를 담을 수 있을까? (답: 63.015 × 0.914 ≈ 57.6GB/s이며 400G는 50GB/s라 담는다, 8절)
          </p>
          <p className="leading-7">
            왕복이 4µs로 늘어나면 512바이트 요청 32개의 읽기 처리량은 얼마일까? (답: 32개에 512바이트를 곱한 16,384바이트를 4µs로 나눈 4,096B/µs, 약 4.1GB/s, 5절)
          </p>
          <p className="leading-7">
            같은 스위치 아래의 NIC와 GPU 사이 쓰기 패킷은 루트 컴플렉스를 지날까? (답: 스위치가 주소를 보고 꺾는다면 지나지 않는다. 다만 이 동작을 막는 설정이 있을 수 있다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
