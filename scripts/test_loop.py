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

# 8 compass directions
# 0: RIGHT (0 deg) -> 72
# 8: DOWN-RIGHT (45 deg) -> 91
# 16: DOWN (90 deg) -> 111
# 24: DOWN-LEFT (135 deg) -> 139
# 32: LEFT (180 deg) -> 166
# 40: UP-LEFT (225 deg) -> 183
# 48: UP (270 deg) -> candidate
# 56: UP-RIGHT (315 deg) -> 53
# 64: RIGHT (360 deg) -> 72

# Let's test two variants for the UP anchor:
# Option A: UP anchor = frame 33
# Option B: UP anchor = frame 195 / transition to 33
def generate_frame_indices(up_frame_seg5, up_frame_seg6):
    anchors = [
        (0, 72),
        (8, 91),
        (16, 111),
        (24, 139),
        (32, 166),
        (40, 183),
        (48, up_frame_seg5),
        (56, 53),
        (64, 72)
    ]
    
    indices = []
    # Segments 0 to 4:
    for seg in range(5):
        idx_start, f_start = anchors[seg]
        idx_end, f_end = anchors[seg + 1]
        for k in range(8):
            alpha = k / 8.0
            f_val = int(round(f_start + alpha * (f_end - f_start)))
            indices.append(f_val)
    
    # Segment 5 (40 to 48): 183 to up_frame_seg5
    for k in range(8):
        alpha = k / 8.0
        f_val = int(round(183 + alpha * (up_frame_seg5 - 183)))
        indices.append(f_val)
        
    # Segment 6 (48 to 56): up_frame_seg6 to 53
    for k in range(8):
        alpha = k / 8.0
        f_val = int(round(up_frame_seg6 + alpha * (53 - up_frame_seg6)))
        indices.append(f_val)
        
    # Segment 7 (56 to 64): 53 to 72
    for k in range(8):
        alpha = k / 8.0
        f_val = int(round(53 + alpha * (72 - 53)))
        indices.append(f_val)
        
    return indices

indices_A = generate_frame_indices(194, 33)
print("Option A Frame Indices:")
print(indices_A)

# Let's write an mp4 test video of the 64 frames playing at 24fps
fourcc = cv2.VideoWriter_fourcc(*'mp4v')
out_vid = cv2.VideoWriter("test_loop_64.mp4", fourcc, 24, (1280 // 2, 720 // 2))

# Loop 3 times to inspect continuity
for loop in range(3):
    for i, f_idx in enumerate(indices_A):
        fr = cv2.resize(frames[f_idx], (1280 // 2, 720 // 2))
        cv2.putText(fr, f"Idx:{i} Frame:{f_idx}", (20, 40), cv2.FONT_HERSHEY_SIMPLEX, 0.9, (0, 255, 0), 2)
        out_vid.write(fr)

out_vid.release()
print("Saved test_loop_64.mp4")
