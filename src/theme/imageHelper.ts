import { ImageSourcePropType } from 'react-native';
import { LocalImages } from '../assets/images';

const WEB_IMAGE_PATH_MAP: Record<string, ImageSourcePropType> = {
  '/images/vietnam-hero.png': LocalImages.vietnamHero,
  '/images/logo-full.png': LocalImages.logoFull,
  '/images/app-icon-dark.png': LocalImages.appIconDark,
  '/images/mascot-hero.png': LocalImages.mascotHero,
  '/images/mascot-map.png': LocalImages.mascotMap,
  '/images/mascot-safari.png': LocalImages.mascotSafari,
  '/images/mascot-route.png': LocalImages.mascotRoute,
  '/images/mascot-camera.png': LocalImages.mascotCamera,
  '/images/mascot-laptop-happy.png': LocalImages.mascotLaptopHappy,
  '/images/mascot-working.png': LocalImages.mascotWorking,
  '/images/mascot-thinking.png': LocalImages.mascotThinking,
  '/images/mascot-suitcase.png': LocalImages.mascotSuitcase,
  '/images/mascot-traveling.png': LocalImages.mascotTraveling,
  '/images/mascot-waving.png': LocalImages.mascotWaving,
  '/images/mascot-celebrate.png': LocalImages.mascotCelebrate,
  '/images/mascot-idea.png': LocalImages.mascotIdea,
  '/images/mascot-announce.png': LocalImages.mascotAnnounce,
  '/images/mascot-pin.png': LocalImages.mascotPin,
  '/images/mascot-reading.png': LocalImages.mascotReading,
  '/images/mascot-local-guide.png': LocalImages.mascotLocalGuide,
  '/images/mascot-hiking.png': LocalImages.mascotHiking,
  '/images/mascot-nonla.png': LocalImages.mascotNonla,
  '/images/mascot-running.png': LocalImages.mascotRunning,
  '/images/mascot-speaker.png': LocalImages.mascotSpeaker,
  '/images/mascot-tour.png': LocalImages.mascotTour,
  '/images/beach.jpg': LocalImages.beach,
  '/images/bridge.jpg': LocalImages.bridge,
  '/images/bay.jpg': LocalImages.bay,
  '/images/food.jpg': LocalImages.food,
  '/images/room.jpg': LocalImages.room,
  '/images/room2.jpg': LocalImages.room2,
  '/images/resort.jpg': LocalImages.resort,
  '/images/town.png': LocalImages.town,
  '/images/dalat-cabin.jpg': LocalImages.dalatCabin,
};

export const resolveImageSource = (img: unknown): ImageSourcePropType => {
  if (!img) {
    return LocalImages.vietnamHero;
  }
  if (typeof img === 'number') {
    return img;
  }
  if (typeof img === 'object' && img !== null && 'uri' in img) {
    const uriVal = (img as { uri?: unknown }).uri;
    if (typeof uriVal === 'string' && WEB_IMAGE_PATH_MAP[uriVal]) {
      return WEB_IMAGE_PATH_MAP[uriVal];
    }
    return img as ImageSourcePropType;
  }
  if (typeof img === 'string') {
    if (WEB_IMAGE_PATH_MAP[img]) {
      return WEB_IMAGE_PATH_MAP[img];
    }
    if (img.startsWith('http://') || img.startsWith('https://')) {
      return { uri: img };
    }
    const lower = img.toLowerCase();
    if (lower.includes('mascot-waving')) return LocalImages.mascotWaving;
    if (lower.includes('mascot-celebrate')) return LocalImages.mascotCelebrate;
    if (lower.includes('mascot-idea')) return LocalImages.mascotIdea;
    if (lower.includes('mascot-announce')) return LocalImages.mascotAnnounce;
    if (lower.includes('mascot-pin')) return LocalImages.mascotPin;
    if (lower.includes('mascot-reading')) return LocalImages.mascotReading;
    if (lower.includes('mascot-local-guide')) return LocalImages.mascotLocalGuide;
    if (lower.includes('mascot-hiking')) return LocalImages.mascotHiking;
    if (lower.includes('mascot-working')) return LocalImages.mascotWorking;
    if (lower.includes('mascot-laptop')) return LocalImages.mascotLaptopHappy;
    if (lower.includes('mascot-thinking')) return LocalImages.mascotThinking;
    if (lower.includes('mascot-traveling')) return LocalImages.mascotTraveling;
    if (lower.includes('mascot-suitcase')) return LocalImages.mascotSuitcase;
    if (lower.includes('mascot-camera')) return LocalImages.mascotCamera;
    if (lower.includes('mascot-route')) return LocalImages.mascotRoute;
    if (lower.includes('mascot-safari')) return LocalImages.mascotSafari;
    if (lower.includes('mascot-map')) return LocalImages.mascotMap;
    if (lower.includes('mascot-hero')) return LocalImages.mascotHero;
    if (lower.includes('vietnam') || lower.includes('hero')) return LocalImages.vietnamHero;
    if (lower.includes('bridge') || lower.includes('danang') || lower.includes('bana')) return LocalImages.bridge;
    if (lower.includes('town') || lower.includes('hoian')) return LocalImages.town;
    if (lower.includes('dalat') || lower.includes('cabin')) return LocalImages.dalatCabin;
    if (lower.includes('beach') || lower.includes('biển')) return LocalImages.beach;
    if (lower.includes('bay') || lower.includes('vịnh') || lower.includes('ninhbinh')) return LocalImages.bay;
    if (lower.includes('food') || lower.includes('ăn')) return LocalImages.food;
    if (lower.includes('room2')) return LocalImages.room2;
    if (lower.includes('room')) return LocalImages.room;
    if (lower.includes('resort')) return LocalImages.resort;
    return { uri: img };
  }
  return LocalImages.vietnamHero;
};
