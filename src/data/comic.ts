import type { ImageMetadata } from 'astro';
import cover1 from '../assets/comic/cover-1.webp';
import cover2 from '../assets/comic/cover-2.webp';
import v1p2 from '../assets/comic/v1-p2.webp';
import v1p3 from '../assets/comic/v1-p3.webp';
import v1p4 from '../assets/comic/v1-p4.webp';
import v2p1 from '../assets/comic/v2-p1.webp';
import v2p2 from '../assets/comic/v2-p2.webp';
import v2p3 from '../assets/comic/v2-p3.webp';
import v2p4 from '../assets/comic/v2-p4.webp';
import sergeant from '../assets/comic/sergeant.webp';
import coat from '../assets/comic/coat.webp';
import hood from '../assets/comic/hood.webp';
import alien from '../assets/comic/alien.webp';
import firstWave from '../assets/comic/first-wave.webp';
import pod from '../assets/comic/pod.webp';
import eye from '../assets/comic/eye.webp';
import car from '../assets/comic/car.webp';
import girl from '../assets/comic/girl.webp';
import choppers from '../assets/comic/choppers.webp';
import jetPlan from '../assets/comic/jet-plan.webp';
import helmet from '../assets/comic/helmet.webp';
import missiles from '../assets/comic/missiles.webp';
import pilot from '../assets/comic/pilot.webp';
import landing from '../assets/comic/landing.webp';
import base from '../assets/comic/base.webp';
import note from '../assets/comic/note.webp';

export interface Page {
  art?: ImageMetadata;
  alt: string;
}
export interface Volume {
  id: 'one' | 'two';
  name: string;
  title: string;
  pitch: string;
  sfx: string;
  cover: ImageMetadata;
  /** Shown after the cover. A page without art is the inked inside cover. */
  pages: Page[];
}

/** Only the opening pages. The rest is what people sign up for. */
export const volumes: Volume[] = [
  {
    id: 'one',
    name: 'Volume 1',
    title: 'The day of encounter',
    pitch: 'In full color. It starts with a drive downtown and a look in the mirror.',
    sfx: 'VROM-BOM!!!',
    cover: cover1,
    pages: [
      { art: v1p2, alt: 'A night sky. “It wasn’t always like this! It was peaceful. Until… until that day!”' },
      { art: v1p3, alt: 'A woman drives through the city, sees something in her mirror, and people start to run.' },
      { art: v1p4, alt: 'A man and a crying child look up. The city comes down around them.' },
    ],
  },
  {
    id: 'two',
    name: 'Volume 2',
    title: 'Day of invasion',
    pitch: 'In black ink. Nine in the morning, and they have already landed.',
    sfx: 'SHUUUH!!!',
    cover: cover2,
    pages: [
      { alt: 'Inside cover' },
      { art: v2p1, alt: '9:00, day of invasion. A vast ship stands over the city and its pods open.' },
      { art: v2p2, alt: 'Masked soldiers march out of the ship and size up the planet.' },
      { art: v2p3, alt: 'Fighter jets close in on the ship. “You are clear to engage.”' },
      { art: v2p4, alt: 'The ship turns its gun. “Threat detected. Annihilate immediately.”' },
    ],
  },
];

export interface Character {
  id: string;
  name: string;
  line: string;
  seen: string;
  art: ImageMetadata;
  /** How the art sits in its frame */
  fit: 'stand' | 'fill';
  focus?: string;
  sfx: string;
}

// Names and lines are placeholders until the artist supplies official ones.
export const cast: Character[] = [
  { id: 'sergeant', name: 'The Sergeant', line: 'Runs towards it. Every single time.', seen: 'Volume 2', art: sergeant, fit: 'stand', sfx: 'KABOOM!!!' },
  { id: 'coat', name: 'The Red Coat', line: 'He’s on the cover. We’re not saying why.', seen: 'Volume 1 cover', art: coat, fit: 'stand', sfx: 'SHKKK!!!' },
  { id: 'them', name: 'Them', line: 'Took one look at us and picked a word. Barbaric.', seen: 'Volume 2', art: alien, fit: 'stand', sfx: 'HUMMMM' },
  { id: 'first-wave', name: 'The First Wave', line: 'Someone shouted “everyone, go.” So they went.', seen: 'Volume 1', art: firstWave, fit: 'fill', focus: '40% 12%', sfx: 'GO!! GO!!' },
  { id: 'hood', name: 'The Hood', line: 'One red eye. No comment.', seen: 'Volume 1 cover', art: hood, fit: 'stand', sfx: 'KPAM!!!' },
  { id: 'subject', name: 'Subject 112', line: 'This file is closed. You’ll have to open the book.', seen: 'Volume 2', art: pod, fit: 'fill', focus: '48% 40%', sfx: 'PSSSHH' },
];

export interface Snippet {
  art: ImageMetadata;
  alt: string;
  caption?: string;
  /** Percentages of the board, then degrees */
  x: number;
  y: number;
  w: number;
  turn: number;
  tape: 'top' | 'corner' | 'none';
  sfx: string;
}

export const snippets: Snippet[] = [
  { art: car, alt: 'A wide white car heading downtown', caption: 'she only went out for a drive', x: 2, y: 3, w: 33, turn: -4, tape: 'top', sfx: 'VROOM!!!' },
  { art: eye, alt: 'An eye widening in a rear-view mirror', caption: 'then she checked her mirror', x: 31, y: 18, w: 30, turn: 3, tape: 'corner', sfx: 'GASP' },
  { art: jetPlan, alt: 'Plan drawings of fighter jets with handwritten notes', caption: 'had four of these', x: 65, y: 2, w: 31, turn: 4, tape: 'top', sfx: 'SHUUUH!!!' },
  { art: girl, alt: 'A child crying and calling for her father', x: 59, y: 36, w: 12, turn: -6, tape: 'top', sfx: 'WAAAH' },
  { art: landing, alt: '9:00, day of invasion. The ship stands over the city', caption: '9:00. who parks like that', x: 5, y: 37, w: 31, turn: 2.5, tape: 'corner', sfx: 'THOOOM!!!' },
  { art: helmet, alt: 'A tactical helmet seen from the side', caption: 'one size fits most', x: 38, y: 42, w: 16, turn: -3, tape: 'top', sfx: 'CLONK' },
  { art: choppers, alt: 'Aircraft over the rooftops at dusk', caption: 'five minutes out', x: 74, y: 43, w: 24, turn: -3, tape: 'corner', sfx: 'DRUUU!!!' },
  { art: pilot, alt: 'A pilot: “Roger that. Weapons free!”', x: 2, y: 69, w: 34, turn: -2, tape: 'top', sfx: 'SSSHUUH!!' },
  { art: base, alt: '11:45, a classified base in the mountains', caption: 'you didn’t see this', x: 39, y: 69, w: 15, turn: 6, tape: 'corner', sfx: 'SHHH' },
  { art: note, alt: 'A torn note: “We responded with all we had. All… really? We are just getting started!”', x: 57, y: 57, w: 15, turn: -5, tape: 'none', sfx: 'RRRIP!!' },
  { art: missiles, alt: 'Three missiles on the rails', x: 65, y: 81, w: 33, turn: 2, tape: 'top', sfx: 'FWOOOSH!!!' },
];

export const hero = { art: sergeant };

export const links = {
  x: 'https://x.com/opsreckoning',
  vania: 'https://vaniacorp.com',
};
