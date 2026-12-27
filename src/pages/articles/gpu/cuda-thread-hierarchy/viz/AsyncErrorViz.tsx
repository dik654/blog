import SceneShell from "./SceneShell";

/**
 * 본문 대응: #indexing-1d — launch 직후 확인과 완료 대기 지점 확인의 시간 순서.
 * 장치 쪽 접근 오류의 발생 시점은 그림의 가정.
 */
const SCENES = [
  { label: "실행 요청", summary: "주 프로그램 → 장치", last: "cudaDevice\u200bSynchronize", note: "작업을 장치에 맡긴다. 계산은 비동기로 진행되므로 주 프로그램이 다음 줄에 도달했을 때 아직 진행 중일 수 있다." },
  { label: "제출 직후 확인", summary: "cudaGetLastError", last: "cudaDevice\u200bSynchronize", note: "잘못된 실행 설정 같은 오류를 확인한다. 장치에서는 아직 계산 중일 수 있다." },
  { label: "계산 중에 생긴 접근 오류", summary: "장치 쪽에서 발생", last: "cudaDevice\u200bSynchronize", note: "지금 접근 오류가 생겼다고 하자. 앞에서 cudaGetLastError가 값을 돌려줄 때는 없던 오류다." },
  { label: "계산 완료를 기다릴 때", summary: "cudaDeviceSynchronize", last: "cudaDevice\u200bSynchronize", note: "비동기 계산의 접근 오류는 cudaDeviceSynchronize처럼 완료를 기다리는 지점에서도 확인해야 한다." },
  { label: "뒤의 호출에서 보이는 오류", summary: "오류가 나중 호출에 나타남", last: "뒤에 부른 다른 API", note: "앞선 비동기 오류가 이후의 API 호출에서 드러날 수 있다. 어느 호출에서 비롯됐는지 확인하려면 호출마다 반환값과 실행 순서를 함께 남긴다." },
] as const;

function rows(last: string) {
  return [
    { host: "실행 요청", hostSub: "블록 수와 크기 전송", device: "작업표를 받음", deviceSub: "", at: 0 },
    { host: "cuda\u200bGetLastError", hostSub: "잘못된 실행 설정 확인", device: "계산 진행", deviceSub: "비동기", at: 1 },
    { host: "다음 코드", hostSub: "계속 진행(가정)", device: "접근 오류 발생", deviceSub: "(가정)", at: 2 },
    { host: last, hostSub: "여기서 앞선 오류가 보일 수 있음", device: "", deviceSub: "", at: 3 },
  ];
}

export default function AsyncErrorViz() {
  return (
    <SceneShell
      eyebrow="오류를 보는 시점"
      title="오류는 실행 요청 직후와 완료를 기다리는 지점에서 확인한다"
      description="시간은 위에서 아래로 흐른다. 왼쪽은 주 프로그램이고 오른쪽은 장치다. 아직 이르지 않은 시점은 흐리게 표시했다."
      ariaLabel="실행 요청과 오류 확인, 비동기 접근 오류와 완료 대기의 순서"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const reached = Math.min(active, 3);
        const list = rows(scene.last);
        return (
          <div>
            <div className="grid grid-cols-2 gap-2 pb-1 text-xs font-semibold text-muted-foreground">
              <span>주 프로그램</span>
              <span>장치</span>
            </div>
            <div className="space-y-2">
              {list.map((row) => {
                const on = row.at <= reached;
                const current = row.at === reached;
                const isError = row.at === 2;
                return (
                  <div key={row.at} className={`grid grid-cols-2 gap-2 ${on ? "" : "opacity-30"}`}>
                    <div className={`min-w-0 rounded-lg border px-2 py-2 ${current && !isError ? "border-primary" : "border-border/70"}`}>
                      <strong className="block break-words text-xs leading-5">{row.host}</strong>
                      <span className="block text-xs leading-5 text-muted-foreground">{row.hostSub}</span>
                    </div>
                    <div className={`min-w-0 rounded-lg border px-2 py-2 ${row.device ? (isError && on ? "border-red-600" : "border-border/70") : "border-transparent"}`}>
                      <strong className={`block text-xs leading-5 ${isError && on ? "text-red-700 dark:text-red-400" : ""}`}>{row.device}</strong>
                      <span className="block text-xs leading-5 text-muted-foreground">{row.deviceSub}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      }}
    />
  );
}
