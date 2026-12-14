// Type, English name, Arabic name, category and searchable part numbers.
const groups = [
  ["shock","Shock Absorber","ممتص صدمات","Suspension","RPD501110 LR052866 LR015018 RNB501580 LR087082 LR087095"],
  ["gear","Door Latch Repair Cog","ترس إصلاح قفل الباب","Body","LR108980"],
  ["chamber","Air Suspension Chamber","حجرة تمدد التعليق الهوائي","Suspension","LR140035"],
  ["fuel","Fuel Filter","فلتر وقود","Filters","LR072610 LR041978 LR043154 LR048891 LR028456 LR009705 LR125292 LR106429 202123503"],
  ["tank","Coolant Expansion Tank","قربة مياه المحرك","Cooling","LR020367 LR181676 LR023077 LR128194 LR060349 LR155015"],
  ["pcv","PCV Valve Service Kit","طقم إصلاح صمام تبخير الزيت","Engine","LR133579"],
  ["spark","Spark Plug Seal","جلدة شمعة الإشعال","Engine","LR011220 LR014345"],
  ["cap","Expansion Tank Cap","غطاء قربة المياه","Cooling","LR017427 LR010965 LR000243"],
  ["thermo","Thermostat","ترموستات المحرك","Cooling","LR032135 LR107347 LR117568"],
  ["spring","Air Spring Assembly","نابض تعليق هوائي","Suspension","LR044853 LR052171"],
  ["pan","Transmission Oil Pan","حوض زيت ناقل الحركة","Engine","LR065238 LR007474"],
  ["oil","Oil Filter","فلتر زيت","Filters","LR133455 LR013148 LR001419 LR011279 LR096524 LR073669 LR174141 LR031439"],
  ["air","Air Filter","فلتر هواء المحرك","Filters","LR161843 LR129322 LR071942 LR005816 PHE500021 LR092246 LR029078 LR152100 PHE000112"],
  ["cabin","Cabin Air Filter","فلتر هواء المكيف","Filters","LR056138 LR036369 JKR500010 LR133345 LR171252 JKR500020 LR032199"],
  ["belt","Drive Belt","سير المحرك","Engine","LR064185 LR012625 LR003570 LR066153 LR184639 LR079263 LR011327 LR012663 LR143422"],
  ["brake","Brake Pad Wear Sensor","حساس تآكل فحمات الفرامل","Brakes","SEM500070 SOE000025 LR033295 SOE500030 SEM000012 LR084071 SEM000024 LR092060 LR033275 LR098988 LR045959 LR012824 LR115018 SEM500062 LR019401 SEM500050 SEM500090 LR083646 SEM500026 LR090683 LR090709 LR122455 LR072017 LR061365"],
  ["gasket","Valve Cover Gasket","جوان غطاء الصمامات","Engine","LR010789 LR010882 LR041868 LR041869"],
  ["seal","Oil Seal","مانع تسرب الزيت","Engine","LR011219 LR043721 LR011995"]
];

// Approved photos must show the Land Rover name or oval and no other brand.
// Leave the number out until its photo is reviewed. See photo-sources.tsv.
const photos = {
  "JKR500010": "https://rimmerbros.com/ItemImages/HighRes/JKR500010.JPG",
  "LR003570": "images/parts/LR003570.webp",
  "LR005816": "images/parts/LR005816.jpg",
  "LR009705": "https://cdn11.bigcommerce.com/s-fqaftp/images/stencil/1280x1280/products/23849/198695/LR009705LR_EXTRA__72157.1772624880.jpg?c=2%3Fimbypass%3Don",
  "LR012824": "images/parts/LR012824.png",
  "LR031439": "images/parts/LR031439.webp",
  "LR032135": "https://cdn11.bigcommerce.com/s-cc6n4ysez6/images/stencil/805x805/products/235845/56638/lr032135_21uh1x1e4eg7up7h__82693.1717057307.jpg",
  "LR033275": "images/parts/LR033275.webp",
  "LR033295": "images/parts/LR033295.jpg",
  "LR045959": "images/parts/LR045959.webp",
  "LR072610": "images/parts/LR072610.jpg",
  "LR073669": "https://i.ebayimg.com/images/g/lLgAAeSw9HxoThWY/s-l400.jpg",
  "PHE500021": "images/parts/PHE500021.webp",
  "SEM000012": "images/parts/SEM000012.jpg",
  "SEM000024": "https://cdn11.bigcommerce.com/s-8ghk5opo19/images/stencil/1280x1280/products/9706/11651/SEM000024LR__28844.1687377416.jpg?c=2",
  "SOE000025": "https://cdn11.bigcommerce.com/s-cc6n4ysez6/images/stencil/805x805/attribute_rule_images/31480_source_1749044404.jpg",
  "SOE500030": "https://cdn11.bigcommerce.com/s-8ghk5opo19/images/stencil/1280x1280/products/15824/15088/SOE500030LR__44203.1706622700.jpg?c=2"
};
