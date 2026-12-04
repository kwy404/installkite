# installkite site: the airmail post office

The site is a post office for websites. Your site goes out as an airmail
letter, Skye the kite carries it to the home screen, and every file that
`installkite init` writes is a postage stamp on the envelope. The service
worker is poste restante: the counter that holds your pages until you come
back, even when the telegraph wire is cut.

## Type

- Display: **Bodoni Moda** (engraved stamp lettering, high contrast, optical sizes).
- Text: **Schibsted Grotesk** (a sturdy newspaper grotesk for forms and labels).
- Mono: **Courier Prime** (the telegram typewriter: commands, file names, sizes).
- Japanese falls back to the system Mincho and Gothic faces.

## Palette

| Token | Light (day counter) | Dark (night mail sorting office) |
| --- | --- | --- |
| paper | onionskin airmail #edf1f6 | sorting room #0e1522 |
| card | letter sheet #fbfcfe | desk #16202f |
| ink | postal navy #18213a | lamp lit paper #e8edf5 |
| red | airmail red #c62a3f | #ff7183 |
| blue | airmail blue #2350a8 | #8fb0ff |
| green | stamp green #2c7a56 | banker's lamp #3f9a72 |
| gold | horn gold #e3a72b | lamp glow #f4c45a |

## Grid and layout

A 12 column grid with a 76rem frame. Sections alternate between the plain
onionskin paper and envelope bands framed by the red and blue airmail
chevron border. Section eyebrows are rubber postmarks (a ring with the
section name and a cancellation wave). No aurora, no bento, no step cards.

## Hero

A large airmail envelope lies on the counter, tilted a little. On it: the
before and after phone (the site in a browser tab, then the app on the
home screen), three stamps, a round postmark and a "Par avion" label. Skye
the kite holds the letter by its string. The install command is a printed
postage label with a barcode strip.

## Sections

1. The stamp sheet: the seven parts of the kit are perforated stamps whose
   denomination is the real size of the file. Picking a stamp opens the
   customs form with the real file.
2. Poste restante: the telegraph wire to the app. Cut it with the switch and
   the app still opens from the precache; a page never visited gets the
   offline page.
3. Counter services: the checker, the generator and the runtime as three
   parcel labels.
4. The sorting rack: framework recipes in pigeonholes.
5. Letters: the guides as envelopes.
6. Postcards: the FAQ.
7. The telegram: the closing call to action.

## Motion

- The postmark ring spins once into place when a section enters.
- Stamps lift and their perforations catch the light on hover.
- Skye flies the letter along a dotted flight path in the wide margins while
  the page scrolls.
- All motion stops under prefers-reduced-motion.

## Three signature interactions

1. The before and after phone: the letter is delivered and becomes an app.
2. The stamp sheet: each stamp opens the real file it stands for.
3. Cutting the telegraph wire: the app keeps working offline.

## Illustration

Hand written SVG: Skye with an airmail chevron rim and envelope bows on her
tail; scenes for the sorting desk, the pigeonhole rack, the airmail flight
over rooftops, the stamp sheet under a loupe, the lost letter (404) and the
mailbox. Each scene has a day and a night variant.
