import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LICENSING_THREE_SHORT } from "./viz/terms.shorts";
import { LIC_THREE_DOCS } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(three). 숫자와 조항은 ../model-and-data-licensing.tsx 머리 주석의 확인 목록. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 모델은 허용형인데 자료에서 걸렸다</h2>
        <ShortExplainer spec={LICENSING_THREE_SHORT} />
        <div className={PROSE}>
          <p className="text-lg leading-8">
            Apache-2.0으로 표시된 모델을 골라 두고 학습 자료를 모으는 팀이 있다고 해 보자(설명용으로 구성한 가상 사례다). 질문과 답은 큰 모델에 만들게 하고 공개 데이터셋 하나를 거기에 섞었는데, 나중에 보니 그 데이터셋 꼬리표는 비상업이었고 큰 모델의 서비스 약관에는 경쟁 모델을 만들지 말라는 문장이 있었다.
          </p>
          <p className="leading-7">
            모델의 라이선스만 읽으면 되는 줄 알았지만 조건은 학습에 쓰는 모델, 학습에 쓰는 자료, 자료를 만드는 데 쓴 모델의 출력, 이렇게 세 군데에 붙어 있었던 셈이다. 앞의 둘은 파일 하나를 열면 되는데 셋째는 서비스 약관이라는 다른 문서를 열어야 하고, 자료에 사람의 정보가 들어 있으면 법이 하나 더 붙는다.
          </p>
          <p className="leading-7">
            그래서 이번에는 조건이 붙는 곳마다 원문을 직접 열어 어느 문장이 무엇을 말하는지 확인한다. 열어 본 날은 2026-12-25이며, 약관과 라이선스는 고쳐지므로 인용에는 판과 날짜를 함께 적었다.
          </p>
          <p className="leading-7">
            여기 적은 내용은 법률 조언이 아니라 확인할 자리를 짚은 것이다. 해석이 갈리는 곳에서는 판단을 내리지 않고 전문가나 제공자에게 물어야 한다고만 적었다.
          </p>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            모델 라이선스를 세 행동(내 서비스 안에서 쓰기, 남에게 제공하기, 출력으로 학습하기)으로 읽는 법은 <Link to="/cs/ai/base-model-selection#license-read">기반 모델 고르기</Link>에서 다뤘으니 여기서는 세 번째 행동만 더 깊이 읽는다. 큰 모델의 출력으로 합성 자료를 만드는 방법은 <Link to="/cs/ai/synthetic-training-data-recipes">합성 자료 만들기</Link>에서 이어진다.
          </p>
        </div>
        <ContentBoundary article="model-and-data-licensing" />
      </section>

      <section id="three" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 확인할 자리 셋과 각각 열 문서</h2>
        <ShortExplainer spec={LIC_THREE_DOCS} />
        <div className={PROSE}>
          <p className="leading-7">
            조건이 붙는 곳을 나눠 두면 무엇을 열어야 하는지가 분명해진다. 아래 표는 이 글이 다루는 순서인데, 열 문서가 모델마다 자료마다 다르다는 점이 요점이다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[44rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">대상</th>
                <th className="py-2 pr-3">열 문서</th>
                <th className="py-2 pr-3">찾을 것</th>
                <th className="py-2">이 글의 절</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">모델의 출력으로 학습</td><td className="py-2 pr-3">모델 저장소의 LICENSE, 서비스형이면 이용 약관</td><td className="py-2 pr-3">금지, 이름 접두, 파생 모델 정의</td><td className="py-2">3~4, 6절</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">자료</td><td className="py-2 pr-3">데이터셋 카드의 라이선스 꼬리표, 원 출처의 약관</td><td className="py-2 pr-3">변경 금지, 비상업, 동일 조건</td><td className="py-2">5절</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">사람의 정보</td><td className="py-2 pr-3">개인정보보호위원회의 안내, 법령</td><td className="py-2 pr-3">처리 근거, 안전조치, 삭제 수단</td><td className="py-2">7절</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">기록</td><td className="py-2 pr-3">데이터 카드 한 장</td><td className="py-2 pr-3">조항, 판, 읽은 날짜</td><td className="py-2">8절</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            네 번째 줄이 마지막에 오는 까닭은 앞의 세 확인이 끝나야 적을 내용이 생기기 때문이다. 모델 자체의 이용 조건은 앞 글의 메모(model-license.md)가 맡고, 데이터 카드는 그 메모에 자료와 출력과 개인정보 칸을 더해 한 장으로 합친 것이다.
          </p>
        </div>
      </section>
    </>
  );
}
