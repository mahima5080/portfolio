import cv2
import numpy as np
import glob
import os

# Let's inspect frames 0 to 239 in detail
cap = cv2.VideoCapture("public/character.mp4")
frames = []
while True:
    ret, frame = cap.read()
    if not ret:
        break
    frames.append(frame)
cap.release()

print(f"Total frames read: {len(frames)}")

# In each frame, let's crop the eye/nose region:
# Face center is approximately x: 550..730, y: 150..350
# Let's save a summary contact sheet of every 10th frame with frame number stamped
contact_w = 1280 // 4
contact_h = 720 // 4
rows = 6
cols = 4 # 24 frames
sheet = np.zeros((rows * contact_h, cols * contact_w, 3), dtype=np.uint8)

for i in range(24):
    f_idx = i * 10
    fr = cv2.resize(frames[f_idx], (contact_w, contact_h))
    cv2.putText(fr, f"F:{f_idx}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
    r = i // cols
    c = i % cols
    sheet[r*contact_h:(r+1)*contact_h, c*contact_w:(c+1)*contact_w] = fr

cv2.imwrite("debug_sheet_24.jpg", sheet)
print("Saved debug_sheet_24.jpg")
