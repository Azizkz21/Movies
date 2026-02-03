export const formatRuntime = (minutes: number): string => {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;

  const hh = h;
  const mm = m < 10 ? `0${m}` : m;
  const ss = "00";
  return `${hh}:${mm}:${ss}`;
};
