# VF-7A WebGL Game Prototype

- Three.js + Vite + JavaScript thuần; không backend.
- WebGL 2 bắt buộc; nếu thiếu sẽ hiện thông báo: **Hãy bật WebGL 2 và tăng tốc phần cứng**.
- Build tĩnh tại `dist/`.

## Chạy local
```bash
npm install
npm run dev
```

## Build / deploy
```bash
npm run build
npm run preview
```
Deploy toàn bộ thư mục `dist/` lên static hosting.

## Điều khiển
- 1 / 2 / 3: Battroid / Gerwalk / Fighter
- WASD: di chuyển và điều hướng
- Space: tăng độ cao / boost
- Shift: hạ độ cao
- Kéo chuột: xoay camera
- R: reset

## Module
`world/` môi trường; `mech/` mô hình và biến hình; `flight/` điều khiển; `ui/` HUD; `audio/` âm thanh; `missions/` nhiệm vụ.

Mô hình hiện tại là procedural hard-surface prototype thống nhất trong một scene graph. Để đưa asset Blender chất lượng production vào, export GLB giữ nguyên tên pivot, sau đó thay phần tạo hình trong `mech/mech.js` bằng GLTFLoader và map node vào `rig` interface. Cần hiệu chỉnh góc biến hình và kiểm tra giao cắt mesh theo asset cuối cùng.
