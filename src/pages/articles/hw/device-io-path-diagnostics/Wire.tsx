import ShortExplainer from "@/components/viz/ShortExplainer";
import ReadTable from "./ReadTable";
import { TOPO_GRADES_SHORT } from "./viz/topo.shorts";
import { LINK_WIDTH_SHORT } from "./viz/width.shorts";
import { LINK_ERRORS_SHORT } from "./viz/errors.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-4 overflow-x-auto rounded-md border bg-muted/40 p-3 text-[15px] leading-6";

/**
 * 본문 대응: link-width, link-errors, placement. 출력 예시는 모두 공식 문서·공개 소스의 형식에서 만든 예상 형태다.
 * 근거: pciutils ls-caps.c(LnkCap·LnkSta 출력과 downgraded 표시 규칙), 리눅스 drivers/pci/pci-sysfs.c(current_link_*·max_link_*),
 *   커널 PCI AER 문서와 sysfs-bus-pci-devices-aer, NVIDIA Xid 목록(Xid 79), nvidia-smi 문서의 topo 범례, NCCL 환경 변수 문서.
 */
export default function Wire() {
  return (
    <>
      <section id="link-width" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. x16으로 꽂았는데 x8로 붙어 있다면</h2>
        <ShortExplainer spec={LINK_WIDTH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            PCIe 링크는 켜질 때 양 끝이 지원하는 폭과 속도를 협상하는데, 슬롯이나 라이저, 케이블 접촉이 나쁘면 협상이 실패하는 대신 낮은 값에서 끝난다. 그 뒤로는 오류 없이 그 속도로 돌기 때문에 장치가 낼 수 있는 값과 지금 붙은 값을 직접 견줘 봐야 한다.
            </p>
            <p className="leading-7">
              lspci가 이 둘을 한 장치의 LnkCap(능력)과 LnkSta(현재) 두 줄로 보여 준다. 설정 공간 일부는 일반 사용자에게 막혀 있다고 man 문서가 적으니 sudo로 실행한다.
          </p>
        </div>
        <pre className={PRE}>
          <code>{`# 예상 형태(일부 생략). 정상: 능력과 현재가 같다
$ sudo lspci -vv -s 3b:00.0
    LnkCap: Port #0, Speed 32GT/s, Width x16, ASPM ...
    LnkSta: Speed 32GT/s, Width x16

# 낮게 붙은 경우: 현재 쪽에 표시가 붙는다
    LnkSta: Speed 16GT/s (downgraded), Width x8 (downgraded)`}</code>
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 표시는 lspci 소스가 정한 규칙이라서, 현재 값이 능력보다 낮으면 downgraded를 붙이되 루트 포트와 스위치의 아래쪽 포트, 브리지에는 붙이지 않는다. GPU나 NIC 같은 끝 장치의 줄을 보고, 그 위쪽 포트도 같은 값인지 함께 확인하는 편이 안전하다.
          </p>
<p className="leading-7">
  같은 값은 sysfs에서도 읽힌다. 커널 소스에서 current_link_speed와 current_link_width는 LnkSta를, max_link_width는 LnkCap을 읽으며, 속도는 16.0 GT/s PCIe 같은 문자열로, 폭은 숫자 하나로 나온다.
          </p>
        </div>
        <pre className={PRE}>
          <code>{`# 예상 형태. 정상이면 current와 max가 같다
$ cat /sys/bus/pci/devices/0000:3b:00.0/current_link_speed
32.0 GT/s PCIe
$ cat /sys/bus/pci/devices/0000:3b:00.0/current_link_width
16
$ cat /sys/bus/pci/devices/0000:3b:00.0/max_link_width
16`}</code>
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            낮게 붙은 값이 얼마나 아픈지는 계산하면 바로 나온다. 5세대 x16의 한 방향 상한은 레인당 32GT/s에 16레인, 부호화 128/130을 곱해 8로 나눈 약 63.0 GB/s이고 x8이면 그 절반인 31.5 GB/s다.
            </p>
            <p className="leading-7">
              400Gb/s NIC는 50 GB/s이니, x8 슬롯에 꽂힌 NIC는 선속도의 63%까지만 낼 수 있다(헤더를 빼기 전의 천장이다).
          </p>
          <p className="leading-7">
            LnkSta는 읽은 순간의 값이다. 유휴 때 값이 낮게 보이는 장치가 있는지는 이 글의 근거 문서로 확인하지 못했으므로, 의심되면 부하를 건 상태에서도 한 번 읽어 견준다.
          </p>
        </div>
        <ReadTable
          head={["증상", "어디를 보나", "정상 출력의 모양(예상 형태)"]}
          rows={[
            ["한 장치만 폭이 줄어듦", <code key="a">sudo lspci -vv -s 주소</code>, "LnkSta가 LnkCap과 같고 downgraded 표시가 없음"],
            ["세대가 낮게 협상됨", <code key="b">current_link_speed</code>, "max_link_speed와 같은 문자열(예: 32.0 GT/s PCIe)"],
            ["장치별로 폭이 다름", <code key="c">current_link_width</code>, "같은 종류의 장치끼리 같은 숫자"],
          ]}
        />
      </section>

      <section id="link-errors" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 재전송은 경고로만 남고, GPU가 사라지면 Xid 79</h2>
        <ShortExplainer spec={LINK_ERRORS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            링크가 원하는 폭으로 붙었더라도 선이 나쁘면 패킷이 깨져 다시 보내진다. 커널의 오류 보고(AER) 문서는 수정 가능한 오류를 하드웨어가 스스로 고치므로 기능에는 영향이 없다고 적는데, 그래서 로그에도 오류가 아니라 경고 수준으로만 남는다.
          </p>
<p className="leading-7">
  같은 문서에서 수정 불가능한 오류는 한 거래만 믿을 수 없는 비치명과 링크 전체가 믿을 수 없는 치명으로 갈리며, 치명 오류의 예시 줄은 PCIe Bus Error: severity=Uncorrectable (Fatal)로 시작한다.
          </p>
          <p className="leading-7">
            로그만 훑으면 놓치기 쉬운 까닭은 둘이다. 경고 수준이라 로그 수준을 걸러 둔 곳에서는 안 보이고, 같은 종류의 메시지는 장치별로 5초에 10건까지만 찍혀(치명 오류는 제한 없음) 실제보다 적게 보인다.
            </p>
            <p className="leading-7">
              그래서 횟수는 장치마다 있는 aer_dev_correctable 파일에서 읽는 편이 낫다. 다만 문제의 장치가 아니라 연결 상대(예: 루트 포트)의 카운터만 오를 수 있다고 문서가 적으니 위쪽 포트의 파일도 함께 본다.
          </p>
        </div>
        <pre className={PRE}>
          <code>{`# 예상 형태. 정상: 합계가 0이거나, 두 번 읽어도 늘지 않는다
$ cat /sys/bus/pci/devices/0000:3a:00.0/aer_dev_correctable
Receiver Error 0
Bad TLP 0
Bad DLLP 0
RELAY_NUM Rollover 0
Replay Timer Timeout 0
Advisory Non-Fatal 0
Corrected Internal Error 0
Header Log Overflow 0
TOTAL_ERR_COR 0`}</code>
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            항목 가운데 Bad TLP나 Replay Timer Timeout은 이름으로 보아 재전송과 닿아 있을 듯하지만 그 연결은 문서로 확인하지 못했다. 읽는 법은 단순해서, 값 하나를 볼 것이 아니라 같은 부하 동안 두 번 읽어 늘어나는지를 본다.
          </p>
          <p className="leading-7">
            링크가 끝내 못 버티면 GPU가 버스에서 사라진다. NVIDIA의 Xid 목록은 79를 ROBUST_CHANNEL_GPU_HAS_FALLEN_OFF_THE_BUS라 부르며, 드라이버가 PCIe로 GPU에 닿지 못했다는 뜻이고 흔히 PCIe 링크의 하드웨어 문제가 원인이라고 적는다. 목록이 안내하는 조치는 지원 문의다.
          </p>
        </div>
        <ReadTable
          head={["증상", "어디를 보나", "정상 출력의 모양(예상 형태)"]}
          rows={[
            ["조용히 재전송이 쌓임", <code key="a">aer_dev_correctable</code>, "TOTAL_ERR_COR이 0이거나 부하 중에 늘지 않음"],
            ["로그에 흔적이 없음", <code key="b">dmesg</code>, "PCIe Bus Error 줄 없음. 로그 수준을 경고까지 포함해 본다"],
            ["GPU가 사라짐", <code key="c">dmesg | grep -i xid</code>, "Xid 79 없음"],
          ]}
        />
      </section>

      <section id="placement" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. GPU와 NIC가 같은 스위치 아래 있나</h2>
        <ShortExplainer spec={TOPO_GRADES_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            링크가 정상이어도 GPU와 NIC가 멀리 꽂혀 있으면 직접 길이 길어진다. nvidia-smi topo -m은 장치 쌍마다 등급 하나를 적은 표를 내는데, 범례에서 PIX는 PCIe 스위치 하나만 지나고 PXB는 스위치 여러 개를 지나되 호스트 브리지는 지나지 않는다.
          </p>
<p className="leading-7">
  PHB는 호스트 브리지(보통 CPU)를 지나는 등급이다. NODE는 같은 NUMA 안의 호스트 브리지 사이를, SYS는 NUMA 노드 사이의 연결(QPI/UPI 같은 것)까지 지나므로 뒤로 갈수록 멀다.
          </p>
        </div>
        <pre className={PRE}>
          <code>{`# 예상 형태(열 구성은 버전마다 다르다). 정상: 각 GPU의 짝 NIC가 PIX
        GPU0   GPU1   NIC0   NIC1
GPU0     X     PHB    PIX    SYS
GPU1    PHB     X     SYS    PIX
NIC0    PIX    SYS     X     SYS
NIC1    SYS    PIX    SYS     X`}</code>
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            짝이어야 할 GPU와 NIC가 SYS로 나온다면 배선이나 슬롯을 의심한다. 이 거리는 NCCL의 선택에도 들어가는데, 환경 변수 문서에 따르면 NCCL_NET_GDR_LEVEL은 NIC와 GPU 사이 거리가 이 값 이하일 때만 GPUDirect RDMA를 쓰게 하고 정하지 않으면 구조를 보고 NCCL이 고른다.
          </p>
<p className="leading-7">
  공개 소스(master, 2026-12-25 확인)에서는 기본 한계가 PXB이니 그보다 먼 쌍은 직접 길을 쓰지 않는 쪽으로 정해지는 셈인데, 판마다 다를 수 있어 쓰는 판의 로그로 다시 본다.
          </p>
          <p className="leading-7">
            가상 머신이나 컨테이너에서는 배치를 읽는 길부터 틀릴 수 있다. NCCL은 /sys로 GPU와 NIC의 PCI 구조를 찾는데, 거기에 가상 구조가 보이면 성능이 떨어진다는 것이 문서의 설명이다. NCCL_TOPO_DUMP_FILE에 경로를 주면 NCCL이 본 구조를 XML로 저장해 주니 실제 슬롯 배치와 맞춰 볼 수 있다.
          </p>
        </div>
        <ReadTable
          head={["증상", "어디를 보나", "정상 출력의 모양(예상 형태)"]}
          rows={[
            ["NIC가 다른 소켓에 붙음", <code key="a">nvidia-smi topo -m</code>, "GPU와 짝 NIC가 PIX 또는 PXB"],
            ["가상 환경에서 구조가 이상함", <code key="b">NCCL_TOPO_DUMP_FILE</code>, "저장된 XML의 구조가 실제 슬롯 배치와 같음"],
            ["직접 길이 거리 한계에 걸림", <code key="c">NCCL_NET_GDR_LEVEL</code>, "짝 NIC가 한계 이내의 등급"],
          ]}
        />
      </section>
    </>
  );
}
