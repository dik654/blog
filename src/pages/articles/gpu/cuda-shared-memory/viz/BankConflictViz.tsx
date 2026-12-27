import BankGrid from "./BankGrid";
import SceneShell from "./SceneShell";

/**
 * 본문 대응: #bank-conflict — tile[32][32], word=32×행+열, bank=word mod 32.
 * tile[lane][3]은 32×lane+3이라 모두 bank 3. tile[5][3]은 word 163, 모든 lane이 같은 주소면 broadcast입니다.
 */
const FIRST_ROW = Array.from({ length: 33 }, (_, word) => word);
const COLUMN_3 = Array.from({ length: 32 }, (_, lane) => 32 * lane + 3);
const SCENES = [
  { label: "워드를 차례로 배치", summary: "워드 번호를 32로 나눈 나머지", note: "32비트 워드를 뱅크 0에서 시작해 뱅크 32개에 차례로 놓는다. 워드 31 다음의 워드 32는 다시 뱅크 0이다. 32칸 간격의 워드가 한 세로줄에 모인다." },
  { label: "같은 열 읽기", summary: "tile[lane][3] → 모두 뱅크 3", note: "한 행에 워드 32개가 있다. 같은 열의 번호가 3과 35, 67처럼 32칸 간격이다. 주소 32개가 뱅크 3에 몰려 요청을 나눠 처리한다." },
  { label: "같은 칸 읽기", summary: "tile[5][3] → 브로드캐스트", note: "모든 레인이 같은 워드 하나만 읽으면 같은 값을 나눠 받을 수 있다. 이를 브로드캐스트라고 한다. 여러 주소가 몰리는 경우와 다르다. 한 주소에 동시에 쓸 때 결과까지 보장하지는 않는다." },
] as const;

export default function BankConflictViz() {
  return (
    <SceneShell
      eyebrow="공유 메모리의 뱅크"
      title="32칸 간격으로 놓인 워드는 한 뱅크에 속한다"
      description="세로줄 하나가 뱅크 하나다. 파란 칸은 워드를 놓는 순서다. 주황색 칸은 한 워프가 읽는 워드다. 위 막대는 뱅크마다 요청받은 서로 다른 주소의 수다."
      ariaLabel="워드 번호와 뱅크의 관계, 같은 열 읽기와 브로드캐스트의 차이"
      scenes={SCENES}
      render={(active) => {
        const label = `${SCENES[active].label}: ${SCENES[active].summary}`;
        if (active === 0) return <BankGrid rows={32} reads={FIRST_ROW} sequential ariaLabel={label} />;
        if (active === 1) return <BankGrid rows={32} reads={COLUMN_3} ariaLabel={label} />;
        return <BankGrid rows={32} reads={[163]} ariaLabel={label} />;
      }}
    />
  );
}
