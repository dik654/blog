import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  VS_CASE,
  VS_CAP,
  VS_CONTRACT,
  VS_OVERVIEW,
  VS_RECORD,
} from "./viz/section-flows.shorts";

export default function Overview() {
  return (
    <div className="space-y-16">
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1. 긴 입력이 와도 쓰던 답은 이어 가야 한다
        </h2>
        <ShortExplainer spec={VS_OVERVIEW} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            두 사람이 이미 답을 받고 있는데 긴 문서 하나가 새로 도착했다고 하자. 이 문서를 끝까지 읽느라 진행하던 답을 오래 멈추면 화면에서는 응답이 끊긴 것처럼 보이고, 거꾸로 기존 답만 계속 처리하면 새 문서는 시작조차 못 한다.
          </p>
          <p>
            그래서 매번 처리할 양을 나눠 세 요청을 함께 진행한다. 누가 먼저이고 얼마나 줄지, 기록할 공간이 모자라면 누구를 잠시 뺄지, 실제 결과를 다음 선택에 어떻게 반영할지까지를 한 사례로 이어서 따라가 보자.
          </p>
        </div>
      </section>
      <section id="black-box" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2. 진행 상태와 예산에서 이번 계산 목록까지
        </h2>
        <ShortExplainer spec={VS_CONTRACT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            입력으로는 각 요청의 현재 위치와 목표 위치, 기다리는 순서, 그리고 이번에 쓸 수 있는 계산 양과 저장 공간이 들어온다. 나가는 쪽은 요청별 이번 처리량과 저장 위치인데, 계산 결과가 돌아오면 끝난 요청을 빼고 위치를 고친 뒤 다시 고른다.
          </p>
          <p>
            이번에 처리하겠다고 정한 계획과 실제로 끝난 결과는 따로 본다. 실행 도중에 취소되거나 공간을 얻지 못했다면 다음 계획이 그 상태를 반영해야 하는데, 그러지 않으면 같은 일을 두 번 세거나 끝난 요청을 계속 붙들게 된다.
          </p>
        </div>
        <ol className="my-8 grid list-none gap-4 p-0 sm:grid-cols-2">
          <li className="border-l border-border pl-4">
            <span className="block text-sm text-muted-foreground">1</span>
            <span>각 요청의 남은 계산량을 읽는다</span>
          </li>
          <li className="border-l border-border pl-4">
            <span className="block text-sm text-muted-foreground">2</span>
            <span>이번 예산과 공간 안에서 배정한다</span>
          </li>
          <li className="border-l border-border pl-4">
            <span className="block text-sm text-muted-foreground">3</span>
            <span>계산 결과를 요청에 연결한다</span>
          </li>
          <li className="border-l border-border pl-4">
            <span className="block text-sm text-muted-foreground">4</span>
            <span>완료·중단·진행 위치를 갱신한다</span>
          </li>
        </ol>
      </section>
      <section id="small-case" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          3. 둘에게 1개씩 주면 새 입력 몫은 3개
        </h2>
        <ShortExplainer spec={VS_CASE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            진행 중인 R1과 R2는 각각 다음 문장 조각을 1개씩 처리하면 된다. R1의 목표 위치는 9, 이미 계산한 위치는 8이고 R2도 차이가 1이다. 새 요청 P는 입력 12조각을 아직 하나도 읽지 않았다. 여기서 조각은 모델이 처리하는 단위라서 글자 수와는 다르다. (가정)
          </p>
          <p>
            한 번에 처리하는 전체 상한은 5조각, 요청은 최대 3개, 긴 입력 하나의 처리 상한은 4조각으로 둔다. 저장 공간은 넉넉하고, 후보를 미리 생성하는 기능과 비동기 겹침은 꺼 둔다. P의 입력을 읽는 네 번의 계산 동안 R1·R2는 계속 진행한다고 하자. (가정)
          </p>
          <p>
            R1에 1개, R2에 1개를 주면 5−1−1=3개가 남는다. P의 상한은 4개지만 이번에 넣는 것은 3개뿐이다. P의 읽은 위치가 0에서 3으로 바뀌었다고 확인하려면 실제 계산이 끝나야 한다. (가정)
          </p>
        </div>
      </section>
      <section
        id="inside-scheduler"
        data-teach-level="1"
        className="scroll-mt-20"
      >
        <h2 className="mb-6 text-2xl font-bold">
          4. 순서, 배정량, 저장 위치를 한 장부에
        </h2>
        <ShortExplainer spec={VS_RECORD} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            고를 때는 이미 진행하던 요청부터 살핀다. 요청마다 목표 위치에서 계산한 위치를 빼 필요한 양을 구한 다음 예산과 공간 조건에 맞춰 줄이는데, 뒤에서 어떤 요청을 빼게 되면 이미 예약해 둔 양도 되돌려야 한다.
          </p>
          <p>
            새 요청에게 가는 것은 남은 예산과 빈 요청 자리뿐이다. P의 입력 12개를 모두 넣었다고 적어 놓고 실제로는 3개만 처리하면 다음 계획이 9개를 건너뛴다. 계획량, 실제 진행, 확정된 출력을 같은 요청 식별자로 이어 두는 까닭이다.
          </p>
        </div>
      </section>
      <section id="why-scheduler" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          5. 순서만 정하면 긴 작업의 독점이 남는 이유
        </h2>
        <ShortExplainer spec={VS_CAP} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            먼저 도착한 요청부터 고른다고 해도 긴 입력에 예산을 전부 내주면 이미 답을 받는 사용자가 기다린다. 긴 입력을 4개로 막아도 두 기존 요청을 먼저 배정하면 남는 양은 3개다. 순서, 요청별 상한, 전체 상한을 함께 봐야 하는 셈이다.
          </p>
          <p>
            처리할 수 있는 순서는 저장 공간 때문에도 달라진다. 앞 요청은 공간이 모자라고 뒤의 작은 요청은 들어갈 수 있다면, 순서를 지키느라 멈출지 건너뛸지를 정책으로 정해야 한다. 다만 건너뛰기가 반복되면 큰 요청이 끝내 시작하지 못할 수도 있다.
          </p>
        </div>
      </section>
    </div>
  );
}
