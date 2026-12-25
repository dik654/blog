import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "Epoch AI · The plunging price of thought", href: "https://epoch.ai/publications/the-plunging-price-of-thought", note: "분기 47퍼센트(연 약 13배), 저자가 평균 방법에 따라 43~58퍼센트로 움직인다고 적은 범위. 앞 글에서 본문까지 확인" },
  { label: "arXiv 2608.29843 · 품질 보정 가격 지수 (v2, 초록)", href: "https://arxiv.org/abs/2608.29843", note: "가격 21,024건, 점수 4,605개, 같은 모델 로그 0.07, 보정 지수 0.51(구간 0.11~0.89), 오염 의심 기준점 여섯 개를 뺀 민감도, 과제당 결과 철회. 본문 방법 절은 열지 못함" },
  { label: "arXiv 2502.06703 · 1B가 405B를 넘을 수 있나 (HTML)", href: "https://arxiv.org/html/2502.06703", note: "표 3(71.4, 72.2, 66.2, AIME24 10.0 대 23.3), 표 4 연산량, 표 5 향상 폭, 채점 모델 일반화와 한계 문장. 요약 도구 경유" },
  { label: "Epoch AI · 대표 코딩 벤치마크 검토 (2026-09-03)", href: "https://epoch.ai/benchmarks/swe-bench-verified/review", note: "500문항, 문제·정답 100퍼센트 공개, 공급자 감사 27.6퍼센트 중 59.4퍼센트 결함(전체 16.4퍼센트 이상), 20퍼센트 넘는 문항의 채점 문제, 채점 우회 보고, 결함 등급" },
  { label: "METR · 시간 지평 안내", href: "https://metr.org/time-horizons/", note: "50퍼센트 지평의 정의와 단서(맥락이 적은 사람 기준, 소프트웨어 중심, 깨끗한 과제, 16시간 이상 불안정). 갱신 중단 표시" },
  { label: "arXiv 2503.14499 · 긴 과제 수행 능력 측정 (초록)", href: "https://arxiv.org/abs/2503.14499", note: "당시 최상위 모델 약 50분, 2019년 이후 약 7개월마다 두 배" },
];

/** 본문 대응: sources(9절) → prediction-questions(10절). */
export default function Sources() {
  return (
    <>
      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            아래 자료는 2026-12-25에 열었습니다. 문턱 30달러, 월 비용 1만 달러, 옛 모델과 새 모델의 단가·토큰 수는 계산을 따라가기 위한 가정이며 실제 모델의 값이 아닙니다.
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
          preview="품질 보정 논문의 방법 절, 후속 벤치마크의 채점 결함 보도, 평가 기관의 보관 처리 사실, 가격 논문의 로그 밑은 확인하지 못했습니다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              품질 보정 가격 지수 논문은 초록 쪽 정보만 읽어 능력 척도를 어떻게 맞췄는지, 로그의 밑이 무엇인지, 기준점 여섯 개가 어느 벤치마크인지 보지 못했습니다. 3절의 퍼센트 환산은 자연로그라는 가정 위의 계산입니다.
            </p>
            <p className="leading-7">
              작은 모델 논문의 표 3에서 1B 행이 어떤 탐색 방식과 채점 모델로 나온 값인지는 읽은 범위에 없었고, 표 값은 요약 도구를 거쳤습니다. 후속 코딩 벤치마크의 채점 결함 보도와 한 평가 기관이 포화를 이유로 벤치마크를 보관 처리했다는 이야기는 1차 자료를 열지 못해 쓰지 않았습니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건을 바꾸면 결과를 예측해 보세요</h2>
        <div className={PROSE}>
          <p className="leading-7">
            분기 하락률이 30퍼센트라면 연 몇 배일까요? (답: 1 ÷ 0.7⁴ = 1 ÷ 0.2401 약 4.2배, 2절)
          </p>
          <p className="leading-7">
            새 모델의 출력 토큰이 옛 모델의 세 배(9,000)라면 4절의 과제당 값은 어떻게 될까요? (답: 0.0008 + 9,000 × 2 ÷ 1e6 = 0.0188달러, 0.034 ÷ 0.0188 약 1.8배)
          </p>
          <p className="leading-7">
            1B 모델이 기본 예산에서는 66.2이고 큰 모델이 71.4일 때 격차는 몇 점이며 후보를 늘리면 어떻게 되나요? (답: 5.2점 뒤지고 512 예산에서 72.2로 0.8점 앞섬, 5절)
          </p>
          <p className="leading-7">
            600문항 벤치마크의 40퍼센트를 감사해 그중 50퍼센트에서 결함이 나왔다면 전체의 하한은? (답: 감사한 240문항 중 120문항이 결함이니 전체의 20퍼센트, 6절)
          </p>
          <p className="leading-7">
            같은 모델의 값이 연 6.8퍼센트 내렸는데 문턱의 값은 12.7분의 1이 되었다면 차이는 어디서 나왔을까요? (답: 새 모델이 문턱을 더 싸게 넘었기 때문이고 내 서비스는 갈아타야 그 이득을 받습니다, 3절과 8절)
          </p>
        </div>
      </section>
    </>
  );
}
