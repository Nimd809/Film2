// Film2Media — single-file Cloudflare Worker (JavaScript)
// Paste this entire file into the Cloudflare Workers editor.
const PAGE = "<!doctype html>\n<html lang=\"fa\" dir=\"rtl\">\n<head>\n<meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width,initial-scale=1,viewport-fit=cover\">\n<meta name=\"theme-color\" content=\"#090d18\"><meta name=\"description\" content=\"Film2Media — جست‌وجو، تماشا و دریافت لینک فیلم و سریال\">\n<title>Film2Media — سینمای تو</title>\n<style>\n@import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@300;400;500;600;700;800;900&display=swap');\n:root{color-scheme:dark;--bg:#090d18;--panel:#111827;--panel2:#172235;--line:#253249;--text:#f4f7fb;--muted:#91a0b7;--accent:#7c9cff;--accent2:#a78bfa;--green:#4ade80}\n*{box-sizing:border-box}body{margin:0;background:radial-gradient(ellipse at 85% -15%,#27335b 0,transparent 42%),var(--bg);color:var(--text);font-family:Vazirmatn,system-ui,sans-serif;min-height:100vh}\nbutton,input{font:inherit}button{cursor:pointer}.shell{max-width:1180px;margin:auto;padding:0 24px}.top{height:76px;display:flex;align-items:center;justify-content:space-between;border-bottom:1px solid #ffffff12}.brand{display:flex;align-items:center;gap:12px;font-weight:900;font-size:21px}.logo{width:39px;height:39px;border-radius:13px;background:linear-gradient(140deg,#91aaff,#8b5cf6);display:grid;place-items:center;color:#080e1c;font-size:21px;box-shadow:0 7px 25px #647eff45}.status{font-size:12px;color:var(--muted);display:flex;gap:8px;align-items:center}.dot{width:7px;height:7px;border-radius:50%;background:var(--green);box-shadow:0 0 12px var(--green)}\n.hero{text-align:center;padding:72px 12px 40px}.eyebrow{display:inline-flex;align-items:center;gap:8px;color:#b9c8ff;background:#839fff18;border:1px solid #91aaff30;border-radius:99px;padding:7px 13px;font-size:12px}.hero h1{font-size:clamp(34px,6vw,58px);line-height:1.35;margin:17px 0 9px;font-weight:900;letter-spacing:-1.5px}.hero h1 span{background:linear-gradient(90deg,#a5baff,#c4a8ff);background-clip:text;color:transparent}.hero p{color:var(--muted);margin:0 auto 28px;max-width:570px;font-size:14px;line-height:2}\n.searchbox{max-width:690px;margin:auto;display:flex;gap:9px;padding:8px;background:#151e30;border:1px solid #35445f;border-radius:17px;box-shadow:0 18px 60px #0005}.searchbox input{flex:1;min-width:0;background:transparent;border:0;outline:0;color:white;padding:10px 13px}.searchbox input::placeholder{color:#71819b}.primary{border:0;border-radius:12px;padding:11px 22px;background:linear-gradient(135deg,#91aaff,#a78bfa);color:#101729;font-weight:800}.primary:disabled{opacity:.55;cursor:wait}\n.hints{display:flex;justify-content:center;gap:9px;flex-wrap:wrap;margin-top:15px}.hint{border:1px solid #ffffff17;background:#ffffff08;color:#aab7ca;border-radius:99px;padding:6px 12px;font-size:11px;cursor:pointer}\n.content{padding:24px 0 80px}.sectionhead{display:flex;justify-content:space-between;align-items:center;margin-bottom:18px}.sectionhead h2{font-size:18px;margin:0}.count{font-size:12px;color:var(--muted)}\n.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:20px}.movie{min-width:0;cursor:pointer;transition:transform .2s}.movie:hover{transform:translateY(-5px)}.poster{aspect-ratio:2/2.85;border-radius:14px;overflow:hidden;background:linear-gradient(145deg,#1d2b45,#121a2a);border:1px solid #ffffff14;position:relative}.poster img{width:100%;height:100%;object-fit:cover;display:block}.placeholder{height:100%;display:grid;place-items:center;color:#6d7f9d;font-size:42px}.tag{position:absolute;top:9px;right:9px;background:#080d19c9;border:1px solid #ffffff25;border-radius:7px;padding:4px 7px;font-size:10px}.rating{position:absolute;top:9px;left:9px;background:#080d19c9;border-radius:7px;padding:4px 7px;font-size:10px;color:#ffd782}.movie h3{font-size:13px;margin:10px 2px 3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.meta{color:var(--muted);font-size:11px;margin:0 2px}.empty{text-align:center;padding:55px 15px;color:var(--muted);border:1px dashed #35435c;border-radius:17px}.empty b{display:block;color:#e5eaff;font-size:16px;margin-bottom:8px}.spinner{width:23px;height:23px;border:2px solid #ffffff30;border-top-color:#a9baff;border-radius:50%;animation:spin .7s linear infinite;margin:auto}@keyframes spin{to{transform:rotate(360deg)}}\n.footer{border-top:1px solid #ffffff12;padding:22px 0;color:#71819b;font-size:11px;text-align:center}\n.overlay{position:fixed;inset:0;background:#030711c9;z-index:5;display:none;align-items:flex-end;justify-content:center;padding:18px;backdrop-filter:blur(8px)}.overlay.show{display:flex}.modal{width:min(850px,100%);max-height:92vh;overflow:auto;background:#111a2b;border:1px solid #394965;border-radius:22px;box-shadow:0 25px 100px #0009}.modalhead{display:flex;justify-content:space-between;align-items:center;padding:17px 20px;border-bottom:1px solid #ffffff12;position:sticky;top:0;background:#111a2bf2;z-index:1}.modalhead h2{font-size:17px;margin:0}.close{border:1px solid #ffffff20;background:#ffffff0b;color:#fff;border-radius:10px;width:36px;height:36px;font-size:20px}.detail{padding:20px}.detailtop{display:flex;gap:18px}.detailposter{width:132px;aspect-ratio:2/2.8;object-fit:cover;border-radius:12px;background:#202d43}.detailinfo{flex:1}.detailinfo h3{margin:3px 0 10px;font-size:21px}.detailinfo p{color:var(--muted);font-size:12px;line-height:2}.pills{display:flex;gap:7px;flex-wrap:wrap}.pill{font-size:11px;color:#c5d2ff;background:#809cff18;border:1px solid #809cff2c;padding:5px 9px;border-radius:8px}.linklist{margin-top:24px}.linklist h3{font-size:14px}.linkrow{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:12px;border:1px solid #ffffff12;border-radius:11px;margin-top:8px;background:#ffffff05}.linkrow strong{font-size:12px;display:block}.linkrow small{color:var(--muted);font-size:10px}.actions{display:flex;gap:7px}.action{font-size:11px;border:1px solid #ffffff24;background:#ffffff0b;color:white;border-radius:8px;padding:7px 10px}.action.play{background:#829fff;color:#0a1020;border:0;font-weight:800}.player{width:100%;background:#000;border-radius:13px;max-height:55vh;margin-top:18px}.notice{font-size:11px;color:#aab7ca;line-height:1.9;margin-top:13px}\n@media(max-width:600px){.shell{padding:0 15px}.hero{padding:53px 0 28px}.hero p{font-size:12px}.searchbox{gap:4px}.primary{padding:10px 14px}.grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}.overlay{padding:0}.modal{border-radius:20px 20px 0 0;max-height:94vh}.detailtop{gap:12px}.detailposter{width:105px}.detailinfo h3{font-size:17px}.linkrow{align-items:flex-start}.actions{flex-direction:column}}\n</style>\n</head>\n<body>\n<header class=\"shell top\"><div class=\"brand\"><div class=\"logo\">▶</div><span>Film2Media</span></div><div class=\"status\"><i class=\"dot\"></i><span id=\"status\">در حال بررسی اتصال…</span></div></header>\n<main class=\"shell\">\n<section class=\"hero\"><div class=\"eyebrow\">✦ سینما، یک جست‌وجو با تو فاصله دارد</div><h1>چی ببینیم <span>امشب؟</span></h1><p>فیلم و سریال مورد علاقه‌ات را جست‌وجو کن، جزئیاتش را ببین و لینک‌های کیفیت‌های مختلف را یک‌جا داشته باش.</p>\n<form class=\"searchbox\" id=\"searchForm\"><input id=\"query\" autocomplete=\"off\" placeholder=\"نام فیلم یا سریال را فارسی یا انگلیسی بنویس…\" minlength=\"2\"><button class=\"primary\" id=\"searchBtn\">جست‌وجو <span>⌕</span></button></form>\n<div class=\"hints\"><button class=\"hint\" data-q=\"Interstellar\">Interstellar</button><button class=\"hint\" data-q=\"Breaking Bad\">Breaking Bad</button><button class=\"hint\" data-q=\"The Last of Us\">The Last of Us</button></div></section>\n<section class=\"content\"><div class=\"sectionhead\"><h2 id=\"resultTitle\">شروع جست‌وجو</h2><span class=\"count\" id=\"resultCount\">فیلم و سریال</span></div><div id=\"results\"><div class=\"empty\"><b>🎬 دنیای فیلم‌ها منتظر توست</b>برای شروع، نام فیلم یا سریال را در کادر بالا وارد کن.</div></div></section>\n</main><footer class=\"footer\"><div class=\"shell\">Film2Media Worker · رابط مستقل مبتنی بر Cloudflare Workers</div></footer>\n<div class=\"overlay\" id=\"overlay\"><section class=\"modal\"><div class=\"modalhead\"><h2 id=\"modalTitle\">جزئیات</h2><button class=\"close\" id=\"close\">×</button></div><div class=\"detail\" id=\"detailBody\"></div></section></div>\n<script>\nconst $=s=>document.querySelector(s), state={results:[],current:null};\nconst esc=s=>String(s??\"\").replace(/[&<>\"']/g,c=>({\"&\":\"&amp;\",\"<\":\"&lt;\",\">\":\"&gt;\",'\"':\"&quot;\",\"'\":\"&#39;\"}[c]));\nfunction notice(msg){$(\"#results\").innerHTML='<div class=\"empty\"><b>⚠️ مشکلی پیش آمد</b>'+esc(msg)+'</div>'}\nasync function api(path){const r=await fetch(path);const data=await r.json().catch(()=>({error:\"پاسخ نامعتبر از سرور\"}));if(!r.ok)throw Error(data.error||\"خطای سرور\");return data}\nasync function health(){try{const d=await api(\"/api/health\");$(\"#status\").textContent=\"متصل به منبع فیلم2مدیا\"}catch{$(\"#status\").textContent=\"اتصال API برقرار نیست\"}}\nfunction render(items){state.results=items;$(\"#resultTitle\").textContent=\"نتایج جست‌وجو\";$(\"#resultCount\").textContent=items.length+\" عنوان\";if(!items.length){$(\"#results\").innerHTML='<div class=\"empty\"><b>چیزی پیدا نشد</b>عبارت دیگری را امتحان کن.</div>';return}\n$(\"#results\").innerHTML='<div class=\"grid\">'+items.map((x,i)=>'<article class=\"movie\" data-i=\"'+i+'\"><div class=\"poster\">'+(x.image?'<img loading=\"lazy\" src=\"'+esc(x.image)+'\" alt=\"\" onerror=\"this.remove()\">':'<div class=\"placeholder\">🎞</div>')+'<span class=\"tag\">'+(x.kind===\"series\"?\"سریال\":\"فیلم\")+'</span>'+(x.rating?'<span class=\"rating\">★ '+esc(x.rating)+'</span>':'')+'</div><h3>'+esc(x.titleFa||x.title)+'</h3><p class=\"meta\">'+esc([x.year,x.meta,x.dubbed?\"دوبله\":\"\"].filter(Boolean).join(\" · \"))+'</p></article>').join(\"\")+'</div>';\ndocument.querySelectorAll(\".movie\").forEach(el=>el.addEventListener(\"click\",()=>openPost(state.results[Number(el.dataset.i)])))}\nasync function doSearch(q){q=q.trim();if(q.length<2)return;$(\"#query\").value=q;$(\"#searchBtn\").disabled=true;$(\"#searchBtn\").innerHTML='<span class=\"spinner\"></span>';$(\"#results\").innerHTML='<div class=\"empty\"><div class=\"spinner\"></div><p>در حال جست‌وجو در Film2Media…</p></div>';$(\"#resultTitle\").textContent=\"در حال جست‌وجو\";try{const d=await api(\"/api/search?q=\"+encodeURIComponent(q));render(d.results||[])}catch(e){notice(e.message)}finally{$(\"#searchBtn\").disabled=false;$(\"#searchBtn\").textContent=\"جست‌وجو ⌕\"}}\n$(\"#searchForm\").addEventListener(\"submit\",e=>{e.preventDefault();doSearch($(\"#query\").value)});document.querySelectorAll(\"[data-q]\").forEach(b=>b.addEventListener(\"click\",()=>doSearch(b.dataset.q)));\n$(\"#close\").onclick=()=>$(\"#overlay\").classList.remove(\"show\");$(\"#overlay\").addEventListener(\"click\",e=>{if(e.target.id===\"overlay\")$(\"#overlay\").classList.remove(\"show\")});\nfunction streamUrl(url){return \"/api/stream?url=\"+encodeURIComponent(url)}\nasync function openPost(item){$(\"#overlay\").classList.add(\"show\");$(\"#modalTitle\").textContent=item.titleFa||item.title;$(\"#detailBody\").innerHTML='<div class=\"empty\"><div class=\"spinner\"></div><p>در حال دریافت اطلاعات و لینک‌ها…</p></div>';try{const d=await api(\"/api/post?url=\"+encodeURIComponent(item.url));state.current=d;showDetails(d)}catch(e){$(\"#detailBody\").innerHTML='<div class=\"empty\"><b>دریافت جزئیات ناموفق بود</b>'+esc(e.message)+'<p><a target=\"_blank\" rel=\"noopener\" href=\"'+esc(item.url)+'\">باز کردن صفحه اصلی</a></p></div>'}}\nfunction showDetails(d){$(\"#modalTitle\").textContent=d.title;const links=d.links||[];$(\"#detailBody\").innerHTML='<div class=\"detailtop\">'+(d.poster?'<img class=\"detailposter\" src=\"'+esc(d.poster)+'\" alt=\"\">':'')+'<div class=\"detailinfo\"><h3>'+esc(d.title)+'</h3><div class=\"pills\">'+(d.kind===\"series\"?'<span class=\"pill\">سریال</span>':'<span class=\"pill\">فیلم</span>')+(d.rating?'<span class=\"pill\">★ '+esc(d.rating)+'/10</span>':'')+(d.imdb?'<span class=\"pill\">IMDb '+esc(d.imdb)+'</span>':'')+'</div><p>لینک‌های موجود در صفحه منبع در ادامه فهرست شده‌اند.</p><a class=\"action\" target=\"_blank\" rel=\"noopener\" href=\"'+esc(d.url)+'\">صفحه اصلی فیلم ↗</a></div></div><div class=\"linklist\"><h3>لینک‌های دانلود و پخش ('+links.length+')</h3>'+(links.length?links.map((x,i)=>'<div class=\"linkrow\"><div><strong>'+esc(x.filename)+'</strong><small>'+esc([x.quality,x.version,x.season?'فصل '+x.season:'',x.episode?'قسمت '+x.episode:''].filter(Boolean).join(\" · \"))+'</small></div><div class=\"actions\">'+(/\\.(mp4|m4v|webm|m3u8)(\\?|$)/i.test(x.url)?'<button class=\"action play\" data-play=\"'+i+'\">پخش</button>':'')+'<a class=\"action\" href=\"'+esc(x.url)+'\" target=\"_blank\" rel=\"noopener\">دانلود ↗</a><button class=\"action\" data-copy=\"'+i+'\">کپی</button></div></div>').join(\"\"):'<div class=\"empty\">لینک مستقیمی با پسوندهای شناخته‌شده در این صفحه پیدا نشد.</div>')+'</div><p class=\"notice\">نکته: پخش مرورگری به فرمت فایل و پشتیبانی مرورگر بستگی دارد. فرمت‌هایی مثل MKV ممکن است در مرورگر پخش نشوند؛ در این حالت از دانلود یا پخش‌کنندهٔ دستگاه استفاده کن.</p><div id=\"playerArea\"></div>';\ndocument.querySelectorAll(\"[data-play]\").forEach(b=>b.onclick=()=>{const x=links[Number(b.dataset.play)];$(\"#playerArea\").innerHTML='<video class=\"player\" controls playsinline src=\"'+esc(streamUrl(x.url))+'\"></video>';$(\"#playerArea\").scrollIntoView({behavior:\"smooth\",block:\"center\"})});\ndocument.querySelectorAll(\"[data-copy]\").forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(links[Number(b.dataset.copy)].url);b.textContent=\"کپی شد\"}catch{b.textContent=\"ناموفق\"}});\n}\nhealth();\n</script></body></html>\n";

const DEFAULT_BASE = "https://www.myf2ms.top";
const DEFAULT_MIRRORS = ["https://www.myf2m.info", "https://www.myf2ms.top"];
const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
const json = (data, status = 200) => new Response(JSON.stringify(data), {
  status, headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "Access-Control-Allow-Origin": "*" }
});
const decode = s => String(s || "").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#0?39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(Number(n))).replace(/&nbsp;/g," ").trim();
const strip = s => decode(String(s || "").replace(/<script[\s\S]*?<\/script>/gi," ").replace(/<style[\s\S]*?<\/style>/gi," ").replace(/<[^>]+>/g," ").replace(/\s+/g," "));
const absolute = (v,b) => { try { return new URL(decode(v),b).href; } catch { return ""; } };
function config(env) {
  const base = String(env.F2M_BASE_URL || DEFAULT_BASE).trim().replace(/\/$/,"");
  const mirrors = String(env.F2M_MIRRORS || DEFAULT_MIRRORS.join(",")).split(",").map(x=>x.trim().replace(/\/$/,"")).filter(Boolean);
  return { base, mirrors:[...new Set([base,...mirrors])], sort:env.SEARCH_SORT || "modified_at:desc" };
}
function allowed(env) {
  return new Set(config(env).mirrors.map(x=>{try{return new URL(x).hostname.toLowerCase()}catch{return ""}}).filter(Boolean));
}
function safePageUrl(value, env) {
  let u; try { u=new URL(value); } catch { throw new Error("آدرس صفحه فیلم معتبر نیست."); }
  if (u.protocol !== "https:" || !allowed(env).has(u.hostname.toLowerCase())) throw new Error("دامنه صفحه فیلم در تنظیمات Worker مجاز نیست. مقدار F2M_BASE_URL یا F2M_MIRRORS را بررسی کن.");
  return u;
}
async function requestSite(url, init={}) {
  const headers = new Headers(init.headers || {});
  headers.set("User-Agent",UA);
  headers.set("Accept-Language","fa-IR,fa;q=0.9,en-US;q=0.8");
  if (!headers.has("Accept")) headers.set("Accept","text/html,application/json;q=0.9,*/*;q=0.8");
  const response = await fetch(url,{...init,headers,redirect:"follow",signal:AbortSignal.timeout(25000)});
  return response;
}
async function fetchText(url, init={}) {
  const r=await requestSite(url,init);
  if(!r.ok) throw new Error("Film2Media پاسخ HTTP "+r.status+" برگرداند.");
  return {text:await r.text(), finalUrl:r.url || url};
}
function parseCards(html, host) {
  const cards=[...html.matchAll(/<article\b[^>]*class=["'][^"']*entry[^"']*["'][\s\S]*?<\/article>/gi)];
  const out=[], seen=new Set();
  for(const [chunk] of cards){
    const a=chunk.match(/<a\b[^>]*href=["']([^"']+)["'][^>]*class=["'][^"']*stretched-link/i) || chunk.match(/<a\b[^>]*class=["'][^"']*stretched-link[^"']*["'][^>]*href=["']([^"']+)/i);
    if(!a) continue;
    const url=absolute(a[1],host+"/"); if(!url || seen.has(url)) continue; seen.add(url);
    const title=chunk.match(/<h2\b[^>]*class=["'][^"']*entry-title[^"']*["'][^>]*>([\s\S]*?)<\/h2>/i);
    const img=chunk.match(/<img\b[^>]*(?:src|data-src)=["']([^"']+)/i);
    const year=(url.match(/-(19|20)\d{2}\/?$/)||[])[0]||"";
    out.push({title:strip(title?.[1]||"")||url,titleFa:"",year:year.replace(/\D/g,""),rating:"",kind:/\/series\//i.test(url)?"series":"movie",url,image:img?absolute(img[1],host+"/"):"",meta:"",dubbed:false,hardsub:false});
  }
  return out;
}
async function search(query,env) {
  const c=config(env); let last;
  for(const host of c.mirrors){
    try{
      const body=new URLSearchParams({q:query,sort:c.sort});
      const r=await requestSite(new URL("/quick-search",host).href,{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded; charset=UTF-8","X-Requested-With":"XMLHttpRequest","Referer":host+"/","Origin":host},body});
      if(!r.ok) throw new Error("HTTP "+r.status);
      const raw=await r.text(); let parsed;
      try{parsed=JSON.parse(raw)}catch{throw new Error("پاسخ جست‌وجوی سریع JSON معتبر نیست")}
      if(Array.isArray(parsed)){
        const items=parsed.filter(x=>x&&typeof x==="object"&&x.url).map(x=>({
          title:strip(String(x.title||"").replace(/<\/?em>/gi,"")),titleFa:strip(x.title_fa||""),year:String(x.year||""),rating:String(x.rating||""),
          kind:x.type==="series"?"series":"movie",url:absolute(String(x.url),r.url||host+"/"),image:absolute(String(x.image||""),r.url||host+"/"),
          meta:strip(x.meta_data||""),dubbed:!!x.is_dubbled,hardsub:!!x.is_hardsub
        })).filter(x=>x.url);
        if(items.length)return items;
      }
    }catch(e){last=e}
  }
  for(const host of c.mirrors){
    try{
      const u=new URL("/",host);u.searchParams.set("s",query);
      const r=await fetchText(u.href); const items=parseCards(r.text,r.finalUrl);
      if(items.length)return items;
    }catch(e){last=e}
  }
  throw new Error(last?.message || "نتیجه‌ای از Film2Media دریافت نشد.");
}
function parsePost(html,url) {
  const titleMatch=html.match(/property=["']og:title["']\s+content=["']([^"']+)/i)||html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
  const title=strip(titleMatch?.[1]||"")||new URL(url).pathname.split("/").filter(Boolean).pop()||"Film";
  const poster=absolute(html.match(/property=["']og:image["']\s+content=["']([^"']+)/i)?.[1]||"",url);
  const rating=html.match(/<strong\b[^>]*>([\d.]+)<\/strong>\s*\/\s*10/i)?.[1]||"";
  const imdb=html.match(/imdb\.com\/title\/(tt\d+)/i)?.[1]||"";
  const links=[]; let trailer="";
  const addChunk=(chunk,versionTitle,seasonNo)=>{
    const versions=[...chunk.matchAll(/<div\s+class=["']download-list\s+([^"']*)["']><p\s+class=["']title["']><span>([^<]+)<\/span>/gi)];
    for(let i=0;i<versions.length;i++){
      const vm=versions[i], start=(vm.index||0)+vm[0].length, end=versions[i+1]?.index??chunk.length, part=chunk.slice(start,end);
      const version=strip(vm[2]||versionTitle||"نامشخص");
      for(const lm of part.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/gi)){
        const li=lm[1];
        const quality=strip(li.match(/کیفیت\s*:<\/span>\s*<span[^>]*>([^<]+?)<\/span>/i)?.[1]||"");
        const encoder=strip(li.match(/انکودر\s*:<\/span>\s*([^<]+?)\s*</i)?.[1]||"");
        let matches=[...li.matchAll(/<a\b[^>]*href=["'](https?:\/\/[^"']+?)["'][^>]*>([\s\S]*?)<\/a>/gi)].filter(m=>/\.(mkv|mp4|avi|mka|m4v|webm|m3u8)(?:[?#].*)?$/i.test(m[1]));
        if(!matches.length) matches=[...li.matchAll(/https?:\/\/[^\s"'<>]+?\.(?:mkv|mp4|avi|mka|m4v|webm|m3u8)(?:\?[^\s"'<>]*)?/gi)].map(m=>[m[0],m[0],""]);
        for(const m of matches){
          const mediaUrl=decode(m[1]||m[0]); if(/trailer/i.test(mediaUrl)){trailer=trailer||mediaUrl;continue}
          if(links.some(x=>x.url===mediaUrl))continue;
          const filename=decode((mediaUrl.split("/").pop()||mediaUrl).split("?")[0]);
          const se=filename.match(/[._\- ]S(\d{1,2})[._\- ]?E(\d{1,3})/i)||filename.match(/[._\- ](\d{1,2})x(\d{1,3})/i);
          const ep=strip(m[2]||"").match(/قسمت\s*(\d+)/)?.[1];
          links.push({url:mediaUrl,filename,season:se?Number(se[1]):seasonNo,episode:se?Number(se[2]):(ep?Number(ep):undefined),quality:quality||encoder||"",version});
        }
      }
    }
  };
  const seasons=[...html.matchAll(/<div\s+class=["']download-season[^>]*>[\s\S]*?(?=<div\s+class=["']download-season|$)/gi)];
  for(let i=0;i<seasons.length;i++) addChunk(seasons[i][0],"",i+1);
  if(!seasons.length)addChunk(html,"");
  if(!links.length){
    for(const m of html.matchAll(/https?:\/\/[^\s"'<>]+?\.(?:mkv|mp4|avi|mka|m4v|webm|m3u8)(?:\?[^\s"'<>]*)?/gi)){
      const mediaUrl=decode(m[0]);if(/trailer/i.test(mediaUrl)){trailer=trailer||mediaUrl;continue}
      if(!links.some(x=>x.url===mediaUrl))links.push({url:mediaUrl,filename:decode(mediaUrl.split("/").pop().split("?")[0]),quality:(mediaUrl.match(/(2160p|1080p|720p|480p)/i)||[])[1]||"",version:/dubbed|farsi[._ -]?dub|دوبله/i.test(mediaUrl)?"دوبله":/sub|زیرنویس/i.test(mediaUrl)?"زیرنویس":"نامشخص"});
    }
  }
  const seasonList=[...new Set(links.map(x=>x.season).filter(x=>x!==undefined))].sort((a,b)=>a-b).map(n=>({number:n,links:links.filter(x=>x.season===n)}));
  if(!trailer){const t=html.match(/https?:\/\/[^\s"'<>]+?trailer[^\s"'<>]*/i);if(t)trailer=decode(t[0])}
  return {title,poster,rating,imdb,url,kind:seasons.length||/\/series\//i.test(url)?"series":"movie",seasons:seasonList,trailer,links};
}
async function postDetails(value,env) {
  const u=safePageUrl(value,env);
  let last;
  const c=config(env);
  const candidates=[u.href,...c.mirrors.map(m=>{try{return new URL(u.pathname+u.search,m).href}catch{return ""}}).filter(Boolean)];
  for(const candidate of [...new Set(candidates)]){
    const origin=new URL(candidate).origin;
    const profiles=[
      {
        "Referer":candidate,
        "Accept":"text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8",
        "Sec-Fetch-Dest":"document",
        "Sec-Fetch-Mode":"navigate",
        "Sec-Fetch-Site":"same-origin",
        "Upgrade-Insecure-Requests":"1"
      },
      {
        "Referer":origin+"/",
        "Accept":"text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "Sec-Fetch-Dest":"document",
        "Sec-Fetch-Mode":"navigate",
        "Sec-Fetch-Site":"same-origin",
        "Upgrade-Insecure-Requests":"1"
      }
    ];
    for(const headers of profiles){
      try{
        const r=await requestSite(candidate,{headers});
        if(!r.ok){
          let detail="";
          try{detail=(await r.text()).replace(/<[^>]*>/g," ").replace(/\\s+/g," ").trim().slice(0,240)}catch{}
          last=new Error("HTTP "+r.status+(detail?" — "+detail:""));
          continue;
        }
        const final=new URL(r.url||candidate);
        if(final.protocol!=="https:" || !allowed(env).has(final.hostname.toLowerCase())) throw new Error("سایت به دامنه‌ای خارج از فهرست آینه‌های تنظیم‌شده منتقل شد: "+final.hostname);
        const html=await r.text();
        return parsePost(html,final.href);
      }catch(e){last=e}
    }
  }
  throw new Error("دریافت صفحه فیلم ناموفق بود: "+(last?.message||"خطای ناشناخته"));
}
async function stream(request,env) {
  const u=new URL(request.url), target=u.searchParams.get("url");
  if(!target)return new Response("Missing url",{status:400});
  let media;try{media=new URL(target)}catch{return new Response("Invalid url",{status:400})}
  // Proxy only HTTPS public hosts; reject local/private destinations.
  const host=media.hostname.toLowerCase();
  if(media.protocol!=="https:" || host==="localhost" || host.endsWith(".localhost") || host.endsWith(".local") || /^127\.|^10\.|^192\.168\.|^169\.254\.|^172\.(1[6-9]|2\d|3[01])\./.test(host)) return new Response("Host not allowed",{status:403});
  try{
    const headers=new Headers({"User-Agent":UA,"Referer":config(env).base+"/"});
    const range=request.headers.get("Range");if(range)headers.set("Range",range);
    const upstream=await fetch(media.href,{headers,redirect:"follow",signal:AbortSignal.timeout(30000)});
    const h=new Headers();
    for(const k of ["Content-Type","Content-Length","Content-Range","Accept-Ranges","Last-Modified","ETag"]) {const v=upstream.headers.get(k);if(v)h.set(k,v)}
    h.set("Access-Control-Allow-Origin","*");h.set("Access-Control-Allow-Headers","Range");h.set("Cache-Control","private, no-store");h.set("Content-Disposition","inline");
    return new Response(upstream.body,{status:upstream.status,headers:h});
  }catch(e){return new Response(e?.message||"Stream failed",{status:502})}
}
export default {
 async fetch(request,env) {
  const u=new URL(request.url);
  if(request.method==="OPTIONS")return new Response(null,{headers:{"Access-Control-Allow-Origin":"*","Access-Control-Allow-Methods":"GET,HEAD,OPTIONS","Access-Control-Allow-Headers":"Content-Type,Range"}});
  if(u.pathname==="/api/health")return json({ok:true,service:"Film2Media Worker",baseUrl:config(env).base});
  if(u.pathname==="/api/search"&&request.method==="GET"){
   const q=(u.searchParams.get("q")||"").trim();
   if(q.length<2)return json({error:"عبارت جست‌وجو باید حداقل ۲ حرف باشد."},400);
   if(q.length>100)return json({error:"عبارت جست‌وجو بیش از حد طولانی است."},400);
   try{return json({results:await search(q,env)})}catch(e){return json({error:e?.message||"خطای جست‌وجو"},502)}
  }
  if(u.pathname==="/api/post"&&request.method==="GET"){
   const target=u.searchParams.get("url");if(!target)return json({error:"آدرس فیلم ارسال نشده است."},400);
   try{return json(await postDetails(target,env))}catch(e){return json({error:e?.message||"خطای دریافت جزئیات"},502)}
  }
  if(u.pathname==="/api/stream"&&request.method==="GET")return stream(request,env);
  if(u.pathname.startsWith("/api/"))return json({error:"API route not found"},404);
  return new Response(PAGE,{headers:{"Content-Type":"text/html; charset=utf-8","Cache-Control":"public, max-age=300","X-Content-Type-Options":"nosniff"}});
 }
};
