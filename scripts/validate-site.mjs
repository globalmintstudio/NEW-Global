import { readFileSync, existsSync } from "node:fs";
import { strict as assert } from "node:assert";

const read = (path) => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const home = read("index.html");
const sectorPage = read("sector.html");
const sectorScript = read("sector.js");
const appScript = read("app.js");
const sectorStyle = read("sector.css");
const homeStyle = read("styles.css");
const directory = read("opportunities.html");
const directoryScript = read("opportunities.js");

const expected = [
  "construction", "real-estate", "stock-market", "capital", "minerals",
  "energy", "global-trade", "agro", "ai-project-investment",
  "logistics", "franchise-business-partners"
];

for (const file of ["index.html", "styles.css", "app.js", "sector.html", "sector.css", "sector.js", "opportunities.html", "opportunities.css", "opportunities.js"]) {
  assert.ok(existsSync(new URL("../" + file, import.meta.url)), `Missing required file: ${file}`);
}

for (const key of expected) {
  assert.ok(home.includes(`sector.html?sector=${key}`), `Home page missing link for ${key}`);
  assert.ok(sectorScript.includes(`"${key}"`), `Sector content missing for ${key}`);
}

for (const id of ["home", "sectors", "how", "about", "opportunities", "join"]) {
  assert.ok(home.includes(`id="${id}"`), `Home page missing section #${id}`);
}

assert.ok(home.includes('id="sectorSearch"'), "Sector search input missing");
assert.ok(home.includes('id="updatesForm"'), "Launch updates form missing");
assert.ok(sectorPage.includes('id="sectorTitle"'), "Sector page title target missing");
assert.ok(sectorPage.includes('id="sectorTopics"'), "Sector page topic target missing");
assert.ok(appScript.includes('addEventListener("input"'), "Sector search interaction missing");
assert.ok(appScript.includes('addEventListener("submit"'), "Updates form interaction missing");
assert.ok(sectorStyle.includes("@media"), "Sector page responsive styles missing");
assert.ok(homeStyle.includes("@media"), "Home page responsive styles missing");
assert.ok(!home.includes("photo-149金融"), "Invalid image URL remains in home page");
assert.ok(home.includes('href="opportunities.html"'), "Home page is not linked to the sector directory");
assert.ok(directory.includes('id="directoryGrid"'), "Directory grid missing");
assert.ok(directoryScript.includes('addEventListener("input"'), "Directory filters missing");
assert.ok(directoryScript.includes("sector.html?sector="), "Directory sector routes missing");

console.log(`Website integrity checks passed: ${expected.length} sector routes, core sections, interactions and responsive styles.`);