import { Link } from "react-router-dom";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BASE_CARD_SHORT, BASE_TEMPLATE_SHORT, BASE_FINAL_SHORT, BASE_CHECK_SHORT } from "./viz/heads.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "Hugging Face 모델 저장소 정보(API)", href: "https://huggingface.co/api/models/google/gemma-4-12B-it", note: "2026-12-25에 열어 확인. Gemma 4 12B 지시판, Qwen4 35B-A3B, EXAONE 4.5 33B, Kanana 2 3B 지시판, K-EXAONE 2.0 750B, A.X-K2의 license·gated·매개변수 총합. 같은 주소 형식에 모델 id를 바꿔 조회" },
  { label: "EXAONE 4.5 LICENSE 원문", href: "https://huggingface.co/LGAI-EXAONE/EXAONE-4.5-33B/raw/main/LICENSE", note: "2026-12-25에 열어 확인. 1.2항 파생 모델 정의, 3.1항 상업적 사용 금지와 경쟁 모델 개발 금지. 소형 모델이 일부 요약을 거쳐 읽은 문구이므로 쓰기 전 전문 대조 필요" },
  { label: "Kanana 2 LICENSE 원문", href: "https://huggingface.co/kakaocorp/kanana-2-3b-instruct/raw/main/LICENSE", note: "2026-12-25에 열어 확인(Release Date: July 17, 2025). 4.1항 별도 상업 라이선스, 4.2항 자기 서비스, 3.1항 표시와 이름 접두. 요약을 거쳐 읽음" },
  { label: "Llama 4 LICENSE 원문", href: "https://raw.githubusercontent.com/meta-llama/llama-models/main/models/llama4/LICENSE", note: "2026-12-25에 열어 확인. 2항 월 사용자 7억 명 기준, 1.b.i항 이름과 표시. 요약을 거쳐 읽음" },
  { label: "Hugging Face Hub 문서, Model Cards", href: "https://huggingface.co/docs/hub/model-cards", note: "2026-12-25에 열어 확인. README.md 위쪽 YAML 메타데이터의 license, base_model, datasets, language 필드, base_model_relation" },
  { label: "Transformers 문서, Chat templates", href: "https://huggingface.co/docs/transformers/main/en/chat_templating", note: "2026-12-25에 열어 확인. apply_chat_template, add_generation_prompt, 특수 토큰 중복 경고, 학습 때는 add_generation_prompt=False" },
  { label: "Gemma 4 12B 지시판 모델 카드", href: "https://huggingface.co/google/gemma-4-12B-it", note: "2026-12-25에 열어 확인(요약을 거쳐 읽음). 문맥 길이 256K, 시스템 역할 지원, 권장 생성 설정, 카드의 절 구성" },
];

/** 본문 대응: 7(model-card) → 8(template) → 9(final-compare) → 10(sources) → review. 숫자는 ../base-model-selection.tsx 머리 주석. */
export default function Card() {
  return (
    <>
      <section id="model-card" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 모델 카드는 위쪽 메타데이터부터 읽는다</h2>
        <ShortExplainer spec={BASE_CARD_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            모델 카드는 저장소의 README.md이며, 맨 위의 YAML 부분이 license, base_model, datasets, language 같은 필드를 담고 있어 허브가 필터와 화면을 그리는 데 쓴다. 이 필드를 본문 설명보다 먼저 보는 까닭은 기계가 읽는 값이라 쓴 사람이 대충 적기 어렵고, 3절의 조회 코드가 읽은 것도 이 값이기 때문이다.
          </p>
          <p className="leading-7">
            그다음 볼 곳은 이 모델이 누구의 미세조정판인가다. Gemma 4 12B 지시판의 메타데이터는 base_model이 사전학습판인 google/gemma-4-12B이고, 허브 문서에 따르면 이 관계는 finetune, adapter, quantized, merge 중 하나로 표시된다. 내 어댑터를 어느 쪽에 얹을지 정하는 근거가 여기서 나온다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[40rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">카드에서 찾을 것</th>
                <th className="py-2 pr-3">왜 보나</th>
                <th className="py-2">내 프로젝트에 적는 곳</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">base_model, 사전학습판인지 지시판인지</td><td className="py-2 pr-3">채팅용으로 조정된 모델만 채팅 템플릿을 갖추고 있다</td><td className="py-2">model.txt</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">문맥 길이</td><td className="py-2 pr-3">내 문서와 대화가 들어가야 한다. 12B 지시판 카드는 256K, 더 작은 모델은 128K라고 적음</td><td className="py-2">model.txt</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">지원 언어 문장</td><td className="py-2 pr-3">"35개 이상 언어를 바로 지원"처럼 범위가 적혀 있어도 한국어 품질은 6절처럼 따로 잰다</td><td className="py-2">korean-check.md</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">권장 생성 설정</td><td className="py-2 pr-3">평가와 서빙에서 같은 값을 써야 비교가 맞는다(이 카드는 temperature 1.0, top_p 0.95, top_k 64)</td><td className="py-2">baseline.json</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">생각 과정을 내는 모델인지</td><td className="py-2 pr-3">시스템 프롬프트의 특수 토큰으로 켜고 끄는 모델은 학습 자료에도 같은 형식이 필요하다</td><td className="py-2">template-check.txt</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">알려진 한계와 라이선스 링크</td><td className="py-2 pr-3">카드의 한계 절은 내 쓰임을 직접 막는 문장을 가끔 담고 있다</td><td className="py-2">model-license.md</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            카드에서 못 찾는 것도 기록해 둔다. 학습 자료의 기준 시점이나 한국어 비율이 없으면 적히지 않았다고 쓰고, 6절의 직접 측정으로 메운다. 카드에 벤치마크 표가 있어도 모델 제작자가 고른 항목이라는 점은 변하지 않는다.
          </p>
        </div>
      </section>

      <section id="template" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 템플릿은 대화 하나를 문자열로 찍어 5분 안에 확인한다</h2>
        <ShortExplainer spec={BASE_TEMPLATE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            채팅 모델도 결국 토큰 열을 이어 쓰는 언어 모델이라, 사용자와 어시스턴트의 차례를 구분하는 제어 토큰이 모델마다 다르고 같은 사전학습판에서 나온 모델끼리도 다르다. 변환 문서는 틀린 제어 토큰을 쓰면 성능이 크게 떨어진다고 경고한다. 그래서 학습 자료를 만들기 전에 후보의 템플릿이 만드는 문자열을 한 번은 눈으로 봐 둔다.
          </p>
        </div>
        <pre className={PRE}>
{`from transformers import AutoTokenizer
tok = AutoTokenizer.from_pretrained("<후보 모델 id>")
chat = [
  {"role": "user", "content": "대출 기간을 늘리려면?"},
  {"role": "assistant", "content": "반납일 전에 1회 7일 연장할 수 있습니다. [제12조]"},
]
print(repr(tok.apply_chat_template(chat, tokenize=False, add_generation_prompt=False)))`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            호출 형태는 위 문서의 예를 따랐고 이 서버에서는 실행하지 않았다. 같은 문서가 보여 주는 출력의 모양은 아래와 같은데(문서에 실린 Zephyr 모델의 예이며 후보 모델의 출력이 아니다), 화면에 보이는 것은 역할 표지와 줄바꿈과 문장 끝 토큰이다.
          </p>
        </div>
        <pre className={PRE}>
{`# 문서의 예(Zephyr 7B). 후보 모델은 표지가 다르다.
<|user|>\\nWhich is bigger, the moon or the sun?</s>\\n<|assistant|>\\nThe sun.</s>\\n`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 한 줄을 보면서 대화의 시작과 끝에 붙는 특수 토큰, 어시스턴트 차례를 여는 표지, 어시스턴트 답이 끝나는 토큰, 패딩 토큰이 정의돼 있는지를 적어 둔다. 패딩 토큰이 없으면 학습 도구가 임의의 토큰으로 정하기도 하니 미리 알아 두어야 한다.
          </p>
          <p className="leading-7">
            문서가 따로 짚는 함정도 둘 있다. 하나는 템플릿이 이미 시작·종료 토큰을 넣었는데 문자열을 다시 토큰으로 바꿀 때 특수 토큰을 한 번 더 붙여 중복되는 경우로, 성능이 떨어질 수 있다. 다른 하나는 학습용 데이터를 만들면서 add_generation_prompt를 켜 두는 경우다. 추론할 때 응답을 열어 주는 표지를 학습 자료에 넣을 이유가 없으니 이 값은 끈 상태여야 한다. 이 문제가 학습 파일에서 어떻게 드러나는지는 <Link to="/cs/ai/chat-format-and-loss-masking">자료 ④</Link>가 이어받는다.
          </p>
        </div>
      </section>

      <section id="final-compare" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 남은 둘은 내 평가셋으로, 차이가 오차보다 큰지 보고 고른다</h2>
        <ShortExplainer spec={BASE_FINAL_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이제 남은 후보 둘에게 같은 프롬프트와 같은 생성 설정으로 평가셋 100문항을 풀게 한다. 결과는 그대로 기준선 파일이 되므로 모델 이름뿐 아니라 저장소 판(커밋 해시)과 프롬프트 판과 날짜까지 적어 둔다. 판이 바뀌면 점수도 바뀔 수 있기 때문이다.
          </p>
        </div>
        <pre className={PRE}>
{`// baseline.json (가상 프로젝트의 한 줄 기록)
{"model":"<후보 모델 id>","revision":"<커밋 해시>","prompt":"p1","gen":{"temperature":1.0,"top_p":0.95},"date":"2026-12-25","n":100,"correct":54}`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            그런데 두 후보가 54점과 57점이면 57점을 고르면 될까? 문항이 100개뿐이면 아닐 수 있고, 아래 계산이 그 이유다.
          </p>
        </div>
        <CalculationWalkthrough
          title="계산 장부 · 100문항에서 3점 차이는 믿을 만한가"
          question="정답률 54%인 모델을 100문항으로 잰 점수는 얼마나 흔들리는가?"
          scope="설명용 가정이다. 문항이 서로 독립이고 정답률이 0.54라고 두는 이항분포의 표준오차이며, 같은 문항을 두 모델이 푸는 쌍 비교는 오차가 더 작을 수 있다."
          steps={[
            { label: "분산의 재료", expression: "0.54 × 0.46", result: "0.2484", reason: "맞힐 확률과 틀릴 확률의 곱이다." },
            { label: "문항 수로 나눔", expression: "0.2484 ÷ 100", result: "0.002484", reason: "문항이 많을수록 평균이 덜 흔들린다." },
            { label: "제곱근", expression: "√0.002484", result: "약 0.05", reason: "표준오차가 약 5점이라는 뜻이다." },
            { label: "두 후보의 점수 차", expression: "57 − 54", result: "3점", reason: "표준오차 5점보다 작은 차이다." },
          ]}
          conclusion="3점은 오차 안이라 어느 쪽이 낫다고 말할 수 없다. 이럴 때는 문항을 늘리거나, 템플릿과 한국어와 비용처럼 점수 밖의 조건으로 정하고, 정한 이유를 model.txt에 적는다."
          caveats={["표준오차 5점은 가정한 정답률에서 나온 값이며, 실제 비교에서는 같은 문항에 대한 쌍 비교로 따로 검정해야 한다."]}
        />
        <div className={PROSE}>
          <p className="leading-7">
            공개 순위표 점수가 도움이 되는 자리는 후보를 처음 추릴 때뿐이다. 순위표 문제가 학습 자료에 섞였을 수 있고, 내 일의 문제와 모양이 다를 수도 있다. 평가셋을 만드는 법과 학습 뒤의 합격 판정은 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델을 합격시키기</Link>가 이어받는다.
          </p>
        </div>
      </section>

      <section id="sources-check" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 직접 열어 확인한 것과 못 한 것(2026-12-25)</h2>
        <ShortExplainer spec={BASE_CHECK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            모델 이름, 라이선스 조항, 매개변수 개수, 토큰 수는 아래 자료를 2026-12-25에 열어 확인하거나 직접 계산한 값이다. 후보 여섯과 그 탈락 이유, 24GB 카드와 여유 8GB, 평가 100문항과 54·57점은 설명을 위해 구성한 가정이다.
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
            열지 못했거나 열지 않은 것은 Qwen의 큰 모델용 커뮤니티 라이선스, Mistral의 큰 모델용 라이선스, Gemma 3 이하의 자체 약관, Meta의 새 계열 라이선스, 그리고 API 서비스 약관의 출력 학습 조항이며, 이들의 조건은 쓰지 않았다. 읽은 라이선스 조항도 일부는 요약을 거쳤으니 전문 대조가 필요하고, 이 서버에는 학습 환경이 없어 템플릿 코드는 실행하지 않았다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 것"
          preview="특정 모델의 추천과 점수 순위, 학습 도구의 지원 여부, 법적 해석은 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              어떤 모델이 낫다는 이야기는 빨리 낡아 쓰지 않았고, 도구가 모델을 지원하는지는 학습 글이 다룬다. 이용 조건은 읽는 방법만 적었으며 법률 조언이 아니다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과를 예측해 보자</h2>
        <div className={PROSE}>
          <p className="leading-7">
            가중치 여유가 16GB일 때 12B(11.96B) 모델을 8비트로 올리면 들어갈까? (답: 11.96 × 1 = 약 12.0GB로 들어간다, 5절)
          </p>
          <p className="leading-7">
            한국어 문장이 GPT-2 토크나이저에서 90토큰, Qwen3-8B에서 29토큰이면 몇 배일까? (답: 90 ÷ 29 = 약 3.1배, 6절)
          </p>
          <p className="leading-7">
            모델 저장소 정보의 license가 other로 나오면 무엇을 해야 할까? (답: LICENSE 파일 본문을 열어 읽는다, 3절)
          </p>
          <p className="leading-7">
            100문항에서 54점과 57점이면 57점 쪽을 골라도 될까? (답: 표준오차가 약 5점이라 3점 차는 오차 안이다, 9절)
          </p>
        </div>
      </section>
    </>
  );
}
