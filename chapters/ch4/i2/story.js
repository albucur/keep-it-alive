/* Keep It Alive · IV.2 · Splitting Water — dedicated story panels (v2.10). */
window.KIA_STORY = [
 { n: 1, id: "IV.2 P01", img: "../../../assets/art/ch04/ch04-s2-p01.webp", set: "LAB",
   alt: "Night-watch kelp bay: oxygen gauge dips in darkness while Pip waves a green lamp over pondweed and Mira shakes her head.",
   lines: [
     { w: "n", who: "NARRATOR", x: "", t: "TIDEWELL BIODOME · KELP BAY · NIGHT WATCH. STATUS: O₂ AT NIGHT: FALLING." },
     { w: "f", who: "PIP", x: "holding a green lamp", t: "Plants are green, so green light must be their favourite! And the oxygen obviously comes from the CO₂!" },
     { w: "v", who: "MIRA", x: "", t: "Two assumptions in one breath, Pip. Let’s test both on the bench." }
   ] },
 { n: 2, id: "IV.2 P02", img: "../../../assets/art/ch04/ch04-s2-p02.webp", set: "LAB",
   alt: "{P} and Mira inspect a glass chromatography jar separating green and yellow leaf pigment bands beside illuminated leaf-disk beakers.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "First, paper chromatography splits one green leaf extract into multiple pigments: chlorophyll a, chlorophyll b, xanthophylls, and carotenoids." },
     { w: "a", who: "{P}", x: "", t: "And in the leaf-disk beakers, disks under red and blue lamps float fast — while Pip’s green lamp barely moves them!" },
     { w: "v", who: "MIRA", x: "", t: "Leaves look green because chlorophyll reflects green light. It eats red and blue." }
   ] },
 { n: 3, id: "IV.2 P03", img: "../../../assets/art/ch04/ch04-s2-p03.webp", set: "LAB",
   alt: "Hologram of light hitting thylakoid membranes, splitting water molecules into rising oxygen bubbles, protons, and energized electrons.",
   lines: [
     { w: "v", who: "MIRA", x: "", t: "Inside thylakoid membranes, absorbed red and blue photons knock electrons loose and split water — photolysis." },
     { w: "a", who: "{P}", x: "", t: "So the oxygen bubbles come from ripping water apart, not from CO₂!" },
     { w: "v", who: "MIRA", x: "", t: "Exactly. Water donates the electrons and releases O₂; the energized carriers charge ATP and NADPH for the next step." }
   ] },
 { n: 4, id: "IV.2 P04", img: "../../../assets/art/ch04/ch04-s2-p04.webp", set: "HISTORY",
   alt: "1779 sunlit bench: Jan Ingenhousz watching oxygen bubbles stream from submerged green pondweed in sunlight while a shaded jar stays still.",
   lines: [
     { w: "n", who: "NARRATOR", x: "ENGLAND · SUMMER 1779", t: "Jan Ingenhousz ran hundreds of submerged-plant trials and proved only green tissues release oxygen bubbles — and only in sunlight." },
     { w: "v", who: "MIRA", x: "", t: "In darkness the bubbles stop, and plants consume oxygen just like animals." }
   ] },
 { n: 5, id: "IV.2 P05", img: "../../../assets/art/ch04/ch04-s2-p05.webp", set: "HISTORY",
   alt: "1882 prism-microscope bench: Theodor Engelmann watching oxygen-seeking bacteria cluster in the red and blue bands along a Spirogyra filament.",
   lines: [
     { w: "n", who: "NARRATOR", x: "UTRECHT · 1882", t: "Theodor Engelmann split light through a prism onto filamentous Spirogyra algae and watched oxygen-seeking bacteria swarm to the red and blue bands." },
     { w: "n", who: "NARRATOR", x: "BERKELEY · 1941", t: "Sixty years later, Ruben and Kamen used heavy ¹⁸O water tracers to prove every O₂ molecule comes from water, not CO₂." }
   ] },
 { n: 6, id: "IV.2 P06", img: "../../../assets/art/ch04/ch04-s2-p06.webp", set: "LAB",
   alt: "{P} and Mira stand ready at the chromatography jar and multi-colour leaf-disk flotation bench.",
   lines: [
     { w: "a", who: "{P}", x: "", t: "Red and blue drive the bubbles; green is the leftover colour bounced back to our eyes." },
     { w: "v", who: "MIRA", x: "", t: "Run the chromatography strip, measure Rf, and race the leaf disks across the spectrum." }
   ] }
];
if (window.KIACH) KIACH.mountStory(window.KIA_STORY);
