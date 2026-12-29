import { StableSceneStack } from "@/components/viz/StableSceneStack";
import { AnimatedSceneControls, StaticSceneList } from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = ["실행 결과", "저장 위치 분류", "세 저장소 준비", "순서대로 확정", "중단 뒤 재조정", "한 시점으로 읽기"] as const;
const NOTES = [
  "블록 1,000을 실행하면 영수증과 보낸 사람, 계정과 저장 공간의 변경 내역, 과거 값의 색인, 현재 상태와 단계별 처리 지점이 생긴다.",
  "V2에서는 순서대로 읽을 이력을 정적 파일에 쓴다. 이력과 조회 색인은 RocksDB에 두고 기준 체인의 상태와 처리 지점은 MDBX에 기록한다.",
  "정적 파일은 구간을 준비하고 RocksDB는 쓸 내용을 묶어 둔다. MDBX도 트랜잭션을 준비한다. 아직 MDBX가 999를 가리켜 디스크에서 보이는 범위는 999까지다.",
  "정적 파일을 확정한 뒤 RocksDB에 묶어 둔 기록을 반영한다. MDBX에서 트랜잭션을 확정하면 비로소 디스크에서 1,000까지 보인다.",
  "MDBX에서 확정하기 전에 멈추면 다른 두 곳만 1,000까지 가 있을 수 있다. 다시 열 때는 MDBX의 999에 맞춰 앞서 나간 부분을 잘라 낸다.",
  "조회할 때는 메모리에서 체인의 끝을 고정한 뒤 디스크의 스냅숏을 연다. 겹친 구간은 메모리에서 읽는다. 디스크에서는 MDBX가 공개한 범위 안에서 세 저장소의 값을 합친다.",
] as const;

const Store = ({ title, state, detail, active = false }: { title: string; state: string; detail: string; active?: boolean }) => (
  <div className={`min-w-0 border bg-background p-3 ${active ? "border-primary" : "border-border"}`}>
    <span className="text-[9px] font-bold text-muted-foreground">{title}</span>
    <strong className={`mt-2 block break-keep text-sm ${active ? "text-primary" : ""}`}>{state}</strong>
    <p className="mt-2 break-keep text-[10px] leading-4 text-muted-foreground">{detail}</p>
  </div>
);

export default function RethStorageV2Viz() {
  const scenes = useAnimatedScenes(SCENES.length, 6800, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="개념 경로 · 블록 1,000 저장"
      title="세 곳에 순서대로 쓰고 MDBX가 공개 지점을 정한다"
      description="한 블록의 결과를 나눠 쓴다. 중간에 멈추면 다시 열 때 세 곳의 자료를 한 시점으로 맞춘다."
      note="블록 번호와 값은 예시다. 어디에 쓰고 어떤 순서로 확정하고 복구하는지는 Reth v2.8.1 소스에서 확인했다."
      canvasClassName="px-2 py-2 sm:p-5"
    >
      <div id={scenes.playbackId} data-viz-live-only data-reth-storage-scene={active} tabIndex={0} role="group" aria-label="Reth의 Storage V2가 블록의 결과를 세 곳에 순서대로 쓰고 복구하는 과정" onKeyDown={scenes.onKeyDown} className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary">
        <div className="grid grid-cols-3 gap-px bg-border p-px lg:grid-cols-6">
          {SCENES.map((label, index) => <div key={label} className={`min-w-0 bg-background px-2 py-2.5 ${index === active ? "text-foreground" : "text-muted-foreground"}`}><span className={`mb-2 block h-1 w-7 ${index === active ? "bg-primary" : index < active ? "bg-primary/35" : "bg-border"}`} /><span className="font-mono text-[9px] font-black">{String(index + 1).padStart(2, "0")}</span><strong className="mt-1 block break-keep text-[11px] leading-4">{label}</strong></div>)}
        </div>

        <StableSceneStack
          active={active}
          scenes={SCENES.map((label, step) => (
            <section key={label} className="mt-3 min-h-[20rem] border border-border bg-background p-3 sm:min-h-[17rem] sm:p-5" aria-label="Reth의 저장 진행 상황">
              {step === 0 ? <div className="grid min-h-[14rem] content-center gap-3"><div className="border border-primary p-4 text-center"><span className="text-[9px] font-bold text-muted-foreground">실행한 블록</span><strong className="mt-2 block text-2xl">1,000</strong></div><div className="grid grid-cols-2 gap-px bg-border p-px sm:grid-cols-3">{["영수증과 보낸 사람", "계정과 저장 공간의 변경", "이력 색인", "현재 상태", "헤더와 관련 정보", "단계별 처리 지점"].map((item) => <div key={item} className="bg-background p-3 text-center text-[10px] font-bold leading-4">{item}</div>)}</div></div> : null}
              {step === 1 ? <div className="grid min-h-[14rem] content-center gap-3 md:grid-cols-3"><Store title="정적 파일" state="순서대로 읽는 이력" detail="영수증과 보낸 사람, 변경 내역" active /><Store title="RocksDB" state="이력과 조회 색인" detail="거래 번호와 계정 및 저장 공간 이력" active /><Store title="MDBX" state="기준 체인의 상태와 처리 지점" detail="디스크에서 보이는 끝" active /></div> : null}
              {step === 2 ? <div className="grid min-h-[14rem] content-center gap-3"><div className="grid gap-3 md:grid-cols-3"><Store title="정적 파일" state="1,000의 구간 준비" detail="확정 대기" active /><Store title="RocksDB" state="1,000의 묶음 준비" detail="아직 반영 전" active /><Store title="MDBX" state="1,000의 기록 준비" detail="공개 지점은 999" /></div><p className="border-y border-border py-3 text-center text-xs font-bold">모두 준비했어도 999까지만 보인다.</p></div> : null}
              {step === 3 ? <div className="grid min-h-[14rem] content-center gap-3"><div className="grid grid-cols-1 items-stretch gap-1 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:gap-2"><Store title="01" state="파일 확정" detail="동기화" active /><span className="self-center rotate-90 text-center font-black text-primary sm:rotate-0">→</span><Store title="02" state="색인 확정" detail="묶음 반영" active /><span className="self-center rotate-90 text-center font-black text-primary sm:rotate-0">→</span><Store title="03" state="상태 확정" detail="공개 1,000" active /></div><p className="border-y border-primary/50 py-3 text-center text-xs font-bold text-primary">마지막으로 MDBX가 확정하면 1,000까지 보인다.</p></div> : null}
              {step === 4 ? <div className="grid min-h-[14rem] content-center gap-4"><div className="grid gap-3 md:grid-cols-3"><Store title="정적 파일" state="1,000 · 앞섬" detail="999까지 남김" /><Store title="RocksDB" state="1,000 · 앞섬" detail="넘친 색인 삭제" /><Store title="MDBX" state="999 · 공개" detail="복구 기준" active /></div><div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center"><strong className="border border-amber-500/70 p-3 text-xs">중단 직후 · 1,000 / 1,000 / 999</strong><span className="font-black text-primary">→</span><strong className="border border-primary p-3 text-xs">조정 뒤 · 999 / 999 / 999</strong></div></div> : null}
              {step === 5 ? <div className="grid min-h-[14rem] content-center gap-4"><div className="grid gap-3 sm:grid-cols-[minmax(0,0.8fr)_auto_minmax(0,1.2fr)] sm:items-center"><Store title="메모리" state="체인의 끝을 고정" detail="디스크에 옮기기 전의 구간" active /><span className="hidden font-black text-primary sm:block">→</span><div className="grid gap-2 sm:grid-cols-3"><Store title="정적 파일" state="이력" detail="공개 범위 안" /><Store title="RocksDB" state="색인" detail="공개 범위 안" /><Store title="MDBX" state="스냅숏" detail="공개 지점" active /></div></div><p className="border-y border-border py-3 text-center text-xs font-bold">겹치는 구간은 메모리에서 읽고 나머지는 한 시점의 디스크에서 읽는다.</p></div> : null}
            </section>
          ))}
        />

        <StableSceneStack
          active={active}
          scenes={NOTES.map((note, index) => (
            index === active
              ? <p key={index} data-scene-note className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
              : <p key={index} className="mt-3 min-h-24 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:min-h-20 sm:pl-4 sm:text-sm sm:leading-6">{note}</p>
          ))}
        />
        <AnimatedSceneControls {...scenes} labels={SCENES} controlLabels={["결과", "분류", "준비", "확정", "복구", "읽기"]} playLabel="Reth 저장 흐름 재생" className="mt-0 sm:mt-4 [&_[data-viz-desktop-controls]>button]:min-w-0 [&_[data-viz-desktop-controls]>button:last-child]:w-24" />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
