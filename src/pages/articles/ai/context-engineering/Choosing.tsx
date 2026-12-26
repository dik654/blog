import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONTEXT_LOOKUP_SHORT } from "./viz/lookup.shorts";
import { CONTEXT_CURATION_SHORT, CONTEXT_BIG_WINDOW_SHORT } from "./viz/sections.shorts";
import ProgressiveDetail from "@/components/articles/progressive-detail";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const TABLE_WRAP = "my-6 overflow-x-auto rounded-md border";

const SOURCES: ReadonlyArray<{ label: string; href: string; note: string }> = [
  {
    label: "Claude Platform Docs, Context windows",
    href: "https://platform.claude.com/docs/en/build-with-claude/context-windows",
    note: "창에 들어가는 것, 턴마다 쌓이는 방식, 회상 저하(context rot), 1M 창과 요금 안내",
  },
  {
    label: "Claude Platform Docs, Context editing",
    href: "https://platform.claude.com/docs/en/build-with-claude/context-editing",
    note: "도구 결과 지우기의 기본 발동선·유지 개수·옵션, 캐시 무효화, 베타 헤더",
  },
  {
    label: "Claude Platform Docs, Compaction(개요와 on demand)",
    href: "https://platform.claude.com/docs/en/build-with-claude/compaction",
    note: "요약으로 바꾸는 두 방식, 요약 블록의 자리, 요약 지시문 대체, 호출 청구",
  },
  {
    label: "Anthropic Engineering, Effective context engineering for AI agents",
    href: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
    note: "고신호 토큰의 최소 집합, 식별자만 들고 읽기, 압축·메모·하위 에이전트의 선택 기준",
  },
  {
    label: "Anthropic Engineering, Harness design for long-running application development",
    href: "https://www.anthropic.com/engineering/harness-design-long-running-apps",
    note: "압축과 깨끗한 재시작의 차이, 모델이 나아지자 재시작을 뺀 경위",
  },
  {
    label: "Anthropic Engineering, Effective harnesses for long-running agents",
    href: "https://www.anthropic.com/engineering/effective-harnesses-for-long-running-agents",
    note: "기능 목록·진행 파일·커밋 기록으로 새 세션에 넘기기",
  },
  {
    label: "Anthropic Engineering, Scaling Managed Agents",
    href: "https://www.anthropic.com/engineering/managed-agents",
    note: "되돌릴 수 없는 압축 결정과 창 밖에 보관하는 세션 기록",
  },
];

/** 본문 대응: 4(just-in-time) → 5(curation) → 6(big-window) → 7(sources) → review(prediction-questions). 숫자는 ../context-engineering.tsx 머리 주석의 공유 숫자표. */
export default function Choosing() {
  return (
    <>
      <section id="just-in-time" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 내용 대신 식별자만 들고 있다가 필요할 때 읽는다</h2>
        <ShortExplainer spec={CONTEXT_LOOKUP_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            지우기와 요약은 이미 창에 들어온 것을 덜어 내는 방법이고, 더 앞선 방법은 처음부터 덜 싣는 것이다. Anthropic은 에이전트가 파일 경로, 저장된 질의, 링크 같은 가벼운 식별자만 들고 있다가 필요할 때 도구로 내용을 불러오는 방식(just-in-time)을 권한다(2026-12-24 확인).
          </p>
          <p className="leading-7">
            사례에서 검색이 파일 12개를 찾았다고 해 보자. 전문을 모두 읽으면 12×1,200으로 14,400토큰이 창에 실린다. 경로만 들면 하나 10토큰(가정)이라 120토큰이고, 그중 둘만 읽으면 120에 2×1,200을 더한 2,520토큰이다.
          </p>
          <p className="leading-7">
            식별자는 창에 실려도 값이 싸고, 읽는 시점의 최신 내용을 가져온다는 이점도 있다. 대가는 읽을 때마다 도구 호출이 한 번 더 든다는 것인데, 그 크기는 이 글이 따로 재지 않았다. 무엇을 읽을지 고르는 일도 모델이 맡으니 2장의 도구 설명이 그 판단을 돕는다.
          </p>
        </div>
      </section>

      <section id="curation" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">8. 덜어 내는 수단 셋은 크기도 잃는 것도 서로 다르다</h2>
        <ShortExplainer spec={CONTEXT_CURATION_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            창을 다루는 일(context engineering)은 이번 요청에 무엇을 실을지 고르는 일이다. Anthropic은 그 목표를 원하는 결과의 가능성을 최대로 하는 가장 작은 고신호 토큰 집합으로 적는다. 고르고, 출처를 달아 싣고, 덜어 내고, 섞이면 안 되는 범위를 가르는 것이 한 순환이다.
          </p>
          <p className="leading-7">
            40턴 사례에서 세 수단의 결과를 나란히 놓으면 선택 기준이 보인다.
          </p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[680px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">수단</th>
                <th className="p-3">40턴 뒤 창(가정)</th>
                <th className="p-3">남는 것</th>
                <th className="p-3">잃는 것</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">오래된 결과 지우기</td><td className="p-3">17,294</td><td className="p-3">호출 기록, 모델 출력, 최근 3개 결과</td><td className="p-3">지운 결과의 내용</td></tr>
              <tr className="border-b"><td className="p-3">요약으로 바꾸기</td><td className="p-3">3,954(최근 3턴 원문까지 8,454)</td><td className="p-3">요약에 담은 사실</td><td className="p-3">요약이 빠뜨린 것</td></tr>
              <tr><td className="p-3">다른 창에 맡기기</td><td className="p-3">주 창에는 요약 1,500만</td><td className="p-3">돌려받은 요약</td><td className="p-3">탐색 과정 15,000토큰</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            무엇부터 덜어 낼지의 답은 도구 결과의 내용, 그중 오래된 것이다. 장부에서 79%를 차지하고 다시 불러올 수 있으며 지워도 호출 기록이 남기 때문이다. 그래도 크기가 모자라거나 대화 전체의 흐름이 길어지면 요약으로 넘어간다.
          </p>
          <p className="leading-7">
            Anthropic 글은 세 수단의 쓰임을 이렇게 가른다. 압축은 오가는 대화가 많은 일에, 메모는 이정표가 분명한 반복 개발에, 다중 에이전트는 병렬 탐색이 이득인 조사에 맞는다. 탐색을 하위 창에 맡기면 돌려받는 요약은 대개 1,000~2,000토큰이고, 맡기는 구조는 11장이 다룬다.
          </p>
          <p className="leading-7">
            싣기 전에 고르는 쪽의 문제는 따로 있다. 지시와 데이터의 권한 경계는 <Link to="/cs/ai/context-instruction-boundaries">권한 경계 글</Link>이, 조각의 출처와 최신성은 <Link to="/cs/ai/context-provenance-freshness">출처 글</Link>이 다룬다. 이 글의 지우기·요약·맡기기는 이미 실린 것을 덜어 내는 쪽이다.
          </p>
        </div>
      </section>

      <section id="big-window" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">9. 창이 100만 토큰이어도 관리가 필요한 이유는 넘침이 아니다</h2>
        <ShortExplainer spec={CONTEXT_BIG_WINDOW_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            Claude 문서는 대부분의 모델이 1M 토큰 창을 갖는다고 적는다(2026-12-24 확인). 사례의 창 60,954토큰은 그 6%이고, 954에 666×1,500을 더한 999,954토큰이 되는 667번째 턴에야 넘친다. 40턴째에 덜어 내야 하는 이유는 넘침이 아니라는 얘기다.
          </p>
          <p className="leading-7">
            첫째는 회상이다. 같은 문서는 토큰이 늘수록 정확도와 회상이 떨어지는 현상을 context rot이라 부르고, 그래서 창에 무엇이 있는지 고르는 일이 얼마나 들어가는지만큼 중요하다고 한다. Anthropic 글은 모든 토큰이 서로 주의를 나눠 갖기 때문에 입력이 길수록 한 토큰에 가는 주의가 얇아진다고 설명한다.
          </p>
          <p className="leading-7">
            다만 두 문서 모두 수치를 주지 않으므로 몇 토큰부터 얼마나 떨어진다는 말은 하지 않는다. 초반 결정을 모델이 어기기 시작했다는 첫 장면은 이 현상과 맞는 증상이지만, 사례가 가정이라 원인을 확정한 것은 아니다.
          </p>
          <p className="leading-7">
            둘째는 값이다. 매 요청이 창 전체를 다시 내기 때문에 3절의 합 1,208,160토큰이 나왔다. 문서는 긴 입력도 대체로 표준 요금이라고 하면서 한 모델은 100,000토큰을 넘으면 더 비싸다고 적었으니, 쓰는 모델의 가격표를 직접 열어 봐야 한다.
          </p>
          <p className="leading-7">
            셋째는 모델마다 한계 근처의 행동이 다르다는 점이다. 6절의 서두름은 한 모델에서 보인 일이고 다음 모델에서는 사라졌다고 한다. 큰 창은 넘침 걱정을 미룰 뿐 관리를 면제해 주지 않으며, 덜어 내는 장치는 쓰는 모델에서 다시 재어 봐야 한다.
          </p>
        </div>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">10. 확인한 것과 확인하지 못한 것</h2>
        <div className={PROSE}>
          <p className="leading-7">
            제품 동작을 말한 문장은 아래 문서를 2026-12-24에 직접 열어 확인한 것이다. 40턴 사례, 턴당 300·1,200토큰, 표시 글 20토큰, 요약 3,000토큰, 식별자 10토큰은 설명을 위한 가정이고 측정값이 아니다. 모델 이름과 가격은 일부러 쓰지 않았다.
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
            확인하지 못한 것도 있다. 컨텍스트 편집 문서는 길어서 끝의 일부를 읽지 못했고, 지운 자리에 들어가는 표시 글의 정확한 문구와 크기도 확인하지 못한 상태다. 압축은 개요와 온디맨드 문서만 읽었을 뿐 임계값 방식, 최근 턴 유지, 백그라운드 압축의 본문은 열지 않았다.
          </p>
          <p className="leading-7">
            회상 저하의 크기, 압축 기본 요약이 무엇을 남기는지의 상세, 지원 모델 목록과 1M 창의 요금표도 열어 보지 않았다. 다른 제공사의 같은 기능은 이 글의 범위 밖이라 확인하지 않았다. 베타 헤더와 기본값은 쓰는 시점에 문서에서 다시 봐야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="이 글이 다루지 않은 창 관리의 주변"
          preview="메모리 도구, 도구 정의 지연 로딩, 하위 에이전트의 구조, 사고 블록 지우기는 범위 밖이다."
        >
          <div className={PROSE}>
            <p className="leading-7">
              세션을 넘어 남기는 메모리와 지시 파일은 8장, 도구 정의가 창을 채울 때의 지연 로딩은 7장, 하위 에이전트로 일을 나누는 구조는 11장, 몇 시간짜리 일을 이어 가는 방법은 14장이 다룬다. 컨텍스트 편집에는 이전 턴의 사고 블록을 지우는 전략도 있지만 이 글에서는 열지 않았다.
            </p>
          </div>
        </ProgressiveDetail>
      </section>

      <section id="prediction-questions" data-teach-level="review" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">11. 조건을 바꾸면 결과가 어떻게 될까</h2>
        <div className={PROSE}>
          <p className="leading-7">
            지우기에서 최근 5개를 남기면 40턴 뒤 창은 몇 토큰일까? 3개를 남긴 17,294와 비교해 얼마나 늘까? (답: 4절)
          </p>
          <p className="leading-7">
            요약은 3,000토큰 그대로이고 최근 3턴(4,500토큰)을 원문으로 남기면 새 창은 얼마일까? 요약을 쓰는 호출은 입력으로 몇 토큰을 읽을까? (답: 5절)
          </p>
          <p className="leading-7">
            파일 12개 가운데 3개만 읽었다면 식별자 방식의 창은 몇 토큰이고, 전부 읽은 14,400토큰과 얼마나 차이 날까? 6절의 결정 한 줄이 빠지는 일은 이 계산으로 막을 수 있을까? (답: 7절, 6절)
          </p>
        </div>
      </section>
    </>
  );
}
