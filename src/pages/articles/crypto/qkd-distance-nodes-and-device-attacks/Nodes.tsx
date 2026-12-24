import { Link } from "react-router-dom";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { QKD_TRUSTED_NODE_SHORT } from "./viz/nodes.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: 5(trusted) → 6(satellite-repeater). 숫자는 ../qkd-distance-nodes-and-device-attacks.tsx 머리 주석의 공유 숫자. */
export default function Nodes() {
  return (
    <>
      <section id="trusted" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 신뢰 노드는 거리를 늘리는 대신 키를 평문으로 봅니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            가장 널리 쓰이는 방법은 선로를 수십 km 구간으로 나누고 구간마다 QKD 장비 한 쌍을 두는 것입니다. 구간 안에서는 앞 절의 손실이 작아 키 속도가 쓸 만하고, 구간 사이는 가운데 노드가 이어 줍니다. 그림으로 먼저 보면 이음매에서 무슨 일이 벌어지는지 드러납니다.
          </p>
        </div>
        <ShortExplainer spec={QKD_TRUSTED_NODE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            A와 중간 노드는 구간 키 K1을, 중간 노드와 B는 K2를 만듭니다. A는 종단 키 K를 K1로 가려 보내고, 노드는 K1로 열어 K를 꺼낸 뒤 K2로 다시 가려 B에 보냅니다. 노드가 하는 일이 열고 다시 닫는 것이라 열린 순간에는 K를 평문으로 압니다.
          </p>
          <p className="leading-7">
            8비트 예로 손으로 따라가 봅시다(설명용 가정). K = 10110010, K1 = 01101100, K2 = 11010110이라 하면, A가 보내는 것은 K ⊕ K1 = 11011110입니다. 노드는 여기에 K1을 다시 XOR해 K = 10110010을 얻고, K ⊕ K2 = 01100100을 B에 보냅니다.
          </p>
          <p className="leading-7">
            B는 01100100 ⊕ K2 = 10110010으로 같은 K를 얻습니다. 선로를 엿보는 사람에게는 가려진 값만 보이지만, 가운데 노드에는 K가 그대로 있습니다. 노드를 거치는 횟수만큼 K를 보는 장비가 늘어납니다.
          </p>
          <p className="leading-7">
            그래서 신뢰 노드가 낀 망의 보안은 물리 법칙이 아니라 모든 노드의 물리적·운영 보안에 달려 있습니다. 노드가 들어 있는 장비실의 출입, 장비 교체, 내부자 통제가 곧 종단 보안의 일부입니다. 기존 <Link to="/cs/crypto/quantum-key-distribution#limits">양자키분배 글의 마지막 절</Link>이 중계소 신뢰를 따로 다룬 이유입니다.
          </p>
          <p className="leading-7">
            신뢰 노드와 기존 글에서 본 측정 장치 독립(MDI) 방식의 가운데 측정소가 다른 것도 짚어 둡니다. MDI의 측정소는 키를 전혀 알지 못하고 간섭 결과만 알립니다. 신뢰 노드는 키를 알아야 다음 구간으로 넘길 수 있습니다.
          </p>
        </div>
      </section>

      <section id="satellite-repeater" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">6. 위성은 손실의 모양을 바꾸고, 양자 중계기는 아직 실용 속도가 없습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            위성은 손실이 거리에 지수가 아니라 대략 제곱으로 늘도록 바꿉니다. 대기가 없는 곳에서 빛줄기는 퍼지는 만큼만 약해지기 때문입니다. 2017년 저궤도 위성과 지상 사이의 한 실험은 최대 1,200 km에서 초당 1 kHz가 넘는 비밀 키 속도를 보고했고, 같은 길이의 광섬유(0.2 dB/km)보다 최대 20자릿수 효율적이라고 적습니다(논문 초록, 저자 평가).
          </p>
          <p className="leading-7">
            이 20자릿수를 손으로 확인해 봅시다. 1,200 km 광섬유는 240 dB로 통과율이 10⁻²⁴입니다. 여기에 최대 10²⁰배를 곱하면 10⁻⁴ 수준이니, 앞 절 표의 200 km 광섬유와 비슷한 손실을 1,200 km에서 얻은 셈입니다.
          </p>
          <p className="leading-7">
            2025년에는 한 연구팀이 탑재체 약 23 kg의 초소형 위성과 약 100 kg의 이동식 지상국으로 실시간 키 생성을 보였습니다. 초록은 위성이 한 번 통과하는 동안 여러 지상국과 최대 59만 비트를 나눴다고 적습니다. 키 속도가 아니라 한 번 통과에 얻는 총량입니다.
          </p>
          <p className="leading-7">
            그러나 위성이 두 지상국과 따로 키를 만들어 이어 주는 구조라면 위성이 두 키를 모두 아는 신뢰 노드입니다. 위성이 해 주는 일은 구간 하나를 지수 감쇠 없이 길게 이어 주는 것이지, 노드의 신뢰 문제를 없애는 것이 아닙니다. 그리고 위성은 지상국 위를 지나는 동안에만 연결됩니다.
          </p>
          <p className="leading-7">
            신뢰 노드를 없애려는 시도가 양자 중계기입니다. 구간마다 얽힌 쌍을 만들어 양자 메모리에 보관하고, 이웃한 두 구간의 얽힘을 측정으로 이어 붙이는 얽힘 교환을 하면 끝과 끝이 얽히게 됩니다. 노드는 얽힘을 이을 뿐 키 값을 알지 못합니다. 얽힘과 복제 불가의 바탕은 <Link to="/cs/quantum/entanglement-no-cloning-teleportation#teleport">텔레포테이션 절</Link>에 있습니다.
          </p>
          <p className="leading-7">
            현재 상태는 시연 수준입니다. 한 연구팀은 2026-01에 두 노드 사이의 메모리 간 얽힘과 이를 이용한 장치 독립 QKD 100 km 초과를 발표했습니다(연구팀 보도자료, 2026-02-11 확인). 보도자료에는 키 속도와 오류율이 없어서 이 글은 실용 속도의 증거로 쓰지 않습니다.
          </p>
          <p className="leading-7">
            중계기가 실용이 되려면 메모리 수명이 구간을 잇는 시간보다 길어야 하고 얽힘 교환 자체가 오류 없이 되어야 합니다. 본질적으로 구간마다 작은 오류 정정 양자 장치가 필요하다는 뜻이라, 노드 문제를 푸는 길은 있지만 지금 살 수 있는 제품의 얘기는 아닙니다.
          </p>
        </div>
      </section>
    </>
  );
}
