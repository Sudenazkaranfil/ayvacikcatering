// Orijinal sitedeki (legacy/index.html) menü verisini birebir çıkarıp app/data/menu.json'a yazar.
// Fiyatların ve içeriklerin elle kopyalanırken bozulmaması için kullanıldı.
import { readFileSync, writeFileSync } from "node:fs";
import vm from "node:vm";
const html = readFileSync(new URL("../legacy/index.html", import.meta.url), "utf8");
const grab = (name) => {
  const start = html.indexOf("var " + name + " = ");
  if (start < 0) throw new Error(name + " bulunamadı");
  let i = html.indexOf("=", start) + 1, depth = 0, s = -1;
  for (; i < html.length; i++) {
    const c = html[i];
    if (c === "[" || c === "{") { if (depth === 0) s = i; depth++; }
    else if (c === "]" || c === "}") { depth--; if (depth === 0) return vm.runInNewContext("(" + html.slice(s, i + 1) + ")"); }
  }
};
const data = {
  whatsappNumber: vm.runInNewContext(html.match(/var WHATSAPP_NUMARASI = ("[^"]+")/)[1]),
  dishes: grab("DISHES"),
  allergenLabels: grab("ALG_LABELS"),
  allergens: grab("ALG"),
  categories: grab("CATEGORIES"),
  sampleMenus: grab("SAMPLE_MENUS"),
};
writeFileSync(new URL("../app/data/menu.json", import.meta.url), JSON.stringify(data, null, 2) + "\n");
console.log("yemek:", data.dishes.length, "kategori:", data.categories.length, "örnek menü:", data.sampleMenus.length, "alerjen kaydı:", Object.keys(data.allergens).length);
