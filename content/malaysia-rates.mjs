export function malaysiaRates(page, key) {
  if (page.d.slug !== 'malaysia' || page.slug !== 'sea-freight') return '';
  if (key === 'zh') return `<section id="malaysia-rate-example">
<h2>同一箱 3 kg 普货，寄西马和东马相差多少？</h2>
<p>假设外箱为 20 × 20 × 20 cm，实重 3 kg，体积重约 1.33 kg（8000 ÷ 6000）。按两者中较大的 3 kg 计费，首公斤后还有 2 kg 续重。</p>
<ul><li>西马经济海运：12 + 2 × 8 = <strong>CNY 28</strong>。</li><li>东马小件海运：20 + 2 × 13 = <strong>CNY 46</strong>。</li></ul>
<p>这个例子里，东马多 CNY 18。算例采用<a href="https://www.cainiao.my/">公开参考价卡</a>（2026-07-22 版，2026-12-25 查阅）中 1–10 kg 的小件价格。未扣优惠，未含税费和偏远地区或海岛附加费。请在 App 内用实际邮编确认可选线路及应付总额。</p>
</section>`;
  if (key === 'ms') return `<section id="malaysia-rate-example">
<h2>Berapakah beza kos penghantaran laut untuk bungkusan 3 kg ke Semenanjung dan Malaysia Timur?</h2>
<p>Contohnya, sekotak barang biasa berukuran 20 × 20 × 20 cm dengan berat sebenar 3 kg. Berat isipadunya kira-kira 1.33 kg (8000 ÷ 6000). Berat yang lebih tinggi digunakan, jadi caj dikira untuk 3 kg.</p>
<ul><li>Laut ekonomi ke Semenanjung Malaysia: 12 + 2 × 8 = <strong>CNY 28</strong>.</li><li>Penghantaran laut bagi bungkusan kecil ke Malaysia Timur: 20 + 2 × 13 = <strong>CNY 46</strong>.</li></ul>
<p>Dalam contoh ini, penghantaran ke Malaysia Timur lebih mahal sebanyak CNY 18. Kiraan menggunakan <a href="https://www.cainiao.my/">jadual kadar rujukan</a> bertarikh 2026-07-22 untuk bungkusan 1–10 kg, disemak pada 2026-12-25. Anggaran ini belum mengambil kira diskaun, cukai atau caj tambahan bagi kawasan pedalaman dan pulau. Semak laluan dan jumlah akhir dalam aplikasi menggunakan poskod sebenar.</p>
</section>`;
  return '';
}
