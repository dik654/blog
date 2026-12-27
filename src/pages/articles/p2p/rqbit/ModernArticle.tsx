import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { RqbitPipelineViz, RqbitRangeViz } from "./viz/ModernRqbitViz";
import FastResumeSampleViz from "./viz/FastResumeSampleViz";
import PieceStateViz from "./viz/PieceStateViz";
import PieceStealOrderViz from "./viz/PieceStealOrderViz";

export default function ModernRqbitArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            rqbit v9.0.1 · 커밋 a499d2f · 비트토렌트 v1 다운로드
          </p>
          <h2 className="text-3xl font-bold tracking-tight">
            디스크에 쓴 조각은 언제 읽을 수 있을까?
          </h2>
          <RqbitPipelineViz />
        </header>
        <p className="text-lg leading-8">
          러스트로 만든 비트토렌트 클라이언트 rqbit는 연결한 피어 중 한 곳에 조각 하나를 맡긴다. 그 피어에게 16 KiB씩 받아 조각을 채운 뒤 전체의 SHA-1 값이 맞아야 조각을 가졌다고 표시하고(HAVE) 대기 중인 파일 스트림에 알린다.
        </p>
        <p>
          앞 글의 700 KiB짜리 토렌트를 다시 보자. 조각 번호는 0부터 시작하고 한 조각의 길이는 256 KiB다. 400 KiB부터 200 KiB를 읽으려면 1번과 2번 조각이 필요하다. 피어 A가 1번 조각을 받는 데 너무 오래 걸리면 B가 그 일을 이어받을 수 있다. B가 보낸 블록을 모두 디스크에 써도 스트림은 아직 기다린다.
        </p>
        <p>
          <code>check_piece</code>로 그 조각이 맞는지 확인하고 검증을 마쳤다고 표시해야 읽기를 이어 간다.
        </p>
        <p>
          메타정보와 트래커, DHT와 조각별 해시의 역할은 <a className="text-primary hover:underline" href="/cs/p2p/bittorrent#overview">비트토렌트 글</a>에서 설명했다. 여기서는 rqbit 9.0.1의 <code>PieceTracker</code>와 피어별 작업, <code>FileOps</code>와 <code>FileStream</code>에서 조각의 상태가 어떻게 달라지는지 따라간다.
        </p>
      </section>

      <section id="peer-piece" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">01 · 피어 후보와 조각 담당자</p>
          <h2 className="mt-2 text-2xl font-bold">
            A에게 맡긴 조각을 B에게 언제 넘길까?
          </h2>
          <PieceStealOrderViz />
        </header>
        <p>
          DHT와 트래커, 피어 간 주소 교환(PEX)으로 얻은 IP 주소와 포트 번호는 후보 대기열인 <code>peer_queue</code>에 들어간다. 허용한 피어 수 안에서 연결하고 핸드셰이크와 비트필드를 처리해야 실제 통신할 피어가 된다. 전송이 막힌 상태(choke)에서는 새 조각을 배정하지 않는다. 연결이 끊어지면 일정 시간 기다린 뒤 다시 후보로 넣을 수 있다. 재시도 한도를 다 쓰면 피어 목록에서 뺀다.
        </p>
        <p>
          <code>PieceTracker</code>는 조각마다 이미 보유(HAVE), 대기(QUEUED), 진행 중(IN_FLIGHT), 필요 없음(NOT_NEEDED) 가운데 한 가지 상태만 둔다. 진행 중인 조각에는 담당 피어와 시작 시각을 적는다. 내려받기를 일시 정지하면 진행 중인 조각을 대기열로 돌린 뒤 <code>ChunkTracker</code>로 바꾼다. 끝난 작업이 조각을 계속 차지하지 않게 하기 위해서다.
        </p>
        <p>
          B가 조각 하나를 받는 데 평균 4초 걸린다고 하자. 먼저 다른 피어가 40초 이상 붙잡고 있는 조각 중 B가 넘겨받을 수 있는 것이 있는지 살핀다. 없으면 실행 중인 스트림이 곧 읽을 조각을 먼저 보고 일반 대기열을 확인한다. 그래도 일이 없으면 다른 피어에게 맡긴 지 12초 이상 된 조각을 다시 살핀다.
        </p>
        <p>
          이 순서에 쓰인 10배와 3배는 rqbit v9.0.1이 정한 값이다. 다른 비트토렌트 클라이언트는 다른 기준을 쓸 수 있다.
        </p>
        <CalculationWalkthrough
          title="rqbit 9.0.1이 조각 담당자를 바꾸는 기준"
          question="평균 4초가 걸리는 B는 A가 44초째 맡은 1번 조각을 넘겨받을까?"
          scope="PieceTracker::acquire_piece가 처음 적용하는 10배 기준만 계산한다. B가 1번 조각을 가졌고 그 조각의 쓰기 잠금을 얻을 수 있다고 본다."
          steps={[
            {
              label: "B의 평균 소요 시간을 구한다",
              expression: "B average = 4 s",
              result: "기준 4초",
              reason: "새로 담당할 B가 한 조각을 받는 데 걸린 시간을 기준으로 한다.",
            },
            {
              label: "처음 적용할 시간 기준을 구한다",
              expression: "4 s × 10 = 40 s",
              result: "평균의 10배인 40초",
              reason: "대기열에서 새 조각을 찾기 전에 유난히 오래 걸리는 작업부터 확인한다.",
            },
            {
              label: "A가 맡은 시간을 기준과 비교한다",
              expression: "44 s ≥ 40 s",
              result: "담당을 바꿀 후보",
              reason: "B의 비트필드에서 보유 여부를 확인하고 can_steal의 잠금 조건도 통과해야 한다.",
            },
            {
              label: "담당자를 바꾸고 시간을 다시 잰다",
              expression: "owner: A → B, started = now",
              result: "B가 1번 조각 담당",
              reason: "A에게 보낸 같은 조각의 요청을 취소하고 B의 작업을 추적한다.",
            },
          ]}
          conclusion="여기서는 평균의 10배를 넘어 B가 바로 1번 조각을 넘겨받는다. 39초였다면 먼저 스트림이 곧 읽을 조각과 일반 대기열을 확인한다. 새 일이 없을 때만 마지막으로 3배 기준을 적용한다."
          caveats={[
            "아직 평균 시간을 모르면 담당을 바꾸는 계산은 건너뛴다.",
            "시간이 오래 걸린다는 이유만으로 데이터가 손상됐다고 판단할 수 없다. 해시는 뒤에서 따로 검사한다.",
          ]}
        />
        <AlgorithmBlock
          title="B에게 다음 조각을 배정하는 순서"
          input={[
            "peer = B, average_piece_time = 4 s",
            "B.bitfield + active stream priority pieces",
            "PieceTracker { queued, inflight(owner, started) }",
          ]}
          steps={[
            {
              code: "return None if B is choked",
              note: "후보로 등록하거나 연결만 마쳐서는 요청할 수 없다.",
            },
            {
              code: "try_steal(peer=B, threshold=10×average)",
              note: "B가 가진 조각 중 쓰기 잠금을 얻을 수 있고 가장 오래 걸린 작업을 찾는다.",
            },
            {
              code: "else reserve first stream_priority piece B has",
              note: "여러 FileStream이 곧 읽을 조각을 번갈아 꺼내 먼저 제시한다.",
            },
            {
              code: "else reserve first queued piece B has",
              note: "선택한 파일의 일반적인 다운로드 순서대로 아직 담당이 없는 조각을 찾는다.",
            },
            {
              code: "else try_steal(peer=B, threshold=3×average)",
              note: "새 작업이 없으면 시간을 덜 엄격하게 적용해 진행 중인 작업을 한 번 더 확인한다.",
            },
            {
              code: "on Stolen(piece, A): notify A and cancel A requests",
              note: "PieceTracker의 잠금을 푼 뒤 피어 표를 갱신한다. 잠금 순서가 서로 뒤엉켜 작업이 멈추는 일을 피하기 위해서다.",
            },
          ]}
          output="Reserved(piece) · Stolen(piece, from_peer) · NoneAvailable"
        />
        <p>
          v9.0.1은 블록마다 몇 번째 시도인지 번호를 붙이지 않는다. 대신 취소 요청을 보낸 횟수만큼 <code>late_cancelled_request_tolerance</code>를 늘린다. 이 범위에서 뒤늦게 도착한 블록은 쓰지 않고 무시한다. 허용 횟수를 넘긴 뒤 요청하지 않은 블록이 오면 피어 오류로 처리한다.
        </p>
        <p>
          디스크에 쓰기 직전에도 PieceTracker에 적힌 현재 담당자와 보낸 피어가 같은지 다시 확인한다. 이전 담당자가 뒤늦게 보낸 바이트가 새 담당자의 버퍼에 섞이지 않도록 한다.
        </p>
        <div id="paper-rqbit-live-v901">
          <CitationBlock
            source="rqbit v9.0.1 — piece_tracker.rs · torrent_state/live/mod.rs"
            citeKey={1}
            type="code"
            href="https://github.com/ikatson/rqbit/blob/v9.0.1/crates/librqbit/src/piece_tracker.rs"
          >
            <p><strong>문제</strong> 여러 피어가 한 조각을 중복해서 맡지 않게 하고 실패하거나 일시 정지하거나 담당이 느려지면 작업을 다시 배정한다.</p>
            <p><strong>기여</strong> 조각의 네 상태와 10배 기준, 새 작업 예약, 3배 기준의 적용 순서와 담당자 변경을 구현한다.</p>
            <p><strong>전제</strong> rqbit v9.0.1 태그의 커밋 a499d2f에서 비트토렌트 v1 다운로드 경로와 세션 설정을 기준으로 한다.</p>
            <p><strong>근거 범위</strong> 한 프로세스 안에서 조각을 맡기고 피어별 요청 순서를 정하는 과정까지 다룬다.</p>
            <p><strong>별도 확인</strong> 상대의 정직성과 일정한 처리량을 보장하지 않는다. 모든 상황에서 이 시간 기준이 가장 좋다고 볼 수도 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="piece-verify" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 블록 수신과 조각 검증</p>
          <h2 className="mt-2 text-2xl font-bold">
            마지막 블록을 쓴 뒤 조각 전체를 확인한다
          </h2>
          <PieceStateViz />
        </header>
        <p>
          rqbit가 블록을 부르는 이름은 청크(chunk)다. <code>CHUNK_SIZE</code>는 16,384바이트다. 피어 하나에 보내고 응답을 기다리는 요청은 기본 128개까지다. 확장 핸드셰이크에서 받은 <code>reqq</code>가 양수이고 128보다 작으면 그 값으로 줄인다. 따라서 기본 설정에서 응답을 기다리는 데이터양의 상한은 128 × 16 KiB = 2 MiB다. 실제 양은 남은 조각과 전송 중단 여부, 응답과 설정에 따라 더 작을 수 있다.
        </p>
        <p>
          piece 메시지가 도착하면 rqbit는 조각의 쓰기 잠금을 얻고 저장소에 블록을 쓴다. <code>mark_chunk_downloaded</code>가 Completed를 돌려주면 PieceTracker의 진행 중인 조각 목록에서 해당 항목을 뺀다. 이어서 <code>FileOps::check_piece</code>가 조각의 바이트를 읽고 SHA-1 값을 메타정보와 대조한다. 한 조각이 파일 여러 개에 걸쳐 있으면 그 구간도 이어서 읽는다.
        </p>
        <p>
          일치하면 <code>mark_piece_hash_ok</code>를 호출한 뒤 검증한 바이트 수와 조각 수를 늘린다. 파일을 읽을 준비가 됐는지 갱신하고 대기 중인 스트림을 깨우며 다른 피어에게 HAVE로 알린다. 다르면 <code>mark_piece_hash_failed</code>가 조각을 대기열로 보내고 현재 피어의 작업을 오류로 끝낸다. 해시 하나로 어느 바이트가 틀렸는지 알 수 없으므로 조각 전체를 다시 받는다.
        </p>
        <CalculationWalkthrough
          title="피어 한 곳에서 응답을 기다리는 데이터양의 상한"
          question="16 KiB씩 128개를 요청하면 얼마나 많은 데이터가 올 수 있을까?"
          scope="rqbit v9.0.1의 CHUNK_SIZE와 DEFAULT_PEER_REQUEST_WINDOW만 곱한다. 통신 헤더와 TCP·uTP에 드는 비용, 응답 시점은 제외한다."
          steps={[
            {
              label: "한 블록의 바이트 수를 확인한다",
              expression: "16 KiB = 16 × 1,024 B",
              result: "16,384 B",
              reason: "rqbit가 사용하는 블록 크기와 비트토렌트 요청 크기를 바이트로 맞춘다.",
            },
            {
              label: "기본 요청 수를 곱한다",
              expression: "16 KiB × 128",
              result: "2,048 KiB",
              reason: "응답이 오기 전에 동시에 추적할 수 있는 요청 수다.",
            },
            {
              label: "MiB로 환산한다",
              expression: "2,048 KiB ÷ 1,024",
              result: "2 MiB",
              reason: "피어 하나에서 받을 데이터양의 상한을 읽기 쉬운 단위로 바꾼다.",
            },
          ]}
          conclusion="기본 설정에서 계산한 상한은 피어당 2 MiB다. 전체 메모리 사용량이나 실제 통신량은 따로 측정해야 한다."
          caveats={[
            "상대가 알린 reqq가 0보다 크고 128보다 작으면 요청 수도 줄어든다.",
            "마지막 블록의 길이와 이미 받은 조각, 취소와 시간 초과에 따라 실제로 대기 중인 양은 달라진다.",
          ]}
        />
        <div id="paper-rqbit-file-ops-v901">
          <CitationBlock
            source="rqbit v9.0.1 — file_ops.rs · live piece completion"
            citeKey={2}
            type="code"
            href="https://github.com/ikatson/rqbit/blob/v9.0.1/crates/librqbit/src/file_ops.rs"
          >
            <p><strong>문제</strong> 저장소에 모은 블록들이 메타정보가 지정한 조각과 일치하는지 판정한다.</p>
            <p><strong>기여</strong> 여러 파일에 걸친 범위의 SHA-1 값을 구해 기대값과 비교한 뒤 일치 여부에 따라 상태를 바꾼다.</p>
            <p><strong>전제</strong> 비트토렌트 v1 메타정보와 Lengths, FileStorage의 대응 관계가 같은 토렌트에 속한다고 가정한다.</p>
            <p><strong>근거 범위</strong> 다운로드 중 한 조각을 다 받았을 때 무결성을 확인하는 과정만 다룬다.</p>
            <p><strong>별도 확인</strong> 배포자의 신원이나 악성 코드 유무, 디스크 동기화(fsync) 완료 여부는 따로 확인해야 한다. 새 설계에서 SHA-1을 써도 된다는 근거로 삼을 수 없다.</p>
          </CitationBlock>
        </div>
      </section>

      <section id="range-release" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 검증한 구간 읽기와 재시작</p>
          <h2 className="mt-2 text-2xl font-bold">
            400 KiB부터 200 KiB를 읽을 때 왜 두 조각이 필요할까?
          </h2>
          <RqbitRangeViz />
        </header>
        <p>
          rqbit는 파일 ID 하나로 <code>FileStream</code>을 만든다. HTTP 요청 처리기처럼 이 스트림을 쓰는 쪽에서는 파일 안의 원하는 위치로 옮겨 읽을 수 있다. 스트림 하나가 여러 파일을 자동으로 잇지는 않는다. 토렌트의 조각 번호를 구하려면 토렌트 안에서 그 파일이 시작하는 위치에 파일 내부 위치를 더한다.
        </p>
        <ExplainedFormula
          question="파일 안의 위치 o부터 n바이트를 읽을 때 어느 조각까지 필요할까?"
          idea="파일의 시작 위치 A를 더해 첫 바이트와 마지막으로 읽을 바이트를 토렌트 전체 기준으로 나타낸다. 두 값을 조각 길이 L로 나누고 소수점 아래를 버린다."
          formula={String.raw`p_{first}=\operatorname{floor}\!\left(\frac{A+o}{L}\right),\quad p_{last}=\operatorname{floor}\!\left(\frac{A+o+n-1}{L}\right)`}
          mobileFormula={String.raw`\begin{aligned}p_{first}&=\lfloor(A+o)/L\rfloor\\p_{last}&=\lfloor(A+o+n-1)/L\rfloor\end{aligned}`}
          annotatedFormula={String.raw`\begin{gathered}
\underbrace{p_{first}}_{\text{첫 조각}}=\operatorname{floor}\!\left(\frac{\underbrace{A}_{\text{파일 시작 위치}}+\underbrace{o}_{\text{파일 내 위치}}}{\underbrace{L}_{\text{조각 길이}}}\right)\\
\underbrace{p_{last}}_{\text{마지막 조각}}=\operatorname{floor}\!\left(\frac{A+o+\underbrace{n}_{\text{읽을 바이트 수}}-1}{L}\right)
\end{gathered}`}
          operations={[
            { expression: String.raw`A+o`, annotation: ["파일 안의 위치를 토렌트 전체의 위치로 바꾼다.", "예시에서는 첫 파일이므로 A=0이다."] },
            { expression: String.raw`A+o+n-1`, annotation: ["끝 위치 직전의 바이트가 마지막으로 읽을 바이트다.", "600 KiB에서 1바이트를 빼면 614,399바이트다."] },
            { expression: String.raw`\operatorname{floor}(byte/L)`, annotation: ["조각 번호는 0부터 센다.", "400 KiB 위치는 1번, 600 KiB 직전은 2번 조각이다."] },
          ]}
          terms={[
            { symbol: "A", name: "file absolute start", description: "토렌트 전체 바이트열에서 이 파일이 시작하는 위치다." },
            { symbol: "o", name: "file offset", description: "파일 안에서 호출자가 읽기를 시작할 위치다. 0부터 센다." },
            { symbol: "n", name: "read length", description: "읽을 바이트 수다. n=0이면 식을 쓰지 않고 빈 요청으로 처리한다." },
            { symbol: "L", name: "piece length", description: "메타정보에서 정한 조각 길이다. 마지막 조각은 더 짧을 수 있다." },
          ]}
          assumptions={[
            "n은 양수이고 o+n은 파일 길이를 넘지 않아야 한다. 정수 계산에서 오버플로가 생기지 않는다고 가정한다.",
            "예시의 파일은 토렌트의 시작 위치 A=0에서 출발한다.",
            "비트토렌트 v1에서 한 조각이 여러 파일에 걸칠 수 있다. FileStream은 요청한 파일의 바이트만 돌려준다.",
          ]}
          interpretation="A=0, o=400 KiB, n=200 KiB, L=256 KiB이면 첫 조각은 1번, 마지막 조각은 2번이다. 두 조각을 모두 검증해야 요청한 전체 구간을 반환할 수 있다."
        />
        <CalculationWalkthrough
          title="[400, 600) KiB를 조각 번호로 바꾸는 계산"
          question="왜 1번과 2번 조각을 모두 기다려야 할까?"
          scope="첫 파일이 토렌트의 시작점에 있고 전체 길이는 700 KiB다. [400, 600) KiB 구간을 읽는다."
          steps={[
            {
              label: "마지막으로 읽을 바이트 위치를 구한다",
              expression: "600 × 1,024 − 1",
              result: "614,399바이트",
              reason: "600 KiB 위치의 바이트부터는 요청한 구간에 들지 않는다. 599 KiB는 마지막 1 KiB 구간의 시작점이다.",
            },
            {
              label: "첫 바이트가 든 조각을 찾는다",
              expression: "floor(400 ÷ 256)",
              result: "piece 1",
              reason: "1번 조각은 [256, 512) KiB 구간이다.",
            },
            {
              label: "마지막 바이트가 든 조각을 찾는다",
              expression: "floor(614399 ÷ 262144)",
              result: "piece 2",
              reason: "2번 조각은 이 토렌트에서 [512, 700) KiB 구간이다.",
            },
            {
              label: "필요한 연속 조각 수를 센다",
              expression: "2 - 1 + 1",
              result: "2조각",
              reason: "양 끝의 조각을 모두 세므로 차이에 1을 더한다.",
            },
          ]}
          conclusion="1번 조각만 있으면 먼저 112 KiB를 읽고 다음에 읽기를 요청할 때 Pending으로 기다린다. 2번 조각의 해시를 확인해 대기 중인 스트림을 깨우면 남은 88 KiB를 읽는다."
          caveats={[
            "poll_read 한 번으로는 현재 조각의 끝과 파일 끝, 호출자의 버퍼 한도 중 가장 가까운 곳까지만 읽는다.",
            "이 계산으로는 읽을 수 있는 구간을 알아낸다. HTTP 권한과 응답 캐시 정책은 따로 정한다.",
          ]}
        />
        <FastResumeSampleViz />
        <p>
          다운로드 중에는 새로 받은 조각마다 해시를 확인한다. 프로세스를 재시작할 때는 빠른 재개(fast-resume) 옵션을 켜면 전에 보유했던 조각 중 일부를 골라 검사한다. 기본 설정은 꺼짐(<code>SessionOptions.fastresume: false</code>)이고 명령줄에서는 실험 기능인 <code>--fastresume</code>으로 켠다. v9.0.1은 보유한 조각이 있는 파일마다 한 조각 이상을 고른다. 나머지는 표본을 뽑아 점차 낮은 확률로 검사한다.
        </p>
        <p>
          표본 검사 중 읽기 오류가 나면 저장한 비트필드를 지우고 전체 복구로 돌아간다. 따라서 재시작 직후 곧바로 읽을 수 있어도 이번에 디스크의 모든 바이트를 다시 검사했다고 볼 수는 없다.
        </p>
        <div id="paper-rqbit-streaming-v901">
          <CitationBlock
            source="rqbit v9.0.1 — streaming.rs · initializing.rs"
            citeKey={3}
            type="code"
            href="https://github.com/ikatson/rqbit/blob/v9.0.1/crates/librqbit/src/torrent_state/streaming.rs"
          >
            <p><strong>문제</strong> 다운로드 중인 파일에서 아직 없는 조각을 기다리고 재시작에 드는 시간을 줄인다.</p>
            <p><strong>기여</strong> FileStream에서 조각이 준비될 때까지 기다리고 깨우는 동작, 여러 스트림이 읽을 조각을 번갈아 배정하는 순서와 빠른 재개의 표본 검사를 구현한다.</p>
            <p><strong>전제</strong> rqbit v9.0.1의 저장소와 메타정보, 이전에 저장한 비트필드가 같은 세션 디렉터리에 속한다고 가정한다.</p>
            <p><strong>근거 범위</strong> 파일 하나에서 읽을 수 있는 구간을 확인하고 초기화할 때 보유 상태를 복구하는 과정까지 다룬다.</p>
            <p><strong>별도 확인</strong> 재시작할 때마다 전체를 다시 검증하는 일이나 HTTP 권한, 디스크 내구성, 최종 수신자의 수령까지 보장하지 않는다.</p>
          </CitationBlock>
        </div>
      </section>
    </article>
  );
}
