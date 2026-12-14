// Post-build step (runs after `next build`): start the Next.js runtime chunks right AFTER the first contentful paint
// (PerformanceObserver 'paint'; fallback 2.5 s or the first interaction)
// instead of racing the first paint. The HTML is fully server-rendered, so the page is readable at once;
// hydration follows a frame later. This keeps the LCP image off the JavaScript critical path (Lighthouse mobile).
import fs from "node:fs";
import path from "node:path";

const OUT = path.resolve(process.argv[2] ?? "out");
const SCRIPT_RE = /<script src="(\/_next\/static\/chunks\/[^"]+\.js)"((?: id="[^"]*")?) async=""><\/script>/g;

let files = 0;
const walk = (dir) => {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith(".html")) patch(p);
  }
};

function patch(file) {
  let html = fs.readFileSync(file, "utf8");
  if (html.includes("data-deferred-hydration")) return;
  const list = [];
  html = html.replace(SCRIPT_RE, (_m, src, idAttr) => {
    const id = (idAttr.match(/id="([^"]*)"/) || [])[1] || "";
    list.push([src, id]);
    return "";
  });
  if (!list.length) return;
  const loader =
    `<script data-deferred-hydration>(function(){var s=${JSON.stringify(list)};var done=false;` +
    `function go(){if(done)return;done=true;for(var i=0;i<s.length;i++){var e=document.createElement("script");e.src=s[i][0];if(s[i][1])e.id=s[i][1];e.async=true;document.head.appendChild(e);}}` +
    `function after(){try{var po=new PerformanceObserver(function(l){if(l.getEntriesByName("first-contentful-paint").length){po.disconnect();setTimeout(go,0);}});po.observe({type:"paint",buffered:true});}catch(e){requestAnimationFrame(function(){setTimeout(go,0)});}setTimeout(go,2500);}` +
    `if(document.readyState!=="loading")after();else document.addEventListener("DOMContentLoaded",after);` +
    `["pointerdown","keydown","touchstart"].forEach(function(t){addEventListener(t,go,{once:true,passive:true})});})();</script>`;
  html = html.replace("</body>", `${loader}</body>`);
  fs.writeFileSync(file, html);
  files++;
}

walk(OUT);
console.log(`defer-hydration: patched ${files} HTML files`);
