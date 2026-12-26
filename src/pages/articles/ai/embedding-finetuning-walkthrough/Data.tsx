import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import CodePanel from "@/components/ui/code-panel";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { EM_SYNTH_SHORT, EM_SPLIT_SHORT } from "./viz/sections.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE = "not-prose my-4 overflow-x-auto rounded-md border border-border/60 bg-muted/30 p-3 text-sm leading-6";

const ROUNDTRIP_CODE = `import torch
from sentence_transformers import SentenceTransformer
from sentence_transformers.util import semantic_search

model = SentenceTransformer("intfloat/multilingual-e5-base")
pids = list(passages)                                    # 표본 문단 5만 개의 docid
p_emb = model.encode(["passage: " + passages[d] for d in pids],
                     convert_to_tensor=True, normalize_embeddings=True, batch_size=128)

kept = []
for rec in synthetic:                                    # {"docid": ..., "type": ..., "q": ...} 한 줄씩
    q_emb = model.encode(["query: " + rec["q"]], convert_to_tensor=True, normalize_embeddings=True)
    hits = semantic_search(q_emb, p_emb, top_k=10)[0]    # 상위 10개
    if rec["docid"] in {pids[h["corpus_id"]] for h in hits}:
        kept.append(rec)                                 # 원래 문단이 상위 10 안에 있으면 남긴다`;

/** 본문 대응: synth → split. 문단 토큰 수는 miracl-corpus ko 첫 조각 파일의 앞 5,000개를 xlm-roberta 토크나이저로 센 값. */
export default function Data() {
  return (
    <>
      <section id="synth" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 문단에서 질문을 거꾸로 만든다</h2>
        <ShortExplainer spec={EM_SYNTH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            먼저 표본을 뽑는다. 개발 판정 문서 1,994편을 뺀 문서에서 문단 5만 개를 문서 단위로 무작위로 뽑는데, 한 문서에서 너무 많이 뽑히지 않게 문서당 상한을 두는 편이 안전하다. 문단이 짧아 질문이 나오지 않는 것도 있으니 제목을 포함해 20토큰 아래는 버린다(20은 이 글의 예시 값이다).
          </p>
          <p className="leading-7">
            질문은 큰 모델에 시켜 만들고, 지시문의 골자는 아래 정도면 된다. 질문 유형을 문단마다 하나씩 다르게 지정하는 것은 "질문 세 개 만들어"만 반복하면 비슷한 질문이 쌓이기 때문이고, 문단 문장을 베끼지 말라는 줄은 질의와 문단의 낱말이 겹쳐 검색이 쉬워지는 것을 막으려는 것이다.
          </p>
        </div>
        <pre className={PRE}>{`다음 위키 문단으로 답할 수 있는 질문 3개를 만드세요.
- 유형은 사실 / 이유 / 방법·비교에서 서로 다르게 하나씩.
- 문단의 표현을 그대로 쓰지 말고 사람이 검색창에 칠 만한 말로.
- 답은 JSON 한 줄: {"queries":[{"type":"사실","q":"..."}, ...]}
문단: {제목} {본문}`}</pre>
        <pre className={PRE}>{`{"docid": "<문서번호>#<문단번호>", "type": "이유", "q": "룩셈부르크시가 수도가 된 까닭은?"}   # 가상 예, 한 줄이 질문 하나`}</pre>
        <div className={PROSE}>
          <p className="leading-7">
            이 지시문과 호출 방식, 거르기 일반론은 <Link to="/cs/ai/synthetic-training-data-recipes">합성 학습 자료</Link>가 다루고, 질문을 만드는 모델의 이용 조건(출력으로 다른 모델을 학습해도 되는지)은 그 모델의 약관에서 먼저 확인해야 한다. 공개 가중치 모델을 직접 돌리면 그 모델의 라이선스를 본다.
          </p>
          <p className="leading-7">
            다음은 거르기다. 만든 질문으로 방금 쓸 기반 모델이 표본 문단 5만 개를 검색해 보고, 원래 문단이 상위 10 안에 나올 때만 질문을 남긴다. 검색조차 못 되는 질문은 모델이 잘못 만들었거나(원문에 없는 내용) 문단 하나로는 답이 안 되는 질문일 가능성이 크기 때문이다.
          </p>
        </div>
        <CodePanel title="왕복 거르기: 만든 질문이 원래 문단을 상위 10에 올리는가 (미실행)" code={ROUNDTRIP_CODE} lang="python" />
        <div className={PROSE}>
          <p className="leading-7">
            이 거르기에는 맹점이 있다. 기반 모델이 쉽게 찾는 질문만 남으니 모델이 약한 곳, 곧 가장 배우고 싶은 질문이 먼저 떨어져 나가는데, 상위 10을 20이나 50으로 넓히면 더 남지만 잡음도 따라 들어온다. 그래서 남긴 질문과 버린 질문에서 각각 100개를 사람이 읽어 쓸 만한 비율을 재고, 버린 쪽에 쓸 만한 질문이 많으면 K를 넓힌다.
          </p>
          <p className="leading-7">
            질문과 문단의 글자 겹침이 지나치게 큰 것도 따로 뺀다. 질문의 글자 2개 묶음 중 문단에 있는 비율이 60%를 넘으면 베낀 질문으로 보고 버리는 식인데, 문턱 60%는 표본을 읽어 정하는 값이라 이 글의 숫자는 예시일 뿐이다.
          </p>
        </div>
        <CalculationWalkthrough
          title="견적 · 질문은 몇 개가 남고 호출은 얼마인가"
          question="문단 5만 개에서 학습 쌍은 몇 개 나오고 토큰은 얼마나 들까?"
          scope="문단 평균 113.7토큰은 공개 파일 앞 5,000개를 센 값이고 지시문 250토큰, 질문 3개 출력 75토큰, 남는 비율 60%는 (가정)이다."
          steps={[
            { label: "만든 질문", expression: "50,000 × 3", result: "150,000개", reason: "문단마다 세 개씩 만든다." },
            { label: "남는 질문", expression: "150,000 × 0.6", result: "90,000개", reason: "왕복 거르기와 겹침 거르기를 거친 (가정) 비율이다." },
            { label: "입력 토큰", expression: "50,000 × (114 + 250)", result: "18,200,000", reason: "문단 약 114토큰에 지시문 250토큰을 더한 호출이 5만 번이다." },
            { label: "출력 토큰", expression: "50,000 × 75", result: "3,750,000", reason: "쓰는 모델의 단가표에 입력과 출력을 따로 넣어 비용을 낸다." },
          ]}
          conclusion="질문 9만 개가 거의 2천만 토큰 호출에서 나오고, 비용은 가격표를 가진 쪽이 위 두 줄에 단가를 곱해 구한다."
        />
      </section>

      <section id="split" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 합성 질문은 사람 질문으로 재지 않는다</h2>
        <ShortExplainer spec={EM_SPLIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            질문을 합성한 모델은 문단 표현을 따라 쓰는 버릇이 있어서, 합성 질문으로 학습한 모델을 합성 질문으로 재면 서로 같은 버릇을 맞혀 점수가 높게 나온다. 그래서 평가는 처음부터 끝까지 사람이 쓴 213개로만 하고, 합성 질문은 학습에만 쓴다.
          </p>
          <p className="leading-7">
            학습 쌍은 세 묶음이다. (가)는 사람이 쓴 학습 정답 1,410쌍, (나)는 합성 질문 9만 쌍, (가)+(나)는 둘을 합친 것이며 셋 다 개발 문서 1,994편을 뺀 상태다. 다섯 줄짜리 비교(BM25, 기반 모델, (가), (나), (가)+(나))를 같은 평가자로 재면 합성이 사람 라벨보다 얼마나 이득인지가 한 표에 보인다.
          </p>
          <p className="leading-7">
            한 배치 안에서도 새는 곳이 있다. 같은 문서의 문단 둘이 한 배치에 들어가고 각자의 질문이 서로의 문단과도 맞을 수 있으면 배치 안 음성 예가 사실은 정답이 되는데, 학습 설정의 중복 없는 배치 추출기는 같은 문장이 한 배치에 두 번 오는 것을 막아 주지만 같은 문서의 다른 문단까지는 막지 못한다. 문서 번호로 묶어 한 배치에 한 문서가 하나만 오도록 자료를 섞는 쪽이 안전하다.
          </p>
        </div>
      </section>
    </>
  );
}
