# IT013IU DSA Final Prep — Web Ôn Thi Cuối Kì Algorithms & Data Structures

Web tĩnh 100% client-side (React + Vite + TypeScript + Tailwind CSS) phục vụ ôn thi cuối kì môn **IT013IU — Algorithms & Data Structures (Java)**, hỗ trợ Light Mode / Dark Mode, lưu tiến độ bằng `localStorage` và sẵn sàng deploy lên **GitHub Pages** để chia sẻ cho bạn bè cùng học.

## Tính năng chính
- **11 chương Lý thuyết trọn bộ (Tuần 00 → 12 + Maze):** Giải thích Tiếng Việt dễ hiểu + giữ nguyên thuật ngữ Tiếng Anh chuẩn slide thầy Trần Thanh Tùng, bảng Big-O và các **Bẫy hay sai trong đề thi IT013IU**.
- **4 Interactive Visualizers:** Mô phỏng từng bước **BST** (chèn có trùng key & xóa Root), **Hash Table** (Linear/Quadratic/Double Probing + Tombstone `DELETED` + Rehash), **Sorting** (kèm bảng trace từng bước), và **Graph** (Kruskal/Prim MST trên đồ thị Final 2024 Q2, BFS, DFS & Topological Sort).
- **Phòng luyện Code Java trên trình duyệt (14 bài):** Trình soạn thảo CodeMirror highlight Java, chạy test case thật ngay trên trình duyệt, tự động phân tích & chỉ rõ sai logic ở đâu, làm lại không giới hạn, gợi ý 3 cấp (Ý tưởng → Khung logic → Tiết lộ đáp án + giải thích từng dòng).
- **Kiểm tra & Thi thử:** Quiz nhanh theo chương + 2 Đề Thi Thử Cuối Kì bấm giờ 120 phút thang 100 điểm (**Chuẩn đề IU** và **Hard Mode**).

## Link Web (GitHub Pages)
👉 **https://nohacc.github.io/it013iu-dsa-exam-prep/**

## Chạy thử trên máy (Local)
```bash
npm install
npm run dev
```

## Cập nhật lại web lên GitHub Pages sau khi chỉnh sửa
```bash
npm run build
git subtree push --prefix dist origin gh-pages
```
