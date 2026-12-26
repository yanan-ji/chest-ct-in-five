# 脑 MRI 动态读片切片

- 源数据：OpenNeuro ds000107，sub-05 的 T1w（MIC-DKFZ/OpenMind 镜像）。
- 许可：CC BY 4.0。
- 来源页：https://huggingface.co/datasets/MIC-DKFZ/OpenMind
- 原始文件：`output/MRI原始/sub-05_T1w.nii.gz`（不随网站发布）。
- 生成：`scripts/build_mri_viewer.py --images ../MRI原始/sub-05_T1w.nii.gz`
- 输出：`assets/mri-viewer/{axial,coronal,sagittal}/*.webp`（704 张）+ `content/mri-viewer.js`。
- 显示窗：T1 固定 0–600 → 0–255；轴位 256×256，冠状/矢状 256×192。教学示例，不用于诊断。
