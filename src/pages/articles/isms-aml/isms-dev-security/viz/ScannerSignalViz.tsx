import SceneShell from "./SceneShell";

/**
 * 본문 대응: #secure-development 둘째 문단 "SAST는 source·intermediate representation에서 … DAST는 실행 중인 endpoint에 …
 * SCA는 dependency identity·version·known advisory와 license를, secret scan은 credential pattern을 다룹니다. … 결과를 한 숫자로
 * 합치지 않고 finding별 reproduction, reachability, exploit precondition과 owner를 기록합니다."
 * 왼쪽 네 칸은 글 첫머리의 급여 API pull request 하나가 가진 서로 다른 층입니다.
 */
type Layer = "source" | "deps" | "text" | "runtime";

const LAYERS: readonly { key: Layer; name: string; detail: string }[] = [
  { key: "source", name: "Source code", detail: "급여 API handler와 그 중간 표현" },
  { key: "deps", name: "Dependency 목록", detail: "가져다 쓴 library의 이름·version·license" },
  { key: "text", name: "Commit 안의 문자열", detail: "key·token·password처럼 생긴 값" },
  { key: "runtime", name: "실행 중인 endpoint", detail: "고정한 시험 환경에서 띄운 API에 보내는 요청과 응답" },
];

type Scene = {
  label: string;
  summary: string;
  note: string;
  layer: Layer | null;
  tool: string;
  reads: string;
  finds: string;
};

const SCENES: readonly Scene[] = [
  {
    label: "SAST",
    summary: "실행 전에 코드를 읽는다",
    note: "정적 분석은 원본 코드나 중간 표현에서 문제가 될 수 있는 형태를 찾는다. 입력값이 코드 안에서 어디로 이어지는지도 확인한다.",
    layer: "source",
    tool: "SAST · 정적 분석",
    reads: "원본 코드와 중간 표현",
    finds: "위험한 코드 형태와 입력값의 흐름",
  },
  {
    label: "SCA",
    summary: "가져다 쓴 소프트웨어를 확인한다",
    note: "구성 요소 분석은 다른 개발자가 만든 소프트웨어 중 어떤 버전을 사용했는지 확인한다. 해당 버전의 보안 권고 사항과 이용 조건도 본다.",
    layer: "deps",
    tool: "SCA · 구성 요소 분석",
    reads: "구성 요소의 이름과 버전",
    finds: "공개된 보안 권고와 이용 조건",
  },
  {
    label: "비밀 정보 검사",
    summary: "인증 정보로 보이는 문자열",
    note: "코드와 함께 저장한 문자열 중에 인증 정보로 보이는 것이 있는지 확인한다. 실제로 사용하는 값인지 담당자가 따로 점검한다.",
    layer: "text",
    tool: "비밀 정보 검사",
    reads: "커밋에 들어간 문자열",
    finds: "인증 정보일 수 있는 값",
  },
  {
    label: "DAST",
    summary: "실행한 서비스의 응답을 살핀다",
    note: "동적 분석은 시험용 서비스를 실행하고 요청에 어떤 응답이 돌아오는지 확인한다. 실제로 검사한 요청과 환경에 한해 동작을 관찰할 수 있다.",
    layer: "runtime",
    tool: "DAST · 동적 분석",
    reads: "실행 중인 서비스의 요청과 응답",
    finds: "관측 가능한 동작",
  },
  {
    label: "발견한 문제를 각각 검토한다",
    summary: "문제별로 재현 조건을 적는다",
    note: "네 검사는 서로 다른 자료를 살핀다. 결과를 하나의 점수로 더하지 않는다. 문제마다 다시 확인할 조건과 실제 실행 경로, 영향을 미칠 전제, 누가 확인할지를 적는다.",
    layer: null,
    tool: "Finding 기록",
    reads: "한 검사에서 발견한 문제 한 건",
    finds: "재현 조건, 실제 경로, 발생 전제, 담당자",
  },
];

export default function ScannerSignalViz() {
  return (
    <SceneShell
      eyebrow="검사 범위"
      title="같은 변경 요청에서 검사마다 다른 것을 찾는다"
      description="급여 API의 권한 오류를 고친 변경 요청 한 건이다. 테두리로 강조한 칸이 각 검사에서 살피는 부분이다."
      ariaLabel="정적 분석과 구성 요소 분석, 비밀 정보 검사와 동적 분석의 대상과 기록 방법"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const all = scene.layer === null;
        return (
          <div className="grid min-w-0 gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="min-w-0 space-y-2">
              {LAYERS.map((layer) => {
                const on = all || layer.key === scene.layer;
                return (
                  <div
                    key={layer.key}
                    className={`min-w-0 rounded-lg border bg-background px-3 py-2 ${on ? "border-[#2563eb]" : "border-border"}`}
                  >
                    <p className={`text-xs font-bold ${on ? "text-[#2563eb] dark:text-[#60a5fa]" : "text-muted-foreground"}`}>{layer.name}</p>
                    <p className={`mt-0.5 break-keep text-[11px] leading-4 ${on ? "text-foreground" : "text-muted-foreground/70"}`}>{layer.detail}</p>
                  </div>
                );
              })}
            </div>
            <div className="flex min-w-0 flex-col rounded-lg border border-border bg-background p-3">
              <p className="text-[10px] font-black text-muted-foreground">검사</p>
              <p className="mt-1 text-sm font-bold">{scene.tool}</p>
              <p className="mt-3 text-[10px] font-black text-muted-foreground">읽는 대상</p>
              <p className="mt-1 break-keep text-xs font-semibold leading-5">{scene.reads}</p>
              <p className="mt-3 text-[10px] font-black text-muted-foreground">{all ? "남기는 항목" : "찾는 것"}</p>
              <p className="mt-1 break-keep text-xs font-semibold leading-5">{scene.finds}</p>
              <p className={`mt-3 rounded border px-2 py-1 text-[11px] font-bold ${all ? "border-[#dc2626] text-[#b91c1c] dark:text-[#f87171]" : "border-transparent text-transparent"}`} aria-hidden={!all}>
                네 검사의 결과를 하나의 점수로 더하지 않음
              </p>
            </div>
          </div>
        );
      }}
    />
  );
}
