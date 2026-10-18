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

strip = []
for i in range(193, 206):
    fr = cv2.resize(frames[i], (1280 // 4, 720 // 4))
    cv2.putText(fr, f"F:{i}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
    strip.append(fr)

out1 = np.hstack(strip[:7])
out2 = np.hstack(strip[7:])
# Pad out2 to same width
pad = np.zeros((out1.shape[0], out1.shape[1] - out2.shape[1], 3), dtype=np.uint8)
out2 = np.hstack([out2, pad])

combined = np.vstack([out1, out2])
cv2.imwrite("debug_193_205.jpg", combined)
print("Saved debug_193_205.jpg")
