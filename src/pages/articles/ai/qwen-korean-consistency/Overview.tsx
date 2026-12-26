import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import OverviewViz from "./viz/OverviewViz";
import NextTokenPathViz from "./viz/NextTokenPathViz";

const FOUNDATIONS = [
  ["tokenizer", "/cs/ai/tokenizer", "문자열을 token ID로 나누는 규칙"],
  ["Transformer architecture", "/cs/ai/transformer-architecture", "hidden state와 lm_head까지의 계산 경로"],
  ["SFT", "/cs/ai/supervised-fine-tuning", "정답 예시를 따라 하도록 weight를 갱신하는 학습"],
  ["RLHF", "/cs/ai/rlhf", "reward로 policy의 상대 선호를 바꾸는 큰 그림"],
  ["Open-R1", "/cs/ai/open-r1", "reasoning post-training을 재현하는 도구와 실험 계약"],
] as const;

const TEXT_UNITS = [
  {
    term: "Code point · script",
    meaning:
      "Code point는 Unicode가 문자 요소에 붙인 번호이고, script는 Han·Hangul처럼 표기 체계를 묶은 분류다. 그 span이 어느 언어로 쓰였는지, 어떤 의도였는지는 둘 중 어느 것도 혼자서 확정하지 못한다.",
  },
  {
    term: "Grapheme cluster",
    meaning:
      "화면에서 한 글자로 보이는 단위다. grapheme 하나가 code point 여러 개의 조합일 수 있으므로 화면 글자 수와 code point 수가 늘 같지는 않다.",
  },
  {
    term: "Normalization → tokenizer",
    meaning:
      "겉보기에 같은 문자열도 Unicode 조합이 다를 수 있다. NFC 같은 normalization으로 표현을 맞춘 뒤에도 tokenizer는 이를 token 하나로 둘 수도, 여러 subword나 byte 조각으로 나눌 수도 있다.",
  },
] as const;

export default function Overview() {
  return (
    <section id="overview" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        “한국어 문제”를 출력 구간별 실패로 다시 정의하기
      </h2>
      <div className="not-prose my-8">
        <OverviewViz />
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          다국어 모델이 한국어 질문에 영어·중국어를 섞는 현상을 넓게
          <strong> language confusion</strong>이라고 부른다. 그중에서도 요청과 정책이 허용하지
          않은 언어 span이 출력에 새어 나온 경우가 여기서 말하는
          <strong> language leakage</strong>다. 두 용어를 갈라야
          “외국 문자가 하나라도 있으면 실패”라는 잘못된 규칙을 피할 수 있다.
        </p>
        <p>
          고정 사례의 “首尔”은 중국어 문자지만 사용자가 번역을 명시했으니 정상이다. 거꾸로 계산 설명 중에 이유 없이 “因此”가 끼면 문자 단위 leakage이고, 연구용
          reasoning trace 전체가 중국어로 바뀌면 구간 단위 language confusion이다. 최종 답변만 검사하면 두 번째 실패를 놓치고, 문자 집합만 검사하면 정상
          번역을 오탐한다.
        </p>
      </div>

      <ContentBoundary article="qwen-korean-consistency" />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>문자열이 다음 token으로 바뀌는 경로</h3>
        <p>
          계산 경로를 보기 전에 화면의 글자, Unicode 번호, tokenizer token을 같은
          단위로 취급하지 않도록 해야 한다. 아래 세 단위는 서로 이어지지만 어느 것도
          그 자체로 “중국어 오류”라는 판정은 아니다.
        </p>
      </div>

      <dl className="not-prose my-6 grid min-w-0 gap-3 sm:grid-cols-3">
        {TEXT_UNITS.map((item) => (
          <div
            key={item.term}
            className="min-w-0 rounded-lg border border-border/70 bg-background p-4"
          >
            <dt className="break-words text-sm font-semibold">{item.term}</dt>
            <dd className="mt-2 break-words text-xs leading-5 text-muted-foreground">
              {item.meaning}
            </dd>
          </div>
        ))}
      </dl>

      <NextTokenPathViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          모델은 글자를 통째로 이해한 뒤 언어를 고르지 않는다. 먼저
          <strong> tokenizer</strong>가 입력 문자열을 vocabulary의 token ID
          배열로 바꾸고, Transformer가 지금 문맥을 요약한
          <strong> hidden state</strong>를 만든다. 마지막으로 <code>lm_head</code>가
          vocabulary의 모든 후보에 <strong>logit</strong>, 곧 softmax를 거치기 전의
          정규화되지 않은 점수를 매긴다.
        </p>
        <p>
          <strong>softmax</strong>는 logit을 하나씩 따로 확률로 바꾸는 함수가
          아니다. vocabulary 전체 후보를 분모 하나에 놓고 비교해 상대 확률을
          만들기 때문에, 중국어 token 하나의 logit을 낮추면 그 token만 사라지지 않고
          다른 모든 후보의 상대 확률도 조금씩 움직이게 된다. 실제 다음
          token은 이 확률에 temperature·top-p 같은 decoding 설정을 거쳐
          정해진다.
        </p>
        <p>
          계산 경로가 이렇다 보니 원인을 <code>lm_head</code> 한 행에만 돌릴 수는
          없다. tokenizer가 “首尔”을 몇 조각으로 나누는지, 앞서 생성한
          문맥이 어떤 hidden state를 만드는지, 학습 데이터와 post-training이
          어떤 언어 선호를 남겼는지가 모두 logit에 반영된다. Smoothie-Qwen은
          이 경로의 마지막 부분을 고치고, SFT와 RL은 앞선 표현과 policy
          자체를 다시 학습한다.
        </p>

        <h3>서로 다른 출력인 reasoning과 final</h3>
        <p>
          연구 논문은 흔히 응답을 reasoning trace와 final answer로 나눠 평가한다.
          고정 사례라면 계산 근거를 적은 연구용 trace, “3,200원”이라는 최종
          답변, “首尔”이라는 번역 필드를 따로 채점해야 한다. 한 구간이 한국어라고
          다른 구간까지 한국어라고 가정할 수 없어서다.
        </p>
        <p>
          그렇다고 출력된 reasoning trace를 모델 내부 계산의 완전하고 충실한 설명으로 보면 안 된다. 여기서 trace는 연구자가 학습·평가용으로 명시한 텍스트
          필드다. 제품에서는 숨겨진 chain-of-thought 공개를 요구하지 말고 정답과 짧고 검증할 수 있는 근거를 요청하면 된다.
        </p>

        <h3>기반 개념을 설명한 정본 글</h3>
        <p>
          아래 개념까지 여기서 다시 정의하면 설명이 겹치고 고칠 곳도 흩어진다. 낯선 항목만 먼저 읽고 돌아오면 뒤 절의 수식이 어느 계산을 바꾸는지 따라갈 수 있다.
        </p>
      </div>

      <div className="not-prose my-7 grid min-w-0 gap-3 sm:grid-cols-2">
        {FOUNDATIONS.map(([label, href, description]) => (
          <Link
            key={href}
            to={href}
            className="min-w-0 rounded-lg border border-border/70 bg-background p-4 transition-colors hover:border-primary/50"
          >
            <span className="text-sm font-semibold text-foreground">{label}</span>
            <span className="mt-1 block break-words text-xs leading-5 text-muted-foreground">
              {description}
            </span>
          </Link>
        ))}
      </div>

      <div
        id="paper-qwen3-official"
        className="not-prose my-8 scroll-mt-24 border-l border-primary/50 pl-4"
      >
        <p className="text-xs font-bold text-primary">근거 읽기 · Qwen3 Technical Report</p>
        <CitationBlock
          source="Qwen Team — Qwen3 Technical Report"
          citeKey={1}
          type="paper"
          href="https://arxiv.org/abs/2505.09388"
        >
          <div className="space-y-2 font-sans">
            <p><strong>문제:</strong> Qwen3 모델군의 architecture, pre-training, post-training과 multilingual·reasoning 평가를 기술 보고서 하나에서 설명한다.</p>
            <p><strong>핵심 아이디어·기여:</strong> thinking/non-thinking 동작과 dense·MoE 계열을 함께 제시해, 여기서 다루는 Qwen3 checkpoint의 공식 배경이 된다.</p>
            <p><strong>전제·실험 조건:</strong> 보고서가 명시한 Qwen3 모델군, 학습 recipe, benchmark와 decoding 조건 안에서 읽어야 한다.</p>
            <p><strong>근거 범위:</strong> Qwen3가 다국어와 reasoning을 대상으로 설계됐다는 배경 근거일 뿐, 한국어 leakage의 단일 원인을 밝힌 실험은 아니다.</p>
            <p><strong>비주장:</strong> 모든 Qwen3 크기·checkpoint·serving 설정에서 같은 비율의 언어 혼용이 발생하거나 같은 보정법이 최적이라고 주장하지 않는다.</p>
          </div>
        </CitationBlock>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>실패를 네 label로 기록하기</h3>
        <p>
          개입하기 전에 문자 혼용, 구간 전환, reasoning/final 불일치, 정상 예외를 따로 label해 저장한다. 길이·도메인·sampling 조건도 함께 적어 두어야 프롬프트가
          약해서인지, 특정 입력이 다른 언어를 끌어낸 것인지, 모델 version이 바뀐 탓인지 재현할 수 있다. 다음 절은 가장 값싼 입력 정책부터 시작하지만 어떤 방법도 이 관찰을
          대신하지는 못한다.
        </p>
      </div>
    </section>
  );
}
