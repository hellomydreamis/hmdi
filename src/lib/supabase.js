import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// ── DEFAULT CONTENT ─────────────────────────────────────────────────────────
// Used as fallback if nothing is in Supabase yet
export const DEFAULT_CONTENT = {
  // NAV
  nav_logo: 'Winkchronicity',

  // HOME
  home_hero_eyebrow: 'Dream Coach · Digital Detox · Nature Retreats',
  home_hero_title: 'Follow Your Dreams.\nSlow Down.',
  home_hero_subtitle: '"Create the life you love. Guided by purpose, grounded in peace."',
  home_hero_cta_primary: 'Explore Services',
  home_hero_cta_secondary: 'Connect with Stacey',
  home_hero_image: '',

  home_mission_label: 'The Vision',
  home_mission_title: 'To Inspire the World to Dream, Share & Thrive',
  home_mission_body: 'In today\'s always-on world, many feel overwhelmed, distracted, and disconnected from their own dreams. At Winkchronicity, I help people reconnect with what matters — through personalized coaching, digital detox support, and tailored nature retreats.\n\nFor 14 years, I lived without a phone or internet. What I found wasn\'t just silence — it was clarity, presence, and a deep sense of peace.',
  home_mission_quote: 'It\'s the same size of seed to Dream big as it is to Dream small.',
  home_mission_image: '',

  home_pillar1_num: '01',
  home_pillar1_title: 'Dream Coaching',
  home_pillar1_body: 'Work through blocks, self-limiting beliefs, and build simple steps toward the life you truly want to create.',
  home_pillar2_num: '02',
  home_pillar2_title: 'Digital Detox',
  home_pillar2_body: 'Reclaim your focus, reduce stress, and reconnect with what truly matters. Let technology support your well-being.',
  home_pillar3_num: '03',
  home_pillar3_title: 'Nature Retreats',
  home_pillar3_body: 'Time away in nature to slow down, go back to basics, and reconnect with yourself. Half-day to 3-day experiences.',

  home_trusted_label: 'Trusted By',
  home_trusted_title: 'Organizations That Believe in Dreams',
  home_trusted_orgs: 'Victoria Brain Injury Society,Beacon Community Services,Victoria Chamber of Commerce',

  // SERVICES
  services_hero_title: 'Services & Packages',
  services_hero_subtitle: 'Personalized coaching, digital detox support, and nature retreats designed to help you slow down and live with clarity.',
  services_intro: 'I specialize in creating unique learning experiences so that you can achieve your life goals and dreams with greater focus and clarity. Winkchronicity pledges 10% of revenue from services to *Reverse Wish.',

  services_session1_name: 'Cedar Session',
  services_session1_tree: 'Session 1 · Dream Coaching',
  services_session1_body: 'Working on dreams in many areas — business, travel, health, fun, adventures. We\'ll address blocks and self-limiting thoughts and beliefs, and build tools to make simple steps to change.',
  services_session1_price: 150,
  services_session1_stripe_price_id: '',

  services_session2_name: 'Douglas Session',
  services_session2_tree: 'Session 2 · Digital Detox',
  services_session2_body: 'Slowing things down — less technology or a full digital detox. Moving toward feeling more balanced, listening to your instincts, and finding more peace in your daily life.',
  services_session2_price: 150,
  services_session2_stripe_price_id: '',

  services_session3_name: 'Maple Session',
  services_session3_tree: 'Session 3 · Manifestation',
  services_session3_body: 'Setting intentions, manifesting, attracting the right people, situations, and opportunities. Believing beyond what you thought was possible.',
  services_session3_price: 150,
  services_session3_stripe_price_id: '',

  services_session4_name: 'Out in the Wild',
  services_session4_tree: 'Session 4 · Nature',
  services_session4_body: 'Learn how to light a fire, find firewood, cook outdoors, and develop practical tools that make you more comfortable and confident in nature.',
  services_session4_price: 200,
  services_session4_stripe_price_id: '',

  retreat_wink_intro_price: 333,
  retreat_group_2day_price: 633,
  retreat_group_3day_price: 933,
  retreat_private_2day_price: 1233,
  retreat_private_3day_price: 1833,
  retreat_wink_intro_stripe_price_id: '',
  retreat_group_2day_stripe_price_id: '',
  retreat_group_3day_stripe_price_id: '',
  retreat_private_2day_stripe_price_id: '',
  retreat_private_3day_stripe_price_id: '',

  cancel_policy_line1: '31–60+ days notice → No charge',
  cancel_policy_line2: '8–30 days notice → $50 fee',
  cancel_policy_line3: '5–7 days notice → 50% of trip cost',
  cancel_policy_line4: '0–4 days notice → 100% of trip cost',

  // HELLO PAGE
  hello_hero_title: 'HELLO my dream is…',
  hello_hero_subtitle: 'Redefining name tags — one dream at a time. Making dreams visible at events, gatherings, classrooms, and beyond.',
  hello_concept_label: 'The Concept',
  hello_concept_title: 'More than a name tag. A dream tag.',
  hello_concept_body: 'Just like the standard tags worn at conferences — HELLO my name is — HELLO my dream is invites people to share their dreams, not just their titles. 50% of all tag profits go toward making wishes come true via *Reverse Wish.',
  hello_concept_quote: '"Once people commit an idea to paper and start sharing it, they feel commitment to making it happen." — Cameron Herold',
  hello_workshop_body: 'A creative and inspiring space designed to help participants reconnect with their hopes and goals. Trusted by Beacon Community Services and Victoria Brain Injury Society.',
  hello_hero_image: '',

  // REVERSE WISH
  wish_hero_title: '*Reverse Wish',
  wish_hero_subtitle: 'An idea to set kindness in motion — making someone else\'s wish come true through giving, sharing, or helping.',
  wish_concept_label: 'The Movement',
  wish_concept_title: 'Kindness in Motion',
  wish_concept_body: '"I see life like a puzzle — you\'re either the piece that needs something, or you have something to give. Puzzles were created to be given out. When you find a matching piece, with your heart, make a *Reverse Wish by sharing, caring, or giving."',
  wish_concept_body2: 'The *Reverse Wish Kindness Package is an emotional experience that combines storytelling and interaction to create kindness and meaningful connections at conferences, universities, schools, gatherings, parties, and weddings.',
  wish_stacey_quote: '"*Reverse Wish is a kindness moment I wish to spread — to create more sharing and kindness in the world, where it becomes normal to make another person\'s wish come true."',
  wish_hero_image: '',

  // CONTACT
  contact_hero_title: 'Let\'s Connect',
  contact_hero_subtitle: 'Ready to slow down, follow your dreams, or bring Winkchronicity to your next event?',
  contact_about_title: 'About Stacey',
  contact_about_body: 'Stacey McKinna is a Dream Coach, Digital Detox Coach, and founder of Winkchronicity Ltd., based in Victoria, BC. She has spent 4 months each year living in a tent for over 13 years, drawing wisdom from nature to help others slow down and find clarity.\n\nShe worked with TED Talks at their main conference for five years. Her HELLO my dream is tags have been sparking deeper conversations at events across the region.',
  contact_about_image: '',
  contact_instagram: 'https://www.instagram.com/hellomydreamis/',
  contact_linkedin: 'https://www.linkedin.com/in/stacey-mckinna-8686011a2/',

  // FOOTER
  footer_copy: '© 2026 Winkchronicity ® Ltd. All Rights Reserved\n© 2026 *Reverse Wish ® All Rights Reserved\n© 2026 HELLO my dream is ® All Rights Reserved',
}
