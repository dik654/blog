import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FRAMES_VS_3D_HEAD_SHORT, THREE_QUESTIONS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  {
    label: "OpenAI · Video generation models as world simulators",
    href: "https://openai.com/index/video-generation-models-as-world-simulators/",
    note: "2024-02-15 기술 글. 영상 생성 모델을 키우는 것이 물리 세계의 범용 시뮬레이터로 가는 유망한 길이라고 적었다는 문장을 조사 노트가 열어 확인",
  },
  {
    label: "World Labs · Marble",
    href: "https://www.worldlabs.ai/blog/marble-world-model",
    note: "2025-11-12 발표 글. 글·사진·영상·거친 3D 배치를 받아 가우시안 점 구름과 메시를 내보내고 상호작용은 앞으로의 기회라고 적음. 조사 노트가 열어 확인",
  },
  {
    label: "World Labs · RTFM",
    href: "https://www.worldlabs.ai/blog/rtfm",
    note: "2025-10-16 발표 글. 프레임마다 카메라 자세를 붙여 가까운 자세의 프레임만 맥락으로 쓰고 세계가 움직이지 않는다는 제한을 스스로 밝힘. 조사 노트가 열어 확인",
  },
];

/** 절 머리 그림은 viz/sectionHeads.shorts.ts. 본문 대응: frames-vs-3d → three-questions → sources → prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="frames-vs-3d" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 프레임으로 만드는 세계와 3D로 저장하는 세계는 기억과 반응이 반대다</h2>
        <ShortExplainer spec={FRAMES_VS_3D_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            조작형 영상 모델은 세계를 따로 저장하지 않는다. 세계는 지난 프레임들의 캐시 속에만 있어서 시야 밖으로 나가 오래 지나면 사라지고, 돌아와 보면 의자가 달라져 있을 수 있다. 대신 컵을 밀면 컵이 밀린다.
          </p>
          <p className="leading-7">
            3D 생성형은 반대다. 세계를 점 구름이나 메시로 한 번 만들어 저장하므로 돌아와도 같은 곳이 있고, 한 번 만든 뒤에는 보는 비용이 싸다. 대신 물체가 움직이거나 반응하지 않아서 컵을 밀 수 없다.
          </p>
          <p className="leading-7">
            한 3D 월드 생성 서비스는 발표 글에서 점 구름과 충돌용 메시를 내보낸다고 하면서 상호작용은 앞으로의 기회라고 적었다(발표 주장, 2025-11-12). 프레임 생성형 월드 모델 쪽에서는 한 연구소가 프레임마다 카메라 자세를 붙여 가까운 자세의 프레임만 맥락으로 쓰되 세계가 움직이지 않는다는 제한을 스스로 밝혔다(발표 주장, 2025-10-16).
          </p>
          <p className="leading-7">
            그래서 방을 한 바퀴 돌았을 때 같은 의자가 있느냐는 질문은 안정과 기억을 섞어 묻는 일이 되기 쉽다. 화면이 무너지지 않는 것과 돌아온 곳이 같은 것은 서로 다른 성질이다. 3D 복원 기술 자체는 이 글의 범위 밖이다.
          </p>
        </div>
      </section>

      <section id="three-questions" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 월드 모델이 됐다는 말을 들으면 이 세 질문을 묻는다</h2>
        <ShortExplainer spec={THREE_QUESTIONS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 출력을 누가 쓰는지 살핀다. 사람 눈이면 화질과 지연이 중요하고, 계획기나 학습 알고리즘이면 행동에 따른 차이가 남아 있는지가 중요하다. 출력이 예쁜지로 계획용 모델을 평가하면 엉뚱한 곳을 보게 된다.
          </p>
          <p className="leading-7">
            둘째, 행동이 입력에 들어가는지 확인한다. 같은 시작 장면에 두 행동을 넣어 결과가 갈리는지 보면 된다. 셋째, 예측이 틀리면 누가 어떻게 고치는지 살핀다. 같은 모델이라도 3스텝마다 다시 관측하면 위치 오차는 최대 0.487이다. 예측만 10스텝 이어 가면 2.291까지 커진다.
          </p>
          <p className="leading-7">
            이 질문 셋은 발표를 읽을 때도 쓴다. 조건이 밝혀지지 않은 시연 영상은 위 셋 중 어느 것도 답하지 않으므로 월드 모델이 됐다는 판정을 내리지 않고, 공개된 조건과 함께 주장으로 읽는다.
          </p>
          <p className="leading-7">
            다음 글은 첫 갈래의 원래 뜻을 설명한다. 전이 모델이 무엇이고 왜 그 안에서 연습하면 학습이 싸지는지는 <Link to="/cs/ai/model-based-rl-imagination">상상 속에서 배운다</Link>로 이어진다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            다섯 갈래의 구분과 세 질문은 이 블로그가 갈래를 비교하려고 정리한 틀이다. 보상 0.2와 오차 0.100, 0.487, 2.291은 설명을 위해 구성한 가정이고 측정값이 아니다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 있다. 위 세 발표 글은 앞선 조사에서 본문을 열어 확인한 내용을 옮겼을 뿐 이 글을 쓰며 다시 열지는 않았으므로, 발표 글의 현재 모습과 다를 수 있다.
          </p>
          <p className="leading-7">
            표현 예측 갈래를 월드 모델의 중심에 놓은 2022년의 제안서는 원문을 열지 못해 쓰지 않았다. 새 갈래가 계속 나오는 분야라 다섯 갈래가 전부라는 주장도 하지 않는다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="갈래별 작동 원리, 성능 비교, 서빙 비용은 이 글의 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              조작형 영상 모델의 학습 방법은 29.8절에서 다룬다. 실시간 서빙 비용, 로봇과 주행 적용, 물리 평가와 언어 모델 속 표현을 읽는 방법은 이 글에서 다루지 않는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과가 어떻게 될지 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            행동 입력이 없는 영상 모델에 컵을 왼쪽으로 민다와 오른쪽으로 민다를 주면 결과는 어떻게 될까? (답: 같은 그림이 나와 행동의 결과를 아는 모델이라 할 수 없다, 4절)
          </p>
          <p className="leading-7">
            재관측이 3스텝마다 들어오면 위치 오차 최대는 얼마일까? (답: 0.487, 열린 줄의 10스텝 2.291보다 훨씬 작다, 5절)
          </p>
          <p className="leading-7">
            방을 한 바퀴 돌고 왔더니 의자가 그대로인데 밀어도 안 움직이면 어느 쪽 갈래일까? (답: 3D 저장형이다, 7절)
          </p>
          <p className="leading-7">
            계획기가 쓰는 모델과 사람 눈이 보는 모델 중 화질이 더 중요한 쪽은 어디일까? (답: 사람 눈이 보는 쪽, 3절)
          </p>
        </div>
      </section>
    </>
  );
}
