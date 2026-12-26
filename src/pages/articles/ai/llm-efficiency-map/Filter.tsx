import { Link } from "react-router-dom";
import StackTable from "@/components/articles/stack-table";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { FILTER_HEAD_SHORT } from "./viz/sectionHeads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: { label: string; href: string; note: string }[] = [
  { label: "ARC Prize · 계층적 추론 모델 분석", href: "https://arcprize.org/blog/hrm-analysis", note: "표준 트랜스포머 대체 실험, 바깥 반복 횟수 효과, 검증 점수 32퍼센트 대 논문 41퍼센트 (본문 열람)" },
  { label: "arXiv 2611.02529", href: "https://arxiv.org/abs/2611.02529", note: "Muon 계열의 이득이 튜닝 차이였다는 보고, 1.52배에서 1.03배 (초록 열람)" },
  { label: "arXiv 2601.11580", href: "https://arxiv.org/html/2601.11580", note: "추측 디코딩의 배치별 실서버 측정, H100·vLLM, 배치 1·32·128 (본문 앞 100,000자 열람)" },
  { label: "arXiv 2506.09250", href: "https://arxiv.org/abs/2506.09250", note: "추론 모델 붕괴 보고에 대한 반박, 출력 상한·채점·풀 수 없는 문제 (초록 열람)" },
  { label: "arXiv 2603.23971", href: "https://arxiv.org/abs/2603.23971", note: "가격 역전, 모델 쌍의 32퍼센트·최대 28배 (초록 열람)" },
  { label: "Epoch AI · The plunging price of thought", href: "https://epoch.ai/publications/the-plunging-price-of-thought", note: "같은 성능 수준의 가격 하락 속도와 시간에 따른 둔화 (본문 열람)" },
  { label: "arXiv 2605.27435", href: "https://arxiv.org/abs/2605.27435", note: "모바일 SoC에서 NPU의 decode 이득과 에너지 (초록 열람)" },
  { label: "Epoch AI · 코딩 벤치마크 검토", href: "https://epoch.ai/benchmarks/swe-bench-verified/review", note: "2026-09-03 판정과 공급자 감사 인용 (본문 열람)" },
];

/** 본문 대응: filter(6절) → sources(7절) → prediction-questions(8절). 각 행의 값은 2026-12-25에 원문을 열어 확인한 것만 쓴다. */
export default function Filter() {
  return (
    <>
      <section id="filter" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 한동안 유행했지만 조건이 붙은 주장들</h2>
        <ShortExplainer spec={FILTER_HEAD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            효율 이야기는 숫자가 크게 나올수록 퍼지는데, 그 숫자가 나온 조건은 대개 한 줄 아래에 있기 마련이다. 아래는 2026-12-25에 원문을 열어 확인한 것만 모았고, 각 행에 처음 주장, 뒤에 나온 반박이나 수정, 어떤 조건에서 숫자가 달라졌는지를 한 줄씩 적었다. 열어 보지 못한 주장은 7절에 따로 밝혀 둔다.
          </p>
        </div>
        <StackTable
          columns={["유행한 주장", "뒤에 나온 반박·수정", "깨진 조건", "읽은 범위"]}
          rows={[
            [
              "뇌에서 따온 계층 구조가 추상 퍼즐 성능의 원천이다",
              "벤치마크 운영 측의 분석: 약 2,700만 파라미터의 일반 트랜스포머를 같은 파이프라인에 넣어도 점수 차가 약 5%p 안쪽, 바깥 반복을 1회에서 2회로 늘리면 +13%p",
              "구조보다 바깥 반복과 데이터 증강이 성능을 만듦. 검증 점수는 32퍼센트로 논문의 41퍼센트와 달랐고, 둘은 평가 세트가 달라 직접 비교는 조심",
              "분석 글 본문",
            ],
            [
              "새 옵티마이저(Muon 계열)는 같은 손실에 연산을 크게 아낀다",
              "한 후속 연구: 공통 설정에서 1.52배 절감으로 보이던 차이가 양쪽을 따로 튜닝하면 1.03배, 겉보기 이득의 약 90퍼센트가 튜닝 차이",
              "초소형 규모(활성 190만~1,500만 파라미터의 MoE)와 GPU 한 장의 실험이라 큰 규모로 옮길 수는 없음. 남은 이득은 규모와 함께 커지는 경향이 보고됨(저자 평가)",
              "초록",
            ],
            [
              "추측 디코딩은 2~6배 빠르다",
              "한 실서버 측정: 같은 모델·데이터에서 배치 1일 때 1.73배, 배치 128에서 1.21배(8B, GSM8K, EAGLE, H100·vLLM)",
              "배치 1 조건. 트리 검증은 배치 64에서 1배 아래로 내려간 경우도 보고됨. 생각이 긴 출력에서는 1.5~1.8배가 측정됨",
              "본문 앞부분",
            ],
            [
              "추론 모델은 문제가 어려워지면 갑자기 붕괴한다",
              "반박문: 출력 토큰 상한에 걸린 답, 상한을 못 넘는 풀이를 실패로 채점한 틀, 수학적으로 풀 수 없는 문제를 실패로 센 설계",
              "붕괴로 보인 것의 상당 부분이 실험 설계의 산물이라는 주장. 풀이 함수를 요구하자 정확도가 높게 나왔다는 예비 실험(저자 보고)",
              "초록",
            ],
            [
              "단가가 싼 모델은 과제도 싸다",
              "한 연구: 추론 모델 쌍의 32퍼센트에서 목록 가격이 싼 쪽의 실제 총비용이 더 큼, 최대 28배. 80퍼센트 싼 모델이 총비용은 38퍼센트 높은 사례",
              "원인은 같은 질의에 쓰는 생각 토큰과 환경 상호작용 횟수의 차이. 그 모델 집합과 과제에서의 값",
              "초록",
            ],
            [
              "추론 가격은 해마다 수십~수백 배 떨어진다",
              "한 분석: 같은 성능 수준의 가격은 분기당 약 47퍼센트(연 약 13배) 하락. 처음 등장했을 때 분기당 66퍼센트(연 75배)였다가 2년 뒤 32퍼센트(연 4.7배)로 둔화",
              "같은 성능 수준을 고정한 값이라 최신 최고 성능의 가격과 다름. 저자도 추정 범위가 분기당 42.9~58.0퍼센트이고 벤치마크 오염 가능성이 있다고 경고",
              "본문",
            ],
            [
              "NPU로 돌리면 빠르고 전기를 덜 먹는다",
              "한 측정: 모바일 SoC에서 decode 이득 1.05~1.2배, prefill은 CPU가 최대 1.6배 빠름, NPU 비중을 높이면 에너지 최대 51퍼센트 증가",
              "CPU-NPU 이기종 SoC 한 종류의 측정이고 GPU와의 비교는 아님. 스케줄링과 다른 백엔드로의 되돌림이 이득을 깎음",
              "초록",
            ],
            [
              "대표 코딩 벤치마크 점수는 곧 코딩 능력이다",
              "한 평가 기관의 2026-09-03 검토: 문항과 풀이가 전부 공개, 공급자 감사는 살펴본 문항의 59.4퍼센트에서 정답을 거부하는 테스트를 발견",
              "그 감사가 본 비율(27.6퍼센트)로 환산하면 최소 16.4퍼센트가 결함이고 평가 기관은 20퍼센트를 넘는다고 판단. 점수 상승이 훈련 중 노출을 반영할 수 있음",
              "본문",
            ],
          ]}
          caption="모든 배수와 비율은 해당 연구(또는 공급자)의 자기 보고이고, 같은 조건이 다른 모델·하드웨어에서 되풀이된다는 보장은 아니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            표를 하나로 묶으면 질문 다섯 개가 남는다. 무엇을 고정하고 비교했나(같은 점수인가, 같은 크기인가), 배치는 몇이었나, 맥락 길이는 얼마였나, 누가 쟀나(만든 쪽인가 제삼자인가), 무엇과 비교했나(튜닝한 기준선인가 방치한 기준선인가). 추측 디코딩 행은 배치와 하드웨어를, 옵티마이저 행은 기준선 튜닝을, 가격 행은 고정 대상을, 벤치마크 행은 누가 쟀는지를 각각 대표한다.
          </p>
          <p className="leading-7">
            이 질문이 모든 숫자를 거짓으로 만들지는 않는다. 추측 디코딩은 배치 128에서도 1.21배를 냈고 NPU 이득도 0은 아니었다. 다만 "몇 배"라는 말이 어느 칸의 숫자인지 알아야 내 조건으로 옮길 수 있다. 생각이 길수록 정확해진다는 주장과 그 반례는 <Link to="/cs/ai/thinking-tokens-and-effort">생각 토큰 글</Link>에서, 가격 역전과 가격 추세의 더 긴 설명은 <Link to="/cs/ai/cost-per-solved-task">과제 하나의 값</Link>에서 본다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            6절의 여덟 행은 2026-12-25에 아래 원문을 직접 열어 읽은 내용이고, 열람 범위는 목록에 표시했다. 4절의 모든 숫자는 설명용 가정이다.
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
            열지 못해 쓰지 않은 것이 있다. 초구면 정규화 트랜스포머의 학습 속도 배수, 확산 언어 모델의 속도·품질 비교, 선형·혼합 어텐션의 처리량 배수, 잠재 압축 어텐션의 품질 손실에 관한 후속 보고, 작은 모델이 탐색으로 훨씬 큰 모델을 넘는다는 보고는 원문을 열지 못해 6절에 싣지 않았다.
          </p>
          <p className="leading-7">
            읽은 범위가 좁은 곳도 있다. 추측 디코딩 논문은 뒤쪽 5,000자 남짓을 읽지 못했고, 옵티마이저 논문은 초록의 비교 대상이 Muon과 AdamW가 아니라 같은 계열의 두 설정이라 표의 문구를 그 범위로 좁혔다. 모델 출시일과 비공개 모델의 내부 구조는 이 글에서 다루지 않는다.
          </p>
        </div>
        <ProgressiveDetail
          title="여기서 다루지 않은 것"
          preview="수단 하나하나의 동작은 링크한 글의 몫이고, 여기서는 줄어드는 양과 이득의 위치만 정리한다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              루프 구조, 가속기 밖 임베딩, 입력과 출력의 비대칭 활성, 온디바이스 제약처럼 아직 이 블로그에 글이 없는 주제는 지도에 칸만 있고 설명은 없다. 서빙 엔진과 커널의 최적화는 2권, 에이전트 루프 전체의 비용은 3권이 맡는다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 조건을 바꾸면 결과가 어떻게 달라질까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            4절에서 B의 4비트를 8비트(1바이트)로 올리면 토큰당 읽는 양과 과제당 읽는 양은 얼마일까? (답: 12 × 1 = 12GB, 12 × 4,000 = 48,000GB, A 대비 약 2.9배)
          </p>
          <p className="leading-7">
            4절에서 B의 생각을 1,000토큰으로 줄이면 과제당 읽는 양은 얼마일까? (답: 6 × 2,000 = 12,000GB, A 대비 약 11.7배)
          </p>
          <p className="leading-7">
            "활성 파라미터가 작다"는 발표를 들었을 때, 총 파라미터와 과제당 토큰 수 중 무엇을 더 물어야 할까? (답: 메모리는 총량이, 비용은 과제당 토큰이 정하므로 둘 다, 2절)
          </p>
          <p className="leading-7">
            "추측 디코딩으로 두 배 빨라졌다"는 문장에서 가장 먼저 확인할 조건은 무엇일까? (답: 배치 크기와 하드웨어, 배치 1의 값인지, 6절)
          </p>
          <p className="leading-7">
            같은 점수에서 가격이 연 13배 떨어진다는 말을 최신 최고 성능 모델의 비용에도 적용해도 될까? (답: 안 됨. 같은 성능 수준을 고정한 값이고 등장 직후와 2년 뒤의 하락 속도가 다름, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
