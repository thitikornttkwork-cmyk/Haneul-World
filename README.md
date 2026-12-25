# Haneul World — 별빛 왕국 (Starlight Kingdom) v2

An original Korean-learning 3D web RPG. Open the city, explore a fantasy Korean-inspired hanok town, learn vocabulary in Korean/English/Thai, complete six location quests with 100 questions each, and discover five story endings.

## Run
`npm ci`, then `npm run dev` for local learning and exploration. Build with `npm run build`. Deploy to Vercel as a Vite project to enable the API routes. Local Vite preview alone does not provide /api/world or /api/translate.

## Controls
Physical WASD or arrow keys, space to jump, E to interact, mouse/touch drag rotates the camera, mobile joystick, 1–4 magic skills, G emotes, L self-study. Settings changes name, character, snow, language, voice and music.

## Content and limits
600 original vocabulary cards (100 per difficulty band) with translated examples, seven learning games, 600 quest prompts across six difficulty bands (not an official complete TOPIK corpus), 100 town NPCs, 10 story chapters and five endings. Quest prompts use structured scenario variants. Korean speech uses the device's Korean TTS voice. Online public city is a small experimental, in-memory relay; state is not durable and may split or reset when hosting scales. No sign-in or room code. Translation uses known in-game phrases, browser translation when available, or MyMemory; third-party limits and privacy apply. Never enter sensitive data.
WebGL2 required for 3D; study-only fallback remains available. The cover is original concept artwork, not actual 3D gameplay.

## Asset credits
- VRoid Studio beta sample character models Vita, Sendagaya Shino, Sakurada Fumiriya, by pixiv/VRoid; CC0 according to original VRM metadata. Source: https://github.com/madjin/vrm-samples . Optimized GLB conversions included.
- Quaternius stylized nature models, CC0; redistributed from https://github.com/anshaneja5/skyline-run . Original creator: https://quaternius.com/
- Original generated concept artwork and original generated soundtrack created for Haneul World.
- Custom procedural 3D Korean-inspired architecture, gameplay and study content.
