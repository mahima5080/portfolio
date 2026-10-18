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

# Let's inspect the transition between 190..195 and 30..35
strip = []
for i in [190, 191, 192, 193, 194, 33, 34, 35, 36, 37]:
    fr = cv2.resize(frames[i], (1280 // 4, 720 // 4))
    cv2.putText(fr, f"F:{i}", (10, 30), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (0, 255, 0), 2)
    strip.append(fr)

out = np.hstack(strip[:5])
out2 = np.hstack(strip[5:])
combined = np.vstack([out, out2])
cv2.imwrite("debug_loop_transition.jpg", combined)
print("Saved debug_loop_transition.jpg")
