// Cast: our 52 characters only (added 2026-11-29). Each constant is a full Outfit for the diorama (house) look.
// Drawn with the rail toon.ts on a canvas, then a costume texture is laid over the jacket pixels only, lit by cardShade so they take the scene light.
import * as THREE from "three";
import { Pen, bodyFront, Outfit, FrontOpts, INK } from "./toon";
import { cardShade, CARD_K } from "./cardshade";

export const SU = 0.00216; // metres per design unit (1000 units = 2.16 m)
const K = 1.5;             // canvas px per design unit
const TOP = 160;          // headroom above the design canvas (tall crests, raised hands)
const BODY = (() => { const g = new THREE.PlaneGeometry(600 * SU, (1000 + TOP) * SU); g.translate(0, (975 + TOP - (1000 + TOP) / 2) * SU, 0); return g; })();


// ---------- Our 52 characters (added 2026-11-29) ----------
// Cast ONLY from these 52, by name. Each constant is a full Outfit for the diorama (house) look.
// Comment line = the character's own spec: Arabic name, role, outfit type, height, default face + arms (skill names), use.
// Mapping notes: top -> jacket; accent -> buttons; pants "#3b3f52" / boots INK (neutral defaults); belt null.
// Hats: cap/bowler read their colour from `cap`; straw is a fixed straw colour; tophat is fixed dark; beret has no branch -> cap.
// Hair: hat "hair" + `hair` colour (default "#2b1d1a" where the spec gives a style but no colour); hairdo "bun" where the spec says bun.
// Bald characters get no hat and no hair (bald is the default). Beard/moustache take the hair colour where known, else "#4a3020".
// Build: child -> "kid"; build >= 1.12 -> "stout"; else "adult". Skin is omitted (default #fbeadf).
// Faces/arms are per-shot choices (FrontOpts), not Outfit fields — the comment records each character's default.

// ----- 26 adult men -----
// captain — قبطان (Captain) — adult, coat — top #223b5e, accent #d99b52, cap #1d2b44, beard — h 1.78 — face determined, arms point — بحر، سفن، مغامرات، نجاة
export const CAPTAIN: Outfit = { jacket: "#223b5e", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#1d2b44", beard: "#4a3020", buttons: "#d99b52", belt: null, build: "adult" };
// explorer — مستكشف (Explorer) — adult, coat — top #8a5a36, accent #e7b53a, straw #c7a24a, mustache — h 1.76 — face determined, arms reach — رحلات، صحارى، غابات، اكتشافات
export const EXPLORER: Outfit = { jacket: "#8a5a36", pants: "#3b3f52", boots: INK, hat: "straw", moustache: "#4a3020", buttons: "#e7b53a", belt: null, build: "adult" };
// scientist — عالم (Scientist) — adult, coat — top #ece5d6, accent #3b6fd2, hair short #8e8a86, glasses — h 1.74 — face thinking, arms chin — مختبرات، تجارب، علوم
export const SCIENTIST: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#8e8a86", glasses: true, buttons: "#3b6fd2", belt: null, build: "adult" };
// detective — محقق (Detective) — adult, coat — top #3c3438, accent #e7b53a, bowler #2b1d1a, mustache — h 1.75 — face thinking, arms chin — جرائم، ألغاز، تحقيقات
export const DETECTIVE: Outfit = { jacket: "#3c3438", pants: "#3b3f52", boots: INK, hat: "bowler", cap: "#2b1d1a", moustache: "#4a3020", buttons: "#e7b53a", belt: null, build: "adult" };
// doctor — طبيب (Doctor) — adult, coat — top #ece5d6, accent #2aa39f, hair short, glasses — h 1.74 — face worried, arms palm — طب، مستشفيات، أوبئة
export const DOCTOR: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", glasses: true, buttons: "#2aa39f", belt: null, build: "adult" };
// pilot — طيار (Pilot) — adult, suit — top #2f3f7a, accent #d9473a, cap #2f3f7a — h 1.78 — face determined, arms up — طيران، حوادث جوية، فضاء
export const PILOT: Outfit = { jacket: "#2f3f7a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#2f3f7a", buttons: "#d9473a", belt: null, build: "adult" };
// engineer — مهندس (Engineer) — adult, shirt — top #e7b53a, accent #2f3f7a, cap #e7b53a, mustache — h 1.76 — face determined, arms hip — بناء، جسور، اختراعات
export const ENGINEER: Outfit = { jacket: "#e7b53a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#e7b53a", moustache: "#4a3020", buttons: "#2f3f7a", belt: null, build: "adult" };
// sailor — بحار (Sailor) — adult, stripes — top #2f3f7a, accent #ece5d6, cap #223b5e, beard — h 1.77 — face worried, arms palm — بحر، عواصف، سفن شراعية
export const SAILOR: Outfit = { jacket: "#2f3f7a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#223b5e", beard: "#4a3020", buttons: "#ece5d6", belt: null, build: "adult" };
// soldier — جندي (Soldier) — adult, coat — top #5a6d3a, accent #3a4a2a, cap #3a4a2a — h 1.8 — face determined, arms up — حروب، معارك، جيوش
export const SOLDIER: Outfit = { jacket: "#5a6d3a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#3a4a2a", buttons: "#3a4a2a", belt: null, build: "adult" };
// king — ملك (King) — adult, suit — top #a8323a, accent #c7a24a, tophat #2b1d1a, mustache — h 1.8 — face smug_content, arms hip — ملوك، قصور، تاريخ
export const KING: Outfit = { jacket: "#a8323a", pants: "#3b3f52", boots: INK, hat: "tophat", moustache: "#4a3020", buttons: "#c7a24a", belt: null, build: "stout" };
// thief — لص (Thief) — adult, coat — top #2b1d1a, accent #6f737c, cap #2b1d1a — h 1.72 — face smug_content, arms shrug — سرقات، هروب، عصابات
export const THIEF: Outfit = { jacket: "#2b1d1a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#2b1d1a", buttons: "#6f737c", belt: null, build: "adult" };
// inventor — مخترع (Inventor) — adult, apron — top #6f737c, accent #e07a2e, hair spiky #4b2f22, glasses — h 1.73 — face laugh_xd, arms up — اختراعات، آلات، عباقرة
export const INVENTOR: Outfit = { jacket: "#6f737c", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#4b2f22", glasses: true, buttons: "#e07a2e", belt: null, build: "adult" };
// journalist — صحفي (Journalist) — adult, suit — top #3b6fd2, accent #ece5d6, bowler #3c3438 — h 1.75 — face determined, arms point — صحافة، تحقيقات، أخبار
export const JOURNALIST: Outfit = { jacket: "#3b6fd2", pants: "#3b3f52", boots: INK, hat: "bowler", cap: "#3c3438", buttons: "#ece5d6", belt: null, build: "adult" };
// chef — طباخ (Chef) — adult, apron — top #ece5d6, accent #d9473a, tophat #ece5d6, mustache — h 1.74 — face delighted, arms palm — أكل، مطاعم، وصفات
export const CHEF: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, hat: "tophat", moustache: "#4a3020", buttons: "#d9473a", belt: null, build: "stout" };
// musician — موسيقار (Musician) — adult, suit — top #7b52b3, accent #e7b53a, bowler #2b1d1a — h 1.76 — face delighted, arms palm — موسيقى، حفلات، ملحنين
export const MUSICIAN: Outfit = { jacket: "#7b52b3", pants: "#3b3f52", boots: INK, hat: "bowler", cap: "#2b1d1a", buttons: "#e7b53a", belt: null, build: "adult" };
// athlete — رياضي (Athlete) — adult, tee — top #d9473a, accent #ece5d6, cap #d9473a — h 1.8 — face laugh_xd, arms up — رياضة، أولمبياد، سباقات
export const ATHLETE: Outfit = { jacket: "#d9473a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#d9473a", buttons: "#ece5d6", belt: null, build: "stout" };
// farmer — فلاح (Farmer) — adult, overalls — top #5a4636, accent #e7b53a, straw #c7a24a, mustache — h 1.75 — face delighted, arms up — زراعة، قرى، محاصيل
export const FARMER: Outfit = { jacket: "#5a4636", pants: "#3b3f52", boots: INK, hat: "straw", moustache: "#4a3020", buttons: "#e7b53a", belt: null, build: "adult" };
// teacher — معلم (Teacher) — adult, suit — top #2f3f7a, accent #c7a24a, beret #3c3438 (no beret branch -> cap), glasses — h 1.74 — face thinking, arms point — مدارس، تعليم، دروس
export const TEACHER: Outfit = { jacket: "#2f3f7a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#3c3438", glasses: true, buttons: "#c7a24a", belt: null, build: "adult" };
// judge — قاضي (Judge) — adult, suit — top #2b1d1a, accent #ece5d6, hair short #ece8e2, glasses — h 1.78 — face determined, arms rest — محاكم، قضايا، عدالة
export const JUDGE: Outfit = { jacket: "#2b1d1a", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#ece8e2", glasses: true, buttons: "#ece5d6", belt: null, build: "adult" };
// pirate — قرصان (Pirate) — adult, coat — top #a8323a, accent #2b1d1a, straw #2b1d1a, beard — h 1.77 — face laugh_xd, arms point — قراصنة، كنوز، بحار
export const PIRATE: Outfit = { jacket: "#a8323a", pants: "#3b3f52", boots: INK, hat: "straw", beard: "#4a3020", buttons: "#2b1d1a", belt: null, build: "adult" };
// astronaut — رائد فضاء (Astronaut) — adult, suit — top #ece5d6, accent #2aa39f, cap #ece5d6 — h 1.78 — face determined, arms up — فضاء، رواد، كواكب
export const ASTRONAUT: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#ece5d6", buttons: "#2aa39f", belt: null, build: "adult" };
// firefighter — رجل إطفاء (Firefighter) — adult, coat — top #d9473a, accent #e7b53a, cap #d9473a, mustache — h 1.8 — face determined, arms reach — حرائق، إنقاذ، طوارئ
export const FIREFIGHTER: Outfit = { jacket: "#d9473a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#d9473a", moustache: "#4a3020", buttons: "#e7b53a", belt: null, build: "stout" };
// policeman — شرطي (Policeman) — adult, suit — top #2f3f7a, accent #3b6fd2, cap #1d2b44, mustache — h 1.79 — face determined, arms point — شرطة، جرائم، مطاردات
export const POLICEMAN: Outfit = { jacket: "#2f3f7a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#1d2b44", moustache: "#4a3020", buttons: "#3b6fd2", belt: null, build: "adult" };
// merchant — تاجر (Merchant) — adult, suit — top #c7a24a, accent #7b52b3, bowler #4b2f22, mustache — h 1.74 — face smug_content, arms shrug — تجارة، أسواق، صفقات
export const MERCHANT: Outfit = { jacket: "#c7a24a", pants: "#3b3f52", boots: INK, hat: "bowler", cap: "#4b2f22", moustache: "#4a3020", buttons: "#7b52b3", belt: null, build: "adult" };
// blacksmith — حداد (Blacksmith) — adult, apron — top #3a3436, accent #e07a2e, hair short #2b1d1a, beard — h 1.82 — face determined, arms palm — حرف، ورش، صناعة
export const BLACKSMITH: Outfit = { jacket: "#3a3436", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", beard: "#2b1d1a", buttons: "#e07a2e", belt: null, build: "stout" };
// fisherman — صياد (Fisherman) — adult, overalls — top #2a5a7a, accent #e7b53a, straw #c7a24a, beard — h 1.75 — face delighted, arms palm — صيد، بحر، قرى ساحلية
export const FISHERMAN: Outfit = { jacket: "#2a5a7a", pants: "#3b3f52", boots: INK, hat: "straw", beard: "#4a3020", buttons: "#e7b53a", belt: null, build: "adult" };

// ----- 18 adult women -----
// queen — ملكة (Queen) — adult, dress — top #7b52b3, accent #c7a24a, hair bun #2b1d1a — h 1.7 — face smug_content, arms hip — ملكات، قصور، تاريخ
export const QUEEN: Outfit = { jacket: "#7b52b3", pants: "#3b3f52", boots: INK, dress: "#7b52b3", hat: "hair", hair: "#2b1d1a", hairdo: "bun", buttons: "#c7a24a", belt: null, build: "adult" };
// scientist_f — عالمة (Scientist F) — adult, coat — top #ece5d6, accent #3b6fd2, hair bun #4b2f22, glasses — h 1.68 — face thinking, arms chin — مختبرات، تجارب، علوم
export const SCIENTIST_F: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#4b2f22", hairdo: "bun", glasses: true, buttons: "#3b6fd2", belt: null, build: "adult" };
// doctor_f — طبيبة (Doctor F) — adult, shirt — top #ece5d6, accent #2aa39f, hair long #2b1d1a — h 1.68 — face worried, arms palm — طب، مستشفيات، أوبئة
export const DOCTOR_F: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", buttons: "#2aa39f", belt: null, build: "adult" };
// pilot_f — طيارة (Pilot F) — adult, suit — top #2f3f7a, accent #d9473a, cap #2f3f7a, hair short — h 1.7 — face determined, arms up — طيران، حوادث جوية
export const PILOT_F: Outfit = { jacket: "#2f3f7a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#2f3f7a", buttons: "#d9473a", belt: null, build: "adult" };
// teacher_f — معلمة (Teacher F) — adult, dress — top #3f8a8a, accent #ece5d6, hair bob #76482a, glasses — h 1.67 — face delighted, arms point — مدارس، تعليم، دروس
export const TEACHER_F: Outfit = { jacket: "#3f8a8a", pants: "#3b3f52", boots: INK, dress: "#3f8a8a", hat: "hair", hair: "#76482a", glasses: true, buttons: "#ece5d6", belt: null, build: "adult" };
// journalist_f — صحفية (Journalist F) — adult, shirt — top #df6a8f, accent #2f3f7a, hair long #b8743c — h 1.68 — face determined, arms point — صحافة، تحقيقات، أخبار
export const JOURNALIST_F: Outfit = { jacket: "#df6a8f", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#b8743c", buttons: "#2f3f7a", belt: null, build: "adult" };
// explorer_f — مستكشفة (Explorer F) — adult, coat — top #8a5a36, accent #e7b53a, straw #c7a24a, hair short — h 1.69 — face determined, arms reach — رحلات، صحارى، اكتشافات
export const EXPLORER_F: Outfit = { jacket: "#8a5a36", pants: "#3b3f52", boots: INK, hat: "straw", buttons: "#e7b53a", belt: null, build: "adult" };
// detective_f — محققة (Detective F) — adult, coat — top #3c3438, accent #e7b53a, hair bob #2b1d1a — h 1.67 — face thinking, arms chin — جرائم، ألغاز، تحقيقات
export const DETECTIVE_F: Outfit = { jacket: "#3c3438", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", buttons: "#e7b53a", belt: null, build: "adult" };
// nurse — ممرضة (Nurse) — adult, dress — top #ece5d6, accent #2aa39f, hair bun #4b2f22 — h 1.67 — face worried, arms palm — طب، مستشفيات، رعاية
export const NURSE: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, dress: "#ece5d6", hat: "hair", hair: "#4b2f22", hairdo: "bun", buttons: "#2aa39f", belt: null, build: "adult" };
// singer — مغنية (Singer) — adult, dress — top #df6a8f, accent #c7a24a, hair long #d9a95a — h 1.69 — face delighted, arms palm — غناء، حفلات، موسيقى
export const SINGER: Outfit = { jacket: "#df6a8f", pants: "#3b3f52", boots: INK, dress: "#df6a8f", hat: "hair", hair: "#d9a95a", buttons: "#c7a24a", belt: null, build: "adult" };
// farmer_f — فلاحة (Farmer F) — adult, dress — top #4c9a52, accent #e7b53a, hair curly #76482a — h 1.67 — face delighted, arms up — زراعة، قرى، محاصيل
export const FARMER_F: Outfit = { jacket: "#4c9a52", pants: "#3b3f52", boots: INK, dress: "#4c9a52", hat: "hair", hair: "#76482a", buttons: "#e7b53a", belt: null, build: "adult" };
// engineer_f — مهندسة (Engineer F) — adult, shirt — top #e7b53a, accent #2f3f7a, hair ponytail #2b1d1a, glasses — h 1.68 — face determined, arms hip — بناء، جسور، اختراعات
export const ENGINEER_F: Outfit = { jacket: "#e7b53a", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", glasses: true, buttons: "#2f3f7a", belt: null, build: "adult" };
// sailor_f — بحارة (Sailor F) — adult, stripes — top #2f3f7a, accent #ece5d6, cap #223b5e, hair short — h 1.68 — face worried, arms palm — بحر، عواصف، سفن
export const SAILOR_F: Outfit = { jacket: "#2f3f7a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#223b5e", buttons: "#ece5d6", belt: null, build: "adult" };
// writer — كاتبة (Writer) — adult, coat — top #6f737c, accent #e07a2e, hair long #4b2f22, glasses — h 1.67 — face thinking, arms chin — كتابة، روايات، أدب
export const WRITER: Outfit = { jacket: "#6f737c", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#4b2f22", glasses: true, buttons: "#e07a2e", belt: null, build: "adult" };
// athlete_f — رياضية (Athlete F) — adult, tee — top #4c9a52, accent #ece5d6, hair ponytail #b8743c — h 1.7 — face laugh_xd, arms up — رياضة، أولمبياد، سباقات
export const ATHLETE_F: Outfit = { jacket: "#4c9a52", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#b8743c", buttons: "#ece5d6", belt: null, build: "adult" };
// chef_f — طباخة (Chef F) — adult, apron — top #ece5d6, accent #d9473a, hair bun #2b1d1a — h 1.67 — face delighted, arms palm — أكل، مطاعم، وصفات
export const CHEF_F: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", hairdo: "bun", buttons: "#d9473a", belt: null, build: "adult" };
// soldier_f — جندية (Soldier F) — adult, coat — top #5a6d3a, accent #3a4a2a, cap #3a4a2a, hair short — h 1.7 — face determined, arms up — حروب، معارك، جيوش
export const SOLDIER_F: Outfit = { jacket: "#5a6d3a", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#3a4a2a", buttons: "#3a4a2a", belt: null, build: "adult" };
// inventor_f — مخترعة (Inventor F) — adult, apron — top #7b52b3, accent #e7b53a, hair curly #2b1d1a, glasses — h 1.67 — face laugh_xd, arms up — اختراعات، آلات، عباقرة
export const INVENTOR_F: Outfit = { jacket: "#7b52b3", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", glasses: true, buttons: "#e7b53a", belt: null, build: "adult" };

// ----- 4 elders -----
// sage — حكيم (Sage) — elder, coat — top #8a5a36, accent #ece5d6, hair bald #ece8e2, beard, glasses — h 1.72 — face thinking, arms chin — حكمة، فلسفة، تاريخ
export const SAGE: Outfit = { jacket: "#8a5a36", pants: "#3b3f52", boots: INK, beard: "#ece8e2", glasses: true, buttons: "#ece5d6", belt: null, build: "adult" };
// grandmother — جدة (Grandmother) — elder, dress — top #df6a8f, accent #ece5d6, hair bun #ece8e2, glasses — h 1.64 — face delighted, arms up — عائلة، ذكريات، حكايات
export const GRANDMOTHER: Outfit = { jacket: "#df6a8f", pants: "#3b3f52", boots: INK, dress: "#df6a8f", hat: "hair", hair: "#ece8e2", hairdo: "bun", glasses: true, buttons: "#ece5d6", belt: null, build: "adult" };
// old_captain — قبطان عجوز (Old Captain) — elder, coat — top #223b5e, accent #d99b52, cap #1d2b44, hair short #8e8a86, beard — h 1.74 — face determined, arms point — بحر، حكايات بحارة
export const OLD_CAPTAIN: Outfit = { jacket: "#223b5e", pants: "#3b3f52", boots: INK, hat: "cap", cap: "#1d2b44", beard: "#8e8a86", buttons: "#d99b52", belt: null, build: "adult" };
// professor — أستاذ عجوز (Old Professor) — elder, suit — top #3c3438, accent #c7a24a, hair bald #ece8e2, glasses, mustache — h 1.72 — face thinking, arms chin — جامعات، نظريات، تاريخ علم
export const PROFESSOR: Outfit = { jacket: "#3c3438", pants: "#3b3f52", boots: INK, moustache: "#ece8e2", glasses: true, buttons: "#c7a24a", belt: null, build: "adult" };

// ----- 4 children -----
// boy_curious — ولد فضولي (Curious Boy) — child, tee — top #3b6fd2, accent #e7b53a, hair spiky #2b1d1a — h 1.2 — face alarmed, arms shrug — أطفال، أسئلة، دهشة
export const BOY_CURIOUS: Outfit = { jacket: "#3b6fd2", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", buttons: "#e7b53a", belt: null, build: "kid" };
// girl_curious — بنت فضولية (Curious Girl) — child, dress — top #df6a8f, accent #ece5d6, hair bob #4b2f22 — h 1.18 — face alarmed, arms up — أطفال، أسئلة، دهشة
export const GIRL_CURIOUS: Outfit = { jacket: "#df6a8f", pants: "#3b3f52", boots: INK, dress: "#df6a8f", hat: "hair", hair: "#4b2f22", buttons: "#ece5d6", belt: null, build: "kid" };
// boy_explorer — مستكشف صغير (Little Explorer) — child, overalls — top #5a4636, accent #e7b53a, straw #c7a24a, hair short — h 1.22 — face determined, arms reach — مغامرات أطفال، استكشاف
export const BOY_EXPLORER: Outfit = { jacket: "#5a4636", pants: "#3b3f52", boots: INK, hat: "straw", buttons: "#e7b53a", belt: null, build: "kid" };
// girl_scientist — عالمة صغيرة (Little Scientist) — child, tee — top #ece5d6, accent #2aa39f, hair ponytail #2b1d1a, glasses — h 1.19 — face thinking, arms chin — علوم للأطفال، تجارب
export const GIRL_SCIENTIST: Outfit = { jacket: "#ece5d6", pants: "#3b3f52", boots: INK, hat: "hair", hair: "#2b1d1a", glasses: true, buttons: "#2aa39f", belt: null, build: "kid" };

// ---------- Default faces for the 52 ----------
// A character's face is a per-shot expression (FrontOpts `expr`), not part of the Outfit.
// This record gives each character its default emote (skill v3.3 names), so a story uses
// `expr: FACE_52.CAPTAIN` instead of inventing one. Names: determined (v3), thinking, worried,
// smug_content, laugh_xd, delighted, alarmed. (Our names: smug -> smug_content, grin -> laugh_xd,
// happy -> delighted, surprised -> alarmed; determined/thinking/worried are the same.)
export const FACE_52 = {
  CAPTAIN: "determined", EXPLORER: "determined", SCIENTIST: "thinking", DETECTIVE: "thinking",
  DOCTOR: "worried", PILOT: "determined", ENGINEER: "determined", SAILOR: "worried",
  SOLDIER: "determined", KING: "smug_content", THIEF: "smug_content", INVENTOR: "laugh_xd",
  JOURNALIST: "determined", CHEF: "delighted", MUSICIAN: "delighted", ATHLETE: "laugh_xd",
  FARMER: "delighted", TEACHER: "thinking", JUDGE: "determined", PIRATE: "laugh_xd",
  ASTRONAUT: "determined", FIREFIGHTER: "determined", POLICEMAN: "determined", MERCHANT: "smug_content",
  BLACKSMITH: "determined", FISHERMAN: "delighted",
  QUEEN: "smug_content", SCIENTIST_F: "thinking", DOCTOR_F: "worried", PILOT_F: "determined",
  TEACHER_F: "delighted", JOURNALIST_F: "determined", EXPLORER_F: "determined", DETECTIVE_F: "thinking",
  NURSE: "worried", SINGER: "delighted", FARMER_F: "delighted", ENGINEER_F: "determined",
  SAILOR_F: "worried", WRITER: "thinking", ATHLETE_F: "laugh_xd", CHEF_F: "delighted",
  SOLDIER_F: "determined", INVENTOR_F: "laugh_xd",
  SAGE: "thinking", GRANDMOTHER: "delighted", OLD_CAPTAIN: "determined", PROFESSOR: "thinking",
  BOY_CURIOUS: "alarmed", GIRL_CURIOUS: "alarmed", BOY_EXPLORER: "determined", GIRL_SCIENTIST: "thinking",
} as const;

const hsv = (r: number, g: number, b: number): [number, number, number] => {
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn;
  let h = 0;
  if (d > 0) h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, mx ? d / mx : 0, mx / 255];
};
const hexRGB = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

/** costume texture on the jacket pixels only: "quilt" = diamond quilting with puffed cells and stitch dashes,
 *  "studs" = staggered gold rivets with a dark rim and a highlight */
const costume = (cv: HTMLCanvasElement, jacket: string, kind: "quilt" | "studs") => {
  const g = cv.getContext("2d")!, W = cv.width, H = cv.height, im = g.getImageData(0, 0, W, H), d = im.data;
  const [jr, jg, jb] = hexRGB(jacket), [jh, js, jv] = hsv(jr, jg, jb);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = 4 * (y * W + x);
    if (d[i + 3] < 200) continue;
    const [h, s, v] = hsv(d[i], d[i + 1], d[i + 2]);
    const dh = Math.min(Math.abs(h - jh), 360 - Math.abs(h - jh));
    if (dh > 16 || s < 0.45 * js || v < 0.6 * jv) continue;
    const X = x / K, Y = y / K;
    let k = 1, add: [number, number, number] | null = null;
    if (kind === "quilt") {
      const S = 26, a = (X + Y) / S, b = (X - Y) / S, fa = a - Math.floor(a), fb = b - Math.floor(b);
      const ea = Math.min(fa, 1 - fa), eb = Math.min(fb, 1 - fb), e = Math.min(ea, eb);
      if (e < 0.05) k = 0.62;                                                   // seam
      else k = 0.86 + 0.32 * Math.min(1, (ea + eb) * 1.4) * 0.5;                // puffed cell, lit middle
      if (e > 0.07 && e < 0.1 && Math.floor((ea < eb ? b : a) * S / 4) % 2 === 0) add = [255, 220, 200]; // stitches
    } else {
      const S = 20, row = Math.floor(Y / S), ox = row % 2 ? S / 2 : 0;
      const cx = Math.round((X - ox) / S) * S + ox, cy = row * S + S / 2, r = Math.hypot(X - cx, Y - cy);
      if (r < 3.6) { const hl = Math.max(0, 1 - Math.hypot(X - cx + 1.2, Y - cy + 1.2) / 2.2); add = [Math.min(255, 232 + 23 * hl), Math.min(255, 192 + 50 * hl), Math.min(255, 70 + 140 * hl)]; }
      else if (r < 4.8) k = 0.45;
      else k = 0.94 + 0.06 * Math.sin(Y * 0.5);
    }
    if (add) { d[i] = add[0]; d[i + 1] = add[1]; d[i + 2] = add[2]; }
    else { d[i] = Math.min(255, d[i] * k); d[i + 1] = Math.min(255, d[i + 1] * k); d[i + 2] = Math.min(255, d[i + 2] * k); }
  }
  g.putImageData(im, 0, 0);
};

/** DIORAMA signature: the drawing is a paper cutout. A white paper margin (PAPER units) is grown around the inked
 *  silhouette by stamping a white copy of the alpha around a circle, under the drawing, then a thin warm-grey cut edge
 *  (EDGE units) under that. Same trick as a hand-cut sticker. */
const PAPER = 7, EDGE = 1.6;
const tint = (cv: HTMLCanvasElement, col: string) => {
  const c = document.createElement("canvas"); c.width = cv.width; c.height = cv.height;
  const g = c.getContext("2d")!; g.drawImage(cv, 0, 0); g.globalCompositeOperation = "source-in"; g.fillStyle = col; g.fillRect(0, 0, c.width, c.height);
  return c;
};
const paperEdge = (cv: HTMLCanvasElement) => {
  const g = cv.getContext("2d")!, white = tint(cv, "#fffaf0"), grey = tint(cv, "#8e8272");
  g.save(); g.globalCompositeOperation = "destination-over";
  const ring = (src: HTMLCanvasElement, r: number) => { for (let i = 0; i < 32; i++) { const a = (i / 32) * Math.PI * 2; g.drawImage(src, Math.cos(a) * r * K, Math.sin(a) * r * K); } };
  ring(white, PAPER * 0.5); ring(white, PAPER);
  ring(grey, PAPER + EDGE);
  g.restore();
};

export class Card {
  mesh: THREE.Mesh; mat: THREE.MeshLambertMaterial; cv: HTMLCanvasElement; tex: THREE.CanvasTexture; key = "";
  constructor(parent: THREE.Object3D, public o: Outfit, public kind: "quilt" | "studs") {
    this.cv = document.createElement("canvas"); this.cv.width = 600 * K; this.cv.height = (1000 + TOP) * K;
    this.tex = new THREE.CanvasTexture(this.cv); this.tex.colorSpace = THREE.SRGBColorSpace; this.tex.anisotropy = 8;
    this.mat = cardShade(new THREE.MeshLambertMaterial({ map: this.tex, alphaTest: 0.5, side: THREE.DoubleSide }));
    this.mesh = new THREE.Mesh(BODY, this.mat);
    this.mesh.onBeforeRender = (r) => { const rt = r.getRenderTarget(); CARD_K.uPx.value = (rt ? rt.height : r.domElement.height) / 1920; };
    this.mesh.receiveShadow = true; this.mesh.castShadow = true; this.mesh.renderOrder = 1; // a standing paper cutout casts its own shadow
    parent.add(this.mesh);
  }
  draw(opts: FrontOpts) {
    const key = JSON.stringify(opts);
    if (key === this.key) return;
    this.key = key;
    const g = this.cv.getContext("2d")!;
    g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, this.cv.width, this.cv.height); g.setTransform(K, 0, 0, K, 0, TOP * K);
    bodyFront(new Pen(g), this.o, opts);
    g.setTransform(1, 0, 0, 1, 0, 0);
    costume(this.cv, this.o.jacket, this.kind);
    paperEdge(this.cv);
    this.tex.needsUpdate = true;
  }
  /** stand at (x, z) on the ground, card turned to face the camera (yaw only) */
  place(x: number, z: number, cam: THREE.Camera, scale = 1) {
    this.mesh.position.set(x, 0, z);
    this.mesh.rotation.set(0, Math.atan2(cam.position.x - x, cam.position.z - z), 0);
    this.mesh.scale.setScalar(scale);
  }
}
