import { Link } from "react-router-dom";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 3(measure) → 4(nosignal). 숫자는 ../entanglement-no-cloning-teleportation.tsx 머리 주석의 공유 숫자. */
export default function Measure() {
  return (
    <>
      <section id="measure" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 벨 상태의 한쪽만 재면 다른 쪽이 정해지고, 다른 방향으로 재도 상관이 남습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            벨 상태 (00 + 11)÷√2에서 첫 큐비트만 재면 0과 1이 반반으로 나옵니다. 0이 나왔다면 표에서 칸 00만 남고 진폭이 1로 다시 맞춰지므로 둘째 큐비트는 반드시 0이고, 1이 나왔다면 둘째는 반드시 1입니다.
          </p>
          <p className="leading-7">
            여기까지만 보면 두 큐비트가 처음부터 같은 값을 정해 두고 있었다는 설명으로 충분해 보입니다. 같은 면이 나오게 맞춰 봉투 두 개에 넣은 동전 한 쌍도 한쪽을 열면 다른 쪽이 정해집니다. 그래서 상관이 있다는 것만으로는 얽힘이라 할 수 없습니다.
          </p>
          <p className="leading-7">
            차이는 다른 방향으로 쟀을 때 드러납니다. 두 큐비트에 각각 H 게이트를 걸고 재면 어떨까요. 계산하면 (00 + 11)÷√2는 H를 둘 다 걸어도 같은 (00 + 11)÷√2로 돌아오므로, 이 방향으로 재도 두 결과는 항상 같습니다.
          </p>
          <p className="leading-7">
            봉투 쪽은 사정이 다릅니다. 봉투에 적힌 것이 &ldquo;둘 다 0 또는 둘 다 1&rdquo;이라는 값 하나뿐이라면, 다른 방향으로 재는 순간 각 결과가 독립적으로 무작위가 되어 두 결과가 같을 확률은 50%입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[30rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">재는 방향(둘 다)</th>
                <th className="py-2 pr-3">벨 상태에서 결과가 같을 확률</th>
                <th className="py-2">값 하나를 적어 둔 봉투 모형</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">0과 1 방향</td><td className="py-2 pr-3">100%</td><td className="py-2">100%</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">H를 건 뒤 재기</td><td className="py-2 pr-3">100%</td><td className="py-2">50%</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            이 표가 단순한 봉투 모형을 걸러냅니다. 다만 값을 더 많이 숨겨 두는 모든 모형까지 한 번에 배제하려면 방향을 여러 개 섞어 상관을 한 수로 요약하는 검사가 필요하고, 그것이 CHSH 검사입니다. 이 글은 그 검사를 계산하지 않고, 얽힘 기반 키 분배 글에서 쓸 때 다룹니다.
          </p>
        </div>
      </section>

      <section id="nosignal" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">7. 얽힘으로는 신호를 보낼 수 없습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            한쪽을 재면 다른 쪽이 정해진다면 멀리 떨어진 두 사람이 이것으로 즉시 소식을 주고받을 수 있지 않을까요. 벨 쌍의 한쪽을 가진 앨리스가 무엇을 하든 다른 쪽을 가진 밥이 자기 큐비트만 보고 얻는 통계를 따져 봅니다.
          </p>
          <p className="leading-7">
            앨리스가 0과 1 방향으로 재면 0과 1이 반반으로 나오고, 그때마다 밥의 큐비트는 같은 값으로 정해지니 밥이 0을 볼 확률은 ½입니다. H를 걸고 재면 밥의 큐비트는 두 상태 중 하나가 반반으로 되어 밥이 0과 1 방향으로 재도 역시 ½입니다. 아예 재지 않아도 칸 00의 진폭 제곱이 ½이므로 ½입니다.
          </p>
          <p className="leading-7">
            세 경우 모두 밥이 보는 것은 같은 50대 50이어서 앨리스의 선택이 전혀 드러나지 않습니다. 같은 벨 쌍을 1,000번 만들어 밥이 재면 0이 500번 안팎(오차 16번 정도) 나오고, 앨리스가 무엇을 했든 다르지 않습니다.
          </p>
          <p className="leading-7">
            상관은 두 사람의 기록을 나란히 놓을 때만 보입니다. 앨리스가 자기 결과 1,000개를 고전 통신으로 밥에게 보내 맞대어 봐야 줄이 맞는 것이 확인되므로, 빛보다 빠른 전달이 아니고 얽힘을 쓰는 모든 프로토콜에 고전 채널이 반드시 붙습니다. <Link to="/cs/crypto/quantum-key-distribution">양자 키 분배</Link>도 같습니다.
          </p>
        </div>
      </section>
    </>
  );
}
