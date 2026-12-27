import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 장 층(1권 2부 1장 커널이 자원을 나눈다) 흐름. 부 층의 이 장 칸을 확대한 것이라 zoom.origin이 그 상자 가운데(222, 25)다.
 * 장면 i ↔ 본문 절: linux-kernel-process-syscall-scheduler, linux-containers-cgroup-namespace, linux-vfs-mount-page-cache-fsync, linux-network-interface-route-netfilter-dns, linux-observability-proc-psi-perf-ebpf, linux-sre-metrics-slo-safe-change (맨 앞 장면은 도입, target null).
 * 숫자는 해당 절 글의 값이다: 가중치 335·1024·24.7%, quota 50ms/100ms·12.5ms·87.5ms, 30초·10%, DNS 8번·2번, 40%·PSI 25%, 99.9%·43.2분·1%→10%→50%.
 */
const ZOOM = { path: ["Cloud", "1권", "커널"], origin: { x: 222, y: 25 } } as const;
const REQ = (role: string, tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "req", label: "요청 하나", role, x: C[0], y: R[0], tone });
const A1 = (role = "task와 순서", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a1", label: "CPU 나누기", role, x: C[1], y: R[0], tone });
const A2 = (role = "cgroup", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a2", label: "격리·한도", role, x: C[1], y: R[1], tone });
const A3 = (role = "page cache", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a3", label: "파일 쓰기", role, x: C[0], y: R[1], tone });
const A4 = (role = "이름과 길", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a4", label: "패킷 경로", role, x: C[0], y: R[2], tone });
const A5 = (role = "누적 숫자", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a5", label: "관측", role, x: C[1], y: R[2], tone });
const A6 = (role = "SLO와 배포", tone: ShortNode["tone"] = "muted"): ShortNode => ({ id: "a6", label: "안전한 변경", role, x: C[1], y: R[3], tone });

export const CLOUD_CHAPTER_LINUX_KERNEL_BASICS_FLOW_SHORT: ShortExplainerSpec = {
  id: "cl-kernel",
  tag: "커널과 자원",
  question: "커널은 자원을 어떻게 나눌까?",
  scenes: [
    {
      label: "도착",
      title: "서버에 닿은 요청이 커널의 자원을 쓴다",
      subtitle: "커널을 여섯 걸음으로",
      diagram: {
        nodes: [REQ("서버에 도착", "accent"), A1(), A2(), A3(), A4(), A5(), A6()],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**는 서버 안에서 CPU, 한도, 파일, 패킷을 차례로 만난다",
      narration: "요청 하나가 서버에 닿으면 CPU 나누기로 순서를 받고, 격리·한도 안에서 돌며, 파일 쓰기와 패킷 경로를 거친다. 그 흔적을 관측으로 읽은 뒤에야 안전한 변경을 할 수 있다.",
      mentions: ["요청 하나", "CPU 나누기", "격리·한도", "파일 쓰기", "패킷 경로", "관측", "안전한 변경"],
    },
    {
      label: "CPU",
      title: "CPU 40%인데 배치 작업이 느린 까닭",
      subtitle: "R 가운데 누가 CPU에 오를지 고른다",
      diagram: {
        nodes: [REQ("task가 된다"), A1("가중치 몫", "accent"), A2(), A3(), A4(), A5(), A6()],
        edges: [{ from: "req", to: "a1" }],
        pulses: [{ from: "req", to: "a1", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a1"],
      },
      takeaway: "**CPU 나누기**는 task에 상태를 매기고 **가중치 몫**만큼 CPU를 준다",
      narration: "커널은 스레드든 프로세스든 task 하나로 본다. CPU 나누기에서 nice 5 작업의 가중치 335는 nice 0의 1024와 겨루면 24.7%라는 가중치 몫만 받고, load는 R뿐 아니라 D까지 센다.",
      mentions: ["CPU 나누기", "가중치 몫"],
    },
    {
      label: "한도",
      title: "12%만 쓰는 컨테이너가 100ms씩 멈춘다",
      subtitle: "보이는 것과 쓸 수 있는 양을 나눈다",
      diagram: {
        nodes: [REQ("한도 안에서"), A1(), A2("100ms 중 50ms", "accent"), A3(), A4(), A5(), A6()],
        edges: [{ from: "a1", to: "a2" }],
        pulses: [{ from: "a1", to: "a2", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a2"],
      },
      takeaway: "**격리·한도**의 quota는 **100ms 중 50ms**만 돌게 할 수 있다",
      narration: "컨테이너라는 커널 객체는 없고, 보통 프로세스에 cgroup과 namespace, capability를 씌운 것이다. 격리·한도에서 quota가 100ms 중 50ms면 4 스레드는 12.5ms 만에 다 쓰고 87.5ms를 멈춘다.",
      mentions: ["격리·한도", "100ms 중 50ms"],
    },
    {
      label: "파일",
      title: "write()가 성공해도 디스크에는 없을 수 있다",
      subtitle: "page cache에서 장치까지의 길",
      diagram: {
        nodes: [REQ("기록을 쓴다"), A1(), A2(), A3("fsync가 확정", "accent"), A4(), A5(), A6()],
        edges: [{ from: "a2", to: "a3" }],
        pulses: [{ from: "a2", to: "a3", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a3"],
      },
      takeaway: "**파일 쓰기**의 write()는 page cache에서 끝나고 **fsync가 확정**한다",
      narration: "파일 쓰기에서 write()는 page cache에 적고 바로 돌아온다. dirty page는 30초가 지나거나 가용 메모리 10%를 넘으면 내려가며, fsync가 확정하기를 원하면 데이터 writeback과 저널 commit, 장치 flush를 모두 기다려야 한다.",
      mentions: ["파일 쓰기", "fsync가 확정"],
    },
    {
      label: "패킷",
      title: "외부 이름 하나에 DNS를 여덟 번 묻는다",
      subtitle: "이름, 경로, 훅을 지나 소켓까지",
      diagram: {
        nodes: [REQ("밖을 부른다"), A1(), A2(), A3(), A4("DNS 8번", "accent"), A5(), A6()],
        edges: [{ from: "a3", to: "a4" }],
        pulses: [{ from: "a3", to: "a4", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a4"],
      },
      takeaway: "**패킷 경로**는 이름을 주소로, 주소를 길로 바꾸며 **DNS 8번**도 여기서 난다",
      narration: "Pod에서 api.example.com을 부르면 ndots:5 때문에 질의가 DNS 8번까지 늘고, 이름 끝에 점을 붙이면 2번이다. 패킷 경로는 그다음 라우팅과 netfilter 훅을 지나며, conntrack 표가 가득 차면 새 연결의 첫 패킷을 버린다.",
      mentions: ["패킷 경로", "DNS 8번"],
    },
    {
      label: "관측",
      title: "사용률 40%와 느린 p99는 모순이 아니다",
      subtitle: "누적 카운터를 두 번 읽어 뺀다",
      diagram: {
        nodes: [REQ("흔적을 읽힘"), A1(), A2(), A3(), A4(), A5("PSI 25%", "accent"), A6()],
        edges: [{ from: "a4", to: "a5" }],
        pulses: [{ from: "a4", to: "a5", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a5"],
      },
      takeaway: "**관측**은 사용률 40% 옆에서 기다린 시간 **PSI 25%**를 읽는다",
      narration: "4 vCPU 서버의 사용률은 40%로 평평한데 p99는 180ms에서 2초 가까이로 튄다(가정). 관측은 /proc 카운터를 두 번 읽어 빼고, PSI 25%라는 대기 시간을 사용률과 따로 본다.",
      mentions: ["관측", "PSI 25%"],
    },
    {
      label: "변경",
      title: "같은 06:00에 수만 대가 망을 잃었다",
      subtitle: "증상으로 부르고 단계로 바꾼다",
      diagram: {
        nodes: [REQ("약속을 지킴"), A1(), A2(), A3(), A4(), A5(), A6("예산 43.2분", "accent")],
        edges: [{ from: "a5", to: "a6" }],
        pulses: [{ from: "a5", to: "a6", kind: "request" }],
        zoom: ZOOM,
        highlight: ["a6"],
      },
      takeaway: "**안전한 변경**은 **예산 43.2분**을 지키며 단계마다 문을 둔다",
      narration: "30일 99.9% 목표의 오류 예산은 43.2분이다. 안전한 변경은 사용자 증상이 이 예산 43.2분을 깎는 속도로 사람을 부르고, 모든 변경을 한 경로에서 1%, 10%, 50%로 넓힌다.",
      mentions: ["안전한 변경", "예산 43.2분"],
    },
  ],
};
