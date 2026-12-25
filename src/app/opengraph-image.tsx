import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// The link-preview picture, in the site's own look: sage paper, forest ink,
// Newsreader headline, a marigold pen mark and four of the career drawings.
// Fonts are fixed-weight TTF copies of the site's fonts (the image renderer
// can't read woff2); drawings are small JPEG copies (it can't read webp).
export const alt = "CareerTalks: find the work that fits you, then get ready for it";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const assets = join(process.cwd(), "src/app/og-assets");
const drawings = ["product-management", "ux-design", "biotech-pharma", "architecture-planning"];

export default async function Image() {
  const [newsreader, hanken, hankenBold, caveat, ...pictures] = await Promise.all([
    readFile(join(assets, "og-newsreader-500.ttf")),
    readFile(join(assets, "og-hanken-400.ttf")),
    readFile(join(assets, "og-hanken-600.ttf")),
    readFile(join(assets, "og-caveat-500.ttf")),
    ...drawings.map((d) => readFile(join(assets, `${d}.jpg`))),
  ]);
  const src = (b: Buffer) => `data:image/jpeg;base64,${b.toString("base64")}`;

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#E8ECE4",
          padding: "56px 64px",
          fontFamily: "Hanken",
          color: "#1B2B28",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", width: 600 }}>
          <div style={{ fontFamily: "Newsreader", fontSize: 34, color: "#15352F" }}>CareerTalks</div>

          <div
            style={{
              marginTop: 40,
              display: "flex",
              flexDirection: "column",
              fontFamily: "Newsreader",
              fontSize: 66,
              lineHeight: 1.08,
              color: "#15352F",
              letterSpacing: -1,
            }}
          >
            <span>Find the work that</span>
            <span style={{ position: "relative", display: "flex" }}>
              fits you, then get
              <svg
                width="212"
                height="18"
                viewBox="0 0 212 18"
                style={{ position: "absolute", left: 0, top: 66 }}
              >
                <path
                  d="M3 11 C 46 5, 100 4, 155 7 S 202 10, 209 8"
                  stroke="#E3A53B"
                  strokeWidth="5"
                  fill="none"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>ready for it.</span>
          </div>

          <div style={{ marginTop: 28, fontSize: 25, lineHeight: 1.45, color: "#55655F", maxWidth: 560 }}>
            Plain-spoken guides to 25 careers: what the work is like, what it pays, and how people get in.
          </div>

          <div style={{ marginTop: "auto", display: "flex", alignItems: "center", gap: 18 }}>
            <span style={{ fontFamily: "HankenBold", fontSize: 22, color: "#1F4A42" }}>careertalks.space</span>
            <span style={{ fontFamily: "Caveat", fontSize: 30, color: "#1F4A42" }}>free to read, no sign-up</span>
          </div>
        </div>

        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            flexWrap: "wrap",
            width: 460,
            gap: 16,
            alignContent: "center",
          }}
        >
          {pictures.map((p, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={drawings[i]}
              src={src(p)}
              width={222}
              height={167}
              style={{ borderRadius: 10, border: "2px solid #DCE5DF", objectFit: "cover" }}
              alt=""
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Newsreader", data: newsreader, weight: 500, style: "normal" },
        { name: "Hanken", data: hanken, weight: 400, style: "normal" },
        { name: "HankenBold", data: hankenBold, weight: 600, style: "normal" },
        { name: "Caveat", data: caveat, weight: 500, style: "normal" },
      ],
    }
  );
}
