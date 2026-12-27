import SceneShell from "./SceneShell";

/**
 * 본문 대응: #unrolling — 가정한 모델 b=4, o=3, R₀=10, ℓ=3.
 * 원소당 명령 = b + o/U → 7, 5.5, 4.75, 4.375. Register 모델값 = 10 + 3(U−1) → 10, 13, 19, 31.
 */
const B = 4;
const O = 3;
const R0 = 10;
const L = 3;
const UNITS = [1, 2, 4, 8] as const;
const perElement = (u: number) => B + O / u;
const registers = (u: number) => R0 + (u - 1) * L;

const SCENES = [
  { label: "U = 1", summary: "명령 7개, 레지스터 10개", note: "원소마다 본문 4개와 제어 3개로 명령 7개를 쓴다. 저장 공간은 처음에 10칸이다." },
  { label: "U = 2", summary: "명령 5.5개, 레지스터 13개", note: "명령 11개를 두 원소로 나누면 원소당 5.5개다. 값 하나와 64비트 주소를 더 보관하면 3칸이 늘어난다." },
  { label: "U = 4", summary: "명령 4.75개, 레지스터 19개", note: "원소당 19 ÷ 4 = 4.75개로 U = 1보다 약 32.1% 적다. 네 개씩 나누어떨어지지 않는다면 남은 원소도 처리한다." },
  { label: "U = 8", summary: "명령 4.375개, 레지스터 31개", note: "U를 두 배씩 늘릴 때마다 명령은 원소당 1.5개, 0.75개, 0.375개씩 줄어든다. 레지스터는 3칸, 6칸, 12칸씩 늘어난다. 실제 배정은 달라질 수 있다." },
] as const;

function Cells({ count, className }: { count: number; className: string }) {
  return (
    <span className="flex flex-wrap gap-[2px]">
      {Array.from({ length: count }, (_, index) => (
        <span key={index} className={`block h-2.5 w-2.5 rounded-[2px] ${className}`} />
      ))}
    </span>
  );
}

function Meter({ label, value, max, color }: { label: string; value: number; max: number; color: string }) {
  return (
    <div className="grid grid-cols-[5.5rem_minmax(0,1fr)_2.75rem] items-center gap-2 text-xs">
      <span className="font-semibold">{label}</span>
      <span className="h-3 min-w-0 rounded-sm bg-muted/40">
        <span className="block h-full rounded-sm" style={{ width: `${(value / max) * 100}%`, backgroundColor: color }} />
      </span>
      <span className="text-right font-mono font-bold">{value}</span>
    </div>
  );
}

export default function UnrollCostViz() {
  return (
    <SceneShell
      eyebrow="U = 반복 한 번에 처리하는 원소 수"
      title="원소당 제어 명령은 줄어도 동시에 보관할 값은 늘어난다"
      description="파랑과 주황은 각각 본문과 제어 명령이다. 회색과 빨강은 기존 32비트 저장 자리와 추가한 자리다. 실제 add에서 센 값과 구분한다."
      ariaLabel="원소를 한 번에 1개, 2개, 4개, 8개 처리할 때 명령 수와 저장 자리 수를 계산한 예"
      scenes={SCENES}
      render={(active) => {
        const unit = UNITS[active];
        return (
          <div className="min-w-0 space-y-3">
            <div className="grid min-w-0 gap-3 sm:grid-cols-2">
              <div className="min-w-0 rounded border border-border p-2.5">
                <p className="mb-1.5 text-xs font-semibold">반복 한 번의 명령 {B}×{unit} + {O} = {B * unit + O}개</p>
                <div className="flex flex-wrap gap-x-3 gap-y-1.5">
                  {Array.from({ length: unit }, (_, index) => (
                    <span key={index} className="flex items-center gap-1">
                      <Cells count={B} className="bg-[#2563eb]" />
                    </span>
                  ))}
                </div>
                <div className="mt-1.5 flex items-center gap-2 text-xs text-muted-foreground">
                  <Cells count={O} className="bg-[#d97706]" /> 제어 {O}개
                </div>
              </div>
              <div className="min-w-0 rounded border border-border p-2.5">
                <p className="mb-1.5 text-xs font-semibold">저장 자리 {R0} + {unit - 1}×{L} = {registers(unit)}개</p>
                <div className="flex flex-wrap gap-[2px]">
                  <Cells count={R0} className="bg-[#94a3b8]" />
                  <Cells count={registers(unit) - R0} className="bg-[#dc2626]" />
                </div>
              </div>
            </div>
            <div className="space-y-1.5">
              <Meter label="원소당 명령" value={perElement(unit)} max={perElement(1)} color="#2563eb" />
              <Meter label="레지스터 추정량" value={registers(unit)} max={registers(8)} color="#dc2626" />
            </div>
          </div>
        );
      }}
    />
  );
}
