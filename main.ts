import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry = `FORMULA: Studio e-commerce photo, [PRODUCT+material+color+finish], centered, 80% of frame, seamless [BACKDROP: matte white] sweep, [SURFACE: matching matte], soft contact shadow. Camera: [ANGLE: 45° three-quarter hero], [LENS: 85mm, f/8], eye-level, tack-sharp, true color. Lighting: large softbox key 45° left-above, bounce fill right 1:3, rim light behind-right, no harsh reflections. Style: clean premium catalogue, photorealistic, 4:5, 3000px. Negative: no hands, props, text, watermark, distortion, duplicates. Keep rest verbatim.
EXAMPLE: Matte sage glazed stoneware mug, centered 80%, seamless matte-white sweep, soft shadow, 45° hero, 85mm f/8, softbox key left-above, 1:3 fill right, rim behind-right, premium catalogue, photorealistic 4:5; no hands/text.`;

console.log(entry);
for (const path of ["/output/entry.txt", "./entry.txt"]) {
  try {
    mkdirSync(dirname(path), { recursive: true });
    writeFileSync(path, entry + "\n", "utf8");
  } catch {
    // Local runs may not permit /output; ./entry.txt is the fallback copy.
  }
}
