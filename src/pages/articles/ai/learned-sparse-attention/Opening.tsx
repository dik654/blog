import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LEARNED_SPARSE_SELECT_SHORT } from "./viz/select.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 1(overview) → 2(fixed-vs-learned). 숫자는 ../learned-sparse-attention.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 100만 토큰짜리 코드베이스에서 글자 하나를 이어 쓸 때</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            저장소 전체를 맥락에 넣고 함수 하나를 이어 쓰게 한다고 해 봅시다(설명용 가정 사례입니다). 맥락이 100만 토큰이면 모델이 다음 토큰 하나를 만들 때마다 층마다 과거 100만 칸의 키와 값을 메모리에서 읽어 와야 하고, 응답이 천 토큰이면 그 일이 천 번 되풀이됩니다.
          </p>
          <p className="leading-7">
            디코딩에서 느린 쪽은 곱셈이 아니라 이 읽기입니다. 칸마다 키와 값을 읽어 한 번 곱하고 마는 일이라 연산기가 놀고 메모리 대역폭이 한계가 되는데, <Link to="/cs/ai/kv-cache-fundamentals">KV 캐시 글</Link>에서 본 대로 읽을 양이 맥락 길이에 비례해 늘기 때문입니다.
          </p>
          <p className="leading-7">
            그렇다면 100만 칸을 다 읽을 필요가 있느냐가 질문입니다. 다음 토큰에 실제로 영향을 주는 칸은 보통 일부뿐이고, 어느 칸이 그것인지만 싸게 알아낼 수 있다면 나머지는 읽지 않아도 됩니다. 아래 그림이 그 순서를 과거 8칸으로 줄여 보여 줍니다.
          </p>
        </div>
        <ShortExplainer spec={LEARNED_SPARSE_SELECT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 요점은 읽기를 두 번으로 나눈다는 것입니다. 값싼 점수기가 모든 칸을 훑어 고르고, 비싼 본 어텐션은 고른 칸만 읽습니다. 어디를 볼지를 설계자가 미리 정한 규칙이 아니라 학습된 점수기가 정하는 것이 이 글의 주제입니다.
          </p>
          <p className="leading-7">
            읽는 순서는 이렇습니다. 먼저 규칙으로 정한 희소와 배운 희소가 어디서 갈리는지 보고, 8칸 중 2칸을 손으로 고르며 점수기가 하는 일을 따라간 뒤, 읽는 바이트를 직접 세어 보면 이득이 어디서 나오고 어디서 막히는지 드러납니다. 마지막에는 공급자가 내놓은 숫자의 조건을 하나씩 확인합니다.
          </p>
        </div>
        <ContentBoundary article="learned-sparse-attention" />
      </section>

      <section id="fixed-vs-learned" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 규칙으로 정한 희소와 배운 희소는 무엇이 다른가</h2>
        <div className={PROSE}>
          <p className="leading-7">
            <Link to="/cs/ai/sparse-windowed-attention-patterns">희소 어텐션 패턴 글</Link>은 슬라이딩 윈도, 전역 토큰, 층 단위 혼합을 다뤘습니다. 이들의 공통점은 어느 칸을 볼지가 학습 전에 정해지고 입력 내용과 무관하다는 점이고, 그래서 답이 창 밖에 있으면 층을 쌓아 정보가 건너오기를 기다리는 수밖에 없습니다.
          </p>
          <p className="leading-7">
            배운 희소는 이 결정을 계산으로 바꿉니다. 쿼리마다 칸에 점수를 매겨 고르기 때문에 같은 100만 칸이라도 질문이 바뀌면 읽는 칸이 바뀝니다. 같은 글의 마지막 절이 압축·선택·창 세 갈래를 함께 학습하는 Native Sparse Attention을 이미 소개했으니, 이 글은 그 설명을 되풀이하지 않고 그 뒤에 나온 계열의 공통 구조를 다룹니다.
          </p>
          <p className="leading-7">
            블록 단위로 점수를 매기는 방식은 <Link to="/cs/ai/qwen38-flash-next-architecture#qsa-index">Qwen3.8-Flash-Next 글</Link>이 설정값과 코드까지 풀었습니다. 여기서는 토큰 하나하나에 점수를 매기는 방식에서 출발해, 압축과 층 사이 공유가 그 위에 어떻게 얹히는지로 넓혀 갑니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[36rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">구분</th>
                <th className="py-2 pr-3">규칙으로 정한 희소</th>
                <th className="py-2">배운 희소</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">볼 칸을 정하는 것</td>
                <td className="py-2 pr-3">창 크기, 전역 토큰 위치(설정값)</td>
                <td className="py-2">쿼리와 키에서 계산한 점수</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">입력에 따라</td>
                <td className="py-2 pr-3">같은 칸을 봄</td>
                <td className="py-2">쿼리마다 다른 칸을 봄</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">추가 비용</td>
                <td className="py-2 pr-3">없음</td>
                <td className="py-2">점수기를 돌리는 비용과 따로 학습해야 하는 부담</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">잘못되면</td>
                <td className="py-2 pr-3">창 밖 정보를 영영 못 받음</td>
                <td className="py-2">점수가 틀리면 그 칸이 이 층에서 사라짐</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            표의 마지막 줄이 이 글 전체를 끌고 가는 긴장입니다. 배운 희소는 먼 곳의 필요한 칸을 찾아낼 수 있지만, 점수기가 틀리면 틀린 만큼 정보를 잃습니다. 다음 절에서 점수기가 정확히 무엇을 계산하는지 손으로 따라가 봅니다.
          </p>
        </div>
      </section>
    </>
  );
}
