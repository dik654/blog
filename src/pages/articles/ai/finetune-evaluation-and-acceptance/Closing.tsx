const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: sources(11절) → prediction-questions(12절). 주소는 여기와 등록 모듈 EVIDENCE에만 둔다. */
const SOURCES = [
  { label: "EleutherAI · lm-evaluation-harness 저장소 README", href: "https://github.com/EleutherAI/lm-evaluation-harness", note: "2026-12-25 열어 확인(요약 도구). model_args의 peft= 예, --tasks·--batch_size·--output_path·--limit·--log_samples 옵션. README에서 현재 배포판 번호는 확인하지 못함" },
];

export default function Closing() {
  return (
    <>
      <section id="sources" data-teach-level="8" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것, 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            본문의 점수, 문항 수, 불일치 문항 수는 모두 설명하려고 만든 가정이고 모델을 돌려 얻은 값이 아닙니다. 신뢰구간과 이항 검정의 확률은 이 글에서 다시 계산한 값(정규 근사 1.96 × √(p(1−p)/n), 양측 이항 검정)이라 누구나 같은 식으로 확인할 수 있습니다.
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
        <div className="my-6 rounded-lg border border-dashed border-border p-4">
          <p className="text-base font-bold">확인하지 못한 것</p>
          <ul className="mt-2 space-y-2 pl-5 text-base leading-7">
            <li className="list-disc">LoRA가 전체 미세조정보다 덜 잊는다는 비교 연구의 원문은 이번에 다시 열지 못했습니다. 7절의 그 문장은 보고가 있다는 뜻으로만 읽어 주십시오.</li>
            <li className="list-disc">lm-evaluation-harness의 과제 이름과 한국어 평가 과제 구성은 확인하지 못해 자리표시로 두었습니다. 명령은 실행하지 않았습니다.</li>
            <li className="list-disc">합격 기준 문서의 6점, 40건 중 38건, 하락 5점 같은 값은 이 글의 가정입니다. 공개된 표준 기준이 아닙니다.</li>
            <li className="list-disc">모델 심판의 편향과 사람 평가의 일치도 지표는 이 글이 계산하지 않고 연결한 글에 맡겼으며, 그 글들의 현재 판 내용은 다시 대조하지 않았습니다.</li>
          </ul>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            정답률 0.8인 평가셋을 400건에서 1,600건으로 늘리면 95% 신뢰구간 반폭은 얼마가 될까요? (답: 건수가 4배라 반으로 줄어 ±3.9점에서 ±2.0점, 4절)
          </p>
          <p className="leading-7">
            ③과 ④가 200문항에서 ③만 맞힌 것이 10개, ④만 맞힌 것이 22개라면 짝 비교로 구분될까요? (답: 엇갈린 32문항에서 22 대 10의 양측 확률이 약 0.050으로 5% 선 바로 위의 경계이고, 12문항 차이는 6점 이득, 5절)
          </p>
          <p className="leading-7">
            합격 기준을 학습이 끝난 뒤에 적으면 무엇이 문제일까요? (답: 결과에 맞춰 기준을 고를 수 있어 합격이 의미를 잃습니다, 2절)
          </p>
          <p className="leading-7">
            평가 질문 &quot;제12조 신고 기한은 며칠인가요&quot;와 학습 질문 &quot;제12조 신고 기한은 언제까지인가요&quot;의 단어 겹침은 얼마이고 기준 0.5에서 걸릴까요? (답: 네 단어 중 세 단어를 공유하고 합집합이 다섯이라 0.6이고 걸립니다, 8절)
          </p>
          <p className="leading-7">
            교사 모델이 심판일 때 점수가 오르는 까닭은 무엇일까요? (답: 학생이 교사의 말투를 닮을수록 높은 점수를 받아 실력이 아닌 닮은 정도를 재기 때문입니다, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
