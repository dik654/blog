import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  BLACKBOX_SHORT,
  INSIDE_SHORT,
  OVERVIEW_SHORT,
  SMALL_CASE_SHORT,
  WHY_SHORT,
} from "./viz/sections.shorts";

export default function Overview() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 짧은 답이 먼저 끝나면 다음 요청을 들여야 한다
        </h2>
        <ShortExplainer spec={OVERVIEW_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            두 사람이 문장을 만들어 달라고 요청했다고 하자. 한 사람의 답은 짧고 다른 사람의 답은 긴데, 둘 다 끝날 때까지 새 요청을 받지 않으면 짧은 답이 끝난 자리도 오래 비어 있게 된다. 온라인 서비스라면 이 빈 시간을 줄이면서도 먼저 시작한 답은 끊지 않고 이어 가야 한다.
          </p>
          <p>
            그래서 길이가 서로 다른 세 요청을 계산할 때마다 다시 조합해 보려 한다. 무엇을 기다리게 하고 무엇을 메모리에 남기는지 알고 나면, 처리량을 높인 설정이 왜 첫 응답은 늦출 수도 있는지가 보인다.
          </p>
        </div>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 받고, 고르고, 계산하고, 돌려준다
        </h2>
        <ShortExplainer spec={BLACKBOX_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            바깥에서는 문장이 들어가고 생성한 문장 조각이 차례로 나오는 모습만 보인다. 안으로 들어가면 요청 기록을 보관하는 자리, 이번 계산에 넣을 양을 고르는 자리, 실제로 계산하는 자리가 이어지는데, 계산 결과가 돌아오면 끝난 요청은 빼고 남은 요청의 진행 상태를 갱신한다.
          </p>
          <p>
            그렇다고 새 요청을 매번 전부 실행할 수 있는 것은 아니다. 이번에 계산할 양과 함께 진행할 요청 수, 다음 계산에 남길 기록 공간에 저마다 상한이 걸려 있기 때문이다. 먼저 이 세 상한 안에서 움직이는 작은 사례를 하나 만들어 보자.
          </p>
        </div>
        <ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2">
          <li className="border-l border-border pl-4">
            <span className="block text-sm text-muted-foreground">1</span>
            <span>입력 문장과 요청 식별자를 받는다</span>
          </li>
          <li className="border-l border-border pl-4">
            <span className="block text-sm text-muted-foreground">2</span>
            <span>이번에 처리할 요청과 양을 고른다</span>
          </li>
          <li className="border-l border-border pl-4">
            <span className="block text-sm text-muted-foreground">3</span>
            <span>계산하고 요청별 기록을 갱신한다</span>
          </li>
          <li className="border-l border-border pl-4">
            <span className="block text-sm text-muted-foreground">4</span>
            <span>출력을 보내고 완료한 요청을 뺀다</span>
          </li>
        </ol>
      </section>
      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 한 번에 4조각, 요청은 많아야 2개
        </h2>
        <ShortExplainer spec={SMALL_CASE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            A의 입력은 6조각이고 원하는 출력은 3조각이다. B는 입력 2조각에 출력 2조각이며, 나중에 오는 C는 입력 3조각에 출력 1조각이다. 여기서 조각은 모델이 처리하는 정수 단위로만 생각하면 되고, 실제 문장의 글자 수와 같다고 가정하지 않는다. (가정)
          </p>
          <p>
            한 번의 계산이 처리하는 조각은 많아야 4개, 함께 진행하는 요청은 많아야 2개다. 기록을 둘 메모리는 넉넉하다고 두고, 입력 재사용과 후보를 미리 여럿 만드는 기능은 끈다. A와 B는 처음부터 기다리고 있고 C는 세 번째 계산이 끝난 뒤에 도착한다고 정하자. (가정)
          </p>
          <p>
            처음에는 A의 입력 4조각만 읽는다. 그다음 계산에서 A의 남은 2조각과 B의 2조각을 함께 읽는데, 입력을 다 읽은 요청은 그때 첫 출력 조각을 고를 수 있다. 입력을 4조각 처리했다고 출력도 4조각이 생기지는 않는다. (가정)
          </p>
        </div>
      </section>
      <section id="inside-engine" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          4. 요청마다 다른 읽은 위치와 기록
        </h2>
        <ShortExplainer spec={INSIDE_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            A를 4조각 읽고 나면 읽은 위치는 4이고 입력이 아직 2조각 남는다. 다음 계산에서 처음부터 다시 읽지 않으려면 이미 처리한 부분의 중간 결과를 저장해 두어야 한다. B의 입력과 진행 기록은 이것과 따로 관리한다.
          </p>
          <p>
            선택 담당자는 남은 계산 양에서 이번 몫을 덜어 내고 필요한 저장 공간을 확보한다. 계산 담당자가 실제 결과를 돌려주면 요청 식별자로 짝을 맞춰 출력과 진행 위치를 갱신하며, 끝난 요청이 쓰던 작업 자리는 새 요청에게 넘길 수 있다.
          </p>
          <p>
            저장한 기록 가운데 일부는 이후 입력에서 다시 쓰도록 남겨 두기도 한다. 그러니 요청이 끝났다고 해서 메모리가 모두 즉시 지워졌다는 뜻은 아니다.
          </p>
        </div>
      </section>
      <section id="why-engine" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          5. 계산량과 저장 공간은 왜 따로 막을까
        </h2>
        <ShortExplainer spec={WHY_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            두 번째 계산에는 A와 B의 입력이 2조각씩 들어가 합이 4조각이다. 요청 수로는 2개에 그치지만, 한 요청의 긴 입력을 통째로 넣었다면 계산 양은 훨씬 커졌을 것이다. 그러니 요청 수만 제한해서는 한 번의 계산 시간을 묶어 둘 수 없다.
          </p>
          <p>
            거꾸로 계산에 여유가 있어도 요청마다 생기는 중간 결과를 둘 곳이 없으면 더 나아가지 못한다. 기록을 비우고 나중에 다시 계산하거나 일부 요청을 기다리게 해야 하니, 계산량과 저장량은 한쪽이 다른 쪽을 대신할 수 없는 조건인 셈이다.
          </p>
          <p>
            긴 입력 하나를 나눠 읽으면 이미 답을 쓰고 있던 요청이 그 사이에 진행할 기회를 얻는다. 다만 지나치게 잘게 나누면 실행을 준비하는 비용이 커질 수 있다. 이제 이 역할과 처리 단계에 이름을 붙여 보자.
          </p>
        </div>
      </section>
    </div>
  );
}
