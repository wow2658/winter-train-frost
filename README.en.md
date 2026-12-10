# Winter Train Window

[한국어](README.md) · [English](README.en.md) · [日本語](README.ja.md) · [简体中文](README.zh-CN.md)

I started this little window-frost project on the subway. One tweak to how the branches grow turned into another, then I started tinkering with the ice sounds. Somehow it made it to v46.

**[Play v45](https://wow2658.github.io/winter-train-frost/?lang=en)** · [Try all 49 versions and studies](https://wow2658.github.io/winter-train-frost/play/?lang=en) · [Full development log in Korean](DEVLOG.md)

![The train window on a phone, a foldable, a tablet, and a PC](previews/winter-train-v39-responsive.png)

Tap or drag across the window to grow frost. You can switch between frosted and clear ice on the same window. Crackling starts with the first touch, then gives way to the sound of ice growing at the rim.

## What changed

| Version | Change | Play |
| --- | --- | --- |
| [v2](DEVLOG.md#v2) | The first arch-shaped window and frost effect, started on the subway. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v2) |
| [v3](DEVLOG.md#v3) | Fixed frost disappearing when you tap during a thaw. Branches now grow from the point you touch. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v3) |
| [v4](DEVLOG.md#v4) | Freeze all now moves the ice front inward from the frame, closing the clear center. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v4) |
| [v5](DEVLOG.md#v5) | Added close-up ice texture while keeping the moon and warm light visible through thick ice. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v5) |
| [v6](DEVLOG.md#v6) | Separated the effect into growing branches, a thin film, and thick ice. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v6) |
| [v7](DEVLOG.md#v7) | A thin film fills the gaps, every tap makes a different shape, and the mountain station appears. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v7) |
| [v8](DEVLOG.md#v8) | Made the first branches longer and the initial thin film wider. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v8) |
| [v9](DEVLOG.md#v9) | Replaced the square-looking film with a curve that bends differently between branches. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v9) |
| [v10](DEVLOG.md#v10) | Light sweeps outward between the branches once, leaving a thin film behind. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v10) |
| [v11](DEVLOG.md#v11) | Separated the glow from the ice film so the glow can fade first. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v11) |
| [v12](DEVLOG.md#v12) | Synced the glow. A two-second trace revealed that nearby cells were still starting new branches late. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v12) |
| [v13](DEVLOG.md#v13) | Removed scheduled sprouts in nearby cells. One tap's arrival times drive the spread. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v13) |
| [v14](DEVLOG.md#v14) | Merged the two apparent starts into one continuous ice front. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v14) |
| [v15](DEVLOG.md#v15) | A few short, sharp tips extend beyond an otherwise round ice front. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v15) |
| [v16](DEVLOG.md#v16) | Tried longer, brighter tips and fewer distant sprouts. The comparison led back to v15. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v16) |
| [v17](DEVLOG.md#v17) | Returned to the v15 shape and gave the older ice a rough, dry grain. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v17) |
| [v18](DEVLOG.md#v18) | Kept the edge clear and made the older inner ice rough, so the station light still shows through. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v18) |
| [v19](DEVLOG.md#v19) | Reduced the rewind look when melting. The ice still seemed to fade all at once. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v19) |
| [v20](DEVLOG.md#v20) | Started thawing in several places and gave the thin second layer more time on screen. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v20) |
| [v21](DEVLOG.md#v21) | Varied the thaw patches and ice outline to break up repeated diagonal shapes. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v21) |
| [v22](DEVLOG.md#v22) | Packed angular plates and frost density into an RGB texture to vary the frozen surface. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v22) |
| [v23](DEVLOG.md#v23) | Grew separate crystals instead of revealing a fixed texture. They ended up looking like small grains. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v23) |
| [v24](DEVLOG.md#v24) | Made frost grow from the tips and joints of existing branches, replacing isolated grains. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v24) |
| [v25](DEVLOG.md#v25) | Used the film's arrival time to stop branch tips getting too far ahead. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v25) |
| [v26](DEVLOG.md#v26) | Added a toggle to compare a tap that freezes part of the window with one that keeps spreading. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v26) |
| [v27](DEVLOG.md#v27) | Fixed sudden ice patches on nearby taps. Ice spreads wide, then creeps outward slowly. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v27) |
| [v28](DEVLOG.md#v28) | Made the station and trees clearer, with fresh white branches that fade as they age. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v28) |
| [v29](DEVLOG.md#v29) | Turned scattered flashes into one ragged front and added interior frost near the lights. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v29) |
| [v30](DEVLOG.md#v30) | Let light scatter farther through thick ice so the view looks more like it's behind frozen glass. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v30) |
| [v31](DEVLOG.md#v31) | Kept the soft light and replaced bright speckles with thin, continuous icy ridges. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v31) |
| [v32](DEVLOG.md#v32) | Added a blue glow at the advancing edge. The v22 grain settles a little later behind it. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v32) |
| [v33](DEVLOG.md#v33) | Crystals set along branches, with fine needles and notches left at the final edge. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v33) |
| [v34](DEVLOG.md#v34) | Made setting crystals easier to see and added forks to the first snowflake. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v34) |
| [v35](DEVLOG.md#v35) | Kept the first snowflake bright longer, then let it fade slowly. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v35) |
| [v36](DEVLOG.md#v36) | The first snowflake grows joint by joint and leaves a faint imprint after the light fades. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v36) |
| [v37](DEVLOG.md#v37) | Used the original texture at full size so the ice plates and their rims are visible. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v37) |
| [v38](DEVLOG.md#v38) | Switch between frosted and clear ice on the same frozen window. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v38) |
| [v39](DEVLOG.md#v39) | Rearranged controls for phones, foldables, tablets, and desktops. Rotating keeps the ice. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v39) |
| [v40](DEVLOG.md#v40) | Short frost branches grow on the rim as the spreading ice slows. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v40) |
| [v41](DEVLOG.md#v41) | Added finer rim forks and sounds for tapping, rim growth, freezing, and thawing. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v41) |
| [v42](DEVLOG.md#v42) | Replaced the rim-growth sound with crackling ice from Track 09. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v42) |
| [v43](DEVLOG.md#v43) | Varied the first snowflake and late rim sounds with six excerpts each from the same recording. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v43) |
| [v44](DEVLOG.md#v44) | Shortened tap tails so clicks wouldn't overlap. The silence during growth sounded like a footstep. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v44) |
| [v45](DEVLOG.md#v45) | **Selected release.** Crackling continues while frost spreads, then gives way to the quieter rim-growth sound. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v45) |
| [v46](DEVLOG.md#v46) | Tried irregular crackle accents that thin out as growth slows. Kept v45 after comparing. | [Open](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=v46) |

The four studies between v6 and v7 are playable too.

[Layer study](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=layer-study) · [Speed and detail study](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=mid-study) · [Growth front study](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=front-study) · [Simultaneous growth study](https://wow2658.github.io/winter-train-frost/play/?lang=en&v=sync-study)

The [full development log](DEVLOG.md) records what went wrong and what changed, with screenshots and audio comparisons. The current demo is in [index.html](index.html) and the original snapshots are in [versions](versions/). You can open each HTML file locally in a browser.

## License

Project code is available under the [MIT License](LICENSE). See [credits and scope](NOTICE.md) for the bundled images and audio.

## Credits

- The ice sound uses edited excerpts of Track 09 by ALL SOUND EFFECT. [Creator's video](https://www.youtube.com/watch?v=OcaoD_MsE1Q&t=81s) · [Original download folder](https://drive.google.com/drive/folders/1OP3KdueMz8FIaTTN5EKkRZbm5mrVpxXQ)
- The station background and ice textures were made during development. [Background and textures](assets/)
