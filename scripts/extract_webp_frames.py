import cv2
import numpy as np
import os

video_path = os.path.join("public", "character.mp4")
cap = cv2.VideoCapture(video_path)

frames = []
while True:
    ret, frame = cap.read()
    if not ret:
        break
    frames.append(frame)
cap.release()

total_frames = len(frames)
print(f"Loaded {total_frames} frames from {video_path}")

# Keyframe definitions:
# Compass directions mapped to 0..64 (modulo 64):
# Angle 0° (RIGHT): 72
# Angle 45° (DOWN-RIGHT): 91
# Angle 90° (DOWN): 111
# Angle 135° (DOWN-LEFT): 139
# Angle 180° (LEFT): 166
# Angle 225° (UP-LEFT): 183
# Angle 270° (UP): 196 (seg 5 end) / 31 (seg 6 start)
# Angle 315° (UP-RIGHT): 53
# Angle 360° (RIGHT): 72

anchors = [
    (0, 72),
    (8, 91),
    (16, 111),
    (24, 139),
    (32, 166),
    (40, 183),
]

frame_indices = []

# Segments 0 to 4 (0 to 40)
for seg in range(5):
    idx_s, f_s = anchors[seg]
    idx_e, f_e = anchors[seg + 1]
    for k in range(8):
        alpha = k / 8.0
        f_val = int(round(f_s + alpha * (f_e - f_s)))
        frame_indices.append(f_val)

# Segment 5 (40 to 48): 183 to 196
for k in range(8):
    alpha = k / 8.0
    f_val = int(round(183 + alpha * (196 - 183)))
    frame_indices.append(f_val)

# Segment 6 (48 to 56): 31 to 53
for k in range(8):
    alpha = k / 8.0
    f_val = int(round(31 + alpha * (53 - 31)))
    frame_indices.append(f_val)

# Segment 7 (56 to 64): 53 to 72
for k in range(8):
    alpha = k / 8.0
    f_val = int(round(53 + alpha * (72 - 53)))
    frame_indices.append(f_val)

print(f"Generated {len(frame_indices)} frame mappings:")
print(frame_indices)

# Create output directories
out_dir = os.path.join("public", "frames")
os.makedirs(out_dir, exist_ok=True)

# Quality 92 WebP
encode_param = [int(cv2.IMWRITE_WEBP_QUALITY), 92]

# Save 64 WebP frames
for i, f_idx in enumerate(frame_indices):
    fr = frames[f_idx]
    filename = os.path.join(out_dir, f"frame_{i:02d}.webp")
    cv2.imwrite(filename, fr, encode_param)

# Save center.webp (neutral pose at frame 239)
center_frame = frames[239]
cv2.imwrite(os.path.join(out_dir, "center.webp"), center_frame, encode_param)
cv2.imwrite(os.path.join("public", "center.webp"), center_frame, encode_param)

# Check size
total_size = sum(os.path.getsize(os.path.join(out_dir, f)) for f in os.listdir(out_dir) if f.endswith(".webp"))
print(f"Successfully exported 64 frames + center.webp to {out_dir}")
print(f"Total size: {total_size / (1024 * 1024):.2f} MB")
