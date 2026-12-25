# 静态页面独立正文价值复核

实际读取 6 份 sitemap 的 4432 个静态页面，覆盖 24 种语言。3831 页参加正文比较，432 个交互工具、169 个聚合目录按功能单列。

高重复候选 928 对，涉及 213 页；实质正文不足候选 214 页；两项合并去重 214 页。以下是人工复核线索，不据此自动删除页面或设置 noindex。

## 按语言统计

| 语言 | 全部 | 工具 | 目录 | 正文 | 长度线 | 高重复页 | 不足页 | 去重待查 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| zh | 200 | 18 | 8 | 174 | 121 | 0 | 0 | 0 |
| en | 184 | 18 | 7 | 159 | 240 | 0 | 0 | 0 |
| ja | 184 | 18 | 7 | 159 | 214 | 9 | 10 | 10 |
| th | 184 | 18 | 7 | 159 | 240 | 9 | 9 | 9 |
| ru | 184 | 18 | 7 | 159 | 240 | 9 | 9 | 9 |
| fr-ca | 184 | 18 | 7 | 159 | 240 | 9 | 9 | 9 |
| zh-tw | 184 | 18 | 7 | 159 | 113 | 8 | 8 | 8 |
| es | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| ms | 184 | 18 | 7 | 159 | 240 | 9 | 9 | 9 |
| ta | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| pa | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| vi | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| fil | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| ar | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| ko | 184 | 18 | 7 | 159 | 185 | 10 | 10 | 10 |
| pt | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| ur | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| pl | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| ro | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| bn | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| hi | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| id | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| my | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |
| km | 184 | 18 | 7 | 159 | 240 | 10 | 10 | 10 |

## 正文类型分布

| 类型 | 页数 | 归一长度中位数 | 独有片段中位数 | 高重复对 | 高重复页 | 不足页 |
|---|---:|---:|---:|---:|---:|---:|
| 指南 | 2919 | 3156 | 987 | 0 | 0 | 0 |
| 国别页 | 240 | 502 | 0 | 928 | 213 | 214 |
| redemption | 120 | 919 | 556 | 0 | 0 | 0 |
| routes | 120 | 902 | 662 | 0 | 0 | 0 |
| troubleshooting | 144 | 1504 | 686 | 0 | 0 | 0 |
| shipping-guide | 96 | 2655 | 1821 | 0 | 0 | 0 |
| myonly | 24 | 1014 | 947 | 0 | 0 | 0 |
| sea-freight | 24 | 1347 | 1275 | 0 | 0 | 0 |
| tutorial | 24 | 1518 | 1415 | 0 | 0 | 0 |
| december-2026 | 24 | 944 | 883 | 0 | 0 | 0 |
| about | 24 | 617 | 484 | 0 | 0 | 0 |
| help | 72 | 581 | 474 | 0 | 0 | 0 |

## 国别页复核清单

待查页中有 214 个国别页，其中 213 页没有独有七字片段。先复核这些页面是否仅复述相同步骤与 FAQ，再看短页是否已提供独立的目的地决策信息。可补充当地计费场景、配送限制或异常处理依据，勿仅替换国家名和币种。

下表将同一前缀下的待查目的地合并列出；实际路径为前缀加目的地及末尾斜杠。

| 路径前缀 | 高重复 | 仅正文不足 |
|---|---|---|
| `/ja/coupons/` | australia, united-states, canada, singapore, thailand, taiwan, malaysia, russia, united-kingdom | japan |
| `/th/coupons/` | australia, united-states, canada, japan, singapore, taiwan, malaysia, russia, united-kingdom | — |
| `/ru/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, united-kingdom | — |
| `/fr-ca/coupons/` | australia, united-states, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/zh-tw/coupons/` | australia, united-states, japan, singapore, thailand, malaysia, russia, united-kingdom | — |
| `/es/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/ms/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, russia, united-kingdom | — |
| `/ta/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/pa/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/vi/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/fil/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/ar/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/ko/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/pt/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/ur/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/pl/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/ro/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/bn/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/hi/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/id/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/my/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |
| `/km/coupons/` | australia, united-states, canada, japan, singapore, thailand, taiwan, malaysia, russia, united-kingdom | — |

## 高重复样本

每个命中组展示相似度最高的一对。路径对应站点根目录，斜杠结尾读取 index.html。摘录来自去模板后、归一前的正文开头。

**ja/国别页** · 36 对，最高 100.0%

- `/ja/coupons/united-states/`（长度 294，独有 0）：Cainiaoを開く — Cainiaoの公式アプリまたは公式配送サービスのページを開きます。 配送先を選ぶ — 配送先と配送ルートを選択します。 コードを適用する — …
- `/ja/coupons/australia/`（长度 294，独有 0）：Cainiaoを開く — Cainiaoの公式アプリまたは公式配送サービスのページを開きます。 配送先を選ぶ — 配送先と配送ルートを選択します。 コードを適用する — …

**th/国别页** · 36 对，最高 100.0%

- `/th/coupons/united-states/`（长度 567，独有 0）：เปิด Cainiao — เปิดแอปอย่างเป็นทางการของ Cainiao หรือเข้าเว็บไซต์บริการจัดส่งอย่างเป็…
- `/th/coupons/australia/`（长度 567，独有 0）：เปิด Cainiao — เปิดแอปอย่างเป็นทางการของ Cainiao หรือเข้าเว็บไซต์บริการจัดส่งอย่างเป็…

**ru/国别页** · 36 对，最高 100.0%

- `/ru/coupons/united-states/`（长度 603，独有 0）：Откройте Cainiao — Откройте официальное приложение Cainiao или сайт службы доставки C…
- `/ru/coupons/australia/`（长度 603，独有 0）：Откройте Cainiao — Откройте официальное приложение Cainiao или сайт службы доставки C…

**fr-ca/国别页** · 36 对，最高 100.0%

- `/fr-ca/coupons/united-states/`（长度 669，独有 0）：Ouvrir Cainiao — Ouvrez l’application officielle de Cainiao ou accédez à son service …
- `/fr-ca/coupons/australia/`（长度 669，独有 0）：Ouvrir Cainiao — Ouvrez l’application officielle de Cainiao ou accédez à son service …

**zh-tw/国别页** · 28 对，最高 100.0%

- `/zh-tw/coupons/united-states/`（长度 200，独有 0）：開啟 Cainiao — 開啟官方 App 或運送服務頁面。 選擇目的地 — 選擇收件地和運送路線。 套用優惠碼 — 結算運費時，將優惠碼貼到優惠碼欄位。 確認總金額 —…
- `/zh-tw/coupons/australia/`（长度 200，独有 0）：開啟 Cainiao — 開啟官方 App 或運送服務頁面。 選擇目的地 — 選擇收件地和運送路線。 套用優惠碼 — 結算運費時，將優惠碼貼到優惠碼欄位。 確認總金額 —…

**es/国别页** · 45 对，最高 100.0%

- `/es/coupons/united-states/`（长度 528，独有 0）：Abre Cainiao — Abre la aplicación oficial o el servicio de envíos. Elige un destino —…
- `/es/coupons/australia/`（长度 528，独有 0）：Abre Cainiao — Abre la aplicación oficial o el servicio de envíos. Elige un destino —…

**ms/国别页** · 36 对，最高 100.0%

- `/ms/coupons/united-states/`（长度 555，独有 0）：Buka Cainiao — Buka aplikasi rasmi atau perkhidmatan penghantaran rasmi. Pilih destin…
- `/ms/coupons/australia/`（长度 555，独有 0）：Buka Cainiao — Buka aplikasi rasmi atau perkhidmatan penghantaran rasmi. Pilih destin…

**ta/国别页** · 45 对，最高 100.0%

- `/ta/coupons/united-states/`（长度 792，独有 0）：Cainiao செயலியைத் திறக்கவும் — அதிகாரப்பூர்வ செயலி அல்லது பார்சல் அனுப்பும் சேவையைத் …
- `/ta/coupons/australia/`（长度 792，独有 0）：Cainiao செயலியைத் திறக்கவும் — அதிகாரப்பூர்வ செயலி அல்லது பார்சல் அனுப்பும் சேவையைத் …

**pa/国别页** · 45 对，最高 100.0%

- `/pa/coupons/united-states/`（长度 479，独有 0）：Cainiao ਖੋਲ੍ਹੋ — ਅਧਿਕਾਰਤ ਐਪ ਜਾਂ ਸ਼ਿਪਿੰਗ ਸੇਵਾ ਖੋਲ੍ਹੋ। ਮੰਜ਼ਿਲ ਚੁਣੋ — ਆਪਣੀ ਮੰਜ਼ਿਲ ਅਤੇ ਪਾ…
- `/pa/coupons/australia/`（长度 479，独有 0）：Cainiao ਖੋਲ੍ਹੋ — ਅਧਿਕਾਰਤ ਐਪ ਜਾਂ ਸ਼ਿਪਿੰਗ ਸੇਵਾ ਖੋਲ੍ਹੋ। ਮੰਜ਼ਿਲ ਚੁਣੋ — ਆਪਣੀ ਮੰਜ਼ਿਲ ਅਤੇ ਪਾ…

**vi/国别页** · 45 对，最高 100.0%

- `/vi/coupons/united-states/`（长度 479，独有 0）：Mở Cainiao — Mở ứng dụng hoặc dịch vụ vận chuyển chính thức. Chọn điểm đến — Chọn điể…
- `/vi/coupons/australia/`（长度 479，独有 0）：Mở Cainiao — Mở ứng dụng hoặc dịch vụ vận chuyển chính thức. Chọn điểm đến — Chọn điể…

**fil/国别页** · 45 对，最高 100.0%

- `/fil/coupons/united-states/`（长度 596，独有 0）：Buksan ang Cainiao — Buksan ang opisyal na app o serbisyo sa pagpapadala. Pumili ng d…
- `/fil/coupons/australia/`（长度 596，独有 0）：Buksan ang Cainiao — Buksan ang opisyal na app o serbisyo sa pagpapadala. Pumili ng d…

**ar/国别页** · 45 对，最高 100.0%

- `/ar/coupons/united-states/`（长度 415，独有 0）：افتح Cainiao — افتح التطبيق الرسمي أو خدمة الشحن الرسمية. اختر الوجهة — اختر وجهتك وم…
- `/ar/coupons/australia/`（长度 415，独有 0）：افتح Cainiao — افتح التطبيق الرسمي أو خدمة الشحن الرسمية. اختر الوجهة — اختر وجهتك وم…

**ko/国别页** · 45 对，最高 100.0%

- `/ko/coupons/united-states/`（长度 239，独有 0）：Cainiao 열기 — 공식 앱이나 배송 서비스 페이지를 여세요. 배송지 선택 — 배송지와 배송 경로를 선택하세요. 코드 적용 — 배송비 결제 화면의 프…
- `/ko/coupons/australia/`（长度 239，独有 0）：Cainiao 열기 — 공식 앱이나 배송 서비스 페이지를 여세요. 배송지 선택 — 배송지와 배송 경로를 선택하세요. 코드 적용 — 배송비 결제 화면의 프…

**pt/国别页** · 45 对，最高 100.0%

- `/pt/coupons/united-states/`（长度 502，独有 0）：Abra a Cainiao — Abra a app oficial ou o serviço de envios. Escolha o destino — Selec…
- `/pt/coupons/australia/`（长度 502，独有 0）：Abra a Cainiao — Abra a app oficial ou o serviço de envios. Escolha o destino — Selec…

**ur/国别页** · 45 对，最高 100.0%

- `/ur/coupons/united-states/`（长度 452，独有 0）：Cainiao کھولیں — آفیشل ایپ یا شپنگ سروس کھولیں۔ منزل منتخب کریں — اپنی منزل اور شپنگ …
- `/ur/coupons/australia/`（长度 452，独有 0）：Cainiao کھولیں — آفیشل ایپ یا شپنگ سروس کھولیں۔ منزل منتخب کریں — اپنی منزل اور شپنگ …

**pl/国别页** · 45 对，最高 100.0%

- `/pl/coupons/united-states/`（长度 489，独有 0）：Otwórz Cainiao — Otwórz oficjalną aplikację lub serwis wysyłkowy. Wybierz kraj docelo…
- `/pl/coupons/australia/`（长度 489，独有 0）：Otwórz Cainiao — Otwórz oficjalną aplikację lub serwis wysyłkowy. Wybierz kraj docelo…

**ro/国别页** · 45 对，最高 100.0%

- `/ro/coupons/united-states/`（长度 530，独有 0）：Deschide Cainiao — Deschide aplicația oficială sau serviciul de livrare. Alege destin…
- `/ro/coupons/australia/`（长度 530，独有 0）：Deschide Cainiao — Deschide aplicația oficială sau serviciul de livrare. Alege destin…

**bn/国别页** · 45 对，最高 100.0%

- `/bn/coupons/united-states/`（长度 486，独有 0）：Cainiao খুলুন — অফিশিয়াল অ্যাপ বা শিপিং পরিষেবা খুলুন। গন্তব্য বেছে নিন — আপনার গন্ত…
- `/bn/coupons/australia/`（长度 486，独有 0）：Cainiao খুলুন — অফিশিয়াল অ্যাপ বা শিপিং পরিষেবা খুলুন। গন্তব্য বেছে নিন — আপনার গন্ত…

**hi/国别页** · 45 对，最高 100.0%

- `/hi/coupons/united-states/`（长度 436，独有 0）：Cainiao खोलें — आधिकारिक ऐप या शिपिंग सेवा खोलें। गंतव्य चुनें — अपना गंतव्य और शिपिं…
- `/hi/coupons/australia/`（长度 436，独有 0）：Cainiao खोलें — आधिकारिक ऐप या शिपिंग सेवा खोलें। गंतव्य चुनें — अपना गंतव्य और शिपिं…

**id/国别页** · 45 对，最高 100.0%

- `/id/coupons/united-states/`（长度 542，独有 0）：Buka Cainiao — Buka aplikasi resmi atau layanan pengiriman. Pilih tujuan — Pilih tuju…
- `/id/coupons/australia/`（长度 542，独有 0）：Buka Cainiao — Buka aplikasi resmi atau layanan pengiriman. Pilih tujuan — Pilih tuju…

**my/国别页** · 45 对，最高 100.0%

- `/my/coupons/united-states/`（长度 767，独有 0）：Cainiao ကို ဖွင့်ပါ — တရားဝင်အက်ပ် သို့မဟုတ် ပို့ဆောင်ရေးဝန်ဆောင်မှုကို ဖွင့်ပါ။ ပို့…
- `/my/coupons/australia/`（长度 767，独有 0）：Cainiao ကို ဖွင့်ပါ — တရားဝင်အက်ပ် သို့မဟုတ် ပို့ဆောင်ရေးဝန်ဆောင်မှုကို ဖွင့်ပါ။ ပို့…

**km/国别页** · 45 对，最高 100.0%

- `/km/coupons/united-states/`（长度 603，独有 0）：បើក Cainiao — បើកកម្មវិធីផ្លូវការ ឬសេវាដឹកជញ្ជូន។ ជ្រើសរើសគោលដៅ — ជ្រើសរើសគោលដៅ និងផ្…
- `/km/coupons/australia/`（长度 603，独有 0）：បើក Cainiao — បើកកម្មវិធីផ្លូវការ ឬសេវាដឹកជញ្ជូន។ ជ្រើសរើសគោលដៅ — ជ្រើសរើសគោលដៅ និងផ្…

## 正文不足样本

每组列独有片段最少的一页。长度足够但独有片段少，表示相同内容在同语同类页反复出现。

| 组 | 命中/全组 | 样本 | 长度 | 独有片段 |
|---|---:|---|---:|---:|
| ja/国别页 | 10/10 | `/ja/coupons/australia/` | 294 | 0 |
| th/国别页 | 9/10 | `/th/coupons/australia/` | 567 | 0 |
| ru/国别页 | 9/10 | `/ru/coupons/australia/` | 603 | 0 |
| fr-ca/国别页 | 9/10 | `/fr-ca/coupons/australia/` | 669 | 0 |
| zh-tw/国别页 | 8/10 | `/zh-tw/coupons/australia/` | 200 | 0 |
| es/国别页 | 10/10 | `/es/coupons/australia/` | 528 | 0 |
| ms/国别页 | 9/10 | `/ms/coupons/australia/` | 555 | 0 |
| ta/国别页 | 10/10 | `/ta/coupons/australia/` | 792 | 0 |
| pa/国别页 | 10/10 | `/pa/coupons/australia/` | 479 | 0 |
| vi/国别页 | 10/10 | `/vi/coupons/australia/` | 479 | 0 |
| fil/国别页 | 10/10 | `/fil/coupons/australia/` | 596 | 0 |
| ar/国别页 | 10/10 | `/ar/coupons/australia/` | 415 | 0 |
| ko/国别页 | 10/10 | `/ko/coupons/australia/` | 239 | 0 |
| pt/国别页 | 10/10 | `/pt/coupons/australia/` | 502 | 0 |
| ur/国别页 | 10/10 | `/ur/coupons/australia/` | 452 | 0 |
| pl/国别页 | 10/10 | `/pl/coupons/australia/` | 489 | 0 |
| ro/国别页 | 10/10 | `/ro/coupons/australia/` | 530 | 0 |
| bn/国别页 | 10/10 | `/bn/coupons/australia/` | 486 | 0 |
| hi/国别页 | 10/10 | `/hi/coupons/australia/` | 436 | 0 |
| id/国别页 | 10/10 | `/id/coupons/australia/` | 542 | 0 |
| my/国别页 | 10/10 | `/my/coupons/australia/` | 767 | 0 |
| km/国别页 | 10/10 | `/km/coupons/australia/` | 603 | 0 |

## 口径与复跑

- 从 main 取正文，有 article 时优先用它。排除导航、页脚、脚本、侧栏、标题、通用优惠码区、表单、推荐、来源列表和链接文字。正文保留步骤、FAQ、表格和实际数字。内联链接文字也会被扣除，短文需回看原页。
- 依据站点目的地及各语言词表消除国家名称、别名、优惠码和币种差异，做 NFKC、大小写及标点空白归一。长度按归一后的 UTF-16 单元计；语言变格、地名等仍可能产生差异。
- 只在同语言同类型内比较。指南含独立 .html，国别页与兑换、路线、排障等分开。正文每连续 7 字形成一个去重片段。只在本页出现的片段计为独有，共用说明不计入独有量。单页组只能判断长度。
- 高重复：两页片段交集除以并集 ≥ 75.0%。按独有片段比例、集合大小比两道上界剪枝，178296 个同组可能组合只实际求交 16278 次。
- 不足：长度低于本语指南长度中位数的 15%（四舍五入后限制在 80–240），或独有片段少于该长度线的一半。两项可重叠。
- 例外：工具路由须有输入及结果区；首页、专题和索引须至少有 3 个不同的站内相对链接。仅判断静态结构，不验证交互执行。
- 复跑：`node tools/audit-index-value.mjs`，只更新本报告。
