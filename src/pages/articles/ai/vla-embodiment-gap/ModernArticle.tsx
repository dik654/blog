import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import EmbodimentGapViz from "./viz/EmbodimentGapViz";
import SystemBoundaryViz from "./viz/SystemBoundaryViz";
import DataScaleViz from "./viz/DataScaleViz";
import ActionTokenViz from "./viz/ActionTokenViz";
import ComponentChainViz from "./viz/ComponentChainViz";
import PixelRayViz from "./viz/PixelRayViz";
import ControlTickViz from "./viz/ControlTickViz";
import { ACTION_INTERFACE_HEAD_SHORT, EMBODIMENT_ALIGNMENT_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import { EmbodiedVisionLocator, EmbodiedVisionMapReturn } from "../shared/EmbodiedVisionLocator";

function EvidenceTag({ children }: { children: string }) {
  return (
    <span className="not-prose mr-2 inline-flex border border-border bg-muted/30 px-2 py-0.5 text-[11px] font-bold text-foreground/75">
      {children}
    </span>
  );
}

export default function ModernArticle() {
  return (
    <article className="space-y-16">
      <EmbodiedVisionLocator
        current="vla"
        question="이미지에서 컵을 찾은 결과가 실제 로봇의 안전한 움직임이 되려면 어떤 계약을 더 통과해야 할까?"
        fixture="‘컵을 집어’라는 한 요청이 의미·3D 좌표·행동·제어·재관측을 통과하는 과정을 따라간다."
        parentHref="/cs/ai/multimodal-retrieval-and-visual-grounding#grounding"
        parentLabel="문장과 이미지 영역을 연결하는 그라운딩"
      />
      <section id="overview" className="scroll-mt-20 space-y-7">
        <h2 className="text-2xl font-bold">컵을 알아본 로봇이 컵을 집기까지 맞춰야 할 다섯 가지 조건</h2>
        <EmbodimentGapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            LLM이 “컵”이라는 말을 알고 VLM이 이미지에서 컵을 찾았다고 해도 로봇은 아직 움직일 수
            없다. 픽셀을 카메라 좌표의 3D 위치로 바꾸고, 지금 로봇의 몸(morphology)이 실행할 행동으로
            표현하고, 충돌과 접촉을 견디는 제어기로 내린 뒤, 새 관측으로 성공 여부를 다시 확인해야
            한다. 이렇게 이어진 간극을 이 글에서는 <strong>Embodiment Gap</strong>이라고 부른다.
          </p>
          <p className="leading-8">
            그래서 <strong>LLM → VLM → VLA</strong>를 modality 하나씩 붙이는 직선 확장으로만 보면 핵심을
            놓친다. 아래로 갈수록 의미의 정확성 말고도 좌표계, 동역학, 제어 주기, 로봇마다 다른 인터페이스가
            더해진다. VLM 지식을 옮겨 오는 일은 출발점일 뿐, 물리적 행동으로 일반화된다는 보증서가 되지 못한다.
          </p>
          <p className="leading-8">
            <EvidenceTag>2026-08-26 · 연구 프레임</EvidenceTag>
            최근 TMLR survey가 “embodiment gap”을 로봇 파운데이션 모델에서 재사용할 수 있는 기반과 대상
            로봇에서 여전히 필요한 적응 사이의 간극으로 정식화했지만, arXiv v1이 공개된 지 일주일 남짓이다.
            여기서는 그 용어를 결론으로 쓰지 않고, RT-2·OpenVLA·Octo와 독립적인 견고성 평가가 공통으로
            드러내는 경계를 묶는 분석 틀로만 쓴다.
          </p>
          <p className="leading-8">
            <strong>VLM → VLA transfer</strong>는 vision-language model이 이미지·텍스트 데이터로 얻은 의미·상식·물리
            지식을 로봇이 실행하는 행동 정책으로 넘기는 절차이며, 이 글 전체의 실제 출발점이다.
          </p>
          <p className="leading-8">
            Embodied AI는 인터넷에서 모은 데이터셋이 아니라 자기 몸으로 환경과 상호작용하며 지각과 행동을 함께
            배우는 에이전트를 가리킨다. VLA는 그런 에이전트에 VLM 지식을 이식하려는 구체적인 시도다.
          </p>
          <p className="leading-8">
            <EvidenceTag>공식 artifact</EvidenceTag>
            이식이 필요한 이유는 데이터 규모 차이다. LAION-5B 같은 인터넷 규모 이미지-텍스트 말뭉치는
            58억 5천만 쌍을 공개했지만, 이 글이 다루는 OpenVLA·Octo의 로봇 시연은 각각 97만·80만
            trajectory에 그친다.
          </p>
        </div>
        <DataScaleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            자릿수로 3~4자리 차이 나는 이 로봇 데이터 부족이 VLM의 world knowledge를 그대로 재사용해야 하는
            이유다.
          </p>
          <p className="leading-8">
            <EvidenceTag>논문 자기보고</EvidenceTag>
            RT-2는 이 world knowledge transfer 효과를 수치로 보고한다. 본 적 없는 물체·배경·환경 평가의
            평균에서 가장 나은 baseline인 MOO는 성공률 35%(RT-1은 32%)였고 RT-2는 62%를 기록했다. 웹 규모 VLM과 함께
            fine-tune한 것이 측정 가능한 이득이라는 근거일 뿐, 모든 로봇과 작업에서 그대로 재현된다는 뜻은
            아니다.
          </p>
        </div>

        <p className="font-semibold">그림을 보기 전에 세 가지를 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6">
          <li>VLM이 이미지에서 컵을 찾으면 로봇이 바로 실행할 관절 행동도 정해질까?</li>
          <li>RT-2의 특정 평가에서 62%가 나왔다는 사실이 모든 로봇과 작업의 성공률을 보장할까?</li>
          <li>픽셀 grounding이 맞으면 depth·보정(calibration)·충돌 오차와 무관하게 grasp도 성공할까?</li>
        </ol>
        <p>답은 <strong>아니요, 아니요, 아니요</strong>다. 의미 인식 뒤에도 좌표·행동 표현·동역학·제어·재관측 계약을 차례로 통과해야 한다.</p>
        <ContentBoundary article="vla-embodiment-gap" />

        <div id="paper-embodiment-gap-survey" className="scroll-mt-20">
          <CitationBlock source="The Embodiment Gap in Robot Foundation Models (TMLR, arXiv v1 2026-08-19)" citeKey={1} type="paper" href="https://arxiv.org/abs/2608.18433">
            <p><strong>문제:</strong> 파운데이션 모델에서 재사용할 수 있는 표현과 대상 로봇에서 필요한 embodiment adaptation 사이를 분류한다.</p>
            <p><strong>핵심 기여:</strong> 재사용되는 structure type과 대상 실행에서 적응이 필요한 stage를 두 축으로 정리하고 reporting framework를 제안한다.</p>
            <p><strong>전제:</strong> TMLR 2026년 8월 논문과 2026-08-19 arXiv v1의 문헌 선정 범위다.</p>
            <p><strong>근거 범위:</strong> 이 글이 쓰는 “embodiment gap”의 최신 분류 틀이다. 블로그 편집부가 2026-09-19에 공개 revision을 다시 확인한다.</p>
            <p><strong>비주장:</strong> survey의 taxonomy가 합의된 표준이거나 특정 architecture가 우월하다는 것을 입증한다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-embodied-ai-survey" className="scroll-mt-20">
          <CitationBlock source="A Survey of Embodied AI: From Simulators to Research Tasks" citeKey={15} type="paper" href="https://arxiv.org/abs/2103.04918">
            <p><strong>문제:</strong> 인터넷 데이터셋으로 학습하는 것과 구분되는 embodied agent 연구의 simulator·task·평가 범위를 정리한다.</p>
            <p><strong>핵심 기여:</strong> 에이전트가 자기 몸으로 환경과 상호작용하며 egocentric perception으로 배운다는 embodied AI 정의와 연구 분류를 제시한다.</p>
            <p><strong>전제:</strong> 2021년 survey 시점에 공개된 simulator·benchmark·연구 범위다.</p>
            <p><strong>근거 범위:</strong> 이 글이 VLA를 embodied AI의 한 사례로 놓을 때 쓰는 정의 출처다.</p>
            <p><strong>비주장:</strong> 이후 등장한 VLA·foundation model 계열의 성능이나 taxonomy를 규정하지 않는다.</p>
          </CitationBlock>
        </div>
        <div id="paper-laion5b" className="scroll-mt-20">
          <CitationBlock source="LAION-5B: An Open Large-Scale Dataset for Training Next Generation Image-Text Models" citeKey={16} type="paper" href="https://arxiv.org/abs/2210.08402">
            <p><strong>문제:</strong> 웹 규모 이미지-텍스트 pretraining에 쓸 수 있는 공개 규모의 데이터셋이 없다는 문제를 다룬다.</p>
            <p><strong>핵심 기여:</strong> CLIP으로 거른 이미지-텍스트 쌍 58억 5천만 개(영어 23억 2천만 개 포함)를 공개한다.</p>
            <p><strong>전제:</strong> 논문이 공개한 시점의 crawling·filtering 절차와 language 분포다.</p>
            <p><strong>근거 범위:</strong> 인터넷 규모 pretraining과 로봇 시연 데이터의 규모 차이를 보여 주는 대표 수치다.</p>
            <p><strong>비주장:</strong> 이 corpus가 VLM 또는 RT-2 학습에 직접 쓰였다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="action-interface" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>1단계 · 로봇이 받을 행동 값의 형식부터 맞춘다</h2>
        </div>
        <ShortExplainer spec={ACTION_INTERFACE_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            VLA(Vision-Language-Action model)는 시각 관측과 언어 지시를 조건으로 로봇 행동을 생성하는 모델
            계열이다. 그런데 행동은 자연어 토큰처럼 이미 표준화된 어휘가 아니다.
          </p>
          <p className="leading-8">
            6-DoF end-effector pose, 관절 위치·속도, gripper 상태, 이동 waypoint는 차원·단위·주기부터 서로
            다르다.
          </p>
          <p className="leading-8">
            RT-2는 로봇 행동을 텍스트 토큰으로 표현했고, ACT는 여러 미래 행동을 chunk로 예측했으며,
            Diffusion Policy와 π0는 각각 diffusion과 flow matching으로 연속 궤적의 분포를 다룬다.
          </p>
          <p className="leading-8">
            이 순서는 세대 교체가 아니다. 다중 모드(multimodal) 행동을 표현하는 능력, 반복 표본 추출의 비용,
            제어 주기, 시연 수가 함께 맞아야 한다. 플로 매칭의 일반 목적 함수는
            <Link to="/cs/ai/diffusion-continuous-time#flow-matching">연속 시간 확산의 플로 매칭 절</Link>에서 설명한다.
          </p>
          <p className="leading-8">
            언어 지시를 로봇 행동으로 옮기려면 서로 다른 세 grounding을 구분해야 한다. language grounding은
            “컵”이라는 단어를 실제 세계의 특정 물체에 연결하고, spatial grounding은 그 물체를 3D 공간의
            좌표·자세에 연결하며, action grounding은 그 좌표를 구체적인 로봇 행동 sequence로 매핑한다.
          </p>
          <p className="leading-8">
            세 grounding은 순서대로 쌓이지만 자동으로 이어지지는 않는다. 공간 추론(spatial reasoning), 곧
            “컵이 접시 왼쪽에 있다”처럼 물체 사이의 공간 관계를 추론하는 과정이 틀리면 spatial grounding이 잘못된
            좌표를 내고, 그 오차가 action grounding까지 그대로 전해진다.
          </p>
          <p className="leading-8">
            <EvidenceTag>논문 자기보고</EvidenceTag>
            세 grounding을 모두 통과해도 action-space alignment 문제가 남는다. VLM은 이산적인 텍스트
            토큰이나 이미지 영역으로 학습했지만, 로봇은 연속적인 관절 속도, 6-DoF pose, gripper 힘이라는 전혀
            다른 행동 공간을 요구한다.
          </p>
        </div>
        <ActionTokenViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            RT-2는 각 행동 차원을 256개 bin으로 이산화하고, 8개 차원(6-DoF pose delta·gripper·episode 종료)을
            언어 vocabulary의 토큰 ID로 재사용해 이 정렬 문제를 텍스트 토큰 공간 안에서 풀었다.
          </p>
        </div>

        <TermBreakdown
          title="행동 표현은 같은 출력층의 옵션이 아니라 서로 다른 실행 계약이다"
          items={[
            {
              term: "Action tokenization",
              description: "연속 좌표나 명령 bin을 이산 토큰 ID로 바꿔 자기회귀 LM이 예측한다.",
              example: "RT-2는 로봇 행동을 토큰 sequence로 표현해 웹 규모 vision-language 학습과 함께 학습한다.",
              boundary: "문법적으로 유효한 토큰이 기구학·충돌·접촉까지 유효하다는 뜻은 아니다.",
            },
            {
              term: "Coordinate / pose prediction",
              description: "위치와 방향 또는 waypoint를 숫자·문자 sequence로 직접 낸다.",
              example: "(x,y,z,qx,qy,qz,qw,gripper)처럼 end-effector 목표를 표현할 수 있다.",
              boundary: "좌표 frame·단위·보정을 잃으면 같은 숫자도 다른 행동이다.",
            },
            {
              term: "Action chunking",
              description: "다음 한 step이 아니라 짧은 horizon의 행동 여러 개를 한 번에 예측한다.",
              example: "50Hz 제어기에 1초짜리 chunk를 내면 모델 호출 수를 줄일 수 있다.",
              boundary: "긴 chunk는 새 관측을 늦게 반영해 외란에 취약할 수 있다.",
            },
            {
              term: "Diffusion / flow action head",
              description: "하나의 평균 행동 대신 연속 궤적의 분포에서 표본을 생성한다.",
              example: "π0는 VLM 위에 flow-matching 행동 모델을 결합한다.",
              boundary: "표현력이 커져도 sampling 지연·데이터·최적화가 맞지 않으면 direct head보다 낫다고 단정할 수 없다.",
            },
          ]}
        />

        <div id="paper-rt2" className="scroll-mt-20">
          <CitationBlock source="RT-2 · Vision-Language-Action Models Transfer Web Knowledge to Robotic Control" citeKey={2} type="paper" href="https://arxiv.org/abs/2307.15818">
            <p><strong>문제:</strong> 웹 규모 visual-language 지식을 로봇 제어로 이전한다.</p>
            <p><strong>핵심 기여:</strong> 행동을 텍스트 토큰으로 표현하고 VLM 데이터와 로봇 trajectory를 함께 fine-tune한다.</p>
            <p><strong>전제:</strong> 논문에 포함된 로봇 embodiment·작업·행동 표현이다.</p>
            <p><strong>근거 범위:</strong> 의미 pretraining과 행동 tokenization을 연결한 대표적인 monolithic VLA 사례다.</p>
            <p><strong>비주장:</strong> 임의의 로봇이나 접촉이 많은 작업으로 zero-shot 제어가 일반화된다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-act" className="scroll-mt-20">
          <CitationBlock source="ACT · Learning Fine-Grained Bimanual Manipulation with Low-Cost Hardware" citeKey={3} type="paper" href="https://arxiv.org/abs/2304.13705">
            <p><strong>문제:</strong> 작은 시연 집합에서 긴 bimanual 작업의 compounding error를 줄인다.</p>
            <p><strong>핵심 기여:</strong> action chunking과 temporal ensemble로 여러 미래 행동을 함께 예측한다.</p>
            <p><strong>전제:</strong> 저자들의 hardware·teleoperation 데이터·작업 모음과 행동 주기다.</p>
            <p><strong>근거 범위:</strong> chunk 길이와 closed-loop 보정 사이 trade-off의 근거다.</p>
            <p><strong>비주장:</strong> 모든 VLA에서 같은 chunk 길이가 최적이라는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-diffusion-policy" className="scroll-mt-20">
          <CitationBlock source="Diffusion Policy · Visuomotor Policy Learning via Action Diffusion" citeKey={4} type="paper" href="https://arxiv.org/abs/2303.04137">
            <p><strong>문제:</strong> 다중 모드의 연속 로봇 행동 분포를 안정적으로 표현한다.</p>
            <p><strong>핵심 기여:</strong> receding-horizon 행동 sequence를 conditional diffusion 과정으로 생성한다.</p>
            <p><strong>전제:</strong> 논문의 로봇 작업·관측/행동 schema·sampling 설정이다.</p>
            <p><strong>근거 범위:</strong> diffusion 행동 head와 반복 추론 trade-off의 근거다.</p>
            <p><strong>비주장:</strong> 토큰·좌표·flow head보다 모든 작업과 제어 주기에서 우월하다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="embodiment-alignment" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>2단계 · 여러 로봇으로 사전 학습하면 새 로봇에 적응하는 출발점이 달라진다</h2>
        </div>
        <ShortExplainer spec={EMBODIMENT_ALIGNMENT_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            인터넷에는 이미지-텍스트 쌍과 영상이 많지만, 정확한 로봇의 상태-행동 trajectory는 비싸고
            embodiment마다 다르다. Open X-Embodiment는 여러 기관의 데이터를 22개 로봇, 527개 skill,
            160,266개 task 규모로 표준화했다.
          </p>
          <p className="leading-8">
            Octo는 80만 trajectory, OpenVLA는 97만 실제 시연을 사용했다. 이 숫자는 embodied data scaling의
            진전을 보여 주지만, 웹 데이터와 같은 coverage나 대상 로봇의 보정(calibration)까지 뜻하지는 않는다.
          </p>
          <p className="leading-8">
            중요한 점은 특정 모델만 fine-tuning이 필요하다는 식으로 선을 긋지 않는 것이다. VLA 계열 전체가
            정도의 차이는 있어도 센서, 몸 구조(morphology), 행동 정규화, 제어기와 대상 분포를 맞춰야 한다.
            파운데이션 정책은 적응을 0으로 만들어 주지 않고, 더 적은 데이터로 맞출 가능성을 높여 줄 뿐이다.
          </p>
          <p className="leading-8">
            <EvidenceTag>논문 자기보고</EvidenceTag>
            2026년 Qwen-VLA는 Qwen3.5-4B와 DiT action decoder로 manipulation·navigation·trajectory generation을
            하나의 framework에서 다룬다고 보고한다. 이를 “통합했다”는 확정 사실로 넓혀 읽으면 안 된다.
          </p>
          <p className="leading-8">
            논문 자체도 embodied data 규모, joint-training trade-off, 짧은 horizon benchmark, 촉각·힘·장기
            기억을 남은 과제로 적는다. 별도 논문인 Qwen-RobotNav의 planner 구조와도 하나의 시스템처럼 합치지
            않는다.
          </p>
        </div>

        <TermBreakdown
          title="Embodiment adaptation receipt에 남길 네 가지"
          items={[
            { term: "Observation schema", description: "카메라 수·위치, depth, proprioception과 시간 동기화를 고정한다.", example: "손목 카메라가 추가되면 입력 축뿐 아니라 시야와 지연도 바뀐다.", boundary: "같은 RGB 해상도가 같은 관측 분포는 아니다." },
            { term: "Action schema", description: "관절/직교 공간, frame, 단위, 범위, 주기와 gripper 규약을 기록한다.", example: "Δx=0.01이 미터인지 정규화된 bin인지 나눠 적는다.", boundary: "출력 차원이 같아도 로봇의 기구학이 같다는 뜻은 아니다." },
            { term: "Demonstration coverage", description: "물체·배치·조명·실패 복구와 작업자별 다양성을 slice로 센다.", example: "성공 trajectory만 있으면 미끄러진 grasp 뒤의 복구를 배울 근거가 없다.", boundary: "총 시간(hour)이 드문 접촉 상태의 coverage를 대신하지 않는다." },
            { term: "Adaptation delta", description: "얼린 zero-shot, linear/action-head 조정, 전체 정책 조정을 같은 작업에서 비교한다.", example: "새 arm에서 20·100·500개 시연의 성공 곡선을 기록한다.", boundary: "fine-tune한 최종 점수만으로는 파운데이션 transfer를 분리할 수 없다." },
          ]}
        />

        <div id="paper-open-x" className="scroll-mt-20">
          <CitationBlock source="Open X-Embodiment · Robotic Learning Datasets and RT-X Models" citeKey={5} type="paper" href="https://arxiv.org/abs/2310.08864">
            <p><strong>문제:</strong> 서로 다른 로봇 데이터셋의 관측·행동 schema를 묶어 cross-embodiment transfer를 연구한다.</p>
            <p><strong>핵심 기여:</strong> 22 robot·527 skill·160,266 task의 data mixture와 RT-X 실험을 공개한다.</p>
            <p><strong>전제:</strong> 참여 데이터셋의 정규화·작업 분포와 평가 로봇이다.</p>
            <p><strong>근거 범위:</strong> embodied 데이터 표준화와 transfer 가능성이다.</p>
            <p><strong>비주장:</strong> 몸 구조와 행동 공간이 자동으로 같아지거나 보지 못한 embodiment의 적응이 사라진다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-openvla-octo" className="scroll-mt-20 grid gap-5 lg:grid-cols-2">
          <CitationBlock source="OpenVLA · An Open-Source Vision-Language-Action Model" citeKey={6} type="paper" href="https://arxiv.org/abs/2406.09246">
            <p><strong>문제:</strong> 공개 VLM과 대규모 로봇 데이터로 generalist manipulation 정책을 만든다.</p>
            <p><strong>핵심 기여:</strong> 7B 모델과 970k 실제 시연, parameter-efficient adaptation 결과를 보고한다.</p>
            <p><strong>전제:</strong> Open X mixture·평가 모음·finetuning recipe다.</p>
            <p><strong>근거 범위:</strong> VLM prior와 로봇 데이터를 결합한 사례다.</p>
            <p><strong>비주장:</strong> 새 로봇의 행동 head와 데이터가 필요 없다는 뜻은 아니다.</p>
          </CitationBlock>
          <CitationBlock source="Octo · An Open-Source Generalist Robot Policy" citeKey={7} type="paper" href="https://arxiv.org/abs/2405.12213">
            <p><strong>문제:</strong> 여러 embodiment와 작업에 재사용할 정책 초기화를 만든다.</p>
            <p><strong>핵심 기여:</strong> 800k trajectory로 학습하고 새 관측·행동 공간에 적응하는 경로를 제시한다.</p>
            <p><strong>전제:</strong> 지원하는 입력 modality·행동 readout·평가 작업이다.</p>
            <p><strong>근거 범위:</strong> cross-embodiment pretraining 뒤에 적응한다는 spectrum이다.</p>
            <p><strong>비주장:</strong> 모든 로봇에 그대로 꽂아 쓰는 보편 저수준 제어기가 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="system-boundary" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>3단계 · 파운데이션 모델과 기존 로봇 제어기는 어떻게 일을 나눌까?</h2>
        </div>
        <SystemBoundaryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            Monolithic VLA는 지각부터 행동까지 함께 학습하지만, hierarchical system은 느린 의미 판단과 빠른
            기하·계획·제어를 나눈다.
          </p>
          <p className="leading-8">
            후자가 언제나 더 안전하거나 전자가 언제나 더 일반적인 것은 아니다. 모듈식 경로에서는 부품을
            따로 시험할 수 있는 대신 보정, 낡은 관측, planner와 제어기 사이의 인터페이스 오차가 합쳐진다.
          </p>
          <p className="leading-8">
            OK-Robot처럼 VLM, 이동(navigation), grasp primitive를 조합한 시스템은 파운데이션 모델이 모든 저수준
            동역학을 직접 예측하지 않아도 열린 세계의 작업을 시도할 수 있음을 보여 준다.
          </p>
        </div>
        <ComponentChainViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            그림처럼 세 단계가 서로 독립이라고 가정하면 각 단계의 성공률을 곱해 전체 성공률을 구한다. 실제로는 앞 단계를 통과한 시도에서 다음 단계가 성공할 확률을 확인해야 한다. 이는 CFD에서 AI가
            solver를 대체하기보다 알맞은 solver와 조건을 고르게 하는 경계와 닮았지만, 물리 실행에서는 오차 feedback이
            더 빠르다는 차이가 있다.
          </p>
        </div>

        <div id="paper-ok-robot" className="scroll-mt-20">
          <CitationBlock source="OK-Robot · What Really Matters in Integrating Open-Knowledge Models for Robotics" citeKey={8} type="paper" href="https://arxiv.org/abs/2401.12202">
            <p><strong>문제:</strong> 작업별 학습 없이 open-knowledge 비전 모델과 로봇 primitive를 실제 mobile manipulation에 연결한다.</p>
            <p><strong>핵심 기여:</strong> open-vocabulary 지각·이동·grasping을 modular pipeline으로 통합하고 실제 가정 평가를 보고한다.</p>
            <p><strong>전제:</strong> 사용한 로봇·가정·물체 집합·부품 구성이다.</p>
            <p><strong>근거 범위:</strong> modular hierarchy가 가능한 시스템 경계와 부품 오차의 합성이다.</p>
            <p><strong>비주장:</strong> 고전 모듈이 언제나 학습된 저수준 정책보다 낫거나 실패가 독립이라는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-qwen-robotnav" className="scroll-mt-20">
          <CitationBlock source="Qwen-RobotNav · Agentic Navigation with a Parameterized Interface" citeKey={9} type="paper" href="https://arxiv.org/abs/2606.18112">
            <p><strong>문제:</strong> 범용 VLM과 embodied navigation의 작업·관측·행동 인터페이스를 분리한다.</p>
            <p><strong>핵심 기여:</strong> parameterized interface와 outer planner를 둔 agentic navigation 시스템을 저자들이 보고한다.</p>
            <p><strong>전제:</strong> 2026 preprint의 navigation 환경·모델·planner 설정이다.</p>
            <p><strong>근거 범위:</strong> hierarchical navigation의 최신 자기보고 사례다.</p>
            <p><strong>비주장:</strong> Qwen-VLA와 같은 artifact이거나 manipulation·저수준 제어까지 통합했다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="pixel-to-3d" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>4단계 · 2D 픽셀 목표를 3D 행동으로 바꾸는 길</h2>
        </div>
        <PixelRayViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            navigation에서는 VLM이 이미 잘 다루는 이미지 픽셀이나 영역을 목표로 고르고, depth·카메라 보정·SLAM이
            이를 3D waypoint로 바꾸는 인터페이스가 등장한다. Goal2Pixel과 2026-08-18에 공개된 TAMP-Nav가 이 방향을
            보고했다.
          </p>
          <p className="leading-8">
            다만 최근 preprint의 자기보고 결과일 뿐 이 글 전체의 결론은 아니다. 또 manipulation의 grasp 방향·힘·접촉은
            픽셀 하나로 환원되지 않는다.
          </p>
        </div>

        <p className="leading-8">
          픽셀과 깊이에서 3D 점을 얻는 식이 왜 성립하고 어디서 어긋나는지는 <Link to="/cs/ai/camera-geometry-triangulation">카메라 기하와 삼각측량</Link>에서 처음부터 따라간다.
        </p>

        <ExplainedFormula
          question="선택한 이미지 픽셀과 깊이를 camera-frame 3D 점으로 어떻게 바꿀까?"
          idea={<>카메라 내부 행렬의 역행렬로 픽셀을 광선 방향으로 바꾼다. 이 방향의 세 번째 성분은 1이다. 여기에 광축 방향 깊이를 곱해 카메라 좌표를 구한 뒤 월드 좌표로 옮긴다.</>}
          formula={String.raw`p_w=T_{wc}\left(zK^{-1}[u,v,1]^{\mathsf T}\right)`}
          annotatedFormula={String.raw`\begin{aligned}
r_c&=\underbrace{K^{-1}\begin{bmatrix}u\\v\\1\end{bmatrix}}_{\text{pixel을 camera ray로 역투영}}\\
p_c&=\underbrace{z r_c}_{\text{depth로 camera-frame 위치 결정}}\\
p_w&=\underbrace{T_{wc}p_c}_{\text{world·map frame으로 변환}}
\end{aligned}`}
          operations={[
            { expression: String.raw`K^{-1}[u,v,1]^{\mathsf T}`, annotation: ["pixel 좌표에서", "camera ray 방향 복원"] },
            { expression: String.raw`z r_c`, annotation: ["ray에 depth 단위를 곱해", "camera-frame 3D point 생성"] },
            { expression: String.raw`T_{wc}p_c`, annotation: ["camera extrinsic을 적용해", "planner가 쓰는 world frame으로 이동"] },
          ]}
          terms={[
            { symbol: "u,v", name: "Image pixel", description: "VLM이 선택한 image plane의 픽셀 좌표다." },
            { symbol: "K", name: "Camera intrinsic", description: "focal length와 principal point를 담은 보정 행렬이다." },
            { symbol: "z", name: "Depth", description: "이 식의 z는 카메라 광축 방향의 깊이다. 센서가 광선을 따라 잰 거리를 준다면 단위와 방향을 확인해 광축 방향 깊이로 바꿔야 한다." },
            { symbol: "T_{wc}", name: "Camera-to-world transform", description: "camera frame의 점을 map/world 기준 frame으로 옮기는 rigid transform이다." },
          ]}
          assumptions={["pinhole 카메라와 유효한 intrinsic·extrinsic 보정을 가정한다.", "depth 규약, 미터 단위와 camera/world 기준 frame이 timestamp까지 일치해야 한다.", "가림(occlusion)·반사면·움직이는 물체와 로봇 footprint 여유는 이 식 밖의 검사다."]}
          interpretation="2D grounding은 VLM의 출력 인터페이스를 단순하게 만들지만, depth 잡음과 보정 오차가 3D waypoint로 그대로 전해진다. 픽셀 선택 성공률만으로는 navigation 성공을 보장할 수 없다."
        />

        <AlgorithmBlock
          title="Pixel-grounded waypoint를 검증 가능한 navigation command로 변환"
          input={["observation image I_t and instruction g", "depth D_t, intrinsics K, transform T_wc", "occupancy map, robot footprint and safety constraints"]}
          steps={[
            { code: "(u, v, confidence) ← VLM_GROUND(I_t, g)", note: "2D 의미 목표와 confidence를 얻는다." },
            { code: "z ← VALID_DEPTH(D_t[u, v])", note: "depth가 비었거나 이상치이면 주변 영역을 쓰거나 다시 관측한다." },
            { code: "p_w ← T_wc · (z · K⁻¹ · [u, v, 1]ᵀ)", note: "timestamp가 맞는 camera/world frame으로 역투영한다." },
            { code: "q ← PROJECT_TO_FREE_SPACE(p_w, map, footprint)", note: "장애물과 여유 거리를 만족하는 도달 가능한 waypoint로 제한한다." },
            { code: "trajectory ← PLAN_AND_CONTROL(current_state, q)", note: "모터 수준 명령은 VLM이 아니라 planner와 제어기가 낸다." },
            { code: "result ← REOBSERVE_AND_VERIFY(I_{t+1}, state_{t+1}, g)", note: "도달·진행·실패를 새 관측으로 판정한다." },
          ]}
          output="verified waypoint transition or typed recovery reason"
          repeatUntil="Goal success, safety stop, timeout 또는 recovery budget 소진"
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            반대 방향도 함께 봐야 한다. 3D Diffuser Actor와 PointVLA처럼 point cloud·3D 장면 표현을 모델 입력에
            직접 넣는 계열은 기하를 외부 모듈에 모두 맡기지 않는다. Pixel-to-3D는 유일한 정답이 아니라 2D prior를
            재사용하는 시스템 분해의 하나다.
          </p>
        </div>

        <div id="paper-native-3d" className="scroll-mt-20">
          <CitationBlock source="3D Diffuser Actor · Policy Diffusion with 3D Scene Representations" citeKey={10} type="paper" href="https://arxiv.org/abs/2402.10885">
            <p><strong>문제:</strong> 이미지만 쓰는 정책이 카메라 시점과 3D 기하의 변화에 취약한 문제를 다룬다.</p>
            <p><strong>핵심 기여:</strong> point-cloud 장면 표현과 3D relative-attention diffusion 정책을 결합한다.</p>
            <p><strong>전제:</strong> 논문의 manipulation 작업·point-cloud 구성·카메라 설정이다.</p>
            <p><strong>근거 범위:</strong> native 3D 표현을 모델에 넣는 대조 설계축이다.</p>
            <p><strong>비주장:</strong> 픽셀 grounding과 고전 기하가 불필요하거나 모든 실제 로봇에서 더 낫다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>

        <div id="paper-goal2pixel" className="scroll-mt-20">
          <CitationBlock source="Goal2Pixel · From Language Goals to Pixel-Level Action" citeKey={11} type="paper" href="https://arxiv.org/abs/2606.01621">
            <p><strong>문제:</strong> VLM이 navigation 행동 토큰을 매 step 직접 생성할 때 드는 호출·grounding 비용을 줄인다.</p>
            <p><strong>핵심 기여:</strong> 2D 픽셀 목표를 depth·기하로 3D waypoint에 연결하고 저자 실험에서 54.1% SR, 52.5% SPL, 평균 7.75 VLM calls를 보고한다.</p>
            <p><strong>전제:</strong> 논문의 simulator·작업·지각·제어기와 비교 baseline이다.</p>
            <p><strong>근거 범위:</strong> 픽셀 인터페이스가 가능한 navigation 설정의 자기보고 결과다.</p>
            <p><strong>비주장:</strong> 수치가 실제 로봇 manipulation이나 다른 VLM·SLAM 스택에서 그대로 재현된다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
        <div id="paper-tamp-nav" className="scroll-mt-20">
          <CitationBlock source="Embodied-Navigator · TAMP-Nav (preprint, 2026-08-18)" citeKey={12} type="paper" href="https://arxiv.org/abs/2608.17512">
            <p><strong>문제:</strong> continuous VLN에서 매 step의 비싼 추론과 긴 trajectory 기억을 줄인다.</p>
            <p><strong>핵심 기여:</strong> pixel pointing, selective reasoning, anchor-trajectory memory와 process/outcome alignment를 결합하고 저자의 R2R-CE 결과를 보고한다.</p>
            <p><strong>전제:</strong> 공개 직후 preprint의 모델·90k trajectory·benchmark protocol이다.</p>
            <p><strong>근거 범위:</strong> 2D 인터페이스와 memory/제어기 분해의 최신 사례다. 블로그 편집부가 2026-09-18에 공개 revision을 다시 확인한다.</p>
            <p><strong>비주장:</strong> 독립 재현, manipulation transfer 또는 “VLN과 VLA가 같다”는 결론이 아니다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="closed-loop-release" className="scroll-mt-20 space-y-7">
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h2>5단계 · 실행과 관측을 반복한 기록으로 출시 여부를 판단한다</h2>
        </div>
        <ControlTickViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="leading-8">
            mobile navigation은 관측→추론→이동을 계속 반복하므로, waypoint가 맞아도 추론·계획 지연이 길면 이미
            다른 위치의 관측을 쓰게 된다.
          </p>
          <p className="leading-8">
            로봇 팔도 정적인 pick만 보면 느려도 되는 것처럼 보이지만, 미끄러지는 물체를 다시 잡거나 peg insertion
            중 힘이 치솟는 것을 피하는 접촉이 많은 작업에는 높은 feedback 주파수와 힘·촉각 센싱이 필요하다.
          </p>
          <p className="leading-8">
            독립 benchmark도 이 경계를 지지한다. RADAR는 동역학과 관측 잡음 아래에서 여러 VLA의 취약성을 측정했고,
            SO-101 실제 로봇 benchmark는 실패 분류(failure taxonomy)와 복구를 따로 평가한다.
          </p>
          <p className="leading-8">
            이 결과들이 “VLM 성능이 VLA로 온전히 전이되지 않는다”는 경험담을 보편 법칙으로 바꿔 주지는 않는다.
            오히려 의미(semantic) benchmark와 embodied release 시험을 나눠야 한다는 독립적인 반증이다.
          </p>
        </div>

        <TermBreakdown
          title="Closed-loop release receipt는 성공률 하나보다 실패가 어디서 생겼는지 남긴다"
          items={[
            { term: "Environment fingerprint", description: "로봇·firmware·센서·카메라 보정·제어기·모델 revision·행동 head와 주기를 고정한다.", example: "같은 정책이라도 손목 카메라 자세가 바뀌면 별도의 generation이다.", boundary: "모델 이름과 성공률만으로는 재현할 수 없다." },
            { term: "Perturbation slices", description: "물체 자세·조명·배경·카메라·몸 구조·지시 paraphrase·동역학을 한 축씩 바꾼다.", example: "컵 위치만 5cm 옮긴 slice와 카메라 yaw가 바뀐 slice를 나눈다.", boundary: "평균 성공률이 특정 변화에서 생기는 절벽을 가릴 수 있다." },
            { term: "Latency and control", description: "관측 timestamp부터 행동 확정(commit)까지의 p50/p95와 제어기 주파수를 함께 기록한다.", example: "10Hz가 목표인데 p95 추론이 180ms이면 낡은 관측이 쌓인다.", boundary: "오프라인 행동 정확도가 실시간 실현 가능성을 보장하지 않는다." },
            { term: "Recovery trace", description: "실패 감지, 안전 정지, 재계획·되돌아가기와 최종 결과를 trajectory로 보존한다.", example: "Grasp slip → force threshold → release → re-observe → retry를 유형별 상태로 남긴다.", boundary: "성공한 trajectory만 모으면 오차가 누적되는 원인을 진단할 수 없다." },
          ]}
        />

        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <h3>경험적 주장은 버리지 말고 등급과 환경을 붙인다</h3>
          <p className="leading-8">
            <EvidenceTag>현장 경험</EvidenceTag>
            “환경이 조금만 달라져도 무너졌다”, “flow head보다 coordinate token이 나았다”, “navigation 지연이 더
            아팠다”는 관찰은 다음 실험을 설계하는 좋은 가설이다.
          </p>
          <p className="leading-8">
            다만 모델·revision, 로봇·센서, 데이터셋, 행동 공간, 주파수, baseline과 반복 측정이 없으면 논문 결과나
            보편 임계점이 아니다. 이 블로그는 <strong>공식 artifact / 논문 자기보고 / 독립 평가 / project 실측 /
            현장 경험 / 추정</strong>을 같은 문장에 섞지 않는다.
          </p>
          <p className="leading-8">
            결국 핵심 연구 질문은 “VLM의 semantic generalization을 physical action generalization으로 어떻게
            옮길 것인가”다. 답은 더 큰 action head 하나가 아니라, 데이터·행동 인터페이스·기하·제어기·복구를 어디서
            학습하고 어디서 deterministic하게 검증할지 정하는 시스템 설계에 가깝다.
          </p>
        </div>

        <div id="paper-radar" className="scroll-mt-20 grid gap-5 lg:grid-cols-2">
          <CitationBlock source="RADAR · Robustness Assessment of Vision-Language-Action Models" citeKey={13} type="paper" href="https://arxiv.org/abs/2602.10980">
            <p><strong>문제:</strong> 기준(nominal) benchmark 성공률 밖에서 동역학과 잡음에 대한 VLA의 견고성을 측정한다.</p>
            <p><strong>핵심 기여:</strong> 여러 perturbation에서 정책의 취약성을 독립적으로 비교하는 평가 틀을 제시한다.</p>
            <p><strong>전제:</strong> 평가한 모델·작업·perturbation 범위다.</p>
            <p><strong>근거 범위:</strong> OOD와 동적 견고성을 별도 release slice로 둘 필요성이다.</p>
            <p><strong>비주장:</strong> 실제 로봇의 모든 실패 원인이 VLM 표현이라는 뜻은 아니다.</p>
          </CitationBlock>
          <CitationBlock source="SO-101 real-robot VLA failure and recovery benchmark" citeKey={14} type="paper" href="https://arxiv.org/abs/2606.08881">
            <p><strong>문제:</strong> 저비용 실제 로봇에서 VLA의 실패와 복구 능력을 관찰한다.</p>
            <p><strong>핵심 기여:</strong> failure taxonomy와 recovery 평가를 최종 성공과 분리한다.</p>
            <p><strong>전제:</strong> SO-101 hardware·작업 모음·시험한 정책이다.</p>
            <p><strong>근거 범위:</strong> trajectory와 복구 기록이 필요한 독립 평가 사례다.</p>
            <p><strong>비주장:</strong> 그 실패 비율이 다른 로봇·제어기에서도 같다는 뜻은 아니다.</p>
          </CitationBlock>
        </div>
      </section>
      <EmbodiedVisionMapReturn
        title="시각 의미는 행동의 출발점일 뿐이며, 좌표·행동 표현·제어·재관측의 소유자는 따로 있다."
        detail="컵을 정확히 찾았다는 결과가 grasp 성공을 보장하지 않는 이유를 다섯 계약으로 분리했다. 다음 글은 그중 행동 값을 실제 숫자·토큰·묶음으로 표현하는 방법을 파고든다."
        nextHref="/cs/ai/robot-action-representations"
        nextLabel="로봇 행동 표현"
      />
    </article>
  );
}
