export function calculatorGuide(lang, d) {
  switch (lang) {
    case 'ja-JP':
      return {
        title: 'タオバオから日本への送料計算｜重量の刻みが違う2便を比較',
        description: '大阪の自宅に本と収納用品をまとめて送る例で、追加料金の計算方法と再梱包で送料が下がる条件を確認します。',
        heading: '日本向けまとめ配送ガイド',
        before: `<p>大阪のマンションに参考書と布製の収納ボックスを送るとします。本だけなら小さな箱に収まっても、収納ボックスを加えると外箱が大きくなります。まず、同じ郵便番号、同じ荷物の組み合わせで2便の見積もりを取りましょう。</p>
<p>実重量と容積重量のどちらが適用されるかは各便の見積もりで確認します。A便とB便で課金重量が違う場合は、それぞれの数値を入力してください。</p>`,
        after: `<h2>再梱包で追加料金はどれだけ変わる？</h2>
<p>仮に基本料金に含まれる重量がどちらも1 kgで、課金重量が2.1 kgなら、超過分は1.1 kgです。端数を切り上げる場合、0.5 kg刻みのA便では3区分、1 kg刻みのB便では2区分になります。</p>
<p>この例では、梱包を見直して課金重量が2 kgちょうどになれば、どちらも追加分が1区分減ります。各便の1区分の料金と再梱包の作業料を比べてから依頼しましょう。作業料は別途請求される場合だけ追加費用に入れます。</p>
<p>コード <strong>${d.code}</strong> は決済画面で適用を確認できた便に限り、実際の値引き額を入力します。値引き後の金額で計算する場合は割引欄を空けてください。</p>`
      };
    case 'th-TH':
      return {
        title: 'เครื่องคำนวณค่าส่งจากเถาเป่ามาไทย เปรียบเทียบส่งถึงคอนโดกับรับเอง',
        description: 'เทียบค่าส่งโต๊ะพับเข้ากรุงเทพฯ แยกค่าพัสดุเกินขนาดจากค่าเดินทาง แล้วดูว่าส่วนต่างคุ้มกับการไปรับเองหรือไม่',
        heading: 'คู่มือรวมพัสดุจากจีนมาไทย',
        before: `<p>ถ้าจะสั่งโต๊ะพับมาที่คอนโดในกรุงเทพฯ ลองถามนิติบุคคลก่อนว่ารับฝากกล่องยาวได้ไหม หากต้องลงมารับเอง ให้เช็กว่ารถส่งของจอดตรงไหนและนัดเวลาได้หรือไม่</p>
<p>ถ้ามีทั้งบริการส่งถึงคอนโดและจุดรับพัสดุใกล้สถานีรถไฟฟ้า ให้ใส่ราคาส่งถึงคอนโดในช่อง A และราคารับเองในช่อง B ตรวจสอบก่อนว่าจุดรับนั้นรับกล่องขนาดนี้ได้ ใช้น้ำหนักที่แต่ละบริการใช้คิดค่าขนส่งหลังแพ็กสินค้าแล้ว</p>`,
        after: `<h2>ค่าใช้จ่ายไหนต้องบวกเพิ่ม?</h2>
<ul><li>ถ้าผู้ขนส่งคิดค่าพัสดุเกินขนาดแยกจากค่าส่งตามน้ำหนัก ให้ใส่ในช่องค่าบริการเพิ่มเติมเฉพาะตัวเลือกที่เรียกเก็บ</li>
<li>ถ้าราคา A รวมค่าส่งถึงคอนโดแล้ว ไม่ต้องบวกซ้ำ แต่ควรถามให้ชัดว่าส่งถึงล็อบบี้หรือถึงหน้าห้อง</li></ul>
<p>ลองใช้รหัส <strong>${d.code}</strong> ตอนชำระเงิน แล้วกรอกเฉพาะยอดลดที่แสดงจริงของแต่ละตัวเลือก เครื่องคำนวณนี้ตรวจยอดขั้นต่ำของคูปองจากค่าส่งก่อนบวกค่าบริการเพิ่มเติม</p>
<h2>ถ้าต้องเรียกรถขนโต๊ะกลับล่ะ?</h2>
<p>ถ้า B ถูกกว่า A ให้เทียบส่วนต่างกับค่าเดินทางขาไปรวมกับค่ารถขากลับพร้อมกล่องโต๊ะ โดยใช้สกุลเงินเดียวกัน ถ้าค่าเดินทางสูงกว่าส่วนต่าง การส่งถึงคอนโดจะประหยัดกว่า</p>`
      };
    case 'ru-RU':
      return {
        title: 'Калькулятор доставки с Taobao в Россию: до двери или до пункта выдачи',
        description: 'Сравните два тарифа для посылки с зимней одеждой в Новосибирск. Проверьте шаг тарификации, стоимость упаковки и доплату за доставку до двери.',
        heading: 'Как объединять посылки и отправлять их в Россию',
        before: `<p>Допустим, вы заказали пуховики в Новосибирск. По одному тарифу коробку привезут домой, по другому её нужно забрать в пункте выдачи. Проверьте адрес пункта и допустимые габариты коробки. Для курьерской доставки уточните, куда принесут заказ: к подъезду или к двери квартиры.</p>
<p>Внесите в A и B расчётный вес из каждой сметы. Если служба считает по объёму, фактический вес пуховиков может отличаться от расчётного. Все суммы укажите в одной валюте: калькулятор не переводит юани в рубли.</p>`,
        after: `<h2>Когда стоит платить за более компактную упаковку</h2>
<p>Рассмотрим условный тариф: в базовую цену входят 2 кг, а каждый следующий неполный килограмм оплачивается как целый. При расчётном весе 4,2 кг сверх базовой цены оплачиваются 3 шага. Если после переупаковки вес для расчёта снизится до 4,1 кг, шагов по-прежнему будет 3. При 4 кг останется 2 шага.</p>
<p>Если экономия составит один шаг, сравните цену этого шага со стоимостью переупаковки. Плату за работу склада укажите отдельно от тарифа за вес. Доплату за доставку до двери добавьте только в том случае, если она ещё не входит в цену.</p>
<p>Попробуйте код <strong>${d.code}</strong> при оформлении каждого варианта. Внесите сумму подтверждённой скидки, а не процент. После изменения веса проверьте скидку заново: стоимость перевозки может оказаться ниже порога. Калькулятор не учитывает доплаты при проверке этого порога.</p>`
      };
    case 'zh-TW':
      return {
        title: '淘寶寄台灣運費計算機｜比較整批宅配與分箱超取',
        description: '以畫冊和海報筒寄到新北為例，分兩輪試算宅配與超商取貨，算清楚分箱多付的首重、包材費及實際折抵。',
        heading: '台灣集運指南',
        before: `<p>住在新北，想把畫冊寄到住家附近的超商，海報筒則寄到家。先在結帳頁單選畫冊，確認能選到方便取貨的門市，再勾選海報筒。若合併後只剩宅配，就用下面兩輪試算，看看分開寄要多花多少錢。</p>
<ol><li>第一輪：A 填整批宅配的報價，B 填畫冊單獨超取的報價。記下兩筆試算總額。</li><li>第二輪：保留 A，將 B 改成海報筒單獨宅配的報價。記得一併更新首重、續重級距、附加費和折抵金額。</li></ol>`,
        after: `<h2>兩次的 B 加起來，才是分箱總額</h2>
<p>將畫冊超取和海報筒宅配的兩筆 B 相加，再減掉一次 A。結果為正，代表分箱比較貴；結果為負，才是分箱比較省。別直接拿單輪顯示的價差做決定。</p>
<p>分兩筆出貨時，每筆都要按各自報價算首重。若倉庫另收海報筒的防壓包材費，就填在有使用這項服務的那筆附加費。門市取貨費若已含在超取報價內，不用再加一次。</p>
<h2>同一張券能算幾次？</h2>
<p>在結帳頁試用 <strong>${d.code}</strong>，確認各筆訂單實際可折抵多少。若手上只有一張限用一次的券，兩筆 B 只能擇一計入折抵。可以交換用券的那一筆再算一次，看看哪種分配比較省。若報價已經折抵，優惠欄就留白。</p>`
      };
    case 'ms-MY':
      return {
        title: 'Kalkulator kos penghantaran Taobao ke Malaysia',
        description: 'Bandingkan dua sebut harga ke Kuching untuk kotak yang sama. Semak caj penghantaran ke rumah, caj berat tambahan dan jumlah selepas diskaun.',
        heading: 'Panduan penghantaran gabungan ke Malaysia',
        before: `<p>Anda mahu menghantar satu kotak peralatan dapur ke rumah keluarga di Kuching, Sarawak. Jika anda pernah menghantar barang ke Kuala Lumpur, semak semula alamat yang disimpan sebelum mendapatkan sebut harga. Gunakan poskod rumah di Kuching untuk kedua-dua pilihan.</p>
<p>Andaikan harga A merangkumi penghantaran sampai ke rumah, manakala harga B hanya meliputi perjalanan hingga ke depot di Kuching. Minta sebut harga dari depot ke rumah dahulu. Jika caj itu belum diketahui, beza harga pada skrin belum menunjukkan penjimatan sebenar.</p>`,
        after: `<h2>Semak bilangan unit berat tambahan</h2>
<p>Sebagai contoh pengiraan, andaikan harga asas meliputi 1 kg pertama dan setiap 0.5 kg berikutnya dikira sebagai satu unit penuh. Jika berat yang dikenakan caj ialah 2.3 kg, bakinya ialah 1.3 kg. Dua unit meliputi 1 kg dan baki 0.3 kg dikira satu unit lagi. Jadi, jumlahnya ialah harga asas ditambah tiga kali kadar seunit.</p>
<h2>Asingkan caj ke rumah daripada caj berat</h2>
<p>Masukkan caj dari depot ke rumah sebagai caj tambahan untuk B sahaja jika A sudah merangkuminya. Jika anda mengambil sendiri di depot, kira kos minyak dan parkir secara berasingan. Jangan campurkan sebut harga dalam yuan dengan caj tempatan dalam ringgit kerana kalkulator ini tidak menukar mata wang.</p>
<p>Cuba kod <strong>${d.code}</strong> semasa membuat bayaran. Masukkan amaun diskaun yang dipaparkan untuk pilihan berkenaan sahaja. Kalkulator menyemak syarat perbelanjaan minimum berdasarkan caj asas dan caj berat tambahan, tanpa mengambil kira caj dari depot ke rumah.</p>`
      };
    case 'fr-CA':
      return {
        title: 'Calculateur de frais de livraison de Taobao au Canada',
        description: 'Comparez deux devis pour un colis livré à Québec. Distinguez le poids facturable, les frais de livraison résidentielle et les sommes à prévoir à la réception.',
        heading: 'Guide des envois groupés vers le Canada',
        before: `<p>Vous faites livrer une lampe et des livres dans le quartier de Limoilou, à Québec. Le premier devis est en yuans et le second, en dollars canadiens. Vérifiez que les deux devis visent le même code postal et comprennent la livraison à votre adresse.</p>
<p>Choisissez une seule devise pour les deux colonnes. Le sélecteur change l’unité affichée, mais ne convertit pas les montants. Si vous devez convertir un devis, utilisez le même taux pour le tarif de base, chaque tranche supplémentaire, les frais et le rabais.</p>`,
        after: `<h2>La boîte de la lampe change-t-elle le tarif?</h2>
<p>Supposons que le tarif de base couvre les 2 premiers kilos et que chaque tranche de 0,5 kg entamée soit facturée au complet. À 3 kg, vous payez deux tranches supplémentaires. À 3,05 kg, vous en payez trois. Vérifiez le poids facturable du colis emballé plutôt que d’additionner les poids indiqués sur les fiches des produits.</p>
<h2>Ce qui reste à payer à la réception</h2>
<ul><li>Si le transporteur indique un supplément pour livraison résidentielle en plus du tarif de base, inscrivez-le dans les frais supplémentaires du devis correspondant.</li>
<li>Vérifiez si les frais de courtage en douane sont inclus. Distinguez-les des droits et taxes à l’importation. Le calculateur ne détermine pas ces montants. Si un devis les inclut et que l’autre les laisse à votre charge, demandez une estimation avant de choisir.</li></ul>
<p>Essayez le code <strong>${d.code}</strong> à la caisse. Saisissez uniquement le montant du rabais confirmé pour chaque service, dans la devise choisie. Si le tarif saisi est déjà réduit, laissez le champ du rabais vide.</p>`
      };
    default:
      return null;
  }
}
