import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import WarpScheduleViz from "./viz/WarpScheduleViz";
import OccupancyLimitViz from "./viz/OccupancyLimitViz";
import DivergenceMaskViz from "./viz/DivergenceMaskViz";

export default function Warp() {
  return (
    <section id="warp" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        워프 0이 기다리는 동안 어느 워프가 실행될까?
      </h2>
      <WarpScheduleViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <div id="gpu-latency-hiding-occupancy" className="scroll-mt-24">
          <p>
            워프 0이 메모리에서 값을 받아야 다음 명령을 낼 수 있다고 하자. 스케줄러는 자신이 맡은 워프 중 필요한 값이 준비됐고 실행 장치도 쓸 수 있는 <strong>실행 가능한 워프(eligible warp)</strong>를 고른다. 워프 0이 기다리는 사이에 다른 워프의 명령을 내보내 장치가 쉬는 시간을 줄이는 기법을 <strong>지연 숨기기(latency hiding)</strong>라고 한다. 워프 0이 값을 받기까지 걸리는 시간은 그대로다.
          </p>
          <p>
            SM이 동시에 유지할 수 있는 최대 워프 수에 비해 실제로 얼마나 많은 워프가 머무는지를 점유율(occupancy)로 나타낸다. 독립적으로 진행할 워프가 부족하거나 모든 워프가 같은 메모리 요청에 막히면 점유율이 높아도 처리량은 오르지 않는다.
          </p>
        </div>
      </div>
      <OccupancyLimitViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <ExplainedFormula
          question="SM 하나에는 몇 블록이 동시에 머물 수 있을까?"
          idea={
            <p>
              SM의 블록 수 한도와 스레드, 워프, 레지스터, 공유 메모리가 각각 허용하는 블록 수를 비교한다. 이 중 가장 작은 값이 한 SM에 동시에 머물 수 있는 블록 수의 상한이다.
            </p>
          }
          formula={
            "\\begin{aligned} W_B&=\\left\\lceil\\frac{T_B}{W_{size}}\\right\\rceil\\quad B_W=\\left\\lfloor\\frac{W_{SM}}{W_B}\\right\\rfloor\\\\ B_{\\mathrm{res}}&=\\min(B_{\\max},B_T,B_W,B_R,B_S)\\\\ B_T&=\\left\\lfloor\\frac{T_{SM}}{T_B}\\right\\rfloor\\quad B_R=\\left\\lfloor\\frac{R_{SM}}{R_TT_B}\\right\\rfloor\\quad B_S=\\left\\lfloor\\frac{S_{SM}}{S_B}\\right\\rfloor \\end{aligned}"
          }
          mobileFormula={String.raw`\begin{aligned} W_B&=\lceil T_B/W_{size}\rceil\\ B_W&=\lfloor W_{SM}/W_B\rfloor\\ B_T&=\lfloor T_{SM}/T_B\rfloor\\ B_R&=\lfloor R_{SM}/(R_TT_B)\rfloor\\ B_S&=\lfloor S_{SM}/S_B\rfloor\\ B_{\mathrm{res}}&=\min(B_{\max}, B_T,\\ &\qquad B_W,B_R,B_S)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned} W_B&=\underbrace{\left\lceil\frac{T_B}{W_{size}}\right\rceil}_{\text{블록당 워프 수}}\quad B_W=\underbrace{\left\lfloor\frac{W_{SM}}{W_B}\right\rfloor}_{\text{워프 수 한도}}\\ B_{\mathrm{res}}&=\min(\underbrace{B_{\max}}_{\text{블록 상한}},B_T,B_W,B_R,B_S)\\ B_T&=\underbrace{\left\lfloor\frac{T_{SM}}{T_B}\right\rfloor}_{\text{스레드 한도}}\quad B_R=\underbrace{\left\lfloor\frac{R_{SM}}{R_TT_B}\right\rfloor}_{\text{레지스터 한도}}\quad B_S=\underbrace{\left\lfloor\frac{S_{SM}}{S_B}\right\rfloor}_{\text{공유 메모리 한도}} \end{aligned}`}
          operations={[
          { expression: String.raw`\left\lceil\frac{T_B}{W_{size}}\right\rceil`, annotation: ["덜 찬 워프도 한 자리를 쓴다.","따라서 나눈 값을 올림한다.","스레드 130개면 워프 5개다."] },
          { expression: String.raw`\min\left(\begin{gathered}B_{\max},B_T,B_W,\\[4pt]B_R,B_S\end{gathered}\right)`, annotation: ["다섯 조건이 허용하는 블록 수 중","가장 작은 값이 상한이다.","16·8·6·3·5면 레지스터가 3개로 제한한다."] },
          { expression: String.raw`\left\lfloor\frac{T_{SM}}{T_B}\right\rfloor`, annotation: ["SM의 스레드 한도를 블록당","스레드 수로 나누고 내림한다."] },
          { expression: String.raw`\left\lfloor\frac{R_{SM}}{R_TT_B}\right\rfloor`, annotation: ["스레드당 레지스터 수에 블록의","스레드 수를 곱하면 블록당 사용량이다.","줄여도 스필이 늘면 더 느려질 수 있다."] },
          { expression: String.raw`\left\lfloor\frac{S_{SM}}{S_B}\right\rfloor`, annotation: ["가용 공유 메모리 용량을 블록당","정적·동적 사용량의 합으로 나눈다."] },
        ]}
          terms={[
            {
              symbol: "B_{\\max}",
              name: "블록 수 한도",
              description:
                "한 SM에 동시에 머물 수 있도록 하드웨어가 허용하는 최대 블록 수다.",
            },
            {
              symbol: "T_{SM},T_B",
              name: "스레드 수",
              description:
                "SM의 스레드 수 한도와 블록당 스레드 수다.",
            },
            {
              symbol: "W_{SM},W_B,W_{size}",
              name: "워프 수와 크기",
              description:
                "SM의 워프 수 한도와 블록당 워프 수, NVIDIA 워프 하나의 스레드 수인 32를 가리킨다.",
            },
            {
              symbol: "R_{SM},R_T",
              name: "레지스터 수",
              description:
                "SM의 레지스터 수와 컴파일러가 보고한 스레드당 레지스터 수다.",
            },
            {
              symbol: "S_{SM},S_B",
              name: "공유 메모리",
              description:
                "SM의 가용 공유 메모리 용량과 블록당 정적·동적 사용량의 합이다.",
            },
          ]}
          assumptions={[
            "레지스터와 공유 메모리의 실제 할당 단위, GPU 구조별 SM 내부 구역의 제약은 생략했다. 쓰지 않는 자원은 해당 상한을 비교에서 뺀다.",
            "컴파일러 옵션과 실행 구성을 정하고 같은 커널을 비교한다.",
            "동시에 머물 수 있는 블록이 늘면 지연을 숨길 기회가 늘어난다. 그만큼 성능이 좋아진다는 보장은 없다.",
          ]}
          interpretation="블록 수 한도가 16개이고 스레드, 워프, 레지스터, 공유 메모리가 각각 8개, 6개, 3개, 5개를 허용하면 상한은 3개다. 레지스터 사용량을 줄여 상한을 4개로 늘려도 스필 때문에 전송량이 늘면 실행 시간이 길어질 수 있다."
        />
      </div>
      <DivergenceMaskViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          워프 안에서 분기 결과가 갈리면 활성 마스크로 경로마다 실행할 레인을 고른다. 이때 쉬는 레인이 생겨도 각자 필요한 계산을 마치면 올바른 결과를 얻는다. 짧은 분기를 없애느라 명령이 늘면 오히려 느려질 수 있다. 프로파일러에서 실행 가능한 워프 수, 대기 원인과 분기 효율을 커널 실행 시간과 함께 확인한다.
        </p>
        <div id="paper-cuda-occupancy" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA CUDA Programming Guide — Hardware Multithreading"
            citeKey={3}
            href="https://docs.nvidia.com/cuda/cuda-c-programming-guide/index.html#hardware-multithreading"
          >
            NVIDIA는 블록당 자원 사용량이 SM에 머물 수 있는 블록과 워프 수를 어떻게 제한하는지, 스케줄러가 준비된 명령을 어떻게 고르는지 설명한다. 점유율이 가장 높을 때 커널 실행 시간이 가장 짧다고 보장하지 않는다.
          </CitationBlock>
        </div>
        <div id="paper-nsight-warp-states" className="scroll-mt-24">
          <CitationBlock
            source="NVIDIA Nsight Compute — Profiling Guide"
            citeKey={4}
            href="https://docs.nvidia.com/nsight-compute/ProfilingGuide/"
          >
            Nsight Compute는 SM에 머무는 워프(active), 실행 가능한 워프(eligible), 명령을 내보낸 워프(issuing)를 구별한다. 예를 들어 메모리 읽기 결과를 기다리는 명령에 대기 표본이 잡혀도 값을 요청한 명령은 따로 있을 수 있다. 가장 잦은 대기 사유만으로 원인이나 커널 전체의 병목을 단정하기 어렵다. 명령 발행 빈도와 소스 코드, GPU 기계어(SASS), 커널 시간을 함께 확인한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
