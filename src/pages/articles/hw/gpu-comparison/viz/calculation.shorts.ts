import { compareRecords } from "../../../../../components/viz/compare-records.ts";

export const WORKLOAD_CHECK = {
  id: "example-gpu-two-gb",
  ...compareRecords("작업 공간", "가중치를 넣고 남은 2GB에 무엇이 더 들어갈까?", [
    {
      label: "용량", left: ["표기 용량", "24GB"], right: ["가중치", "22GB"],
      title: "먼저 가중치만 올려 본다",
      takeaway: "**표기 용량**에서 가중치를 빼면 2GB다.",
      narration: "가중치만 놓고 본 첫 계산이다. 실행 환경이 미리 쓰는 메모리가 있으면 실제로 쓸 수 있는 양은 더 작아진다.",
      mentions: ["표기 용량"],
    },
    {
      label: "추가", left: ["요청마다", "키·값 기록"], right: ["실행 중", "작업 공간"],
      title: "같이 처리하는 요청 수를 센다",
      takeaway: "**요청마다** 필요한 기록은 가중치와 따로 센다.",
      narration: "한 번 올린 가중치를 여럿이 함께 써도 요청별로 저장할 기록은 늘어난다. 계산 도중 잠깐 쓰는 공간도 따로 남긴다.",
      mentions: ["요청마다"],
    },
    {
      label: "확인", left: ["실제 한도", "예약분 제외"], right: ["최대 사용량", "여유분 포함"],
      title: "가장 많이 쓸 때의 합을 한도와 비교한다",
      takeaway: "**실제 한도**를 알아야 동시에 몇 건을 처리할지 정할 수 있다.",
      narration: "요청 수와 문맥 길이를 정하고 가장 많이 쓰는 순간을 잰다. 아까 남긴 2GB에 기록과 작업 공간이 모두 들어갈지는 아직 알 수 없다.",
      mentions: ["실제 한도"],
    },
  ]),
};
