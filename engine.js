/* The 3D engine (three.js, about 700 KB) is fetched when the first animation or 3D embryo is opened, or quietly afterwards; the first page does not wait for it. */
const V = 'e54';
export const ANIMS = await fetch(`anims/index.json?v=${V}`).then(r => r.json()).catch(() => []);
let A = null, E = null;
const anim = async () => A || (A = await import(`./anim.js?v=${V}`)), emb = async () => E || (E = await import(`./embryo3d.js?v=${V}`));
export const openAnim = async (...a) => (await anim()).openAnim(...a);
export const stopAnim = () => A?.stopAnim(), animLang = () => A?.animLang(), lesOff = () => A?.lesOff(), lesPlay = () => A?.lesPlay(), lesVoice = () => A?.lesVoice(), lesZoom = (f) => A?.lesZoom(f), lesLabels = (on) => A?.lesLabels(on);
export const show3d = async (...a) => { const m = await emb(); m.setTitles(ANIMS); return m.show3d(...a); };
export const lang3d = () => E?.lang3d();
const quiet = () => { if (!navigator.connection?.saveData && !/2g/.test(navigator.connection?.effectiveType || '')) (window.requestIdleCallback || setTimeout)(() => anim().catch(() => {})); };
if (document.readyState === 'complete') setTimeout(quiet, 3500); else addEventListener('load', () => setTimeout(quiet, 3500));
window.__animLoad = anim;
