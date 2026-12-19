# Notes that cost the most to learn

Read these before touching a camera.

1. A character card is 2.3 to 2.4 m wide and about 2.4 m of ink tall. A whole figure with air around it needs 8 to 9 m at
   44 mm, not the 4 to 5 m every hand placement tried on 19 December. Every cropped head in that night's twelve failing
   shots is that one number: the camera stood inside a card that is two and a half metres wide.

2. A shot is the span between two keys, not the first key. `herm` interpolates from the shot's first key to the next key
   before the following cut, so a camera placed at one end renders half-way between two cameras. Place both ends on the
   same line, or the shot drifts. Road shot 1 at frame 37 printed p=2.49 where the key said 3.90 until both ends matched.

3. A composition can render a different key array than the one you edited. Gate's comp renders KEYS7 while KEYS8 is
   scene 8, and an hour went into editing keys no frame of that comp ever read. Print the live camera, compare it with the
   key, and only then place.

4. The frame a beat lives on is not the frame a scene is named for. Home's reading shot is frames 85 to 111; frame 120 is
   the bench insert after it. Review one frame from the middle of every shot (`tools/shot_mids.mjs`), not one per scene.

5. Frame the thing the beat is about, not the person nearest the lens. Square's plaque read first time once the plaque
   was the subject and the clerk stood beside it.

6. The renderer is not byte-deterministic. The same frame of the same code rendered twice comes back SSIM 0.9993 apart, so
   a sha256 comparison invents changes and would send good shots back to be "reverted". Compare stills with SSIM and call
   anything under 0.99 a real change. `tools/sheet_diff.mjs` does exactly that.

7. A composition can render a key array you are not editing (Gate renders KEYS7 while KEYS8 is scene 8), and a beat's
   frame is not the frame a scene is named for (Home's reading shot is frames 85-111). Print the live camera and the actor
   positions before placing anything.

8. A scene with no composition of its own is a scene nobody looks at. Scene 8, the film's last fourteen seconds, had no
   comp until 20 December and its final shot held five centimetres of camera movement across five seconds without anyone
   seeing it. Every scene gets a composition, and the ending gets looked at on its own.

9. The soundtrack is mix.wav, not the voice master. master_12851.wav is the voice cut against; mix.wav is that plus the 44
   stems and the music at -14.4 LUFS, -1.7 dBTP. The join takes the mix, checks both hashes, and copies the picture
   untouched.

10. The runner is ten times faster than this box, and its shard steps have no ffmpeg. Shard 2 of run 1 rendered and
    encoded all 192 of its frames in 17 minutes 32 seconds on ubuntu-latest, about 5.5 seconds a frame at concurrency 1,
    against the 55-60 seconds a frame measured here. Every estimate made on this machine was pessimistic by an order of
    magnitude, so twenty shards is a wall-clock choice, not a six-hour-limit one. The same run also proved that a
    verification line belongs in the join: the shard rendered 192/192, encoded 192/192, then died on
    "ffprobe: command not found" and exit 127 because only the join job installs ffmpeg, and the artifact was never
    uploaded. One wrong line cost a whole run. Keep every ffprobe and every hash check in the join.
