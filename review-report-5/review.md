# Review of the cut

3855 frames, 128.51 s at 30 fps.

## Domains

| domain | result | failures |
|---|---|---|
| animation.frozen | FAIL | 42 |
| logic.captions | FAIL | 1 |
| camera.head_in_frame (scene 1) | FAIL | 716 |
| camera.head_in_frame (scene 2) | FAIL | 427 |
| camera.head_in_frame (scene 4) | FAIL | 265 |
| camera.head_in_frame (scene 5) | FAIL | 168 |
| camera.head_in_frame (scene 7) | FAIL | 105 |
| camera.head_in_frame (scene 8) | FAIL | 386 |
| camera.face_at_edge | FAIL | 97 |
| camcheck | SKIP | 0 |
| density | SKIP | 0 |
| facecheck | SKIP | 0 |
| head_s3 | SKIP | 0 |
| head_s6 | SKIP | 0 |
| probe | pass | 0 |

## Every error, by frame (1806)

| frame | time | scene | shot | check | what is wrong |
|---|---|---|---|---|---|
| 0 | 0.00s | 1 | 1.1 | logic.captions | the check itself crashed: TypeError: cannot use 'dict' as a dict key (unhashable type: 'dict') |
| 1 | 0.03s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 1 | 0.03s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 1-2 | 0.03s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 1 to 2 |
| 2 | 0.07s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 2-3 | 0.07s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 2 to 3 |
| 3 | 0.10s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 3-4 | 0.10s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 3 to 4 |
| 4 | 0.13s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 4-5 | 0.13s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 4 to 5 |
| 5 | 0.17s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 5-6 | 0.17s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 5 to 6 |
| 6 | 0.20s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 6-7 | 0.20s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 6 to 7 |
| 7 | 0.23s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 7-8 | 0.23s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 7 to 8 |
| 8 | 0.27s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 8-9 | 0.27s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 8 to 9 |
| 9 | 0.30s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 9-10 | 0.30s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 9 to 10 |
| 10 | 0.33s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 10-11 | 0.33s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 10 to 11 |
| 11 | 0.37s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 11-12 | 0.37s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 11 to 12 |
| 12 | 0.40s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 12-13 | 0.40s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 12 to 13 |
| 13 | 0.43s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 13-14 | 0.43s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 13 to 14 |
| 14 | 0.47s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 14-15 | 0.47s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 14 to 15 |
| 15 | 0.50s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 15-16 | 0.50s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 15 to 16 |
| 16 | 0.53s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 16-17 | 0.53s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 16 to 17 |
| 17 | 0.57s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 17-18 | 0.57s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 17 to 18 |
| 18 | 0.60s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 18-19 | 0.60s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 18 to 19 |
| 19 | 0.63s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 19-20 | 0.63s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 19 to 20 |
| 20 | 0.67s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 20-21 | 0.67s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 20 to 21 |
| 21 | 0.70s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 21-22 | 0.70s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 21 to 22 |
| 22 | 0.73s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 22-23 | 0.73s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 22 to 23 |
| 23 | 0.77s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 23-24 | 0.77s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 23 to 24 |
| 24 | 0.80s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 24-25 | 0.80s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 24 to 25 |
| 25 | 0.83s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 25-26 | 0.83s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 25 to 26 |
| 26 | 0.87s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 26-27 | 0.87s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 26 to 27 |
| 27 | 0.90s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 27-28 | 0.90s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 27 to 28 |
| 28 | 0.93s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 28-29 | 0.93s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 28 to 29 |
| 29 | 0.97s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 29-30 | 0.97s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 29 to 30 |
| 30 | 1.00s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 30 | 1.00s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 30-31 | 1.00s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 30 to 31 |
| 31 | 1.03s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 31 | 1.03s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 31-32 | 1.03s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 31 to 32 |
| 32 | 1.07s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 32 | 1.07s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 32-33 | 1.07s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 32 to 33 |
| 33 | 1.10s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 33 | 1.10s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 33-34 | 1.10s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 33 to 34 |
| 34 | 1.13s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 34 | 1.13s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 34-35 | 1.13s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 34 to 35 |
| 35 | 1.17s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 35 | 1.17s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 35-36 | 1.17s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 35 to 36 |
| 36 | 1.20s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 36 | 1.20s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 36-37 | 1.20s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 36 to 37 |
| 37 | 1.23s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 37 | 1.23s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 37-38 | 1.23s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 37 to 38 |
| 38 | 1.27s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 38 | 1.27s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 38-39 | 1.27s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 38 to 39 |
| 39 | 1.30s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 39 | 1.30s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 39-40 | 1.30s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 39 to 40 |
| 40 | 1.33s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 40 | 1.33s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 40-41 | 1.33s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 40 to 41 |
| 41 | 1.37s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 41 | 1.37s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 41-42 | 1.37s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 41 to 42 |
| 42 | 1.40s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 42 | 1.40s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 42-43 | 1.40s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 42 to 43 |
| 43 | 1.43s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 43 | 1.43s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 43-44 | 1.43s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 43 to 44 |
| 44 | 1.47s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 44 | 1.47s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 44-45 | 1.47s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 44 to 45 |
| 45 | 1.50s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 45 | 1.50s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 45-46 | 1.50s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 45 to 46 |
| 46 | 1.53s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 46 | 1.53s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 46-47 | 1.53s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 46 to 47 |
| 47 | 1.57s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 47 | 1.57s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 47-48 | 1.57s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 47 to 48 |
| 48 | 1.60s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 48 | 1.60s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 48-49 | 1.60s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 48 to 49 |
| 49 | 1.63s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 49 | 1.63s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 49-50 | 1.63s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 49 to 50 |
| 50 | 1.67s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 50 | 1.67s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 50-51 | 1.67s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 50 to 51 |
| 51 | 1.70s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 51 | 1.70s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 51-52 | 1.70s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 51 to 52 |
| 52 | 1.73s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 52 | 1.73s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 52-53 | 1.73s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 52 to 53 |
| 53 | 1.77s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 53 | 1.77s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 53-54 | 1.77s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 53 to 54 |
| 54 | 1.80s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 54 | 1.80s | 1 | 1.1 | camera.head_in_frame | no head found in frame |
| 54-55 | 1.80s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 2 frames, 54 to 55 |
| 55 | 1.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 55 | 1.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 55-56 | 1.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 55 to 56 |
| 56 | 1.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 56 | 1.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 56-57 | 1.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 56 to 57 |
| 57 | 1.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 57 | 1.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 57-58 | 1.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 57 to 58 |
| 58 | 1.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 58 | 1.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 58-59 | 1.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 58 to 59 |
| 59 | 1.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 59 | 1.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 59-60 | 1.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 59 to 60 |
| 60 | 2.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 60 | 2.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 60-61 | 2.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 60 to 61 |
| 61 | 2.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 61 | 2.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 61-62 | 2.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 61 to 62 |
| 62 | 2.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 62 | 2.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 62-63 | 2.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 62 to 63 |
| 63 | 2.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 63 | 2.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 63-64 | 2.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 63 to 64 |
| 64 | 2.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 64 | 2.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 64-65 | 2.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 64 to 65 |
| 65 | 2.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 65 | 2.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 65-66 | 2.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 65 to 66 |
| 66 | 2.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 66 | 2.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 66-67 | 2.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 66 to 67 |
| 67 | 2.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 67 | 2.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 67-68 | 2.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 67 to 68 |
| 68 | 2.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 68 | 2.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 68-69 | 2.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 68 to 69 |
| 69 | 2.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 69 | 2.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 69-70 | 2.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 69 to 70 |
| 70 | 2.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 70 | 2.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 70-71 | 2.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 70 to 71 |
| 71 | 2.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 71 | 2.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 71-72 | 2.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 71 to 72 |
| 72 | 2.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 72 | 2.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 72-73 | 2.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 72 to 73 |
| 73 | 2.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 73-74 | 2.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 73 to 74 |
| 74 | 2.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 74-75 | 2.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 74 to 75 |
| 75 | 2.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 75-76 | 2.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 75 to 76 |
| 76 | 2.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 76-77 | 2.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 76 to 77 |
| 77 | 2.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 77-78 | 2.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 77 to 78 |
| 78 | 2.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 78-79 | 2.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 78 to 79 |
| 79 | 2.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 79-80 | 2.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 79 to 80 |
| 80 | 2.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 80-81 | 2.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 80 to 81 |
| 81 | 2.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 81-82 | 2.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 81 to 82 |
| 82 | 2.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 82-83 | 2.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 82 to 83 |
| 83 | 2.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 83-84 | 2.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 83 to 84 |
| 84 | 2.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 84-85 | 2.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 84 to 85 |
| 85 | 2.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 85-86 | 2.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 85 to 86 |
| 86 | 2.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 86-87 | 2.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 86 to 87 |
| 87 | 2.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 87-88 | 2.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 87 to 88 |
| 88 | 2.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 88-89 | 2.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 88 to 89 |
| 89 | 2.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 89-90 | 2.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 89 to 90 |
| 90 | 3.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 90-91 | 3.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 90 to 91 |
| 91 | 3.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 91-92 | 3.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 91 to 92 |
| 92 | 3.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 92-93 | 3.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 92 to 93 |
| 93 | 3.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 93-94 | 3.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 93 to 94 |
| 94 | 3.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 94-95 | 3.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 94 to 95 |
| 95 | 3.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 95-96 | 3.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 95 to 96 |
| 96 | 3.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 96-97 | 3.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 96 to 97 |
| 97 | 3.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 97-98 | 3.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 97 to 98 |
| 98 | 3.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 98-99 | 3.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 98 to 99 |
| 99 | 3.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 99-100 | 3.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 99 to 100 |
| 100 | 3.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 100-101 | 3.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 100 to 101 |
| 101 | 3.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 101 | 3.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 101-102 | 3.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 101 to 102 |
| 102 | 3.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 102 | 3.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 102-103 | 3.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 102 to 103 |
| 103 | 3.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 103 | 3.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 103-104 | 3.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 103 to 104 |
| 104 | 3.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 104 | 3.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 104-105 | 3.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 104 to 105 |
| 105 | 3.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 105 | 3.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 105-106 | 3.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 105 to 106 |
| 106 | 3.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 106 | 3.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 106-107 | 3.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 106 to 107 |
| 107 | 3.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 107 | 3.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 107-108 | 3.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 107 to 108 |
| 108 | 3.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 108 | 3.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 108-109 | 3.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 108 to 109 |
| 109 | 3.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 109 | 3.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 109-110 | 3.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 109 to 110 |
| 110 | 3.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 110 | 3.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 110-111 | 3.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 110 to 111 |
| 111 | 3.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 111 | 3.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 111-112 | 3.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 111 to 112 |
| 112 | 3.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 112 | 3.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 112-113 | 3.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame - 2 frames, 112 to 113 |
| 113 | 3.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 113 | 3.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 113 | 3.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 113 | 3.77s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 114 | 3.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 114 | 3.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 114 | 3.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 114 | 3.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 114 | 3.80s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 115 | 3.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 115 | 3.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 115 | 3.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 115 | 3.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 115 | 3.83s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 116 | 3.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 116 | 3.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 116 | 3.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 116 | 3.87s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 116 | 3.87s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 117 | 3.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 117 | 3.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 117 | 3.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 117 | 3.90s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 117 | 3.90s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 118 | 3.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 118 | 3.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 118 | 3.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 118 | 3.93s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 118 | 3.93s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 119 | 3.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 119 | 3.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 119 | 3.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 119 | 3.97s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 119 | 3.97s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 120 | 4.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 120 | 4.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 120 | 4.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 120 | 4.00s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 120 | 4.00s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 121 | 4.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 121 | 4.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 121 | 4.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 121 | 4.03s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 121 | 4.03s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 122 | 4.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 122 | 4.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 122 | 4.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 122 | 4.07s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 122 | 4.07s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 123 | 4.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 123 | 4.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 123 | 4.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 123 | 4.10s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 123 | 4.10s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 124 | 4.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 124 | 4.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 124 | 4.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 124 | 4.13s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 124 | 4.13s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 125 | 4.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 125 | 4.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 125 | 4.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 125 | 4.17s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 125 | 4.17s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 126 | 4.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 126 | 4.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 126 | 4.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 126 | 4.20s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 126 | 4.20s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 127 | 4.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 127 | 4.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 127 | 4.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 127 | 4.23s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 127 | 4.23s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 128 | 4.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 128 | 4.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 128 | 4.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 128 | 4.27s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 128 | 4.27s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 129 | 4.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 129 | 4.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 129 | 4.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 129 | 4.30s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 129 | 4.30s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 130 | 4.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 130 | 4.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 130 | 4.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 130 | 4.33s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 130 | 4.33s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 130 | 4.33s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 131 | 4.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 131 | 4.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 131 | 4.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 131 | 4.37s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 131 | 4.37s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 132 | 4.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 132 | 4.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 132 | 4.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 132 | 4.40s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 132 | 4.40s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 132 | 4.40s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 133 | 4.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 133 | 4.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 133 | 4.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 133 | 4.43s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 133 | 4.43s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 134 | 4.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 134 | 4.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 134 | 4.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 134 | 4.47s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 134 | 4.47s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 134 | 4.47s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 135 | 4.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 135 | 4.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 135 | 4.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 135 | 4.50s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 135 | 4.50s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 136 | 4.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 136 | 4.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 136 | 4.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 136 | 4.53s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 136 | 4.53s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 136 | 4.53s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 137 | 4.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 137 | 4.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 137 | 4.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 137 | 4.57s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 137 | 4.57s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 137 | 4.57s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 138 | 4.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 138 | 4.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 138 | 4.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 138 | 4.60s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 138 | 4.60s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 138 | 4.60s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 139 | 4.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 139 | 4.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 139 | 4.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 139 | 4.63s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 139 | 4.63s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 139 | 4.63s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 140 | 4.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 140 | 4.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 140 | 4.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 140 | 4.67s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 140 | 4.67s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 140 | 4.67s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 141 | 4.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 141 | 4.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 141 | 4.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 141 | 4.70s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 141 | 4.70s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 141 | 4.70s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 142 | 4.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 142 | 4.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 142 | 4.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 142 | 4.73s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 142 | 4.73s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 142 | 4.73s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 143 | 4.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 143 | 4.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 143 | 4.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 143 | 4.77s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 143 | 4.77s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 143 | 4.77s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 144 | 4.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 144 | 4.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 144 | 4.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 144 | 4.80s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 144 | 4.80s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 144 | 4.80s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 145 | 4.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 145 | 4.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 145 | 4.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 145 | 4.83s | 1 | 1.2 | camera.head_in_frame | no head found in frame |
| 145 | 4.83s | 1 | 1.2 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 145 | 4.83s | 1 | 1.2 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 146 | 4.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 146 | 4.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 146 | 4.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 146 | 4.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 146 | 4.87s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 146 | 4.87s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 147 | 4.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 147 | 4.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 147 | 4.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 147 | 4.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 147 | 4.90s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 147 | 4.90s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 148 | 4.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 148 | 4.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 148 | 4.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 148 | 4.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 148 | 4.93s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 148 | 4.93s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 149 | 4.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 149 | 4.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 149 | 4.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 149 | 4.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 149 | 4.97s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 149 | 4.97s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 150 | 5.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 150 | 5.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 150 | 5.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 150 | 5.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 150 | 5.00s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 150 | 5.00s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 151 | 5.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 151 | 5.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 151 | 5.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 151 | 5.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 151 | 5.03s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 151 | 5.03s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 152 | 5.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 152 | 5.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 152 | 5.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 152 | 5.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 152 | 5.07s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 152 | 5.07s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 153 | 5.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 153 | 5.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 153 | 5.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 153 | 5.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 153 | 5.10s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 153 | 5.10s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 154 | 5.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 154 | 5.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 154 | 5.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 154 | 5.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 154 | 5.13s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 154 | 5.13s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 155 | 5.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 155 | 5.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 155 | 5.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 155 | 5.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 155 | 5.17s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 155 | 5.17s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 156 | 5.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 156 | 5.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 156 | 5.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 156 | 5.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 156 | 5.20s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 156 | 5.20s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 157 | 5.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 157 | 5.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 157 | 5.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 157 | 5.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 157 | 5.23s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 157 | 5.23s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 158 | 5.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 158 | 5.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 158 | 5.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 158 | 5.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 158 | 5.27s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 158 | 5.27s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 159 | 5.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 159 | 5.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 159 | 5.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 159 | 5.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 159 | 5.30s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 159 | 5.30s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 160 | 5.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 160 | 5.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 160 | 5.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 160 | 5.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 160 | 5.33s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 160 | 5.33s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 161 | 5.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 161 | 5.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 161 | 5.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 161 | 5.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 161 | 5.37s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 161 | 5.37s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 162 | 5.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 162 | 5.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 162 | 5.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 162 | 5.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 162 | 5.40s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 162 | 5.40s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 163 | 5.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 163 | 5.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 163 | 5.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 163 | 5.43s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 163 | 5.43s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 164 | 5.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 164 | 5.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 164 | 5.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 164 | 5.47s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 164 | 5.47s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 165 | 5.50s | 1 | 1.3 | camera.face_at_edge | a face (265x209 px, 6 dark mark(s)) is cut by the right edge |
| 165 | 5.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 165 | 5.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 165 | 5.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 165 | 5.50s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 165 | 5.50s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 166 | 5.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 166 | 5.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 166 | 5.53s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 166 | 5.53s | 1 | 1.3 | camera.head_size | head is 7.0% of frame height, outside 8-60% |
| 166 | 5.53s | 1 | 1.3 | camera.head_size | head is 2.7% of frame height, outside 8-60% |
| 167 | 5.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 167 | 5.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 167 | 5.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 167 | 5.57s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 167 | 5.57s | 1 | 1.3 | camera.head_size | head is 7.0% of frame height, outside 8-60% |
| 168 | 5.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 168 | 5.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 168 | 5.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 168 | 5.60s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 168 | 5.60s | 1 | 1.3 | camera.head_size | head is 7.0% of frame height, outside 8-60% |
| 169 | 5.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 169 | 5.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 169 | 5.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 169 | 5.63s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 169 | 5.63s | 1 | 1.3 | camera.head_size | head is 7.0% of frame height, outside 8-60% |
| 170 | 5.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 170 | 5.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 170 | 5.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 170 | 5.67s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 170 | 5.67s | 1 | 1.3 | camera.head_size | head is 7.0% of frame height, outside 8-60% |
| 171 | 5.70s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 171 | 5.70s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 171 | 5.70s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 171 | 5.70s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 171 | 5.70s | 1 | 1.3 | camera.head_size | head is 7.0% of frame height, outside 8-60% |
| 172 | 5.73s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 172 | 5.73s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 172 | 5.73s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 172 | 5.73s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 172 | 5.73s | 1 | 1.3 | camera.head_size | head is 7.3% of frame height, outside 8-60% |
| 173 | 5.77s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 173 | 5.77s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 173 | 5.77s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 173 | 5.77s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 173 | 5.77s | 1 | 1.3 | camera.head_size | head is 7.0% of frame height, outside 8-60% |
| 174 | 5.80s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 174 | 5.80s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 174 | 5.80s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 174 | 5.80s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 174 | 5.80s | 1 | 1.3 | camera.head_size | head is 7.3% of frame height, outside 8-60% |
| 175 | 5.83s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 175 | 5.83s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 175 | 5.83s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 175 | 5.83s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 175 | 5.83s | 1 | 1.3 | camera.head_size | head is 6.9% of frame height, outside 8-60% |
| 176 | 5.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 176 | 5.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 176 | 5.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 176 | 5.87s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 176 | 5.87s | 1 | 1.3 | camera.head_size | head is 6.5% of frame height, outside 8-60% |
| 177 | 5.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 177 | 5.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 177 | 5.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 177 | 5.90s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 177 | 5.90s | 1 | 1.3 | camera.head_size | head is 4.1% of frame height, outside 8-60% |
| 178 | 5.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 178 | 5.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 178 | 5.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 178 | 5.93s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 178 | 5.93s | 1 | 1.3 | camera.head_size | head is 4.1% of frame height, outside 8-60% |
| 179 | 5.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 179 | 5.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 179 | 5.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 179 | 5.97s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 179 | 5.97s | 1 | 1.3 | camera.head_size | head is 6.2% of frame height, outside 8-60% |
| 180 | 6.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 180 | 6.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 180 | 6.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 180 | 6.00s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 180 | 6.00s | 1 | 1.3 | camera.head_size | head is 6.2% of frame height, outside 8-60% |
| 181 | 6.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 181 | 6.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 181 | 6.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 181 | 6.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 181 | 6.03s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 182 | 6.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 182 | 6.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 182 | 6.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 182 | 6.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 182 | 6.07s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 183 | 6.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 183 | 6.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 183 | 6.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 183 | 6.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 183 | 6.10s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 184 | 6.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 184 | 6.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 184 | 6.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 184 | 6.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 184 | 6.13s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 185 | 6.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 185 | 6.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 185 | 6.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 185 | 6.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 185 | 6.17s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 186 | 6.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 186 | 6.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 186 | 6.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 186 | 6.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 186 | 6.20s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 187 | 6.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 187 | 6.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 187 | 6.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 187 | 6.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 187 | 6.23s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 188 | 6.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 188 | 6.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 188 | 6.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 188 | 6.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 188 | 6.27s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 189 | 6.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 189 | 6.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 189 | 6.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 189 | 6.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 189 | 6.30s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 190 | 6.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 190 | 6.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 190 | 6.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 190 | 6.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 190 | 6.33s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 191 | 6.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 191 | 6.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 191 | 6.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 191 | 6.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 191 | 6.37s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 192 | 6.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 192 | 6.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 192 | 6.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 192 | 6.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 192 | 6.40s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 193 | 6.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 193 | 6.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 193 | 6.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 193 | 6.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 193 | 6.43s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 194 | 6.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 194 | 6.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 194 | 6.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 194 | 6.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 194 | 6.47s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 195 | 6.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 195 | 6.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 195 | 6.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 195 | 6.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 195 | 6.50s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 196 | 6.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 196 | 6.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 196 | 6.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 196 | 6.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 196 | 6.53s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 197 | 6.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 197 | 6.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 197 | 6.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 197 | 6.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 197 | 6.57s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 198 | 6.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 198 | 6.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 198 | 6.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 198 | 6.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 198 | 6.60s | 1 | 1.3 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 199 | 6.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 199 | 6.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 199 | 6.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 199 | 6.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 199-200 | 6.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 199 to 200 |
| 200 | 6.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 200 | 6.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 200 | 6.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 200-201 | 6.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 200 to 201 |
| 201 | 6.70s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 201 | 6.70s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 201 | 6.70s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 201-202 | 6.70s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 201 to 202 |
| 202 | 6.73s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 202 | 6.73s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 202 | 6.73s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 202-203 | 6.73s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 202 to 203 |
| 203 | 6.77s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 203 | 6.77s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 203 | 6.77s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 203-204 | 6.77s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 203 to 204 |
| 204 | 6.80s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 204 | 6.80s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 204 | 6.80s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 204-205 | 6.80s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 204 to 205 |
| 205 | 6.83s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 205 | 6.83s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 205 | 6.83s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 205-206 | 6.83s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 205 to 206 |
| 206 | 6.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 206 | 6.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 206 | 6.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 206-207 | 6.87s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 206 to 207 |
| 207 | 6.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 207 | 6.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 207 | 6.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 207-208 | 6.90s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 207 to 208 |
| 208 | 6.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 208 | 6.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 208 | 6.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 208-209 | 6.93s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 208 to 209 |
| 209 | 6.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 209 | 6.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 209 | 6.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 209 | 6.97s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 210 | 7.00s | 1 | 1.3 | camera.face_at_edge | a face (141x109 px, 6 dark mark(s)) is cut by the right edge |
| 210 | 7.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 210 | 7.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 210 | 7.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 210 | 7.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 210-211 | 7.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 210 to 211 |
| 211 | 7.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 211 | 7.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 211 | 7.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 211-212 | 7.03s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 211 to 212 |
| 212 | 7.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 212 | 7.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 212 | 7.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 212-213 | 7.07s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 212 to 213 |
| 213 | 7.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 213 | 7.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 213 | 7.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 213-214 | 7.10s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 213 to 214 |
| 214 | 7.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 214 | 7.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 214 | 7.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 214-215 | 7.13s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 214 to 215 |
| 215 | 7.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 215 | 7.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 215 | 7.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 215-216 | 7.17s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 215 to 216 |
| 216 | 7.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 216 | 7.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 216-217 | 7.20s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 216 to 217 |
| 217 | 7.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 217 | 7.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 217-218 | 7.23s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 217 to 218 |
| 218 | 7.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 218 | 7.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 218-219 | 7.27s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 218 to 219 |
| 219 | 7.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 219 | 7.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 219 | 7.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 219-220 | 7.30s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 219 to 220 |
| 220 | 7.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 220 | 7.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 220-221 | 7.33s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 220 to 221 |
| 221 | 7.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 221 | 7.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 221 | 7.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 221-222 | 7.37s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 221 to 222 |
| 222 | 7.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 222 | 7.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 222 | 7.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 222-223 | 7.40s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 222 to 223 |
| 223 | 7.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 223 | 7.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 223 | 7.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 223-224 | 7.43s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 223 to 224 |
| 224 | 7.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 224 | 7.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 224 | 7.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 224 | 7.47s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 225 | 7.50s | 1 | 1.3 | camera.face_at_edge | a face (121x125 px, 6 dark mark(s)) is cut by the right edge |
| 225 | 7.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 225 | 7.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 225 | 7.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 225 | 7.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 225-226 | 7.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 225 to 226 |
| 226 | 7.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 226 | 7.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 226 | 7.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 226-227 | 7.53s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 226 to 227 |
| 227 | 7.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 227 | 7.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 227 | 7.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 227-228 | 7.57s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 227 to 228 |
| 228 | 7.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 228 | 7.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 228 | 7.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 228-229 | 7.60s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 228 to 229 |
| 229 | 7.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 229 | 7.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 229 | 7.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 229-230 | 7.63s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 229 to 230 |
| 230 | 7.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 230 | 7.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 230 | 7.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame |
| 230-231 | 7.67s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 2 frames, 230 to 231 |
| 231 | 7.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 231 | 7.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 231 | 7.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 231-232 | 7.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 231 to 232 |
| 232 | 7.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 232 | 7.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 232 | 7.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 232-233 | 7.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 232 to 233 |
| 233 | 7.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 233 | 7.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 233 | 7.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 233-234 | 7.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 233 to 234 |
| 234 | 7.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 234 | 7.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 234 | 7.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 234-235 | 7.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 234 to 235 |
| 235 | 7.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 235 | 7.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 235 | 7.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 235-236 | 7.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 235 to 236 |
| 236 | 7.87s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 236 | 7.87s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 236 | 7.87s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 236-237 | 7.87s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 236 to 237 |
| 237 | 7.90s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 237 | 7.90s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 237 | 7.90s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 237-238 | 7.90s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 237 to 238 |
| 238 | 7.93s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 238 | 7.93s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 238 | 7.93s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 238-239 | 7.93s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 238 to 239 |
| 239 | 7.97s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 239 | 7.97s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 239 | 7.97s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 239 | 7.97s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 240 | 8.00s | 1 | 1.4 | camera.face_at_edge | a face (100x141 px, 6 dark mark(s)) is cut by the right edge |
| 240 | 8.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 240 | 8.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 240 | 8.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 240 | 8.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 240-241 | 8.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 240 to 241 |
| 241 | 8.03s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 241 | 8.03s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 241 | 8.03s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 241-242 | 8.03s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 241 to 242 |
| 242 | 8.07s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 242 | 8.07s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 242 | 8.07s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 242-243 | 8.07s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 242 to 243 |
| 243 | 8.10s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 243 | 8.10s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 243 | 8.10s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 243-244 | 8.10s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 243 to 244 |
| 244 | 8.13s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 244 | 8.13s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 244 | 8.13s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 244-245 | 8.13s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 244 to 245 |
| 245 | 8.17s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 245 | 8.17s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 245 | 8.17s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 245-246 | 8.17s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 245 to 246 |
| 246 | 8.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 246 | 8.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 246 | 8.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 246-247 | 8.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 246 to 247 |
| 247 | 8.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 247 | 8.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 247 | 8.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 247-248 | 8.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 247 to 248 |
| 248 | 8.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 248 | 8.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 248 | 8.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 248-249 | 8.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 248 to 249 |
| 249 | 8.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 249 | 8.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 249 | 8.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 249-250 | 8.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 249 to 250 |
| 250 | 8.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 250 | 8.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 250 | 8.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 250-251 | 8.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 250 to 251 |
| 251 | 8.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 251 | 8.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 251 | 8.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 251-252 | 8.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 251 to 252 |
| 252 | 8.40s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 252 | 8.40s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 252 | 8.40s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 252-253 | 8.40s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 252 to 253 |
| 253 | 8.43s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 253 | 8.43s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 253 | 8.43s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 253-254 | 8.43s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 253 to 254 |
| 254 | 8.47s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 254 | 8.47s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 254 | 8.47s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 254 | 8.47s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 255 | 8.50s | 1 | 1.4 | camera.face_at_edge | a face (89x142 px, 4 dark mark(s)) is cut by the right edge |
| 255 | 8.50s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 255 | 8.50s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 255 | 8.50s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 255 | 8.50s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 255 | 8.50s | 1 | 1.4 | camera.head_size | head is 7.8% of frame height, outside 8-60% |
| 256 | 8.53s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 256 | 8.53s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 256 | 8.53s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 256 | 8.53s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 256 | 8.53s | 1 | 1.4 | camera.head_size | head is 7.9% of frame height, outside 8-60% |
| 257 | 8.57s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 257 | 8.57s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 257 | 8.57s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 257 | 8.57s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 257 | 8.57s | 1 | 1.4 | camera.head_size | head is 7.9% of frame height, outside 8-60% |
| 258 | 8.60s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 258 | 8.60s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 258 | 8.60s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 258 | 8.60s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 258 | 8.60s | 1 | 1.4 | camera.head_size | head is 8.0% of frame height, outside 8-60% |
| 259 | 8.63s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 259 | 8.63s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 259 | 8.63s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 259 | 8.63s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 259 | 8.63s | 1 | 1.4 | camera.head_size | head is 8.0% of frame height, outside 8-60% |
| 260 | 8.67s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 260 | 8.67s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 260 | 8.67s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 260-261 | 8.67s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 260 to 261 |
| 261 | 8.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 261 | 8.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 261-262 | 8.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 261 to 262 |
| 262 | 8.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 262 | 8.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 262-263 | 8.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 262 to 263 |
| 263 | 8.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 263 | 8.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 263-264 | 8.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 263 to 264 |
| 264 | 8.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 264 | 8.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 264-265 | 8.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 264 to 265 |
| 265 | 8.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 265 | 8.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 265-266 | 8.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 265 to 266 |
| 266 | 8.87s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 266-267 | 8.87s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 266 to 267 |
| 267 | 8.90s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 267-268 | 8.90s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 267 to 268 |
| 268 | 8.93s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 268-269 | 8.93s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 268 to 269 |
| 269 | 8.97s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 269-270 | 8.97s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 269 to 270 |
| 270 | 9.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 270-271 | 9.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 270 to 271 |
| 271 | 9.03s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 271-272 | 9.03s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 271 to 272 |
| 272 | 9.07s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 272-273 | 9.07s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 272 to 273 |
| 273 | 9.10s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 273-274 | 9.10s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 273 to 274 |
| 274 | 9.13s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 274-275 | 9.13s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 2 frames, 274 to 275 |
| 275 | 9.17s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 275 | 9.17s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 276 | 9.20s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 276 | 9.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 276 | 9.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 276 | 9.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 277 | 9.23s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 277 | 9.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 277 | 9.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 277 | 9.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 278 | 9.27s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 278 | 9.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 278 | 9.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 278 | 9.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 279 | 9.30s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 279 | 9.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 279 | 9.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 279 | 9.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 280 | 9.33s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 280 | 9.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 280 | 9.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 280 | 9.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 281 | 9.37s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 281 | 9.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 281 | 9.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 281 | 9.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 282 | 9.40s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 282 | 9.40s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 282 | 9.40s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 282 | 9.40s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 283 | 9.43s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 283 | 9.43s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 283 | 9.43s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 283 | 9.43s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 284 | 9.47s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 284 | 9.47s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 284 | 9.47s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 284 | 9.47s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 285 | 9.50s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 285 | 9.50s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 285 | 9.50s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 286 | 9.53s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 286 | 9.53s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 286 | 9.53s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 287 | 9.57s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 287 | 9.57s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 287 | 9.57s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 288 | 9.60s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 288 | 9.60s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 288 | 9.60s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 289 | 9.63s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 289 | 9.63s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 289 | 9.63s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 290 | 9.67s | 1 | 1.4 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 290 | 9.67s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 290 | 9.67s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 290 | 9.67s | 1 | 1.4 | camera.head_size | head is 3.8% of frame height, outside 8-60% |
| 291 | 9.70s | 1 | 1.4 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 291 | 9.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 291 | 9.70s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 291 | 9.70s | 1 | 1.4 | camera.head_size | head is 4.0% of frame height, outside 8-60% |
| 292 | 9.73s | 1 | 1.4 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 292 | 9.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 292 | 9.73s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 292 | 9.73s | 1 | 1.4 | camera.head_size | head is 3.9% of frame height, outside 8-60% |
| 293 | 9.77s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 293 | 9.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 293 | 9.77s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 293 | 9.77s | 1 | 1.4 | camera.head_size | head is 3.9% of frame height, outside 8-60% |
| 294 | 9.80s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 294 | 9.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 294 | 9.80s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 294 | 9.80s | 1 | 1.4 | camera.head_size | head is 4.0% of frame height, outside 8-60% |
| 295 | 9.83s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 295 | 9.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 295 | 9.83s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 295 | 9.83s | 1 | 1.4 | camera.head_size | head is 4.1% of frame height, outside 8-60% |
| 296 | 9.87s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 296 | 9.87s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 296 | 9.87s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 296 | 9.87s | 1 | 1.4 | camera.head_size | head is 4.1% of frame height, outside 8-60% |
| 297 | 9.90s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 297 | 9.90s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 297 | 9.90s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 297 | 9.90s | 1 | 1.4 | camera.head_size | head is 4.2% of frame height, outside 8-60% |
| 298 | 9.93s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 298 | 9.93s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 298 | 9.93s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 298 | 9.93s | 1 | 1.4 | camera.head_size | head is 4.3% of frame height, outside 8-60% |
| 299 | 9.97s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 299 | 9.97s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 299 | 9.97s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 299 | 9.97s | 1 | 1.4 | camera.head_size | head is 4.4% of frame height, outside 8-60% |
| 300 | 10.00s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 300 | 10.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 300 | 10.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 300 | 10.00s | 1 | 1.4 | camera.head_size | head is 4.5% of frame height, outside 8-60% |
| 301 | 10.03s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 301 | 10.03s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 301 | 10.03s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 301 | 10.03s | 1 | 1.4 | camera.head_size | head is 4.5% of frame height, outside 8-60% |
| 302 | 10.07s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 302 | 10.07s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 302 | 10.07s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 302 | 10.07s | 1 | 1.4 | camera.head_size | head is 4.7% of frame height, outside 8-60% |
| 303 | 10.10s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 303 | 10.10s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 303 | 10.10s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 303 | 10.10s | 1 | 1.4 | camera.head_size | head is 4.8% of frame height, outside 8-60% |
| 304 | 10.13s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 304 | 10.13s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 304 | 10.13s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 304 | 10.13s | 1 | 1.4 | camera.head_size | head is 4.8% of frame height, outside 8-60% |
| 305 | 10.17s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 305 | 10.17s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 305 | 10.17s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 305 | 10.17s | 1 | 1.4 | camera.head_size | head is 4.9% of frame height, outside 8-60% |
| 306 | 10.20s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 306 | 10.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 306 | 10.20s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 306 | 10.20s | 1 | 1.4 | camera.head_size | head is 5.0% of frame height, outside 8-60% |
| 307 | 10.23s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 307 | 10.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 307 | 10.23s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 307 | 10.23s | 1 | 1.4 | camera.head_size | head is 5.0% of frame height, outside 8-60% |
| 308 | 10.27s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 308 | 10.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 308 | 10.27s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 308 | 10.27s | 1 | 1.4 | camera.head_size | head is 5.1% of frame height, outside 8-60% |
| 309 | 10.30s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 309 | 10.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 309 | 10.30s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 309 | 10.30s | 1 | 1.4 | camera.head_size | head is 5.2% of frame height, outside 8-60% |
| 310 | 10.33s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 310 | 10.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 310 | 10.33s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 310 | 10.33s | 1 | 1.4 | camera.head_size | head is 5.2% of frame height, outside 8-60% |
| 311 | 10.37s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 311 | 10.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 311 | 10.37s | 1 | 1.4 | camera.head_in_frame | no head found in frame |
| 311 | 10.37s | 1 | 1.4 | camera.head_size | head is 5.3% of frame height, outside 8-60% |
| 312 | 10.40s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 312 | 10.40s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 312 | 10.40s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 312 | 10.40s | 1 | 1.5 | camera.head_size | head is 5.3% of frame height, outside 8-60% |
| 313 | 10.43s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 313 | 10.43s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 313 | 10.43s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 313 | 10.43s | 1 | 1.5 | camera.head_size | head is 5.4% of frame height, outside 8-60% |
| 314 | 10.47s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 314 | 10.47s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 314 | 10.47s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 314 | 10.47s | 1 | 1.5 | camera.head_size | head is 5.5% of frame height, outside 8-60% |
| 315 | 10.50s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 315 | 10.50s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 315 | 10.50s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 315 | 10.50s | 1 | 1.5 | camera.head_size | head is 5.5% of frame height, outside 8-60% |
| 316 | 10.53s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 316 | 10.53s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 316 | 10.53s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 316 | 10.53s | 1 | 1.5 | camera.head_size | head is 5.5% of frame height, outside 8-60% |
| 317 | 10.57s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 317 | 10.57s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 317 | 10.57s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 317 | 10.57s | 1 | 1.5 | camera.head_size | head is 5.9% of frame height, outside 8-60% |
| 318 | 10.60s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 318 | 10.60s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 318 | 10.60s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 318 | 10.60s | 1 | 1.5 | camera.head_size | head is 5.9% of frame height, outside 8-60% |
| 319 | 10.63s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 319 | 10.63s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 319 | 10.63s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 319 | 10.63s | 1 | 1.5 | camera.head_size | head is 5.9% of frame height, outside 8-60% |
| 320 | 10.67s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 320 | 10.67s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 320 | 10.67s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 320 | 10.67s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 320 | 10.67s | 1 | 1.5 | camera.head_size | head is 5.9% of frame height, outside 8-60% |
| 321 | 10.70s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 321 | 10.70s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 321 | 10.70s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 321 | 10.70s | 1 | 1.5 | camera.head_size | head is 5.9% of frame height, outside 8-60% |
| 322 | 10.73s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 322 | 10.73s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 322 | 10.73s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 322 | 10.73s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 323 | 10.77s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 323 | 10.77s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 323 | 10.77s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 323 | 10.77s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 324 | 10.80s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 324 | 10.80s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 324 | 10.80s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 324 | 10.80s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 325 | 10.83s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 325 | 10.83s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 325 | 10.83s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 325 | 10.83s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 326 | 10.87s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 326 | 10.87s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 326 | 10.87s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 326 | 10.87s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 327 | 10.90s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 327 | 10.90s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 327 | 10.90s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 327 | 10.90s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 328 | 10.93s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 328 | 10.93s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 328 | 10.93s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 328 | 10.93s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 329 | 10.97s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 329 | 10.97s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 329 | 10.97s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 329 | 10.97s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 330 | 11.00s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 330 | 11.00s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 330 | 11.00s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 330 | 11.00s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 331 | 11.03s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 331 | 11.03s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 331 | 11.03s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 331 | 11.03s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 332 | 11.07s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 332 | 11.07s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 332 | 11.07s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 332 | 11.07s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 333 | 11.10s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 333 | 11.10s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 333 | 11.10s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 333 | 11.10s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 334 | 11.13s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 334 | 11.13s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 334 | 11.13s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 334 | 11.13s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 335 | 11.17s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 335 | 11.17s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 335 | 11.17s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 335 | 11.17s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 336 | 11.20s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 336 | 11.20s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 336 | 11.20s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 336 | 11.20s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 337 | 11.23s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 337 | 11.23s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 337 | 11.23s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 337 | 11.23s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 338 | 11.27s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 338 | 11.27s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 338 | 11.27s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 338 | 11.27s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 339 | 11.30s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 339 | 11.30s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 339 | 11.30s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 339 | 11.30s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 340 | 11.33s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 340 | 11.33s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 340 | 11.33s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 340 | 11.33s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 341 | 11.37s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 341 | 11.37s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 341 | 11.37s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 341 | 11.37s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 342 | 11.40s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 342 | 11.40s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 342 | 11.40s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 342 | 11.40s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 343 | 11.43s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 343 | 11.43s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 343 | 11.43s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 343 | 11.43s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 344 | 11.47s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 344 | 11.47s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 344 | 11.47s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 344 | 11.47s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 345 | 11.50s | 1 | 1.5 | camera.face_at_edge | a face (145x199 px, 6 dark mark(s)) is cut by the left edge |
| 345 | 11.50s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 345 | 11.50s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 345 | 11.50s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 345 | 11.50s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 346 | 11.53s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 346 | 11.53s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 346 | 11.53s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 346 | 11.53s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 347 | 11.57s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 347 | 11.57s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 347 | 11.57s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 347 | 11.57s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 348 | 11.60s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 348 | 11.60s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 348 | 11.60s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 348 | 11.60s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 349 | 11.63s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 349 | 11.63s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 349 | 11.63s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 349 | 11.63s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 350 | 11.67s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 350 | 11.67s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 350 | 11.67s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 350 | 11.67s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 351 | 11.70s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 351 | 11.70s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 351 | 11.70s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 351 | 11.70s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 352 | 11.73s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 352 | 11.73s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 352 | 11.73s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 352 | 11.73s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 353 | 11.77s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 353 | 11.77s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 353 | 11.77s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 353 | 11.77s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 354 | 11.80s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 354 | 11.80s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 354 | 11.80s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 354 | 11.80s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 355 | 11.83s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 355 | 11.83s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 355 | 11.83s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 355 | 11.83s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 356 | 11.87s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 356 | 11.87s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 356 | 11.87s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 356 | 11.87s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 357 | 11.90s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 357 | 11.90s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 357 | 11.90s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 357 | 11.90s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 358 | 11.93s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 358 | 11.93s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 358 | 11.93s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 358 | 11.93s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 359 | 11.97s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 359 | 11.97s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 359 | 11.97s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 359 | 11.97s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 360 | 12.00s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 360 | 12.00s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 360 | 12.00s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 360 | 12.00s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 361 | 12.03s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 361 | 12.03s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 361 | 12.03s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 361 | 12.03s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 362 | 12.07s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 362 | 12.07s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 362 | 12.07s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 362 | 12.07s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 363 | 12.10s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 363 | 12.10s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 363 | 12.10s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 363 | 12.10s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 364 | 12.13s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 364 | 12.13s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 364 | 12.13s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 364 | 12.13s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 365 | 12.17s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 365 | 12.17s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 365 | 12.17s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 365 | 12.17s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 366 | 12.20s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 366 | 12.20s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 366 | 12.20s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 366 | 12.20s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 367 | 12.23s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 367 | 12.23s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 367 | 12.23s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 367 | 12.23s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 368 | 12.27s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 368 | 12.27s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 368 | 12.27s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 368 | 12.27s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 369 | 12.30s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 369 | 12.30s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 369 | 12.30s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 369 | 12.30s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 370 | 12.33s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 370 | 12.33s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 370 | 12.33s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 370 | 12.33s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 371 | 12.37s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 371 | 12.37s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 371 | 12.37s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 371 | 12.37s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 372 | 12.40s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 372 | 12.40s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 372 | 12.40s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 372 | 12.40s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 373 | 12.43s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 373 | 12.43s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 373 | 12.43s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 373 | 12.43s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 374 | 12.47s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 374 | 12.47s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 374 | 12.47s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 374 | 12.47s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 375 | 12.50s | 1 | 1.5 | camera.face_at_edge | a face (120x181 px, 5 dark mark(s)) is cut by the left edge |
| 375 | 12.50s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 375 | 12.50s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 375 | 12.50s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 375 | 12.50s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 375 | 12.50s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 376 | 12.53s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 376 | 12.53s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 376 | 12.53s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 376 | 12.53s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 376 | 12.53s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 377 | 12.57s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 377 | 12.57s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 377 | 12.57s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 377 | 12.57s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 377 | 12.57s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 378 | 12.60s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 378 | 12.60s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 378 | 12.60s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 378 | 12.60s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 379 | 12.63s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 379 | 12.63s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 379 | 12.63s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 379 | 12.63s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 380 | 12.67s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 380 | 12.67s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 380 | 12.67s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 380 | 12.67s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 381 | 12.70s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 381 | 12.70s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 381 | 12.70s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 381 | 12.70s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 382 | 12.73s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 382 | 12.73s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 382 | 12.73s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 382 | 12.73s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 383 | 12.77s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 383 | 12.77s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 383 | 12.77s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 383 | 12.77s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 384 | 12.80s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 384 | 12.80s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 384 | 12.80s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 384 | 12.80s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 384 | 12.80s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 385 | 12.83s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 385 | 12.83s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 385 | 12.83s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 385 | 12.83s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 385 | 12.83s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 386 | 12.87s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 386 | 12.87s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 386 | 12.87s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 386 | 12.87s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 387 | 12.90s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 387 | 12.90s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 387 | 12.90s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 387 | 12.90s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 387 | 12.90s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 388 | 12.93s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 388 | 12.93s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 388 | 12.93s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 388-389 | 12.93s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 388 to 389 |
| 389 | 12.97s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 389 | 12.97s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 389 | 12.97s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 390 | 13.00s | 1 | 1.5 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 390 | 13.00s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 390 | 13.00s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 390-391 | 13.00s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 390 to 391 |
| 391 | 13.03s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 391-392 | 13.03s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 391 to 392 |
| 392 | 13.07s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 392-393 | 13.07s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 392 to 393 |
| 393 | 13.10s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 393-394 | 13.10s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 393 to 394 |
| 394 | 13.13s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 394-395 | 13.13s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 394 to 395 |
| 395 | 13.17s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 395-396 | 13.17s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 395 to 396 |
| 396 | 13.20s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 396-397 | 13.20s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 396 to 397 |
| 397 | 13.23s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 397-398 | 13.23s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 397 to 398 |
| 398 | 13.27s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 398-399 | 13.27s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 2 frames, 398 to 399 |
| 399 | 13.30s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 399-400 | 13.30s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 399 to 400 |
| 400 | 13.33s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 400-401 | 13.33s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 400 to 401 |
| 401 | 13.37s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 401-402 | 13.37s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 401 to 402 |
| 402 | 13.40s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 402 | 13.40s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 403 | 13.43s | 1 | 1.6 | animation.frozen | no part of the picture moved for 40 frames (max 12) |
| 403 | 13.43s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 403 | 13.43s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 403-404 | 13.43s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 403 to 404 |
| 404 | 13.47s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 404-405 | 13.47s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 404 to 405 |
| 405 | 13.50s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 405-406 | 13.50s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 405 to 406 |
| 406 | 13.53s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 406-407 | 13.53s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 406 to 407 |
| 407 | 13.57s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 407-408 | 13.57s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 407 to 408 |
| 408 | 13.60s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 408-409 | 13.60s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 408 to 409 |
| 409 | 13.63s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 409-410 | 13.63s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 409 to 410 |
| 410 | 13.67s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 410-411 | 13.67s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 410 to 411 |
| 411 | 13.70s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 411-412 | 13.70s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 411 to 412 |
| 412 | 13.73s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 412-413 | 13.73s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 412 to 413 |
| 413 | 13.77s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 413-414 | 13.77s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 413 to 414 |
| 414 | 13.80s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 414-415 | 13.80s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 414 to 415 |
| 415 | 13.83s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 415-416 | 13.83s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 415 to 416 |
| 416 | 13.87s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 416-417 | 13.87s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 416 to 417 |
| 417 | 13.90s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 417-418 | 13.90s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 417 to 418 |
| 418 | 13.93s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 418-419 | 13.93s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 418 to 419 |
| 419 | 13.97s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 419-420 | 13.97s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 419 to 420 |
| 420 | 14.00s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 420-421 | 14.00s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 420 to 421 |
| 421-422 | 14.03s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 421 to 422 |
| 422-423 | 14.07s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 422 to 423 |
| 423-424 | 14.10s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 423 to 424 |
| 424-425 | 14.13s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 424 to 425 |
| 425-426 | 14.17s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 425 to 426 |
| 426-427 | 14.20s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 426 to 427 |
| 427-428 | 14.23s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 427 to 428 |
| 428-429 | 14.27s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 428 to 429 |
| 429-430 | 14.30s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 429 to 430 |
| 430-431 | 14.33s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 430 to 431 |
| 431-432 | 14.37s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 431 to 432 |
| 432-433 | 14.40s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 432 to 433 |
| 433-434 | 14.43s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 433 to 434 |
| 434-435 | 14.47s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 434 to 435 |
| 435-436 | 14.50s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 435 to 436 |
| 436-437 | 14.53s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 436 to 437 |
| 437-438 | 14.57s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 437 to 438 |
| 438-439 | 14.60s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 438 to 439 |
| 439-440 | 14.63s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 439 to 440 |
| 440-441 | 14.67s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 440 to 441 |
| 441-442 | 14.70s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 441 to 442 |
| 442 | 14.73s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 443 | 14.77s | 1 | 1.6 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 443 | 14.77s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 443-444 | 14.77s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 443 to 444 |
| 444-445 | 14.80s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 444 to 445 |
| 445-446 | 14.83s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 445 to 446 |
| 446-447 | 14.87s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 446 to 447 |
| 447-448 | 14.90s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 447 to 448 |
| 448-449 | 14.93s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 448 to 449 |
| 449-450 | 14.97s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 449 to 450 |
| 450-451 | 15.00s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 2 frames, 450 to 451 |
| 451-455 | 15.03s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 5 frames, 451 to 455 |
| 455 | 15.17s | 1 | 1.6 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 456 | 15.20s | 1 | 1.6 | camera.head_in_frame | no head found in frame |
| 456 | 15.20s | 1 | 1.6 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 457 | 15.23s | 1 | 1.7 | animation.frozen | no part of the picture moved for 40 frames (max 12) |
| 457 | 15.23s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 457 | 15.23s | 1 | 1.7 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 458 | 15.27s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 458 | 15.27s | 1 | 1.7 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 459 | 15.30s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 459 | 15.30s | 1 | 1.7 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 460 | 15.33s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 460 | 15.33s | 1 | 1.7 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 461 | 15.37s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 461 | 15.37s | 1 | 1.7 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 462 | 15.40s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 462 | 15.40s | 1 | 1.7 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 463 | 15.43s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 463 | 15.43s | 1 | 1.7 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 464 | 15.47s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 464 | 15.47s | 1 | 1.7 | camera.head_size | head is 6.5% of frame height, outside 8-60% |
| 465 | 15.50s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 465 | 15.50s | 1 | 1.7 | camera.head_size | head is 6.6% of frame height, outside 8-60% |
| 466 | 15.53s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 466 | 15.53s | 1 | 1.7 | camera.head_size | head is 6.7% of frame height, outside 8-60% |
| 467 | 15.57s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 467 | 15.57s | 1 | 1.7 | camera.head_size | head is 7.9% of frame height, outside 8-60% |
| 468-470 | 15.60s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 3 frames, 468 to 470 |
| 470-471 | 15.67s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 470 to 471 |
| 471-472 | 15.70s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 471 to 472 |
| 472-473 | 15.73s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 472 to 473 |
| 473-474 | 15.77s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 473 to 474 |
| 474-475 | 15.80s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 474 to 475 |
| 475-476 | 15.83s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 475 to 476 |
| 476-477 | 15.87s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 476 to 477 |
| 477-478 | 15.90s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 477 to 478 |
| 478-479 | 15.93s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 478 to 479 |
| 479-480 | 15.97s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 479 to 480 |
| 480-481 | 16.00s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 480 to 481 |
| 481-482 | 16.03s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 481 to 482 |
| 482-483 | 16.07s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 482 to 483 |
| 483-484 | 16.10s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 483 to 484 |
| 484-485 | 16.13s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 484 to 485 |
| 485-486 | 16.17s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 485 to 486 |
| 486-487 | 16.20s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 486 to 487 |
| 487-488 | 16.23s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 487 to 488 |
| 488-489 | 16.27s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 488 to 489 |
| 489-490 | 16.30s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 489 to 490 |
| 490-491 | 16.33s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 490 to 491 |
| 491-492 | 16.37s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 491 to 492 |
| 492-493 | 16.40s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 492 to 493 |
| 493-494 | 16.43s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 493 to 494 |
| 494-495 | 16.47s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 494 to 495 |
| 495-496 | 16.50s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 495 to 496 |
| 496 | 16.53s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 497 | 16.57s | 1 | 1.7 | animation.frozen | no part of the picture moved for 40 frames (max 12) |
| 497 | 16.57s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 497-498 | 16.57s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 497 to 498 |
| 498-499 | 16.60s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 498 to 499 |
| 499-500 | 16.63s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 499 to 500 |
| 500-501 | 16.67s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 500 to 501 |
| 501-502 | 16.70s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 501 to 502 |
| 502-503 | 16.73s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 502 to 503 |
| 503-504 | 16.77s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 503 to 504 |
| 504-505 | 16.80s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 504 to 505 |
| 505-506 | 16.83s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 505 to 506 |
| 506-507 | 16.87s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 506 to 507 |
| 507-508 | 16.90s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 507 to 508 |
| 508-509 | 16.93s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 508 to 509 |
| 509-510 | 16.97s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 509 to 510 |
| 510-511 | 17.00s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 510 to 511 |
| 511-512 | 17.03s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 511 to 512 |
| 512-513 | 17.07s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 512 to 513 |
| 513-514 | 17.10s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 513 to 514 |
| 514-515 | 17.13s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 514 to 515 |
| 515-516 | 17.17s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 515 to 516 |
| 516-517 | 17.20s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 516 to 517 |
| 517-518 | 17.23s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 517 to 518 |
| 518-519 | 17.27s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 518 to 519 |
| 519-520 | 17.30s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 519 to 520 |
| 520-521 | 17.33s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 2 frames, 520 to 521 |
| 521-536 | 17.37s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 16 frames, 521 to 536 |
| 537 | 17.90s | 1 | 1.7 | animation.frozen | no part of the picture moved for 26 frames (max 12) |
| 537-569 | 17.90s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 33 frames, 537 to 569 |
| 570 | 19.00s | 1 | 1.8 | camera.face_at_edge | a face (296x177 px, 3 dark mark(s)) is cut by the left edge |
| 570-584 | 19.00s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 15 frames, 570 to 584 |
| 585 | 19.50s | 1 | 1.8 | camera.face_at_edge | a face (297x175 px, 3 dark mark(s)) is cut by the left edge |
| 585-595 | 19.50s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 11 frames, 585 to 595 |
| 596 | 19.87s | 1 | 1.8 | animation.frozen | no part of the picture moved for 17 frames (max 12) |
| 596-599 | 19.87s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 4 frames, 596 to 599 |
| 600 | 20.00s | 1 | 1.8 | camera.face_at_edge | a face (297x175 px, 3 dark mark(s)) is cut by the left edge |
| 600-614 | 20.00s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 15 frames, 600 to 614 |
| 615 | 20.50s | 1 | 1.8 | camera.face_at_edge | a face (297x176 px, 3 dark mark(s)) is cut by the left edge |
| 615-631 | 20.50s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 17 frames, 615 to 631 |
| 632 | 21.07s | 1 | 1.8 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 632-634 | 21.07s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 3 frames, 632 to 634 |
| 655 | 21.83s | 2 | 2.1 | animation.frozen | no part of the picture moved for 35 frames (max 12) |
| 690 | 23.00s | 2 | 2.1 | animation.frozen | no part of the picture moved for 25 frames (max 12) |
| 735 | 24.50s | 2 | 2.2 | camera.face_at_edge | a face (303x291 px, 2 dark mark(s)) is cut by the right edge |
| 750 | 25.00s | 2 | 2.2 | camera.face_at_edge | a face (252x304 px, 2 dark mark(s)) is cut by the right edge |
| 895 | 29.83s | 2 | 2.4 | animation.frozen | no part of the picture moved for 20 frames (max 12) |
| 923 | 30.77s | 2 | 2.5 | animation.frozen | no part of the picture moved for 15 frames (max 12) |
| 964 | 32.13s | 2 | 2.5 | animation.frozen | no part of the picture moved for 21 frames (max 12) |
| 1005 | 33.50s | 2 | 2.5 | camera.face_at_edge | a face (289x242 px, 8 dark mark(s)) is cut by the left edge |
| 1008 | 33.60s | 2 | 2.6 | animation.frozen | no part of the picture moved for 17 frames (max 12) |
| 1020 | 34.00s | 2 | 2.6 | camera.face_at_edge | a face (289x243 px, 8 dark mark(s)) is cut by the left edge |
| 1025 | 34.17s | 2 | 2.6 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 1035 | 34.50s | 2 | 2.6 | camera.face_at_edge | a face (289x243 px, 8 dark mark(s)) is cut by the left edge |
| 1050 | 35.00s | 2 | 2.6 | camera.face_at_edge | a face (289x243 px, 8 dark mark(s)) is cut by the left edge |
| 1065 | 35.50s | 2 | 2.6 | camera.face_at_edge | a face (289x243 px, 8 dark mark(s)) is cut by the left edge |
| 1080 | 36.00s | 2 | 2.6 | camera.face_at_edge | a face (395x536 px, 3 dark mark(s)) is cut by the right edge |
| 1080 | 36.00s | 2 | 2.6 | camera.face_at_edge | a face (283x646 px, 3 dark mark(s)) is cut by the left edge |
| 1161 | 38.70s | 3 | 3.1 | animation.frozen | no part of the picture moved for 18 frames (max 12) |
| 1179 | 39.30s | 3 | 3.1 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 1233 | 41.10s | 3 | 3.1 | animation.frozen | no part of the picture moved for 14 frames (max 12) |
| 1267 | 42.23s | 3 | 3.2 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 1300 | 43.33s | 3 | 3.2 | animation.frozen | no part of the picture moved for 26 frames (max 12) |
| 1329 | 44.30s | 3 | 3.3 | animation.frozen | no part of the picture moved for 22 frames (max 12) |
| 1369 | 45.63s | 3 | 3.3 | animation.frozen | no part of the picture moved for 12 frames (max 12) |
| 1395 | 46.50s | 3 | 3.4 | camera.face_at_edge | a face (386x444 px, 5 dark mark(s)) is cut by the left and top edge |
| 1410 | 47.00s | 3 | 3.4 | camera.face_at_edge | a face (377x442 px, 4 dark mark(s)) is cut by the left and top edge |
| 1425 | 47.50s | 3 | 3.4 | camera.face_at_edge | a face (365x437 px, 4 dark mark(s)) is cut by the left and top edge |
| 1440 | 48.00s | 3 | 3.4 | camera.face_at_edge | a face (354x440 px, 4 dark mark(s)) is cut by the left and top edge |
| 1455 | 48.50s | 3 | 3.4 | camera.face_at_edge | a face (348x445 px, 4 dark mark(s)) is cut by the left and top edge |
| 1630 | 54.33s | 3 | 3.6 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 1656 | 55.20s | 3 | 3.7 | animation.frozen | no part of the picture moved for 35 frames (max 12) |
| 1694 | 56.47s | 3 | 3.7 | animation.frozen | no part of the picture moved for 35 frames (max 12) |
| 1725 | 57.50s | 3 | 3.7 | camera.face_at_edge | a face (279x173 px, 2 dark mark(s)) is cut by the right edge |
| 1725 | 57.50s | 3 | 3.7 | camera.face_at_edge | a face (678x365 px, 7 dark mark(s)) is cut by the right and bottom edge |
| 1740 | 58.00s | 3 | 3.8 | camera.face_at_edge | a face (279x167 px, 2 dark mark(s)) is cut by the right edge |
| 1740 | 58.00s | 3 | 3.8 | camera.face_at_edge | a face (678x370 px, 6 dark mark(s)) is cut by the right and bottom edge |
| 1755 | 58.50s | 3 | 3.8 | camera.face_at_edge | a face (279x164 px, 2 dark mark(s)) is cut by the right edge |
| 1755 | 58.50s | 3 | 3.8 | camera.face_at_edge | a face (678x372 px, 6 dark mark(s)) is cut by the right and bottom edge |
| 1770 | 59.00s | 3 | 3.8 | camera.face_at_edge | a face (280x164 px, 2 dark mark(s)) is cut by the right edge |
| 1770 | 59.00s | 3 | 3.8 | camera.face_at_edge | a face (678x370 px, 7 dark mark(s)) is cut by the right and bottom edge |
| 1785 | 59.50s | 3 | 3.8 | camera.face_at_edge | a face (279x169 px, 2 dark mark(s)) is cut by the right edge |
| 1785 | 59.50s | 3 | 3.8 | camera.face_at_edge | a face (678x365 px, 7 dark mark(s)) is cut by the right and bottom edge |
| 1800 | 60.00s | 3 | 3.8 | camera.face_at_edge | a face (260x182 px, 9 dark mark(s)) is cut by the left edge |
| 1806 | 60.20s | 3 | 3.9 | animation.frozen | no part of the picture moved for 30 frames (max 12) |
| 1815 | 60.50s | 3 | 3.9 | camera.face_at_edge | a face (260x182 px, 9 dark mark(s)) is cut by the left edge |
| 1830 | 61.00s | 3 | 3.9 | camera.face_at_edge | a face (260x183 px, 9 dark mark(s)) is cut by the left edge |
| 1838 | 61.27s | 3 | 3.9 | animation.frozen | no part of the picture moved for 14 frames (max 12) |
| 1845 | 61.50s | 3 | 3.9 | camera.face_at_edge | a face (260x183 px, 9 dark mark(s)) is cut by the left edge |
| 1853 | 61.77s | 3 | 3.9 | animation.frozen | no part of the picture moved for 17 frames (max 12) |
| 1860 | 62.00s | 3 | 3.9 | camera.face_at_edge | a face (260x182 px, 9 dark mark(s)) is cut by the left edge |
| 1950 | 65.00s | 3 | 3.10 | camera.face_at_edge | a face (292x302 px, 6 dark mark(s)) is cut by the right edge |
| 1965 | 65.50s | 3 | 3.10 | camera.face_at_edge | a face (233x230 px, 7 dark mark(s)) is cut by the right edge |
| 1980 | 66.00s | 4 | 4.1 | camera.face_at_edge | a face (233x230 px, 6 dark mark(s)) is cut by the right edge |
| 1995 | 66.50s | 4 | 4.1 | camera.face_at_edge | a face (232x234 px, 6 dark mark(s)) is cut by the right edge |
| 2010 | 67.00s | 4 | 4.2 | camera.face_at_edge | a face (232x239 px, 6 dark mark(s)) is cut by the right edge |
| 2025 | 67.50s | 4 | 4.2 | camera.face_at_edge | a face (230x240 px, 6 dark mark(s)) is cut by the right edge |
| 2040 | 68.00s | 4 | 4.2 | camera.face_at_edge | a face (230x244 px, 5 dark mark(s)) is cut by the right edge |
| 2055 | 68.50s | 4 | 4.2 | camera.face_at_edge | a face (244x234 px, 4 dark mark(s)) is cut by the right edge |
| 2070 | 69.00s | 4 | 4.2 | camera.face_at_edge | a face (192x147 px, 8 dark mark(s)) is cut by the right edge |
| 2085 | 69.50s | 4 | 4.3 | camera.face_at_edge | a face (192x147 px, 8 dark mark(s)) is cut by the right edge |
| 2100 | 70.00s | 4 | 4.3 | camera.face_at_edge | a face (192x147 px, 8 dark mark(s)) is cut by the right edge |
| 2115 | 70.50s | 4 | 4.3 | camera.face_at_edge | a face (192x147 px, 8 dark mark(s)) is cut by the right edge |
| 2145 | 71.50s | 4 | 4.4 | camera.face_at_edge | a face (100x148 px, 4 dark mark(s)) is cut by the left edge |
| 2160 | 72.00s | 4 | 4.4 | camera.face_at_edge | a face (150x152 px, 3 dark mark(s)) is cut by the left edge |
| 2175 | 72.50s | 4 | 4.4 | camera.face_at_edge | a face (120x137 px, 6 dark mark(s)) is cut by the left edge |
| 2190 | 73.00s | 4 | 4.4 | camera.face_at_edge | a face (120x136 px, 6 dark mark(s)) is cut by the left edge |
| 2200 | 73.33s | 4 | 4.5a | animation.frozen | no part of the picture moved for 26 frames (max 12) |
| 2205 | 73.50s | 4 | 4.5a | camera.face_at_edge | a face (113x94 px, 6 dark mark(s)) is cut by the left edge |
| 2220 | 74.00s | 4 | 4.5a | camera.face_at_edge | a face (110x96 px, 6 dark mark(s)) is cut by the left edge |
| 2235 | 74.50s | 4 | 4.5a | camera.face_at_edge | a face (109x87 px, 8 dark mark(s)) is cut by the left edge |
| 2250 | 75.00s | 4 | 4.5a | camera.face_at_edge | a face (108x86 px, 8 dark mark(s)) is cut by the left edge |
| 2265 | 75.50s | 4 | 4.5a | camera.face_at_edge | a face (133x125 px, 2 dark mark(s)) is cut by the right edge |
| 2280 | 76.00s | 4 | 4.5b | camera.face_at_edge | a face (133x125 px, 2 dark mark(s)) is cut by the right edge |
| 2295 | 76.50s | 4 | 4.5b | camera.face_at_edge | a face (133x125 px, 2 dark mark(s)) is cut by the right edge |
| 2350 | 78.33s | 5 | 5.1 | animation.frozen | no part of the picture moved for 38 frames (max 12) |
| 2390 | 79.67s | 5 | 5.1 | animation.frozen | no part of the picture moved for 38 frames (max 12) |
| 2610 | 87.00s | 5 | 5.5 | camera.face_at_edge | a face (398x333 px, 8 dark mark(s)) is cut by the left edge |
| 2625 | 87.50s | 5 | 5.5 | camera.face_at_edge | a face (398x332 px, 8 dark mark(s)) is cut by the left edge |
| 2640 | 88.00s | 5 | 5.5 | camera.face_at_edge | a face (398x332 px, 8 dark mark(s)) is cut by the left edge |
| 2655 | 88.50s | 5 | 5.5 | camera.face_at_edge | a face (398x332 px, 8 dark mark(s)) is cut by the left edge |
| 2700 | 90.00s | 5 | 5.6 | camera.face_at_edge | a face (233x370 px, 4 dark mark(s)) is cut by the left edge |
| 2711 | 90.37s | 5 | 5.6 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 2715 | 90.50s | 5 | 5.6 | camera.face_at_edge | a face (233x369 px, 4 dark mark(s)) is cut by the left edge |
| 2932 | 97.73s | 6 | 6.3 | animation.frozen | no part of the picture moved for 20 frames (max 12) |
| 2970 | 99.00s | 6 | 6.4 | camera.face_at_edge | a face (235x216 px, 7 dark mark(s)) is cut by the left edge |
| 2985 | 99.50s | 6 | 6.4 | camera.face_at_edge | a face (231x217 px, 7 dark mark(s)) is cut by the left edge |
| 3000 | 100.00s | 6 | 6.4 | camera.face_at_edge | a face (229x218 px, 6 dark mark(s)) is cut by the left edge |
| 3009 | 100.30s | 6 | 6.4 | animation.frozen | no part of the picture moved for 37 frames (max 12) |
| 3015 | 100.50s | 6 | 6.4 | camera.face_at_edge | a face (229x217 px, 6 dark mark(s)) is cut by the left edge |
| 3030 | 101.00s | 6 | 6.4 | camera.face_at_edge | a face (229x218 px, 6 dark mark(s)) is cut by the left edge |
| 3120 | 104.00s | 7 | 7.1 | camera.face_at_edge | a face (113x122 px, 5 dark mark(s)) is cut by the left edge |
| 3135 | 104.50s | 7 | 7.1 | camera.face_at_edge | a face (114x123 px, 5 dark mark(s)) is cut by the left edge |
| 3154 | 105.13s | 7 | 7.2 | animation.frozen | no part of the picture moved for 19 frames (max 12) |
| 3210 | 107.00s | 7 | 7.3 | camera.face_at_edge | a face (308x250 px, 10 dark mark(s)) is cut by the left edge |
| 3210 | 107.00s | 7 | 7.3 | camera.face_at_edge | a face (202x245 px, 6 dark mark(s)) is cut by the right edge |
| 3214 | 107.13s | 7 | 7.3 | animation.frozen | no part of the picture moved for 26 frames (max 12) |
| 3225 | 107.50s | 7 | 7.3 | camera.face_at_edge | a face (308x249 px, 10 dark mark(s)) is cut by the left edge |
| 3225 | 107.50s | 7 | 7.3 | camera.face_at_edge | a face (202x246 px, 6 dark mark(s)) is cut by the right edge |
| 3240 | 108.00s | 7 | 7.3 | camera.face_at_edge | a face (185x385 px, 4 dark mark(s)) is cut by the left edge |
| 3255 | 108.50s | 7 | 7.4 | camera.face_at_edge | a face (185x384 px, 4 dark mark(s)) is cut by the left edge |
| 3270 | 109.00s | 7 | 7.4 | camera.face_at_edge | a face (185x385 px, 4 dark mark(s)) is cut by the left edge |
| 3277 | 109.23s | 7 | 7.4 | animation.frozen | no part of the picture moved for 16 frames (max 12) |
| 3285 | 109.50s | 7 | 7.4 | camera.face_at_edge | a face (184x386 px, 4 dark mark(s)) is cut by the left edge |
| 3300 | 110.00s | 7 | 7.5 | animation.frozen | no part of the picture moved for 16 frames (max 12) |
| 3300 | 110.00s | 7 | 7.5 | camera.face_at_edge | a face (182x388 px, 4 dark mark(s)) is cut by the left edge |
| 3315 | 110.50s | 7 | 7.5 | camera.face_at_edge | a face (181x390 px, 4 dark mark(s)) is cut by the left edge |
| 3330 | 111.00s | 7 | 7.5 | camera.face_at_edge | a face (180x392 px, 3 dark mark(s)) is cut by the left edge |
| 3345 | 111.50s | 7 | 7.5 | camera.face_at_edge | a face (178x393 px, 3 dark mark(s)) is cut by the left edge |
| 3360 | 112.00s | 7 | 7.5 | camera.face_at_edge | a face (177x395 px, 3 dark mark(s)) is cut by the left edge |
| 3375 | 112.50s | 7 | 7.5 | camera.face_at_edge | a face (175x397 px, 3 dark mark(s)) is cut by the left edge |
| 3390 | 113.00s | 7 | 7.6 | camera.face_at_edge | a face (174x398 px, 2 dark mark(s)) is cut by the left edge |
| 3400 | 113.33s | 7 | 7.6 | animation.frozen | no part of the picture moved for 18 frames (max 12) |
| 3405 | 113.50s | 7 | 7.6 | camera.face_at_edge | a face (173x399 px, 2 dark mark(s)) is cut by the left edge |
| 3420 | 114.00s | 7 | 7.6 | camera.face_at_edge | a face (173x400 px, 2 dark mark(s)) is cut by the left edge |
| 3540 | 118.00s | 8 | 8.1 | camera.face_at_edge | a face (326x618 px, 4 dark mark(s)) is cut by the left edge |
| 3555 | 118.50s | 8 | 8.2 | camera.face_at_edge | a face (327x626 px, 4 dark mark(s)) is cut by the left edge |
| 3570 | 119.00s | 8 | 8.2 | camera.face_at_edge | a face (330x637 px, 4 dark mark(s)) is cut by the left edge |
| 3585 | 119.50s | 8 | 8.2 | camera.face_at_edge | a face (333x648 px, 4 dark mark(s)) is cut by the left edge |
| 3722 | 124.07s | 8 | 8.3 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 3735 | 124.50s | 8 | 8.3 | animation.frozen | no part of the picture moved for 14 frames (max 12) |
| 3833 | 127.77s | 8 | 8.4 | animation.frozen | no part of the picture moved for 22 frames (max 12) |

## Domains this run did not cover

- camcheck: not run this time. The check itself printed: "camcheck: not run - it imports /tmp/tl_fin.mjs which this runner does not build". A skip is not a pass.
- density: not run this time. The check itself printed: "Called `getInputProps()` on the server. This function is not available server-side and has returned an empty object.". A skip is not a pass.
- facecheck: not run this time. The check itself printed: "Called `getInputProps()` on the server. This function is not available server-side and has returned an empty object.". A skip is not a pass.
- head_s3: not run this time. The check itself printed: "head check failed on scene 3. The check printed:". A skip is not a pass.
- head_s6: not run this time. The check itself printed: "head check failed on scene 6. The check printed:". A skip is not a pass.

## Domains this run did not cover, and why

- `physics.contact`, `physics.overlap`, `physics.floating`, `physics.prop_follows`, `animation.prop_pop`,
  `camera.body_in_frame`, `camera.caption_over_face`: these need the per-character ID pass over the render,
  which the repo has never built. The repo's own `tools/checks/review.py` lists them as "needs the ID pass".
  They were not run and must not be read as passed.
- `camera.head_in_frame` measures the top edge only. The left and right edges are covered by
  `camera.face_at_edge` on the dense frames, which is a candidate detector: every hit needs an eye on it.
- The four-way review (Gate 2 in RULES.md) is not this run. This is the automated half of it.
