"""Alte WordPress-Adressen aus dem Internet-Archiv holen und je Adresse das heutige Ziel messen (nur lesen)."""
import json, urllib.request

CDX = ("https://web.archive.org/cdx/search/cdx?url=persos-personal.de/*&output=json&fl=original"
       "&filter=statuscode:200&filter=mimetype:text/html&to=20260501&collapse=urlkey&limit=500")
WWW = "https://www.persos-personal.de"

class KeinFolgen(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *a, **k):
        return None

def ziel(url):
    sprung = 0
    oeffner = urllib.request.build_opener(KeinFolgen)
    while sprung < 6:
        try:
            r = oeffner.open(urllib.request.Request(url, headers={"User-Agent": "persos-check"}), timeout=20)
            return sprung, r.status, url
        except urllib.error.HTTPError as e:
            if e.code in (301, 302, 307, 308):
                url = urllib.parse.urljoin(url, e.headers["Location"]); sprung += 1; continue
            return sprung, e.code, url
    return sprung, "Schleife", url

alte = sorted({u.split("://", 1)[1].replace(":80", "").replace("persos-personal.de", "", 1)
               for (u,) in json.load(urllib.request.urlopen(CDX, timeout=60))[1:]})
for pfad in alte:
    s, code, end = ziel("https://persos-personal.de" + pfad)
    print(f"{code} · {s} Sprung · {pfad} → {end.replace(WWW, '')}")
