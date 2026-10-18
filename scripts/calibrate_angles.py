import cv2
import numpy as np
import os

cap = cv2.VideoCapture("public/character.mp4")
frames = []
while True:
    ret, frame = cap.read()
    if not ret:
        break
    frames.append(frame)
cap.release()

# Let's inspect frames around candidate regions
# Let's output contact sheets for:
# Region 1: UP / UP-RIGHT (25 to 65)
# Region 2: RIGHT / DOWN-RIGHT (65 to 105)
# Region 3: DOWN / DOWN-LEFT (105 to 145)
# Region 4: LEFT / UP-LEFT (145 to 185)
# Region 5: UP-LEFT to UP / LOOP END (185 to 210)
# Region 6: CENTER (215 to 239)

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

make_strip(25, 65, 2, "debug_strip_1_up_upright.jpg")
make_strip(65, 105, 2, "debug_strip_2_right_downright.jpg")
make_strip(105, 145, 2, "debug_strip_3_down_downleft.jpg")
make_strip(145, 185, 2, "debug_strip_4_left_upleft.jpg")
make_strip(185, 210, 2, "debug_strip_5_upleft_loop.jpg")
make_strip(215, 239, 2, "debug_strip_6_center.jpg")
