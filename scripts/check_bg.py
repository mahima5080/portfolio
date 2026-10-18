import cv2
import numpy as np

cap = cv2.VideoCapture("public/character.mp4")
ret, frame = cap.read()
cap.release()

# Let's inspect the color across the edges
h, w, _ = frame.shape
edges = []
edges.append(frame[0:20, :]) # top edge
edges.append(frame[-20:, :]) # bottom edge
edges.append(frame[:, 0:20]) # left edge
edges.append(frame[:, -20:]) # right edge

all_edge_pixels = np.concatenate([e.reshape(-1, 3) for e in edges], axis=0)
mean_bgr = np.mean(all_edge_pixels, axis=0)
median_bgr = np.median(all_edge_pixels, axis=0)
std_bgr = np.std(all_edge_pixels, axis=0)

b, g, r = int(median_bgr[0]), int(median_bgr[1]), int(median_bgr[2])
hex_code = f"#{r:02x}{g:02x}{b:02x}"
print(f"Median edge color: B={b}, G={g}, R={r} -> {hex_code}")
print(f"Edge color standard deviation: {std_bgr}")
