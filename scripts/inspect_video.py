import cv2
import numpy as np
import os
import json

video_path = os.path.join("public", "character.mp4")
cap = cv2.VideoCapture(video_path)

if not cap.isOpened():
    print(f"Error: Could not open {video_path}")
    exit(1)

total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))
fps = cap.get(cv2.CAP_PROP_FPS)
width = int(cap.get(cv2.CAP_PROP_FRAME_WIDTH))
height = int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT))
duration = total_frames / fps if fps > 0 else 0

print(f"Video Stats:")
print(f"  Resolution: {width}x{height}")
print(f"  Total Frames: {total_frames}")
print(f"  FPS: {fps:.2f}")
print(f"  Duration: {duration:.2f}s")

# Sample corner colors to determine background
os.makedirs("debug_frames", exist_ok=True)
corners_bgr = []

# Dump a subset of frames to inspect visually / systematically
# E.g. every 5 or 10 frames, or dump 30 evenly spaced frames
step = max(1, total_frames // 40)
sampled = []

frame_idx = 0
while True:
    ret, frame = cap.read()
    if not ret:
        break
    
    # Corners: top-left, top-right, bottom-left, bottom-right
    c1 = frame[10, 10]
    c2 = frame[10, width - 10]
    c3 = frame[height - 10, 10]
    c4 = frame[height - 10, width - 10]
    corners_bgr.extend([c1, c2, c3, c4])

    if frame_idx % step == 0 or frame_idx == total_frames - 1:
        out_name = f"debug_frames/frame_{frame_idx:04d}.jpg"
        cv2.imwrite(out_name, frame)
        sampled.append(frame_idx)
    
    frame_idx += 1

cap.release()

avg_bgr = np.mean(corners_bgr, axis=0)
b, g, r = int(avg_bgr[0]), int(avg_bgr[1]), int(avg_bgr[2])
hex_color = f"#{r:02x}{g:02x}{b:02x}"
print(f"Detected Background Color: RGB({r}, {g}, {b}) -> {hex_color}")
print(f"Saved {len(sampled)} debug frames to debug_frames/")
