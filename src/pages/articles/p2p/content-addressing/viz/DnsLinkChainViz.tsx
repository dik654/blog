import SceneShell from "./SceneShell";

/**
 * 본문 대응: #resolution "DNSLink가 다른 DNSLink나 IPNS 경로를 가리킬 수도 있다" 문단.
 * 이름을 한 번씩 풀 때마다 뒤의 경로는 그대로 들고 가고, 마지막 최종 CID에 다시 붙인다.
 * docs.example → /ipns/k51… → /ipfs/C_root2 연쇄와 /guide/intro.md 경로는 설명용 가정.
 */
interface Row {
  step: string;
  from: string;
  to: string;
  who: string;
}

const PATH = "/guide/intro.md";

const CHAIN: readonly Row[] = [
  { step: "요청", from: "docs.example/guide/intro.md", to: `경로 ${PATH} 보관`, who: "게이트웨이가 이름 docs.example과 경로를 나눔" },
  { step: "1단계", from: "_dnslink.docs.example TXT", to: "/ipns/k51…", who: "DNS 영역 운영 권한으로 설정" },
  { step: "2단계", from: "/ipns/k51… 레코드", to: "/ipfs/C_root2", who: "이름에 맞는 키로 서명 확인 (seq 8)" },
  { step: "도달", from: "/ipfs/C_root2", to: `/ipfs/C_root2${PATH}`, who: "블록을 받아 각각 CID와 대조" },
];

const LOOP: readonly Row[] = [
  { step: "요청", from: "docs.example/guide/intro.md", to: `경로 ${PATH} 보관`, who: "게이트웨이가 이름 docs.example과 경로를 나눔" },
  { step: "1단계", from: "_dnslink.docs.example TXT", to: "/ipns/a.example", who: "다른 DNSLink 이름 (가정)" },
  { step: "2단계", from: "_dnslink.a.example TXT", to: "/ipns/docs.example", who: "다시 처음 이름 (가정)" },
  { step: "한도", from: "docs.example → a.example → …", to: "더 따라가지 않음", who: "조회 횟수 한도에서 멈춤 · CID 없음" },
];

const SCENES = [
  { label: "이름과 경로를 나눈다", summary: `남은 경로 ${PATH}`, shown: 1, loop: false, note: "설명용 이름과 경로를 가정한다. 게이트웨이는 요청을 docs.example과 그 뒤의 경로로 나눈다. 이름을 따라가는 동안 그 경로는 그대로 남는다." },
  { label: "DNSLink가 IPNS 경로를 가리킨다", summary: "docs.example → /ipns/k51…", shown: 2, loop: false, note: "이 예에서는 TXT 레코드가 /ipfs/C_root2 대신 IPNS 경로를 가리킨다고 가정한다. 최종 CID를 얻으려면 한 번 더 조회해야 한다." },
  { label: "IPNS에서 최신 CID를 고른다", summary: "/ipns/k51… → /ipfs/C_root2", shown: 3, loop: false, note: "서명과 유효 기간을 확인한 뒤 seq 8 레코드를 고른다. DNS 영역을 운영할 권한과 IPNS에 서명할 권한은 각각 확인해야 한다." },
  { label: "CID 뒤에 경로를 다시 붙인다", summary: `/ipfs/C_root2${PATH}`, shown: 4, loop: false, note: "최종 CID 뒤에 앞서 보관한 경로를 붙인다. 이제 제공자를 찾아 블록을 요청할 수 있다. 받은 블록은 각각 CID와 대조한다." },
  { label: "두 이름이 서로를 가리킬 때", summary: "조회 횟수 한도에서 멈춤", shown: 4, loop: true, note: "두 DNSLink가 서로를 가리키면 최종 CID에 닿을 수 없다. 게이트웨이는 조회 횟수에 한도를 둔다. 이 예에서는 구체적인 횟수를 정하지 않았다." },
] as const;

export default function DnsLinkChainViz() {
  return (
    <SceneShell
      eyebrow="DNSLink 재귀 해석"
      title="이름을 따라가며 찾은 CID 뒤에 원래 경로를 붙인다"
      description="왼쪽에는 읽은 이름이나 레코드가, 오른쪽에는 그 결과가 나온다. 이름과 경로, 연결 순서는 설명을 위한 가정이다."
      ariaLabel="DNSLink가 IPNS를 거쳐 최종 CID에 닿을 때 경로를 보존하는 과정과 이름이 순환할 때의 조회 한도"
      scenes={SCENES}
      render={(active) => {
        const scene = SCENES[active];
        const rows = scene.loop ? LOOP : CHAIN;
        return (
          <ol className="grid gap-1.5">
            {rows.map((row, index) => {
              const visible = index < scene.shown;
              const current = index === scene.shown - 1;
              const stop = scene.loop && index === rows.length - 1;
              return (
                <li
                  key={row.step}
                  className={`grid min-h-[3.25rem] grid-cols-[2.75rem_minmax(0,1fr)] items-center gap-2 rounded-lg border px-3 py-1.5 text-xs leading-5 sm:text-sm ${
                    !visible ? "border-dashed border-border/50" : stop ? "border-red-600" : current ? "border-primary" : "border-border"
                  }`}
                >
                  <span className={`font-semibold ${visible ? "" : "text-muted-foreground/50"}`}>{row.step}</span>
                  {visible ? (
                    <div className="min-w-0">
                      <p className="font-mono [overflow-wrap:anywhere]">
                        {row.from} <span className="text-muted-foreground">→</span>{" "}
                        <span className={stop ? "font-bold text-red-700 dark:text-red-400" : "font-bold"}>{row.to}</span>
                      </p>
                      <p className="text-muted-foreground">{row.who}</p>
                    </div>
                  ) : (
                    <span className="text-muted-foreground/50">아직 풀지 않음</span>
                  )}
                </li>
              );
            })}
          </ol>
        );
      }}
    />
  );
}
