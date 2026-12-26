import ShortExplainer from "@/components/viz/ShortExplainer";
import { KO_CHECK_SHORT } from "./viz/heads.shorts";
import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES = [
  { label: "파이썬 표준 라이브러리 · unicodedata", href: "https://docs.python.org/3/library/unicodedata.html", note: "2026-12-25 이 서버의 파이썬 3.12.3(유니코드 15.0.0)에서 normalize, is_normalized를 직접 실행. 문서 페이지는 이번에 열어 대조하지 않음" },
  { label: "Hugging Face · openai-community/gpt2 (tokenizer.json)", href: "https://huggingface.co/openai-community/gpt2", note: "2026-12-25 받음. MIT 표기, 저장소 판 607a30d. normalizer 항목이 없는 바이트 BPE 파일로 토큰 수를 직접 셈" },
  { label: "Hugging Face · Qwen/Qwen2.5-0.5B (tokenizer.json)", href: "https://huggingface.co/Qwen/Qwen2.5-0.5B", note: "2026-12-25 받음. Apache-2.0 표기, 저장소 판 060db64. normalizer 항목이 NFC로 내장된 파일로 토큰 수를 직접 셈" },
  { label: "PyPI · tokenizers", href: "https://pypi.org/project/tokenizers/", note: "2026-12-25 실행. 0.23.3로 계산. 같은 날 설치된 1.0.1에서는 Tokenizer 객체에 encode가 보이지 않아 사용법이 달랐음" },
  { label: "PyPI · kiwipiepy", href: "https://pypi.org/project/kiwipiepy/", note: "2026-12-25 실행. 0.26.0 기본 모델로 tokenize, add_user_word, space를 직접 실행. 라이선스와 유지 상태는 확인하지 못함" },
] as const;

/** 본문 대응: 10(sources) → 11(prediction-questions). */
export default function Close() {
  return (
    <>
      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 직접 돌린 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={KO_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 글에 나오는 출력은 모두 이 서버의 임시 가상환경에서 2026-12-25에 직접 실행한 값이다. 정규화와 언어 판별, 문체 비율, 금액 정규화, 3쪽 정리는 파이썬 표준 라이브러리만 썼고, 토큰 수는 tokenizers와 공개 tokenizer.json 두 개로, 형태소는 kiwipiepy로 얻었다. 파일 이름과 문장, 3쪽 문서는 모두 직접 만든 가상 자료다.
          </p>
        </div>
        <ul className="my-4 space-y-2 pl-5 text-base leading-7">
          {SOURCES.map((s) => (
            <li key={s.href} className="list-disc">
              <a href={s.href} target="_blank" rel="noreferrer" className="underline">{s.label}</a>
              <span className="text-muted-foreground"> — {s.note}</span>
            </li>
          ))}
        </ul>
        <div className={PROSE}>
          <p className="leading-7">
            확인하지 못한 것도 분명히 적어 둔다. 어느 도구가 조합형 한글을 내놓는지(파일 시스템, PDF 추출기), fastText·lingua 같은 언어 판별기와 Mecab-ko 계열 분석기의 현재 판과 유지 상태, Kiwi의 라이선스, 변환된 GGUF 모델이 토크나이저의 정규화를 이어받는지는 열어 보지 못했다.
          </p>
          <p className="leading-7">
            토큰 수 표의 숫자는 이 두 파일과 이 문장에서의 값이라 다른 모델과 다른 문장에 그대로 옮기면 안 되고, 새 모델에서는 같은 몇 줄을 다시 돌려 봐야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="새 토큰을 어휘에 더하는 일, 한국어 전용 토크나이저를 새로 만드는 일, 개인정보 가리기는 다른 글의 몫이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              토크나이저를 고르고 새 토큰을 더할지 정하는 일, 인코딩 뒤 디코딩이 원문으로 돌아오는지 보는 왕복 검사는 <Link to="/cs/ai/tokenizer-adaptation-practice">남의 토크나이저를 쓸 때</Link>에서, 개인정보를 찾아 가리고 중복을 거르는 일은 <Link to="/cs/ai/training-data-quality-gates">자료 모으기 ③</Link>에서 다룬다. 어디서 얼마나 모을지는 <Link to="/cs/ai/finetuning-data-sourcing">자료 모으기 ①</Link>에 있고, 파일 한 줄을 채팅 템플릿으로 바꾸는 쪽은 <Link to="/cs/ai/chat-format-and-loss-masking">자료 모으기 ④</Link>다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            조합형 한글 한 글자는 완성형보다 코드 몇 칸, UTF-8 몇 바이트가 늘어날까? (답: 1칸에서 3칸, 3바이트에서 9바이트, 2절)
          </p>
          <p className="leading-7">
            normalizer 항목이 없는 영어 위주 바이트 토크나이저에 &quot;근저당권설정등기를 말소하였다&quot;를 NFC와 NFD로 넣으면 토큰은 각각 몇 개이고, NFC가 내장된 토크나이저에서는 어떨까? (답: 39개와 111개, 내장된 쪽은 둘 다 11개, 2절)
          </p>
          <p className="leading-7">
            학습 본문에 NFKC를 걸면 ㅋㅋㅋ는 어떻게 되고, 그래서 NFKC는 어디에만 걸어야 할까? (답: 조합용 초성 ᄏᄏᄏ(U+110F)로 바뀌므로 중복·정답 비교 같은 비교 열쇠에만 걸고 학습 본문은 NFC, 3절)
          </p>
          <p className="leading-7">
            조합형으로 풀어 쓴 한국어 문단에 한글 비율로 언어를 판별하면 몇이 나오고 순서를 어떻게 해야 할까? (답: 한글 음절 범위에 안 들어가 0.0이 되므로 NFC를 먼저 걸고 판별, 6절)
          </p>
          <p className="leading-7">
            &quot;3천만 원&quot;, &quot;30,000,000원&quot;, &quot;3000만원&quot;을 정답 비교용으로 통일하면 값은 얼마이고, 어디에서만 써야 할까? (답: 모두 30,000,000이고 평가의 비교에서만 쓰며 학습 입력은 바꾸지 않는다, 7절)
          </p>
          <p className="leading-7">
            &quot;근저당권&quot;을 질의로 한 어휘 검색이 기본 사전의 형태소 분석 결과와 맞지 않는 이유와 고치는 길은 무엇일까? (답: 근저당과 권으로 쪼개지기 때문이며 사용자 사전에 낱말을 더하되 붙여 쓴 입력은 여전히 쪼개질 수 있어 결과를 확인, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
