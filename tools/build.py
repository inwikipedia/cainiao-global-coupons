#!/usr/bin/env python3
"""Offline authoring generator for the localized landing pages.
Run: python tools/build.py && node tools/build-guides.mjs
The deployed site contains only static HTML/CSS/JS.
"""
import base64
import json
import html
import pathlib
import subprocess
import os
import xml.etree.ElementTree as ET

ROOT=pathlib.Path(__file__).resolve().parents[1]
OUT=ROOT
D=json.loads((ROOT/'site-data.json').read_text(encoding='utf-8'))
BASE=D['site_url'].rstrip('/')
SITE_NAME=D['site_name']
LOGO=D['logo']
ICON=D['icon']
LANGUAGES=json.loads((ROOT/'content/languages.json').read_text(encoding='utf-8'))
LOCALES=[item['key'] for item in LANGUAGES]
PATHS={item['key']:item['path'] for item in LANGUAGES}
LANG={item['key']:item['hreflang'] for item in LANGUAGES}
LABEL={item['key']:item['label'] for item in LANGUAGES}
UI=json.loads((ROOT/'content/global-ui.json').read_text(encoding='utf-8'))
TOPIC_HUBS=json.loads((ROOT/'content/topic-hubs.json').read_text(encoding='utf-8'))
QUICK=json.loads((ROOT/'content/quick-savings.json').read_text(encoding='utf-8'))

def rtl(tag):
 return tag.split('-')[0] in ('ar','ur','fa') or 'Arab' in tag.split('-')

# Destination counts, names and code lists are all derived from site-data.json.
# To add a country, append one destination object there — no copy edits below.
N=len(D['destinations'])
# Use the same fail-closed validation even when the homepage builder runs alone.
subprocess.run([os.environ.get('CAINIAO_NODE','node'),str(ROOT/'tools/code-verification.mjs')],
               check=True,stdout=subprocess.DEVNULL)
HOME_DATES=json.loads(subprocess.check_output([os.environ.get('CAINIAO_NODE','node'),str(ROOT/'tools/page-dates.mjs')]))
GUIDE_MANIFEST=json.loads((ROOT/'content'/'guide-manifest.json').read_text(encoding='utf-8'))
GUIDE_COUNT=GUIDE_MANIFEST['total']+GUIDE_MANIFEST['languages']['zh']+len(list((ROOT/'content/start').glob('*.json')))+len(list((ROOT/'content/editions').glob('*/*.json')))
# Bump whenever assets/style.css changes so Cloudflare/browser caches fetch the new file.
ASSET_VER='20261225-v1'
FONTS=json.loads((ROOT/'content'/'fonts.json').read_text(encoding='utf-8'))

def font_head(lang):
 if lang not in FONTS and lang.split('-')[0] not in FONTS: return ''
 family, maximum = FONTS.get(lang) or FONTS[lang.split('-')[0]]
 query = family.replace(' ', '+') + f':wght@400..{maximum}'
 return f"""<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family={query}&amp;display=swap" media="print" onload="this.media='all'">
<style>:root{{--page-font:"{family}"}}</style>"""

T={
'zh':{
 'status':'参考码 · 结算时确认','title':'菜鸟集运优惠码',
 'description':f'本站独立整理 {N} 个目的地的菜鸟集运参考码，可在结算时尝试。实际优惠、适用条件和资格以菜鸟结算页为准。',
 'nav_codes':'查看优惠码','nav_guides':'指南库','nav_how':'使用步骤','overline':f'{N} 个目的地 · 优惠码速查','hero_a':'菜鸟集运','hero_b':'优惠码','hero_c':'按目的地查询',
 'benefit1':f'{N} 个目的地','benefit2':'一键复制','benefit3':'无需注册','cta_codes':'查看各国优惠码','cta_how':'如何使用',
 'trust_aria':'站点数据','stat_pairs':'中英对照指南','stat_dest':'目的地','stat_guides':'实操指南','stat_langs':'语言版本',
 'ticket_code_label':'示例','kicker_codes':'目的地 / 优惠码','codes_title':'你要寄往的国家/地区','codes_desc':'代码区分目的地，建议原样复制。此页面不要求提供订单号、手机号或登录凭据。',
 'search':'搜索国家或优惠码','code_label':'运费优惠码','copy':'复制','card_note':'目的地专属代码 · 一键复制','nothing':'没有找到对应国家或优惠码。',
 'kicker_how':'使用指南','how_title':'如何使用优惠码','how_desc':'按以下四步在菜鸟集运结算流程中使用目的地优惠码。',
 'steps':[('打开菜鸟官方集运服务','访问菜鸟官方集运信息页面或在正规应用商店打开菜鸟 App。'),('选择收货目的地','确认目的国家、包裹合单及可用运输线路。'),('填写匹配的优惠码','如果结算页提供“优惠码 / Promo Code”输入框，粘贴对应代码并应用。'),('付款前核对优惠','确认系统是否接受代码，并检查运费折扣、附加费用和最终应付金额。')],
 'official_title':'菜鸟官方服务信息','official_note':'外部链接将打开菜鸟官方服务域名。','official_cta':'查看官方集运页面 ↗',
 'kicker_faq':'常见问题','faq_title':'使用前你可能想知道','faq_status':('这些参考码能保证可用吗？','不能。本站独立整理参考码，不保证当前订单可用或提供固定折扣。可在结算时尝试，具体资格、适用条件和实际优惠以菜鸟结算页为准。'),'faq':[
 ('这些优惠码怎么用？','复制收货目的地对应的代码，在菜鸟结算页粘贴并应用。付款前请核对优惠明细和最终应付金额。'),
 ('菜鸟集运优惠码在哪里填写？','如果结算页有“优惠码”或“Promo Code”输入框，可在此粘贴对应代码。'),
 ('优惠码可以与其他活动叠加吗？','优惠叠加按该订单的活动规则执行。付款前可在结算页核对可用优惠、叠加上限和最终金额。')],
 'modified':'页面内容更新：'+D['last_updated'],'footer':f'集运指南覆盖 {N} 个目的地、{len(LOCALES)} 种语言。本站不收集订单信息或处理支付；交易均在菜鸟官方服务内完成。','footer_link':'官方服务网址','copied':'已复制：','copy_failed':'请手动复制：',
 },
'en':{
 'status':'Reference codes · Check at checkout','title':'Cainiao Shipping Promo Codes',
 'description':f'This independent guide lists reference codes for {N} Cainiao shipping destinations. Try the matching code at checkout; eligibility, conditions and actual savings are determined on Cainiao’s checkout page.',
 'nav_codes':'Promo codes','nav_guides':'Guides','nav_how':'How to use','overline':f'{N} destinations · Shipping code directory','hero_a':'Cainiao ','hero_b':'shipping','hero_c':'promo codes','benefit1':f'{N} destinations','benefit2':'One-click copy','benefit3':'No sign-up',
 'trust_aria':'Site facts','stat_pairs':'bilingual guide pairs','stat_dest':'destinations','stat_guides':'in-depth guides','stat_langs':'languages','cta_codes':'Browse promo codes','cta_how':'How it works','ticket_code_label':'Example','kicker_codes':'Destinations / codes','codes_title':'Choose your shipping destination','codes_desc':'Each destination has a different code. Copy the code as shown. We never ask for payment or account credentials.','search':'Search country or code','code_label':'Shipping promo code','copy':'Copy','card_note':'Destination-specific code · one-click copy','nothing':'No matching destinations or codes.','kicker_how':'Quick guide','how_title':'How to use a promo code','how_desc':'Follow these four steps to apply the code for your destination in the Cainiao consolidated-shipping checkout.','steps':[('Open the Cainiao service','Visit Cainiao’s official consolidated shipping information site or open its app from an official app store.'),('Choose your destination','Select the delivery country and available international consolidation/shipping option.'),('Enter the matching code','If the “Promo Code” or coupon field appears during shipping checkout, paste the destination’s code.'),('Check the total','Review any shipping discount, other fees, and the final payable amount before completing payment.')],
 'official_title':'Official Cainiao service information','official_note':'This link opens a Cainiao-owned service domain.','official_cta':'Visit official shipping site ↗','kicker_faq':'Frequently asked questions','faq_title':'What to know before using a code','faq_status':('Are these reference codes guaranteed to work?','No. This independent site does not promise eligibility or a fixed discount. Try the matching code at checkout; conditions, eligibility and actual savings are determined on Cainiao’s checkout page.'),'faq':[
 ('How do I use these promo codes?','Copy the code for your destination and apply it at Cainiao checkout. Review the shipping discount and total before paying.'),
 ('Where do I enter the Cainiao promo code?','Look for the “Promo Code” or coupon field in the international shipping checkout flow and paste the code for your destination.'),
 ('Can I combine a code with other offers?','Offer stacking follows the terms for your order. Review available discounts, stacking limits and the final total at checkout before paying.')],
 'modified':'Page content updated: '+D['last_updated'],'footer':f'Shipping guide covering {N} destinations in {len(LOCALES)} languages. No order data is collected or payments processed; transactions take place within Cainiao’s own service.','footer_link':'Official service','copied':'Copied:','copy_failed':'Copy manually:',
 },
'ja':{
 'status':'参考コード · 決済時に確認','title':'Cainiao国際配送クーポンコード',
 'description':f'この独立ガイドでは、Cainiao国際配送の{N}配送先向け参考コードを掲載しています。決済時に試すことができ、適用条件・対象資格・実際の割引はCainiaoの決済画面で確認してください。',
 'nav_codes':'コード一覧','nav_guides':'英語ガイド','nav_how':'使い方','overline':f'配送先{N}か国 · コード一覧','hero_a':'Cainiaoの','hero_b':'国際配送','hero_c':'クーポンコード一覧','benefit1':f'{N}か国対応','benefit2':'ワンクリックコピー','benefit3':'登録不要',
 'trust_aria':'サイトデータ','stat_pairs':'中英対訳ガイド','stat_dest':'国・地域','stat_guides':'ガイド記事','stat_langs':'言語版','cta_codes':'コードを見る','cta_how':'利用方法','ticket_code_label':'コード例','kicker_codes':'配送先 / コード','codes_title':'配送先を選択','codes_desc':'コードは配送先ごとに異なります。表示どおりコピーしてください。注文情報やログイン情報は取得しません。','search':'国名またはコードを検索','code_label':'送料クーポンコード','copy':'コピー','card_note':'配送先専用コード · ワンクリックコピー','nothing':'一致する国やコードがありません。','kicker_how':'ご利用ガイド','how_title':'クーポンコードの使い方','how_desc':'Cainiaoの決済画面でコードを適用する手順です。','steps':[('Cainiao公式サービスへ','Cainiaoの公式集運案内ページ、または正規ストアから入手したアプリを開きます。'),('配送先を選ぶ','対象国と利用できる国際まとめ配送サービスを確認します。'),('コードを入力','決済画面に入力欄があれば、該当国のコードを貼り付けます。'),('割引を確認','割引の有無、送料、追加費用、最終支払額を確認します。')],
 'official_title':'Cainiao公式サービス情報','official_note':'リンク先はCainiaoの公式サービスドメインです。','official_cta':'公式案内サイトを見る ↗','kicker_faq':'よくある質問','faq_title':'利用前の確認事項','faq_status':('参考コードは必ず使えますか？','いいえ。この独立サイトは、利用資格や固定割引を保証しません。決済時に試し、適用条件・対象資格・実際の割引はCainiaoの決済画面で確認してください。'),'faq':[
 ('クーポンコードの使い方は？','配送先に合うコードをコピーし、決済画面に貼り付けて適用します。お支払い前に割引額と合計額をご確認ください。'),
 ('コードはどこに入力しますか？','国際配送の決済時に「Promo Code」などのクーポン入力欄を探し、配送先のコードを貼り付けてください。'),
 ('他の割引と併用できますか？','割引の併用は注文ごとのキャンペーン条件に従います。お支払い前に、決済画面で利用可能な割引、併用上限、最終合計額をご確認ください。')],
 'modified':'ページ更新日：'+D['last_updated'],'footer':f'独立して運営する非公式ガイド。{N}か国・地域、{len(LOCALES)}言語に対応。注文情報の収集や決済処理は行わず、取引はCainiao公式サービス内で完結します。','footer_link':'公式サービス','copied':'コピーしました：','copy_failed':'手動でコピー：',
 },
 'th':{
 'status':'รหัสอ้างอิง · ตรวจสอบที่หน้าชำระเงิน','title':'รหัสส่วนลดค่าส่ง Cainiao',
 'description':f'คู่มืออิสระนี้รวบรวมรหัสอ้างอิงสำหรับ Cainiao จำนวน {N} ปลายทาง ลองใช้รหัสที่ตรงกับปลายทางระหว่างชำระเงิน โดยสิทธิ์ เงื่อนไข และส่วนลดจริงให้ยึดตามหน้าชำระเงินของ Cainiao',
 'nav_codes':'รหัสส่วนลด','nav_guides':'คู่มือ (EN)','nav_how':'วิธีใช้','overline':f'{N} ประเทศปลายทาง · รวมรหัสส่วนลด','hero_a':'รหัสส่วนลด ','hero_b':'Cainiao','hero_c':'แยกตามปลายทาง','benefit1':f'{N} ประเทศ','benefit2':'คัดลอกในคลิกเดียว','benefit3':'ไม่ต้องสมัคร',
 'trust_aria':'ข้อมูลเว็บไซต์','stat_pairs':'คู่มือสองภาษา','stat_dest':'ประเทศปลายทาง','stat_guides':'บทความแนะนำ','stat_langs':'ภาษา','cta_codes':'ดูรหัสส่วนลด','cta_how':'วิธีใช้งาน','ticket_code_label':'ตัวอย่าง','kicker_codes':'ปลายทาง / รหัส','codes_title':'เลือกประเทศปลายทาง','codes_desc':'แต่ละประเทศใช้รหัสต่างกัน คัดลอกตามที่แสดง เว็บไซต์นี้ไม่ขอข้อมูลการชำระเงินหรือบัญชี','search':'ค้นหาประเทศหรือรหัส','code_label':'รหัสส่วนลดค่าส่ง','copy':'คัดลอก','card_note':'รหัสเฉพาะปลายทาง · คัดลอกในคลิกเดียว','nothing':'ไม่พบประเทศหรือรหัสที่ค้นหา','kicker_how':'วิธีใช้งาน','how_title':'วิธีใช้รหัสส่วนลด','how_desc':'ทำตาม 4 ขั้นตอนนี้เพื่อใส่รหัสส่วนลดของประเทศปลายทางในหน้าชำระค่าขนส่งแบบรวมกล่องของ Cainiao','steps':[('เปิดบริการ Cainiao','ไปยังเว็บไซต์ข้อมูลบริการรวมพัสดุอย่างเป็นทางการของ Cainiao หรือใช้แอปจากร้านแอปที่เชื่อถือได้'),('เลือกปลายทาง','เลือกประเทศที่รับพัสดุและตรวจสอบบริการขนส่งที่รองรับ'),('ใส่รหัสที่ตรงกัน','หากมีช่อง Promo Code ให้วางรหัสของประเทศปลายทางที่หน้าชำระเงิน'),('ตรวจสอบยอดรวม','ตรวจสอบส่วนลดค่าส่ง ค่าธรรมเนียม และยอดชำระทั้งหมดก่อนจ่าย')],
 'official_title':'ข้อมูลบริการ Cainiao อย่างเป็นทางการ','official_note':'ลิงก์นี้ไปยังโดเมนบริการทางการของ Cainiao','official_cta':'ไปยังเว็บไซต์ทางการ ↗','kicker_faq':'คำถามที่พบบ่อย','faq_title':'สิ่งที่ควรรู้ก่อนใช้','faq_status':('รับประกันหรือไม่ว่ารหัสอ้างอิงเหล่านี้ใช้ได้?','ไม่รับประกัน เว็บไซต์อิสระนี้ไม่รับรองสิทธิ์หรือส่วนลดคงที่ ลองใช้รหัสที่ตรงกับปลายทางระหว่างชำระเงิน โดยเงื่อนไข สิทธิ์ และส่วนลดจริงให้ยึดตามหน้าชำระเงินของ Cainiao'),'faq':[
 ('ใช้รหัสส่วนลดอย่างไร?','คัดลอกรหัสของประเทศปลายทางแล้ววางในช่องรหัสส่วนลดที่หน้าชำระเงินของ Cainiao ตรวจสอบส่วนลดและยอดรวมก่อนจ่ายเงิน'),
 ('ต้องกรอกรหัส Cainiao ตรงไหน?','มองหาช่อง Promo Code หรือคูปองในขั้นตอนชำระค่าจัดส่งระหว่างประเทศ แล้ววางรหัสของประเทศปลายทาง'),
 ('ใช้รหัสร่วมกับโปรอื่นได้ไหม?','การใช้ส่วนลดร่วมกันเป็นไปตามเงื่อนไขของคำสั่งซื้อนั้น ก่อนชำระเงิน โปรดตรวจสอบส่วนลดที่ใช้ได้ ขีดจำกัดการใช้ร่วมกัน และยอดรวมสุดท้ายที่หน้าชำระเงิน')],
 'modified':'ปรับปรุงเนื้อหา: '+D['last_updated'],'footer':f'คู่มืออิสระที่ไม่เป็นทางการ ครอบคลุม {N} ประเทศใน {len(LOCALES)} ภาษา ไม่เก็บข้อมูลคำสั่งซื้อหรือประมวลผลการชำระเงิน ธุรกรรมทั้งหมดเกิดขึ้นในบริการทางการของ Cainiao','footer_link':'บริการทางการ','copied':'คัดลอกแล้ว:','copy_failed':'กรุณาคัดลอกเอง:',
 },
'ru':{
 'status':'Справочные коды · Проверяйте при оплате','title':'Промокоды Cainiao на доставку',
 'description':f'Этот независимый справочник содержит {N} справочных кодов Cainiao для разных направлений. Попробуйте подходящий код при оформлении; право на применение, условия и фактическая скидка определяются на странице оплаты Cainiao.',
 'nav_codes':'Промокоды','nav_guides':'Гайды (EN)','nav_how':'Как использовать','overline':f'{N} стран назначения · Список промокодов','hero_a':'Промокоды ','hero_b':'Cainiao','hero_c':'по странам','benefit1':f'{N} стран','benefit2':'Копирование в 1 клик','benefit3':'Без регистрации',
 'trust_aria':'О сайте в цифрах','stat_pairs':'двуязычных пар статей','stat_dest':'направлений','stat_guides':'подробных гайдов','stat_langs':'языков','cta_codes':'Посмотреть коды','cta_how':'Инструкция','ticket_code_label':'Пример','kicker_codes':'Страны / промокоды','codes_title':'Выберите страну доставки','codes_desc':'Для каждой страны свой код. Копируйте без изменений. Мы не запрашиваем данные заказа или платежей.','search':'Поиск страны или кода','code_label':'Промокод на доставку','copy':'Копировать','card_note':'Код для этой страны · копирование в 1 клик','nothing':'Ничего не найдено.','kicker_how':'Инструкция','how_title':'Как применить промокод','how_desc':'Четыре шага для применения промокода страны назначения при оформлении консолидированной доставки Cainiao.','steps':[('Откройте Cainiao','Перейдите на официальный информационный сайт доставки Cainiao или откройте приложение из проверенного магазина.'),('Укажите страну','Выберите адрес доставки и доступную услугу объединения посылок.'),('Введите код','Если есть поле Promo Code, вставьте в него код страны доставки.'),('Проверьте сумму','Проверьте, применена ли скидка, и сверьте сборы и итоговую сумму до оплаты.')],
 'official_title':'Официальная информация Cainiao','official_note':'Ссылка ведёт на официальный сервисный домен Cainiao.','official_cta':'Открыть сайт Cainiao ↗','kicker_faq':'Вопросы и ответы','faq_title':'Перед использованием промокода','faq_status':('Гарантировано ли применение справочных кодов?','Нет. Этот независимый сайт не гарантирует право на применение или фиксированную скидку. Попробуйте подходящий код при оформлении; условия, право на применение и фактическая скидка определяются на странице оплаты Cainiao.'),'faq':[
 ('Как пользоваться этими промокодами?','Скопируйте код для страны доставки и примените его при оформлении заказа в Cainiao. Перед оплатой проверьте скидку и итоговую сумму.'),
 ('Куда вводить промокод Cainiao?','Найдите поле Promo Code или «Купон» при оформлении международной доставки и вставьте код страны назначения.'),
 ('Можно ли совместить код с другими акциями?','Совмещение скидок определяется условиями конкретного заказа. Перед оплатой проверьте доступные предложения, лимиты на совмещение и итоговую сумму на странице оплаты.')],
 'modified':'Материал обновлён: '+D['last_updated'],'footer':f'Независимый неофициальный справочник: {N} направлений, {len(LOCALES)} языков. Мы не собираем данные заказов и не обрабатываем платежи; все операции проходят в официальном сервисе Cainiao.','footer_link':'Официальный сайт','copied':'Скопировано:','copy_failed':'Скопируйте вручную:',
 },
'fr-ca':{
 'status':'Codes de référence · Vérifiez à la caisse','title':'Codes promo de livraison Cainiao',
 'description':f'Ce guide indépendant répertorie des codes de référence Cainiao pour {N} destinations. Essayez le code correspondant à la caisse ; l’admissibilité, les conditions et le rabais réel sont déterminés sur la page de paiement de Cainiao.',
 'nav_codes':'Codes promo','nav_guides':'Guides (EN)','nav_how':'Mode d’emploi','overline':f'{N} destinations · Codes de livraison','hero_a':'Codes promo ','hero_b':'Cainiao','hero_c':'par destination','benefit1':f'{N} destinations','benefit2':'Copie en un clic','benefit3':'Sans inscription',
 'trust_aria':'Le site en chiffres','stat_pairs':'paires de guides bilingues','stat_dest':'destinations','stat_guides':'guides détaillés','stat_langs':'langues','cta_codes':'Voir les codes promo','cta_how':'Mode d’emploi','ticket_code_label':'Exemple','kicker_codes':'Destinations / codes','codes_title':'Choisissez votre destination','codes_desc':'Chaque pays possède un code distinct. Copiez-le tel quel. Aucun renseignement de paiement ni identifiant n’est demandé.','search':'Rechercher un pays ou un code','code_label':'Code promo de livraison','copy':'Copier','card_note':'Code propre à la destination · copie en un clic','nothing':'Aucun pays ou code correspondant.','kicker_how':'Guide pratique','how_title':'Comment utiliser un code promo','how_desc':'Suivez ces quatre étapes pour appliquer le code promo de votre destination à la caisse des envois groupés Cainiao.','steps':[('Ouvrir Cainiao','Consultez le site d’information officiel du service d’expédition Cainiao ou son application provenant d’une boutique officielle.'),('Choisir la destination','Sélectionnez le pays de livraison et le service de consolidation proposé.'),('Saisir le bon code','Si le champ « Promo Code » apparaît, collez-y le code de votre destination.'),('Vérifier le total','Vérifiez si un rabais est indiqué, puis consultez les frais et le total avant de payer.')],
 'official_title':'Information officielle de Cainiao','official_note':'Ce lien mène à un domaine de service officiel de Cainiao.','official_cta':'Consulter le site officiel ↗','kicker_faq':'Questions fréquentes','faq_title':'À savoir avant d’utiliser un code','faq_status':('Ces codes de référence sont-ils garantis?','Non. Ce site indépendant ne garantit ni l’admissibilité ni un rabais fixe. Essayez le code correspondant à la caisse ; les conditions, l’admissibilité et le rabais réel sont déterminés sur la page de paiement de Cainiao.'),'faq':[
 ('Comment utiliser ces codes promo?','Copiez le code de votre destination et appliquez-le à la caisse de Cainiao. Vérifiez le rabais et le total avant de payer.'),
 ('Où faut-il entrer le code promo Cainiao?','Cherchez un champ « Promo Code » ou « Coupon » au paiement de la livraison internationale et collez le code de votre destination.'),
 ('Peut-on combiner un code avec d’autres offres?','Le jumelage des rabais suit les conditions applicables à votre commande. Avant de payer, vérifiez les offres disponibles, les limites de jumelage et le montant total à la caisse.')],
 'modified':'Contenu mis à jour le '+D['last_updated'],'footer':f'Guide indépendant non officiel : {N} destinations en {len(LOCALES)} langues. Aucune donnée de commande n’est collectée et aucun paiement n’est traité ici ; les transactions ont lieu dans le service officiel Cainiao.','footer_link':'Service officiel','copied':'Copié :','copy_failed':'Copiez manuellement :',
 }
}

# Destination slugs, not positions, join the shared business data.
for key in LOCALES:
 if key in T: continue
 text=json.loads((ROOT/'content/locales'/f'{key}.json').read_text(encoding='utf-8'))
 for d in D['destinations']:
  d[key]=text['countries'][d['slug']]
 D['app_store']['labels'][key]=text['app']
 T[key]={**text, 'description':text['description'].format(N=N),
  'nav_codes':text['codes'], 'nav_guides':text['guides'], 'nav_how':text['how'],
  'overline':text['status'], 'benefit1':f"{N} · {text['dest']}", 'benefit2':text['copy'], 'benefit3':text['free'],
  'cta_codes':text['choose'], 'cta_how':text['how'], 'trust_aria':text['dest'],
  'stat_pairs':text['pairs'], 'stat_dest':text['dest'], 'stat_guides':text['articles'], 'stat_langs':text['languages'],
  'ticket_code_label':text['example'], 'codes_title':text['choose'], 'codes_desc':text['note'],
  'kicker_codes':text['dest'], 'code_label':text['codes'], 'card_note':text['how'],
  'kicker_how':text['codes'], 'how_title':text['how'], 'how_desc':'',
  'official_title':SITE_NAME, 'official_note':'', 'official_cta':text['official']+' ↗',
  'kicker_faq':'FAQ', 'modified':text['updated']+' · '+D['last_updated'], 'footer_link':text['official']}

# Reference codes are not a promise of eligibility, validity or a fixed discount.
for language,copy in T.items():
 label=copy.get('discount') or D['shippingNoteLabels'].get(language) or D['shippingNoteLabels'][language.split('-')[0]]
 copy['discount']=label
 copy['ticket_discount']=copy['status'].split(' · ')[0]
 copy['description']=copy['discount']+' · '+copy['description']
 status=copy['status']
 copy['title']+=' | '+status+' | '+SITE_NAME
 if language!='zh' and 'countries' not in copy: copy['description']=status+' — '+copy['description']
 if 'faq_status' in copy:
  question,answer=copy['faq_status']
  copy['faq'].insert(0,(question,answer))

def h(s):return html.escape(str(s),quote=True)
def u(locale):return BASE+PATHS[locale]
# Write only when rendered content actually changes, so routine rebuilds keep
# the git diff and merge-conflict surface limited to genuinely changed files.
# read_text/write_text use universal newlines, so CRLF-on-disk vs LF output is
# normalized before comparison on Windows.
WRITE_STATS={'written':0,'unchanged':0}
def write_if_changed(target,text):
 target.parent.mkdir(parents=True,exist_ok=True)
 if target.exists() and target.read_text(encoding='utf-8')==text:
  WRITE_STATS['unchanged']+=1;return False
 target.write_text(text,encoding='utf-8');WRITE_STATS['written']+=1;return True
def write_bytes_if_changed(target,data):
 target.parent.mkdir(parents=True,exist_ok=True)
 if target.exists() and target.read_bytes()==data:
  WRITE_STATS['unchanged']+=1;return False
 target.write_bytes(data);WRITE_STATS['written']+=1;return True
def svg_search():return '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8b95a4" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>'

def shipping_tools(locale, card_url, copy):
 def tr(zh,en): return zh if locale=='zh' else en
 def number(key,label,step='any',value='',hint='',minimum='0.001'):
  return f'<label>{label}<input name="{key}" type="number" inputmode="decimal" required min="{minimum}" max="{9999999 if key=="amount" else 99999}" step="{step}" value="{value}" placeholder="{hint}"></label>'
 options=''.join(f'<option value="{h(c["code"])}" data-url="{h(card_url(c))}shipping-calculator/">{h(c[locale])}</option>' for c in D['destinations'])
 return f'''<section id="shipping-tools" hidden aria-label="{tr('集运试算','Shipping tools')}">
<div class="st-switch"><button type="button" aria-pressed="true" aria-controls="st-price">{tr('假设 20% 试算','Hypothetical 20% example')}</button><button type="button" aria-pressed="false" aria-controls="st-weight">{tr('计费重量','Billable weight')}</button></div>
<label>{tr('收货地','Destination')}<select id="st-country">{options}</select></label>
<div id="st-price">
{number('amount',tr('参与试算的运费（元）','Shipping fee for this example (CNY)'), '0.01',hint='500.00',minimum='0.01')}
<div class="st-result" aria-live="polite"><span>{tr('试算实付','Example total')}<strong id="st-total">—</strong></span><span>{tr('试算节省','Example saving')}<strong id="st-saved">—</strong></span></div>
<p>{tr('仅按假设优惠 20% 演算，不代表任何参考码提供固定折扣；不含附加费，实际优惠、适用条件和资格以菜鸟结算页为准。','Hypothetical 20% calculation only, not a fixed discount promised for any reference code. Excludes surcharges; eligibility, conditions and actual savings are determined on Cainiao’s checkout page.')}</p>
<div class="st-code"><code></code><button type="button" class="copy" data-copy="">{h(copy)}</button></div>
</div>
<div id="st-weight" hidden>
<div class="st-row">{number('length',tr('长','L')+' (cm)',hint='40')}{number('width',tr('宽','W')+' (cm)',hint='30')}{number('height',tr('高','H')+' (cm)',hint='25')}</div>
<div class="st-row">{number('kg',tr('实重','Actual')+' (kg)',hint='3')}{number('divisor',tr('材积除数','Divisor'),value='6000',minimum='1')}<label>{tr('进位','Round up')}<select name="step"><option value="0">{tr('不进位','None')}</option><option value="0.1">0.1 kg</option><option value="0.5">0.5 kg</option><option value="1">1 kg</option></select></label></div>
<div class="st-result" aria-live="polite"><span>{tr('体积重','Volumetric')}<strong id="st-volume">—</strong></span><span>{tr('计费重','Billable')}<strong id="st-charge">—</strong></span></div>
<p>{tr('体积重 = 长 × 宽 × 高 ÷ 除数。与实重取较大值再进位。除数和进位为示例，请按线路调整。','Volume weight = L × W × H ÷ divisor. Round up the higher of actual and volume weight. Match both settings to your route.')}</p>
</div>
<div class="st-error" role="status"></div>
<a class="st-link">{tr('比较两条线路的运费','Compare two shipping quotes')} →</a>
</section>'''


def step_art(index):
 # Self-contained illustrations for the four checkout steps, in every language.
 drawings = [
  '<rect x="31" y="6" width="45" height="65" rx="8" fill="#11478e"/><rect x="35" y="13" width="37" height="49" rx="4" fill="#fff"/><path fill="#ffb342" d="M40 35l14-7 14 7-14 7z"/><path fill="#ff9027" d="M40 35v15l14 7V42z"/><path fill="#e37819" d="M54 42l14-7v15l-14 7z"/><circle cx="54" cy="66" r="2" fill="white"/>',
  '<path fill="#81beff" d="M5 60l15-31 30 7 25-6 23 30-28 6-29-6-16 7z"/><path fill="#d8efff" d="M25 67l9-35 16 4-9 24zm45-1l-8-33 13-3 23 30z"/><path fill="#0968db" d="M57 56Q35 34 35 24a22 22 0 0 1 44 0Q79 34 57 56"/><circle cx="57" cy="24" r="9" fill="white"/>',
  '<g transform="rotate(-12 52 38)"><rect x="14" y="19" width="76" height="48" rx="5" fill="#035ecc"/><path fill="#ffb43d" d="M14 10h76v17a7 7 0 0 0 0 14v17H14V41a7 7 0 0 0 0-14z"/><path stroke="#fff" stroke-dasharray="4 4" stroke-width="3" d="M34 11v46"/><g fill="none" stroke="white" stroke-width="4"><circle cx="53" cy="26" r="5"/><circle cx="70" cy="42" r="5"/><path d="M52 48l20-28"/></g></g>',
  '<rect x="21" y="8" width="51" height="61" rx="7" fill="white" stroke="#195098" stroke-width="3"/><rect x="33" y="4" width="27" height="11" rx="4" fill="#ffa637"/><path stroke="#66aaf8" stroke-width="4" d="M29 25h31m-31 10h21m-21 10h25"/><circle cx="71" cy="51" r="20" fill="#0571e6"/><path fill="none" stroke="white" stroke-width="5" d="M61 51l7 7 13-15"/>'
 ]
 svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 104 76"><ellipse cx="52" cy="41" rx="47" ry="33" fill="#eaf4ff"/>{drawings[index-1]}</svg>'
 return f'<img class="step-art" width="104" height="76" alt="" src="data:image/svg+xml;base64,{base64.b64encode(svg.encode()).decode()}">'

def quick_savings(locale, t, destinations):
 amount,after,saved=QUICK[locale]
 options=''.join(f'<option value="{h(c["code"])}">{h(c[locale])}</option>' for c in destinations)
 return f"""<section class="quick-savings" hidden aria-label="{h(t['discount'])}">
 <strong>{h(t['discount'])}</strong>
 <label>{h(t['stat_dest'])}<select>{options}</select></label>
 <label>{h(amount)}<input type="number" inputmode="decimal" min="0.01" step="0.01" max="9999999" required placeholder="500.00"></label>
 <div role="status"></div><div class="qs-results" aria-live="polite"><span>{h(after)}<strong data-price="total">—</strong></span><span>{h(saved)}<strong data-price="saved">—</strong></span></div>
 <div class="code-row"><code class="code"></code><button type="button" class="copy" data-copy="">{h(t['copy'])}</button></div>
 </section>"""

def topic_links(locale):
 links=[]
 for slug in ('destinations','customs','promotions'):
  hub=TOPIC_HUBS[locale][slug]
  links.append(f'<div class="step calculator-intro"><h3><a href="./{slug}/">{h(hub["title"])}</a></h3><p>{h(hub["desc"])}</p></div>')
 return ''.join(links)

def calculator_intro(locale):
 url='./guides/cainiao-promo-codes-explained/'
 if locale=='zh':
  return f'''<h2>菜鸟集运优惠码与运费试算</h2>
<p class="desc">按收货目的地选择参考码，试算运费和计费重量。</p>
<a href="./zh-guides/cainiao-coupon-codes-all-destinations.html">菜鸟集运优惠码怎么选：10个目的地代码对照与防错决策指南</a>
<a href="./zh-guides/">中文专题中心</a>
<a href="{url}">如何核对目的地优惠码和实际抵扣金额</a>'''
 if locale=='en':
  title='Cainiao promo codes explained, destination by destination'
  desc='Review destination-specific Cainiao shipping codes and how to apply them correctly at checkout. Check the final shipping amount before payment.'
 elif locale=='zh-tw':
  title='按收貨目的地逐一瞭解菜鳥優惠碼'
  desc='查詢本站整理的各目的地菜鳥運費參考碼，瞭解如何在結算時嘗試並在付款前比較應付總額；具體資格、適用條件和實際優惠以菜鳥結算頁為準。'
 else:
  edition=ROOT/'content/editions'/locale/'cainiao-promo-codes-explained.json'
  # Edition lines start with the SEO title, article heading and description.
  title,desc=json.loads(edition.read_text(encoding='utf-8'))['lines'][1:3]
 return f'<h2><a href="{url}">{h(title)}</a></h2><p class="desc">{h(desc)}</p>'

def build(locale):
 t=T[locale]; current=PATHS[locale]; pageurl=u(locale)
 direction=' dir="rtl"' if rtl(LANG[locale]) else ''
 heading=(h(t['hero_a'])+'<span>'+h(t['hero_b'])+'</span><br>'+h(t['hero_c'])) if 'hero_a' in t else h(t['title'].split(' | ')[0]).replace('Cainiao','<span>Cainiao</span>')
 markets=next(item['markets'] for item in LANGUAGES if item['key']==locale)
 def rank(d):
  region=D['app_store']['storefronts'][d['slug']].upper()
  return markets.index(region) if region in markets else len(markets)
 destinations=sorted(D['destinations'],key=rank) if locale in QUICK else D['destinations']
 if locale=='zh': destinations=[{**d,'zh':'台湾地区'} if d['slug']=='taiwan' else d for d in destinations]
 # Relative paths keep the site working both at a domain root and under a
 # hosting subpath such as https://user.github.io/repo/
 P='' if locale=='zh' else '../'
 home='./'
 def rel(l):return (P or './') if l=='zh' else P+PATHS[l].lstrip('/')
 guides='./guides/'
 ui=UI.get(locale)
 if ui: t={**t,'nav_guides':ui['guides']}
 about={'zh':'<a href="/about/">关于本站</a>', 'en':'<a href="/en/about/">About cainiao集运</a>'}.get(locale,'')
 if ui: about=f'<a href="{current}about/">{h(ui["about"])}</a>'
 store=D['app_store']
 store_region=markets[0].lower() if locale in QUICK else 'us'
 app_url=store['url'].replace('/us/app/',f'/{store_region}/app/')
 example=destinations[0] if locale in QUICK else next((c for c in destinations if c['slug']=='united-states'), destinations[0])
 alt='\n'.join(f'<link rel="alternate" hreflang="{LANG[l]}" href="{h(u(l))}">' for l in LOCALES)+'\n<link rel="alternate" hreflang="x-default" href="'+h(u('en'))+'">'
 def language_link(l,cls):
  return f'<a class="{cls}" href="{h(rel(l))}" hreflang="{LANG[l]}" lang="{LANG[l]}"'+(' aria-current="page"' if l==locale else '')+f'>{h(LABEL[l])}</a>'
 tabs=''.join(language_link(l,'language-tab') for l in LOCALES)
 shortcuts=''.join(language_link(l,'locale-shortcut') for l in ([locale]+[key for key in LOCALES if key!=locale])[:12])
 rss_label={'zh':'RSS订阅','zh-tw':'RSS訂閱','en':'Subscribe via RSS'}.get(locale,'RSS')
 menu=h(next(item['menu'] for item in LANGUAGES if item['key']==locale))
 def card_url(c):
  return current+'coupons/'+c['slug']+'/'
 def card_note(c):
  if locale=='zh': label=c['zh']+'优惠码使用指南'
  elif locale=='en': label=c['en']+' promo code guide'
  else: label=c[locale]+' · '+ui['how']
  return f'<a href="{h(card_url(c))}">{h(label)} →</a>'
 def search_terms(c):
  names=[c[l] for l in LOCALES]+c['synonyms'].split()+[c['currency'], c['code']]
  return '|'.join(dict.fromkeys(names))
 cards='\n'.join(f'''<article class="country-card" id="{h(c['slug'])}" data-search="{h(search_terms(c))}">
 <div class="card-top"><div><span class="flag" aria-hidden="true">{c['flag']}</span><h3 class="dest">{h(c[locale])}</h3></div><span class="tag">{h(t['status'])}</span></div>
 <div class="code-label">{h(t['code_label'])} · <strong class="shipping-discount">{h(t['discount'])}</strong></div><div class="code-row"><code class="code">{h(c['code'])}</code><button type="button" class="copy" data-copy="{h(c['code'])}" aria-label="{h(t['copy']+' '+c['code'])}"><span class="copy-text">{h(t['copy'])}</span></button></div>
 <div class="card-line"></div><div class="card-foot">{card_note(c)}</div></article>''' for c in destinations)
 steps='\n'.join(f'<article class="step">{step_art(i)}<div class="step-no">{i:02}</div><h3>{h(a)}</h3><p>{h(b)}</p></article>' for i,(a,b) in enumerate(t['steps'],1))
 trust=f'''<section class="trust-strip" aria-label="{h(t['trust_aria'])}"><div class="wrap trust-grid">
 <div class="trust-item"><strong>{GUIDE_MANIFEST['translatedPairs']}</strong><span>{h(t['stat_pairs'])}</span></div>
 <div class="trust-item"><strong>{N}</strong><span>{h(t['stat_dest'])}</span></div>
 <div class="trust-item"><strong>{GUIDE_COUNT}</strong><span>{h(t['stat_guides'])}</span></div>
 <div class="trust-item"><strong>{len(LOCALES)}</strong><span>{h(t['stat_langs'])}</span></div>
 </div></section>'''
 faq='\n'.join(f'<details><summary>{h(q)}</summary><p>{h(a)}</p></details>' for q,a in t['faq'])
 structured={"@context":"https://schema.org","@graph":[
  {"@type":"WebSite","@id":BASE+"/#website","name":SITE_NAME,"publisher":{"@type":"Organization","@id":BASE+"/#organization","name":SITE_NAME,"url":BASE+"/","logo":BASE+LOGO},
   "url":BASE+"/","inLanguage":[LANG[l] for l in LOCALES]},
  {"@type":"CollectionPage","@id":pageurl+"#page","url":pageurl,"name":t['title'],
   "description":t['description'],"inLanguage":LANG[locale],"dateModified":HOME_DATES[locale],
   "isPartOf":{"@id":BASE+"/#website"},"mainEntity":{"@id":pageurl+"#codes"}},
  {"@type":"ItemList","@id":pageurl+"#codes","name":t['codes_title'],
   "description":t['description'],"numberOfItems":N,
   "itemListElement":[{"@type":"ListItem","position":i,"name":c[locale]+" · "+c["code"],
                       "url":BASE+card_url(c)} for i,c in enumerate(destinations,1)]}
 ]}
 data=json.dumps(structured,ensure_ascii=False,separators=(',',':')).replace('</','<\\/')
 widget=shipping_tools(locale,card_url,t['copy']) if locale in ('zh','en') else ''
 tool_assets=f"""<link rel="stylesheet" href="{P}assets/shipping-tools.css?v={ASSET_VER}">
<script src="{P}assets/shipping-math.js" defer></script>
<script src="{P}assets/shipping-tools.js" defer></script>
<link rel="stylesheet" href="{P}assets/tool-history.css"><script defer src="{P}assets/tool-history.js"></script>
<link rel="stylesheet" href="{P}assets/site-search.css"><script defer src="{P}assets/search-index.js"></script><script defer src="{P}assets/site-search.js"></script>""" if widget else ''
 if not widget:
  tool_assets=f'<script defer src="{P}assets/shipping-math.js"></script><script defer src="{P}assets/quick-savings.js"></script>'
 tool_nav=f'<a class="nav-link st-nav" href="{PATHS[locale]}help/">{"帮助" if locale=="zh" else "Help"}</a><a class="nav-link st-nav" href="{PATHS[locale]}tools/">{"集运工具" if locale=="zh" else "Tools"}</a>' if widget else ''
 if ui:
  tool_nav=f'<a class="nav-link st-nav" href="{current}help/">{h(ui["help"])}</a><a class="nav-link st-nav" href="{current}tools/">{h(ui["tools"])}</a>'
  tool_assets+=f'<link rel="stylesheet" href="{P}assets/site-search.css"><script defer src="{P}assets/search/{locale}.js"></script><script defer src="{P}assets/site-search.js"></script>'
 markup=f'''<!doctype html>
<html lang="{LANG[locale]}"{direction}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="theme-color" content="#046efe">
<title>{h(t['title'])}</title>
<meta name="description" content="{h(t['description'])}">
<meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1">
<link rel="alternate" type="application/rss+xml" title="{h(SITE_NAME)} · Cainiao" href="{h(BASE)}/coupons.xml">
<link rel="alternate" type="application/rss+xml" title="{h(t['nav_guides'])} · RSS" href="{h(BASE+current)}feed.xml">
<link rel="describedby" type="application/json" href="/coupon-directory.json">
<link rel="canonical" href="{h(pageurl)}">
{alt}
<meta property="og:type" content="website"><meta property="og:site_name" content="{h(SITE_NAME)}">
<meta property="og:title" content="{h(t['title'])}"><meta property="og:description" content="{h(t['description'])}">
<meta property="og:url" content="{h(pageurl)}"><meta property="og:locale" content="{h(LANG[locale].replace('-','_'))}">
<meta property="og:image" content="{h(BASE+'/assets/social-card.png')}">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta property="og:image:alt" content="{h(SITE_NAME)} — {h(t['codes_title'])}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="{h(t['title'])}"><meta name="twitter:description" content="{h(t['description'])}">
<meta name="twitter:image" content="{h(BASE+'/assets/social-card.png')}">
<meta name="twitter:image:alt" content="{h(SITE_NAME)} — {h(t['codes_title'])}">
<link rel="icon" href="{P}{h(ICON.lstrip('/'))}" type="image/x-icon" sizes="32x32">
<link rel="apple-touch-icon" href="{P}{h(LOGO.lstrip('/'))}">
{font_head(LANG[locale])}
<link rel="stylesheet" href="{P}assets/style.css?v={ASSET_VER}">
<link rel="stylesheet" href="{P}assets/locale-flags.css">
<script type="application/ld+json">{data}</script>
{tool_assets}<script src="{P}assets/app.js?v=20261216" defer></script>
</head>
<body data-copied="{h(t['copied'])}" data-copy-failed="{h(t['copy_failed'])}">
<div class="topline"></div>
<header class="wrap"><nav class="nav" aria-label="Main navigation">
<a class="brand" href="{home}"><img class="brand-logo" src="{P}{h(LOGO.lstrip('/'))}" width="38" height="38" alt=""><span class="brand-name">{h(SITE_NAME)}<small>CAINIAO SHIPPING GUIDE</small></span></a>
<div class="nav-right">{tool_nav}<a class="nav-link" href="#codes">{h(t['nav_codes'])}</a><a class="nav-link" href="{guides}">{h(t['nav_guides'])}</a><a class="nav-link" href="#how">{h(t['nav_how'])}</a></div></nav>
<div class="locale-menu"><a class="rss-subscribe" href="/coupons.xml">{rss_label}</a><div class="locale-shortcuts">{shortcuts}</div>
<details><summary aria-label="{menu} ({len(LOCALES)})"><span class="locale-globe" aria-hidden="true"></span><span class="locale-label">{menu}</span>{len(LOCALES)}</summary>
<nav class="language-tabs" aria-label="{menu}">{tabs}</nav></details></div>
<script defer src="{P}assets/locale-menu.js"></script></header>
<main>
<section class="hero"><div class="wrap hero-grid"><div class="hero-copy">
<div class="eyebrow">{h(t['overline'])}</div><h1>{heading}</h1>
<p class="lead">{h(t['description'])}</p><div class="hero-steps"><span><span class="tick">✓</span>{h(t['benefit1'])}</span><span><span class="tick">✓</span>{h(t['benefit2'])}</span><span><span class="tick">✓</span>{h(t['benefit3'])}</span></div>
<div class="actions"><a href="#codes" class="btn btn-primary">{h(t['cta_codes'])} <span aria-hidden="true">→</span></a><a href="#how" class="btn btn-secondary">{h(t['cta_how'])}</a></div>

</div>
<div class="hero-art" aria-hidden="true"><div class="orbit"></div><div class="coupon-ticket"><div class="ticket-top"><div class="ticket-overline">{h(t['code_label'])}</div><div class="ticket-percent">{h(t['ticket_discount'])}</div><div class="ticket-sub">{h(t['status'])}</div></div><div class="ticket-divider"></div><div class="ticket-bottom"><div><small>{h(t['ticket_code_label'])} · {h(example[locale])}</small><strong>{h(example['code'])}</strong></div><div class="ticket-stamp">✈</div></div></div></div>
</div></section>
<section class="section section-alt" id="codes"><div class="wrap"><div class="section-top"><div><div class="kicker">{h(t['kicker_codes'])}</div><h2>{h(t['codes_title'])}</h2><p class="desc">{h(t['codes_desc'])}</p></div>
<label class="searchbox">{svg_search()}<span class="sr-only">{h(t['search'])}</span><input id="country-search" type="search" placeholder="{h(t['search'])}" autocomplete="off" spellcheck="false"></label></div>
<div class="cards">{cards}</div><p class="nothing" id="no-results">{h(t['nothing'])}</p></div></section>
<div class="wrap cards">{topic_links(locale)}</div>
<nav class="wrap calculator-intro">{about}<a class="rss-subscribe" href="{current}feed.xml">{h(t['nav_guides'])} · RSS</a></nav>
<div class="wrap"><div data-site-search></div></div>
<section class="section calculator-section"><div class="wrap calculator-grid">
<div class="calculator-intro">{calculator_intro(locale)}</div>
{widget or quick_savings(locale,t,destinations)}
</div></section>
<section class="section" id="how"><div class="wrap"><div class="kicker">{h(t['kicker_how'])}</div><h2>{h(t['how_title'])}</h2><p class="desc">{h(t['how_desc'])}</p><div class="steps-grid">{steps}</div>
<a class="app-download" href="{h(app_url)}" target="_blank" rel="noopener" referrerpolicy="origin"><span>App Store ↗</span>{h(store['labels'][locale])}</a><small class="app-name">CAINIAO - Easier Consolidation</small>
<div class="source-panel"><div><strong>{h(t['official_title'])}</strong><p>{h(t['official_note'])}</p></div><a href="{h(D['official_info_url'])}" target="_blank" rel="noopener noreferrer">{h(t['official_cta'])}</a></div></div></section>
{trust}
<section class="section section-alt" id="faq"><div class="wrap"><div style="text-align:center"><div class="kicker">{h(t['kicker_faq'])}</div><h2>{h(t['faq_title'])}</h2></div><div class="faq-list">{faq}</div><p class="last-updated">{h(t['modified'].replace(D['last_updated'],HOME_DATES[locale]))}</p></div></section>
</main>
<footer class="footer"><div class="wrap"><div><strong>{h(SITE_NAME)} · Cainiao Shipping Guide</strong><p>{h(t['footer'])}</p></div><div class="footer-links">{about}<a href="{guides}">{h(t['nav_guides'])} →</a><a href="{h(D['official_info_url'])}" target="_blank" rel="noopener noreferrer">{h(t['footer_link'])} ↗</a></div></div></footer>
<div class="toast" id="toast" role="status" aria-live="polite"></div>
</body></html>
'''
 target=OUT/PATHS[locale].lstrip('/')/'index.html' if locale!='zh' else OUT/'index.html'
 write_if_changed(target,markup)
 return target

def write_sitemap():
 # The xml sitemap uses static URLs. Each localized page has its own canonical URL.
 NS='http://www.sitemaps.org/schemas/sitemap/0.9'
 X='http://www.w3.org/1999/xhtml'
 ET.register_namespace('',NS);ET.register_namespace('xhtml',X)
 urlset=ET.Element('{%s}urlset'%NS)
 for locale in LOCALES:
  item=ET.SubElement(urlset,'{%s}url'%NS)
  ET.SubElement(item,'{%s}loc'%NS).text=u(locale)
  ET.SubElement(item,'{%s}lastmod'%NS).text=HOME_DATES[locale]
  for other in LOCALES:
   ET.SubElement(item,'{%s}link'%X,{'rel':'alternate','hreflang':LANG[other],'href':u(other)})
  ET.SubElement(item,'{%s}link'%X,{'rel':'alternate','hreflang':'x-default','href':u('en')})
 sitemap_bytes=ET.tostring(urlset,encoding='utf-8',xml_declaration=True)
 write_bytes_if_changed(OUT/'sitemap-home.xml',sitemap_bytes)
 index=ET.Element('{%s}sitemapindex'%NS)
 for name in ('home','guides','coupons','tools','help','topics'):
  item=ET.SubElement(index,'{%s}sitemap'%NS)
  ET.SubElement(item,'{%s}loc'%NS).text=f'{BASE}/sitemap-{name}.xml'
 write_bytes_if_changed(OUT/'sitemap.xml',ET.tostring(index,encoding='utf-8',xml_declaration=True))
 write_if_changed(OUT/'robots.txt','User-agent: *\nAllow: /\n\nSitemap: '+BASE+'/sitemap.xml\n')
 # llms.txt is owned by tools/build-guides.mjs so the complete library stays in sync.

if __name__=='__main__':
 for l in LOCALES:build(l)
 write_sitemap()
 print(f"Landing pages, sitemap.xml and robots.txt up to date ({WRITE_STATS['written']} written, {WRITE_STATS['unchanged']} unchanged)")
 print('Run node tools/build-guides.mjs for llms.txt and guide pages')
