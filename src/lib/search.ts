import type { SearchMatch, SignCategory, SignEntry } from "@/types/signs";

function normalize(text: string): string {
  return text.toLowerCase().replace(/['’\-_]/g, " ").replace(/\s+/g, " ").trim();
}

function compareByName(a: SignEntry, b: SignEntry): number {
  return a.name.localeCompare(b.name, "en", { sensitivity: "base" });
}

export function searchSigns(
  signs: SignEntry[],
  rawQuery: string,
  selectedCategory: SignCategory | "all"
): SearchMatch[] {
  const filteredByCategory =
    selectedCategory === "all"
      ? signs
      : signs.filter((sign) => sign.categories.includes(selectedCategory));

  const query = normalize(rawQuery);
  if (!query) {
    return [...filteredByCategory]
      .sort(compareByName)
      .map((sign) => ({
        sign,
        score: 0,
        matchReasons: [],
      }));
  }

  const tokens = query.split(" ").filter(Boolean);
  const results: SearchMatch[] = [];

  for (const sign of filteredByCategory) {
    let score = 0;
    const reasons = new Set<string>();

    const nameNorm = normalize(sign.name);
    const zhNameNorm = normalize(sign.zhName);
    const aliasesNorm = sign.aliases.map(normalize);
    const elicitationNorm = normalize(sign.elicitation);
    const findingNorm = normalize(sign.positiveFinding);
    const pearlNorm = normalize(sign.clinicalPearl);

    const conditionPairs = sign.conditions.map((cond) => ({
      cond,
      haystack: normalize(
        [cond.name, cond.zhName ?? "", ...(cond.aliases ?? [])].join(" ")
      ),
    }));

    const fullHaystack = [
      nameNorm,
      zhNameNorm,
      ...aliasesNorm,
      ...conditionPairs.map((c) => c.haystack),
      elicitationNorm,
      findingNorm,
      pearlNorm,
      ...sign.videos.map((v) => normalize(`${v.title} ${v.note ?? ""}`)),
    ].join(" ");

    // Require every token to match somewhere in the sign record
    const allTokensMatch = tokens.every((token) => fullHaystack.includes(token));
    if (!allTokensMatch) {
      continue;
    }

    // Score by field priority
    if (nameNorm === query || zhNameNorm === query) {
      score += 100;
      reasons.add("徵象名稱完全符合");
    } else if (nameNorm.includes(query) || zhNameNorm.includes(query)) {
      score += 75;
      reasons.add("徵象名稱符合");
    } else if (tokens.some((t) => nameNorm.includes(t) || zhNameNorm.includes(t))) {
      score += 45;
      reasons.add("徵象名稱符合");
    }

    for (const alias of sign.aliases) {
      const norm = normalize(alias);
      if (norm.includes(query) || tokens.some((t) => norm.includes(t))) {
        score += 55;
        reasons.add(`別名：${alias}`);
        break;
      }
    }

    for (const { cond, haystack } of conditionPairs) {
      if (haystack.includes(query) || tokens.some((t) => haystack.includes(t))) {
        score += 80;
        const label = cond.zhName ? `${cond.name}（${cond.zhName}）` : cond.name;
        reasons.add(`關聯疾病：${label}`);
      }
    }

    if (
      elicitationNorm.includes(query) ||
      findingNorm.includes(query) ||
      tokens.some((t) => elicitationNorm.includes(t) || findingNorm.includes(t))
    ) {
      score += 20;
      if (reasons.size === 0) reasons.add("臨床表現符合");
    }

    if (pearlNorm.includes(query) || tokens.some((t) => pearlNorm.includes(t))) {
      score += 15;
      if (reasons.size === 0) reasons.add("臨床備註 / 鑑別要點符合");
    }

    results.push({
      sign,
      score,
      matchReasons: Array.from(reasons).slice(0, 3),
    });
  }

  return results.sort(
    (a, b) => b.score - a.score || compareByName(a.sign, b.sign)
  );
}
