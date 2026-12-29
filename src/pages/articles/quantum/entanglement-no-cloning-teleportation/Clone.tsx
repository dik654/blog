import ShortExplainer from "@/components/viz/ShortExplainer";
import { NO_CLONING_SHORT } from "./viz/clone.shorts";

const PROSE =
  "prose prose-neutral [overflow-wrap:anywhere] prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(clone). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Clone() {
  return (
    <section id="clone" data-teach-level="5" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">8. 모르는 상태를 그대로 복사해 증폭하거나 다수결에 쓸 수 없다</h2>
      <ShortExplainer spec={NO_CLONING_SHORT} />

      <div className={PROSE}>
        <p className="leading-7">
          1절의 중계기로 돌아가 보자. 큐비트 하나를 읽지 않고 똑같은 상태를 하나 더 만드는 장치를 생각해 보자. 둘째 큐비트를 0으로 준비하고 CNOT을 걸면 첫째가 0일 때 00, 1일 때 11이 나온다. 이 두 입력에 한해서는 원하는 장치가 이미 있다.
        </p>
        <p className="leading-7">
          이번에는 (0 + 1)÷√2를 넣는다. 양자 연산에는 각 항에 같은 규칙을 적용한 뒤 결과를 더할 수 있는 성질이 있다. 이를 선형성이라고 한다. 0에 해당하는 항은 00으로, 1에 해당하는 항은 11로 바뀌므로 결과는 (00 + 11)÷√2다.
        </p>
      </div>

      <div className={PROSE}>
        <p className="leading-7">
          원하는 복사본은 (0.71, 0.71) 두 개를 따로 놓은 상태다. 반올림 전의 진폭을 곱하면 네 칸이 모두 0.5다. 이 상태와 실제 출력이 얼마나 겹치는지 계산하면 약 0.71×0.5 + 0.71×0.5 = 0.71이다. 원하는 상태인지 검사해 맞을 확률은 겹침의 절댓값을 제곱한 0.5다. 실제로 얻은 상태는 얽혀 있다.
        </p>
        <p className="leading-7">
          다른 장치를 설계해도 임의의 두 입력을 모두 완벽하게 복사할 수는 없다. 양자 연산은 두 입력이 겹치는 정도를 보존하는데, 각각 두 벌로 복사하면 겹침의 크기는 원래 값의 제곱이 된다. 두 값이 같으려면 겹침의 크기가 0이거나 1이어야 한다. 두 상태가 서로 직각이거나 같은 상태일 때만 맞는 조건이다.
        </p>
        <p className="leading-7">
          준비법을 알면 같은 상태를 다시 만들 수 있다. 입력이 0 또는 1처럼 서로 직각인 상태 중 하나라고 알아도 복사할 수 있다. 측정한 뒤 얻은 고전 정보도 복사할 수 있다. 모르는 상태도 근사적으로는 복제할 수 있다. 임의의 큐비트 하나에서 품질이 같은 두 벌을 만드는 경우 한 벌의 충실도는 5/6이 최선이라는 보고가 있다. 이 수치는 2차 자료로만 확인했다.
        </p>
      </div>
      <div className="my-6 min-w-0 [overflow-wrap:anywhere]">
        <table className="w-full table-fixed border-collapse text-[13px] leading-5 sm:table-auto sm:text-base">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-1.5 sm:pr-3">고전 방식</th>
              <th className="py-2 pr-1.5 sm:pr-3">큐비트에서 생기는 문제</th>
              <th className="py-2">가능한 방법</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">신호를 복사해 두고 원본을 보내는 도청</td><td className="py-2 pr-1.5 sm:pr-3">모르는 상태를 완벽히 복사할 수 없다</td><td className="py-2">상태를 건드린 흔적을 확인한다(키 분배)</td></tr>
            <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">중간에서 읽고 증폭해 다시 보내기</td><td className="py-2 pr-1.5 sm:pr-3">읽으면 상태가 바뀔 수 있다</td><td className="py-2">얽힘을 이어 상태를 옮긴다(텔레포테이션)</td></tr>
            <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">세 벌로 복사해 다수결로 오류 고치기</td><td className="py-2 pr-1.5 sm:pr-3">모르는 상태를 세 벌로 복사할 수 없다</td><td className="py-2">세 큐비트를 얽어 상태 하나를 담는다</td></tr>
            <tr className="border-b"><td className="py-2 pr-1.5 sm:pr-3">백업·스냅숏·재시도</td><td className="py-2 pr-1.5 sm:pr-3">임의의 중간 상태를 복사해 둘 수 없다</td><td className="py-2">계산이 깨지면 준비부터 다시 한다</td></tr>
          </tbody>
        </table>
      </div>
      <div className={PROSE}>
        <p className="leading-7">
          세 번째 줄에서 상태 (α|0⟩ + β|1⟩)를 α|000⟩ + β|111⟩로 바꾸면 세 큐비트가 함께 한 상태를 담는다. 각각의 값을 재지 않고 이웃한 값끼리 같은지만 확인할 수 있어 비트가 뒤집힌 오류를 고칠 수 있다. 자세한 구조는 오류 정정 편에서 다룬다.
        </p>
        <p className="leading-7">
          네 번째 줄은 계산 비용에도 영향을 준다. 중간에 계산이 깨졌을 때 되돌아갈 사본이 없다면 처음부터 다시 실행해야 한다. 자원을 추정할 때 예상 실행 횟수까지 따지는 이유다.
        </p>
      </div>
    </section>
  );
}
