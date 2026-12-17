import { extraForms } from './calculator-extra.mjs';

const forms = {
  ...extraForms,
  'zh-CN': {
    optional: '选填',
    route: '线路',
    weight: '计费重量',
    fees: '附加费',
    base: '首重',
    price: '首重价',
    step: '每档续重',
    rate: '每档续重价',
    limit: '满减门槛',
    discount: '可减金额',
    title: '运费计算器 · 两条线路比价',
    intro: '按各线路报价分别填写计费重量，续重不足一档按一档算。重量最多填三位小数，金额最多填两位。',
    currency: '两条线路的报价币种',
    conversion: '本工具不换汇。切换币种会清空金额，保留重量。',
    coupons: '每条线路可填一张运费券。无门槛时只填可减金额，无券留空。附加费不计入满减门槛，也不能抵扣。',
    compare: '对比运费',
    reset: '清空',
    note: '估算不含未填写的费用，实际优惠与应付金额以结算页为准。',
    noscript: '请启用 JavaScript 进行计算。',
  },
  'en': {
    optional: 'optional',
    route: 'Route',
    weight: 'Billable weight',
    fees: 'Extra fees',
    base: 'Included weight',
    price: 'Base price',
    step: 'Weight increment',
    rate: 'Price per increment',
    limit: 'Coupon minimum',
    discount: 'Coupon value',
    title: 'Shipping calculator: compare two routes',
    intro: 'Enter the billable weight for each route. Partial increments round up. Use up to three decimal places for kg and two for amounts.',
    currency: 'Quote currency for both routes',
    conversion: 'No currency conversion. Changing currency clears all amounts but keeps weights.',
    coupons: 'Enter one coupon per route, or leave both coupon fields blank. Leave the minimum blank for an unconditional discount. Extra fees do not count toward the minimum and cannot be discounted.',
    compare: 'Compare costs',
    reset: 'Reset',
    note: 'Estimates exclude unlisted fees. Check the final price and discounts at checkout.',
    noscript: 'Enable JavaScript to calculate shipping.',
  },
  'ja-JP': {
    optional: '任意', route: '配送ルート', weight: '課金重量', fees: '追加手数料',
    base: '基本料金の対象重量', price: '基本料金', step: '超過重量の課金単位', rate: '1単位あたりの料金',
    limit: 'クーポン利用最低額', discount: '割引額',
    title: '送料計算ツール：2つの配送ルートを比較',
    intro: '各ルートの見積もりに記載された課金重量を入力してください。超過重量は課金単位ごとに切り上げます。重量は小数第3位、金額は小数第2位まで入力できます。',
    currency: '両ルート共通の見積通貨',
    conversion: '為替換算は行いません。通貨を変更すると金額のみが消去され、重量は残ります。',
    coupons: '各ルートで使える送料クーポンは1枚です。最低額の条件がなければ割引額のみを入力し、クーポンがなければ両方とも空欄にしてください。追加手数料は最低額の判定にも割引にも含まれません。',
    compare: '送料を比較', reset: 'リセット',
    note: '未入力の費用は含まれません。実際の割引額とお支払い金額は決済画面でご確認ください。',
    noscript: '計算するには JavaScript を有効にしてください。',
  },
  'th-TH': {
    optional: 'ไม่บังคับ', route: 'เส้นทาง', weight: 'น้ำหนักที่ใช้คิดค่าขนส่ง', fees: 'ค่าธรรมเนียมเพิ่มเติม',
    base: 'น้ำหนักเริ่มต้น', price: 'ราคาเริ่มต้น', step: 'น้ำหนักต่อหน่วยที่เพิ่ม', rate: 'ราคาต่อหน่วยที่เพิ่ม',
    limit: 'ยอดขั้นต่ำในการใช้คูปอง', discount: 'มูลค่าส่วนลด',
    title: 'เครื่องคำนวณค่าขนส่ง: เปรียบเทียบ 2 เส้นทาง',
    intro: 'กรอกน้ำหนักที่ใช้คิดค่าขนส่งของแต่ละเส้นทางแยกกัน เศษของน้ำหนักส่วนเกินจะปัดขึ้นเป็นหน่วยเต็ม ระบุน้ำหนักได้ไม่เกิน 3 ตำแหน่งทศนิยม และจำนวนเงินไม่เกิน 2 ตำแหน่งทศนิยม',
    currency: 'สกุลเงินที่ใช้ทั้งสองเส้นทาง',
    conversion: 'ไม่มีการแปลงสกุลเงิน เมื่อเปลี่ยนสกุลเงิน ระบบจะล้างเฉพาะจำนวนเงินและเก็บค่าน้ำหนักไว้',
    coupons: 'ใช้คูปองค่าขนส่งได้เส้นทางละ 1 ใบ หากไม่มียอดขั้นต่ำ ให้กรอกเฉพาะมูลค่าส่วนลด หากไม่มีคูปอง ให้เว้นว่างทั้งสองช่อง ค่าธรรมเนียมเพิ่มเติมไม่นับรวมในยอดขั้นต่ำและไม่สามารถใช้ส่วนลดได้',
    compare: 'เปรียบเทียบค่าขนส่ง', reset: 'ล้างข้อมูล',
    note: 'ยอดประมาณการไม่รวมค่าใช้จ่ายที่ไม่ได้กรอก โปรดตรวจสอบส่วนลดและยอดจริงที่หน้าชำระเงิน',
    noscript: 'โปรดเปิดใช้งาน JavaScript เพื่อคำนวณค่าขนส่ง',
  },
  'ru-RU': {
    optional: 'необязательно', route: 'Маршрут', weight: 'Расчётный вес', fees: 'Дополнительные сборы',
    base: 'Вес в базовом тарифе', price: 'Базовая стоимость', step: 'Шаг тарификации', rate: 'Цена за шаг',
    limit: 'Минимум для купона', discount: 'Сумма скидки',
    title: 'Калькулятор доставки: сравнение двух маршрутов',
    intro: 'Укажите расчётный вес отдельно для каждого маршрута. Неполный шаг сверх базового веса оплачивается как полный. Для веса можно указать до трёх знаков после запятой, для сумм — до двух.',
    currency: 'Валюта для обоих маршрутов',
    conversion: 'Конвертации валют нет. При смене валюты суммы удаляются, а значения веса сохраняются.',
    coupons: 'Для каждого маршрута можно указать один купон на доставку. Если минимальной суммы нет, укажите только скидку. Если купона нет, оставьте оба поля пустыми. Дополнительные сборы не учитываются при проверке минимума, и скидка на них не действует.',
    compare: 'Сравнить стоимость', reset: 'Сбросить',
    note: 'В расчёт входят только указанные расходы. Проверьте итоговую сумму и скидку на странице оплаты.',
    noscript: 'Для расчёта включите JavaScript.',
  },
  'zh-TW': {
    optional: '選填', route: '路線', weight: '計費重量', fees: '附加費',
    base: '首重', price: '首重運費', step: '每級續重', rate: '每級續重運費',
    limit: '優惠券使用門檻', discount: '折抵金額',
    title: '運費試算：比較兩條路線',
    intro: '請依各路線的報價分別填寫計費重量。續重不足一級以一級計算。重量最多可填至小數點後三位，金額最多兩位。',
    currency: '兩條路線的報價幣別',
    conversion: '本工具不提供匯率換算。切換幣別會清除所有金額，保留重量。',
    coupons: '每條路線可填一張運費優惠券。無門檻時只填折抵金額，沒有優惠券時兩欄皆留空。附加費不列入使用門檻，也不能折抵。',
    compare: '比較運費', reset: '清除重填',
    note: '試算不含未填寫的費用，實際優惠及應付金額以結帳頁面為準。',
    noscript: '請啟用 JavaScript 以試算運費。',
  },
  'ms-MY': {
    optional: 'pilihan', route: 'Laluan', weight: 'Berat yang dicaj', fees: 'Caj tambahan',
    base: 'Berat dalam kadar asas', price: 'Harga asas', step: 'Unit berat tambahan', rate: 'Harga seunit tambahan',
    limit: 'Amaun minimum kupon', discount: 'Nilai diskaun',
    title: 'Kalkulator kos penghantaran: bandingkan dua laluan',
    intro: 'Masukkan berat yang dicaj bagi setiap laluan. Pecahan unit berat tambahan dibundarkan ke atas kepada satu unit penuh. Gunakan sehingga tiga tempat perpuluhan untuk berat dan dua untuk amaun.',
    currency: 'Mata wang sebut harga bagi kedua-dua laluan',
    conversion: 'Tiada penukaran mata wang. Apabila mata wang ditukar, semua amaun dipadamkan tetapi berat dikekalkan.',
    coupons: 'Gunakan satu kupon penghantaran bagi setiap laluan. Jika tiada amaun minimum, masukkan nilai diskaun sahaja. Jika tiada kupon, biarkan kedua-dua ruangan kosong. Caj tambahan tidak dikira dalam amaun minimum dan tidak layak mendapat diskaun.',
    compare: 'Bandingkan kos', reset: 'Tetapkan semula',
    note: 'Anggaran tidak termasuk kos yang tidak dimasukkan. Semak diskaun dan jumlah sebenar di halaman pembayaran.',
    noscript: 'Aktifkan JavaScript untuk mengira kos penghantaran.',
  },
  'fr-CA': {
    optional: 'facultatif', route: 'Trajet', weight: 'Poids facturable', fees: 'Frais supplémentaires',
    base: 'Poids inclus', price: 'Tarif de base', step: 'Poids par tranche', rate: 'Tarif par tranche',
    limit: 'Minimum requis pour le coupon', discount: 'Montant du rabais',
    title: 'Calcul des frais de livraison : comparez deux trajets',
    intro: 'Indiquez le poids facturable pour chaque trajet. Toute tranche de poids supplémentaire entamée est facturée en entier. Utilisez au maximum trois décimales pour le poids et deux pour les montants.',
    currency: 'Devise des deux soumissions',
    conversion: 'Aucune conversion de devise. Si vous changez de devise, les montants sont effacés, mais les poids sont conservés.',
    coupons: 'Vous pouvez utiliser un coupon de livraison par trajet. Sans minimum requis, indiquez seulement le montant du rabais. Sans coupon, laissez les deux champs vides. Les frais supplémentaires ne comptent pas dans le minimum requis et ne donnent pas droit au rabais.',
    compare: 'Comparer les coûts', reset: 'Réinitialiser',
    note: 'L’estimation exclut les frais non indiqués. Vérifiez le rabais et le montant final à la caisse.',
    noscript: 'Activez JavaScript pour calculer les frais de livraison.',
  },
};

// Regional tags share their language's form except where the writing system changes.
const locales = new Map();
for (const locale of Object.keys(forms)) {
  const tag = locale.toLowerCase();
  const language = tag.split('-')[0];
  locales.set(tag, locale);
  if (!locales.has(language)) locales.set(language, locale);
}

export function calculatorText(lang) {
  const tag = String(lang).trim().toLowerCase().replaceAll('_', '-');
  const [language, scriptOrRegion] = tag.split('-');
  let locale = locales.get(tag) ?? locales.get(language) ?? 'zh-CN';
  if (language === 'zh' && ['hant', 'tw', 'hk', 'mo'].includes(scriptOrRegion)) locale = 'zh-TW';
  if (language === 'pa' && ['arab', 'pk'].includes(scriptOrRegion)) locale = 'pa-Arab';
  return { locale, text: forms[locale] };
}
