import ShortExplainer from "@/components/viz/ShortExplainer";
import { NO_CLONING_SHORT } from "./viz/clone.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(clone). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Clone() {
  return (
    <section id="clone" data-teach-level="5" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">8. 모르는 상태는 복제할 수 없고, 그 귀결이 증폭기와 다수결을 막습니다</h2>
      <div className={PROSE}>
        <p className="leading-7">
          1절의 질문으로 돌아갑니다. 큐비트 하나를 읽지 않고 같은 상태의 큐비트를 하나 더 만드는 장치가 있다고 가정합니다. 0을 넣으면 00이, 1을 넣으면 11이 나오는 규칙은 앞 절의 CNOT과 같으므로 이런 규칙의 장치는 실제로 만들 수 있습니다.
        </p>
        <p className="leading-7">
          문제는 중첩을 넣을 때입니다. 양자 연산은 진폭마다 따로 규칙을 적용하는 선형 연산이어서, 0과 1의 중첩을 넣으면 0 몫은 00으로, 1 몫은 11로 바뀌어 (00 + 11)÷√2가 나옵니다.
        </p>
      </div>
      <ShortExplainer spec={NO_CLONING_SHORT} />
      <div className={PROSE}>
        <p className="leading-7">
          원하던 것은 입력의 복사본 두 개입니다. (0.71, 0.71) 두 개를 나란히 놓으면 네 칸이 모두 0.5가 됩니다. 장치의 출력과 겹침을 구하면 0.71×0.5 + 0.71×0.5 = 0.71이고, 이를 제곱한 0.5가 두 상태가 일치할 확률입니다. 복사기는 복사 대신 얽힘을 만들었습니다.
        </p>
        <p className="leading-7">
          이 결론은 장치를 어떻게 설계해도 바뀌지 않습니다. 모든 입력을 복사하는 연산이 있다면 서로 다른 두 입력의 겹침이 자기 제곱과 같아야 하는데, 이는 겹침이 0이거나 1일 때, 곧 서로 직각이거나 같은 상태일 때만 성립합니다. 임의의 상태 사이에는 이 조건이 맞지 않습니다.
        </p>
        <p className="leading-7">
          그래서 아는 상태는 얼마든지 다시 만들 수 있지만 모르는 상태는 복사할 수 없습니다. 준비 절차를 반복하면 같은 상태가 하나 더 생기고, 0 또는 1처럼 서로 직각임을 아는 상태 집합은 복사됩니다. 측정 결과 같은 고전 정보도 당연히 복사됩니다. 완벽하지 않은 근사 복제는 가능하며 한 복사본의 충실도 5/6이 최선이라는 보고가 있습니다(2차 자료로만 확인).
        </p>
      </div>
      <div className="my-6 overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-base">
          <thead>
            <tr className="border-b text-left">
              <th className="py-2 pr-3">고전에서 하던 일</th>
              <th className="py-2 pr-3">양자에서 막히는 이유</th>
              <th className="py-2">대신 쓰는 것</th>
            </tr>
          </thead>
          <tbody className="align-top">
            <tr className="border-b"><td className="py-2 pr-3">신호를 복사해 두고 원본을 보내는 도청</td><td className="py-2 pr-3">복사본을 만들 수 없다</td><td className="py-2">건드리면 흔적이 남음(키 분배)</td></tr>
            <tr className="border-b"><td className="py-2 pr-3">중간 중계기가 읽고 증폭해 재전송</td><td className="py-2 pr-3">읽으면 상태가 바뀌고 복사도 안 됨</td><td className="py-2">얽힘을 옮기는 중계(텔레포테이션)</td></tr>
            <tr className="border-b"><td className="py-2 pr-3">세 번 복사해 다수결로 오류 정정</td><td className="py-2 pr-3">상태를 세 벌로 복사할 수 없다</td><td className="py-2">값 하나를 세 큐비트에 얽어 퍼뜨림</td></tr>
            <tr className="border-b"><td className="py-2 pr-3">백업·스냅숏·재시도</td><td className="py-2 pr-3">중간 상태를 복사해 둘 수 없다</td><td className="py-2">깨지면 준비부터 다시 계산</td></tr>
          </tbody>
        </table>
      </div>
      <div className={PROSE}>
        <p className="leading-7">
          세 번째 줄은 오해하기 쉽습니다. 상태 (α|0⟩ + β|1⟩)를 α|000⟩ + β|111⟩로 퍼뜨리는 것은 세 벌 복사가 아니고 얽힘입니다. 각 큐비트를 재지 않고 이웃끼리 같은지만 확인하는 방식이어서 오류 정정이 가능하며, 자세한 구조는 오류 정정을 다루는 글(대기)이 맡습니다.
        </p>
        <p className="leading-7">
          네 번째 줄은 계산 비용에도 닿습니다. 양자 계산이 중간에 깨지면 되돌릴 사본이 없어 처음부터 다시 돌아야 하므로, 자원 추정서에 기대 실행 횟수가 들어갑니다.
        </p>
      </div>
    </section>
  );
}
