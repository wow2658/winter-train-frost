# Winter Train Window

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md)\
[简体中文](README.zh-CN.md) · [Español](README.es.md) · [Deutsch](README.de.md)\
[Português (Brasil)](README.pt-BR.md) · [Français](README.fr.md)\
[Bahasa Indonesia](README.id.md) · [Tiếng Việt](README.vi.md)

Tap the window and a snowflake grows where you touch. As the frost spreads, the station lights blur and the ice crackles.

**[Play v45](https://wow2658.github.io/winter-train-frost/?lang=en)**

- [Try 45 versions and 4 prototypes](https://wow2658.github.io/winter-train-frost/play/?lang=en)
- [Development log for v2–v46 (Korean)](README.md#개발-기록)

![The train window on a phone, a foldable, a tablet, and a PC](previews/winter-train-v39-responsive.png)

Drag across the glass to grow more frost. Switch between **frosted ice** and **clear ice** while the window is frozen.

As the frost slows, the crackling fades into the quieter sound of tiny branches growing along the edge.

To try it locally, download the repository and open [index.html](index.html) in a browser. Earlier versions are in the [versions folder](versions/).

## Development log

Select a preview to try that version of the window.

### v2–v7 · The first train window

#### v2

[![v2 preview](previews/readme/v2-before-and-after.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v2)

The first arch-shaped window and frost effect, started on the subway.

**[Play v2](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v2)**

[Read the development notes in Korean](README.md#v2)

#### v3

[![v3 preview](previews/window-frost-v3-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v3)

Fixed frost disappearing when you tap during a thaw. Branches now grow from the point you touch.

**[Play v3](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v3)**

[Read the development notes in Korean](README.md#v3)

#### v4

[![v4 preview](previews/window-frost-v4-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v4)

Freeze all now moves the ice front inward from the frame, closing the clear center.

**[Play v4](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v4)**

[Read the development notes in Korean](README.md#v4)

#### v5

[![v5 preview](previews/window-frost-v5-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v5)

Added close-up ice texture while keeping the moon and warm light visible through thick ice.

**[Play v5](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v5)**

[Read the development notes in Korean](README.md#v5)

#### v6

[![v6 preview](previews/window-frost-v6-growth.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v6)

Separated the effect into growing branches, a thin film, and thick ice.

**[Play v6](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v6)**

[Read the development notes in Korean](README.md#v6)

##### Four prototypes between v6 and v7

###### Layer study

[![Layer study preview](previews/window-frost-layer-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=layer-study)

The branches and the thin film start together. Thicker ice covers the oversized side branches.

**[Try Layer study](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=layer-study)**

[Read the development notes in Korean](README.md#3층-시안)

###### Speed and detail study

[![Speed and detail study preview](previews/window-frost-mid-study.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=mid-study)

Frost spreads faster, with some of the fine diagonal crystals and detail around the lights restored.

**[Try Speed and detail study](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=mid-study)**

[Read the development notes in Korean](README.md#속도디테일-중간-시안)

###### Growth front study

[![Growth front study preview](previews/window-frost-front-study.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=front-study)

The edge spreads at different speeds in different directions. A thin film starts at the roots as the branches grow.

**[Try Growth front study](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=front-study)**

[Read the development notes in Korean](README.md#결빙-전선-시안)

###### Simultaneous growth study

[![Simultaneous growth study preview](previews/window-frost-sync-first-frame.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=sync-study)

The branches and thin film appear on the same frame.

**[Try Simultaneous growth study](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=sync-study)**

[Read the development notes in Korean](README.md#동시-시작-시안)

#### v7

[![v7 preview](previews/winter-train-window-v7-preview.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v7)

A thin film fills the gaps, every tap makes a different shape, and the mountain station appears.

**[Play v7](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v7)**

[Read the development notes in Korean](README.md#v7)

### v8–v16 · Getting the frost to spread in one pass

#### v8

[![v8 preview](previews/winter-train-v7-v8-tap.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v8)

Made the first branches longer and the initial thin film wider.

**[Play v8](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v8)**

[Read the development notes in Korean](README.md#v8)

#### v9

[![v9 preview](previews/winter-train-v8-v9-ice-film.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v9)

Replaced the square-looking film with a curve that bends differently between branches.

**[Play v9](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v9)**

[Read the development notes in Korean](README.md#v9)

#### v10

[![v10 preview](previews/winter-train-v10-film-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v10)

Light sweeps outward between the branches once, leaving a thin film behind.

**[Play v10](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v10)**

[Read the development notes in Korean](README.md#v10)

#### v11

[![v11 preview](previews/winter-train-v11-brief-glow.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v11)

Separated the glow from the ice film so the glow can fade first.

**[Play v11](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v11)**

[Read the development notes in Korean](README.md#v11)

#### v12

[![v12 preview](previews/winter-train-v12-single-sweep.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v12)

Synced the glow. A two-second trace revealed that nearby cells were still starting new branches late.

**[Play v12](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v12)**

[Read the development notes in Korean](README.md#v12)

#### v13

[![v13 preview](previews/winter-train-v13-continuous-freeze.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v13)

Removed scheduled sprouts in nearby cells. One tap's arrival times drive the spread.

**[Play v13](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v13)**

[Read the development notes in Korean](README.md#v13)

#### v14

[![v14 preview](previews/winter-train-v14-one-start.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v14)

Merged the two apparent starts into one continuous ice front.

**[Play v14](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v14)**

[Read the development notes in Korean](README.md#v14)

#### v15

[![v15 preview](previews/winter-train-v15-frost-tips.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v15)

A few short, sharp tips extend beyond an otherwise round ice front.

**[Play v15](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v15)**

[Read the development notes in Korean](README.md#v15)

#### v16

[![v16 preview](previews/winter-train-v16-connected-tips.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v16)

Tried longer, brighter tips and fewer distant sprouts. The comparison led back to v15.

**[Play v16](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v16)**

[Read the development notes in Korean](README.md#v16)

### v17–v25 · Frost patterns and how crystals grow

#### v17

[![v17 preview](previews/winter-train-v15-v17-rough-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v17)

Returned to the v15 shape and gave the older ice a rough, dry grain.

**[Play v17](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v17)**

[Read the development notes in Korean](README.md#v17)

#### v18

[![v18 preview](previews/winter-train-v18-balanced-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v18)

Kept the edge clear and made the older inner ice rough, so the station light still shows through.

**[Play v18](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v18)**

[Read the development notes in Korean](README.md#v18)

#### v19

[![v19 preview](previews/winter-train-v19-thaw-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v19)

Reduced the rewind look when melting. The ice still seemed to fade all at once.

**[Play v19](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v19)**

[Read the development notes in Korean](README.md#v19)

#### v20

[![v20 preview](previews/winter-train-v20-patch-thaw.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v20)

Started thawing in several places and gave the thin second layer more time on screen.

**[Play v20](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v20)**

[Read the development notes in Korean](README.md#v20)

#### v21

[![v21 preview](previews/winter-train-v21-pattern-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v21)

Varied the thaw patches and ice outline to break up repeated diagonal shapes.

**[Play v21](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v21)**

[Read the development notes in Korean](README.md#v21)

#### v22

[![v22 preview](previews/winter-train-v22-crystal-surface.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v22)

Packed angular plates and frost density into an RGB texture to vary the frozen surface.

**[Play v22](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v22)**

[Read the development notes in Korean](README.md#v22)

#### v23

[![v23 preview](previews/winter-train-v23-growing-crystals.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v23)

Grew separate crystals instead of revealing a fixed texture. They ended up looking like small grains.

**[Play v23](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v23)**

[Read the development notes in Korean](README.md#v23)

#### v24

[![v24 preview](previews/winter-train-v24-connected-rime.gif)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v24)

Made frost grow from the tips and joints of existing branches, replacing isolated grains.

**[Play v24](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v24)**

[Read the development notes in Korean](README.md#v24)

#### v25

[![v25 preview](previews/winter-train-v25-edge-and-branches.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v25)

Used the film's arrival time to stop branch tips getting too far ahead.

**[Play v25](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v25)**

[Read the development notes in Korean](README.md#v25)

### v26–v33 · Repeated taps and light through ice

#### v26

[![v26 preview](previews/winter-train-v26-play-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v26)

Added a toggle to compare a tap that freezes part of the window with one that keeps spreading.

**[Play v26](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v26)**

[Read the development notes in Korean](README.md#v26)

#### v27

[![v27 preview](previews/winter-train-v27-translucent-frost.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v27)

Fixed sudden ice patches on nearby taps. Ice spreads wide, then creeps outward slowly.

**[Play v27](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v27)**

[Read the development notes in Korean](README.md#v27)

#### v28

[![v28 preview](previews/winter-train-v28-clear-ice.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v28)

Made the station and trees clearer, with fresh white branches that fade as they age.

**[Play v28](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v28)**

[Read the development notes in Korean](README.md#v28)

#### v29

[![v29 preview](previews/readme/winter-train-v29-growing-rim.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v29)

Turned scattered flashes into one ragged front and added interior frost near the lights.

**[Play v29](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v29)**

[Read the development notes in Korean](README.md#v29)

#### v30

[![v30 preview](previews/readme/winter-train-v30-frosted-transmission.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v30)

Let light scatter farther through thick ice so the view looks more like it's behind frozen glass.

**[Play v30](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v30)**

[Read the development notes in Korean](README.md#v30)

#### v31

[![v31 preview](previews/winter-train-v31-lit-ice-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v31)

Kept the soft light and replaced bright speckles with thin, continuous icy ridges.

**[Play v31](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v31)**

[Read the development notes in Korean](README.md#v31)

#### v32

[![v32 preview](previews/readme/winter-train-v32-growing-and-setting.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v32)

Added a blue glow at the advancing edge. The v22 grain settles a little later behind it.

**[Play v32](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v32)**

[Read the development notes in Korean](README.md#v32)

#### v33

[![v33 preview](previews/readme/winter-train-v33-branch-frost.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v33)

Crystals set along branches, with fine needles and notches left at the final edge.

**[Play v33](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v33)**

[Read the development notes in Korean](README.md#v33)

### v34–v40 · The first snowflake, original texture, and responsive layout

#### v34

[![v34 preview](previews/winter-train-v34-first-snowflake-comparison.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v34)

Made setting crystals easier to see and added forks to the first snowflake.

**[Play v34](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v34)**

[Read the development notes in Korean](README.md#v34)

#### v35

[![v35 preview](previews/readme/winter-train-v35-snowflake-hold.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v35)

Kept the first snowflake bright longer, then let it fade slowly.

**[Play v35](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v35)**

[Read the development notes in Korean](README.md#v35)

#### v36

[![v36 preview](previews/readme/winter-train-v36-snowflake-imprint.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v36)

The first snowflake grows joint by joint and leaves a faint imprint after the light fades.

**[Play v36](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v36)**

[Read the development notes in Korean](README.md#v36)

#### v37

[![v37 preview](previews/readme/winter-train-v37-original-ice-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v37)

Used the original texture at full size so the ice plates and their rims are visible.

**[Play v37](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v37)**

[Read the development notes in Korean](README.md#v37)

#### v38

[![v38 preview](previews/winter-train-v38-mist-vs-clear.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v38)

Switch between frosted and clear ice on the same frozen window.

**[Play v38](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v38)**

[Read the development notes in Korean](README.md#v38)

#### v39

[![v39 preview](previews/winter-train-v39-responsive.png)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v39)

Rearranged controls for phones, foldables, tablets, and desktops. Rotating keeps the ice.

**[Play v39](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v39)**

[Read the development notes in Korean](README.md#v39)

#### v40

[![v40 preview](previews/readme/winter-train-v40-late-edge-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v40)

Short frost branches grow on the rim as the spreading ice slows.

**[Play v40](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v40)**

[Read the development notes in Korean](README.md#v40)

### v41–v46 · Ice sounds and the choice of v45

#### v41

[![v41 preview](previews/readme/v41-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v41)

Added finer rim forks and sounds for tapping, rim growth, freezing, and thawing.

**[Play v41](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v41)**\
[Rim growth with sound](previews/winter-train-v41-edge-with-sound.mp4)

[Read the development notes in Korean](README.md#v41)

#### v42

[![v42 preview](previews/readme/v42-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v42)

Replaced the rim-growth sound with crackling ice from Track 09.

**[Play v42](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v42)**\
[Original sound excerpt](previews/winter-train-v42-ice-track09-preview.wav)

[Read the development notes in Korean](README.md#v42)

#### v43

[![v43 preview](previews/readme/v43-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v43)

Varied the first snowflake and late rim sounds with six excerpts each from the same recording.

**[Play v43](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v43)**\
[Early and late crackles](previews/winter-train-v43-ice-variations.wav)

[Read the development notes in Korean](README.md#v43)

#### v44

[![v44 preview](previews/readme/v44-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v44)

Shortened tap tails so clicks wouldn't overlap. The silence during growth sounded like a footstep.

**[Play v44](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v44)**\
[Single and rapid taps](previews/winter-train-v44-ice-rapid-clicks.wav)

[Read the development notes in Korean](README.md#v44)

#### v45

[![v45 preview](previews/readme/v45-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v45)

**Selected release.** Crackling continues while frost spreads, then gives way to the quieter rim-growth sound.

**[Play v45](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v45)**\
[Full sound after a tap](previews/winter-train-v45-freezing-growth.wav)

[Read the development notes in Korean](README.md#v45)

#### v46

[![v46 preview](previews/readme/v46-growth.webp)](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v46)

Tried irregular crackle accents that thin out as growth slows. Kept v45 after comparing.

**[Play v46](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v46)**\
[Audio comparison · v46 begins at 8.6 seconds](previews/winter-train-v45-v46-audio-comparison.wav)

[Read the development notes in Korean](README.md#v46)

## License

The project code is available under the [MIT License](LICENSE). The [credits and use notice](NOTICE.md) covers the sources and terms for the images and audio embedded in the HTML.

## Credits

- The ice sound uses edited excerpts of Track 09 by ALL SOUND EFFECT. [Creator's video](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [Original download folder](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- The station background and ice textures were made during development. [Background and textures](assets/)
