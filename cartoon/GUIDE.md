# गोलू — 3D comedy cartoon (Mon, Wed, Fri)

Owner (Manoj) asked on 31 Dec 2026 for a new 1-2 minute 3D Hindi comedy episode, and the same evening agreed to 3 a week
(Monday, Wednesday, Friday) so that each story is different and better. Posted automatically on
Instagram `manojkr61mu` and YouTube @aajkeshubhvichar61, and a message to him at about 5 pm IST.
Not on Facebook. This is separate from the "Aaj Ke Shubh Vichar" video: never touch that one (`maker/`, `days/`, `videos/`).
DATE = `TZ=Asia/Kolkata date +%F`. All commands run in `cartoon/`.

## 1. Which episode
Read `posted.json`. If an entry has today's DATE and both an Instagram and a YouTube id, stop: done for today.
Otherwise N = last number + 1. Before every publish also check the place itself (step 5): `posted.json` can be behind.
If `episodes/epNN.js` and `.py` for N already exist, use them.

## 2. Write the episode (55-80 seconds)
Read ALL of `engine_a.js`, `episodes/ep01.py`, `episodes/ep01.js` and the newest episode first.
- If `episodes/epNN_script.md` exists, use exactly its lines in its order (the owner has them for recording); you add staging only.
- Owner's own voice: if `voice/epNN/hero_K.wav` files exist, `audio.py` uses them for the K-th `hero` line by itself. Never remake,
  reorder or drop those lines. Lines without a file get the computer voice.
- Idea: next unused one from `ideas.md`, or a new one of the same kind (add it there). Never repeat a joke or an ending.
- Story: a hook in the first 2 seconds, one clear problem, 3-4 turns each funnier than the last, a twist or callback at the end.
  Short spoken lines (3-9 words), everyday Hindi, 16-24 lines. A household thing usually comes alive and talks.
- Family friendly, original. No real people, brands, politics, religion, caste, region, body or gender jokes, abuse, violence,
  alcohol, or dangerous acts that a child could copy. No song, film line or known character.
- `epNN.py`: `S` (scenes and lines) and `SFX()`. Numbers in spoken text in words. New voice: `V['name']=(model,speed,pitch)`
  before `S`. `bash make.sh N audio` prints start times.
- `epNN.js`: `META`, `OVER`, `SC` (one function per scene, returns the 3D scene; the last id must be `end`, the first shows the title).
  Drive everything from `LN(scene,k).start/.end`, never from fixed seconds. Set visibility, position and pose of EVERY actor and
  prop in each scene, because they keep their last state. New props and sets: build them above `const SC=` with ball/box/cyl/tube/lathe,
  bevelled and simple, in the same saturated colours; new talking things get `eye()` and `mouth()`. New speakers need
  `NM.name=['लेबल','#colour']` — NM is defined after the episode code, so set it inside the first scene function.
  Change the camera at least every 4 seconds; give at least one new prop, set or costume per episode.

## 3. Check before the full render
`bash make.sh N shot ...` with one time per shot (15-24 of them), open `preview.jpg`, and fix: faces cut off or covered by the caption
or title, things floating or passing through each other, wrong looking direction, spelling. Repeat until clean.
Then `nohup bash make.sh N all > all.log 2>&1 &` (about 22 min) and wait for DONE in all.log. Look at `preview.jpg` again.
Frames must match the length printed, and the video needs both a video and an audio stream.

## 4. Upload
Videos go only on branch `cartoon-media`, which always holds ONE commit with only the newest episode:
new folder, `git init -b cartoon-media`, copy `out.mp4` as `golu-epNN.mp4`, commit, `git push -f` to THAT branch only.
Never force-push `main`. Check that https://raw.githubusercontent.com/manojkr61mu/shubh-vichar/cartoon-media/golu-epNN.mp4 answers 200.
Commit the episode files, `ideas.md` to `main` with a normal push.

## 5. Post (aim for 16:55-17:05 IST: if ready earlier, wait; if later, post at once)
Instagram (Zapier, Instagram for Business, account 17841405915036511, base https://graph.facebook.com; do NOT use "Publish Video"):
1. GET `/17841405915036511/media?fields=id,caption,timestamp,permalink&limit=10`; if a caption has "गोलू · एपिसोड N", skip Instagram.
2. POST `/17841405915036511/media` JSON: media_type REELS, video_url, caption, share_to_feed true, thumb_offset 1500 (makes a container only).
3. GET `/CONTAINER?fields=status_code,status` every 60 s, up to 15 min, until FINISHED.
4. Repeat 1, then POST `/17841405915036511/media_publish` `{"creation_id":"CONTAINER"}` ONCE. On an error or timeout do 1 before anything else.
Caption: `TITLE 😂 गोलू · एपिसोड N` / best line with one emoji / a tag-a-friend line / `#गोलू #HindiComedy #HindiCartoon #3DAnimation`.

YouTube (Zapier): GET https://www.googleapis.com/youtube/v3/playlistItems?part=snippet&playlistId=UUM7cQuuz5YKsBGDTKT7D5fQ&maxResults=10;
if a title has "गोलू एपिसोड N", skip. Else Upload Video once: title `TITLE 😂 गोलू एपिसोड N | 3D Hindi Comedy Cartoon`, description = caption
+ `#Shorts`, public, made_for_kids false, category_id 23, default_language and default_audio_language hi.
On an error wait 3 minutes and list again before a second and last try. The two places are independent.

## 6. Record and report
Add `{"no","date","title","instagram_media","youtube"}` to `posted.json`, commit, push `main`. A place that failed gets null and is
tried again only for that same episode if the owner asks. Report in short Hinglish: title, one-line story, both links, or what failed.

If the episode is not good or complete, or something is missing (Zapier, GitHub, an expired login), post nothing there and say plainly
what happened and what the owner must do. Never touch other posts, videos, comments or settings.
