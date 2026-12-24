import { NETOPS_MAP } from "@/content/maps";
import BigPictureMapPage from "./ai-map/BigPictureMapPage";

/** 네트워크·서버 운영 큰 그림 지도 (/cs/cloud/map). 화면은 모든 지도가 함께 쓰는 BigPictureMapPage입니다. */
export default function NetOpsMapPage() {
  return <BigPictureMapPage map={NETOPS_MAP} />;
}
