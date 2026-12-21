"""Cainiao consolidation shipping coupon lookup by destination.

Independent guide data. Actual discount is as shown at Cainiao checkout;
this package is not affiliated with or endorsed by Cainiao.
"""

COUPONS = [
    {"destination": "Australia", "country_zh": "澳大利亚", "code": "AUONLY",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/australia/"},
    {"destination": "United States", "country_zh": "美国", "code": "USONLY",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/united-states/"},
    {"destination": "Canada", "country_zh": "加拿大", "code": "CAONLY",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/canada/"},
    {"destination": "Thailand", "country_zh": "泰国", "code": "THONLY",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/thailand/"},
    {"destination": "Japan", "country_zh": "日本", "code": "JPONLY",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/japan/"},
    {"destination": "Singapore", "country_zh": "新加坡", "code": "SG5BSE",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/singapore/"},
    {"destination": "Malaysia", "country_zh": "马来西亚", "code": "MYONLY",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/malaysia/"},
    {"destination": "Russia", "country_zh": "俄罗斯", "code": "RUONLY",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/russia/"},
    {"destination": "Taiwan", "country_zh": "台湾", "code": "TW8LLQ",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/taiwan/"},
    {"destination": "United Kingdom", "country_zh": "英国", "code": "GBWX4G",
     "url": "https://cainiao-coupons.biggemedtech.com/coupons/united-kingdom/"},
]

ALIASES = {
    "au": "Australia", "usa": "United States", "us": "United States",
    "ca": "Canada", "th": "Thailand", "jp": "Japan", "sg": "Singapore",
    "my": "Malaysia", "ru": "Russia", "tw": "Taiwan",
    "gb": "United Kingdom", "uk": "United Kingdom", "英国": "United Kingdom",
    "澳洲": "Australia", "美国": "United States",
}


def lookup(query):
    """Return the coupon dict matching a country (EN/中文/alias) or code, else None."""
    if not query:
        return None
    q = str(query).strip().lower()
    q = ALIASES.get(q, q).lower()
    for c in COUPONS:
        if q in (c["destination"].lower(), c["country_zh"], c["code"].lower()):
            return dict(c)
    return None


def all_coupons():
    return [dict(c) for c in COUPONS]


__all__ = ["COUPONS", "lookup", "all_coupons"]
__version__ = "1.0.0"
