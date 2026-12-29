import SceneShell from "./SceneShell";

/**
 * 본문 대응: #zone-flow-policy 둘째 문단 — Firewall 통과(443)는 사용자 권한을 증명하지 않고,
 * WAF는 HTTP parsing·rule set 범위의 payload 검사, VPN은 tunnel과 reachability만 만든다.
 * 403·DB effect 0은 release 표의 "Firewall allow지만 app role 불충분" 행, ‘다른 직원 급여’는 공식 해석 문장에서 왔다.
 * 장비의 앞뒤 순서는 이 그림의 배치(가정)이다.
 */
const SCENES = [
  {
    label: "방화벽은 연결할 수 있는지 본다",
    summary: "443번 포트로 연결 허용",
    question: "출발지와 목적지, 서비스가 허용한 경로와 맞는가?",
    note: "방화벽은 IP 주소와 포트처럼 네트워크·전송 계층에서 확인할 수 있는 정보로 연결 여부를 정한다. 일부 장비는 응용 프로그램도 구별한다.",
  },
  {
    label: "웹 방화벽은 요청 내용을 검사한다",
    summary: "해석할 수 있는 내용과 규칙의 범위",
    question: "해석한 HTTP 요청에서 검사 규칙에 해당하는 특징이 발견됐는가?",
    note: "웹 방화벽은 해석한 내용 중 정해 둔 규칙에 해당하는 부분을 찾는다. 입력값과 질의문을 분리하고 출력값을 안전하게 변환하는 일은 서비스가 맡는다.",
  },
  {
    label: "급여 서비스는 열람 권한을 확인한다",
    summary: "403으로 거절 · 급여 질의 영 건",
    question: "이 사용자에게 해당 직원의 급여를 볼 권한이 있는가?",
    note: "앞의 두 곳을 통과해도 다른 직원의 급여를 읽을 권한이 없으면 여기서 403 응답을 보낸다. 이 예에서는 급여 데이터를 조회하거나 바꾸지 않는다.",
  },
  {
    label: "VPN은 접속한 상대를 확인한다",
    summary: "터널 연결 뒤에도 권한 검사가 남는다",
    question: "VPN으로 접속한 사용자에게 어떤 업무를 허용할지는 누가 결정하는가?",
    note: "원격 사용자와 인증된 통신 터널을 만들면 내부 서비스를 이용할 경로가 생긴다. 사용자의 역할과 급여 열람 권한은 서비스에서 따로 확인한다.",
  },
] as const;

const SLOTS = ["요청", "방화벽", "WAF", "서비스", "DB"] as const;

/** 장면별 각 칸의 결과. null은 이 장면에서 아직 판단하지 않은 칸. */
const VERDICTS: readonly (readonly (string | null)[])[] = [
  ["직원 A", "443 허용", null, null, null],
  ["직원 A", "443 허용", "일치 없음", null, null],
  ["직원 A", "443 허용", "일치 없음", "403", "질의 0건"],
  ["원격 직원 A", null, null, "역할 확인", null],
];
const FOCUS: readonly number[] = [1, 2, 3, 3];
const FOOT: readonly string[] = [
  "통과는 다음 지점으로 넘어간다는 뜻일 뿐",
  "통과는 다음 지점으로 넘어간다는 뜻일 뿐",
  "앞 두 지점의 ‘허용’은 권한 판단이 아님",
  "터널을 연결해도 업무 권한은 서비스가 따로 판단한다",
];

export default function DecisionLayersViz() {
  return (
    <SceneShell
      eyebrow="각 지점의 질문"
      title="443번 포트를 지나도 열람 권한을 확인해야 한다"
      description="직원 A가 급여를 요청했다. 주황색으로 표시한 곳에서 무엇을 확인하는지 살펴보자."
      note="장치의 배치와 직원 A는 가정이다. 권한이 없으면 이 서비스는 403을 돌려주고 급여를 조회하지 않는다."
      ariaLabel="방화벽과 웹 방화벽, 급여 서비스와 VPN이 각각 확인하는 조건"
      scenes={SCENES}
      render={(active) => {
        const verdicts = VERDICTS[active];
        const focus = FOCUS[active];
        const vpn = active === 3;
        return (
          <div className="min-w-0" role="img" aria-label={`${SCENES[active].label}: ${SCENES[active].summary}`}>
            <p className={`mb-2 rounded-md border px-3 py-1.5 text-xs font-semibold leading-5 sm:text-sm ${vpn ? "border-blue-600/60 text-blue-700 dark:text-blue-400" : "invisible border-transparent"}`}>
              VPN으로 원격 사용자와 내부 서비스 사이에 통신 경로가 생긴다
            </p>
            <ol className="grid min-w-0 gap-1.5 sm:grid-cols-5 sm:gap-2">
              {SLOTS.map((name, i) => {
                const v = verdicts[i];
                const isFocus = i === focus;
                const label = vpn && i === 0 ? "원격 사용자" : name;
                const bad = v === "403" || v === "질의 0건";
                return (
                  <li key={name} className="grid min-w-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 sm:grid-cols-1 sm:gap-1.5">
                    <span
                      className={`rounded-md border px-2 py-2 text-center text-sm font-semibold ${
                        isFocus ? "border-amber-600 bg-amber-500/15" : "border-border bg-muted/30"
                      }`}
                    >
                      <span className="sm:hidden text-muted-foreground">{i > 0 ? "↓ " : ""}</span>
                      {label}
                    </span>
                    <span
                      className={`text-sm font-bold sm:text-center ${
                        v === null ? "text-muted-foreground/50" : bad ? "text-red-700 dark:text-red-400" : i === 0 ? "" : "text-blue-700 dark:text-blue-400"
                      }`}
                    >
                      {v ?? "—"}
                    </span>
                  </li>
                );
              })}
            </ol>
            <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">{FOOT[active]}</p>
            <p className="mt-2 rounded-md border border-border/70 px-3 py-2 text-sm leading-6">
              <span className="font-semibold">이 지점의 질문 </span>
              <span className="text-muted-foreground">{SCENES[active].question}</span>
            </p>
          </div>
        );
      }}
    />
  );
}
