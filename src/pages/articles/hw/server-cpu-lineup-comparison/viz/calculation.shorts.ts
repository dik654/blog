import { compareRecords } from "../../../../../components/viz/compare-records.ts";

export const LANE_CHECK = {
  id: "example-lane-socket",
  ...compareRecords("통로 계산", "장치가 소켓의 128레인을 다 쓰면 무엇이 남을까?", [
    {
      label: "장치", left: ["가속기 여덟", "8 × 16"], right: ["나머지 장치", "통신과 저장"],
      title: "가속기와 다른 장치가 같은 통로를 쓴다",
      takeaway: "**가속기 여덟** 장에 필요한 레인부터 센다.",
      narration: "가속기에 한 장당 16레인을 배정한다. 그 옆에 네트워크 카드 한 장과 부팅용 및 데이터용 저장 장치 두 개를 놓는다.",
      mentions: ["가속기 여덟"],
    },
    {
      label: "합산", left: ["가속기 합", "128레인"], right: ["통신과 저장", "16 + 4 + 4"],
      title: "소켓 하나에서 나오는 레인에 맞춰 본다",
      takeaway: "가속기만으로 **128레인**이 찬다.",
      narration: "네트워크 카드 한 장에 16레인, 저장 장치 두 대에 각각 4레인을 쓰면 오른쪽에도 24레인이 필요하다.",
      mentions: ["128레인"],
    },
    {
      label: "대조", left: ["한 소켓", "128레인 제공"], right: ["직접 연결", "152레인 필요"],
      title: "장치를 모두 직접 연결하려면 24레인이 더 필요하다",
      takeaway: "**직접 연결**에 필요한 합은 128에 24를 더한 152다.",
      narration: "모든 장치에 전용 통로를 주기 어렵다면 상위 통로를 공유하는 배치를 살핀다. 이때는 동시에 보내는 장치 수도 중요하다.",
      mentions: ["직접 연결"],
    },
  ]),
};
