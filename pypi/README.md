# cainiao-coupons — 菜鸟集运各国优惠码查询

Look up Cainiao consolidation (集运) shipping coupon codes by destination country, from the command line or Python. 菜鸟集运优惠码按收货国家查询：澳洲 AUONLY、美国 USONLY、加拿大 CAONLY、泰国 THONLY、日本 JPONLY、新加坡 SG5BSE、马来西亚 MYONLY、俄罗斯 RUONLY、台湾 TW8LLQ、英国 GBWX4G。

> Independent guide, not affiliated with or endorsed by Cainiao. Actual discount as shown at Cainiao checkout. 本工具为独立指南，与菜鸟无隶属或背书关系，优惠以菜鸟结算页为准。

Full guides: https://cainiao-coupons.biggemedtech.com/

## Install

```bash
pip install cainiao-coupons
```

## CLI

```bash
cainiao-coupons            # list all 10 destinations
cainiao-coupons australia  # AUONLY
cainiao-coupons 澳洲        # 中文国名也可以
cainiao-coupons jp         # JPONLY
cainiao-coupons --json     # machine-readable output
```

## Python

```python
from cainiao_coupons import lookup, all_coupons

lookup("Japan")   # {'destination': 'Japan', 'country_zh': '日本', 'code': 'JPONLY', 'url': '...'}
lookup("英国")     # GBWX4G
all_coupons()     # all 10 destinations
```

## Codes by destination

| Destination | 收货地 | Code |
|---|---|---|
| Australia | 澳大利亚 | AUONLY |
| United States | 美国 | USONLY |
| Canada | 加拿大 | CAONLY |
| Thailand | 泰国 | THONLY |
| Japan | 日本 | JPONLY |
| Singapore | 新加坡 | SG5BSE |
| Malaysia | 马来西亚 | MYONLY |
| Russia | 俄罗斯 | RUONLY |
| Taiwan | 台湾 | TW8LLQ |
| United Kingdom | 英国 | GBWX4G |

## License

MIT
