import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ContextViz from "./viz/ContextViz";
import CpuGpuCompareViz from "./viz/CpuGpuCompareViz";
import SaxpyTraceViz from "./viz/SaxpyTraceViz";

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        스레드 256개가 한 블록에서 워프 8개로 나뉜다
      </h2>
      <ContextViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          GPU에서 원소 1,048,576개를 계산할 때 스레드 하나가 원소 하나를 맡으면, 블록 하나에 스레드 256개씩 총 4,096개 블록이 필요하다. 이 중 첫 블록은 어디서 어떤 순서로 실행될까?
        </p>
        <p>
          CPU가 GPU에 계산을 요청하는 순간부터 <strong>첫 워프가 결과 32개를 저장할 때까지</strong> 따라가 보자. CPU가 커널을 호출하면 CUDA 런타임이 블록들을 하나의 그리드로 구성한다. GPU는 블록마다 실행할 곳을 정하고 워프 단위로 명령을 내보낸다.
        </p>
        <p>
          GPU는 독립적으로 실행할 수 있는 여러 스레드의 상태를 칩 안에 보관한다. 한 워프가 메모리에서 값이 오기를 기다리는 동안 다른 워프의 명령을 내보내면 같은 시간에 더 많은 일을 처리할 수 있다.
        </p>
        <p>
          그리드와 블록 안에서 스레드 좌표를 원소 번호로 바꾸는 계산은{" "}
          <Link to="/cs/gpu/cuda-thread-hierarchy">CUDA 스레드 계층 글</Link>에서 설명한다.
          여기서는 원소 번호가 정해진 뒤 어느 장치가 계산하고 메모리에서 얼마나 많은 데이터를 옮기는지 살핀다.
        </p>
        <p>
          예로 든 SAXPY 커널은 1,048,576개 원소에 각각 <code>y[i] = a × x[i] + y[i]</code>를 적용한다. 두 배열 모두 원소 하나가 4바이트인 <code>float</code>형이다. 첫 블록의 워프 0이 맡은 원소는 0번부터 31번까지다.
        </p>
      </div>
      <ContentBoundary article="gpu-architecture" />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="host-device-execution-trace" className="scroll-mt-24">
          첫 블록은 어느 SM에서 실행될까?
        </h3>
        <p>
          프로그래머는 그리드와 블록의 크기를 정한다. 실제로 블록을 받아 실행하는 장치는 스트리밍 멀티프로세서(SM)다. SM에는 어느 워프에 명령을 내릴지 고르는 스케줄러와 명령을 수행하는 실행 장치가 있다.
        </p>
      </div>
      <SaxpyTraceViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          블록은 실행을 마칠 때까지 한 SM에 머문다. 어느 SM이 언제 블록을 받을지는 보장되지 않는다.
          SM은 블록의 스레드를 번호순으로 32개씩 묶어 워프를 만든다. 스레드 하나가 특정 CUDA 코어를 계속 차지하는 것은 아니다.
        </p>
        <p>
          CPU는 복잡한 분기를 처리하고 스레드 하나의 대기 시간을 줄이려고 큰 캐시와 분기 예측, 명령의 순서를 바꿔 실행하는 회로에 트랜지스터를 많이 쓴다. GPU는 상대적으로 제어 회로의 비중을 줄이고 동시에 계산할 자리와 스레드 상태를 저장할 공간을 늘린다.
        </p>
        <p>
          데이터가 충분히 많고 같은 계산을 반복할 때 GPU의 이점이 커진다. 작업이 작거나 스레드마다 실행할 경로가 크게 갈리거나 메모리 요청을 동시에 충분히 보낼 수 없으면 커널 호출과 데이터 이동에 드는 시간을 만회하기 어렵다.
        </p>
      </div>
      <CpuGpuCompareViz />
      <div
        id="paper-cuda-execution-model"
        className="prose prose-neutral max-w-none scroll-mt-24 dark:prose-invert"
      >
        <CitationBlock
          source="NVIDIA CUDA Programming Guide — Programming Model"
          citeKey={1}
          href="https://docs.nvidia.com/cuda/cuda-programming-guide/01-introduction/programming-model.html"
        >
          NVIDIA는 스레드 블록을 SM에 배치하는 방식과 한 워프의 스레드 32개가 같은 명령을 각자의 데이터에 적용하는 SIMT 실행을 설명한다. SM의 실행 장치 수나 한 번에 내보낼 수 있는 명령 수는 세대에 따라 다르다. 대상 GPU의 연산 능력 등급과 장치 속성을 확인하고 프로파일러로 실제 동작을 측정한다.
        </CitationBlock>
      </div>
    </section>
  );
}
