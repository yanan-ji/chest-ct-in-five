# 腹部 CT 动态读片切片

- 源数据：TotalSegmentator-CT-Lite，case `s0245`（ct abdomen-pelvis，no_pathology）。
- 许可：CC BY 4.0。
- 来源：https://huggingface.co/datasets/YongchengYAO/TotalSegmentator-CT-Lite
- 原始 NIfTI：`/tmp/ct_abdomen/s0245_Images.nii.gz`、`s0245_Masks.nii.gz`（不随网站发布）。
- 生成：`scripts/build_abdomen_viewer.py --images ... --masks ...`
- 输出：`assets/abdomen-viewer/{axial,coronal,sagittal}/*.webp`（649 张）+ `content/abdomen-viewer.js`。
- 显示窗：软组织窗 W400 / L40（-160..240 HU）；器官轮廓来自公开分割标签。教学示例，不用于诊断。
