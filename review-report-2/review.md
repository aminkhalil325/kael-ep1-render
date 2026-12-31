# Review of the cut

3855 frames, 128.51 s at 30 fps.

## Domains

| domain | result | failures |
|---|---|---|
| animation.frozen | FAIL | 41 |
| logic.captions | FAIL | 5 |
| camera.head_in_frame (scene 1) | FAIL | 715 |
| camera.face_at_edge | FAIL | 268 |
| camcheck | pass | 0 |
| density | pass | 0 |
| facecheck | pass | 0 |
| probe | pass | 0 |

## Every error, by frame (541)

| frame | time | scene | shot | check | what is wrong |
|---|---|---|---|---|---|
| 1-164 | 0.03s | 1 | 1.1 | camera.head_in_frame | no head found in frame - 164 frames, 1 to 164 |
| 165 | 5.50s | 1 | 1.3 | camera.face_at_edge | a pale face-sized region (79501 px) is cut by the right edge |
| 165-179 | 5.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 15 frames, 165 to 179 |
| 180 | 6.00s | 1 | 1.3 | camera.face_at_edge | a pale face-sized region (4693 px) is cut by the left edge |
| 180-194 | 6.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 15 frames, 180 to 194 |
| 195 | 6.50s | 1 | 1.3 | camera.face_at_edge | a pale face-sized region (4538 px) is cut by the left edge |
| 195-209 | 6.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 15 frames, 195 to 209 |
| 210 | 7.00s | 1 | 1.3 | camera.face_at_edge | a pale face-sized region (22925 px) is cut by the right edge |
| 210-224 | 7.00s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 15 frames, 210 to 224 |
| 225 | 7.50s | 1 | 1.3 | camera.face_at_edge | a pale face-sized region (21847 px) is cut by the right edge |
| 225-239 | 7.50s | 1 | 1.3 | camera.head_in_frame | no head found in frame - 15 frames, 225 to 239 |
| 240 | 8.00s | 1 | 1.4 | camera.face_at_edge | a pale face-sized region (19065 px) is cut by the right edge |
| 240 | 8.00s | 1 | 1.4 | camera.face_at_edge | a pale face-sized region (8291 px) is cut by the left edge |
| 240-254 | 8.00s | 1 | 1.4 | camera.head_in_frame | no head found in frame - 15 frames, 240 to 254 |
| 255 | 8.50s | 1 | 1.4 | camera.face_at_edge | a pale face-sized region (16666 px) is cut by the right edge |
| 255 | 8.50s | 1 | 1.4 | camera.face_at_edge | a pale face-sized region (4041 px) is cut by the left edge |
| 255 | 8.50s | 1 | 1.4 | camera.face_at_edge | a pale face-sized region (3481 px) is cut by the left edge |
| 255-256 | 8.50s | 1 | 1.4 | camera.head_size | head is 7.9% of frame height, outside 8-60% - 2 frames, 255 to 256 |
| 257-260 | 8.57s | 1 | 1.4 | camera.head_size | head is 8.0% of frame height, outside 8-60% - 4 frames, 257 to 260 |
| 276-290 | 9.20s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% - 15 frames, 276 to 290 |
| 291 | 9.70s | 1 | 1.4 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 292 | 9.73s | 1 | 1.4 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 292 | 9.73s | 1 | 1.4 | camera.head_size | head is 3.9% of frame height, outside 8-60% |
| 293 | 9.77s | 1 | 1.4 | camera.head_in_frame | top of head 0.3% from the top edge, needs 2% |
| 293 | 9.77s | 1 | 1.4 | camera.head_size | head is 4.0% of frame height, outside 8-60% |
| 294 | 9.80s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 294 | 9.80s | 1 | 1.4 | camera.head_size | head is 4.0% of frame height, outside 8-60% |
| 295 | 9.83s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 295 | 9.83s | 1 | 1.4 | camera.head_size | head is 4.1% of frame height, outside 8-60% |
| 296 | 9.87s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 296 | 9.87s | 1 | 1.4 | camera.head_size | head is 4.2% of frame height, outside 8-60% |
| 297 | 9.90s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 297 | 9.90s | 1 | 1.4 | camera.head_size | head is 4.2% of frame height, outside 8-60% |
| 298 | 9.93s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 298 | 9.93s | 1 | 1.4 | camera.head_size | head is 4.3% of frame height, outside 8-60% |
| 299 | 9.97s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 299 | 9.97s | 1 | 1.4 | camera.head_size | head is 4.4% of frame height, outside 8-60% |
| 300 | 10.00s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 300 | 10.00s | 1 | 1.4 | camera.head_size | head is 4.5% of frame height, outside 8-60% |
| 301 | 10.03s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 301 | 10.03s | 1 | 1.4 | camera.head_size | head is 4.6% of frame height, outside 8-60% |
| 302 | 10.07s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 302 | 10.07s | 1 | 1.4 | camera.head_size | head is 4.7% of frame height, outside 8-60% |
| 303 | 10.10s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 303 | 10.10s | 1 | 1.4 | camera.head_size | head is 4.7% of frame height, outside 8-60% |
| 304 | 10.13s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 304 | 10.13s | 1 | 1.4 | camera.head_size | head is 4.8% of frame height, outside 8-60% |
| 305 | 10.17s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 305 | 10.17s | 1 | 1.4 | camera.head_size | head is 4.9% of frame height, outside 8-60% |
| 306 | 10.20s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 306 | 10.20s | 1 | 1.4 | camera.head_size | head is 5.0% of frame height, outside 8-60% |
| 307 | 10.23s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 307 | 10.23s | 1 | 1.4 | camera.head_size | head is 5.1% of frame height, outside 8-60% |
| 308 | 10.27s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 308 | 10.27s | 1 | 1.4 | camera.head_size | head is 5.1% of frame height, outside 8-60% |
| 309 | 10.30s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 309 | 10.30s | 1 | 1.4 | camera.head_size | head is 5.2% of frame height, outside 8-60% |
| 310 | 10.33s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 310 | 10.33s | 1 | 1.4 | camera.head_size | head is 5.3% of frame height, outside 8-60% |
| 311 | 10.37s | 1 | 1.4 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 311 | 10.37s | 1 | 1.4 | camera.head_size | head is 5.3% of frame height, outside 8-60% |
| 312 | 10.40s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 312 | 10.40s | 1 | 1.5 | camera.head_size | head is 5.4% of frame height, outside 8-60% |
| 313 | 10.43s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 313 | 10.43s | 1 | 1.5 | camera.head_size | head is 5.4% of frame height, outside 8-60% |
| 314 | 10.47s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 314 | 10.47s | 1 | 1.5 | camera.head_size | head is 5.5% of frame height, outside 8-60% |
| 315 | 10.50s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 315 | 10.50s | 1 | 1.5 | camera.head_size | head is 5.5% of frame height, outside 8-60% |
| 316 | 10.53s | 1 | 1.5 | camera.head_in_frame | top of head 0.4% from the top edge, needs 2% |
| 316 | 10.53s | 1 | 1.5 | camera.head_size | head is 5.6% of frame height, outside 8-60% |
| 317 | 10.57s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 317 | 10.57s | 1 | 1.5 | camera.head_size | head is 5.9% of frame height, outside 8-60% |
| 318 | 10.60s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 318 | 10.60s | 1 | 1.5 | camera.head_size | head is 5.9% of frame height, outside 8-60% |
| 319 | 10.63s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 319 | 10.63s | 1 | 1.5 | camera.head_size | head is 5.9% of frame height, outside 8-60% |
| 320 | 10.67s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 320 | 10.67s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 321 | 10.70s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 321 | 10.70s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 322 | 10.73s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 322 | 10.73s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 323 | 10.77s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 323 | 10.77s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 324 | 10.80s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 324 | 10.80s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 325 | 10.83s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 325 | 10.83s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 326 | 10.87s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 326 | 10.87s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 327 | 10.90s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 327 | 10.90s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 328 | 10.93s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 328 | 10.93s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 329 | 10.97s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 329 | 10.97s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 330 | 11.00s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 330 | 11.00s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 331 | 11.03s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 331 | 11.03s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 332 | 11.07s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 332 | 11.07s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 333 | 11.10s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 333 | 11.10s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 334 | 11.13s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 334 | 11.13s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 335 | 11.17s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 335 | 11.17s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 336 | 11.20s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 336 | 11.20s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 337 | 11.23s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 337 | 11.23s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 338 | 11.27s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 338 | 11.27s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 339 | 11.30s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 339 | 11.30s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 340 | 11.33s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 340 | 11.33s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 341 | 11.37s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 341 | 11.37s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 342 | 11.40s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 342 | 11.40s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 343 | 11.43s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 343 | 11.43s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 344 | 11.47s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 344 | 11.47s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 345 | 11.50s | 1 | 1.5 | camera.face_at_edge | a pale face-sized region (45871 px) is cut by the left edge |
| 345 | 11.50s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 345 | 11.50s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 346 | 11.53s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 346 | 11.53s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 347 | 11.57s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 347 | 11.57s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 348 | 11.60s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 348 | 11.60s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 349 | 11.63s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 349 | 11.63s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 350 | 11.67s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 350 | 11.67s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 351 | 11.70s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 351 | 11.70s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 352 | 11.73s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 352 | 11.73s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 353 | 11.77s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 353 | 11.77s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 354 | 11.80s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 354 | 11.80s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 355 | 11.83s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 355 | 11.83s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 356 | 11.87s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 356 | 11.87s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 357 | 11.90s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 357 | 11.90s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 358 | 11.93s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 358 | 11.93s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 359 | 11.97s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 359 | 11.97s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 360 | 12.00s | 1 | 1.5 | camera.face_at_edge | a pale face-sized region (13892 px) is cut by the left edge |
| 360 | 12.00s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 360 | 12.00s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 361 | 12.03s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 361 | 12.03s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 362 | 12.07s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 362 | 12.07s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 363 | 12.10s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 363 | 12.10s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 364 | 12.13s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 364 | 12.13s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 365 | 12.17s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 365 | 12.17s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 366 | 12.20s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 366 | 12.20s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 367 | 12.23s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 367 | 12.23s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 368 | 12.27s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 368 | 12.27s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 369 | 12.30s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 369 | 12.30s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 370 | 12.33s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 370 | 12.33s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 371 | 12.37s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 371 | 12.37s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 372 | 12.40s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 372 | 12.40s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 373 | 12.43s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 373 | 12.43s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 374 | 12.47s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 374 | 12.47s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 375 | 12.50s | 1 | 1.5 | camera.face_at_edge | a pale face-sized region (33111 px) is cut by the left edge |
| 375 | 12.50s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 375 | 12.50s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 376 | 12.53s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 376 | 12.53s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 377 | 12.57s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 377 | 12.57s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 378 | 12.60s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 378 | 12.60s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 379 | 12.63s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 379 | 12.63s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 380 | 12.67s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 380 | 12.67s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 381 | 12.70s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 381 | 12.70s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 382 | 12.73s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 382 | 12.73s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 383 | 12.77s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 383 | 12.77s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 384 | 12.80s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 384 | 12.80s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 385 | 12.83s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 385 | 12.83s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 386 | 12.87s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 386 | 12.87s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 387 | 12.90s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 387 | 12.90s | 1 | 1.5 | camera.head_size | head is 6.0% of frame height, outside 8-60% |
| 388 | 12.93s | 1 | 1.5 | camera.head_in_frame | top of head 0.1% from the top edge, needs 2% |
| 389 | 12.97s | 1 | 1.5 | camera.head_in_frame | no head found in frame |
| 390 | 13.00s | 1 | 1.5 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 390 | 13.00s | 1 | 1.5 | camera.face_at_edge | a pale face-sized region (615541 px) is cut by the left and right edge |
| 390 | 13.00s | 1 | 1.5 | camera.face_at_edge | a pale face-sized region (4177 px) is cut by the left edge |
| 390 | 13.00s | 1 | 1.5 | camera.face_at_edge | a pale face-sized region (500660 px) is cut by the left and right and bottom edge |
| 390-404 | 13.00s | 1 | 1.5 | camera.head_in_frame | no head found in frame - 15 frames, 390 to 404 |
| 405 | 13.50s | 1 | 1.6 | animation.frozen | no part of the picture moved for 38 frames (max 12) |
| 405 | 13.50s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (615361 px) is cut by the left and right edge |
| 405 | 13.50s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (4113 px) is cut by the left edge |
| 405 | 13.50s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (500582 px) is cut by the left and right and bottom edge |
| 405-419 | 13.50s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 15 frames, 405 to 419 |
| 420 | 14.00s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (615341 px) is cut by the left and right edge |
| 420 | 14.00s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (4113 px) is cut by the left edge |
| 420 | 14.00s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (500565 px) is cut by the left and right and bottom edge |
| 420-434 | 14.00s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 15 frames, 420 to 434 |
| 435 | 14.50s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (615312 px) is cut by the left and right edge |
| 435 | 14.50s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (4113 px) is cut by the left edge |
| 435 | 14.50s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (500573 px) is cut by the left and right and bottom edge |
| 435-449 | 14.50s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 15 frames, 435 to 449 |
| 450 | 15.00s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (271815 px) is cut by the left and right edge |
| 450 | 15.00s | 1 | 1.6 | camera.face_at_edge | a pale face-sized region (121069 px) is cut by the right edge |
| 450-458 | 15.00s | 1 | 1.6 | camera.head_in_frame | no head found in frame - 9 frames, 450 to 458 |
| 459 | 15.30s | 1 | 1.7 | animation.frozen | no part of the picture moved for 38 frames (max 12) |
| 459-464 | 15.30s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 6 frames, 459 to 464 |
| 465 | 15.50s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (271773 px) is cut by the left and right edge |
| 465 | 15.50s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (121005 px) is cut by the right edge |
| 465-479 | 15.50s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 15 frames, 465 to 479 |
| 480 | 16.00s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (271756 px) is cut by the left and right edge |
| 480 | 16.00s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (121005 px) is cut by the right edge |
| 480-494 | 16.00s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 15 frames, 480 to 494 |
| 495 | 16.50s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (271769 px) is cut by the left and right edge |
| 495 | 16.50s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (121005 px) is cut by the right edge |
| 495-498 | 16.50s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 4 frames, 495 to 498 |
| 499 | 16.63s | 1 | 1.7 | animation.frozen | no part of the picture moved for 38 frames (max 12) |
| 499-509 | 16.63s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 11 frames, 499 to 509 |
| 510 | 17.00s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (271756 px) is cut by the left and right edge |
| 510 | 17.00s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (121005 px) is cut by the right edge |
| 510-524 | 17.00s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 15 frames, 510 to 524 |
| 525 | 17.50s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (271761 px) is cut by the left and right edge |
| 525 | 17.50s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (121025 px) is cut by the right edge |
| 525-538 | 17.50s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 14 frames, 525 to 538 |
| 539 | 17.97s | 1 | 1.7 | animation.frozen | no part of the picture moved for 24 frames (max 12) |
| 539 | 17.97s | 1 | 1.7 | camera.head_in_frame | no head found in frame |
| 540 | 18.00s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (271724 px) is cut by the left and right edge |
| 540 | 18.00s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (121025 px) is cut by the right edge |
| 540-554 | 18.00s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 15 frames, 540 to 554 |
| 555 | 18.50s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (271748 px) is cut by the left and right edge |
| 555 | 18.50s | 1 | 1.7 | camera.face_at_edge | a pale face-sized region (120995 px) is cut by the right edge |
| 555-569 | 18.50s | 1 | 1.7 | camera.head_in_frame | no head found in frame - 15 frames, 555 to 569 |
| 570 | 19.00s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (3144 px) is cut by the right edge |
| 570 | 19.00s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (77625 px) is cut by the left edge |
| 570-584 | 19.00s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 15 frames, 570 to 584 |
| 585 | 19.50s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (3315 px) is cut by the right edge |
| 585 | 19.50s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (77217 px) is cut by the left edge |
| 585-595 | 19.50s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 11 frames, 585 to 595 |
| 596 | 19.87s | 1 | 1.8 | animation.frozen | no part of the picture moved for 17 frames (max 12) |
| 596-599 | 19.87s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 4 frames, 596 to 599 |
| 600 | 20.00s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (3250 px) is cut by the right edge |
| 600 | 20.00s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (77135 px) is cut by the left edge |
| 600-614 | 20.00s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 15 frames, 600 to 614 |
| 615 | 20.50s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (3268 px) is cut by the right edge |
| 615 | 20.50s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (77536 px) is cut by the left edge |
| 615-629 | 20.50s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 15 frames, 615 to 629 |
| 630 | 21.00s | 1 | 1.8 | camera.face_at_edge | a pale face-sized region (236658 px) is cut by the left and right edge |
| 630-631 | 21.00s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 2 frames, 630 to 631 |
| 632 | 21.07s | 1 | 1.8 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 632-634 | 21.07s | 1 | 1.8 | camera.head_in_frame | no head found in frame - 3 frames, 632 to 634 |
| 645 | 21.50s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (236940 px) is cut by the left and right edge |
| 658 | 21.93s | 2 | 2.1 | animation.frozen | no part of the picture moved for 32 frames (max 12) |
| 660 | 22.00s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (236751 px) is cut by the left and right edge |
| 675 | 22.50s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (236358 px) is cut by the left and right edge |
| 690 | 23.00s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (236199 px) is cut by the left and right edge |
| 692 | 23.07s | 2 | 2.1 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 705 | 23.50s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (236380 px) is cut by the left and right edge |
| 720 | 24.00s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (41829 px) is cut by the right edge |
| 720 | 24.00s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (3924 px) is cut by the left edge |
| 720 | 24.00s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (9847 px) is cut by the left edge |
| 720 | 24.00s | 2 | 2.1 | camera.face_at_edge | a pale face-sized region (24651 px) is cut by the right edge |
| 735 | 24.50s | 2 | 2.2 | camera.face_at_edge | a pale face-sized region (79314 px) is cut by the right edge |
| 735 | 24.50s | 2 | 2.2 | camera.face_at_edge | a pale face-sized region (29044 px) is cut by the left edge |
| 750 | 25.00s | 2 | 2.2 | camera.face_at_edge | a pale face-sized region (96513 px) is cut by the right edge |
| 750 | 25.00s | 2 | 2.2 | camera.face_at_edge | a pale face-sized region (83520 px) is cut by the left edge |
| 765 | 25.50s | 2 | 2.2 | camera.face_at_edge | a pale face-sized region (208381 px) is cut by the left and right edge |
| 780 | 26.00s | 2 | 2.2 | camera.face_at_edge | a pale face-sized region (228131 px) is cut by the left and right edge |
| 795 | 26.50s | 2 | 2.2 | camera.face_at_edge | a pale face-sized region (27155 px) is cut by the left edge |
| 810 | 27.00s | 2 | 2.3 | camera.face_at_edge | a pale face-sized region (14038 px) is cut by the left edge |
| 810 | 27.00s | 2 | 2.3 | camera.face_at_edge | a pale face-sized region (6187 px) is cut by the right edge |
| 825 | 27.50s | 2 | 2.3 | camera.face_at_edge | a pale face-sized region (24895 px) is cut by the right edge |
| 840 | 28.00s | 2 | 2.3 | camera.face_at_edge | a pale face-sized region (5250 px) is cut by the right edge |
| 840 | 28.00s | 2 | 2.3 | camera.face_at_edge | a pale face-sized region (9341 px) is cut by the left edge |
| 840 | 28.00s | 2 | 2.3 | camera.face_at_edge | a pale face-sized region (35468 px) is cut by the right edge |
| 855 | 28.50s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (33323 px) is cut by the left edge |
| 855 | 28.50s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (18297 px) is cut by the right edge |
| 870 | 29.00s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (30347 px) is cut by the left edge |
| 870 | 29.00s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (18885 px) is cut by the right edge |
| 885 | 29.50s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (26502 px) is cut by the left edge |
| 885 | 29.50s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (19750 px) is cut by the right edge |
| 895 | 29.83s | 2 | 2.4 | animation.frozen | no part of the picture moved for 20 frames (max 12) |
| 900 | 30.00s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (23635 px) is cut by the left edge |
| 900 | 30.00s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (20310 px) is cut by the right edge |
| 915 | 30.50s | 2 | 2.4 | camera.face_at_edge | a pale face-sized region (12237 px) is cut by the right edge |
| 923 | 30.77s | 2 | 2.5 | animation.frozen | no part of the picture moved for 15 frames (max 12) |
| 930 | 31.00s | 2 | 2.5 | camera.face_at_edge | a pale face-sized region (12239 px) is cut by the right edge |
| 945 | 31.50s | 2 | 2.5 | camera.face_at_edge | a pale face-sized region (12239 px) is cut by the right edge |
| 960 | 32.00s | 2 | 2.5 | camera.face_at_edge | a pale face-sized region (12123 px) is cut by the right edge |
| 964 | 32.13s | 2 | 2.5 | animation.frozen | no part of the picture moved for 21 frames (max 12) |
| 975 | 32.50s | 2 | 2.5 | camera.face_at_edge | a pale face-sized region (12142 px) is cut by the right edge |
| 990 | 33.00s | 2 | 2.5 | camera.face_at_edge | a pale face-sized region (12165 px) is cut by the right edge |
| 1005 | 33.50s | 2 | 2.5 | camera.face_at_edge | a pale face-sized region (6653 px) is cut by the right edge |
| 1005 | 33.50s | 2 | 2.5 | camera.face_at_edge | a pale face-sized region (116665 px) is cut by the left edge |
| 1007 | 33.57s | 2 | 2.6 | logic.caption_swap | caption state lasted 1 frames before changing (min 4) |
| 1008 | 33.60s | 2 | 2.6 | animation.frozen | no part of the picture moved for 17 frames (max 12) |
| 1020 | 34.00s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (6652 px) is cut by the right edge |
| 1020 | 34.00s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (116668 px) is cut by the left edge |
| 1025 | 34.17s | 2 | 2.6 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 1035 | 34.50s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (6667 px) is cut by the right edge |
| 1035 | 34.50s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (116629 px) is cut by the left edge |
| 1050 | 35.00s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (6670 px) is cut by the right edge |
| 1050 | 35.00s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (116681 px) is cut by the left edge |
| 1065 | 35.50s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (6671 px) is cut by the right edge |
| 1065 | 35.50s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (116674 px) is cut by the left edge |
| 1080 | 36.00s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (61023 px) is cut by the right edge |
| 1080 | 36.00s | 2 | 2.6 | camera.face_at_edge | a pale face-sized region (313534 px) is cut by the left edge |
| 1095 | 36.50s | 2 | 2.7 | camera.face_at_edge | a pale face-sized region (151261 px) is cut by the right edge |
| 1095 | 36.50s | 2 | 2.7 | camera.face_at_edge | a pale face-sized region (17327 px) is cut by the left edge |
| 1110 | 37.00s | 2 | 2.7 | camera.face_at_edge | a pale face-sized region (195509 px) is cut by the left and right edge |
| 1125 | 37.50s | 2 | 2.7 | camera.face_at_edge | a pale face-sized region (208323 px) is cut by the left and right edge |
| 1138 | 37.93s | 2 | 2.7 | logic.caption_swap | caption state lasted 1 frames before changing (min 4) |
| 1140 | 38.00s | 2 | 2.7 | camera.face_at_edge | a pale face-sized region (219875 px) is cut by the left and right edge |
| 1161 | 38.70s | 3 | 3.1 | animation.frozen | no part of the picture moved for 18 frames (max 12) |
| 1179 | 39.30s | 3 | 3.1 | animation.frozen | no part of the picture moved for 15 frames (max 12) |
| 1232 | 41.07s | 3 | 3.1 | animation.frozen | no part of the picture moved for 15 frames (max 12) |
| 1267 | 42.23s | 3 | 3.2 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 1300 | 43.33s | 3 | 3.2 | animation.frozen | no part of the picture moved for 26 frames (max 12) |
| 1329 | 44.30s | 3 | 3.3 | animation.frozen | no part of the picture moved for 22 frames (max 12) |
| 1369 | 45.63s | 3 | 3.3 | animation.frozen | no part of the picture moved for 12 frames (max 12) |
| 1395 | 46.50s | 3 | 3.4 | camera.face_at_edge | a pale face-sized region (301292 px) is cut by the left edge |
| 1410 | 47.00s | 3 | 3.4 | camera.face_at_edge | a pale face-sized region (296494 px) is cut by the left edge |
| 1425 | 47.50s | 3 | 3.4 | camera.face_at_edge | a pale face-sized region (284611 px) is cut by the left edge |
| 1440 | 48.00s | 3 | 3.4 | camera.face_at_edge | a pale face-sized region (274534 px) is cut by the left edge |
| 1455 | 48.50s | 3 | 3.4 | camera.face_at_edge | a pale face-sized region (269882 px) is cut by the left edge |
| 1630 | 54.33s | 3 | 3.6 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 1656 | 55.20s | 3 | 3.7 | animation.frozen | no part of the picture moved for 35 frames (max 12) |
| 1694 | 56.47s | 3 | 3.7 | animation.frozen | no part of the picture moved for 35 frames (max 12) |
| 1725 | 57.50s | 3 | 3.7 | camera.face_at_edge | a pale face-sized region (29999 px) is cut by the right edge |
| 1725 | 57.50s | 3 | 3.7 | camera.face_at_edge | a pale face-sized region (105040 px) is cut by the right edge |
| 1725 | 57.50s | 3 | 3.7 | camera.face_at_edge | a pale face-sized region (241150 px) is cut by the right and bottom edge |
| 1740 | 58.00s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (28512 px) is cut by the right edge |
| 1740 | 58.00s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (104438 px) is cut by the right edge |
| 1740 | 58.00s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (246714 px) is cut by the right and bottom edge |
| 1755 | 58.50s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (27382 px) is cut by the right edge |
| 1755 | 58.50s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (105814 px) is cut by the right edge |
| 1755 | 58.50s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (249800 px) is cut by the right and bottom edge |
| 1770 | 59.00s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (27813 px) is cut by the right edge |
| 1770 | 59.00s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (105070 px) is cut by the right edge |
| 1770 | 59.00s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (246832 px) is cut by the right and bottom edge |
| 1785 | 59.50s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (29058 px) is cut by the right edge |
| 1785 | 59.50s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (103874 px) is cut by the right edge |
| 1785 | 59.50s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (241463 px) is cut by the right and bottom edge |
| 1800 | 60.00s | 3 | 3.8 | camera.face_at_edge | a pale face-sized region (74899 px) is cut by the left edge |
| 1806 | 60.20s | 3 | 3.9 | animation.frozen | no part of the picture moved for 30 frames (max 12) |
| 1815 | 60.50s | 3 | 3.9 | camera.face_at_edge | a pale face-sized region (74836 px) is cut by the left edge |
| 1830 | 61.00s | 3 | 3.9 | camera.face_at_edge | a pale face-sized region (74895 px) is cut by the left edge |
| 1838 | 61.27s | 3 | 3.9 | animation.frozen | no part of the picture moved for 14 frames (max 12) |
| 1845 | 61.50s | 3 | 3.9 | camera.face_at_edge | a pale face-sized region (74872 px) is cut by the left edge |
| 1853 | 61.77s | 3 | 3.9 | animation.frozen | no part of the picture moved for 17 frames (max 12) |
| 1860 | 62.00s | 3 | 3.9 | camera.face_at_edge | a pale face-sized region (74884 px) is cut by the left edge |
| 1950 | 65.00s | 3 | 3.10 | camera.face_at_edge | a pale face-sized region (160667 px) is cut by the left edge |
| 1950 | 65.00s | 3 | 3.10 | camera.face_at_edge | a pale face-sized region (135375 px) is cut by the right edge |
| 1965 | 65.50s | 3 | 3.10 | camera.face_at_edge | a pale face-sized region (67052 px) is cut by the right edge |
| 1980 | 66.00s | 4 | 4.1 | camera.face_at_edge | a pale face-sized region (67253 px) is cut by the right edge |
| 1995 | 66.50s | 4 | 4.1 | camera.face_at_edge | a pale face-sized region (67582 px) is cut by the right edge |
| 2010 | 67.00s | 4 | 4.2 | camera.face_at_edge | a pale face-sized region (68031 px) is cut by the right edge |
| 2025 | 67.50s | 4 | 4.2 | camera.face_at_edge | a pale face-sized region (68407 px) is cut by the right edge |
| 2040 | 68.00s | 4 | 4.2 | camera.face_at_edge | a pale face-sized region (68453 px) is cut by the right edge |
| 2055 | 68.50s | 4 | 4.2 | camera.face_at_edge | a pale face-sized region (72922 px) is cut by the right edge |
| 2070 | 69.00s | 4 | 4.2 | camera.face_at_edge | a pale face-sized region (45357 px) is cut by the right edge |
| 2085 | 69.50s | 4 | 4.3 | camera.face_at_edge | a pale face-sized region (45316 px) is cut by the right edge |
| 2100 | 70.00s | 4 | 4.3 | camera.face_at_edge | a pale face-sized region (45362 px) is cut by the right edge |
| 2115 | 70.50s | 4 | 4.3 | camera.face_at_edge | a pale face-sized region (45329 px) is cut by the right edge |
| 2130 | 71.00s | 4 | 4.3 | camera.face_at_edge | a pale face-sized region (66941 px) is cut by the left and right edge |
| 2130 | 71.00s | 4 | 4.3 | camera.face_at_edge | a pale face-sized region (3672 px) is cut by the left edge |
| 2145 | 71.50s | 4 | 4.4 | camera.face_at_edge | a pale face-sized region (190497 px) is cut by the left and right edge |
| 2145 | 71.50s | 4 | 4.4 | camera.face_at_edge | a pale face-sized region (23753 px) is cut by the left edge |
| 2160 | 72.00s | 4 | 4.4 | camera.face_at_edge | a pale face-sized region (250117 px) is cut by the left and right edge |
| 2160 | 72.00s | 4 | 4.4 | camera.face_at_edge | a pale face-sized region (36909 px) is cut by the left edge |
| 2175 | 72.50s | 4 | 4.4 | camera.face_at_edge | a pale face-sized region (268878 px) is cut by the left and right edge |
| 2175 | 72.50s | 4 | 4.4 | camera.face_at_edge | a pale face-sized region (24584 px) is cut by the left edge |
| 2190 | 73.00s | 4 | 4.4 | camera.face_at_edge | a pale face-sized region (268534 px) is cut by the left and right edge |
| 2190 | 73.00s | 4 | 4.4 | camera.face_at_edge | a pale face-sized region (24653 px) is cut by the left edge |
| 2200 | 73.33s | 4 | 4.5a | animation.frozen | no part of the picture moved for 26 frames (max 12) |
| 2205 | 73.50s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (107088 px) is cut by the left and right edge |
| 2205 | 73.50s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (16379 px) is cut by the left edge |
| 2220 | 74.00s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (106812 px) is cut by the left and right edge |
| 2220 | 74.00s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (15926 px) is cut by the left edge |
| 2235 | 74.50s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (106581 px) is cut by the left and right edge |
| 2235 | 74.50s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (15489 px) is cut by the left edge |
| 2250 | 75.00s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (107004 px) is cut by the left and right edge |
| 2250 | 75.00s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (15509 px) is cut by the left edge |
| 2265 | 75.50s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (7439 px) is cut by the right edge |
| 2265 | 75.50s | 4 | 4.5a | camera.face_at_edge | a pale face-sized region (26511 px) is cut by the right edge |
| 2280 | 76.00s | 4 | 4.5b | camera.face_at_edge | a pale face-sized region (7439 px) is cut by the right edge |
| 2280 | 76.00s | 4 | 4.5b | camera.face_at_edge | a pale face-sized region (26511 px) is cut by the right edge |
| 2295 | 76.50s | 4 | 4.5b | camera.face_at_edge | a pale face-sized region (7521 px) is cut by the right edge |
| 2295 | 76.50s | 4 | 4.5b | camera.face_at_edge | a pale face-sized region (26461 px) is cut by the right edge |
| 2310 | 77.00s | 4 | 4.5c | camera.face_at_edge | a pale face-sized region (456744 px) is cut by the left edge |
| 2310 | 77.00s | 4 | 4.5c | camera.face_at_edge | a pale face-sized region (3931 px) is cut by the right edge |
| 2325 | 77.50s | 4 | 4.5c | camera.face_at_edge | a pale face-sized region (459630 px) is cut by the left edge |
| 2325 | 77.50s | 4 | 4.5c | camera.face_at_edge | a pale face-sized region (3989 px) is cut by the right edge |
| 2350 | 78.33s | 5 | 5.1 | animation.frozen | no part of the picture moved for 38 frames (max 12) |
| 2390 | 79.67s | 5 | 5.1 | animation.frozen | no part of the picture moved for 38 frames (max 12) |
| 2610 | 87.00s | 5 | 5.5 | camera.face_at_edge | a pale face-sized region (207474 px) is cut by the left edge |
| 2625 | 87.50s | 5 | 5.5 | camera.face_at_edge | a pale face-sized region (207454 px) is cut by the left edge |
| 2640 | 88.00s | 5 | 5.5 | camera.face_at_edge | a pale face-sized region (207548 px) is cut by the left edge |
| 2655 | 88.50s | 5 | 5.5 | camera.face_at_edge | a pale face-sized region (207468 px) is cut by the left edge |
| 2700 | 90.00s | 5 | 5.6 | camera.face_at_edge | a pale face-sized region (145237 px) is cut by the left edge |
| 2711 | 90.37s | 5 | 5.6 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 2715 | 90.50s | 5 | 5.6 | camera.face_at_edge | a pale face-sized region (145187 px) is cut by the left edge |
| 2730 | 91.00s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (29061 px) is cut by the left edge |
| 2730 | 91.00s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (111878 px) is cut by the right edge |
| 2745 | 91.50s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (23708 px) is cut by the left edge |
| 2745 | 91.50s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (117100 px) is cut by the right edge |
| 2760 | 92.00s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (18457 px) is cut by the left edge |
| 2760 | 92.00s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (122066 px) is cut by the right edge |
| 2775 | 92.50s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (13306 px) is cut by the left edge |
| 2775 | 92.50s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (127250 px) is cut by the right edge |
| 2790 | 93.00s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (8127 px) is cut by the left edge |
| 2790 | 93.00s | 6 | 6.1 | camera.face_at_edge | a pale face-sized region (132334 px) is cut by the right edge |
| 2805 | 93.50s | 6 | 6.2 | camera.face_at_edge | a pale face-sized region (9344 px) is cut by the right edge |
| 2820 | 94.00s | 6 | 6.2 | camera.face_at_edge | a pale face-sized region (3445 px) is cut by the right edge |
| 2850 | 95.00s | 6 | 6.2 | camera.face_at_edge | a pale face-sized region (9020 px) is cut by the left and right edge |
| 2865 | 95.50s | 6 | 6.2 | camera.face_at_edge | a pale face-sized region (11882 px) is cut by the left and right edge |
| 2880 | 96.00s | 6 | 6.2 | camera.face_at_edge | a pale face-sized region (14111 px) is cut by the left and right edge |
| 2895 | 96.50s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (6906 px) is cut by the right edge |
| 2895 | 96.50s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (7434 px) is cut by the right edge |
| 2910 | 97.00s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (6849 px) is cut by the right edge |
| 2910 | 97.00s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (7434 px) is cut by the right edge |
| 2925 | 97.50s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (6849 px) is cut by the right edge |
| 2925 | 97.50s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (7433 px) is cut by the right edge |
| 2932 | 97.73s | 6 | 6.3 | animation.frozen | no part of the picture moved for 20 frames (max 12) |
| 2940 | 98.00s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (6850 px) is cut by the right edge |
| 2940 | 98.00s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (7433 px) is cut by the right edge |
| 2955 | 98.50s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (6849 px) is cut by the right edge |
| 2955 | 98.50s | 6 | 6.3 | camera.face_at_edge | a pale face-sized region (7434 px) is cut by the right edge |
| 2970 | 99.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (5290 px) is cut by the right edge |
| 2970 | 99.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (73277 px) is cut by the left edge |
| 2970 | 99.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (4673 px) is cut by the right edge |
| 2985 | 99.50s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (5306 px) is cut by the right edge |
| 2985 | 99.50s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (73228 px) is cut by the left edge |
| 2985 | 99.50s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (4670 px) is cut by the right edge |
| 3000 | 100.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (5298 px) is cut by the right edge |
| 3000 | 100.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (81203 px) is cut by the left edge |
| 3000 | 100.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (4670 px) is cut by the right edge |
| 3009 | 100.30s | 6 | 6.4 | animation.frozen | no part of the picture moved for 37 frames (max 12) |
| 3015 | 100.50s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (5298 px) is cut by the right edge |
| 3015 | 100.50s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (81229 px) is cut by the left edge |
| 3015 | 100.50s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (4670 px) is cut by the right edge |
| 3030 | 101.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (5298 px) is cut by the right edge |
| 3030 | 101.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (81187 px) is cut by the left edge |
| 3030 | 101.00s | 6 | 6.4 | camera.face_at_edge | a pale face-sized region (4670 px) is cut by the right edge |
| 3120 | 104.00s | 7 | 7.1 | camera.face_at_edge | a pale face-sized region (41829 px) is cut by the left edge |
| 3135 | 104.50s | 7 | 7.1 | camera.face_at_edge | a pale face-sized region (42275 px) is cut by the left edge |
| 3150 | 105.00s | 7 | 7.2 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 3150 | 105.00s | 7 | 7.2 | camera.face_at_edge | a pale face-sized region (33893 px) is cut by the left edge |
| 3165 | 105.50s | 7 | 7.2 | camera.face_at_edge | a pale face-sized region (33723 px) is cut by the left edge |
| 3175 | 105.83s | 7 | 7.2 | animation.frozen | no part of the picture moved for 20 frames (max 12) |
| 3180 | 106.00s | 7 | 7.2 | camera.face_at_edge | a pale face-sized region (33463 px) is cut by the left edge |
| 3195 | 106.50s | 7 | 7.2 | camera.face_at_edge | a pale face-sized region (33227 px) is cut by the left edge |
| 3210 | 107.00s | 7 | 7.3 | camera.face_at_edge | a pale face-sized region (32957 px) is cut by the left edge |
| 3220 | 107.33s | 7 | 7.3 | animation.frozen | no part of the picture moved for 20 frames (max 12) |
| 3225 | 107.50s | 7 | 7.3 | camera.face_at_edge | a pale face-sized region (32716 px) is cut by the left edge |
| 3240 | 108.00s | 7 | 7.3 | camera.face_at_edge | a pale face-sized region (32499 px) is cut by the left edge |
| 3255 | 108.50s | 7 | 7.4 | camera.face_at_edge | a pale face-sized region (32390 px) is cut by the left edge |
| 3267 | 108.90s | 7 | 7.4 | logic.caption_swap | caption state lasted 1 frames before changing (min 4) |
| 3270 | 109.00s | 7 | 7.4 | camera.face_at_edge | a pale face-sized region (75374 px) is cut by the left edge |
| 3270 | 109.00s | 7 | 7.4 | camera.face_at_edge | a pale face-sized region (108474 px) is cut by the right edge |
| 3277 | 109.23s | 7 | 7.4 | animation.frozen | no part of the picture moved for 23 frames (max 12) |
| 3285 | 109.50s | 7 | 7.4 | camera.face_at_edge | a pale face-sized region (74837 px) is cut by the left edge |
| 3285 | 109.50s | 7 | 7.4 | camera.face_at_edge | a pale face-sized region (108446 px) is cut by the right edge |
| 3300 | 110.00s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (73934 px) is cut by the left edge |
| 3300 | 110.00s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (108144 px) is cut by the right edge |
| 3315 | 110.50s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (72766 px) is cut by the left edge |
| 3315 | 110.50s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (107639 px) is cut by the right edge |
| 3330 | 111.00s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (71408 px) is cut by the left edge |
| 3330 | 111.00s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (107097 px) is cut by the right edge |
| 3345 | 111.50s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (69850 px) is cut by the left edge |
| 3345 | 111.50s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (106527 px) is cut by the right edge |
| 3360 | 112.00s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (68256 px) is cut by the left edge |
| 3360 | 112.00s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (106069 px) is cut by the right edge |
| 3375 | 112.50s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (66747 px) is cut by the left edge |
| 3375 | 112.50s | 7 | 7.5 | camera.face_at_edge | a pale face-sized region (105621 px) is cut by the right edge |
| 3390 | 113.00s | 7 | 7.6 | camera.face_at_edge | a pale face-sized region (65376 px) is cut by the left edge |
| 3390 | 113.00s | 7 | 7.6 | camera.face_at_edge | a pale face-sized region (105089 px) is cut by the right edge |
| 3399 | 113.30s | 7 | 7.6 | animation.frozen | no part of the picture moved for 19 frames (max 12) |
| 3405 | 113.50s | 7 | 7.6 | camera.face_at_edge | a pale face-sized region (64337 px) is cut by the left edge |
| 3405 | 113.50s | 7 | 7.6 | camera.face_at_edge | a pale face-sized region (105098 px) is cut by the right edge |
| 3420 | 114.00s | 7 | 7.6 | camera.face_at_edge | a pale face-sized region (63747 px) is cut by the left edge |
| 3420 | 114.00s | 7 | 7.6 | camera.face_at_edge | a pale face-sized region (104752 px) is cut by the right edge |
| 3435 | 114.50s | 7 | 7.6 | camera.face_at_edge | a pale face-sized region (120470 px) is cut by the left edge |
| 3450 | 115.00s | 8 | 8.1 | camera.face_at_edge | a pale face-sized region (109062 px) is cut by the left edge |
| 3465 | 115.50s | 8 | 8.1 | camera.face_at_edge | a pale face-sized region (85473 px) is cut by the left edge |
| 3480 | 116.00s | 8 | 8.1 | camera.face_at_edge | a pale face-sized region (57275 px) is cut by the left edge |
| 3495 | 116.50s | 8 | 8.1 | camera.face_at_edge | a pale face-sized region (34396 px) is cut by the left edge |
| 3510 | 117.00s | 8 | 8.1 | camera.face_at_edge | a pale face-sized region (21066 px) is cut by the left edge |
| 3525 | 117.50s | 8 | 8.1 | camera.face_at_edge | a pale face-sized region (18513 px) is cut by the left edge |
| 3540 | 118.00s | 8 | 8.1 | camera.face_at_edge | a pale face-sized region (336622 px) is cut by the left edge |
| 3555 | 118.50s | 8 | 8.2 | camera.face_at_edge | a pale face-sized region (342907 px) is cut by the left edge |
| 3570 | 119.00s | 8 | 8.2 | camera.face_at_edge | a pale face-sized region (352679 px) is cut by the left edge |
| 3585 | 119.50s | 8 | 8.2 | camera.face_at_edge | a pale face-sized region (363754 px) is cut by the left edge |
| 3600 | 120.00s | 8 | 8.2 | camera.face_at_edge | a pale face-sized region (373518 px) is cut by the left edge |
| 3615 | 120.50s | 8 | 8.2 | camera.face_at_edge | a pale face-sized region (379129 px) is cut by the left edge |
| 3649 | 121.63s | 8 | 8.2 | logic.caption_extra | caption on screen for 7 frames with no line running (ink 36) |
| 3722 | 124.07s | 8 | 8.3 | animation.frozen | no part of the picture moved for 13 frames (max 12) |
| 3735 | 124.50s | 8 | 8.3 | animation.frozen | no part of the picture moved for 14 frames (max 12) |
| 3735 | 124.50s | 8 | 8.3 | camera.face_at_edge | a pale face-sized region (34513 px) is cut by the left edge |
| 3741 | 124.70s | 8 | 8.3 | logic.caption_extra | caption on screen for 7 frames with no line running (ink 6401) |
| 3750 | 125.00s | 8 | 8.3 | camera.face_at_edge | a pale face-sized region (33119 px) is cut by the left edge |
| 3765 | 125.50s | 8 | 8.4 | camera.face_at_edge | a pale face-sized region (30079 px) is cut by the left edge |
| 3780 | 126.00s | 8 | 8.4 | camera.face_at_edge | a pale face-sized region (25882 px) is cut by the left edge |
| 3795 | 126.50s | 8 | 8.4 | camera.face_at_edge | a pale face-sized region (20867 px) is cut by the left edge |
| 3810 | 127.00s | 8 | 8.4 | camera.face_at_edge | a pale face-sized region (15721 px) is cut by the left edge |
| 3825 | 127.50s | 8 | 8.4 | camera.face_at_edge | a pale face-sized region (11169 px) is cut by the left edge |
| 3831 | 127.70s | 8 | 8.4 | animation.frozen | no part of the picture moved for 24 frames (max 12) |
| 3840 | 128.00s | 8 | 8.4 | camera.face_at_edge | a pale face-sized region (8112 px) is cut by the left edge |

## Domains this run did not cover


## Domains this run did not cover, and why

- `physics.contact`, `physics.overlap`, `physics.floating`, `physics.prop_follows`, `animation.prop_pop`,
  `camera.body_in_frame`, `camera.caption_over_face`: these need the per-character ID pass over the render,
  which the repo has never built. The repo's own `tools/checks/review.py` lists them as "needs the ID pass".
  They were not run and must not be read as passed.
- `camera.head_in_frame` measures the top edge only. The left and right edges are covered by
  `camera.face_at_edge` on the dense frames, which is a candidate detector: every hit needs an eye on it.
- The four-way review (Gate 2 in RULES.md) is not this run. This is the automated half of it.
