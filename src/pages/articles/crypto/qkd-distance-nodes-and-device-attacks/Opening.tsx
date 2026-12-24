import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { QKD_DISTANCE_SHORT } from "./viz/distance.shorts";

const PROSE =
  "prose prose-neutral prose-code:before:content-none prose-code:after:content-none max-w-none dark:prose-invert";

/** 본문 대응: S(overview) → B(loss). 숫자는 ../qkd-distance-nodes-and-device-attacks.tsx 머리 주석의 공유 숫자. */
export default function Opening() {
  return (
    <>
      <section id="overview" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">1. 제안서의 최대 거리와 키 속도는 같은 조건의 숫자일까요</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            두 데이터센터가 300 km 떨어져 있고, 양자키분배(QKD) 장비 제안서를 받았다고 해 봅시다(설명용으로 구성한 가정 사례입니다). 사양표에는 최대 거리 수백 km와 초당 수 Mbit의 키 속도가 나란히 적혀 있습니다.
          </p>
          <p className="leading-7">
            이 두 숫자가 한 장비에서 같은 조건으로 나왔다고 읽으면 틀리기 쉽습니다. 거리가 늘수록 도착하는 빛이 지수로 줄어서, 거리와 키 속도는 서로를 깎는 한 쌍의 값이기 때문입니다.
          </p>
          <p className="leading-7">
            이 글은 셋을 묻습니다. 거리가 늘면 키 속도는 얼마나 깎이는가, 먼 거리를 잇기 위해 가운데 노드를 두면 그 노드가 무엇을 보게 되는가, 증명된 프로토콜이 실제 장치에서는 어떻게 뚫리는가입니다.
          </p>
          <p className="leading-7">
            읽기 전에 두 글이 필요합니다. 신호를 보내고 기록을 거르고 2비트로 줄이는 흐름은 <Link to="/cs/crypto/quantum-key-distribution">양자키분배</Link> 글에서, 양자 상태를 복제할 수 없다는 사실은 <Link to="/cs/quantum/entanglement-no-cloning-teleportation#clone">얽힘과 복제 불가 글</Link>에서 다룹니다.
          </p>
        </div>
        <ShortExplainer spec={QKD_DISTANCE_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그림의 흐름은 이렇습니다. 100 km와 200 km에서 도착 비율이 1%, 0.01%로 떨어지고, 중계 없는 링크에는 그 비율에서 나오는 속도 상한이 있으며, 그 상한을 넘는 방식도 1,000 km에서는 초당 0.01비트 수준입니다.
          </p>
          <p className="leading-7">
            그래서 먼 거리는 구간으로 나눠 잇는데, 이 선택이 보안 모형을 바꿉니다. 물리 법칙이 지켜 주던 구간 안과 달리 이음매의 노드는 사람과 건물이 지키는 영역이 됩니다.
          </p>
          <p className="leading-7">
            이 글은 장비 이름이나 특정 사업자의 제품 사양을 평가하지 않습니다. 확인한 논문 초록과 기관 문서가 말하는 범위 안에서, 사양표의 숫자를 읽는 법을 계산으로 보입니다.
          </p>
        </div>
        <ContentBoundary article="qkd-distance-nodes-and-device-attacks" />
      </section>

      <section id="loss" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">2. 광섬유는 1 km마다 0.2 dB를 잃고, 양자 신호는 중간에서 증폭할 수 없습니다</h2>
        <div className={PROSE}>
          <p className="leading-7">
            dB는 비율을 로그로 센 단위로, 10 dB가 10분의 1, 20 dB가 100분의 1입니다. 통신용 광섬유는 대표값으로 1 km마다 0.2 dB를 잃으므로 100 km면 20 dB, 곧 빛의 1%만 끝에 닿습니다. 이 글의 계산은 모두 이 값(가정)을 씁니다.
          </p>
          <p className="leading-7">
            아래 표는 송신 장비가 초당 10억 펄스를 보낸다는 가정으로 거리마다 도착하는 펄스를 센 것입니다. 거리가 100 km 늘 때마다 도착이 100분의 1씩 줄어드는 지수 감쇠가 눈에 보입니다.
          </p>
        </div>
        <div className="my-6 overflow-x-auto">
          <table className="w-full min-w-[34rem] border-collapse text-base">
            <thead>
              <tr className="border-b text-left">
                <th className="py-2 pr-3">거리</th>
                <th className="py-2 pr-3">손실(0.2 dB/km)</th>
                <th className="py-2 pr-3">도착 비율</th>
                <th className="py-2">초당 도착 펄스</th>
              </tr>
            </thead>
            <tbody className="align-top">
              <tr className="border-b"><td className="py-2 pr-3">50 km</td><td className="py-2 pr-3">10 dB</td><td className="py-2 pr-3">10%</td><td className="py-2">1억 개</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">100 km</td><td className="py-2 pr-3">20 dB</td><td className="py-2 pr-3">1%</td><td className="py-2">1,000만 개</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">200 km</td><td className="py-2 pr-3">40 dB</td><td className="py-2 pr-3">0.01%</td><td className="py-2">10만 개</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">300 km</td><td className="py-2 pr-3">60 dB</td><td className="py-2 pr-3">10⁻⁶</td><td className="py-2">1,000개</td></tr>
              <tr className="border-b"><td className="py-2 pr-3">500 km</td><td className="py-2 pr-3">100 dB</td><td className="py-2 pr-3">10⁻¹⁰</td><td className="py-2">0.1개(10초에 1개)</td></tr>
            </tbody>
          </table>
        </div>
        <div className={PROSE}>
          <p className="leading-7">
            고전 광통신은 이 문제를 중간 증폭기로 풉니다. 약해진 신호를 읽어서 다시 키우면 되기 때문입니다. 양자 신호는 이것이 안 됩니다. 값을 모르는 상태를 읽지 않고 똑같이 복제할 수 없고, 읽어 버리면 상태가 깨집니다.
          </p>
          <p className="leading-7">
            그래서 300 km의 직결 링크는 초당 10억 펄스를 보내도 약 1,000개가 도착합니다. 여기에 검출기가 일부를 놓치고 검출기 자체의 잡음이 신호에 섞이는 손실이 더해지므로, 먼 거리일수록 신호와 잡음의 비가 나빠져 오류율이 오릅니다.
          </p>
          <p className="leading-7">
            도착한 펄스가 모두 키가 되는 것도 아닙니다. 기저가 맞은 절반만 남고, 오류 정정과 프라이버시 증폭에서 더 줄어듭니다. 다음 절은 이 모든 손실을 가장 후하게 계산해도 넘지 못하는 상한이 얼마인지 묻습니다.
          </p>
        </div>
      </section>
    </>
  );
}
