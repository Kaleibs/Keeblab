// Precio por unidad en tiendas de la UE, con impuestos (packs de 10 o pack
// indicado). Fecha y enlaces en docs/precios-2027-01.md.
const SW_QUOTES={
  "Cherry MX2A Black":[.5,"maxgaming.com"],"Cherry MX2A Brown":[.49,"maxgaming.com"],
  "Gateron Milky Yellow Pro":[.39,"maxgaming.com"],"Gateron Oil King":[.69,"maxgaming.com"],"Gateron Ink Black V2":[.9,"maxgaming.com"],
  "Gateron Magnetic Jade":[.79,"maxgaming.com"],"Gateron Magnetic Jade Pro":[.9,"maxgaming.com"],"Gateron Magnetic Jade Silent":[.9,"maxgaming.com"],
  "Gateron Magnetic Jade Attraction":[.9,"maxgaming.com"],"Gateron Black Lotus HE":[.5,"maxgaming.com"],"Gateron North Pole 2.0 Yellow":[.72,"maxgaming.com"],
  "Gateron Smoothie":[.37,"maxgaming.com"],"Gateron Mint Smoothie":[.39,"maxgaming.com"],"Gateron Grape Smoothie":[.49,"monacokeys.de"],
  "Gateron Snowy Yellow":[.39,"monacokeys.de"],"Gateron Baby Raccoon 2.0":[.59,"monacokeys.de"],"Gateron Baby Kangaroo 2.0":[.59,"monacokeys.de"],
  "Gateron x Sillyworks Type R":[.6,"monacokeys.de"],
  "Kailh Box White":[.39,"maxgaming.com"],"Kailh Box Silent Pink":[.49,"maxgaming.com"],
  "KTT Rose":[.27,"maxgaming.com"],"Everglide Aqua King V3":[.85,"maxgaming.com"],"Wuque Studio WS Morandi":[.49,"maxgaming.com"],
  "TTC Gold Pink":[.49,"maxgaming.com"],"TTC Bluish White":[.59,"monacokeys.de"],"TTC Silent Frozen V2 (Silent Glacier)":[.59,"monacokeys.de"],"TTC KOM POM":[.99,"maxgaming.com"],
  "Durock Shrimp Silent":[.71,"maxgaming.com"],"Durock Koala":[.63,"maxgaming.com"],"Durock Dolphin":[.79,"maxgaming.com"],
  "Durock Ice King Linear":[.52,"maxgaming.com"],"Durock Ice King Tactile":[.56,"maxgaming.com"],"Durock Daybreak":[.75,"maxgaming.com"],
  "Durock Mocha Silk":[.28,"maxgaming.com"],"Durock Mocha Chocolate":[.28,"maxgaming.com"],
  "Glorious Panda":[.5,"maxgaming.com"],"Glorious Fox Ultralight":[.34,"maxgaming.com"],
  "Gateron Ink Red V2":[.82,"maxgaming.com"],"Gateron Silent Black":[.57,"maxgaming.com"],"Gateron G Pro 3.0 Red":[.45,"maxgaming.com"],"Gateron G Pro 3.0 White":[.5,"maxgaming.com"],
  "NovelKeys Cream":[.62,"maxgaming.com"],"KTT Strawberry":[.63,"maxgaming.com"],"KTT Kang White V3":[.45,"maxgaming.com"],"MMD Vivian V2":[.39,"maxgaming.com"],
  "Glorious Fox":[.36,"maxgaming.com"],"Glorious Fox Heavy":[.33,"maxgaming.com"],"Glorious Mako":[.36,"maxgaming.com"],"Glorious Lynx":[.5,"maxgaming.com"],
  "Geon Raptor MX":[.54,"maxgaming.com"],"Geon Raptor MX Extreme":[.39,"maxgaming.com"],"Geon Raptor HE":[.59,"maxgaming.com"],"Geon Raw HE 40":[.51,"maxgaming.com"],"Geon Raw HE 50":[.51,"maxgaming.com"],
  "HMX Xinhai":[.33,"maxgaming.com"],"HMX Hyacinth V2":[.39,"monacokeys.de"],"HMX Retro Sakura":[.39,"monacokeys.de"],"HMX Macchiato V2":[.35,"monacokeys.de"],
  "HMX Blossom":[.41,"monacokeys.de"],"HMX Dirty Pink":[.38,"monacokeys.de"],"HMX Blue Star":[.38,"monacokeys.de"],"HMX Lulu Silent":[.42,"monacokeys.de"],
  "HMX Grey":[.41,"monacokeys.de"],"HMX Hazelnut V2":[.39,"monacokeys.de"],"HMX Nono":[.39,"monacokeys.de"],"HMX Cinnamon":[.42,"monacokeys.de"],
  "HMX Rain":[.41,"monacokeys.de"],"HMX Rosa Centifolia":[.42,"monacokeys.de"],"HMX Cthulhu":[.36,"monacokeys.de"],"HMX Cream Tea":[.4,"monacokeys.de"],
  "HMX Moonlight Silent":[.38,"monacokeys.de"],
  "Keygeek Y2":[.39,"monacokeys.de"],"Keygeek Y2X":[.39,"monacokeys.de"],"Keygeek Blue Cheese V2":[.39,"monacokeys.de"],
  "Huano Sakura V2":[.46,"monacokeys.de"],"Outemu Cream Yellow Pro":[.31,"monacokeys.de"],"Wingtree Nezuko":[.41,"monacokeys.de"]
};
function switchPrice(s){const q=SW_QUOTES[s.brand+" "+s.name];return q?Object.assign(s,{eur:q[0],ex:1}):s}
const STAB_QUOTES={
  tx_ap_screw:[20,"monacokeys.de"],tx_ap_long:[19.9,"maxgaming.com"],gateron_ink:[28.9,"maxgaming.com"],durock_v3:[21.9,"maxgaming.com"],
  typeplus_yikb:[19,"monacokeys.de"],consi_v3:[18,"monacokeys.de"],knight_v4:[17.95,"monacokeys.de"],staebies_v21:[22,"monacokeys.de"]
};
// Dates and URLs in docs/precios-2026-12.md and docs/precios-2027-01.md. The same model can be
// listed as both a kit and an assembled board, with different prices.
function reviewPrices(){
  // Precio en dólares x1,143: cambio del BCE del 31/12/2026 (1,0585 $/€) más 21 % de IVA.
  const US=bi("precio en dólares pasado a euros con IVA","US price converted to euros with VAT");
  // leídos el 2/1/2027
  const fresh={
    "p:ATK Edge 75 HE":[130.95,"atk.store"],
    "p:ATK RS6+":[106.95,"atk.store"],
    "p:ATK RS7 V3":[154.95,"atk.store"],
    "p:ATK RS7 Turbo":[116.95,"atk.store"],
    "p:ATK Hex 80 V2":[222.95,"atk.store"],
    "p:ATK RS6 V2":[116.95,"atk.store"],
    "p:ATK 68 V2":[87.95,"atk.store"],
    "p:Wooting 60HE":[179.9,"maxgaming.com"],
    "p:Wooting 80HE":[199.9,"maxgaming.com"],
    "p:8BitDo Retro 108":[119.9,"maxgaming.com"],
    "p:IQUNIX EC75":[183,"iqunix.com",US],
    "p:IQUNIX EZ80":[296,"iqunix.com",US],
    "p:IQUNIX ZX75":[246,"iqunix.com",US],
    "p:Lofree Flow 2 84":[182,"lofree.co",US],
    "p:Lofree Block 98":[193,"lofree.co",US],
    "p:Womier SK75 TMR":[136.9,"maxgaming.com"],
    "p:Logitech G515 RAPID TKL":[129.9,"maxgaming.com"],
    "k:Keychron Q2 Pro (Barebone)":[206.99,"keychron.com.es"],
    "k:Keychron Q3 Pro (Barebone)":[215.99,"keychron.com.es"],
    "k:Glorious GMMK Pro (Barebone 75%)":[69.9,"maxgaming.com",bi("oferta ISO; antes 149,90 €","ISO sale; was €149.90")],
    "k:Glorious GMMK 3 Pro (Barebones 75%)":[69.9,"maxgaming.com",bi("oferta ISO; antes 194,90 €","ISO sale; was €194.90")],
    "k:Wuque Studio Zoom98":[249.9,"maxgaming.com"],
    "k:Weikav Nut65":[119.99,"typehero.eu"],
    "k:KBDfans Tofu60 2.0":[170.9,"maxgaming.com"],
    "k:Chilkey ND75":[126.9,"maxgaming.com"],
    "k:CannonKeys Bakeneko65 CNC":[217,"cannonkeys.com",US],
    "k:Mode Designs Sonnet":[342,"modedesigns.com",US],
    "k:Wuque Studio Zoom TKL Dyna":[239,"maxgaming.com"],
    "k:Wuque Studio Zoom65 V3":[235,"maxgaming.com"],
    "k:Wuque Studio Zoom75 TIGA":[245,"maxgaming.com"],
    "k:Akko MOD007 V3":[214.19,"akkogear.eu"]
  };
  // leídos el 27/12/2026 y no vueltos a abrir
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
    "p:8BitDo Retro Mechanical Keyboard":[109.99,"pccomponentes.com"],
    "p:Qwertykeys Evo80":[199,"monacokeys.de"],
    "p:MelGeek Viva63 HE":[190.95,"melgeek.com"],
    "p:MelGeek Real81":[112.95,"melgeek.com"],
    "p:Akko MOD68 HE":[79.12,"akkogear.eu"],
    "p:MonsGeek M1 V5 HE":[118.99,"monsgeek.eu"],
    "p:MonsGeek M3 V5 HE":[107.09,"akkogear.eu"],
    "p:Qwertykeys QK100 Mk2":[229,"monacokeys.de"],
    "p:Wobkey Rainy 75 Pro":[159,"monacokeys.de"],
    "p:Attack Shark X68 HE":[68.99,"pccomponentes.com"],
    "p:Logitech PRO X2 RAPID":[229.99,"logitech.com"],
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
    "k:MonsGeek M1 V5 VIA":[154.69,"akkogear.eu"],
    "k:MonsGeek M3W":[154.69,"monsgeek.eu"],
    "k:MonsGeek M5W":[161.83,"monsgeek.eu"],
    "k:KBDfans KBD67 Lite R4":[80,"inputgear.de"],
    "k:KBDfans Agar":[169,"monacokeys.de"]
  };
  const quote=key=>fresh[key]?[...fresh[key],"1/2027"]:quotes[key]?[...quotes[key],"12/2026"]:null;
  const source=q=>[q[1],...q.slice(2)].join(" · ");   // tienda · aclaración · fecha
  for(const [b,m,c] of PRESETS){
    const q=quote("p:"+b+" "+m);
    if(!q)continue;
    c.price=q[0];c.priceX=0;
    if(/[€$]/.test(c.info||""))c.info="";
    c.info=[c.info,(q[2]===US?bi("Referencia","Reference"):bi("Referencia UE","EU reference"))+" · "+source(q)+"."].filter(Boolean).join(" ");
  }
  for(const k of KITS){
    const q=quote("k:"+k.b+" "+k.m);
    if(!q||k.caseOnly)continue;
    k.price=q[0];k.px=0;k.pb=source(q);
  }
  for(const p of STAB_PROD){const q=STAB_QUOTES[p.id];if(q){p.eur=q[0];p.ex=1}}
}
