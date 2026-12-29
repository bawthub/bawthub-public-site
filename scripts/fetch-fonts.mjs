// Puts the site's fonts in webfonts/. Cloudflare runs this on every publish (see
// wrangler.jsonc); run `node scripts/fetch-fonts.mjs` once to see them locally.
//
// Clash Display and Satoshi use the ITF Free Font License: a site may host them
// for itself, but they may not be handed out through a repository. This one is
// public, so webfonts/ is never committed.
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";

const FONTS = [
  ["clash-display-500.woff2", "6de911fc824613ef7325c617b359262bedba2dd6499e7e93794fc9414ca24960",
    "https://cdn.fontshare.com/wf/2GQIT54GKQY3JRFTSHS4ARTRNRQISSAA/3CIP5EBHRRHE5FVQU3VFROPUERNDSTDF/JTSL5QESUXATU47LCPUNHZQBDDIWDOSW.woff2"],
  ["clash-display-600.woff2", "e748ea11c49f39ae2375dce4fbda8dc971c5ca8b64ac8a838b5daba96f61a10a",
    "https://cdn.fontshare.com/wf/FPDAZ2S6SW4QMSRIIKNNGTPM6VIXYMKO/5HNPQ453FRLIQWV2FNOBUU3FKTDZQVSG/Z3MGHFHX6DCTLQ55LJYRJ5MDCZPMFZU6.woff2"],
  ["satoshi-400.woff2", "50dca57f0b77918e0fb7dac998c3f5ef6b0c2a29657da97658a04f98ac532fc5",
    "https://cdn.fontshare.com/wf/TTX2Z3BF3P6Y5BQT3IV2VNOK6FL22KUT/7QYRJOI3JIMYHGY6CH7SOIFRQLZOLNJ6/KFIAZD4RUMEZIYV6FQ3T3GP5PDBDB6JY.woff2"],
  ["satoshi-500.woff2", "af02a72246f53ad49c44a591921edbd39ec8258a03d8cc2e0532aa1e497e85b4",
    "https://cdn.fontshare.com/wf/P2LQKHE6KA6ZP4AAGN72KDWMHH6ZH3TA/ZC32TK2P7FPS5GFTL46EU6KQJA24ZYDB/7AHDUZ4A7LFLVFUIFSARGIWCRQJHISQP.woff2"],
  ["satoshi-700.woff2", "353a7fbfb4475f0c31470a7449226006cb64211c71055ca9db860a8acdaa9f68",
    "https://cdn.fontshare.com/wf/LAFFD4SDUCDVQEXFPDC7C53EQ4ZELWQI/PXCT3G6LO6ICM5I3NTYENYPWJAECAWDD/GHM6WVH6MILNYOOCXHXB5GTSGNTMGXZR.woff2"],
];
// fonts/ only until every page has moved to webfonts/.
const folders = ["../webfonts/", "../fonts/"].map((path) => new URL(path, import.meta.url));

/** The live site first, so Fontshare being down can't stop a publish. */
async function download(name, sha256, origin) {
  for (const url of [`https://bawthub.com/webfonts/${name}`, origin]) {
    const data = await fetch(url, { signal: AbortSignal.timeout(20_000) })
      .then(async (r) => (r.ok ? Buffer.from(await r.arrayBuffer()) : null), () => null);
    if (data && createHash("sha256").update(data).digest("hex") === sha256) return data;
  }
  throw new Error(`${name}: no source has the expected file`);
}

for (const folder of folders) await mkdir(folder, { recursive: true });
for (const [name, sha256, origin] of FONTS) {
  const data = await download(name, sha256, origin);
  for (const folder of folders) await writeFile(new URL(name, folder), data);
}
console.log(`webfonts/: ${FONTS.length} files`);
