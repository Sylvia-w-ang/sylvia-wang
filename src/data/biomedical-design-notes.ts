import type { NoteBlock, NoteSection } from "@/data/notes";
import referenceBand from "@/assets/biomedical-design-1.png.asset.json";
import supportBand from "@/assets/biomedical-design-2.png.asset.json";
import adjustableBand from "@/assets/biomedical-design-3.png.asset.json";
import shimmer from "@/assets/biomedical-design-4.png.asset.json";
import masimoDiagram from "@/assets/biomedical-design-5.png.asset.json";
import masimoPhoto from "@/assets/biomedical-design-6.png.asset.json";
import placementSketch from "@/assets/biomedical-design-7.png.asset.json";
import conceptSketch from "@/assets/biomedical-design-8.png.asset.json";
import dimensionDiagram from "@/assets/biomedical-design-9.png.asset.json";
import prototypeTop from "@/assets/biomedical-design-10.png.asset.json";
import prototypePerspective from "@/assets/biomedical-design-11.png.asset.json";

function image(asset: { url: string }, alt: string, width: number, height: number): NoteBlock {
  return { type: "image", src: asset.url, alt, width, height };
}

export const biomedicalDesignNotes: NoteSection[] = [
  {
    id: "prototype-brief",
    title: "Wrist band & finger clip prototype",
    blocks: [
      { type: "paragraph", text: "November 29, 2026 · Prototype development" },
      { type: "paragraph", text: "Design criteria: a 14–20 cm wrist band and a 5–7 cm finger clip." },
      { type: "bullets", items: ["Model the band and clip in Tinkercad.", "Identify electrode and IMU positions.", "Determine how the design adjusts for different sizes."] },
    ],
  },
  {
    id: "imu-placement",
    title: "IMU research & placement",
    blocks: [
      { type: "paragraph", text: "An Inertial Measurement Unit (IMU) detects movement of the device or user. In this wearable, it can track movement and help identify when motion may affect the accuracy of other sensors, such as ECG or PPG. An IMU is usually a small electronic chip attached to a circuit board." },
      { type: "bullets", items: ["Space: allow enough room for the chip and circuit board.", "Motion detection: capture movements that may affect sensor accuracy.", "User comfort: avoid interfering with daily activities."] },
      { type: "paragraph", text: "The proposed placement is in the wrist band rather than the finger clip, balancing available space, motion detection, and comfort." },
    ],
  },
  {
    id: "wearable-references",
    title: "Wearable references",
    blocks: [
      { type: "paragraph", text: "Wrist-worn devices and adjustable straps provided references for form, sizing, and fastening." },
      image(referenceBand, "Wrist-worn device sizing reference", 1590, 873),
      image(supportBand, "Wrist support strap and fastening reference", 2048, 2048),
      image(adjustableBand, "Adjustable fabric wrist band reference", 2000, 2000),
      { type: "paragraph", text: "Shimmer3 GSR+ Unit — a hybrid wrist-to-finger research module. The device is worn on the wrist with thin wires connecting to small straps on two fingers. It measures sweat gland activity for stress tracking, heart rate through light sensors, and body movement." },
      image(shimmer, "Shimmer wrist-to-finger sensing arrangement", 422, 250),
      { type: "paragraph", text: "Masimo MightySat Rx — a clinical-grade finger clip pulse oximeter. It clips directly onto the fingertip and measures blood oxygen levels, heart rate, and blood flow strength." },
      image(masimoDiagram, "Finger clip pulse oximeter features and contact arrangement", 972, 610),
      image(masimoPhoto, "Finger clip pulse oximeter worn on the fingertip", 600, 525),
    ],
  },
  {
    id: "preliminary-designs",
    title: "Sketches & preliminary designs",
    blocks: [
      image(placementSketch, "Hand sketch showing the wrist IMU and finger sensor positions", 537, 942),
      image(conceptSketch, "Preliminary wrist band and finger clip concept sketches", 1249, 1219),
      image(dimensionDiagram, "Annotated wrist band and finger clip dimensions and electrode positions", 1320, 1045),
    ],
  },
  {
    id: "dimensions-fit",
    title: "Dimensions & adjustable fit",
    blocks: [
      { type: "table", headers: ["Component", "Dimension (mm)", "Design justification"], rows: [
        ["Wrist band", "Width: 24", "Spreads pressure for comfort and leaves room for the electrode and IMU."],
        ["Wrist band", "Length: 231", "Extra length lets the tail overlap, so one strap fits a range of wrist sizes."],
        ["Wrist band", "Thickness: 2.5", "Comfortable but stiff enough to hold the snap bump."],
        ["Finger clip", "Width: 20", "Matches an adult finger and fits the electrode."],
        ["Finger clip", "Length: 50, 60, 70", "Keeps the electrode centred across different finger sizes."],
        ["Finger clip", "Thickness: 2.5", "Rigid enough to hold even electrode pressure while staying light and low-profile."],
      ] },
      { type: "bullets", items: ["Wrist band: a snap bump and 13 holes accommodate different wrist sizes.", "Finger clip: three sizes — 50 mm, 60 mm, and 70 mm — accommodate different finger sizes."] },
      image(prototypeTop, "Tinkercad top view of the adjustable wrist band and three finger clip sizes", 732, 733),
      image(prototypePerspective, "Tinkercad perspective view of the wrist band and finger clip prototypes", 1170, 757),
    ],
  },
  {
    id: "design-criteria-comparison",
    title: "Wrist band vs. finger clip",
    blocks: [
      { type: "paragraph", text: "November 1, 2026 · Performance against design criteria" },
      { type: "table", headers: ["Criterion", "Wrist band", "Finger clip"], rows: [
        ["Signal — reliability of GSR and ECG acquisition", "Moderate. Accessible skin contact for GSR; ECG is possible with appropriate electrode placement. Signal quality varies with skin contact and sensor positioning.", "High for GSR; limited for ECG. Fingers have high sweat gland density, making them favorable for GSR. ECG requires an additional electrode contact."],
        ["Comfort — daily activities and sleep", "High. Generally comfortable for continuous wear, although tight bands can feel restrictive during sleep, sweaty workouts, or typing.", "Moderate to low. Pressure maintains skin contact, but the clip may interfere with typing, gripping, and hand movements."],
        ["Motion — movement affecting measurement accuracy", "High. Frequent wrist movements, gripping, and arm-swinging affect measurements.", "Moderate to high. Finger movement and gripping can affect electrode contact."],
      ] },
    ],
  },
  {
    id: "ecg-gsr-literature",
    title: "ECG & GSR literature review",
    blocks: [
      { type: "paragraph", text: "October 17, 2026 · Paper: Emotion recognition employing ECG and GSR signals as markers of ANS" },
      { type: "table", headers: ["Research area", "Findings recorded"], rows: [
        ["Emotions & labeling", "Happy, sad, and neutral emotional states."],
        ["Electrode placement", "ECG / GSR placement was not specified."],
        ["Sampling", "ECG: 250 Hz. GSR: 80 kHz, as recorded in the source notes."],
        ["Time-domain features", "Mean, median, mode, variance, kurtosis, and skewness."],
        ["Frequency-domain features", "Welch’s Power Spectral Density (PSD) in the 0–20 Hz range."],
        ["Machine learning", "Support Vector Machine (SVM), Naïve Bayes, and K-Nearest Neighbor (KNN)."],
        ["Performance", "For opposite-valence emotions (happy and sad), GSR alone achieved greater than 99.44% accuracy. For emotionally active states (happy or sad) relative to neutral, combining ECG and GSR was more effective."],
      ] },
      { type: "paragraph", text: "Design takeaway: combining ECG and GSR sensors provides a more comprehensive data foundation for emotion recognition." },
    ],
  },
];