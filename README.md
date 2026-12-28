# Virtual Embryology Atlas

Free, non-commercial embryology atlas by Prof. Hesham N. Mustafa, covering **general embryology** and
**systemic (special) embryology**:

- **500 original 3D animations** with step-by-step captions and labels that follow the structures: week 1
  (fertilization to blastocyst), week 2 (implantation, bilaminar disc), gastrulation, neurulation, folding of the
  embryo, heart tube and cardiac looping, lung development, midgut herniation and rotation, kidney development,
  and the growth of real embryos from Carnegie stage 12 to 23.
- **31 real 3D human embryos** (every Carnegie stage from 9 to 23): surface, organs with their names, real MRI sections; stages 9 and 10 with the neural plate, the somites, the first vessels and the first heart; stages 1 to 8 with photographs of real embryos or drawings, each labelled for what it is
  in three planes, and two embryos side by side at their true relative size.
- **1007 openly licensed images** in 16 chapters, among them 175 MRI sections and 199 labelled organ plates of real embryos, each with its author, licence and source.
- **600 questions** (knowledge, pictures and real 3D embryos, clinical, advanced); every option, right or wrong, is explained. **80 clinical cases**, each linked to its animation and to the stage of the embryo.
- **Lectures**: 43 lectures, 665 topics, each with ready 3D scenes and pictures, short notes and tables.
- **Learning path** for every chapter: goals (English and Arabic), images, animations, real embryos, questions; progress is
  kept only in the reader's browser. Every image, animation, stage and case has its own link.
- **65 structures** with one identifier each: images, animations and embryos of a structure on one page, with direct links to the same structure
  in the anatomy, histology and radiology atlases.
- Written narration for every animation, in English and in Arabic, shown step by step with the voice.
- One colour for each germ layer in the scenes that show them: ectoderm blue, neuroectoderm violet, neural crest green, mesoderm red, endoderm yellow,
  notochord pink. Where other colours are used, the text of the animation names them.
- Interface in 10 languages; content in English, narration text also in Arabic.

Live site: https://hesham977.github.io/Virtual-Embryology-Atlas/  
Companion sites: [3D Anatomy Atlas](https://hesham977.github.io/Anatomy-Atlas/) · [Virtual Histology Atlas](https://hesham977.github.io/Virtual-Histology-Atlas/)

## Licences
- Images (`data-embryo/img`, `data-embryo/thumb`): Wikimedia Commons, each under its own open licence
  (public domain, CC0, CC BY or CC BY-SA), and sections and photographs of real embryos (Brad Smith; HDBR Atlas), CC BY-NC-SA 4.0 — listed image by image in [ATTRIBUTION.md](ATTRIBUTION.md).
- 3D embryos (`data-embryo/3d`): HDBR Atlas and Multi-dimensional Human Embryo (Brad Smith), CC BY-NC-SA 4.0; stages 9 and 10: Hikspoors et al. 2022, CC BY 4.0;
  NIH 3D (kbrowne), CC BY 4.0; all adapted, see [ATTRIBUTION.md](ATTRIBUTION.md).
- Animations, narration, questions and clinical cases: all rights reserved, use by written permission. Program code: GNU AGPL 3.0. See [LICENSE](LICENSE). three.js: MIT.

## Files
`index.html`, `site.js` (page shell), `embryo.js` (image chapters), `embryo3d.js` + `stages.js` + `early.js` (3D embryos, pictures of stages 1–8), `structs.js` (structures, links to the sister atlases), `plus.js` (links, search, learning path, written narration), `engine.js` (loads the 3D engine when needed), `anim.js`
(animations), `lectures.js` + `data-les/` (lectures), `i18n.js` (interface text), `style.css` + `site.css`, `data-embryo/`, `vendor/` (three.js).

Check before a release: `python3 tools/check.py` (add `--online` for the outside links).
