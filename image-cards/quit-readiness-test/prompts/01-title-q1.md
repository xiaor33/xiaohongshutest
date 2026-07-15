Use case: infographic-diagram
Asset type: Xiaohongshu portrait image card, first image
Primary request: Create the first card of a restrained resignation-readiness self-check series.
Canvas: strict 3:4 portrait.
Background: #F7F7F5.
Text: near-black Chinese system sans-serif.
Accent: muted blue-gray #73869A only.
Layout: left aligned, generous safe margins, spacious vertical rhythm.
Decoration: flat document-like composition; use only a thin neutral-gray divider if needed.
Composition: Place the title first, then the short instruction, then Q1 and its four options. Keep hierarchy clear and restrained.
Text (verbatim):
“5道题，看看你适不适合现在辞职”
“凭第一感觉选，记下字母”
“Q1 你认真想辞职，持续多久了？”
“A 这几天突然冒出来的”
“B 一两个月，时好时坏”
“C 半年以上，反复出现”
“D 已经很久，而且越来越确定”
Constraints: Every Chinese character must be correct and readable. Exactly four options A–D. Do not add any other text.
Workflow: Use image generation only; do not use a deterministic text-overlay implementation. After generation, inspect every line against the verbatim source at original resolution. Any malformed, incorrect, or missing Chinese character or letter requires regenerating the entire card with a targeted correction. Do not accept approximate text. Do not manually rewrite the text semantically.
Avoid: extra copy, separate poster, price or sales badge, product mockup, electric lime, dark background, battery UI, retro styling, paper texture, illustration, photo, colored option boxes, 3D, logo, watermark, QR code, diagnosis claims.
