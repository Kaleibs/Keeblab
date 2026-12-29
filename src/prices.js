// Date and direct URLs in docs/precios-2026-12.md. The same model can be
// listed as both a kit and an assembled board, with different prices.
function reviewPrices(){
  const quotes={
    "p:Akko 5075B Plus":[118.99,"akkogear.eu"],
    "p:Akko 3068B Plus":[85.67,"akkogear.eu"],
    "p:Corsair K70 RGB PRO":[199.99,"pccomponentes.com"],
    "p:Corsair K65 RGB MINI":[89,"pccomponentes.com"],
    "p:Corsair K65 PLUS":[109.99,"corsair.com"],
    "p:Razer BlackWidow V4 75%":[174.89,"pccomponentes.com"],
    "p:Razer BlackWidow V3":[112.99,"razer.com"],
    "p:Logitech G PRO X TKL":[169,"logitech.com"],
    "p:Logitech G512":[109.99,"gaming.logitech.com"],
    "p:Mars Gaming MK80":[17.9,"marsgaming.eu"],
    "p:Newskill Serike V2 TKL":[109.95,"newskillgaming.com"],
    "p:Newskill Serike V2 Ivory":[98.99,"pccomponentes.com"],
    "p:Keychron Q1 Pro":[171.55,"pccomponentes.com"],
    "p:Ajazz AK820 Pro":[67.95,"pccomponentes.com"],
    "p:Keychron K8":[106.99,"keychron.com.es"],
    "p:Keychron V1 (con rueda)":[122.99,"keychron.com.es"],
    "p:HyperX Alloy Origins Core":[69.99,"pccomponentes.com"],
    "p:ASUS ROG Azoth":[198.99,"pccomponentes.com"],
    "p:AULA F75":[67.25,"pccomponentes.com"],
    "p:MonsGeek FUN60 Pro":[77.34,"monsgeek.eu"],
    "p:MonsGeek FUN60 Ultra":[118.99,"akkogear.eu"],
    "p:Gamakay TK75 Pro":[74.95,"gamakay.com"],
    "p:Gamakay LK75":[70.95,"gamakay.com"],
    "p:Logitech G PRO X 60":[99.99,"gaming.logitech.com"],
    "p:Corsair K100 RGB":[269.99,"pccomponentes.com"],
    "p:Krom Kasic":[24.99,"pccomponentes.com"],
    "p:Keychron Q1 HE":[193.99,"pccomponentes.com"],
    "p:MonsGeek M1W V3":[138.03,"monsgeek.eu"],
    "p:Corsair K70 MAX":[229.99,"corsair.com"],
    "p:Razer Huntsman V3 Pro Mini":[165.99,"pccomponentes.com"],
    "p:GravaStar Mercury K1":[139.95,"idealo.es"],
    "p:ATK Edge 75 HE":[128.95,"atk.store"],
    "p:8BitDo Retro Mechanical Keyboard":[109.99,"pccomponentes.com"],
    "p:Qwertykeys Evo80":[199,"monacokeys.de"],
    "p:MelGeek Viva63 HE":[190.95,"melgeek.com"],
    "p:ATK RS6+":[113.95,"atk.store"],
    "p:Womier SK75 TMR":[90.79,"maxgaming.com"],
    "p:MelGeek Real81":[112.95,"melgeek.com"],
    "p:Akko MOD68 HE":[79.12,"akkogear.eu"],
    "p:ATK RS7 V3":[190.95,"atk.store"],
    "p:ATK RS7 Turbo":[114.95,"atk.store"],
    "p:MonsGeek M1 V5 HE":[118.99,"monsgeek.eu"],
    "p:MonsGeek M3 V5 HE":[107.09,"akkogear.eu"],
    "p:Qwertykeys QK100 Mk2":[229,"monacokeys.de"],
    "p:Wobkey Rainy 75 Pro":[159,"monacokeys.de"],
    "p:ATK Hex 80 V2":[219.95,"atk.store"],
    "p:Attack Shark X68 HE":[68.99,"pccomponentes.com"],
    "p:Logitech PRO X2 RAPID":[229.99,"logitech.com"],
    "p:Logitech G515 RAPID TKL":[129.99,"gaming.logitech.com"],
    "p:Akko Bun Wonderland 5075 V5":[118.99,"akkogear.eu"],
    "p:MCHOSE Ace 68 Turbo":[164.99,"pccomponentes.com"],
    "p:Lemokey L3":[254.99,"keychron.com.es"],
    "p:Keychron K3 Max":[124.99,"pccomponentes.com"],
    "p:Keychron K10 Max":[114.74,"keychron.com.es"],
    "p:Keychron Q65 Max":[274.99,"keychron.com.es"],
    "p:Keychron Q3 HE":[259.99,"keychron.com.es"],
    "p:Ducky One X Mini Wireless":[99.9,"caseking.de"],
    "p:AULA F99":[79.99,"pccomponentes.com"],
    "p:AULA F87 Pro":[72.95,"epomaker.es"],
    "p:Epomaker Galaxy70":[87.95,"epomaker.es"],
    "p:Epomaker HE75 V2 TMR":[122.95,"epomaker.fr"],
    "p:Epomaker TH40":[70.95,"epomaker.es"],
    "k:Weikav Nut65":[119.99,"typehero.eu"],
    "k:MonsGeek M1 V5 VIA":[154.69,"akkogear.eu"],
    "k:MonsGeek M3W":[154.69,"monsgeek.eu"],
    "k:MonsGeek M5W":[161.83,"monsgeek.eu"],
    "k:Akko MOD007 V3":[214.19,"akkogear.eu"],
    "k:KBDfans KBD67 Lite R4":[80,"inputgear.de"],
    "k:Wuque Studio Zoom65 V3":[235,"maxgaming.com"],
    "k:Wuque Studio Zoom75 TIGA":[245,"maxgaming.com"],
    "k:Wuque Studio Zoom TKL Dyna":[269,"monacokeys.de"],
    "k:KBDfans Agar":[169,"monacokeys.de"]
  };
  for(const [b,m,c] of PRESETS){
    const q=quotes["p:"+b+" "+m];
    if(!q)continue;
    c.price=q[0];c.priceX=0;
    if(/[€$]/.test(c.info||""))c.info="";
    c.info=[c.info,bi("Referencia UE","EU reference")+" · "+q[1]+" · 12/2026."].filter(Boolean).join(" ");
  }
  for(const k of KITS){
    const q=quotes["k:"+k.b+" "+k.m];
    if(!q||k.caseOnly)continue;
    k.price=q[0];k.px=0;k.pb=q[1]+" · 12/2026";
  }
}
