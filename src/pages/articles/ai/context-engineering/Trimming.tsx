import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CONTEXT_CLEARING_SHORT, CONTEXT_COMPACT_SHORT, CONTEXT_LOSS_SHORT } from "./viz/sections.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";
const TABLE_WRAP = "my-6 overflow-x-auto rounded-md border";

/** 본문 대응: 1(clearing) → 2(compaction) → 3(what-compaction-loses). 숫자는 ../context-engineering.tsx 머리 주석의 공유 숫자표. */
export default function Trimming() {
  return (
    <>
      <section id="clearing" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. 가장 가벼운 수단은 오래된 도구 결과의 내용만 지우는 것이다</h2>
        <ShortExplainer spec={CONTEXT_CLEARING_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            도구 결과는 읽고 나면 쓸모가 빨리 줄어드는 글이다. 열어 본 파일 전문은 고친 뒤에는 거의 필요 없고, 무엇을 했는지는 모델 출력과 호출 기록에 남는다. Anthropic은 이 도구 결과 지우기를 가장 안전하고 가벼운 압축 형태 가운데 하나로 꼽는다(Effective context engineering for AI agents, 2026-12-24 확인).
          </p>
          <p className="leading-7">
            API의 컨텍스트 편집(context editing)에 도구 결과 지우기(clear_tool_uses_20250919)가 있다. 입력이 발동선을 넘으면 가장 오래된 결과부터 시간 순서로 지우고 그 자리에 지워졌다는 표시 글을 넣는다. 기본 동작은 결과만 지우고 호출(도구 이름과 인자)은 남기는 것이다(Context editing, 2026-12-24 확인).
          </p>
        </div>
        <div className={TABLE_WRAP}>
          <table className="w-full min-w-[560px] border-collapse text-base">
            <thead>
              <tr className="border-b bg-muted/50 text-left">
                <th className="p-3">설정</th>
                <th className="p-3">문서의 기본값</th>
                <th className="p-3">뜻</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b"><td className="p-3">trigger</td><td className="p-3">입력 100,000토큰</td><td className="p-3">이 선을 넘으면 지우기 시작(도구 호출 수로도 지정 가능)</td></tr>
              <tr className="border-b"><td className="p-3">keep</td><td className="p-3">최근 3개</td><td className="p-3">가장 최근 도구 상호작용은 남긴다</td></tr>
              <tr className="border-b"><td className="p-3">clear_at_least</td><td className="p-3">없음</td><td className="p-3">지울 양이 이보다 적으면 적용하지 않는다</td></tr>
              <tr className="border-b"><td className="p-3">exclude_tools</td><td className="p-3">없음</td><td className="p-3">절대 지우지 않을 도구</td></tr>
              <tr><td className="p-3">clear_tool_inputs</td><td className="p-3">false</td><td className="p-3">true면 호출 인자도 지운다</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            사례에 대 보자. 최근 3개만 두면 37개의 도구 결과가 지워진다. 표시 글이 하나 20토큰이라고 가정하면 60,954에서 37×1,200을 빼고 37×20을 더해 17,294토큰이 된다. 크기는 28%로 줄었는데 모델 출력은 한 글자도 바뀌지 않았다.
          </p>
          <p className="leading-7">
            기본 발동선 100,000토큰은 이 사례에서 68번째 요청(입력 101,454)에 가서야 넘는다. 40턴째에 줄이려면 발동선을 낮춰야 하니, 발동선은 모델 한도가 아니라 작업의 길이와 값에 맞춰 고르는 설계 선택이다.
          </p>
          <p className="leading-7">
            대가는 둘이다. 지운 결과는 모델이 다시 볼 수 없어서 필요하면 도구를 다시 불러야 하고, 문서에 따르면 지우는 순간 캐시된 앞부분이 무효가 된다. 그래서 clear_at_least로 지울 값어치가 있을 때만 적용하게 하며, 캐시 쪽 이야기는 다음 장이 이어받는다.
          </p>
          <p className="leading-7">
            편집은 서버가 요청을 처리할 때 적용하므로 내 앱에는 전체 기록이 그대로 남고, 몇 개를 지웠는지는 응답의 applied_edits로 알 수 있다. 문서에 적힌 베타 헤더는 context-management-2025-06-27이다.
          </p>
        </div>
      </section>

      <section id="compaction" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 지우기로 모자라면 대화 전체를 요약으로 바꾼다</h2>
        <ShortExplainer spec={CONTEXT_COMPACT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            압축(compaction)은 오래된 턴을 요약으로 바꾸는 일이다. Claude 문서에 따르면 요약은 서버에서 Claude가 써 주므로 내 쪽에 요약 코드가 필요 없다. 대화가 길수록 응답 품질이 떨어지니 활성 맥락을 작게 유지하는 것이 목적이라고도 한다(Compaction, 2026-12-24 확인).
          </p>
          <p className="leading-7">
            요약할 시점을 누가 정하느냐로 방식이 갈린다. 온디맨드는 내 앱이 요청을 보내 요약을 받고 요약 블록을 메시지 맨 앞에 두며(베타 헤더는 compact-2026-09-04), 임계값 방식은 입력이 내가 정한 선에 닿으면 API가 알아서 한다. 둘 다 최근 턴을 원문 그대로 남기는 선택이 있다.
          </p>
          <p className="leading-7">
            사례에서 요약이 3,000토큰(가정)이면 새 창은 고정 앞부분 954를 더한 3,954토큰에서 시작하고, 최근 3턴(4,500토큰)을 원문으로 남기면 8,454토큰이다. 지우기의 17,294보다 훨씬 작지만 공짜는 아니다.
          </p>
          <p className="leading-7">
            요약을 쓰는 호출도 요청이라서 60,954토큰의 창을 입력으로 읽고 요약 3,000토큰을 출력한다. 문서에 따르면 이 호출은 다른 요청처럼 청구되고 속도 제한을 받는다. 창을 줄이는 대신 한 번의 큰 호출을 치르는 셈이다.
          </p>
        </div>
      </section>

      <section id="what-compaction-loses" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 압축은 연속성을 주되 깨끗한 시작은 주지 않는다</h2>
        <ShortExplainer spec={CONTEXT_LOSS_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            무엇을 남길지는 요약을 쓰는 쪽이 고른다. Anthropic 글에서 압축은 설계 결정과 풀리지 않은 버그, 구현 세부를 남기고 반복된 도구 출력은 버린다. 그래도 6턴째에 반올림은 건드리지 않기로 정한 한 줄 같은 결정은 빠질 수 있고, 뒤의 선택이 그 결정과 어긋나도 모델은 알지 못한다.
          </p>
          <p className="leading-7">
            기본 요약이 뒤 턴에 필요한 것을 빠뜨린다면 요약 지시문을 직접 쓰면 된다. 문서에서 instructions는 기본 지시문을 통째로 대체하며 길이는 16,384자까지다. 무엇을 반드시 남길지는 작업이 아는 일이라서, 사례라면 결정과 실패한 시도, 건드리면 안 되는 파일을 적게 된다.
          </p>
          <p className="leading-7">
            더 근본적인 문제는 되돌릴 수 없다는 점이다. Anthropic의 Managed Agents 글은 무엇을 남기고 버릴지 정하는 선택이 되돌릴 수 없어서 실패로 이어질 수 있다고 하고, 압축된 메시지는 따로 저장해 두었을 때만 되살릴 수 있다고 한다. 그러니 전체 기록은 창 밖에 남겨 두는 편이 안전하다.
          </p>
        </div>
        <CitationBlock type="paper" citeKey={1} source="Anthropic Engineering, Harness design for long-running application development" href="https://www.anthropic.com/engineering/harness-design-long-running-apps">
          <q>it doesn't give the agent a clean slate</q>
        </CitationBlock>
        <div className={PROSE}>
          <p className="leading-7">
            그 글(2026-12-24 확인)은 압축과 창을 비우는 재시작을 구분한다. 압축은 같은 에이전트가 요약을 안고 이어 가므로 연속성은 지키지만 깨끗한 시작은 주지 않는다. 한 모델은 한계가 가까워졌다고 느끼면 일을 서둘러 끝내려 했고, 압축만으로 부족해지자 창을 비우고 구조화한 인계 문서로 새 에이전트에 넘겼다.
          </p>
          <p className="leading-7">
            그 뒤 모델이 나아지자 그 행동이 사라져서 재시작을 하네스에서 빼고 자동 압축만으로 한 세션을 이어 갔다고 한다. 재시작이 늘 낫다거나 필요 없다는 결론은 아니다. 어느 쪽이 맞는지는 모델에 달려 있어서 다시 재어 봐야 한다는 뜻이다.
          </p>
          <p className="leading-7">
            인계 문서의 모양은 장시간 실행 글에 나온다. 구성은 처음에 모두 실패로 표시한 기능 목록, 한 일을 적는 진행 파일, 커밋 기록이며 새 세션은 이것을 읽고 시작한다(Effective harnesses for long-running agents, 2026-12-24 확인). 결정을 파일에 적는 습관은 압축의 빈틈과 재시작의 인계를 함께 메운다.
          </p>
          <p className="leading-7">
            이 습관은 <Link to="/cs/ai/agent-memory-lifecycle">메모리 수명 글</Link>과 뒤 장(메모리, 장시간 실행)으로 이어지고, 압축 구현은 <Link to="/cs/ai/claw-compaction">사례 글</Link>에서 코드로 볼 수 있다.
          </p>
        </div>
      </section>
    </>
  );
}
