import ShortExplainer from "@/components/viz/ShortExplainer";
import { TOK_CHECK_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "Qwen3-8B · tokenizer.json, config.json, 저장소 정보", href: "https://huggingface.co/Qwen/Qwen3-8B", note: "어휘 151,669, 표 vocab_size 151,936, hidden_size 4,096, tie_word_embeddings false, 매개변수 총합 8,190,735,360, 정규화 NFC" },
  { label: "KLUE-RoBERTa base · GPT-2 · tokenizer.json", href: "https://huggingface.co/klue/roberta-base", note: "토큰 수, 조각 경계, 번호 1234 확인. 직접 내려받아 tokenizers 0.23.3으로 계산" },
  { label: "transformers · modeling_utils.py의 resize_token_embeddings", href: "https://raw.githubusercontent.com/huggingface/transformers/main/src/transformers/modeling_utils.py", note: "mean_resizing 기본값 True와 초기화 설명을 소스에서 읽음(실행하지 않음)" },
  { label: "PEFT · lora/config.py의 trainable_token_indices", href: "https://raw.githubusercontent.com/huggingface/peft/main/src/peft/tuners/lora/config.py", note: "주 개발 가지 소스에서 필드와 설명을 읽음(실행하지 않음)" },
  { label: "PyPI · tokenizers, transformers, peft", href: "https://pypi.org/pypi/tokenizers/json", note: "tokenizers 1.0.1, transformers 5.27.1의 의존성 tokenizers<0.24.0,>=0.23.1, peft 0.22.0" },
  { label: "tokenizers 문서 · Trainers", href: "https://huggingface.co/docs/tokenizers/main/en/api/trainers", note: "1.0 문서의 TODO 안내와 클래스 이름 목록" },
];

/** 본문 대응: 11(sources) → 12(prediction-questions). */
export default function Close() {
  return (
    <>
      <section id="sources-check" data-teach-level="9" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={TOK_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            토큰 수, 조각 경계, 정규화 결과, 작은 학습 실험, 1.0.1 설치 확인은 2026-12-25에 이 서버에서 직접 돌려 얻은 값이며 같은 파일과 같은 판이면 다시 얻을 수 있다. 반대로 토큰을 더한 뒤 모델 표를 늘려 학습하는 코드는 GPU가 없어 실행하지 않았고, 시그니처와 설명만 소스에서 읽었다.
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
            확인하지 못한 것도 있다. PEFT의 trainable_token_indices가 최신 배포판 0.22.0에 들어 있는지, 새 어휘와 옛 어휘의 같은 조각만 옮겨 오는 방법의 원문, 토크나이저 학습에 필요한 말뭉치 규모, 한국어에서 사전 분절이 미치는 영향은 열어 보지 못했다. 용어 6개와 문장 3개, 가상 3,000문장은 모양을 보이려는 표본이라 결론의 근거로 삼으면 안 된다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">12. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            글자당 토큰이 2.26인 어휘에서 평균 900자 문서는 몇 토큰이고 512칸에서 몇 자가 보일까? (답: 900 × 2.26 = 2,034토큰, 512 ÷ 2.26 = 약 226자라 25%, 2절)
          </p>
          <p className="leading-7">
            같은 세 문장이 GPT-2에서 312토큰, Qwen3-8B에서 110토큰이면 학습에 드는 토큰 수는 몇 배 차이일까? (답: 312 ÷ 110 = 약 2.8배, 3절)
          </p>
          <p className="leading-7">
            임베딩 표가 vocab_size 151,936이고 토크나이저 어휘가 151,669일 때 토큰 300개를 더하면 표를 늘려야 할까? (답: 151,669 + 300 = 151,969가 151,936보다 33줄 많아 늘려야 한다, 5절)
          </p>
          <p className="leading-7">
            은닉 4,096인 모델에서 새 토큰 100개를 입력·출력 두 표에 더하면 매개변수가 몇 개 늘까? (답: 100 × 4,096 = 409,600이 표 하나의 몫이고 입력 표와 출력 표 두 개라 819,200개다, 5절)
          </p>
          <p className="leading-7">
            학습 자료 2,000건에 용어가 문서마다 평균 3번 나오고 용어 100개를 더하면 용어당 몇 번 등장할까? (답: 2,000 × 3 ÷ 100 = 60번, 7절)
          </p>
          <p className="leading-7">
            은닉 크기 256인 소형 모델에서 어휘를 8,000에서 16,000으로 늘리면 임베딩 매개변수는 얼마나 늘까? (답: 8,000 × 256 = 2,048,000에서 4,096,000으로 2,048,000개 늘어난다, 8절)
          </p>
          <p className="leading-7">
            글자 수준 어휘와 바이트 수준 어휘에서 처음 보는 한자가 나오면 각각 무슨 일이 생길까? (답: 글자 수준은 미등록 토큰으로 바뀌어 왕복이 실패하고, 바이트 수준은 바이트 조각으로 풀려 왕복이 맞지만 토큰 수가 늘어난다, 8절)
          </p>
          <p className="leading-7">
            Qwen3-8B 모델에 다른 어휘의 토크나이저를 그대로 붙이면 왜 안 될까? (답: 번호가 가리키는 임베딩 줄이 다른 조각의 줄이라 의미가 전부 어긋나고 표 크기도 다르다, 9절)
          </p>
          <p className="leading-7">
            tokenizers 1.0.1에서 0.23.3과 같은 코드로 문장을 인코딩하려면 무엇이 달라질까? (답: Tokenizer에 encode가 없어 compile()로 CompiledTokenizer를 얻어 호출한다, 10절)
          </p>
          <p className="leading-7">
            조합형 한글로 쓴 문서를 NFC 정규화가 없는 토크나이저에 넣으면 무엇이 걱정일까? (답: 코드 포인트가 늘어 토큰 수와 글자 위치가 달라지므로 자료를 먼저 NFC로 통일한다, 4절)
          </p>
        </div>
      </section>
    </>
  );
}
