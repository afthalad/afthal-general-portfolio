import {
  siAppstore,
  siCredly,
  siDart,
  siDiscord,
  siElementor,
  siExpress,
  siFlutter,
  siFacebook,
  siGit,
  siGmail,
  siGooglegemini,
  siHubspot,
  siInstagram,
  siJavascript,
  siJson,
  siLaravel,
  siMake,
  siMongodb,
  siN8n,
  siNextdotjs,
  siNodedotjs,
  siOdoo,
  siPython,
  siReact,
  siSelenium,
  siSwift,
  siWhatsapp,
  siWoocommerce,
  siWordpress,
  siYoutube,
  siZapier,
} from "simple-icons";
import { extraMarks, type Mark } from "@/components/ui/brand-marks";
import { cn } from "@/lib/utils";

/** simple-icons entries carry a single path; normalise them to the Mark shape. */
function fromSimpleIcon(icon: {
  title: string;
  hex: string;
  path: string;
}): Mark {
  return { title: icon.title, hex: icon.hex, paths: [icon.path] };
}

const marks = {
  make: fromSimpleIcon(siMake),
  n8n: fromSimpleIcon(siN8n),
  zapier: fromSimpleIcon(siZapier),
  python: fromSimpleIcon(siPython),
  selenium: fromSimpleIcon(siSelenium),
  hubspot: fromSimpleIcon(siHubspot),
  odoo: fromSimpleIcon(siOdoo),
  git: fromSimpleIcon(siGit),
  json: fromSimpleIcon(siJson),
  gmail: fromSimpleIcon(siGmail),
  discord: fromSimpleIcon(siDiscord),
  facebook: fromSimpleIcon(siFacebook),
  instagram: fromSimpleIcon(siInstagram),
  whatsapp: fromSimpleIcon(siWhatsapp),
  wordpress: fromSimpleIcon(siWordpress),
  woocommerce: fromSimpleIcon(siWoocommerce),
  elementor: fromSimpleIcon(siElementor),
  swift: fromSimpleIcon(siSwift),
  flutter: fromSimpleIcon(siFlutter),
  dart: fromSimpleIcon(siDart),
  react: fromSimpleIcon(siReact),
  nextjs: fromSimpleIcon(siNextdotjs),
  javascript: fromSimpleIcon(siJavascript),
  nodejs: fromSimpleIcon(siNodedotjs),
  express: fromSimpleIcon(siExpress),
  laravel: fromSimpleIcon(siLaravel),
  mongodb: fromSimpleIcon(siMongodb),
  youtube: fromSimpleIcon(siYoutube),
  gemini: fromSimpleIcon(siGooglegemini),
  github: extraMarks.github,
  slack: extraMarks.slack,
  linkedin: extraMarks.linkedin,
  openai: extraMarks.openai,
  sora: extraMarks.sora,
  appstore: fromSimpleIcon(siAppstore),
  credly: fromSimpleIcon(siCredly),
  aws: extraMarks.aws,
  monday: extraMarks.monday,
  googleplay: extraMarks.googleplay,
  samcart: extraMarks.samcart,
} satisfies Record<string, Mark>;

export type BrandSlug = keyof typeof marks;

export function BrandIcon({
  slug,
  className,
  colored = false,
}: {
  slug: BrandSlug;
  className?: string;
  colored?: boolean;
}) {
  const mark: Mark = marks[slug];

  return (
    <svg
      role="img"
      aria-label={mark.title}
      viewBox={mark.viewBox ?? "0 0 24 24"}
      className={cn("size-5", className)}
      fill={colored ? `#${mark.hex}` : "currentColor"}
      fillRule={mark.evenOdd ? "evenodd" : undefined}
      clipRule={mark.evenOdd ? "evenodd" : undefined}
    >
      {mark.paths.map((path, i) => (
        // Multi-colour logos carry a colour per path.
        <path
          key={path}
          d={path}
          fill={colored ? mark.fills?.[i] : undefined}
        />
      ))}
    </svg>
  );
}

/**
 * Services with no published mark in either icon set get a neutral lettermark
 * rather than an approximated logo.
 */
export function LetterMark({
  letters,
  className,
}: {
  letters: string;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-6 items-center justify-center rounded-md bg-foreground text-[0.6rem] font-bold tracking-tight text-background",
        className,
      )}
    >
      {letters}
    </span>
  );
}
