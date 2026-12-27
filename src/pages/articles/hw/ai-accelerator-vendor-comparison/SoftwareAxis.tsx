import ShortExplainer from "@/components/viz/ShortExplainer";
import { FEATURES } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";

export default function SoftwareAxis() {
  return (
    <section id="software-axis" className="scroll-mt-20">
      <h2 className="mb-6 break-keep text-2xl font-bold">
        모델을 불러온 뒤 어떤 기능을 시험해야 할까?
      </h2>
      <ShortExplainer spec={FEATURES} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          70B 모델 파일을 열었다면 토크나이저와 정밀도를 맞추고 품질 기준을 충족하는지 확인한다. 다음으로 문맥 32K인 요청 8개를 동시에 처리할 때 어텐션 커널과 집단 통신이 실제 가속기에서 실행되는지 본다.
        </p>
        <p className="leading-7">
          서비스에 필요한 기능도 따로 시험한다. 요청 묶음 처리와 공통 접두사 캐시가 필요한지 정한다. 양자화와 LoRA, 추측 디코딩과 관측 기능을 하나씩 켜 본다. 필요한 기능이 빠지거나 느린 경로로 돌아가면 같은 조건에서 성능을 비교할 수 없다.
        </p>
        <p className="leading-7">
          NVIDIA는 CUDA 계열, AMD는 ROCm, Intel Gaudi는 SynapseAI, Google TPU는 TPU 컴파일러와 실행 환경, AWS Trainium은 Neuron을 쓴다. 모두 PyTorch를 쓸 수 있더라도 지원하는 연산과 입력 모양, 컴파일 시간과 서비스 기능은 다르다. 모델 코드를 거의 바꾸지 않는다고 해서 대체 경로와 재컴파일에 드는 시간까지 사라지지는 않는다.
        </p>
      </div>

      <TermBreakdown
        title="지원 여부를 네 가지로 나눠 확인한다"
        items={[
          {
            term: "불러오기(Load)",
            description: "같은 모델과 토크나이저 파일을 해당 실행 환경에서 열어 메모리에 올린다.",
            example: "후보마다 모델과 토크나이저의 해시, 버전과 정밀도를 맞춘다.",
            boundary: "모델을 불러와도 모든 연산을 가속기에서 수행하는지는 따로 확인해야 한다.",
          },
          {
            term: "정확성(Correctness)",
            description: "같은 평가 자료에서 품질과 토큰 결과가 허용 오차 안에 드는지 본다.",
            example: "양자화하거나 컴파일러가 연산 그래프를 다시 쓴 뒤에는 정확도를 먼저 확인한다.",
            boundary: "품질 기준을 충족하지 못한 후보는 처리량이 높아도 비교에서 뺀다.",
          },
          {
            term: "기능 일치(Feature parity)",
            description: "운영에 필요한 스케줄러와 캐시, 어댑터와 디코딩 기능이 실제 실행 경로에서 켜져야 한다.",
            example: "연속 배치 처리와 접두사 캐시가 꺼진 대체 경로의 결과를 기존 환경의 수치와 직접 비교하지 않는다.",
            boundary: "엔진이 해당 백엔드를 지원해도 필요한 기능 조합이 작동하는지 따로 검사한다.",
          },
          {
            term: "운영 조건 일치(Operational parity)",
            description: "지표와 추적 기록, 성능 분석과 업그레이드, 이전 버전 복구와 장애 격리 절차가 운영 기준에 맞아야 한다.",
            example: "컴파일 캐시가 없는 상태에서 처음 시작하는 시간과 장치 하나가 고장 난 뒤 복구하는 시간도 잰다.",
            boundary: "한 번의 성능 시험을 통과했다고 장기간 운영할 수 있다고 단정할 수 없다.",
          },
        ]}
      />

      <h3 id="acceptance-run" className="mt-10 mb-3 scroll-mt-24 break-keep text-xl font-semibold">
        같은 파일로 정확도와 성능을 차례로 확인한다
      </h3>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <ol className="leading-7">
          <li>모델과 토크나이저의 해시, 정밀도, 32K 입력 분포와 동시 요청 8개를 고정한다.</li>
          <li>컴파일 로그와 성능 분석기에서 지원하지 않는 연산과 CPU로 돌아간 작업, 재컴파일을 찾는다.</li>
          <li>같은 평가 자료에서 정확도 기준을 충족하는지 먼저 확인한다.</li>
          <li>필수 서비스 기능을 하나씩 켜고 기능별 결과와 늘어난 메모리 사용량을 기록한다.</li>
          <li>준비된 상태와 처음 시작하는 상태를 나눠 TTFT와 TPOT의 p50과 p95, 처리량과 오류, 전력을 잰다.</li>
          <li>드라이버와 실행 환경, 엔진 버전과 컴파일 결과물을 측정 결과와 함께 보관한다.</li>
        </ol>
        <p className="leading-7">
          이 순서로 기록하면 최대 성능이 높은 후보도 CPU로 돌아간 연산이나 빠진 기능 때문에 탈락한 이유를 알 수 있다. 같은 가속기라도 실행 환경이나 드라이버, 엔진이 바뀌면 별개의 시험으로 기록한다. 측정 조건과 백분위수는 <Link to="/cs/ai/serving-benchmark-methodology">서빙 벤치마크 방법론</Link>에 따라 해석한다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="API 변환 뒤에 무엇을 더 확인할까?"
          preview="원본 코드의 API와 실행 커널, 집단 통신과 서비스 기능, 운영 도구를 나눠 살핀다."
        >
          <p className="leading-7">
            CUDA 호출을 HIP으로 바꾸거나 PyTorch 백엔드를 교체하면 코드는 실행될 수 있다. 하지만 어텐션과 양자화에 쓰는 전용 커널, 집단 통신 알고리즘, 그래프 컴파일러가 지원하는 입력 모양이나 메모리 배치 방식이 바뀌면 기존과 같은 실행 성능을 재현하기 어렵다.
          </p>
          <p className="leading-7">
            코드 변환과 정확도 확인, 기능 일치와 목표 p95 충족 여부를 따로 기록한다. CUDA와 HIP의 짧은 예제는 <Link to="/cs/gpu/amd-gpu-execution-and-hip#source">실행 모델과 HIP</Link>에서, 집단 통신은 <Link to="/cs/gpu/gpu-collective-network">GPU 집단 통신망</Link>에서 이어서 살펴볼 수 있다.
          </p>
        </ProgressiveDetail>
      </div>
    </section>
  );
}
