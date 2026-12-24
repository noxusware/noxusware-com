/** The words on the web page that the cards build. */
export type SiteCopy = { title: string; text: string; button: string; rtl: boolean };

export const SITE_W = 1400;
export const SITE_H = 1120;

const GREEN = "#1e6b52";
const INK = "#1d1d1f";

const photo = (name: string) =>
  new Promise<HTMLImageElement | null>((done) => {
    const img = new Image();
    img.onload = () => done(img);
    img.onerror = () => done(null);
    img.src = `/leedza/photos/${name}.webp`;
  });

/** Breaks text into lines that fit. Chinese and Japanese have no spaces, so they break between characters. */
function lines(pen: CanvasRenderingContext2D, text: string, width: number) {
  const parts = text.match(/[\u3000-\u9fff\uff00-\uffef]|[^\s\u3000-\u9fff\uff00-\uffef]+\s*/g) ?? [text];
  const out = [""];
  for (const part of parts) {
    const next = out[out.length - 1] + part;
    // A full stop or comma never starts a line.
    if (out[out.length - 1] && !/^[。、，！？]/.test(part) && pen.measureText(next.trimEnd()).width > width) out.push(part);
    else out[out.length - 1] = next;
  }
  return out.map((line) => line.trimEnd());
}

/** Paints a finished shop page into `board`. The cards show it in pieces. */
export async function paintSite(board: HTMLCanvasElement, copy: SiteCopy) {
  const [bag, ...rest] = await Promise.all([...["bag-cut", "tile-shop", "tile-post", "tile-close"].map(photo), document.fonts.ready]);
  const small = rest.slice(0, 3) as (HTMLImageElement | null)[];
  const cut = bag as HTMLImageElement | null;
  const pen = board.getContext("2d");
  if (!pen) return;
  const family = getComputedStyle(document.body).fontFamily;
  const { rtl } = copy;
  /** Left edge of a box that is `w` wide and starts `x` from the reading side. */
  const left = (x: number, w: number) => (rtl ? SITE_W - x - w : x);
  const box = (x: number, y: number, w: number, h: number, r: number, colour: string) => {
    pen.fillStyle = colour;
    pen.beginPath();
    pen.roundRect(left(x, w), y, w, h, r);
    pen.fill();
  };

  pen.setTransform(board.width / SITE_W, 0, 0, board.height / SITE_H, 0, 0);
  pen.direction = rtl ? "rtl" : "ltr";
  pen.textAlign = rtl ? "right" : "left";
  pen.textBaseline = "alphabetic";
  pen.fillStyle = "#ffffff";
  pen.fillRect(0, 0, SITE_W, SITE_H);

  // The browser's own bar.
  pen.fillStyle = "#e9e9ec";
  pen.fillRect(0, 0, SITE_W, 72);
  ["#ff5f57", "#febc2e", "#28c840"].forEach((colour, i) => box(34 + i * 34, 26, 20, 20, 10, colour));
  box(420, 16, 560, 40, 20, "#ffffff");
  pen.fillStyle = "#5a5f63";
  pen.font = `500 22px ${family}`;
  pen.textAlign = "center";
  pen.direction = "ltr";
  pen.fillText("your-shop.example", SITE_W / 2, 43);
  pen.direction = rtl ? "rtl" : "ltr";
  pen.textAlign = rtl ? "right" : "left";

  // The page's menu.
  box(60, 104, 40, 40, 20, INK);
  box(114, 116, 130, 16, 8, INK);
  [0, 1, 2].forEach((i) => box(970 + i * 130, 117, 100, 14, 7, "#c9cbd0"));

  // The opening picture, with the words beside it.
  box(40, 176, 1320, 540, 36, GREEN);
  const at = rtl ? SITE_W - 100 : 100;
  let size = 92;
  let title: string[] = [];
  do {
    size -= 4;
    pen.font = `600 ${size}px ${family}`;
    title = lines(pen, copy.title, 640);
  } while (size > 48 && (title.length > 3 || title.some((line) => pen.measureText(line).width > 640)));
  pen.font = `500 28px ${family}`;
  const text = lines(pen, copy.text, 600);
  let y = 446 - (title.length * size * 1.12 + text.length * 40 + 124) / 2;
  pen.fillStyle = "#ffffff";
  pen.font = `600 ${size}px ${family}`;
  for (const line of title) pen.fillText(line, at, (y += size * 1.12) - size * 0.18);
  y += 14;
  pen.font = `500 28px ${family}`;
  pen.fillStyle = "rgba(255, 255, 255, 0.85)";
  for (const line of text) pen.fillText(line, at, (y += 40));
  y += 40;
  pen.font = `600 28px ${family}`;
  const wide = pen.measureText(copy.button).width + 80;
  box(100, y, wide, 70, 35, "#d6f06a");
  pen.fillStyle = INK;
  pen.textAlign = "center";
  pen.fillText(copy.button, left(100, wide) + wide / 2, y + 45);

  if (cut) {
    const h = 500;
    const w = (cut.width / cut.height) * h;
    const x = left(870, w);
    pen.save();
    pen.filter = "blur(16px)";
    pen.fillStyle = "rgba(0, 0, 0, 0.45)";
    pen.beginPath();
    pen.ellipse(x + w / 2, 688, w * 0.42, 14, 0, 0, Math.PI * 2);
    pen.fill();
    pen.restore();
    pen.drawImage(cut, x, 194, w, h);
  }

  // Three more pictures of the same bag.
  small.forEach((img, i) => {
    const x = left(40 + i * 448, 424);
    pen.save();
    pen.beginPath();
    pen.roundRect(x, 744, 424, 330, 28);
    pen.clip();
    pen.fillStyle = "#e9e9ec";
    pen.fillRect(x, 744, 424, 330);
    if (img) pen.drawImage(img, x, 744, 424, 330);
    pen.restore();
  });
}
