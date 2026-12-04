import andamanScenery from './scenery/andaman.jpg';
import bombayScenery from './scenery/bombay.jpg';
import coorgScenery from './scenery/coorg.jpg';
import corbettScenery from './scenery/corbett.jpg';
import jaipurScenery from './scenery/jaipur.jpg';
import konkanScenery from './scenery/konkan.jpg';
import ladakhScenery from './scenery/ladakh.jpg';
import madrasScenery from './scenery/madras.jpg';
import malabarScenery from './scenery/malabar.jpg';
import rohtakScenery from './scenery/rohtak.jpg';
import vagatorScenery from './scenery/vagator.jpg';

export interface SceneryBackdrop {
  id: string;
  label: string;
  image: string;
  focalClass: string;
  tone: 'light' | 'dark';
  accentColor: string;
  topScrim: string;
  barTint: string;
}

export const FOOTER_SCENERY_SKETCHES: readonly SceneryBackdrop[] = [
  {
    id: 'konkan',
    label: 'Konkan Ghats',
    image: konkanScenery,
    focalClass: 'object-[50%_58%]',
    tone: 'dark',
    accentColor: '#ffde17',
    topScrim: 'rgba(18, 26, 18, 0.42)',
    barTint: 'rgba(18, 26, 18, 0.24)',
  },
  {
    id: 'bombay',
    label: 'Bombay Dreams',
    image: bombayScenery,
    focalClass: 'object-[50%_52%]',
    tone: 'light',
    accentColor: '#e05a47',
    topScrim: 'rgba(255, 252, 248, 0.34)',
    barTint: 'rgba(255, 252, 248, 0.16)',
  },
  {
    id: 'ladakh',
    label: 'Ladakh Nights',
    image: ladakhScenery,
    focalClass: 'object-[50%_46%]',
    tone: 'dark',
    accentColor: '#ffde17',
    topScrim: 'rgba(12, 18, 24, 0.36)',
    barTint: 'rgba(12, 18, 24, 0.2)',
  },
  {
    id: 'jaipur',
    label: 'Jaipur Skies',
    image: jaipurScenery,
    focalClass: 'object-[50%_52%]',
    tone: 'light',
    accentColor: '#c85a32',
    topScrim: 'rgba(255, 250, 244, 0.34)',
    barTint: 'rgba(255, 250, 244, 0.16)',
  },
  {
    id: 'vagator',
    label: 'Vagator Surf',
    image: vagatorScenery,
    focalClass: 'object-[50%_50%]',
    tone: 'light',
    accentColor: '#1f7a8c',
    topScrim: 'rgba(255, 253, 248, 0.32)',
    barTint: 'rgba(255, 253, 248, 0.16)',
  },
  {
    id: 'coorg',
    label: 'Coorg Cruiser',
    image: coorgScenery,
    focalClass: 'object-[50%_44%]',
    tone: 'light',
    accentColor: '#c94c4c',
    topScrim: 'rgba(255, 253, 246, 0.34)',
    barTint: 'rgba(255, 253, 246, 0.16)',
  },
  {
    id: 'corbett',
    label: 'Corbett Safari',
    image: corbettScenery,
    focalClass: 'object-[50%_56%]',
    tone: 'light',
    accentColor: '#3f6212',
    topScrim: 'rgba(255, 253, 248, 0.36)',
    barTint: 'rgba(255, 253, 248, 0.18)',
  },
  {
    id: 'malabar',
    label: 'Malabar Trails',
    image: malabarScenery,
    focalClass: 'object-[50%_55%]',
    tone: 'dark',
    accentColor: '#e9c46a',
    topScrim: 'rgba(16, 24, 16, 0.42)',
    barTint: 'rgba(16, 24, 16, 0.24)',
  },
  {
    id: 'madras',
    label: 'Madras Circuit',
    image: madrasScenery,
    focalClass: 'object-[50%_54%]',
    tone: 'light',
    accentColor: '#b45309',
    topScrim: 'rgba(255, 252, 244, 0.32)',
    barTint: 'rgba(255, 252, 244, 0.16)',
  },
  {
    id: 'rohtak',
    label: 'Retro Rohtak',
    image: rohtakScenery,
    focalClass: 'object-[50%_52%]',
    tone: 'dark',
    accentColor: '#ffde17',
    topScrim: 'rgba(28, 18, 14, 0.46)',
    barTint: 'rgba(28, 18, 14, 0.28)',
  },
  {
    id: 'andaman',
    label: 'Little Andaman',
    image: andamanScenery,
    focalClass: 'object-[50%_52%]',
    tone: 'dark',
    accentColor: '#7dd3fc',
    topScrim: 'rgba(12, 22, 28, 0.44)',
    barTint: 'rgba(12, 22, 28, 0.26)',
  },
];
