import TcpSceneShell from "./TcpSceneShell";

/**
 * 본문 대응: #socket-creation, #dial-listen — listen은 bind 뒤 실제 address를 NewAddress로 알린다.
 * backlog 1024는 아직 accept되지 않은 연결의 OS queue 요청값(실제 길이는 OS가 제한할 수 있음)이며 established limit가 아니다.
 * accept된 stream은 remote PeerId를 모르는 inbound candidate이고, admission limit와 handshake timeout을 거친 뒤에만 established peer로 센다.
 */
const STAGES = [
  { id: "bind", title: "bind", sub: "port 0이면 OS가 고름 → NewAddress" },
  { id: "backlog", title: "OS backlog queue", sub: "아직 accept 안 됨 · 요청값 1024" },
  { id: "candidate", title: "inbound candidate", sub: "accept됨 · remote PeerId 모름" },
  { id: "established", title: "established peer", sub: "handshake 통과 · PeerId 확인" },
] as const;

const SCENES = [
  {
    label: "bind 뒤에 주소가 정해짐",
    summary: "/tcp/0 요청 → NewAddress",
    note: "포트 0을 요청하면 운영체제가 실제 포트를 고른다. 바인딩 뒤에야 알 수 있는 이 주소를 리스너가 NewAddress로 알린다.",
    at: 0,
    counted: false,
  },
  {
    label: "accept를 기다리는 줄",
    summary: "backlog 1024는 요청값",
    note: "backlog는 운영체제에 들어왔지만 아직 애플리케이션이 accept하지 않은 연결의 대기열이다. 1024는 요청한 크기이고 운영체제가 제한할 수 있다. 애플리케이션이 유지할 연결 수는 따로 제한한다.",
    at: 1,
    counted: false,
  },
  {
    label: "accept는 peer가 아님",
    summary: "PeerId 모르는 candidate",
    note: "accept로 받은 스트림은 아직 PeerId를 모르는 연결 후보다. 이때 수락 한도와 핸드셰이크 제한 시간이 적용된다. 대기열이 커도 동시 처리 수와 메모리를 따로 관리해야 한다.",
    at: 2,
    counted: false,
  },
  {
    label: "handshake를 통과해야 셈",
    summary: "established peer 수에 포함",
    note: "수락 한도와 제한 시간을 지키고 핸드셰이크를 마쳐야 연결된 상대로 센다. 과부하 때는 대기 중인 연결 수와 성립한 연결 수를 나눠 본다.",
    at: 3,
    counted: true,
  },
] as const;

export default function InboundAdmissionViz() {
  return (
    <TcpSceneShell
      eyebrow="inbound 연결의 단계"
      title="수락한 연결과 확인한 상대를 따로 센다"
      description="1번은 연결을 받기 전에 한 번 거치는 준비다. 2~4번은 들어오는 연결 하나가 지나는 단계다. 굵은 테두리가 현재 단계다. 단계마다 다른 한도가 적용된다."
      ariaLabel="bind, OS backlog, inbound candidate, established peer 네 단계를 지나는 inbound 연결"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        return (
          <div className="min-w-0 space-y-3">
            <ol className="grid grid-cols-1 gap-2 sm:grid-cols-4">
              {STAGES.map((stage, index) => {
                const here = index === scene.at;
                const passed = index < scene.at;
                return (
                  <li
                    key={stage.id}
                    className="rounded-lg bg-background px-3 py-2 text-xs"
                    style={{
                      border: here ? "1.25px solid #2563eb" : passed ? "1px solid #94a3b8" : "1px dashed #cbd5e1",
                    }}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span className={`font-semibold ${here ? "text-[#1d4ed8] dark:text-[#93c5fd]" : ""}`}>{index + 1}. {stage.title}</span>
                      <span className="font-mono text-[11px] text-muted-foreground">{here ? "● 여기" : passed ? "지남" : ""}</span>
                    </span>
                    <span className="mt-0.5 block text-muted-foreground">{stage.sub}</span>
                  </li>
                );
              })}
            </ol>
            <div className="rounded-md border border-border bg-muted/30 px-3 py-1.5 text-xs">
              <span className="text-muted-foreground">established peer 수에 포함: </span>
              <span className="font-mono font-bold">{scene.counted ? "예" : "아니오"}</span>
            </div>
          </div>
        );
      }}
    />
  );
}
