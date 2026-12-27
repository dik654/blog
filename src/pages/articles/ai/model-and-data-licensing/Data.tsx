import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIC_DATA_TAGS } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const PRE =
  "not-prose my-6 overflow-x-auto rounded-lg border border-border bg-muted/30 p-4 text-sm leading-6";

/**
 * 본문 대응: 5(data). 꼬리표는 2026-12-25에 Hugging Face 데이터셋 정보(API)를 코드로 조회해 얻은 값이고,
 * 조건 요약(BY, SA, ND, NC)은 creativecommons.org 4.0 라이선스 안내 페이지의 You are free to / Under the following terms 문장을 읽은 것이다.
 */
export default function Data() {
  return (
    <>
      <section id="data" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 자료의 꼬리표는 올린 사람이 적은 값이다</h2>
        <ShortExplainer spec={LIC_DATA_TAGS} />
        <div className={PROSE}>
          <p className="leading-7">
            공개 데이터셋은 카드에 라이선스 꼬리표가 붙어 있는데, 이 값은 데이터셋을 올린 쪽이 적은 것이다. 원 출처의 약관과 어긋나 있을 수도 있으니 꼬리표는 확인의 출발점일 뿐이다. 여섯 개를 코드로 조회해 보면 모양이 얼마나 다양한지 보인다.
          </p>
        </div>
        <pre className={PRE}>
{`import json, urllib.request
for did in ["klue/klue", "miracl/miracl", "wikimedia/wikipedia",
            "KorQuAD/squad_kor_v1", "e9t/nsmc", "lbox/lbox_open"]:
    d = json.load(urllib.request.urlopen("https://huggingface.co/api/datasets/" + did))
    print(did, (d.get("cardData") or {}).get("license"))

# 출력(2026-12-25에 실제로 돌려 얻은 값)
klue/klue ['cc-by-sa-4.0']
miracl/miracl ['apache-2.0']
wikimedia/wikipedia ['cc-by-sa-3.0', 'gfdl']
KorQuAD/squad_kor_v1 ['cc-by-nd-4.0']
e9t/nsmc ['cc-by-2.0']
lbox/lbox_open cc-by-nc-4.0`}
        </pre>
        <div className={PROSE}>
          <p className="leading-7">
            꼬리표 글자는 조건의 이름이다. 크리에이티브 커먼즈 4.0 안내 페이지를 열어 확인한 바로는 BY는 출처를 밝히라는 조건이고, SA(동일 조건 변경)는 이용해서 만든 결과를 같은 라이선스로 배포하라는 조건이다.
          </p>
          <p className="leading-7">
            ND(변경 금지)는 자료를 리믹스·변형·가공했다면 그 수정본을 배포하지 말라는 조건이며, NC(비상업)는 상업적 목적으로 쓰지 말라는 조건이다.
          </p>
          <p className="leading-7">
            학습에 쓸 때 이 조건이 어떻게 닿는지는 별개의 문제다. 모델의 가중치가 자료를 "변형한 결과"이거나 "수정본"인지, SA의 동일 조건이 학습된 모델이나 그 출력에까지 미치는지는 정해진 답을 확인하지 못했다. 이번에 열어 본 것은 라이선스 안내의 문장이고, 학습에 적용하는 해석이나 판례가 아니다.
          </p>
          <p className="leading-7">
            그래서 판단을 내리는 대신 판단에 쓸 칸을 만든다. 꼬리표와 함께 그 자료를 무엇에 쓰는지(학습, 평가, 둘 다)를 용도별로 적고, 조건이 모호하면 그 자료는 쓰지 않거나 담당 전문가에게 확인을 받는다.
          </p>
          <p className="leading-7">
            ND나 NC 꼬리표가 붙은 자료를 학습에 넣기 전에 대체할 자료가 있는지 먼저 찾아보는 것도 한 방법이다. 자료를 모으는 쪽의 절차는 <Link to="/cs/ai/finetuning-data-sourcing">학습 자료 모으기</Link>에 있다.
          </p>
          <p className="leading-7">
            꼬리표가 말해 주지 않는 것도 있다. 카드의 꼬리표는 그 데이터셋 사본의 조건이라서, 안에 든 글이 다른 곳에서 가져온 것이면 원 출처의 약관을 따로 봐야 한다. 위 여섯 개의 원 출처 약관은 이번에 열지 않았으므로 장부에는 꼬리표와 함께 원 출처 확인 여부를 칸으로 둔다.
          </p>
        </div>
      </section>
    </>
  );
}
