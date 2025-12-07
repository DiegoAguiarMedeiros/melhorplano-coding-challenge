export function parseMbps(speed: string): number {
  if (speed.includes("Gbps")) return parseInt(speed) * 1000;
  return parseInt(speed);
}