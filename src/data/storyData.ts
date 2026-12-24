import { HeroClassId } from '../types/game';
import { LanternTone } from '../components/GameArt';

export type StoryVignetteId =
  | 'astralis_genesis'
  | 'sealed_chamber'
  | 'war_room'
  | 'blight_gate'
  | 'corsair_docks'
  | 'courtyard'
  | 'outskirts'
  | 'lighthouse'
  | 'mistwatch'
  | 'smugglers_cove'
  | 'coral_shrine'
  | 'reef_vaults'
  | 'cathedral'
  | 'frost_spire'
  | 'redhand_keep'
  | 'cinder_harbor'
  | 'drowned_crown'
  | 'abyss_rift'
  | 'storm_wall'
  | 'terra_landing'
  | 'canyon_gorge'
  | 'iron_bastion'
  | 'royal_earth_palace'
  | 'bastion_dawn_vaults'
  | 'cragspire_mines'
  | 'sunforge_foundry'
  | 'split_mesa'
  | 'terravora_dawn'
  | 'maelstrom_breach'
  | 'nyxor_banished'
  | 'aether_landing'
  | 'azure_quay_docks'
  | 'sky_pagoda_spire'
  | 'stormtalon_rock'
  | 'cloudspire_citadel'
  | 'cloudspire_dawn'
  | 'halcyon_crown'
  | 'solaris_citadel'
  | 'tempest_eyrie'
  | 'tempest_armada'
  | 'zephyria_crown'
  | 'aetheris_clear_skies';

export type StorySpeakerId =
  | 'narrator'
  | 'hero'
  | 'bramble'
  | 'vance'
  | 'rowan'
  | 'lyra'
  | 'garrik'
  | 'npc'
  | 'malakor'
  | 'enemy';

export type StoryPortraitId =
  | 'narrator'
  | 'hero'
  | 'bramble'
  | 'vance'
  | 'rowan'
  | 'lyra'
  | 'garrik'
  | 'orlov'
  | 'mercer'
  | 'siegebreaker'
  | 'valkor'
  | 'pyra'
  | 'thalassa'
  | 'malakor'
  | 'dune_reaver'
  | 'strait_breaker'
  | 'stone_marshal'
  | 'ironvein_warden'
  | 'sunforge_archon'
  | 'bramok'
  | 'tide_harbor_captain'
  | 'stormtalon_raider'
  | 'aether_commander'
  | 'gale_archon'
  | 'solaris_praetor'
  | 'storm_seraph'
  | 'admiral_vael'
  | 'zephyria'
  | 'nyxor';

export type StoryExpressionId = 'neutral' | 'tense' | 'injured' | 'smirk';

export type StoryCutsceneFx =
  | 'shake'
  | 'flash_white'
  | 'flash_violet'
  | 'lantern_flicker';

export interface StoryChoiceOption {
  id: string;
  label: string;
  replyLines: StoryDialogueLine[];
}

export interface StoryDialogueLine {
  speaker: StorySpeakerId;
  name: string;
  portrait?: StoryPortraitId;
  rightPortrait?: StoryPortraitId;
  expression?: StoryExpressionId;
  action?: string;
  titleCard?: { main: string; sub?: string };
  text: string;
  mageText?: string;
  fx?: StoryCutsceneFx;
  choices?: StoryChoiceOption[];
}

export interface StoryBeatDef {
  id: string;
  act: 'prologue' | 'act1' | 'act2' | 'act3';
  kind: 'intro_card' | 'pre_boss' | 'post_boss' | 'interlude';
  title: string;
  subtitle: string;
  vignette: StoryVignetteId;
  lanternTone: LanternTone;
  bossPortraitId?: string;
  enemyName?: string;
  lines: StoryDialogueLine[];
  chronicleTitle: string;
  chronicleSummary: string;
}

export interface BattleBarkDef {
  id: string;
  triggerHpPct?: number;
  speaker: 'bramble' | 'lyra' | 'boss';
  name: string;
  lanternTone: LanternTone;
  text: string;
}

export const COMPANION_NAME = 'Bramble';
export const COMPANION_TITLE = 'Compact Guardian';

export const STORY_BEATS: StoryBeatDef[] = [
  // ==================== PROLOGUE: THE LAST HARBOR (PELAGOS) ====================
  {
    id: 'prologue_0_genesis',
    act: 'prologue',
    kind: 'intro_card',
    title: 'Prologue · Opening Cinematic',
    subtitle: 'The World of Astralis',
    vignette: 'astralis_genesis',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        fx: 'flash_white',
        action: 'The screen fades in from darkness. Stars slowly appear across an endless sky. A soft golden light descends from above, while a deep shadow spreads beneath it, creating a mirror-like world.',
        text: 'Before kingdoms had names and before the first stars were given their places, two great forces shaped the beginning of Astralis.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        action: 'The golden light divides into four brilliant streams descending from the heavens.',
        text: 'From Light came Water, Earth, Air, and Fire. Four elements, each carrying a different part of creation.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        action: 'The camera shifts to the mirrored realm. Four dark streams emerge, twisting and taking shape.',
        text: 'From Darkness came Blight, Decay, Void, and Ash. Forces that would challenge, consume, and eventually test the world above.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        action: 'The eight elements circle one another before spreading across continents, oceans, forests, and mountains.',
        text: 'And so, Astralis was formed. Civilizations rose, kingdoms flourished, and the old stories slowly became legends.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        fx: 'lantern_flicker',
        action: 'The camera settles on a distant ocean. A faint violet spark appears beneath its surface.',
        text: 'Yet there were stories older than the elements themselves. Tales of something that did not belong to Light or Darkness.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        action: 'The violet spark disappears as the screen fades toward silence.',
        text: 'Most believed those stories were nothing more than fireside myths.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        action: 'Six months before the present — a peaceful view of Pelagos appears. Ships cross calm waters and distant town bells ring.',
        text: 'Six months before the present, Pelagos knew peace—until the sea began to churn.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        fx: 'shake',
        action: 'A gigantic dark formation rises from the water as a swirling maelstrom opens in the sky, pulling distant ships toward the storm.',
        text: 'Then came the Great Demon King.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        action: 'Dark vessels emerge from the maelstrom as strange creatures descend upon the coastal settlements.',
        text: 'His armies swept through the continent, leaving ruined ports and silent harbors behind them.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        action: 'Valenport’s great seawalls glow with protective runes as soldiers prepare their defenses.',
        text: 'Six months have passed since the invasion began. Almost all of Pelagos has fallen.',
      },
      {
        speaker: 'narrator',
        name: 'Narrator',
        portrait: 'narrator',
        action: 'The camera settles on Valenport’s harbor and slowly zooms toward the city gates.',
        text: 'Only one major stronghold remains.',
      },
      {
        speaker: 'narrator',
        name: 'Astralis',
        portrait: 'narrator',
        fx: 'flash_white',
        titleCard: {
          main: 'ASTRALIS',
          sub: 'Prologue — The Last Harbor',
        },
        text: 'Prologue — The Last Harbor',
      },
    ],
    chronicleTitle: 'Prologue · The World of Astralis',
    chronicleSummary:
      'Born from Light and Darkness divided into eight elements—with a forgotten violet spark beneath the sea—Astralis thrived until the Great Demon King emerged from the maelstrom and left Valenport as the last harbor standing in Pelagos.',
  },
  {
    id: 'prologue_1_beneath',
    act: 'prologue',
    kind: 'intro_card',
    title: 'Prologue · The Little Guardian',
    subtitle: 'The Sealed Chamber Beneath Valenport',
    vignette: 'sealed_chamber',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'lyra',
        expression: 'tense',
        text: 'This place doesn’t appear on any of Valenport’s maps. How long has it been hidden beneath the city?',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'rowan',
        expression: 'neutral',
        text: 'Judging by the inscriptions, this chamber predates the oldest buildings in Valenport.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'lyra',
        expression: 'tense',
        text: 'And someone left this little fellow here?',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'garrik',
        expression: 'neutral',
        text: 'It looks like some kind of guardian.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'rowan',
        expression: 'tense',
        fx: 'flash_white',
        text: 'Did you see that? The symbol appeared when we approached.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'lyra',
        expression: 'neutral',
        text: 'It’s still intact. Whatever it is, it must have been protected from the passage of time.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'bramble',
        expression: 'tense',
        fx: 'lantern_flicker',
        text: 'Did it just ring?',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'neutral',
        fx: 'flash_white',
        text: 'Oh... Oh dear. Is it morning already?',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'bramble',
        expression: 'tense',
        text: 'It talks?',
      },
    ],
    chronicleTitle: 'Prologue · The Little Guardian',
    chronicleSummary:
      'In a forgotten chamber beneath Valenport carved with the four elements, sun, and darkened moon, the Vanguard, Rowan, Sister Lyra, and Garrik awakened Bramble—a folded-paper guardian bearing a glowing golden rune-seal.',
  },
  {
    id: 'prologue_1_intro',
    act: 'prologue',
    kind: 'intro_card',
    title: 'Prologue · Scene 2',
    subtitle: 'The Valenport Inner Circle',
    vignette: 'war_room',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'Inside a war room filled with maps, supply reports, and glowing enemy markers, Admiral Vance looks up toward Vanguard.',
        text: 'You’re here. Good. We have little time.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'It steps forward and gives a formal bow.',
        text: 'Guardian Bramble reporting for duty, Admiral!',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'bramble',
        expression: 'neutral',
        action: 'He looks down at Bramble and raises an eyebrow.',
        text: 'Is that... our new guardian?',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'smirk',
        action: 'Its bell rings once.',
        text: 'I prefer the term compact guardian, sir.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'bramble',
        expression: 'neutral',
        action: 'He gives a brief, tired smile.',
        text: 'Very well. Welcome aboard.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'bramble',
        expression: 'tense',
        action: 'Vance points to several red markings on the map. His expression becomes serious.',
        text: 'Our scouts have spotted Blight-crawlers moving through the old aqueducts. They’re already inside the outer districts.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'It leans toward the map.',
        text: 'Oh. That seems like a rather inconvenient place for them to be.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'bramble',
        expression: 'tense',
        action: 'He nods.',
        text: 'If they reach the inner canals, they could open the ward-gates from within. That would leave the harbor exposed.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'Its rune glows faintly.',
        text: 'Then we should close the gates before they get there.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'He crosses his arms, then gestures toward the map facing Vanguard.',
        text: 'Easier said than done. We have limited soldiers, and the seawall is already under pressure. I need you to decide how we divide our forces. We cannot protect every district with the soldiers we have.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'smirk',
        action: 'It raises one tiny hand—then pauses before ringing its bell softly.',
        text: 'I would like to volunteer for the most dangerous assignment. Preferably one with very small enemies.',
        choices: [
          {
            id: 'p1_aqueducts',
            label: 'Reinforce the Aqueducts.',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'neutral',
                action: 'Vance moves several soldier markers toward the underground canal system and nods approvingly.',
                text: 'Good. If we stop them underground, they won’t reach the ward-gates.',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'vance',
                expression: 'smirk',
                action: 'It stands proudly.',
                text: 'Excellent! I shall inspect every tunnel personally.',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'hero',
                expression: 'tense',
                action: 'Bramble looks toward the dark entrance on the map. Its bell gives a nervous ring.',
                text: 'Perhaps with a companion. Tunnels can be rather lonely.',
              },
            ],
          },
          {
            id: 'p1_seawall',
            label: 'Strengthen the Seawall.',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'neutral',
                action: 'Vance moves the soldier markers toward the harbor defenses and studies the map.',
                text: 'The seawall is our strongest defense. If it falls, Valenport falls with it.',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'vance',
                expression: 'neutral',
                action: 'It taps the map with one tiny hand.',
                text: 'Then we must make it very, very strong.',
              },
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'bramble',
                expression: 'neutral',
                action: 'He looks at Bramble.',
                text: 'You have a talent for stating the obvious.',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'vance',
                expression: 'smirk',
                action: 'Its bell rings.',
                text: 'Thank you, sir. I practice.',
              },
            ],
          },
          {
            id: 'p1_inner',
            label: 'Protect the Inner Districts.',
            replyLines: [
              {
                speaker: 'vance',
                name: 'Admiral Vance',
                portrait: 'vance',
                rightPortrait: 'hero',
                expression: 'neutral',
                action: 'Vance moves the markers toward the residential and market districts.',
                text: 'The civilians are our responsibility. We cannot abandon them.',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'vance',
                expression: 'neutral',
                action: 'It nods firmly.',
                text: 'A city is more than its walls. It is the people living behind them.',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'vance',
                expression: 'tense',
                action: 'Bramble pauses, looking surprised by its own words as its rune flickers briefly.',
                text: 'I believe I remembered that from somewhere.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'He turns back to the map.',
        text: 'Then we have our orders. Move out!',
      },
    ],
    chronicleTitle: 'Scene 2 · The Valenport Inner Circle',
    chronicleSummary:
      'In Valenport’s war room, Admiral Vance welcomed compact guardian Bramble and tasked the Vanguard with deciding how to divide the city’s defenders against Blight-crawlers in the aqueducts.',
  },
  {
    id: 'prologue_2_market',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · Scene 3',
    subtitle: 'The Guild Market',
    vignette: 'corsair_docks',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'orlov',
        expression: 'smirk',
        action: 'In the crowded Guild Market, Rowan stands beside detained merchant Factor Orlov and holds up a small metal key.',
        text: 'I found this in Orlov’s possession. It belongs to the canal ward-gate.',
      },
      {
        speaker: 'npc',
        name: 'Factor Orlov',
        portrait: 'orlov',
        rightPortrait: 'rowan',
        expression: 'tense',
        action: 'He avoids eye contact.',
        text: 'I already told you. I had nothing to do with the attack!',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'orlov',
        expression: 'neutral',
        action: 'He folds his arms.',
        text: 'Then explain why the gate was unlocked shortly before the corsairs arrived.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'hero',
        expression: 'neutral',
        action: 'Vanguard approaches. Rowan lowers his voice.',
        text: 'Good timing. This one has been making excuses for the past hour.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'orlov',
        expression: 'neutral',
        action: 'It circles Orlov, examining him.',
        text: 'Hmm. He does not look particularly dangerous.',
      },
      {
        speaker: 'npc',
        name: 'Factor Orlov',
        portrait: 'orlov',
        rightPortrait: 'bramble',
        expression: 'tense',
        action: 'He looks down at Bramble.',
        text: 'And what is that supposed to mean?',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'orlov',
        expression: 'neutral',
        action: 'It looks up innocently.',
        text: 'I am not sure yet. I am still inspecting you.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'bramble',
        expression: 'smirk',
        action: 'He suppresses a laugh, then places the key on a nearby table.',
        text: 'Focus, Bramble. Orlov unlocked the ward-gate and allowed the Black-Sail Corsairs to enter the canals. He claims someone paid him to do it.',
      },
      {
        speaker: 'npc',
        name: 'Factor Orlov',
        portrait: 'orlov',
        rightPortrait: 'rowan',
        expression: 'injured',
        action: 'He speaks quickly as the music grows quieter.',
        text: 'I was approached by a traveler. A stranger wearing a slate-grey cloak and a cracked porcelain half-mask.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'orlov',
        expression: 'tense',
        action: 'He leans closer.',
        text: 'What did this traveler want?',
      },
      {
        speaker: 'npc',
        name: 'Factor Orlov',
        portrait: 'orlov',
        rightPortrait: 'rowan',
        expression: 'injured',
        action: 'He swallows nervously.',
        text: 'The gate unlocked. Nothing more. He paid me in star-silver and promised that I would be allowed safe passage when the city fell.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'orlov',
        expression: 'tense',
        action: 'Its bell rings once, slightly out of tune.',
        text: 'That sounds like a rather unpleasant business arrangement.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'orlov',
        expression: 'tense',
        action: 'He looks at Orlov.',
        text: 'Did he give you a name?',
      },
      {
        speaker: 'npc',
        name: 'Factor Orlov',
        portrait: 'orlov',
        rightPortrait: 'rowan',
        expression: 'injured',
        action: 'He shakes his head.',
        text: 'No. But he said the war was only the beginning.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'Rowan exchanges a concerned glance with Vanguard and turns toward you.',
        text: 'We need to decide what happens to him.',
        choices: [
          {
            id: 'p2_interrogate',
            label: 'Interrogate him further.',
            replyLines: [
              {
                speaker: 'rowan',
                name: 'Rowan Hale',
                portrait: 'rowan',
                rightPortrait: 'hero',
                expression: 'neutral',
                action: 'He nods.',
                text: 'Good. We may learn more about the masked traveler.',
              },
              {
                speaker: 'npc',
                name: 'Factor Orlov',
                portrait: 'orlov',
                rightPortrait: 'rowan',
                expression: 'tense',
                action: 'He looks relieved but remains nervous.',
                text: 'I’ll tell you everything I know. I swear!',
              },
            ],
          },
          {
            id: 'p2_detain',
            label: 'Detain him for the authorities.',
            replyLines: [
              {
                speaker: 'rowan',
                name: 'Rowan Hale',
                portrait: 'rowan',
                rightPortrait: 'orlov',
                expression: 'neutral',
                action: 'He gestures toward the guards.',
                text: 'Take him to the holding quarters. We’ll deal with him after the attack.',
              },
              {
                speaker: 'npc',
                name: 'Factor Orlov',
                portrait: 'orlov',
                rightPortrait: 'rowan',
                expression: 'injured',
                action: 'He struggles as the guards approach.',
                text: 'You can’t leave me here! I helped you! I gave you information!',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'orlov',
                expression: 'neutral',
                action: 'It tilts its head.',
                text: 'You helped us by admitting that you betrayed us?',
              },
            ],
          },
          {
            id: 'p2_lock',
            label: 'Lock him away immediately.',
            replyLines: [
              {
                speaker: 'rowan',
                name: 'Rowan Hale',
                portrait: 'rowan',
                rightPortrait: 'hero',
                expression: 'neutral',
                action: 'He gives a firm nod.',
                text: 'Understood. We cannot risk him escaping while the city is under attack.',
              },
              {
                speaker: 'npc',
                name: 'Factor Orlov',
                portrait: 'orlov',
                rightPortrait: 'rowan',
                expression: 'injured',
                action: 'He lowers his head.',
                text: 'I made a mistake. I didn’t know what that traveler was planning.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'The guards escort Orlov away. Rowan speaks quietly to Vanguard.',
        text: 'Whoever that traveler is, he knew exactly where to strike.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'rowan',
        expression: 'tense',
        action: 'Its rune glows faintly, then dims.',
        text: 'I do not like strangers who hide their faces.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'bramble',
        expression: 'smirk',
        action: 'He glances at Bramble.',
        text: 'You have a face that could use a little hiding yourself.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'rowan',
        expression: 'neutral',
        action: 'It looks down at its folded body.',
        text: 'Oh. I shall take that as a compliment.',
      },
    ],
    chronicleTitle: 'Scene 3 · The Guild Market',
    chronicleSummary:
      'Rowan Hale caught Factor Orlov with the canal ward-gate key, uncovering a payment in star-silver from a slate-cloaked traveler wearing a cracked porcelain half-mask.',
  },
  {
    id: 'prologue_3_courtyard',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · Scene 4',
    subtitle: 'The Flooded Courtyard',
    vignette: 'courtyard',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'In the partially submerged courtyard, Sister Lyra raises her staff, creating a barrier of shimmering water.',
        text: 'Vanguard! Over here! We need help!',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'He swings his weapon against an approaching Blight-crawler.',
        text: 'Took you long enough!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'garrik',
        expression: 'smirk',
        action: 'It rushes forward with both arms raised.',
        text: 'Do not worry! Reinforcements have arrived!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'garrik',
        expression: 'tense',
        action: 'A Blight-crawler turns toward Bramble. Bramble freezes briefly.',
        text: 'Oh. That one is rather large.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'bramble',
        expression: 'smirk',
        action: 'He laughs while striking the creature.',
        text: 'Then don’t let it eat you!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'It quickly moves behind Vanguard.',
        text: 'I had already considered that possibility.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'garrik',
        expression: 'tense',
        action: 'Lyra points urgently toward the great bell tower.',
        text: 'The bell tower! If we can ring it, the seawall garrison will know the inner district is still holding.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'lyra',
        expression: 'tense',
        action: 'He looks toward the flooded passage.',
        text: 'But the conduit beneath the courtyard is overflowing. If it breaks, the whole lower district will flood.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'She turns toward Vanguard.',
        text: 'We need to act quickly. The civilians are still trapped here.',
        choices: [
          {
            id: 'p3_rescue',
            label: 'Rescue the civilians.',
            replyLines: [
              {
                speaker: 'lyra',
                name: 'Sister Lyra',
                portrait: 'lyra',
                rightPortrait: 'hero',
                expression: 'neutral',
                action: 'Vanguard moves toward the trapped civilians while Lyra raises a protective barrier and guides a child toward safety.',
                text: 'Stay close to me. We’ll get you out.',
              },
              {
                speaker: 'garrik',
                name: 'Garrik Stonebrow',
                portrait: 'garrik',
                rightPortrait: 'lyra',
                expression: 'tense',
                action: 'He blocks an incoming creature.',
                text: 'Keep moving! Don’t stop until you reach the upper steps!',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'hero',
                expression: 'smirk',
                action: 'It helps a civilian climb over a broken stone ledge.',
                text: 'Careful now! One step at a time. I would offer to carry you, but I fear we would both require assistance.',
              },
            ],
          },
          {
            id: 'p3_conduit',
            label: 'Seal the conduit.',
            replyLines: [
              {
                speaker: 'garrik',
                name: 'Garrik Stonebrow',
                portrait: 'garrik',
                rightPortrait: 'hero',
                expression: 'tense',
                action: 'He plants his feet and raises his weapon.',
                text: 'I’ll hold them here! Make it quick!',
              },
              {
                speaker: 'lyra',
                name: 'Sister Lyra',
                portrait: 'lyra',
                rightPortrait: 'garrik',
                expression: 'tense',
                action: 'She channels water around the damaged structure.',
                text: 'The current is too strong. We need to seal the opening before the pressure breaks through!',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'lyra',
                expression: 'neutral',
                action: 'Its rune glows as it examines markings resembling those in the chamber where it was found.',
                text: 'There are markings here. They look similar to the ones in the chamber where I was found.',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'hero',
                expression: 'tense',
                fx: 'flash_white',
                action: 'Bramble touches the stone. Its rune briefly shines brighter before it pulls its hand away.',
                text: 'Oh! That was unexpected.',
              },
            ],
          },
          {
            id: 'p3_mist',
            label: 'Have Bramble hold the mist.',
            replyLines: [
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'lyra',
                expression: 'smirk',
                action: 'It stands as tall as its tiny body allows.',
                text: 'Understood! I shall create the most impressive mist this courtyard has ever seen!',
              },
              {
                speaker: 'lyra',
                name: 'Sister Lyra',
                portrait: 'lyra',
                rightPortrait: 'bramble',
                expression: 'neutral',
                fx: 'lantern_flicker',
                action: 'Bramble’s rune glows and spreads a strange shimmer across the water, forming thick mist.',
                text: 'That’s unusual. Your magic is not quite like ours.',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'lyra',
                expression: 'neutral',
                action: 'It looks at its glowing chest.',
                text: 'I am beginning to suspect that I have several unusual qualities.',
              },
              {
                speaker: 'garrik',
                name: 'Garrik Stonebrow',
                portrait: 'garrik',
                rightPortrait: 'bramble',
                expression: 'smirk',
                action: 'The mist hides the civilians as Garrik leads them to safety.',
                text: 'Whatever that little thing did, it worked!',
              },
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'garrik',
                expression: 'smirk',
                action: 'Its bell rings proudly.',
                text: 'I shall add mist-making to my list of professional services.',
              },
            ],
          },
        ],
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'hero',
        expression: 'neutral',
        fx: 'flash_white',
        action: 'The great bell tower begins to glow. Lyra looks upward.',
        text: 'The bell! We can still ring it!',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'bramble',
        expression: 'smirk',
        action: 'The great bell rings across Valenport, echoing over the seawall and harbor. Garrik smiles.',
        text: 'That should give the garrison some hope.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'lyra',
        expression: 'neutral',
        action: 'It looks toward the distant harbor.',
        text: 'I hope it gives them something else, too.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'bramble',
        expression: 'neutral',
        action: 'She turns toward Bramble.',
        text: 'And what would that be?',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'lyra',
        expression: 'neutral',
        action: 'Its bell rings softly.',
        text: 'A reason to keep fighting.',
      },
    ],
    chronicleTitle: 'Scene 4 · The Flooded Courtyard',
    chronicleSummary:
      'Alongside Sister Lyra and Garrik Stonebrow, the Vanguard and Bramble saved the Flooded Courtyard and rang Valenport’s great bell tower to rally the seawall garrison.',
  },
  {
    id: 'prologue_4_outskirts',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · Scene 5',
    subtitle: 'The Aqueduct Steps',
    vignette: 'outskirts',
    lanternTone: 'cyan',
    lines: [
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'neutral',
        action: 'Walking beside Vanguard along the aqueduct steps, occasionally hopping over puddles.',
        text: 'I have a question.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'neutral',
        action: 'Vanguard looks toward Bramble. Bramble tilts its head.',
        text: 'Has Valenport always been this noisy?',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'shake',
        action: 'A distant explosion shakes the aqueduct. Its bell rings.',
        text: 'I suppose that answers my question.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'lantern_flicker',
        action: 'A massive black dreadnought burning with icy azure flames cuts toward the Golden Horn Sea-Chain. Bramble’s rune flickers.',
        text: 'That ship feels... wrong.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'Its body briefly unfolds along one seam before snapping back into place. It looks down at itself.',
        text: 'Did I just do that?',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'It raises its head as the dreadnought’s cannons begin to fire.',
        text: 'Whatever that ship is carrying, it must not reach the sea-chain.',
      },
    ],
    chronicleTitle: 'Scene 5 · The Aqueduct Steps',
    chronicleSummary:
      'Descending the aqueduct steps, Bramble sensed something deeply wrong as a black dreadnought burning with icy azure flames bore down on the Golden Horn Sea-Chain.',
  },
  {
    id: 'prologue_5_port_pre',
    act: 'prologue',
    kind: 'pre_boss',
    title: 'Prologue · Scene 6',
    subtitle: 'The Golden Horn Sea-Chain',
    vignette: 'lighthouse',
    lanternTone: 'cyan',
    bossPortraitId: 'siegebreaker',
    enemyName: 'Siegebreaker',
    lines: [
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'injured',
        action: 'Aboard a defensive ship by the harbor sea-chain, Admiral Vance shouts over the roar of battle.',
        text: 'Vanguard! The dreadnought is heading straight for the sea-chain!',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'shake',
        action: 'A massive impact shakes the chain. Vance points toward the enemy vessel.',
        text: 'Its commander is leading the assault. We need that ship stopped before it breaks through!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'It looks up at the towering dreadnought.',
        text: 'That is a very large ship.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'bramble',
        expression: 'neutral',
        action: 'He looks toward Bramble.',
        text: 'You have a talent for stating the obvious.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'smirk',
        action: 'Its bell rings.',
        text: 'I believe someone said that earlier.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'tense',
        action: 'He draws his weapon.',
        text: 'Board the dreadnought and defeat its commander. We’ll hold the sea-chain as long as we can!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'smirk',
        action: 'It raises both arms bravely.',
        text: 'Guardian Bramble is ready!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'shake',
        action: 'A cannon fires nearby. Bramble quickly ducks as its bell rings rapidly.',
        text: 'Ready after that one, perhaps!',
      },
      {
        speaker: 'enemy',
        name: 'Siegebreaker',
        portrait: 'siegebreaker',
        rightPortrait: 'hero',
        expression: 'smirk',
        action: 'Across the deck of the dreadnought, Siegebreaker raises his weapon as icy azure flames spread.',
        text: 'Another defender of this miserable harbor. You should have surrendered when you had the chance.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'siegebreaker',
        expression: 'tense',
        action: 'It steps forward, trying to look intimidating.',
        text: 'We would rather not.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'siegebreaker',
        expression: 'tense',
        action: 'Bramble looks up at Siegebreaker’s towering frame. Its bell rings.',
        text: 'Though I must admit, you are making a very convincing argument for surrender.',
      },
      {
        speaker: 'enemy',
        name: 'Siegebreaker',
        portrait: 'siegebreaker',
        rightPortrait: 'hero',
        expression: 'smirk',
        fx: 'shake',
        action: 'He laughs and charges forward.',
        text: 'Then let me make it easier for you!',
      },
    ],
    chronicleTitle: 'Scene 6 · The Golden Horn Sea-Chain',
    chronicleSummary:
      'Under Admiral Vance’s cover, the Vanguard and Bramble boarded the black dreadnought to confront Siegebreaker before he could shatter Valenport’s harbor chain.',
  },
  {
    id: 'prologue_5_port_post',
    act: 'prologue',
    kind: 'post_boss',
    title: 'Prologue · Scene 7',
    subtitle: 'Dawn Over Valenport',
    vignette: 'storm_wall',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'enemy',
        name: 'Siegebreaker',
        portrait: 'siegebreaker',
        rightPortrait: 'hero',
        expression: 'injured',
        action: 'The icy flames fade as Siegebreaker falls to one knee.',
        text: 'This is not the end. The Great Demon King’s forces will return!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'smirk',
        action: 'Siegebreaker collapses. Bramble looks at the fallen enemy.',
        text: 'I believe that went rather well.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'shake',
        action: 'A distant explosion shakes the ship. Its bell rings.',
        text: 'I would like to revise that statement.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'neutral',
        action: 'Sunrise over Valenport. Vance stands beside Vanguard overlooking the recovering city.',
        text: 'We held the harbor. The sea-chain is damaged, but it still stands.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'It sits on the edge of a nearby stone ledge.',
        text: 'And the city is still here. That is good, isn’t it?',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'bramble',
        expression: 'tense',
        action: 'He nods solemnly and points toward the distant sea.',
        text: 'It is. But we cannot celebrate for long. The other ports are still occupied. Our victory means little if the rest of Pelagos remains under enemy control.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'It looks toward the horizon.',
        text: 'Then we help them too.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'bramble',
        expression: 'neutral',
        action: 'He turns toward Bramble.',
        text: 'You make it sound simple.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'It tilts its head.',
        text: 'Is it not?',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'bramble',
        expression: 'neutral',
        action: 'He gives a faint smile.',
        text: 'No. But perhaps it should be.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'Rowan approaches carrying reports and places them on a nearby table.',
        text: 'We recovered information from the captured corsairs. Their movements suggest that the invasion forces are not operating as one army.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'rowan',
        expression: 'tense',
        action: 'He studies the documents.',
        text: 'Explain.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'vance',
        expression: 'neutral',
        action: 'He points toward the map.',
        text: 'There are separate commanders controlling different regions. Some are gathering forces in the north, while others are holding the eastern settlements.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'rowan',
        expression: 'neutral',
        action: 'It leans over the map.',
        text: 'So there are several problems instead of one?',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'bramble',
        expression: 'tense',
        action: 'He nods.',
        text: 'Unfortunately, yes.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'rowan',
        expression: 'neutral',
        action: 'Its bell rings softly.',
        text: 'I was afraid you would say that.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'garrik',
        expression: 'tense',
        action: 'Lyra and Garrik approach, looking out across the recovering city.',
        text: 'The people are safe for now. But the corruption spreading through the water has not disappeared.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'lyra',
        expression: 'tense',
        action: 'He folds his arms.',
        text: 'Then we take the fight to them. We cannot wait for another attack.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'neutral',
        action: 'He turns toward Vanguard and places a hand on the map.',
        text: 'We need someone who can move between the occupied settlements, gather allies, and break the enemy’s hold on Pelagos. I want you to lead the expedition.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'vance',
        expression: 'smirk',
        action: 'Bramble steps forward and raises one tiny arm.',
        text: 'And I shall accompany the expedition!',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'bramble',
        expression: 'smirk',
        action: 'He looks down at Bramble.',
        text: 'You sure you can keep up?',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'garrik',
        expression: 'smirk',
        action: 'It stands proudly.',
        text: 'I have been waiting several centuries for this assignment. I assure you, I am very well rested.',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'hero',
        expression: 'smirk',
        action: 'He smiles as ships are prepared for departure at the harbor.',
        text: 'Then I suppose we have our team.',
      },
      {
        speaker: 'vance',
        name: 'Admiral Vance',
        portrait: 'vance',
        rightPortrait: 'hero',
        expression: 'neutral',
        action: 'He watches the expedition preparations.',
        text: 'Bring our ports back. Bring our people home.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'neutral',
        action: 'It looks toward the horizon, its bell ringing gently as the sun rises over Pelagos.',
        text: 'One harbor at a time.',
      },
      {
        speaker: 'narrator',
        name: 'Astralis',
        portrait: 'narrator',
        fx: 'flash_white',
        titleCard: {
          main: 'PROLOGUE COMPLETE',
          sub: 'Act I — The Fallen Shores',
        },
        text: 'Act I — The Fallen Shores',
      },
    ],
    chronicleTitle: 'Scene 7 · Dawn Over Valenport',
    chronicleSummary:
      'With Siegebreaker defeated and Valenport secured at dawn, Rowan revealed the enemy forces operate under separate commanders. Admiral Vance appointed the Vanguard—with Bramble, Rowan, Lyra, and Garrik—to liberate Pelagos.',
  },

  // ==================== ACT I · THE FALLEN SHORES (PELAGOS) ====================
  {
    "id": "act1_i1_intro",
    "act": "act1",
    "kind": "intro_card",
    "title": "Act I · Part I · Scene 1",
    "subtitle": "Mistwatch Causeway",
    "vignette": "mistwatch",
    "lanternTone": "cyan",
    "lines": [
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Oh dear. The water has forgotten how to sparkle.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "You can tell that just by looking at it?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "smirk",
        "text": "Naturally! Water should be clear, lively, and pleasant. This water looks rather upset.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Whatever caused this has spread farther inland than we expected.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Hmm?",
        "fx": "flash_violet",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Is something wrong?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I thought I heard something. A strange vibration, almost like a distant bell.",
        "fx": "lantern_flicker",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "I don't hear anything.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Neither do I anymore. Perhaps it was just the wind.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Whatever it was, we have company!",
        "fx": "shake",
        "rightPortrait": "rowan"
      }
    ],
    "chronicleTitle": "Act I · Scene 1 · Mistwatch Causeway",
    "chronicleSummary": "Along Mistwatch Causeway, Bramble's rune-seal briefly flickered violet as the guardian heard a strange bell-like vibration before Blight-crawlers emerged from the mist."
  },
  {
    "id": "act1_smugglers_cove",
    "act": "act1",
    "kind": "interlude",
    "title": "Act I · Chapter 2",
    "subtitle": "Smuggler’s Cove",
    "vignette": "smugglers_cove",
    "lanternTone": "cyan",
    "lines": [
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "I was told someone here might know about the enemy's movements.",
        "action": "He approaches the group.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "neutral",
        "text": "Depends on who's asking.",
        "action": "He looks Rowan up and down.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Someone who would rather not waste the afternoon.",
        "action": "He folds his arms.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "smirk",
        "text": "Still as charming as ever, Hale.",
        "action": "He chuckles.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "neutral",
        "text": "The enemy has divided its forces. The northern territories are controlled by Valkor and his Rimeblight legions. They're gathering strength around Frostcrown and the Obsidian Eclipse.",
        "action": "He taps the northern coastline.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "neutral",
        "text": "Meanwhile, Pyra commands the ember-legions around Solstice. She's holding the eastern harbor behind a massive wall of fire.",
        "action": "He points toward Solstice.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "So they are both enemies, but they do not work together?",
        "action": "It leans closer to the map.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "neutral",
        "text": "Not that we've seen. Their armies rarely cross paths. Some say they don't trust each other.",
        "action": "He shrugs.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Two separate commanders, two separate territories. That explains why the invasion has been so difficult to contain.",
        "action": "He studies the map.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Would it be impolite to ask them to stop?",
        "action": "It raises one hand.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "smirk",
        "text": "You can try, little one.",
        "action": "He laughs.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "smirk",
        "text": "I shall prepare a very formal letter.",
        "action": "It nods seriously.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "neutral",
        "text": "There's something else. Ships traveling near Solstice have reported strange lights beneath the water. Some crews heard singing, even when there was no one aboard.",
        "action": "He lowers his voice.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Singing?",
        "action": "He looks up.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "tense",
        "text": "A few ships never returned. Those that did came back with their crews acting strangely.",
        "action": "He nods.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I do not think I like that story.",
        "action": "Its bell rings once, slightly out of tune.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "We'll investigate the eastern route after we deal with the corruption spreading through the coast.",
        "action": "He rolls up the map.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "npc",
        "name": "Sailor",
        "portrait": "orlov",
        "expression": "neutral",
        "text": "Take this. It opens the path to Coral Cliff Shrine. The locals used to visit it before every voyage.",
        "action": "He places the token on the table.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "smirk",
        "text": "Thank you.",
        "action": "He takes the token.",
        "rightPortrait": "orlov"
      }
    ],
    "chronicleTitle": "Act I · Chapter 2 · Smuggler’s Cove",
    "chronicleSummary": "At Smuggler’s Cove, Rowan’s sailor contact revealed that Valkor and Pyra hold separate territories—and warned of strange lights and singing beneath the waters near Solstice."
  },
  {
    "id": "act1_coral_shrine",
    "act": "act1",
    "kind": "interlude",
    "title": "Act I · Part II · Scene 2",
    "subtitle": "Coral Cliff Shrine",
    "vignette": "coral_shrine",
    "lanternTone": "cyan",
    "lines": [
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "injured",
        "text": "This shrine once blessed every ship that sailed from Pelagos. Now even the smallest flowers have withered.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "The water is still moving, but something has changed its nature.",
        "fx": "lantern_flicker",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Can it be restored?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "The Light of Water is still here. It has simply been overwhelmed by something foreign.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "That feeling again...",
        "fx": "flash_violet",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "The same sensation you felt at Mistwatch?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Yes. But stronger this time.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Do you recognize it?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I cannot remember its name. But I know one thing.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "What is it?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Whatever is doing this does not belong to the natural order of Astralis.",
        "fx": "lantern_flicker",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act I · Scene 2 · Coral Cliff Shrine",
    "chronicleSummary": "At the withered Coral Cliff Shrine, Bramble's rune flashed violet again—revealing the corruption comes from something outside the natural order of Astralis."
  },
  {
    "id": "act1_i5_reef_post",
    "act": "act1",
    "kind": "post_boss",
    "title": "Act I · Part II · Scene 3",
    "subtitle": "Reef Trade City Vaults",
    "vignette": "reef_vaults",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "These are fresh. Whoever came through here wanted something specific.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Not gold, not weapons. Just the harbor charts?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "These charts show the deepest trenches east of Solstice Bay.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Oh. I don't like these.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "The markings?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "They feel like the energy from the shrine, only much more concentrated.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "How unfortunate. I seem to have left some witnesses behind.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Stop! You're the one who stole the charts!",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Stole? Such an unpleasant word. I merely borrowed information that was being wasted.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "That is not ordinary magic...",
        "fx": "lantern_flicker",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "neutral",
        "text": "Interesting.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Oh dear. I believe he has noticed me.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "An old guardian seal. I had wondered whether any of your kind remained.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "What do you know about Bramble?",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "More than it knows about itself.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "You're not going anywhere!",
        "fx": "shake",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Not today, Vanguard. The depths are calling, and I have much to prepare.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "Are you alright?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "He recognized this symbol.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Do you recognize him?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "No. But I think he recognized what I was made for.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then we will find out what he knows.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I would appreciate that. I am beginning to dislike being the last one to understand things.",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act I · Scene 3 · Reef Trade City Vaults",
    "chronicleSummary": "Through a violet rift in the vaults, Malakor stole Solstice Bay's depth charts and recognized Bramble's ancient guardian seal before vanishing."
  },
  {
    "id": "act1_cathedral",
    "act": "act1",
    "kind": "interlude",
    "title": "Act I · Part III · Scene 4",
    "subtitle": "Glass-Tide Cathedral",
    "vignette": "cathedral",
    "lanternTone": "cyan",
    "lines": [
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "injured",
        "text": "Merin...",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Is she still alive?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "Yes. But the spell holding her is deeply connected to the cathedral.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "There is something beneath this place.",
        "fx": "lantern_flicker",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Beneath the cathedral?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "A sound. Very old. It feels like something sleeping.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "These hymns were once sung to calm the sea-spirit beneath Solstice Bay.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Thalassa?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "The Drowned Choir. The old records say the spirit was put to sleep beneath the deep trench.",
        "fx": "flash_violet",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I don't think the thing beneath the sea is sleeping peacefully anymore.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then we need to make sure it stays down there.",
        "rightPortrait": "rowan"
      }
    ],
    "chronicleTitle": "Act I · Scene 4 · Glass-Tide Cathedral",
    "chronicleSummary": "Finding Merin trapped in stasis-ice inside the frosted cathedral, Bramble sensed an ancient sleeping presence stirring beneath Solstice Bay—Thalassa, the Drowned Choir."
  },
  {
    "id": "act1_cathedral_tower_open",
    "act": "act1",
    "kind": "interlude",
    "title": "Act I · Part III · Scene 5",
    "subtitle": "Hundred-Floor Belfry",
    "vignette": "cathedral",
    "lanternTone": "amber",
    "lines": [
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "This bell...",
        "fx": "lantern_flicker",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "What about it?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "It sounds familiar. Not the melody, but the way it was made.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "You recognize its craftsmanship?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I think so. There are markings here that resemble the ones on my seal.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "Perhaps the same civilization created both.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Then whoever made me must have known about this place.",
        "fx": "flash_white",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "smirk",
        "text": "Oh! That was pleasant.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "smirk",
        "text": "Perhaps the bells remember something you have forgotten.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "smirk",
        "text": "I certainly hope they are better at remembering than I am.",
        "rightPortrait": "rowan"
      }
    ],
    "chronicleTitle": "Act I · Scene 5 · Hundred-Floor Belfry",
    "chronicleSummary": "Ascending the Hundred-Floor Belfry, Bramble discovered ancient bell markings matching its own chest seal—and a brief golden chime cleared the surrounding violet taint."
  },
  {
    "id": "act1_frostcrown_pre",
    "act": "act1",
    "kind": "pre_boss",
    "title": "Act I · Chapter 7",
    "subtitle": "Frostcrown",
    "vignette": "frost_spire",
    "lanternTone": "cyan",
    "bossPortraitId": "valkor",
    "enemyName": "Valkor",
    "lines": [
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Valkor commands the northern forces. If we defeat him, the western and northern settlements will have a chance to recover.",
        "action": "He studies the enemy patrols.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "It is very cold here.",
        "action": "It looks toward the frozen fortress.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Can you feel the cold?",
        "action": "He glances at Bramble.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I am made of ancient materials, not ice. I would appreciate it if we kept moving.",
        "action": "It shakes slightly.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "neutral",
        "text": "So, Valenport has finally sent its champions.",
        "action": "He stands above the throne steps, surrounded by freezing mist.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Your armies have taken the northern settlements. This ends here.",
        "action": "He steps forward.",
        "rightPortrait": "valkor"
      },
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "smirk",
        "text": "You speak as though the fate of Pelagos rests on your shoulders.",
        "action": "He gives a cold laugh.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Well, someone has to carry it.",
        "action": "It raises one tiny hand.",
        "rightPortrait": "valkor"
      },
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "neutral",
        "text": "What an amusing little thing.",
        "action": "He looks down at Bramble.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "smirk",
        "text": "Thank you. I try.",
        "action": "It stands proudly.",
        "rightPortrait": "valkor"
      },
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "tense",
        "text": "Enough. You have no idea what you are interfering with.",
        "action": "His expression hardens.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Then tell us.",
        "action": "He draws his weapon.",
        "rightPortrait": "valkor"
      },
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "neutral",
        "text": "I answer to no one who would waste time explaining themselves to you.",
        "action": "He raises his hand, summoning freezing energy.",
        "rightPortrait": "rowan"
      }
    ],
    "chronicleTitle": "Act I · Chapter 7 · Confronting Valkor",
    "chronicleSummary": "At the frozen fortress of Frostcrown, the Vanguard challenged Valkor, Marshal of the Rimeblight."
  },
  {
    "id": "act1_frostcrown_post",
    "act": "act1",
    "kind": "post_boss",
    "title": "Act I · Part IV · Scene 6",
    "subtitle": "Valkor of Rimeblight",
    "vignette": "frost_spire",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "injured",
        "text": "You... do not understand what you have uncovered.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Then explain it.",
        "rightPortrait": "valkor"
      },
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "injured",
        "text": "I did not sabotage the cathedral. My scouts vanished, and violet fissures appeared throughout my spires.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Who caused them?",
        "rightPortrait": "valkor"
      },
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "injured",
        "text": "I never saw the one responsible.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "enemy",
        "name": "Valkor",
        "portrait": "valkor",
        "expression": "injured",
        "text": "Pyra guessed the truth. That's why she sealed Solstice Harbor... Never shatter her wall...",
        "fx": "shake",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "The same energy...",
        "fx": "lantern_flicker",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "From Malakor?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I cannot be certain. But I think these disturbances are connected.",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act I · Scene 6 · Valkor of Rimeblight",
    "chronicleSummary": "Defeated among the frozen ruins, Valkor denied sabotaging the cathedral and warned the Vanguard never to shatter Pyra's wall at Solstice Harbor as a violet fissure vanished beneath him."
  },
  {
    "id": "act1_redhand_fortress",
    "act": "act1",
    "kind": "interlude",
    "title": "Act I · Chapter 8",
    "subtitle": "Redhand Fortress",
    "vignette": "redhand_keep",
    "lanternTone": "amber",
    "lines": [
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "Hold your fire! They're not with the enemy!",
        "action": "He raises a hand to signal the guards.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "You must be the expedition from Valenport.",
        "action": "He approaches Rowan.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Rowan Hale. We're here to help.",
        "action": "He nods.",
        "rightPortrait": "mercer"
      },
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "Then you arrived just in time. My Fourth Solstice Regiment has been cut off from the main forces. The supply barges are being blocked, and we have barely enough provisions to last another week.",
        "action": "He looks toward the eastern harbor.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "garrik",
        "name": "Garrik Stonebrow",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Who's responsible?",
        "action": "He examines the fortress walls.",
        "rightPortrait": "mercer"
      },
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "Pyra. She sealed Solstice Harbor behind that blazing fortress wall. No ship can pass through.",
        "action": "He points toward the enormous wall of fire in the distance.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "That is a very large fire.",
        "action": "It looks at the flames.",
        "rightPortrait": "mercer"
      },
      {
        "speaker": "garrik",
        "name": "Garrik Stonebrow",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "It would be difficult to miss.",
        "action": "He crosses his arms.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "I don't understand her orders. Pyra has enough strength to march west and destroy the remaining settlements, but she hasn't moved her army.",
        "action": "He looks toward the party.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "She's keeping something contained.",
        "action": "He studies the harbor.",
        "rightPortrait": "mercer"
      },
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "That's what some of my soldiers believe. But no one knows what.",
        "action": "He nods reluctantly.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Perhaps it is something she is afraid of.",
        "action": "Its bell rings softly.",
        "rightPortrait": "mercer"
      },
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "Whatever it is, I intend to survive long enough to find out.",
        "action": "He lowers his voice.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "We owe you a great deal.",
        "action": "He watches the last enemy retreat.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "garrik",
        "name": "Garrik Stonebrow",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Save your thanks. We still have a wall to break.",
        "action": "He rests his weapon on his shoulder.",
        "rightPortrait": "mercer"
      },
      {
        "speaker": "npc",
        "name": "Captain Mercer",
        "portrait": "mercer",
        "expression": "neutral",
        "text": "Be careful. Pyra does not forgive those who challenge her.",
        "action": "He looks toward the burning harbor.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Neither do I.",
        "action": "It raises one tiny hand.",
        "rightPortrait": "mercer"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Especially when someone steps on my foot.",
        "action": "Its bell rings.",
        "rightPortrait": "mercer"
      }
    ],
    "chronicleTitle": "Act I · Chapter 8 · Redhand Fortress",
    "chronicleSummary": "Relieving Captain Mercer’s besieged Fourth Solstice Regiment at Redhand Fortress opened the road to Pyra’s Furnace Wall."
  },
  {
    "id": "act1_i13_pyra_pre",
    "act": "act1",
    "kind": "pre_boss",
    "title": "Act I · Chapter 9",
    "subtitle": "Pyra’s Furnace Wall",
    "vignette": "cinder_harbor",
    "lanternTone": "amber",
    "bossPortraitId": "pyra",
    "enemyName": "Pyra",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "So. The little expedition from Valenport has reached my doorstep.",
        "action": "She watches the party approach.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Your armies have occupied Solstice. Lower the wall and let the people return to their homes.",
        "action": "He steps forward.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "You think I raised this wall to keep the people out?",
        "action": "She turns toward Rowan.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "garrik",
        "name": "Garrik Stonebrow",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then why keep the harbor sealed?",
        "fx": "shake",
        "action": "He raises his weapon.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "tense",
        "text": "Because there is something beneath it that must never reach the surface.",
        "action": "She looks toward the sea.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "The sleeping sea-spirit?",
        "action": "It looks toward the water.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "Who told you that name?",
        "action": "She turns toward Bramble.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "We know about the cathedral. We know about the hymn.",
        "action": "He steps between Pyra and Bramble.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "tense",
        "text": "Then you know more than you should.",
        "action": "She lowers her weapon slightly.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "If the sea-spirit is the threat, why haven't you told the others?",
        "action": "He gestures toward the wall.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "Because even the Demon King was not told what stirred inside the Umbral Maelstrom.",
        "action": "She looks toward the distant horizon.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "That sounds rather important.",
        "action": "Its bell rings softly.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "The white-masked phantom has been watching my harbor. If I lower this wall, it will destroy my battalions before we can reach the shore.",
        "action": "She looks directly at Vanguard.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "rowan",
        "name": "Rowan Hale",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Malakor.",
        "action": "He tightens his grip on his weapon.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "So you have met him.",
        "action": "She gives a slight nod.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "He knows about my seal.",
        "fx": "lantern_flicker",
        "action": "Its rune flickers.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "That little thing should not be here.",
        "action": "She studies Bramble carefully.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I have heard that several times today.",
        "action": "It steps forward.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "injured",
        "text": "I will not let you reach the bay. If you want to pass, you will have to defeat me.",
        "fx": "shake",
        "action": "She raises her weapon.",
        "rightPortrait": "bramble"
      }
    ],
    "chronicleTitle": "Act I · Chapter 9 · Pyra’s Furnace Wall",
    "chronicleSummary": "Before her blazing barrier at Solstice Harbor, Pyra revealed that even the Demon King was kept blind to what stirred inside the Umbral Maelstrom."
  },
  {
    "id": "act1_i13_pyra_post",
    "act": "act1",
    "kind": "post_boss",
    "title": "Act I · Parts IV–V · Scenes 7–8",
    "subtitle": "Pyra's Furnace Wall & Collapse of Ash Wall",
    "vignette": "cinder_harbor",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "injured",
        "text": "You think I sealed this harbor to protect the Demon King?",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Then tell us why you did it.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "Something was stirring beneath the water. Something even the Demon King was never told about.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "What was it?",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "tense",
        "text": "A white-masked phantom. Its power was unlike anything I had seen. If I lowered the wall, my battalions would have been destroyed.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "A white mask?",
        "fx": "flash_violet",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "You recognize it?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I don't know. But something about that description...",
        "fx": "lantern_flicker",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "injured",
        "text": "No. It's gone again.",
        "rightPortrait": "pyra"
      },
      {
        "speaker": "enemy",
        "name": "Pyra",
        "portrait": "pyra",
        "expression": "neutral",
        "text": "Whatever that creature is, it is not something you should pursue lightly.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "That melody...",
        "fx": "shake",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "The cathedral's hymn?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Yes. But no one is singing it.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Something is waking up!",
        "fx": "flash_violet",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then we face it together!",
        "fx": "shake",
        "rightPortrait": "rowan"
      }
    ],
    "chronicleTitle": "Act I · Scenes 7–8 · Pyra's Furnace Wall & Collapse of Ash Wall",
    "chronicleSummary": "After her defeat, Pyra warned that a white-masked phantom stirred beneath Solstice Bay—a name that briefly flickered Bramble's seal before the Furnace Wall fell and the ancient hymn echoed across the sea."
  },
  {
    "id": "act1_thalassa_pre",
    "act": "act1",
    "kind": "pre_boss",
    "title": "Act I · Part V · Scene 9",
    "subtitle": "The Drowned Choir — Black Bay",
    "vignette": "drowned_crown",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Thalassa",
        "portrait": "thalassa",
        "expression": "neutral",
        "text": "The hymn has ended. The silence has broken.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Thalassa!",
        "rightPortrait": "thalassa"
      },
      {
        "speaker": "enemy",
        "name": "Thalassa",
        "portrait": "thalassa",
        "expression": "smirk",
        "text": "You have disturbed the waters, broken the wall, and awakened what was meant to remain forgotten.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "That energy... It is stronger than anything I've felt before.",
        "fx": "lantern_flicker",
        "rightPortrait": "thalassa"
      },
      {
        "speaker": "enemy",
        "name": "Thalassa",
        "portrait": "thalassa",
        "expression": "smirk",
        "text": "Another little relic of the old world.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I may be little, but I am still a guardian!",
        "rightPortrait": "thalassa"
      },
      {
        "speaker": "enemy",
        "name": "Thalassa",
        "portrait": "thalassa",
        "expression": "smirk",
        "text": "A guardian without memories. How unfortunate.",
        "fx": "shake",
        "rightPortrait": "bramble"
      }
    ],
    "chronicleTitle": "Act I · Scene 9 · The Drowned Choir — Black Bay",
    "chronicleSummary": "Rising from the deep trench, Thalassa hailed Bramble as a relic guardian without memories before the battle at Black Bay began."
  },
  {
    "id": "act1_thalassa_post",
    "act": "act1",
    "kind": "post_boss",
    "title": "Act I · Part V · Scene 9",
    "subtitle": "After The Drowned Choir",
    "vignette": "abyss_rift",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Thalassa",
        "portrait": "thalassa",
        "expression": "injured",
        "text": "Pelagos was only the opening chord. The others will hear the song soon enough.",
        "fx": "flash_violet",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "What did she mean by the others?",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "I think Malakor knows.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "My seal reacted to her presence, but it did not recognize her.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Is that a good thing?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I honestly have no idea, Master Garrik.",
        "rightPortrait": "garrik"
      }
    ],
    "chronicleTitle": "Act I · Scene 9 · After The Drowned Choir",
    "chronicleSummary": "Fading back beneath Black Bay in violet mist, Thalassa declared that Pelagos was only the opening chord—leaving Bramble uncertain why its seal reacted yet failed to recognize her."
  },
  {
    "id": "act1_malakor_escape",
    "act": "act1",
    "kind": "interlude",
    "title": "Act I · Part VI · Scene 10",
    "subtitle": "The Torn Seam — Malakor's Departure",
    "vignette": "abyss_rift",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Malakor! This time, you won't escape!",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Ah. The heroes of Pelagos. I was beginning to wonder when you would arrive.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "What are you planning?",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Something far more interesting than the liberation of a single continent.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Terravora...",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "neutral",
        "text": "Beneath its red sandstone lies something that has remained hidden for far too long.",
        "fx": "flash_violet",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Still searching for your memories, little guardian?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Who made me?",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "That is a question you should be asking yourself.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Enough! Answer us!",
        "fx": "shake",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Another time, Vanguard.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Enjoy your little victory. The next piece lies beneath Terravora's red sandstone.",
        "fx": "flash_violet",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "He knows something about my past.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "Then we'll find the answers when we reach Terravora.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "smirk",
        "text": "Thank you. I suppose I should be patient. It is, after all, a very old mystery.",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act I · Scene 10 · Malakor's Departure",
    "chronicleSummary": "At the Torn Seam, Malakor taunted Bramble about its lost memories before retreating through a violet rift toward Terravora's red sandstone."
  },
  {
    "id": "act1_epilogue_valenport",
    "act": "act1",
    "kind": "interlude",
    "title": "Act I · Epilogue · Scene 11",
    "subtitle": "Return to Valenport Quay",
    "vignette": "storm_wall",
    "lanternTone": "amber",
    "lines": [
      {
        "speaker": "vance",
        "name": "Admiral Vance",
        "portrait": "vance",
        "expression": "smirk",
        "text": "Pelagos is finally free. The surviving ports are sending word of your victory.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "We still have work to do. Malakor escaped to Terravora.",
        "rightPortrait": "vance"
      },
      {
        "speaker": "vance",
        "name": "Admiral Vance",
        "portrait": "vance",
        "expression": "tense",
        "text": "Then I suppose your journey isn't over.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "It seems I will finally be returning home.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "And perhaps we'll learn more about the markings on your seal.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I hope so. I would very much like to know why everyone seems to recognize me except myself.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "smirk",
        "text": "We'll find out eventually. For now, we have a continent to reach.",
        "fx": "flash_violet",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "narrator",
        "name": "Astralis",
        "portrait": "narrator",
        "titleCard": {
          "main": "PELAGOS LIBERATED",
          "sub": "Act I Complete · Next Destination: Terravora"
        },
        "text": ""
      }
    ],
    "chronicleTitle": "Act I · Scene 11 · Return to Valenport Quay",
    "chronicleSummary": "With Pelagos liberated, Admiral Vance bid farewell as the Vanguard sailed east toward Terravora—while Bramble's seal briefly flashed a vanished violet symbol."
  },

  // ==================== ACT II · TERRAVORA (THE CANYON FRONTIER) ====================
  {
    "id": "act2_ii1_landing",
    "act": "act2",
    "kind": "intro_card",
    "title": "Act II · Part I · Scene 1",
    "subtitle": "Sandstone Crossing",
    "vignette": "terra_landing",
    "lanternTone": "amber",
    "lines": [
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "It's been a long time since I've seen these shores.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "You haven't mentioned much about your homeland.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "There isn't much to tell. Terravora is a land of miners, builders, and stubborn people. We don't give up easily.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Goodness! Everything here is so large. Even the stones look as though they could crush me.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "smirk",
        "text": "That's Terravora for you.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Something seems wrong, though. There should be more activity near the coast.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "The settlements have been evacuated.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then Malakor has already reached the mainland.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Oh! I believe the mountain is trying to get our attention.",
        "fx": "shake",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Whatever is happening, it isn't natural.",
        "rightPortrait": "rowan"
      }
    ],
    "chronicleTitle": "Act II · Scene 1 · Sandstone Crossing",
    "chronicleSummary": "Arriving at Sandstone Crossing on Terravora's red-sandstone coast, Garrik found his homeland evacuated as unnatural tremors shook the distant mining towers."
  },
  {
    id: 'act2_ii3_straitbreaker_pre',
    act: 'act2',
    kind: 'pre_boss',
    title: 'Act II · Chapter 3',
    subtitle: 'Canyon Ward Bridge',
    vignette: 'canyon_gorge',
    lanternTone: 'amber',
    bossPortraitId: 'strait_breaker',
    enemyName: 'Strait Breaker',
    lines: [
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'bramble',
        expression: 'tense',
        text: 'One stone span over a four-hundred-foot gorge, and the rascal parked an armored siege-walker square in the middle of it. No going under, no going around.',
      },
      {
        speaker: 'enemy',
        name: 'Strait Breaker',
        portrait: 'strait_breaker',
        rightPortrait: 'hero',
        expression: 'smirk',
        fx: 'shake',
        text: 'Pelagos mariners in dusty boots! The envoy paid iron-weight in advance for this bridge. Turn back to your sea-cliffs before I send you flying straight off this span!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Look at the violet runes riveted along his shoulders! Break his guard and shatter his stance—if we take Canyon Ward, the road into the canyon heartlands opens.',
      },
    ],
    chronicleTitle: 'Act II · Siege of Canyon Ward',
    chronicleSummary:
      'At Canyon Ward’s narrow gorge bridge, the juggernaut Strait Breaker barred the inland road—armored with violet plates forged under Malakor’s coin.',
  },
  {
    "id": "act2_ii8_bastion_gate",
    "act": "act2",
    "kind": "interlude",
    "title": "Act II · Part II · Scene 3",
    "subtitle": "Obsidian Roots Temple",
    "vignette": "iron_bastion",
    "lanternTone": "amber",
    "lines": [
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "These carvings describe the foundations of Astralis.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "These records are older than Terravora itself.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "The Heartstone appears to be connected to the balance of the land.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "And these...",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I know this shape.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Is that supposed to be you?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Not exactly. But the seal is almost identical.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "These figures appear to have been guardians. Their purpose was to watch over ancient sites connected to the balance of Astralis.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Guardians...",
        "fx": "flash_white",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I... I remember something.",
        "fx": "lantern_flicker",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "What did you see?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "There were others. They looked like me. We were standing together, protecting something.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Then you weren't the only one.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I wonder where they went.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "Perhaps we will find more answers here.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I hope so.",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act II · Scene 3 · Obsidian Roots Temple",
    "chronicleSummary": "Beneath Obsidian Roots Temple, carved guardian statues matched Bramble's rune-seal—triggering a fleeting memory of others who stood together protecting something vast."
  },
  {
    "id": "act2_ii15_marshal_pre",
    "act": "act2",
    "kind": "pre_boss",
    "title": "Act II · Part II · Scene 4",
    "subtitle": "Ironroot Bastion",
    "vignette": "royal_earth_palace",
    "lanternTone": "amber",
    "bossPortraitId": "stone_marshal",
    "enemyName": "Torvak, Stone Marshal",
    "lines": [
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "That is certainly not a mining monument.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "It looks like some kind of ancient protector.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Hello there?",
        "fx": "lantern_flicker",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Everyone, stand back!",
        "fx": "shake",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Oh! It heard me!",
        "fx": "flash_white",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Why did it stop?",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "It isn't attacking anymore.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I think it recognizes my seal.",
        "fx": "lantern_flicker",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "It seems to be acknowledging you as one of its own.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Then perhaps I really did belong to an order of guardians.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "The way forward is open.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "smirk",
        "text": "Thank you. I hope you get some rest.",
        "rightPortrait": "rowan"
      }
    ],
    "chronicleTitle": "Act II · Scene 4 · Ironroot Bastion",
    "chronicleSummary": "Inside Ironroot Bastion, an ancient stone colossus awakened to Bramble's bell and fought the Vanguard before kneeling in recognition of Bramble's guardian seal."
  },
  {
    "id": "act2_ii15_marshal_post",
    "act": "act2",
    "kind": "post_boss",
    "title": "Act II · Part III · Scene 5",
    "subtitle": "Cragspire City",
    "vignette": "bastion_dawn_vaults",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "I never knew this place still existed.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "The people here must have been protecting something.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "The Heartstone.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "This place was protected by the guardians.",
        "fx": "lantern_flicker",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Your order?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I believe so. They were entrusted with protecting places like this.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "There is another inscription here. It mentions an anchor stone.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Could that be what Malakor has been searching for?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "How touching. The old keepers are still here.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Malakor!",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "We meet again.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "You've caused enough damage. What are you looking for?",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "The anchor stone. A remnant of an arrangement far older than your kingdoms.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "You intend to use it to reach the Heartstone?",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "The Heartstone is merely one part of what I seek. Terravora's ancient foundations are far more useful than you realize.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "You're interfering with the ancient guardians' work.",
        "fx": "lantern_flicker",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Still playing the guardian, little relic?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I may not remember everything, but I know this place should not be disturbed.",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Then perhaps I should help you remember.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Stop him!",
        "fx": "shake",
        "rightPortrait": "malakor"
      }
    ],
    "chronicleTitle": "Act II · Scene 5 · Cragspire City",
    "chronicleSummary": "Beneath Cragspire City, sheltered keepers guarded an inscription about an anchor stone before Malakor stepped through a violet rift and triggered the ancient mechanisms."
  },
  {
    id: 'act2_ii21_cragspire_pre',
    act: 'act2',
    kind: 'pre_boss',
    title: 'Act II · Chapter 21',
    subtitle: 'Cragspire City',
    vignette: 'cragspire_mines',
    lanternTone: 'violet',
    bossPortraitId: 'ironvein_warden',
    enemyName: 'Ironvein Warden',
    lines: [
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'flash_violet',
        text: 'The mine shafts here aren’t dug for gold. They’ve hollowed straight down into the continent’s bedrock vein—my rune-seal’s burning violet just looking over the rail.',
      },
      {
        speaker: 'enemy',
        name: 'Ironvein Warden',
        portrait: 'ironvein_warden',
        rightPortrait: 'hero',
        expression: 'smirk',
        fx: 'shake',
        text: 'More steel rides down the lift! Cragspire feeds the Rift-Titan, and your gleaming armor will temper the great forge!',
      },
    ],
    chronicleTitle: 'Act II · Heart of Cragspire',
    chronicleSummary:
      'Deep in Cragspire City’s shattered mining shafts, the Ironvein Warden harvested Terravora’s bedrock crystals to feed an awakening titan.',
  },
  {
    "id": "act2_mines_tower_open",
    "act": "act2",
    "kind": "interlude",
    "title": "Act II · Part I · Scene 2",
    "subtitle": "The Deep Mines",
    "vignette": "cragspire_mines",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "This is the same strange energy.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Malakor's influence?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I believe so. But there is something else beneath it.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "The energy is spreading through the earth itself.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "These mines connect to the older tunnels beneath Terravora. If something has reached those passages, it could spread across the entire region.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "That sound... It feels different from the violet energy.",
        "fx": "shake",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Something is approaching.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "This isn't part of the mining complex. It was here long before the mines were built.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "There are references to something called the Heartstone.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Do you know what that is?",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Only the name. The oldest stories say it lies beneath Terravora, keeping the mountains alive.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "These symbols...",
        "fx": "lantern_flicker",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I think I've seen something like this before.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "In the chamber beneath Valenport?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Yes. The same style of markings. Whoever built this place may have known my creators.",
        "fx": "flash_white",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act II · Scene 2 · The Deep Mines",
    "chronicleSummary": "Deep inside The Deep Mines, violet crystals spread through the rock toward an ancient door carved with Heartstone inscriptions matching the sealed chamber beneath Valenport."
  },
  {
    "id": "act2_ii24_sunforge_pre",
    "act": "act2",
    "kind": "pre_boss",
    "title": "Act II · Part III · Scene 6",
    "subtitle": "Sunforge Citadel",
    "vignette": "sunforge_foundry",
    "lanternTone": "violet",
    "bossPortraitId": "malakor",
    "enemyName": "Malakor, Rift Herald",
    "lines": [
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "At last. The final obstruction is removed.",
        "fx": "flash_violet",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Step away from it!",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "You still believe this is about your homeland?",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Your journey ends here, Malakor.",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "You defeated the armies of Pelagos. You brought down Valkor and Pyra. You believe that makes you capable of stopping what comes next?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "We have stopped you before. We will do it again.",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "And you, little guardian. Do you truly believe your creators left you here to protect this stone?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I don't know what they left me here to protect. But I know you cannot be allowed to take it.",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Then let us see what remains of your forgotten order!",
        "fx": "shake",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "injured",
        "text": "No... This cannot be...",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "It's over.",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "injured",
        "text": "The master... will not be pleased.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Who is your master?",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "injured",
        "text": "You will learn soon enough.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "injured",
        "text": "Your creators could not stop what is coming. Neither will you.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Perhaps. But I will not stop trying.",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "malakor",
        "name": "Malakor",
        "portrait": "malakor",
        "expression": "injured",
        "text": "The veil... is already opening...",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "neutral",
        "text": "Malakor is dead.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "Whatever he was trying to accomplish, he won't be doing it again.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then we need to find out what he activated.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "He knew about my creators. But he never told me who they were.",
        "fx": "lantern_flicker",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "We may still find the answer.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I hope so.",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act II · Scene 6 · Sunforge Citadel — Fall of Malakor",
    "chronicleSummary": "At Sunforge Citadel, the Vanguard struck down Malakor, Rift Herald. His porcelain mask shattered and he died warning that the veil was already opening—leaving the activated anchor stone behind."
  },
  {
    "id": "act2_ii25_bramok_pre",
    "act": "act2",
    "kind": "pre_boss",
    "title": "Act II · Part IV · Scenes 7–8",
    "subtitle": "Obsidian Sunforge Core & Split Mesa Crag",
    "vignette": "split_mesa",
    "lanternTone": "violet",
    "bossPortraitId": "bramok",
    "enemyName": "Bramok, Titan of the Split Mesa",
    "lines": [
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "So this is what the old stories were talking about.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "The Heartstone maintains the natural balance of Terravora. If it is damaged, the entire continent could collapse.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Malakor's actions have already affected it.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "There is something else here.",
        "fx": "flash_white",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "These markings... They're from the same order as the guardians in the archive.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Then your people protected this place too.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I think so. I believe this was one of our most important duties.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "Then perhaps the Heartstone can help restore your memories.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Perhaps. But first, we should make sure it survives.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Something is coming!",
        "fx": "shake",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "That presence...",
        "fx": "flash_violet",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Bramok!",
        "rightPortrait": "bramok"
      },
      {
        "speaker": "enemy",
        "name": "Bramok",
        "portrait": "bramok",
        "expression": "neutral",
        "text": "You have disturbed the foundations of this land.",
        "fx": "shake",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Terravora does not belong to you!",
        "rightPortrait": "bramok"
      },
      {
        "speaker": "enemy",
        "name": "Bramok",
        "portrait": "bramok",
        "expression": "smirk",
        "text": "The mountain belongs to the one strong enough to command it.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Then we'll take it back!",
        "rightPortrait": "bramok"
      },
      {
        "speaker": "enemy",
        "name": "Bramok",
        "portrait": "bramok",
        "expression": "smirk",
        "text": "And the little guardian has awakened. How unfortunate.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I am beginning to dislike how many people recognize me.",
        "rightPortrait": "bramok"
      },
      {
        "speaker": "enemy",
        "name": "Bramok",
        "portrait": "bramok",
        "expression": "neutral",
        "text": "Your seal was buried for a reason. You should have remained forgotten.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I may have forgotten my past, but I know what I must do now.",
        "rightPortrait": "bramok"
      },
      {
        "speaker": "enemy",
        "name": "Bramok",
        "portrait": "bramok",
        "expression": "tense",
        "text": "Then let the mountain decide your fate!",
        "fx": "shake",
        "rightPortrait": "bramble"
      }
    ],
    "chronicleTitle": "Act II · Scenes 7–8 · Obsidian Sunforge Core & Split Mesa Crag",
    "chronicleSummary": "Reaching Terravora's weakened Heartstone beneath Obsidian Sunforge Core, the Vanguard faced Bramok, Titan of the Split Mesa, bearing an anchor stone in his chest."
  },
  {
    "id": "act2_ii25_epilogue",
    "act": "act2",
    "kind": "post_boss",
    "title": "Act II · Epilogue · Scene 9",
    "subtitle": "Split Mesa Crag & Obsidian Roots Temple",
    "vignette": "terravora_dawn",
    "lanternTone": "amber",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Bramok",
        "portrait": "bramok",
        "expression": "injured",
        "text": "No... The anchor...",
        "fx": "shake",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "It's over, Bramok.",
        "rightPortrait": "bramok"
      },
      {
        "speaker": "enemy",
        "name": "Bramok",
        "portrait": "bramok",
        "expression": "injured",
        "text": "You have no idea... what you have unleashed.",
        "fx": "flash_violet",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "injured",
        "text": "Ah! My seal!",
        "fx": "flash_violet",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Bramble!",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "What's happening?!",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "injured",
        "text": "Something is pulling on it! The anchor... it's connected to the central sea!",
        "fx": "shake",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "What is happening out there?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I think... the anchor was holding something in place.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "The Umbral Maelstrom...",
        "fx": "flash_violet",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then Malakor and Bramok were preparing something much larger than an attack on Terravora.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I can feel it. Something is trying to cross into our world.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "We need to get back to Valenport. Now!",
        "fx": "flash_white",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Terravora is safe. But I don't think the danger has passed.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "This crack... I've never seen anything like it.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Neither have I. It feels as though something has awakened inside the seal.",
        "fx": "lantern_flicker",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "rowan",
        "name": "Rowan",
        "portrait": "rowan",
        "expression": "tense",
        "text": "Then we need to stop whatever is coming.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "I will return with you. Terravora has been saved, but I won't let another land suffer the same fate.",
        "rightPortrait": "rowan"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I don't know what my creators intended me to protect. But I think I'm beginning to understand why they left me here.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "smirk",
        "text": "You don't have to face that mystery alone.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "smirk",
        "text": "Thank you, Lady Lyra.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "narrator",
        "name": "Narrator",
        "portrait": "narrator",
        "expression": "neutral",
        "text": "Terravora had been liberated. Malakor, the Rift Herald, had fallen, and Bramok's anchor stone had been destroyed. Yet the defeat of the Titan had awakened something far greater than the Vanguard could have imagined."
      },
      {
        "speaker": "narrator",
        "name": "Narrator",
        "portrait": "narrator",
        "expression": "neutral",
        "text": "Beyond the boundaries of the Light Realm, an ancient presence had begun its ascent.",
        "fx": "flash_violet"
      },
      {
        "speaker": "narrator",
        "name": "Astralis",
        "portrait": "narrator",
        "titleCard": {
          "main": "TERRAVORA LIBERATED",
          "sub": "Act II Complete · Next: Post-Act II — The Chaos Ascent"
        },
        "text": ""
      }
    ],
    "chronicleTitle": "Act II · Scene 9 · The Last Light of Terravora",
    "chronicleSummary": "With Malakor dead and Bramok's anchor stone shattered, Bramble's rune-seal cracked red-violet as the Umbral Maelstrom erupted far across the sea—heralding the Chaos Ascent."
  },
  {
    id: 'act2_abyssal_maw_erratic',
    act: 'act2',
    kind: 'post_boss',
    title: 'Post-Act II · The Chaos Ascent',
    subtitle: 'Central Sea · Umbral Maelstrom',
    vignette: 'maelstrom_breach',
    lanternTone: 'violet',
    bossPortraitId: 'nyxor',
    lines: [
      {
        speaker: 'garrik',
        name: 'Garrik',
        portrait: 'garrik',
        rightPortrait: 'lyra',
        expression: 'tense',
        fx: 'shake',
        text: "The Maelstrom! Something's happening to the portal!",
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'garrik',
        expression: 'tense',
        text: "This gateway has been the source of the Demon King's invading forces. I've never seen it behave like this.",
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'flash_violet',
        text: "Bramok's anchor stone... It was connected to the Maelstrom's stability!",
      },
      {
        speaker: 'enemy',
        name: 'Left Hand of Nyxor',
        portrait: 'nyxor',
        rightPortrait: 'hero',
        expression: 'neutral',
        fx: 'flash_violet',
        text: 'The gateway weakens. The veil begins to open.',
      },
      {
        speaker: 'enemy',
        name: 'Right Hand of Nyxor',
        portrait: 'nyxor',
        rightPortrait: 'garrik',
        expression: 'smirk',
        fx: 'shake',
        text: 'Our master shall extend his influence into this world.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik',
        portrait: 'garrik',
        rightPortrait: 'nyxor',
        expression: 'tense',
        text: "Whoever your master is, you won't get past us!",
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'lantern_flicker',
        text: 'Those are no ordinary creatures. We must stop them before their Chaos spreads!',
      },
    ],
    chronicleTitle: 'Post-Act II · Opening — The Erratic Maelstrom',
    chronicleSummary:
      'As the Vanguard sailed to the Central Sea, the Umbral Maelstrom erupted wildly and the Left and Right Hands of Nyxor emerged—beginning the Chaos Ascent.',
  },
  {
    id: 'act2_nyxor_banished',
    act: 'act2',
    kind: 'post_boss',
    title: 'Post-Act II · The Breach Sealed',
    subtitle: 'Umbral Maelstrom · Central Sea',
    vignette: 'nyxor_banished',
    lanternTone: 'amber',
    lines: [
      {
        speaker: 'enemy',
        name: 'Left Hand of Nyxor',
        portrait: 'nyxor',
        rightPortrait: 'hero',
        expression: 'injured',
        fx: 'flash_violet',
        text: 'The veil... will endure...',
      },
      {
        speaker: 'enemy',
        name: 'Right Hand of Nyxor',
        portrait: 'nyxor',
        rightPortrait: 'garrik',
        expression: 'injured',
        fx: 'flash_violet',
        text: "Our master's will... cannot be stopped...",
      },
      {
        speaker: 'garrik',
        name: 'Garrik',
        portrait: 'garrik',
        rightPortrait: 'lyra',
        expression: 'neutral',
        text: 'Is it over?',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'garrik',
        expression: 'neutral',
        text: 'For now. The Maelstrom remains open, but whatever was disturbing it has withdrawn.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'lantern_flicker',
        text: "The Chaos energy has weakened. But my seal... it hasn't healed.",
      },
      {
        speaker: 'hero',
        name: 'Vanguard',
        portrait: 'hero',
        rightPortrait: 'bramble',
        expression: 'tense',
        text: 'Then we need to find out what these creatures were after.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik',
        portrait: 'garrik',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: 'We should return to Valenport. There may be answers waiting for us.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'bramble',
        expression: 'tense',
        fx: 'shake',
        text: 'Wait... Do you feel that?',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'lyra',
        expression: 'tense',
        fx: 'lantern_flicker',
        text: "That isn't coming from the sea.",
      },
      {
        speaker: 'garrik',
        name: 'Garrik',
        portrait: 'garrik',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Those are the skies of Aetheris...',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'garrik',
        expression: 'tense',
        text: 'If the winds are behaving like this, something must be happening up there.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'neutral',
        text: "Then I suppose our journey isn't finished.",
      },
      {
        speaker: 'narrator',
        name: 'Astralis',
        portrait: 'narrator',
        titleCard: {
          main: 'POST-ACT II COMPLETE',
          sub: 'Next: Act III — Aetheris',
        },
        text: '',
      },
    ],
    chronicleTitle: 'Post-Act II · Ending — The Breach Sealed',
    chronicleSummary:
      'Both Hands of Nyxor shattered back into the Maelstrom, leaving Bramble’s seal cracked—just as spiraling wind currents revealed the floating islands of Aetheris above.',
  },
  {
    "id": "act3_iii1_landing",
    "act": "act3",
    "kind": "intro_card",
    "title": "Act III · Part I · Scene 1",
    "subtitle": "Cloudrest Isle · Zephyr Haven",
    "vignette": "aether_landing",
    "lanternTone": "cyan",
    "lines": [
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Now that's a sight! I never imagined an entire kingdom could exist above the clouds.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Something is wrong. Those islands should not be moving like that.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I was told the skies were peaceful. I would like to file a formal complaint.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "smirk",
        "text": "You're afraid of heights?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Certainly not! I am simply concerned about the structural integrity of the sky.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Look! Those people are in danger!",
        "fx": "shake",
        "rightPortrait": "hero"
      },
      {
        "speaker": "hero",
        "name": "Vanguard",
        "portrait": "hero",
        "expression": "tense",
        "text": "We have to help them!",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act III · Arrival in Aetheris",
    "chronicleSummary": "Approaching Cloudrest Isle and Zephyr Haven, the Vanguard found Aetheris's floating islands drifting dangerously off course in unstable winds."
  },
  {
    "id": "act3_azure_quay_pre",
    "act": "act3",
    "kind": "interlude",
    "title": "Act III · Part I · Scene 2",
    "subtitle": "Azure Quay",
    "vignette": "azure_quay_docks",
    "lanternTone": "cyan",
    "lines": [
      {
        "speaker": "npc",
        "name": "Aetherian Council Representative",
        "portrait": "orlov",
        "expression": "tense",
        "text": "You are outsiders from the lower realm. Why have you come to Aetheris?",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "We came because your islands are falling apart. We thought you could use some help.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "npc",
        "name": "Aetherian Council Representative",
        "portrait": "orlov",
        "expression": "tense",
        "text": "Our wind currents have been disturbed for some time. Even our strongest windkeepers cannot explain it.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "Could the disturbance be coming from one of your ancient structures?",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "npc",
        "name": "Aetherian Council Representative",
        "portrait": "orlov",
        "expression": "tense",
        "text": "Cloudspire Citadel. It regulates the currents surrounding our kingdom. But it has been occupied by the Demon King's forces.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then that's where we're going.",
        "rightPortrait": "orlov"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I fear the Demon King's forces aren't the only ones involved.",
        "fx": "lantern_flicker",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act III · The Wandering Isles — Azure Quay",
    "chronicleSummary": "After rescuing the drifting settlement at Azure Quay, Aetheris's council directed the Vanguard to occupied Cloudspire Citadel as Bramble sensed another presence."
  },
  {
    id: 'act3_sky_pagoda_open',
    act: 'act3',
    kind: 'post_boss',
    title: 'The Hundred-Tier Spire',
    subtitle: 'Sky Pagoda · Aetheris',
    vignette: 'sky_pagoda_spire',
    lanternTone: 'cyan',
    lines: [
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Look up past the cloudline between Azure Quay and Stormtalon Rock. That floating pagoda isn’t a pirate fortress—it’s the storm-anchor that keeps Aetheris from drifting apart into the void.',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'bramble',
        expression: 'neutral',
        text: 'Pelagos calmed the tides with crystal hymns. Terravora braced its mountains with iron veins. Here in Aetheris, the first Sky-Wardens braided ten gale-wings into a single spire to tame the upper winds before Halcyon Crown ever rose.',
        mageText: 'Every eave of that pagoda rings like a tuning fork. Whoever forged the ancient seals understood the Veil far better than our academies do.',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Now the tempest north of Stormtalon is tearing at its chains, and only ancient sky-sentinels still patrol those hundred tiers. If you can climb without faltering, no storm on Aetheris will break you.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'smirk',
        text: 'One hundred tiers, ten storm-wings, zero keys—just you against the height of the sky. Take back the Abyssal Prisms, Relic Dust, and Lockstones sealed at the summit!',
      },
      {
        speaker: 'hero',
        name: 'Vanguard',
        portrait: 'hero',
        rightPortrait: 'lyra',
        expression: 'neutral',
        text: 'A hundred tiers to prove our strength—and keep the sky from fracturing.',
        mageText: 'If the first Sky-Wardens left their ward-craft inside those upper tiers, I intend to read every line of it.',
      },
    ],
    chronicleTitle: 'Act III · Anchor of the Ten Wings',
    chronicleSummary:
      'Floating above Azure Quay to tether Aetheris’s drifting isles against the void-gales of Halcyon Crown, the 100-tier Sky Pagoda challenges solo champions for Abyssal Prisms, Relic Dust, and Lockstones.',
  },
  {
    id: 'act3_stormtalon_pre',
    act: 'act3',
    kind: 'pre_boss',
    title: 'Act III · III-11',
    subtitle: 'Stormtalon Rock',
    vignette: 'stormtalon_rock',
    lanternTone: 'violet',
    enemyName: 'Stormtalon Raider',
    lines: [
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        fx: 'shake',
        text: 'Watch the ballista nests above the cloudline—Stormtalon’s pirates have been shelling every skiff trying to reach Halcyon Crown!',
      },
      {
        speaker: 'enemy',
        name: 'Stormtalon Raider',
        portrait: 'stormtalon_raider',
        rightPortrait: 'bramble',
        expression: 'smirk',
        text: 'The skies belong to the fleet with the sharpest grapples! Cut their sails and loot their cores!',
      },
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'stormtalon_raider',
        expression: 'tense',
        text: 'Look at those iron tips on their bolts—that’s Terravora slag! Somebody’s been smuggling our forge metal up the wind-currents!',
      },
      {
        speaker: 'enemy',
        name: 'Stormtalon Raider',
        portrait: 'stormtalon_raider',
        rightPortrait: 'hero',
        expression: 'smirk',
        fx: 'lantern_flicker',
        text: 'Ask the masked envoy who paid us double before he marched to Terravora! Dead or not, his coin bought your delay!',
      },
      {
        speaker: 'hero',
        name: 'Vanguard',
        portrait: 'hero',
        rightPortrait: 'stormtalon_raider',
        expression: 'tense',
        text: 'Even dead, Malakor’s orders are buying time for something at the Crown.',
        mageText: 'Those bolts are etched with violet counter-sigils. Malakor didn’t just hire mercenaries before he fell—he armed them to stall my arcane reserves.',
        choices: [
          {
            id: 'a3_talon_charge',
            label: '“Rush the nests before they reload another volley!”',
            replyLines: [
              {
                speaker: 'garrik',
                name: 'Garrik Stonebrow',
                portrait: 'garrik',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Now you speak Terravora! Shields up—we crack that ridge in one charge!',
              },
            ],
          },
          {
            id: 'a3_talon_trace',
            label: '“Keep one officer standing. I want the orders Malakor left behind.”',
            replyLines: [
              {
                speaker: 'bramble',
                name: 'Bramble',
                portrait: 'bramble',
                rightPortrait: 'hero',
                expression: 'tense',
                text: 'Good call. Break the raider’s line and we’ll pry every chart out of his cabin.',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Act III · Breaking Stormtalon Rock',
    chronicleSummary:
      'Assaulting Stormtalon’s pirate pinnacle, the Vanguard silenced the ballista blockade guarding the eastern sky-lanes and uncovered Malakor’s smuggling trail.',
  },
  {
    "id": "act3_ch2_cloudspire_pre",
    "act": "act3",
    "kind": "pre_boss",
    "title": "Act III · Part II · Scene 1",
    "subtitle": "Cloudspire Citadel",
    "vignette": "cloudspire_citadel",
    "lanternTone": "cyan",
    "bossPortraitId": "aether_commander",
    "enemyName": "Kaelor, Gale-Warden",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Kaelor, Gale-Warden",
        "portrait": "aether_commander",
        "expression": "smirk",
        "text": "Another group of fools seeking to challenge the power of the Dark Realm.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "We've dealt with your kind before. Step away from that mechanism!",
        "rightPortrait": "aether_commander"
      },
      {
        "speaker": "enemy",
        "name": "Kaelor, Gale-Warden",
        "portrait": "aether_commander",
        "expression": "smirk",
        "text": "The skies belong to those strong enough to command them!",
        "fx": "shake",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I would strongly recommend finding something to hold onto!",
        "fx": "shake",
        "rightPortrait": "garrik"
      }
    ],
    "chronicleTitle": "Act III · The Fallen Windkeeper — Cloudspire Citadel",
    "chronicleSummary": "Inside Cloudspire Citadel, the Vanguard confronted Kaelor, the Gale-Warden, before the corrupted wind mechanism."
  },
  {
    "id": "act3_cloudspire_post",
    "act": "act3",
    "kind": "post_boss",
    "title": "Act III · Part II · Scene 2",
    "subtitle": "Cloudspire Citadel",
    "vignette": "cloudspire_dawn",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Vaelis",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "How disappointing. The servants of Darkness continue to mistake brute force for strength.",
        "fx": "flash_violet",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "And who are you supposed to be?",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "enemy",
        "name": "Vaelis",
        "portrait": "malakor",
        "expression": "neutral",
        "text": "Vaelis. Warden of the Cloudspire. I have no interest in your little war against the Demon King.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Then why are you interfering with Aetheris?",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "enemy",
        "name": "Vaelis",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "Because this kingdom preserves knowledge that should never have been uncovered.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "That energy... It's the same strange power we've encountered before.",
        "fx": "flash_violet",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "enemy",
        "name": "Vaelis",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "An ancient guardian? How curious. I wonder how much of your past remains buried.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I would appreciate it if you stopped speaking as though you know me.",
        "rightPortrait": "malakor"
      },
      {
        "speaker": "enemy",
        "name": "Vaelis",
        "portrait": "malakor",
        "expression": "smirk",
        "text": "We shall meet again. There is much you have yet to understand.",
        "fx": "flash_violet",
        "rightPortrait": "hero"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "The winds are beginning to settle, but the disturbance hasn't disappeared.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Then Cloudspire wasn't the source of everything.",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act III · Vaelis, Warden of the Cloudspire",
    "chronicleSummary": "After Kaelor, the Gale-Warden, fell, Vaelis stepped from a violet rift inside Cloudspire Citadel—hinting at buried knowledge and Bramble's hidden past before vanishing."
  },
  {
    id: 'act3_ch3_halcyon_pre',
    act: 'act3',
    kind: 'pre_boss',
    title: 'Act III · Chapter 3',
    subtitle: 'Halcyon Crown',
    vignette: 'halcyon_crown',
    lanternTone: 'amber',
    enemyName: 'Gale Archon',
    lines: [
      {
        speaker: 'garrik',
        name: 'Garrik Stonebrow',
        portrait: 'garrik',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Feels strange seeing sunlit marble floating miles above salt water. Every sky-archon up here fights like the world ends if we touch the Crown.',
      },
      {
        speaker: 'enemy',
        name: 'Gale Archon',
        portrait: 'gale_archon',
        rightPortrait: 'garrik',
        expression: 'neutral',
        text: 'It might, dwarven smith. Halcyon’s pillars are the last calm wind between the living continents and the tear above the Fallen Crown.',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'gale_archon',
        expression: 'tense',
        text: 'Calm? Your patrols shot down refugee skiffs from Pelagos! You don’t guard a seal by locking the rest of Astralis out of the sky!',
      },
      {
        speaker: 'enemy',
        name: 'Gale Archon',
        portrait: 'gale_archon',
        rightPortrait: 'hero',
        expression: 'smirk',
        fx: 'shake',
        text: 'Mercy drifts like chaff in a hurricane. Show me steel worthy of carrying the weight of the high winds—then pass!',
      },
      {
        speaker: 'hero',
        name: 'Vanguard',
        portrait: 'hero',
        rightPortrait: 'gale_archon',
        expression: 'tense',
        text: 'We broke Pelagos’s chains and Terravora’s stone. Your gale won’t turn us back.',
        mageText: 'Those pillars resonate cleanly when struck in counter-tempo. Watch the updrafts—break the Archon’s rhythm and the seal yields.',
        choices: [
          {
            id: 'a3_halc_vow',
            label: '“We’re not here to break the Crown—we’re here to end what’s rotting it.”',
            replyLines: [
              {
                speaker: 'enemy',
                name: 'Gale Archon',
                portrait: 'gale_archon',
                rightPortrait: 'hero',
                expression: 'neutral',
                text: 'Bold words for a mortal standing on open sky. Raise your weapon—let the pillars judge your oath.',
              },
            ],
          },
          {
            id: 'a3_halc_direct',
            label: '“Test us yourself, Archon. Winner holds Halcyon.”',
            replyLines: [
              {
                speaker: 'garrik',
                name: 'Garrik Stonebrow',
                portrait: 'garrik',
                rightPortrait: 'hero',
                expression: 'smirk',
                text: 'Steady boots, Vanguard. Let’s remind these wind-priests how heavy solid iron hits.',
              },
            ],
          },
        ],
      },
    ],
    chronicleTitle: 'Act III · Pillars of the High Slipstream',
    chronicleSummary:
      'Fighting across Halcyon Crown, the Vanguard dismantled the first eastern sky-anchor shielding the Fallen Crown.',
  },
  {
    id: 'act3_solaris_pre',
    act: 'act3',
    kind: 'pre_boss',
    title: 'Act III · III-21–24',
    subtitle: 'Solaris Sky-Citadel',
    vignette: 'solaris_citadel',
    lanternTone: 'amber',
    enemyName: 'Solaris Praetor',
    lines: [
      {
        speaker: 'enemy',
        name: 'Solaris Praetor',
        portrait: 'solaris_praetor',
        rightPortrait: 'bramble',
        expression: 'tense',
        fx: 'flash_white',
        text: 'By dawn-fire and gale-oath, none shall descend upon the Fallen Crown! Draw your steel beneath the blinding dome of Solaris!',
      },
      {
        speaker: 'lyra',
        name: 'Sister Lyra',
        portrait: 'lyra',
        rightPortrait: 'solaris_praetor',
        expression: 'injured',
        text: 'Wait—the mirrors along that dome are cracked with soot! Solaris wasn’t just holding us out… it’s been burning away shadows trying to climb *up* from the Eyrie!',
      },
      {
        speaker: 'bramble',
        name: 'Bramble',
        portrait: 'bramble',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Solaris is the last shield locking Tempest Eyrie and the Fallen Crown! Break their Praetor and the eye of the storm opens!',
      },
      {
        speaker: 'enemy',
        name: 'Solaris Praetor',
        portrait: 'solaris_praetor',
        rightPortrait: 'hero',
        expression: 'smirk',
        text: 'You survived the ocean and the stone—now prove your banner doesn’t turn to ash beneath true sun-iron!',
      },
      {
        speaker: 'hero',
        name: 'Vanguard',
        portrait: 'hero',
        rightPortrait: 'solaris_praetor',
        expression: 'neutral',
        text: 'Keep your dawn-fire burning. We’ll finish the fight beneath the domes.',
        mageText: 'Solaris’s mirrored ceiling doubles every beam—angle your guard low and break the Praetor’s refraction stance!',
      },
    ],
    chronicleTitle: 'Act III · Dawn Over Solaris',
    chronicleSummary:
      'Beneath the golden domes of Solaris Sky-Citadel, the Vanguard overcame the Praetor’s radiant phalanx to unseal Tempest Eyrie.',
  },
  {
    "id": "act3_tempest_eyrie_pre",
    "act": "act3",
    "kind": "pre_boss",
    "title": "Act III · Part III · Scenes 1–3",
    "subtitle": "Tempest Eyrie & Gale Archive",
    "vignette": "tempest_eyrie",
    "lanternTone": "violet",
    "bossPortraitId": "storm_seraph",
    "enemyName": "Theron, Storm Arbitrator",
    "lines": [
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "I can barely stand! What kind of storm is this?",
        "fx": "shake",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "The storm is being controlled. Someone is deliberately preventing anyone from reaching the Eyrie.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "My bell is ringing again. I am beginning to dislike storms.",
        "fx": "lantern_flicker",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "enemy",
        "name": "Theron, Storm Arbitrator",
        "portrait": "storm_seraph",
        "expression": "smirk",
        "text": "No one shall pass through the Tempest Eyrie.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "We're not leaving until this storm ends!",
        "rightPortrait": "storm_seraph"
      },
      {
        "speaker": "enemy",
        "name": "Theron, Storm Arbitrator",
        "portrait": "storm_seraph",
        "expression": "tense",
        "text": "Then be consumed by it!",
        "fx": "flash_violet",
        "rightPortrait": "hero"
      },
      {
        "speaker": "enemy",
        "name": "Solaryn",
        "portrait": "solaris_praetor",
        "expression": "smirk",
        "text": "You have made quite a journey to reach this place.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Another one of those Harbingers?",
        "rightPortrait": "solaris_praetor"
      },
      {
        "speaker": "enemy",
        "name": "Solaryn",
        "portrait": "solaris_praetor",
        "expression": "smirk",
        "text": "Solaryn, Herald of the Tempest Eyrie. And unlike the General outside, I do not intend to waste my strength on meaningless threats.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "What are you doing to this place?",
        "rightPortrait": "solaris_praetor"
      },
      {
        "speaker": "enemy",
        "name": "Solaryn",
        "portrait": "solaris_praetor",
        "expression": "neutral",
        "text": "Aetheris holds records of an age long forgotten. Its people have spent centuries guarding truths they barely understand.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "These symbols... I've seen something similar before.",
        "fx": "lantern_flicker",
        "rightPortrait": "solaris_praetor"
      },
      {
        "speaker": "enemy",
        "name": "Solaryn",
        "portrait": "solaris_praetor",
        "expression": "smirk",
        "text": "Of course you have. Your kind was created to protect such things.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "My kind? What do you know about my creators?",
        "rightPortrait": "solaris_praetor"
      },
      {
        "speaker": "enemy",
        "name": "Solaryn",
        "portrait": "solaris_praetor",
        "expression": "smirk",
        "text": "Enough to know that even their greatest efforts could not prevent what is coming.",
        "rightPortrait": "hero"
      },
      {
        "speaker": "hero",
        "name": "Vanguard",
        "portrait": "hero",
        "expression": "tense",
        "text": "Whatever you're planning, it ends here!",
        "fx": "flash_violet",
        "rightPortrait": "solaris_praetor"
      },
      {
        "speaker": "enemy",
        "name": "Solaryn",
        "portrait": "solaris_praetor",
        "expression": "smirk",
        "text": "Then let us see whether your courage can withstand the coming storm.",
        "rightPortrait": "hero"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "These carvings are older than any known Aetherian civilization.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "I recognize the elemental markings. Water, Earth, Air, and Fire.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "And these must represent Light and Dark.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Those figures... They look like me.",
        "fx": "flash_white",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I remember... standing with others. We were protecting something.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "Your old companions?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I cannot remember their names. But I don't think we were alone.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "These records mention a force that existed before the division of the elemental essences.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Something older than Light and Dark?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "Chaos...",
        "fx": "flash_violet",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "You've heard that name before?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "No. But something inside me recognizes it.",
        "rightPortrait": "lyra"
      }
    ],
    "chronicleTitle": "Act III · Tempest Eyrie & the Gale Archive Records",
    "chronicleSummary": "Breaking through Theron, the Storm Arbitrator, and Solaryn at Tempest Eyrie, the party uncovered ancient murals in the Gale Archive naming a force older than Light and Dark: Chaos."
  },
  {
    id: 'act3_armada_pre',
    act: 'act3',
    kind: 'pre_boss',
    title: 'Sky-Armada Stronghold',
    subtitle: 'Tempest Armada',
    vignette: 'tempest_armada',
    lanternTone: 'violet',
    enemyName: 'High Dread-Admiral Vael',
    lines: [
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'hero',
        expression: 'smirk',
        text: 'There’s the flagship feeding every sky-raid across Aetheris! Take out Dread-Admiral Vael and their whole pirate armada breaks.',
      },
      {
        speaker: 'enemy',
        name: 'High Dread-Admiral Vael',
        portrait: 'admiral_vael',
        rightPortrait: 'bramble',
        expression: 'smirk',
        fx: 'shake',
        text: 'All broadsides on the Vanguard skiff! Nobody walks off the Tempest Armada alive—least of all a harbor hound from Pelagos!',
      },
      {
        speaker: 'rowan',
        name: 'Rowan Hale',
        portrait: 'rowan',
        rightPortrait: 'admiral_vael',
        expression: 'tense',
        text: 'You used to escort grain ships through the northern strait, Vael! What did Zephyria promise you—or what did Malakor leave behind to buy your fleet?',
      },
      {
        speaker: 'enemy',
        name: 'High Dread-Admiral Vael',
        portrait: 'admiral_vael',
        rightPortrait: 'hero',
        expression: 'tense',
        text: 'Safe skies when the Veil drops! Nobody wants to be tethered to a sinking continent when the rift opens wide! Now board or sink!',
      },
      {
        speaker: 'hero',
        name: 'Vanguard',
        portrait: 'hero',
        rightPortrait: 'admiral_vael',
        expression: 'tense',
        text: 'We don’t buy survival by burning the harbors below. Clear the deck!',
        mageText: 'Their powder-core below decks is humming with stolen abyssal salt. One clean breach disables their broadside cannons!',
      },
    ],
    chronicleTitle: 'Act III · Fall of the Tempest Armada',
    chronicleSummary:
      'Storming the floating dread-fortress of the Tempest Armada, the Vanguard routed High Dread-Admiral Vael and halted Aetheris pirate raids.',
  },
  {
    "id": "act3_ch4_zephyria_pre",
    "act": "act3",
    "kind": "pre_boss",
    "title": "Act III · Part IV · Scene 1",
    "subtitle": "The Fallen Crown · Crown of Zephyria",
    "vignette": "zephyria_crown",
    "lanternTone": "violet",
    "bossPortraitId": "zephyria",
    "enemyName": "Zephyria, Sovereign of the Gale",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Zephyria",
        "portrait": "zephyria",
        "expression": "smirk",
        "text": "So, you have defeated my fellow Harbingers and the Demon King's Generals.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "You're the one behind all these disturbances!",
        "rightPortrait": "zephyria"
      },
      {
        "speaker": "enemy",
        "name": "Zephyria",
        "portrait": "zephyria",
        "expression": "neutral",
        "text": "I am Zephyria, Sovereign of the Gale. The winds merely follow the will of something far greater.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "What are you trying to accomplish?",
        "rightPortrait": "zephyria"
      },
      {
        "speaker": "enemy",
        "name": "Zephyria",
        "portrait": "zephyria",
        "expression": "neutral",
        "text": "Aetheris guards the remnants of an ancient truth. Its people believe the skies belong to them. They know nothing of the forces that shaped their world.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "You know about the ancient guardians. Tell me what happened to my order!",
        "fx": "flash_violet",
        "rightPortrait": "zephyria"
      },
      {
        "speaker": "enemy",
        "name": "Zephyria",
        "portrait": "zephyria",
        "expression": "smirk",
        "text": "Your order? They were entrusted with a task beyond their understanding. And now, one of their little creations stands before me.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I may not remember my past, but I know what I was made to protect!",
        "rightPortrait": "zephyria"
      },
      {
        "speaker": "enemy",
        "name": "Zephyria",
        "portrait": "zephyria",
        "expression": "tense",
        "text": "Then protect this world from what comes next!",
        "fx": "shake",
        "rightPortrait": "hero"
      }
    ],
    "chronicleTitle": "Act III · The Sovereign of the Gale — The Fallen Crown",
    "chronicleSummary": "Atop The Fallen Crown, Zephyria, Sovereign of the Gale, mocked Bramble's forgotten order before unleashing the full storm of Aetheris."
  },
  {
    "id": "act3_ch4_zephyria_post",
    "act": "act3",
    "kind": "post_boss",
    "title": "Act III · Part IV · Scene 2",
    "subtitle": "The Fallen Crown · Crown of Zephyria",
    "vignette": "aetheris_clear_skies",
    "lanternTone": "amber",
    "lines": [
      {
        "speaker": "enemy",
        "name": "Zephyria",
        "portrait": "zephyria",
        "expression": "injured",
        "text": "You have disrupted more than you realize.",
        "fx": "flash_violet",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "What does that mean?",
        "rightPortrait": "zephyria"
      },
      {
        "speaker": "enemy",
        "name": "Zephyria",
        "portrait": "zephyria",
        "expression": "injured",
        "text": "The others will not remain silent forever. Aetheris was only one piece of a much larger design.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Who are you talking about?",
        "rightPortrait": "zephyria"
      },
      {
        "speaker": "enemy",
        "name": "Zephyria",
        "portrait": "zephyria",
        "expression": "smirk",
        "text": "You will soon understand.",
        "fx": "flash_violet",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "She knew about my creators. But she never intended to tell me.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "We'll find the answers eventually.",
        "rightPortrait": "bramble"
      }
    ],
    "chronicleTitle": "Act III · The Fall of Zephyria",
    "chronicleSummary": "Defeated atop The Fallen Crown, Zephyria vanished into a violet rift—warning that Aetheris was only one piece of a much larger design."
  },
  {
    "id": "act3_nyxor_tear_epilogue",
    "act": "act3",
    "kind": "post_boss",
    "title": "Act III · Part V · Scenes 1–2",
    "subtitle": "Gale Archive",
    "vignette": "nyxor_banished",
    "lanternTone": "violet",
    "lines": [
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "These records describe the earliest structure of Astralis.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "So the stories about Light and Dark are true?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "According to these records, the world was shaped from two primal essences. Light above, and Dark below.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Eight essences... and the guardians were created to preserve their balance.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "But there is another passage. It speaks of something that existed before either essence.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Chaos?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Yes. The records describe it as an ancient force, older than the order of the world itself.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "Then the warnings in my seal were meant for this.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "And the guardians were supposed to stop it?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "I think we were supposed to keep the balance. But I still don't know what happened to the others.",
        "fx": "shake",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Everyone, stand back! Something is coming through!",
        "fx": "flash_violet",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "Is this another one of those proxies?",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "No... This is different. This presence is complete.",
        "fx": "flash_violet",
        "rightPortrait": "nyxor"
      },
      {
        "speaker": "enemy",
        "name": "Nyxor",
        "portrait": "nyxor",
        "expression": "smirk",
        "text": "So, this is where the old records have been hidden.",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "You're Nyxor! The one behind those proxies!",
        "rightPortrait": "nyxor"
      },
      {
        "speaker": "enemy",
        "name": "Nyxor",
        "portrait": "nyxor",
        "expression": "neutral",
        "text": "You have encountered my hands. Now, at last, you stand before me.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "tense",
        "text": "Why have you come to Astralis?",
        "rightPortrait": "nyxor"
      },
      {
        "speaker": "enemy",
        "name": "Nyxor",
        "portrait": "nyxor",
        "expression": "neutral",
        "text": "I have come to reclaim what was never truly beyond my reach.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "enemy",
        "name": "Nyxor",
        "portrait": "nyxor",
        "expression": "smirk",
        "text": "And there you are. One of the last remnants of an order that should have disappeared long ago.",
        "fx": "flash_violet",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "You know what happened to my creators. Tell me!",
        "rightPortrait": "nyxor"
      },
      {
        "speaker": "enemy",
        "name": "Nyxor",
        "portrait": "nyxor",
        "expression": "smirk",
        "text": "Your creators stood against forces they could never fully understand. Their fate is a story for another time.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "I will find out what happened to them!",
        "rightPortrait": "nyxor"
      },
      {
        "speaker": "enemy",
        "name": "Nyxor",
        "portrait": "nyxor",
        "expression": "smirk",
        "text": "As for you, little heroes, enjoy your victories while you can. Our true encounter has only just begun.",
        "fx": "shake",
        "rightPortrait": "hero"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "tense",
        "text": "He's leaving? After finally showing himself?",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "He didn't come here to fight. He wanted us to know that he had arrived.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "tense",
        "text": "And he knows far more about my order than he let on.",
        "fx": "lantern_flicker",
        "rightPortrait": "garrik"
      },
      {
        "speaker": "garrik",
        "name": "Garrik",
        "portrait": "garrik",
        "expression": "neutral",
        "text": "We've defeated the Harbingers here, but something tells me this is only the beginning.",
        "rightPortrait": "lyra"
      },
      {
        "speaker": "lyra",
        "name": "Sister Lyra",
        "portrait": "lyra",
        "expression": "neutral",
        "text": "We need to understand the Chaos Gods and what they intend to do to Astralis.",
        "rightPortrait": "bramble"
      },
      {
        "speaker": "bramble",
        "name": "Bramble",
        "portrait": "bramble",
        "expression": "neutral",
        "text": "And I need to discover what happened to my guardians. I won't let their story remain forgotten.",
        "rightPortrait": "hero"
      },
      {
        "speaker": "narrator",
        "name": "Astralis",
        "portrait": "narrator",
        "titleCard": {
          "main": "ACT III COMPLETE",
          "sub": "Aetheris Liberated · The Sovereign Has Arrived"
        },
        "text": ""
      }
    ],
    "chronicleTitle": "Act III Finale · Gale Archive — The Sovereign Appears",
    "chronicleSummary": "Inside the Gale Archive, the murals revealed Chaos existed before Light and Dark—just before Nyxor arrived in his true form, spoke to Bramble, and vanished into the sky."
  },
];

export const STORY_BATTLE_BARKS: Record<string, BattleBarkDef[]> = {
  'The Siegebreaker': [
    {
      id: 'bark_siege_start',
      speaker: 'boss',
      name: 'Siegebreaker',
      lanternTone: 'cyan',
      text: 'Your walls will not save you!',
    },
    {
      id: 'bark_siege_85',
      triggerHpPct: 85,
      speaker: 'boss',
      name: 'Siegebreaker',
      lanternTone: 'cyan',
      text: 'The sea itself will swallow this city!',
    },
    {
      id: 'bark_siege_70',
      triggerHpPct: 70,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'I would prefer if the sea remained where it is, thank you!',
    },
    {
      id: 'bark_siege_50',
      triggerHpPct: 50,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'Vanguard! His flames are gathering. Watch out!',
    },
    {
      id: 'bark_siege_30',
      triggerHpPct: 30,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'violet',
      text: 'That color... I have seen it before.',
    },
    {
      id: 'bark_siege_18',
      triggerHpPct: 18,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'No. Not now. We have a battle to finish.',
    },
  ],
  'Valkor, Void-Warden': [
    {
      id: 'bark_valkor_start',
      speaker: 'boss',
      name: 'Valkor',
      lanternTone: 'cyan',
      text: 'Kneel beneath the Rimeblight!',
    },
    {
      id: 'bark_valkor_78',
      triggerHpPct: 78,
      speaker: 'boss',
      name: 'Valkor',
      lanternTone: 'cyan',
      text: 'The cold will claim you!',
    },
    {
      id: 'bark_valkor_55',
      triggerHpPct: 55,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'I would prefer not to be claimed by anything today!',
    },
    {
      id: 'bark_valkor_30',
      triggerHpPct: 30,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'violet',
      text: 'Vanguard! The ice is spreading across the floor!',
    },
  ],
  'Pyra, Cinder Warlord': [
    {
      id: 'bark_pyra_start',
      speaker: 'boss',
      name: 'Pyra',
      lanternTone: 'amber',
      text: 'Let the flames judge you!',
    },
    {
      id: 'bark_pyra_80',
      triggerHpPct: 80,
      speaker: 'boss',
      name: 'Pyra',
      lanternTone: 'amber',
      text: 'You cannot pass my wall!',
    },
    {
      id: 'bark_pyra_60',
      triggerHpPct: 60,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'I would like to formally complain about the temperature!',
    },
    {
      id: 'bark_pyra_40',
      triggerHpPct: 40,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'Vanguard! Her flames are gathering around the ground!',
    },
    {
      id: 'bark_pyra_20',
      triggerHpPct: 20,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'violet',
      text: 'There it is again...',
    },
  ],
  'Malakor, Rift-Mask Envoy': [
    {
      "id": "bark_malakor_start",
      "speaker": "boss",
      "name": "Malakor",
      "lanternTone": "violet",
      "text": "You cannot escape what lies beyond the veil!"
    },
    {
      "id": "bark_malakor_60",
      "triggerHpPct": 60,
      "speaker": "boss",
      "name": "Malakor",
      "lanternTone": "violet",
      "text": "Your little world is already beginning to fracture!"
    },
    {
      "id": "bark_malakor_25",
      "triggerHpPct": 25,
      "speaker": "boss",
      "name": "Malakor",
      "lanternTone": "violet",
      "text": "Fall into the endless dark!"
    }
  ],
  'Thalassa': [
    {
      id: 'bark_thalassa_start',
      speaker: 'boss',
      name: 'Thalassa',
      lanternTone: 'violet',
      text: 'Join the choir beneath the waves!',
    },
    {
      id: 'bark_thalassa_84',
      triggerHpPct: 84,
      speaker: 'boss',
      name: 'Thalassa',
      lanternTone: 'violet',
      text: 'The sea shall take you!',
    },
    {
      id: 'bark_thalassa_68',
      triggerHpPct: 68,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'I would rather not join any choir that sings underwater!',
    },
    {
      id: 'bark_thalassa_52',
      triggerHpPct: 52,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'violet',
      text: 'Vanguard! The voices are gathering around her!',
    },
    {
      id: 'bark_thalassa_36',
      triggerHpPct: 36,
      speaker: 'lyra',
      name: 'Sister Lyra',
      lanternTone: 'cyan',
      text: 'Her magic is connected to the entire bay! We must break the resonance!',
    },
    {
      id: 'bark_thalassa_20',
      triggerHpPct: 20,
      speaker: 'boss',
      name: 'Thalassa',
      lanternTone: 'violet',
      text: 'No... The veil... It is not time...',
    },
  ],
  'Dune-Reaver': [
    {
      id: 'bark_dune_start',
      speaker: 'boss',
      name: 'Dune-Reaver',
      lanternTone: 'amber',
      text: 'Fresh boots on Terravora sand! Pay the canyon toll in shining steel!',
    },
  ],
  'Strait Breaker': [
    {
      id: 'bark_strait_start',
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'Guard his heavy telegraphs and break his Stagger bar on the bridge!',
    },
    {
      id: 'bark_strait_50',
      triggerHpPct: 50,
      speaker: 'boss',
      name: 'Strait Breaker',
      lanternTone: 'violet',
      text: 'The envoy claimed this canyon with violet gold! You shall not cross!',
    },
  ],
  'Torvak, Stone Marshal': [
    {
      id: 'bark_marshal_start',
      speaker: 'boss',
      name: 'Torvak, Stone Marshal',
      lanternTone: 'amber',
      text: 'Eight walls stand behind my shield! None march deeper into Terravora!',
    },
    {
      id: 'bark_marshal_50',
      triggerHpPct: 50,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'violet',
      text: 'He’s bracing against something far below the palace floor!',
    },
  ],
  'Ironvein Warden': [
    {
      id: 'bark_ironvein_start',
      speaker: 'boss',
      name: 'Ironvein Warden',
      lanternTone: 'violet',
      text: 'Every pickaxe in Cragspire feeds the Rift-Titan’s core!',
    },
  ],
  'Sunforge Archon': [
    {
      id: 'bark_archon_start',
      speaker: 'boss',
      name: 'Sunforge Archon',
      lanternTone: 'amber',
      text: 'Into the crucible, Vanguard! Ash and slag remember no names!',
    },
  ],
  'Bramok, Titan of the Split Mesa': [
    {
      "id": "bark_bramok_start",
      "speaker": "boss",
      "name": "Bramok",
      "lanternTone": "violet",
      "text": "The earth shall swallow you!"
    },
    {
      "id": "bark_bramok_75",
      "triggerHpPct": 75,
      "speaker": "boss",
      "name": "Bramok",
      "lanternTone": "amber",
      "text": "You stand upon ground that does not belong to you!"
    },
    {
      "id": "bark_bramok_50",
      "triggerHpPct": 50,
      "speaker": "boss",
      "name": "Bramok",
      "lanternTone": "violet",
      "text": "The foundations shall never yield!"
    },
    {
      "id": "bark_bramok_35",
      "triggerHpPct": 35,
      "speaker": "bramble",
      "name": "Bramble",
      "lanternTone": "amber",
      "text": "Keep attacking! That stone is the source of his power!"
    },
    {
      "id": "bark_bramok_20",
      "triggerHpPct": 20,
      "speaker": "bramble",
      "name": "Bramble",
      "lanternTone": "violet",
      "text": "The anchor stone! It's connected to something beyond this chamber!"
    }
  ],
  'Left Hand of Nyxor': [
    {
      id: 'bark_left_hand_start',
      speaker: 'boss',
      name: 'Left Hand of Nyxor',
      lanternTone: 'violet',
      text: 'Your resistance is insignificant.',
    },
    {
      id: 'bark_left_hand_65',
      triggerHpPct: 65,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'violet',
      text: "I can feel it! They're using the Maelstrom to amplify their strength!",
    },
    {
      id: 'bark_left_hand_40',
      triggerHpPct: 40,
      speaker: 'boss',
      name: 'Left Hand of Nyxor',
      lanternTone: 'violet',
      text: 'Abyssal Erasure!',
    },
    {
      id: 'bark_left_hand_15',
      triggerHpPct: 15,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'This is our chance! We must defeat both of them!',
    },
  ],
  'Right Hand of Nyxor': [
    {
      id: 'bark_right_hand_start',
      speaker: 'boss',
      name: 'Right Hand of Nyxor',
      lanternTone: 'violet',
      text: 'You cannot protect a world already touched by Chaos.',
    },
    {
      id: 'bark_right_hand_65',
      triggerHpPct: 65,
      speaker: 'lyra',
      name: 'Sister Lyra',
      lanternTone: 'cyan',
      text: 'Their power is connected to the portal. We must defeat them together!',
    },
    {
      id: 'bark_right_hand_40',
      triggerHpPct: 40,
      speaker: 'boss',
      name: 'Right Hand of Nyxor',
      lanternTone: 'violet',
      text: 'Severance!',
    },
  ],
  Nyxor: [
    {
      id: 'bark_nyxor_start',
      speaker: 'boss',
      name: 'Nyxor',
      lanternTone: 'violet',
      text: 'Your mortal lamps burn bright for a single dawn. Behold the Abyssal Veil ascending into Light!',
    },
    {
      id: 'bark_nyxor_60',
      triggerHpPct: 60,
      speaker: 'boss',
      name: 'Nyxor',
      lanternTone: 'violet',
      text: 'Every Harbinger from Pelagos to Terravora was merely my prologue. Kneel before the Fracture!',
    },
    {
      id: 'bark_nyxor_25',
      triggerHpPct: 25,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'Its Light-Realm anchor is destabilizing! Break the Veil Sovereign and seal this surge!',
    },
  ],
  Zephyria: [
    {
      id: 'bark_zephyria_start',
      speaker: 'boss',
      name: 'Zephyria',
      lanternTone: 'cyan',
      text: 'The heavens belong to the Gale! Let the Fallen Crown bury you in lightning and foam!',
    },
    {
      id: 'bark_zephyria_60',
      triggerHpPct: 60,
      speaker: 'boss',
      name: 'Zephyria',
      lanternTone: 'violet',
      text: 'Higher! Faster! No blade forged on land can pierce a tempest!',
    },
    {
      id: 'bark_zephyria_25',
      triggerHpPct: 25,
      speaker: 'bramble',
      name: 'Bramble',
      lanternTone: 'amber',
      text: 'Her wind-core is buckling! One last surge to clear the skies of Aetheris!',
    },
  ],
  'Tide-Harbor Captain': [
    { id: 'bark_tide_start', speaker: 'boss', name: 'Tide-Harbor Captain', lanternTone: 'cyan', text: 'Drop the anchors and sweep their deck!' },
  ],
  'Stormtalon Raider': [
    { id: 'bark_talon_start', speaker: 'boss', name: 'Stormtalon Raider', lanternTone: 'violet', text: 'Reload the gale-ballistas! No survivors!' },
  ],
  'Aether-Commander': [
    { id: 'bark_aether_cmd_start', speaker: 'boss', name: 'Aether-Commander', lanternTone: 'cyan', text: 'By the brass rings of Cloudspire, you fall here!' },
    { id: 'bark_aether_cmd_50', triggerHpPct: 50, speaker: 'bramble', name: 'Bramble', lanternTone: 'amber', text: 'The astrolabe ring is destabilizing—strike now!' },
  ],
  'Gale Archon': [
    { id: 'bark_gale_archon_start', speaker: 'boss', name: 'Gale Archon', lanternTone: 'amber', text: 'Halcyon’s winds obey only the Sovereign!' },
  ],
  'Solaris Praetor': [
    { id: 'bark_solaris_start', speaker: 'boss', name: 'Solaris Praetor', lanternTone: 'amber', text: 'Kneel before the golden lance of Solaris!' },
    { id: 'bark_solaris_45', triggerHpPct: 45, speaker: 'boss', name: 'Solaris Praetor', lanternTone: 'amber', text: 'Feel the burning noon of the high sky!' },
  ],
  'Storm-Seraph': [
    { id: 'bark_seraph_start', speaker: 'boss', name: 'Storm-Seraph', lanternTone: 'violet', text: 'Every bolt answers my wings!' },
  ],
  'High Dread-Admiral Vael': [
    { id: 'bark_vael_start', speaker: 'boss', name: 'High Dread-Admiral Vael', lanternTone: 'violet', text: 'Fire every cannon across the Tempest Armada!' },
  ],
};

export function findBattleBarksForUnit(name: string): BattleBarkDef[] {
  const clean = name.trim();
  if (STORY_BATTLE_BARKS[clean]) return STORY_BATTLE_BARKS[clean];
  if (clean.startsWith('Zephyria')) return STORY_BATTLE_BARKS['Zephyria'];
  if (clean.startsWith('Aether-Commander')) return STORY_BATTLE_BARKS['Aether-Commander'];
  if (clean.startsWith('Solaris Praetor')) return STORY_BATTLE_BARKS['Solaris Praetor'];
  if (clean.startsWith('Storm-Seraph')) return STORY_BATTLE_BARKS['Storm-Seraph'];
  if (clean.startsWith('Gale Archon')) return STORY_BATTLE_BARKS['Gale Archon'];
  if (clean.startsWith('Tide-Harbor Captain')) return STORY_BATTLE_BARKS['Tide-Harbor Captain'];
  if (clean.startsWith('Stormtalon')) return STORY_BATTLE_BARKS['Stormtalon Raider'];
  if (clean.startsWith('High Dread-Admiral Vael')) return STORY_BATTLE_BARKS['High Dread-Admiral Vael'];
  if (clean.startsWith('Left Hand of Nyxor')) return STORY_BATTLE_BARKS['Left Hand of Nyxor'];
  if (clean.startsWith('Right Hand of Nyxor')) return STORY_BATTLE_BARKS['Right Hand of Nyxor'];
  if (clean.startsWith('Nyxor')) return STORY_BATTLE_BARKS['Nyxor'];
  if (clean.startsWith('Thalassa')) return STORY_BATTLE_BARKS['Thalassa'];
  if (clean.startsWith('Malakor')) return STORY_BATTLE_BARKS['Malakor, Rift-Mask Envoy'];
  if (clean.startsWith('Pyra')) return STORY_BATTLE_BARKS['Pyra, Cinder Warlord'];
  if (clean.startsWith('Valkor')) return STORY_BATTLE_BARKS['Valkor, Void-Warden'];
  if (clean.startsWith('Bramok')) return STORY_BATTLE_BARKS['Bramok, Titan of the Split Mesa'];
  if (clean.startsWith('Strait Breaker')) return STORY_BATTLE_BARKS['Strait Breaker'];
  if (clean.startsWith('Torvak') || clean.startsWith('Stone Marshal')) return STORY_BATTLE_BARKS['Torvak, Stone Marshal'];
  if (clean.startsWith('Ironvein Warden')) return STORY_BATTLE_BARKS['Ironvein Warden'];
  if (clean.startsWith('Sunforge Archon')) return STORY_BATTLE_BARKS['Sunforge Archon'];
  if (clean.startsWith('Dune-Reaver')) return STORY_BATTLE_BARKS['Dune-Reaver'];
  return [];
}

export function getHeroStoryText(line: StoryDialogueLine, heroClass: HeroClassId): string {
  if (heroClass === 'mage' && line.mageText) return line.mageText;
  return line.text;
}
