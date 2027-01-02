import { autoPlan } from "@/domain/autoPlan";
import { createTravel } from "@/domain/schedule";

/* ルートの計算は数秒かかるので、画面が固まらないよう別に動かす。受け取るのは planKey の文字 */
self.onmessage = (e: MessageEvent<string>) => {
  const [visits, settings, shifts, blocks] = JSON.parse(e.data) as [Parameters<typeof autoPlan>[0], Parameters<typeof autoPlan>[1], Parameters<typeof autoPlan>[2], Parameters<typeof autoPlan>[5]];
  const plan = autoPlan(visits, settings, shifts, createTravel(settings), (done, total) => self.postMessage({ done, total }), blocks);
  self.postMessage({ plan });
};
