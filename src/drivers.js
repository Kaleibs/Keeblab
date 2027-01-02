/* ============ drivers y configuración ============
   Con qué se configura cada teclado de serie (PRESETS) y cada kit (KITS), por "marca modelo".
   Son solo enlaces: la web no descarga ni carga nada de fuera, se abren al pulsarlos.
     s  con qué se configura (también lo usa el comparador si la ficha no lo dice)
     l  enlaces, del más útil al menos
     n  aviso para ese modelo
     q  "?" = el fabricante no confirma este modelo concreto · "no" = no lleva software · "nd" = no se ha encontrado
   Criterio: fabricante primero; si el archivo es de un distribuidor, se dice. Archivo JSON directo solo si se ha comprobado
   que corresponde al modelo. Los firmware no se enlazan sueltos: van siempre a través de la página del fabricante. */
const DRV_DATE="dic. 2026";   // última revisión de los enlaces
const DRIVERS=(()=>{
  const yz="https://cdn.shopify.com/s/files/1/0509/3713/5273/files/",kc="https://cdn.shopify.com/s/files/1/0059/0630/1017/files/",
    mg="https://cdn.shopify.com/s/files/1/0609/5428/0135/files/",qk="https://cdn.shopify.com/s/files/1/0508/8716/4061/files/",
    ml="https://cdn.shopify.com/s/files/1/0607/2474/0287/files/",mc="https://cdn.shopify.com/s/files/1/0610/7283/4698/files/",
    nk="https://cdn.shopify.com/s/files/1/0986/3498/9907/files/",ep="https://epomaker.com/blogs/software/",rd="https://redragonshop.com/blogs/product-download/";
  // tipos de enlace: d = detalle (versión, sistema, conexión), std = solo para esa distribución, some = solo vale para algunas versiones
  const L=t=>(u,d="",o={})=>({t,u,d,...o});
  const web=L("web"),json=L("json"),app=L("app"),page=L("page"),info=L("info"),ansi={std:"ansi"},iso={std:"iso"},some={some:1};
  const via=web("https://usevia.app/","VIA");
  const lumiCdn="https://cdn.shopify.com/s/files/1/0815/1800/2452/files/",lumiDrive=web("https://luminkey.club/","Luminkey Web Drive");
  const lumiWeb={s:"Luminkey Web Drive",l:[lumiDrive,page("https://www.luminkey.com/pages/user-guide","Guías de Luminkey")]},lumiOld={s:"Luminkey Web Drive",l:[lumiDrive,info("https://www.luminkey.com/blogs/magger68-user-manual/magger68-quick-start-guide","Guía de uso")]};
  // Yunzii: los modelos sin QMK/VIA comparten configurador web y driver
  const yzPage=page("https://www.yunzii.com/pages/software"),yzWin="https://mega.nz/folder/nI9hBbLQ#JmXhkpspioTHMMia65CsxA",yzMac="https://mega.nz/folder/PFlUGYJL#_sKb1K5jlrAt1T0A7hn-sg";
  const yzWeb=(d="",o)=>web("https://qmk.top/",d,o),yzScreen=web("https://yunzii-game.com","Pantalla",some);
  const yzJson=f=>({s:"VIA (web)",l:[via,json(yz+f),yzPage]});
  // Keychron
  const launcher=web("https://launcher.keychron.com/","Keychron Launcher"),kq=page("https://www.keychron.com/pages/firmware-and-json-files-of-the-keychron-qmk-keyboards"),
    kv=page("https://www.keychron.com/pages/firmware-and-json-files-of-the-keychron-qmk-v-and-v-max-series-keyboards"),khe=page("https://www.keychron.com/pages/firmware-and-json-files-of-the-keychron-he-series-keyboards");
  const LAUNCH="Launcher reconoce el teclado solo; el archivo JSON únicamente hace falta si prefieres usar VIA.";
  const key=(a,i,p,n=LAUNCH)=>({s:"Keychron Launcher o VIA (web)",l:[launcher,via,json(kc+a,"",ansi),json(kc+i,"",iso),p],n});
  const kOld={s:"sin software (atajos de teclado)",l:[page("https://www.keychron.com/pages/firmware")],n:"La versión clásica no se configura por software. Las versiones nuevas con QMK (Max, Pro, HE) sí usan Keychron Launcher.",q:"no"};
  // MonsGeek y Akko
  const mgPage=page("https://www.monsgeek.com/download/"),mgEu=page("https://monsgeek.eu/pages/download-center"),mgWeb=web("https://app.monsgeek.com/"),
    akPage=page("https://akkogear.eu/pages/download-center-akko"),akWeb=web("https://web.akkogear.com/"),AKCABLE="Conéctalo por cable: el driver no lo detecta en modo inalámbrico.";
  const akCloud=(n=AKCABLE)=>({s:"Akko Cloud Driver (Windows y macOS)",l:[page(akPage.u,"Akko Cloud Driver · Windows y macOS")],n});
  // Qwertykeys
  const qkPage=page("https://www.qwertykeys.com/pages/fw"),qkWin=app(qk+"QK-Config-1.7.3.2.exe?v=1739612046","QK Config · Windows");
  const qkConf={s:"QK Config (Windows y macOS)",l:[qkWin,qkPage],n:"La PCB trimodo no es QMK/VIA. La versión de macOS está en la página oficial."};
  const neo=(w,t)=>({s:"VIA (web)",l:[via,json(qk+w,"PCB solo cable"),json(qk+t,"PCB trimodo"),qkPage],n:"Elige el archivo de tu PCB: solo cable o trimodo."});
  const evo=m=>({s:"configurador web de Ticktype",l:[web("https://cfg.ticktype.com/"),info(`https://ticktype.com/pages/product-user-manual-${m}`,"Manual"),info("https://ticktype.com/pages/firmware-upgrade-process","Soporte de Ticktype")],
    n:"Los modelos EVO los atiende ahora Ticktype. Si el configurador no lo detecta, escribe a su soporte.",q:"?"});
  // Meletrix / Wuque
  const mlPage=page("https://meletrix.com/pages/firmwares");
  // Zuoya: sin web de descargas propia
  const zy=(l,n)=>({s:"VIA (web)",l:[via,...l,page("https://mecha.com.my/pages/downloads","Distribuidor")],n:"Zuoya no tiene página de descargas; los archivos son del distribuidor Mecha. "+n});
  // marcas con un único programa para todo
  const icue={s:"iCUE (Windows y macOS)",l:[page("https://www.corsair.com/ww/en/s/downloads","iCUE · Windows y macOS")]};
  const synapse={s:"Razer Synapse 4 (Windows)",l:[page("https://www.razer.com/synapse-4","Synapse 4 · Windows")]};
  const ghub={s:"Logitech G HUB (Windows y macOS)",l:[page("https://www.logitechg.com/innovation/g-hub","G HUB · Windows y macOS")]};
  const ngen={s:"HyperX NGENUITY (Windows)",l:[page("https://hyperx.com/pages/ngenuity","NGENUITY · Windows")]};
  const woot={s:"Wootility (web y app)",l:[web("https://wooting.io/wootility","Wootility · también como app")]};
  const atk={s:"ATK Hub (web)",l:[web("https://hub.atk.pro/","ATK Hub"),info("https://www.atk.store/blogs/news/atk-v-hub-web-version-instructions","Guía de uso")]};
  const core={s:"Glorious CORE (Windows y macOS)",l:[page("https://www.gloriousgaming.com/pages/software","Glorious CORE · Windows y macOS")]};
  const rainy={s:"VIA (web)",l:[via,json("https://drive.wobkey.com/f/d/XNltG/Rainy-75-RGB-USB-3.0.JSON","Cable",ansi),json("https://drive.wobkey.com/f/d/o29f2/Rainy-75-RGB-2.4G-3.0.JSON","2,4 GHz",ansi),
    json("https://drive.wobkey.com/f/d/mEU5/Rainy75-ISO-USB.JSON","Cable",iso),json("https://drive.wobkey.com/f/d/G8TE/Rainy75-ISO-2.4G.JSON","2,4 GHz",iso),page("https://wiki.wobkey.com/en/Products/Rainy-75/Driver-Firmware")],
    n:"Usa el archivo de cable o el de 2,4 GHz según cómo lo tengas conectado."};
  const ducky={s:"sin software (se configura desde el propio teclado)",l:[info("https://cdn.shopify.com/s/files/1/0835/9706/6540/files/One_3___One_3_TKL_Manual_4-26-24.pdf","Manual (PDF, inglés)")],n:"Macros, luces y capas se graban con la tecla Fn, sin instalar nada.",q:"no"};
  const duckyVia={s:"VIA (web)",l:[via,page("https://ducky.global/pages/downloads","Descargas de Ducky (archivo JSON y manual)")],n:"Conéctalo por cable. Si VIA no lo detecta, carga el archivo JSON de la página de descargas de Ducky."},duckyHub={s:"Ducky Hub (web)",l:[web("https://duckyhub.io/","Ducky Hub")]},duckyHe={s:"Ducky Hub (web)",l:[web("https://duckyhub.io/","Ducky Hub")],n:"Ducky no confirma en la ficha de este modelo qué programa usa.",q:"?"};
  const krom={s:"software de Krom (Windows)",l:[page("https://www.kromgaming.com/teclados","Página del modelo, apartado de descargas")],q:"?"},steel={s:"SteelSeries GG (Windows y macOS)",l:[page("https://steelseries.com/gg","SteelSeries GG · Windows y macOS")]};
  const noSoft={s:"sin software (atajos de teclado)",l:[],n:"La marca no ofrece programa para este modelo: se ajusta con la tecla Fn.",q:"no"},marsNew=u=>({...mars,l:[page("https://marsgaming.eu/product-downloads"),info("https://marsgaming.eu/es/teclados/"+u,"Ficha oficial")]});
  const nkNew=u=>({s:"software de Newskill (Windows)",l:[page("https://newskillgaming.com/products/"+u,"Página del modelo")],n:"Descárgalo desde la ficha del modelo en la web de Newskill.",q:"?"});
  const rog=(s,u)=>({s,l:[page("https://rog.asus.com/keyboards/keyboards/compact/"+u+"/","Página del modelo")]});
  const dip={s:"sin software (DIP switches)",l:[],n:"No lleva driver: los cambios de teclas se hacen con los interruptores DIP del propio teclado.",q:"no"};
  const mars={s:"sin software conocido",l:[page("https://marsgaming.eu/product-downloads"),info("https://marsgaming.eu/es/teclados/teclado-gaming-mecanico-mk80","Ficha oficial")],n:"El fabricante solo publica el manual, sin ningún programa.",q:"no"};
  const newskill=(f,u)=>({s:"software de Newskill (Windows)",l:[app(nk+f,"Windows"),page("https://newskillgaming.com/en/products/"+u,"Página del modelo")]});
  const grava={s:"driver web de GravaStar",l:[web("https://support.gravastar.com/")],n:"Entra en «Other series» y conéctalo por cable o 2,4 GHz (no por Bluetooth)."};
  const lemo=page("https://www.keychron.com/pages/firmware-and-json-files-of-the-lemokey-qmk-keyboards"),kk=page("https://www.keychron.com/pages/firmware-and-json-files-of-the-keychron-qmk-k-pro-and-k-max-series-keyboards");
  const mchose={s:"MCHOSE M HUB",l:[page("https://mchose.store/pages/mchose-hub","M HUB"),page("https://www.mchose.store/pages/firmware-2","Firmware")]};
  const nuVia={s:"VIA (web)",l:[via,page("https://nuphy.com/pages/json-files-for-nuphy-keyboards","Archivos JSON")]},nuIO={s:"NuPhyIO (web)",l:[web("https://www.nuphy.io/en-US","NuPhyIO")]};
  const lofree=page("https://www.lofree.co/pages/download-center"),rfc={s:"REALFORCE CONNECT (Windows)",l:[page("https://www.realforce.co.jp/en/support/download/keyboard_win.html","Windows")]};
  const byPcb={s:"VIA (web)",l:[via],n:"El archivo JSON depende de la PCB que lleve. Pídelo en la tienda donde la compres.",q:"?"},vial={s:"VIAL (web)",l:[web("https://vial.rocks/","VIAL")],n:"VIAL lo reconoce solo, sin archivo JSON."};
  const rk={s:"software de Royal Kludge (Windows)",l:[page("https://rkgamingstore.com/pages/software","Windows")]};
  const melgeek={s:"MelGeek HIVE (web y app)",l:[web("https://hive.melgeek.com/","HIVE"),page("https://www.melgeek.com/pages/download","HIVE")]};
  const gamakay={s:"software de Gamakay (Windows y macOS)",l:[page("https://gamakay.com/pages/downloads","Windows y macOS")]};
  const newBit=(s,os)=>({s,l:[page("https://app.8bitdo.com/Ultimate-Software-V2","Ultimate Software V2 · "+os)]});
  const th80={s:"Epomaker Hub (web) o driver",l:[web("https://hub.epomaker.com","Epomaker Hub"),page(ep+"epomaker-driver","Windows y macOS")]};
  const leobog={s:"LEOBOG ONE (Windows)",l:[page("https://leobogtech.com/blogs/software/leobog-driver","LEOBOG ONE · Windows")]};
  const mode={s:"VIA (web)",l:[via,info("https://compendium.modedesigns.com/pcbs/","Guía de PCB de Mode")],n:"VIA lo reconoce solo, sin archivo JSON."};
  const kbdPage=page("https://kbdfans.com/apps/kbd-notify/faq-downloads");
  const KBDQ="VIA reconoce las PCB más habituales de KBDfans sin archivo. Si no detecta la tuya, busca el JSON en su página.";
  return{
  /* ---------- teclados de serie ---------- */
  "Yunzii AL66":{s:"configurador web o driver de Yunzii",l:[yzWeb("V2"),app(yzWin,"V2 · Windows"),app(yzMac,"V2 · macOS"),app(yz+"AL66_Keyboard_Setup_v2.0_20230919.exe?v=1698892921","V1 · Windows"),yzPage],
    n:"Hay dos versiones. La V2 se configura en la web; la V1 solo con el driver de Windows. Conéctalo por cable."},
  "Yunzii AL71 (68%)":{s:"driver de Yunzii (Windows)",l:[app(yz+"AL71_Keyboard_Setup_v2.0_20231220.exe?v=1703148590","Windows"),yzPage],n:"Conéctalo por cable."},
  "Yunzii AL75 Pro":{s:"configurador web o driver de Yunzii",l:[yzWeb(),app(yzWin,"Windows"),app(yzMac,"macOS"),yzPage],n:"Conéctalo por cable."},
  "Yunzii Wood68":{s:"configurador web o driver de Yunzii",l:[yzWeb(),app(yzWin,"Windows"),app(yzMac,"macOS"),yzPage],n:"Conéctalo por cable."},
  "Yunzii AL68":yzJson("AL68_QMK_V104_240926.zip?v=1738837316"),
  "Yunzii AL80":{s:"VIA (web)",l:[via,json(yz+"AL80_QMK__V0106_20251219.zip?v=1766634087"),yzScreen,yzPage],n:"Las teclas y luces van por VIA; la imagen de la pantalla, por su propia web."},
  "Yunzii B75 Pro Max":{s:"VIA (web)",l:[via,json(yz+"YUNZII_B75_PRO_MAX_VIA_V0102_250829.zip?v=1762857976"),yzScreen,yzPage],n:"Las teclas y luces van por VIA; la imagen de la pantalla, por su propia web."},
  "Yunzii QL75":yzJson("YUNZII_QL75_QMK_VIA_V1_24_240329.zip?v=1746782814"),
  "Yunzii B75 Pro":{s:"configurador web (V2 e ISO) o driver (V1)",l:[yzWeb("V2 e ISO"),app(yzWin,"V2 e ISO · Windows"),app(yzMac,"V2 e ISO · macOS"),app("https://mega.nz/folder/jZVA3SbL#4Q297j9LR5MIauGrSygF2A","V1 · Windows"),yzPage],
    n:"La V2 y las ISO se configuran en la web; la V1 solo con el driver de Windows. Conéctalo por cable."},
  "Glorious GMMK Pro":{s:"Glorious CORE o VIA",l:[...core.l,web(via.u,"VIA",some)],n:"De fábrica va con CORE. VIA solo funciona si le instalas el firmware QMK."},
  "Glorious GMMK 2 65%":{s:"Glorious CORE o VIA",l:[...core.l,web(via.u,"VIA",some)],n:"De fábrica va con CORE. VIA solo funciona si le instalas el firmware QMK."},
  "Glorious GMMK 3 Pro 75%":core,"Glorious GMMK 3 HE 75%":core,"Glorious GMMK 3 Pro HE 75%":core,
  "Akko 5075B Plus":{s:"Akko Cloud Driver (Windows y macOS)",l:[page(akPage.u,"Akko Cloud Driver · Windows y macOS"),web(via.u,"VIA · solo la edición VIA",some),json(mg+"Akko-5075B-VIA-DIY-Kit.json?v=1736933260","Solo la edición VIA",ansi)],n:"La versión normal usa Akko Cloud Driver, por cable. El archivo JSON solo sirve para la edición VIA."},
  "Akko 3068B Plus":akCloud(),
  "Akko MOD68 HE":{s:"driver web o Akko Cloud Driver",l:[page(akPage.u,"Web y programa")],n:"En la página oficial, busca «Web & Cloud Driver»."},
  "Akko 5075 V5 TMR":{s:"driver web de Akko",l:[akWeb,akPage]},
  "Akko Bun Wonderland 5075 V5":{s:"driver web de Akko",l:[akWeb,akPage]},
  "Corsair K70 RGB PRO":icue,"Corsair K65 RGB MINI":icue,"Corsair K65 PLUS":icue,"Corsair K100 RGB":icue,"Corsair K70 MAX":icue,
  "Razer BlackWidow V4 75%":synapse,"Razer BlackWidow V3":synapse,"Razer Huntsman Mini":synapse,"Razer Huntsman V3 Pro TKL":synapse,
  "Razer Huntsman V3 Pro Mini":{s:"Razer Synapse (web o Windows)",l:[web("https://synapse.razer.com","Synapse Web"),...synapse.l]},
  "Razer BlackWidow V4 Tenkeyless HyperSpeed":synapse,"Razer Huntsman V3 Pro Low-profile TKL 8KHz":synapse,
  "Logitech G PRO X TKL":ghub,"Logitech G512":ghub,"Logitech G PRO X 60":ghub,"Logitech PRO X2 RAPID":ghub,"Logitech G515 RAPID TKL":ghub,
  "Mars Gaming MK80":mars,"Mars Gaming MK80 Blanco":mars,
  "Newskill Serike V2 TKL":newskill("Newskill_Serike_V2_TKL_v1.0.exe?v=1761044409","serike-v2-tkl"),
  "Newskill Serike V2 Ivory":newskill("Newskill_Serike_V2_v1.0.exe?v=1761044409","serike-v2"),
  "Newskill Gungnyr TKL Pro":newskill("Newskill_Gungnyr_Tkl_Keyboard_v1.0.exe?v=1769007665","newskill-gungnyr-tkl-pro-switch-red-teclado-gaming-optomecanico"),
  "Redragon K552 Kumara":{s:"depende de la versión",l:[page("https://redragonshop.com/pages/software"),info(rd+"kumara-k552-rgb-keyboard","Manual")],n:"El K552 con luces arcoíris no lleva software. Si el tuyo es RGB, busca tu versión exacta en la página oficial.",q:"?"},
  "Redragon K617 Fizz":{s:"software de Redragon (Windows)",l:[page(rd+"fizz-k617-grey","Windows")]},
  "Redragon K556 Devarajas":{s:"software de Redragon (Windows)",l:[page(rd+"devarajas-k556","Windows")]},
  "Redragon PENUMBRA K687 HE":{s:"software de Redragon (Windows)",l:[page(rd+"penumbra-k687-he-rapid-trigger-gaming-keyboard","Windows")]},
  "Redragon NOVA K709 HE":{s:"configurador web de Redragon",l:[web("https://launcher.redragonzone.com/"),page(rd+"nova-k709-he-rapid-trigger-gaming-keyboard")]},
  "Keychron Q1 Pro":key("Keychron_Q1_Pro_ANSI_RGB_knob_V1.1.json.zip?v=1673506133","q1_pro_iso_knob_v1.2_20230830.json.zip?v=1693364430",kq),
  "Keychron Q2":{s:"Keychron Launcher o VIA (web)",l:[launcher,via,json(kc+"q2_us_v1.6.json.zip?v=1681871459","Sin rueda",ansi),json(kc+"q2_us_knob_v1.6.json.zip?v=1681871460","Con rueda",ansi),json(kc+"q2_iso_v1.7.json.zip?v=1681871460","Sin rueda",iso),json(kc+"q2_iso_knob_v1.7.json.zip?v=1681871460","Con rueda",iso),kq],n:LAUNCH},
  "Keychron V1 (con rueda)":key("v1_us_knob_v1.7.json.zip?v=1681885405","v1_iso_knob_v1.3.json.zip?v=1681885405",kv),
  "Keychron Q1 HE":key("q1_he_ansi_encoder_v1.1.json.zip?v=1755683525","q1_he_iso_encoder_v1.1_250527.json.zip?v=1755683645",khe,LAUNCH+" El Q1 HE 8K es otro modelo y usa otro archivo."),
  "Keychron K2":kOld,"Keychron K8":kOld,"Keychron K6":kOld,
  "Ajazz AK820 Pro":{s:"driver web o de Windows",l:[web("https://ajazz.driveall.cn/#/","",ansi),web("https://a-jazz-es.driveall.cn","ISO español",iso),page(ep+"ajazz-ak820-pro-driver","",ansi),page(ep+"ajazz-ak820-pro-iso-es-online-driver","ISO español",iso)],n:"El ISO español tiene su propio driver: no uses el de ANSI."},
  "Ajazz AK680 MAX":{s:"driver web de Ajazz",l:[web("https://ajazz.driveall.cn/#/"),page("https://ajazzstore.com/blogs/software/ajazz-ak680-max-wireless-driver")]},
  "Ducky One 3 Mini":ducky,"Ducky One 3 SF":ducky,"Ducky One 3 TKL":ducky,"Ducky One 3":ducky,
  "HyperX Alloy Origins 60":ngen,"HyperX Alloy Origins Core":ngen,
  "SteelSeries Apex Pro TKL":{s:"SteelSeries GG (Windows y macOS)",l:[page("https://steelseries.com/gg","SteelSeries GG · Windows y macOS")]},
  "Qwertykeys Neo65":{s:"VIA",l:[via,qkPage]},
  "KBDfans Venom60 HE · Tofu60 Redux V2":{s:"GEON",l:[page("https://geon.works/products/venom-60-he","GEON Venom HE")]},
  "KBDfans HE · Tofu60 3.0":{s:"Tofix",l:[kbdPage]},
  "Wooting Alumaze60":woot,"Razer Reclusa X Mini 65%":synapse,
  "Luminkey Magger60 HE":lumiWeb,"Luminkey Magger60 Ultra":lumiWeb,"Luminkey Magger68 Ultra":lumiWeb,"Luminkey Magger68 Plus":lumiWeb,
  "Luminkey Magger68 Professional":lumiOld,"Luminkey Magger68 Performance":lumiOld,
  "Luminkey Luminkey60 Pro":{s:"programa de Luminkey (Windows y macOS)",l:[page("https://www.luminkey.com/pages/user-guide","Windows y macOS"),info(lumiCdn+"LK60pro-7-11.pdf","Manual")],n:"En la página oficial, busca «Luminkey60 Pro»: no lleva VIA."},
  "Luminkey Luminkey65":{s:"VIA (web)",l:[via,json("https://drive.google.com/drive/folders/1uoWd3Yl4PKX9QyifV6lJUvsPFS-ZAtvQ"),info(lumiCdn+"LK65MX_7-11.pdf","Manual")]},
  "Wooting 60HE":woot,"Wooting 80HE":woot,
  "ASUS ROG Azoth":{s:"Gear Link (web) o Armoury Crate (Windows)",l:[web("https://gearlink.asus.com/","Gear Link"),page("https://www.asus.com/supportonly/rog%20azoth/helpdesk_download/","Armoury Crate · Windows"),info("https://rog.asus.com/support/FAQ/1054795","Guía de Gear Link")],n:"Gear Link puede pedirte antes una actualización desde Armoury Crate."},
  "Epomaker TH80 Pro":th80,
  "Epomaker RT100":{s:"driver de Epomaker o Epomaker Hub (web)",l:[page(ep+"epomaker-driver","Windows y macOS"),web("https://hub.epomaker.com","Epomaker Hub",some)],n:"Los lotes antiguos y casi todas las versiones ISO usan el driver descargable; el resto, Epomaker Hub."},
  "AULA F75":{s:"driver web o de Windows",l:[web("https://aulaiso.aulastar.com/","ANSI e ISO alemán",some),page(ep+"epomaker-x-aula-f75-driver","Windows",ansi),page(ep+"epomaker-x-aula-f75-iso-es-driver","ISO español",iso),page("https://www.aulastar.com/drive/","Lista de AULA")],n:"Cada distribución tiene su driver: para el ISO español usa el suyo."},
  "AULA F75 Max":{s:"driver de AULA (Windows)",l:[page("https://aulagear.com/blogs/software/aula-f75-max","Windows"),page("https://www.aulastar.com/drive/","Lista de AULA")],n:"El ISO alemán tiene un driver aparte en la misma página."},
  "MonsGeek FUN60 Pro":{s:"driver web de MonsGeek",l:[web(mgWeb.u,"",ansi),web("https://web.monsgeek.com/","",iso),mgPage],n:"La versión ISO usa una web distinta de la ANSI."},
  "MonsGeek FUN60 Ultra":{s:"driver web de MonsGeek",l:[mgWeb,mgPage]},
  "MonsGeek M1W V3":{s:"MonsGeek Cloud Driver; VIA en la versión VIA",l:[page(mgPage.u,"MonsGeek Cloud Driver"),web(via.u,"VIA · solo la versión VIA",some),json("https://file.monsgeek.com/M1W_V3_VIA_V3_Updated.json","Solo la versión VIA")],n:"Mira si el tuyo es la versión normal o la «VIA»: usan programas distintos."},
  "MonsGeek M1 V5 HE":{s:"driver web de MonsGeek",l:[mgWeb,mgPage]},
  "MonsGeek M3 V5 HE":{s:"driver de MonsGeek",l:[mgPage],n:"No hemos podido confirmar qué driver usa este modelo: búscalo en la página oficial.",q:"?"},
  "Gamakay TK75 Pro":gamakay,"Gamakay LK75":gamakay,
  "Royal Kludge R75":{s:"VIA (web)",l:[via,page("https://rkgamingstore.com/pages/software","Archivo JSON y guía de VIA")]},
  "Royal Kludge RK61":{...rk,l:[...rk.l,web("https://drive.rkgaming.com/","Solo Color-Block Edition",some)]},"Royal Kludge RK84":rk,
  "Leopold FC900R":dip,"Leopold FC750R":dip,
  "Varmilo VA87M":{s:"sin software",l:[],n:"No lleva driver: no hay nada que instalar.",q:"no"},
  "Krom Kasic":{s:"sin software conocido",l:[info("https://www.kromgaming.com/teclados/kasic","Ficha y manual")],n:"El fabricante solo publica el manual, sin ningún programa.",q:"no"},
  "Tempest K20 Beast":{s:"",l:[],n:"No hemos encontrado ninguna descarga oficial para este modelo. Mejor no instalar drivers de webs que no sean del fabricante.",q:"nd"},
  "Trust GXT 865 Asta":{s:"sin software conocido",l:[info("https://gxtrust.support.trust.com/hc/en-us/articles/6488981476511-GXT-865-Asta-Mechanical-Keyboard-22630","Soporte y manual")],n:"El fabricante solo publica el manual, sin ningún programa.",q:"no"},
  "NuPhy Halo75 V2":{s:"VIA (web)",l:[via,json("https://cdn.shopify.com/s/files/1/0268/7297/1373/files/nuphy-halo75-v2-via.json.zip?v=1716343941"),page("https://nuphy.com/pages/json-files-for-nuphy-keyboards")]},
  "GravaStar Mercury K1 Pro":grava,"GravaStar Mercury K1":grava,
  "ATK 68 V2":atk,"ATK RS6 Ultra":atk,"ATK Edge 75 HE":atk,"ATK RS6+":atk,"ATK RS7 V3":atk,"ATK RS7 Turbo":atk,"ATK RS8 Air":atk,"ATK RS8 Neo":atk,"ATK Hex 80 V2":atk,"ATK RS6 V2":atk,
  "8BitDo Retro Mechanical Keyboard":newBit("8BitDo Ultimate Software V2 (Windows y macOS)","Windows y macOS"),"8BitDo Retro 108":newBit("8BitDo Ultimate Software V2 (Windows)","Windows"),
  "Qwertykeys Evo80":evo("evo80"),"Evoworks Evo75":evo("evo75"),
  "Qwertykeys Neo65 Sonic HE+":{s:"NeoFlux",l:[web("https://he.qwertykeys.com/")]},
  "Qwertykeys QK60 HE":{s:"configurador web de Qwertykeys",l:[web("https://qwertykeys.keybord.net.cn/"),page(qkPage.u,"Windows")]},
  "Qwertykeys QK100 Mk2":{s:"configurador web de Qwertykeys",l:[web("https://www.qkcfg.com/"),qkPage]},
  "Qwertykeys Neo75":{s:"VIA (web); QK Config web en el ISO ensamblado",l:[web(via.u,"VIA"),web("https://www.qkcfg.com/","Ensamblado",iso),json(qk+"Neo_75_Prebuilt.JSON?v=1778238784","Ensamblado",ansi),json(qk+"Neo__75__ansi_1.JSON?v=1770825790","Kit trimodo",ansi),json(qk+"Neo__75__iso_1.JSON?v=1770825858","Kit trimodo",iso),json(qk+"NEO75_1.JSON?v=1770825529","Kit solo cable"),qkPage],
    n:"El ensamblado ISO ya no usa VIA: va con qkcfg.com. Los demás, con VIA y su archivo."},
  "IQUNIX EZ80":{s:"configurador web de IQUNIX",l:[web("https://ez.iqunix.com/")]},
  "IQUNIX EC75":{s:"configurador web de IQUNIX",l:[web("https://ec.iqunix.com/")]},
  "IQUNIX ZX75":{s:"software de IQUNIX o VIA, según la versión",l:[page("https://iqunix.com/pages/iqunix-super-custom-keyboard-kit-user-guide")],n:"La página oficial lo llama «Zonex 75» y no confirma que sea la misma versión: compruébalo antes de descargar.",q:"?"},
  "MelGeek Viva63 HE":melgeek,"MelGeek Real81":melgeek,
  "Womier SK75 TMR":{s:"configurador web de Womier",l:[web("https://qmk.top/"),page("https://womierkeyboard.com/pages/softwares")]},
  "PMO Wave 75 Pro":{s:"",l:[page("https://wiki.wobkey.com/en/Products/PMOKEY-Wave-75/Driver-Firmware","Solo Wave 75 normal")],n:"Solo hay descargas oficiales para el Wave 75 normal. No uses sus archivos en el Pro sin confirmarlo con el vendedor.",q:"nd"},
  "Luminkey Luminkey80 MK II":{s:"VIA (web)",l:[via,json("https://cdn.shopify.com/s/files/1/0815/1800/2452/files/LK80MK2-QMK.json?v=1785488216","PCB hot-swap"),json("https://cdn.shopify.com/s/files/1/0815/1800/2452/files/lk80mk2_hj.json?v=1785744179","PCB para soldar"),page("https://www.luminkey.com/pages/user-guide")]},
  "Weikav EG75":{s:"driver web de Weikav",l:[web("https://sparklinkplayjoy.com/connect"),page("https://weikav.com/waikv-software/")]},
  "Wobkey Rainy 75 Standard":rainy,"Wobkey Rainy 75 Pro":rainy,
  "Attack Shark X85":{s:"configurador web o driver de Windows",l:[yzWeb(),app("https://download.attackshark.pro/ATTACKSHARK/X85/ATTACKSHARKX85.zip","Windows"),page("https://attackshark.com/pages/driver-download")]},
  "Attack Shark X68 HE":{s:"configurador web o driver de Windows",l:[yzWeb(),app("https://download.attackshark.pro/ATTACKSHARK/X68HE/ATTACKSHARKX68HE.zip","Windows"),page("https://attackshark.com/pages/driver-download")]},
  /* ---------- kits ---------- */
  "Zuoya GMK67 (V2 VIA)":zy([json(mc+"GMK67_v2_Wired.zip?v=1748431970","V2 · Cable"),app(mc+"Zuoya_GMK67_v1_Software.zip?v=1749982869","V1 · Windows")],"La V1 no es compatible con VIA y usa su propio programa."),
  "Zuoya GMK81":zy([json(mc+"GMK81_Wired.zip?v=1741684697","Cable"),json(mc+"GMK81_2.4G.zip?v=1741684697","2,4 GHz")],"Usa el de cable o el de 2,4 GHz según cómo lo conectes."),
  "Zuoya GMK87":zy([json(mc+"GMK87_Wired_v1.zip?v=1741684697","V1 · Cable"),json(mc+"GMK87_Wired_v2.zip?v=1741684697","V2 · Cable"),json(mc+"GMK87_2.4G.zip?v=1741684697","2,4 GHz")],"Por cable hay dos versiones: si una no lo reconoce, prueba la otra."),
  "Weikav Nut65":{s:"driver web de Weikav o VIA",l:[web("https://weikavnut65.hsgaming.cn/"),via,json("https://drive.google.com/file/d/1L3-z7H9-0S2oFqHjOjivOedS-5Odnb1P/view?usp=sharing"),page("https://weikav.com/waikv-software/")]},
  "Weikav Lucky65 V3":{s:"driver web de Weikav o VIA",l:[web("https://lucky65v3.hsgaming.cn/"),via,json("https://drive.google.com/file/d/1Q3vlHmcaNSChj79zXzz9sJnOuPYwfzau/view?usp=sharing"),page("https://weikav.com/waikv-software/")]},
  "Weikav Nut75":{s:"driver web de Weikav",l:[web("https://weikav.driveall.cn/"),page("https://weikav.com/waikv-software/")],n:"Funciona por cable o 2,4 GHz, no por Bluetooth."},
  "MonsGeek M1 V5 VIA":{s:"VIA (web)",l:[via,json(mg+"M1-V5-ANSI-VIA.json?v=1729237327","",ansi),json(mg+"M1-V5-ISO-VIA.json?v=1729237333","",iso),mgPage]},
  "MonsGeek M3W":{s:"MonsGeek Driver (programa)",l:[mgEu]},"MonsGeek M5W":{s:"MonsGeek Driver (programa)",l:[mgEu]},
  "MonsGeek M7W":{s:"VIA o MonsGeek Driver",l:[page(mgPage.u,"Driver y archivos JSON"),web(via.u,"VIA",some)],n:"MonsGeek publica un JSON llamado «M7», no «M7W»: comprueba en su página cuál es el tuyo.",q:"?"},
  "MonsGeek M2 (QMK)":{s:"VIA (web)",l:[via,json(mg+"M2_via_V3.json?v=1682328025","Formato VIA V3"),mgPage],n:"Este archivo no sirve para el M2 V5."},
  "Akko MOD007 V3":{s:"VIA (web)",l:[via,json(mg+"mod007v3_via.json?v=1700817255"),akPage]},
  "Leobog Hi75":leobog,"Leobog Hi8":leobog,
  "KiiBOOM Phantom 81 V2":{s:"driver de KiiBOOM (Windows y macOS)",l:[page("https://www.kiiboom.com/blogs/support-drivers/kiiboom-keyboard-driver","Windows y macOS")]},
  "KiiBOOM Loop65":{s:"driver web de KiiBOOM o VIA",l:[web("https://kiiboom.hsgaming.cn"),via,json("https://cdn.shopify.com/s/files/1/0653/3985/0996/files/KiiBOOM_LOOP_65.zip?v=1722827139"),page("https://www.kiiboom.com/blogs/support-qmk-via/kiiboom-loop65-json-file")]},
  "Feker IK75 Pro":{s:"driver de Feker (Windows)",l:[page("https://www.fekergaming.com/download/ik75pro/","Windows")]},
  "CIDOO V65 V2":{s:"VIA (web)",l:[via,page("https://epomaker.jp/blogs/qmk-via/cidoo-v65-v2-json-file","Archivo JSON")]},
  "KBDfans Tofu65 2.0":{s:"VIA (web)",l:[via,kbdPage],n:KBDQ,q:"?"},
  "KBDfans KBD67 Lite R4":{s:"VIA (web)",l:[via,kbdPage],n:KBDQ,q:"?"},
  "KBDfans KBD75 V3.1":{s:"VIA (web)",l:[via,kbdPage],n:KBDQ,q:"?"},
  "KBDfans Tiger Lite":{s:"VIA (web)",l:[via,info("https://web.archive.org/web/20250119022409/https://geon.works/pages/tiger-lite-kbdfnas-pcb-flashing-firmware","Guía de Geonworks (copia archivada)")],n:"KBDfans no publica el archivo. La guía era de Geonworks, otro fabricante, que ya la ha retirado: queda la copia de archive.org.",q:"?"},
  "KBDfans Tofu60 2.0":{s:"VIA (web)",l:[via,kbdPage],n:"VIA lo reconoce solo como «TOFU60»."},
  "KBDfans Tofu60 Redux (solo carcasa)":{s:"según la PCB que le pongas",l:[via,kbdPage],n:"La carcasa no se configura: depende de la PCB."},
  "KBDfans Tofu60 Redux V2 (solo carcasa)":{s:"según la PCB que le pongas",l:[via,kbdPage],n:"La carcasa no se configura: depende de la PCB. Con una DZ60RGB, VIA la reconoce sola."},
  "KBDfans Tofu60 3.0":{s:"VIA (web)",l:[via,json("https://kbdfans.com/apps/kbd-notify/resource-download?id=via-vial-f7b852e48a2e638928402241"),kbdPage]},
  "Keychron Q1 Max (Barebone)":key("q1_max_ansi_knob_v1.0.json.zip?v=1700463847","q1_max_iso_encoder_v1.0.zip?v=1703126695",kq),
  "Keychron Q2 Pro (Barebone)":key("q2_pro_ansi_knob_v1.00.json.zip?v=1680850634","q2_pro_iso_knob_v1.01.json.zip?v=1709007760",kq),
  "Keychron Q3 Pro (Barebone)":key("q3_pro_ansi_knob.json.zip?v=1695199767","q3_pro_iso_knob.json.zip?v=1695199767",kq,LAUNCH+" El Q3 Pro SE usa otro archivo."),
  "Keychron Q5 Max (Barebone, knob)":key("q5_max_ansi_knob_v1.0.json.zip?v=1703123084","q5_max_iso_encoder_v1.0.2_2410281743.json.zip?v=1730252068",kq),
  "Keychron Q6 Max (Barebone, knob)":key("q6_max_ansi_encoder_v1.1.json.zip?v=1713256762","q6_max_iso_encoder_v1.0.0_20240201.json.zip?v=1714269534",kq),
  "Keychron V1 Max (Barebone)":key("v1_max_ansi_knob_v1.0.json.zip?v=1698741749","v1_max_iso_encoder_v1.0.1_2404011123.json.zip?v=1721701002",kv),
  "Glorious GMMK Pro (Barebone 75%)":{s:"Glorious CORE o VIA",l:[...core.l,web(via.u,"VIA",some)],n:"De fábrica va con CORE. VIA solo funciona si le instalas el firmware QMK."},
  "Glorious GMMK 3 Pro (Barebones 75%)":core,
  "Wuque Studio Zoom65 V3":{s:"configurador web de Meletrix o VIA",l:[web("https://zoom65v3.meletrix.com/connect"),via,json(ml+"ZOOM65_v3_1.2PCB_via_Json.v1.05_20240827.json?v=1725971248","",ansi),json(ml+"ZOOM65_v3_1.6PCB_uk_via_v1.01_20240827.json?v=1725971248","",iso),mlPage],n:"VIA no distingue ANSI de ISO en este modelo: carga el archivo de tu distribución."},
  "Wuque Studio Zoom75 TIGA":{s:"configurador web de Meletrix o VIA",l:[web("https://zoom75tiga.meletrix.com/"),via,json(ml+"Zoom75_Tiga_rgb-via-v3.json?v=1735807843"),mlPage]},
  "Wuque Studio Zoom98":{s:"VIA (web)",l:[via,json(ml+"ZOOM_98-VIA-V3.json?v=1742887973","PCB trimodo"),mlPage]},
  "Wuque Studio Zoom TKL Dyna":{s:"configurador web de Meletrix o VIA",l:[web("https://zoomtkldyna.meletrix.com/"),via,json(ml+"ZOOM_TKL_DYNA-via-v3.json?v=1754277834"),mlPage]},
  "Qwertykeys QK65 v2":qkConf,"Qwertykeys QK75N":qkConf,
  "Qwertykeys Neo65 Core Plus":neo("Neo65_Core_Plus_wired.json?v=1784273569","Neo65_Core_Plus.JSON?v=1784100712"),
  "Qwertykeys Neo80":neo("neo80_wired_v3.json?v=1704792029","neo80_wireless.json?v=1704792029"),
  "Qwertykeys Neo60 Core":neo("Neo60Cu_wired.json?v=1737780787","Neo60Cu_trimode.JSON?v=1737780787"),
  "Qwertykeys QK80 MK2":{s:"configurador web de Qwertykeys",l:[web("https://cfg.qwertykeys.com/"),qkPage]},
  "Qwertykeys QK65 MK3":{s:"configurador web de Qwertykeys",l:[web("https://cfg.qwertykeys.com/"),qkPage],n:"Qwertykeys no confirma en su página que esta web sirva para el QK65 MK3. Si no lo detecta, pregunta en su soporte.",q:"?"},
  "Mode Designs Sonnet":mode,"Mode Designs Envoy":mode,
  "CannonKeys Bakeneko65 CNC":{s:"VIA (web)",l:[via,info("https://docs.cannonkeys.com/bakeneko","Guía de CannonKeys")],n:"VIA lo reconoce solo. Puede aparecer como «Instant65» o «Savage65»: es normal."},
  "KPrepublic BM40 RGB Hotswap (PCB ortolineal)":{s:"VIA (web)",l:[via],n:"VIA lo reconoce solo, sin archivo JSON."},
  "Chilkey ND75":{s:"configurador web de Chilkey",l:[web("https://nd75.chilkey.com/"),page("https://chilkey.com/pages/console")],n:"El ND75 LP es otro modelo y usa otra web."},
  "Aiglatson Studio Vella 60 PE":{s:"configurador web Venom",l:[web("https://venom.how/")]},
  "Lemokey P1 Pro":key("p1_pro_ansi_encoder_v1.1_20250722.json.zip?v=1754554973","p1_pro_iso_encoder_v1.0.0_20240514.json.zip?v=1719568168",lemo),
  "Lemokey L3":key("l3_ansi_v1.1_250717.json.zip?v=1754561915","l3_iso_v1.1.json.zip?v=1754561973",lemo),
  "Keychron K3 Max":{s:"Keychron Launcher o VIA (web)",l:[launcher,via,kk],n:LAUNCH},
  "Keychron K10 Max":{s:"Keychron Launcher o VIA (web)",l:[launcher,via,kk],n:LAUNCH},
  "Keychron C3 Pro 8K":{s:"Keychron Launcher o VIA (web)",l:[launcher,via,page("https://www.keychron.com/blogs/news/firmware-and-json-files-of-the-keychron-qmk-c-pro-8k-series-keyboards")],n:LAUNCH+" El C3 Pro normal usa otro archivo."},
  "Keychron Q65 Max":{s:"Keychron Launcher o VIA (web)",l:[launcher,via,kq],n:LAUNCH},
  "Keychron Q3 HE":{s:"Keychron Launcher (web)",l:[launcher,khe],n:"El punto de actuación y las funciones magnéticas se ajustan en Keychron Launcher."},
  "Wobkey Crush 80":{s:"VIA (web)",l:[via,page("https://wiki.wobkey.com/en/Products/Crush-80/Driver-Firmware","Archivos JSON")]},
  "Wobkey Zen 65":{s:"VIA (web)",l:[via,page("https://wiki.wobkey.com/en/Products/ZEN-65/Driver-Firmware","Archivos JSON")]},
  "MCHOSE GX87":mchose,
  "MCHOSE Ace 68 Turbo":{...mchose,l:[...mchose.l,info("https://support.mchose.store/hc/en-us/articles/49818714737172-Ace-68-Turbo-M-HUB-User-Manual","Guía de uso")]},
  "Shortcut Studio Bridge75":{s:"VIA (web)",l:[via,info("https://help.divinikey.com/support/solutions/articles/63000288303-shortcut-studio-bridge75","Guía de Divinikey")]},
  "Typface Kafka HE":{s:"Venom65 HE",l:[web("https://www.venom.how/","Venom")]},
  "Click Clack × Kochi Hummingbird68":{s:"Hummingbird68 Driver",l:[page("https://clickclack.io/pages/hummingbird68-documents","Click Clack")]},
  "NuPhyX BH65":nuIO,
  "NuPhy Air60 V2":nuVia,"NuPhy Halo65 V2":nuVia,"NuPhy Air75 V3":nuIO,"NuPhy Kick75":nuIO,
  "Lofree Flow 2 84":{s:"VIA (web)",l:[via,lofree]},
  "Lofree Block 98":{s:"",l:[lofree],n:"Lofree no confirma en su página qué programa usa este modelo.",q:"?"},
  "HHKB Professional HYBRID Type-S":{s:"HHKB Keymap Tool (Windows y macOS)",l:[page("https://happyhackingkb.com/download","Windows y macOS")]},
  "HHKB Studio":{s:"HHKB Studio Keymap Tool (Windows y macOS)",l:[page("https://happyhackingkb.com/us/studio/portal","Windows y macOS")]},
  "Realforce R4 TKL":rfc,"Realforce GX1 TKL":rfc,"Realforce RC1":rfc,
  "Filco Majestouch 3 TKL":dip,
  "Vortex Model M SSK":{s:"",l:[],n:"No hemos encontrado ninguna descarga oficial para este modelo. Mejor no instalar drivers de webs que no sean del fabricante.",q:"nd"},
  "Ducky One X Mini Wireless":{s:"Ducky Hub (web)",l:[web("https://duckyhub.io/","Ducky Hub")]},
  "Varmilo Minilo VXT81":{s:"VIA (web)",l:[via,page("https://varmilo.com/pages/via-manual","Archivos JSON")],n:"Varmilo no confirma en su página que este modelo use VIA.",q:"?"},
  "Luminkey Luminkey75 V2":{s:"VIAL o programa de Luminkey, según la PCB",l:[web("https://vial.rocks/","VIAL · PCB de cable",some),web(via.u,"VIA · versión QMK/VIA",some),json("https://drive.google.com/drive/folders/1N4XjlV6Hc0LTQZ_g9EM4sy-DeMz1DQga","Versión QMK/VIA"),app("https://drive.google.com/file/d/1JUp_KGoX6M_27EgDkx95l66IROOyLHTR/view","Trimodo"),info("https://www.luminkey.com/pages/user-guide","Guía de uso")],n:"La PCB de cable va con VIAL, la versión QMK/VIA con VIA y la trimodo con el programa de Luminkey."},
  "AULA F99":{s:"driver de AULA (Windows)",l:[page(ep+"epomaker-x-aula-f99-driver","Windows")]},
  "AULA F87 Pro":{s:"driver de AULA (Windows)",l:[page(ep+"epomaker-x-aula-f87-pro-driver","Windows")]},
  "Epomaker RT82":{s:"VIA (web)",l:[via,page("https://epomaker.com/blogs/via-json/epomaker-rt82-json","Archivo JSON"),page(ep+"epomaker-rt82-image-tool","Pantalla")]},
  "Epomaker TH40":{s:"VIA (web)",l:[via,page("https://epomaker.com/blogs/via-json/epomaker-th40-json","Archivo JSON")]},
  "Epomaker Galaxy70":{s:"driver de Epomaker (Windows)",l:[page(ep+"epomaker-galaxy70-driver","Windows")]},
  "Epomaker HE75 V2 TMR":{s:"driver de Epomaker o Epomaker Hub (web)",l:[web("https://hub.epomaker.com","Epomaker Hub"),page(ep+"epomaker-he75-v2-tmr-driver","Windows")]},
  "Royal Kludge S98":rk,"Royal Kludge M75":rk,
  "Royal Kludge R65":{s:"VIA (web)",l:[via,page("https://rkgamingstore.com/pages/software","Archivo JSON y guía de VIA")]},
  "Womier SK80":{s:"driver de Womier (Windows)",l:[page("https://womierkeyboard.com/pages/softwares","Windows"),app("https://cdn.shopify.com/s/files/1/0564/2289/1591/files/Womier_SK80_Driver_V1.0.rar?v=1733371077","Windows")]},
  /* ---------- marcas conocidas (ene. 2027) ---------- */
  "Newskill Pyros V2":nkNew("pyros-v2"),"Newskill Pyros Pro":nkNew("pyros-pro"),"Newskill Serike V2":nkNew("serike-v2"),
  "Newskill Gungnyr Pro":nkNew("newskill-gungnyr-pro-switch-red-teclado-optomecanico-gaming"),"Mars Gaming MK61":marsNew("mk61"),"Mars Gaming MK60":marsNew("teclado-gaming-mecanico-mk60"),
  "Mars Gaming MKMINIPRO":marsNew("teclado-hot-swap-mecanico-mkminipro"),"Mars Gaming MKPRO":marsNew("mkpro"),"Mars Gaming MK422":marsNew("teclado-gaming-mecanico-mk422"),
  "Mars Gaming MKULTRA":marsNew("teclado-gaming-premium-mkultra"),"Krom Kernel":krom,"Krom Kernel TKL":krom,"Krom Kernel PRO":krom,"Krom Kasic TKL":krom,"Krom Kluster":krom,"Krom Kreator":krom,"Krom Kyara":krom,
  "Logitech G512 X 98":ghub,"Logitech G512 X 75":ghub,"Logitech G316 X 98":ghub,"Logitech G316 X 75":ghub,"Logitech PRO X TKL RAPID":ghub,"Logitech G915 X LIGHTSPEED":ghub,"Logitech G915 X TKL":ghub,
  "Logitech G515 LIGHTSPEED TKL":ghub,"Logitech PRO":ghub,"Logitech G413 SE":noSoft,"Logitech G413 TKL SE":noSoft,"Corsair VANGUARD AIR 99 WIRELESS":icue,"Corsair VANGUARD 96":icue,
  "Corsair VANGUARD PRO 96":icue,"Corsair K70 PRO TKL":icue,"Corsair K70 CORE TKL RGB":icue,"Corsair K70 CORE RGB":icue,"Corsair CLIPPER PRO MINI 60":icue,"Ducky Zero 6108":ducky,
  "Ducky One 2 Pro Mini RGB":ducky,"Ducky Origin":ducky,"Ducky One 3 Pro Nazca":ducky,"Ducky One 3 Pro Nazca 60":ducky,"Ducky Cushion 98":duckyVia,"Ducky OK-M 65":duckyVia,"Ducky OK-M 75":duckyVia,
  "Ducky OK-M 98":duckyVia,"Ducky One X Wireless":duckyHub,"Ducky OK-HE 65":duckyHe,"Ducky OK-HE 75":duckyHe,"Ducky OK-HE 98":duckyHe,"HyperX Alloy Rise 75":ngen,"HyperX Alloy Rise":ngen,
  "HyperX Alloy Origins 65":ngen,"HyperX Alloy Origins":ngen,"HyperX Origins 2 65":ngen,"HyperX Origins 2 Pro 65":ngen,"HyperX Origins 2 1800":ngen,"SteelSeries Apex Pro Gen 3":steel,
  "SteelSeries Apex Pro TKL Gen 3":steel,"SteelSeries Apex Pro Mini Gen 3":steel,"Razer BlackWidow V4 Pro":synapse,"Razer BlackWidow V4 X":synapse,"Razer BlackWidow V4 Pro 75%":synapse,
  "Razer Huntsman V3 Pro 8KHz":synapse,"Razer Huntsman V3 HE Magnetic Tenkeyless 8KHz":synapse,"Razer BlackWidow V4 Low-Profile TKL HyperSpeed":synapse,"Razer DeathStalker V2 Pro TKL":synapse,
  "Corsair GALLEON 100 SD":{s:"iCUE y Stream Deck (Windows y macOS)",l:[...icue.l,page("https://www.elgato.com/downloads","Stream Deck · Windows y macOS")]},
  "Mars Gaming MK-MASTER":{s:"software de Mars Gaming",l:[page("https://marsgaming.eu/product-downloads"),info("https://marsgaming.eu/es/teclados/mk-master","Ficha oficial")],q:"?"},
  "ASUS ROG Falchion Ace HFX":rog("Armoury Crate (Windows)","rog-falchion-ace-hfx"),"ASUS ROG Strix Scope II 96 Wireless":rog("Armoury Crate (Windows)","rog-strix-scope-ii-96-wireless"),
  "ASUS ROG Falchion Ace 75 HE":rog("Gear Link (web)","rog-falchion-ace-75-he"),
  /* ---------- bases ---------- */
  "Geon F1-8X V2":byPcb,"Wind Studio Wind X80":{...byPcb,n:"La PCB de cable va con VIAL y la trimodo con VIA. El archivo lo da la tienda donde la compres."},
  "Wind Studio Z75":byPcb,"Chaosera Heracles 80":byPcb,"Swagkeys Eave65 Plus":byPcb,"Smith + Rune Iron165 R2":byPcb,
  "MM Studio Class65 V3":vial,"Sensy Seal80":vial,
  "KBDfans Tofu TKL R2":{s:"VIA (web)",l:[via,kbdPage],n:KBDQ,q:"?"},"KBDfans Athena75":{s:"VIA (web)",l:[via,kbdPage],n:KBDQ,q:"?"},"KBDfans Agar":{s:"VIA (web)",l:[via,kbdPage],n:KBDQ,q:"?"},
  "Qwertykeys Neo98":neo("NEO98_1.JSON?v=1770825964","Neo_98-_ANSI_1.JSON?v=1770825975"),
  "Qwertykeys Neo70":neo("neo70_ansi_v3.json?v=1711355838","neo70_via_v1_03_20231130.json?v=1701422858"),
  "Wuque Studio Ikki68 Aurora R2":{s:"VIA (web)",l:[via,mlPage],n:"El archivo de esta PCB no está confirmado: búscalo en la página oficial.",q:"?"},
  "Meletrix Zoom75":{s:"VIA (web)",l:[via,json(ml+"zoom75_wireless_rgb-via-v33.json?v=1725969893","PCB trimodo"),mlPage]},
  "Meletrix Zoom65 V2.5":{s:"VIA (web)",l:[via,mlPage],n:"El archivo de esta PCB no está confirmado: búscalo en la página oficial.",q:"?"},
  "CannonKeys Satisfaction75 R2":{s:"VIA (web)",l:[via,info("https://docs.cannonkeys.com/satisfaction75/user_guide/","Guía de CannonKeys")]},
  "CannonKeys Savage65":{s:"VIA (web)",l:[via,info("https://docs.cannonkeys.com/via-json-loading/","Guía de CannonKeys")]}
  }})();
