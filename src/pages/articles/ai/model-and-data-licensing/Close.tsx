import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIC_CARD, LIC_CHECKED, LIC_PREDICT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  { label: "EXAONE 4.5 LICENSE (Agreement 1.2 - NC)", href: "https://huggingface.co/LGAI-EXAONE/EXAONE-4.5-33B/raw/main/LICENSE", note: "원문을 내려받아 1.2·1.3·3.1·4.2항을 읽음" },
  { label: "Kanana 2 LICENSE (Kanana Release Date July 17, 2025)", href: "https://huggingface.co/kakaocorp/kanana-2-3b-instruct/raw/main/LICENSE", note: "원문을 내려받아 Derivative Works 정의와 3.1(v), 4.1, 4.2항을 읽음" },
  { label: "Llama 4 LICENSE (Effective April 5, 2025)", href: "https://raw.githubusercontent.com/meta-llama/llama-models/main/models/llama4/LICENSE", note: "1.b.i의 이름 접두와 2항 월 사용자 7억 조건을 읽음" },
  { label: "Gemma Terms of Use (Last modified April 1, 2026)", href: "https://ai.google.dev/gemma/terms", note: "1.1(e) Model Derivatives, 3.1, 3.2, 3.3항을 읽고 페이지에 compete라는 낱말이 없음을 확인" },
  { label: "Gemma 4 license 페이지와 모델 저장소 정보", href: "https://ai.google.dev/gemma/docs/gemma_4_license", note: "페이지 제목 Apache License 2.0, 저장소 정보의 license apache-2.0과 license_link" },
  { label: "FLUX [dev] Non-Commercial License v2.0", href: "https://raw.githubusercontent.com/black-forest-labs/flux2/main/model_licenses/LICENSE-FLUX-DEV", note: "Outputs 조항의 상업 이용 허용과 경쟁 모델 학습 금지 문장" },
  { label: "OpenAI Services Agreement", href: "https://openai.com/policies/services-agreement/", note: "페이지 HTML을 내려받아 3.3(e)와 17절 정의 문장을 대조" },
  { label: "Anthropic Commercial Terms of Service", href: "https://www.anthropic.com/legal/commercial-terms", note: "D.4(a)와 B절 문장을 대조" },
  { label: "Gemini API Additional Terms of Service", href: "https://aistudio.google.com/docs/terms", note: "Use Restrictions 절의 두 문장을 대조" },
  { label: "Creative Commons 4.0 BY-SA · BY-ND · BY-NC 안내 페이지", href: "https://creativecommons.org/licenses/by-nd/4.0/", note: "You are free to, Under the following terms 문장 읽음" },
  { label: "Hugging Face 데이터셋 정보(API)", href: "https://huggingface.co/api/datasets/klue/klue", note: "여섯 데이터셋의 카드 라이선스 꼬리표를 코드로 조회" },
  { label: "정책브리핑 · 공개된 개인정보 처리 안내서 발표 브리핑(2024-07-17)", href: "https://www.korea.kr/news/policyNewsView.do?newsId=156641502", note: "브리핑 발표문과 질의응답 본문을 읽음. 안내서 PDF·hwpx는 열지 않음" },
];

/** 본문 대응: 8(card) → 9(sources) → 10(prediction-questions). */
export default function Close() {
  return (
    <>
      <section id="card" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 데이터 카드에 더할 칸과 꼬리표 점검 명령</h2>
        <ShortExplainer spec={LIC_CARD} />
        <div className={PROSE}>
          <p className="leading-7">
            자료 장부와 데이터 카드의 기본 칸은 <Link to="/cs/ai/finetuning-data-sourcing#ledger">학습 자료 모으기</Link>와 <Link to="/cs/ai/training-data-quality-gates#data-card">자료 품질 거르기</Link>에서 이미 만들었으니, 여기서는 이용 조건 때문에 더 필요한 칸만 얹는다. 아래는 직접 만든 가상 서식이고 표준이 아니다.
          </p>
        </div>
        <pre className={PRE}>
{`terms:                                  # 읽은 날짜와 원문 위치까지 적는다
  checked_at: "2026-12-25"
  base_model: {name: "(모델)", license: "(저장소 표기)", clause_read: "(출력·파생 조항 번호)", plan: "서비스 안에서만 / 배포 / API 제공"}
  data_sources:
    - {name: "klue/klue", tag: "cc-by-sa-4.0", use: "학습", origin_checked: false}
  teacher: {model: "(교사 모델)", terms: "(약관 이름과 판 표기)", clause: "(조항 번호)", note: "경쟁 해당 여부는 판단하지 않고 근거만 적음"}
  personal_data: {basis: "(근거 조항)", purpose: "(목적 한 문장)", dropped: ["(뺀 항목)"], safeguards: ["(고른 조치)"], delete_unit: "source_id"}
  reviewer: "(확인한 사람) / 법률 검토 여부: 받지 않음"`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            조회 가능한 꼬리표는 코드로 훑어서 NC나 ND가 붙은 것만 사람이 따로 읽도록 걸러 낼 수 있다. 아래는 5절의 여섯 개를 대상으로 돌린 것이다.
          </p>
        </div>
        <pre className={PRE}>
{`cards = {}
for did in ids:                       # 5절의 여섯 데이터셋
    d = json.load(urllib.request.urlopen("https://huggingface.co/api/datasets/" + did))
    lic = (d.get("cardData") or {}).get("license") or []
    cards[did] = [lic] if isinstance(lic, str) else lic
flag = {k: v for k, v in cards.items() if any(("-nc" in x or "-nd" in x) for x in v)}
print(flag)

# 출력(2026-12-25에 실제로 돌려 얻은 값)
{'KorQuAD/squad_kor_v1': ['cc-by-nd-4.0'], 'lbox/lbox_open': ['cc-by-nc-4.0']}`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 명령은 꼬리표 글자만 보는 거친 거름이라서 SA나 모호한 꼬리표, 카드에 꼬리표가 없는 자료는 걸러 주지 못한다. 걸린 줄을 어떻게 처리할지는 사람이 원문을 읽고 정한다. 한 가지 더, 장부가 있다고 사용이 정당해지지는 않는다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 확인한 것과 확인하지 못한 것</h2>
        <ShortExplainer spec={LIC_CHECKED} />
        <div className={PROSE}>
          <p className="leading-7">
            아래 원문은 모두 2026-12-25에 열어 읽은 것이고, 라이선스와 약관은 파일이나 페이지 HTML을 내려받아 본문에서 문장을 찾아 대조했다. 인용 문장은 영어 원문 그대로다. 약관과 라이선스는 개정될 수 있어 기준일을 2026-12-25로 두며, 여기 적은 내용은 법률 조언이 아니다.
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
            확인하지 못한 것도 적어 둔다. 저작권법 조문 본문(제7조, 제35조의5)과 저작권법 개정 진행 상태, 문체부의 공정이용 안내서, 인공지능기본법 조문, 개인정보보호위원회 안내서 본문과 가명정보 처리 가이드라인은 열지 못했다.
          </p>
          <p className="leading-7">
            이 밖에 Gemma의 금지 사용 정책, Gemma 4 Apache 본문의 출력 관련 문구, OpenAI와 Anthropic 소비자용 약관, Apache-2.0 표기 모델들의 라이선스 본문, 데이터셋 원 출처의 약관도 열지 않았다. 3절의 다섯(Llama 4, Kanana 2, EXAONE 4.5, Gemma Terms, FLUX [dev])에 4절의 Gemma 4(Apache-2.0 표기만 확인)를 더한 여섯 라이선스는 최신 모델 이름을 고른 것이 아니라 확인해 본 예다.
          </p>
        </div>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 조건이 바뀌면 결과는 어떻게 될까</h2>
        <ShortExplainer spec={LIC_PREDICT} />
        <div className={PROSE}>
          <p className="leading-7">
            큰 모델의 답으로 학습한 소형 모델을 Llama 4 조건으로 우리 서비스 안에서만 쓰면 이름 접두 조건이 걸릴까? 고객사에 배포하면? (답: 이름 조건은 &quot;distributed or made available&quot;일 때만 걸려 서비스 안에서는 걸리지 않고, 배포하면 이름이 Llama로 시작해야 한다, 4절)
          </p>
          <p className="leading-7">
            Kanana 2의 출력으로 학습한 모델은 파생 모델이다. 그렇다면 출력 자체도 파생 모델일까? (답: 증류와 합성 출력 기반 방법으로 만든 모델은 Derivative Works에 들고, 출력 자체는 파생이 아니라고 적혀 있다, 3절)
          </p>
          <p className="leading-7">
            Gemma 3 이하와 Gemma 4에서 출력으로 학습한 모델이 받는 조건은 같을까? (답: 3 이하는 Gemma Terms가 적용되어 그 모델이 Model Derivative가 되고 배포 때 약관 사본이 따라가며, Gemma 4는 Apache-2.0으로 표기되어 있다, 3절)
          </p>
          <p className="leading-7">
            꼬리표가 cc-by-nd-4.0인 자료와 cc-by-nc-4.0인 자료는 각각 어떤 조건이고, 학습에 쓸 수 있다고 단정할 수 있을까? (답: ND는 가공한 수정본을 배포하지 말라는 조건, NC는 상업적 목적 금지다. 학습에 어떻게 적용되는지는 정해진 답을 확인하지 못해 단정하지 않는다, 5절)
          </p>
          <p className="leading-7">
            OpenAI Services Agreement의 Permitted Exception이 인정되려면 어떤 두 조건을 만족해야 할까? (답: 데이터를 분류하거나 정리하는 것이 주목적인 모델이어야 하고, 제3자에게 배포하거나 상업적으로 제공하지 않아야 한다, 6절)
          </p>
          <p className="leading-7">
            개인정보보호위원회 브리핑이 든 정당한 이익의 세 요건은 무엇일까? (답: 목적의 정당성, 처리의 필요성, 구체적 이익 형량, 7절)
          </p>
          <p className="leading-7">
            여섯 데이터셋 중 NC나 ND 꼬리표가 붙은 것은 몇 개이고 무엇일까? (답: 둘, KorQuAD 1.0의 cc-by-nd-4.0과 lbox_open의 cc-by-nc-4.0, 8절)
          </p>
          <p className="leading-7">
            약관 세 곳 가운데 예외 규정을 찾은 곳은 몇 곳이고, 나머지는 어떻게 읽어야 할까? (답: OpenAI 한 곳이다. 나머지는 예외를 찾지 못했다는 뜻이지 없다는 확인이 아니다, 6절)
          </p>
          <p className="leading-7">
            저작권법 제35조의5의 내용을 이 글에서 쓰지 않은 까닭은 무엇일까? (답: 조문 본문이 페이지에서 열리지 않아 원문으로 확인하지 못했기 때문이다, 7절)
          </p>
          <p className="leading-7">
            데이터 카드의 terms 칸에는 날짜와 함께 무엇을 적어야 할까? (답: 모델 라이선스의 조항, 자료 꼬리표와 용도, 교사 모델의 약관 판과 조항, 개인정보의 근거와 조치, 확인한 사람, 8절)
          </p>
        </div>
      </section>
    </>
  );
}
