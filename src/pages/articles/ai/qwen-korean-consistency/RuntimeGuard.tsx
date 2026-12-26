import RuntimeGuardViz from "./viz/RuntimeGuardViz";
import SpanRoutingViz from "./viz/SpanRoutingViz";

const CALIBRATION = [
  ["true positive", "예기치 않은 언어 전환을 잡아 retry·review로 보낸다."],
  ["false positive", "정상 번역 ‘首尔’을 위반으로 잘못 판단해 정답을 막는다."],
  ["true negative", "한국어 계산·final과 허용 번역을 그대로 통과시킨다."],
  ["false negative", "문자 규칙을 피한 의미상 언어 전환이나 로마자 표기를 놓친다."],
] as const;

export default function RuntimeGuard() {
  return (
    <section id="runtime-guard" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        문자 탐지와 의미 판정을 나눈 런타임 가드
      </h2>
      <div className="not-prose my-8">
        <RuntimeGuardViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          모델 weight를 바꾸기 어렵거나 드문 실패를 배포 경계에서 막아야 한다면,
          생성 결과를 검사한 뒤 통과·재시도·검토를 정할 수 있다. 값싼
          deterministic checker가 <strong>문자와 구조</strong>를 찾고, LLM
          judge가 요청을 읽어 <strong>그 사용이 허용됐는지</strong> 판단한다.
          두 역할을 섞지 않아야 정상 중국어 번역은 남기면서 명백한
          leakage를 빠르게 잡는다.
        </p>
        <p>
          고정 사례의 계산 설명에 “因此”가 끼면 checker가 Han script span을
          표시하고 judge는 예상하지 않은 전환이라고 판정할 수 있다. 그러나
          번역 필드의 “首尔”도 같은 Han character라서 checker 결과만으로
          실패시키면 false positive가 된다.
        </p>
        <p>
          Script detector는 언어 semantics를 읽는 장치가 아니라 검토 대상을 먼저 고르는
          <strong> triage signal(선별 신호)</strong>이다. 이 경계를 코드와 운영
          지표에도 남겨야 한다.
        </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>1단계: 관찰할 수 있는 사실만 돌려주는 deterministic checker</h3>
        <p>
          Unicode range, script run 길이, 허용된 출력 field 밖의 문자 위치처럼
          같은 입력에 늘 같은 결과를 내는 규칙은 빠르고 설명하기 쉽다.
          다만 U+4E00–U+9FFF는 중국어만의 영역이 아니어서 일본어 kanji, 한국어 한자와도 겹치는 것이 문제이다. language detector 역시 짧은 span에서는 불확실하므로,
          결과 이름은 <code>isChinese</code>보다 <code>hanSpans</code>처럼 사실에
          가깝게 짓는 편이 안전하다.
        </p>
      </div>

      <div className="not-prose my-6 min-w-0 overflow-hidden rounded-xl border border-border bg-muted/15 p-4 sm:p-5">
        <pre className="min-w-0 whitespace-pre-wrap break-words bg-transparent p-0 text-sm leading-6 text-foreground">
          {`type ScriptFinding = {
  field: "rationale" | "final_answer" | "translation";
  span: string;
  script: "Han";
  start: number;
  end: number;
};

// 사실만 반환한다. 오류 여부는 여기서 결정하지 않는다.
function findHanSpans(fields): ScriptFinding[] { /* ... */ }`}
        </pre>
      </div>

      <SpanRoutingViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          Regex를 통과했다고 자연스러운 한국어라는 뜻은 아니고, span이 발견됐다고
          오류라는 뜻도 아니다. 고정 사례에서 <code>translation</code>의
          “首尔”은 allow rule로 통과시키되, 같은 span이
          <code>rationale</code>에 있으면 judge 대상으로 보낸다.
        </p>

        <h3>2단계: false positive와 false negative 함께 보정하기</h3>
        <p>
          임계값은 감으로 정하지 않고, 사람이 label한 calibration set에서 confusion matrix를 계산해 정한다. 번역·인용·고유명사처럼 허용 외국어가 많은 slice와
          예기치 않은 문자·구간 전환 slice를 함께 넣어야, 탐지율을 올리다 정상 응답을 지나치게 막는 문제가 보인다.
        </p>
        <p>
          Threshold를 고른 calibration set과 별도의 holdout에서 같은 confusion matrix와 slice별 비용을 다시 확인한다. Regex·Unicode
          normalization, language detector, judge model·prompt·schema version을 함께 기록해야 다음 배포에서 threshold 변화와
          detector 교체 효과를 가를 수 있다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2">
        {CALIBRATION.map(([label, body]) => (
          <div key={label} className="min-w-0 rounded-lg border border-border/70 bg-background p-4">
            <p className="text-xs font-bold uppercase tracking-[0.08em] text-primary">{label}</p>
            <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>3단계: 애매한 응답만 judge의 구조화 판정으로</h3>
        <p>
          Judge에는 원래 요청, 출력 field, checker findings, 허용 예외를 함께 준다. 자유로운 평문 대신 versioned schema로 판정하게 하면
          runtime이 문자열을 다시 추측하지 않고 분기할 수 있다. 적어도 verdict, 위반 유형, span, confidence, 권장 action은 나누고, schema를 채우지 못한
          결과는 pass로 치지 않는다.
        </p>
      </div>

      <div className="not-prose my-6 min-w-0 overflow-hidden rounded-xl border border-border bg-muted/15 p-4 sm:p-5">
        <pre className="min-w-0 whitespace-pre-wrap break-words bg-transparent p-0 text-sm leading-6 text-foreground">
          {`{
  "verdict": "pass | retry | review",
  "violation": "none | unexpected_script | segment_switch | uncertain",
  "field": "rationale | final_answer | translation",
  "unexpected_spans": ["..."],
  "allowed_exception": true,
  "reason": "짧고 검증 가능한 근거"
}`}
        </pre>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          생성 모델과 judge가 같은 provider·model family라면 outage, prompt interpretation, language bias가 서로 맞물릴 수
          있다. Judge 호출을 하나 더 붙였다고 독립 검증이 되지는 않으니, deterministic 정답 checker, 다른 family의 evaluator, sampled
          human review를 위험도에 맞춰 섞는다.
        </p>

        <h3>4단계: 상한 뒤 degrade나 review로 끝나는 retry</h3>
        <p>
          같은 prompt와 같은 sampling으로 끝없이 다시 생성하면 같은 실패와 비용만
          되풀이된다. 재시도할 때는 위반 field와 허용 예외를 짧게 알려 주고 횟수를
          제한한다. 상한에 닿으면 중요도에 따라 최종 답변만 내놓는
          <strong>축약 응답으로 전환(degrade)</strong>, 사람이 확인하는
          <strong>review</strong>, 명시적 실패 중 하나로 끝낸다. 마지막 후보를
          임의로 pass시키면 bounded retry가 아니다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 lg:grid-cols-3">
        {[
          ["retry", "다른 instruction·route로 제한 횟수만 다시 생성하고 같은 paired checker를 적용한다."],
          ["degrade", "계산 정답 3,200원처럼 검증할 수 있는 핵심만 주고 불확실한 부가 구간은 뺀다."],
          ["review", "번역·법률·고위험 응답처럼 자동 판정의 불확실성이 큰 사례를 사람에게 넘긴다."],
        ].map(([title, body]) => (
          <div key={title} className="min-w-0 rounded-lg border border-border/70 bg-background p-4">
            <p className="text-sm font-semibold">{title}</p>
            <p className="mt-2 break-words text-sm leading-6 text-muted-foreground">{body}</p>
          </div>
        ))}
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>통과율보다 오류 비용을 보여 주는 운영 지표</h3>
        <p>
          첫 시도 통과율, checker–judge 불일치, 사람이 확인한 false positive·false
          negative, retry 후 과제 정답률, 번역 예외 보존율, p50·p95 latency와 token
          비용을 slice별로 기록한다. 가드가 계속 많은 응답을 재시도시킨다면
          규칙을 더 복잡하게 쌓을 것이 아니라 prompt, checkpoint, decoding, 입력 언어
          분포를 upstream에서 고친다.
        </p>
      </div>
    </section>
  );
}
