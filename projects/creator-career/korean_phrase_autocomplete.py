import json, urllib.parse, urllib.request, time, string, collections, re, sys
def sug(q, yt=False):
    u="https://suggestqueries.google.com/complete/search?client=firefox&"+("ds=yt&" if yt else "")+"q="+urllib.parse.quote(q)
    for i in range(3):
        try: return json.load(urllib.request.urlopen(u, timeout=10))[1]
        except Exception as e: time.sleep(1)
    return []
pre=["how to say in korean ","in korean how to say ","korean for ","how do you say in korean "]
rows=[]
for src in ("google","youtube"):
    for p in pre:
        for ch in [""]+list(string.ascii_lowercase):
            for rank,s in enumerate(sug(p+ch, src=="youtube")):
                rows.append((src,p.strip(),ch,rank,s))
            time.sleep(0.15)
json.dump(rows,open("ac_raw.json","w"))
# normalize phrase
def phrase(s):
    s=s.lower().strip()
    for p in pre:
        p=p.strip()
        if s.startswith(p): return s[len(p):].strip()
    return None
score=collections.Counter(); srcs=collections.defaultdict(set)
for src,p,ch,rank,s in rows:
    ph=phrase(s)
    if not ph or ph in ("google translate","language","alphabet") : continue
    score[ph]+= (10-rank); srcs[ph].add(src)
out=[(ph,sc,sorted(srcs[ph])) for ph,sc in score.most_common()]
json.dump(out,open("ac_ranked.json","w"),ensure_ascii=False)
print(len(rows), len(out))
for ph,sc,s in out[:120]: print(sc, "/".join(s), ph)
