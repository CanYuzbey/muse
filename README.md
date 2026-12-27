# Emotional Gravity

A musical instrument that runs in the browser, made for people without musical training.

**[Play it](https://canyuzbey.github.io/muse/)**. It needs a mouse or touchpad, a keyboard and sound.

## How it works

You play by pressing on the surface and moving. Height sets the pitch, speed sets the loudness, and moving sideways changes the brightness of the sound.

The instrument can pull your pitch towards certain places, drawn as folds of mist on the surface. These places are calculated from the timbre: they are the intervals where it is less dissonant. You decide how strong the pull is, from off to full. The thin line shows your hand and the thick line shows the sound, so you can see how much the instrument is helping.

There are three "worlds", each with its own timbre and its own pattern of mist.

## Play

1. Press on the surface and move up and down.
2. Hold Space while you play to record. The first recording sets the length of the loop, from 1 to 16 seconds.
3. Hold Space again to add another layer over the loop.
4. Try another world, or change the pitch pull and the timing pull.

| Action | Left-hand keys | Right-hand keys |
| --- | --- | --- |
| Pitch pull up / down | W / S | ↑ / ↓ |
| Timing pull up / down | E / D | I / K |
| Keep the note you just played | A | L |
| Undo | Z | ← |
| Record (hold) | Space | Space |
| Pause or resume the loop | P | P |

Keys follow the QWERTY positions and work while the playing surface has focus; click it once if they do not respond.

The pitch pull stands beside the surface and the timing pull lies under it; click or drag them. Layers and worlds are in the row below, and the other actions are under **More**. **Freeze** fixes a layer as it sounds now. **Retake** records a layer again and keeps the old version as a variation. **Sequence** plays the variations in turn. **Play an example** listens to up to 10 seconds of free playing and adapts the mist to it. **Export** saves the loop as a WAV file, and **Save image** saves the surface as a PNG.

Your music stays in the open page and is not uploaded. Export it before you close or reload the page.

## Technology

TypeScript, built with Vite, with no runtime libraries. Sound is additive synthesis in an AudioWorklet (Web Audio API), and the surface is drawn on a 2D canvas over a WebGL ground. The typeface is Instrument Sans (SIL Open Font License 1.1, included). The app has been checked in a Chromium-based desktop browser.

This repository holds the published build, so the files in `assets/` are compiled and minified.

## Context

Individual project for VA 325 (Interface Design) at Sabancı University, Fall 2026. Researched, designed and built by Can Yüzbey. First version published in December 2026.
