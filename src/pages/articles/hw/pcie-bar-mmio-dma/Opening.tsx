import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { DMA_STEPS_SHORT } from "./viz/dma.shorts";
import { BAR_CONFIG_SHORT } from "./viz/config.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(config-space). 숫자는 ../pcie-bar-mmio-dma.tsx 머리 주석. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. lspci의 size=32G는 무엇의 크기일까</h2>
        <ShortExplainer spec={DMA_STEPS_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버에서 lspci -vv를 치면 장치마다 Region 0, Region 1 같은 줄이 나오고 끝에 size=16M이나 size=32G가 붙는다(출력 모양은 이 글의 예상형이고 실행한 결과가 아니다). 장치의 메모리 용량으로 읽기 쉽지만, 실은 CPU와 다른 장치가 이 장치를 부를 때 쓰는 주소 창의 크기다. 창 안의 주소로 가는 읽기와 쓰기는 모두 그 장치로 배달되며, 창이 작으면 GPU 메모리를 통째로 내보일 수 없다.
          </p>
          <p className="leading-7">
            이 창은 두 방향으로 쓰인다. CPU가 장치에게 말을 거는 길이 BAR와 MMIO라면, 장치가 메모리에게 말을 거는 길은 DMA와 인터럽트다. 둘 다 <Link to="/cs/gpu/pcie-packets-and-links">앞 글</Link>의 메모리 읽기·쓰기 패킷이어서 다른 것은 요청을 낸 쪽뿐이다. 그 패킷에 실리는 버스 주소의 출처는 <Link to="/cs/gpu/device-addresses-and-pinning">주소 글</Link>에서 봤으니, 여기서는 그 주소를 받은 장치가 무엇을 하는지부터 따라간다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            위 그림에서 볼 것은 방향이다. 드라이버가 장치에게 하는 일은 레지스터 한 칸에 쓰는 도어벨 한 번이 전부이고, 데이터가 오가는 읽기와 쓰기는 모두 장치가 낸다. 인터럽트마저 장치가 특별한 주소에 한 번 쓰는 것이다. 패킷의 필드와 링크 속도는 앞 글에, 장치가 낸 주소를 누가 검사하는지는 다음 글에, 큐 칸에 적는 내용(RDMA의 작업 요청 같은)은 그다음 글에 넘기고 이 글은 창과 방향만 다룬다.
          </p>
        </div>
        <ContentBoundary article="pcie-bar-mmio-dma" />
      </section>

      <section id="config-space" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 창은 설정 공간의 여섯 칸에 적힌다</h2>
        <ShortExplainer spec={BAR_CONFIG_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            PCIe 장치에는 저마다 설정 공간이라는 작은 표가 있고, 부팅 때 펌웨어나 운영체제가 이 표를 읽고 쓴다. 주소 0x10부터가 BAR(Base Address Register, 기준 주소 레지스터)인데, 칸마다 이 장치가 필요한 주소 창을 하나씩 적는다. NVIDIA GPUDirect RDMA 문서에 따르면 장치당 최대 여섯 칸이라 32비트 창이면 여섯 개까지다(2026-12-25에 읽음). 64비트 창은 칸을 두 개 이어 쓰니 그만큼 줄어든다.
          </p>
          <p className="leading-7">
            배정은 두 번에 걸쳐 일어난다. 운영체제는 먼저 칸마다 "얼마짜리 창이 필요한가"를 알아내고(다음 절), 모든 장치의 요구를 겹치지 않게 물리 주소 공간에 놓은 뒤 시작 주소를 칸에 적어 넣는다. 그때부터 그 범위로 가는 읽기·쓰기 패킷은 그 장치로 배달되는데, 스위치는 패킷의 주소가 어느 포트 아래 창에 들어가는지만 보고 길을 고른다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            칸의 맨 아래 비트는 주소가 아니라 종류 표시다. 리눅스 헤더를 보면 0x01은 0일 때 메모리 창, 1일 때 I/O 창이며, 0x04는 64비트 창, 0x08은 프리페치 가능을 뜻한다(pci_regs.h, 2026-12-25 확인).
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">비트</th>
                <th className="py-2 pr-3">값</th>
                <th className="py-2">뜻</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">0x01</td><td className="py-2 pr-3">0 / 1</td><td className="py-2">메모리 창 / I/O 창</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">0x04</td><td className="py-2 pr-3">켜짐</td><td className="py-2">64비트 주소 창(다음 칸을 위쪽 32비트로 씀)</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">0x08</td><td className="py-2 pr-3">켜짐</td><td className="py-2">프리페치 가능(읽어도 부작용이 없다는 표시)</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            그런데 칸에는 크기를 적는 필드가 없다. 대신 값을 써 보고 되읽어서 크기를 알아내는데, 이 방법이 꽤 영리하니 다음 절에서 손으로 따라가 보자.
          </p>
        </div>
      </section>
    </>
  );
}
