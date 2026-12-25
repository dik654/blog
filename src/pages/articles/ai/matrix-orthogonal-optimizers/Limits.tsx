import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { MUON_DEBATE_SHORT } from "./viz/debate.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: { label: string; href: string; note: string }[] = [
  { label: "옵티마이저 제안자의 블로그", href: "https://kellerjordan.github.io/posts/muon/", note: "본문 확인. 계수 3.4445·−4.7750·2.0315, 5번 반복, 적용 대상, NanoGPT 기록 1.35배(제안자 자체 측정), 연산 부담 0.7퍼센트와 0.5퍼센트 추정, 열린 질문(20B 이상, 분산, 미세조정·RL)" },
  { label: "arXiv 2502.16982", href: "https://arxiv.org/abs/2502.16982", note: "방법 절 확인. 갱신 RMS 맞추기 0.2 × √max(A, B), 감쇠 추가, 399M~1.5B 밀집 모델에서 약 52퍼센트 연산(연산 최적 학습, AdamW 격자 탐색), 3B/16B MoE를 5.7조 토큰으로 학습" },
  { label: "arXiv 2611.02529 (초록)", href: "https://arxiv.org/abs/2611.02529", note: "Muon 안에서 비례 감쇠와 상수 감쇠 비교. 같은 설정 0.035 BPB(1.52배)가 맞춰 튜닝하면 0.0026 BPB(1.03배), 활성 190만~1,500만 파라미터, 규모와 함께 0.0036→0.0051" },
  { label: "arXiv 2611.03633 (초록)", href: "https://arxiv.org/abs/2611.03633", note: "사전학습 데이터가 충분히 크면 미세조정 뒤 AdamW가 앞서고 큰 모델일수록 더 작은 토큰 대 파라미터 비에서 뒤집힘. 초록에 수치 없음" },
  { label: "arXiv 2610.37062 (초록)", href: "https://arxiv.org/abs/2610.37062", note: "4B MoE에서 Muon 계열의 손실 스파이크와 완화 규칙, 스파이크 부담 95.98퍼센트와 99.51퍼센트 감소(저자 평가)" },
];

/** 본문 대응: debate(5절) → sources(6절) → prediction-questions(7절). */
export default function Limits() {
  return (
    <>
      <section id="debate" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 이득은 얼마인가: 양쪽 근거를 나란히</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이득이 있다는 쪽에는 먼저 제안자가 NanoGPT 속도 기록을 1.35배 단축했다는 보고가 있는데, 같은 사람이 자기 벤치마크에서 낸 기록입니다. 그 위에 앞의 대규모 보고가 얹혀, 399M~1.5B 밀집 모델에서 AdamW를 격자 탐색해 놓고 비교해도 Muon이 약 52퍼센트 연산으로 같은 성능에 닿았다고 합니다.
          </p>
          <p className="leading-7">
            다만 이 둘이 보여 준 범위는 좁습니다. 대규모 보고가 비교한 것은 연산 최적 조건에서의 사전학습 손실뿐이고 모델도 1.5B 이하여서, 제안자 스스로 20B 이상 규모와 분산 구현, 미세조정과 강화학습에서도 되는지를 열린 질문으로 남겼습니다.
          </p>
          <p className="leading-7">
            줄어든다는 쪽의 첫 근거는 한 단독 저자의 연구입니다. Muon에 가중치 감쇠를 규모에 따라 키우는 변형(Muon-SW)이 상수 감쇠보다 효율적이라는 앞선 주장을, 학습률과 감쇠를 따로 튜닝해 다시 봤더니 같은 설정에서 0.035 BPB(바이트당 비트, 1.52배 연산 절감)이던 차이가 0.0026 BPB(1.03배)로 줄었습니다. 약 90퍼센트가 사라진 셈입니다.
          </p>
          <p className="leading-7">
            그런데 이 비교는 Muon과 AdamW의 비교가 아니라, 두 쪽 모두 Muon이고 감쇠를 주는 방식만 다른 실험입니다. 활성 파라미터 190만~1,500만의 아주 작은 MoE 사다리를 T4 GPU 한 장으로 돌린 것이기도 합니다. 남은 작은 차이가 규모가 8배 커지는 동안 0.0036에서 0.0051로 오히려 커졌다고 저자가 적었으니, 이득이 없다는 결과로 읽을 수도 없습니다.
          </p>
          <p className="leading-7">
            둘째 근거는 미세조정입니다. 사전학습에서는 Muon이 손실을 더 빨리 낮추지만 사전학습 데이터가 충분히 크면 미세조정 뒤에는 AdamW가 앞서고, 모델이 클수록 더 작은 토큰 대 파라미터 비에서 이 역전이 일어난다고 합니다(초록, 수치 없음). 사전학습 손실이 좋아도 쓰임새에서 같은 이득이 남는지는 따로 재야 한다는 뜻입니다.
          </p>
          <p className="leading-7">
            셋째는 안정성입니다. 한 연구는 희소 MoE 학습에서 Muon 계열이 큰 손실 스파이크를 보일 수 있다고 보고하고 전문가 갱신을 줄이는 규칙으로 4B 모델의 스파이크 부담을 95.98퍼센트에서 99.51퍼센트 줄였다고 합니다(저자 평가, 초록만 읽음). 이 규칙을 대규모 학습이 쓰는지는 확인하지 못했습니다.
          </p>
        </div>
        <ShortExplainer spec={MUON_DEBATE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            정리하면 두 쪽이 서로를 반박하는 것이 아니라 서로 다른 질문에 답하고 있습니다. 잘 튜닝된 AdamW를 상대로 대규모에서 이기는지를 직접 재단한 근거는 내가 읽은 범위에 없습니다. 쓰이고 있다는 사실과 이득이 크다는 주장을 따로 보고, 내 모델에 쓰려면 AdamW 쪽 학습률과 감쇠를 같은 예산으로 튜닝한 기준선부터 세우는 것이 안전합니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열었습니다. 작은 행렬과 연산 비율은 설명용 가정이고 특잇값은 numpy로 직접 실행한 값입니다.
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
        <ProgressiveDetail
          title="확인하지 못한 것"
          preview="대형 모델 여럿이 Muon을 쓴다는 채택 목록과 배치·손실 스파이크 억제 세부는 원문을 열지 못했습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              2026년 대형 공개 모델들이 이 계열을 쓴다는 이야기는 기술 보고서 하나를 열려 했지만 본문을 읽지 못해 이 글에서 단정하지 않았습니다. 감쇠 방식 비교, 미세조정 역전, 스파이크 완화 세 논문은 초록만 읽었고 모델 크기·토큰 수·하이퍼파라미터는 확인하지 못했습니다. 대형 학습의 분산 구현도 다루지 않았습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            기울기의 특잇값이 (10, 0.1)이면 모멘텀 SGD의 갱신 세기 비율과 직교화 5번 뒤 비율은? (답: 100 대 1이 0.6965 대 0.6989로 거의 1, 3절)
          </p>
          <p className="leading-7">
            [4096, 11008] 행렬의 갱신에 곱하는 값은 얼마이고 그 뒤 RMS는? (답: 0.2 × √11008 약 20.98을 곱해 0.2, 4절)
          </p>
          <p className="leading-7">
            토큰이 100만에서 400만으로 늘면 직교화의 상대 연산 비율은? (답: 2.0퍼센트에서 0.5퍼센트, 4절)
          </p>
          <p className="leading-7">
            기준선을 따로 튜닝했더니 1.52배 절감이 1.03배가 됐다면 이는 Muon 대 AdamW의 결과일까요? (답: 아닙니다. 감쇠 방식이 다른 두 Muon의 비교입니다, 5절)
          </p>
        </div>
      </section>
    </>
  );
}
