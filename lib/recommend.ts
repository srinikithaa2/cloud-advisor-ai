import { clouds } from "@/data/clouds";

export function recommendCloud(query: string) {
  const lower = query.toLowerCase();

  let scores = {
    aws: 0,
    gcp: 0,
    azure: 0,
  };

  if (lower.includes("ai")) {
    scores.gcp += 3;
    scores.aws += 2;
  }

  if (lower.includes("kubernetes")) {
    scores.gcp += 3;
    scores.aws += 2;
  }

  if (lower.includes("enterprise")) {
    scores.azure += 3;
    scores.aws += 2;
  }

  if (lower.includes("startup")) {
    scores.gcp += 2;
  }

  let best = Object.entries(scores).sort(
    (a, b) => b[1] - a[1]
  )[0][0];

  return clouds[best as keyof typeof clouds];
}