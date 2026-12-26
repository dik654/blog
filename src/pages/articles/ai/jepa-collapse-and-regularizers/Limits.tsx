import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { THEORY_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { label: "VICReg (arXiv 2105.04906)", href: "https://arxiv.org/abs/2105.04906", note: "방법 절의 식 여섯 개, γ=1, ε=0.0001, 가중치 25·25·1, 필수 장치 목록, ResNet-50 ImageNet 선형 평가 73.2%를 HTML 본문에서 확인. 저자 평가" },
  { label: "LeJEPA (arXiv 2511.08544)", href: "https://arxiv.org/abs/2511.08544", note: "이론 절의 정리 범위, SIGReg 정의와 Epps–Pulley 통계량, 손실 식과 λ 권장값, 79% 주장. HTML 앞쪽 절만 읽었고 뒷 실험 절 일부는 읽지 못함. 제안자 주장" },
  { label: "LeWorldModel (arXiv 2603.19312)", href: "https://arxiv.org/abs/2603.19312", note: "손실 식, λ=0.1, 방향 1024개, 안정화 장치를 쓰지 않는다는 문장. 부록의 SIGReg 가중치 대조 결과는 읽지 못함. 제안자 주장" },
  { label: "V-JEPA 2 (arXiv 2506.09985)", href: "https://arxiv.org/abs/2506.09985", note: "EMA 교사와 기울기 차단을 붕괴 방지에 쓴다는 문장, 사후 학습에서 인코더를 고정하고 예측기만 학습한다는 문장을 확인" },
  { label: "I-JEPA (arXiv 2301.08243)", href: "https://arxiv.org/abs/2301.08243", note: "교사가 EMA(모멘텀 0.996에서 시작)이고 비전 트랜스포머에 필수였다는 저자 문장을 확인" },
  { label: "DINO-WM (arXiv 2411.04983)", href: "https://arxiv.org/abs/2411.04983", note: "DINOv2 고정, 패치 특징 예측, teacher forcing 손실, 저자가 적은 한계를 확인" },
  { label: "SimSiam (arXiv 2011.10566), DirectPred (arXiv 2102.06810)", href: "https://arxiv.org/abs/2102.06810", note: "초록만 확인. 기울기 차단이 붕괴 방지에 본질적이라는 저자 주장과, 단순한 선형 신경망에서 예측기·기울기 차단·EMA의 역할을 이론으로 따졌다는 서술" },
  { label: "I-JEPA·V-JEPA 2·LeJEPA 공개 저장소", href: "https://github.com/facebookresearch/ijepa", note: "학습 스크립트에서 교사 복사, 기울기 차단, 모멘텀 갱신, 목표의 층 정규화, 손실 함수를 확인. I-JEPA는 비상업 라이선스, V-JEPA 2는 MIT. 코드는 옮기지 않음" },
];

/** 본문 대응: theory-status, sources, prediction-questions. */
export default function Limits() {
  return (
    <>
      <section id="theory-status" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 왜 막아지는가: 증명된 것과 경험으로만 알려진 것</h2>
        <ShortExplainer spec={THEORY_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            네 방법이 같은 정도로 이해된 것은 아니다. 규제 방식은 무엇을 벌주는지가 식에 그대로 적혀 있어 작동 이유를 읽을 수 있다. 교사 방식은 반대로 무엇이 붕괴를 막는지가 설계 안에 드러나 있지 않다.
          </p>
          <p className="leading-7">
            증명된 쪽부터 보자. LeJEPA는 등방성 가우시안이 선형 프로브와 반경 기반 kNN·커널 회귀의 편향이나 분산을 일정 조건에서 최소로 만든다는 정리를 제시했다. 정리의 범위가 그 읽기 도구들에 한정된다는 것은 정리의 문장에서 읽히는 사실이고, 모든 하류 과제로 넓혀 읽는 것은 정리 바깥의 해석이다. SIGReg의 이론 쪽 통계량은 방향 전체의 최댓값으로 정의되지만 실제 구현은 평균을 쓴다는 점도 저자들이 밝혔다.
          </p>
          <p className="leading-7">
            교사와 기울기 차단 쪽은 이론이 부분적인 수준이다. SimSiam 저자들의 주장은 기울기 차단이 붕괴 방지에 본질적이라는 것이고, 다른 연구는 단순한 선형 네트워크에서 예측기·기울기 차단·EMA·가중치 감쇠의 맞물림을 이론으로 따져 보고, 실제 절제 실험과 맞는다고 보고했다. 그러나 이 글이 읽은 것은 두 논문의 초록까지이고, 그 결론이 마스크 예측을 하는 깊은 비전 트랜스포머까지 이어지는지는 확인하지 못했다.
          </p>
          <p className="leading-7">
            경험으로만 알려진 것은 이렇다. I-JEPA 저자들은 EMA 교사가 비전 트랜스포머 학습에 필수였다고 적었고, V-JEPA 2도 같은 장치를 쓴다. VICReg의 ImageNet 선형 평가 73.2%는 저자 평가이고, 공개된 숫자일 뿐 제안자가 아닌 쪽이 같은 조건으로 다시 잰 값은 이 글이 찾지 못했다.
          </p>
          <p className="leading-7">
            반론이 될 수 있는 질문도 적어 둔다. 분포를 가우시안에 맞추는 것이 마스크 예측이나 행동 계획에 쓸 표현에도 최선인지는 정리에 없다. 계획 쪽 쓰임과 후속 연구의 평가는 <Link to="/cs/ai/jepa-followups-and-open-questions">이 묶음의 마지막 글</Link>이 이어서 다룬다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            표의 값(0.04, 4.06, 49.5, 0.098, 0.155, 교사 1.330 등)은 이 글이 세운 가정에서 손으로 계산했고 학습 결과가 아니다. 식과 가중치는 아래 논문에서 읽은 것이며, 읽은 날짜는 2026-12-25다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.label} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">
                {s.label}
              </a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것이 셋 있다. VICReg 계열을 마스크 예측에 붙인 후속의 성능, 규제를 뺀 LeJEPA·LeWorldModel의 대조 결과, SimSiam·DirectPred 본문의 정리다. 이 글은 네 방법의 순위를 매기지 않는다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="행동을 받는 예측기와 계획, 후속 모델, 계획 범위의 한계는 이 묶음의 다른 글이 맡는다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              가리고 맞히는 설계는 <Link to="/cs/ai/jepa-predict-representations">첫 글</Link>, 행동 조건 예측기와 로봇 계획은 <Link to="/cs/ai/jepa-action-conditioned-planning">셋째 글</Link>, 후속 모델과 보인 것·못 보인 것의 정리는 <Link to="/cs/ai/jepa-followups-and-open-questions">마지막 글</Link>에 있다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보기</h2>
        <div className={PROSE}>
          <p className="leading-7">
            2절의 표에서 예측이 모두 목표와 같아지면 평균 제곱 오차는 얼마일까? (답: 0이고, 이 경우 표현이 살아 있어도 오차가 0이므로 오차 0만으로는 붕괴를 가릴 수 없다)
          </p>
          <p className="leading-7">
            4절의 표에서 목표를 만드는 쪽이 표준편차를 0.5로 줄이면 분산 항의 hinge는 얼마일까? (답: 1 − 0.5 = 0.5로 한 차원당 벌이 생긴다)
          </p>
          <p className="leading-7">
            5절의 표에서 대각선 방향 어긋남이 가장 컸던 이유는 무엇일까? (답: 두 차원의 상관 0.8 때문에 대각선으로 퍼짐이 2.16으로 커졌기 때문이다)
          </p>
          <p className="leading-7">
            인코더를 얼린 뒤 표현이 과제에 안 맞는 것이 드러나면 어떻게 될까? (답: 예측기만 배우므로 인코더를 고칠 수 없다, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
