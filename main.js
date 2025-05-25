function shuffleArray(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function printRandomWordsPerLine(input, wordsPerLine = 5, numberOfLines = 4) {
  const words = input.trim().split(/\s+/);
  if (wordsPerLine > words.length) {
    console.error("Jumlah kata per baris melebihi total kata yang tersedia.");
    return;
  }

  for (let i = 0; i < numberOfLines; i++) {
    const shuffled = shuffleArray(words);
    const selected = shuffled.slice(0, wordsPerLine);
    console.log(`${i + 1}. ${selected.join('  ')}\n`);
  }
}

const a_o = "a i u e o "
const ka_ko = "ka ki ku ke ko "
const sa_so = "sa si/shi su se so "
const ta_to = "ta ti/chi tu/tsu te to "
const na_no = "na ni nu ne no "
const ha_ho = "ha hi hu/fu he ho "
const ma_mo = "ma mi mu me mo "
const ya_yo = "ya yu yo "
const ra_ro = "ra ri ru re ro "
const wa_wo = "wa wo "
const nn = "nn "
const xtu = "xtu/ltu "
const input = a_o + ka_ko + sa_so + ta_to + na_no + ha_ho + ma_mo + ya_yo + ra_ro + wa_wo + nn + xtu;

console.log(`Hasil kata acak (tanpa duplikat per baris, 5 kata per baris):\n`);
printRandomWordsPerLine(input, 5, 50); // 5 kata perbaris