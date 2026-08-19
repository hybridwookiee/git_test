# Clubcast

Club-owned live radio for sporting clubs: call the game from a phone, members tune in.

**This branch started as a prototype. The intended artefact is the product blueprint.**

- Read **[BLUEPRINT.md](./BLUEPRINT.md)** first — questions, recommended answers, MVP vs later, and what still needs an owner.
- The app in this repo is an exploratory sketch of one possible studio/listen loop. It is not the spec.

## Prototype (optional)

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). Demo studio PINs are in the blueprint’s “prototype assumed” section and below.

| Station | PIN |
| --- | --- |
| Magpie Radio | `2190` |
| The Long Room | `1864` |
| Goal Circle Live | `7744` |
| Scrumcast | `3318` |

`npm test` covers store, rooms, and PCM helpers used by the sketch.
