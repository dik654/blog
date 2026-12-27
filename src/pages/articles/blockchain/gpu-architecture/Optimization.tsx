import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import OptimizationViz from "./viz/OptimizationViz";

const decisions = [
  [
    "메모리 대역폭",
    "HBM 전송량과 전송 횟수가 많고 연산 장치가 자주 쉰다.",
    "배치를 바꿔 연속된 요청을 묶거나 데이터를 재사용한다. 커널을 합치는 방법도 있다.",
  ],
  [
    "메모리 지연",
    "대역폭을 적게 쓰는데도 메모리 의존성 대기(long scoreboard)가 잦고 실행 가능한 워프가 적다.",
    "독립 작업과 점유율을 늘리거나 데이터를 미리 읽는다.",
  ],
  [
    "연산",
    "연산 파이프라인이 계속 바쁘다.",
    "알고리즘과 정밀도, 명령 구성을 검토한다.",
  ],
  [
    "호출과 동기화",
    "짧은 커널과 그 사이의 공백이 시간표의 대부분을 차지한다.",
    "작업을 묶거나 커널을 합친다. 스트림 사이에 꼭 필요한 대기만 남긴다.",
  ],
] as const;

export default function Optimization() {
  return (
    <section id="optimization" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        어느 구간을 줄여야 전체 실행 시간이 짧아질까?
      </h2>
      <OptimizationViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <div id="gpu-peak-achieved-boundary" className="scroll-mt-24">
          <p>
            사양표의 최대 연산 처리량과 HBM 대역폭은 이상적인 상한이다. 실제 처리량은 실행한 연산 수나 옮긴 바이트 수를 커널 실행에 걸린 시간으로 나눠 구한다.
          </p>
          <p>
            앞의 예에서 실제 연산 처리량을 4 TFLOP/s로 측정했다면 먼저 전송 상한 6 TFLOP/s와의 차이를 살핀다. 시간 순서대로 기록한 실행 내역에서 가장 오래 걸린 커널과 장치가 쉰 구간을 찾는다. 측정 지표로 병목을 짐작한 뒤 한 번에 한 조건만 바꾸고 결과의 정확성과 전체 실행 시간을 다시 확인한다.
          </p>
        </div>
        <div className="not-prose my-6 overflow-hidden rounded-lg border border-border/70">
          <div className="hidden grid-cols-[0.8fr_1.4fr_1.1fr] gap-3 border-b bg-muted/30 px-4 py-3 text-xs font-semibold text-muted-foreground md:grid">
            <span>후보 병목</span>
            <span>관찰</span>
            <span>우선 실험</span>
          </div>
          <div className="divide-y divide-border/70">
            {decisions.map(([kind, evidence, experiment]) => (
              <article
                key={kind}
                className="grid min-w-0 gap-2 px-4 py-4 text-sm md:grid-cols-[0.8fr_1.4fr_1.1fr] md:gap-3"
              >
                <strong>{kind}</strong>
                <p className="break-words leading-6">{evidence}</p>
                <p className="break-words leading-6 text-muted-foreground">
                  {experiment}
                </p>
              </article>
            ))}
          </div>
        </div>
        <p>
          전역 메모리 요청을 묶거나 뱅크 충돌을 줄였을 때 전송 횟수가 어떻게 달라지는지는{" "}
          <Link to="/cs/gpu/cuda-shared-memory">공유 메모리 글</Link>에서, 스트림과 이벤트로 실행을 겹칠 수 있는 조건은{" "}
          <Link to="/cs/gpu/cuda-sync-streams">동기화와 스트림 글</Link>에서 계산한다. PCIe와 NVLink, 네트워크에서 주로 기다린다면 커널을 줄여도 전체 시간은 거의 그대로일 수 있다.{" "}
          <Link to="/cs/gpu/hw-network">장치 간 연결 글</Link>에서 GPU 밖의 경로를 살핀다.
        </p>
        <div id="paper-roofline-model" className="scroll-mt-24">
          <CitationBlock
            source="Williams et al. — The Roofline Model: A Pedagogical Tool for Program Analysis and Optimization"
            citeKey={5}
            type="paper"
            href="https://escholarship.org/uc/item/3qf383m0"
          >
            루프라인(Roofline) 모형은 데이터 전송량당 연산 수와 장치의 최대 연산 처리량 및 대역폭을 비교해 도달 가능한 처리량의 상한을 구한다. 캐시나 명령 간 의존성까지 반영해 주기마다 성능을 예측하지는 않는다. 실제 병목은 프로파일러로 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
