import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import ResponsiveVizTable from "@/components/viz/ResponsiveVizTable";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const CONTEXT_ROWS = [
  ["CALL", "대상", "대상", "현재 주소", "명시한 값", "상위 표시를 물려받음"],
  ["DELEGATECALL", "대상", "그대로", "그대로", "그대로", "상위 표시를 물려받음"],
  ["STATICCALL", "대상", "대상", "현재 주소", "0", "true"],
] as const;

export function CallContextMatrixViz() {
  return (
    <VizFrame
      eyebrow="권한표"
      title="호출할 때 코드와 저장소를 누구에게서 가져올까?"
      description="‘현재 주소’는 상위 프레임에서 ADDRESS로 읽은 계약 주소다. DELEGATECALL의 ‘그대로’는 상위 값을 유지한다는 뜻이다."
      note="상위 프레임이 읽기 전용이면 CALL과 DELEGATECALL의 하위 프레임도 읽기 전용이다. 이때 CALL로 0이 아닌 금액을 보낼 수 없다."
      canvasClassName="p-2 sm:p-5"
    >
      <ResponsiveVizTable
        columns={["opcode", "실행할 코드", "현재 주소와 저장소", "msg.sender", "msg.value", "static 표시"]}
        rows={CONTEXT_ROWS}
        desktopMinWidthClassName="min-w-[760px]"
        firstColumnClassName="font-mono"
        className="mt-0"
      />
      <div className="mt-4 grid grid-cols-3 gap-px bg-border p-px text-center text-xs leading-4 sm:text-xs sm:leading-5">
        <div className="bg-background px-2 py-2"><strong className="block text-primary">code</strong>어느 명령을 읽는가</div>
        <div className="bg-background px-2 py-2"><strong className="block text-primary">address</strong>어느 상태를 바꾸는가</div>
        <div className="bg-background px-2 py-2"><strong className="block text-primary">static</strong>변경을 허용하는가</div>
      </div>
    </VizFrame>
  );
}

const CREATE_SCENES = [
  "입력 고정",
  "주소 계산",
  "충돌 검사",
  "설치 코드 실행",
  "남은 코드",
] as const;

const CREATE_NOTES = [
  "CREATE2는 배포자 주소와 32바이트 구분값, 설치 코드의 바이트를 사용한다. 아직 배포 뒤 실행할 코드는 정해지지 않았다.",
  "0xff, 배포자 주소, 구분값, keccak256으로 구한 설치 코드 해시를 차례로 붙인다. 전체의 해시를 구해 마지막 20바이트를 후보 주소로 쓴다.",
  "후보 주소의 nonce가 0이 아니거나 코드가 비어 있지 않으면 생성에 실패한다. 기존 계약을 덮어쓰지 않는다.",
  "충돌이 없으면 하위 프레임에서 설치 코드를 한 번 실행한다. 이 프레임도 가스와 메모리, 변경 기록, 실패하면 돌아갈 기준점을 따로 둔다.",
  "설치 코드가 정상 반환한 바이트만 배포 뒤의 실행 코드가 된다. 이 예의 STOP은 데이터를 반환하지 않아 코드가 비어 있다. REVERT나 예외 종료라면 계정 생성과 하위 변경을 되돌린다.",
] as const;

const CREATE_STATE = [
  ["입력", "deployer · salt · init code"],
  ["후보", "0x4D1A…BF38"],
  ["계정", "비어 있음 · 진행"],
  ["child", "설치 코드 실행 중"],
  ["결과", "STOP → 빈 실행 코드"],
] as const;

export function CreateLifecycleViz() {
  const scenes = useAnimatedScenes(CREATE_SCENES.length, 4400, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="한 생성 추적 · EIP-1014 예제 0"
      title="주소를 먼저 계산하고, 설치 코드를 실행한 뒤, 반환값만 저장한다"
      description="배포자 주소가 0x00…00이고 구분값이 0이며 설치 코드가 0x00인 공식 예제로 CREATE2의 다섯 단계를 살핀다."
      note="후보 주소 0x4D1A2e2bB4F88F0250f26Ffff098B0b30B26BF38은 EIP-1014 예제 0의 값이다. 주소 계산은 배포 성공을 보장하지 않는다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-create2-scene={active}
        tabIndex={0}
        role="group"
        aria-label="CREATE2 주소 계산과 설치 코드 실행 과정"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <div className="grid grid-cols-5 gap-px bg-border p-px" aria-label="CREATE2 처리 단계">
          {CREATE_SCENES.map((label, index) => (
            <div
              key={label}
              className={`min-w-0 bg-background px-1 py-2 text-center transition-colors sm:px-2 sm:py-3 ${index <= active ? "text-foreground" : "text-muted-foreground"}`}
            >
              <strong className={`block font-mono text-xs ${index === active ? "text-primary" : "text-muted-foreground"}`}>
                {index < active ? "✓" : String(index + 1).padStart(2, "0")}
              </strong>
              <span className="mt-1 hidden break-keep text-xs font-bold leading-4 sm:block">{label}</span>
            </div>
          ))}
        </div>

        <div className="mt-3 border border-primary/35 bg-primary/[0.045] px-3 py-3 sm:mt-4 sm:px-5 sm:py-4">
          <p className="text-xs font-bold text-primary">{CREATE_STATE[active][0]}</p>
          <p className="mt-1 min-w-0 break-words font-mono text-xs font-bold leading-5 sm:text-sm">{CREATE_STATE[active][1]}</p>
        </div>

        <div className="mt-3 border-l-2 border-primary/50 pl-3 sm:mt-4 sm:pl-4">
          <p className="text-xs font-black text-primary">
            {String(active + 1).padStart(2, "0")} · {CREATE_SCENES[active]}
          </p>
          <p className="mt-1 min-h-24 break-keep text-xs leading-5 text-muted-foreground sm:min-h-14 sm:text-sm sm:leading-6">
            {CREATE_NOTES[active]}
          </p>
        </div>

        <AnimatedSceneControls
          {...scenes}
          labels={CREATE_SCENES}
          controlLabels={["입력", "주소", "충돌", "실행", "저장"]}
          playLabel="생성 과정 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={CREATE_SCENES} notes={CREATE_NOTES} />
    </VizFrame>
  );
}
