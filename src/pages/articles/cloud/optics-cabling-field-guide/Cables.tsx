import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { LADDER_SHORT } from "./viz/ladder.shorts";
import { SPLIT_SHORT } from "./viz/split.shorts";
import { PROSE, RefTable } from "./parts";

/** 본문 대응: 5(copper-ladder, 그림 C와 길이 계산) → 5(breakout, 그림 D와 포트 수). 숫자: 경로 4.2m → 5m, 링크당 3W 대 24W, 32링크 96W 대 768W, 40 ÷ 4 = 10, 64 → 128. */
export default function Cables() {
  return (
    <>
      <section id="copper-ladder" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">4. DAC로 될까, AOC까지 가야 할까</h2>
        <div className={PROSE}>
          <p className="text-lg leading-8">
            선이 길수록 싸고 단순한 쪽에서 비싸고 복잡한 쪽으로 옮겨 갑니다. 같은 랙은 구리 DAC, 몇 m 넘어가면 신호를 되살리는 구리나 광 케이블, 그 위는 모듈과 광섬유를 따로 사는 식이라, 선 길이를 정확히 재는 일이 곧 선 종류를 고르는 일입니다.
          </p>
          <p className="leading-7">
            Cisco의 400G 케이블 표에서 수동 구리(DAC)는 0.5m에서 3m까지이고 한쪽 끝의 최대 전력이 1.5W였으며, AOC는 1m에서 30m까지 길이가 열 종류 있고 한쪽 끝 최대 전력이 12W였습니다. 구리가 이렇게 짧은 것은 속도가 오를수록 구리에서 신호가 빨리 약해지기 때문으로 알려져 있고, 판매 목록에서도 25G와 100G는 5m까지, 400G와 800G는 3m까지로 줄었습니다.
          </p>
        </div>
        <ShortExplainer spec={LADDER_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            그 사이를 메우는 것이 AEC로, 구리선 안에 신호를 되살리는 칩을 넣어 2~5m까지 잇습니다. 판매 목록의 설명이라 공급자 문서로 확인한 길이는 아니고, 800G 호환 AEC 한 종류의 표시가가 같은 곳의 800G 수동 분기 구리 호환보다 6~8배 높았다는 것이 확인한 전부이고, 기능이 다른 케이블끼리의 비교라 대략의 자릿수일 뿐입니다.
          </p>
          <p className="leading-7">
            그러면 몇 m를 재야 할까요? 선은 직선으로 가지 않고 랙 안을 수직으로 내려가고 위쪽 트레이를 가로질러 다시 내려가므로 눈대중 거리보다 한참 길어집니다. 아래 계산은 그 경로를 구간별로 더하는 방식입니다.
          </p>
        </div>
        <CalculationWalkthrough
          title="두 랙 건너 서버까지의 선 선택(가정)"
          question="리프에서 두 랙 건너 있는 서버까지 400G를 잇는 선은 무엇이 될까?"
          scope="경로 구간은 전부 설명용 가정입니다. 선 규격은 Cisco 400G 케이블 표의 수동 구리 0.5~3m, AOC 1~30m와 한쪽 끝 최대 전력 1.5W와 12W를 씁니다."
          steps={[
            { label: "경로 길이", expression: "1.0 + 1.2 + 1.5 + 0.5", result: "4.2 m", reason: "리프 쪽 수직 1.0m, 랙 두 칸 가로 1.2m, 서버 쪽 수직 1.5m, 여유 0.5m를 더합니다." },
            { label: "규격 길이로 올림", expression: "4.2 m 이상인 가장 짧은 길이", result: "5 m", reason: "AOC 표에 5m가 있고, 수동 구리는 3m가 끝이라 4.2m를 못 덮습니다." },
            { label: "구리 DAC 가능?", expression: "4.2 m > 3 m", result: "불가", reason: "구리 DAC는 같은 랙이나 옆 랙의 길이입니다." },
            { label: "링크당 전력", expression: "AOC 12W × 2끝, DAC 1.5W × 2끝", result: "24W 대 3W", reason: "표의 한쪽 끝 최대 전력을 양끝으로 늘립니다." },
            { label: "링크 32개일 때", expression: "24W × 32, 3W × 32", result: "768W 대 96W", reason: "AOC를 고르면 이 열에서 전력만 672W를 더 씁니다." },
          ]}
          conclusion="이 경로는 AOC 5m가 맞고, 서버를 한 랙만 옮겨 3m 안에 들어오면 구리 DAC로 바꿔 링크당 21W를 아낄 수 있습니다."
          caveats={["경로 구간 값은 가정이라 실제 랙 높이와 트레이 위치로 다시 재야 합니다.", "한쪽 끝 최대 전력은 상한이라 실제 소비는 더 낮을 수 있습니다."]}
        />
        <RefTable
          caption="길이로 고르는 선(Cisco 400G 표, AEC는 판매 목록 설명, 2026-12-25)"
          head={["길이", "선", "한쪽 끝 최대 전력", "생각할 점"]}
          rows={[
            ["0.5~3m", "수동 구리 DAC", "1.5W", "같은 랙과 옆 랙. 모듈이 없어 값이 가장 쌉니다"],
            ["2~5m 안팎", "AEC", "표 없음", "신호 재생 칩이 든 구리. 길이는 판매 목록 설명"],
            ["1~30m", "AOC", "12W", "양끝에 모듈이 붙어 나와 한쪽이 상하면 통째로 교체"],
            ["100m 이상이거나 패치 패널 경유", "모듈 + 광섬유", "모듈 사양", "손실 예산을 3절처럼 직접 셉니다"],
          ]}
        />
      </section>

      <section id="breakout" data-teach-level="5" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">5. 포트 하나를 둘이나 넷으로 쪼개는 분기</h2>
        <div className={PROSE}>
          <p className="leading-7">
            서버 NIC는 25G나 100G, 400G가 흔한데 스위치 포트는 400G와 800G로 올라가 있어 속도가 맞지 않습니다. 이때 쓰는 것이 분기(breakout)로, 포트 하나에 선 한 줄을 꽂고 반대편에서 여러 줄로 갈라 서버 쪽 포트 수를 늘립니다.
          </p>
        </div>
        <ShortExplainer spec={SPLIT_SHORT} />
        <div className={PROSE}>
          <p className="leading-7">
            분기가 되는 것은 포트가 여러 레인으로 이루어져 있기 때문입니다. Cisco의 400G 구리 케이블 표에는 QSFP-DD 한 끝에서 100G 포트 네 개(QSFP56, 레인 둘씩)로 가르는 것과 200G 포트 둘(레인 넷씩)로 가르는 것이 따로 있는데, 400G 포트가 50G 레인 여덟 개이니 8을 4로 나누면 100G 하나가 레인 둘, 8을 2로 나누면 200G 하나가 레인 넷이 되는 셈입니다.
          </p>
          <p className="leading-7">
            광도 같습니다. Cisco의 표에 따르면 DR4 모듈은 단일 모드 네 쌍을 한 MPO에 담고 있어 400G 링크 하나로도 100G 링크 넷으로도 쓰이고, 2km와 10km에 MPO-12 APC를 쓰는 4×100G 전용 모듈(QDD-4X100G-FR-S, QDD-4X100G-LR-S)도 따로 있습니다. 파장을 섞어 한 쌍에 싣는 FR4·LR4는 가닥이 갈라져 있지 않아 이 방식으로는 못 가릅니다.
          </p>
          <p className="leading-7">
            800G를 400G 둘로 쪼개는 일은 앞 글의 64 + 128이 이미 보였습니다. 포트 64개가 서버 쪽 400G 128개가 되고, 판매 목록에서는 이 분기 광 케이블(MPO에서 MPO 둘)이 MPO-12 트렁크의 2~5배 안팎으로 표시되어 있었습니다.</p>
          <p className="leading-7">
            작은 쪽도 계산해 보면, 25G 서버 링크가 40개이고 100G 포트 하나가 25G 넷으로 갈라진다고 할 때 40을 4로 나눈 10개 포트로 충분합니다(판매 목록에 QSFP28에서 SFP28 넷으로 가르는 분기가 있었습니다).
          </p>
          <p className="leading-7">
            함정은 선 바깥에 있습니다. 포트가 분기 모드로 바뀌어야 둘로 나뉘는지, 분기하면 인접 포트를 같이 못 쓰는지는 장비와 NOS마다 다른데, 이번에 확인한 문서에는 없어서 판단하지 않았습니다. 주문 전에 쓸 스위치의 포트 설정 문서에서 분기 가능한 포트와 모드를 먼저 확인해야 합니다.
          </p>
        </div>
      </section>
    </>
  );
}
