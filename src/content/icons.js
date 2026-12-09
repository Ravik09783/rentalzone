import { LuFlower2 } from "react-icons/lu";
import { TbDrone } from "react-icons/tb";
import {
  FiAward,
  FiBattery,
  FiCalendar,
  FiCamera,
  FiCheck,
  FiCheckCircle,
  FiClock,
  FiCpu,
  FiDollarSign,
  FiFilm,
  FiGift,
  FiGlobe,
  FiHardDrive,
  FiHeadphones,
  FiHeart,
  FiImage,
  FiLayers,
  FiLock,
  FiMail,
  FiMapPin,
  FiMic,
  FiMonitor,
  FiMusic,
  FiPackage,
  FiPhone,
  FiPrinter,
  FiRadio,
  FiSettings,
  FiShield,
  FiSmile,
  FiSpeaker,
  FiStar,
  FiSun,
  FiTool,
  FiTruck,
  FiTv,
  FiUsers,
  FiVideo,
  FiWifi,
  FiZap,
} from "react-icons/fi";
import { TfiVideoCamera } from "react-icons/tfi";

// Outline icons that the original pages drew as inline SVG.
function outline(d) {
  function OutlineIcon({ className }) {
    return (
      <svg className={className} width="1em" height="1em" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={d} />
      </svg>
    );
  }
  return OutlineIcon;
}

const BoltIcon = outline("M13 10V3L4 14h7v7l9-11h-7z");
const LockIcon = outline(
  "M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
);
const ShieldCheckIcon = outline(
  "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
);
const CalendarIcon = outline(
  "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
);

// name -> component. Labels for the admin picker are in icon-options.js.
const ICONS = {
  check: FiCheck,
  "check-circle": FiCheckCircle,
  clock: FiClock,
  dollar: FiDollarSign,
  shield: FiShield,
  truck: FiTruck,
  headphones: FiHeadphones,
  monitor: FiMonitor,
  tv: FiTv,
  mic: FiMic,
  speaker: FiSpeaker,
  "hard-drive": FiHardDrive,
  video: FiVideo,
  "video-camera": TfiVideoCamera,
  camera: FiCamera,
  film: FiFilm,
  wifi: FiWifi,
  radio: FiRadio,
  music: FiMusic,
  zap: FiZap,
  sun: FiSun,
  battery: FiBattery,
  cpu: FiCpu,
  printer: FiPrinter,
  tool: FiTool,
  settings: FiSettings,
  package: FiPackage,
  layers: FiLayers,
  star: FiStar,
  award: FiAward,
  heart: FiHeart,
  smile: FiSmile,
  users: FiUsers,
  gift: FiGift,
  phone: FiPhone,
  mail: FiMail,
  "map-pin": FiMapPin,
  calendar: FiCalendar,
  image: FiImage,
  globe: FiGlobe,
  lock: FiLock,
  "outline-bolt": BoltIcon,
  "outline-lock": LockIcon,
  "outline-shield-check": ShieldCheckIcon,
  "outline-calendar": CalendarIcon,
  flower: LuFlower2,
  drone: TbDrone,
};

export function Icon({ name, className }) {
  const Component = ICONS[name];
  if (!Component) return null;
  return <Component className={className} />;
}
