# Lou Zerr weekly NFL recap kit
Point Claude at this folder (lou-zerr-kit) each week with: "Make this week's Lou Zerr recap."

Keep the same every week
- Host: Lou Zerr (droopy nose, butt chin, one-brow, bowling shirt). Voice recipe is in voice/tts.py (raspy, upbeat East Coast little guy; an original voice, not a copy of a real person). tts_v1.py only supplies the screams and Bettor Cam voices.
- Mood: every line has a level 0 dry, 1 chatty, 2 excited, 3 blows up; (1,3) builds through the line. Start hopeful, build with the play, blow up only when earned. Rip tickets sparingly.
- Signature line: "That ain't a ticket... THAT'S CONFETTI!" (voice/signature.wav, reused as is).
- Bettor Cam cutaways, and a "This week's damage" tally at the end.

Change every week
- voice/script.py: scores, jokes. Tags: g=play, f=Lou full screen, r/R=signature, x=smash, b:<name>=Bettor Cam.
- web/scene0.js: G = teams, colours, scores (winner first); gags = one play animation per game.
- web/build.py: replacement plays for Week 16. web/render.js: titles, stamps, damage tally.
- web/studio.js: what gets smashed. It expects exactly three 'x' smashes (TV, TV, desk) in the script.

Build
1. voice/: download kokoro-v1.0.onnx and voices-v1.0.bin (github.com/thewh1teagle/kokoro-onnx, model-files-v1.0);
   pip install kokoro-onnx soundfile scipy pyworld; python3 tts.py && python3 mix.py
2. web/: npm i three; needs Playwright Chromium; python3 build.py
3. node r.js still 5,20 (previews in st/), node r.js run 0 <frames> out.mp4, then add ../voice/mix.wav with ffmpeg
Verify every score and ref call before publishing.
