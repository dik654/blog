import BankGrid from "./BankGrid";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #padding — tile[32][33], word=33×행+열. tile[lane][3]의 bank는 (lane+3) mod 32.
 * tile[5][3]은 word 168, bank 8. 4096 → 4224 B, block당 128 B 증가.
 */
const PAD = Array.from({ length: 32 }, (_, row) => 33 * row + 32);
const COLUMN_3 = Array.from({ length: 32 }, (_, lane) => 33 * lane + 3);
const SCENES = [
  { label: "행마다 한 칸 추가", summary: "tile[32][33] · 다음 행은 33칸 뒤", note: "회색 칸이 쓰지 않는 여분인 패딩이다. 행마다 한 칸을 추가해 다음 행은 33워드 뒤에서 시작한다. 값의 논리적인 좌표는 그대로다." },
  { label: "같은 열 읽기", summary: "(lane + 3) mod 32 → 32개 뱅크", note: "같은 tile[lane][3]을 읽어도 워드 번호가 3과 36, 69처럼 33칸 간격이다. 레인 32개가 서로 다른 뱅크를 읽어서 한 줄에 요청이 몰리지 않는다." },
  { label: "고른 값과 비용", summary: "워드 168 · 뱅크 8 · 128 B 추가", note: "33 × 5 + 3 = 168이므로 뱅크는 8이다. 출력은 그대로 229번이다. 타일 크기는 4,096바이트에서 4,224바이트로 늘었다. SM에 머무는 블록 수가 줄 수 있어 전체 시간도 확인한다." },
] as const;

export default function BankPaddingViz() {
  return (
    <SceneShell
      eyebrow="여분 한 칸"
      title="행마다 한 칸을 더하면 같은 열의 값이 여러 뱅크로 퍼진다"
      description="앞과 같은 격자에서 세로줄 하나는 뱅크 하나다. 주황색 칸이 한 워프가 읽는 워드다."
      ariaLabel="타일에 패딩을 넣었을 때 워드와 뱅크의 배치"
      scenes={SCENES}
      render={(active) => {
        const label = `${SCENES[active].label}: ${SCENES[active].summary}`;
        if (active === 0) return <BankGrid rows={33} reads={[]} padding={PAD} ariaLabel={label} />;
        if (active === 1) return <BankGrid rows={33} reads={COLUMN_3} padding={PAD} ariaLabel={label} />;
        return <BankGrid rows={33} reads={COLUMN_3} padding={PAD} mark={{ word: 168, text: "bank 8" }} ariaLabel={label} />;
      }}
    />
  );
}
