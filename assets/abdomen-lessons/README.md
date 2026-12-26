# 腹部 CT 课程图

- 源数据：TotalSegmentator-CT-Lite，case `s0245`（CC BY 4.0）。
- 生成：`scripts/build_abdomen_assets.py`（在 `/tmp/ct_abdomen/` 的 Images/Masks 上生成）。
- 图片：
  - `abdomen-overview-axial.webp`：肝、脾、胃、胰腺（轴位）
  - `liver-spleen-axial.webp`：肝、脾（轴位）
  - `kidneys-vessels-coronal.webp`：双肾、主动脉（冠状位）
- 颜色来自公开分割标签，只用于教学定位；不用于诊断。
