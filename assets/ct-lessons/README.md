# 前四课的真实 CT 图（v2.4.0）

来源与动态读片器相同：**TotalSegmentator-CT-Lite，case s1278，CC BY 4.0**。不是示意图，也不是患者临床图像。

生成脚本：`scripts/build_early_ct_assets.py`

```bash
python3 scripts/build_early_ct_assets.py \
  --images path/to/s1278_Images.nii.gz \
  --masks  path/to/s1278_Masks.nii.gz
```

输入文件名可以是原始 zip 里的 `Images/s1278.nii.gz`、`Masks/s1278.nii.gz`。源 NIfTI 不入库。

| 图 | 内容 | 生成依据 |
|---|---|---|
| `ct-orientation-axial.webp` | 轴位真实 CT，标 R/L/A/P | z=137（查看器 index 80，隆突附近） |
| `ct-orientation-planes.webp` | 轴位/冠状位/矢状位的真实切片 | z=137；y=154；x=157 |
| `ct-orientation-landmarks.webp` | 用脊柱/胸骨确认前后 | 脊柱标签 26–45、胸骨标签 116 的位置；箭头指向 mask 中心 |
| `ct-density-hu.webp` | 轴位真实 CT + HU 参考色阶 | 肺窗 W1500/L−600；色阶仅作示意 |
| `ct-density-windows.webp` | 肺窗 / 纵隔窗同层对照 | W1500/L−600 vs W400/L40 |
| `ct-density-three-windows.webp` | 肺窗 / 纵隔窗 / 骨窗 | 再加骨窗 W1800/L400 |
| `ct-volume-stack.webp` | 6 张轴位切片叠成体数据 | z=205, 175, 145, 115, 85, 55 |
| `ct-volume-segmentation.webp` | 真实 CT + 肺叶 mask 彩色叠层 | 标签 10–14（LUL/LLL/RUL/RML/RLL） |
| `ct-volume-crosshair.webp` | 同一个体素在三个切面十字定位 | 取自 RUL mask 内一点，定位来自同一坐标 |
| `ct-chest-zones.webp` | 数字 1–5 标出五区域 | 1 胸壁、2 胸膜、3 肺、4 纵隔、5 气道 |
| `ct-chest-structures.webp` | 心脏/主动脉/气道/肺静脉彩色叠层 | 标签 51/52/16/53 |
| `ct-chest-coronal.webp` | 冠状位看两肺与中间纵隔 | y=154；心脏 mask 51 作淡色提示 |

## 边界

- 这是教学显示，不是诊断或临床复核。
- 窗宽窗位是显示选择；图中的灰度/颜色不是病理结论。
- 数字 1–5 的指向是手工放在真实 CT 上的教学标记，不是分割金标准。
- 图像里的“胸膜”导引是粗略指向肺边缘，不能用来观察真实胸膜病变。
- 血液流向箭头在 **未用** 的旧示意图里才出现；这些图不提供方向箭头。

来源、许可和复核记录见 `../../docs/DATA_SOURCES.md`、`../../docs/ANNOTATION_LOG.md`。
