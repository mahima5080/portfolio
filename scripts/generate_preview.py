import cv2
import numpy as np
import glob
import os

files = sorted(glob.glob("debug_all/f_*.jpg"))
print(f"Total dumped files: {len(files)}")

# Let's inspect eye/face orientation across files
# Crop face region: height 720, width 1280. Face is around center x: [400, 880], y: [60, 480]
# Let's create an HTML summary with all images embedded so we can view them easily
html_content = ["<html><head><style>body{background:#111;color:#eee;font-family:sans-serif;} .grid{display:grid;grid-template-columns:repeat(6,1fr);gap:10px;} .card{background:#222;padding:5px;border-radius:4px;text-align:center;} img{width:100%;height:auto;border-radius:2px;}</style></head><body><h1>Timeline Frames</h1><div class='grid'>"]

for f in files:
    fname = os.path.basename(f)
    frame_num = int(fname.split("_")[1].split(".")[0])
    html_content.append(f"<div class='card'><img src='../{f}' /><p>Frame {frame_num}</p></div>")

html_content.append("</div></body></html>")

with open("debug_all/preview.html", "w") as out:
    out.write("\n".join(html_content))

print("Created debug_all/preview.html")
