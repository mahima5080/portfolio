import cv2
import glob
import os

# Let's inspect all frames from 0 to 239
cap = cv2.VideoCapture(os.path.join("public", "character.mp4"))
total_frames = int(cap.get(cv2.CAP_PROP_FRAME_COUNT))

os.makedirs("debug_all", exist_ok=True)
idx = 0
while True:
    ret, frame = cap.read()
    if not ret:
        break
    # Save every 4 frames
    if idx % 4 == 0 or idx >= 210:
        cv2.imwrite(f"debug_all/f_{idx:03d}.jpg", frame)
    idx += 1
cap.release()

print(f"Dumped sample frames up to {idx} into debug_all/")
