import { Link } from "react-router-dom";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RERANK_SHORT } from "./viz/rerank.shorts";

const PROSE = "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: overview. 숫자는 ../reranker-finetuning.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 정답이 12위에 있는데 사용자는 첫 화면만 본다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            앞 글에서 맞춘 한국어 위키 검색이 질의 상당수에서 정답 문단을 후보 안에 올려 보내기는 하는데, 순서가 어긋나 사용자가 보는 상위 10개에는 없고 12위에 들어 있다고 합시다(공개 자료로 꾸민 가상 과제의 가정입니다). 임베딩 검색은 질의와 문단을 따로 벡터로 만든 뒤 가까운 순으로 줄을 세우니, 둘이 한 문장에서 맞물리는 세밀한 차이를 잡아내기 어렵습니다.
          </p>
          <p className="leading-7">
            리랭커는 질의와 후보를 한 입력으로 읽어 점수 하나를 내서 그 줄을 다시 세웁니다. 한 초기 연구는 질의(최대 64토큰)와 문단을 BERT에 함께 넣고 첫 토큰 위의 이진 분류층으로 점수를 내서 BM25가 올린 1,000개 후보를 다시 세웠고, MS MARCO의 MRR@10이 16.7에서 34.7(BERT base)과 36.5(BERT large)가 되었다고 보고했습니다(저자 평가, 영어, 요약 도구로 확인).
          </p>
          <p className="leading-7">
            깔때기에서 이 자리가 생긴 이유와 교차 인코더의 원리는 <Link to="/cs/ai/retrieval-ranking-funnel">검색 깔때기</Link>가 다룹니다. 여기서는 같은 과제(MIRACL 한국어)로 리랭커를 맞춰 봅니다. 자료는 어떤 모양이고 음성 예는 어디서 캐며, 손실은 무엇을 고르고, 나아졌는지는 어떻게 재고, 후보를 몇 개까지 읽힐지는 무엇이 정하는지를 차례로 따라갑니다.
          </p>
        </div>
        <ShortExplainer spec={RERANK_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            임베딩 모델을 바꾸면 문서 벡터를 전부 다시 만들어야 했지만, 리랭커는 질의가 들어올 때만 도니 색인을 건드리지 않습니다. 그 대신 리랭커는 후보 안에 있는 것만 다시 세울 수 있다는 한계가 있고, 이 한계가 글 전체를 따라다닙니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="견적 · 리랭커가 구할 수 있는 정답의 상한"
          question="첫 검색 상위 50개에 정답이 든 질의가 90%라면 리랭커가 아무리 좋아도 얼마까지 가나"
          scope="재현율 0.90은 설명용 (가정)이고 개발 질의는 213개입니다."
          steps={[
            { label: "후보 안에 정답이 있는 질의", expression: "213 × 0.90", result: "약 192개", reason: "정답이 상위 50에 있는 질의의 수입니다." },
            { label: "후보 밖에 정답이 있는 질의", expression: "213 − 192", result: "약 21개", reason: "리랭커는 후보 밖의 문단을 가져오지 못합니다." },
            { label: "상한", expression: "192 ÷ 213", result: "약 90%", reason: "완벽한 리랭커도 정답을 상위에 올릴 수 있는 질의가 이 비율을 넘지 못합니다." },
          ]}
          conclusion="리랭커를 맞추기 전에 첫 검색의 후보 재현율을 먼저 재야 하고, 그 값이 낮으면 리랭커가 아니라 첫 검색을 고쳐야 합니다."
        />
        <div className={PROSE}>
          <p className="leading-7">
            시작 전에 비교할 줄을 첫 검색만 쓴 것, 이미 공개된 다국어 리랭커를 그대로 얹은 것, 내 자료로 맞춘 것 셋으로 정합니다. 마지막이 가운데를 넘을 때만 맞출 가치가 있어서, 공개 모델의 예로는 BAAI의 bge-reranker-v2-m3를 들 수 있습니다(허깅페이스 모델 정보의 라이선스 꼬리표가 apache-2.0, 2026-12-25 확인, 모델 카드 본문은 읽지 않았습니다).
          </p>
          <p className="leading-7">
            합격 기준도 학습 전에 적습니다(이 글의 예시 값입니다). 개발 질의 213개에서 nDCG@10이 첫 검색보다 3점 이상 높고, 후보 재현율은 그대로이며, 후보 50개를 읽는 데 걸리는 시간이 예산 100ms 안이어야 합니다. 합격 기준을 먼저 적는 이유는 <Link to="/cs/ai/finetune-evaluation-and-acceptance">맞춘 모델 합격시키기</Link>에서 다룹니다.
          </p>
        </div>
        <ContentBoundary article="reranker-finetuning" />
      </section>
    </>
  );
}
