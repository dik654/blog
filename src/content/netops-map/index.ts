/**
 * 네트워크·서버 운영 큰 그림 지도의 원장 묶음.
 *
 * 카드를 더하거나 고칠 때는 해당 칸의 cards-*.ts 한 파일만 고칩니다. 새 칸 파일을 만들 때만
 * 아래 CARD_FILES에 한 줄을 더합니다. 카드 id는 AI 추론 지도까지 통틀어 유일해야 하고,
 * 참조 코드는 `N-<카드 id>`, `N-<카드 id>/<층>`입니다(코드 함수는 src/content/maps/index.ts).
 *
 * node 스크립트가 이 파일을 직접 import하므로 상대 경로와 `.ts` 확장자를 씁니다.
 */
import type { BigPictureMap } from "./types.ts";
import { MAP_LAYERS, PRACTICE_FLOW } from "./layers.ts";
import { SWITCHING_CARDS } from "./cards-switching.ts";
import { ADDRESSING_CARDS } from "./cards-addressing.ts";
import { ROUTING_CARDS } from "./cards-routing.ts";
import { TRANSPORT_CARDS } from "./cards-transport.ts";
import { FIREWALL_CARDS } from "./cards-firewall.ts";
import { BALANCING_CARDS } from "./cards-balancing.ts";
import { SERVICES_CARDS } from "./cards-services.ts";
import { SERVER_CARDS } from "./cards-server.ts";
import { LINUX_CARDS } from "./cards-linux.ts";
import { AUTOMATION_CARDS } from "./cards-automation.ts";
import { WATCH_CARDS } from "./cards-watch.ts";
import { CHANGE_CARDS } from "./cards-change.ts";
import { TROUBLESHOOT_CARDS } from "./cards-troubleshoot.ts";
import { DC_PATH_CARDS } from "./cards-dc-path.ts";

/** 카드 파일 목록. find-ref와 감사가 같은 목록으로 파일 위치를 찾습니다. */
export const CARD_FILES = [
  { file: "cards-switching.ts", cards: SWITCHING_CARDS },
  { file: "cards-addressing.ts", cards: ADDRESSING_CARDS },
  { file: "cards-routing.ts", cards: ROUTING_CARDS },
  { file: "cards-transport.ts", cards: TRANSPORT_CARDS },
  { file: "cards-firewall.ts", cards: FIREWALL_CARDS },
  { file: "cards-balancing.ts", cards: BALANCING_CARDS },
  { file: "cards-services.ts", cards: SERVICES_CARDS },
  { file: "cards-server.ts", cards: SERVER_CARDS },
  { file: "cards-linux.ts", cards: LINUX_CARDS },
  { file: "cards-automation.ts", cards: AUTOMATION_CARDS },
  { file: "cards-watch.ts", cards: WATCH_CARDS },
  { file: "cards-change.ts", cards: CHANGE_CARDS },
  { file: "cards-troubleshoot.ts", cards: TROUBLESHOOT_CARDS },
  { file: "cards-dc-path.ts", cards: DC_PATH_CARDS },
] as const;

export const NETOPS_MAP: BigPictureMap = {
  id: "netops",
  pageKey: "netops-map",
  path: "/cs/cloud/map",
  title: "네트워크·서버 운영 큰 그림 지도",
  refPrefix: "N-",
  storageKey: "blog:netops-map:marks:v1",
  dir: "src/content/netops-map",
  category: { label: "클라우드 카테고리", href: "/cs/cloud" },
  intro:
    "케이블을 꽂고, 망을 나누고, 길을 정하고, 막고 열고, 서버를 올려 자동화하고, 지켜보고, 바꾸고, 고장을 좁히는 실무 순서로 시작합니다. 칸마다 실무 카드가 먼저 오고 \"왜 그런가\"를 묻는 원리 카드가 뒤따릅니다. 블로그에 이미 글이 있는 주제는 짧은 답과 링크로 두고, 없는 주제는 카드 안에서 더 쉽게·더 깊게·그림으로 풉니다. 알겠음·헷갈림 표시는 이 브라우저에만 저장되고, 카드 오른쪽 위의 코드(예: N-subnet-split)를 누르면 그 카드를 가리키는 한 줄이 복사됩니다.",
  flowHeading: "서버 한 대를 망에 붙여 운영하기까지",
  cardFiles: CARD_FILES,
  layers: MAP_LAYERS,
  practiceFlow: PRACTICE_FLOW,
};
