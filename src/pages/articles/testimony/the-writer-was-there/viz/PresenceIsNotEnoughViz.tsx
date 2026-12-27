import SceneShell from "./SceneShell";

/** 본문 대응: #not-enough. 두 실패와 자기 소개는 요세푸스 『유대 전쟁사』 서문 1절 */
const SCENES = [
  {
    label: "없던 사람",
    summary: "들은 말을 모음",
    note: "첫 번째 실패는 그 일에 관여하지 않은 사람들의 것이다. 저자는 그들이 들은 말을 모아 헛되고 서로 어긋나는 이야기를 만들고 그것을 말재주로 적어 냈다고 쓴다. 자리에 없었다는 것이 실패의 원인이다.",
  },
  {
    label: "있던 사람",
    summary: "거짓된 서술",
    note: "두 번째 실패는 그 자리에 있던 사람들의 것이다. 저자는 현장에 있던 자들도 거짓된 서술을 했다고 적고, 까닭을 로마에 아첨하는 기분이나 유대인을 미워하는 마음에서 찾는다. 그들의 글에는 고발과 찬사가 번갈아 들어 있고 사실의 정확한 진실은 어디에도 없다고 한다.",
  },
  {
    label: "남는 질문",
    summary: "목격만으로는 부족",
    note: "두 실패를 나란히 두면 질문이 남는다. 자리에 있었다는 것으로는 글의 신뢰를 세울 수 없으니, 있었던 사람은 무엇을 더 적어야 할까? 저자가 다음 줄에서 한 일이 그 답이다.",
  },
  {
    label: "자기 자리",
    summary: "양쪽을 거침",
    note: "저자는 자기 이름과 자리를 먼저 적는다. 마티아스의 아들 요셉이며 태생이 히브리인인 제사장으로, 처음에는 로마와 맞서 싸웠고 그 뒤에 벌어진 일에는 있도록 강제되었다는 것이다. 양쪽을 다 거쳤다는 사실이 글머리에 있으니 독자는 치우침의 방향을 짐작할 재료를 먼저 받는다.",
  },
] as const;

const W = 360;
const INK = "#334155";

/** 세로로 쌓는 상자. 휴대폰 폭에서도 가로 스크롤 없이 모두 보인다. */
function Box({ y, color, title, lines, dashed = false }: { y: number; color: string; title: string; lines: readonly string[]; dashed?: boolean }) {
  return (
    <g>
      <rect x={6} y={y} width={W - 12} height={26 + lines.length * 17} rx={8} fill={color} fillOpacity={0.1} stroke={color} strokeWidth={1.25} strokeDasharray={dashed ? "4 3" : undefined} />
      <text x={W / 2} y={y + 18} textAnchor="middle" fontSize={13} fontWeight={700} fill={color}>
        {title}
      </text>
      {lines.map((line, index) => (
        <text key={line} x={W / 2} y={y + 36 + index * 17} textAnchor="middle" fontSize={12} fill={INK}>
          {line}
        </text>
      ))}
    </g>
  );
}

export default function PresenceIsNotEnoughViz() {
  return (
    <SceneShell
      eyebrow="두 실패"
      title="자리에 있었다는 것만으로는 기록의 신뢰가 서지 않는다"
      description="없던 사람은 들은 말을 모아 어긋나는 이야기를 적었고, 있던 사람은 아첨이나 증오 때문에 거짓을 적었다. 저자는 두 실패를 먼저 적고 나서 자기 자리를 밝힌다."
      note="두 실패와 저자의 자기 소개는 요세푸스 『유대 전쟁사』 서문 1절의 것이다. Whiston 영역본으로 읽었다."
      ariaLabel="자리에 없던 사람과 있던 사람의 실패를 각각 보이고 저자가 밝힌 자기 자리를 보이는 그림"
      scenes={SCENES}
      render={(s) => (
        <svg viewBox={`0 0 ${W} 280`} className="mx-auto h-auto w-full max-w-[440px]" role="img" aria-label={SCENES[s].label}>
          <Box y={4} color="#64748b" title="그 일에 관여하지 않은 사람" lines={["들은 말을 모음", "헛되고 서로 어긋나는 이야기", "말재주로 적어 냄"]} />
          {s >= 1 && <Box y={89} color="#dc2626" title="그 자리에 있던 사람" lines={["로마에 아첨하거나 유대인을 미워함", "고발과 찬사가 번갈아 들어감", "거짓된 서술을 적음"]} />}
          {s === 2 && <Box y={180} color={INK} dashed title="있었다는 것만으로는 모자란다" lines={["있었던 사람은 무엇을 더 적어야 할까?"]} />}
          {s === 3 && <Box y={180} color="#0369a1" title="저자가 글머리에 적은 자기 자리" lines={["마티아스의 아들 요셉 · 히브리인 · 제사장", "처음에는 로마와 맞서 싸웠고,", "그 뒤의 일에는 있도록 강제되었다"]} />}
        </svg>
      )}
    />
  );
}
