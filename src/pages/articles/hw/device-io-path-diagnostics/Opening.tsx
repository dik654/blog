import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SILENT_FALLBACK_LADDER_SHORT } from "./viz/ladder.shorts";
import { ORDER_PROOF_SHORT } from "./viz/order.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview(오류 없는 고장), order(아래에서 위로). 숫자는 ../device-io-path-diagnostics.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 처리량이 절반인데 로그는 깨끗할 때</h2>
        <ShortExplainer spec={SILENT_FALLBACK_LADDER_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            GPU 서버 두 대를 400Gb/s NIC로 이었는데 all-reduce 처리량이 기대의 55%밖에 안 나온다고 해 보자(설명용 가정이다). 오류도 경고도 없고 학습은 끝까지 돌아간다. 어디부터 봐야 할까?
          </p>
          <p className="leading-7">
            이 영역의 고장은 대개 소리를 내지 않는데, 직접 길이 막혀도 장치가 멈추는 대신 더 느린 길로 돌아가기 때문이다. 링크는 좁게 붙어도 데이터를 나르고, GPU와 NIC 사이의 직접 길이 안 열리면 라이브러리가 호스트 메모리나 TCP를 대신 쓴다.
          </p>
          <p className="leading-7">
            그래서 느린 길마다 어디를 보면 알 수 있는지, 정상일 때 출력은 어떻게 생겼는지를 구간별로 모아 본다. 앞 글들의 말이 몇 개 나오는데, 링크는 PCIe의 한 줄이고 폭(레인 수)과 세대가 속도를 정하며, 루트는 CPU 쪽 끝, 스위치는 그 아래에서 장치를 묶는 부품이다.
          </p>
          <p className="leading-7">
            IOMMU는 장치가 쓰는 주소를 걸러 주는 문지기이고 ACS는 스위치에서 그 문지기를 강제하는 설정이다. P2P는 GPU끼리, GPUDirect RDMA는 NIC와 GPU 메모리 사이를 호스트 메모리 없이 잇는 길이라고 보면 된다. 하나씩 깊이 보고 싶다면 <Link to="/cs/gpu/device-addresses-and-pinning">장치가 쓰는 세 종류의 주소</Link>, <Link to="/cs/gpu/pcie-packets-and-links">PCIe 패킷과 링크</Link>, <Link to="/cs/gpu/iommu-acs-and-device-isolation">IOMMU와 ACS</Link>, <Link to="/cs/gpu/gpudirect-rdma-address-path">GPUDirect RDMA의 주소 사슬</Link> 순으로 읽으면 된다.
          </p>
          <p className="leading-7">
            위 그림에서 볼 것은 구간이 아래에서 위로 쌓여 있다는 점이다. 링크가 좁으면 위가 전부 정상이어도 느리고, 문지기가 직접 길을 막으면 위에서 등록이 성공해도 실제 길은 다르다. 그러니 맨 아래 링크부터 올라가며 정상의 모양을 하나씩 확인해 간다.
          </p>
          <p className="leading-7">
            덧붙이자면 이 서버에는 GPU도 RDMA 장비도 없다. 아래 출력 예시는 공식 문서와 공개 소스에서 형식을 확인해 만든 예상 형태이고, 직접 실행한 결과가 아니다.
          </p>
        </div>
        <ContentBoundary article="device-io-path-diagnostics" />
      </section>

      <section id="order" data-teach-level="A" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 변수를 만지기 전에, 아래부터 정상인지</h2>
        <ShortExplainer spec={ORDER_PROOF_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            느리면 손이 먼저 가는 곳이 라이브러리의 환경 변수다. 바꾸기 쉽고 효과도 곧바로 보일 것 같으니까. 하지만 변수는 맨 위 구간의 선택일 뿐이라, 아래가 틀려 있으면 아무리 바꿔도 같은 병목이 그대로 남는다.
          </p>
          <p className="leading-7">
            구간은 링크와 배치(폭, 세대, GPU와 NIC가 꽂힌 자리), 문지기(IOMMU와 ACS), NIC와 GPU 사이(직접 길이 실제로 열렸는지), 라이브러리가 고른 전송의 넷으로 가른다. 아래부터 정상이라는 증거를 하나씩 모으는데, 여기서 증거란 오류가 없다는 사실이 아니라 정상일 때의 값을 직접 읽은 것을 말한다.
          </p>
          <p className="leading-7">
            링크라면 LnkSta가 LnkCap과 같다는 값이고, 문지기라면 기본 도메인이 변환이 아니라는 줄이며, 라이브러리라면 로그 줄에 소켓 대신 IB가 찍혀 있다는 사실이다. 정상의 모양을 모르면 비정상도 알아보지 못하니, 각 절은 증상, 볼 곳, 정상 출력의 모양을 한 표로 묶어 끝낸다.
          </p>
          <p className="leading-7">
            이 순서는 사람이 따지기 편하게 나눈 것이지 NCCL이나 커널이 그 순서로 판단한다는 뜻은 아니다. 실제로는 라이브러리가 시작할 때 토폴로지를 한꺼번에 읽고 전송을 정한다.
          </p>
        </div>
      </section>
    </>
  );
}
