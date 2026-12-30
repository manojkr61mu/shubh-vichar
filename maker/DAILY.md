# Daily "Aaj Ke Shubh Vichar" Reel

Owner approved (29 Dec 2026) one automatic Reel a day on Instagram `manojkr61mu`.
DATE = today's date in Asia/Kolkata (`TZ=Asia/Kolkata date +%F`).
Instagram account id: 17841405915036511 (API base https://graph.facebook.com).

1. **Already posted?** GET `/17841405915036511/media?fields=id,caption,timestamp,permalink&limit=5`
   with Zapier (Instagram for Business, "make API GET request"). If an item whose caption
   starts with "🌅 आज के शुभ विचार" has a timestamp on DATE (IST), stop: nothing to do.
2. **Thoughts.** If `days/DATE.json` is missing, write it in the same format as the other files:
   6 screens; first `["आज के","शुभ विचार"]`, last `["आपका दिन","शुभ हो"]`, and four thoughts
   of exactly 4 short lines each (lines 1-2 the idea, lines 3-4 the turn; about 9-14 words a thought).
   - Original, simple, correct Hindi. Never quote or adapt a known author, song, film or scripture, and name no one.
   - Read every earlier file in `days/`; do not repeat a thought or its main image.
   - Warm and universal: no politics, religion, caste, health claims, money promises or news.
   - Caption: same shape as earlier ones: title line, best line of the day with one emoji,
     a short question, the same four hashtags.
   - The background changes by itself each day in a 7-day cycle (lotus lake, mustard field, mountains, diyas,
     rain and rainbow, growing tree, sea), and so does the music. Do not set `scene` unless the owner asks.
3. **Video.** If `videos/DATE.mp4` is already in the repository, the owner recorded it in his own voice:
   use it exactly as it is, never remake or replace it, and go to step 5. Otherwise run
   `bash maker/make.sh DATE` (about 3 minutes). If it reports a line too wide or speech
   too long, shorten that thought and run again. Look at `maker/preview.jpg`: text must be
   complete and readable.
4. **Upload.** Delete files in `videos/` dated more than 3 days before DATE (never later dates), commit, `git push origin main`.
   Check that https://raw.githubusercontent.com/manojkr61mu/shubh-vichar/main/videos/DATE.mp4 answers 200.
5. **Post, in two steps** (the Zapier "Publish Video" action times out, do not use it):
   - POST `/17841405915036511/media` with JSON body `media_type` REELS, `video_url`, `caption`,
     `share_to_feed` true, `thumb_offset` 500. This returns a container id and publishes nothing.
   - GET `/CONTAINER?fields=status_code,status` every 60 s, up to 15 minutes, until FINISHED.
   - Repeat the check of step 1, then POST `/17841405915036511/media_publish` with
     `{"creation_id":"CONTAINER"}` ONCE. If that call errors or times out, do step 1 before
     anything else; never publish a second time blindly.
6. **Facebook Page too** (owner asked for this on 30 Dec 2026). Page "Aaj Ke Shubh Vichar", id 1474073422465192.
   - First look at the Page's latest posts (Zapier, Facebook Pages, "New Post by You", key `post_by_you`,
     param `page`). If a post with today's caption is already there, skip this step.
   - Then once: Facebook Pages "Create Page Video" (key `page_video`) with `page`, `source` = the same video URL,
     `title` = "आज के शुभ विचार", `description` = the same caption. If it errors or times out, wait 3 minutes
     and look at the latest posts before trying again, and try at most twice.
   - A Facebook failure never changes or repeats the Instagram Reel, and an Instagram failure does not stop
     Facebook. Report each one separately. Step 1's stop applies to Instagram only: still check Facebook.
7. **YouTube too** (owner asked for this on 30 Dec 2026). Channel "Aaj Ke Shubh Vichar" @aajkeshubhvichar61, uploads playlist UUM7cQuuz5YKsBGDTKT7D5fQ.
   - First list the newest uploads (Zapier, YouTube, "Make API GET Request", key `_zap_raw_request`):
     GET https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,status&playlistId=UUM7cQuuz5YKsBGDTKT7D5fQ&maxResults=5
     If today's video is there, skip this step.
   - Then once: YouTube "Upload Video" (key `upload_video`): `video` = the same video URL,
     `title` = "<best line of the caption, no emoji> | आज के शुभ विचार" (at most 100 characters, no < or >),
     `description` = the same caption plus a last line "#Shorts", `privacy_status` public,
     `made_for_kids` false, `category_id` 22, `default_language` hi, `default_audio_language` hi.
     If it errors or times out, wait 3 minutes and list the uploads before trying again; at most two tries.
   - Same rule as for Facebook: each place is independent and is reported separately.
8. **Verify** with step 1 and report the permalink in one short Hinglish message.

If something is missing (Zapier, GitHub access, an expired Facebook login), post nothing and say
plainly in Hinglish what the owner must do. Never post anything other than this one video (once on Instagram, once on the Page, once on YouTube), and never
change, delete or comment on other posts.
