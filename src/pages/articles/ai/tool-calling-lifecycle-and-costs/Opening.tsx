import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CodeViewButton } from "@/components/code";
import { CONTRACT_SHORT } from "./viz/contract.shorts";
import { TOOL_CATCH_SHORT } from "./viz/catch.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(black-box) → 0(small-case). 숫자는 ../tool-calling-lifecycle-and-costs.tsx 머리 주석의 공유 숫자. */
export default function Opening({ onOpenCode }: { onOpenCode: (key: "editTool" | "result") => void }) {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 도구를 넷으로 늘렸더니 인자를 빠뜨리고 엉뚱한 도구를 골랐습니다</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            실패한 테스트 하나를 고쳐 달라는 일은 <Link to="/cs/ai/agent-loop-foundations#overview">1장</Link>에서 도구 하나로 풀었습니다. 도구가 파일 읽기, 파일 고치기, 테스트 실행, 코드 검색 넷으로 늘자 같은 모델이 파일 고치기 호출에서 새 내용 칸을 비워 보내고, 파일을 읽을 자리에서 검색을 불렀고, 없는 경로를 고치려 했습니다.
          </p>
          <p className="leading-7">
            세 실패는 원인이 다릅니다. 호출의 모양이 틀린 것, 도구를 잘못 고른 것, 모양은 맞는데 값이 틀린 것이어서, 한 곳을 고쳐서는 셋이 모두 사라지지 않습니다. 아래 그림이 정의에서 오류 복구까지 한 번에 지나갑니다.
          </p>
        </div>
        <ShortExplainer spec={CONTRACT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 글은 그 세 실패가 어느 자리에서 잡히는지를 따라갑니다. 정의에는 무엇을 쓰는지, 모델이 낸 호출을 누가 검사하고 실행하는지, 읽기 둘이 한 번에 오면 결과를 어떻게 돌려주는지, 실패를 어떻게 알려 모델이 스스로 고치게 하는지를 순서대로 봅니다.
          </p>
          <p className="leading-7">
            도구 정의가 매 요청에 실려 입력 토큰을 차지한다는 비용 면도 한 절로 다룹니다. 입력을 줄이는 캐시나 필요할 때만 정의를 불러오는 방법은 뒤 장에서 이어질 예정이라 여기서는 어디가 문제인지만 짚습니다.
          </p>
        </div>
        <ContentBoundary article="tool-calling-lifecycle-and-costs" />
      </section>

      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 도구 정의는 이름·설명·스키마 세 칸입니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            모델은 내 코드를 볼 수 없고, 요청에 실린 정의만 읽고 어떤 도구를 어떤 값으로 부를지 정합니다. 이름은 내 앱이 실행할 함수를 찾는 열쇠이고, 설명은 모델이 읽는 사용 설명서이며, 스키마는 입력 칸의 이름·형식·필수 여부를 적은 표입니다. 세 칸 가운데 모델의 선택을 가장 크게 움직이는 것은 설명입니다.
          </p>
          <p className="leading-7">
            Claude 공식 문서는 설명을 도구 성능의 가장 중요한 요인으로 꼽고, 무엇을 하는지, 언제 쓰고 언제 쓰지 않는지, 매개변수가 무엇을 뜻하는지, 돌려주지 않는 정보가 무엇인지를 적으라고 권합니다. 도구마다 최소 서너 문장을 쓰라는 안내도 있습니다(2026-12-24 확인). 한 줄짜리 설명이 엉뚱한 도구 선택의 가장 흔한 출발점이라는 뜻입니다.
          </p>
        </div>
        <CodeViewButton label="edit_file 정의 예시 보기" onClick={() => onOpenCode("editTool")} />
        <div className={PROSE}>
          <p className="leading-7">
            필수 칸과 선택 칸의 구분은 스키마가 맡습니다. 파일 고치기에서 경로, 바꿀 글, 새 글은 하나라도 빠지면 안 되므로 필수로 둡니다. 선택으로 남겨 두면 모델이 빠뜨려도 형식은 맞는 호출이 되어 버립니다.
          </p>
          <p className="leading-7">
            다음 절은 이 정의로 도구 넷을 꾸린 사례에서, 틀린 호출이 실제로 어떤 모습이고 각각 어디서 잡히는지 표로 정리합니다.
          </p>
        </div>
      </section>

      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">3. 틀린 호출 세 가지는 서로 다른 자리에서 잡힙니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            이 글 전체가 쓰는 사례는 테스트 test_total 하나가 실패한 저장소입니다(설명용으로 구성한 가정 사례입니다). 모델의 응답은 모두 여섯 번 나옵니다. 처음에 테스트를 돌리고, 구현과 테스트 파일을 한꺼번에 읽고, 파일을 고치다가 경로가 틀려 한 번 실패하고, 경로를 고쳐 수정하고, 테스트를 다시 돌려 통과를 확인한 뒤 답을 냅니다.
          </p>
          <p className="leading-7">
            이 여섯 번 사이에 틀린 호출이 세 종류 나왔다고 해 봅시다. 종류마다 고치는 자리가 다릅니다. 모양이 틀린 호출은 스키마를 엄격하게 켜서, 도구 선택이 틀린 호출은 설명을 고쳐서, 값이 틀린 호출은 내 앱이 실행하다 잡아 알려 주는 방식으로 막습니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">증상</th>
                <th className="py-2 pr-3">틀린 것</th>
                <th className="py-2">잡는 자리</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b">
                <td className="py-2 pr-3">edit_file에 새 글 칸이 없음</td>
                <td className="py-2 pr-3">호출의 모양</td>
                <td className="py-2">스키마와 strict(5절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">읽을 자리에서 search_code를 부름</td>
                <td className="py-2 pr-3">도구 선택</td>
                <td className="py-2">설명 고치기(8절)</td>
              </tr>
              <tr className="border-b">
                <td className="py-2 pr-3">path가 cart.py인데 파일은 src/cart.py</td>
                <td className="py-2 pr-3">값</td>
                <td className="py-2">실행 중 잡고 오류 결과로 알림(7절)</td>
              </tr>
            </tbody>
          </table>
        </div>
        <ShortExplainer spec={TOOL_CATCH_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            이 표는 앞으로 절마다 한 줄씩 열립니다. 먼저 4절에서 도구를 누가 실행하는지부터 가르는 이유는, 호출을 검사하고 실행하는 주체가 달라지면 검사 자리도 달라지기 때문입니다.
          </p>
          <p className="leading-7">
            두 번째 틀린 호출은 한 줄 설명으로 시작했을 때 나왔다고 가정한 것이고, 설명을 서너 문장으로 늘리자 사라졌다고 가정합니다. 실제 빈도는 모델과 도구 구성마다 다르므로, 이 사례는 어느 자리에서 막는지를 보이기 위한 것이지 측정값이 아닙니다.
          </p>
        </div>
      </section>
    </>
  );
}
