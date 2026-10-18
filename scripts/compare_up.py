import cv2
import numpy as np

cap = cv2.VideoCapture("public/character.mp4")
frames = []
while True:
    ret, frame = cap.read()
    if not ret:
        break
    frames.append(frame)
cap.release()

# Let's compare frame 33 and 193
f33 = frames[33]
f193 = frames[193]
f194 = frames[194]

diff = cv2.absdiff(f33, f193)
print("Diff mean 33 vs 193:", np.mean(diff))

comp = np.hstack([f33, f193, f194])
cv2.imwrite("debug_compare_up.jpg", cv2.resize(comp, (1280, 240)))
print("Wrote debug_compare_up.jpg")
