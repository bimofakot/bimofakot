import json, os, time, urllib.request
SITES = ["massbim.my.id"] + [f"{s}.massbim.my.id" for s in ["kasir","booking","setoran","streamstore","lens","lab","blog"]]
try: hist = json.load(open("old/history.json"))
except (OSError, ValueError): hist = []
now = {}
for s in SITES:
    t = time.time()
    try:
        urllib.request.urlopen(urllib.request.Request(f"https://{s}/", headers={"User-Agent": "massbim-status"}), timeout=15)
        now[s] = round((time.time() - t) * 1000)
    except Exception as e:
        print(s, e); now[s] = None
hist = (hist + [now])[-1440:]
os.makedirs("out", exist_ok=True)
json.dump(hist, open("out/history.json", "w"))
checks = [v for h in hist for v in h.values()]
pct = 100 * sum(v is not None for v in checks) / len(checks)
ms = [v for v in now.values() if v is not None]
stamp = time.strftime("%d-%m-%Y %H:%M", time.gmtime(time.time() + 7 * 3600))
for name, bg, fg, mu, ln, ac in [("status-dark","#0f1a2b","#f3f6fa","#94a3b8","#233247","#22a6c9"), ("status-light","#f3f6fa","#09111e","#52606f","#d5dde6","#0e7490")]:
    rows = ""
    for i, (s, v) in enumerate(now.items()):
        y = 78 + i * 26; c = "#f85149" if v is None else "#2da44e"
        rows += f'<circle cx="24" cy="{y-5}" r="5" fill="{c}"><animate attributeName="opacity" values="1;.35;1" dur="2s" repeatCount="indefinite"/></circle><text x="40" y="{y}" fill="{fg}">{s}</text><text x="396" y="{y}" text-anchor="end" fill="{mu}">{"gangguan" if v is None else f"{v} ms"}</text>'
    h = 78 + len(now) * 26 + 16
    open(f"out/{name}.svg", "w").write(f'<svg xmlns="http://www.w3.org/2000/svg" width="420" height="{h}" font-family="system-ui,sans-serif" font-size="14"><rect width="420" height="{h}" rx="12" fill="{bg}" stroke="{ln}"/><rect x="0" y="22" width="4" height="30" rx="2" fill="{ac}"/><text x="18" y="30" font-size="18" font-weight="700" fill="{fg}">Uptime {pct:.2f}% · {len(ms)}/{len(now)} aktif</text><text x="18" y="50" font-size="12" fill="{mu}">{len(hist)} pengecekan terakhir · {stamp} WIB</text>{rows}</svg>')
