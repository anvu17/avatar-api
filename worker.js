export default {
  fetch(req){
    const url = new URL(req.url);

    if(url.pathname === "/favicon.ico"){
      const ico = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100%" height="100%" fill="#2563eb"/><text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" font-family="sans-serif" font-weight="600" font-size="35" fill="#fff">AV</text></svg>`;
      return new Response(ico, {
        headers: {
          "Content-Type": "image/svg+xml",
          "Cache-Control": "public, max-age=31536000"
        }
      });
    }

    const n = url.searchParams.get("name");
    const bg = url.searchParams.get("background") || "random";
    let c = url.searchParams.get("color");

    let b = bg;
    let hex = "000000";
    if(bg === "random"){
      hex = Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');
      b = "#" + hex;
    }else{
      hex = bg.replace("#", "");
      b = "#" + hex;
    }

    if(!c){
      const r = parseInt(hex.substring(0, 2), 16) || 0;
      const g = parseInt(hex.substring(2, 4), 16) || 0;
      const blu = parseInt(hex.substring(4, 6), 16) || 0;
      const yiq = ((r * 299) + (g * 587) + (blu * 114)) / 1000;
      c = (yiq >= 128) ? "000" : "fff";
    }
    
    const t = c.startsWith("#") ? c : "#" + c;

    let content = "";
    if(n && n.trim()){
      const w = n.trim().split(/\s+/).filter(x => x);
      let s = "";
      if(w.length === 1){
        s = w[0].substring(0, 2).toUpperCase();
      }else if(w.length > 1){
        s = (w[0][0] + w[w.length - 1][0]).toUpperCase();
      }
      content = `<text x="50%" y="50%" dominant-baseline="central" text-anchor="middle" font-family="sans-serif" font-weight="500" font-size="40" fill="${t}">${s}</text>`;
    }else{
      content = `<circle cx="50" cy="38" r="14" fill="${t}"/><path d="M50 58c-14 0-24 12-24 26h48c0-14-10-26-24-26z" fill="${t}"/>`;
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
      <rect width="100%" height="100%" fill="${b}"/>
      ${content}
    </svg>`;

    return new Response(svg, {
      headers: {
        "Content-Type": "image/svg+xml",
        "Cache-Control": "public, max-age=31536000"
      }
    });
  }
};
