import argparse
import json
import sys

from . import all_coupons, lookup


def main(argv=None):
    p = argparse.ArgumentParser(
        prog="cainiao-coupons",
        description="菜鸟集运各国优惠码查询 / Cainiao consolidation coupon lookup by destination",
    )
    p.add_argument("query", nargs="?", help="destination country, 中文国名, alias (au/us/jp...) or code; omit to list all")
    p.add_argument("--json", action="store_true", help="output JSON")
    args = p.parse_args(argv)

    rows = all_coupons() if not args.query else ([lookup(args.query)] if lookup(args.query) else [])
    if not rows:
        print(f"No coupon found for: {args.query}", file=sys.stderr)
        return 1
    if args.json:
        print(json.dumps(rows, ensure_ascii=False, indent=2))
    else:
        for c in rows:
            print(f"{c['country_zh']} {c['destination']}: {c['code']}  {c['url']}")
        print("Independent guide; actual discount as shown at Cainiao checkout. 以菜鸟结算页为准。")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
