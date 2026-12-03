// RAW ZONE data. Edit prices, packages and photos here.
var WA="94764726963"; // WhatsApp: country code + number, no plus sign
// Hero slideshow: add image URLs, e.g. ["img/hero1.jpg","img/hero2.jpg"]
var PHOTOS=[];
// Founder portrait: image URL or path, e.g. "img/kanchuka.jpg"
var FOUNDER="";
// Portfolio: {src:"img/wedding1.jpg", cat:"wedding", t:"Title"}  cat: graduation | wedding | design | digital
var GALLERY=[];
// Packages: [name, price, highlights separated by ;]
var G=[
["Single Stories","Video add-on: LKR 1,500",[
["LUMINA","LKR 5,000","30 original photos;24 edited photos;40-minute session;Family photos included"],
["SPELLBOUND","LKR 8,000","60 original photos;40 edited photos;1-hour session;Family photos included"],
["PHOENIX RISING","LKR 14,000","100 original photos;70 edited photos;Flexible session time;Family photos included"]]],
["Couple Chapters","Video add-on: LKR 2,000",[
["SOULMATES","LKR 8,500","60 original photos;45 edited photos;1-hour session"],
["ENCHANTED","LKR 14,500","100 original photos;75 edited photos;1 hour 30 minutes;Multiple styles"],
["EVERMORE","LKR 25,000","200 original photos;130 edited photos;Flexible session time;Premium portraits"]]],
["Group Legends (price per person)","Video add-on: LKR 1,000 per person",[
["MARAUDERS (3 people)","LKR 5,000 pp","40 original photos;30 edited photos;1-hour session"],
["SPELL CASTERS (5 people)","LKR 4,500 pp","40 original photos;30 edited photos;1-hour session"],
["GRAND COUNCIL (10 people)","LKR 4,000 pp","40 original photos;30 edited photos;1-hour session"]]],
["Signature Experiences","Video add-on: LKR 2,000",[
["MYSTIQUE","LKR 10,000","100 original, 60 edited photos;University or custom location;Family photos on convocation day"],
["ARCANE LEGACY","LKR 15,000","150 original, 90 edited photos;University or custom location;Family photos on convocation day"],
["IMMORTAL CROWN","LKR 20,000","200 original, 120 edited photos;Flexible session time;Extended creative shoot"]]]];

var M=[
["Preshoot Sessions","Video add-on: LKR 5,000",[
["The Baby Session","LKR 10,000","50 originals, 30 edited;Up to 1 hour;Baby and parent portraits"],
["The Casual Session","LKR 15,000","60 originals, 40 edited;2-hour session;1 outfit"],
["The Serenity Session","LKR 25,000","3–4 hours, 2 outfits;100 edited photos;Private online gallery"],
["The Grandeur Session","LKR 45,000","Full day up to 7 hours, 4 outfits;Drone photography;16×24 framed enlargement"]]],
["Engagement & Homecoming","Video or reel add-on: LKR 15,000",[
["The Intimate Affair (Engagement)","LKR 40,000","2-hour couple shoot;Up to 4 hours event coverage;Private online gallery"],
["The Regal Celebration (Homecoming)","LKR 85,000","Full event coverage plus 2-hour shoot;Drone shots;50 thank-you cards, 16×24 frame"]]],
["One-Day Collections","Video add-on: LKR 25,000",[
["VELVET","LKR 95,000","Full-day coverage and morning shoot;Drone shots;2 framed 16×24;50 thank-you cards"],
["PEARL","LKR 125,000","Everything in Velvet;12×18 magazine album, 40 pages"],
["OPAL","LKR 150,000","1-location preshoot;12×30 magazine album, 40 pages;100 thank-you cards"],
["SAPPHIRE","LKR 175,000","Concept-art morning shoot;Preshoot at 2 locations;20×30 frames, 16×24 fine art album"]]],
["Two-Day Collections","Video add-on: LKR 25,000",[
["HERITAGE","LKR 165,000","Two-day coverage;4 framed 16×24;12×18 album, 50 pages;100 thank-you cards"],
["SOVEREIGN","LKR 185,000","Getting-ready coverage;12×30 album, 60 pages;150 thank-you cards"],
["IMPERIAL","LKR 225,000","Complimentary preshoot;Framed 20×30 and 16×24;Magazine and family albums;200 cards"],
["ROYAL CROWN","LKR 275,000","Concept-art morning shoot, 2-location preshoot;Premium frames and albums;Wooden USB, 250 cards"]]]];

var GA=[["Extra single photo (soft copy)","LKR 100"],["6×8 photo print only","LKR 400"],["6×8 framed photo","LKR 1,000"],["8×12 framed photo","LKR 2,000"],["Video content, 1 min","LKR 1,500"]];
var MA=[["Additional photographer","LKR 20,000"],["Drone / aerial coverage","LKR 18,000"],["Same-day edit highlights video","LKR 10,000"],["8×24 family album (30 pages)","LKR 2,000"],["16×24 framed enlargement","LKR 6,000"],["20×30 framed enlargement","LKR 9,500"],["Extra thank-you card","LKR 120"],["Extra album page (two sides)","LKR 1,000"],["Live thank-you cards, 100 cards","LKR 20,000"],["Live photobooth","LKR 40,000"],["360 video booth","LKR 25,000"],["2 drone butterflies","LKR 40,000"]];

var S={
graphics:["RAW GRAPHICS","Identity, Designed.",["Logo and brand identity design","Corporate branding","Advertising artwork","Print and digital designs"]],
studio:["RAW STUDIO PRO","Content That Commands Attention.",["Social media management","Digital advertising","Content creation","Promotional campaigns and brand promotion"]],
digital:["RAW DIGITAL","Built for the Web. Built to Perform.",["Business websites","Web design","Digital platforms","Creative digital solutions"]],
mart:["RAW MART","Gifts With Personality.",["Personalized gifts","Gift collections","Special occasion items","Online shopping"]]};

