import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8');
const globalCss = read('../src/styles/global.css');
const base = read('../src/layouts/Base.astro');
const post = read('../src/layouts/Post.astro');
const ranking = read('../src/layouts/Ranking.astro');
const sidebar = read('../src/components/Sidebar.astro');
const extra = read('../src/pages/extra/[id].astro');
const prompts = read('../src/pages/prompts.astro');
const repos = read('../src/pages/repos.astro');
const footer = read('../src/components/Footer.astro');

test('paper page transitions have a restrained leave-and-land rhythm', () => {
  assert.match(base, /const paperOut = \{[\s\S]*?duration:\s*0\.3[0-9]/);
  assert.match(base, /const paperIn = \{[\s\S]*?duration:\s*0\.4[5-9]/);
  assert.match(globalCss, /@keyframes paper-in[\s\S]*?perspective\(/);
});

test('article headline and sidebar reveal while the main column remains readable', () => {
  assert.doesNotMatch(post, /class="mag-main"[^>]*data-reveal/);
  assert.match(post, /class="post-head"[^>]*data-print-in[^>]*data-reveal/);
  assert.match(post, /<h1 data-reveal data-headline-print/);
  assert.match(ranking, /<h1 data-reveal data-headline-print>/);
  assert.match(globalCss, /html\.motion-ready\s+\[data-headline-print\]/);
  assert.match(sidebar, /<aside class="sidebar" data-reveal>/);
});

test('Extra arrives as a halftone sheet with a decorative red stamp', () => {
  assert.match(extra, /class="extra-note__head"[^>]*data-print-in[^>]*data-reveal/);
  assert.match(extra, /<h1 data-reveal data-headline-print>/);
  assert.match(extra, /class="extra-stamp mono"[^>]*data-stamp[^>]*aria-hidden="true"/);
  assert.match(extra, /extra-note__head::before/);
  assert.match(extra, /\.extra-note__head::before[\s\S]*?radial-gradient/);
});

test('prompt text stays in the document while a separate typewriter cue animates', () => {
  assert.match(prompts, /<code>\{promptText\(p\)\}<\/code>/);
  assert.match(prompts, /class="prompt-typewriter-cue"[^>]*aria-hidden="true"/);
  assert.match(prompts, /\.prompt-card\.is-visible \.prompt-typewriter-cue[\s\S]*?animation:/);
  assert.doesNotMatch(prompts, /typewriter\s*\([^)]*p\.data\.text/i);
});

test('repository cards gain depth on pointer hover and keyboard focus', () => {
  assert.match(repos, /\.repo-card:hover[\s\S]*?transform:\s*perspective\(/);
  assert.match(repos, /\.repo-card:focus-visible[\s\S]*?transform:\s*perspective\(/);
  assert.doesNotMatch(repos, /class="repo-card panel"[^>]*data-reveal/);
});

test('footer ink stamp is decorative and reveal styles fail open for reduced motion', () => {
  assert.match(footer, /class="footer-stamp mono"[^>]*data-stamp[^>]*aria-hidden="true"/);
  assert.match(globalCss, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\[data-print-in\],\s*html\.motion-ready\s+\[data-stamp\][\s\S]*?opacity:\s*1[\s\S]*?transition:\s*none/);
  assert.match(prompts, /@media\s*\(prefers-reduced-motion:\s*reduce\)[\s\S]*?\.prompt-typewriter-cue[\s\S]*?animation:\s*none/);
});
