import CellRow, { type CellTone } from "./CellRow";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #comparison — HIP의 __ballot은 64비트를 돌려주고 CUDA built-in은 32비트를 돌려준다.
 * 37번 lane의 조건은 37번 비트에 들어가므로, 32비트 변수에 받으면 0–31번만 남아 사라진다.
 * 칸 하나 = 비트 하나. 비트 번호 = lane 번호.
 */
interface Row {
  name: string;
  tone: (bit: number) => CellTone;
}

const lit = (bit: number): CellTone => (bit === 37 ? "hot" : "soft");
const low32 = (bit: number): CellTone => (bit >= 32 ? "off" : "soft");
const cut = (bit: number): CellTone => (bit === 37 ? "bad" : bit >= 32 ? "off" : "soft");

const SCENES: readonly { label: string; summary: string; note: string; rows: readonly Row[]; foot: string }[] = [
  {
    label: "조건을 비트로",
    summary: "37번 레인 → 37번 비트",
    note: "__ballot은 레인마다 조건이 참인지 한 비트씩 모아 돌려주는 함수다. 37번 레인의 조건은 결과의 37번 비트에 들어간다.",
    rows: [{ name: "레인 0~63", tone: lit }, { name: "__ballot 결과", tone: lit }],
    foot: "위아래에서 번호가 같은 칸이 서로 대응한다.",
  },
  {
    label: "CUDA built-in",
    summary: "32비트 반환",
    note: "CUDA의 대응 함수가 돌려주는 값은 32비트다. 0~31번 자리만 있고 빈칸은 이 값에 없는 자리다.",
    rows: [{ name: "반환값", tone: low32 }, { name: "받는 변수", tone: low32 }],
    foot: "반환값과 받는 변수의 크기가 모두 32비트다.",
  },
  {
    label: "HIP built-in",
    summary: "unsigned long long · 64비트",
    note: "HIP의 __ballot과 __activemask는 64비트 값을 돌려준다. 이 값에는 37번 비트가 들어 있다.",
    rows: [{ name: "반환값", tone: lit }, { name: "받는 변수", tone: () => "off" }],
    foot: "다음으로 값을 받는 변수의 크기를 살핀다.",
  },
  {
    label: "32비트 변수에 받으면",
    summary: "0–31번만 남음 → 37번 사라짐",
    note: "CUDA 코드에서 쓰던 32비트 변수에 담으면 0~31번 비트만 남는다. 점선으로 표시한 37번 레인의 참여를 알 수 없다.",
    rows: [{ name: "반환값", tone: lit }, { name: "32비트 변수", tone: cut }],
    foot: "함수 이름을 바꿔도 받는 변수의 크기는 그대로다.",
  },
  {
    label: "폭이 맞으면",
    summary: "64비트 변수 → 37번 유지",
    note: "받는 변수도 64비트이면 37번 비트가 남는다. 이식할 때는 32를 상수로 쓴 곳을 찾아 장치의 warpSize와 마스크 형식을 확인한다.",
    rows: [{ name: "반환값", tone: lit }, { name: "64비트 변수", tone: lit }],
    foot: "마스크는 어느 레인이 참여하는지 비트로 나타낸 값이다.",
  },
];

export default function BallotWidthViz() {
  return (
    <SceneShell
      eyebrow="64칸 비트"
      title="37번 레인의 비트는 어디서 사라질까?"
      description="칸 하나가 비트 하나다. 레인과 비트의 번호가 같다. 진한 칸은 37번이다. HIP 7.0.0 문서를 기준으로 그렸다."
      ariaLabel="64비트 ballot 반환값을 32비트 변수에 받을 때 37번 비트가 잘리는 과정"
      scenes={SCENES}
      render={(index) => {
        const scene = SCENES[index];
        return (
          <div className="min-w-0 space-y-3">
            {scene.rows.map((row) => (
              <div key={row.name} className="min-w-0">
                <p className="mb-1 text-xs font-semibold">{row.name}</p>
                <CellRow count={64} tone={row.tone} height="h-7" />
              </div>
            ))}
            <div className="relative h-4 font-mono text-xs text-muted-foreground">
              <span className="absolute left-0">0</span>
              <span className="absolute -translate-x-1/2" style={{ left: "50%" }}>32</span>
              <span className="absolute font-bold text-foreground" style={{ left: `${(37.5 / 64) * 100}%` }}>37</span>
              <span className="absolute right-0">63</span>
            </div>
            <p className="text-xs leading-5">{scene.foot}</p>
          </div>
        );
      }}
    />
  );
}
