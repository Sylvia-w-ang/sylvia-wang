import poomsaeVideo from "@/assets/poomsae-performance.mp4.asset.json";
import poomsaePoster from "@/assets/poomsae-poster.jpg.asset.json";
import taekwondoPhoto from "@/assets/taekwondo-high-kick.jpg.asset.json";
import tchoukballPhoto from "@/assets/tchoukball-match.jpg.asset.json";
import robotIllustration from "@/assets/robot-illustration.jpg.asset.json";
import robotMixedMedia from "@/assets/robot-mixed-media.jpg.asset.json";
import metaverseArtwork from "@/assets/metaverse-artwork.jpg.asset.json";
import characterIllustration from "@/assets/character-illustration.jpg.asset.json";
import basketballPhoto from "@/assets/basketball-match.jpg.asset.json";

export type Award = { title: string; description?: string };
export type AwardPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
  label: string;
  slot: "a" | "b" | "c" | "d";
};
export type CollageLayout = "tall" | "gallery";
export type AwardGroup = {
  heading?: string;
  summary?: string;
  awards: Award[];
  photos?: AwardPhoto[];
  video?: { src: string; poster: string; caption: string };
};
export type AwardCategory = {
  id: string;
  title: string;
  groups: AwardGroup[];
  collage?: CollageLayout;
};

export const awardCategories: AwardCategory[] = [
  {
    id: "academic",
    title: "Academic",
    groups: [
      {
        awards: [
          { title: "AP Scholar with Distinction" },
          {
            title: "Top Business Student",
            description: "Awarded to the highest-performing graduating business student (1/~350).",
          },
          { title: "Academic Achievement Awards", description: "Pre-calculus 12; Computer Programming 11; Science 10" },
          { title: "Gold Cord Recipient" },
        ],
      },
    ],
  },
  {
    id: "arts",
    title: "Arts",
    collage: "gallery",
    groups: [
      {
        heading: "Visual Arts",
        photos: [
          {
            src: robotIllustration.url,
            alt: "Colorful hand-drawn robots and an iBox assembly line",
            width: 1324,
            height: 1843,
            label: "Robot illustration",
            slot: "a",
          },
          {
            src: robotMixedMedia.url,
            alt: "Mixed-media collage combining a humanoid robot, machinery, and historical imagery",
            width: 960,
            height: 1227,
            label: "Mixed-media robot artwork",
            slot: "b",
          },
          {
            src: metaverseArtwork.url,
            alt: "Metaverse artwork with a virtual-reality headset, illustrated gears, and paper collage",
            width: 1434,
            height: 1920,
            label: "Metaverse artwork",
            slot: "c",
          },
          {
            src: characterIllustration.url,
            alt: "Colorful character illustration with a central yellow octopus and playful figures",
            width: 1405,
            height: 1920,
            label: "Character illustration",
            slot: "d",
          },
        ],
        awards: [
          { title: "1st Place │ Graphic Design @ 2023 Fuhsing Art Exhibition" },
          { title: "Honorable Mention │ Comic Art @ 2023 Fuhsing Art Exhibition" },
          {
            title: "3rd Place │ Graphic Design @ 2022 Taipei City Student Art Competition",
            description: "Qualified to represent Taipei Fuhsing Private School",
          },
          { title: "3rd Place │ Graphic Design @ 2022 Fuhsing Art Exhibition" },
          { title: "Honorable Mention │ Comic Art @ 2022 Fuhsing Art Exhibition" },
        ],
      },
      {
        heading: "Performing Arts",
        awards: [
          { title: "2nd Place │ Piano Age 15 @ 2024 Canadian Music Festival" },
          { title: "2nd Place │ Piano Level 10 Contemporary Class @ 2023 Richmond Music Festival" },
        ],
      },
    ],
  },
  {
    id: "athletics",
    title: "Athletics",
    collage: "tall",
    groups: [
      {
        heading: "Taekwondo (High-Performance Poomsae)",
        video: { src: poomsaeVideo.url, poster: poomsaePoster.url, caption: "" },
        photos: [
          {
            src: taekwondoPhoto.url,
            alt: "Sylvia Wang performing a high kick in Taekwondo competition",
            width: 756,
            height: 1439,
            label: "Taekwondo photo",
            slot: "a",
          },
        ],
        summary: "National Bronze Medalist; 5× Provincial Champion; 2× Provincial Team; 9× Provincial Medalist",
        awards: [
          { title: "3rd Place │ U30 Team @ 2026 Canadian National Championships" },
          { title: "1st Place │ U30 Pair @ 2026 BC Team Trials" },
          { title: "2nd Place │ U30 Individual @ 2026 BC Team Trials" },
          { title: "1st Place │ Junior Individual @ 2025 BC Championships" },
          { title: "1st Place │ Junior Pair @ 2025 BC Championships" },
          { title: "1st Place │ Junior Individual @ 2025 BC Team Trials" },
          { title: "5th Place │ Junior Individual @ 2025 Canadian National Championships" },
          { title: "1st Place │ Junior Pair @ 2024 BC Korean Consul Cup" },
          { title: "3rd Place │ Junior Individual @ 2024 BC Korean Consul Cup" },
          { title: "5th Place │ Junior Pair @ 2024 Canadian National Championships" },
          { title: "Top 8 Finalist │ Junior Individual @ 2024 Canadian National Championships" },
          { title: "3rd Place │ Junior Individual @ 2024 BC Open" },
          { title: "3rd Place │ Junior Pair @ 2024 BC Open" },
          { title: "Top 8 Finalist │ Junior Pair @ 2024 Canada Open" },
          { title: "4th Place │ Junior Individual @ 2023 BC Masters Cup" },
        ],
      },
      {
        heading: "Tchoukball",
        photos: [
          {
            src: tchoukballPhoto.url,
            alt: "Sylvia Wang jumping to throw during a Tchoukball match",
            width: 464,
            height: 960,
            label: "Tchoukball photo",
            slot: "b",
          },
        ],
        awards: [
          { title: "10× 1st Place & 3× MVP @ Taipei City Championships" },
          { title: "1× 5th Place & 3× Qualifier @ Taiwan National Championships" },
        ],
      },
      {
        heading: "Speed Stacking",
        awards: [
          { title: "2nd Place │ 3-3-3 Individual @ Asian Open Sport Stacking Championships" },
          { title: "2nd Place │ 3-6-3 Individual @ Asian Open Sport Stacking Championships" },
          { title: "2nd Place │ Cycle Individual @ Asian Open Sport Stacking Championships" },
          { title: "2nd Place │ All-Around Individual @ Asian Open Sport Stacking Championships" },
          { title: "5th Place │ 3-3-3 Individual @ Taiwan National Sport Stacking Championships" },
          { title: "3rd Place │ 3-6-3 Individual @ Taiwan National Sport Stacking Championships" },
          { title: "6th Place │ Cycle Individual @ Taiwan National Sport Stacking Championships" },
          { title: "5th Place │ All-Around Individual @ Taiwan National Sport Stacking Championships" },
        ],
      },

      {
        heading: "Basketball",
        photos: [
          {
            src: basketballPhoto.url,
            alt: "Basketball game with players in red and white jerseys on an indoor court",
            width: 829,
            height: 1108,
            label: "Basketball photo",
            slot: "c",
          },
        ],
        awards: [
          {
            title: "Senior Girls “Heart of a Lion” Award (Burnaby Mountain Secondary School)",
            description:
              "Selected by the coach to recognize an athlete’s special contribution to the team through leadership, sportsmanship, dedication, and hard work.",
          },
        ],
      },
    ],
  },
  {
    id: "competitions",
    title: "Case / Design / Entrepreneurship Competitions",
    groups: [
      {
        awards: [
          {
            title: "Top 8 Finalist │ 2026 UTEK (University of Toronto Engineering Kompetitions) Junior Design Division",
          },
          { title: "1st Place │ 2026 WCA Dental Entrepreneurship Competition" },
          { title: "Acer Medical Corporate Special Award │ 2026 WCA Dental Entrepreneurship Competition" },
          { title: "Honorable Mention │ 2026 APEX Business Case Competition" },
          { title: "3rd Place │ 2026 YELL Venture Challenge" },
        ],
      },
    ],
  },
  {
    id: "stem",
    title: "STEM",
    groups: [
      {
        awards: [
          { title: "Aspirations in Computing Canadian High School Award" },
          { title: "Top 1% Scorer @ Bebras International Challenge on Informatics and Computational Thinking" },
          { title: "Distinction @ 2025 Fermat Contest" },
          { title: "3rd Place in School @ 2024 AMC 12 (American Mathematics Competitions)" },
          { title: "Honors @ 2024 COMC (Canadian Open Mathematics Challenge)" },
        ],
      },
    ],
  },
  {
    id: "scholarships",
    title: "Scholarships",
    groups: [
      {
        awards: [
          { title: "$20,000 CAD McGill University Excellence Entrance Scholarship" },
          {
            title: "$5,000 CAD University of Toronto Engineering Dean’s Merit Award",
          },

          {
            title: "$3,000 CAD McGill University Entrance Scholarship",
          },
          {
            title: "$1,250 CAD BC Achievement Scholarship",
          },
          {
            title: "$1,000 CAD Burnaby Teachers' Association Scholarship",
          },
        ],
      },
    ],
  },
];
