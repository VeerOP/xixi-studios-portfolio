#!/usr/bin/env python3
"""
Extract raw high-res stills from source PDF/Stories/Reels and transcode
web-optimised H.264 MP4 full reels, lightweight muted hover previews, and posters.
Never modifies original source files in ../POSTS, ../REELS, ../STORIES.
"""

import os
import json
import subprocess
import fitz
from PIL import Image

WEB_ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
SRC_ROOT = os.path.abspath(os.path.join(WEB_ROOT, ".."))
RAW_IMG_DIR = os.path.join(WEB_ROOT, "scripts", "_raw_images")
VID_DIR = os.path.join(WEB_ROOT, "public", "media", "videos")
PREV_DIR = os.path.join(WEB_ROOT, "public", "media", "previews")
POSTER_DIR = os.path.join(WEB_ROOT, "public", "media", "posters")

for d in (RAW_IMG_DIR, VID_DIR, PREV_DIR, POSTER_DIR):
    os.makedirs(d, exist_ok=True)

def src(rel):
    return os.path.join(SRC_ROOT, rel)

# 1. Pravaya PDF spreads -> raw high-res PNGs
doc = fitz.open(src("POSTS/Pravaya posts.pdf"))
for i, page in enumerate(doc, 1):
    pix = page.get_pixmap(dpi=180)
    pix.save(os.path.join(RAW_IMG_DIR, f"pravaya-0{i}.png"))

# 2. Stories PNGs -> raw images
for rel, name in [
    ("STORIES/IMG_6302.PNG", "story-bridal.png"),
    ("STORIES/IMG_6303.PNG", "story-shells.png"),
    ("STORIES/IMG_6305.PNG", "story-siroya.png"),
]:
    Image.open(src(rel)).convert("RGB").save(os.path.join(RAW_IMG_DIR, name), quality=96)

# 3. Curated video frame extractions (no letterbox bars)
frame_specs = [
    # Lookbook Motion Study (IMG_4495.mp4)
    ("REELS/IMG_4495.mp4", 0.8,  "lookbook-01.jpg", None),
    ("REELS/IMG_4495.mp4", 6.8,  "lookbook-02.jpg", None),
    ("REELS/IMG_4495.mp4", 9.5,  "lookbook-03.jpg", None),
    ("REELS/IMG_4495.mp4", 12.8, "lookbook-04.jpg", None),
    ("REELS/IMG_4495.mp4", 15.2, "lookbook-05.jpg", None),
    # FCK-3 Denim (IMG_4496.mp4)
    ("REELS/IMG_4496.mp4", 0.9,  "fck3-01.jpg", None),
    ("REELS/IMG_4496.mp4", 2.8,  "fck3-02.jpg", None),
    ("REELS/IMG_4496.mp4", 4.2,  "fck3-03.jpg", None),
    ("REELS/IMG_4496.mp4", 6.8,  "fck3-04.jpg", None),
    ("REELS/IMG_4496.mp4", 13.5, "fck3-05.jpg", None),
    # Jewels of Siroya (IMG_4474.mp4)
    ("REELS/IMG_4474.mp4", 2.2,  "siroya-01.jpg", None),
    ("REELS/IMG_4474.mp4", 4.8,  "siroya-02.jpg", None),
    ("REELS/IMG_4474.mp4", 7.6,  "siroya-03.jpg", None),
    # Bridal & Festive Editorial (IMG_4478.mp4)
    ("REELS/IMG_4478.mp4", 2.5,  "bridal-01.jpg", None),
    ("REELS/IMG_4478.mp4", 4.5,  "bridal-02.jpg", None),
    ("REELS/IMG_4478.mp4", 6.2,  "bridal-03.jpg", None),
    ("REELS/IMG_4478.mp4", 7.8,  "bridal-04.jpg", None),
    # Surge Supply (IMG_4473.mov)
    ("REELS/IMG_4473.mov", 1.5,  "surge-01.jpg", None),
    ("REELS/IMG_4473.mov", 4.3,  "surge-02.jpg", None),
    ("REELS/IMG_4473.mov", 7.9,  "surge-03.jpg", None),
    ("REELS/IMG_4473.mov", 11.4, "surge-04.jpg", None),
    ("REELS/IMG_4473.mov", 15.0, "surge-05.jpg", None),
    # The Palette (IMG_4491.mp4)
    ("REELS/IMG_4491.mp4", 6.7,  "palette-01.jpg", None),
    ("REELS/IMG_4491.mp4", 23.0, "palette-02.jpg", None),
    # Paddle Play (1B6F6CF9 & IMG_4480)
    ("REELS/1B6F6CF9-721A-45C5-8215-B56AF29DE92D.mp4", 4.5, "paddle-01.jpg", None),
    ("REELS/IMG_4480.mp4", 0.5,  "paddle-02.jpg", None),
    ("REELS/IMG_4480.mp4", 9.2,  "paddle-03.jpg", None),
    # Rashi (IMG_4484.mp4 & IMG_4262.mp4)
    ("REELS/IMG_4484.mp4", 1.2,  "rashi-01.jpg", None),
    ("REELS/IMG_4484.mp4", 2.8,  "rashi-02.jpg", None),
    ("REELS/IMG_4484.mp4", 44.1, "rashi-03.jpg", None),
    ("REELS/IMG_4484.mp4", 53.3, "rashi-04.jpg", None),
    # BTS (IMG_4476.mp4 - cropped 16:9 widescreen without black bars)
    ("REELS/IMG_4476.mp4", 2.2,  "bts-01.jpg", "crop=1080:608:0:656"),
    ("REELS/IMG_4476.mp4", 4.1,  "bts-02.jpg", "crop=1080:608:0:656"),
    ("REELS/IMG_4476.mp4", 9.3,  "bts-03.jpg", "crop=1080:608:0:656"),
    # Beauty & Interiors Archive stills
    ("REELS/IMG_4492.mp4", 24.5, "beauty-01.jpg", None),
    ("REELS/IMG_4494.mp4", 0.2,  "creator-01.jpg", None),
    ("REELS/IMG_4475.mp4", 10.2, "interior-01.jpg", None),
    ("REELS/IMG_4475.mp4", 13.3, "interior-02.jpg", None),
]

for rel, ts, out_name, vf in frame_specs:
    cmd = ["ffmpeg", "-y", "-ss", str(ts), "-i", src(rel), "-frames:v", "1", "-q:v", "2"]
    if vf:
        cmd += ["-vf", vf]
    cmd += [os.path.join(RAW_IMG_DIR, out_name)]
    subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

# 4. Transcode web-optimised videos (full + muted 6s preview + poster)
video_specs = [
    ("lookbook",    "REELS/IMG_4495.mp4", 6.8,  5.5, None),
    ("fck3",        "REELS/IMG_4496.mp4", 2.8,  1.0, None),
    ("siroya",      "REELS/IMG_4474.mp4", 4.8,  0.5, None),
    ("bridal",      "REELS/IMG_4478.mp4", 6.2,  2.2, None),
    ("surge",       "REELS/IMG_4473.mov", 1.5,  1.0, None),
    ("the-palette", "REELS/IMG_4491.mp4", 6.7,  4.0, None),
    ("paddle-play", "REELS/1B6F6CF9-721A-45C5-8215-B56AF29DE92D.mp4", 4.5, 0.5, None),
    ("rashi",       "REELS/IMG_4484.mp4", 2.8,  0.8, None),
    ("bts",         "REELS/IMG_4476.mp4", 2.2,  1.8, "crop=1080:608:0:656"),
]

for slug, rel, poster_ts, prev_start, vf in video_specs:
    in_p = src(rel)
    full_out = os.path.join(VID_DIR, f"{slug}.mp4")
    prev_out = os.path.join(PREV_DIR, f"{slug}-preview.mp4")
    poster_jpg = os.path.join(POSTER_DIR, f"{slug}.jpg")
    poster_webp = os.path.join(POSTER_DIR, f"{slug}.webp")

    # Full browser-optimised MP4 (540w for vertical, 960w for 16:9 BTS)
    scale_filter = "scale=960:-2" if vf else "scale=640:-2"
    full_vf = f"{vf},{scale_filter}" if vf else scale_filter
    subprocess.run([
        "ffmpeg", "-y", "-i", in_p,
        "-vf", full_vf,
        "-c:v", "libx264", "-profile:v", "main", "-pix_fmt", "yuv420p",
        "-crf", "26", "-preset", "fast",
        "-c:a", "aac", "-b:a", "96k",
        "-movflags", "+faststart",
        full_out
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

    # Lightweight 6-second muted hover preview loop
    prev_scale = "scale=640:-2" if vf else "scale=400:-2"
    prev_vf = f"{vf},{prev_scale}" if vf else prev_scale
    subprocess.run([
        "ffmpeg", "-y", "-ss", str(prev_start), "-t", "6", "-i", in_p,
        "-vf", prev_vf, "-an",
        "-c:v", "libx264", "-profile:v", "baseline", "-pix_fmt", "yuv420p",
        "-crf", "29", "-preset", "fast",
        "-movflags", "+faststart",
        prev_out
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)

    # Poster frame
    poster_cmd = ["ffmpeg", "-y", "-ss", str(poster_ts), "-i", in_p, "-frames:v", "1", "-q:v", "2"]
    if vf:
        poster_cmd += ["-vf", vf]
    poster_cmd += [poster_jpg]
    subprocess.run(poster_cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    Image.open(poster_jpg).convert("RGB").save(poster_webp, "WEBP", quality=84)

    print(f"{slug}: full={os.path.getsize(full_out)/(1024*1024):.2f}MB, preview={os.path.getsize(prev_out)/1024:.0f}KB")

print("Media preparation complete.")
