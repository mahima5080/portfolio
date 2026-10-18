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

best_diff = float("inf")
best_pair = None

for f1 in range(190, 198):
    for f2 in range(30, 38):
        diff = np.mean(cv2.absdiff(frames[f1], frames[f2]))
        if diff < best_diff:
            best_diff = diff
            best_pair = (f1, f2)

print(f"Best match between loop end and loop start: Frame {best_pair[0]} and Frame {best_pair[1]} with diff {best_diff:.3f}")
