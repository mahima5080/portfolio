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

def make_strip(start, end, step, filename):
    indices = list(range(start, end + 1, step))
    w, h = 1280 // 5, 720 // 5
    cols = 5
    rows = (len(indices) + cols - 1) // cols
    sheet = np.zeros((rows * h, cols * w, 3), dtype=np.uint8)
    for i, idx in enumerate(indices):
        if idx >= len(frames):
            break
        fr = cv2.resize(frames[idx], (w, h))
        cv2.putText(fr, f"{idx}", (10, 25), cv2.FONT_HERSHEY_SIMPLEX, 0.7, (0, 255, 0), 2)
        r = i // cols
        c = i % cols
        sheet[r*h:(r+1)*h, c*w:(c+1)*w] = fr
    cv2.imwrite(filename, sheet)
    print(f"Wrote {filename}")

make_strip(0, 32, 2, "debug_strip_0_start.jpg")
