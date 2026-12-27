import DeepfakeStageViz from "../../deepfake-detection/viz/DeepfakeStageViz";
import { CORRUPTION_MATRIX } from "../trace";

const SCENES = CORRUPTION_MATRIX.map((cell) => `${cell.condition} cell을 측정`);
const NOTES = [
  "같은 source 묶음의 원본에서 생성기 A peak는 0.84, 생성기 B는 0.22다. 출발값부터 생성기마다 다르니 한 값을 보편 서명으로 부르지 않는다.",
  "같은 원본을 JPEG quality 70으로 저장한 설명용 cell에서 A는 0.46, B는 0.20이다. 얼굴과 배경은 그대로 두고 codec만 바꿨다.",
  "256→128→256 크기 변경 cell에서 A는 0.28, B는 0.17이다. 재현하려면 resize 구현과 보간법도 함께 기록해야 한다.",
  "평균 반경 1 흐림 cell에서 A는 0.11, B는 0.09다. A의 원본 peak가 거의 사라진 만큼 주장은 A·원본 조건 밖으로 확장할 수 없다.",
] as const;

const STAGES = CORRUPTION_MATRIX.map((cell) => ({ title: cell.condition, detail: cell.revision }));

export default function CorruptionMatrixViz() {
  return (
    <DeepfakeStageViz
      id="deepfake-corruption-matrix"
      eyebrow="손상 행렬"
      title="같은 source를 네 조건에 넣었을 때의 peak 변화"
      description="열은 유통 변환, 행은 생성기 묶음이다. 선택한 열만 바뀌고 source ID와 측정식은 그대로 유지한다."
      note="표의 정규화 peak는 실측 결과가 아니라 행렬을 읽는 법을 설명하기 위한 가정이다."
      scenes={SCENES}
      notes={NOTES}
      stages={STAGES}
    >
      {(active) => (
        <div className="overflow-hidden border border-border">
          <div className="grid grid-cols-[6.5rem_repeat(4,minmax(0,1fr))] gap-px bg-border">
            <div className="bg-muted/50 px-3 py-3 text-[10px] font-bold text-muted-foreground">정규화 peak</div>
            {CORRUPTION_MATRIX.map((cell, index) => (
              <div key={cell.condition} className={`bg-background px-2 py-3 text-center text-[10px] font-bold ${active === index ? "text-primary" : "text-muted-foreground"}`}>
                {cell.condition}
              </div>
            ))}
            {["생성기 A", "생성기 B"].map((label, rowIndex) => (
              <div key={label} className="contents">
                <strong className="flex items-center bg-background px-3 text-xs">{label}</strong>
                {CORRUPTION_MATRIX.map((cell, index) => {
                  const value = rowIndex === 0 ? cell.generatorA : cell.generatorB;
                  return (
                    <div key={`${label}-${cell.condition}`} className={`bg-background px-3 py-4 text-center transition-colors ${active === index ? "!bg-primary/8" : ""}`}>
                      <span className="font-mono text-xl font-black">{value.toFixed(2)}</span>
                      <span className="mt-1 block text-[9px] text-muted-foreground">설명용 값</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      )}
    </DeepfakeStageViz>
  );
}
