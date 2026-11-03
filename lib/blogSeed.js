/**
 * Sample posts shown ONLY when Firestore isn't configured (local development
 * without Firebase Admin keys), so the blog design can be reviewed before any
 * real post exists. They are never written to the database and never appear
 * on the live site once FIREBASE_ADMIN_* keys are set.
 */
export const SEED_POSTS = [
  {
    id: "seed-sleep",
    slug: "cant-switch-off-at-night-20-minute-wind-down",
    title: "Can't switch off at night? A 20-minute Ayurvedic wind-down",
    category: "self-care",
    excerpt:
      "Racing thoughts at 11pm are a classic sign of restless Vata. Here is a simple routine to help your body and mind slow down before bed.",
    doshas: ["vata"],
    coverImage: "/images/treatments/head-massage.jpg",
    youtubeUrl: "",
    readMinutes: 4,
    reviewedBy: "Sahitam physicians",
    publishAt: "2026-10-20T04:30:00.000Z",
    sample: true,
    body: `You turn off the light, but your mind keeps going — replaying the day, planning tomorrow, checking your phone "one last time". If this sounds familiar, you are not alone, and it is not just a willpower problem.

## Why this happens

In Ayurveda, sleep is governed by the balance of Vata (movement and air) and Kapha (heaviness and stability). Late screens, irregular meals and a busy mind all increase Vata. When Vata is high in the evening, the body stays "switched on" even when you feel tired.

The aim is not to force sleep, but to give Vata what calms it: warmth, routine, stillness and grounding.

## Try this at home

- **Same time, every night.** Pick a bedtime and keep it within 30 minutes, even on weekends.
- **Screens off 45 minutes before bed.** Put the phone to charge outside the bedroom if you can.
- **Warm oil on the feet.** Rub a little warm sesame or coconut oil into the soles of your feet for 2–3 minutes.
- **A warm, light drink.** A small cup of warm milk (or a plant milk) with a pinch of nutmeg or cardamom.
- **Five rounds of humming breath (Bhramari).** Close your eyes, breathe in through the nose, and hum gently on the out-breath.
- **Dim the lights** in the last hour and keep the room cool and dark.

## Notice this

Over the next week, note how long it takes you to fall asleep and how you feel when you wake up. Small, steady improvements matter more than one perfect night.

## When to see a doctor

If poor sleep continues for more than three weeks, affects your work or mood, or comes with snoring and daytime exhaustion, please speak to a doctor. Sleep problems can have many causes, and personal guidance helps.

Curious whether Vata is your dominant energy? Take the free Sahitam Dosha assessment, or book a consultation with our physicians.`,
  },
  {
    id: "seed-khichdi",
    slug: "moong-dal-khichdi-one-pot-reset-meal",
    title: "Moong dal khichdi: the one-pot reset meal",
    category: "recipes",
    excerpt:
      "Light, warm and easy to digest — khichdi is the meal Ayurveda turns to when the stomach needs a gentle day.",
    doshas: ["vata", "pitta", "kapha"],
    coverImage: "/images/treatments/diet-planning.jpg",
    youtubeUrl: "",
    readMinutes: 4,
    reviewedBy: "Sahitam physicians",
    publishAt: "2026-10-18T04:30:00.000Z",
    sample: true,
    body: `After a heavy weekend, a long journey or a few days of eating out, your stomach often asks for something simple. Khichdi is that meal — comforting, quick, and kind to digestion.

## Why it helps

Split yellow moong dal and rice cook together into a soft, warm dish that is easy for Agni, your digestive fire, to handle. Gentle spices like cumin, ginger and turmeric support digestion without overwhelming it. It suits all three body types, which is why it is often used on a "reset" day.

## Ingredients

- 1/2 cup split yellow moong dal
- 1/2 cup rice (short-grain or sona masoori)
- 1 tsp ghee
- 1/2 tsp cumin seeds
- 1 tsp grated fresh ginger
- 1/4 tsp turmeric
- A pinch of hing (asafoetida)
- Salt to taste
- 4 to 5 cups water
- Chopped coriander to finish

## Method

1. Rinse the dal and rice together until the water runs clear. Soak for 15 minutes if you have time.
2. Heat the ghee in a pressure cooker or pot. Add cumin seeds and let them sizzle.
3. Add ginger, hing and turmeric and stir for a few seconds.
4. Add the drained dal and rice, stir, then add water and salt.
5. Pressure cook for 3–4 whistles, or simmer covered for about 30 minutes until soft and porridge-like.
6. Rest for 5 minutes, then finish with coriander.

## Try this at home

- Add a handful of chopped carrot, bottle gourd or spinach for a fuller meal.
- Serve with a spoon of ghee and a squeeze of lemon.
- Eat it warm, and keep it as dinner for a light evening.

Want to know which foods suit your body type best? Take the Sahitam Dosha assessment, or ask our physicians about a personalised diet plan.`,
  },
  {
    id: "seed-bloating",
    slug: "bloated-after-lunch-what-ayurveda-says-about-agni",
    title: "Bloated after lunch? What Ayurveda says about Agni",
    category: "gut-health",
    excerpt:
      "That heavy, tight feeling after meals is often a sign that your digestive fire needs support. Small habits can make a big difference.",
    doshas: ["pitta", "kapha"],
    coverImage: "/images/treatments/gut-reset.png",
    youtubeUrl: "",
    readMinutes: 5,
    reviewedBy: "Sahitam physicians",
    publishAt: "2026-10-15T04:30:00.000Z",
    sample: true,
    body: `You eat a normal lunch at your desk, and an hour later your stomach feels tight, heavy and uncomfortable. By late afternoon you are sluggish and reaching for tea or something sweet.

## Why this happens

Ayurveda sees digestion as the work of **Agni**, your digestive fire. When Agni is strong, food is digested well and you feel light and energetic. When it is weak or irregular, food sits for longer, which can show up as bloating, heaviness or gas.

Eating in a hurry, eating while stressed, cold drinks with meals and very late or irregular meal times are some of the most common things that dampen Agni.

## Try this at home

- **Sit down and slow down.** Take at least 15 minutes for lunch, away from your screen if possible.
- **Sip warm water** with meals instead of cold drinks.
- **Make lunch your main meal** and keep dinner lighter and earlier.
- **A pinch of ginger before meals.** A thin slice of fresh ginger with a few drops of lemon and a pinch of salt, 10 minutes before lunch.
- **A short walk after eating.** Even 100 slow steps helps digestion.

## Notice this

Keep a simple note for a week: what you ate, when, and how you felt two hours later. Patterns often appear quickly.

## When to see a doctor

If bloating is frequent, painful, getting worse, or comes with weight loss, blood in the stool, vomiting or a change in bowel habits, please see a doctor promptly.

Every gut is different. Take the Sahitam Dosha assessment to understand your digestion better, or book a consultation for a personalised gut-reset plan.`,
  },
];
