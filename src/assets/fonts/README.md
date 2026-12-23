# Fonts used by the generated Open Graph image

These TTF files are read at build time by `src/app/opengraph-image.tsx` (satori needs static font files;
it cannot use variable fonts or WOFF2). The website itself loads its fonts through `next/font/google` in
`src/app/layout.tsx`.

| File                         | Family           | Source                                                        | Licence                   |
| ---------------------------- | ---------------- | ------------------------------------------------------------- | ------------------------- |
| `ArchivoBlack-Regular.ttf`   | Archivo Black    | github.com/google/fonts (ofl/archivoblack)                    | SIL Open Font License 1.1 |
| `InstrumentSans-Medium.ttf`  | Instrument Sans  | Google Fonts (static 500 instance of ofl/instrumentsans)      | SIL Open Font License 1.1 |
| `InstrumentSerif-Italic.ttf` | Instrument Serif | Google Fonts (ofl/instrumentserif)                            | SIL Open Font License 1.1 |

The OFL permits bundling and redistributing these fonts with software, provided they are not sold on their own.
Full licence text: https://openfontlicense.org
