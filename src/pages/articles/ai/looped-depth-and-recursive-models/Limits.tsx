import ShortExplainer from "@/components/viz/ShortExplainer";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import { HRM_AUDIT_SHORT } from "./viz/hrm.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: { label: string; href: string; note: string }[] = [
  { label: "한 대형 공개 모델의 config.json과 모델 카드", href: "https://huggingface.co/zai-org/GLM-5.4", note: "설정 파일은 직접 열어 확인(층 78, 앞 26·가운데 28·뒤 24, 루프 2회, 전문가 256 중 8). 카드는 구조 그림만 있고 2조~3조 파라미터급 지능이라는 문구에 조건이 없음. 날짜는 카드에 없음" },
  { label: "ARC Prize · 계층적 추론 모델 분석", href: "https://arcprize.org/blog/hrm-analysis", note: "본문 확인. 준비공개 세트 32퍼센트(100문항), ARC-AGI-2 2퍼센트(120문항), 계층 기여 작음, 바깥 반복과 증강이 큼, 평가 문항만으로 훈련하면 31퍼센트" },
  { label: "arXiv 2510.04871 (초록)", href: "https://arxiv.org/abs/2510.04871", note: "작은 재귀 모델: 2층 단일 망 700만 파라미터, ARC-AGI-1 45퍼센트·ARC-AGI-2 8퍼센트(저자 보고)" },
  { label: "arXiv 2510.25741 (초록)", href: "https://arxiv.org/abs/2510.25741", note: "루프 언어 모델: 7.7조 토큰, 14억·26억 파라미터가 최대 120억에 맞먹는다는 주장, 용량이 아니라 지식 조작 능력 때문이라는 해석" },
  { label: "arXiv 2612.21644 (초록)", href: "https://arxiv.org/abs/2612.21644", note: "루프 트랜스포머 개관: 조립형과 정제형 구분, 모든 바퀴를 정답에 맞춰 감독하면 긴 사슬 일반화를 해칠 수 있다는 지적" },
];

/** 본문 대응: hrm(5절) → sources(6절) → prediction-questions(7절). */
export default function Limits() {
  return (
    <>
      <section id="hrm" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 뇌를 닮은 계층이라는 설명은 어디까지 맞았나</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 층을 되풀이해 쓰는 발상이 유행하게 된 계기 하나는 2,700만 파라미터짜리 계층적 추론 모델이 추상 퍼즐 벤치마크에서 41퍼센트를 얻었다는 논문 보고입니다. 빠르게 도는 아래쪽 모듈과 느리게 도는 위쪽 모듈이 뇌의 계층처럼 협력해서 푼다는 설명이 붙었습니다.
          </p>
          <p className="leading-7">
            벤치마크를 운영하는 쪽이 이 모델을 직접 돌려 분석을 냈습니다. 비공개에 가까운 준비공개 세트(100문항)에서 32퍼센트가 나왔고 운영 측은 이를 정상 변동 범위로 보았으며, 더 어려운 다음 판에서는 120문항 중 2퍼센트였습니다. 점수가 거짓이라기보다 어떤 세트에서 재느냐에 따라 9점이 움직인다는 사례입니다.
          </p>
          <p className="leading-7">
            원인을 가른 실험이 더 흥미롭습니다. 파라미터 수를 맞춘 평범한 트랜스포머를 튜닝 없이 돌려도 계층 모델과 5점 안쪽으로 따라왔고, 점수를 크게 움직인 것은 출력을 입력에 다시 넣어 고치는 바깥 반복이었습니다. 1바퀴에서 2바퀴가 되면 약 13점이 오르고 8바퀴에서는 공개 평가 점수가 대략 두 배가 됩니다.
          </p>
          <p className="leading-7">
            학습 때 16바퀴로 훈련하고 추론은 1바퀴만 해도 1바퀴로 훈련한 쪽보다 15점 넘게 높았습니다. 바깥 반복이 추론 때의 계산이기 전에 학습 방식으로도 작용한다는 뜻입니다. 여기에 문제당 증강(같은 퍼즐을 뒤집고 돌려 늘린 변형) 300개면 거의 최대 성능이었고, 평가 문항만으로 훈련하면 41퍼센트가 31퍼센트로 내려갑니다.
          </p>
        </div>
        <ShortExplainer spec={HRM_AUDIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            뒤이은 연구도 같은 방향입니다. 층 두 개짜리 망 하나를 되풀이하는 700만 파라미터 모델이 계층 구조 없이 ARC-AGI-1 45퍼센트와 ARC-AGI-2 8퍼센트를 보고했습니다(저자 보고, 초록만 읽었고 평가 세트 조건은 확인하지 못했습니다). 구조의 새로움보다 같은 망을 여러 번 적용하며 답을 고친다는 단순한 사실이 점수를 만든다는 쪽에 무게가 실립니다.
          </p>
          <p className="leading-7">
            그래서 남는 것을 정리하면, 같은 망을 여러 번 적용하는 일은 효과가 확인됐고 그것을 뇌의 계층으로 설명하는 부분은 근거가 약합니다. 같은 구조가 대형 언어 모델의 층 묶음 반복으로 옮겨 왔지만, 그 모델의 이득을 독립적으로 재현한 평가는 이 글을 쓰는 시점에 찾지 못했습니다. 퍼즐 모델의 결론이 언어 모델에 그대로 옮겨진다고 볼 근거도 없습니다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열었습니다. 층 수와 바퀴 수를 뺀 나머지 계산 값은 모두 설명용 가정입니다.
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
          preview="바퀴 수를 입력마다 고르는 소형 모델의 수치, KV 캐시 처리, 공급자의 생성 토큰 감소 주장은 읽지 못했습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              루프 언어 모델 논문과 개관 글은 초록만 읽었고, 바퀴 수를 요청마다 1~4로 고르는 소형 공개 모델과 공급자의 정확도·생성 토큰 감소 주장은 원문을 열지 못해 쓰지 않았습니다. 대형 모델이 바퀴 사이에서 어떤 처리를 하는지와 KV 캐시를 바퀴별로 따로 두는지도 카드에 설명이 없었습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            같은 구성에서 가운데를 3바퀴 돌면 층을 몇 번 지나갈까요? (답: 26 + 84 + 24 = 134번, 3절)
          </p>
          <p className="leading-7">
            가운데 묶음을 14층으로 줄이고 바퀴를 4번 돌리면 저장한 층과 지나간 층은? (답: 앞 26, 뒤 24를 그대로 두면 저장 64층, 지나간 층 26 + 56 + 24 = 106번, 3절)
          </p>
          <p className="leading-7">
            바퀴가 1에서 4로 늘면 78층 일반 모델 대비 연산은 몇 배일까요? (답: 162 ÷ 78 = 2.08배, 3절)
          </p>
          <p className="leading-7">
            준비공개 세트에서 32퍼센트라는 결과만으로 계층 구조가 효과가 없다고 결론 낼 수 있을까요? (답: 아닙니다. 같은 크기 표준 망과의 비교와 바깥 반복 실험이 결론의 근거이고, 세트 차이는 9점 정도의 변동일 뿐입니다, 5절)
          </p>
        </div>
      </section>
    </>
  );
}
