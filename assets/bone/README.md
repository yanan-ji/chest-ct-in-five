# 骨骼课程图片

这些图片只用于“骨盆与 landmark”模块的教学，不用于诊断。来源为公开的 **MedPelvis3D v4.0.0** 数据集的**病例 600001**，许可 **CC BY 4.0**。

- 数据集：https://doi.org/10.5281/zenodo.23290740
- 引用：Guo N, Pan J, Zhang G, et al. *MedPelvis3D: a 3D pelvic anatomy dataset for anatomical landmark detection* (Version 4.0.0), Zenodo, 2026.
- 使用的数据：`600001_RAS.nii.gz`、`600001-mask_RAS.nii.gz`、`600001_landmarks_RAS.mrk.json`。这三个 RAS 查看副本由 `04_骨骼landmark课题/03_代码/prepare_slicer_view.py` 从未修改的原始数据产生；原始数据在 `04_骨骼landmark课题/01_原始数据/`。
- 再生成：在 `output/学习网站/` 下执行

  ```bash
  PYTHONPATH="../../04_骨骼landmark课题/03_代码/vendor" \
    python3 scripts/build_bone_assets.py
  ```

  也可以用 `--ct --mask --landmarks-json` 指向别的路径。正常安装依赖后直接 `python3 scripts/build_bone_assets.py` 即可（见仓库 `requirements.txt`）。

| 文件 | 用途 | 处理说明 |
|---|---|---|
| `bone-window-compare.webp` | 同一轴位 CT 的软组织窗/骨窗对照 | 轴位 z=300；显示窗中心/宽度为 40/400 和 400/1800 HU |
| `bone-window-detail.webp` | 骨皮质/骨松质局部放大 | 轴位 z=260；左侧髋骨局部 |
| `pelvis-bones-labelmap.webp` | 左右髋骨、骶骨三块 mask 的颜色叠加 | 冠状 MIP；mask 标签 1/2/3 |
| `pelvis-acetabulum.webp` | 髋臼位置放大 | 轴位骨窗；圈注来自 `Acetabulum_L` landmark，不是手工诊断圈 |
| `landmark-overview.webp` | 57 个 landmark 在三个 MIP 投影上的位置 | 投影来自同一病例的 marker JSON |

图片按放射学习惯显示：轴位的图像左 = 患者右；上方 = 前方。骨窗的灰度只是显示选择，不是骨密度报告。

图片来源与许可的更多说明见 `../../docs/DATA_SOURCES.md`。不要直接从别处替换同名文件；要重跑脚本并重新登记。
