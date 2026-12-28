# 影像解剖五分钟 · Imaging Anatomy in Five

面向影像解剖与读片入门的独立学习网站：
按部位和影像方式组织，中文理解 + 英文术语 + 双语语音 + 配图，一次只学一个概念。

**在线访问：<https://yanan-ji.github.io/chest-ct-in-five/>**

- 7 个模块 · 20 节短课 · 76 个学习屏 · 50 个术语卡
- 影像基础 / 胸部 · CT / 骨盆 · CT / 脑 · MRI / 颈部 · 超声 / 腹部 · CT / 头颈 · CT
- 前四课用真实 CT 切片讲方位、CT 值、窗技术和胸部区域
- 动态读片器支持胸部、腹部、头颈 CT 和脑 MRI，共 2539 张切片，支持三个切面同步定位。
- [腹部 CT 认图练习](https://yanan-ji.github.io/chest-ct-in-five/#/practice)可点选肝、脾和双肾，查看公开轮廓。
- [今日复习](https://yanan-ji.github.io/chest-ct-in-five/#/practice/review)收录认图和课内回忆题的错题。到期答对后，分别间隔 1、3、7 天重练。
- 课程页主图可点击放大；图片优先、正文与辅助文字分层
- 首页按部位/主题 × 影像方式筛选；8 道分诊小测可给学习起点
- 目前 CT 为主；MRI、超声各 1 课试读，X 光/DR 待加入

## 使用

直接用桌面或手机浏览器打开上面的网址即可，不需要安装或登录。
学习进度保存在浏览器本地（localStorage），清除浏览器数据后会丢失。
本仓库是纯静态网站，没有后端服务。

## 目录

| 路径 | 内容 |
| --- | --- |
| `index.html` | 网站入口 |
| `app.js` / `styles.css` | 前端逻辑与样式 |
| `content/` | 课程、术语、读片器与标注数据 |
| `assets/` | 图片、语音、CT 切片等静态资源 |

## 更新

修改源文件后推送到 `main` 分支，GitHub Pages 会自动重新发布（通常 1 分钟左右）。

## 声明

本站内容仅用于医学入门学习交流，不用于个体诊断，不替代医生或影像科意见。
影像标注、分割轮廓与示意图均为教学用途的近似表达，具体病例请以原始报告、临床语境和所在机构规范为准。

## 素材与许可

- 真实 CT：Mikael Häggström，*High-resolution computed tomograph of a normal thorax, axial plane (42)*，
  Public Domain / CC0，Wikimedia Commons。
  <https://commons.wikimedia.org/wiki/File:High-resolution_computed_tomograph_of_a_normal_thorax,_axial_plane_(42).jpg>
- 动态读片 CT、认图练习与器官分割：**TotalSegmentator-CT-Lite**（Hugging Face，CC BY 4.0），胸部 `s1278`、腹部 `s0245`、头颈 `s0326`。
  原始论文：Wasserthal J, Breit HC, Meyer MT, et al. *TotalSegmentator: Robust Segmentation of 104 Anatomic Structures in CT Images*.
  Radiology: Artificial Intelligence. 2023;5(5):e230024. DOI: 10.1148/ryai.230024。
  数据集：<https://huggingface.co/datasets/YongchengYAO/TotalSegmentator-CT-Lite>
- 脑 MRI 动态读片来自 OpenNeuro ds000107 sub-05 T1w（CC BY 4.0）。
- 骨盆 CT 图：**MedPelvis3D v4.0.0**，病例 `600001`，CC BY 4.0。
  DOI: 10.5281/zenodo.23290740 ｜ <https://zenodo.org/records/23290740>
- 前四课真实 CT 图：同样来自 TotalSegmentator-CT-Lite `s1278`（CC BY 4.0）的 CT 与公开 mask；`assets/ct-lessons/` 内有逐图说明。
- 心脏解剖插画：前面观 Patrick J. Lynch，*Heart anterior exterior view*，CC BY 2.5；后面观 BruceBlaus（Blausen Medical），*Blausen 0456 Heart Posterior*，CC BY 3.0。
  <https://commons.wikimedia.org/wiki/File:Heart_anterior_exterior_view.jpg>
  <https://commons.wikimedia.org/wiki/File:Blausen_0456_Heart_Posterior.png>
- 当前活动课程的 CT 与 mask 图都来自上述公开数据；心脏前/后面观为署名授权插图；脑 MRI 来自 PLOS ONE 2015（CC BY 4.0）；甲状腺超声来自 Nevit Dilmen（CC BY-SA 3.0）。已无自制示意图。
- 语音：macOS 系统语音 `Tingting` / `Samantha` 合成，供本地学习样片使用。

本仓库内容归原作者所有；第三方素材以其各自许可为准。
