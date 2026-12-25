// Single source of truth for content that changes: credits, skills, photos.
// Update here and the Resume / Photos pages rebuild from it.
import type { ImageMetadata } from 'astro';

import headshotBlueJacket from '../assets/photos/headshot-blue-jacket.jpg';
import headshotDenim from '../assets/photos/headshot-denim-jacket.jpg';
import headshotLongHair from '../assets/photos/headshot-long-hair.jpg';
import headshotSmiling from '../assets/photos/headshot-blue-jacket-smiling.jpg';
import headshotRedShirt from '../assets/photos/headshot-red-shirt.jpg';
import headshotBrownLeather from '../assets/photos/headshot-brown-leather.jpg';
import headshotStudio from '../assets/photos/headshot-long-hair-studio.jpg';
import filmAim from '../assets/photos/film-black-and-white-aim.jpg';
import filmTable from '../assets/photos/film-black-and-white-table.jpg';
import filmScope from '../assets/photos/film-black-and-white-scope.jpg';
import filmGroup from '../assets/photos/film-black-and-white-group.jpg';
import filmPeriod from '../assets/photos/film-period-costume-scene.jpg';
import filmPoster from '../assets/photos/film-poster-now-showing.jpg';
import tvConversation from '../assets/photos/television-enamorandonos-conversation.jpg';
import tvStudio from '../assets/photos/television-enamorandonos-studio.jpg';
import tvInterview from '../assets/photos/television-enamorandonos-interview.jpg';
import tvCloseup from '../assets/photos/television-enamorandonos-closeup.jpg';
import tvSmiling from '../assets/photos/television-enamorandonos-smiling.jpg';
import tvListening from '../assets/photos/television-enamorandonos-listening.jpg';

export const site = {
  name: 'Nabil Leal',
  subtitle: 'actor - writer - improviser - creator',
  instagramHandle: '@nabilmisael',
  instagramUrl: 'https://www.instagram.com/nabilmisael',
};

export const stats = [
  { label: 'Union status', value: 'Non-union' },
  { label: 'Height', value: "6'1\"" },
  { label: 'Weight', value: '180 lbs' },
  { label: 'Eyes', value: 'Brown' },
  { label: 'Hair', value: 'Brown-blonde' },
];

export interface Credit {
  production: string;
  role: string;
  detail: string; // director, or network for television
  year: string;
}

export const shortFilms: Credit[] = [
  { production: 'Behind My Gun', role: 'Lead', detail: 'Dir. Vincent Alejandro', year: '2024' },
  { production: 'The Sin of Frank Frechette', role: 'Lead', detail: 'Dir. Edson Ortiz', year: '2023' },
  { production: 'The Deal', role: 'Lead', detail: 'Dir. Miguel Alanis', year: '2023' },
  { production: 'The Teddy Dollar Bill', role: 'Lead', detail: 'Dir. Vincent Alejandro', year: '2022' },
  { production: 'Midnight Cow Son', role: 'Lead', detail: 'Dir. Vincent Alejandro', year: '2021' },
  { production: 'Corrupt Collector', role: 'Principal', detail: 'Dir. Omar Garza', year: '2019' },
];

export const television: Credit[] = [
  { production: 'Enamorandonos', role: 'Principal', detail: 'Univision / UniMás', year: '2022–2023' },
];

export const stage: Credit[] = [
  { production: 'A Wrinkle in Time', role: 'Red Eye Man', detail: 'Dir. Dalia Bouchee', year: '2025' },
  { production: 'A Sketch of New York', role: 'Principal', detail: 'Dir. Jo Dinozzi', year: '2023' },
];

export const skills = [
  'Impressions', 'Singing', 'Drawing', 'Dancing', 'Voices', 'Crying on cue',
  'Fluent Spanish', 'Improvisation', 'Amateur piano', 'Taekwondo', 'Boxing',
];

export const accents = [
  'Italian American', 'Texan', 'Alabama', 'Russian',
  'British (Cockney, Wales)', 'Australian (General)', 'German (General)',
  'Spanish (Spain)', 'Mexican-American', 'Indian',
];

// Draft bio drawn from the resume — final wording still needs Nabil's approval.
export const bioParagraphs = [
  'Nabil Leal is an actor, writer, improviser, and creator. His screen work includes lead roles in the short films Behind My Gun, The Sin of Frank Frechette, The Deal, The Teddy Dollar Bill, and Midnight Cow Son, and principal work on Univision / UniMás television.',
  'On stage he played the Red Eye Man in A Wrinkle in Time (2025) and was a principal in A Sketch of New York (2023).',
  'Fluent in Spanish, he also brings impressions, voices, singing, dancing, improvisation, and accents from Texan and Mexican-American to British Cockney, Russian, and Australian.',
];

export type PhotoCategory = 'Headshots' | 'Film' | 'Television';

export interface Photo {
  src: ImageMetadata;
  category: PhotoCategory;
  alt: string;
  caption: string;
}

export const photos: Photo[] = [
  { src: headshotBlueJacket, category: 'Headshots', caption: 'Headshot — blue jacket',
    alt: 'Nabil Leal headshot in a blue leather jacket over a red shirt, looking at the camera' },
  { src: headshotDenim, category: 'Headshots', caption: 'Headshot — denim jacket',
    alt: 'Nabil Leal headshot in a dark denim jacket against a dark background' },
  { src: headshotLongHair, category: 'Headshots', caption: 'Headshot — long hair',
    alt: 'Nabil Leal headshot with long wavy hair and a brown leather jacket' },
  { src: headshotSmiling, category: 'Headshots', caption: 'Headshot — smiling',
    alt: 'Nabil Leal smiling headshot in a blue leather jacket over a red shirt' },
  { src: headshotRedShirt, category: 'Headshots', caption: 'Headshot — red shirt',
    alt: 'Nabil Leal headshot in a red t-shirt with arms crossed' },
  { src: headshotBrownLeather, category: 'Headshots', caption: 'Headshot — brown leather',
    alt: 'Nabil Leal portrait with long wavy hair wearing a brown leather jacket' },
  { src: headshotStudio, category: 'Headshots', caption: 'Headshot — studio portrait',
    alt: 'Nabil Leal studio portrait with long wavy hair against a dark background' },
  { src: filmAim, category: 'Film', caption: 'Film still — black and white',
    alt: 'Black-and-white film still of Nabil Leal aiming a pistol in a narrow corridor' },
  { src: filmTable, category: 'Film', caption: 'Film still — the table',
    alt: 'Black-and-white film still of a group seated around a long table under a hanging light' },
  { src: filmScope, category: 'Film', caption: 'Film still — through the scope',
    alt: 'Black-and-white film still seen through a circular scope, two figures by a fence' },
  { src: filmGroup, category: 'Film', caption: 'Film still — the group',
    alt: 'Black-and-white film still of three men seen through a circular scope view' },
  { src: filmPeriod, category: 'Film', caption: 'Film still — period costume',
    alt: 'Nabil Leal in period costume seated beside a bed in a candlelit bedroom scene' },
  { src: filmPoster, category: 'Film', caption: 'Now Showing poster',
    alt: 'Nabil Leal beside a framed Now Showing movie poster display' },
  { src: tvConversation, category: 'Television', caption: 'Enamorandonos — on set',
    alt: 'Nabil Leal talking with a fellow participant on the Enamorandonos television set' },
  { src: tvStudio, category: 'Television', caption: 'Enamorandonos — studio',
    alt: 'Nabil Leal in a light suit seated in the Enamorandonos television studio' },
  { src: tvInterview, category: 'Television', caption: 'Enamorandonos — interview',
    alt: 'Nabil Leal speaking into a microphone beside a host on Enamorandonos' },
  { src: tvCloseup, category: 'Television', caption: 'Enamorandonos — close-up',
    alt: 'Close-up of Nabil Leal beside a fellow participant on Enamorandonos' },
  { src: tvSmiling, category: 'Television', caption: 'Enamorandonos — smiling',
    alt: 'Nabil Leal smiling beside a fellow participant on the Enamorandonos set' },
  { src: tvListening, category: 'Television', caption: 'Enamorandonos — listening',
    alt: 'Nabil Leal listening beside a fellow participant on Enamorandonos' },
];

export const heroPhoto = photos[0];
export const bioPhoto = photos[1];
export const contactPhoto = photos[3];
