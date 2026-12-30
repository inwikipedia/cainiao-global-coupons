export function malaysiaRates(page, key) {
  if (page.d.slug !== 'malaysia' || page.slug !== 'sea-freight') return '';
  if (key === 'zh') return `<section id="malaysia-rate-example">
<h2>同一箱 3 kg 普货，寄西马和东马相差多少？</h2>
<p>假设外箱为 20 × 20 × 20 cm，实重 3 kg，体积重约 1.33 kg（8000 ÷ 6000）。按两者中较大的 3 kg 计费，首公斤后还有 2 kg 续重。假设两条线路的基础运费均可全额参与 <strong>${page.d.code}</strong> 8 折优惠，折后支付原价的 80%。</p>
<ul><li>西马经济海运：12 + 2 × 8 = <strong>CNY 28</strong>。折后 28 × 80% = <strong>CNY 22.40</strong>，省 CNY 5.60。</li><li>东马小件海运：20 + 2 × 13 = <strong>CNY 46</strong>。折后 46 × 80% = <strong>CNY 36.80</strong>，省 CNY 9.20。</li></ul>
<p>同一箱货寄东马比寄西马贵多少？折前相差 CNY 18，折后相差 <strong>CNY 14.40</strong>。</p>
<p>算例采用<a href="https://www.cainiao.my/">公开参考价卡</a>（2026-07-22 版，2026-12-25 查阅）中 1–10 kg 的小件价格。以上金额均不含税费和偏远地区或海岛附加费。请在 App 内用实际邮编确认可选线路、优惠适用情况及应付总额。</p>
</section>`;
  if (key === 'ms') return `<section id="malaysia-rate-example">
<h2>Berapakah beza kos penghantaran laut untuk bungkusan 3 kg ke Semenanjung dan Malaysia Timur?</h2>
<p>Contohnya, sekotak barang biasa berukuran 20 × 20 × 20 cm dengan berat sebenar 3 kg. Berat isipadunya kira-kira 1.33 kg (8000 ÷ 6000). Berat yang lebih tinggi digunakan, jadi caj dikira untuk 3 kg. Andaikan keseluruhan caj penghantaran asas bagi kedua-dua laluan layak mendapat diskaun 20% dengan kod <strong>${page.d.code}</strong>. Anda membayar 80% daripada caj asal.</p>
<ul><li>Laut ekonomi ke Semenanjung Malaysia: 12 + 2 × 8 = <strong>CNY 28</strong>. Selepas diskaun: 28 × 80% = <strong>CNY 22.40</strong> (jimat CNY 5.60).</li><li>Penghantaran laut bagi bungkusan kecil ke Malaysia Timur: 20 + 2 × 13 = <strong>CNY 46</strong>. Selepas diskaun: 46 × 80% = <strong>CNY 36.80</strong> (jimat CNY 9.20).</li></ul>
<p>Penghantaran ke Malaysia Timur lebih mahal sebanyak CNY 18 sebelum diskaun dan <strong>CNY 14.40</strong> selepas diskaun.</p>
<p>Kiraan menggunakan <a href="https://www.cainiao.my/">jadual kadar rujukan</a> bertarikh 2026-07-22 untuk bungkusan 1–10 kg, disemak pada 2026-12-25. Anggaran ini tidak termasuk cukai atau caj tambahan bagi kawasan pedalaman dan pulau. Semak laluan, kelayakan diskaun dan jumlah akhir dalam aplikasi menggunakan poskod sebenar.</p>
</section>`;
  if (key === 'en') return `<section id="malaysia-rate-example">
<h2>What does a 3 kg parcel cost to West and East Malaysia?</h2>
<p>A 20 × 20 × 20 cm box has a volumetric weight of about 1.33 kg (8000 ÷ 6000). Its actual weight is 3 kg, so the chargeable weight is 3 kg. If the full base fare qualifies for 20% off with <strong>${page.d.code}</strong>, you pay 80% of the fare.</p>
<ul><li>Economy sea freight to West Malaysia: 12 + 2 × 8 = <strong>CNY 28</strong>. Pay <strong>CNY 22.40</strong> and save CNY 5.60.</li><li>Small parcel sea freight to East Malaysia: 20 + 2 × 13 = <strong>CNY 46</strong>. Pay <strong>CNY 36.80</strong> and save CNY 9.20.</li></ul>
<p>The difference drops from CNY 18 to <strong>CNY 14.40</strong>.</p>
<p>This example uses the 1–10 kg <a href="https://www.cainiao.my/">reference rates</a> dated 2026-07-22, checked on 2026-12-25. Taxes and remote area or island surcharges are excluded. Enter your postcode in the app to check routes, eligibility and the final price.</p>
</section>`;
  return '';
}
