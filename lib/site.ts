/**
 * Everything editable about the site lives here.
 * Text wrapped in [square brackets] renders as a yellow placeholder mark on the page
 * until you replace it with the real detail.
 */

export const site = {
  name: "Team Transformers",
  coach: "Shivansh Sharma",
  city: "Jalandhar, Punjab",
  /** WhatsApp number in international format, digits only, e.g. "919876543210". */
  whatsapp: "919906171849", // +91 99061 71849
  /** Instagram handle without the @. */
  instagram: "shivansh_sh4rma",
};

export function whatsappLink(message: string) {
  const text = encodeURIComponent(message);
  return site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

/* ------------------------------------------------------------------ */
/* Specimen notes: bio, measurements and record                         */
/* ------------------------------------------------------------------ */

export const portrait = "/coach/01-on-stage.jpg";
export const portraitAlt = "Shivansh Sharma on stage in posing trunks with competitor number 110, flexing his lats";

export const bio = [
  "I'm Shivansh Sharma, a physique athlete and the youngest UIBFF Pro Card holder, with 7+ years in fitness and 4+ years of competing.",
  "I've competed internationally in IFBB Men's Physique and I'm now moving into Classic Physique. I'm a Level 2 certified transformation coach, currently pursuing a Bachelor of Physiotherapy (BPT).",
];

export const profile: { label: string; value: string }[] = [
  { label: "Age", value: "21" },
  { label: "Years in fitness", value: "7+" },
  { label: "Years competing", value: "4+" },
  { label: "Division", value: "Men's Physique → Classic Physique" },
  { label: "Coaching", value: "Level 2 Certified Advanced Physique Transformation Coach" },
  { label: "Studying", value: "Bachelor's in Physiotherapy" },
];

/** Competition record, newest first. */
export const record: { year: string; results: { title: string; detail: string }[] }[] = [
  {
    year: "2026",
    results: [
      { title: "UIBFF Open Paradise Cup", detail: "Overall Champion, Men's Physique · 2 gold, 1 silver" },
      { title: "Kazakhstan Pro Qualifier Show", detail: "Top 9 · one of the youngest IFBB Men's Physique athletes" },
      { title: "Punjab State Championship", detail: "3 gold medals" },
      { title: "NPC Punjab", detail: "2nd place" },
    ],
  },
  {
    year: "2025",
    results: [
      { title: "NPC J&K", detail: "2 overall titles, Men's Physique and Bodybuilding" },
      { title: "Sheru Classic", detail: "Top 6 · one of the youngest IFBB Men's Physique athletes" },
    ],
  },
  {
    year: "2024",
    results: [
      { title: "Mr. Chandigarh", detail: "Overall winner · 2 gold medals" },
      { title: "NPC Jammu", detail: "Gold medal" },
      { title: "Mr. J&K", detail: "Gold medal" },
    ],
  },
  {
    year: "2023",
    results: [{ title: "Musclemania Junior Nationals", detail: "2nd place" }],
  },
  {
    year: "2022",
    results: [{ title: "Musclemania Teenage", detail: "Overall winner" }],
  },
];

/* ------------------------------------------------------------------ */
/* Programs                                                             */
/* ------------------------------------------------------------------ */

export type Phase = { name: string; detail: string };

export type Program = {
  id: string;
  letter: string;
  name: string;
  line: string;
  forWho: string;
  duration: string;
  where: string;
  includes: string[];
  /** When set, the visitor picks one of these as the duration. */
  options?: string[];
  phases?: { control: string; list: Phase[] };
  message: string;
};

export const programs: Program[] = [
  {
    id: "consultation",
    letter: "A",
    name: "1-on-1 Consultation",
    line: "One sitting. Your whole body read, start to finish.",
    forWho: "Anyone who wants an expert to look at where they are and tell them exactly what to change.",
    duration: "30 or 60 minutes",
    options: ["30 minutes", "60 minutes"],
    where: "Video call or phone call",
    includes: [
      "Posture, proportions and weak points assessed",
      "Your current training split reviewed and rewritten",
      "Daily food intake checked against your goal",
      "Supplement shelf: what to keep, what to drop",
      "A written plan to take home",
    ],
    message: "Hi! I'd like to book a 1-on-1 Consultation with Team Transformers.",
  },
  {
    id: "fat-to-fit",
    letter: "B",
    name: "Fat to Fit",
    line: "Lose the fat. Keep the muscle. Learn to stay there.",
    forWho: "The person you want to see in the mirror is already in there. We cut away the rest.",
    duration: "12, 24 or 48 weeks",
    options: ["12 weeks", "24 weeks", "48 weeks"],
    where: "Online only",
    includes: [
      "Fat-loss diet built around food you already eat",
      "Training plan that protects muscle while cutting",
      "Weekly check-ins with photos and measurements",
    ],
    phases: {
      control: "Drag through the program",
      list: [
        { name: "Assess", detail: "Measurements, photos, a food log and a training history. Nothing changes until we know where you start." },
        { name: "Habits", detail: "Calories set, protein raised, steps counted. Training three to four days a week, technique first." },
        { name: "Cut", detail: "The deficit gets real. Weekly adjustments from your check-ins keep the scale and the waist moving." },
        { name: "Hold", detail: "Food comes back up slowly so the new body stays. You leave knowing how to run it yourself." },
      ],
    },
    message: "Hi! I'm interested in the Fat to Fit program with Team Transformers.",
  },
  {
    id: "skinny-to-beast",
    letter: "C",
    name: "Skinny to Beast",
    line: "Eat like you mean it. Train like it counts. Fill out.",
    forWho: "Nobody is born big. They eat, lift and repeat until the mirror has no choice.",
    duration: "12, 24 or 48 weeks",
    options: ["12 weeks", "24 weeks", "48 weeks"],
    where: "Online only",
    includes: [
      "Calorie-surplus plan you can actually finish every day",
      "Strength program with progressive overload tracked",
      "Weekly check-ins with weight, lifts and photos",
    ],
    phases: {
      control: "Drag through the program",
      list: [
        { name: "Assess", detail: "Bodyweight, appetite, schedule and current lifts. We find out why you have not been growing." },
        { name: "Eat", detail: "Meals planned around Indian kitchens and your budget. The surplus is set and hit, every day." },
        { name: "Load", detail: "Compound lifts, more weight week on week. Every session logged so progress is never a guess." },
        { name: "Fill out", detail: "Volume rises, weak parts get extra work. The frame starts to look like the one you pictured." },
      ],
    },
    message: "Hi! I'm interested in the Skinny to Beast program with Team Transformers.",
  },
  {
    id: "competition-prep",
    letter: "D",
    name: "Competition Prep",
    line: "From off-season to the stage, coached by someone who has stood there.",
    forWho: "Months of discipline for a few minutes under the lights. Make every second count.",
    duration: "16–24 weeks out",
    where: "Online or at the gym",
    includes: [
      "Prep diet with weekly adjustments to the deadline",
      "Mandatory poses and routine coached",
      "Peak week, tan and show-day plan",
    ],
    phases: {
      control: "Drag toward show day",
      list: [
        { name: "Off-season", detail: "Add size where the judges will look. Fix proportions before the clock starts." },
        { name: "Prep", detail: "The cut to stage condition, adjusted every week. Posing practice starts here, not at the end." },
        { name: "Peak week", detail: "Water, carbs and sodium handled so you walk on full and dry." },
        { name: "Show day", detail: "Tan, pump-up, timing backstage and your routine, run the way it was rehearsed." },
      ],
    },
    message: "Hi! I'd like to start Competition Prep with Team Transformers.",
  },
];
