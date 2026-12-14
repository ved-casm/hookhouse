// ====== EDIT HERE: categories, videos and ad creatives ======
// Video files live in /public/videos (name.mp4 + name.jpg poster).
// Creative images live in /public/creatives.

export type Video = { src: string; title: string; brand: string; wide?: boolean };
export type Category = { id: string; name: string; note: string; punch: string[]; videos: Video[] };
export type Board = { brand: string; note: string; color: string; imgs: string[] };

export const CATEGORIES: Category[] = [
  {
    id: "beauty", name: "Skincare & Beauty", note: "routines, real textures & honest reviews", punch: ["Glow.", "Not sorry."],
    videos: [
      { src: "face-wash", title: "foam cleanser, bathroom routine", brand: "Skincare" },
      { src: "hair-oil", title: "hair oil, wet-hair routine", brand: "Haircare" },
      { src: "hand-cream", title: "hand cream, talk-to-camera review", brand: "Skincare" },
      { src: "body-milk", title: "body milk, pop-art product ad", brand: "Bodycare" },
      { src: "lip-gloss", title: "lip gloss, golden-hour try-on", brand: "Makeup" },
      { src: "strawberry-lip", title: "strawberry milk lip tint, street pov", brand: "Makeup" },
      { src: "face-device", title: "facial device, demo & review", brand: "Beauty tech" },
    ],
  },
  {
    id: "food", name: "Food & Drinks", note: "sips & snacks that make you hungry", punch: ["One sip.", "Zero regrets."],
    videos: [
      { src: "matcha", title: "matcha, whisk & sip", brand: "Beverage" },
      { src: "green-tea", title: "cold-brew green tea, product film", brand: "Beverage" },
      { src: "marshmallows", title: "pastel marshmallows, snack haul", brand: "Snacks" },
    ],
  },
  {
    id: "fashion", name: "Fashion & Accessories", note: "unboxings, try-ons & fit checks", punch: ["Fit check.", "Passed!"],
    videos: [
      { src: "jewellery", title: "gold jewellery unboxing", brand: "Jewellery" },
      { src: "shirt-tryon", title: "shirt try-on, fit check", brand: "Menswear" },
      { src: "activewear", title: "tennis activewear, cinematic ad", brand: "Sportswear", wide: true },
      { src: "sneaker-ad", title: "sneaker drop, papercraft wave ad", brand: "Footwear" },
    ],
  },
  {
    id: "lifestyle", name: "Lifestyle & Stories", note: "real people telling real stories", punch: ["Real talk.", "Real trust!"],
    videos: [{ src: "tattoo-story", title: "tattoo story, talk-to-camera", brand: "Lifestyle" }],
  },
];

export const BOARDS: Board[] = [
  { brand: "Splash", note: "sparkling blackcurrant, zero sugar", color: "var(--blue)", imgs: ["splash-1", "splash-2", "splash-3", "splash-4", "splash-5"] },
  { brand: "Sunday Orchard", note: "sparkling yuzu, sunshine in a can", color: "var(--yel)", imgs: ["orchard-1", "orchard-2", "orchard-3", "orchard-4"] },
  { brand: "Island Office Drinks", note: "pure coconut water, desk to beach", color: "var(--pink)", imgs: ["island-1", "island-2"] },
  { brand: "Solo shots", note: "one-off hero creatives", color: "#fff", imgs: ["yumo-1", "lume-1"] },
];

export const HERO = [
  { src: "jewellery", cap: "unboxing day", title: "gold jewellery unboxing", pin: "var(--yel)" },
  { src: "face-wash", cap: "foam routine", title: "foam cleanser, bathroom routine", pin: "var(--pink)" },
  { src: "matcha", cap: "matcha time", title: "matcha, whisk & sip", pin: "var(--blue)" },
];

export const TICKER = ["Hooks", "Unboxings", "Honest reviews", "POV", "GRWM", "Before / after", "Testimonials", "Demos"];

export const CONTACT_EMAIL = "hookhousebypragya@gmail.com";
