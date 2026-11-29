(() => {
"use strict";
const $ = (selector, root=document) => root.querySelector(selector);
const money = value => Number(value || 0).toLocaleString();
function currencySpriteMarkup(value,sizeClass="") {
  const numeric=Number(value);
  const digits=String(Number.isFinite(numeric)?Math.max(0,Math.floor(numeric)):0);
  const glyphs=Array.from(digits).map(character=>
    '<i class="currency-sprite-glyph currency-glyph-'+character+'" aria-hidden="true"></i>'
  ).join("");
  return '<span class="currency-sprite-run '+sizeClass+'" aria-hidden="true">'+glyphs+'</span>';
}
function currencyRatioSpriteMarkup(current,maximum) {
  return '<span class="currency-sprite-readout">'+currencySpriteMarkup(current,"currency-size-fight")+
    '<i class="currency-sprite-glyph currency-glyph-slash" aria-hidden="true"></i>'+
    currencySpriteMarkup(maximum,"currency-size-fight")+'</span>';
}
function walletLevelSpriteMarkup(level) {
  if(Number(level)>=8) return '<span class="fight-wallet-max-label">MAX</span>';
  return '<span class="wallet-sprite-run" aria-hidden="true">'+
    '<i class="wallet-sprite-level"></i>'+
    '<i class="wallet-sprite-digit wallet-digit-'+Math.max(1,Math.floor(Number(level)||1))+'"></i>'+
  '</span>';
}
function makeAxeCatUnit() {
  return {
    id:3,name:"Axe Cat",level:1,deployCost:1,hp:100,attack:12,range:65,speed:7,recharge:0.1,
    assetFolder:"axe-cat",spriteSlot:"Cats/axe-cat/slot.png",statsPath:"Cats/axe-cat/stats.json",assetsPath:"Cats/axe-cat/assets.json"
  };
}
function makeGrossCatUnit() {
  return {
    id:4,name:"Gross Cat",level:1,deployCost:2,hp:130,attack:22,range:180,speed:5.2,recharge:3.2,
    assetFolder:"Gross-Cat",spriteSlot:"Cats/Gross-Cat/slot.png",statsPath:"Cats/Gross-Cat/stats.json",assetsPath:"Cats/Gross-Cat/assets.json"
  };
}
function makeCowCatUnit() {
  return {id:5,name:"Cow Cat",level:1,deployCost:2,hp:125,attack:8,range:140,speed:12,recharge:1.6,assetFolder:"Cow-Cat",spriteSlot:"Cats/Cow-Cat/slot.png",statsPath:"Cats/Cow-Cat/stats.json",assetsPath:"Cats/Cow-Cat/assets.json"};
}
function makeBirdCatUnit() {
  return {id:6,name:"Bird Cat",level:1,deployCost:3,hp:95,attack:70,range:170,speed:5,recharge:4.8,assetFolder:"Bird-Cat",spriteSlot:"Cats/Bird-Cat/slot.png",statsPath:"Cats/Bird-Cat/stats.json",assetsPath:"Cats/Bird-Cat/assets.json"};
}
function makeFishCatUnit() {
  return {id:7,name:"Fish Cat",level:1,deployCost:5,hp:700,attack:180,range:150,speed:10,recharge:13,assetFolder:"Fish-Cat",spriteSlot:"Cats/Fish-Cat/slot.png",statsPath:"Cats/Fish-Cat/stats.json",assetsPath:"Cats/Fish-Cat/assets.json"};
}
function makeLizardCatUnit() {
  return {id:8,name:"Lizard Cat",level:1,deployCost:8,hp:450,attack:180,range:350,speed:6,recharge:12,assetFolder:"Lizard-Cat",spriteSlot:"Cats/Lizard-Cat/slot.png",statsPath:"Cats/Lizard-Cat/stats.json",assetsPath:"Cats/Lizard-Cat/assets.json"};
}
function makeTitanCatUnit() {
  return {id:9,name:"Titan Cat",level:1,deployCost:13,hp:1000,attack:280,range:150,speed:8,recharge:0,assetFolder:"Titan-Cat",spriteSlot:"Cats/Titan-Cat/slot.png",statsPath:"Cats/Titan-Cat/stats.json",assetsPath:"Cats/Titan-Cat/assets.json"};
}
function makeBahamutCatUnit() {
  return {id:10,name:"Bahamut Cat",level:1,deployCost:15,hp:7792,attack:7792,range:260,speed:7,recharge:60,assetFolder:"Bahamut-Cat",spriteSlot:"Cats/Bahamut-Cat/slot.png",statsPath:"Cats/Bahamut-Cat/stats.json",assetsPath:"Cats/Bahamut-Cat/assets.json"};
}
const defaults = {
  xp:0, catFood:0, rareTickets:0, normalTickets:0,
  energy:100, maxEnergy:100, exp:0, stageClears:0, chapterClears:{"2":0,"3":0},
  baseUpgrades:{workerCatWallet:1,workerCatEfficiency:1,research:1,catBaseHealth:1},
  units:[
    {id:1,name:"Cat",level:1,deployCost:1,hp:100,attack:6,range:140,speed:5,recharge:0.1}
  ],
  equipped:[1], battleSlotLayout:"two-row", battleSlotPage:0,
  mail:0, missions:0, sound:true, music:true, soundSettingsVersion:1, menuVersion:4
};
const SAVE_KEY = "battleCatsSave_v4";
let save;
let savedSoundSettingsVersion = 0;
try {
  const old = JSON.parse(localStorage.getItem(SAVE_KEY) || "null");
  if (old) savedSoundSettingsVersion = Number(old.soundSettingsVersion || 0);
  save = old && old.menuVersion === 4 ? {...defaults, ...old} : {...defaults, units:defaults.units.map(unit => ({...unit})), equipped:[1]};
  if (!Array.isArray(save.units) || !save.units.length) save.units = defaults.units.map(unit => ({...unit}));
  if (!Array.isArray(save.equipped)) save.equipped = save.units.slice(0,1).map(unit => unit.id);
  save.equipped=save.equipped.slice(0,10);
  save.battleSlotLayout=save.battleSlotLayout==="pages"?"pages":"two-row";
  save.battleSlotPage=Math.max(0,Math.floor(Number(save.battleSlotPage)||0));
  delete save.level;
} catch {
  save = {...defaults, units:defaults.units.map(unit => ({...unit})), equipped:[1]};
}
if (savedSoundSettingsVersion < 1) {
  save.sound = true;
  save.soundSettingsVersion = 1;
}
if(Number(save.stageClears)>=3&&!save.units.some(unit=>unit.name==="Axe Cat"||Number(unit.id)===3)) {
  save.units.push(makeAxeCatUnit());
}
if(Number(save.stageClears)>=6&&!save.units.some(unit=>unit.name==="Gross Cat"||Number(unit.id)===4)) {
  save.units.push(makeGrossCatUnit());
}
if(Number(save.stageClears)>=12&&!save.units.some(unit=>unit.name==="Cow Cat"||Number(unit.id)===5)) save.units.push(makeCowCatUnit());
if(Number(save.stageClears)>=24&&!save.units.some(unit=>unit.name==="Bird Cat"||Number(unit.id)===6)) save.units.push(makeBirdCatUnit());
if(Number(save.stageClears)>=16&&!save.units.some(unit=>unit.name==="Fish Cat"||Number(unit.id)===7)) save.units.push(makeFishCatUnit());
if(Number(save.stageClears)>=20&&!save.units.some(unit=>unit.name==="Lizard Cat"||Number(unit.id)===8)) save.units.push(makeLizardCatUnit());
if(Number(save.stageClears)>=24&&!save.units.some(unit=>unit.name==="Titan Cat"||Number(unit.id)===9)) save.units.push(makeTitanCatUnit());
save.chapterClears={...defaults.chapterClears,...(save.chapterClears||{})};
save.chapterClears["2"]=Math.max(0,Math.min(46,Math.floor(Number(save.chapterClears["2"])||0)));
save.chapterClears["3"]=Math.max(0,Math.min(46,Math.floor(Number(save.chapterClears["3"])||0)));
const bahamutUnitIndex=save.units.findIndex(unit=>unit.name==="Bahamut Cat"||Number(unit.id)===10);
if(bahamutUnitIndex>=0) {
  const existingBahamut=save.units[bahamutUnitIndex];
  save.units[bahamutUnitIndex]={...makeBahamutCatUnit(),...existingBahamut,assetFolder:"Bahamut-Cat",spriteSlot:"Cats/Bahamut-Cat/slot.png",statsPath:"Cats/Bahamut-Cat/stats.json",assetsPath:"Cats/Bahamut-Cat/assets.json"};
} else if(Number(save.chapterClears["3"])>=46) {
  save.units.push(makeBahamutCatUnit());
}
const titanUnitIndex=save.units.findIndex(unit=>unit.name==="Titan Cat"||Number(unit.id)===9);
if(titanUnitIndex>=0) {
  const existingTitan=save.units[titanUnitIndex];
  save.units[titanUnitIndex]={...makeTitanCatUnit(),...existingTitan,assetFolder:"Titan-Cat",spriteSlot:"Cats/Titan-Cat/slot.png",statsPath:"Cats/Titan-Cat/stats.json",assetsPath:"Cats/Titan-Cat/assets.json"};
} else if(Number(save.stageClears)>=24||Number(save.chapterClears["2"])>0||Number(save.chapterClears["3"])>0) {
  save.units.push(makeTitanCatUnit());
}
const currentCatMaxLevel=()=>Number(save.chapterClears["2"]||0)>=46?20:10;
const XP_RESET_VERSION = "20261106-02";
if(save.xpResetVersion!==XP_RESET_VERSION) {
  save.xp=1000;
  save.xpResetVersion=XP_RESET_VERSION;
}
save.xp=Math.max(0,Math.floor(Number(save.xp)||0));
save.baseUpgrades={...defaults.baseUpgrades,...(save.baseUpgrades||{})};
for(const key of Object.keys(defaults.baseUpgrades)) {
  save.baseUpgrades[key]=Math.max(1,Math.min(20,Math.floor(Number(save.baseUpgrades[key])||1)));
}
save.units.forEach(unit=>{
  unit.level=Math.max(1,Math.min(currentCatMaxLevel(),Math.floor(Number(unit.level)||1)));
  delete unit.upgradeCost;
});
try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {}
let scene = "loading";
let currentRegion = "empire";
let currentChapter = 1;
let selectedLevelIndex = 0;
let adminPanelOpen = false;
let adminCodeKeyBuffer = [];
const ADMIN_ACCESS_CODE = "abraham20192014";
const ADMIN_ENEMY_ASSET_REQUESTS = new Map();
let selectedUpgradeKey = "";
let upgradeCarouselFrame = 0;
const upgradeBioCache = new Map();
const upgradeBioRequests = new Map();
let battleState = null;
let battleTimer = null;
let battleAssetsPromise = null;
let battleLevelConfig = null;
let battleLevelConfigPromise = null;
let battleLevelName = "Korea";
const BATTLE_ASSET_VERSION = "20261129-02";
const BATTLE_ENEMY_SPRITE_CACHE = new Map();
const BATTLE_SPRITE_PRELOAD_CACHE = new Map();
const BATTLE_ATTACK_FRAME_RATE = 8;
const BATTLE_ASSETS = {
  cat: {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:6,attackDuration:0,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/cat/slot.png"},
  doge: {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:6,attackDuration:0,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"enemys/doge/slot.png"},
  "axe-cat": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:6,attackDuration:0,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/axe-cat/slot.png"},
  "cow-cat": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:7.3,attackDuration:0.55,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/Cow-Cat/slot.png"},
  "bird-cat": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:2.85,attackDuration:1.75,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/Bird-Cat/slot.png"},
  "fish-cat": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:5.66,attackDuration:1.77,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/Fish-Cat/slot.png"},
  "lizard-cat": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:2.33,attackDuration:4.3,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/Lizard-Cat/slot.png"},
  "titan-cat": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:6,attackDuration:0,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/Titan-Cat/slot.png"},
  "bahamut-cat": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:10,maxFrameRate:10,attackDuration:0,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/Bahamut-Cat/slot.png"},
  "teacher-bun-bun": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:15,attackDuration:1.03,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"enemys/teacher-bun-bun/slot.png"},
  "dark-emperor-nyandam": {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:1.73,attackDuration:3.47,damagedFrames:[],knockbackFrames:[],damaged:"",idle:""},
  pigge: {moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:6,attackDuration:1,damagedFrames:[],knockbackFrames:[],damaged:"",idle:""},
};
const BATTLE_UNIT_STATS = {
  cat: {health:70,damage:6,price:1,speed:5,spriteChangeSpeed:6,walkSpriteChangeSpeed:2.5,range:55,recharge:0.1,attackCooldown:1.15,AreaAttack:false,AttackTrait:"",AttackBoost:"",knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5},
  "axe-cat": {health:100,damage:12,price:1,speed:7,spriteChangeSpeed:6,walkSpriteChangeSpeed:2.5,range:65,recharge:0.1,attackCooldown:1.4,AreaAttack:false,AttackTrait:"Red",AttackBoost:"Strong",knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5},
  "tank-cat": {health:300,damage:8,price:1,speed:3,spriteChangeSpeed:5,walkSpriteChangeSpeed:2.5,range:25,recharge:0.1,attackCooldown:1.8,AreaAttack:false,AttackTrait:"",AttackBoost:"",knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5},
  "gross-cat": {health:130,damage:22,price:2,speed:5.2,spriteChangeSpeed:10,walkSpriteChangeSpeed:4.2,range:180,recharge:3.2,attackCooldown:2.3,AreaAttack:false,AttackTrait:"",AttackBoost:"",knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5},
  "cow-cat": {health:125,damage:8,price:2,speed:12,spriteChangeSpeed:9,walkSpriteChangeSpeed:5.2,range:140,recharge:1.6,attackCooldown:0.55,AreaAttack:false,AttackTrait:"",AttackBoost:"",knockbackCount:5,knockbackThresholdPercent:25,knockbackDuration:0.58,knockbackDistance:5},
  "bird-cat": {health:95,damage:70,price:3,speed:5,spriteChangeSpeed:6,walkSpriteChangeSpeed:3,range:170,recharge:4.8,attackCooldown:1.75,AreaAttack:1,AttackTrait:"",AttackBoost:"",knockbackCount:4,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5},
  "fish-cat": {health:700,damage:180,price:5,speed:10,spriteChangeSpeed:7,walkSpriteChangeSpeed:4,range:150,recharge:13,attackCooldown:1.77,AreaAttack:1,AttackTrait:"Red",AttackBoost:"Strong",knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5},
  "lizard-cat": {health:450,damage:180,price:8,speed:6,spriteChangeSpeed:6,walkSpriteChangeSpeed:2.5,range:350,recharge:12,attackCooldown:5,AreaAttack:1,AttackTrait:"",AttackBoost:"",knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5},
  "titan-cat": {health:1000,damage:280,price:13,speed:8,spriteChangeSpeed:6,walkSpriteChangeSpeed:2.5,range:150,recharge:0,attackCooldown:2.23,AreaAttack:1,AttackTrait:"",AttackBoost:"",knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5},
  "bahamut-cat": {health:7792.21,damage:7792.21,price:15,speed:7,spriteChangeSpeed:6,walkSpriteChangeSpeed:2.5,range:260,recharge:60,attackCooldown:5.5,AreaAttack:1,AttackTrait:"",AttackBoost:"",knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.7,knockbackDistance:5},
  "teacher-bun-bun": {health:99999,damage:2250,speed:23,spriteChangeSpeed:8,walkSpriteChangeSpeed:5,range:200,yOffset:-22,killReward:8000,knockbackCount:10,knockbackThresholdPercent:25,knockbackDuration:0.52,knockbackDistance:5,attackCooldown:1.03,AreaAttack:1,traits:["Floating"]},
  "dark-emperor-nyandam": {health:99999,damage:1800,gameScale:1,speed:2,spriteChangeSpeed:4,walkSpriteChangeSpeed:1.5,range:500,killReward:1000,knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.9,knockbackDistance:2.5,attackCooldown:15.43,attackWindup:3.47,AreaAttack:1,traits:["Red"]},
  doge: {health:80,damage:3,speed:2.8,spriteChangeSpeed:5,range:85,killReward:25,knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.7,AreaAttack:false},
  snache: {health:85,damage:8,speed:4.3,spriteChangeSpeed:7,range:100,killReward:30,knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.5,AreaAttack:false},
  "those-guys": {health:160,damage:8,speed:5,spriteChangeSpeed:8,range:105,killReward:75,knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.3,AreaAttack:false},
  hippoe: {health:800,damage:35,speed:3.7,spriteChangeSpeed:4,range:145,killReward:400,knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:2.8,AreaAttack:1},
  pigge: {health:1000,damage:40,speed:4.6,spriteChangeSpeed:4.5,range:140,killReward:400,knockbackCount:2,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:3,AreaAttack:1,traits:["Red"]},
  "jackie-peng": {health:1000,damage:30,speed:9,spriteChangeSpeed:9,range:145,killReward:450,knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.2,AreaAttack:false},
  gory: {health:650,damage:24,speed:8,spriteChangeSpeed:7,range:150,killReward:180,knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.1,AreaAttack:1,traits:[]},
  "sir-seal": {health:1150,damage:30,speed:5.5,spriteChangeSpeed:5.5,range:170,killReward:220,knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.3,AreaAttack:1,traits:["Red"]},
  "baa-baa": {health:400,damage:20,speed:5.5,spriteChangeSpeed:7,walkSpriteChangeSpeed:3.8,range:110,killReward:40,knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.77,AreaAttack:0,traits:[]},
  croco: {health:35,damage:6,speed:14,spriteChangeSpeed:10,walkSpriteChangeSpeed:6,range:110,killReward:20,knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:0.9,AreaAttack:0,traits:[]},
  "le-boin": {health:2400,damage:100,speed:2.8,spriteChangeSpeed:4,walkSpriteChangeSpeed:2,range:160,killReward:1000,knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.72,knockbackDistance:4.5,attackCooldown:6.23,AreaAttack:1,traits:[]},
  "b-b-bunny": {health:400,damage:12,speed:12,spriteChangeSpeed:8,walkSpriteChangeSpeed:6,range:110,killReward:45,knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.37,AreaAttack:0,traits:["Red"]},
  "kang-roo": {health:2800,damage:63,speed:11,spriteChangeSpeed:8,walkSpriteChangeSpeed:6,range:160,killReward:180,knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:1.5,AreaAttack:0,traits:[]},
  "squire-rel": {health:70,damage:8,speed:13,spriteChangeSpeed:10,walkSpriteChangeSpeed:8,range:110,killReward:15,knockbackCount:3,knockbackThresholdPercent:25,knockbackDuration:0.48,knockbackDistance:5,attackCooldown:0.7,AreaAttack:0,traits:[]},
  mooth: {health:3500,damage:88,speed:10,spriteChangeSpeed:7,walkSpriteChangeSpeed:5,range:340,killReward:250,knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.72,knockbackDistance:4.5,attackCooldown:3.4,AreaAttack:1,traits:["Floating"]},
  "one-horn": {health:9000,damage:125,speed:3,spriteChangeSpeed:7,walkSpriteChangeSpeed:3,range:40,killReward:500,knockbackCount:1,knockbackThresholdPercent:25,knockbackDuration:0.64,knockbackDistance:4.5,attackCooldown:0.9,AreaAttack:1,traits:["Red"]},
  "teacher-bear": {health:2400,damage:250,speed:4,spriteChangeSpeed:6,walkSpriteChangeSpeed:3,range:350,killReward:400,knockbackCount:10,knockbackThresholdPercent:25,knockbackDuration:0.52,knockbackDistance:3.5,attackCooldown:4,AreaAttack:1,traits:[]},
  "the-face": {health:99999,damage:500,speed:1,spriteChangeSpeed:5,walkSpriteChangeSpeed:1,range:340,killReward:1000,knockbackCount:2,knockbackThresholdPercent:25,knockbackDuration:0.85,knockbackDistance:5,attackCooldown:10,AreaAttack:1,traits:["Floating"]}
};
const BATTLE_UNIT_STATS_BY_ID = new Map();
function battleUnitKey(unitOrName) {
  const value = typeof unitOrName === "string" ? unitOrName :
    (unitOrName && (unitOrName.enemyType || unitOrName.statsKey || unitOrName.assetFolder || unitOrName.spriteFolder || unitOrName.name || unitOrName.kind)) || "cat";
  const key=String(value).toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  return key==="bun-bun"||key==="bunbun"||key==="teacher-bunbun" ? "teacher-bun-bun" : key;
}
function battleEnemyFolder(enemyType) {
  const key=battleUnitKey(enemyType);
  if(key==="gory") return "Gory";
  if(key==="sir-seal") return "Sir-Seal";
  if(key==="baa-baa") return "Baa-Baa";
  if(key==="croco") return "Croco";
  if(key==="le-boin") return "Le-Boin";
  if(key==="b-b-bunny") return "B.B.Bunny";
  if(key==="kang-roo") return "Kang Roo";
  if(key==="squire-rel") return "Squire Rel";
  if(key==="mooth") return "Mooth";
  if(key==="one-horn") return "One Horn";
  if(key==="teacher-bear") return "Teacher Bear";
  if(key==="the-face") return "The Face";
  if(key==="dark-emperor-nyandam") return "dark emperor nyandam";
  if(key==="teacher-bun-bun") return "teacher-bun-bun";
  return key;
}
function battleUnitStats(unitOrKey) {
  const isObject = unitOrKey && typeof unitOrKey === "object";
  const unit = isObject ? unitOrKey : {};
  const key = isObject && unit.kind === "doge" ? battleUnitKey(unit.enemyType || "doge") : battleUnitKey(unitOrKey);
  const statsId = isObject ? (unit.id!==undefined && unit.id!==null ? unit.id : unit.unitId) : null;
  const config = (statsId!==undefined && statsId!==null
    ? BATTLE_UNIT_STATS_BY_ID.get(String(statsId))
    : null) || BATTLE_UNIT_STATS[key] || {};
  const positive = (value,fallback,min=0.1) => {
    const number = Number(value);
    return Number.isFinite(number) && number >= min ? number : fallback;
  };
  const unitLevel = isObject ? Math.max(1,Math.floor(Number(unit.level)||1)) : 1;
  const isCatUnit=isObject ? (unit.kind!=="doge"||unit.isCatUnit===true) : ["cat","tank-cat","axe-cat","gross-cat","cow-cat","bird-cat","fish-cat","lizard-cat","titan-cat","bahamut-cat"].includes(key);
  const levelMultiplier = 1 + Math.max(0,unitLevel-1)*0.15;
  const chapterEnemyMultiplier=!isCatUnit&&currentChapter===2?1.5:!isCatUnit&&currentChapter===3?4:1;
  const configuredGameScale=Number(config.gameScale);
  const gameScale=isCatUnit?1:(Number.isFinite(configuredGameScale)&&configuredGameScale>0?configuredGameScale:1);
  const rawHealth=positive(config.health,positive(unit.hp,100))*levelMultiplier*chapterEnemyMultiplier*gameScale;
  const rawDamage=positive(config.damage,positive(unit.attack,positive(unit.attackPower,8)))*levelMultiplier*chapterEnemyMultiplier*gameScale;
  const health=chapterEnemyMultiplier>1?Math.floor(rawHealth):Math.round(rawHealth);
  const damage=chapterEnemyMultiplier>1?Math.floor(rawDamage):Math.round(rawDamage);
  const chapterCatCostMultiplier=isCatUnit&&currentChapter===2?1.5:isCatUnit&&currentChapter===3?2:1;
  const thresholdPercent = Math.max(1,Math.min(99,positive(config.knockbackThresholdPercent,positive(unit.knockbackThresholdPercent,25))));
  const knockbackCount = Math.max(0,Math.min(10,Math.floor(Number.isFinite(Number(config.knockbackCount))?Number(config.knockbackCount):3)));
  const rawAreaAttack=config.AreaAttack??config.areaAttack??unit.AreaAttack??unit.areaAttack??0;
  const areaAttack=rawAreaAttack===true?1:rawAreaAttack===false?0:Math.max(0,Math.min(2,Math.floor(Number(rawAreaAttack)||0)));
  const validTraits=["Red","Alien","Dark","Angelic","Metal","Floating"];
  const validBoosts=["Strong","Massive Damage"];
  const AttackTrait=validTraits.includes(config.AttackTrait)?config.AttackTrait:"";
  const AttackBoost=validBoosts.includes(config.AttackBoost)?config.AttackBoost:"";
  const traits=Array.isArray(config.traits)?config.traits.filter(trait=>validTraits.includes(trait)):[];
  return {
    level:unitLevel,
    levelMultiplier,
    health,
    damage,
    price:Math.ceil(positive(config.price,positive(unit.deployCost,50))*chapterCatCostMultiplier),
    speed:positive(config.speed,positive(unit.speed,key==="doge"?2.8:10)),
    spriteChangeSpeed:positive(config.spriteChangeSpeed,positive(unit.spriteChangeSpeed,key==="doge"?5:6)),
    walkSpriteChangeSpeed:positive(config.walkSpriteChangeSpeed,positive(unit.walkSpriteChangeSpeed,2.5)),
    range:positive(config.range,positive(unit.range,55)),
    yOffset:Number.isFinite(Number(config.yOffset))?Number(config.yOffset):0,
    recharge:isCatUnit?0:Math.max(0.1,positive(config.recharge,positive(unit.recharge,2.5))-
      (isObject&&unit.kind!=="doge"?Math.max(0,baseUpgradeLevel("research")-1)*0.2:0)),
    attackCooldown:positive(config.attackCooldown,positive(unit.attackCooldown,key==="doge"?1.55:1.15)),
    attackWindup:Math.max(0,Number.isFinite(Number(config.attackWindup))?Number(config.attackWindup):0),
    areaAttack,
    AttackTrait,
    AttackBoost,
    traits,
    knockbackThresholdPercent:thresholdPercent,
    knockbackCount,
    knockbackDuration:positive(config.knockbackDuration,0.64,0.2),
    knockbackDistance:positive(config.knockbackDistance,4.5),
    killReward:positive(config.killReward,positive(unit.killReward,25))
  };
}

function applyBattleStatsToEntity(entity,unitOrKey) {
  const stats = battleUnitStats(unitOrKey || entity);
  const oldMax = Math.max(1,Number(entity.maxHp)||stats.health);
  const wasFull = Number(entity.hp) >= oldMax - 0.001;
  entity.level = stats.level;
  entity.maxHp = stats.health;
  entity.hp = wasFull ? stats.health : Math.min(stats.health,Math.max(0,Number(entity.hp)||0));
  entity.attackPower = stats.damage;
  entity.areaAttack = Number(stats.areaAttack)||0;
  entity.AttackTrait = stats.AttackTrait;
  entity.AttackBoost = stats.AttackBoost;
  entity.traits = stats.traits;
  const walkSpeedModifier = entity.kind==="cat" ? Math.max(-2,Math.min(2,Number(entity.walkSpeedModifier)||0)) : 0;
  entity.statsSnapshot = {...stats};
  entity.baseSpeed = stats.speed;
  entity.walkSpeedModifier = walkSpeedModifier;
  entity.speed = Math.max(1,stats.speed+walkSpeedModifier);
  entity.spriteChangeSpeed = stats.spriteChangeSpeed;
  entity.walkSpriteChangeSpeed = stats.walkSpriteChangeSpeed;
  entity.range = stats.range;
  entity.attackCooldown = stats.attackCooldown;
  entity.attackWindup = stats.attackWindup;
  entity.recharge = stats.recharge;
  entity.knockbackThresholdPercent = stats.knockbackThresholdPercent;
  entity.knockbackLimit = stats.knockbackCount;
  entity.knockbackCount = Math.max(0,Number(entity.knockbackCount)||0);
  entity.knockbackDurationSetting = stats.knockbackDuration;
  entity.knockbackDistanceSetting = stats.knockbackDistance;
  if (wasFull || !Number.isFinite(Number(entity.nextKnockbackHp))) {
    entity.nextKnockbackHp = entity.kind==="cat"
      ? stats.health*(stats.knockbackCount>0?stats.knockbackCount/(stats.knockbackCount+1):0)
      : stats.health*(1-stats.knockbackThresholdPercent/100);
  }
  if (entity.kind === "doge") entity.killReward = stats.killReward;
  return stats;
}
function battleStatsForEntity(entity) {
  return entity && entity.statsSnapshot && typeof entity.statsSnapshot==="object"
    ? {...entity.statsSnapshot}
    : battleUnitStats(entity || "cat");
}
function battleDamageAgainstTarget(attacker,target,baseDamage) {
  const attackStats=battleStatsForEntity(attacker);
  const targetStats=battleStatsForEntity(target);
  let damage=Math.max(0,Number(baseDamage)||0);
  const trait=String(attackStats.AttackTrait||"");
  const boost=String(attackStats.AttackBoost||"");
  if(trait&&boost&&Array.isArray(targetStats.traits)&&targetStats.traits.includes(trait)) {
    const multiplier=boost==="Strong"?1.5:(boost==="Massive Damage"?3:1);
    damage*=multiplier;
  }
  const defenderTrait=String(targetStats.AttackTrait||"");
  const incomingTraits=Array.isArray(attackStats.traits)?attackStats.traits:[];
  const defenderIsStrong=targetStats.AttackBoost==="Strong"&&defenderTrait.length>0;
  if(defenderIsStrong&&incomingTraits.includes(defenderTrait)) damage*=0.5;
  return Math.max(0,Math.round(damage));
}

const EMPIRE_CHAPTER_ONE = [
  {
    "name": "Korea",
    "x": 78,
    "y": 29
  },
  {
    "name": "Mongolia",
    "x": 72,
    "y": 23
  },
  {
    "name": "China",
    "x": 75,
    "y": 34
  },
  {
    "name": "Thailand",
    "x": 72,
    "y": 45
  },
  {
    "name": "Cambodia",
    "x": 75,
    "y": 48
  },
  {
    "name": "Philippines",
    "x": 83,
    "y": 49
  },
  {
    "name": "Japan",
    "x": 86,
    "y": 32
  },
  {
    "name": "Australia",
    "x": 81,
    "y": 76
  },
  {
    "name": "Singapore",
    "x": 76,
    "y": 55
  },
  {
    "name": "The Great Abyss",
    "x": 68,
    "y": 62
  },
  {
    "name": "India",
    "x": 63,
    "y": 42
  },
  {
    "name": "Nepal",
    "x": 66,
    "y": 37
  },
  {
    "name": "Dubai",
    "x": 56,
    "y": 48
  },
  {
    "name": "Saudi Arabia",
    "x": 55,
    "y": 53
  },
  {
    "name": "Kenya",
    "x": 52,
    "y": 66
  },
  {
    "name": "Madagascar",
    "x": 58,
    "y": 78
  },
  {
    "name": "South Africa",
    "x": 52,
    "y": 87
  },
  {
    "name": "Ghana",
    "x": 46,
    "y": 64
  },
  {
    "name": "Sahara",
    "x": 46,
    "y": 53
  },
  {
    "name": "Egypt",
    "x": 49,
    "y": 48
  },
  {
    "name": "Turkey",
    "x": 52,
    "y": 42
  },
  {
    "name": "Russia",
    "x": 64,
    "y": 20
  },
  {
    "name": "Greece",
    "x": 50,
    "y": 46
  },
  {
    "name": "Italy",
    "x": 47,
    "y": 42
  },
  {
    "name": "Monaco",
    "x": 43,
    "y": 46
  },
  {
    "name": "Spain",
    "x": 39,
    "y": 49
  },
  {
    "name": "France",
    "x": 43,
    "y": 40
  },
  {
    "name": "Germany",
    "x": 47,
    "y": 37
  },
  {
    "name": "Denmark",
    "x": 48,
    "y": 32
  },
  {
    "name": "Norway",
    "x": 44,
    "y": 25
  },
  {
    "name": "United Kingdom",
    "x": 40,
    "y": 35
  },
  {
    "name": "Greenland",
    "x": 28,
    "y": 15
  },
  {
    "name": "Canada",
    "x": 24,
    "y": 28
  },
  {
    "name": "New York",
    "x": 30,
    "y": 39
  },
  {
    "name": "Bermuda",
    "x": 37,
    "y": 44
  },
  {
    "name": "Jamaica",
    "x": 30,
    "y": 53
  },
  {
    "name": "Colombia",
    "x": 32,
    "y": 62
  },
  {
    "name": "Brazil",
    "x": 38,
    "y": 69
  },
  {
    "name": "Argentina",
    "x": 36,
    "y": 82
  },
  {
    "name": "Machu Picchu",
    "x": 28,
    "y": 71
  },
  {
    "name": "Easter Island",
    "x": 17,
    "y": 79
  },
  {
    "name": "Mexico",
    "x": 26,
    "y": 51
  },
  {
    "name": "NASA",
    "x": 34,
    "y": 42
  },
  {
    "name": "Las Vegas",
    "x": 27,
    "y": 39
  },
  {
    "name": "Hollywood",
    "x": 23,
    "y": 44
  },
  {
    "name": "Alaska",
    "x": 20,
    "y": 24
  },
  {
    "name": "Floating Continent",
    "x": 16,
    "y": 55
  },
  {
    "name": "Moon",
    "x": 92,
    "y": 11
  }
];
let toastTimer = 0;
let titleIntroPending = true;
let titleFadeFromBlack = false;
let introFadeFromBlack = false;
let introExitTimer = null;
let baseFadeFromBlack = false;
let chapterLeavingDestination = "";
let navigationTimer = null;
const stage = $(".stage");
const persist = () => {
  try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {}
};
const equippedCatCount=()=>save.equipped.filter(id=>id!==null&&id!==undefined&&id!=="").length;
const BASE_UPGRADE_MAX_LEVEL = 20;
const BASE_UPGRADE_COSTS = [400,700,1100,1600,2200,2900,3700,4600,5600,8000,10500,13500,17000,21000,25500,30500,36000,42000,48500];
const CAT_UPGRADE_COSTS = {
  cat:[400,700,1100,1600,2200,2900,3700,4600,5600],
  "tank-cat":[400,700,1100,1600,2200,2900,3700,4600,5600],
  "axe-cat":[900,1800,3000,4500,6300,8400,10800,13500,16500],
  "gross-cat":[1300,2200,3400,4900,6700,8800,11200,13900,16900],
  "cow-cat":[800,1300,2000,2900,4000,5300,6800,8500,10400],
  "bird-cat":[1100,1900,3000,4400,6100,8100,10400,13000,15900],
  "fish-cat":[1200,2000,3200,4700,6500,8600,11000,13700,16800],
  "bahamut-cat":[8600,10300,12300,14300,16300,18300,20300,22300,24300,26300,28300,30300,32300,34300,36300,38300,40300,42300,44300]
};
function baseUpgradeLevel(key) {
  return Math.max(1,Math.min(BASE_UPGRADE_MAX_LEVEL,Math.floor(Number(save.baseUpgrades&&save.baseUpgrades[key])||1)));
}
function baseUpgradeCost(level) {
  const index=Math.max(1,Math.floor(Number(level)||1))-1;
  return BASE_UPGRADE_COSTS[index]||Math.round(BASE_UPGRADE_COSTS[BASE_UPGRADE_COSTS.length-1]*Math.pow(1.25,index-BASE_UPGRADE_COSTS.length+1));
}
function catUpgradeCost(unit) {
  const level=Math.max(1,Math.floor(Number(unit&&unit.level)||1));
  const key=String(unit&&(unit.assetFolder||unit.spriteFolder||unit.name)||"cat").toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
  const costs=CAT_UPGRADE_COSTS[key]||CAT_UPGRADE_COSTS.cat;
  return costs[level-1]||Math.round(costs[costs.length-1]*Math.pow(1.5,level-costs.length));
}
const totalCatLevels = () => save.units.reduce((total,unit) =>
  total + Math.max(1,Math.floor(Number(unit.level)||1)),0) +
  Object.values(save.baseUpgrades||{}).reduce((total,level)=>total+Math.max(0,Math.floor(Number(level)||1)-1),0);
const AUDIO_VERSION = "20261106-04";
const SOUND_FILES = {
  upgrade: "sounds/upgrade.mp3",
  button: "sounds/button-click.mp3",
  select: "sounds/menu-select.mp3",
  back: "sounds/back-cancel.mp3",
  blocked: "sounds/blocked-action.mp3",
  door: "sounds/cat-base-door.mp3",
  enterBattle: "sounds/enter-battle.mp3",
  stageSelect: "sounds/enter-battle.mp3",
  victory: "sounds/victory.mp3",
  defeat: "sounds/defeat.mp3",
  reward: "sounds/reward.mp3",
  loginReward: "sounds/login-reward.mp3",
  capsule: "sounds/capsule-draw.mp3",
  attack1: "sounds/attack1.mp3",
  attack2: "sounds/attack2.mp3",
  baseAttack: "sounds/baseattack.mp3",
  deadUnit: "sounds/deadunit.mp3",
  deploy: "sounds/deploy.mp3",
  endOfRecharge: "sounds/endofrecharge.mp3"
};
const MUSIC_FILES = {
  intro: "sounds/intro-theme.mp3",
  title: "sounds/title-theme.mp3",
  menu: "sounds/menu-theme.mp3",
  battle: "sounds/battle-theme.mp3"
};
const activeSfxPlayers = new Set();
const preloadedAudioPlayers = new Map();
let battleStartPlayer = null;
let audioUnlocked = false;
let musicPlayer = null;
let currentMusicKey = "";

const GITHUB_ASSET_BASE_URL = "https://raw.githubusercontent.com/Lcrazyness/BattleCats/main/";
let githubAssetBase = document.querySelector("base");
if (!githubAssetBase) {
  githubAssetBase = document.createElement("base");
  document.head.prepend(githubAssetBase);
}
githubAssetBase.href = GITHUB_ASSET_BASE_URL;
const APP_BASE_URL = new URL(GITHUB_ASSET_BASE_URL);
const AUDIO_BASE_URL = new URL("https://lcrazyness.github.io/BattleCats/");

const LOADING_IMAGE_ASSETS = [
  {path:"Levels/Korea/background.png?v=20261029-34",bytes:188403},
  {path:"Levels/Korea/enemybase.png?v=20261031-19",bytes:7294},
  {path:"sprites/battle/catbase.png?v=20261031-03",bytes:109977},
  {path:"sprites/battle/Deathsoul1.png?v=20261031-03",bytes:11785},
  {path:"sprites/battle/Deathsoul2.png?v=20261031-03",bytes:38607},
  {path:"sprites/battle/Deathsoul3.png?v=20261031-03",bytes:38428},
  {path:"sprites/battle/Deathsoul4.png?v=20261031-03",bytes:38057},
  {path:"sprites/battle/walletdown.png?v=20261031-03",bytes:46733},
  {path:"sprites/battle/walletup.png?v=20261031-03",bytes:76922},
  {path:"Cats/cat/moving/frame-001.png?v=20261029-31",bytes:7000},
  {path:"Cats/cat/moving/frame-002.png?v=20261029-31",bytes:7000},
  {path:"Cats/cat/attack/frame-001attack.png?v=20261029-31",bytes:16072},
  {path:"Cats/cat/attack/frame-002attack.png?v=20261029-31",bytes:16117},
  {path:"Cats/cat/attack/frame-003attack.png?v=20261029-31",bytes:13263},
  {path:"Cats/cat/attack/frame-004attack.png?v=20261029-31",bytes:13433},
  {path:"Cats/cat/damaged/frame-001damaged.png?v=20261029-31",bytes:17381},
  {path:"Cats/cat/slot.png?v=20261029-31",bytes:9000},
  {path:"Cats/axe-cat/moving/frame-001.png?v=20261101-08",bytes:2720},
  {path:"Cats/axe-cat/moving/frame-002.png?v=20261101-08",bytes:2716},
  {path:"Cats/axe-cat/moving/frame-003.png?v=20261101-08",bytes:2749},
  {path:"Cats/axe-cat/attack/frame-001attack.png?v=20261101-08",bytes:2902},
  {path:"Cats/axe-cat/attack/frame-002attack.png?v=20261101-08",bytes:2822},
  {path:"Cats/axe-cat/attack/frame-003attack.png?v=20261101-08",bytes:4336},
  {path:"Cats/axe-cat/attack/frame-004attack.png?v=20261101-08",bytes:2721},
  {path:"Cats/axe-cat/damaged/frame-001damaged.png?v=20261101-08",bytes:2852},
  {path:"sprites/ui/numbers/currency-atlas.png?v=20261101-08",bytes:4603},
  {path:"sprites/ui/numbers/wallet-atlas.png?v=20261101-08",bytes:2133},

  {path:"Cats/tank-cat/moving/frame-001.png?v=20261030-04",bytes:2552},
  {path:"Cats/tank-cat/moving/frame-002.png?v=20261030-04",bytes:2595},
  {path:"Cats/tank-cat/moving/frame-003.png?v=20261030-04",bytes:2610},
  {path:"Cats/tank-cat/attack/frame-001attack.png?v=20261030-04",bytes:2859},
  {path:"Cats/tank-cat/attack/frame-002attack.png?v=20261030-04",bytes:3129},
  {path:"Cats/tank-cat/attack/frame-003attack.png?v=20261030-04",bytes:3897},
  {path:"Cats/tank-cat/attack/frame-004attack.png?v=20261030-04",bytes:2842},
  {path:"Cats/tank-cat/damaged/frame-001damaged.png?v=20261030-04",bytes:2908},
  {path:"Cats/tank-cat/slot.png?v=20261031-07",bytes:12025},
  {path:"enemys/doge/moving/frame-001.png?v=20261029-31",bytes:9000},
  {path:"enemys/doge/attack/frame-001.png?v=20261029-31",bytes:9000},
  {path:"enemys/doge/attack/frame-002.png?v=20261029-31",bytes:9000},
  {path:"enemys/doge/attack/frame-003.png?v=20261029-31",bytes:9000},
  {path:"enemys/doge/attack/frame-004.png?v=20261029-31",bytes:9000},
  {path:"enemys/doge/damaged/frame-001.png?v=20261029-31",bytes:9000},
  {path:"enemys/doge/slot.png?v=20261029-31",bytes:9000},
  {path:"enemys/pigge/idle.png?v=20261104-05",bytes:25927},
  {path:"enemys/pigge/moving/frame-001.png?v=20261104-05",bytes:25221},
  {path:"enemys/pigge/moving/frame-002.png?v=20261104-05",bytes:25037},
  {path:"enemys/pigge/moving/frame-003.png?v=20261104-05",bytes:24506},
  {path:"enemys/pigge/moving/frame-004.png?v=20261104-05",bytes:24251},
  {path:"enemys/pigge/attack/frame-001.png?v=20261104-05",bytes:26787},
  {path:"enemys/pigge/attack/frame-002.png?v=20261104-05",bytes:43901},
  {path:"enemys/pigge/attack/frame-003.png?v=20261104-05",bytes:31014},
  {path:"enemys/pigge/attack/frame-004.png?v=20261104-05",bytes:30506},
  {path:"enemys/pigge/attack/frame-005.png?v=20261104-05",bytes:30404},
  {path:"enemys/pigge/attack/frame-006.png?v=20261104-05",bytes:23979},
  {path:"enemys/pigge/damaged/image-removebg-preview (12).png?v=20261104-05",bytes:25927},
  {path:"enemys/snache/idle.png?v=20261104-07",bytes:1183},
  {path:"enemys/snache/slot.png?v=20261104-07",bytes:1183},
  {path:"enemys/snache/moving/frame-001.png?v=20261104-07",bytes:1183},
  {path:"enemys/snache/moving/frame-002.png?v=20261104-07",bytes:1180},
  {path:"enemys/snache/moving/frame-003.png?v=20261104-07",bytes:1179},
  {path:"enemys/snache/moving/frame-004.png?v=20261104-07",bytes:1185},
  {path:"enemys/snache/attack/frame-001.png?v=20261104-07",bytes:1193},
  {path:"enemys/snache/attack/frame-002.png?v=20261104-07",bytes:1257},
  {path:"enemys/snache/attack/frame-003.png?v=20261104-07",bytes:892},
  {path:"enemys/snache/damaged/frame-001.png?v=20261104-07",bytes:990},
  {path:"enemys/those-guys/idle.png?v=20261104-08",bytes:1043},
  {path:"enemys/those-guys/slot.png?v=20261104-08",bytes:1043},
  {path:"enemys/those-guys/moving/frame-001.png?v=20261104-08",bytes:1115},
  {path:"enemys/those-guys/moving/frame-002.png?v=20261104-08",bytes:1081},
  {path:"enemys/those-guys/moving/frame-003.png?v=20261104-08",bytes:1069},
  {path:"enemys/those-guys/moving/frame-004.png?v=20261104-08",bytes:1079},
  {path:"enemys/those-guys/moving/frame-005.png?v=20261104-08",bytes:1075},
  {path:"enemys/those-guys/attack/frame-001.png?v=20261104-08",bytes:1099},
  {path:"enemys/those-guys/attack/frame-002.png?v=20261104-08",bytes:1041},
  {path:"enemys/those-guys/attack/frame-003.png?v=20261104-08",bytes:1020},
  {path:"enemys/those-guys/attack/frame-004.png?v=20261104-08",bytes:1011},
  {path:"enemys/those-guys/attack/frame-005.png?v=20261104-08",bytes:1119},
  {path:"enemys/those-guys/attack/frame-006.png?v=20261104-08",bytes:1178},
  {path:"enemys/those-guys/attack/frame-007.png?v=20261104-08",bytes:1166},
  {path:"enemys/those-guys/attack/frame-008.png?v=20261104-08",bytes:1026},
  {path:"enemys/those-guys/damaged/frame-001.png?v=20261104-08",bytes:1326},
  {path:"enemys/hippoe/idle.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/slot.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/moving/frame-001.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/moving/frame-002.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/moving/frame-003.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/attack/frame-001.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/attack/frame-002.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/attack/frame-003.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/attack/frame-004.png?v=20261104-09",bytes:26876},
  {path:"enemys/hippoe/damaged/frame-001.png?v=20261104-09",bytes:26876},
  {path:"enemys/jackie-peng/idle.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/slot.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-001.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-002.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-003.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-004.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-005.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-006.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-007.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-008.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-009.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-010.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/moving/frame-011.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/attack/frame-001.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/attack/frame-002.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/attack/frame-003.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/attack/frame-004.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/attack/frame-005.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/attack/frame-006.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/attack/frame-007.png?v=20261104-10",bytes:26876},
  {path:"enemys/jackie-peng/damaged/frame-001.png?v=20261104-10",bytes:26876},
  {path:"sprites/backgrounds/intro-burning-city.webp?v=20261027-1",bytes:8248},
  {path:"sprites/ui/empirepfcatsbanner.png?v=20261027-1",bytes:270940},
  {path:"sprites/ui/backbutton.png?v=20261026-9",bytes:35794},
  {path:"sprites/backgrounds/titlescreenmenu.png?v=20261026-9",bytes:1513970},
  {path:"sprites/ui/Play_button.png?v=20261026-9",bytes:5844},
  {path:"sprites/ui/title-settings.png?v=20261026-9",bytes:38154},
  {path:"sprites/ui/title-mailbox.png?v=20261026-9",bytes:48748},
  {path:"sprites/backgrounds/CatBase/MenuCat.png?v=20261031-01",bytes:16787},
  {path:"sprites/backgrounds/CatBase/bottem.png?v=20261031-01",bytes:9633},
  {path:"sprites/backgrounds/CatBase/catbase-top.png?v=20261031-01",bytes:15592},
  {path:"sprites/backgrounds/CatBase/doorleft.png?v=20261031-01",bytes:106187},
  {path:"sprites/backgrounds/CatBase/doorright.png?v=20261031-01",bytes:105741},
  {path:"sprites/backgrounds/CatBase/userRank.png?v=20261031-01",bytes:38080},
  {path:"sprites/ui/backboard.png?v=20261026-25",bytes:62313},
  {path:"sprites/ui/startbutton.png?v=20261026-9",bytes:111427},
  {path:"sprites/ui/upgradebutton.png?v=20261026-9",bytes:137546},
  {path:"sprites/ui/equipbutton.png?v=20261026-9",bytes:117674},
  {path:"sprites/ui/menubutton.png?v=20261026-9",bytes:60432},
  {path:"sprites/ui/gamatotobutton.png?v=20261026-9",bytes:71513},
  {path:"sprites/ui/missionsbutton.png?v=20261026-9",bytes:76462},
  {path:"sprites/ui/storagebutton.png?v=20261026-24",bytes:25503},
  {path:"sprites/ui/storebutton.png?v=20261026-26",bytes:80376},
  {path:"sprites/ui/Cat_Food.png?v=20261026-27",bytes:5358},
  {path:"sprites/ui/Normalcapsule.png?v=20261026-27",bytes:8770},
  {path:"sprites/ui/rarecapsules.png?v=20261026-27",bytes:107426},
  {path:"sprites/original_sheets/normal-cat-right-icon.webp?v=20261026-9",bytes:2738},
  {path:"sprites/original_sheets/basic-cat-bcp.webp",bytes:16942},
  {path:"sprites/original_sheets/basic-cat-e-bcp.webp",bytes:18608},
  {path:"sprites/original_sheets/basic-cat-tf-bcp.webp",bytes:18914},
  {path:"sprites/original_sheets/cat-base-accessory-icon.webp?v=20261029-37",bytes:6458},
  {path:"sprites/original_sheets/cat-base-menu-icon.webp?v=20261029-37",bytes:4800},
  {path:"sprites/original_sheets/cat-base-menu.webp",bytes:227100},
  {path:"sprites/original_sheets/main-menu-ver-10-10.webp",bytes:392714},
  {path:"sprites/cat-base-reference.jpg",bytes:85938},
  {path:"sprites/backgrounds/empire-of-cats-map.png?v=20261029-14",bytes:511164},
  {path:"sprites/title-screen.webp",bytes:186052},
  {path:"sprites/ui/title-play.png",bytes:32980},
  {path:"sprites/backgrounds/UpgradeMenu/MainBackgounrd.png?v=20261106-07",bytes:47194},
  {path:"sprites/backgrounds/UpgradeMenu/Woodpannel.png?v=20261106-07",bytes:13086},
  {path:"sprites/backgrounds/UpgradeMenu/charecters.png?v=20261106-07",bytes:10435},
  {path:"sprites/backgrounds/UpgradeMenu/topbar.png?v=20261106-07",bytes:18672},
  {path:"sprites/backgrounds/UpgradeMenu/upgradebutton.png?v=20261106-07",bytes:78663},
  {path:"Cats/cat/UpgradeSlot.png?v=20261106-07",bytes:30897},
  {path:"Cats/tank-cat/UpgradeSlot.png?v=20261106-07",bytes:35110},
  {path:"Cats/axe-cat/UpgradeSlot.png?v=20261106-07",bytes:50533},
  {path:"Cats/Gross-Cat/UpgradeSlot.png?v=20261106-07",bytes:38885}
];
const LOADING_AUDIO_ASSETS = [
  {path:"sounds/intro-theme.mp3?v="+AUDIO_VERSION,bytes:2363802},
  {path:"sounds/title-theme.mp3?v="+AUDIO_VERSION,bytes:2129985},
  {path:"sounds/menu-theme.mp3?v="+AUDIO_VERSION,bytes:1751520},
  {path:"sounds/battle-theme.mp3?v="+AUDIO_VERSION,bytes:1649181},
  {path:"sounds/button-click.mp3?v="+AUDIO_VERSION,bytes:6799},
  {path:"sounds/menu-select.mp3?v="+AUDIO_VERSION,bytes:1505},
  {path:"sounds/back-cancel.mp3?v="+AUDIO_VERSION,bytes:6117},
  {path:"sounds/blocked-action.mp3?v="+AUDIO_VERSION,bytes:2679},
  {path:"sounds/cat-base-door.mp3?v="+AUDIO_VERSION,bytes:14782},
  {path:"sounds/enter-battle.mp3?v="+AUDIO_VERSION,bytes:48487},
  {path:"sounds/capsule-draw.mp3?v="+AUDIO_VERSION,bytes:63025},
  {path:"sounds/login-reward.mp3?v="+AUDIO_VERSION,bytes:11626},
  {path:"sounds/reward.mp3?v="+AUDIO_VERSION,bytes:78497},
  {path:"sounds/victory.mp3?v="+AUDIO_VERSION,bytes:116845},
  {path:"sounds/defeat.mp3?v="+AUDIO_VERSION,bytes:107818},
  {path:"sounds/attack1.mp3?v="+AUDIO_VERSION,bytes:11772},
  {path:"sounds/attack2.mp3?v="+AUDIO_VERSION,bytes:21672},
  {path:"sounds/baseattack.mp3?v="+AUDIO_VERSION,bytes:23138},
  {path:"sounds/deadunit.mp3?v="+AUDIO_VERSION,bytes:44044},
  {path:"sounds/deploy.mp3?v="+AUDIO_VERSION,bytes:31991},
  {path:"sounds/endofrecharge.mp3?v="+AUDIO_VERSION,bytes:18549},
  {path:"sounds/upgrade.mp3?v="+AUDIO_VERSION,bytes:16941},
];
const LOADING_TOTAL_BYTES = LOADING_IMAGE_ASSETS.reduce((sum,asset)=>sum+asset.bytes,0)+LOADING_AUDIO_ASSETS.reduce((sum,asset)=>sum+asset.bytes,0);
let loadingAssetsStarted = false;
let loadingBytesFinished = 0;
const preloadedImageCache = new Map();

function renderLoading() {
  return '<section class="screen loading-screen" aria-label="Loading game assets">'+
    '<div class="loading-panel">'+
      '<div class="loading-game-title">THE BATTLE CATS</div>'+
      '<div class="loading-heading">LOADING</div>'+
      '<div class="loading-progress" role="progressbar" aria-label="Game asset loading progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><div class="loading-progress-fill"></div></div>'+
      '<div class="loading-progress-row"><span class="loading-status">Preparing game assets...</span><strong class="loading-percent">0%</strong></div>'+
    '</div>'+
  '</section>';
}

function updateLoadingProgress(label, currentBytes=0) {
  const percent = Math.max(0,Math.min(100,((loadingBytesFinished+currentBytes)/LOADING_TOTAL_BYTES)*100));
  const fill = stage.querySelector(".loading-progress-fill");
  const text = stage.querySelector(".loading-status");
  const number = stage.querySelector(".loading-percent");
  const bar = stage.querySelector(".loading-progress");
  if (fill) fill.style.width = percent.toFixed(2)+"%";
  if (text) text.textContent = label;
  if (number) number.textContent = Math.floor(percent)+"%";
  if (bar) bar.setAttribute("aria-valuenow",String(Math.floor(percent)));
}

function loadImageAssetSequentially(asset) {
  const requestedUrl = new URL(asset.path,APP_BASE_URL);
  const cacheKey = requestedUrl.href;
  if (preloadedImageCache.has(cacheKey)) return Promise.resolve(true);
  return new Promise(resolve => {
    const urls = [requestedUrl.href];
    if (requestedUrl.search) {
      const cleanUrl = new URL(requestedUrl.href);
      cleanUrl.search = "";
      urls.push(cleanUrl.href);
    }
    let attempt = 0;
    const tryLoad = () => {
      if (attempt >= urls.length) {
        resolve(false);
        return;
      }
      const image = new Image();
      let settled = false;
      const finish = success => {
        if (settled) return;
        settled = true;
        if (!success) {
          attempt++;
          tryLoad();
          return;
        }
        const keepDecoded = () => {
          preloadedImageCache.set(cacheKey,image);
          preloadedImageCache.set(image.currentSrc || image.src,image);
          resolve(true);
        };
        if (typeof image.decode === "function") image.decode().then(keepDecoded).catch(keepDecoded);
        else keepDecoded();
      };
      image.onload = () => finish(true);
      image.onerror = () => finish(false);
      image.src = urls[attempt];
      if (image.complete && image.naturalWidth > 0) finish(true);
    };
    tryLoad();
  });
}

async function loadAudioAssetSequentially(asset, statusText) {
  const urls=[
    new URL(asset.path,AUDIO_BASE_URL).href,
    new URL(asset.path,APP_BASE_URL).href
  ];
  for(let hostIndex=0;hostIndex<urls.length;hostIndex++) {
    try {
      const response=await fetch(urls[hostIndex],{cache:"force-cache"});
      if(!response.ok) throw new Error("HTTP "+response.status+" for "+urls[hostIndex]);
      const contentLength=Number(response.headers.get("content-length"))||asset.bytes;
      if(response.body&&typeof response.body.getReader==="function") {
        const reader=response.body.getReader();
        let received=0;
        while(true) {
          const chunk=await reader.read();
          if(chunk.done) break;
          received+=chunk.value.byteLength;
          updateLoadingProgress(statusText,Math.min(asset.bytes,received*(asset.bytes/contentLength)));
        }
      } else {
        const data=await response.arrayBuffer();
        updateLoadingProgress(statusText,Math.min(asset.bytes,data.byteLength));
      }
      return true;
    } catch(error) {
      updateLoadingProgress(statusText,0);
      if(hostIndex===urls.length-1) {
        console.warn("Battle Cats loader skipped an audio asset after both hosts failed:",asset.path,error);
      }
    }
  }
  return false;
}

async function startGameAssetLoading() {
  if(loadingAssetsStarted||scene!=="loading") return;
  loadingAssetsStarted=true;
  let failedAssets=0;
  const failedAssetPaths=[];
  const imageCount=LOADING_IMAGE_ASSETS.length;
  let completedImages=0;
  const imageBatchSize=8;
  for(let batchStart=0;batchStart<imageCount;batchStart+=imageBatchSize) {
    const batch=LOADING_IMAGE_ASSETS.slice(batchStart,batchStart+imageBatchSize);
    await Promise.all(batch.map(async asset=>{
      const name=asset.path.split("/").pop().split("?")[0];
      updateLoadingProgress("Loading images "+(completedImages+1)+"/"+imageCount+" — "+name);
      const loaded=await loadImageAssetSequentially(asset);
      if(!loaded) {
        failedAssets++;
        failedAssetPaths.push(asset.path);
        console.warn("Battle Cats loader could not load image:",asset.path);
      }
      loadingBytesFinished+=asset.bytes;
      completedImages++;
      updateLoadingProgress("Loaded images "+completedImages+"/"+imageCount+" — "+name);
    }));
  }

  const audioCount=LOADING_AUDIO_ASSETS.length;
  let completedAudio=0;
  const audioBatchSize=4;
  for(let batchStart=0;batchStart<audioCount;batchStart+=audioBatchSize) {
    const batch=LOADING_AUDIO_ASSETS.slice(batchStart,batchStart+audioBatchSize);
    await Promise.all(batch.map(async asset=>{
      const name=asset.path.split("/").pop().split("?")[0];
      updateLoadingProgress("Loading audio "+(completedAudio+1)+"/"+audioCount+" — "+name);
      const loaded=await loadAudioAssetSequentially(asset,"Loading audio — "+name);
      if(!loaded) {
        failedAssets++;
        failedAssetPaths.push(asset.path);
      }
      loadingBytesFinished+=asset.bytes;
      completedAudio++;
      updateLoadingProgress("Loaded audio "+completedAudio+"/"+audioCount+" — "+name);
    }));
  }

  preloadGameAudioAssets();
  if(failedAssetPaths.length) {
    console.warn("Battle Cats assets that failed to load:",failedAssetPaths);
  }
  updateLoadingProgress(
    failedAssets
      ? "Assets ready — "+failedAssets+" file(s) could not be loaded."
      : "Images and audio ready."
  );
  setTimeout(()=>{
    if(scene!=="loading") return;
    const loadingScreen=stage.querySelector(".loading-screen");
    if(!loadingScreen) {
      introFadeFromBlack=true;
      scene="intro";
      render();
      return;
    }
    loadingScreen.classList.add("loading-fading-out");
    loadingScreen.style.pointerEvents="none";
  },650);
}

// Load MP3 audio from GitHub Pages first, with raw GitHub as a fallback.
function createAudioPlayer(path) {
  const player = new Audio();
  player.preload = "auto";
  const sourcePath = String(path || "").trim();
  const cleanPath = sourcePath.split("?")[0];
  const extensionMatch = cleanPath.match(/\.(mp3|ogg)$/i);
  const extension = extensionMatch ? extensionMatch[1].toLowerCase() : "mp3";
  const basePath = extensionMatch ? cleanPath.slice(0, -extensionMatch[0].length) : cleanPath;
  const sourceBases = [AUDIO_BASE_URL, APP_BASE_URL];
  const sourceUrls = [...new Set(sourceBases.map(base =>
    new URL(`${basePath}.${extension}?v=${AUDIO_VERSION}`, base).href
  ))];
  let sourceIndex = 0;
  let wantsPlayback = false;

  const loadCurrentSource = () => {
    player.src = sourceUrls[sourceIndex];
    player.load();
  };

  const switchSource = retryPlayback => {
    if (sourceIndex >= sourceUrls.length - 1) return false;
    sourceIndex += 1;
    loadCurrentSource();
    if (retryPlayback && wantsPlayback) {
      const retry = player.play();
      if (retry && typeof retry.catch === "function") {
        retry.catch(error => {
          console.warn("Battle Cats audio host fallback failed:", player.currentSrc, error);
        });
      }
    }
    return true;
  };

  player.playCompat = () => {
    wantsPlayback = true;
    const attemptedSource = player.src;
    let promise;
    try {
      promise = player.play();
    } catch (error) {
      if (error.name !== "NotAllowedError" && switchSource(false)) return player.play();
      throw error;
    }
    if (promise && typeof promise.catch === "function") {
      return promise.catch(error => {
        if (player.src !== attemptedSource) return;
        if (error.name !== "NotAllowedError" && switchSource(false)) return player.play();
        throw error;
      });
    }
    return promise;
  };

  player.pauseCompat = () => {
    wantsPlayback = false;
    player.pause();
  };

  player.addEventListener("error", () => {
    if (switchSource(true)) return;
    if (typeof player.onAudioFailure === "function") {
      player.onAudioFailure();
    } else {
      console.error("Battle Cats audio failed on both hosts:", player.currentSrc, player.error);
    }
  });

  loadCurrentSource();
  return player;
}

function preloadGameAudioAssets() {
  if(typeof Audio==="undefined"||preloadedAudioPlayers.size) return;
  const allAudio={...SOUND_FILES,...MUSIC_FILES};
  for(const [key,path] of Object.entries(allAudio)) {
    try {
      const player=createAudioPlayer(path);
      player.preload="auto";
      player.volume=0;
      player.load();
      player.addEventListener("error",()=>{
        console.warn("Battle Cats audio preload skipped:",key,player.currentSrc);
      },{once:true});
      preloadedAudioPlayers.set(key,player);
    } catch(error) {
      console.warn("Battle Cats audio preload could not start:",key,error);
    }
  }
}
function playSfx(key) {
  if (!save.sound || !SOUND_FILES[key] || typeof Audio === "undefined") return;
  let player;
  try {
    player = preloadedAudioPlayers.get(key) || createAudioPlayer(SOUND_FILES[key]);
    preloadedAudioPlayers.set(key,player);
    player.pauseCompat();
    try { player.currentTime = 0; } catch {}
    player.loop = false;
    player.preload = "auto";
    player.volume = key === "door" || key === "enterBattle" || key === "stageSelect" ? 0.62 : 0.48;
    activeSfxPlayers.add(player);
    const cleanup = () => {
      activeSfxPlayers.delete(player);
      if ((key === "enterBattle" || key === "stageSelect") && battleStartPlayer === player) {
        battleStartPlayer = null;
        if (scene === "fight") syncMusicForScene("fight");
      }
    };
    if (key === "enterBattle" || key === "stageSelect") battleStartPlayer = player;
    player.addEventListener("ended", cleanup, {once:true});
    player.onAudioFailure = () => {
      cleanup();
      if(preloadedAudioPlayers.get(key)===player) preloadedAudioPlayers.delete(key);
      console.warn("Battle Cats sound asset unavailable on both hosts; continuing without it:",key,player.currentSrc,player.error);
    };
    const promise = player.playCompat();
    if (promise && typeof promise.catch === "function") {
      promise.catch(error => {
        cleanup();
        console.warn("Battle Cats sound could not play; continuing:",key,player.currentSrc,error);
      });
    }
  } catch (error) {
    if (player) activeSfxPlayers.delete(player);
    console.warn("Battle Cats sound could not be started:", key, error);
  }
}

function unlockAndStartCurrentMusic() {
  if (typeof Audio === "undefined") return;
  audioUnlocked = true;
  syncMusicForScene(scene);
}
document.addEventListener("pointerdown", unlockAndStartCurrentMusic, {capture:true});
document.addEventListener("touchstart", unlockAndStartCurrentMusic, {capture:true, passive:true});
document.addEventListener("click", unlockAndStartCurrentMusic, {capture:true});
document.addEventListener("keydown", unlockAndStartCurrentMusic, {capture:true});

function syncMusicForScene(targetScene = scene) {
  if (typeof Audio === "undefined") return;
  if(targetScene==="fight" && battleState && battleState.ended) {
    if(musicPlayer) {
      musicPlayer.pauseCompat();
      musicPlayer.currentTime=0;
    }
    musicPlayer=null;
    currentMusicKey="";
    return;
  }
  if (targetScene === "loading") {
    if (musicPlayer) {
      musicPlayer.pauseCompat();
      musicPlayer.currentTime = 0;
    }
    musicPlayer = null;
    currentMusicKey = "";
    return;
  }
  if (!audioUnlocked && targetScene !== "intro") return;
  if (!save.music) {
    if (musicPlayer) {
      musicPlayer.pauseCompat();
      musicPlayer.currentTime = 0;
    }
    musicPlayer = null;
    currentMusicKey = "";
    return;
  }

  const nextKey = targetScene === "intro" ? "intro" : (targetScene === "title" || targetScene === "chapters") ? "title" : targetScene === "fight" ? "battle" : "menu";

  // Let the battle-entry sound finish before starting the battle theme.
  if (targetScene === "fight" && battleStartPlayer && !battleStartPlayer.ended) {
    if (musicPlayer) {
      musicPlayer.pauseCompat();
      musicPlayer.currentTime = 0;
    }
    musicPlayer = null;
    currentMusicKey = "";
    return;
  }

  // Keep the current track running while navigating between menus within the same area.
  // Only replace it when the major area changes (title, menus/base, or battle).
  if (musicPlayer && currentMusicKey === nextKey) {
    if (musicPlayer.paused) {
      const resumePromise = musicPlayer.playCompat();
      if (resumePromise && typeof resumePromise.catch === "function") {
        resumePromise.catch(error => {
          console.warn("Battle Cats music resume skipped:",musicPlayer.currentSrc,error);
        });
      }
    }
    return;
  }

  if (musicPlayer) {
    musicPlayer.pauseCompat();
    musicPlayer.currentTime = 0;
  }
  musicPlayer = preloadedAudioPlayers.get(nextKey)||createAudioPlayer(MUSIC_FILES[nextKey]);
  musicPlayer.loop = true;
  musicPlayer.preload = "auto";
  musicPlayer.volume = 0.24;
  currentMusicKey = nextKey;
  const activePlayer = musicPlayer;
  activePlayer.onAudioFailure = () => {
    console.error("Battle Cats music asset failed in both formats:", nextKey, activePlayer.currentSrc, activePlayer.error);
    if (musicPlayer === activePlayer) {
      musicPlayer = null;
      currentMusicKey = "";
      console.warn("Battle Cats music unavailable; continuing without it:",nextKey);
    }
  };
  const promise = activePlayer.playCompat();
  if (promise && typeof promise.catch === "function") {
    promise.catch(error => {
      console.error("Battle Cats music failed to play:", nextKey, activePlayer.currentSrc, error);
      if (musicPlayer === activePlayer) {
        musicPlayer = null;
        currentMusicKey = "";
        if(error&&error.name!=="NotAllowedError") console.warn("Battle Cats music playback skipped:",nextKey,error);
      }
    });
  }
}

function prepareAudioForAction() {
  audioUnlocked = true;
  syncMusicForScene(scene);
}

const gold = (label, action, small=false) =>
  '<button class="gold-button'+(small?' small':'')+'" data-go="'+action+'">'+label+'</button>';
const headBar = (label) =>
  '<div class="top-strip"><span class="top-title">'+label+'</span></div>';
const bottomBar = (back="base") =>
  '<div class="bottom-strip">'+
    '<button class="back-button" data-go="go:'+back+'" aria-label="Back">↶</button>'+
    '<button class="store-button" data-go="go:store"><span class="store-cart">🛒</span> STORE</button>'+
  '</div>';
const catHead = (className="") =>
  '<img class="cat-head-sprite '+className+'" src="sprites/original_sheets/normal-cat-right-icon.webp?v=20261026-9" alt="" draggable="false">';

function renderIntro() {
  const fadeFromBlack = introFadeFromBlack;
  introFadeFromBlack = false;
  return '<section class="screen intro-screen'+(fadeFromBlack?' intro-fade-from-black':'')+'" aria-label="Story intro">'+
    '<div class="intro-frame">'+
      '<img class="intro-background" src="sprites/backgrounds/intro-burning-city.webp?v=20261027-1" alt="" draggable="false">'+
      '<div class="intro-story" aria-label="The invasion begins">'+
        '<h1>THE INVASION BEGINS</h1>'+
        '<p>For generations, the world moved to a familiar rhythm. Cities grew, roads crossed the land, and people believed that tomorrow would look much like today. The distant hills were quiet, the skies were calm, and the strange stories told around old campfires belonged to another age.</p>'+
        '<p>Then the first reports arrived from the outskirts. Travelers spoke of unusual shapes beyond the roads. Watchmen saw small silhouettes moving through the mist. At night, witnesses described pairs of red eyes glowing between abandoned buildings. Nobody could agree on what they had seen, and most people dismissed the stories as rumors.</p>'+
        '<p>Until the smoke appeared.</p>'+
        '<p>One by one, lights vanished from the outer districts. Warning bells rang across the towns, and the horizon became a wall of fire. Through the ash came an army unlike any the world had prepared for: strange little Cats with round faces, tiny expressions, and a determination that no one could understand.</p>'+
        '<p>They did not negotiate. They did not retreat when shouted at. They kept advancing, padding across broken streets and gathering beneath the burning skyline. Some looked almost harmless. Others carried themselves like seasoned warriors. Together, they pushed through gates and barriers as if the world itself were simply another obstacle to cross.</p>'+
        '<p>Humanity raised barricades, sent out scouts, and tried to hold every crossing. For a while, the defenders believed their walls would be enough. But whenever one wave was turned back, more Cats appeared beyond the smoke. Every victory bought a little time; every lost stronghold brought the flames closer to the heart of the world.</p>'+
        '<p>No one knew who had called the Cat Army into being, or what waited at the end of its march. The Cats left no declaration, carried no familiar flag, and offered no explanation. Their purpose remained hidden behind those blank, smiling faces. The only certainty was that the invasion was spreading.</p>'+
        '<p>Far from the worst of the fires, an abandoned command station flickered back to life. Beneath dust and broken equipment, an old battle console still held power. Its maps showed distant lands, locked routes, and strongholds that had not yet fallen. More importantly, it could organize the Cats into a fighting force and send them wherever a commander was willing to lead.</p>'+
        '<p>The console could not explain where the Cats came from. It could not tell whether they were heroes, invaders, or something stranger. But it offered a way to answer an invasion with an army of your own. Each Cat had different strengths. Some were quick and inexpensive to deploy; others could withstand heavy attacks or strike from a safer distance. Choosing the right lineup would matter as much as charging forward.</p>'+
        '<p>There would be resources to manage, new units to discover, and stronger enemies waiting behind every frontier. A careless commander could lose ground in moments. A patient one could build a team, learn the rhythm of each battle, and turn a scattered group of recruits into a force capable of changing the course of the war.</p>'+
        '<p>The first steps would take you across familiar countries and the ruins left behind by the opening assault. Beyond them lay unfamiliar territories, distant futures, and eventually places far above the world. Each new horizon promised tougher resistance and more questions about the mysterious army that had started it all.</p>'+
        '<p>Perhaps the Cats were chasing something. Perhaps they were searching for a place of their own. Or perhaps the world had simply become the next target in a march that began long before anyone noticed. Whatever the truth, it was buried somewhere beyond the smoke, waiting to be uncovered one battle at a time.</p>'+
        '<p>Now the command station is yours. Gather your Cats. Train the ones who stand beside you. Spend your resources wisely, protect your base, and push back the darkness spreading across the land. The road ahead will not be easy, and the army beyond the flames will not stop simply because the world is afraid.</p>'+
        '<p>Every great campaign begins with a single order. This is yours.</p>'+
        '<h1>THE BATTLE CATS</h1>'+
        '<p>The invasion has begun.</p>'+
      '</div>'+
      '<button class="intro-back" data-go="intro-back" aria-label="Back"><img src="sprites/ui/backbutton.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="intro-skip" data-go="intro-skip" aria-label="Skip intro"></button>'+
    '</div>'+
  '</section>';
}
function renderTitle() {
  const animateButtons = titleIntroPending;
  const fadeFromBlack = titleFadeFromBlack;
  titleIntroPending = false;
  titleFadeFromBlack = false;
  return '<section class="screen title-screen real-title-screen'+(fadeFromBlack?' title-fade-from-black':'')+'">'+
    '<div class="real-title-frame">'+
      '<img class="title-background-sprite" src="sprites/backgrounds/titlescreenmenu.png?v=20261026-9" alt="" draggable="false">'+
      '<button class="title-hotspot title-sprite-button title-play'+(animateButtons?' title-intro-play':'')+'" data-go="go:base" aria-label="Play"><img src="sprites/ui/Play_button.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="title-hotspot title-sprite-button title-settings'+(animateButtons?' title-intro-settings':'')+'" data-go="go:settings" aria-label="Settings"><img src="sprites/ui/title-settings.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="title-hotspot title-sprite-button title-mailbox" data-go="go:mailbox" aria-label="Mailbox"><img src="sprites/ui/title-mailbox.png?v=20261026-9" alt="" draggable="false"></button>'+
    '</div>'+
  '</section>';
}
function renderChapterSelect() {
  const chapterTwoUnlocked=chapterClearCount(1)>=46;
  const chapterThreeUnlocked=chapterClearCount(2)>=46;
  return '<section class="screen chapter-select-screen" aria-label="Chapter selection">'+
    '<div class="chapter-select-frame">'+
      '<img class="chapter-select-background" src="sprites/backgrounds/titlescreenmenu.png?v=20261026-9" alt="" draggable="false">'+
      '<button class="chapter-banner chapter-banner-one" data-go="chapter-enter:1" aria-label="Empire of Cats Chapter 1">'+
        '<img src="sprites/ui/empirepfcatsbanner.png?v=20261027-1" alt="" draggable="false">'+
        '<span class="chapter-banner-label">EMPIRE OF CATS<br>CHAPTER 1</span>'+
      '</button>'+
      '<button class="chapter-banner chapter-banner-two" data-go="chapter-enter:2" aria-label="Empire of Cats Chapter 2" '+(chapterTwoUnlocked?"":"disabled")+'>'+
        '<img src="sprites/ui/empirepfcatsbanner.png?v=20261027-1" alt="" draggable="false">'+
        '<span class="chapter-banner-label">EMPIRE OF CATS<br>CHAPTER 2</span>'+
        (chapterTwoUnlocked?"":'<span class="chapter-banner-lock">CLEAR CHAPTER 1 TO UNLOCK</span>')+
      '</button>'+
      '<button class="chapter-banner chapter-banner-three" data-go="chapter-enter:3" aria-label="Empire of Cats Chapter 3" '+(chapterThreeUnlocked?"":"disabled")+'>'+
        '<img src="sprites/ui/empirepfcatsbanner.png?v=20261027-1" alt="" draggable="false">'+
        '<span class="chapter-banner-label">EMPIRE OF CATS<br>CHAPTER 3</span>'+
        (chapterThreeUnlocked?"":'<span class="chapter-banner-lock">CLEAR CHAPTER 2 TO UNLOCK</span>')+
      '</button>'+
      '<button class="chapter-back" data-go="chapter-back" aria-label="Back to title">'+
        '<img src="sprites/ui/backbutton.png?v=20261026-9" alt="" draggable="false">'+
      '</button>'+
    '</div>'+
  '</section>';
}
function renderBase() {
  const fadeFromBlack = baseFadeFromBlack;
  baseFadeFromBlack = false;
  return '<section class="screen base-sprite-screen'+(fadeFromBlack?' base-fade-from-black':'')+'">'+
    '<div class="base-sprite-frame">'+
      '<div class="base-background-sprite" aria-hidden="true"></div>'+
      '<img class="base-door-sprite base-door-left" src="sprites/backgrounds/CatBase/doorleft.png?v=20261031-01" alt="" draggable="false">'+
      '<img class="base-door-sprite base-door-right" src="sprites/backgrounds/CatBase/doorright.png?v=20261031-01" alt="" draggable="false">'+
      '<img class="base-menu-cat" src="sprites/backgrounds/CatBase/MenuCat.png?v=20261031-01" alt="" draggable="false">'+
      '<img class="base-backboard-sprite" src="sprites/ui/backboard.png?v=20261026-25" alt="" draggable="false">'+
      '<img class="base-header-art" src="sprites/backgrounds/CatBase/catbase-top.png?v=20261031-01" alt="" draggable="false">'+
      '<img class="base-footer-art" src="sprites/backgrounds/CatBase/bottem.png?v=20261031-01" alt="" draggable="false">'+
      '<img class="base-user-rank-art" src="sprites/backgrounds/CatBase/userRank.png?v=20261031-01" alt="" draggable="false">'+
      '<strong class="base-user-rank-value" aria-label="User Rank '+totalCatLevels()+'">'+money(totalCatLevels())+'</strong>'+
      '<strong class="base-xp-count" aria-label="Experience points '+money(save.xp)+'">'+currencySpriteMarkup(save.xp,"currency-size-base")+'</strong>'+
      '<button class="base-sprite-button base-start" data-go="stage:empire" aria-label="Start battle"><img src="sprites/ui/startbutton.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-upgrade" data-go="go:upgrade" aria-label="Upgrade"><img src="sprites/ui/upgradebutton.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-equip" data-go="go:equip" aria-label="Equip cats"><img src="sprites/ui/equipbutton.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-menu" data-go="go:menu" aria-label="Menu"><img src="sprites/ui/menubutton.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-gamatoto" data-go="go:gamatoto" aria-label="Gamatoto"><img src="sprites/ui/gamatotobutton.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-missions" data-go="go:missions" aria-label="Missions"><img src="sprites/ui/missionsbutton.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-storage" data-go="go:storage" aria-label="Storage"><img src="sprites/ui/storagebutton.png?v=20261026-24" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-cat-capsule" data-go="go:capsules" aria-label="Normal Cat Capsule"></button>'+
      '<button class="base-sprite-button base-rare-capsule" data-go="go:capsules" aria-label="Rare Cat Capsule"></button>'+
      '<button class="base-sprite-button base-back" data-go="go:title" aria-label="Back to title"><img src="sprites/ui/backbutton.png?v=20261026-9" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-store" data-go="go:store" aria-label="Store"><img src="sprites/ui/storebutton.png?v=20261026-26" alt="" draggable="false"></button>'+
      '<button class="base-sprite-button base-cat-food" data-go="go:store" aria-label="Cat Food store"><span class="base-cat-food-count" aria-label="Cat Food balance '+money(save.catFood)+'">'+currencySpriteMarkup(save.catFood,"currency-size-base")+'</span></button>'+
    '</div>'+
  '</section>';
}
function renderWindow(label, content, back="base") {
  return '<section class="screen menu-screen">'+headBar(label.toUpperCase())+
    '<div class="menu-pattern"></div>'+
    '<div class="menu-window"><div class="menu-window-title">'+label+'</div><div class="menu-window-body">'+content+
    '<div class="screen-actions">'+gold("BACK","go:"+back)+'</div></div></div>'+
    bottomBar("base")+
  '</section>';
}
const row = (label, detail, action, actionLabel="OPEN") =>
  '<div class="game-row"><div class="game-row-label">'+label+(detail?'<small>'+detail+'</small>':'')+'</div>'+gold(actionLabel,action,true)+'</div>';
const pageCopy = text => '<p class="menu-copy">'+text+'</p>';
function renderBattle() {
  currentRegion = "empire";
  selectedLevelIndex = Math.min(45,chapterClearCount());
  return renderStage();
}
function renderStage() {
  if (currentRegion !== "empire") {
    const locations = currentRegion==="future" ? ["Moon","Japan","New York","Brazil","Madagascar","Great Abyss"] : currentRegion==="cosmos" ? ["The Big Bang","Andromeda","Black Hole","Catseye Nebula","Finale"] : currentRegion==="legend" ? ["Japan","Korea","China","Mongolia","Russia","Australia"] : currentRegion==="event" ? ["Japan","Korea","China","Mongolia","Russia","Australia"] : ["Japan","Korea","China","Mongolia","Russia","Australia"];
    const body = pageCopy((currentRegion==="future"?"INTO THE FUTURE":currentRegion==="cosmos"?"CATS OF THE COSMOS":currentRegion==="legend"?"LEGEND STAGES":currentRegion==="event"?"EVENT STAGES":"EMPIRE OF CATS")+" · CHAPTER 1")+
      '<div class="meter"><span style="width:8%"></span></div>'+
      '<div class="menu-list">'+locations.map((name,i)=>row(name,i===0?"Clear to earn XP and continue.":"Stage not cleared",i===0?"go:fight":"locked",i===0?"BATTLE":"LOCKED")).join("")+'</div>';
    return renderWindow("Choose a Stage",body,"battle");
  }

  const chapterLevels=chapterStageList();
  const completed=chapterClearCount();
  const highestAvailable=Math.min(chapterLevels.length-1,completed);
  if(!Number.isInteger(selectedLevelIndex)||selectedLevelIndex<0||selectedLevelIndex>=chapterLevels.length) selectedLevelIndex=highestAvailable;
  selectedLevelIndex=Math.min(selectedLevelIndex,highestAvailable);
  const selected=chapterLevels[selectedLevelIndex];
  const available=selectedLevelIndex<=completed;

  const visibleLevels=chapterLevels;
  const countryRows=visibleLevels.map((level,index)=>{
    const cleared=index<completed;
    const current=index===completed;
    const locked=index>completed;
    const classes="world-country-row"+(index===selectedLevelIndex?" is-selected":"")+(cleared?" is-cleared":"")+(current?" is-next":"")+(locked?" is-locked":"");
    const status=cleared?"":current?"NEXT":"";
    return '<button class="'+classes+'" data-go="level:'+index+'" data-level-index="'+index+'" aria-label="'+level.name+(cleared?", cleared":current?", next stage":", locked")+'"'+(locked?" disabled":"")+'>'+
      '<span class="world-country-name">'+level.name+'</span>'+
      '<span class="world-country-status" aria-hidden="true">'+status+'</span>'+
    '</button>';
  }).join("");
  const energyCost=5;
  const clearCount=selectedLevelIndex<completed?1:0;
  const stageStatus=clearCount?"CLEARED":"NEXT STAGE";
  return '<section class="screen world-stage-screen" aria-label="Empire of Cats Chapter '+currentChapter+' stage select">'+
    '<div class="world-stage-frame">'+
      '<header class="world-stage-header">'+
        '<div class="world-stage-chapter"><strong>EMPIRE OF CATS</strong><span>CHAPTER '+currentChapter+'</span></div>'+
        '<div class="world-stage-xp"><span>XP</span><strong>'+money(save.xp)+'</strong></div>'+
      '</header>'+
      '<div class="world-level-map" aria-label="Empire of Cats map and horizontal country selector">'+
        '<nav class="world-country-list" aria-label="Scrollable places">'+countryRows+'</nav>'+
        '<div class="world-map-canvas">'+
          '<img class="world-map-art world-map-art-background" src="sprites/backgrounds/empire-of-cats-map.png?v=20261125-11" alt="" draggable="false">'+
        '</div>'+
        '<aside class="world-map-stage-info">'+
          '<span class="world-map-stage-kicker">STAGE '+String(selectedLevelIndex+1).padStart(2,"0")+' / 46 · '+stageStatus+'</span>'+
          '<strong>'+selected.name+'</strong>'+
          '<div class="world-map-stage-stats"><span>ENERGY</span><b>−'+energyCost+'</b><span>CLEARED</span><b>'+clearCount+'</b></div>'+
        '</aside>'+
        '<div class="world-map-attack-panel">'+
          '<div class="world-map-energy"><span>ENERGY</span><strong>'+money(save.energy)+' / '+money(save.maxEnergy)+'</strong><i><b style="width:'+Math.max(0,Math.min(100,(Number(save.energy)||0)/Math.max(1,Number(save.maxEnergy)||100)*100))+'%"></b></i></div>'+
          '<button class="world-battle-button" data-go="stage-battle" '+(available?"":"disabled")+'><span>ATTACK!</span></button>'+
        '</div>'+
      '</div>'+
      '<div class="world-stage-items" aria-label="Battle items">'+
        '<div class="world-map-item"><span class="world-map-item-icon">»</span><small>SPEED UP</small><b>x0</b></div>'+
        '<div class="world-map-item"><span class="world-map-item-icon">◆</span><small>GET</small><b>x0</b></div>'+
        '<div class="world-map-item"><span class="world-map-item-icon">MAX</span><small>MAX</small><b>x0</b></div>'+
        '<div class="world-map-item"><span class="world-map-item-icon">XP</span><small>XP UP</small><b>x0</b></div>'+
        '<div class="world-map-item"><span class="world-map-item-icon">XP</span><small>XP UP</small><b>x0</b></div>'+
        '<div class="world-map-item"><span class="world-map-item-icon">◎</span><small>ITEM</small><b>x0</b></div>'+
        '<div class="world-map-item is-locked"><span class="world-map-item-icon">⌕</span><small>UNLOCK</small></div>'+
      '</div>'+
      '<footer class="world-stage-footer">'+
        '<button class="world-stage-back" data-go="go:base" aria-label="Back to Cat Base"><img src="sprites/ui/backbutton.png?v=20261026-9" alt="" draggable="false"></button>'+
        '<button class="world-stage-store" data-go="go:store" aria-label="Open Store"><img src="sprites/ui/storebutton.png?v=20261026-26" alt="" draggable="false"></button>'+
        '<button class="world-stage-catfood" data-go="go:store" aria-label="Open Cat Food Store"><img src="sprites/ui/Cat_Food.png?v=20261026-27" alt="" draggable="false"><span>+</span><strong>'+money(save.catFood)+'</strong></button>'+
      '</footer>'+
    '</div>'+
  '</section>';
}
const EMPIRE_CHAPTER_TWO = EMPIRE_CHAPTER_ONE;
const EMPIRE_CHAPTER_THREE = EMPIRE_CHAPTER_ONE;
function chapterStageList(chapter=currentChapter) {
  const stages=chapter===3?EMPIRE_CHAPTER_THREE:chapter===2?EMPIRE_CHAPTER_TWO:EMPIRE_CHAPTER_ONE;
  return stages.filter(level=>level.name!=="The Great Abyss"&&level.name!=="Floating Continent");
}
function chapterStageCount(chapter=currentChapter) {
  return chapterStageList(chapter).length;
}
function chapterClearCount(chapter=currentChapter) {
  return Math.max(0,Math.min(chapterStageCount(chapter),chapter===1?Number(save.stageClears)||0:chapter===2?Number(save.chapterClears&&save.chapterClears["2"])||0:Number(save.chapterClears&&save.chapterClears["3"])||0));
}
function setChapterClearCount(chapter,count) {
  const value=Math.max(0,Math.min(chapterStageCount(chapter),Math.floor(Number(count)||0)));
  if(chapter===1) save.stageClears=value;
  else if(chapter===2) save.chapterClears["2"]=value;
  else save.chapterClears["3"]=value;
}
const EOC1_ENEMY_BASE_HEALTH = [
  500,500,500,500,750,750,2400,1500,3000,2500,3500,4000,
  5000,6000,6100,7000,7000,8000,9000,9000,10000,12000,15000,15000,
  15000,15000,15000,15000,18000,15000,8000,18000,18000,18000,20000,20000,
  20000,20000,20000,20000,20000,25000,20000,25000,20000,20000,30000,99999
];
function timedEnemySpawn(enemy,amount,startTime,intervalMin,intervalMax,maxAlive=3,spawnChance=1) {
  return {enemy,amount,startTime,intervalMin,intervalMax,maxAlive,spawnChance};
}
function baseTriggeredEnemySpawn(enemy,amount,baseHealthPercent,intervalMin=2,intervalMax=4,maxAlive=6,spawnChance=1,priority=false,fallbackAfterSeconds=null) {
  return {enemy,amount,baseHealthPercent,startTime:0,intervalMin,intervalMax,maxAlive,spawnChance,priority:priority===true,fallbackAfterSeconds};
}
const EOC1_ENEMY_STAGES = {
  snache: [2,3,4,5,6,7,8,9,10,11,12,13,14,15,17,18,20,21,22,25,27,28,29,30,33,34,35,36,37,39,40,42,43,44],
  "those-guys": [4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,25,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,47],
  hippoe: [7,11,14,15,17,20,21,24,25,28,30,33,34,36,37,47],
  pigge: [10,12,15,17,18,20,21,23,24,28,30,31,32,33,34,36,37,43,46],
  "jackie-peng": [13,17,18,21,22,24,25,28,30,33,34,39,40,42,47],
  gory: [16,19,20,21,22,24,27,28,30,33,34,38,39,40,42,45,47],
  "baa-baa": [19,20,21,22,25,27,30,31,33,34,36],
  "sir-seal": [23,26,27,28,30,32,33,34,39,40,42,43,45,47],
  croco: [26,27,28,29,30,31,33,34,35,36,38,41,43],
  "le-boin": [29,31,36,40,42,45,47],
  "b-b-bunny": [32,35,36,37,43,46],
  "kang-roo": [35,37,40,42,45,47,48],
  "squire-rel": [38,39,40,41,42,44,46],
  mooth: [38,45,46],
  "one-horn": [41,43,47],
  "teacher-bear": [44,46,47],
  "the-face": [48]
};
const EOC1_MAX_ENEMIES = {
  Korea:3,
  Mongolia:4,
  China:30,
  Thailand:5,
  Japan:6,
  "The Great Abyss":5,
  Dubai:12,
  "Saudi Arabia":3,
  Kenya:4,
  Madagascar:6,
  Greece:5,
  Russia:4,
  Italy:3,
  Monaco:5,
  Sahara:10,
  Egypt:10,
  Turkey:10,
  Spain:20,
  France:8,
  Germany:8,
  Denmark:10,
  Norway:10,
  "United Kingdom":10,
  Greenland:8,
  Canada:6,
  "New York":10,
  Bermuda:10,
  Jamaica:10,
  Colombia:4,
  Brazil:8,
  Argentina:5,
  "Machu Picchu":10,
  "Easter Island":10,
  Mexico:5,
  NASA:10,
  "Las Vegas":4,
  Hollywood:2,
  Alaska:10,
  "Floating Continent":3,
  Moon:10
};
function defaultBattleLevelConfig(levelName="Korea") {
  const stageIndex=EMPIRE_CHAPTER_ONE.findIndex(level=>level.name===levelName);
  const stageNumber=stageIndex+1;
  const appearsAt=(enemy)=>Array.isArray(EOC1_ENEMY_STAGES[enemy])&&EOC1_ENEMY_STAGES[enemy].includes(stageNumber);
  const enemyBaseHealth=currentChapter===3&&levelName==="Moon"
    ? 900000
    : currentChapter===2&&levelName==="Moon"
      ? 200000
      : (EOC1_ENEMY_BASE_HEALTH[stageIndex]||500)*(currentChapter===2?2:currentChapter===3?4:1);
  let enemySpawns=[];
  if(stageIndex<=0) {
    enemySpawns=[timedEnemySpawn("doge",18,2,5.5,9,3,0.82)];
  } else {
    enemySpawns=[timedEnemySpawn("doge","infinite",0,6.67,13.33,3)];
    if(appearsAt("snache")) enemySpawns.push(timedEnemySpawn("snache","infinite",20,20,53.33,3));
    if(appearsAt("those-guys")) enemySpawns.push(timedEnemySpawn("those-guys","infinite",40,20,53.33,3));
    if(appearsAt("hippoe")) enemySpawns.push(timedEnemySpawn("hippoe",2,65,30,50,1));
    if(appearsAt("pigge")) enemySpawns.push(timedEnemySpawn("pigge",2,80,35,55,1));
    if(appearsAt("jackie-peng")) enemySpawns.push(timedEnemySpawn("jackie-peng",2,100,40,60,1));
  }
  if(levelName==="China") {
    enemySpawns=[
      timedEnemySpawn("doge",3,0.67,26.67,26.67,3),
      timedEnemySpawn("snache",3,10,26.67,26.67,3),
      timedEnemySpawn("snache",2,30,13.33,13.33,2)
    ];
  }
  if(levelName==="Thailand") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,6,10,3),
      timedEnemySpawn("snache","infinite",0,10,26.67,3),
      timedEnemySpawn("those-guys","infinite",40,10,26.67,3)
    ];
  }
  if(levelName==="Japan") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,10.67,18.67,3),
      timedEnemySpawn("snache","infinite",0,20,53.33,3),
      timedEnemySpawn("those-guys","infinite",40,20,53.33,3),
      baseTriggeredEnemySpawn("hippoe",1,90,1,1,1,1,true,65),
      baseTriggeredEnemySpawn("those-guys",6,90,2,4,6)
    ];
  }
  if(levelName==="The Great Abyss") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,10.67,18.67,3),
      timedEnemySpawn("snache","infinite",8,20,53.33,3),
      timedEnemySpawn("those-guys","infinite",40,10,40,3),
      baseTriggeredEnemySpawn("pigge",1,90,1,1,1)
    ];
  }
  if(levelName==="Dubai") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,10,20,3),
      timedEnemySpawn("snache","infinite",20,10,26.67,3),
      timedEnemySpawn("those-guys","infinite",40,10,26.67,3),
      baseTriggeredEnemySpawn("jackie-peng",1,90,1,1,1)
    ];
  }
  if(levelName==="Saudi Arabia") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,8,16,3),
      timedEnemySpawn("hippoe",1,0,1,1,1),
      timedEnemySpawn("snache","infinite",20,12,24,3),
      timedEnemySpawn("those-guys","infinite",40,12,24,3)
    ];
  }
  if(levelName==="Kenya") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,6,12,4),
      timedEnemySpawn("snache","infinite",20,10,18,3),
      timedEnemySpawn("those-guys","infinite",40,10,18,3),
      timedEnemySpawn("pigge",1,60,60,60,1),
      timedEnemySpawn("hippoe",1,80,80,80,1)
    ];
  }
  if(levelName==="Madagascar") {
    enemySpawns=[
      timedEnemySpawn("those-guys","infinite",0,1,10,3),
      timedEnemySpawn("doge","infinite",0,10,20,2),
      timedEnemySpawn("those-guys","infinite",0,10,20,3),
      baseTriggeredEnemySpawn("those-guys",12,85,0.7,2,4,1,true,55),
      baseTriggeredEnemySpawn("gory",1,85,1,1,1,1,true,70),
      baseTriggeredEnemySpawn("gory",1,60,2,3,1,1,true,140)
    ];
  } else if(appearsAt("gory")&&levelName!=="Sahara"&&levelName!=="Egypt") {
    enemySpawns.push(timedEnemySpawn("gory",1,115,75,100,1,0.55));
  }
  if(levelName==="Greece") {
    enemySpawns=[
      timedEnemySpawn("those-guys","infinite",0,1,4,4),
      timedEnemySpawn("pigge",1,10,10,10,1),
      baseTriggeredEnemySpawn("sir-seal",1,93,1,1,1,1,true,80)
    ];
  } else if(appearsAt("sir-seal")&&levelName==="Spain") {
    enemySpawns.push(baseTriggeredEnemySpawn("sir-seal",1,90,1,1,1,1,true,120));
  } else if(appearsAt("sir-seal")) {
    enemySpawns.push(timedEnemySpawn("sir-seal",1,140,85,110,1,0.4));
  }

  if(appearsAt("baa-baa")) {
    if(levelName==="Sahara") {
      enemySpawns.push(timedEnemySpawn("baa-baa","infinite",60,1,10,5));
      enemySpawns.push(baseTriggeredEnemySpawn("baa-baa",10,60,1,2,10,1,true,180));
      enemySpawns.push(timedEnemySpawn("gory",1,100,100,100,1));
      enemySpawns.push(timedEnemySpawn("gory",2,133,133,133,1));
    } else if(levelName==="Egypt") {
      enemySpawns.push(timedEnemySpawn("baa-baa","infinite",60,1,10,4));
      enemySpawns.push(timedEnemySpawn("gory",4,133,133,133,4));
    } else {
      enemySpawns.push(timedEnemySpawn("baa-baa","infinite",80,16,30,3));
    }
  }

  if(appearsAt("croco")) {
    if(levelName==="Spain") {
      enemySpawns.push(timedEnemySpawn("croco","infinite",0,10,22,4));
    } else if(levelName==="Denmark") {
      enemySpawns.push(timedEnemySpawn("croco","infinite",40,10,40,4));
    } else {
      enemySpawns.push(timedEnemySpawn("croco","infinite",85,20,35,3));
    }
  }

  if(appearsAt("le-boin")) {
    if(levelName==="Denmark") {
      enemySpawns.push(baseTriggeredEnemySpawn("le-boin",1,90,1,1,1,1,true));
      enemySpawns.push(baseTriggeredEnemySpawn("those-guys",20,90,0.25,0.25,10,1,true));
      enemySpawns.push(baseTriggeredEnemySpawn("those-guys","infinite",90,0.25,1,9,1,true));
    } else {
      enemySpawns.push(timedEnemySpawn("le-boin",1,145,145,145,1));
    }
  }

  // These chapter-one stages follow the recorded Battle Cats wave timings.
  if(levelName==="Sahara") {
    enemySpawns=[
      timedEnemySpawn("those-guys","infinite",0,1,20,3),
      timedEnemySpawn("those-guys","infinite",0,1,20,3),
      timedEnemySpawn("those-guys","infinite",10,1,10,3),
      timedEnemySpawn("baa-baa","infinite",60,1,10,5),
      timedEnemySpawn("gory",1,100,1,1,1),
      timedEnemySpawn("gory",2,133.33,0.25,2,2),
      baseTriggeredEnemySpawn("baa-baa",10,60,1,2,10,1,true)
    ];
  } else if(levelName==="Egypt") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,1,10,3),
      timedEnemySpawn("snache","infinite",0,1,10,3),
      timedEnemySpawn("those-guys","infinite",10,1,10,3),
      timedEnemySpawn("baa-baa","infinite",60,1,10,4),
      timedEnemySpawn("pigge","infinite",60,60,120,1),
      timedEnemySpawn("hippoe","infinite",80,60,120,1),
      timedEnemySpawn("gory",4,133.33,60,120,4)
    ];
  } else if(levelName==="Turkey") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,1,10,3),
      timedEnemySpawn("snache","infinite",0,1,10,3),
      timedEnemySpawn("those-guys","infinite",0,1,10,3),
      timedEnemySpawn("baa-baa","infinite",60,1,10,4),
      timedEnemySpawn("pigge","infinite",60,60,120,1),
      timedEnemySpawn("hippoe","infinite",80,60,120,1),
      timedEnemySpawn("jackie-peng","infinite",80,60,120,1),
      timedEnemySpawn("gory","infinite",133.33,60,120,1)
    ];
  } else if(levelName==="Russia") {
    enemySpawns=[
      timedEnemySpawn("snache","infinite",0,1,10,3),
      timedEnemySpawn("those-guys","infinite",0,1,10,3),
      timedEnemySpawn("baa-baa","infinite",0,1,10,3),
      timedEnemySpawn("jackie-peng",1,0,1,1,1),
      baseTriggeredEnemySpawn("gory",2,80,0.25,2,2,1,true)
    ];
  } else if(levelName==="Greece") {
    enemySpawns=[
      timedEnemySpawn("those-guys","infinite",0,1,4,4),
      timedEnemySpawn("pigge",1,10,10,10,1),
      baseTriggeredEnemySpawn("sir-seal",1,93,1,1,1,1,true)
    ];
  } else if(levelName==="Italy") {
    enemySpawns=[
      timedEnemySpawn("hippoe",1,0,1,1,1),
      timedEnemySpawn("pigge",1,60,1,1,1),
      timedEnemySpawn("jackie-peng",1,120,1,1,1),
      timedEnemySpawn("gory",1,180,1,1,1),

    ];
  } else if(levelName==="Monaco") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,1,10,3),
      timedEnemySpawn("snache","infinite",10,1,10,3),
      timedEnemySpawn("those-guys","infinite",20,1,2,3),
      timedEnemySpawn("hippoe",1,40,1,1,1),
      baseTriggeredEnemySpawn("baa-baa","infinite",50,4.3,8,3,1,true),
      baseTriggeredEnemySpawn("jackie-peng","infinite",50,4.3,8,2,1,true)
    ];
  } else if(levelName==="Spain") {
    enemySpawns=[
      timedEnemySpawn("croco",1,0,1,1,1),
      timedEnemySpawn("croco","infinite",10,5.3,8,4),
      timedEnemySpawn("croco","infinite",30,4,8,5),
      baseTriggeredEnemySpawn("croco","infinite",90,4,10,8,1,true),
      baseTriggeredEnemySpawn("sir-seal",1,90,1,1,1,1,true),
      baseTriggeredEnemySpawn("croco","infinite",70,3,8,8,1,true),
      baseTriggeredEnemySpawn("croco","infinite",70,3,3,8,1,true)
    ];
  } else if(levelName==="France") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3.3,13.3,3),
      timedEnemySpawn("snache","infinite",10,6.7,26.7,3),
      timedEnemySpawn("those-guys","infinite",20,12,48,3),
      timedEnemySpawn("croco","infinite",40,20,80,3),
      timedEnemySpawn("gory","infinite",80,30,60,1),
      timedEnemySpawn("sir-seal","infinite",120,30,60,1),
      baseTriggeredEnemySpawn("baa-baa","infinite",50,25.3,101.3,2,1,true)
    ];
  } else if(levelName==="Germany") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3.3,13.3,3),
      timedEnemySpawn("snache","infinite",10,5,6.7,3),
      timedEnemySpawn("those-guys","infinite",20,6.7,10,3),
      timedEnemySpawn("croco","infinite",40,10,20,3),
      timedEnemySpawn("jackie-peng","infinite",80,30,60,1),
      timedEnemySpawn("hippoe","infinite",120,30,60,1),
      timedEnemySpawn("pigge","infinite",120,30,60,1),
      timedEnemySpawn("gory","infinite",160,30,60,1),
      timedEnemySpawn("sir-seal","infinite",200,30,60,1)
    ];
  } else if(levelName==="Denmark") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3.3,30,3),
      timedEnemySpawn("snache","infinite",10,10,20,3),
      timedEnemySpawn("those-guys","infinite",20,10,10,3),
      timedEnemySpawn("croco","infinite",40,10,40,3),
      baseTriggeredEnemySpawn("le-boin",1,90,1,1,1,1,true),
      baseTriggeredEnemySpawn("those-guys",20,90,0.25,0.25,10,1,true),
      baseTriggeredEnemySpawn("those-guys","infinite",90,0.25,1,9,1,true)
    ];
  } else if(levelName==="Greenland") {
    enemySpawns=[
      timedEnemySpawn("those-guys","infinite",0,3.3,13.3,3),
      timedEnemySpawn("pigge",1,0,1,1,1),
      timedEnemySpawn("sir-seal","infinite",60,20,40,1)
    ];
  } else if(levelName==="Canada") {
    enemySpawns=[
      timedEnemySpawn("snache","infinite",10,5,6.67,3),
      timedEnemySpawn("those-guys","infinite",20,6.67,10,3),
      timedEnemySpawn("croco","infinite",40,10,20,3),
      timedEnemySpawn("baa-baa","infinite",60,10,20,3),
      timedEnemySpawn("jackie-peng","infinite",80,30,60,1),
      timedEnemySpawn("hippoe","infinite",120,30,60,1),
      timedEnemySpawn("pigge","infinite",120,30,60,1),
      timedEnemySpawn("sir-seal","infinite",200,30,60,1),
      timedEnemySpawn("gory","infinite",133.33,30,60,4),
      baseTriggeredEnemySpawn("gory",4,50,0.25,0.25,4,1,true)
    ];
  } else if(levelName==="New York") {
    enemySpawns=[
      timedEnemySpawn("snache","infinite",10,5,6.67,3),
      timedEnemySpawn("those-guys","infinite",20,6.67,10,3),
      timedEnemySpawn("croco","infinite",40,10,20,3),
      timedEnemySpawn("baa-baa","infinite",60,10,20,3),
      timedEnemySpawn("jackie-peng","infinite",80,30,60,1),
      timedEnemySpawn("gory","infinite",100,30,60,1),
      timedEnemySpawn("hippoe","infinite",120,30,60,1),
      timedEnemySpawn("pigge","infinite",120,30,60,1),
      timedEnemySpawn("pigge","infinite",133.33,30,60,1),
      timedEnemySpawn("sir-seal","infinite",200,66.67,133.33,1),
      baseTriggeredEnemySpawn("sir-seal",1,90,1,1,1,1,true),
      baseTriggeredEnemySpawn("sir-seal",1,70,1,1,1,1,true),
      baseTriggeredEnemySpawn("sir-seal",1,50,1,1,1,1,true),
      baseTriggeredEnemySpawn("sir-seal",1,30,1,1,1,1,true)
    ];
  } else if(levelName==="Norway") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3.3,13.3,3),
      timedEnemySpawn("snache","infinite",10,5,6.7,3),
      timedEnemySpawn("those-guys","infinite",20,6.7,10,3),
      timedEnemySpawn("croco","infinite",40,10,20,3),
      timedEnemySpawn("baa-baa","infinite",60,10,20,3),
      timedEnemySpawn("jackie-peng","infinite",80,30,60,1),
      timedEnemySpawn("hippoe","infinite",120,30,60,1),
      timedEnemySpawn("pigge","infinite",120,30,60,1),
      timedEnemySpawn("gory","infinite",160,30,60,1),
      timedEnemySpawn("sir-seal","infinite",200,30,60,1)
    ];
  } else if(levelName==="United Kingdom") {
    enemySpawns=[
      timedEnemySpawn("croco","infinite",0,3.3,10,3),
      timedEnemySpawn("those-guys","infinite",10,5,10,3),
      timedEnemySpawn("baa-baa","infinite",20,6.7,10,3),
      timedEnemySpawn("le-boin",1,60,1,1,1),
      timedEnemySpawn("pigge","infinite",180,20,40,1)
    ];
  } else if(levelName==="Bermuda") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,4,13.3,3),
      timedEnemySpawn("snache","infinite",13.3,4,13.3,3),
      timedEnemySpawn("those-guys","infinite",60,4,13.3,3),
      timedEnemySpawn("croco","infinite",80,10,20,3)
    ];
  } else if(levelName==="Jamaica") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3.3,10,3),
      timedEnemySpawn("snache","infinite",13.3,3.3,10,3),
      timedEnemySpawn("those-guys","infinite",60,3.3,10,3),
      timedEnemySpawn("croco","infinite",80,3.3,10,3),
      timedEnemySpawn("baa-baa","infinite",100,3.3,20,3),
      timedEnemySpawn("le-boin",1,100,1,1,1),
      timedEnemySpawn("hippoe","infinite",120,20,40,1),
      timedEnemySpawn("pigge","infinite",120,20,40,1),
      timedEnemySpawn("le-boin","infinite",233.3,133.3,200,1)
    ];
  } else if(levelName==="Colombia") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3.3,10,3),
      timedEnemySpawn("those-guys","infinite",6.7,3.3,10,3),
      timedEnemySpawn("snache","infinite",13.3,3.3,10,3),
      timedEnemySpawn("hippoe","infinite",120,20,40,1),
      timedEnemySpawn("pigge","infinite",120,20,40,1)
    ];
  } else if(levelName==="Brazil") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,10,30,3),
      timedEnemySpawn("those-guys","infinite",0,10,30,3),
      baseTriggeredEnemySpawn("gory",1,99,1,1,1,1,true),
      baseTriggeredEnemySpawn("gory",1,97,1,1,1,1,true),
      baseTriggeredEnemySpawn("those-guys","infinite",95,1,10,3,1,true),
      baseTriggeredEnemySpawn("gory",1,95,1,1,1,1,true),
      baseTriggeredEnemySpawn("gory",1,93,1,1,1,1,true),
      baseTriggeredEnemySpawn("croco","infinite",92,1,10,6,1,true)
    ];
  } else if(levelName==="Argentina") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3,14,3),
      timedEnemySpawn("snache","infinite",0,3,14,3),
      timedEnemySpawn("those-guys","infinite",40,6,14,3),
      timedEnemySpawn("gory","infinite",66.7,66.7,100,1),
      timedEnemySpawn("sir-seal","infinite",86.7,66.7,100,1),
      timedEnemySpawn("jackie-peng","infinite",106.7,66.7,100,1),
      baseTriggeredEnemySpawn("gory",3,80,0.25,0.25,3,1,true),
      baseTriggeredEnemySpawn("jackie-peng",8,60,0.25,0.25,8,1,true),
      baseTriggeredEnemySpawn("sir-seal",4,40,0.25,0.25,4,1,true)
    ];
  } else if(levelName==="Machu Picchu") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3,14,3),
      timedEnemySpawn("snache","infinite",0,3,14,3),
      timedEnemySpawn("those-guys","infinite",40,6,14,3),
      timedEnemySpawn("jackie-peng","infinite",40,20,30,1),
      timedEnemySpawn("gory","infinite",66.7,30,60,1),
      timedEnemySpawn("gory","infinite",80,40,60,1),
      timedEnemySpawn("sir-seal","infinite",86.7,66.7,100,1),
      timedEnemySpawn("le-boin","infinite",100,100,100,1)
    ];
  } else if(levelName==="Easter Island") {
    enemySpawns=[
      timedEnemySpawn("those-guys","infinite",0,1,10,4),
      timedEnemySpawn("croco","infinite",20,10,30,2)
    ];
  } else if(levelName==="Mexico") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3,14,3),
      timedEnemySpawn("snache","infinite",0,3,14,3),
      timedEnemySpawn("those-guys","infinite",40,6,14,3),
      timedEnemySpawn("jackie-peng","infinite",40,20,30,1),
      timedEnemySpawn("gory","infinite",66.7,60,80,1),
      timedEnemySpawn("gory","infinite",80,10,30,1),
      timedEnemySpawn("sir-seal","infinite",86.7,66.7,100,1),
      timedEnemySpawn("le-boin","infinite",100,100,100,1)
    ];
  } else if(levelName==="NASA") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3,20,3),
      timedEnemySpawn("snache","infinite",0,3,20,3),
      timedEnemySpawn("croco","infinite",20,3,20,3),
      timedEnemySpawn("pigge","infinite",30,30,60,1),
      timedEnemySpawn("those-guys","infinite",40,3,20,3),
      timedEnemySpawn("sir-seal","infinite",60,30,60,1)
    ];
  } else if(levelName==="Las Vegas") {
    enemySpawns=[
      timedEnemySpawn("doge","infinite",0,3,14,3),
      timedEnemySpawn("snache","infinite",0,3,14,3),
      timedEnemySpawn("those-guys","infinite",40,6,14,3)
    ];
  } else if(levelName==="Alaska") {
    enemySpawns=[
      timedEnemySpawn("pigge","infinite",99,40,60,1)
    ];
  } else if(levelName==="Hollywood") {
    enemySpawns=[
      timedEnemySpawn("gory","infinite",60,13.3,30,1),
      timedEnemySpawn("sir-seal","infinite",80,40,53.3,1),
      timedEnemySpawn("le-boin","infinite",100,73.3,113.3,1)
    ];
  } else if(levelName==="Floating Continent") {
    enemySpawns=[
      timedEnemySpawn("those-guys","infinite",0,0,0.1,1),
      timedEnemySpawn("hippoe","infinite",0,1,2,1),
      timedEnemySpawn("jackie-peng","infinite",0,1,2,1),
      timedEnemySpawn("gory","infinite",60,13.3,30,1),
      timedEnemySpawn("sir-seal","infinite",80,26.7,53.3,1),
      timedEnemySpawn("le-boin","infinite",100,53.3,100,1)
    ];
  }
  const newEnemyWaves = {
    Greenland: [
      timedEnemySpawn("b-b-bunny","infinite",20,2,10,2),
      timedEnemySpawn("b-b-bunny","infinite",40,2,10,2),
      baseTriggeredEnemySpawn("b-b-bunny","infinite",99,2,10,2,1,true)
    ],
    Bermuda: [
      timedEnemySpawn("b-b-bunny","infinite",100,10,20,3),
      baseTriggeredEnemySpawn("kang-roo",1,99,1,1,1,1,true)
    ],
    Jamaica: [
      timedEnemySpawn("b-b-bunny","infinite",100,3.3,13.3,3)
    ],
    Colombia: [
      timedEnemySpawn("b-b-bunny","infinite",100,3.3,13.3,3),
      timedEnemySpawn("kang-roo",1,100,1,1,1),
      timedEnemySpawn("kang-roo",1,166.7,1,1,1)
    ],
    Brazil: [
      timedEnemySpawn("squire-rel","infinite",30,10,30,3),
      baseTriggeredEnemySpawn("mooth",1,92,1,1,1,1,true)
    ],
    Argentina: [
      timedEnemySpawn("squire-rel","infinite",80,6,14,3)
    ],
    "Machu Picchu": [
      timedEnemySpawn("squire-rel","infinite",80,6,14,3),
      baseTriggeredEnemySpawn("kang-roo",1,80,1,1,1,1,true),
      baseTriggeredEnemySpawn("kang-roo",1,60,1,1,1,1,true)
    ],
    "Easter Island": [
      timedEnemySpawn("squire-rel","infinite",0,1,16.7,3),
      timedEnemySpawn("one-horn",1,0,1,1,1)
    ],
    Mexico: [
      timedEnemySpawn("squire-rel","infinite",80,6,14,3),
      timedEnemySpawn("kang-roo",1,140,1,1,1),
      baseTriggeredEnemySpawn("kang-roo",1,50,1,1,1,1,true),
      baseTriggeredEnemySpawn("kang-roo",1,50,1,1,1,1,true)
    ],
    "Las Vegas": [
      baseTriggeredEnemySpawn("teacher-bear",1,99,1,1,1,1,true),
      baseTriggeredEnemySpawn("squire-rel","infinite",99,1,2,4,1,true)
    ],
    NASA: [
      timedEnemySpawn("b-b-bunny","infinite",20,3,20,3),
      timedEnemySpawn("one-horn",1,20,1,1,1),
      timedEnemySpawn("b-b-bunny","infinite",90,30,60,2),
      baseTriggeredEnemySpawn("one-horn",1,80,1,1,1,1,true),
      baseTriggeredEnemySpawn("one-horn",1,60,1,1,1,1,true)
    ],
    Alaska: [
      timedEnemySpawn("squire-rel",20,0,0.7,1,10),
      timedEnemySpawn("teacher-bear",2,100,100,133.3,2),
      baseTriggeredEnemySpawn("teacher-bear",1,99,1,1,1,1,true),
      baseTriggeredEnemySpawn("squire-rel","infinite",99,3.3,10,3,1,true),
      baseTriggeredEnemySpawn("b-b-bunny","infinite",99,20,40,2,1,true),
      baseTriggeredEnemySpawn("mooth",1,90,1,1,1,1,true)
    ],
    Hollywood: [
      timedEnemySpawn("kang-roo","infinite",120,43.3,80,1),
      timedEnemySpawn("mooth",1,140,1,1,1)
    ],
    "Floating Continent": [
      timedEnemySpawn("kang-roo","infinite",120,30,50,1),
      timedEnemySpawn("one-horn","infinite",140,66.7,86.7,1),
      timedEnemySpawn("teacher-bear","infinite",160,133.3,266.7,1)
    ],
    Moon: [
      timedEnemySpawn("kang-roo","infinite",120,30,50,1),
      timedEnemySpawn("the-face",1,0,1,1,1)
    ]
  };
  enemySpawns.push(...(newEnemyWaves[levelName]||[]));

  if(currentChapter===2) {
    enemySpawns=enemySpawns.map(rule=>({
      ...rule,
      intervalMin:Math.max(1,Number(rule.intervalMin||5)*0.94),
      intervalMax:Math.max(1,Number(rule.intervalMax||7)*0.98),
      maxAlive:Math.min(5,Math.max(1,Number(rule.maxAlive)||1))
    }));
    if(levelName==="Easter Island") {
      enemySpawns=[
        timedEnemySpawn("those-guys",8,0,1,10,3),
        timedEnemySpawn("squire-rel",8,0,1,16.67,3),
        timedEnemySpawn("one-horn",1,0,1,1,1),
        timedEnemySpawn("croco",5,20,10,30,2),
        baseTriggeredEnemySpawn("one-horn",1,80,1,1,1,1,true)
      ];
    }
    if(levelName==="Moon") {
      enemySpawns=[
        timedEnemySpawn("dark-emperor-nyandam",1,0,1,1,1),
        timedEnemySpawn("those-guys",8,0,4.5,8.5,3),
        timedEnemySpawn("croco",8,5,8,18,2),
        timedEnemySpawn("squire-rel",8,5,8,20,2),
        timedEnemySpawn("jackie-peng",3,25,24,45,2),
        timedEnemySpawn("hippoe",2,50,35,50,1),
        timedEnemySpawn("one-horn",1,90,90,110,1),
        timedEnemySpawn("croco",5,100,6,10,2),
        timedEnemySpawn("squire-rel",5,130,8,14,2)
      ];
    }
  }


  if(currentChapter===3&&levelName==="Moon") {
    enemySpawns=[
      timedEnemySpawn("those-guys",80,0,0.1,1,6),
      timedEnemySpawn("kang-roo",80,0,13.3,60,1),
      timedEnemySpawn("sir-seal",80,0,10,40,1),
      timedEnemySpawn("croco",80,20,0.3,1.3,3),
      timedEnemySpawn("b-b-bunny",80,20,0.3,1.3,2),
      timedEnemySpawn("mooth",80,40,60,80,1),
      baseTriggeredEnemySpawn("gory",80,99,6.7,20,1),
      baseTriggeredEnemySpawn("pigge",80,99,6.7,20,1),
      baseTriggeredEnemySpawn("those-guys",80,99,0.7,2,6),
      baseTriggeredEnemySpawn("mooth",4,99,0.1,0.1,4),
      baseTriggeredEnemySpawn("kang-roo",6,99,0.1,4,6),
      baseTriggeredEnemySpawn("sir-seal",6,99,4,13.3,6),
      baseTriggeredEnemySpawn("gory",10,99,0.1,1.3,8),
      baseTriggeredEnemySpawn("teacher-bun-bun",1,70,1,1,1,1,true)
    ];
  }

  return {
    name:levelName,
    background:"background.png",
    enemyBase:"enemybase.png",
    enemyBaseHealth,
    catBaseHealth:1000,
    maxEnemies:currentChapter===3&&levelName==="Moon"
      ? 8
      : currentChapter===2
        ? (levelName==="Moon"?12:Math.min(10,Math.max(6,(EOC1_MAX_ENEMIES[levelName]||6)+1)))
        : (EOC1_MAX_ENEMIES[levelName]||6),
    maxTotalSpawns:currentChapter===3&&levelName==="Moon"
      ? 120
      : currentChapter===2
        ? (levelName==="Moon"?36:Math.min(30,20+Math.floor(Math.max(0,stageIndex)/4)))
        : (stageIndex<=0?18:Math.min(28,18+Math.floor(stageIndex/5))),
    initialSpawnDelay:stageIndex<=0?2:0,
    enemySpawns
  };
}
function normalizeBattleLevelConfig(raw,levelName="Korea") {
  const defaults=defaultBattleLevelConfig(levelName);
  const data=raw && typeof raw==="object" ? raw : {};
  const initialSpawnDelay=Math.max(0,Number.isFinite(Number(data.initialSpawnDelay))?Number(data.initialSpawnDelay):defaults.initialSpawnDelay);
  const sourceRules=(Array.isArray(data.enemySpawns)?data.enemySpawns:defaults.enemySpawns)
    .filter(rule=>battleUnitKey(rule&& (rule.enemy||rule.type) || "doge")!=="titan-cat");
  const enemySpawns=sourceRules.filter(rule=>rule&&typeof rule==="object").map((rule,index)=>{
    const enemy=battleUnitKey(rule.enemy||rule.type||"doge")||"doge";
    const requestedAmount=Number(rule.amount ?? rule.count);
    const requestedInfinite=rule.infinite===true||String(rule.amount??rule.count??"").toLowerCase()==="infinite"||String(rule.amount??rule.count??"")==="∞";
    const startTime=Math.max(0,Number.isFinite(Number(rule.startTime))?Number(rule.startTime):initialSpawnDelay);
    const intervalMin=Math.max(0.1,Number.isFinite(Number(rule.intervalMin))?Number(rule.intervalMin):5.5);
    const intervalMax=Math.max(intervalMin,Number.isFinite(Number(rule.intervalMax))?Number(rule.intervalMax):intervalMin);
    const rawChance=Number(rule.spawnChance ?? rule.randomRate ?? 1);
    const spawnChance=Math.max(0,Math.min(1,Number.isFinite(rawChance)?rawChance:1));
    const maxAlive=Math.max(1,Math.floor(Number.isFinite(Number(rule.maxAlive))?Number(rule.maxAlive):3));
    // Convert every endless rule into two manageable batches, with a hard per-stage budget below.
    const infinite=false;
    const amount=requestedInfinite
      ? Math.max(maxAlive,Math.min(8,maxAlive*2))
      : Math.max(0,Math.floor(Number.isFinite(requestedAmount)?requestedAmount:10));
    const rawBasePercent=rule.baseHealthPercent;
    const baseHealthPercent=rawBasePercent===undefined||rawBasePercent===null
      ? null
      : Math.max(1,Math.min(99,Number.isFinite(Number(rawBasePercent))?Number(rawBasePercent):90));
    const rawFallback=rule.fallbackAfterSeconds;
    const fallbackAfterSeconds=rawFallback===undefined||rawFallback===null
      ? null
      : Math.max(0,Number.isFinite(Number(rawFallback))?Number(rawFallback):0);
    return {
      id:index,enemy,amount,infinite,startTime,intervalMin,intervalMax,spawnChance,maxAlive,
      baseHealthPercent,fallbackAfterSeconds,priority:rule.priority===true,spawned:0,triggered:baseHealthPercent===null,
      nextAttemptAt:baseHealthPercent===null?startTime:Infinity
    };
  });
  const positive=(value,fallback)=>Number.isFinite(Number(value))&&Number(value)>0?Number(value):fallback;
  const safeAssetFile=(value,fallback)=>{
    const file=String(value||"").trim();
    return /^[a-z0-9][a-z0-9._-]*\.(?:png|webp|svg)$/i.test(file) ? file : fallback;
  };
  return {
    name:String(data.name||levelName),
    background:safeAssetFile(data.background||data.backgroundFile,defaults.background),
    enemyBase:safeAssetFile(data.enemyBase||data.enemyBaseFile,defaults.enemyBase),
    enemyBaseHealth:positive(data.enemyBaseHealth,defaults.enemyBaseHealth),
    catBaseHealth:positive(data.catBaseHealth,defaults.catBaseHealth)+(baseUpgradeLevel("catBaseHealth")-1)*1000,
    maxEnemies:Math.max(1,Math.floor(positive(data.maxEnemies,defaults.maxEnemies||6))),
    maxTotalSpawns:Math.max(1,Math.floor(positive(data.maxTotalSpawns,defaults.maxTotalSpawns||18))),
    cameraZoomMin:Math.max(0.8,Math.min(1.4,positive(data.cameraZoomMin,enemySpawns.some(rule=>["the-face","teacher-bear","mooth","one-horn","le-boin","kang-roo"].includes(rule.enemy))?0.9:0.95))),
    cameraZoomMax:Math.max(1.05,Math.min(2,positive(data.cameraZoomMax,enemySpawns.some(rule=>["the-face","teacher-bear","mooth","one-horn","le-boin","kang-roo"].includes(rule.enemy))?1.48:1.7))),
    cameraZoomStart:Math.max(0.8,Math.min(2,positive(data.cameraZoomStart,enemySpawns.some(rule=>["the-face","teacher-bear","mooth","one-horn","le-boin","kang-roo"].includes(rule.enemy))?1.16:1.24))),
    initialSpawnDelay,enemySpawns
  };
}
async function loadBattleLevelConfig() {
  if(battleLevelConfigPromise) return battleLevelConfigPromise;
  const levels=chapterStageList(currentChapter);
  const selected=levels[selectedLevelIndex]||levels[0];
  battleLevelName=selected.name;
  battleLevelConfigPromise=(async()=>{
    let data=null;
    if(currentChapter===1) {
      try {
        const levelStatsName=battleLevelName==="The Great Abyss"?"Maldives":battleLevelName==="Floating Continent"?"Hawaii":battleLevelName;
        const path="Levels/"+encodeURIComponent(levelStatsName)+"/stats.json";
        const response=await fetch(new URL(path,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
        if(response.ok) data=await response.json();
      } catch(error) {
        console.warn("Battle Cats level stats could not load; using defaults:",battleLevelName,error);
      }
    }
    battleLevelConfig=normalizeBattleLevelConfig(data,battleLevelName);
    if(battleState) {
      battleState.levelName=battleLevelName;
      battleState.levelConfig=battleLevelConfig;
      battleState.cameraZoomMin=battleLevelConfig.cameraZoomMin;
      battleState.cameraZoomMax=Math.max(battleLevelConfig.cameraZoomMin+0.05,battleLevelConfig.cameraZoomMax);
      battleState.cameraZoom=Math.max(battleState.cameraZoomMin,Math.min(battleState.cameraZoomMax,battleLevelConfig.cameraZoomStart));
      battleState.spawnRules=battleLevelConfig.enemySpawns.map(rule=>({...rule,spawned:0,triggered:rule.baseHealthPercent===null,nextAttemptAt:rule.baseHealthPercent===null?rule.startTime:Infinity}));
      battleState.enemyBaseHp=battleLevelConfig.enemyBaseHealth;
      battleState.enemyBaseMaxHp=battleLevelConfig.enemyBaseHealth;
      battleState.catBaseHp=battleLevelConfig.catBaseHealth;
      battleState.catBaseMaxHp=battleLevelConfig.catBaseHealth;
      battleState.levelReady=false;
      applyBattleLevelVisuals();
      updateFightUI();
    }
    return battleLevelConfig;
  })();
  return battleLevelConfigPromise;
}
function createBattleEnemy(enemyType,key,x,frameAt=0,options={}) {
  const type=battleUnitKey(enemyType||"doge");
  if(type==="titan-cat"&&!options.adminCat) return null;
  const unitLevel=Math.max(1,Math.min(20,Math.floor(Number(options.level)||1)));
  const stats=options.adminCat
    ? battleUnitStats({...options.unit,kind:"doge",enemyType:type,isCatUnit:true,level:unitLevel})
    : battleUnitStats(type);
  if(options.adminCat&&options.unnerfedLizard&&type==="lizard-cat") {
    const multiplier=1+Math.max(0,unitLevel-1)*0.15;
    stats.health=Math.round(800*multiplier);stats.damage=Math.round(350*multiplier);stats.price=10;
    stats.speed=10;stats.range=400;stats.recharge=0;stats.attackCooldown=4.3;
  }
  return {
    key,kind:"doge",enemyType:type,unitId:options.adminCat?options.unit?.id:undefined,
    isAdminCat:Boolean(options.adminCat),isCatUnit:Boolean(options.adminCat),level:unitLevel,
    x,hp:stats.health,maxHp:stats.health,attackPower:stats.damage,speed:stats.speed,
    statsSnapshot:{...stats},baseSpeed:stats.speed,range:stats.range,spriteChangeSpeed:stats.spriteChangeSpeed,walkSpriteChangeSpeed:stats.walkSpriteChangeSpeed,
    attackCooldown:stats.attackCooldown,attackWindup:stats.attackWindup,attackIntervalScale:0.9+Math.random()*0.2,hasEnteredCombatRange:false,nextAttackAt:0,currentTargetKey:"",areaAttack:Number(stats.areaAttack)||0,
    mode:"moving",attackTimer:0,animUntil:0,attackEndsAt:0,hitUntil:0,frameAt,killReward:stats.killReward,
    knockbackThresholdPercent:stats.knockbackThresholdPercent,
    knockbackDurationSetting:stats.knockbackDuration,knockbackDistanceSetting:stats.knockbackDistance,
    knockbackLimit:stats.knockbackCount,knockbackCount:0,
    nextKnockbackHp:stats.health*(1-stats.knockbackThresholdPercent/100),queuedKnockbacks:0,
    walkStartedAt:battleState?battleState.elapsed:0,attackStartedAt:0
  };
}
function createBattleState() {
  const selected=(currentChapter===3?EMPIRE_CHAPTER_THREE:currentChapter===2?EMPIRE_CHAPTER_TWO:EMPIRE_CHAPTER_ONE)[selectedLevelIndex]||
    (currentChapter===3?EMPIRE_CHAPTER_THREE:currentChapter===2?EMPIRE_CHAPTER_TWO:EMPIRE_CHAPTER_ONE)[0];
  const defaults=defaultBattleLevelConfig(selected.name);
  const walletLevel=baseUpgradeLevel("workerCatWallet");
  const efficiencyLevel=baseUpgradeLevel("workerCatEfficiency");
  return {
    elapsed:0,money:50,maxMoney:150+(walletLevel-1)*100,
    baseIncomePerSecond:2.6+(efficiencyLevel-1)*3,
    playerUnits:[],enemies:[],speedMultiplier:1,cameraZoom:1.22,cameraZoomMin:0.95,cameraZoomMax:1.7,cameraPanX:0,cameraEdgeDirection:0,
    nextEnemySpawn:defaults.initialSpawnDelay,
    enemyBaseHp:defaults.enemyBaseHealth,enemyBaseMaxHp:defaults.enemyBaseHealth,
    catBaseHp:defaults.catBaseHealth,catBaseMaxHp:defaults.catBaseHealth,
    cooldowns:{},cooldownWasActive:{},nextUnitKey:1,nextEnemyKey:1,ended:"",workerLevel:1,
    walletAvailabilityInitialized:false,walletWasAvailable:false,
    adminInfiniteMoney:false,adminInstantRecharge:false,adminGodMode:false,adminMoneyOriginal:null,
    deathSouls:[],nextDeathSoulKey:1,
    paused:false,levelName:selected.name,levelConfig:defaults,spawnRules:[],levelReady:false
  };
}
async function fetchBattleAtlasDataUri(path) {
  const response=await fetch(new URL(path,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
  if(!response.ok) throw new Error("HTTP "+response.status+" loading "+path);
  const bytes=new Uint8Array(await response.arrayBuffer());
  let binary="";
  for(let offset=0;offset<bytes.length;offset+=0x8000) {
    binary+=String.fromCharCode(...bytes.subarray(offset,Math.min(bytes.length,offset+0x8000)));
  }
  const mime=String(response.headers.get("content-type")||"image/png").split(";")[0];
  return "data:"+mime+";base64,"+btoa(binary);
}
function lizardAttackCompositeSource(atlasSource,cells,bodyIndex,projectileIndex,atlasSize={width:384,height:128}) {
  const body=cells&&cells[bodyIndex];
  const projectile=cells&&cells[projectileIndex];
  if(!Array.isArray(body)||!Array.isArray(projectile)) return "";
  const [bx,by,bw,bh]=body;
  const [px,py,pw,ph]=projectile;
  const projectileLayout={
    9:{x:32,y:28,width:38,height:16},
    8:{x:31,y:25,width:39,height:24},
    7:{x:30,y:22,width:41,height:29}
  }[projectileIndex]||{x:30,y:24,width:40,height:24};
  const {x,y,width,height}=projectileLayout;
  const image='<image href="'+atlasSource+'" x="0" y="0" width="'+Number(atlasSize.width||384)+'" height="'+Number(atlasSize.height||128)+'" preserveAspectRatio="none"/>';
  const bodyCrop='<svg x="0" y="0" width="56" height="56" viewBox="'+bx+' '+by+' '+bw+' '+bh+'" preserveAspectRatio="none">'+image+'</svg>';
  const projectileCrop='<svg x="'+x+'" y="'+y+'" width="'+width+'" height="'+height+'" viewBox="'+px+' '+py+' '+pw+' '+ph+'" preserveAspectRatio="none">'+image+'</svg>';
  const svg='<svg xmlns="http://www.w3.org/2000/svg" width="72" height="56" viewBox="0 0 72 56">'+bodyCrop+projectileCrop+'</svg>';
  return 'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
async function expandBattleAtlasFrameAssets(data) {
  if(!data||typeof data!=="object") return data;
  const pathLists=[
    data.moving,
    data.idleFrames,
    data.attacks,
    data.attackFrames,
    data.damagedFrames,
    data.knockbackFrames
  ];
  const singlePaths=[data.idle,data.attack,data.attackSprite,data.damaged];
  const allPaths=[...pathLists.flatMap(list=>Array.isArray(list)?list:[]),...singlePaths]
    .filter(path=>typeof path==="string"&&path.includes("#frame="));
  if(!allPaths.length) return data;
  const atlasPaths=[...new Set(allPaths.map(path=>path.split("#frame=")[0]))];
  try {
    const atlases=new Map();
    await Promise.all(atlasPaths.map(async atlasPath=>{
      const image=await new Promise((resolve,reject)=>{
        const atlas=new Image();
        atlas.crossOrigin="anonymous";
        atlas.decoding="async";
        atlas.onload=()=>resolve(atlas);
        atlas.onerror=()=>reject(new Error("Could not load sprite sheet: "+atlasPath));
        atlas.src=battleAssetUrl(atlasPath);
      });
      atlases.set(atlasPath,image);
    }));
    const frames=new Map();
    const extractFrame=path=>{
      if(typeof path!=="string"||!path.includes("#frame=")) return path;
      if(frames.has(path)) return frames.get(path);
      const match=path.match(/#frame=(\d+),(\d+),(\d+),(\d+)$/);
      if(!match) return path;
      const atlasPath=path.split("#frame=")[0];
      const atlas=atlases.get(atlasPath);
      if(!atlas) return path;
      const sx=Number(match[1]),sy=Number(match[2]),sw=Number(match[3]),sh=Number(match[4]);
      if(sw<=0||sh<=0||sx<0||sy<0||sx+sw>atlas.naturalWidth||sy+sh>atlas.naturalHeight) {
        throw new Error("Sprite sheet frame is outside its image: "+path);
      }
      const canvas=document.createElement("canvas");
      canvas.width=sw;
      canvas.height=sh;
      const context=canvas.getContext("2d");
      if(!context) throw new Error("Could not create sprite frame canvas");
      context.imageSmoothingEnabled=true;
      context.drawImage(atlas,sx,sy,sw,sh,0,0,sw,sh);
      const frameUrl=canvas.toDataURL("image/png");
      frames.set(path,frameUrl);
      return frameUrl;
    };
    return {
      ...data,
      moving:Array.isArray(data.moving)?data.moving.map(extractFrame):data.moving,
      idleFrames:Array.isArray(data.idleFrames)?data.idleFrames.map(extractFrame):data.idleFrames,
      attacks:Array.isArray(data.attacks)?data.attacks.map(extractFrame):data.attacks,
      attackFrames:Array.isArray(data.attackFrames)?data.attackFrames.map(extractFrame):data.attackFrames,
      damagedFrames:Array.isArray(data.damagedFrames)?data.damagedFrames.map(extractFrame):data.damagedFrames,
      knockbackFrames:Array.isArray(data.knockbackFrames)?data.knockbackFrames.map(extractFrame):data.knockbackFrames,
      idle:extractFrame(data.idle),
      attack:extractFrame(data.attack),
      attackSprite:extractFrame(data.attackSprite),
      damaged:extractFrame(data.damaged)
    };
  } catch(error) {
    console.warn("Sprite sheet frame extraction failed; keeping manifest frame paths:",error);
    return data;
  }
}
function loadBattleAssetManifests() {
  if(battleAssetsPromise) return battleAssetsPromise;
  BATTLE_UNIT_STATS_BY_ID.clear();
  const assetRequests=[["cat","Cats/cat/assets.json"],["doge","enemys/doge/assets.json"],["snache","enemys/snache/assets.json"],["those-guys","enemys/those-guys/assets.json"],["hippoe","enemys/hippoe/assets.json"],["pigge","enemys/pigge/assets.json"],["jackie-peng","enemys/jackie-peng/assets.json"],["mooth","enemys/Mooth/assets.json"],["dark-emperor-nyandam","enemys/dark emperor nyandam/assets.json"]];
  const statRequests=[];
  save.units.forEach(unit=>{
    const key=battleUnitKey(unit);
    const folder=unit.assetFolder||unit.spriteFolder||key;
    statRequests.push({id:String(unit.id),key,path:unit.statsPath||"Cats/"+folder+"/stats.json"});
    if(key!=="cat"&&key!=="doge") {
      if(!assetRequests.some(([kind])=>kind===key)) {
        assetRequests.push([key,unit.assetsPath||"Cats/"+folder+"/assets.json"]);
      }
      if(!BATTLE_ASSETS[key]) BATTLE_ASSETS[key]={moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:8,attackDuration:0,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/"+folder+"/slot.png"};
    }
  });
  const assetJobs=assetRequests.map(async([kind,path])=>{
    try {
      const response=await fetch(new URL(path,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
      if(!response.ok) return;
      let data=await response.json();
      if(kind==="fish-cat"||kind==="bird-cat") data=await expandBattleAtlasFrameAssets(data);
      const current=BATTLE_ASSETS[kind]||(BATTLE_ASSETS[kind]={moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:8,attackDuration:0,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"Cats/"+kind+"/slot.svg"});
      if(Array.isArray(data.frameCells)&&(Array.isArray(data.atlasParts)||typeof data.atlasImage==="string")) {
        try {
          const atlasSource=Array.isArray(data.atlasParts)
            ? "data:image/png;base64,"+(await Promise.all(data.atlasParts.map(async partPath=>{
                const atlasResponse=await fetch(new URL(partPath,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
                if(!atlasResponse.ok) throw new Error("HTTP "+atlasResponse.status+" loading "+partPath);
                return (await atlasResponse.text()).trim();
              }))).join("")
            : await fetchBattleAtlasDataUri(data.atlasImage);
          const framePath=index=>atlasSource+"#frame="+data.frameCells[index].join(",");
          if(Array.isArray(data.walkFrames)) data.moving=data.walkFrames.map(framePath);
          if(Array.isArray(data.attackFrames)) data.attackFrames=data.attackFrames.map(framePath);
          if(kind==="lizard-cat"&&Array.isArray(data.attackBodyFrames)&&Array.isArray(data.projectileFrames)) {
            data.attackFrames=data.attackBodyFrames.map((bodyIndex,index)=>
              lizardAttackCompositeSource(atlasSource,data.frameCells,bodyIndex,data.projectileFrames[index],data.atlasSize)
            ).filter(Boolean);
          }
          if(Number.isInteger(data.hurtFrame)) {
            data.damagedFrames=[framePath(data.hurtFrame)];
            data.knockbackFrames=[framePath(data.hurtFrame)];
            data.damaged=data.damagedFrames[0];
          }
          data.idle=data.moving?.[0]||data.idle;
        } catch(error) { console.warn("Cat sprite atlas could not be assembled:",path,error); }
      }
      if(Array.isArray(data.moving)&&data.moving.length) current.moving=data.moving;
      if(Array.isArray(data.idleFrames)&&data.idleFrames.length) current.idleFrames=data.idleFrames;
      if(Array.isArray(data.attackFrames)&&data.attackFrames.length) current.attacks=data.attackFrames;
      else if(Array.isArray(data.attacks)&&data.attacks.length) current.attacks=data.attacks;
      if(typeof data.attackSprite==="string") current.attackSprite=data.attackSprite;
      if(Number.isFinite(Number(data.attackFrameRate))&&Number(data.attackFrameRate)>=1) current.attackFrameRate=Math.max(1,Math.min(30,Number(data.attackFrameRate)));
      if(Number.isFinite(Number(data.attackDuration))&&Number(data.attackDuration)>=0.1) current.attackDuration=Math.min(5,Number(data.attackDuration));
      if(Array.isArray(data.damagedFrames)) current.damagedFrames=data.damagedFrames;
      if(Array.isArray(data.knockbackFrames)) current.knockbackFrames=data.knockbackFrames;
      if(data.idle) current.idle=data.idle;
      if(data.attack) current.attack=data.attack;
      if(data.damaged) current.damaged=data.damaged;
      if(data.slot) current.slot=data.slot;
      if(data.upgrade) current.upgrade=data.upgrade;
    } catch(error) { console.warn("Battle Cats sprite manifest could not load:",path,error); }
  });
  const statJobs=statRequests.map(async({id,key,path})=>{
    try {
      const response=await fetch(new URL(path,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
      if(!response.ok) return;
      const data=await response.json();
      if(data&&typeof data==="object") {
        BATTLE_UNIT_STATS_BY_ID.set(id,{...(BATTLE_UNIT_STATS[key]||{}),...data});
      }
    } catch(error) { console.warn("Battle Cats unit stats could not load:",path,error); }
  });
  battleAssetsPromise=Promise.all([...assetJobs,...statJobs]).then(async()=>{
    await loadBattleLevelConfig();
    const enemyTypes=[...new Set((battleLevelConfig?.enemySpawns||[]).map(rule=>battleUnitKey(rule.enemy)))].filter(type=>type!=="doge");
    await Promise.all(enemyTypes.map(async type=>{
      const enemyFolder=battleEnemyFolder(type);
      if(!BATTLE_ASSETS[type]) BATTLE_ASSETS[type]={moving:[],attacks:[],attack:"",damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"enemys/"+enemyFolder+"/slot.png"};
      const current=BATTLE_ASSETS[type];
      const jobs=[
        (async()=>{
          const path="enemys/"+enemyFolder+"/assets.json";
          try {
            const response=await fetch(new URL(path,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
            if(!response.ok) return;
            let data=await response.json();
            if(Array.isArray(data.frameCells)&&(Array.isArray(data.atlasParts)||typeof data.atlasImage==="string")) {
              const atlasSource=Array.isArray(data.atlasParts)
                ? "data:image/png;base64,"+(await Promise.all(data.atlasParts.map(async partPath=>{
                    const atlasResponse=await fetch(new URL(partPath,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
                    if(!atlasResponse.ok) throw new Error("HTTP "+atlasResponse.status+" loading "+partPath);
                    return (await atlasResponse.text()).trim();
                  }))).join("")
                : await fetchBattleAtlasDataUri(data.atlasImage);
              const framePath=index=>atlasSource+"#frame="+data.frameCells[index].join(",");
              if(Array.isArray(data.walkFrames)) data.moving=data.walkFrames.map(framePath);
              if(Array.isArray(data.attackFrames)) data.attackFrames=data.attackFrames.map(framePath);
              if(Number.isInteger(data.hurtFrame)) {
                data.damagedFrames=[framePath(data.hurtFrame)];
                data.knockbackFrames=[framePath(data.hurtFrame)];
                data.damaged=data.damagedFrames[0];
              }
              data.idle=data.moving?.[0]||data.idle;
            }
            if(Array.isArray(data.moving)&&data.moving.length) current.moving=data.moving;
      if(Array.isArray(data.idleFrames)&&data.idleFrames.length) current.idleFrames=data.idleFrames;
            if(Array.isArray(data.attackFrames)&&data.attackFrames.length) current.attacks=data.attackFrames;
      else if(Array.isArray(data.attacks)&&data.attacks.length) current.attacks=data.attacks;
      if(typeof data.attackSprite==="string") current.attackSprite=data.attackSprite;
      if(Number.isFinite(Number(data.attackFrameRate))&&Number(data.attackFrameRate)>=1) current.attackFrameRate=Math.max(1,Math.min(30,Number(data.attackFrameRate)));
      if(Number.isFinite(Number(data.attackDuration))&&Number(data.attackDuration)>=0.1) current.attackDuration=Math.min(5,Number(data.attackDuration));
            if(Array.isArray(data.damagedFrames)) current.damagedFrames=data.damagedFrames;
            if(Array.isArray(data.knockbackFrames)) current.knockbackFrames=data.knockbackFrames;
            if(data.idle) current.idle=data.idle;
            if(data.attack) current.attack=data.attack;
            if(data.damaged) current.damaged=data.damaged;
            if(data.slot) current.slot=data.slot;
          } catch(error) { console.warn("Enemy sprite manifest could not load:",path,error); }
        })(),
        (async()=>{
          const path="enemys/"+enemyFolder+"/stats.json";
          try {
            const response=await fetch(new URL(path,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
            if(!response.ok) return;
            const data=await response.json();
            if(data&&typeof data==="object") BATTLE_UNIT_STATS[type]={...(BATTLE_UNIT_STATS[type]||{}),...data};
          } catch(error) { console.warn("Enemy stats could not load:",path,error); }
        })()
      ];
      await Promise.all(jobs);
    }));
    const spriteKeys=new Set([...save.units.map(unit=>battleUnitKey(unit)),...enemyTypes]);
    await Promise.all([...spriteKeys].map(async key=>{
      if(BATTLE_ASSETS[key]) BATTLE_ASSETS[key]=await expandBattleAtlasFrameAssets(BATTLE_ASSETS[key]);
    }));
    await preloadBattleManifestSprites();
    if(battleState) {
      for(const entity of [...battleState.playerUnits,...battleState.enemies]) {
        const unit=entity.kind==="cat"
          ? save.units.find(item=>String(item.id)===String(entity.unitId))||entity
          : entity.isAdminCat ? {...entity,kind:"doge",isCatUnit:true,level:entity.level}
          : (entity.enemyType||"doge");
        applyBattleStatsToEntity(entity,unit);
        updateBattleEntityView(entity);
      }
      battleState.levelReady=true;
    }
    if(scene==="fight") {
      stage.querySelectorAll("[data-battle-slot]").forEach(button=>{
        const unit=save.units.find(item=>String(item.id)===button.dataset.battleSlot);
        const img=button.querySelector("img");
        if(img&&unit) img.src=battleSlotImage(unit);
      });
      updateFightUI();
    }
  }).catch(error=>{
    console.warn("Battle Cats battle assets failed to initialize:",error);
    if(battleState) battleState.levelReady=true;
  });
  return battleAssetsPromise;
}
async function preloadBattleManifestSprites() {
  const paths=new Set();
  const activeKeys=new Set(save.units.map(unit=>battleUnitKey(unit)));
  for(const rule of battleLevelConfig?.enemySpawns||[]) activeKeys.add(battleUnitKey(rule.enemy));
  for(const entity of [...(battleState?.playerUnits||[]),...(battleState?.enemies||[])]) {
    activeKeys.add(battleUnitKey(entity.kind==="cat" ? save.units.find(unit=>String(unit.id)===String(entity.unitId))||entity : entity.enemyType||"doge"));
  }
  for(const key of activeKeys) {
    const assets=BATTLE_ASSETS[key]; if(!assets) continue;
    for(const field of ["moving","idleFrames","attacks","damagedFrames","knockbackFrames"]) {
      for(const path of Array.isArray(assets[field])?assets[field]:[]) if(typeof path==="string"&&path) paths.add(path);
    }
    for(const field of ["idle","attack","attackSprite","damaged"]) if(typeof assets[field]==="string"&&assets[field]) paths.add(assets[field]);
  }
  const jobs=[];
  for(const path of paths) {
    const url=battleAssetUrl(path); if(!url) continue;
    if(BATTLE_SPRITE_PRELOAD_CACHE.has(url)) { jobs.push(BATTLE_SPRITE_PRELOAD_CACHE.get(url)); continue; }
    const promise=new Promise(resolve=>{
      const attempt=retry=>{
        const image=new Image();
        image.decoding="async";
        image.onload=async()=>{try{if(typeof image.decode==="function") await image.decode();}catch{} resolve(true);};
        image.onerror=()=>{
          if(retry<1&&!url.startsWith("data:")) {
            let retryUrl=url;
            try{const parsed=new URL(url);parsed.searchParams.set("spriteRetry","1");retryUrl=parsed.href;}catch{}
            const retryImage=new Image();
            retryImage.decoding="async";
            retryImage.onload=async()=>{try{if(typeof retryImage.decode==="function") await retryImage.decode();}catch{} resolve(true);};
            retryImage.onerror=()=>{BATTLE_SPRITE_PRELOAD_CACHE.delete(url);console.warn("Battle sprite preload failed after retry:",url);resolve(false);};
            retryImage.src=retryUrl;
            return;
          }
          BATTLE_SPRITE_PRELOAD_CACHE.delete(url);
          console.warn("Battle sprite preload failed:",url);
          resolve(false);
        };
        image.src=url;
      };
      attempt(0);
    });
    BATTLE_SPRITE_PRELOAD_CACHE.set(url,promise);
    jobs.push(promise);
  }
  return Promise.allSettled(jobs);
}
function battleAssetUrl(path) {
  if (!path) return "";
  try {
    const url=new URL(path,APP_BASE_URL);
    const appOrigin=new URL(APP_BASE_URL).origin;
    if(url.origin===appOrigin&&!url.searchParams.has("v")) url.searchParams.set("v",BATTLE_ASSET_VERSION);
    return url.href;
  } catch {
    return path;
  }
}
function battleSlotImage(unit) {
  const key = battleUnitKey(unit);
  const assets = BATTLE_ASSETS[key];
  const source=key==="tank-cat"
    ? "Cats/tank-cat/slot.png"
    : key==="fish-cat"
      ? "Cats/Fish-Cat/slot.png"
      : (assets&&assets.slot) || unit.spriteSlot || "sprites/original_sheets/normal-cat-right-icon.webp";
  return battleAssetUrl(source);
}
function battleSpeedMultiplier() {
  return Math.max(1,Math.min(3,Math.floor(Number(battleState&&battleState.speedMultiplier)||1)));
}
function setBattleZoom(delta) {
  if(!battleState||battleState.ended) return;
  const min=Math.max(0.8,Number(battleState.cameraZoomMin)||0.95);
  const max=Math.max(min+0.05,Number(battleState.cameraZoomMax)||1.7);
  const current=Number(battleState.cameraZoom)||1.22;
  battleState.cameraZoom=Math.max(min,Math.min(max,Math.round((current+delta)*100)/100));
  clampBattleCameraPan();
  updateFightUI();
}
function battleCameraPanLimit() {
  const screen=stage.querySelector(".fight-screen");
  const width=Math.max(1,(screen&&screen.clientWidth)||window.innerWidth||1000);
  const zoom=Math.max(0.8,Math.min(2,Number(battleState&&battleState.cameraZoom)||1));
  return Math.max(0,width*(zoom-1)*0.5);
}
function clampBattleCameraPan() {
  if(!battleState) return 0;
  const limit=battleCameraPanLimit();
  battleState.cameraPanX=Math.max(-limit,Math.min(limit,Number(battleState.cameraPanX)||0));
  return battleState.cameraPanX;
}
function panBattleCamera(deltaPixels) {
  if(!battleState||battleState.ended) return;
  battleState.cameraPanX=(Number(battleState.cameraPanX)||0)+(Number(deltaPixels)||0);
  clampBattleCameraPan();
  updateFightUI();
}
function battleAnimationMode(entity,elapsed=battleState?battleState.elapsed:0) {
  const mode=String(entity&&entity.mode||"idle");
  if(mode==="dead"||mode==="knockback") return mode;
  const attackEnd=Number(entity.attackEndsAt)||0;
  if(attackEnd>elapsed+0.0001) return "attack";
  const hurtEnd=Number(entity.hitUntil)||0;
  if(mode==="damaged"&&hurtEnd>elapsed+0.0001) return "damaged";
  return mode==="moving"?"moving":"idle";
}
function battleAnimationSpriteCount(assets) {
  if(!assets||typeof assets!=="object") return 0;
  const paths=new Set();
  ["moving","idleFrames","attacks","attackFrames","damagedFrames","knockbackFrames"].forEach(key=>{
    if(Array.isArray(assets[key])) assets[key].forEach(path=>{
      if(typeof path==="string"&&path.trim()) paths.add(path);
    });
  });
  ["idle","attack","attackSprite","damaged"].forEach(key=>{
    if(typeof assets[key]==="string"&&assets[key].trim()) paths.add(assets[key]);
  });
  return paths.size;
}
function battleFrameRate(frames,normalRate,assets=null) {
  const spriteCount=assets?battleAnimationSpriteCount(assets):(Array.isArray(frames)?frames.length:0);
  if(spriteCount>20) {
    const configuredMaxRate=Number(assets&&assets.maxFrameRate);
    return Number.isFinite(configuredMaxRate)&&configuredMaxRate>0
      ? Math.max(0.5,Math.min(20,configuredMaxRate))
      : 20;
  }
  const rate=Number(normalRate);
  return Math.max(0.5,Math.min(30,Number.isFinite(rate)&&rate>0?rate:6));
}
function battleImageFor(entity) {
  const catUnit=entity.kind==="cat" ? save.units.find(unit=>String(unit.id)===String(entity.unitId)) : null;
  const assetKey=entity.kind==="cat" ? battleUnitKey(catUnit||"cat") : battleUnitKey(entity.enemyType||"doge");
  const assets=BATTLE_ASSETS[assetKey] || (entity.kind==="cat"?BATTLE_ASSETS.cat:BATTLE_ASSETS.doge);
  const entityStats=battleStatsForEntity(entity);
  const elapsed=battleState?battleState.elapsed:0;
  const animationMode=battleAnimationMode(entity,elapsed);
  if(assetKey==="those-guys"&&animationMode==="idle") return battleAssetUrl("enemys/those-guys/idle.png");
  const configuredAttackRate=battleFrameRate(assets.attacks,assets.attackFrameRate||BATTLE_ATTACK_FRAME_RATE,assets);
  const normalSpriteRate=Number(entity.spriteChangeSpeed||entityStats.spriteChangeSpeed||6);
  const frameRate=animationMode==="attack" ? configuredAttackRate : battleFrameRate(
    animationMode==="dead"||animationMode==="knockback" ? (assets.knockbackFrames?.length?assets.knockbackFrames:assets.damagedFrames) : assets.moving,
    normalSpriteRate,
    assets
  );
  if(animationMode==="idle") {
    const idleFrames=Array.isArray(assets.idleFrames)?assets.idleFrames.filter(path=>typeof path==="string"&&path.length>0):[];
    if(idleFrames.length) {
      const idleRate=battleFrameRate(idleFrames,entityStats.spriteChangeSpeed||6,assets);
      return battleAssetUrl(idleFrames[Math.floor(elapsed*idleRate+(entity.frameAt||0))%idleFrames.length]);
    }
    return battleAssetUrl(assets.idle||(assets.moving&&assets.moving[0])||"");
  }
  if(animationMode==="dead"||animationMode==="knockback") {
    const frames=assets.knockbackFrames&&assets.knockbackFrames.length?assets.knockbackFrames:(assets.damagedFrames&&assets.damagedFrames.length?assets.damagedFrames:[]);
    if(frames.length) return battleAssetUrl(frames[Math.floor(elapsed*battleFrameRate(frames,frameRate,assets)+(entity.frameAt||0))%frames.length]);
    return battleAssetUrl(assets.damaged||assets.idle||"");
  }
  if(animationMode==="attack") {
    if(typeof assets.attackSprite==="string"&&assets.attackSprite.trim()) return battleAssetUrl(assets.attackSprite);
    const frames=Array.isArray(assets.attacks)?assets.attacks:[];
    if(frames.length) {
      const attackStartedAt=Number.isFinite(Number(entity.attackStartedAt))?Number(entity.attackStartedAt):elapsed;
      const attackElapsed=Math.max(0,elapsed-attackStartedAt);
      const frameIndex=Math.max(0,Math.min(frames.length-1,Math.floor((attackElapsed+0.0001)*configuredAttackRate)));
      return battleAssetUrl(frames[frameIndex]);
    }
    return battleAssetUrl(assets.attack||assets.idle||(assets.moving&&assets.moving[0])||"");
  }
  if(animationMode==="damaged") {
    const frames=assets.damagedFrames&&assets.damagedFrames.length?assets.damagedFrames:[];
    if(frames.length) return battleAssetUrl(frames[Math.floor(elapsed*battleFrameRate(frames,frameRate,assets)+(entity.frameAt||0))%frames.length]);
    return battleAssetUrl(assets.damaged||assets.idle||(assets.moving&&assets.moving[0])||"");
  }
  if(entity.kind==="cat"&&animationMode==="moving") {
    const walkingFrames=(Array.isArray(assets.moving)?assets.moving:[]).filter(path=>typeof path==="string"&&path.length>0);
    if(walkingFrames.length) {
      const walkRate=battleFrameRate(walkingFrames,entity.walkSpriteChangeSpeed||entityStats.walkSpriteChangeSpeed||2.5,assets);
      const walkStart=Number.isFinite(Number(entity.walkStartedAt))?Number(entity.walkStartedAt):elapsed;
      const walkElapsed=Math.max(0,elapsed-walkStart);
      const frameIndex=Math.floor(walkElapsed*walkRate)%walkingFrames.length;
      return battleAssetUrl(walkingFrames[frameIndex]);
    }
  }
  const frames=Array.isArray(assets.moving)?assets.moving:[];
  if(frames.length) return battleAssetUrl(frames[Math.floor(elapsed*battleFrameRate(frames,frameRate,assets)+(entity.frameAt||0))%frames.length]);
  return battleAssetUrl(assets.idle||"");
}
function findBattleEntity(key) {
  if (!battleState) return null;
  return [...battleState.playerUnits,...battleState.enemies].find(entity=>entity.key===key) || null;
}

function battleTargetGap(attacker,target) {
  if(!attacker||!target) return Infinity;
  return attacker.kind==="cat" ? Number(attacker.x)-Number(target.x) : Number(target.x)-Number(attacker.x);
}
function findBattleTargetFor(attacker) {
  if(!battleState||!attacker) return null;
  const candidates=attacker.kind==="cat" ? battleState.enemies : battleState.playerUnits;
  // Knocked-back units still occupy their square. Keep them in the front-line
  // selection so a unit cannot walk through an enemy during its knockback.
  const availableCandidates=candidates.filter(target=>
    target&&Number(target.hp)>0&&target.mode!=="dead"
  );
  if(!availableCandidates.length) {
    attacker.currentTargetKey="";
    return null;
  }

  // Always face the closest unit ahead. Do not prefer a farther target just
  // because that farther target happens to be inside attack range.
  const nextTarget=availableCandidates
    .map(target=>{
      const gap=battleTargetGap(attacker,target);
      return {target,gap,distance:Math.abs(gap)};
    })
    .filter(item=>item.gap>=-0.0001)
    .sort((first,second)=>first.distance-second.distance)[0]?.target||null;

  attacker.currentTargetKey=nextTarget?nextTarget.key:"";
  return nextTarget;
}
function battleEntityMarkup(entity) {
  const source=battleImageFor(entity);
  const unitType=entity.kind==="cat" ? battleUnitKey(entity.name||"cat") : battleUnitKey(entity.enemyType||"doge");
  const hitboxScale=battleEntitySpriteScale(entity);
  const hitboxHeight=(battleEntityHitboxHeightScale(entity)*100)+"%";
  return '<div class="fight-unit '+(entity.kind==="cat"?"fight-unit-cat":"fight-unit-doge")+'" data-unit-type="'+unitType+'" data-battle-entity="'+entity.key+'" style="left:'+entity.x+'%;--battle-hitbox-scale:'+hitboxScale+';--battle-hitbox-height:'+hitboxHeight+'">'+
    '<span class="fight-unit-hitbox" aria-hidden="true"></span>'+
    '<img class="fight-unit-sprite" crossorigin="anonymous" '+(source?'src="'+source+'"':'')+' alt="'+(entity.kind==="cat"?"Cat":"Enemy")+'" draggable="false">'+
  '</div>';
}
function battleDeathSoulMarkup(soul) {
  const source=battleAssetUrl("sprites/battle/Deathsoul1.png");
  return '<img class="fight-death-soul" data-death-soul="'+soul.key+'" data-soul-frame="0" src="'+source+'" alt="" draggable="false" style="left:'+soul.x+'%;bottom:'+soul.startBottom+'px">';
}
function createBattleDeathSoul(entity) {
  if(!battleState||!entity) return;
  const layer=stage.querySelector(".fight-unit-layer");
  const unitNode=layer&&layer.querySelector('[data-battle-entity="'+entity.key+'"]');
  const layerRect=layer&&layer.getBoundingClientRect();
  const unitRect=unitNode&&unitNode.getBoundingClientRect();
  const layerWidth=layerRect&&layerRect.width>0?layerRect.width:1;
  const deathX=unitRect&&unitRect.width>0
    ? (unitRect.left+unitRect.width/2-layerRect.left)/layerWidth*100
    : Number(entity.x)||50;
  const startBottom=layerRect&&unitRect
    ? Math.max(0,layerRect.bottom-unitRect.top+5)
    : 82;
  const soul={
    key:"death-soul-"+battleState.nextDeathSoulKey++,
    x:Math.max(1,Math.min(99,deathX)),
    startBottom,
    age:0,
    sway:Math.random()*Math.PI*2
  };
  battleState.deathSouls.push(soul);
  if(layer) layer.insertAdjacentHTML("beforeend",battleDeathSoulMarkup(soul));
  playSfx("deadUnit");
}
function updateBattleDeathSouls(deltaSeconds) {
  if(!battleState||!battleState.deathSouls) return;
  const layer=stage.querySelector(".fight-unit-layer");
  const screen=stage.querySelector(".fight-screen");
  if(!layer||!screen) return;
  const screenRect=screen.getBoundingClientRect();
  const dt=Math.max(0,Number(deltaSeconds)||0);
  const survivors=[];
  for(const soul of battleState.deathSouls) {
    soul.age+=dt;
    const node=layer.querySelector('[data-death-soul="'+soul.key+'"]');
    if(!node) continue;
    const frame=Math.floor(soul.age*8)%4;
    const frameSource=battleAssetUrl("sprites/battle/Deathsoul"+(frame+1)+".png");
    if(node.dataset.soulFrame!==String(frame)) {
      node.dataset.soulFrame=String(frame);
      node.src=frameSource;
    }
    const drift=Math.sin(soul.age*3.1+soul.sway)*0.85;
    node.style.left=Math.max(1,Math.min(99,soul.x+drift))+"%";
    node.style.bottom=(soul.startBottom+soul.age*105)+"px";
    const rect=node.getBoundingClientRect();
    const outside=rect.bottom<screenRect.top-2 || rect.right<screenRect.left-2 ||
      rect.left>screenRect.right+2 || rect.top>screenRect.bottom+2;
    if(outside) {
      node.remove();
    } else {
      survivors.push(soul);
    }
  }
  battleState.deathSouls=survivors;
}
function startBattleRuntime() {
  if (!battleState) battleState = createBattleState();
  applyBattleLevelVisuals();
  loadBattleAssetManifests();
  if (battleTimer===null) {
    battleState.lastTickAt=performance.now();
    battleTimer=setInterval(tickBattle,50);
  }
  updateFightUI();
}
function stopBattleRuntime() {
  if(battleTimer!==null) clearInterval(battleTimer);
  battleTimer=null;
  battleState=null;
  battleAssetsPromise=null;
  battleLevelConfigPromise=null;
  battleLevelConfig=null;
  battleLevelName="Korea";
  adminPanelOpen=false;
  adminCodeKeyBuffer=[];
  ADMIN_ENEMY_ASSET_REQUESTS.clear();
}
function ensureBattleEntityNode(entity) {
  let element = stage.querySelector('[data-battle-entity="'+entity.key+'"]');
  if (element) return element;
  const layer = stage.querySelector(".fight-unit-layer");
  if (!layer) return null;
  layer.insertAdjacentHTML("beforeend",battleEntityMarkup(entity));
  element = stage.querySelector('[data-battle-entity="'+entity.key+'"]');
  return element;
}
function normalizeEnemyBattleSprite(image,source,element=null) {
  if(!image||!image.naturalWidth||!image.naturalHeight||!source) return "";
  const cached=BATTLE_ENEMY_SPRITE_CACHE.get(source);
  if(cached) return cached;
  try {
    const url=new URL(source,APP_BASE_URL);
    const match=url.hash.match(/^#frame=(\d+),(\d+),(\d+),(\d+)$/);
    if(!match) return "";
    const sx=Number(match[1]),sy=Number(match[2]),sw=Number(match[3]),sh=Number(match[4]);
    if(sw<=0||sh<=0||sx<0||sy<0||sx+sw>image.naturalWidth||sy+sh>image.naturalHeight) return "";

    const scan=document.createElement("canvas");
    scan.width=sw;
    scan.height=sh;
    const scanContext=scan.getContext("2d",{willReadFrequently:true});
    if(!scanContext) return "";
    scanContext.drawImage(image,sx,sy,sw,sh,0,0,sw,sh);
    const imageData=scanContext.getImageData(0,0,sw,sh);
    const pixels=imageData.data;
    const cornerIndexes=[0,(sw-1)*4,((sh-1)*sw)*4,((sh*sw)-1)*4];
    let bgR=0,bgG=0,bgB=0;
    for(const p of cornerIndexes){bgR+=pixels[p];bgG+=pixels[p+1];bgB+=pixels[p+2];}
    bgR/=cornerIndexes.length;bgG/=cornerIndexes.length;bgB/=cornerIndexes.length;

    const pixelCount=sw*sh;
    const visited=new Uint8Array(pixelCount);
    const queue=new Int32Array(pixelCount);
    let readAt=0,writeAt=0;
    const isSheetBackground=index=>{
      const p=index*4;
      if(pixels[p+3]<=12) return false;
      const r=pixels[p],g=pixels[p+1],b=pixels[p+2];
      const difference=Math.max(Math.abs(r-bgR),Math.abs(g-bgG),Math.abs(b-bgB));
      const chroma=Math.max(r,g,b)-Math.min(r,g,b);
      return difference<=38&&chroma<=48;
    };
    const pushBackground=index=>{
      if(index<0||index>=pixelCount||visited[index]||!isSheetBackground(index)) return;
      visited[index]=1;
      pixels[index*4+3]=0;
      queue[writeAt++]=index;
    };
    for(let x=0;x<sw;x++){pushBackground(x);pushBackground((sh-1)*sw+x);}
    for(let y=0;y<sh;y++){pushBackground(y*sw);pushBackground(y*sw+sw-1);}
    while(readAt<writeAt){
      const index=queue[readAt++];
      const x=index%sw;
      if(x>0) pushBackground(index-1);
      if(x<sw-1) pushBackground(index+1);
      if(index>=sw) pushBackground(index-sw);
      if(index<pixelCount-sw) pushBackground(index+sw);
    }
    scanContext.putImageData(imageData,0,0);

    let minX=sw,minY=sh,maxX=-1,maxY=-1;
    for(let y=0;y<sh;y++){
      for(let x=0;x<sw;x++){
        if(pixels[(y*sw+x)*4+3]>12){
          if(x<minX) minX=x;
          if(x>maxX) maxX=x;
          if(y<minY) minY=y;
          if(y>maxY) maxY=y;
        }
      }
    }
    if(maxX<minX||maxY<minY) return "";
    const padding=2;
    minX=Math.max(0,minX-padding);
    minY=Math.max(0,minY-padding);
    maxX=Math.min(sw-1,maxX+padding);
    maxY=Math.min(sh-1,maxY+padding);
    const cropWidth=maxX-minX+1,cropHeight=maxY-minY+1;
    const unitType=element&&element.dataset?element.dataset.unitType:"";
    const sharedSize=unitType==="snache"||unitType==="those-guys";
    const maxWidth=sharedSize?148:144;
    const maxHeight=sharedSize?116:144;
    const scale=Math.min(maxWidth/cropWidth,maxHeight/cropHeight);
    const drawWidth=cropWidth*scale,drawHeight=cropHeight*scale;
    const canvas=document.createElement("canvas");
    canvas.width=160;
    canvas.height=160;
    const context=canvas.getContext("2d");
    if(!context) return "";
    context.imageSmoothingEnabled=true;
    context.drawImage(scan,minX,minY,cropWidth,cropHeight,
      (160-drawWidth)/2,156-drawHeight,drawWidth,drawHeight);
    const result=canvas.toDataURL("image/png");
    BATTLE_ENEMY_SPRITE_CACHE.set(source,result);
    return result;
  } catch(error) {
    console.warn("Enemy sprite sheet frame could not be cropped:",source,error);
    return "";
  }
}
function applyCssEnemySpriteFrame(element,image,source) {
  if(!element||!image||!image.naturalWidth||!image.naturalHeight||!source) return false;
  try {
    const url=new URL(source,APP_BASE_URL);
    const match=url.hash.match(/^#frame=(\d+),(\d+),(\d+),(\d+)$/);
    if(!match) return false;
    const sx=Number(match[1]),sy=Number(match[2]),sw=Number(match[3]),sh=Number(match[4]);
    if(sw<=0||sh<=0||sx<0||sy<0||sx+sw>image.naturalWidth||sy+sh>image.naturalHeight) return false;
    const boxWidth=Math.max(1,element.clientWidth||96);
    const boxHeight=Math.max(1,element.clientHeight||145);
    const scale=Math.min((boxWidth-4)/sw,(boxHeight-8)/sh);
    if(!Number.isFinite(scale)||scale<=0) return false;
    image.style.position="absolute";
    image.style.width=(image.naturalWidth*scale)+"px";
    image.style.height=(image.naturalHeight*scale)+"px";
    image.style.left=((boxWidth-sw*scale)/2-sx*scale)+"px";
    image.style.top=(boxHeight-4-(sy+sh)*scale)+"px";
    image.style.maxWidth="none";
    image.style.maxHeight="none";
    image.style.objectFit="fill";
    image.dataset.cssCroppedSource=source;
    return true;
  } catch(error) {
    console.warn("Enemy sprite CSS crop could not be applied:",source,error);
    return false;
  }
}
function updateBattleEntityView(entity) {
  const element = ensureBattleEntityNode(entity);
  if (!element) return;
  element.style.left = Math.max(2,Math.min(97,entity.x))+"%";
  const entityStats=battleUnitStats(entity);
  const yOffset=Number(entityStats.yOffset)||0;
  element.style.setProperty("--battle-unit-y-offset",yOffset+"px");
  const animationMode=battleAnimationMode(entity);
  const attackCycle=String(Number(entity.attackCycleId)||0);
  if(animationMode==="attack"&&element.dataset.attackVisualCycle!==attackCycle) {
    element.classList.remove("is-attacking");
    void element.offsetWidth;
    element.dataset.attackVisualCycle=attackCycle;
  }
  element.classList.toggle("is-attacking",animationMode==="attack");
  element.classList.toggle("is-idle",animationMode==="idle");
  element.classList.toggle("is-damaged",animationMode==="damaged");
  element.classList.toggle("is-knockback",animationMode==="knockback");
  element.classList.toggle("is-dead",animationMode==="dead");
  element.classList.toggle("is-admin-cat-enemy",Boolean(entity.isAdminCat));
  const sprite = element.querySelector(".fight-unit-sprite");
  const source = battleImageFor(entity);
  if (!sprite) return;
  if (animationMode==="attack") {
    const duration=Math.max(0.1,Number(entity.animUntil)-Number(entity.attackStartedAt));
    const visualSpeed=battleSpeedMultiplier();
    sprite.style.setProperty("--battle-attack-duration",(duration/visualSpeed)+"s");
  } else {
    sprite.style.removeProperty("--battle-attack-duration");
  }
  if (animationMode==="knockback") {
    const duration = Math.max(0.2,Number(entity.knockbackDuration)||Number(entity.knockbackDurationSetting)||0.64);
    const visualSpeed=battleSpeedMultiplier();
    sprite.style.setProperty("--battle-knockback-duration",(duration/visualSpeed*1000)+"ms");
  } else {
    sprite.style.removeProperty("--battle-knockback-duration");
  }
  if (!source) { sprite.style.visibility="hidden"; return; }
  sprite.style.visibility="";
  sprite.style.backgroundImage="";
  sprite.style.backgroundSize="";
  sprite.style.backgroundPosition="";
  sprite.style.backgroundRepeat="";
  sprite.style.objectFit="";
  if (sprite.dataset.activeSource!==source) {
    sprite.style.position="";
    sprite.style.width="";
    sprite.style.height="";
    sprite.style.left="";
    sprite.style.top="";
    sprite.style.maxWidth="";
    sprite.style.maxHeight="";
    sprite.dataset.cssCroppedSource="";
    sprite.dataset.normalizedSource="";
    sprite.dataset.activeSource=source;
    sprite.dataset.fallbackTried="";
    sprite.dataset.retryCount="0";
    sprite.classList.remove("sprite-load-failed");
    sprite.onload=()=>{
      if(sprite.dataset.activeSource!==source) return;
      sprite.classList.remove("sprite-load-failed");
      sprite.style.visibility="";
      sprite.dataset.fallbackTried="";
      sprite.dataset.retryCount="0";
      if(source.includes("#frame=")&&sprite.dataset.normalizedSource!==source){
        let externalFrame=false;
        try {
          externalFrame=new URL(source,APP_BASE_URL).origin!==new URL(APP_BASE_URL).origin;
        } catch {}
        const normalized=normalizeEnemyBattleSprite(sprite,source,element);
        if(normalized){
          sprite.dataset.normalizedSource=source;
          sprite.src=normalized;
          return;
        }
        if(externalFrame&&applyCssEnemySpriteFrame(element,sprite,source)){
          sprite.dataset.normalizedSource=source;
          return;
        }
      }
    };
    sprite.onerror=()=>{
      if(sprite.dataset.activeSource!==source) return;
      const retries=Number(sprite.dataset.retryCount)||0;
      if(retries<2&&!source.startsWith("data:")) {
        sprite.dataset.retryCount=String(retries+1);
        try {
          const retryUrl=new URL(source);
          if(retries===0) retryUrl.searchParams.delete("v");
          else retryUrl.searchParams.set("spriteRetry","2");
          sprite.src=retryUrl.href;
          return;
        } catch {}
      }
      sprite.onerror=null;
      sprite.classList.add("sprite-load-failed");
      console.warn("Battle Cats sprite could not load after retries:",source);
    };
    sprite.src=source;
  }
}
function calculateBattleLayoutMetrics() {
  const screen=stage.querySelector(".fight-screen");
  const screenRect=screen&&screen.getBoundingClientRect();
  const width=(screenRect&&screenRect.width)||window.innerWidth||1000;
  const zoom=Math.max(0.8,Math.min(2,Number(battleState&&battleState.cameraZoom)||1));
  const panPercent=(Number(battleState&&battleState.cameraPanX)||0)/Math.max(1,width)*100;
  const unscalePercent=value=>(value-50-panPercent)/zoom+50;
  const geometryFor=(side)=>{
    const base=screen&&screen.querySelector(side==="cat"?".player-castle":".enemy-castle");
    const rect=base&&base.getBoundingClientRect();
    if(screenRect&&screenRect.width>0&&rect&&rect.width>0) {
      const displayedCenter=(rect.left+rect.width/2-screenRect.left)/screenRect.width*100;
      return {center:unscalePercent(displayedCenter),halfWidth:rect.width/2/screenRect.width*100/zoom};
    }
    return side==="cat"?{center:94.5,halfWidth:3.5}:{center:6,halfWidth:3.5};
  };
  const sampleUnit=screen&&screen.querySelector(".fight-unit");
  const sampleRect=sampleUnit&&sampleUnit.getBoundingClientRect();
  const fallbackUnitWidth=width<=650
    ? Math.max(42,Math.min(68,width*0.11))
    : Math.max(54,Math.min(96,width*0.073));
  const unitWidth=sampleRect&&sampleRect.width>0?sampleRect.width/zoom:fallbackUnitWidth;
  const fallbackUnitHeight=width<=650
    ? Math.max(67,Math.min(96,(window.innerHeight||600)*0.15))
    : Math.max(78,Math.min(145,(window.innerHeight||900)*0.18));
  const unitHeight=sampleRect&&sampleRect.height>0?sampleRect.height/zoom:fallbackUnitHeight;
  const baseSquareSide=unitHeight*0.70;
  return {
    width,
    catBase:geometryFor("cat"),
    enemyBase:geometryFor("enemy"),
    unitWidth,
    unitHeight,
    contactGap:((baseSquareSide*0.62+baseSquareSide*0.72)*0.5/width)*100
  };
}
function battleLayoutMetrics() {
  if(!battleState) return calculateBattleLayoutMetrics();
  if(!battleState.layoutMetrics) battleState.layoutMetrics=calculateBattleLayoutMetrics();
  return battleState.layoutMetrics;
}
function refreshBattleLayoutMetrics() {
  if(battleState) battleState.layoutMetrics=calculateBattleLayoutMetrics();
}
function battleBaseGeometry(side) {
  const metrics=battleLayoutMetrics();
  return side==="cat"?metrics.catBase:metrics.enemyBase;
}
function battleBaseCenterPercent(side) {
  return battleBaseGeometry(side).center;
}
function battleBaseContactPercent(side) {
  const metrics=battleLayoutMetrics();
  const geometry=side==="cat"?metrics.catBase:metrics.enemyBase;
  const unitHalf=metrics.unitWidth/2/metrics.width*100;
  if(side==="cat") {
    const playerSideSpawn=geometry.center-geometry.halfWidth-unitHalf-0.3;
    return Math.max(52,Math.max(2,playerSideSpawn));
  }
  const enemySideSpawn=geometry.center+geometry.halfWidth+unitHalf+0.3;
  return Math.min(48,Math.min(98,enemySideSpawn));
}
function battleRangePercent(range) {
  const width=battleLayoutMetrics().width;
  return Math.max(0.5,Math.min(45,(Math.max(0,Number(range)||0)/width)*100));
}
function battleEntitySpriteScale(entity) {
  if(!entity) return 0.72;
  if(entity.kind==="doge") {
    const key=battleUnitKey(entity.enemyType||"doge");
    if(key==="gory") return 1.32;
    if(key==="sir-seal") return 1.20;
    if(key==="le-boin") return 1.48;
    if(key==="dark-emperor-nyandam") return 1.85;
    if(key==="b-b-bunny") return 0.94;
    if(key==="kang-roo") return 1.12;
    if(key==="squire-rel") return 0.82;
    if(key==="mooth") return 1.18;
    if(key==="one-horn") return 1.24;
    if(key==="teacher-bear") return 1.30;
    if(key==="teacher-bun-bun") return 1.95;
    if(key==="the-face") return 1.75;
    if(key==="dark-emperor-nyandam") return 1.62;
    if(key==="baa-baa") return 1.0;
    if(key==="croco") return 1.02;
    if(key==="hippoe") return 1.22;
    if(key==="pigge") return 1.12;
    if(key==="jackie-peng") return 1.10;
    return 0.72;
  }
  const key=battleUnitKey(entity.name||entity.assetFolder||entity.spriteFolder||"cat");
  if(key==="gross-cat") return 1.18;
  if(key==="cow-cat") return 1.22;
  if(key==="bird-cat") return 1.30;
  if(key==="fish-cat") return 1.18;
  if(key==="axe-cat") return 1.06;
  if(key==="tank-cat") return 0.76;
  return 0.62;
}
function battleEntityHitboxHeightScale(entity) {
  if(!entity||entity.kind!=="doge") return 0.70;
  const key=battleUnitKey(entity.enemyType||"doge");
  if(key==="pigge"||key==="one-horn"||key==="teacher-bear") return 0.80;
  if(key==="the-face") return 0.78;
  if(key==="teacher-bun-bun") return 0.84;
  return 0.70;
}
function battleEntityCollisionSquareSide(entity) {
  const metrics=battleLayoutMetrics();
  return metrics.unitHeight*battleEntityHitboxHeightScale(entity)*battleEntitySpriteScale(entity);
}
function battleEntityContactGapPercent(first=null,second=null) {
  const metrics=battleLayoutMetrics();
  if(!first||!second) return metrics.contactGap;
  const combinedHalfWidth=(battleEntityCollisionSquareSide(first)+battleEntityCollisionSquareSide(second))*0.5;
  const safetyMargin=2;
  return Math.max(metrics.contactGap,((combinedHalfWidth+safetyMargin)/metrics.width)*100);
}
function battleCombatReachPercent(range,attacker=null,target=null) {
  const metrics=battleLayoutMetrics();
  const visualContactReach=attacker&&target
    ? battleEntityContactGapPercent(attacker,target)+0.3
    : metrics.contactGap;
  const statReach=Math.max(0.5,Math.min(45,(Math.max(0,Number(range)||0)/metrics.width)*100));
  return Math.max(statReach,metrics.contactGap,visualContactReach);
}
function applyBattleLevelVisuals() {
  if(scene!=="fight"||!battleState) return;
  const levelName=battleState.levelName||battleLevelName||"Korea";
  const config=battleState.levelConfig||defaultBattleLevelConfig(levelName);
  const folder="Levels/"+levelName+"/";
  const apply=(selector,file,label)=>{
    const image=stage.querySelector(selector);
    if(!image) return;
    image.onerror=()=>{
      image.onerror=null;
      image.style.display="none";
      console.warn("Battle Cats level "+label+" could not load:",folder+file);
    };
    image.style.display="";
    image.src=battleAssetUrl(folder+file);
  };
  apply(".fight-background-art",config.background,"backdrop");
  apply(".enemy-castle",config.enemyBase,"enemy base");
}
function attemptBattleEnemySpawn(state) {
  if(!state||!state.levelReady||state.enemyBaseHp<=0) return;
  const configuredLimit=Number(state.levelConfig&&state.levelConfig.maxEnemies);
  const totalLimit=Math.max(1,Math.floor(Number.isFinite(configuredLimit)&&configuredLimit>0?configuredLimit:6));
  const totalSpawnBudget=Math.max(1,Math.floor(Number(state.levelConfig&&state.levelConfig.maxTotalSpawns)||24));
  const rules=state.spawnRules||[];
  let totalSpawned=rules.reduce((sum,rule)=>sum+Math.max(0,Math.floor(Number(rule&&rule.spawned)||0)),0);
  const prioritySpawnPending=rules.some(rule=>
    rule&&rule.priority===true&&!rule.triggered&&(rule.infinite===true||rule.spawned<rule.amount)
  );
  const normalSpawnLimit=prioritySpawnPending?Math.max(1,totalLimit-1):totalLimit;
  const normalSpawnBudget=prioritySpawnPending?Math.max(1,totalSpawnBudget-5):totalSpawnBudget;
  for(const rule of rules) {
    if(totalSpawned>=totalSpawnBudget) break;
    if(!rule||!rule.enemy) continue;
    const hasBaseTrigger=rule.baseHealthPercent!==null&&rule.baseHealthPercent!==undefined;
    if(hasBaseTrigger&&!rule.triggered) {
      const baseMaximum=Math.max(1,Number(state.enemyBaseMaxHp)||Number(state.levelConfig&&state.levelConfig.enemyBaseHealth)||1);
      const basePercent=(Number(state.enemyBaseHp)||0)/baseMaximum*100;
      const baseHealthReached=basePercent<=Number(rule.baseHealthPercent);
      const hasTimedFallback=rule.fallbackAfterSeconds!==null&&rule.fallbackAfterSeconds!==undefined;
      const timedFallbackReached=hasTimedFallback&&Number.isFinite(Number(rule.fallbackAfterSeconds))&&
        state.elapsed+0.0001>=Number(rule.fallbackAfterSeconds);
      if(!baseHealthReached&&!timedFallbackReached) continue;
      rule.triggered=true;
      rule.nextAttemptAt=state.elapsed;
    }
    if(hasBaseTrigger&&!rule.triggered) continue;
    if(!rule.infinite&&rule.spawned>=rule.amount) continue;
    if(rule.priority!==true&&totalSpawned>=normalSpawnBudget) continue;
    if(state.elapsed+0.0001<Number(rule.nextAttemptAt)) continue;
    const aliveOfType=state.enemies.filter(enemy=>enemy.enemyType===rule.enemy&&enemy.hp>0&&enemy.mode!=="dead").length;
    const totalAlive=state.enemies.filter(enemy=>enemy.hp>0&&enemy.mode!=="dead").length;
    const spawnLimit=rule.priority===true?totalLimit:normalSpawnLimit;
    if(aliveOfType<rule.maxAlive&&totalAlive<spawnLimit&&Math.random()<=rule.spawnChance) {
      const key=rule.enemy+"-"+state.nextEnemyKey++;
      const enemy=createBattleEnemy(rule.enemy,key,battleBaseContactPercent("enemy"),state.nextEnemyKey);
      if(enemy) {
        state.enemies.push(enemy);
        rule.spawned++;
      }
      totalSpawned++;
    }
    rule.nextAttemptAt=state.elapsed+rule.intervalMin+Math.random()*(rule.intervalMax-rule.intervalMin);
  }
}
function spawnPlayerCat(unit,options={}) {
  if (!battleState || battleState.ended) return;
  const stats = battleUnitStats(unit);
  if(options.unnerfedLizard&&battleUnitKey(unit)==="lizard-cat") {
    const multiplier=1+Math.max(0,Math.floor(Number(unit.level)||1)-1)*0.15;
    stats.health=Math.round(800*multiplier);stats.damage=Math.round(350*multiplier);stats.price=10;
    stats.speed=10;stats.range=400;stats.recharge=0;stats.attackCooldown=4.3;
  }
  const cost = stats.price;
  const cooldown = 0;
  if (!options.free && battleState.money < cost) return notify("Not enough money to deploy "+unit.name+".");
  if (cooldown > 0.05) return notify(unit.name+" is recharging.");
  if(!options.free) battleState.money -= cost;
  battleState.cooldowns[unit.id] = 0;
  battleState.cooldownWasActive[String(unit.id)] = false;
  const walkSpeedModifier = [0,2,-2][Math.floor(Math.random()*3)];
  const entity = {
    key:"cat-"+battleState.nextUnitKey++,kind:"cat",unitId:unit.id,name:unit.name,level:Math.max(1,Math.floor(Number(unit.level)||1)),
    x:battleBaseContactPercent("cat"),
    isAdminSpawn:options.free===true,walkSpeedModifier,statsSnapshot:{...stats},baseSpeed:stats.speed,
    hp:stats.health,maxHp:stats.health,attackPower:stats.damage,areaAttack:Number(stats.areaAttack)||0,
    AttackTrait:stats.AttackTrait,AttackBoost:stats.AttackBoost,traits:stats.traits,
    speed:Math.max(1,stats.speed+walkSpeedModifier),range:stats.range,spriteChangeSpeed:stats.spriteChangeSpeed,attackCooldown:stats.attackCooldown,attackWindup:stats.attackWindup,
    attackIntervalScale:0.9+Math.random()*0.2,hasEnteredCombatRange:false,nextAttackAt:0,currentTargetKey:"",enemyBaseHoldX:undefined,recharge:stats.recharge,mode:"moving",
    animUntil:0,attackEndsAt:0,hitUntil:0,frameAt:0,walkStartedAt:battleState.elapsed,attackStartedAt:0,
    knockbackThresholdPercent:stats.knockbackThresholdPercent,
    knockbackDurationSetting:stats.knockbackDuration,knockbackDistanceSetting:stats.knockbackDistance,
    knockbackLimit:stats.knockbackCount,
    nextKnockbackHp:stats.health*(stats.knockbackCount>0?stats.knockbackCount/(stats.knockbackCount+1):0),queuedKnockbacks:0,
    knockbackCount:0
  };
  battleState.playerUnits.push(entity);
  ensureBattleEntityNode(entity);
  updateBattleEntityView(entity);
  updateFightUI();
}
function beginBattleKnockback(target,lethal,now) {
  if (!target || target.mode==="dead") return;
  const stats = battleStatsForEntity(target);
  target.mode = lethal ? "dead" : "knockback";
  target.knockbackElapsed = 0;
  target.knockbackDuration = lethal ? 0.68 : stats.knockbackDuration;
  target.knockbackOriginX = Number(target.x)||0;
  target.knockbackDirection = target.kind==="cat" ? 1 : -1;
  target.knockbackDistance = lethal ? stats.knockbackDistance*1.4 : stats.knockbackDistance;
  target.attackTimer = 0;
  target.hitUntil = 0;
  target.animUntil = 0;
  target.attackEndsAt = 0;
  if(lethal) {
    target.pendingAttackAt=0;
    target.pendingAttackTargetKey="";
    target.pendingAttackBase="";
    target.attackSoundPending=false;
    target.attackHitLanded=false;
    target.queuedKnockbacks=0;
  }
  updateBattleEntityView(target);
}
function advanceBattleKnockback(deltaSeconds) {
  if (!battleState) return;
  const dt = Math.max(0,Number(deltaSeconds)||0.1);
  const players = battleState.playerUnits||[];
  const enemies = battleState.enemies||[];
  const entities = [...players,...enemies];
  for (const entity of entities) {
    if (entity.mode!=="knockback" && entity.mode!=="dead") continue;
    entity.knockbackElapsed = (Number(entity.knockbackElapsed)||0)+dt;
    const duration = Math.max(0.01,Number(entity.knockbackDuration)||0.64);
    const progress = Math.min(1,entity.knockbackElapsed/duration);
    const easeOut = 1-Math.pow(1-progress,2);
    entity.x = (Number(entity.knockbackOriginX)||0)+(Number(entity.knockbackDirection)||1)*(Number(entity.knockbackDistance)||4.5)*easeOut;
    if (entity.kind==="cat") entity.x=Math.min(battleBaseCenterPercent("cat"),entity.x);
    else entity.x=Math.max(battleBaseCenterPercent("enemy"),entity.x);
    if (entity.mode==="knockback" && progress>=1) {
      if ((Number(entity.queuedKnockbacks)||0)>0) {
        entity.queuedKnockbacks = Math.max(0,Number(entity.queuedKnockbacks)-1);
        beginBattleKnockback(entity,false,battleState.elapsed);
      } else {
        entity.mode="moving";
        entity.knockbackElapsed=0;
        entity.attackTimer=0;
      }
    }
    if(battleState.ended) updateBattleEntityView(entity);
  }
  const expired = entities.filter(entity=>entity.mode==="dead" && entity.knockbackElapsed>=(Number(entity.knockbackDuration)||0.68));
  for (const entity of expired) {
    updateBattleEntityView(entity);
    if (enemies.includes(entity) && entity.kind==="doge" && !entity.rewardPaid) {
      const reward = Math.max(0,Number(entity.killReward)||25);
      battleState.money = Math.min(Number(battleState.maxMoney)||150,(Number(battleState.money)||0)+reward);
      entity.rewardPaid=true;
    }
    createBattleDeathSoul(entity);
    const node=stage.querySelector('[data-battle-entity="'+entity.key+'"]');
    if (node) node.remove();
  }
  battleState.enemies=enemies.filter(entity=>!expired.includes(entity));
  battleState.playerUnits=players.filter(entity=>!expired.includes(entity));
}
function damageBattleEntity(target,amount,now){
  if(!target||target.mode==="dead"||!battleState)return;
  if(battleState.adminGodMode&&target.kind==="cat") return;
  const damage=Math.max(0,Number(amount)||0);if(!damage)return;
  const maxHp=Math.max(1,Number(target.maxHp)||1);
  target.hp=Math.max(0,(Number(target.hp)||0)-damage);
  const hitTime=Number.isFinite(Number(now))?Number(now):battleState.elapsed;
  if(target.hp<=0){beginBattleKnockback(target,true,hitTime);return;}
  const isCat=target.kind==="cat";
  const knockbackLimit=isCat?Math.max(0,Math.floor(Number(target.knockbackLimit??battleStatsForEntity(target).knockbackCount??3))):0;
  let threshold=Number.isFinite(Number(target.nextKnockbackHp))
    ? Number(target.nextKnockbackHp)
    : (isCat?maxHp*(knockbackLimit>0?knockbackLimit/(knockbackLimit+1):0):maxHp*0.75);
  let crossings=0;
  const thresholdStep=isCat?maxHp/(knockbackLimit+1):maxHp*0.25;
  while(threshold>0&&target.hp<=threshold&&(!isCat||(Number(target.knockbackCount)||0)+crossings<knockbackLimit)){
    crossings++;
    threshold-=thresholdStep;
  }
  if(isCat) target.knockbackCount=Math.min(knockbackLimit,(Number(target.knockbackCount)||0)+crossings);
  target.nextKnockbackHp=threshold;
  if(target.mode==="knockback"){
    if(isCat&&crossings>0) target.queuedKnockbacks=Math.max(0,Number(target.queuedKnockbacks)||0)+crossings;
    return;
  }
  if(crossings>0){
    target.queuedKnockbacks=Math.max(0,crossings-1);
    beginBattleKnockback(target,false,hitTime);
    return;
  }
  if(isCat){
    const attackStillPlaying=Number(target.attackEndsAt)>hitTime+0.0001;
    target.hitUntil=0;
    if(!attackStillPlaying){
      target.mode="idle";
      target.animUntil=0;
      target.attackEndsAt=0;
    }
    updateBattleEntityView(target);
    return;
  }
  const attackStillPlaying=Number(target.attackEndsAt)>hitTime+0.0001;
  target.hitUntil=Math.max(Number(target.hitUntil)||0,hitTime+0.18);
  if(!attackStillPlaying){
    target.attackEndsAt=0;
    target.mode="damaged";
    target.animUntil=target.hitUntil;
  }
  updateBattleEntityView(target);
}
function battleAttackAnimationDuration(attacker,fallbackDuration=0.6) {
  const unit=attacker.kind==="cat"
    ? save.units.find(item=>String(item.id)===String(attacker.unitId)) || "cat"
    : (attacker.enemyType || "doge");
  const key=battleUnitKey(unit);
  const assets=BATTLE_ASSETS[key] || (attacker.kind==="cat" ? BATTLE_ASSETS.cat : BATTLE_ASSETS.doge);
  const frames=Array.isArray(assets.attacks) ? assets.attacks : [];
  if(typeof assets.attackSprite==="string"&&assets.attackSprite.trim()) return Math.max(0.1,Number(assets.attackDuration)||fallbackDuration);
  const frameRate=battleFrameRate(frames,assets.attackFrameRate||BATTLE_ATTACK_FRAME_RATE,assets);
  return frames.length ? frames.length/frameRate : Math.max(0.1,Number(assets.attackDuration)||fallbackDuration);
}
function battleAreaBaseTarget(attacker) {
  if(!battleState||!attacker||Number(attacker.areaAttack)<=0) return "";
  const side=attacker.kind==="cat"?"enemy":"cat";
  const baseHp=side==="enemy"?battleState.enemyBaseHp:battleState.catBaseHp;
  if(Number(baseHp)<=0) return "";
  const contact=battleBaseContactPercent(side);
  const distance=Math.abs(Number(attacker.x)-contact);
  const reach=battleCombatReachPercent(attacker.range,attacker,null);
  return distance<=reach+0.25?side:"";
}
function startBattleAttack(attacker,now,cooldown,animationDuration,target=null,baseTarget="") {
  if (!attacker || attacker.mode==="dead" || attacker.mode==="knockback" ||
      Number(attacker.nextAttackAt)>now+0.0001 ||
      Number(attacker.attackEndsAt)>now+0.0001 ||
      Number(attacker.pendingAttackAt)>0) return false;
  attacker.attackCycleId=(Number(attacker.attackCycleId)||0)+1;
  attacker.attackStartedAt=now;
  const intervalScale=Math.max(0.8,Math.min(1.2,Number(attacker.attackIntervalScale)||1));
  const attackCooldown=Math.max(0.1,cooldown*intervalScale+Math.random()*0.08);
  attacker.attackTimer=attackCooldown;
  attacker.nextAttackAt=now+attackCooldown;
  attacker.animUntil=now+animationDuration;
  attacker.attackEndsAt=attacker.animUntil;
  attacker.attackSoundPending=true;
  attacker.attackHitLanded=false;
  attacker.pendingAttackAt=attacker.animUntil;
  attacker.pendingAttackTargetKey=target ? target.key : "";
  attacker.pendingAttackBase=baseTarget;
  attacker.pendingAttackDamage=Number(attacker.attackPower)||8;
  attacker.mode="attack";
  return true;
}
function battleAreaAttackTargets(attacker,candidates,includeBehind=false) {
  const mode=Math.max(0,Math.min(2,Math.floor(Number(attacker&&attacker.areaAttack)||0)));
  const reachable=(candidates||[])
    .filter(target=>target&&Number(target.hp)>0&&target.mode!=="dead"&&target.mode!=="knockback")
    .map(target=>({
      target,
      gap:battleTargetGap(attacker,target),
      distance:Math.abs(battleTargetGap(attacker,target)),
      reach:battleCombatReachPercent(attacker.range,attacker,target)
    }))
    .filter(item=>(includeBehind||item.gap>=-0.0001)&&item.distance<=item.reach+0.0001)
    .sort((first,second)=>first.distance-second.distance);
  if(!reachable.length) return [];
  const frontline=reachable[0];
  if(mode===0) return [frontline.target];
  const frontlineBand=Math.max(0.65,battleEntityContactGapPercent(attacker,frontline.target)*0.6);
  const splashBand=mode===1
    ? Math.max(frontlineBand,battleEntityContactGapPercent(attacker,frontline.target)*1.65)
    : Math.max(frontlineBand,Math.min(10,battleRangePercent(attacker.range)*0.65));
  return reachable
    .filter(item=>item.distance<=frontline.distance+splashBand+0.0001)
    .map(item=>item.target);
}
function resolveBattleBaseAttackOnce(attacker,side,damage) {
  if(!attacker||!side||!Number(attacker.attackCycleId)||attacker.lastResolvedBaseAttackCycle===attacker.attackCycleId) return false;
  if(battleState&&battleState.adminGodMode&&side==="cat") return false;
  const baseHp=side==="enemy"?battleState.enemyBaseHp:battleState.catBaseHp;
  if(baseHp<=0) return false;
  attacker.lastResolvedBaseAttackCycle=attacker.attackCycleId;
  if(side==="enemy") battleState.enemyBaseHp=Math.max(0,battleState.enemyBaseHp-damage);
  else battleState.catBaseHp=Math.max(0,battleState.catBaseHp-damage);
  playSfx("baseAttack");
  shakeBattleBase(side);
  return true;
}
function resolveBattleAttackOnce(attacker,target,damage,now) {
  if (!attacker || !target || !Number(attacker.attackCycleId)) return false;
  const cycle=attacker.attackCycleId;
  if(Number(attacker.areaAttack)>0) {
    if(!attacker.areaAttackResolvedTargets || attacker.areaAttackResolvedTargets.cycle!==cycle) {
      attacker.areaAttackResolvedTargets={cycle,targets:{}};
    }
    if(attacker.areaAttackResolvedTargets.targets[target.key]) return false;
    attacker.areaAttackResolvedTargets.targets[target.key]=true;
  } else {
    if(attacker.lastResolvedAttackCycle===cycle) return false;
    attacker.lastResolvedAttackCycle=cycle;
  }
  damageBattleEntity(target,damage,now);
  return true;
}
function finishBattleAttackSounds(now) {
  if(!battleState) return;
  const entities=[...(battleState.playerUnits||[]),...(battleState.enemies||[])];
  for(const attacker of entities) {
    if(!attacker.attackSoundPending ||
       Number(attacker.attackEndsAt)>now+0.0001 ||
       Number(attacker.pendingAttackAt)>0) continue;
    attacker.attackSoundPending=false;
    if(attacker.attackHitLanded) playSfx(Math.random()<0.5?"attack1":"attack2");
    attacker.attackHitLanded=false;
  }
}
function shakeBattleBase(side) {
  const base=stage.querySelector(side==="enemy"?".enemy-castle":".player-castle");
  if(!base) return;
  base.classList.remove("is-being-attacked");
  void base.offsetWidth;
  base.classList.add("is-being-attacked");
  base.addEventListener("animationend",()=>{
    base.classList.remove("is-being-attacked");
  },{once:true});
}
function resolvePendingBattleAttacks(now) {
  if (!battleState) return;
  const entities=[...(battleState.playerUnits||[]),...(battleState.enemies||[])];
  for (const attacker of entities) {
    const strikeAt=Number(attacker.pendingAttackAt)||0;
    if (!strikeAt || now+0.0001<strikeAt) continue;
    const targetKey=attacker.pendingAttackTargetKey;
    const baseTarget=attacker.pendingAttackBase;
    const damage=Number(attacker.pendingAttackDamage)||Number(attacker.attackPower)||8;
    attacker.pendingAttackAt=0;
    attacker.pendingAttackTargetKey="";
    attacker.pendingAttackBase="";
    if (attacker.mode==="dead" || Number(attacker.hp)<=0) continue;

    if(targetKey) {
      const candidates=attacker.kind==="cat"?battleState.enemies:battleState.playerUnits;
      const lockedTarget=candidates.find(target=>
        target&&target.key===targetKey&&Number(target.hp)>0&&target.mode!=="dead"
      )||null;
      let targets=[];
      const areaMode=Math.max(0,Math.min(2,Math.floor(Number(attacker.areaAttack)||0)));
      if(areaMode>0) {
        targets=battleAreaAttackTargets(attacker,candidates,Boolean(baseTarget));
        if(lockedTarget&&!targets.includes(lockedTarget)) targets.unshift(lockedTarget);
      } else if(lockedTarget) {
        // The target was selected while in range when the swing began.
        // Keep that lock through the wind-up so small collision/knockback
        // shifts cannot turn a valid cat attack into a visual-only miss.
        targets=[lockedTarget];
      }
      for(const target of targets) {
        const targetDamage=battleDamageAgainstTarget(attacker,target,damage);
        if(resolveBattleAttackOnce(attacker,target,targetDamage,now)) attacker.attackHitLanded=true;
      }
      if(baseTarget&&Number(attacker.areaAttack)>0&&resolveBattleBaseAttackOnce(attacker,baseTarget,damage)) attacker.attackHitLanded=true;
    } else if(baseTarget) {
      if(resolveBattleBaseAttackOnce(attacker,baseTarget,damage)) attacker.attackHitLanded=true;
    }
  }
}
function prepareBattleAttackPhase(attacker,now) {
  if(!attacker||attacker.hasEnteredCombatRange) return;
  attacker.hasEnteredCombatRange=true;
  attacker.nextAttackAt=now;
}
function attackBattleBase(attacker,now) {
  if (!attacker || attacker.mode==="dead" || attacker.mode==="knockback") return false;
  prepareBattleAttackPhase(attacker,now);
  if(Number(attacker.nextAttackAt)>now+0.0001) return false;
  const baseTarget=attacker.kind==="cat"?"enemy":"cat";
  const contact=battleBaseContactPercent(baseTarget);
  const reach=battleRangePercent(attacker.range);
  if(attacker.kind==="cat"?attacker.x>contact+reach+0.25:attacker.x<contact-reach-0.25) return false;
  const stats=battleStatsForEntity(attacker);
  const duration=battleAttackAnimationDuration(attacker,attacker.kind==="cat"?0.62:0.55);
  const candidates=attacker.kind==="cat"?battleState.enemies:battleState.playerUnits;
  const splashTarget=Number(attacker.areaAttack)>0
    ? candidates.filter(target=>target&&Number(target.hp)>0&&target.mode!=="dead")
      .map(target=>({target,distance:Math.abs(battleTargetGap(attacker,target)),reach:battleCombatReachPercent(attacker.range,attacker,target)}))
      .filter(item=>item.distance<=item.reach+0.0001)
      .sort((first,second)=>first.distance-second.distance)[0]?.target||null
    : null;
  return startBattleAttack(attacker,now,attacker.attackCooldown||stats.attackCooldown,duration,splashTarget,baseTarget);
}
function clampBattleSquareBoundaries() {
  if(!battleState) return;
  const cats=battleState.playerUnits||[];
  const enemies=(battleState.enemies||[]).filter(enemy=>
    enemy&&Number(enemy.hp)>0&&enemy.mode!=="dead"
  );
  for(const cat of cats) {
    if(!cat||Number(cat.hp)<=0||cat.mode==="dead") continue;
    for(let pass=0;pass<enemies.length+1;pass++) {
      const blockers=enemies
        .map(enemy=>({enemy,gap:Number(cat.x)-Number(enemy.x)}))
        .sort((a,b)=>Math.abs(a.gap)-Math.abs(b.gap));
      let adjusted=false;
      for(const item of blockers) {
        const enemy=item.enemy;
        const requiredGap=battleEntityContactGapPercent(cat,enemy);
        const gap=Number(cat.x)-Number(enemy.x);
        if(gap>=requiredGap) continue;
        // Never move the enemy or shove it backward: return the cat to the
        // player-side edge of the nearest occupied square.
        cat.x=Number(enemy.x)+requiredGap;
        if(cat.mode==="moving") cat.mode="idle";
        updateBattleEntityView(cat);
        adjusted=true;
        break;
      }
      if(!adjusted) break;
    }
  }
}
function tickBattle() {
  if (scene!=="fight" || !battleState) return;
  const state=battleState;
  refreshBattleLayoutMetrics();
  const tickAt=performance.now();
  if(state.paused) { state.lastTickAt=tickAt; return; }
  const previousTickAt=Number(state.lastTickAt)||tickAt;
  const realDt=Math.max(0.001,Math.min(0.12,(tickAt-previousTickAt)/1000));
  if(!state.ended&&Number(state.cameraEdgeDirection)) {
    const screenWidth=Math.max(1,(stage.querySelector(".fight-screen")?.clientWidth)||window.innerWidth||900);
    const panSpeed=Math.max(420,screenWidth*0.62);
    state.cameraPanX=(Number(state.cameraPanX)||0)-Math.sign(state.cameraEdgeDirection)*panSpeed*realDt;
    clampBattleCameraPan();
  }
  const speedMultiplier=battleSpeedMultiplier();
  const dt=Math.min(0.18,realDt*speedMultiplier);
  state.lastTickAt=tickAt;
  state.elapsed+=dt;
  advanceBattleKnockback(dt);
  updateBattleDeathSouls(dt);
  if(state.ended) return;
  if(state.adminInfiniteMoney) {
    state.money=state.maxMoney;
  } else {
    state.money=Math.min(state.maxMoney,state.money+
      (Math.max(0,Number(state.baseIncomePerSecond)||2.6)+Math.max(0,(Number(state.workerLevel)||1)-1)*0.25)*dt);
  }
  Object.keys(state.cooldowns).forEach(key=>{
    state.cooldowns[key]=state.adminInstantRecharge?0:Math.max(0,state.cooldowns[key]-dt);
  });

  attemptBattleEnemySpawn(state);

  const now=state.elapsed;
  resolvePendingBattleAttacks(now);
  finishBattleAttackSounds(now);
  const enemyBaseStop=battleBaseContactPercent("enemy");
  const catBaseStop=battleBaseContactPercent("cat");
  const catHomeCenter=battleBaseCenterPercent("cat");
  const enemyHomeCenter=battleBaseCenterPercent("enemy");

  for (const cat of state.playerUnits) {
    if (cat.mode==="dead" || cat.mode==="knockback") { updateBattleEntityView(cat); continue; }
    if (cat.hp<=0) continue;
    const frameStartX=Number(cat.x)||0;
    cat.attackTimer=Math.max(0,cat.attackTimer-dt);
    const attackActive=Number(cat.attackEndsAt)>now+0.0001;
    if (attackActive) cat.mode="attack";
    else if (cat.hitUntil>now) cat.mode="damaged";
    else cat.mode="idle";

    const target=findBattleTargetFor(cat);

    if(attackActive) {
      // Keep the full swing active even if its target gets knocked back or dies.
      // The hit is already locked; never replace the attack pose with idle early.
      cat.mode="attack";
    } else if(target&&target.mode==="knockback") {
      // A knocked-back enemy still blocks its square, but should not freeze
      // cats that are still approaching it. Let each cat walk up to the
      // player-side edge and wait there until the blocker recovers.
      const blockerGap=battleTargetGap(cat,target);
      const blockerStop=Number(target.x)+battleEntityContactGapPercent(cat,target);
      if(blockerGap>battleEntityContactGapPercent(cat,target)+0.0001) {
        cat.x=Math.max(blockerStop,Math.min(catHomeCenter,cat.x-(cat.speed*0.45)*dt));
        cat.mode=cat.x<=blockerStop+0.15?"idle":"moving";
      } else {
        cat.mode="idle";
      }
    } else if(target) {
      const distance=Math.abs(battleTargetGap(cat,target));
      const reach=battleCombatReachPercent(cat.range,cat,target);
      const targetApproachStop=Number(target.x)+reach;

      if(distance>reach) {
        const targetGap=battleTargetGap(cat,target);
        if(targetGap>0) {
          cat.x=Math.max(targetApproachStop,cat.x-(cat.speed*0.45)*dt);
          const distanceAfterMove=Math.abs(battleTargetGap(cat,target));
          if(distanceAfterMove<=reach+0.0001) {
            cat.mode="idle";
            prepareBattleAttackPhase(cat,now);
            const catStats=battleStatsForEntity(cat);
            const attackDuration=battleAttackAnimationDuration(cat,0.62);
            if(now+0.0001>=Number(cat.nextAttackAt||0)) {
              startBattleAttack(cat,now,cat.attackCooldown||catStats.attackCooldown,attackDuration,target,battleAreaBaseTarget(cat));
            }
          } else {
            cat.mode=cat.x<=targetApproachStop+0.15?"idle":"moving";
          }
        } else {
          cat.mode="idle";
        }
      } else {
        cat.mode="idle";
        prepareBattleAttackPhase(cat,now);
        const catStats=battleStatsForEntity(cat);
        const attackDuration=battleAttackAnimationDuration(cat,0.62);
        if(now+0.0001>=Number(cat.nextAttackAt||0)) {
          startBattleAttack(cat,now,cat.attackCooldown||catStats.attackCooldown,attackDuration,target,battleAreaBaseTarget(cat));
        }
      }
      const squareStopGap=battleEntityContactGapPercent(cat,target);
      cat.x=Math.max(target.x+squareStopGap,Math.min(catHomeCenter,cat.x));
    } else if (state.enemyBaseHp>0) {
      const catBaseAttackStop=enemyBaseStop+battleRangePercent(cat.range)*0.1;
      if (cat.x>catBaseAttackStop) {
        cat.mode="moving";
        cat.x=Math.max(catBaseAttackStop,cat.x-(cat.speed*0.45)*dt);
      } else if (now+0.0001>=Number(cat.nextAttackAt||0)) {
        if (!attackBattleBase(cat,now)) cat.mode="idle";
      } else {
        cat.mode="idle";
      }
    }
    if(cat.mode!=="attack"&&cat.mode!=="knockback"&&cat.mode!=="dead") {
      cat.mode=Math.abs((Number(cat.x)||0)-frameStartX)>0.015?"moving":(cat.hitUntil>now?"damaged":"idle");
    }
    updateBattleEntityView(cat);
  }

  state.enemies=state.enemies.filter(enemy=>enemy.hp>0 || enemy.mode==="dead" || enemy.mode==="knockback");
  for (const enemy of state.enemies) {
    if (enemy.mode==="dead" || enemy.mode==="knockback") { updateBattleEntityView(enemy); continue; }
    const frameStartX=Number(enemy.x)||0;
    enemy.attackTimer=Math.max(0,enemy.attackTimer-dt);
    const attackActive=Number(enemy.attackEndsAt)>now+0.0001;
    if (attackActive) enemy.mode="attack";
    else if (enemy.hitUntil>now) enemy.mode="damaged";
    else enemy.mode="idle";

    const target=findBattleTargetFor(enemy);
    const enemyDistance=target?Math.abs(battleTargetGap(enemy,target)):Infinity;
    const enemyReach=battleCombatReachPercent(enemy.range,enemy,target);

    if(attackActive) {
      enemy.mode="attack";
    } else if(target&&target.mode==="knockback") {
      enemy.mode="idle";
    } else if(target&&enemyDistance<=enemyReach) {
      enemy.mode="idle";
      prepareBattleAttackPhase(enemy,now);
      const enemyStats=battleStatsForEntity(enemy);
      const attackDuration=battleAttackAnimationDuration(enemy,0.55);
      if(now+0.0001>=Number(enemy.nextAttackAt||0)) {
        startBattleAttack(enemy,now,enemy.attackCooldown||enemyStats.attackCooldown,attackDuration,target,battleAreaBaseTarget(enemy));
      }
    } else if(target&&enemyDistance>enemyReach) {
      const targetGap=battleTargetGap(enemy,target);
      if(targetGap>0) {
        const desiredStop=Math.min(catBaseStop,Number(target.x)-enemyReach);
        enemy.x=Math.min(desiredStop,enemy.x+Number(enemy.speed||2.8)*dt);
        const distanceAfterMove=Math.abs(battleTargetGap(enemy,target));
        if(distanceAfterMove<=enemyReach+0.0001) {
          enemy.mode="idle";
          prepareBattleAttackPhase(enemy,now);
          const enemyStats=battleStatsForEntity(enemy);
          const attackDuration=battleAttackAnimationDuration(enemy,0.55);
          if(now+0.0001>=Number(enemy.nextAttackAt||0)) {
            startBattleAttack(enemy,now,enemy.attackCooldown||enemyStats.attackCooldown,attackDuration,target,battleAreaBaseTarget(enemy));
          }
        } else {
          enemy.mode=enemy.x>=desiredStop-0.15?"idle":"moving";
        }
      } else {
        enemy.mode="idle";
      }
    }

    if (target) {
      enemy.x=Math.max(enemyHomeCenter,Math.min(catBaseStop,enemy.x));
    } else {
      if (state.catBaseHp>0) {
        if (enemy.x<catBaseStop) {
          enemy.mode="moving";
          enemy.x=Math.min(catBaseStop,enemy.x+Number(enemy.speed||2.8)*dt);
        } else if (now+0.0001>=Number(enemy.nextAttackAt||0)) {
          if (!attackBattleBase(enemy,now)) enemy.mode="idle";
        } else {
          enemy.mode="idle";
        }
      }
    }
    if(enemy.mode!=="attack"&&enemy.mode!=="knockback"&&enemy.mode!=="dead") {
      enemy.mode=Math.abs((Number(enemy.x)||0)-frameStartX)>0.015?"moving":(enemy.hitUntil>now?"damaged":"idle");
    }
    updateBattleEntityView(enemy);
  }


  clampBattleSquareBoundaries();
  state.playerUnits=state.playerUnits.filter(cat=>cat.hp>0 || cat.mode==="dead" || cat.mode==="knockback");
  state.enemies=state.enemies.filter(enemy=>enemy.hp>0 || enemy.mode==="dead" || enemy.mode==="knockback");

  if (state.enemyBaseHp<=0) finishBattle("win");
  else if (state.catBaseHp<=0) finishBattle("lose");
  updateFightUI();
}
function finishBattle(result) {
  if (!battleState || battleState.ended) return;
  battleState.ended=result;
  syncMusicForScene("fight");
  playSfx(result==="win"?"victory":"defeat");
  const overlay=stage.querySelector(".fight-result");
  const title=stage.querySelector(".fight-result-title");
  const copy=stage.querySelector(".fight-result-copy");
  const button=stage.querySelector(".fight-result-button");
  if (overlay) overlay.hidden=false;
  if (title) title.textContent=result==="win"?"STAGE CLEAR!":"DEFEAT";
  if (copy) copy.textContent=result==="win"?(battleState.levelName||"Stage")+" cleared! Claim your reward.":"Your Cat Base was destroyed. Try deploying more Cats.";
  if (button) {
    button.textContent=result==="win"?"CONTINUE":"RETRY STAGE";
    button.dataset.go=result==="win"?"win":"retry-battle";
  }
}
function updateFightUI() {
  if (!battleState || scene!=="fight") return;
  const state=battleState;
  const moneyText=stage.querySelector(".fight-money-value");
  const timerText=stage.querySelector(".fight-timer");
  const enemyHpText=stage.querySelector(".fight-enemy-hp");
  const catHpText=stage.querySelector(".fight-cat-hp");
  const enemyBar=stage.querySelector(".fight-enemy-hp-bar span");
  const catBar=stage.querySelector(".fight-cat-hp-bar span");
  const workerButton=stage.querySelector(".fight-worker-cat");
  const workerIcon=stage.querySelector(".fight-worker-icon");
  const workerLevelText=stage.querySelector(".fight-worker-cat-level");
  const workerCostText=stage.querySelector(".fight-worker-cost");
  const workerLevelIndicator=stage.querySelector(".fight-wallet-level-indicator");
  const workerBar=stage.querySelector(".fight-worker-bar span");
  const speedButton=stage.querySelector(".fight-speed-toggle");
  const pauseButton=stage.querySelector(".fight-pause-toggle");
  const pauseOverlay=stage.querySelector(".fight-pause-overlay");
  if(pauseButton) {
    pauseButton.textContent=state.paused?"▶":"Ⅱ";
    pauseButton.setAttribute("aria-label",state.paused?"Resume battle":"Pause battle");
    pauseButton.setAttribute("aria-pressed",state.paused?"true":"false");
    pauseButton.disabled=Boolean(state.ended);
  }
  if(pauseOverlay) pauseOverlay.hidden=!state.paused;
  const speedMultiplier=battleSpeedMultiplier();
  if(speedButton) {
    speedButton.textContent=speedMultiplier+"× SPEED";
    speedButton.setAttribute("aria-pressed",speedMultiplier>1?"true":"false");
    speedButton.disabled=Boolean(state.ended);
    const fightScreen=stage.querySelector(".fight-screen");
    fightScreen?.classList.toggle("is-speed-up",speedMultiplier>=2);
    fightScreen?.classList.toggle("is-speed-three",speedMultiplier>=3);
  }
  const cameraLayer=stage.querySelector(".fight-world-zoom");
  const zoomValue=Math.round((Number(state.cameraZoom)||1.22)*100);
  const panValue=Math.round(clampBattleCameraPan());
  if(cameraLayer) {
    if(cameraLayer.dataset.zoom!==String(zoomValue)) {
      cameraLayer.dataset.zoom=String(zoomValue);
      cameraLayer.style.setProperty("--battle-world-zoom",(zoomValue/100).toFixed(2));
    }
    if(cameraLayer.dataset.pan!==String(panValue)) {
      cameraLayer.dataset.pan=String(panValue);
      cameraLayer.style.setProperty("--battle-camera-x",panValue+"px");
    }
  }
  const zoomLabel=stage.querySelector(".fight-zoom-value");
  if(zoomLabel) zoomLabel.textContent=zoomValue+"%";
  const zoomOut=stage.querySelector('[data-go="zoom-out"]');
  const zoomIn=stage.querySelector('[data-go="zoom-in"]');
  if(zoomOut) zoomOut.disabled=zoomValue<=Math.round(state.cameraZoomMin*100);
  if(zoomIn) zoomIn.disabled=zoomValue>=Math.round(state.cameraZoomMax*100);
  if (moneyText) {
    const displayedMoney=Math.floor(state.money);
    moneyText.innerHTML=currencyRatioSpriteMarkup(displayedMoney,state.maxMoney);
    moneyText.setAttribute("aria-label","Money "+displayedMoney+" of "+state.maxMoney);
  }
  if (timerText) timerText.textContent=Math.floor(state.elapsed/60).toString().padStart(2,"0")+":"+Math.floor(state.elapsed%60).toString().padStart(2,"0");
  if (enemyHpText) enemyHpText.textContent=Math.ceil(state.enemyBaseHp)+" / "+state.enemyBaseMaxHp;
  if (catHpText) catHpText.textContent=Math.ceil(state.catBaseHp)+" / "+state.catBaseMaxHp;
  if (enemyBar) enemyBar.style.width=Math.max(0,state.enemyBaseHp/state.enemyBaseMaxHp*100)+"%";
  if (catBar) catBar.style.width=Math.max(0,state.catBaseHp/state.catBaseMaxHp*100)+"%";
  const walletLevel=Math.max(1,Number(state.workerLevel)||1);
  const walletCost=50*walletLevel;
  const walletMaxLevel=8;
  if (workerLevelText) workerLevelText.textContent="LEVEL "+walletLevel;
  if (workerCostText) workerCostText.textContent=walletLevel>=walletMaxLevel?"MAX LEVEL":"UPGRADE "+walletCost+"¢";
  if(workerLevelIndicator&&workerLevelIndicator.dataset.level!==String(walletLevel)) {
    workerLevelIndicator.dataset.level=String(walletLevel);
    workerLevelIndicator.innerHTML=walletLevelSpriteMarkup(walletLevel);
    workerLevelIndicator.setAttribute("aria-label",walletLevel>=walletMaxLevel?"Wallet MAX":"Wallet level "+walletLevel);
  }
  const walletAvailable=walletLevel<walletMaxLevel && state.money>=walletCost && !state.ended;
  if(state.walletAvailabilityInitialized && walletAvailable && !state.walletWasAvailable) playSfx("endOfRecharge");
  state.walletAvailabilityInitialized=true;
  state.walletWasAvailable=walletAvailable;
  const walletImagePath=battleAssetUrl(walletAvailable?"sprites/battle/walletup.png":"sprites/battle/walletdown.png");
  if(workerIcon&&workerIcon.dataset.activeSource!==walletImagePath) {
    workerIcon.dataset.activeSource=walletImagePath;
    workerIcon.src=walletImagePath;
  }
  if (workerButton) {
    workerButton.disabled=!walletAvailable;
    workerButton.setAttribute("aria-label",walletLevel>=walletMaxLevel?"Wallet max level":walletAvailable?"Upgrade wallet for "+walletCost+"¢":"Need "+walletCost+"¢ to upgrade wallet");
  }
  if (workerBar) workerBar.style.width=Math.max(0,Math.min(100,state.money/Math.max(1,state.maxMoney)*100))+"%";
  const slots=stage.querySelectorAll("[data-battle-slot]");
  slots.forEach(button=>{
    const id=button.dataset.battleSlot;
    const unit=save.units.find(item=>String(item.id)===id);
    if (!unit) return;
    const stats=battleUnitStats(unit);
    const cost=stats.price;
    const cooldown=Number(state.cooldowns[id]||0);
    const isRecharging=cooldown>0.05;
    const wasRecharging=state.cooldownWasActive[String(id)]===true;
    if(wasRecharging&&!isRecharging) playSfx("endOfRecharge");
    state.cooldownWasActive[String(id)]=isRecharging;
    button.disabled=Boolean(state.ended)||state.money<cost||isRecharging;
    button.classList.toggle("is-recharging",isRecharging);
    const cooldownText=button.querySelector(".fight-slot-cooldown");
    if (cooldownText) cooldownText.textContent=cooldown>0.05?Math.ceil(cooldown):String(cost)+"¢";
    const rechargeFill=button.querySelector(".fight-slot-recharge-fill");
    if (rechargeFill) {
      const progress=cooldown>0.05?Math.max(0,Math.min(100,(1-cooldown/Math.max(0.1,stats.recharge))*100)):100;
      rechargeFill.style.width=progress+"%";
      rechargeFill.parentElement.style.opacity=cooldown>0.05?"1":"0";
    }
    const img=button.querySelector("img");
    if (img) img.src=battleSlotImage(unit);
  });
}


function adminCatOptions() {
  return save.units.slice().sort((a,b)=>Number(a.id)-Number(b.id))
    .map(unit=>'<option value="'+upgradeEscape(battleUnitKey(unit))+'">'+upgradeEscape(unit.name)+' (ID '+Number(unit.id)+')</option>').join("");
}
function adminEnemyTypes() {
  const catTypes=new Set(["cat","tank-cat","axe-cat","gross-cat","cow-cat","bird-cat","fish-cat","lizard-cat","titan-cat","bahamut-cat"]);
  return Object.keys(BATTLE_UNIT_STATS).filter(type=>!catTypes.has(type)).sort();
}
function adminEnemyLabel(type) {
  const labels={"b-b-bunny":"B.B. Bunny","le-boin":"Le Boin","sir-seal":"Sir Seal","squire-rel":"Squire Rel","one-horn":"One Horn","the-face":"The Face","dark-emperor-nyandam":"Dark Emperor Nyandam"};
  return labels[type]||type.split("-").map(word=>word.charAt(0).toUpperCase()+word.slice(1)).join(" ");
}
function renderBattleAdminPanel() {
  const enemyOptions=adminEnemyTypes().map(type=>'<option value="'+type+'">'+adminEnemyLabel(type)+'</option>').join("");
  const catOptions=adminCatOptions();
  return '<aside class="battle-admin-panel" aria-label="Battle testing admin panel" '+(adminPanelOpen?"":"hidden")+'>'+
    '<header class="battle-admin-header"><div><strong>DEVELOPER TEST PANEL</strong><small>LOCAL BATTLE TESTING TOOLS</small></div><button type="button" data-admin="close" aria-label="Close admin panel">×</button></header>'+
    '<div class="battle-admin-content">'+
      '<p class="battle-admin-status" data-admin-status>Battle testing tools ready.</p>'+
      '<section class="battle-admin-section"><h3>UNLOCKS & ECONOMY</h3>'+
        '<button class="battle-admin-primary" type="button" data-admin="toggle-unlock">INSTANT UNLOCK: OFF</button>'+
        '<button class="battle-admin-primary" type="button" data-admin="max-upgrades">MAX ALL UPGRADES · 999M XP</button>'+
        '<div class="battle-admin-grid">'+
          '<button type="button" data-admin="toggle-money">INFINITE MONEY: OFF</button>'+
          '<button type="button" data-admin="toggle-recharge">INSTANT RECHARGE: OFF</button>'+
          '<button type="button" data-admin="toggle-god">GOD MODE: OFF</button>'+
          '<button type="button" data-admin="max-speed">SET 3× SPEED</button>'+
        '</div>'+
      '</section>'+
      '<section class="battle-admin-section"><h3>CAT SPAWNER</h3>'+
        '<label class="battle-admin-label" for="admin-cat-select">Cat</label>'+
        '<select id="admin-cat-select" class="battle-admin-select">'+catOptions+'</select>'+
        '<div class="battle-admin-cat-grid">'+
          '<label class="battle-admin-label" for="admin-cat-level">Level <input id="admin-cat-level" type="number" min="1" max="20" value="1"></label>'+
          '<label class="battle-admin-label" for="admin-cat-side">Team <select id="admin-cat-side" class="battle-admin-select"><option value="player">Your team</option><option value="enemy">Enemy team</option></select></label>'+
        '</div>'+
        '<label class="battle-admin-label battle-admin-check" for="admin-lizard-unnerfed"><input id="admin-lizard-unnerfed" type="checkbox"> Spawn Lizard Cat with original unnerfed stats (your team only)</label>'+
        '<button class="battle-admin-primary" type="button" data-admin="spawn-cat">SPAWN SELECTED CAT</button>'+
      '</section>'+
      '<section class="battle-admin-section"><h3>ENEMY SPAWNER</h3>'+
        '<label class="battle-admin-label" for="admin-enemy-select">Enemy type</label>'+
        '<select id="admin-enemy-select" class="battle-admin-select">'+enemyOptions+'</select>'+
        '<div class="battle-admin-spawn-row"><label class="battle-admin-label" for="admin-enemy-count">Amount</label><input id="admin-enemy-count" type="number" min="1" max="50" value="1"><button type="button" data-admin="spawn-selected">SPAWN</button></div>'+
        '<button class="battle-admin-primary" type="button" data-admin="spawn-all">SPAWN EVERY ENEMY (ONE EACH)</button>'+
      '</section>'+
      '<section class="battle-admin-section"><h3>STAGE CONTROLS</h3>'+
        '<div class="battle-admin-grid">'+
          '<button type="button" data-admin="clear-enemies">CLEAR ALL ENEMIES</button>'+
          '<button type="button" data-admin="heal">HEAL BASES & CATS</button>'+
          '<button type="button" data-admin="restart">RESTART THIS STAGE</button>'+
          '<button type="button" data-admin="win">INSTANT STAGE WIN</button>'+
        '</div>'+
      '</section>'+
      '<small class="battle-admin-footnote">Type the admin access code again to close this panel. All unlocks and stage progress can be switched off above.</small>'+
    '</div>'+
  '</aside>';
}
function refreshBattleAdminPanel() {
  if(scene!=="fight"||!battleState) return;
  const panel=stage.querySelector(".battle-admin-panel");
  if(!panel) return;
  const state=battleState;
  const setLabel=(action,label,active)=>{
    const button=panel.querySelector('[data-admin="'+action+'"]');
    if(!button) return;
    button.textContent=label;
    button.classList.toggle("is-active",Boolean(active));
    button.setAttribute("aria-pressed",active?"true":"false");
  };
  setLabel("toggle-unlock","INSTANT UNLOCK: "+(save.adminInstantUnlock?"ON":"OFF"),save.adminInstantUnlock);
  setLabel("toggle-money","INFINITE MONEY: "+(state.adminInfiniteMoney?"ON":"OFF"),state.adminInfiniteMoney);
  setLabel("toggle-recharge","INSTANT RECHARGE: "+(state.adminInstantRecharge?"ON":"OFF"),state.adminInstantRecharge);
  setLabel("toggle-god","GOD MODE: "+(state.adminGodMode?"ON":"OFF"),state.adminGodMode);
  const status=panel.querySelector("[data-admin-status]");
  if(status) {
    const alive=(state.enemies||[]).filter(enemy=>Number(enemy.hp)>0&&enemy.mode!=="dead").length;
    status.textContent="Enemies alive: "+alive+"  ·  Cats deployed: "+(state.playerUnits||[]).filter(cat=>Number(cat.hp)>0).length+
      "  ·  Stage: "+(state.levelName||"Test");
  }
}
function setAdminInfiniteMoney(enabled) {
  if(!battleState) return;
  const state=battleState;
  if(enabled&&!state.adminInfiniteMoney) {
    state.adminMoneyOriginal={maxMoney:state.maxMoney,baseIncomePerSecond:state.baseIncomePerSecond};
    state.adminInfiniteMoney=true;
    state.maxMoney=999999999;
    state.money=state.maxMoney;
    state.baseIncomePerSecond=999999999;
  } else if(!enabled&&state.adminInfiniteMoney) {
    const original=state.adminMoneyOriginal||{};
    state.maxMoney=Math.max(1,Number(original.maxMoney)||150);
    state.money=Math.min(state.maxMoney,Number(state.money)||0);
    state.baseIncomePerSecond=Math.max(0,Number(original.baseIncomePerSecond)||2.6);
    state.adminMoneyOriginal=null;
    state.adminInfiniteMoney=false;
  }
}
function ensureAllAdminTestCats() {
  const candidates=[
    {id:2,name:"Tank Cat",level:1,deployCost:1,hp:300,attack:8,range:25,speed:3,recharge:0.1,assetFolder:"tank-cat",spriteSlot:"Cats/tank-cat/slot.png",statsPath:"Cats/tank-cat/stats.json",assetsPath:"Cats/tank-cat/assets.json"},
    makeAxeCatUnit(),makeGrossCatUnit(),makeCowCatUnit(),makeBirdCatUnit(),makeFishCatUnit(),makeLizardCatUnit(),makeTitanCatUnit(),makeBahamutCatUnit()
  ];
  for(const unit of candidates) {
    const existing=save.units.find(item=>String(item.id)===String(unit.id));
    if(!existing) save.units.push({...unit});
    else Object.assign(existing,{assetFolder:unit.assetFolder,spriteSlot:unit.spriteSlot,statsPath:unit.statsPath,assetsPath:unit.assetsPath});
  }
  save.units.sort((a,b)=>Number(a.id)-Number(b.id));
  return save.units;
}
function setAdminInstantUnlock(enabled) {
  const next=Boolean(enabled);
  if(next===Boolean(save.adminInstantUnlock)) return;
  if(next) {
    save.adminUnlockBaseline={
      stageClears:Number(save.stageClears)||0,
      chapterClears:{...save.chapterClears},
      units:JSON.parse(JSON.stringify(save.units)),
      equipped:save.equipped.slice()
    };
    save.adminInstantUnlock=true;
    ensureAllAdminTestCats();
    save.stageClears=46;
    save.chapterClears["2"]=46;
    save.chapterClears["3"]=46;
  } else {
    const baseline=save.adminUnlockBaseline;
    if(baseline) {
      save.stageClears=Math.max(0,Math.min(46,Number(baseline.stageClears)||0));
      save.chapterClears={...defaults.chapterClears,...(baseline.chapterClears||{})};
      save.units=Array.isArray(baseline.units)?baseline.units:defaults.units.map(unit=>({...unit}));
      save.equipped=Array.isArray(baseline.equipped)?baseline.equipped.slice(0,10):[1];
    }
    save.adminInstantUnlock=false;
    delete save.adminUnlockBaseline;
  }
  save.chapterClears["2"]=Math.max(0,Math.min(46,Number(save.chapterClears["2"])||0));
  save.chapterClears["3"]=Math.max(0,Math.min(46,Number(save.chapterClears["3"])||0));
  save.units.forEach(unit=>unit.level=Math.max(1,Math.min(currentCatMaxLevel(),Math.floor(Number(unit.level)||1))));
  persist();
  battleAssetsPromise=null;
  render();
  refreshBattleAdminPanel();
  notify(next?"All Cats and all 46 stages in all three chapters are unlocked.":"Instant unlock disabled. Your previous Cats and stage progress were restored.");
}
function applyAdminMaxUpgrades() {
  if(!battleState) return;
  ensureAllAdminTestCats();
  Object.keys(save.baseUpgrades||{}).forEach(key=>save.baseUpgrades[key]=BASE_UPGRADE_MAX_LEVEL);
  save.xp=999999999;
  save.units.forEach(unit=>unit.level=currentCatMaxLevel());
  const state=battleState;
  state.workerLevel=8;
  state.maxMoney=150+(baseUpgradeLevel("workerCatWallet")-1)*100;
  state.money=state.maxMoney;
  state.baseIncomePerSecond=2.6+(baseUpgradeLevel("workerCatEfficiency")-1)*3;
  state.cooldowns={};
  state.cooldownWasActive={};
  state.adminInstantRecharge=true;
  state.adminInfiniteMoney=false;
  state.adminMoneyOriginal=null;
  setAdminInfiniteMoney(true);
  persist();
  battleAssetsPromise=null;
  render();
  notify("All Cats unlocked and leveled to the current cap. Base upgrades maxed. 999M XP added.");
  refreshBattleAdminPanel();
}
async function loadAdminEnemyAssets(enemyType) {
  const type=battleUnitKey(enemyType);
  if(ADMIN_ENEMY_ASSET_REQUESTS.has(type)) return ADMIN_ENEMY_ASSET_REQUESTS.get(type);
  const request=(async()=>{
    const folder=battleEnemyFolder(type);
    const current=BATTLE_ASSETS[type]||(BATTLE_ASSETS[type]={moving:[],attacks:[],attack:"",attackSprite:"",attackFrameRate:8,attackDuration:0,damagedFrames:[],knockbackFrames:[],damaged:"",idle:"",slot:"enemys/"+folder+"/slot.png"});
    const [assetResult,statResult]=await Promise.allSettled([
      fetch(new URL("enemys/"+encodeURIComponent(folder)+"/assets.json",APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"}),
      fetch(new URL("enemys/"+encodeURIComponent(folder)+"/stats.json",APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"})
    ]);
    if(assetResult.status==="fulfilled"&&assetResult.value.ok) {
      try {
        const data=await assetResult.value.json();
        if(Array.isArray(data.frameCells)&&(Array.isArray(data.atlasParts)||typeof data.atlasImage==="string")) {
          const atlasSource=Array.isArray(data.atlasParts)
            ? "data:image/png;base64,"+(await Promise.all(data.atlasParts.map(async partPath=>{
                const atlasResponse=await fetch(new URL(partPath,APP_BASE_URL).href+"?v="+BATTLE_ASSET_VERSION,{cache:"no-store"});
                if(!atlasResponse.ok) throw new Error("HTTP "+atlasResponse.status+" loading "+partPath);
                return (await atlasResponse.text()).trim();
              }))).join("")
            : await fetchBattleAtlasDataUri(data.atlasImage);
          const framePath=index=>atlasSource+"#frame="+data.frameCells[index].join(",");
          if(Array.isArray(data.walkFrames)) data.moving=data.walkFrames.map(framePath);
          if(Array.isArray(data.attackFrames)) data.attackFrames=data.attackFrames.map(framePath);
          if(Number.isInteger(data.hurtFrame)) {
            data.damagedFrames=[framePath(data.hurtFrame)];
            data.knockbackFrames=[framePath(data.hurtFrame)];
            data.damaged=data.damagedFrames[0];
          }
          data.idle=data.moving?.[0]||data.idle;
        }
        if(Array.isArray(data.moving)&&data.moving.length) current.moving=data.moving;
      if(Array.isArray(data.idleFrames)&&data.idleFrames.length) current.idleFrames=data.idleFrames;
        if(Array.isArray(data.attackFrames)&&data.attackFrames.length) current.attacks=data.attackFrames;
        else if(Array.isArray(data.attacks)&&data.attacks.length) current.attacks=data.attacks;
        if(Array.isArray(data.damagedFrames)) current.damagedFrames=data.damagedFrames;
        if(Array.isArray(data.knockbackFrames)) current.knockbackFrames=data.knockbackFrames;
        if(typeof data.attackFrameRate==="number") current.attackFrameRate=data.attackFrameRate;
        if(typeof data.attackDuration==="number") current.attackDuration=data.attackDuration;
        if(data.idle) current.idle=data.idle;
        if(data.attack) current.attack=data.attack;
        if(data.attackSprite) current.attackSprite=data.attackSprite;
        if(data.damaged) current.damaged=data.damaged;
        if(data.slot) current.slot=data.slot;
      } catch(error) { console.warn("Admin enemy asset manifest failed:",type,error); }
    }
    if(statResult.status==="fulfilled"&&statResult.value.ok) {
      try {
        const data=await statResult.value.json();
        if(data&&typeof data==="object") BATTLE_UNIT_STATS[type]={...(BATTLE_UNIT_STATS[type]||{}),...data};
      } catch(error) { console.warn("Admin enemy stat manifest failed:",type,error); }
    }
    if(!current.moving.length&&!current.idle&&BATTLE_ASSETS.doge) {
      current.moving=BATTLE_ASSETS.doge.moving||[];
      current.attacks=BATTLE_ASSETS.doge.attacks||[];
      current.idle=BATTLE_ASSETS.doge.idle||"";
      current.attack=BATTLE_ASSETS.doge.attack||"";
      current.damaged=BATTLE_ASSETS.doge.damaged||"";
    }
    return current;
  })();
  ADMIN_ENEMY_ASSET_REQUESTS.set(type,request);
  return request;
}
function spawnAdminEnemyAt(enemyType,x) {
  if(!battleState||battleState.ended) return null;
  const type=battleUnitKey(enemyType);
  const key=type+"-admin-"+battleState.nextEnemyKey++;
  const enemy=createBattleEnemy(type,key,x,Math.floor(Math.random()*1000));
  if(!enemy) return null;
  battleState.enemies.push(enemy);
  ensureBattleEntityNode(enemy);
  updateBattleEntityView(enemy);
  return enemy;
}
async function spawnAdminCatFromPanel() {
  if(!battleState||battleState.ended||scene!=="fight") return;
  const state=battleState;
  await loadBattleAssetManifests();
  if(battleState!==state||scene!=="fight") return;
  const select=stage.querySelector("#admin-cat-select");
  const levelInput=stage.querySelector("#admin-cat-level");
  const sideSelect=stage.querySelector("#admin-cat-side");
  const unnerfedInput=stage.querySelector("#admin-lizard-unnerfed");
  const unit=save.units.find(item=>battleUnitKey(item)===(select?.value||"cat"));
  if(!unit) return notify("Select a Cat first.");
  const level=Math.max(1,Math.min(20,Math.floor(Number(levelInput?.value)||1)));
  const side=sideSelect?.value==="enemy"?"enemy":"player";
  const type=battleUnitKey(unit);
  const unnerfedLizard=Boolean(unnerfedInput?.checked)&&type==="lizard-cat"&&side==="player";
  if(type==="bahamut-cat"&&!(BATTLE_ASSETS[type]?.moving?.length||BATTLE_ASSETS[type]?.idle)) {
    return notify("Bahamut's Canva frame images have not been imported into GitHub yet.");
  }
  const selected={...unit,level};
  if(side==="player") {
    spawnPlayerCat(selected,{free:true,unnerfedLizard});
  } else {
    const x=battleBaseContactPercent("enemy");
    const enemy=createBattleEnemy(type,"admin-cat-"+battleState.nextEnemyKey++,x,Math.floor(Math.random()*1000),{
      adminCat:true,unit:selected,level
    });
    if(!enemy) return notify("That Cat could not be spawned as an enemy.");
    battleState.enemies.push(enemy);
    ensureBattleEntityNode(enemy);
    updateBattleEntityView(enemy);
  }
  updateFightUI();
  refreshBattleAdminPanel();
  notify("Spawned Level "+level+" "+unit.name+" on the "+(side==="player"?"player":"enemy")+" team"+(unnerfedLizard?" (unnerfed)":"")+".");
}
async function spawnAdminEnemyTypes(types) {
  if(!battleState||battleState.ended||scene!=="fight") return;
  const requested=(types||[]).map(battleUnitKey).filter(type=>BATTLE_UNIT_STATS[type]);
  const assetsToLoad=[...new Set(requested)];
  if(!requested.length) return notify("No valid enemy types selected.");
  const state=battleState;
  const status=stage.querySelector("[data-admin-status]");
  if(status) status.textContent="Loading "+assetsToLoad.length+" enemy type"+(assetsToLoad.length===1?"":"s")+"…";
  const spawnButton=stage.querySelector('[data-admin="spawn-all"]');
  if(spawnButton) spawnButton.disabled=true;
  try {
    await Promise.all(assetsToLoad.map(loadAdminEnemyAssets));
    if(battleState!==state||scene!=="fight") return;
    const enemyBase=battleBaseCenterPercent("enemy");
    const catBase=battleBaseCenterPercent("cat");
    const lane=catBase-enemyBase;
    requested.forEach((type,index)=>{
      const ratio=requested.length===1?0.12:0.06+0.68*(index/(requested.length-1));
      spawnAdminEnemyAt(type,enemyBase+lane*ratio);
    });
    updateFightUI();
    refreshBattleAdminPanel();
    notify("Spawned "+requested.length+" enemy"+(requested.length===1?"":"s")+".");
  } finally {
    if(spawnButton&&spawnButton.isConnected) spawnButton.disabled=false;
  }
}
function toggleBattleAdminPanel() {
  if(scene!=="fight"||!battleState) return;
  adminPanelOpen=!adminPanelOpen;
  const panel=stage.querySelector(".battle-admin-panel");
  if(panel) {
    panel.hidden=!adminPanelOpen;
    if(adminPanelOpen) {
      const closeButton=panel.querySelector('[data-admin="close"]');
      if(closeButton) closeButton.focus();
    }
  }
  if(adminPanelOpen) refreshBattleAdminPanel();
}
async function handleBattleAdminAction(action) {
  if(!battleState||scene!=="fight") return;
  const state=battleState;
  if(action==="close") {
    adminPanelOpen=false;
    const panel=stage.querySelector(".battle-admin-panel");
    if(panel) panel.hidden=true;
    return;
  }
  if(action==="toggle-unlock") {
    setAdminInstantUnlock(!save.adminInstantUnlock);
    return;
  }
  if(action==="spawn-cat") {
    if(state.ended) return notify("Restart the stage before spawning test Cats.");
    await spawnAdminCatFromPanel();
    return;
  }
  if(action==="max-upgrades") {
    if(state.ended) return notify("Restart the stage before changing test upgrades.");
    applyAdminMaxUpgrades();
    return;
  }
  if(action==="toggle-money") {
    if(state.ended) return;
    setAdminInfiniteMoney(!state.adminInfiniteMoney);
    updateFightUI();refreshBattleAdminPanel();return;
  }
  if(action==="toggle-recharge") {
    if(state.ended) return;
    state.adminInstantRecharge=!state.adminInstantRecharge;
    if(state.adminInstantRecharge) Object.keys(state.cooldowns).forEach(key=>state.cooldowns[key]=0);
    updateFightUI();refreshBattleAdminPanel();return;
  }
  if(action==="toggle-god") {
    if(state.ended) return;
    state.adminGodMode=!state.adminGodMode;
    updateFightUI();refreshBattleAdminPanel();return;
  }
  if(action==="max-speed") {
    if(state.ended) return;
    state.speedMultiplier=3;state.lastTickAt=performance.now();
    updateFightUI();return;
  }
  if(action==="spawn-selected") {
    if(state.ended) return;
    const select=stage.querySelector("#admin-enemy-select");
    const countInput=stage.querySelector("#admin-enemy-count");
    const type=select?select.value:"doge";
    const amount=Math.max(1,Math.min(50,Math.floor(Number(countInput&&countInput.value)||1)));
    await spawnAdminEnemyTypes(Array(amount).fill(type));
    return;
  }
  if(action==="spawn-all") {
    if(state.ended) return;
    await spawnAdminEnemyTypes(adminEnemyTypes());
    return;
  }
  if(action==="clear-enemies") {
    state.enemies.forEach(enemy=>{
      const node=stage.querySelector('[data-battle-entity="'+enemy.key+'"]');
      if(node) node.remove();
    });
    state.enemies=[];updateFightUI();refreshBattleAdminPanel();notify("All enemies cleared.");return;
  }
  if(action==="heal") {
    state.catBaseHp=state.catBaseMaxHp;
    state.enemyBaseHp=state.enemyBaseMaxHp;
    state.playerUnits.forEach(cat=>{
      cat.hp=cat.maxHp;cat.mode="idle";cat.hitUntil=0;cat.attackEndsAt=0;cat.pendingAttackAt=0;
      updateBattleEntityView(cat);
    });
    updateFightUI();notify("Both bases and all Cats healed.");return;
  }
  if(action==="restart") {
    adminPanelOpen=true;
    battleState=createBattleState();
    render();
    notify("Stage restarted.");
    return;
  }
  if(action==="win") {
    finishBattle("win");
    refreshBattleAdminPanel();
  }
}
function handleAdminAccessCodeKey(event) {
  if(scene!=="fight"||!battleState||event.repeat||event.ctrlKey||event.altKey||event.metaKey) return false;
  const target=event.target;
  const tag=String(target&&target.tagName||"").toLowerCase();
  if(tag==="input"||tag==="textarea"||tag==="select"||(target&&target.isContentEditable)) {
    adminCodeKeyBuffer=[];
    return false;
  }
  if(typeof event.key!=="string"||event.key.length!==1||!/^[a-z0-9]$/i.test(event.key)) {
    if(!["Shift","Control","Alt","Meta","CapsLock"].includes(event.key)) adminCodeKeyBuffer=[];
    return false;
  }
  const now=performance.now();
  adminCodeKeyBuffer=adminCodeKeyBuffer.filter(item=>now-item.at<=5000);
  adminCodeKeyBuffer.push({key:event.key.toLowerCase(),at:now});
  if(adminCodeKeyBuffer.length>ADMIN_ACCESS_CODE.length) adminCodeKeyBuffer.shift();
  if(adminCodeKeyBuffer.length===ADMIN_ACCESS_CODE.length&&adminCodeKeyBuffer.map(item=>item.key).join("")===ADMIN_ACCESS_CODE) {
    adminCodeKeyBuffer=[];
    toggleBattleAdminPanel();
    if(adminPanelOpen&&save.adminInstantUnlock!==true) setAdminInstantUnlock(true);
    event.preventDefault();
    event.stopImmediatePropagation();
    return true;
  }
  return false;
}

function setBattlePaused(paused) {
  if(scene!=="fight"||!battleState||battleState.ended) return;
  const state=battleState;
  state.paused=Boolean(paused);
  state.lastTickAt=performance.now();
  const overlay=stage.querySelector(".fight-pause-overlay");
  if(overlay) overlay.hidden=!state.paused;
  const button=stage.querySelector(".fight-pause-toggle");
  if(button) {
    button.textContent=state.paused?"▶":"Ⅱ";
    button.setAttribute("aria-label",state.paused?"Resume battle":"Pause battle");
    button.setAttribute("aria-pressed",state.paused?"true":"false");
  }
  if(typeof musicPlayer!=="undefined"&&musicPlayer) {
    if(state.paused&&typeof musicPlayer.pauseCompat==="function") musicPlayer.pauseCompat();
    else if(!state.paused&&typeof musicPlayer.playCompat==="function") musicPlayer.playCompat();
  }
}
function toggleBattlePause() {
  if(!battleState) return;
  setBattlePaused(!battleState.paused);
}
function renderFight() {
  if (!battleState) battleState=createBattleState();
  const chapterLevels=chapterStageList(currentChapter);
  const selectedLevel=chapterLevels[selectedLevelIndex]||chapterLevels[0];
  const levelFolder="Levels/"+(selectedLevel.name==="The Great Abyss"?"Maldives":selectedLevel.name==="Floating Continent"?"Hawaii":selectedLevel.name);
  const levelConfig=battleState.levelConfig||defaultBattleLevelConfig(selectedLevel.name);
  const levelBackgroundUrl=battleAssetUrl(levelFolder+"/"+levelConfig.background);
  const enemyBaseUrl=battleAssetUrl(levelFolder+"/"+levelConfig.enemyBase);
  const catBaseUrl=battleAssetUrl("sprites/battle/catbase.png");
  const walletLevel=Math.max(1,Number(battleState.workerLevel)||1);
  const walletAffordable=walletLevel<8 && battleState.money>=50*walletLevel && !battleState.ended;
  const walletImageUrl=battleAssetUrl(walletAffordable?"sprites/battle/walletup.png":"sprites/battle/walletdown.png");
  const cannonImageUrl=battleAssetUrl("sprites/original_sheets/cat-base-accessory-icon.webp");
  const equippedUnits=save.equipped.map(id=>save.units.find(unit=>String(unit.id)===String(id))).filter(Boolean).slice(0,10);
  const slotLayout=save.battleSlotLayout==="pages"?"pages":"two-row";
  const slotPageCount=Math.max(1,Math.ceil(equippedUnits.length/5));
  save.battleSlotPage=Math.max(0,Math.min(slotPageCount-1,Math.floor(Number(save.battleSlotPage)||0)));
  const visibleUnits=slotLayout==="pages"?equippedUnits.slice(save.battleSlotPage*5,save.battleSlotPage*5+5):equippedUnits;
  const slots=visibleUnits.map(unit=>{
    const cost=battleUnitStats(unit).price;
    const cooldown=Number(battleState.cooldowns[unit.id]||0);
    const disabled=battleState.money<cost||cooldown>0.05||Boolean(battleState.ended);
    return '<button class="fight-unit-slot'+(cooldown>0.05?" is-recharging":"")+'" data-go="deploy:'+unit.id+'" data-battle-slot="'+unit.id+'" aria-label="Deploy '+unit.name+'" '+(disabled?"disabled":"")+'>'+
      '<img src="'+battleSlotImage(unit)+'" alt="" draggable="false">'+
      '<span class="fight-slot-recharge-track" aria-hidden="true"><span class="fight-slot-recharge-fill" style="width:'+(cooldown>0.05?Math.max(0,Math.min(100,(1-cooldown/Math.max(0.1,battleUnitStats(unit).recharge))*100)):100)+'%"></span></span>'+
      '<span class="fight-slot-cooldown">'+(cooldown>0.05?Math.ceil(cooldown):cost+"¢")+'</span>'+
    '</button>';
  }).join("");
  const slotPager=slotLayout==="pages"&&slotPageCount>1
    ? '<div class="fight-slot-pagination"><button type="button" data-go="slot-page-prev" aria-label="Previous five Cats">‹</button><span class="fight-slot-page-label">'+(save.battleSlotPage+1)+' / '+slotPageCount+'</span><button type="button" data-go="slot-page-next" aria-label="Next five Cats">›</button></div>'
    : "";
  const entities=[...battleState.playerUnits,...battleState.enemies].map(battleEntityMarkup).join("");
  const deathSouls=(battleState.deathSouls||[]).map(battleDeathSoulMarkup).join("");
  return '<section class="screen fight-screen" aria-label="' + selectedLevel.name + ' battle">'+
    '<div class="fight-world-zoom" style="--battle-world-zoom:'+((Number(battleState.cameraZoom)||1.22).toFixed(2))+'">'+
      '<img class="fight-background-art" src="' + levelBackgroundUrl + '" alt="" draggable="false">'+
      '<div class="fight-sky-wash"></div><div class="fight-ground"></div>'+
      '<img class="fight-base enemy-castle" src="' + enemyBaseUrl + '" alt="" draggable="false">'+
      '<img class="fight-base player-castle" src="' + catBaseUrl + '" alt="" draggable="false">'+
      '<div class="fight-unit-layer">'+entities+deathSouls+'</div>'+
      '<div class="fight-base-hud fight-enemy-hud"><strong class="fight-enemy-hp">500 / 500</strong></div>'+
      '<div class="fight-base-hud fight-player-hud"><strong class="fight-cat-hp">1000 / 1000</strong></div>'+
    '</div>'+
    '<button class="fight-pause-toggle" data-go="toggle-pause" aria-pressed="false" aria-label="Pause battle">Ⅱ</button>'+
    '<button class="fight-speed-toggle" data-go="toggle-speed" aria-pressed="false" aria-label="Cycle battle speed">1× SPEED</button>'+
    '<div class="fight-money"><strong class="fight-money-value" aria-label="Money '+Math.floor(battleState.money)+' of '+battleState.maxMoney+'">'+currencyRatioSpriteMarkup(Math.floor(battleState.money),battleState.maxMoney)+'</strong></div>'+
    '<button class="fight-worker-cat" data-go="wallet-upgrade" aria-label="Upgrade wallet">'+
      '<img class="fight-worker-icon" data-active-source="' + walletImageUrl + '" src="' + walletImageUrl + '" alt="" draggable="false">'+
      '<span class="fight-wallet-level-indicator" data-level="'+walletLevel+'" aria-label="Wallet level '+walletLevel+'">'+walletLevelSpriteMarkup(walletLevel)+'</span></button>'+
    '<footer class="fight-bottom">'+
      '<div class="fight-slot-group">'+
        '<div class="fight-unit-slots" data-layout="'+slotLayout+'">'+(slots||'<div class="fight-no-slots">Equip a Cat to deploy it.</div>')+'</div>'+slotPager+
      '</div>'+
      '<button class="fight-cannon" type="button" disabled aria-label="Cat Cannon not implemented yet"><img class="fight-cannon-sprite" src="' + cannonImageUrl + '" alt="" draggable="false"><small>CANNON</small></button>'+
    '</footer>'+
    '<div class="fight-result" hidden><div class="fight-result-panel"><strong class="fight-result-title">STAGE CLEAR!</strong><p class="fight-result-copy">Korea cleared! Claim your reward.</p><button class="fight-result-button" data-go="win">CONTINUE</button></div></div>'+
    '<div class="fight-pause-overlay" hidden><div class="fight-pause-card"><strong>BATTLE PAUSED</strong><button type="button" data-go="toggle-pause">RESUME</button><button class="fight-pause-quit" type="button" data-go="quit-level">QUIT LEVEL</button></div></div>'+
    renderBattleAdminPanel()+
  '</section>';
}
const UPGRADE_CAT_FOLDERS = {
  cat:"cat",
  "tank-cat":"tank-cat",
  "axe-cat":"axe-cat",
  "gross-cat":"Gross-Cat",
  "cow-cat":"Cow-Cat",
  "bird-cat":"Bird-Cat",
  "fish-cat":"Fish-Cat",
  "lizard-cat": "Lizard-Cat",
  "titan-cat": "Titan-Cat"
};
const UPGRADE_CAT_BIOS = {
  cat:"An ordinary cat who dreams of ruling the world. Simple, dependable, and always ready to fight.",
  "tank-cat":"A sturdy cat with a tough body. Its high health makes it a reliable frontline defender.",
  "axe-cat":"A cat carrying a powerful axe. Its attacks are especially effective against Red enemies.",
  "gross-cat":"A lanky cat with an incredible reach. It can strike enemies from far away.",
  "cow-cat":"A speedy single-target attacker that rushes into the enemy line and strikes rapidly.",
  "bird-cat":"A fragile area attacker that hits groups of enemies from the back line.",
  "fish-cat":"A tough, short-range fighter with heavy damage and strength against Red enemies.",
  "lizard-cat":"A long-range dragon-like attacker that fires from far behind the frontline.",
  "titan-cat":"A powerful area attacker with high health and strong damage."
};
const UPGRADE_BASE_ROWS = [
  {key:"workerCatWallet",name:"Worker Cat Wallet",icon:"¢",bio:"Increases the maximum amount of money you can hold during battle."},
  {key:"workerCatEfficiency",name:"Worker Cat Efficiency",icon:"+¢",bio:"Increases the money you earn automatically while fighting."},
  {key:"research",name:"Research",icon:"⌛",bio:"Reduces the time needed before your Cats can be deployed again."},
  {key:"catBaseHealth",name:"Cat Base Health",icon:"♥",bio:"Adds more health to your Cat Base so it can take more damage."}
];
function upgradeUnitKey(unit) {
  return String(unit&&(unit.assetFolder||unit.spriteFolder||unit.name)||"cat")
    .toLowerCase().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
}
function upgradeSlotImageForUnit(unit) {
  const folder=UPGRADE_CAT_FOLDERS[upgradeUnitKey(unit)]||unit.assetFolder||"cat";
  return battleAssetUrl("Cats/"+folder+"/UpgradeSlot.png");
}
function upgradeEscape(value) {
  return String(value??"").replace(/&/g,"&amp;").replace(/</g,"&lt;")
    .replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;");
}
function upgradeStatsForItem(item) {
  if(!item||item.kind!=="unit") return null;
  const current=battleUnitStats(item.unit);
  const next=item.level<currentCatMaxLevel()?battleUnitStats({...item.unit,level:item.level+1}):null;
  return {current,next};
}
function buildUpgradeCatalog() {
  const rank={cat:0,"tank-cat":1,"axe-cat":2,"gross-cat":3,"cow-cat":4,"bird-cat":5,"fish-cat":6,"lizard-cat":7,"titan-cat":8};
  const orderedUnits=save.units.slice().sort((a,b)=>{
    const first=rank[upgradeUnitKey(a)]??100;
    const second=rank[upgradeUnitKey(b)]??100;
    return first-second;
  });
  const cats=orderedUnits.map(unit=>{
    const unitKey=upgradeUnitKey(unit);
    const folder=UPGRADE_CAT_FOLDERS[unitKey]||unit.assetFolder||"cat";
    const level=Math.max(1,Math.min(currentCatMaxLevel(),Math.floor(Number(unit.level)||1)));
    const stats=upgradeStatsForItem({kind:"unit",unit,level});
    const bio=upgradeBioCache.get(unitKey)||UPGRADE_CAT_BIOS[unitKey]||"A cat ready to join the battle.";
    return {
      key:"unit:"+String(unit.id),kind:"unit",unit,unitId:String(unit.id),name:String(unit.name||"Cat"),
      folder,statsPath:unit.statsPath||"Cats/"+folder+"/stats.json",level,max:currentCatMaxLevel(),
      cost:level>=currentCatMaxLevel()?0:catUpgradeCost(unit),bio,stats
    };
  });
  const abilities=UPGRADE_BASE_ROWS.map(row=>{
    const level=baseUpgradeLevel(row.key);
    return {
      key:"base:"+row.key,kind:"base",baseKey:row.key,name:row.name,icon:row.icon,
      level,max:BASE_UPGRADE_MAX_LEVEL,cost:level>=BASE_UPGRADE_MAX_LEVEL?0:baseUpgradeCost(level),
      bio:row.bio
    };
  });
  return [...cats,...abilities];
}
function upgradeItemByKey(key) {
  return buildUpgradeCatalog().find(item=>item.key===key)||null;
}
function upgradeCardMarkup(item,equipMode=false) {
  const active=item.key===selectedUpgradeKey;
  const draggableEquipCard=equipMode&&item.kind==="unit";
  const equipClass=draggableEquipCard?" equip-cat-tile":"";
  const equipDragAttributes=draggableEquipCard
    ? ' draggable="true" data-equip-unit-id="'+upgradeEscape(item.unitId)+'" aria-grabbed="false"'
    : "";
  const category=item.kind==="unit"?"CAT UNIT":"CAT BASE";
  const level=currencySpriteMarkup(item.level,"currency-size-upgrade");
  const cost=item.level>=item.max
    ? '<span class="upgrade-wedge-max">MAX</span>'
    : currencySpriteMarkup(item.cost,"currency-size-upgrade-cost");
  const art=item.kind==="unit"
    ? '<div class="upgrade-card-art-wrap"><img class="upgrade-card-art" src="'+"Cats/"+upgradeEscape(item.folder)+"/UpgradeSlot.png"+'?v=20261124-02" alt="" draggable="false">'+
      '<span class="upgrade-wedge-info"><span class="upgrade-wedge-level"><small>LEVEL</small>'+level+'<small>/ '+item.max+'</small></span>'+
      '<span class="upgrade-wedge-cost"><small>XP</small>'+cost+'</span></span></div>'
    : '<div class="upgrade-card-ability-art" aria-hidden="true"><span>'+upgradeEscape(item.icon)+'</span>'+
      '<span class="upgrade-base-level">LEVEL '+level+' / '+item.max+'</span></div>';
  return '<button class="upgrade-card'+(active?' is-active':'')+equipClass+'" type="button"'+equipDragAttributes+' data-go="upgrade-select:'+upgradeEscape(item.key)+'" data-upgrade-key="'+upgradeEscape(item.key)+'" aria-pressed="'+(active?"true":"false")+'">'+
    '<span class="upgrade-card-category">'+category+'</span>'+art+
    '</button>';
}
function upgradeStatSummary(item) {
  if(item.kind==="unit"&&item.stats) {
    const now=item.stats.current;
    const next=item.stats.next;
    return next
      ? "HP "+now.health+" → "+next.health+"     ATK "+now.damage+" → "+next.damage
      : "HP "+now.health+"     ATK "+now.damage+"     MAX LEVEL";
  }
  if(item.baseKey==="workerCatWallet") return "WALLET MAXIMUM  +"+((item.level-1)*100)+"¢";
  if(item.baseKey==="workerCatEfficiency") return "PASSIVE INCOME  +"+((item.level-1)*3)+"¢ / SEC";
  if(item.baseKey==="research") return "COOLDOWN REDUCTION  "+((item.level-1)*0.2).toFixed(1)+" SEC";
  if(item.baseKey==="catBaseHealth") return "CAT BASE HEALTH  +"+((item.level-1)*1000).toLocaleString()+" HP";
  return "";
}
function upgradeDetailMarkup(item) {
  return '<div class="upgrade-selected-name">'+upgradeEscape(item.name)+'</div>'+
    '<p class="upgrade-bio-text" data-upgrade-bio>'+upgradeEscape(item.bio)+'</p>';
}
function updateUpgradeDetails(item) {
  if(!item) return;
  const name=stage.querySelector(".upgrade-selected-name");
  const bio=stage.querySelector("[data-upgrade-bio]");
  const action=stage.querySelector(".upgrade-action-button");
  if(name) name.textContent=item.name;
  if(bio) bio.textContent=item.bio;
  if(action) {
    const isMax=item.level>=item.max;
    action.disabled=isMax;
    action.setAttribute("aria-label",isMax?item.name+" is max level":"Upgrade "+item.name+" for "+item.cost+" XP");
  }
}
function refreshUpgradeCardSelection(track,activeKey) {
  track.querySelectorAll(".upgrade-card").forEach(card=>{
    const active=card.dataset.upgradeKey===activeKey;
    card.classList.toggle("is-active",active);
    card.setAttribute("aria-pressed",active?"true":"false");
  });
  const item=upgradeItemByKey(activeKey);
  if(item) updateUpgradeDetails(item);
}
function syncUpgradeCarouselSelection(track) {
  if(!track) return;
  const cards=Array.from(track.querySelectorAll(".upgrade-card"));
  if(!cards.length) return;
  const center=track.scrollLeft+track.clientWidth/2;
  let nearest=cards[0],nearestDistance=Infinity;
  for(const card of cards) {
    const cardCenter=card.offsetLeft+card.offsetWidth/2;
    const distance=Math.abs(cardCenter-center);
    if(distance<nearestDistance) { nearest=card; nearestDistance=distance; }
  }
  if(nearest.dataset.upgradeKey!==selectedUpgradeKey) {
    selectedUpgradeKey=nearest.dataset.upgradeKey;
    refreshUpgradeCardSelection(track,selectedUpgradeKey);
  }
}
function selectUpgradeCard(key) {
  const track=stage.querySelector(".upgrade-carousel");
  if(!track) return;
  const card=Array.from(track.querySelectorAll(".upgrade-card")).find(item=>item.dataset.upgradeKey===key);
  if(!card) return;
  selectedUpgradeKey=key;
  refreshUpgradeCardSelection(track,key);
  const targetLeft=card.offsetLeft-(track.clientWidth-card.offsetWidth)/2;
  track.scrollTo({left:Math.max(0,targetLeft),behavior:"smooth"});
}
function loadUpgradeBios() {
  const tasks=save.units.map(unit=>{
    const key=upgradeUnitKey(unit);
    if(upgradeBioCache.has(key)) return Promise.resolve();
    if(upgradeBioRequests.has(key)) return upgradeBioRequests.get(key);
    const folder=UPGRADE_CAT_FOLDERS[key]||unit.assetFolder||"cat";
    const path=unit.statsPath||"Cats/"+folder+"/stats.json";
    const request=fetch(new URL(path,APP_BASE_URL).href,{cache:"force-cache"})
      .then(response=>{if(!response.ok) throw new Error("HTTP "+response.status);return response.json();})
      .then(stats=>{if(stats&&typeof stats.Bio==="string"&&stats.Bio.trim()) upgradeBioCache.set(key,stats.Bio.trim());})
      .catch(error=>{console.warn("Could not load Cat Bio for upgrade menu:",key,error);})
      .finally(()=>upgradeBioRequests.delete(key));
    upgradeBioRequests.set(key,request);
    return request;
  });
  Promise.all(tasks).then(()=>{
    if(scene!=="upgrade") return;
    const item=upgradeItemByKey(selectedUpgradeKey);
    if(item) updateUpgradeDetails(item);
  });
}
function setupUpgradeCarousel() {
  const track=stage.querySelector(".upgrade-carousel");
  if(!track) return;
  const initial=Array.from(track.querySelectorAll(".upgrade-card")).find(card=>card.dataset.upgradeKey===selectedUpgradeKey)||
    track.querySelector(".upgrade-card");
  if(initial) {
    selectedUpgradeKey=initial.dataset.upgradeKey;
    track.scrollLeft=Math.max(0,initial.offsetLeft-(track.clientWidth-initial.offsetWidth)/2);
    refreshUpgradeCardSelection(track,selectedUpgradeKey);
  }
  track.addEventListener("scroll",()=>{
    if(upgradeCarouselFrame) cancelAnimationFrame(upgradeCarouselFrame);
    upgradeCarouselFrame=requestAnimationFrame(()=>{
      upgradeCarouselFrame=0;
      syncUpgradeCarouselSelection(track);
    });
  },{passive:true});
  track.addEventListener("wheel",event=>{
    if(track.scrollWidth>track.clientWidth+2) {
      event.preventDefault();
      track.scrollLeft+=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
    }
  },{passive:false});
  let mousePointerId=null;
  let mouseStartX=0;
  let mouseStartScroll=0;
  let mouseDragged=false;
  track.addEventListener("pointerdown",event=>{
    if(event.pointerType!=="mouse"||event.button!==0||(scene==="equip"&&event.target.closest("[data-equip-unit-id]"))) return;
    mousePointerId=event.pointerId;
    mouseStartX=event.clientX;
    mouseStartScroll=track.scrollLeft;
    mouseDragged=false;
  });
  track.addEventListener("pointermove",event=>{
    if(mousePointerId!==event.pointerId) return;
    const delta=event.clientX-mouseStartX;
    if(!mouseDragged&&Math.abs(delta)>6) {
      mouseDragged=true;
      track.classList.add("is-dragging");
      track.setPointerCapture(event.pointerId);
    }
    if(mouseDragged) {
      event.preventDefault();
      track.scrollLeft=mouseStartScroll-delta;
    }
  });
  const finishMouseDrag=event=>{
    if(mousePointerId!==event.pointerId) return;
    if(mouseDragged) {
      track.dataset.suppressCardClick="true";
      track.classList.remove("is-dragging");
    }
    mousePointerId=null;
    mouseDragged=false;
  };
  track.addEventListener("pointerup",finishMouseDrag);
  track.addEventListener("pointercancel",finishMouseDrag);
  track.addEventListener("lostpointercapture",finishMouseDrag);
  track.addEventListener("click",event=>{
    if(track.dataset.suppressCardClick!=="true") return;
    delete track.dataset.suppressCardClick;
    event.preventDefault();
    event.stopPropagation();
  });
  track.addEventListener("keydown",event=>{
    if(event.key!=="ArrowLeft"&&event.key!=="ArrowRight") return;
    event.preventDefault();
    const cards=Array.from(track.querySelectorAll(".upgrade-card"));
    const current=cards.findIndex(card=>card.dataset.upgradeKey===selectedUpgradeKey);
    const next=cards[Math.max(0,Math.min(cards.length-1,current+(event.key==="ArrowRight"?1:-1)))];
    if(next) selectUpgradeCard(next.dataset.upgradeKey);
  });
  loadUpgradeBios();
}
function renderUpgrade() {
  const items=buildUpgradeCatalog();
  if(!items.some(item=>item.key===selectedUpgradeKey)) selectedUpgradeKey=items[0]?.key||"";
  const selected=items.find(item=>item.key===selectedUpgradeKey)||items[0];
  const cards=items.map(item=>upgradeCardMarkup(item,false)).join("");
  const xp=currencySpriteMarkup(save.xp,"currency-size-upgrade-header");
  return '<section class="screen upgrade-screen" aria-label="Cat upgrades">'+
    '<img class="upgrade-background-art" src="sprites/backgrounds/UpgradeMenu/MainBackgounrd.png?v=20261106-07" alt="" draggable="false">'+
    '<img class="upgrade-character-art" src="sprites/backgrounds/UpgradeMenu/charecters.png?v=20261106-07" alt="" draggable="false">'+
    '<img class="upgrade-topbar-art" src="sprites/backgrounds/UpgradeMenu/topbar.png?v=20261106-07" alt="" draggable="false">'+
    '<img class="upgrade-side-wood upgrade-side-wood-left" src="sprites/backgrounds/UpgradeMenu/Woodpannel.png?v=20261106-07" alt="" draggable="false">'+
    '<img class="upgrade-side-wood upgrade-side-wood-right" src="sprites/backgrounds/UpgradeMenu/Woodpannel.png?v=20261106-07" alt="" draggable="false">'+
    '<div class="upgrade-footer"><span>Cat Food</span><img src="sprites/ui/Cat_Food.png?v=20261106-07" alt="" draggable="false"><strong>'+money(save.catFood)+'</strong></div>'+
    '<header class="upgrade-header"><strong>UPGRADE</strong><span class="upgrade-xp-readout"><small>XP</small>'+xp+'</span></header>'+
    '<div class="upgrade-carousel" aria-label="Scroll through Cat and Cat Base upgrades">'+cards+'</div>'+
    '<section class="upgrade-bottom-copy" aria-live="polite">'+upgradeDetailMarkup(selected)+'</section>'+
    '<button class="upgrade-back-button" type="button" data-go="upgrade-back" aria-label="Back to Cat Base"><img src="sprites/ui/backbutton.png?v=20261106-07" alt="" draggable="false"></button>'+
    '<button class="upgrade-action-button" type="button" data-go="upgrade-buy" aria-label="'+(selected.level>=selected.max?upgradeEscape(selected.name+" is max level"):"Upgrade "+upgradeEscape(selected.name))+'">'+
      '<img src="sprites/backgrounds/UpgradeMenu/upgradebutton.png?v=20261106-07" alt="" draggable="false">'+
    '</button>'+
  '</section>';
}

function renderDictionary(equip=false) {
  if(equip) {
    const ids=save.equipped.slice(0,10);
    const slots=Array.from({length:10},(_,index)=>{
      const unit=save.units.find(candidate=>String(candidate.id)===String(ids[index]));
      const icon=unit?'<img src="'+battleSlotImage(unit)+'" alt="" draggable="false">':'';
      const label=unit?upgradeEscape(unit.name):"Empty slot "+(index+1);
      return '<button class="equip-slot'+(unit?' is-filled':' is-empty')+'" type="button" data-equip-slot="'+index+'" aria-label="Slot '+(index+1)+': '+label+(unit?'. Click to remove':' — drop a Cat here')+'" title="'+(unit?'Click to remove '+label:'Drop a Cat into this slot')+'">'+
        '<span class="equip-slot-number">'+(index+1)+'</span>'+icon+
      '</button>';
    }).join("");
    const items=buildUpgradeCatalog().filter(item=>item.kind==="unit");
    if(!items.some(item=>item.key===selectedUpgradeKey)) selectedUpgradeKey=items[0]?.key||"";
    const selected=items.find(item=>item.key===selectedUpgradeKey)||items[0];
    const cards=items.map(item=>upgradeCardMarkup(item,true)).join("");
    const xp=currencySpriteMarkup(save.xp,"currency-size-upgrade-header");
    return '<section class="screen equip-screen upgrade-screen" aria-label="Equip Cats">'+
      '<img class="upgrade-background-art" src="sprites/backgrounds/UpgradeMenu/MainBackgounrd.png?v=20261106-07" alt="" draggable="false">'+
      '<img class="upgrade-character-art" src="sprites/backgrounds/UpgradeMenu/charecters.png?v=20261106-07" alt="" draggable="false">'+
      '<img class="upgrade-topbar-art" src="sprites/backgrounds/UpgradeMenu/topbar.png?v=20261106-07" alt="" draggable="false">'+
      '<img class="upgrade-side-wood upgrade-side-wood-left" src="sprites/backgrounds/UpgradeMenu/Woodpannel.png?v=20261106-07" alt="" draggable="false">'+
      '<img class="upgrade-side-wood upgrade-side-wood-right" src="sprites/backgrounds/UpgradeMenu/Woodpannel.png?v=20261106-07" alt="" draggable="false">'+
      '<div class="upgrade-footer"><span>Cat Food</span><img src="sprites/ui/Cat_Food.png?v=20261106-07" alt="" draggable="false"><strong>'+money(save.catFood)+'</strong></div>'+
      '<header class="upgrade-header equip-upgrade-header"><strong>UPGRADE</strong><span class="upgrade-xp-readout"><small>XP</small>'+xp+'</span></header>'+
      '<div class="equip-slot-grid" aria-label="Battle lineup — click a filled slot to remove its Cat">'+slots+'</div>'+
      '<div class="equip-inventory-title">UPGRADE MENU</div>'+
      '<div class="upgrade-carousel equip-upgrade-carousel" aria-label="Drag a Cat upgrade card into a battle slot">'+cards+'</div>'+
      '<section class="upgrade-bottom-copy" aria-live="polite">'+upgradeDetailMarkup(selected)+'</section>'+
      '<button class="upgrade-back-button" type="button" data-go="upgrade-back" aria-label="Back to Cat Base"><img src="sprites/ui/backbutton.png?v=20261106-07" alt="" draggable="false"></button>'+
      '<button class="upgrade-action-button" type="button" data-go="upgrade-buy" aria-label="'+(selected.level>=selected.max?upgradeEscape(selected.name+" is max level"):"Upgrade "+upgradeEscape(selected.name))+'">'+
        '<img src="sprites/backgrounds/UpgradeMenu/upgradebutton.png?v=20261106-07" alt="" draggable="false">'+
      '</button>'+
    '</section>';
  }
  const layoutControls=equip
    ? '<div class="equip-lineup-settings"><strong>10-CAT BATTLE LINEUP</strong><span>Choose how your deployed Cat slots are arranged.</span><div><button type="button" data-go="slot-layout:two-row" class="'+(save.battleSlotLayout==="two-row"?"is-selected":"")+'">5 TOP + 5 BOTTOM</button><button type="button" data-go="slot-layout:pages" class="'+(save.battleSlotLayout==="pages"?"is-selected":"")+'">5 AT A TIME · SCROLL TO SWITCH</button></div><small>'+equippedCatCount()+' / 10 Cats equipped</small></div>'
    : "";
  const body = pageCopy(equip?"Tap a Cat to add or remove it from your battle lineup. You can equip up to ten Cats.":"Cats you have discovered are shown here.")+
    layoutControls+
    '<div class="cat-grid">'+save.units.map((unit,i)=>{
      const isEquipped = save.equipped.includes(unit.id);
      const stats=battleUnitStats(unit);
      const level=Math.max(1,Math.floor(Number(unit.level)||1));
      const unitArt=unit.spriteSlot
        ? '<img class="cat-head-sprite" src="'+battleAssetUrl(unit.spriteSlot)+'" alt="" draggable="false">'
        : (unit.assetFolder==="axe-cat"
          ? '<img class="cat-head-sprite axe-cat-card-sprite" src="'+battleAssetUrl("Cats/axe-cat/moving/frame-001.png")+'" alt="" draggable="false">'
          : catHead());
      return '<button class="cat-tile" data-go="'+(equip?"equipunit:":"unitinfo:")+i+'"><div class="cat-tile-art">'+unitArt+'</div><strong>'+unit.name+'</strong><small>Level '+level+' · HP '+stats.health+' · ATK '+stats.damage+(equip?(isEquipped?" · Equipped":" · Not equipped"):"")+'</small></button>';
    }).join("")+'</div>';
  if (equip) return renderWindow("Equip Cats",body,"base");
  return renderWindow("Cat Dictionary",body,"base");
}
function renderTreasure() {
  const body = pageCopy("Manage your treasures, rewards, and cat collection.")+
    '<div class="menu-list">'+
      row("Treasure","Collected treasures and chapter progress.","treasurelist")+
      row("Cat Capsules","Use tickets to recruit more cats.","go:capsules")+
      row("Storage","View your items and tickets.","go:storage")+
      row("Missions","Complete goals and claim rewards.","go:missions")+
      row("Gamatoto Expedition","Send Gamatoto to search for items.","go:gamatoto")+
      row("Other Menu","Settings, mailbox, and save controls.","go:menu")+
    '</div>';
  return renderWindow("Treasure",body,"base");
}
function renderGeneric(key) {
  if (key === "capsules") {
    const body = pageCopy("Choose a capsule to draw. Your ticket count is shown on each option.") +
      '<div class="capsule-sprite-options">' +
        '<button class="capsule-sprite-button" data-go="rare" aria-label="Draw Rare Cat Capsule">' +
          '<img class="capsule-option-icon" src="sprites/ui/rarecapsules.png?v=20261026-20" alt="" draggable="false">' +
          '<span class="capsule-option-copy"><strong>Rare Cat Capsule</strong><small>RARE TICKETS: '+save.rareTickets+'</small></span>' +
          '<span class="capsule-option-action">DRAW</span>' +
        '</button>' +
        '<button class="capsule-sprite-button" data-go="normal" aria-label="Draw Normal Cat Capsule">' +
          '<img class="capsule-option-icon" src="sprites/ui/Normalcapsule.png?v=20261026-20" alt="" draggable="false">' +
          '<span class="capsule-option-copy"><strong>Normal Cat Capsule</strong><small>NORMAL TICKETS: '+save.normalTickets+'</small></span>' +
          '<span class="capsule-option-action">DRAW</span>' +
        '</button>' +
      '</div>';
    return renderWindow("Cat Capsules", body, "base");
  }
  const data = {
    treasurelist:["Treasure","Chapter 1 treasures: 1 of 3 collected.",[
      ["Energy drink","A small energy reserve.","noop","VIEW"],
      ["Bronze treasure","A treasure waiting to be collected.","collect","COLLECT"],
      ["Gold treasure","Locked until more stages are cleared.","locked","LOCKED"]
    ]],
    gamatoto:["Gamatoto Expedition","Send Gamatoto away to collect a small demo reward.",[
      ["Start expedition","The expedition is ready to go.","expedition","SEND"],
      ["Collect results","A simulated reward for testing menus.","collect","COLLECT"]
    ]],
    missions:["Missions","Complete a task and collect a reward.",[
      ["Win a stage","Reward: 100 XP.","mission","CLAIM"],
      ["Daily reward","Reward: 300 XP after completing a mission.","daily","CLAIM"]
    ]],
    storage:["Storage","Your current items and resources.",[
      ["Rare Cat Tickets",String(save.rareTickets)+" ticket(s).","noop","VIEW"],
      ["Normal Cat Tickets",String(save.normalTickets)+" ticket(s).","noop","VIEW"],
      ["Cat Food",money(save.catFood)+" cat food.","go:store","STORE"]
    ]],
    capsules:["Cat Capsules","Spend tickets for a random cat.",[
      ["Rare Cat Capsule",String(save.rareTickets)+" rare ticket(s).","rare","DRAW"],
      ["Normal Cat Capsule",String(save.normalTickets)+" normal ticket(s).","normal","DRAW"]
    ]],
    store:["Cat Food Store","This fan demo does not process real-money purchases.",[
      ["Free daily cat food","Claim one free cat food for this demo.","dailyfood","CLAIM"],
      ["Cat Food balance",money(save.catFood)+" cat food available.","noop","OK"]
    ]],
    menu:["Menu","Open the other Cat Base menus here.",[
      ["Cat Guide","View your unlocked cats.","go:dictionary","OPEN"],
      ["Enemy Guide","View enemies you've encountered.","go:enemyguide","OPEN"],
      ["Treasure","View chapter treasure progress.","go:treasure","OPEN"],
      ["Missions","Check demo tasks and rewards.","go:missions","OPEN"],
      ["Gamatoto","Open expedition menu.","go:gamatoto","OPEN"],
      ["Storage","View collected items.","go:storage","OPEN"],
      ["Save game","Save progress on this browser.","save","SAVE"],
      ["Settings","Toggle demo audio settings.","go:settings","OPEN"],
      ["Return to Title","Go back to the title screen.","go:title","OPEN"],
      ["Reset progress","Reset this browser’s demo save.","reset","RESET"]
    ]],
    mailbox:["Mailbox",save.mail?"You have an unopened welcome gift.":"No new messages.",[
      [save.mail?"Welcome Gift":"Welcome Gift · Claimed","Reward: 1,000 XP.","mailgift",save.mail?"CLAIM":"CLAIMED"]
    ]],
    settings:["Settings","Settings are saved on this device.",[
      ["Sound Effects",save.sound?"On":"Off","sound",save.sound?"ON":"OFF"],
      ["Music",save.music?"On":"Off","music",save.music?"ON":"OFF"],
      ["Save Progress","Save your current demo progress.","save","SAVE"],
      ["Reset Progress","Erase this browser’s demo save.","reset","RESET"]
    ]],
    enemyguide:["Enemy Guide","Enemies will appear here as the chapter and battle systems are added.",[
      ["Back to Menu","Return to the Cat Base menu list.","go:menu","BACK"]
    ]],
    about:["About","An unofficial browser fan remake. Original Battle Cats art, sound, and full battle mechanics are not included in this menu demo.",[
      ["Return to Title","Back to the title screen.","go:title","BACK"]
    ]]
  };
  const entry = data[key] || data.menu;
  const body = pageCopy(entry[1])+'<div class="menu-list">'+entry[2].map(item=>row(item[0],item[1],item[2],item[3])).join("")+'</div>';
  const back = key==="settings"||key==="mailbox"||key==="about"?"title":"base";
  return renderWindow(entry[0],body,back);
}
function render() {
  let html;
  switch(scene) {
    case "loading": html=renderLoading(); break;
    case "intro": html=renderIntro(); break;
    case "title": html=renderTitle(); break;
    case "chapters": html=renderChapterSelect(); break;
    case "base": html=renderBase(); break;
    case "battle": html=renderBattle(); break;
    case "stage": html=renderStage(); break;
    case "fight": html=renderFight(); break;
    case "upgrade": html=renderUpgrade(); break;
    case "equip": html=renderDictionary(true); break;
    case "dictionary": html=renderDictionary(false); break;
    case "treasure": html=renderTreasure(); break;
    default: html=renderGeneric(scene);
  }
  stage.innerHTML = html;
  if(scene==="upgrade"||scene==="equip") setupUpgradeCarousel();
  if (scene==="stage") {
    const list=stage.querySelector(".world-country-list");
    const selectedRow=stage.querySelector(".world-country-row.is-selected");
    if(list&&selectedRow) {
      const rowLeft=selectedRow.offsetLeft-list.offsetLeft;
      const rowRight=rowLeft+selectedRow.offsetWidth;
      if(rowRight>list.scrollLeft+list.clientWidth) list.scrollLeft=rowRight-list.clientWidth+14;
      else if(rowLeft<list.scrollLeft) list.scrollLeft=rowLeft-14;
    }
    if(list) {
      list.addEventListener("wheel",event=>{
        if(list.scrollWidth>list.clientWidth) {
          event.preventDefault();
          list.scrollLeft+=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
        }
      },{passive:false});
      let pointerId=null;
      let startX=0;
      let startScrollLeft=0;
      let dragged=false;
      list.addEventListener("pointerdown",event=>{
        if(event.pointerType!=="mouse"||event.button!==0) return;
        pointerId=event.pointerId;
        startX=event.clientX;
        startScrollLeft=list.scrollLeft;
        dragged=false;
      });
      list.addEventListener("pointermove",event=>{
        if(pointerId!==event.pointerId) return;
        const delta=event.clientX-startX;
        if(!dragged&&Math.abs(delta)>6) {
          dragged=true;
          list.classList.add("is-mouse-dragging");
          list.setPointerCapture(event.pointerId);
        }
        if(dragged) {
          event.preventDefault();
          list.scrollLeft=startScrollLeft-delta;
        }
      });
      const finishListDrag=event=>{
        if(pointerId!==event.pointerId) return;
        if(dragged) {
          list.dataset.suppressClick="true";
          list.classList.remove("is-mouse-dragging");
        }
        pointerId=null;
        dragged=false;
      };
      list.addEventListener("pointerup",finishListDrag);
      list.addEventListener("pointercancel",finishListDrag);
      list.addEventListener("lostpointercapture",finishListDrag);
      list.addEventListener("click",event=>{
        if(list.dataset.suppressClick!=="true") return;
        delete list.dataset.suppressClick;
        event.preventDefault();
        event.stopPropagation();
      },true);
    }
  }
  if(scene==="fight") {
    const fightScreen=stage.querySelector(".fight-screen");
    if(fightScreen) {
      fightScreen.addEventListener("wheel",event=>{
        if(event.target.closest(".fight-unit-slots")&&save.battleSlotLayout==="pages") {
          const pageCount=Math.ceil(equippedCatCount()/5);
          if(pageCount>1) {
            const direction=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
            if(Math.abs(direction)>0.5) {
              event.preventDefault();
              save.battleSlotPage=(Math.max(0,Math.floor(Number(save.battleSlotPage)||0))+(direction>0?1:-1)+pageCount)%pageCount;
              persist();
              render();
            }
          }
          return;
        }
        if(event.target.closest(".fight-bottom,.fight-zoom-controls,.fight-back,.fight-money,.fight-worker-cat,.fight-result,.battle-admin-panel")) return;
        const horizontalDelta=Math.abs(event.deltaX)>0.5?event.deltaX:(event.shiftKey?event.deltaY:0);
        if(Math.abs(horizontalDelta)>0.5) {
          event.preventDefault();
          panBattleCamera(-horizontalDelta);
          return;
        }
        if(Math.abs(event.deltaY)<1) return;
        event.preventDefault();
        setBattleZoom(event.deltaY<0?0.05:-0.05);
      },{passive:false});
      fightScreen.addEventListener("pointermove",event=>{
        if(!battleState) return;
        const blocked=event.target.closest(".fight-bottom,.fight-zoom-controls,.fight-back,.fight-money,.fight-worker-cat,.fight-result,.battle-admin-panel");
        const rect=fightScreen.getBoundingClientRect();
        const edgeZone=Math.max(44,Math.min(112,rect.width*0.1));
        const topLimit=rect.top+Math.max(42,rect.height*0.08);
        const bottomLimit=rect.bottom-Math.max(106,rect.height*0.19);
        if(blocked||event.clientY<topLimit||event.clientY>bottomLimit) {
          battleState.cameraEdgeDirection=0;
          return;
        }
        battleState.cameraEdgeDirection=event.clientX<rect.left+edgeZone?-1:
          (event.clientX>rect.right-edgeZone?1:0);
      });
      fightScreen.addEventListener("pointerleave",()=>{
        if(battleState) battleState.cameraEdgeDirection=0;
      });
    }
    const fightBackground=stage.querySelector(".fight-background-art");
    if(fightBackground) fightBackground.addEventListener("error",()=>{
      if(!fightBackground.dataset.fallback) {
        fightBackground.dataset.fallback="1";
        fightBackground.src="Levels/Korea/background.png?v=20261028-12";
      }
    },{once:true});
    const playerCastle=stage.querySelector(".player-castle");
    if(playerCastle) playerCastle.addEventListener("error",()=>{
      if(!playerCastle.dataset.fallback) {
        playerCastle.dataset.fallback="1";
        playerCastle.style.display="";
        playerCastle.src="Levels/Korea/cat-base.png?v=20261028-12";
      }
    },{once:true});
  }
  if (scene==="fight") startBattleRuntime(); else if (battleTimer!==null || battleState) stopBattleRuntime();
  const worldMapArt = stage.querySelector(".world-map-art-background");
  if (worldMapArt) worldMapArt.addEventListener("error", () => {
    worldMapArt.src = "https://static.wikia.nocookie.net/battle-cats/images/7/71/EOC_map.png/revision/latest?cb=20211025210429";
  }, {once:true});
  const loadingScreen = stage.querySelector(".loading-screen");
  if (loadingScreen) loadingScreen.addEventListener("animationend", event => {
    if (event.target === loadingScreen && scene === "loading" && loadingScreen.classList.contains("loading-fading-out")) {
      introFadeFromBlack = true;
      scene = "intro";
      render();
    }
  });
  const chapterScreen = stage.querySelector(".chapter-select-screen");
  if (chapterScreen) chapterScreen.addEventListener("animationend", event => {
    if (event.target === chapterScreen && scene === "chapters" && chapterScreen.classList.contains("chapter-leaving")) {
      const destination = chapterLeavingDestination || "base";
      chapterLeavingDestination = "";
      if (destination === "base") baseFadeFromBlack = true;
      if (destination === "title") titleFadeFromBlack = true;
      navigate(destination);
    }
  });
  const introStory = stage.querySelector(".intro-story");
  if (introStory) introStory.addEventListener("animationend", () => {
    if (scene === "intro" && introStory.isConnected) leaveIntro();
  }, {once:true});
  const introScreen = stage.querySelector(".intro-screen");
  if (introScreen) {
    introScreen.addEventListener("click", () => {
      if (scene === "intro") leaveIntro();
    });
    introScreen.addEventListener("animationend", event => {
      if (event.target === introScreen && event.animationName === "intro-screen-fade-out") {
        finishIntroExit(introScreen);
      }
    });
  }
  stage.querySelectorAll(".title-intro-play, .title-intro-settings").forEach(button => {
    button.addEventListener("animationend", () => {
      button.classList.remove("title-intro-play", "title-intro-settings");
    }, {once:true});
  });
  const titleArt = stage.querySelector(".title-background-sprite");
  if (titleArt) titleArt.addEventListener("error", () => { titleArt.src = "sprites/original_sheets/main-menu-ver-10-10.webp"; }, {once:true});
  const baseArt = stage.querySelector(".base-screenshot-image");
  if (baseArt) baseArt.addEventListener("error", () => { baseArt.src = "sprites/cat-base-reference.jpg"; }, {once:true});
  stage.querySelectorAll(".cat-head-sprite").forEach(icon => {
    icon.addEventListener("error", () => { icon.src = "sprites/original_sheets/cat-base-menu-icon.webp"; }, {once:true});
  });
  persist();
  syncMusicForScene();
}
function navigate(next) {
  if (navigationTimer !== null) {
    clearTimeout(navigationTimer);
    navigationTimer = null;
  }
  const previous = scene;
  const isTitleBaseTransition =
    (previous === "title" && next === "base") ||
    (previous === "base" && next === "title");
  if (!isTitleBaseTransition || previous === next) {
    scene = next;
    render();
    return;
  }

  const currentScreen = stage.querySelector(".screen");
  if (!currentScreen) {
    scene = next;
    render();
    return;
  }

  currentScreen.classList.add(next === "base" ? "screen-exit-to-base" : "screen-exit-to-title");
  currentScreen.style.pointerEvents = "none";
  navigationTimer = setTimeout(() => {
    navigationTimer = null;
    scene = next;
    render();
    const enteringScreen = stage.querySelector(".screen");
    if (enteringScreen) {
      enteringScreen.classList.add(next === "base" ? "screen-enter-from-title" : "screen-enter-from-base");
    }
  }, 350);
}
function notify(message) {
  let element = $(".toast");
  if (!element) {
    element = document.createElement("div");
    element.className = "toast";
    $(".game").appendChild(element);
  }
  element.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{if(element.isConnected)element.remove();},2300);
}
function recruit(rare) {
  const pool = rare
    ? [{name:"Dragon Cat"},{name:"Bird Cat"},{name:"Titan Cat"}]
    : [{name:"Fish Cat"},{name:"Gross Cat"},{name:"Lizard Cat"}];
  const picked = pool[Math.floor(Math.random()*pool.length)];
  save.units.push({id:Date.now(),name:picked.name,level:1,cost:100});
  render();
  notify("New cat recruited: "+picked.name+"!");
}
function beginChapterSelection() {
  if (scene !== "title") return;
  if (navigationTimer !== null) {
    clearTimeout(navigationTimer);
    navigationTimer = null;
  }
  const titleScreen = stage.querySelector(".real-title-screen");
  if (!titleScreen) {
    scene = "chapters";
    render();
    return;
  }
  if (titleScreen.classList.contains("title-leaving-for-chapters")) return;
  titleScreen.classList.add("title-leaving-for-chapters");
  titleScreen.style.pointerEvents = "none";
  navigationTimer = setTimeout(() => {
    navigationTimer = null;
    if (scene === "title") {
      scene = "chapters";
      render();
    }
  },850);
}

function leaveChapterSelect(destination) {
  if (scene !== "chapters") return;
  const chapterScreen = stage.querySelector(".chapter-select-screen");
  if (!chapterScreen) {
    if (destination === "base") baseFadeFromBlack = true;
    if (destination === "title") titleFadeFromBlack = true;
    navigate(destination);
    return;
  }
  if (chapterScreen.classList.contains("chapter-leaving")) return;
  chapterLeavingDestination = destination;
  chapterScreen.classList.add("chapter-leaving");
  chapterScreen.style.pointerEvents = "none";
}

function finishIntroExit(introScreen) {
  if (scene !== "intro" || !introScreen || !introScreen.classList.contains("intro-leaving")) return;
  if (introExitTimer !== null) {
    clearTimeout(introExitTimer);
    introExitTimer = null;
  }
  titleFadeFromBlack = true;
  navigate("title");
}

function leaveIntro() {
  if (scene !== "intro") return;
  const introScreen = stage.querySelector(".intro-screen");
  if (!introScreen) {
    titleFadeFromBlack = true;
    navigate("title");
    return;
  }
  if (introScreen.classList.contains("intro-leaving")) return;
  introScreen.classList.add("intro-leaving");
  introScreen.style.pointerEvents = "none";
  if (introExitTimer !== null) clearTimeout(introExitTimer);
  introExitTimer = setTimeout(() => finishIntroExit(introScreen), 1200);
}

function perform(action) {
  if (!action) return;
  if(action.startsWith("upgrade-select:")) {
    selectUpgradeCard(action.slice("upgrade-select:".length));
    return;
  }
  if(action==="upgrade-back") { navigate("base"); return; }
  if(action==="upgrade-buy") {
    const item=upgradeItemByKey(selectedUpgradeKey);
    if(!item) return;
    if(item.level>=item.max) { playSfx("blocked"); notify(item.name+" is already max level."); return; }
    if(save.xp<item.cost) { playSfx("blocked"); notify("Not enough XP. Need "+money(item.cost)+" XP."); return; }
    const unit=item.kind==="unit"
      ? save.units.find(unit=>String(unit.id)===item.unitId)
      : null;
    if(item.kind==="unit"&&!unit) return;
    save.xp-=item.cost;
    if(item.kind==="unit") {
      unit.level=Math.min(currentCatMaxLevel(),Math.max(1,Math.floor(Number(unit.level)||1))+1);
      playSfx("upgrade");
      persist();
      render();
      const stats=battleUnitStats(unit);
      notify(unit.name+" reached Level "+unit.level+"! HP "+stats.health+" · ATK "+stats.damage);
    } else {
      save.baseUpgrades[item.baseKey]=Math.min(BASE_UPGRADE_MAX_LEVEL,item.level+1);
      playSfx("upgrade");
      persist();
      render();
      notify(item.name+" upgraded to Level "+save.baseUpgrades[item.baseKey]+".");
    }
    return;
  }
  if (action === "intro-back" || action === "intro-skip") return leaveIntro();
  if(action.startsWith("chapter-enter")) {
    const requested=Number(action.split(":")[1]||1);
    if(requested===2&&chapterClearCount(1)<46) return notify("Clear all 46 Empire of Cats Chapter 1 stages to unlock Chapter 2.");
    if(requested===3&&chapterClearCount(2)<46) return notify("Clear all 46 Empire of Cats Chapter 2 stages to unlock Chapter 3.");
    currentChapter=requested===3?3:requested===2?2:1;
    selectedLevelIndex=Math.min(45,chapterClearCount());
    return leaveChapterSelect("base");
  }
  if (action === "chapter-back") return leaveChapterSelect("title");
  if (action.startsWith("go:")) {
    const target = action.slice(3);
    if (scene === "title" && target === "base") return beginChapterSelection();
    return navigate(target);
  }
  if (action.startsWith("stage:")) {
    currentRegion=action.slice(6);
    if(currentRegion!=="empire") currentChapter=1;
    selectedLevelIndex=Math.min(45,chapterClearCount());
    return navigate("stage");
  }
  if (action.startsWith("level:")) {
    const index=Number(action.slice(6));
    const chapterLevels=chapterStageList();
    if(!Number.isInteger(index)||index<0||index>=chapterLevels.length) return;
    if(index>Math.min(45,chapterClearCount())) return notify("Clear "+chapterLevels[index-1].name+" to unlock this stage.");
    selectedLevelIndex=index;
    return render();
  }
  if (action === "stage-battle") {
    if (selectedLevelIndex > Math.min(45,chapterClearCount())) return notify("Clear previous stages to unlock this one.");
    
    battleState=createBattleState();
    return navigate("fight");
  }
  if (action.startsWith("deploy:")) {
    const unit=save.units.find(item=>String(item.id)===action.slice(7));
    if (unit) spawnPlayerCat(unit);
    return;
  }
  if(action==="zoom-in") { setBattleZoom(0.05); return; }
  if(action==="zoom-out") { setBattleZoom(-0.05); return; }
  if(action==="toggle-pause") {
    if(scene!=="fight"||!battleState||battleState.ended) return;
    toggleBattlePause();
    return;
  }
  if(action==="toggle-speed") {
    if(scene!=="fight"||!battleState||battleState.ended) return;
    const current=battleSpeedMultiplier();
    battleState.speedMultiplier=current>=3?1:current+1;
    battleState.lastTickAt=performance.now();
    updateFightUI();
    return;
  }
  if (action==="wallet-upgrade") {
    if (scene!=="fight" || !battleState || battleState.ended) return;
    const maxLevel=8;
    const currentLevel=Math.max(1,Number(battleState.workerLevel)||1);
    if (currentLevel>=maxLevel) return notify("Your wallet is already max level.");
    const efficiencyLevel=baseUpgradeLevel("workerCatEfficiency");
    const cost=(50+(efficiencyLevel-1)*20)*currentLevel;
    if (battleState.money<cost) return notify("Not enough money to upgrade your wallet. Need "+cost+"¢.");
    battleState.money-=cost;
    battleState.workerLevel=currentLevel+1;
    battleState.maxMoney+=50;
    updateFightUI();
    notify("Wallet upgraded to level "+battleState.workerLevel+"! Maximum money increased.");
    return;
  }
  if (action.startsWith("baseupgrade:")) {
    const key=action.slice("baseupgrade:".length);
    if(!Object.prototype.hasOwnProperty.call(defaults.baseUpgrades,key)) return;
    const currentLevel=baseUpgradeLevel(key);
    if(currentLevel>=BASE_UPGRADE_MAX_LEVEL) return notify("That ability is already max level.");
    const cost=baseUpgradeCost(currentLevel);
    if(save.xp<cost) return notify("Not enough XP. Need "+money(cost)+" XP.");
    save.xp-=cost;
    save.baseUpgrades[key]=currentLevel+1;
    playSfx("upgrade");
    persist();
    render();
    notify("Upgrade complete: "+({
      workerCatWallet:"Worker Cat Wallet",
      workerCatEfficiency:"Worker Cat Efficiency",
      research:"Research",
      catBaseHealth:"Cat Base Health"
    }[key])+" Lv. "+(currentLevel+1)+".");
    return;
  }
  if (action.startsWith("unit:")) {
    const unit=save.units[Number(action.split(":")[1])];
    if(!unit) return;
    const currentLevel=Math.max(1,Math.floor(Number(unit.level)||1));
    if(currentLevel>=10) return notify(unit.name+" is already Level 10.");
    const cost=catUpgradeCost(unit);
    if(save.xp<cost) return notify("Not enough XP. Need "+money(cost)+" XP.");
    save.xp-=cost;
    unit.level=currentLevel+1;
    playSfx("upgrade");
    persist();
    render();
    const stats=battleUnitStats(unit);
    notify(unit.name+" reached Level "+unit.level+"! HP "+stats.health+" · ATK "+stats.damage);
    return;
  }
  if (action.startsWith("unitinfo:")) {
    const unit = save.units[Number(action.split(":")[1])];
    if (unit) { const stats=battleUnitStats(unit); notify(unit.name+" · HP "+stats.health+" · ATK "+stats.damage); }
    return;
  }
  if(action.startsWith("slot-layout:")) {
    const layout=action.slice("slot-layout:".length);
    if(layout!=="two-row"&&layout!=="pages") return;
    save.battleSlotLayout=layout;
    save.battleSlotPage=0;
    persist();
    render();
    return;
  }
  if(action==="slot-page-prev"||action==="slot-page-next") {
    const count=Math.ceil(equippedCatCount()/5);
    if(count>1) {
      save.battleSlotPage=(Math.max(0,Math.floor(Number(save.battleSlotPage)||0))+(action==="slot-page-next"?1:-1)+count)%count;
      persist();
      render();
    }
    return;
  }
  if (action.startsWith("equipunit:")) {
    const unit = save.units[Number(action.split(":")[1])];
    if (!unit) return;
    const existingIndex=save.equipped.findIndex(id=>String(id)===String(unit.id));
    if(existingIndex>=0) {
      save.equipped[existingIndex]=null;
      while(save.equipped.length&&(save.equipped[save.equipped.length-1]===null||save.equipped[save.equipped.length-1]===undefined)) save.equipped.pop();
      notify(unit.name+" removed from lineup.");
    } else if(equippedCatCount()>=10) {
      notify("Your battle lineup can hold up to ten Cats.");
    } else {
      const emptyIndex=save.equipped.findIndex(id=>id===null||id===undefined||id==="");
      if(emptyIndex>=0) save.equipped[emptyIndex]=unit.id;
      else save.equipped.push(unit.id);
      notify(unit.name+" added to lineup.");
    }
    persist();
    render();
    return;
  }
  switch(action) {
    case "fight": battleState=createBattleState(); navigate("fight"); break;
    case "retry-battle": battleState=createBattleState(); navigate("fight"); break;
    case "quit-level": navigate("battle"); break;
    case "lose": playSfx("defeat"); navigate("battle"); break;
    case "win": {
      if (!battleState || battleState.ended!=="win") playSfx("victory");
      const completedStageIndex=chapterClearCount();
      const xpReward=250+(Math.max(1,Math.min(3,Number(currentChapter)||1))-1)*250+completedStageIndex*5;
      save.xp += xpReward; save.missions = (save.missions||0)+1;
      setChapterClearCount(currentChapter,completedStageIndex+1);
      selectedLevelIndex=Math.min(45,chapterClearCount());

      let reward = "Victory! +"+xpReward+" XP";
      if (save.stageClears === 1 && !save.units.some(unit => unit.name === "Tank Cat")) {
        save.units.push({id:2,name:"Tank Cat",level:1,deployCost:1,hp:300,attack:8,range:25,speed:5,recharge:0.1,assetFolder:"tank-cat",spriteSlot:"Cats/tank-cat/slot.png",statsPath:"Cats/tank-cat/stats.json"});
        reward = "Victory! +"+xpReward+" XP · Tank Cat unlocked";
      }
      if(save.stageClears>=3&&!save.units.some(unit=>unit.name==="Axe Cat"||Number(unit.id)===3)) {
        save.units.push(makeAxeCatUnit());
        reward += " · Axe Cat unlocked";
      }
      if(currentChapter===1&&save.stageClears>=6&&!save.units.some(unit=>unit.name==="Gross Cat"||Number(unit.id)===4)) {
        save.units.push(makeGrossCatUnit());
        reward += " · Gross Cat unlocked";
      }
      if(currentChapter===1&&save.stageClears>=12&&!save.units.some(unit=>unit.name==="Cow Cat"||Number(unit.id)===5)) {
        save.units.push(makeCowCatUnit());
        reward += " · Cow Cat unlocked";
      }
      if(currentChapter===1&&save.stageClears>=24&&!save.units.some(unit=>unit.name==="Bird Cat"||Number(unit.id)===6)) {
        save.units.push(makeBirdCatUnit());
        reward += " · Bird Cat unlocked";
      }
      if(currentChapter===1&&save.stageClears>=16&&!save.units.some(unit=>unit.name==="Fish Cat"||Number(unit.id)===7)) {
        save.units.push(makeFishCatUnit());
        reward += " · Fish Cat unlocked";
      }
      if(currentChapter===1&&save.stageClears>=20&&!save.units.some(unit=>unit.name==="Lizard Cat"||Number(unit.id)===8)) {
        save.units.push(makeLizardCatUnit());
        reward += " · Lizard Cat unlocked";
      }
      if(currentChapter===1&&save.stageClears>=24&&!save.units.some(unit=>unit.name==="Titan Cat"||Number(unit.id)===9)) {
        save.units.push(makeTitanCatUnit());
        reward += " · Titan Cat unlocked";
      }
      if(currentChapter===3&&completedStageIndex>=chapterStageCount(3)-1&&!save.units.some(unit=>unit.name==="Bahamut Cat"||Number(unit.id)===10)) {
        save.units.push(makeBahamutCatUnit());
        battleAssetsPromise=null;
        reward += " · Bahamut Cat unlocked";
      }
      navigate("battle"); notify(reward);
      break;
    }
    case "rare":
      if (save.rareTickets < 1) return notify("You need a Rare Ticket.");
      save.rareTickets--; playSfx("capsule"); recruit(true); break;
    case "normal":
      if (save.normalTickets < 1) return notify("You need a Normal Ticket.");
      save.normalTickets--; playSfx("capsule"); recruit(false); break;
    case "daily":
      if (save.missions < 1) return notify("Complete a stage first!");
      save.missions = 0; save.xp += 300; playSfx("reward"); render(); notify("Mission reward: +300 XP"); break;
    case "dailyfood":
      save.catFood += 1; playSfx("reward"); render(); notify("+1 Cat Food"); break;
    case "mission":
      save.xp += 100; save.missions = (save.missions||0)+1; playSfx("reward"); render(); notify("Mission complete! +100 XP"); break;
    case "mailgift":
      if (!save.mail) return notify("You have already claimed this gift.");
      save.mail = 0; save.xp += 1000; playSfx("loginReward"); render(); notify("Welcome gift claimed: +1,000 XP"); break;
    case "expedition": notify("Gamatoto has left on an expedition."); break;
    case "collect":
      save.xp += 100; playSfx("reward"); render(); notify("Collected a demo reward: +100 XP"); break;
    case "save": persist(); notify("Game saved on this device."); break;
    case "reset":
      if (confirm("Reset all local demo progress? This cannot be undone.")) {
        save = {...defaults,units:defaults.units.map(unit=>({...unit})),equipped:[1],xpResetVersion:XP_RESET_VERSION};
        persist(); navigate("title"); notify("Progress reset.");
      }
      break;
    case "sound": save.sound=!save.sound; render(); notify("Sound effects "+(save.sound?"on":"off")); if (save.sound) playSfx("button"); break;
    case "music": save.music=!save.music; render(); notify("Music "+(save.music?"on":"off")); break;
    case "locked": notify("This stage is locked in the menu demo."); break;
    case "noop": notify("This item is for display in the menu demo."); break;
    default: notify("Coming soon!");
  }
}
stage.addEventListener("wheel",event=>{
  if(scene!=="fight"||!battleState||save.battleSlotLayout!=="pages") return;
  const slotTrack=event.target.closest('.fight-unit-slots[data-layout="pages"]');
  if(!slotTrack) return;
  const equippedCount=save.units.filter(unit=>save.equipped.includes(unit.id)).length;
  const pageCount=Math.max(1,Math.ceil(equippedCount/5));
  if(pageCount<=1) return;
  const delta=Math.abs(event.deltaX)>Math.abs(event.deltaY)?event.deltaX:event.deltaY;
  if(Math.abs(delta)<2) return;
  event.preventDefault();
  save.battleSlotPage=(Math.max(0,Math.floor(Number(save.battleSlotPage)||0))+(delta>0?1:-1)+pageCount)%pageCount;
  persist();
  render();
},{passive:false});
stage.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (!button || !stage.contains(button)) return;
  if(scene==="equip"&&button.hasAttribute("data-equip-slot")) {
    if(Date.now()-lastEquipDropAt<400) {
      event.preventDefault();
      return;
    }
    const slotIndex=Number(button.dataset.equipSlot);
    const unitId=save.equipped[slotIndex];
    if(unitId===null||unitId===undefined||unitId==="") return;
    event.preventDefault();
    prepareAudioForAction();
    playSfx("back");
    save.equipped=save.equipped.filter((id,index)=>index!==slotIndex&&id!==null&&id!==undefined&&id!=="");
    save.battleSlotPage=0;
    persist();
    render();
    return;
  }
  if(button.dataset.admin) {
    event.preventDefault();
    prepareAudioForAction();
    handleBattleAdminAction(button.dataset.admin);
    return;
  }
  const action = button.dataset.go || "";
  const isStageChoice = scene === "stage" && Boolean(button.closest(".game-row"));
  prepareAudioForAction();

  if (action === "sound" && !save.sound) {
    perform(action);
    playSfx("button");
    return;
  }

  if(action.startsWith("upgrade-select:")) {
    playSfx("select");
    perform(action);
    return;
  }
  if(action==="upgrade-buy") {
    perform(action);
    return;
  }
  playSfx(action==="wallet-upgrade" || action.startsWith("deploy:") ? "deploy" : (action==="intro-back"||action==="upgrade-back") ? "back" : isStageChoice ? "enterBattle" : "button");
  if (action) perform(action);
});

let activeEquipDragId=null;
let lastEquipDropAt=0;
function clearEquipDropPreviews() {
  stage.querySelectorAll(".equip-slot.is-dragover").forEach(slot=>{
    slot.classList.remove("is-dragover");
    const ghost=slot.querySelector(".equip-drag-preview");
    if(ghost) ghost.remove();
  });
}
function moveEquippedCatToSlot(unitId,targetIndex) {
  const unit=save.units.find(candidate=>String(candidate.id)===String(unitId));
  if(!unit||targetIndex<0||targetIndex>9) return;
  const ids=save.equipped.slice(0,10);
  while(ids.length<10) ids.push(null);
  const sourceIndex=ids.findIndex(id=>String(id)===String(unit.id));
  const targetId=ids[targetIndex];
  if(sourceIndex>=0) {
    if(sourceIndex===targetIndex) return;
    if(targetId!==null&&targetId!==undefined&&targetId!=="") {
      ids[sourceIndex]=targetId;
      ids[targetIndex]=unit.id;
    } else {
      ids[sourceIndex]=null;
      ids[targetIndex]=unit.id;
    }
  } else {
    if((targetId===null||targetId===undefined||targetId==="")&&equippedCatCount()>=10) {
      return notify("Your battle lineup can hold up to ten Cats.");
    }
    ids[targetIndex]=unit.id;
  }
  while(ids.length&&(ids[ids.length-1]===null||ids[ids.length-1]===undefined||ids[ids.length-1]==="")) ids.pop();
  save.equipped=ids.slice(0,10);
  persist();
  render();
}
stage.addEventListener("dragstart",event=>{
  const tile=event.target.closest("[data-equip-unit-id]");
  if(!tile||scene!=="equip") return;
  activeEquipDragId=tile.dataset.equipUnitId;
  tile.classList.add("is-dragging");
  tile.setAttribute("aria-grabbed","true");
  if(event.dataTransfer) {
    event.dataTransfer.effectAllowed="move";
    event.dataTransfer.setData("text/plain",activeEquipDragId);
    const image=tile.querySelector("img");
    if(image) {
      const dragIcon=image.cloneNode(true);
      dragIcon.className="equip-drag-icon";
      dragIcon.style.cssText="position:fixed;left:-1000px;top:-1000px;width:34px;height:34px;object-fit:contain;opacity:.35;pointer-events:none;";
      stage.appendChild(dragIcon);
      event.dataTransfer.setDragImage(dragIcon,20,20);
      requestAnimationFrame(()=>dragIcon.remove());
    }
  }
});
stage.addEventListener("dragover",event=>{
  const slot=event.target.closest("[data-equip-slot]");
  if(!slot||scene!=="equip"||!activeEquipDragId) return;
  event.preventDefault();
  if(event.dataTransfer) event.dataTransfer.dropEffect="move";
  if(!slot.classList.contains("is-dragover")) {
    clearEquipDropPreviews();
    slot.classList.add("is-dragover");
    const unit=save.units.find(candidate=>String(candidate.id)===String(activeEquipDragId));
    if(unit) {
      const ghost=document.createElement("img");
      ghost.className="equip-drag-preview";
      ghost.src=battleSlotImage(unit);
      ghost.alt="";
      ghost.draggable=false;
      slot.appendChild(ghost);
    }
  }
});
stage.addEventListener("dragleave",event=>{
  const slot=event.target.closest("[data-equip-slot]");
  if(!slot||slot.contains(event.relatedTarget)) return;
  slot.classList.remove("is-dragover");
  const ghost=slot.querySelector(".equip-drag-preview");
  if(ghost) ghost.remove();
});
stage.addEventListener("drop",event=>{
  const slot=event.target.closest("[data-equip-slot]");
  if(!slot||scene!=="equip") return;
  event.preventDefault();
  const id=activeEquipDragId||(event.dataTransfer&&event.dataTransfer.getData("text/plain"));
  lastEquipDropAt=Date.now();
  clearEquipDropPreviews();
  if(id!==null&&id!==undefined&&id!=="") moveEquippedCatToSlot(id,Number(slot.dataset.equipSlot));
  activeEquipDragId=null;
});
stage.addEventListener("dragend",event=>{
  stage.querySelectorAll(".equip-cat-tile.is-dragging").forEach(tile=>{
    tile.classList.remove("is-dragging");
    tile.setAttribute("aria-grabbed","false");
  });
  activeEquipDragId=null;
  clearEquipDropPreviews();
});
document.addEventListener("keydown", event=>{
  if (scene === "loading") return;
  if(handleAdminAccessCodeKey(event)) return;
  if(scene==="fight"&&battleState&&!event.repeat&&!event.ctrlKey&&!event.altKey&&!event.metaKey&&/^[1-9]$|^0$/.test(event.key)) {
    const slotIndex=event.key==="0"?9:Number(event.key)-1;
    const slots=[...stage.querySelectorAll(".fight-unit-slot[data-battle-slot]")];
    const slot=slots[slotIndex];
    if(slot&&!slot.disabled) {
      event.preventDefault();
      prepareAudioForAction();
      playSfx("deploy");
      perform("deploy:"+slot.dataset.battleSlot);
      return;
    }
  }
  if(event.key==="Escape"&&scene==="fight"&&adminPanelOpen) {
    toggleBattleAdminPanel();
    event.preventDefault();
    return;
  }
  if (event.key==="Escape") {
    if (scene==="intro") { leaveIntro(); return; }
    if (scene==="chapters") { leaveChapterSelect("title"); return; }
    if (scene==="title") return;
    if (scene==="base") navigate("title");
    else if (scene==="stage") navigate("battle");
    else if (scene==="battle") navigate("base");
    else navigate("base");
  }
});
render();
if (scene === "loading") setTimeout(startGameAssetLoading,0);
})();
