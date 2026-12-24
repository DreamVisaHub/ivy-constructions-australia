import urllib.request
import re
import json

headers = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"}
team_slugs = [
    ("martin-beuth", "Martin Beuth", "Managing Director"),
    ("hugo-beresford", "Hugo Beresford", "Construction Director"),
    ("skye-hartcher", "Skye Hartcher", "Project Manager"),
    ("elementor-988184", "Jeremy Birthisel", "Senior Project Coordinator"),
    ("timothy-jurcic", "Timothy Jurcic", "Junior Project Coordinator"),
    ("stefan-paklovic", "Stefan Paklovic", "Estimator"),
    ("lexie-sun", "Lexie Sun", "Graduate Project Coordinator"),
    ("shane-kercheval", "Shane Kercheval", "Site Manager")
]

results = {}
for slug, name, role in team_slugs:
    url = f"https://ivyconstructions.com.au/team/{slug}/"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=10) as resp:
            page = resp.read().decode("utf-8", errors="ignore")
    except Exception as e:
        print(f"Error {slug}: {e}")
        continue
    imgs = re.findall(r"https://ivyconstructions\.com\.au/wp-content/uploads/[^\s\"'\)]+\.(?:jpg|jpeg|png|webp)", page)
    # Find portrait
    filtered = [i for i in imgs if not any(x in i.lower() for x in ["logo", "loader", "favicon", "150x", "300x"])]
    results[slug] = {
        "name": name,
        "role": role,
        "photos": list(dict.fromkeys(filtered))[:3]
    }

print(json.dumps(results, indent=2))
with open("team_photos.json", "w") as f:
    json.dump(results, f, indent=2)
