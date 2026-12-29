import {
  AnimatedSceneControls,
  StaticSceneList,
} from "@/components/viz/AnimatedSceneControls";
import { useAnimatedScenes } from "@/components/viz/useAnimatedScenes";
import VizFrame from "@/components/viz/VizFrame";

const SCENES = [
  "전체 경로",
  "사이트 등록",
  "배포물 서명",
  "페이지 요청",
  "브라우저 검사",
  "변조 차단",
  "확인한 범위",
] as const;

const NOTES = [
  "사이트가 배포 전에 공개한 승인 자료부터 본다. 사용자가 페이지를 열면 브라우저가 받은 파일과 이 자료를 대조한다.",
  "사이트 운영자는 enrollment.json에 서명자와 신뢰 정책을 적는다. 검증자 2/3가 합의하고 서명한 등록 목록에 이 도메인의 등록 문서 해시가 들어간다.",
  "개발자는 경로마다 파일 해시와 CSP를 적은 배포 목록에 서명하고 공개 로그에 기록됐다는 증명을 붙인다. 사이트는 등록 정보와 배포 목록, 증명을 bundle.json에 담아 보낸다.",
  "서버는 HTML과 app.js, CSP와 묶음을 HTTPS로 보낸다. 이 단계에서 전송 중 내용이 그대로인지 확인해도 개발자가 승인한 파일인지까지는 알 수 없다.",
  "Firefox 확장이 미리 받은 등록 목록에 비춰 사이트의 등록 문서를 확인한다. 신뢰 정책에 따라 서명과 공개 기록을 검증하고 파일 해시와 CSP를 배포 목록에 적힌 값과 대조한다.",
  "받은 app.js가 승인본과 한 바이트 다르면 이 예에서는 해시도 다르다. 확장은 코드를 실행하기 전에 페이지를 차단하고 오류 화면에 검사가 멈춘 단계를 표시한다.",
  "승인받지 않은 파일의 실행을 막기 위한 검사다. 개발자가 승인한 코드의 결함이나 개발자의 의도, WEBCAT 자체의 공급망과 알파 버전의 안정성은 별도로 확인해야 한다.",
] as const;

const BUILD_ITEMS = [
  { id: "enrollment", title: "등록 정보", code: "/.well-known/webcat/enrollment.json", note: "서명자, 필요 인원과 신뢰 정책" },
  { id: "preload", title: "미리 받은 등록 목록", code: "검증자 2/3의 서명", note: "도메인별 등록 문서 해시" },
  { id: "manifest", title: "서명한 배포 목록", code: "경로별 해시와 CSP", note: "서명과 공개 기록의 증명" },
  { id: "bundle", title: "사이트가 보낸 묶음", code: "/.well-known/webcat/bundle.json", note: "등록 정보, 배포 목록과 증명" },
] as const;

const REQUEST_ITEMS = [
  { id: "browser", title: "Firefox + WEBCAT", note: "미리 받은 등록 목록 보관" },
  { id: "server", title: "HTTPS 서버", note: "HTML과 app.js, CSP와 묶음" },
  { id: "verify", title: "실행 전 검증", note: "등록 → 서명 → 파일 → CSP" },
  { id: "outcome", title: "실행 또는 차단", note: "모두 일치하면 계속 불러옴" },
] as const;

function buildActive(scene: number, id: (typeof BUILD_ITEMS)[number]["id"]) {
  if (scene === 1) return id === "enrollment" || id === "preload";
  if (scene === 2) return id === "manifest" || id === "bundle";
  return false;
}

function requestActive(scene: number, id: (typeof REQUEST_ITEMS)[number]["id"]) {
  if (scene === 3) return id === "browser" || id === "server";
  if (scene === 4) return id === "verify";
  if (scene === 5 || scene === 6) return id === "outcome";
  return false;
}

export default function WebcatIntegrityViz() {
  const scenes = useAnimatedScenes(SCENES.length, 6500, { loop: false });
  const active = scenes.active;

  return (
    <VizFrame
      eyebrow="app.js 한 건 · 사전 승인과 사용자 요청"
      title="브라우저는 app.js를 실행하기 전에 무엇을 확인할까?"
      description="위쪽은 배포 전에 공개한 기록이고 아래쪽은 브라우저가 받은 파일을 대조하는 과정이다. 재생을 누르면 순서대로 진행하고 마지막 장면에서 멈춘다."
      note="공식 문서와 2026년 3월 알파 공개 자료를 기준으로 그렸다. 대상 서비스의 성능이나 안정성은 측정하지 않았다."
      canvasClassName="px-2 py-2 sm:p-5"
      documentFlow
    >
      <div
        id={scenes.playbackId}
        data-viz-live-only
        data-webcat-scene={active}
        tabIndex={0}
        role="group"
        aria-label="사이트 등록과 배포 목록의 서명부터 브라우저의 파일 검사와 차단까지"
        onKeyDown={scenes.onKeyDown}
        className="outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
      >
        <section aria-label="배포 전에 고정하는 증거">
          <div className="flex items-end justify-between gap-3 px-1 pb-2">
            <strong className="text-xs">배포 전 · 승인 증거</strong>
            <span className="text-xs text-muted-foreground">등록과 서명</span>
          </div>
          <div className="grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
            {BUILD_ITEMS.map((item, index) => {
              const selected = buildActive(active, item.id);
              return (
                <div key={item.id} className={`min-w-0 bg-background p-3 sm:p-4 ${selected ? "ring-2 ring-inset ring-primary" : ""}`}>
                  <span className="font-mono text-xs font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs sm:text-sm">{item.title}</strong>
                  <code className="mt-2 block break-all text-xs leading-4 text-primary sm:text-xs">{item.code}</code>
                  <span className="mt-1 block break-keep [overflow-wrap:anywhere] text-[11px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">{item.note}</span>
                </div>
              );
            })}
          </div>
        </section>

        <div className="my-3 border-l-2 border-primary/50 pl-3 text-[11px] leading-5 text-muted-foreground sm:text-xs">
          검증자 한 대의 응답만으로는 부족하다. 브라우저는 검증자 2/3의 서명과 머클 증명을 확인한 등록 목록을 기준으로 쓴다.
        </div>

        <section aria-label="사용자가 페이지를 여는 요청 경로">
          <div className="flex items-end justify-between gap-3 px-1 pb-2">
            <strong className="text-xs">요청 시 · 사용자 브라우저</strong>
            <span className="text-xs text-muted-foreground">파일과 정책 검사</span>
          </div>
          <div className="grid gap-px bg-border p-px sm:grid-cols-2 lg:grid-cols-4">
            {REQUEST_ITEMS.map((item, index) => {
              const selected = requestActive(active, item.id);
              return (
                <div key={item.id} className={`relative min-w-0 bg-background p-3 sm:p-4 ${selected ? "ring-2 ring-inset ring-primary" : ""}`}>
                  <span className="font-mono text-xs font-black text-primary">{String(index + 1).padStart(2, "0")}</span>
                  <strong className="mt-1 block break-keep [overflow-wrap:anywhere] text-xs sm:text-sm">{item.title}</strong>
                  <span className="mt-2 block break-keep [overflow-wrap:anywhere] text-[11px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">{item.note}</span>
                  {index < REQUEST_ITEMS.length - 1 ? <span aria-hidden className="absolute -right-2 top-1/2 z-10 hidden -translate-y-1/2 bg-background px-0.5 text-xs text-primary lg:block">→</span> : null}
                </div>
              );
            })}
          </div>
        </section>

        <div className="mt-3 grid grid-cols-2 gap-px bg-border p-px" aria-label="app.js 해시가 일치하거나 달라질 때의 결과">
          <div className={`min-w-0 bg-background p-3 sm:p-4 ${active === 4 ? "ring-2 ring-inset ring-emerald-500" : ""}`}>
            <p className="text-xs font-bold text-muted-foreground">승인된 app.js</p>
            <p className="mt-2 break-all font-mono text-xs font-bold text-emerald-700 dark:text-emerald-300 sm:text-xs">H(받은 파일) = 승인한 해시</p>
            <p className="mt-1 break-keep [overflow-wrap:anywhere] text-[11px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">다른 검증 항목도 통과하면 실행한다.</p>
          </div>
          <div className={`min-w-0 bg-background p-3 sm:p-4 ${active === 5 ? "ring-2 ring-inset ring-rose-500" : ""}`}>
            <p className="text-xs font-bold text-muted-foreground">서버에서 바뀐 app.js</p>
            <p className="mt-2 break-all font-mono text-xs font-bold text-rose-700 dark:text-rose-300 sm:text-xs">H(받은 파일) ≠ 승인한 해시</p>
            <p className="mt-1 break-keep [overflow-wrap:anywhere] text-[11px] leading-4 text-muted-foreground sm:text-xs sm:leading-5">실행 전에 페이지를 차단한다.</p>
          </div>
        </div>

        <p data-scene-note className="mt-3 min-h-20 border-l-2 border-primary/50 pl-3 text-xs leading-5 text-muted-foreground sm:pl-4 sm:text-sm sm:leading-6">
          {NOTES[active]}
        </p>

        <AnimatedSceneControls
          {...scenes}
          labels={SCENES}
          controlLabels={["전체", "등록", "서명", "요청", "검증", "차단", "경계"]}
          playLabel="WEBCAT 흐름 재생"
          className="mt-0 sm:mt-4"
        />
      </div>
      <StaticSceneList labels={SCENES} notes={NOTES} />
    </VizFrame>
  );
}
