import TermBreakdown from "@/components/articles/term-breakdown";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import DrainViz from "./viz/DrainViz";
import FlapViz from "./viz/FlapViz";
import HeadroomViz from "./viz/HeadroomViz";

export default function HealthAndDrain() {
  return (
    <section id="health-and-drain" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">무엇을 고장으로 볼까?</h2>
      <DrainViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          트래픽을 아무리 빨리 옮길 수 있어도 옮겨야 한다는 판단이 늦으면 소용없다. 그 판단의 근거를 얻는 절차가 건강 검사다. 그런데 무엇을 물어보느냐에 따라 같은 서버도 정상 또는
          고장으로 판정받는다.
        </p>

        <p className="leading-7">
          가장 얕게는 포트가 열렸는지만 본다. 프로세스가 살아 있으면 통과하니 데이터베이스 연결이 모두 끊긴 서버도 정상이라고 답한다. 실제 종속성까지 확인하면 어떨까? 이번엔 공용
          데이터베이스가 느려지면 모든 서버가 동시에 문제가 있다고 답한다.
        </p>

        <p className="leading-7">
          검사가 얕으면 고장 난 서버로 계속 트래픽이 간다. 너무 깊으면 공용 문제 하나로 모든 서버가 빠져 남는 용량이 없다. 그래서 실무에서는 각 서버가 책임질 수 있는 범위까지만
          검사하고 공용 종속성에 생긴 문제는 별도 신호로 다룬다.
        </p>
      </div>

      <TermBreakdown
        title="건강 신호를 고르는 세 가지 층"
        description="같은 서버도 무엇을 묻느냐에 따라 답이 갈리고 틀리는 방식도 다르다."
        items={[
          {
            term: "생존 확인",
            description: "포트가 열렸고 프로세스가 응답하는지만 본다.",
            example: "프로세스가 죽거나 멈추면 빠르게 알아챈다.",
            boundary: "내부에서 아무 일도 못 해도 통과하므로 이 검사만으로는 부족하다.",
          },
          {
            term: "처리 준비 확인",
            description: "서버가 지금 새 요청을 받아 처리할 수 있는지 스스로 판단해 답한다.",
            example: "초기화하는 중이거나 큐가 가득 찼을 때 스스로 빠질 수 있다.",
            boundary: "서버가 판단 기준을 정하다 보니 기준이 느슨하면 문제가 있는 서버도 계속 남는다.",
          },
          {
            term: "종속성 확인",
            description: "데이터베이스나 외부 서비스까지 실제로 연결되는지 확인한다.",
            example: "그 서버만 특정 종속성에 닿지 못할 때도 알아챈다.",
            boundary: "공용 종속성이 흔들리면 모든 서버가 한꺼번에 빠져 처리할 여력이 사라진다.",
          },
        ]}
      />

      <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
        <p className="leading-7">
          계획한 작업이라면 검사를 기다릴 이유가 없다. 서버를 내리기 전에 먼저 새 연결만 막고 기존 연결은 끝날 때까지 둔다. 이 절차를 빼기라고 한다. 고장을 검사로 감지할 때와 달리
          시점을 직접 정하므로 기존 연결을 끊지 않아도 된다.
        </p>

        <p className="leading-7">
          빼기를 하려면 분배기가 "새 연결은 주지 말고 기존 연결은 유지"라는 중간 상태를 표현할 수 있어야 한다. 남은 연결이 끝날 때까지 얼마나 기다릴지도 정해 둔다. 최대 대기 시간이
          지나면 남은 연결은 끊고 진행한다.
        </p>
      </div>

      <HeadroomViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-7">
          한 대를 뺄 때는 남은 서버가 그 몫을 받을 수 있어야 한다. 평소 사용률이 높으면 한 대를 빼자마자 나머지가 한계에 닿아 연쇄 장애가 생긴다. 용량에 여유가 있을 때만 빼기가
          안전한 이유다.
        </p>
      </div>

      <div className="mt-6">
        <ProgressiveDetail
          title="검사 주기와 실패 판정 횟수는 어떻게 정할까?"
          preview="검사 주기에 연속 실패 허용 횟수를 곱하면 대략적인 감지 시간이 나온다. 짧게 잡으면 빨리 알아채지만 일시적인 지연을 고장으로 오해한다."
        >
          <p className="leading-7">
            2초마다 검사해서 3회 연속 실패하면 장애로 판정한다고 하자. 각 응답을 곧바로 받는다고 가정하면 첫 검사까지 최대 2초, 다음 두 번까지 4초가 걸린다. 합쳐서 최대 6초다. 이 6초 동안 그 서버로 가는 요청은 계속 실패한다. 감지 시간보다 장애 시간이 짧을 수 없는 셈이다.
          </p>
          <p className="leading-7">
            주기를 200밀리초로 줄이고 1회 실패만으로 판정하면 순간적인 지연이나 검사 패킷 유실에도 멀쩡한 서버가 빠진다. 빠진 서버의 몫을 떠안은 나머지 서버도 느려져 다시 빠지는
            흔들림이 생긴다.
          </p>
          <p className="leading-7">
            실무에서는 서버를 뺄 때와 되돌릴 때 조건을 달리 둔다. 비교적 빨리 빼되 더 오래 관찰한 뒤 되돌린다. 흔들림을 줄이는 가장 단순한 방법이다.
          </p>
        </ProgressiveDetail>
      </div>

      <FlapViz />
    </section>
  );
}
