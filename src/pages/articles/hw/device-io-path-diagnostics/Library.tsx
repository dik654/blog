import ProgressiveDetail from "@/components/articles/progressive-detail";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ReadTable from "./ReadTable";
import { NCCL_TRANSPORT_LINE_SHORT } from "./viz/transport.shorts";
import { TRACE_55_SHORT } from "./viz/trace.shorts";
import { CHECK_SHEET_SHORT } from "./viz/sheet.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "my-4 overflow-x-auto rounded-md border bg-muted/40 p-3 text-[15px] leading-6";

/**
 * 본문 대응: library, trace, check-table, sources, prediction-questions. 숫자는 ../device-io-path-diagnostics.tsx 머리 주석의 공유 숫자.
 * 로그 줄 근거: NCCL 문서 Logging 절의 예시 줄(Using network IB, Channel … via NET/Socket/0, DMA-BUF is available …)과
 *   공개 소스 src/transport/net.cc의 INFO 형식 문자열(via NET/%s/%d, 직접 길이면 /GDRDMA 추가), src/plugin/net.cc(플러그인을 차례로 시도),
 *   src/transport/net_ib/init.cc("NET/IB : No device found."는 INFO).
 */
export default function Library() {
  return (
    <>
      <section id="library" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 라이브러리가 고른 길은 로그 한 줄에 있다</h2>
        <ShortExplainer spec={NCCL_TRANSPORT_LINE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 구간이 모두 정상이어도 마지막 선택은 라이브러리의 몫이다. NCCL_DEBUG=INFO를 주면 어떤 전송을 골랐는지가 줄로 남는다.
            </p>
            <p className="leading-7">
              소스에서 이 전송 줄은 INIT과 NET 두 갈래에 걸려 있어 NCCL_DEBUG_SUBSYS의 기본값(INIT,BOOTSTRAP,ENV)으로도 찍히고, NET을 더하면 연결 세부가 늘어난다.
          </p>
          <p className="leading-7">
            문서의 예시 줄 가운데 Using network IB는 이 통신에서 IB 전송이 잡혔다는 뜻이고, Channel 00/0 : 0[0] -&gt; 1[1] [send] via NET/Socket/0은 같은 구성을 소켓으로 보내는 줄이다. 공개 소스를 열어 보면 이 줄의 형식은 via NET/전송 이름/장치 번호이며, 직접 길이 열린 경우에만 끝에 /GDRDMA가 붙는다.
          </p>
        </div>
        <pre className={PRE}>
          <code>{`# 예상 형태(소스의 형식 문자열에서 만든 것, 문서의 줄은 아님). 정상: IB에 GDRDMA
... NCCL INFO Channel 00/0 : 0[0] -> 8[0] [send] via NET/IB/0/GDRDMA
# 직접 길이 아닐 때: 같은 IB인데 끝이 없다
... NCCL INFO Channel 00/0 : 0[0] -> 8[0] [send] via NET/IB/0
# 소켓으로 내려간 경우(문서의 예시 줄과 같은 꼴)
... NCCL INFO Channel 00/0 : 0[0] -> 8[0] [send] via NET/Socket/0`}</code>
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            소켓으로 내려가는 길이 조용한 이유는 소스에 있다. NCCL은 내장 플러그인으로 IB를 먼저, 소켓을 그다음에 등록해 차례로 초기화를 시도하고 처음 성공한 것을 쓴다. IB에서 장치를 못 찾으면 NET/IB : No device found.를 INFO로 남기고 넘어가는데, INFO 수준이라 로그 수준을 올리기 전에는 아무것도 안 보인다.
          </p>
          <p className="leading-7">
            환경 변수 문서에서 NCCL_IB_DISABLE=1은 IB/RoCE 전송을 막아 소켓 같은 다른 전송으로 가게 한다. 소켓으로 가면 NCCL_SOCKET_IFNAME이 인터페이스를 정하는데, 기본으로는 lo와 docker*를 건너뛰고 ib로 시작하는 이름을 선호한다.
            </p>
            <p className="leading-7">
              IB에서도 NCCL_IB_HCA가 쓸 장치를 정하므로, 고른 장치가 의도한 NIC인지 줄의 장치 번호로 확인한다.
          </p>
          <p className="leading-7">
            읽을 때 조심할 것은 둘이다. 문서는 줄의 모양이 버전에 따라 다를 수 있다고 못 박았고, 송신 줄과 수신 줄이 따로 찍혀 GDRDMA 표시도 방향마다 따로 정해진다. 그래서 한 줄만 보고 판단하지 않고 쓰는 버전의 문서와 소스를 같이 본다.
          </p>
        </div>
        <ReadTable
          head={["증상", "어디를 보나", "정상 출력의 모양(예상 형태)"]}
          rows={[
            ["서버 사이가 소켓으로 감", <code key="a">NCCL_DEBUG=INFO</code>, "Using network IB, 그리고 Channel 줄이 via NET/IB/…"],
            ["IB는 잡혔는데 직접 길이 아님", "Channel 줄의 끝", "…/GDRDMA가 [send]와 [receive] 줄 모두에 있음(조건에 따라 다름)"],
            ["IB를 일부러 끈 흔적", <code key="b">NCCL_IB_DISABLE</code>, "설정하지 않음(ENV 줄에 set by environment가 없음)"],
            ["엉뚱한 NIC를 고름", <code key="c">NCCL_IB_HCA</code>, "의도한 장치 이름과 장치 번호"],
          ]}
        />
      </section>

      <section id="trace" data-teach-level="C" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 기대의 55%를 아래부터 따라가 보기</h2>
        <ShortExplainer spec={TRACE_55_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            맨 앞의 장면으로 돌아가 보자. NIC 하나가 낼 수 있는 한 방향 속도를 50 GB/s로 잡았는데 측정은 27.5 GB/s였다고 하자(설명용 가정). 링크를 먼저 볼 때, 그 NIC의 lspci 줄이 x8로 붙어 있다면 이 값이 천장 안에 들어오는지 계산으로 확인할 수 있다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 링크 구간부터 확인하기"
          question="측정이 기대의 55%라면 링크 폭만으로 설명이 될까?"
          scope="모두 설명용 가정이다. 한 방향, 헤더를 빼기 전의 천장이고 128b/130b 부호화로 계산했다."
          steps={[
            { label: "NIC 선속도", expression: "400 Gb/s ÷ 8 = 50 GB/s", result: "기대값 50 GB/s", reason: "비트를 바이트로 바꾼 값이고, 기대의 55%는 27.5 GB/s다." },
            { label: "x16 슬롯", expression: "32 × 16 × 128/130 ÷ 8 ≈ 63.0 GB/s", result: "50 GB/s보다 큼", reason: "5세대 x16의 한 방향 상한이 50 GB/s보다 크므로 링크 폭만으로는 측정값을 설명할 수 없다." },
            { label: "x8 슬롯", expression: "32 × 8 × 128/130 ÷ 8 ≈ 31.5 GB/s", result: "27.5가 천장 안", reason: "x8이면 선속도의 63%가 천장이고, 측정 27.5는 그 천장의 87% 정도다." },
          ]}
          conclusion="5세대에서 LnkSta가 x8이면 31.5 GB/s가 상한이라 기대값 50 GB/s에 닿을 수 없다. 측정값 27.5 GB/s와 이 상한 사이의 차이는 별도로 확인해야 한다. x16이면 상한이 63.0 GB/s이므로 다음 구간을 살핀다."
          caveats={["천장 대비 87%가 헤더와 프로토콜 비용으로 설명되는지는 이 글이 계산하지 않았다.", "한 NIC의 값이라 여러 NIC가 함께 돌 때의 합은 따로 봐야 한다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            x16이 정상이라면 이어서 topo -m에서 짝 NIC의 등급을 보고, IOMMU 줄과 ACSCtl, 그다음 ib_write_bw를 호스트 메모리와 GPU 메모리로 한 번씩 돌려 견주고, 마지막에 NCCL 로그 줄과 변수를 본다. 어디서 멈추든 그 아래 구간은 정상이라는 읽은 값이 손에 있어야 한다.
          </p>
        </div>
      </section>

      <section id="check-table" data-teach-level="C" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 구간별 확인 한 장 표</h2>
        <ShortExplainer spec={CHECK_SHEET_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            각 절의 표를 합치면 아래 한 장이 된다. 처음의 네 구간 가운데 링크와 배치를 따로 적고 GPU끼리의 직접 길을 더했기 때문에 '구간' 칸은 여섯 가지이고, 링크가 두 줄이라 줄 수는 일곱이다. 위에서 읽지 말고 아래에서 위로 올라가며 쓰면 되고, 출력은 모두 공식 문서와 소스에서 형식을 확인해 만든 예상 형태다.
          </p>
        </div>
        <ReadTable
          head={["구간", "조용히 생기는 일", "확인", "정상의 모양"]}
          rows={[
            ["링크", "x8, 낮은 세대로 붙음", <code key="a">lspci -vv</code>, "LnkSta = LnkCap"],
            ["링크", "재전송이 쌓임", <code key="b">aer_dev_correctable</code>, "합계가 늘지 않음"],
            ["배치", "다른 스위치·소켓", <code key="c">topo -m</code>, "짝 NIC가 PIX 또는 PXB"],
            ["문지기", "변환 모드, ACS", <code key="d">dmesg, ACSCtl</code>, "Passthrough, SrcValid-"],
            ["GPU 사이", "호스트 경유", <code key="e">topo -p2p p</code>, "OK, simpleP2P Test passed"],
            ["NIC와 GPU", "호스트 메모리 경유", <code key="f">ib_write_bw --use_cuda</code>, "호스트 쪽과 비슷"],
            ["라이브러리", "소켓 전송", <code key="g">NCCL_DEBUG=INFO</code>, "via NET/IB/…/GDRDMA"],
          ]}
        />
      </section>

      <section id="sources" data-teach-level="E" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2026-12-25에 직접 열어 확인한 것은 NCCL 문서(환경 변수, GPU 문제 해결, 로그 예시), NCCL 공개 소스(전송 로그 형식, 플러그인 순서, GDR 거리 기본값), 리눅스 커널의 PCI sysfs·AER 문서·IOMMU 소스, pciutils의 lspci 출력 형식, NVIDIA Xid 목록과 nvidia-smi 범례, perftest README다.
          </p>
          <p className="leading-7">
            이 글의 출력은 이 서버에서 실행한 것이 아니라 그 형식을 근거로 만든 예상 형태다. 같은 문서라도 버전마다 바뀔 수 있어, NCCL 문서는 2.32.3 판, 소스는 master를 기준으로 삼았다.
          </p>
        </div>
        <ProgressiveDetail title="확인하지 못한 것" preview="유휴 때의 링크 값, GPUDirect Storage의 폴백 확인, 일부 경고 줄의 정확한 꼴이다.">
          <div className={PROSE}>
            <p className="leading-7">
              PCIe 규격 원문과 x86 IOMMU 문서는 열지 못해 링크 협상 절차와 변환 구조는 쓰지 않았다. 유휴 때 링크가 낮은 세대로 내려가는 장치가 있는지, AER 항목 이름이 재전송 횟수와 어떻게 대응하는지, Passthrough가 NVIDIA 쪽에서 안전하다고 명시됐는지도 확인하지 못했다.
            </p>
            <p className="leading-7">
              NCCL 환경 변수 문서가 적은 NVLS 기본값(NCCL_NVLS_ENABLE)의 동작은 앞선 조사 노트의 요약과 달랐는데(문서에서는 지원이 없을 때 초기화가 실패하지 않지만 자원 할당에 실패하면 실패), 이 글은 NVLS를 다루지 않았다.
              </p>
              <p className="leading-7">
                GPUDirect Storage가 호환 모드로 내려갔는지 보는 방법과, 비고정 메모리 때문에 비동기 복사가 동기로 도는 문제는 근거 문서를 열지 못해 쓰지 않았다.
            </p>
            <p className="leading-7">
              소비자용 GPU에서 막힌 기능을 켜는 우회는 다루지 않았고, 가상 머신과 컨테이너의 장치 전달 설정은 이 글의 범위 밖이다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">13. 조건을 바꾸면 결과는 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            400Gb/s NIC가 4세대 x16 슬롯에 붙어 있다면 슬롯의 한 방향 천장은 얼마이고 선속도의 몇 퍼센트일까? (답: 레인당 16GT/s에 16레인, 부호화 128/130을 곱해 8로 나눈 약 31.5 GB/s이고 50 GB/s의 63%다, 3절)
          </p>
          <p className="leading-7">
            lspci에서 루트 포트의 LnkSta에는 downgraded가 없는데 GPU 줄에는 있다면 무엇을 믿어야 할까? (답: 포트에는 표시를 붙이지 않는 규칙이니 GPU 줄의 표시를 믿고, 위쪽 포트의 값도 같이 본다, 3절)
          </p>
          <p className="leading-7">
            topo -p2p p가 모두 OK인데 집합 연산이 느리다면 다음에는 무엇을 볼까? (답: simpleP2P와 nvbandwidth, 그리고 IOMMU 모드와 ACSCtl이다, 6~7절)
          </p>
          <p className="leading-7">
            로그에 via NET/IB/0은 있는데 GDRDMA가 없다면 어느 구간을 의심해야 할까? (답: NIC와 GPU 사이, 곧 모듈이나 DMA-BUF 조건과 거리 한계다, 8~9절)
          </p>
          <p className="leading-7">
            NCCL 변수를 바꿨는데 처리량이 그대로라면 무엇이 남았을까? (답: 아래 구간의 병목이 남은 것이니 링크부터 다시 확인한다, 2절)
          </p>
        </div>
      </section>
    </>
  );
}
