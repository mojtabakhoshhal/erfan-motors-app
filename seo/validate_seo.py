#!/usr/bin/env python3
"""Validate generated SEO site: JSON-LD parses, required tags, sitemap well-formed, no forbidden strings."""
import json, re, sys, os, xml.etree.ElementTree as ET
root = sys.argv[1]
errs, n, types = [], 0, {}
for dp, _, fs in os.walk(root):
    for f in fs:
        if not f.endswith(".html") or f.startswith("google"): continue
        p = os.path.join(dp, f); s = open(p, encoding="utf-8").read(); n += 1
        for tag in ['<link rel="canonical"', '<meta name="description"', 'property="og:image"', '<title>', 'lang="fa" dir="rtl"']:
            if tag not in s: errs.append(f"{p}: missing {tag}")
        if "عرفان موتورز" in s or "جانبازان" in s: errs.append(f"{p}: forbidden name/address")
        blocks = re.findall(r'<script type="application/ld\+json">(.*?)</script>', s, re.S)
        if not blocks: errs.append(f"{p}: no JSON-LD")
        for b in blocks:
            try:
                d = json.loads(b)
                for g in d.get("@graph", [d]):
                    t = g.get("@type"); t = "+".join(t) if isinstance(t, list) else t
                    types[t] = types.get(t, 0) + 1
                    if t == "FAQPage" and not g["mainEntity"]: errs.append(f"{p}: empty FAQ")
                    off = g.get("offers")
                    if off and not (off["lowPrice"] > 0 and off["highPrice"] >= off["lowPrice"]): errs.append(f"{p}: bad offer {off}")
            except Exception as e: errs.append(f"{p}: JSON-LD {e}")
sm = ET.parse(os.path.join(root, "sitemap.xml")).getroot()
locs = [u[0].text for u in sm]
if len(locs) != len(set(locs)): errs.append("sitemap duplicates")
print(json.dumps({"html": n, "sitemap_urls": len(locs), "jsonld_types": types, "errors": errs[:20], "n_errors": len(errs)}, ensure_ascii=False, indent=1))
sys.exit(1 if errs else 0)
