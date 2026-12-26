import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  {
    label: "I-JEPA 논문 (arXiv 2301.08243)",
    href: "https://arxiv.org/abs/2301.08243",
    note: "방법·가림 실험 표 6, 8~10·선형 평가를 본문 HTML에서 확인. 가림 규칙의 값, 예측기 크기, 이동 평균 교사, 시점 증강 없이 학습한다는 저자 문장",
  },
  {
    label: "V-JEPA 논문 (arXiv 2404.08471)",
    href: "https://arxiv.org/abs/2404.08471",
    note: "마스크 두 종류, L1 손실, 표 1(표현 대 픽셀), 표 6(얼린 평가)을 본문 HTML에서 확인. 본문 끝 일부(약 1만 자)는 읽지 않음",
  },
  {
    label: "V-JEPA 2 논문 (arXiv 2506.09985)",
    href: "https://arxiv.org/abs/2506.09985",
    note: "사전학습 절(손실, 기울기 차단과 이동 평균, 자료 규모, 행동 없는 사전학습)을 본문 HTML 앞쪽 약 10만 자에서 확인. 뒤쪽의 행동 조건 부분은 다음 글의 몫",
  },
  {
    label: "I-JEPA 공개 저장소 (facebookresearch/ijepa)",
    href: "https://github.com/facebookresearch/ijepa",
    note: "src/train.py의 forward_target, forward_context, loss_fn, 교사 갱신과 configs/in1k_vith14_ep300.yaml을 직접 열어 확인. LICENSE는 CC BY-NC 4.0이라 코드를 옮기지 않음",
  },
  {
    label: "V-JEPA 2 공개 저장소 (facebookresearch/vjepa2)",
    href: "https://github.com/facebookresearch/vjepa2",
    note: "app/vjepa/train.py의 손실과 교사 갱신, configs/train/vitg16의 loss_exp와 마스크 설정을 직접 열어 확인. LICENSE는 MIT, 이 글은 의사코드만 씀",
  },
];

/** 본문 대응: limits → sources → prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="limits" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 이 설계가 보장하지 않는 것</h2>
        <ShortExplainer spec={LIMITS_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            첫째, 무엇이 남는지를 고를 수 없다. 표현을 만드는 쪽이 잎의 흔들림을 버리는 것은 바라던 일이지만, 같은 손실이 필요한 세부까지 버리는 것을 막아 주지는 않는다. 작은 물체의 위치나 미세한 접촉이 표현에서 사라지는지는 학습 뒤에 따로 재야 한다. 이는 이 글의 일반적 추론이고, 특정 실험으로 확인한 것은 아니다.
          </p>
          <p className="leading-7">
            둘째, 정답이 움직인다. 교사가 학생을 따라가는 복사본이라 정답 자체가 학습 내내 바뀌고, 어떤 정답이 좋은 정답인지에 대한 일반 이론이 아직 정리되어 있지 않다. 잘 되는 설정이 경험으로 알려져 있을 뿐이라는 점은 다음 글에서 자세히 본다.
          </p>
          <p className="leading-7">
            셋째, 가리는 설계가 성능을 좌우한다. 4절의 실험은 가림 방식과 크기만 바꿔도 정확도가 크게 흔들림을 보였고, 영상에서는 시간 축까지 포함한 설계가 새로 필요했다. 새 자료(의료 영상, 위성 영상)에서 같은 가림 값이 맞는다는 보장은 이 글에서 확인하지 못했다.
          </p>
          <p className="leading-7">
            넷째, 표현이 좋다는 것과 행동의 결과를 안다는 것은 다른 질문이다. 사전학습 평가는 영상 분류와 같은 이해 과제이고, 행동이 있는 계획 성능은 따로 재야 한다.
          </p>
          <p className="leading-7">
            제안한 쪽의 주장과 그 근거도 구분해 둔다. 픽셀 예측은 쓸데없는 세부를 맞히느라 낭비한다는 주장은 같은 설정에서 표현 예측이 앞서는 표 1이 받치지만, 평가 하나에서는 0.2점 차였다. 학습이 10배 넘게 효율적이라는 주장은 저자가 고른 비교 대상과 에포크 수에 기댄 값이다. 제안자가 아닌 쪽의 평가는 이 글에서 모으지 않았고, <Link to="/cs/ai/jepa-followups-and-open-questions">후속과 열린 질문</Link>이 그 몫이다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 다섯 곳을 2026-12-25에 직접 열어 확인했다. 숫자는 전부 원문에서 읽은 값이고 저자 평가로 표시했다. 잎 한 점의 0.5, 0.25, 0과 표현 두 조각의 0.1, 0.02, 영상 토큰 1,568과 157은 설명을 위해 구성한 가정이고 측정값이 아니다.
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
            확인하지 못한 것이 있다. V-JEPA 논문이 시간 전체를 가리는 이유를 어떻게 적었는지, 여러 블록 마스크가 다른 마스크보다 낫다는 표 4의 값, V-JEPA 2의 마스크 비율은 읽지 못했다. 이 글의 복사 지름길 설명은 그래서 이 글의 해석으로 표시했다.
          </p>
          <p className="leading-7">
            또 I-JEPA와 MAE의 선형 탐침 비교가 미세조정이나 다른 과제에서도 같은 방향인지는 확인하지 못했고, 위 숫자들은 논문이 낸 값이라 우리가 다시 학습해 재현한 것이 아니다. 저장소 내용도 내려받은 시점의 것이라 이후 바뀌었을 수 있다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="붕괴를 막는 방법의 비교, 행동을 받는 예측기, 후속 연구는 뒤 글의 몫이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              교사와 기울기 차단, 분산·공분산 규제, 분포 규제의 비교는 <Link to="/cs/ai/jepa-collapse-and-regularizers">붕괴와 규제</Link>에 있다. 행동 조건 예측기와 로봇 계획은 <Link to="/cs/ai/jepa-action-conditioned-planning">행동 조건 계획</Link>에, 2026년의 후속과 계획 범위 한계는 <Link to="/cs/ai/jepa-followups-and-open-questions">후속과 열린 질문</Link>에 있다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            잎 한 점의 밝기가 0 아니면 1이 아니라 항상 1이라면 픽셀 예측의 손실은 얼마일까? (답: 0이다. 맞힐 수 없는 몫이 없어 흐려질 이유가 없다, 2절)
          </p>
          <p className="leading-7">
            목표 블록을 하나만 가리면 어떻게 될까? (답: 저자 실험에서 9.0%로 크게 떨어졌다, 4절)
          </p>
          <p className="leading-7">
            영상에서 시간 8칸 중 한 칸만 가리면 같은 자리에서 몇 칸이 보일까? (답: 일곱 칸이다. 베껴서 맞힐 수 있다, 5절)
          </p>
          <p className="leading-7">
            이 사전학습 모델에 컵을 왼쪽으로 민다와 오른쪽으로 민다를 넣어 결과를 비교할 수 있을까? (답: 없다. 행동 입력 자리가 없다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
