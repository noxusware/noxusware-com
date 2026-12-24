import type { Lang } from "@/lib/i18n";

type FilmText = { title: string; sound: string };

/** Text around the two-minute film. Its captions are in public/leedza/video/<lang>.vtt. */
const film: Record<Lang, FilmText> = {
  en: { title: "See Leedza at work", sound: "Turn on sound" },
  hi: { title: "Leedza को काम करते देखें", sound: "आवाज़ चालू करें" },
  mr: { title: "Leedza कसं काम करतं ते पाहा", sound: "आवाज सुरू करा" },
  gu: { title: "Leedza ને કામ કરતાં જુઓ", sound: "અવાજ ચાલુ કરો" },
  zh: { title: "看看 Leedza 如何工作", sound: "打开声音" },
  ja: { title: "Leedza の動きを見る", sound: "音声をオンにする" },
  ar: { title: "شاهد Leedza أثناء العمل", sound: "شغّل الصوت" },
  es: { title: "Mira cómo trabaja Leedza", sound: "Activar el sonido" },
  fr: { title: "Voyez Leedza à l’œuvre", sound: "Activer le son" },
};

export const getFilmText = (lang: Lang) => film[lang];
