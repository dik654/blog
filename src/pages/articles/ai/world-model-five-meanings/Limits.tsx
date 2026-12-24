import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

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

/** 본문 대응: frames-vs-3d → three-questions → sources → prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="frames-vs-3d" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 프레임으로 만드는 세계와 3D로 저장하는 세계는 기억과 반응이 반대입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            조작형 영상 모델은 세계를 따로 저장하지 않습니다. 세계는 지난 프레임들의 캐시 속에만 있어서 시야 밖으로 나가 오래 지나면 사라지고, 돌아와 보면 의자가 달라져 있을 수 있습니다. 대신 컵을 밀면 컵이 밀립니다.
          </p>
          <p className="leading-7">
            3D 생성형은 반대입니다. 세계를 점 구름이나 메시로 한 번 만들어 저장하므로 돌아와도 같은 곳이 있고, 한 번 만든 뒤에는 보는 비용이 쌉니다. 대신 물체가 움직이거나 반응하지 않아서 컵을 밀 수 없습니다.
          </p>
          <p className="leading-7">
            한 3D 월드 생성 서비스는 발표 글에서 점 구름과 충돌용 메시를 내보낸다고 하면서 상호작용은 앞으로의 기회라고 적었습니다(발표 주장, 2025-11-12). 프레임 생성형 월드 모델 쪽에서는 한 연구소가 프레임마다 카메라 자세를 붙여 가까운 자세의 프레임만 맥락으로 쓰되 세계가 움직이지 않는다는 제한을 스스로 밝혔습니다(발표 주장, 2025-10-16).
          </p>
          <p className="leading-7">
            그래서 방을 한 바퀴 돌았을 때 같은 의자가 있느냐는 질문은 안정과 기억을 섞어 묻는 일이 되기 쉽습니다. 화면이 무너지지 않는 것과 돌아온 곳이 같은 것은 서로 다른 성질입니다. 3D 복원 기술 자체는 이 글의 범위 밖입니다.
          </p>
        </div>
      </section>

      <section id="three-questions" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 월드 모델이 됐다는 말을 들으면 이 세 질문을 묻습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 출력을 누가 쓰나입니다. 사람 눈이면 화질과 지연이 중요하고, 계획기나 학습 알고리즘이면 행동에 따른 차이가 남아 있는지가 중요합니다. 출력이 예쁜지로 계획용 모델을 평가하면 엉뚱한 곳을 보게 됩니다.
          </p>
          <p className="leading-7">
            둘째, 행동이 입력에 있나입니다. 같은 시작 장면에 두 행동을 넣어 결과가 갈리는지 보면 됩니다. 셋째, 틀렸을 때 누가 고치나입니다. 재관측으로 닫힌 고리인지, 자기 출력을 먹는 열린 줄인지에 따라 같은 오차가 0.487에 묶이기도 2.292까지 가기도 합니다.
          </p>
          <p className="leading-7">
            이 질문 셋은 발표를 읽을 때도 씁니다. 조건이 밝혀지지 않은 시연 영상은 위 셋 중 어느 것도 답하지 않으므로 월드 모델이 됐다는 판정을 내리지 않고, 공개된 조건과 함께 주장으로 읽습니다.
          </p>
          <p className="leading-7">
            다음 글은 첫 갈래의 원래 뜻을 설명합니다. 전이 모델이 무엇이고 왜 그 안에서 연습하면 학습이 싸지는지는 <Link to="/cs/ai/model-based-rl-imagination">상상 속에서 배운다</Link>로 이어집니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            다섯 갈래의 구분과 세 질문은 이 블로그가 갈래를 비교하려고 정리한 틀입니다. 보상 0.2와 오차 0.100, 0.487, 2.292는 설명을 위해 구성한 가정이고 측정값이 아닙니다.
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
            확인하지 못한 것이 있습니다. 위 세 발표 글은 앞선 조사에서 본문을 열어 확인한 내용을 옮겼고 이 글을 쓰며 다시 열지는 않았습니다. 발표 글의 현재 모습과 다를 수 있습니다.
          </p>
          <p className="leading-7">
            표현 예측 갈래를 월드 모델의 중심에 놓은 2022년의 제안서는 원문을 열지 못해 쓰지 않았습니다. 새 갈래가 계속 나오는 분야라 다섯 갈래가 전부라는 주장도 하지 않습니다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="갈래별 작동 원리, 성능 비교, 서빙 비용은 이 글의 범위 밖입니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              조작형 영상 모델의 학습 방법, 실시간 서빙 비용, 로봇과 주행 적용, 물리 평가와 언어 모델 속 표현 읽기는 이 블로그에 전용 글이 아직 없어 표에서 비워 두었습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            행동 입력이 없는 영상 모델에 컵을 왼쪽으로 민다와 오른쪽으로 민다를 주면 결과는 어떻게 될까요? (답: 같은 그림이 나와 행동의 결과를 아는 모델이라 할 수 없습니다, 4절)
          </p>
          <p className="leading-7">
            재관측이 3스텝마다 들어오면 위치 오차 최대는 얼마일까요? (답: 0.487, 열린 줄의 10스텝 2.292보다 훨씬 작습니다, 5절)
          </p>
          <p className="leading-7">
            방을 한 바퀴 돌고 왔더니 의자가 그대로인데 밀어도 안 움직이면 어느 쪽 갈래일까요? (답: 3D 저장형입니다, 7절)
          </p>
          <p className="leading-7">
            계획기가 쓰는 모델과 사람 눈이 보는 모델 중 화질이 더 중요한 쪽은 어디일까요? (답: 사람 눈이 보는 쪽, 3절)
          </p>
        </div>
      </section>
    </>
  );
}
