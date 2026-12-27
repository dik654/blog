import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import MemoryHierarchyViz from "./viz/MemoryHierarchyViz";
import RooflineBoundViz from "./viz/RooflineBoundViz";

export default function MemoryHierarchy() {
  return (
    <section id="memory-hierarchy" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        워프가 읽고 쓰는 384바이트가 모두 HBM을 오갈까?
      </h2>
      <MemoryHierarchyViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <div id="gpu-memory-traffic-hierarchy" className="scroll-mt-24">
          <p>
            레지스터는 스레드가 연산에 쓸 값을 보관한다. 공유 메모리에는 같은 블록의 스레드들이 함께 쓸 값을 둔다. L1 캐시는 주로 한 SM의 요청을 처리하고 L2 캐시는 칩 전체의 SM이 함께 쓴다.
          </p>
          <p>
            장치 메모리인 HBM이나 GDDR은 용량이 크고 연속된 데이터를 빠르게 옮길 수 있다. 다만 한 번 읽기를 요청하고 결과가 오기까지 오래 걸린다. 연속된 주소의 요청을 묶어 전송 횟수를 줄이고 그동안 다른 워프에서 준비된 명령을 실행한다.
          </p>
          <p>
            워프 0이 두 배열을 읽으면 32 × 4 × 2 = 256바이트, 결과를 쓰면 32 × 4 = 128바이트다. 합계 384바이트가 모두 HBM을 오간다고 가정하고 상수 a의 전송을 제외하면 연산 집약도는 64 ÷ 384 = 1/6 FLOP/B다. 실제 전송량은 캐시 적중과 쓰기 정책에 따라 달라진다. 캐시와 공유 메모리의 공간 배분도 세대마다 달라서 접근 지연을 일정한 주기 수로 단정하기 어렵다.
          </p>
          <p>
            레지스터가 부족할 때 컴파일러는 일부 값을 스레드 전용인 <em>로컬 메모리 주소 공간</em>에 옮길 수 있다. 이를 스필이라고 한다. 이 공간은 장치 메모리에 있어 스필 때문에 칩 밖으로 추가 전송이 생길 수 있다. 전역 메모리 요청을 하나로 묶는 방법과 공유 메모리의 뱅크 충돌을 패딩으로 줄이는 방법은{" "}
            <Link to="/cs/gpu/cuda-shared-memory">공유 메모리 글</Link>에서 계산한다.
          </p>
        </div>
      </div>
      <RooflineBoundViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <ExplainedFormula
          question="HBM 대역폭이 커널의 처리량을 얼마나 제한할까?"
          idea={
            <p>
              연산 집약도는 실행한 부동소수점 연산 수를 HBM에서 옮긴 바이트 수로 나눈 값이다. 여기에 최대 대역폭을 곱한 값과 장치의 최대 연산 처리량 중 작은 값이 이론상 상한이다. 다음은 앞의 SAXPY와 별개로 연산 집약도가 2 FLOP/B인 커널의 예다.
            </p>
          }
          formula={
            "\\begin{aligned} I&=\\frac{F}{Q}\\\\ P_{\\mathrm{bound}}&=\\min\\left(P_{\\mathrm{peak}},\\ I B_{\\mathrm{peak}}\\right) \\end{aligned}"
          }
          mobileFormula={String.raw`\begin{aligned} I&=\frac{F}{Q}\\ P_{\mathrm{bound}}&=\min(P_{\mathrm{peak}},\\ &\qquad I B_{\mathrm{peak}})\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned} I&=\frac{\underbrace{F}_{\text{실행한 FLOP}}}{\underbrace{Q}_{\text{HBM 전송량}}}\\ P_{\mathrm{bound}}&=\min\left(\underbrace{P_{\mathrm{peak}}}_{\text{계산 한계}},\ \underbrace{I B_{\mathrm{peak}}}_{\text{전송 한계}}\right) \end{aligned}`}
          operations={[
          { expression: String.raw`\frac{F}{Q}`, annotation: ["HBM에서 1바이트를 옮길 때마다","수행한 연산 수가 연산 집약도다.","단위는 FLOP/byte다. 여기서는 I=2다."] },
          { expression: String.raw`\min\left(P_{\mathrm{peak}},\ I B_{\mathrm{peak}}\right)`, annotation: ["계산과 전송의 상한을 비교한다.","더 작은 쪽이 처리량의 상한이다.","2 × 3 = 6 TFLOP/s는 60보다 작다."] },
        ]}
          terms={[
            {
              symbol: "F",
              name: "연산량",
              description:
                "분석할 구간에서 수행한 부동소수점 연산 수다.",
            },
            {
              symbol: "Q",
              name: "HBM 전송량",
              description:
                "같은 구간에서 HBM과 칩 사이를 오간 바이트 수다.",
            },
            {
              symbol: "I",
              name: "연산 집약도",
              description: "1바이트당 수행한 연산 수로 단위는 FLOP/byte다.",
            },
            {
              symbol: "B_{\\mathrm{peak}}",
              name: "최대 대역폭",
              description: "HBM이 사양상 1초에 옮길 수 있는 최대 바이트 수다.",
            },
            {
              symbol: "P_{\\mathrm{peak}}",
              name: "최대 연산 처리량",
              description:
                "선택한 정밀도에서 사양상 가능한 최대 처리량으로 단위는 FLOP/s다.",
            },
          ]}
          assumptions={[
            "같은 커널에서 연산 횟수를 세는 기준, 정밀도와 읽고 쓴 바이트 수를 재는 구간을 맞춘다.",
            "두 상한은 병렬 작업이 충분하고 접근 패턴이 이상적이라고 가정한다. 캐시 효과와 명령의 종류, 명령 간 의존성은 따로 반영하지 않는다.",
            "실제 처리량은 프로파일러로 실행 시간과 전송량을 측정해 다시 구한다.",
          ]}
          interpretation="연산 집약도가 2 FLOP/byte이고 대역폭 상한이 3 TB/s면 전송 속도로 정해지는 처리량 상한은 6 TFLOP/s다. 장치가 60 TFLOP/s를 계산할 수 있어도 이 예에서는 메모리 대역폭부터 살핀다. 실제 병목은 측정해야 알 수 있다."
        />
        <div id="paper-cuda-memory-hierarchy" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA CUDA C++ Best Practices Guide — Memory Optimizations"
            citeKey={2}
            href="https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/"
          >
            NVIDIA는 전역 메모리 전송 횟수를 줄이고 여러 번 쓸 데이터를 공유 메모리에 미리 옮기는 원칙을 설명한다. 접근 지연과 속도 향상 폭은 장치 구조와 접근 패턴에 따라 달라진다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
