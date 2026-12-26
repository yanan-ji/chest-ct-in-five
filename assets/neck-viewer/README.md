# 头颈 CT 动态读片切片

- 源数据：TotalSegmentator-CT-Lite，case `s0326`（ct neck，no_pathology）。
- 许可：CC BY 4.0。
- 来源：https://huggingface.co/datasets/YongchengYAO/TotalSegmentator-CT-Lite
- 生成：`scripts/build_neck_viewer.py --images ... --masks ...`
- 输出：`assets/neck-viewer/{axial,coronal,sagittal}/*.webp`（602 张）+ `content/neck-viewer.js`。
- 软组织窗 W350 / L40（-135..215 HU）；结构轮廓来自公开分割标签。教学示例，不用于诊断。
