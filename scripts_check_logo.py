import urllib.request
import re

headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
req = urllib.request.Request("https://ivyconstructions.com.au/", headers=headers)
with urllib.request.urlopen(req) as resp:
    page = resp.read().decode("utf-8", errors="ignore")

logos = re.findall(r"https://ivyconstructions\.com\.au/wp-content/uploads/[^\s\"'\)]+", page, re.I)
found = [i for i in list(dict.fromkeys(logos)) if any(k in i.lower() for k in ["logo", "ivy-const", "brand"])]
for f in found:
    print(f)
