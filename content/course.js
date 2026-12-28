window.COURSE = {
  "meta": {
    "version": "4.0.0",
    "titleCN": "影像解剖五分钟",
    "titleEN": "Imaging Anatomy in Five",
    "taglineCN": "每天 5 分钟，看懂影像解剖",
    "taglineEN": "Five minutes a day. Learn imaging anatomy.",
    "descriptionCN": "按部位和影像方式编排的影像解剖与读片入门短课：听、看、点一下，一次只学一个概念。",
    "lessonMinutes": 5
  },
  "practice": [
    {"id":"liver", "zh":"请点出肝", "en":"Find the liver", "slices":[53,60,48,65], "lesson":"liver-spleen"},
    {"id":"spleen", "zh":"请点出脾", "en":"Find the spleen", "slices":[42,53,35,49], "lesson":"liver-spleen"},
    {"id":"kidney-right", "zh":"请点出右肾", "en":"Find the right kidney", "slices":[89,85,91,83], "lesson":"kidneys-aorta"},
    {"id":"kidney-left", "zh":"请点出左肾", "en":"Find the left kidney", "slices":[79,73,81,76], "lesson":"kidneys-aorta"}
  ],
  "modules": [
    {
      "id": "first-look",
      "no": "01",
      "titleCN": "影像基础",
      "titleEN": "IMAGING FUNDAMENTALS",
      "blurbCN": "方位、CT 值、窗技术与断层影像的阅读基础。",
      "blurbEN": "Orientation, attenuation, windowing and the basics of cross-sectional images.",
      "accent": "blue",
      "lessons": [
        "orientation",
        "density",
        "volume"
      ],
      "region": "影像基础",
      "modality": "CT"
    },
    {
      "id": "chest-anatomy",
      "no": "02",
      "titleCN": "胸部 · CT",
      "titleEN": "CHEST · CT",
      "blurbCN": "按教材的胸部断层解剖，认识肺、气道、肺血管和纵隔。",
      "blurbEN": "Chest CT anatomy: lungs, airways, pulmonary vessels and mediastinum.",
      "accent": "sand",
      "lessons": [
        "chest-overview",
        "two-trees",
        "paired-bronchus",
        "pulmonary-veins",
        "airway-tree",
        "lobes-pleura",
        "mediastinum"
      ],
      "region": "胸部",
      "modality": "CT"
    },
    {
      "id": "pelvis-ct",
      "no": "03",
      "titleCN": "骨盆 · CT",
      "titleEN": "PELVIS · CT",
      "blurbCN": "骨盆骨性结构的横断位 CT 与骨窗。",
      "blurbEN": "Cross-sectional CT and bone-window anatomy of the pelvis.",
      "accent": "bone",
      "lessons": [
        "bone-window",
        "pelvis-bones"
      ],
      "region": "骨盆",
      "modality": "CT"
    },
    {
      "id": "mri-pilot",
      "no": "04",
      "titleCN": "脑 · MRI",
      "titleEN": "BRAIN · MRI",
      "blurbCN": "正常脑的 T1 加权 MRI，认识 MRI 的横断位。",
      "blurbEN": "Normal-brain T1-weighted MRI: the axial plane.",
      "accent": "green",
      "region": "脑",
      "modality": "MRI",
      "lessons": [
        "brain-mri"
      ]
    },
    {
      "id": "us-pilot",
      "no": "05",
      "titleCN": "颈部 · 超声",
      "titleEN": "NECK · ULTRASOUND",
      "blurbCN": "一张真实甲状腺超声，认识超声的实时灰阶成像。",
      "blurbEN": "A real thyroid ultrasound: real-time grey-scale imaging.",
      "accent": "coral",
      "region": "颈部",
      "modality": "超声",
      "lessons": [
        "thyroid-us"
      ]
    },
    {
      "id": "abdomen-ct",
      "no": "06",
      "titleCN": "腹部 · CT",
      "titleEN": "ABDOMEN · CT",
      "blurbCN": "横断位与冠状位认识肝、脾、胃、胰腺和双肾。",
      "blurbEN": "Liver, spleen, stomach, pancreas and kidneys on CT.",
      "accent": "teal",
      "region": "腹部",
      "modality": "CT",
      "lessons": [
        "abdomen-overview",
        "liver-spleen",
        "kidneys-aorta"
      ]
    },
    {
      "id": "neck-ct",
      "no": "07",
      "titleCN": "头颈 · CT",
      "titleEN": "HEAD & NECK · CT",
      "blurbCN": "认识脑、颅骨、甲状腺、气管和颈动脉。",
      "blurbEN": "Brain, skull, thyroid, trachea and carotid arteries.",
      "accent": "navy",
      "region": "头颈",
      "modality": "CT",
      "lessons": [
        "head-brain-skull",
        "thyroid-trachea-esophagus",
        "carotid-vertebrae"
      ]
    }
  ],
  "lessons": {
    "orientation": {
      "titleCN": "横断位 CT：方位与阅片基础",
      "titleEN": "Axial CT: orientation and reading basics",
      "blurbCN": "轴位图上的左右，和站在床边看到的相反。",
      "blurbEN": "First, make sure left is left.",
      "steps": [
        {
          "kicker": "方位 · ORIENTATION",
          "art": "ct-orientation-axial",
          "alt": "真实胸部 CT 轴位，标出 R/L、A/P 方位。",
          "titleCN": "横断位图像",
          "titleEN": "The axial (transverse) image",
          "detailCN": "所以画面左边是患者的右侧；画面右边是患者的左侧。",
          "detailEN": "So the patient’s right is on your left, and the patient’s left is on your right.",
          "noteCN": "先找图上的 R / L 标记，再认结构。",
          "noteEN": "Find the R and L markers first.",
          "terms": [
            "axial"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 轴位",
          "artLabelEN": "real CT"
        },
        {
          "kicker": "三个平面 · THREE PLANES",
          "art": "ct-orientation-planes",
          "alt": "同一份胸部 CT 的轴位、冠状位和矢状位真实切片。",
          "titleCN": "同一套数据，有三个标准切面",
          "titleEN": "One volume, three standard planes.",
          "detailCN": "轴位、冠状位、矢状位，是同一团数据的不同切法。",
          "detailEN": "Axial, coronal and sagittal are three ways of slicing the same volume.",
          "noteCN": "切面是观察方向，不是一个器官。",
          "noteEN": "A plane is a view, not an organ.",
          "terms": [
            "coronal",
            "sagittal"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 三切面",
          "artLabelEN": "real CT"
        },
        {
          "kicker": "再看一例 · CHECK AGAIN",
          "art": "ct-orientation-landmarks",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 轴位",
          "artLabelEN": "real CT · axial",
          "alt": "胸部 CT 轴位，标出脊柱、胸骨与前后方向：脊柱在画面后方，胸骨在前方。",
          "titleCN": "再看一例：用脊柱和胸骨定方位",
          "titleEN": "Another example: locate posterior using the spine",
          "detailCN": "脊柱在轴位的后方（画面下方），胸骨在前方（画面上方）。",
          "detailEN": "The spine sits posteriorly (toward the bottom of the image); the sternum is anterior (top).",
          "noteCN": "先用脊柱和胸骨确认方向，再找左右。",
          "noteEN": "Use the spine and sternum to confirm orientation before checking left and right.",
          "terms": [
            "axial"
          ]
        }
      ],
      "quiz": {
        "questionCN": "在标准轴位 CT 上，画面右侧通常是患者的哪一侧？",
        "questionEN": "On a standard axial CT, which side of the patient is usually on the right of the image?",
        "options": [
          {
            "cn": "右侧",
            "en": "Right",
            "correct": false
          },
          {
            "cn": "左侧",
            "en": "Left",
            "correct": true
          },
          {
            "cn": "前方",
            "en": "Anterior",
            "correct": false
          }
        ],
        "correctCN": "对：画面右侧通常是患者的左侧。",
        "correctEN": "Yes: image right is usually the patient’s left.",
        "wrongCN": "再想想：从脚底往上看，左右会反过来。",
        "wrongEN": "Try again: viewing from the feet swaps left and right."
      },
      "takeaways": [
        {
          "cn": "标准轴位从脚底往上看：画面左边是患者右侧。",
          "en": "On a standard axial CT, image left is the patient’s right."
        },
        {
          "cn": "轴位、冠状位、矢状位是同一套数据的三个切面。",
          "en": "Axial, coronal and sagittal are three cuts through the same data."
        }
      ],
      "level": "入门",
      "prereq": [],
      "sourceCN": "《断层影像解剖学》第一章 入门篇；《影像解剖学》第一章第五节、第八章第二节"
    },
    "density": {
      "titleCN": "CT 成像与窗技术",
      "titleEN": "CT imaging and window technique",
      "blurbCN": "空气黑、骨白、软组织灰；窗宽与窗位只改变显示方式。",
      "blurbEN": "Air is dark, bone is bright, soft tissue is grey; window width and level change only the display.",
      "steps": [
        {
          "kicker": "密度 · ATTENUATION",
          "art": "ct-density-hu",
          "alt": "真实胸部 CT 轴位，旁边有 HU 参考色阶：空气 -1000、水 0、骨 +1000。",
          "titleCN": "CT 灰度与 CT 值",
          "titleEN": "CT grey scale and attenuation",
          "detailCN": "空气很黑；骨和金属很白；水和软组织在中间。",
          "detailEN": "Air is dark; bone and metal are bright; water and soft tissue sit in between.",
          "noteCN": "CT 值用 HU 表示：空气约 −1000，水约 0。",
          "noteEN": "CT attenuation is measured in Hounsfield units (HU): air is about −1000, water about 0.",
          "terms": [
            "hu"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · HU 参考",
          "artLabelEN": "real CT"
        },
        {
          "kicker": "调窗 · WINDOWING",
          "art": "ct-density-windows",
          "alt": "同一层真实胸部 CT：左边肺窗，右边纵隔窗。",
          "titleCN": "窗宽与窗位",
          "titleEN": "Window width and window level",
          "detailCN": "同一张 CT，用肺窗看肺，用纵隔窗看软组织。",
          "detailEN": "The same scan can use a lung window or a mediastinal window.",
          "noteCN": "窗宽和窗位，决定哪些灰度被展开。",
          "noteEN": "Window width and level decide which greys are spread out.",
          "terms": [
            "window"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 同层两窗",
          "artLabelEN": "real CT"
        },
        {
          "kicker": "再看一例 · THREE WINDOWS",
          "art": "ct-density-three-windows",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 三种窗",
          "artLabelEN": "real CT · three windows",
          "alt": "同一层胸部 CT 的三种显示窗，从左到右：肺窗、纵隔窗、骨窗。",
          "titleCN": "再看一例：肺窗、纵隔窗、骨窗",
          "titleEN": "Another look: lung, mediastinal and bone windows",
          "detailCN": "肺窗看肺，纵隔窗看软组织，骨窗看骨；它们来自同一份数据。",
          "detailEN": "Lung window for lung, mediastinal window for soft tissue, bone window for bone—all from the same data.",
          "noteCN": "窗不是新的 CT，也不是不同病人。",
          "noteEN": "A window is not a new scan or a different patient.",
          "terms": [
            "window"
          ]
        }
      ],
      "quiz": {
        "questionCN": "在肺窗 CT 上，空气通常是什么颜色？",
        "questionEN": "On a lung-window CT, what colour is air usually?",
        "options": [
          {
            "cn": "白色",
            "en": "White",
            "correct": false
          },
          {
            "cn": "灰色",
            "en": "Grey",
            "correct": false
          },
          {
            "cn": "黑色",
            "en": "Black",
            "correct": true
          }
        ],
        "correctCN": "对。空气密度最低，所以最黑。",
        "correctEN": "Yes. Air has the lowest density, so it is the darkest.",
        "wrongCN": "再想想：CT 上密度越低，越黑。",
        "wrongEN": "Try again: lower density is darker on CT."
      },
      "takeaways": [
        {
          "cn": "CT 的黑白反映密度：空气黑、骨白、软组织灰。",
          "en": "CT greys reflect density: air is dark, bone bright, soft tissue grey."
        },
        {
          "cn": "调窗只改变显示方式，不改变原始数据。",
          "en": "Windowing changes the display, not the raw data."
        }
      ],
      "level": "入门",
      "prereq": [],
      "sourceCN": "《断层影像解剖学》第一章 图像显示；《影像解剖学》第一章第一节"
    },
    "volume": {
      "titleCN": "断层影像的体数据与多平面重建",
      "titleEN": "Volumetric data and multiplanar reconstruction",
      "blurbCN": "同一套 CT 体数据可以在横断位、冠状位和矢状位观察。",
      "blurbEN": "One CT volume can be viewed in axial, coronal and sagittal planes.",
      "steps": [
        {
          "kicker": "三维 · VOLUME",
          "art": "ct-volume-stack",
          "alt": "同一份胸部 CT 的六张轴位切片，从肺尖到肺底叠成体数据。",
          "titleCN": "CT 是一个体数据",
          "titleEN": "A CT scan is a volume of data.",
          "detailCN": "很多张切片叠在一起，每个小格叫体素 voxel。",
          "detailEN": "Many slices stack into one volume; each little cell is a voxel.",
          "noteCN": "轴位看一层，冠状位和矢状位像把体数据竖着切开。",
          "noteEN": "Axial shows one level; coronal and sagittal cut the volume vertically.",
          "terms": [
            "voxel"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 切片堆叠",
          "artLabelEN": "real CT"
        },
        {
          "kicker": "肺叶 · LUNG LOBES",
          "art": "ct-volume-segmentation",
          "alt": "真实胸部 CT 横断位，用不同颜色标出公开肺叶标注的各肺叶区域。",
          "titleCN": "肺叶在横断位 CT 上的分布",
          "titleEN": "Lobar anatomy on axial CT.",
          "detailCN": "右肺有上、中、下三叶，左肺有上、下两叶；叶间裂把相邻肺叶分开。",
          "detailEN": "The right lung has upper, middle and lower lobes; the left has upper and lower lobes. Fissures separate adjacent lobes.",
          "noteCN": "图中的彩色区域来自公开的肺叶标注，只用来提示各肺叶的位置。",
          "noteEN": "The coloured regions are public lobe labels and only show where the lobes lie.",
          "terms": [
            "lobe",
            "fissure"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 肺叶标注",
          "artLabelEN": "real CT · lobe labels"
        },
        {
          "kicker": "再看一例 · THREE VIEWS",
          "art": "ct-volume-crosshair",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 三平面定位",
          "artLabelEN": "real CT · 3-plane crosshair",
          "alt": "同一处体素在轴位、冠状位、矢状位三张真实 CT 中的十字线位置。",
          "titleCN": "再看一例：一个体素，三个切面",
          "titleEN": "Another look: one voxel, three planes",
          "detailCN": "同一位置的体素，在轴位、冠状位、矢状位各有一个坐标。",
          "detailEN": "One voxel has a coordinate in each view: axial, coronal and sagittal.",
          "noteCN": "十字线只是提示：你看的是同一个 3D 点。",
          "noteEN": "The crosshair simply shows that you are looking at the same 3-D point.",
          "terms": [
            "voxel",
            "coronal",
            "sagittal"
          ]
        }
      ],
      "quiz": {
        "questionCN": "右肺通常分为几叶？",
        "questionEN": "How many lobes does the right lung usually have?",
        "options": [
          {
            "cn": "两叶",
            "en": "Two lobes",
            "correct": false
          },
          {
            "cn": "三叶",
            "en": "Three lobes",
            "correct": true
          },
          {
            "cn": "四叶",
            "en": "Four lobes",
            "correct": false
          }
        ],
        "correctCN": "对，右肺通常有上、中、下三叶。",
        "correctEN": "Yes. The right lung usually has upper, middle and lower lobes.",
        "wrongCN": "再想想：右肺有上、中、下三叶。",
        "wrongEN": "Try again: the right lung has upper, middle and lower lobes."
      },
      "takeaways": [
        {
          "cn": "CT 是三维体数据；同一套数据可以从横断位、冠状位和矢状位观察。",
          "en": "CT is a three-dimensional volume; the same data can be viewed in axial, coronal and sagittal planes."
        }
      ],
      "level": "基础",
      "prereq": [
        "orientation"
      ],
      "sourceCN": "《断层影像解剖学》第一章 多平面重组和3D成像；《影像解剖学》第一章第一节"
    },
    "chest-overview": {
      "titleCN": "胸部横断位 CT：胸廓、肺与纵隔",
      "titleEN": "Chest CT: thoracic cage, lungs and mediastinum",
      "blurbCN": "先分区域：胸壁、胸膜、肺、纵隔、气道。",
      "blurbEN": "Chest wall, pleura, lung, mediastinum, airway.",
      "steps": [
        {
          "kicker": "五个区域 · FIVE ZONES",
          "art": "ct-chest-zones",
          "alt": "真实胸部 CT 轴位，用数字 1–5 标出胸壁、胸膜、肺、纵隔和气道。",
          "titleCN": "胸壁、胸膜、肺与纵隔",
          "titleEN": "Chest wall, pleura, lung and mediastinum",
          "detailCN": "胸壁 → 胸膜 → 肺 → 纵隔。纵隔位于两肺之间。",
          "detailEN": "Chest wall → pleura → lungs → mediastinum. The mediastinum sits between the lungs.",
          "noteCN": "看图上的 1–5：胸壁、胸膜、肺、纵隔、气道。",
          "noteEN": "Use the numbers: chest wall, pleura, lung, mediastinum, airway.",
          "terms": [
            "pleura",
            "mediastinum"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 轴位",
          "artLabelEN": "real CT"
        },
        {
          "kicker": "不只看肺 · MORE THAN LUNGS",
          "art": "ct-chest-structures",
          "alt": "真实胸部 CT 轴位叠加公开分割：心脏、主动脉、气道和肺静脉用不同颜色标出。",
          "titleCN": "肺之外的结构",
          "titleEN": "Structures beyond the lungs",
          "detailCN": "还要看气道、肺血管、心脏、大血管、食管和淋巴结。",
          "detailEN": "Also check airways, pulmonary vessels, heart, great vessels, esophagus and lymph nodes.",
          "noteCN": "先认区域，再认单个结构。",
          "noteEN": "Recognize the region first, then the structure. Do not stare at one small spot.",
          "terms": [
            "trachea"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 分割标签",
          "artLabelEN": "real CT"
        },
        {
          "kicker": "再看一例 · CORONAL",
          "art": "ct-chest-coronal",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 冠状位",
          "artLabelEN": "real CT · coronal",
          "alt": "胸部 CT 冠状位，标出左右肺和中间的纵隔。",
          "titleCN": "再看一例：冠状位上的纵隔",
          "titleEN": "Another look: the mediastinum on coronal images",
          "detailCN": "在冠状位上看，左右肺像两扇门，中间是纵隔。",
          "detailEN": "In the coronal view the two lungs sit on either side; the mediastinum stays in the middle.",
          "noteCN": "切面变了，区域关系没变。",
          "noteEN": "The view changes; the regional relationships do not.",
          "terms": [
            "mediastinum",
            "coronal"
          ]
        }
      ],
      "quiz": {
        "questionCN": "心脏、气管和食管主要位于哪里？",
        "questionEN": "Where are the heart, trachea and esophagus mainly located?",
        "options": [
          {
            "cn": "肺内",
            "en": "Inside the lungs",
            "correct": false
          },
          {
            "cn": "胸壁",
            "en": "In the chest wall",
            "correct": false
          },
          {
            "cn": "纵隔",
            "en": "In the mediastinum",
            "correct": true
          }
        ],
        "correctCN": "对，它们在两肺之间的纵隔里。",
        "correctEN": "Yes — they sit in the mediastinum, between the lungs.",
        "wrongCN": "再想想：两肺之间的区域叫什么？",
        "wrongEN": "Try again: what is the area between the lungs called?"
      },
      "takeaways": [
        {
          "cn": "胸部 CT 先分区域：胸壁、胸膜、肺、纵隔、气道。",
          "en": "First divide a chest CT into zones: chest wall, pleura, lung, mediastinum, airway."
        }
      ],
      "level": "基础",
      "prereq": [
        "orientation"
      ],
      "sourceCN": "《断层影像解剖学》第六章 胸腔；《影像解剖学》第八章 胸·第二节 横断位CT"
    },
    "two-trees": {
      "titleCN": "肺循环：肺动脉与肺静脉",
      "titleEN": "Pulmonary circulation: pulmonary arteries and veins",
      "blurbCN": "肺动脉去肺，肺静脉回左心房。",
      "blurbEN": "Pulmonary arteries go to the lungs; veins return to the left atrium.",
      "steps": [
        {
          "kicker": "真实心脏 · REAL HEART",
          "art": "heart-anatomy-exterior",
          "alt": "正常心脏前面观的医学插图：可见心房、心室和连接的大血管；用于说明心脏的真实形态。",
          "titleCN": "先看真实的心脏",
          "titleEN": "First look at a real heart.",
          "detailCN": "右心室把血送进肺动脉；肺静脉把氧合血送回左心房。",
          "detailEN": "The right ventricle sends blood into the pulmonary arteries; pulmonary veins return oxygenated blood to the left atrium.",
          "noteCN": "这是正常心脏前面观的医学插图；下一步再把两套血管树拆开看。",
          "noteEN": "This is a normal heart in anterior view. Next we will separate the two vessel trees.",
          "terms": [
            "pulmonary-artery",
            "pulmonary-vein"
          ],
          "artTone": "soft",
          "artLabelCN": "真实解剖插图 · 心脏前面观",
          "artLabelEN": "Patrick J. Lynch · CC BY 2.5"
        },
        {
          "kicker": "两条路线 · TWO ROUTES",
          "art": "heart-posterior-pulmonary-veins",
          "alt": "心脏后面观的医学插图：左、右肺动脉与肺静脉分别标注在心脏后方；用于区分两条循环路线。",
          "titleCN": "肺动脉与肺静脉的走行",
          "titleEN": "Different courses of pulmonary arteries and veins",
          "detailCN": "肺动脉跟着支气管分支；肺静脉走另一条路，回到左心房。",
          "detailEN": "Pulmonary arteries branch with the bronchi; pulmonary veins take another route back to the left atrium.",
          "noteCN": "接下来几课，就沿着这两条路线走。",
          "noteEN": "The next lessons follow these two routes.",
          "terms": [
            "pulmonary-artery",
            "pulmonary-vein"
          ],
          "artTone": "soft",
          "artLabelCN": "真实解剖插图 · 心脏后面观",
          "artLabelEN": "BruceBlaus · CC BY 3.0"
        }
      ],
      "quiz": {
        "questionCN": "肺静脉把血送回哪里？",
        "questionEN": "Where do pulmonary veins return blood?",
        "options": [
          {
            "cn": "右心室",
            "en": "Right ventricle",
            "correct": false
          },
          {
            "cn": "左心房",
            "en": "Left atrium",
            "correct": true
          },
          {
            "cn": "左心室",
            "en": "Left ventricle",
            "correct": false
          }
        ],
        "correctCN": "对，肺静脉回到左心房。",
        "correctEN": "Yes — pulmonary veins return to the left atrium.",
        "wrongCN": "再想想：肺静脉的终点是哪个心腔？",
        "wrongEN": "Try again: which heart chamber is the endpoint of the pulmonary veins?"
      },
      "takeaways": [
        {
          "cn": "肺动脉：右心室 → 肺；肺静脉：肺 → 左心房。",
          "en": "Pulmonary artery: right ventricle → lungs. Pulmonary vein: lungs → left atrium."
        }
      ],
      "level": "基础",
      "prereq": [
        "chest-overview"
      ],
      "sourceCN": "《断层影像解剖学》第六章 心脏及其血液循环、大血管；《影像解剖学》第八章第三节 心脏和大血管"
    },
    "paired-bronchus": {
      "titleCN": "支气管与肺动脉伴行的断层解剖",
      "titleEN": "Bronchovascular anatomy: bronchi and pulmonary arteries on CT",
      "blurbCN": "在 CT 上找一对同行的结构。",
      "blurbEN": "Find the pair that travels together on CT.",
      "steps": [
        {
          "kicker": "伴行 · TRAVEL TOGETHER",
          "art": "ct-pair",
          "alt": "胸部 CT 轴位：黄色虚线圈标出支气管，蓝色实线圈标出伴行的肺动脉。",
          "titleCN": "肺动脉与支气管伴行",
          "titleEN": "Pulmonary arteries accompany the bronchi",
          "detailCN": "在肺里，肺动脉和支气管常常成对出现。",
          "detailEN": "In the lung, pulmonary arteries and bronchi usually travel together.",
          "noteCN": "找成对的结构：一条气道，一条动脉。",
          "noteEN": "Look for a pair: one airway, one artery.",
          "terms": [
            "bronchus",
            "pulmonary-artery"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 支气管与肺动脉",
          "artLabelEN": "real CT · bronchus and artery"
        },
        {
          "kicker": "真实 CT · LOOK",
          "art": "ct-pair",
          "annotations": "paired-bronchus-ct",
          "alt": "胸部 CT 轴位教学图，带有可交互显示的支气管和肺动脉标注。",
          "titleCN": "在 CT 上，找这一对",
          "titleEN": "Find the pair on CT.",
          "detailCN": "先找成对的结构：一条气道，一条动脉。找到后点“显示标注”核对。",
          "detailEN": "Look for a pair: one airway, one artery. Reveal the labels when you are ready to check.",
          "noteCN": "亮暗会随窗和增强变化，位置关系更可靠。",
          "noteEN": "Brightness changes with window and contrast; the relationship is more reliable.",
          "terms": [
            "bronchus",
            "pulmonary-artery"
          ]
        }
      ],
      "quiz": {
        "questionCN": "哪个结构通常和支气管伴行？",
        "questionEN": "Which structure usually travels with the bronchus?",
        "options": [
          {
            "cn": "肺静脉",
            "en": "Pulmonary vein",
            "correct": false
          },
          {
            "cn": "肺动脉",
            "en": "Pulmonary artery",
            "correct": true
          }
        ],
        "correctCN": "对，是肺动脉。它和支气管一起分支。",
        "correctEN": "Yes — the pulmonary artery. It branches with the bronchus.",
        "wrongCN": "再想想：谁和支气管一起分支？",
        "wrongEN": "Try again: which one branches with the bronchus?"
      },
      "takeaways": [
        {
          "cn": "CT 上找伴行对：支气管 + 肺动脉。",
          "en": "On CT, look for the pair: bronchus + pulmonary artery."
        }
      ],
      "level": "基础",
      "prereq": [
        "two-trees",
        "airway-tree"
      ],
      "sourceCN": "《断层影像解剖学》第六章 支气管；《影像解剖学》第八章第二节 横断位CT"
    },
    "pulmonary-veins": {
      "titleCN": "肺静脉与左心房",
      "titleEN": "Pulmonary veins and the left atrium",
      "blurbCN": "它们走另一条路线，最后进入左心房。",
      "blurbEN": "They take a different route back to the left atrium.",
      "steps": [
        {
          "kicker": "回流 · RETURN",
          "art": "heart-posterior-pulmonary-veins",
          "alt": "心脏后面观的医学插图：左、右肺静脉汇入左心房区域；图上用英文标出肺动脉、主动脉等结构。",
          "titleCN": "肺静脉回到左心房",
          "titleEN": "Pulmonary veins return to the left atrium.",
          "detailCN": "通常有四支主肺静脉，把氧合血送入左心房。",
          "detailEN": "Usually four main pulmonary veins deliver oxygenated blood to the left atrium.",
          "noteCN": "图上 “Left / Right pulmonary veins” 是左、右肺静脉；它们从后方汇入左心房。",
          "noteEN": "The labels “Left / Right pulmonary veins” mark the veins entering the left atrium from behind.",
          "terms": [
            "left-atrium"
          ],
          "artTone": "soft",
          "artLabelCN": "真实解剖插图 · 心脏后面观",
          "artLabelEN": "BruceBlaus · CC BY 3.0"
        },
        {
          "kicker": "不同的路线 · A DIFFERENT ROUTE",
          "art": "heart-posterior-pulmonary-veins",
          "alt": "心脏后面观的医学插图：左、右肺静脉从两侧肺向中央的左心房区域汇合。",
          "titleCN": "肺静脉不与支气管伴行",
          "titleEN": "Pulmonary veins do not follow the bronchi",
          "detailCN": "肺静脉走行在肺段之间，最后一起回到左心房。",
          "detailEN": "Pulmonary veins run between segments and end at the left atrium.",
          "noteCN": "在 CT 上，判断动脉还是静脉，不能只看亮不亮。",
          "noteEN": "On CT, do not judge artery versus vein by brightness alone.",
          "terms": [
            "pulmonary-vein",
            "left-atrium"
          ],
          "artTone": "soft",
          "artLabelCN": "真实解剖插图 · 心脏后面观",
          "artLabelEN": "BruceBlaus · CC BY 3.0"
        }
      ],
      "quiz": {
        "questionCN": "肺静脉的终点是？",
        "questionEN": "Where do pulmonary veins end?",
        "options": [
          {
            "cn": "左心室",
            "en": "Left ventricle",
            "correct": false
          },
          {
            "cn": "右心房",
            "en": "Right atrium",
            "correct": false
          },
          {
            "cn": "左心房",
            "en": "Left atrium",
            "correct": true
          }
        ],
        "correctCN": "对，是左心房。",
        "correctEN": "Yes — the left atrium.",
        "wrongCN": "再想想：肺静脉把血送回哪个心房？",
        "wrongEN": "Try again: which atrium receives the pulmonary veins?"
      },
      "takeaways": [
        {
          "cn": "肺动脉伴支气管；肺静脉回左心房。",
          "en": "Pulmonary arteries follow the bronchi; pulmonary veins return to the left atrium."
        }
      ],
      "level": "基础",
      "prereq": [
        "two-trees"
      ],
      "sourceCN": "《断层影像解剖学》第六章 心脏及其血液循环、大血管；《影像解剖学》第八章第三节 心脏和大血管"
    },
    "airway-tree": {
      "titleCN": "气管、主支气管与支气管树",
      "titleEN": "Trachea, main bronchi and the bronchial tree",
      "blurbCN": "气管在隆突分叉，再一层层分成支气管。",
      "blurbEN": "The trachea divides at the carina, then branches again and again.",
      "steps": [
        {
          "kicker": "分叉 · CARINA",
          "art": "ct-orientation-axial",
          "alt": "胸部 CT 横断位（隆突附近）：中央气道在该层面分成左、右主支气管。",
          "titleCN": "气管在隆突分叉",
          "titleEN": "The trachea divides at the carina.",
          "detailCN": "气管分成左、右主支气管；分叉处叫隆突 carina。",
          "detailEN": "The trachea splits into left and right main bronchi at the carina.",
          "noteCN": "右主支气管通常更短、更宽、更陡直。",
          "noteEN": "The right main bronchus is usually shorter, wider and more vertical.",
          "terms": [
            "trachea",
            "carina",
            "main-bronchus"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 隆突层面",
          "artLabelEN": "real CT · carina level"
        },
        {
          "kicker": "支气管树 · BRONCHIAL TREE",
          "art": "ct-chest-coronal",
          "alt": "胸部 CT 冠状位：中央气道与两侧肺野；支气管向肺内分支。",
          "titleCN": "支气管的分级",
          "titleEN": "Order of bronchial branching",
          "detailCN": "主支气管 → 叶支气管 → 段支气管，像一棵树。",
          "detailEN": "Main bronchi → lobar bronchi → segmental bronchi, like a tree.",
          "noteCN": "肺动脉沿着这棵树一起分支。",
          "noteEN": "Pulmonary arteries branch along this tree.",
          "terms": [
            "bronchial-tree"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 冠状位",
          "artLabelEN": "real CT · coronal"
        }
      ],
      "quiz": {
        "questionCN": "气管分叉的位置叫什么？",
        "questionEN": "What is the point where the trachea divides called?",
        "options": [
          {
            "cn": "肺门",
            "en": "Hilum",
            "correct": false
          },
          {
            "cn": "隆突",
            "en": "Carina",
            "correct": true
          },
          {
            "cn": "叶间裂",
            "en": "Fissure",
            "correct": false
          }
        ],
        "correctCN": "对，是隆突 carina。",
        "correctEN": "Yes — the carina.",
        "wrongCN": "再想想：气管分叉处的结构叫什么？",
        "wrongEN": "Try again: what structure lies at the tracheal bifurcation?"
      },
      "takeaways": [
        {
          "cn": "气道从气管→隆突→主支气管→叶/段支气管；肺动脉跟着它走。",
          "en": "Airway: trachea → carina → main bronchi → lobar and segmental bronchi; the pulmonary artery follows."
        }
      ],
      "level": "基础",
      "prereq": [
        "chest-overview"
      ],
      "sourceCN": "《断层影像解剖学》第六章 支气管；《影像解剖学》第八章第二节 横断位CT"
    },
    "lobes-pleura": {
      "titleCN": "肺叶、叶间裂与胸膜",
      "titleEN": "Lobes, fissures and pleura",
      "blurbCN": "右三叶、左两叶；叶间裂分叶，胸膜围成胸膜腔。",
      "blurbEN": "Right three, left two; fissures divide, pleura wraps.",
      "steps": [
        {
          "kicker": "肺叶 · LOBES",
          "art": "ct-volume-segmentation",
          "alt": "胸部 CT 横断位叠加公开肺叶标注：不同颜色标出各肺叶。",
          "titleCN": "右肺三叶，左肺两叶",
          "titleEN": "Right lung: three lobes. Left lung: two.",
          "detailCN": "右肺：上、中、下叶；左肺：上、下叶，左肺上叶还包含舌叶。",
          "detailEN": "Right: upper, middle, lower. Left: upper and lower; the left upper lobe includes the lingula.",
          "noteCN": "右肺有水平裂；左右肺都有斜裂。",
          "noteEN": "The right lung has a horizontal fissure; both lungs have an oblique fissure.",
          "terms": [
            "lobe",
            "fissure"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 肺叶标注",
          "artLabelEN": "real CT · lobe labels"
        },
        {
          "kicker": "胸膜 · PLEURA",
          "art": "ct-chest-coronal",
          "alt": "胸部 CT 冠状位：两肺与中央纵隔；肺表面与胸壁相邻。",
          "titleCN": "叶间裂分开肺叶，胸膜包住肺",
          "titleEN": "Fissures separate lobes; pleura wraps the lung.",
          "detailCN": "脏层胸膜贴在肺表面，壁层胸膜贴在胸壁内侧；中间是胸膜腔。",
          "detailEN": "Visceral pleura covers the lung; parietal pleura lines the chest wall. The pleural cavity lies between them.",
          "noteCN": "液体可形成胸腔积液，气体可形成气胸。",
          "noteEN": "Fluid in this space is a pleural effusion; air is a pneumothorax.",
          "terms": [
            "pleura",
            "pleural-cavity",
            "pleural-effusion",
            "pneumothorax"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 冠状位",
          "artLabelEN": "real CT · coronal"
        }
      ],
      "quiz": {
        "questionCN": "右肺通常有几叶？",
        "questionEN": "How many lobes does the right lung usually have?",
        "options": [
          {
            "cn": "1 叶",
            "en": "1 lobe",
            "correct": false
          },
          {
            "cn": "2 叶",
            "en": "2 lobes",
            "correct": false
          },
          {
            "cn": "3 叶",
            "en": "3 lobes",
            "correct": true
          }
        ],
        "correctCN": "对，右肺通常有三叶。",
        "correctEN": "Yes — the right lung usually has three lobes.",
        "wrongCN": "再想想：右肺三叶、左肺两叶。",
        "wrongEN": "Try again: right three, left two."
      },
      "takeaways": [
        {
          "cn": "右三叶、左两叶；叶间裂分叶，胸膜围成胸膜腔。",
          "en": "Right three lobes, left two; fissures divide lobes and pleura encloses the pleural cavity."
        }
      ],
      "level": "基础",
      "prereq": [
        "chest-overview"
      ],
      "sourceCN": "《断层影像解剖学》第六章 肺、胸膜腔；《影像解剖学》第八章第二节 横断位CT"
    },
    "mediastinum": {
      "titleCN": "纵隔的分区与毗邻",
      "titleEN": "Mediastinal compartments and their relationships",
      "blurbCN": "心脏、大血管、气管和食管都在两肺之间。",
      "blurbEN": "Heart, great vessels, trachea and esophagus sit between the lungs.",
      "steps": [
        {
          "kicker": "纵隔 · MEDIASTINUM",
          "art": "ct-chest-zones",
          "alt": "胸部 CT 横断位，五个数字标出胸壁、胸膜、肺、纵隔和气道；纵隔位于两肺之间。",
          "titleCN": "纵隔在两肺之间",
          "titleEN": "The mediastinum sits between the lungs.",
          "detailCN": "里面有心脏、大血管、气管、食管和淋巴结。",
          "detailEN": "It contains the heart, great vessels, trachea, esophagus and lymph nodes.",
          "noteCN": "先记相邻关系，再记结构名称。",
          "noteEN": "Knowing what sits next to what matters more than memorizing every name.",
          "terms": [
            "mediastinum"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 五个区域",
          "artLabelEN": "real CT · five zones"
        },
        {
          "kicker": "相对位置 · NEIGHBORS",
          "art": "ct-chest-structures",
          "alt": "胸部 CT 横断位叠加公开结构标注：心脏、主动脉、气道和肺静脉用不同颜色显示。",
          "titleCN": "大血管的相对位置",
          "titleEN": "Relative positions of the great vessels",
          "detailCN": "升主动脉在前；降主动脉在左后；上腔静脉在右前；肺动脉干在左前。",
          "detailEN": "Ascending aorta is anterior; descending aorta is left-posterior; SVC is right-anterior; pulmonary trunk is left-anterior.",
          "noteCN": "食管在气管后方。",
          "noteEN": "The esophagus lies behind the trachea.",
          "terms": [
            "trachea"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 结构标注",
          "artLabelEN": "real CT · structures"
        }
      ],
      "quiz": {
        "questionCN": "食管在气管的哪个方向？",
        "questionEN": "Which direction is the esophagus from the trachea?",
        "options": [
          {
            "cn": "前方",
            "en": "Anterior",
            "correct": false
          },
          {
            "cn": "后方",
            "en": "Posterior",
            "correct": true
          },
          {
            "cn": "左前方",
            "en": "Anterior-left",
            "correct": false
          }
        ],
        "correctCN": "对，食管在气管后方。",
        "correctEN": "Yes — the esophagus lies behind the trachea.",
        "wrongCN": "再想想：食管在气管的后方。",
        "wrongEN": "Try again: the esophagus runs behind the trachea."
      },
      "takeaways": [
        {
          "cn": "纵隔在两肺之间：心脏、大血管、气管、食管、淋巴结。",
          "en": "The mediastinum lies between the lungs: heart, great vessels, trachea, esophagus, lymph nodes."
        }
      ],
      "level": "进阶",
      "prereq": [
        "chest-overview"
      ],
      "sourceCN": "《断层影像解剖学》第六章 纵隔、大血管；《影像解剖学》第八章第二节 横断位CT"
    },
    "bone-window": {
      "titleCN": "骨窗与骨性结构",
      "titleEN": "Bone window and osseous structures",
      "blurbCN": "同一张 CT，换一个窗，骨皮质和内部纹理才分得开。",
      "blurbEN": "One CT, a different window for bone detail.",
      "steps": [
        {
          "kicker": "骨窗 · BONE WINDOW",
          "art": "bone-window-compare",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 骨窗对照",
          "artLabelEN": "real CT · window comparison",
          "alt": "骨盆 CT 同一轴位切片的并排比较：左侧软组织窗，右侧骨窗；骨窗里骨皮质和骨松质更易分开。",
          "titleCN": "骨窗的显示范围",
          "titleEN": "The bone-window display range",
          "detailCN": "骨窗只是换显示范围，让高密度的骨皮质和骨松质分得开。",
          "detailEN": "A bone window changes the display range, so the dense cortex and inner bone become distinguishable.",
          "noteCN": "同一份 CT 数据；骨头还是那块骨头。",
          "noteEN": "It is the same CT data—only the display range changes.",
          "terms": [
            "window",
            "bone-window"
          ]
        },
        {
          "kicker": "皮质与松质 · CORTEX AND MARROW",
          "art": "bone-window-detail",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 骨窗局部",
          "artLabelEN": "real CT · bone-window close-up",
          "alt": "骨盆 CT 骨窗局部放大：外圈致密亮白的骨皮质，内部呈网眼状的骨松质。",
          "titleCN": "骨皮质与骨松质",
          "titleEN": "Cortical bone and cancellous bone",
          "detailCN": "骨皮质致密、在 CT 上很白；骨松质像网眼一样，在骨窗下能看到纹理。",
          "detailEN": "Cortical bone is dense and very bright; trabecular bone is a lacy network visible in a bone window.",
          "noteCN": "“白”只表示 CT 衰减高，不等于骨密度报告。",
          "noteEN": "Bright means high attenuation, not a bone-density report.",
          "terms": [
            "bone-window",
            "window"
          ]
        }
      ],
      "quiz": {
        "questionCN": "要看骨皮质和骨松质的细节，哪个窗最合适？",
        "questionEN": "Which window is best for seeing cortical and trabecular bone detail?",
        "options": [
          {
            "cn": "骨窗",
            "en": "Bone window",
            "correct": true
          },
          {
            "cn": "肺窗",
            "en": "Lung window",
            "correct": false
          },
          {
            "cn": "纵隔窗",
            "en": "Mediastinal window",
            "correct": false
          }
        ],
        "correctCN": "对：骨窗把高密度骨的灰度拉开。",
        "correctEN": "Yes: a bone window spreads high-density bone over more greys.",
        "wrongCN": "再想想：肺窗看肺，纵隔窗看软组织；看骨细节选骨窗。",
        "wrongEN": "Try again: the lung window is for lung, the mediastinal window for soft tissue. Choose the bone window for bone detail."
      },
      "takeaways": [
        {
          "cn": "换窗不换数据：CT 值没变，只变了显示范围。",
          "en": "A window changes the display, not the CT data."
        },
        {
          "cn": "骨窗看外圈骨皮质和内部骨松质；白不等于骨密度报告。",
          "en": "A bone window shows the bright cortex and inner trabecular bone; bright does not mean a bone-density report."
        }
      ],
      "level": "基础",
      "prereq": [
        "density"
      ],
      "sourceCN": "《断层影像解剖学》第八章 盆部 骨盆；《影像解剖学》第三章第一节 骨盆（骨窗）"
    },
    "pelvis-bones": {
      "titleCN": "骨盆横断位 CT：髋骨与髋臼",
      "titleEN": "Pelvis on axial CT: hip bone and acetabulum",
      "blurbCN": "左右髋骨、骶骨和尾骨共同组成骨盆。",
      "blurbEN": "The two hip bones, sacrum and coccyx form the bony pelvis.",
      "steps": [
        {
          "kicker": "骨盆 · PELVIS",
          "art": "pelvis-bones-labelmap",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 骨性结构标注",
          "artLabelEN": "real CT · bony labels",
          "alt": "骨盆 CT 的冠状投影与骨性结构彩色标记：左右髋骨和中央骶骨；颜色并非诊断意义。",
          "titleCN": "骨盆的骨性构成",
          "titleEN": "Bony composition of the pelvis.",
          "detailCN": "骨盆由左右髋骨、骶骨和尾骨围成。",
          "detailEN": "The pelvis is formed by the two hip bones, the sacrum and the coccyx.",
          "noteCN": "先认骨性轮廓，再看髋臼。",
          "noteEN": "First identify the bony outline, then the acetabulum.",
          "terms": [
            "pelvis",
            "hip-bone",
            "sacrum"
          ]
        },
        {
          "kicker": "髋臼 · ACETABULUM",
          "art": "pelvis-acetabulum",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 骨窗",
          "artLabelEN": "real CT · bone window",
          "alt": "骨盆 CT 轴位骨窗局部，用金色圆圈标出髋臼的位置。",
          "titleCN": "髋臼与髋关节",
          "titleEN": "Acetabulum and hip joint",
          "detailCN": "髋臼把股骨头包在里头，组成髋关节。",
          "detailEN": "The acetabulum holds the femoral head, forming the hip joint.",
          "noteCN": "髋臼的前缘、后缘可在横断位 CT 上辨认。",
          "noteEN": "The anterior and posterior margins of the acetabulum can be identified on axial CT.",
          "terms": [
            "acetabulum"
          ]
        }
      ],
      "quiz": {
        "questionCN": "骨盆的主要骨性组成，哪一项最准确？",
        "questionEN": "Which option best describes the main bones of the pelvis?",
        "options": [
          {
            "cn": "左右髋骨 + 骶骨（还有尾骨）",
            "en": "Two hip bones + sacrum (plus the coccyx)",
            "correct": true
          },
          {
            "cn": "左右股骨 + 骶骨",
            "en": "Two femurs + sacrum",
            "correct": false
          },
          {
            "cn": "左右肩胛骨 + 胸骨",
            "en": "Two scapulae + sternum",
            "correct": false
          }
        ],
        "correctCN": "对：骨盆由左右髋骨、骶骨和尾骨围成。",
        "correctEN": "Yes: the pelvis is formed by the two hip bones, the sacrum and the coccyx.",
        "wrongCN": "再想想：股骨是腿上的骨，肩胛骨在肩后；骨盆看左右髋骨、骶骨和尾骨。",
        "wrongEN": "Try again: the femurs are leg bones and the scapulae are in the shoulder. Look for the two hip bones, sacrum and coccyx."
      },
      "takeaways": [
        {
          "cn": "骨盆由左右髋骨、骶骨和尾骨围成。",
          "en": "The pelvis is formed by the two hip bones, the sacrum and the coccyx."
        },
        {
          "cn": "髋臼是髋骨上的杯口，包住股骨头，形成髋关节。",
          "en": "The acetabulum is the cup on the hip bone that holds the femoral head and forms the hip joint."
        }
      ],
      "level": "基础",
      "prereq": [
        "bone-window"
      ],
      "sourceCN": "《断层影像解剖学》第八章 盆部 骨盆、第十章 髋；《影像解剖学》第三章第一、二节"
    },
    "brain-mri": {
      "titleCN": "脑 MRI：横断位与 T1 加权",
      "titleEN": "Brain MRI: axial and T1-weighted",
      "blurbCN": "用正常脑的 T1 加权 MRI，看 MRI 的横断位和灰阶。",
      "blurbEN": "A normal-brain T1-weighted MRI: axial plane and grey scale.",
      "steps": [
        {
          "kicker": "MRI · T1 加权",
          "art": "brain-t1-regions",
          "artTone": "soft",
          "artLabelCN": "真实 MRI · T1 加权",
          "artLabelEN": "PLOS ONE · CC BY 4.0",
          "alt": "正常脑的 T1 加权横断位 MRI，标注了脑区；来源 PLOS ONE（Zhao 等，2015），CC BY 4.0。",
          "titleCN": "T1 加权像看脑结构",
          "titleEN": "T1-weighted imaging shows brain structure.",
          "detailCN": "这是正常脑的 T1 加权横断位；脂肪较亮，脑脊液较暗。",
          "detailEN": "A normal-brain T1-weighted axial image; fat is bright and CSF is dark.",
          "noteCN": "MRI 用不同序列显示不同组织；T1 加权常用于显示解剖结构。",
          "noteEN": "Different MRI sequences highlight different tissues; T1 is often used for anatomy.",
          "terms": [
            "mri",
            "t1"
          ]
        }
      ],
      "quiz": {
        "questionCN": "在 T1 加权像里，脑脊液通常偏暗还是偏亮？",
        "questionEN": "On T1-weighted imaging, is CSF usually dark or bright?",
        "options": [
          {
            "cn": "偏暗",
            "en": "Dark",
            "correct": true
          },
          {
            "cn": "偏亮",
            "en": "Bright",
            "correct": false
          }
        ],
        "correctCN": "对，T1 加权像里水（脑脊液）偏暗。",
        "correctEN": "Yes — water (CSF) is dark on T1.",
        "wrongCN": "再想想：T1 加权里脂肪亮、水暗。",
        "wrongEN": "On T1, fat is bright and water is dark."
      },
      "takeaways": [
        {
          "cn": "MRI 有多种序列；T1 加权用于显示解剖结构。",
          "en": "MRI has multiple sequences; T1-weighted images show anatomy."
        }
      ],
      "level": "基础",
      "prereq": [
        "orientation"
      ],
      "sourceCN": "《断层影像解剖学》第三章 脑；《影像解剖学》第六章 脑"
    },
    "thyroid-us": {
      "titleCN": "超声是怎么看的",
      "titleEN": "How ultrasound looks",
      "blurbCN": "用一张真实甲状腺超声，认识超声的实时灰阶影像。",
      "blurbEN": "A real thyroid ultrasound: real-time grey-scale imaging.",
      "steps": [
        {
          "kicker": "超声 · ULTRASOUND",
          "art": "thyroid-ultrasound",
          "artTone": "soft",
          "artLabelCN": "真实超声 · 甲状腺",
          "artLabelEN": "Nevit Dilmen · CC BY-SA 3.0",
          "alt": "甲状腺超声图像（本例可见结节）；作者 Nevit Dilmen，CC BY-SA 3.0。",
          "titleCN": "超声是实时灰阶影像",
          "titleEN": "Ultrasound is real-time grey-scale imaging.",
          "detailCN": "超声用高频声波实时成像；灰阶反映组织的回声。",
          "detailEN": "Ultrasound uses high-frequency sound in real time; grey scale reflects tissue echogenicity.",
          "noteCN": "本例是甲状腺超声，可见结节，不是正常无病变示例。",
          "noteEN": "This thyroid ultrasound shows a nodule; it is not a normal/no-lesion example.",
          "terms": [
            "ultrasound"
          ]
        }
      ],
      "quiz": {
        "questionCN": "超声图像的灰阶主要反映什么？",
        "questionEN": "What does ultrasound grey scale mainly reflect?",
        "options": [
          {
            "cn": "组织的回声",
            "en": "Tissue echogenicity",
            "correct": true
          },
          {
            "cn": "组织密度（HU）",
            "en": "Tissue attenuation (HU)",
            "correct": false
          }
        ],
        "correctCN": "对，超声灰阶反映组织的回声。",
        "correctEN": "Yes — ultrasound grey scale reflects tissue echogenicity.",
        "wrongCN": "再想想：HU 是 CT 的密度单位，不是超声。",
        "wrongEN": "HU is a CT attenuation unit, not ultrasound."
      },
      "takeaways": [
        {
          "cn": "超声是实时灰阶影像；灰阶反映组织回声。",
          "en": "Ultrasound is real-time grey-scale; grey scale reflects echogenicity."
        }
      ],
      "level": "入门",
      "prereq": [],
      "sourceCN": "《影像解剖学》第七章 颈·第四节 甲状腺"
    },
    "abdomen-overview": {
      "titleCN": "主要实质器官",
      "titleEN": "Major solid organs",
      "blurbCN": "肝在右侧，脾在左侧；胃和胰腺在中线附近。",
      "blurbEN": "The liver is on the right, the spleen on the left; the stomach and pancreas are near the midline.",
      "steps": [
        {
          "kicker": "腹部 · ABDOMEN",
          "art": "abdomen-overview-axial",
          "artTone": "soft",
          "artLabelCN": "真实 CT · 器官标注",
          "artLabelEN": "TotalSegmentator · CC BY 4.0",
          "alt": "腹部 CT 横断位，彩色标注肝、脾、胃和胰腺。",
          "titleCN": "主要实质器官",
          "titleEN": "Major solid organs",
          "detailCN": "肝在右侧，脾在左侧；胃和胰腺在中线附近。",
          "detailEN": "The liver is on the right, the spleen on the left; the stomach and pancreas are near the midline.",
          "noteCN": "颜色来自公开分割标签，只用来提示位置。",
          "noteEN": "The colours come from public segmentation labels and only mark location.",
          "terms": [
            "liver",
            "spleen",
            "stomach",
            "pancreas"
          ]
        }
      ],
      "quiz": {
        "questionCN": "脾通常位于腹部的哪一侧？",
        "questionEN": "脾通常位于腹部的哪一侧？",
        "options": [
          {
            "cn": "左侧",
            "en": "Left",
            "correct": true
          },
          {
            "cn": "右侧",
            "en": "Right",
            "correct": false
          },
          {
            "cn": "后方",
            "en": "Posterior",
            "correct": false
          }
        ],
        "correctCN": "对，脾在左上腹。",
        "correctEN": "Yes — the spleen is in the left upper abdomen.",
        "wrongCN": "再想想：肝在右，脾在左。",
        "wrongEN": "On CT, the liver is on the right and the spleen on the left."
      },
      "takeaways": [
        {
          "cn": "肝在右，脾在左；胃和胰腺在中线附近。",
          "en": "Liver right, spleen left; stomach and pancreas near the midline."
        }
      ],
      "sourceCN": "《断层影像解剖学》第七章 腹部；《影像解剖学》第九章 腹部"
    },
    "liver-spleen": {
      "titleCN": "肝与脾",
      "titleEN": "Liver and spleen",
      "blurbCN": "肝占据右上腹，是最大的实质器官；脾在左上腹后方。",
      "blurbEN": "The liver occupies the right upper abdomen and is the largest solid organ; the spleen is posterior in the left upper abdomen.",
      "steps": [
        {
          "kicker": "实质器官 · SOLID ORGANS",
          "art": "liver-spleen-axial",
          "artTone": "soft",
          "artLabelCN": "真实 CT · 器官标注",
          "artLabelEN": "TotalSegmentator · CC BY 4.0",
          "alt": "腹部 CT 横断位，彩色标注肝和脾。",
          "titleCN": "肝与脾",
          "titleEN": "Liver and spleen",
          "detailCN": "肝占据右上腹，是最大的实质器官；脾在左上腹后方。",
          "detailEN": "The liver occupies the right upper abdomen and is the largest solid organ; the spleen is posterior in the left upper abdomen.",
          "noteCN": "两者都在横膈下方。",
          "noteEN": "Both lie below the diaphragm.",
          "terms": [
            "liver",
            "spleen"
          ]
        }
      ],
      "quiz": {
        "questionCN": "肝主要位于右上腹还是左上腹？",
        "questionEN": "肝主要位于右上腹还是左上腹？",
        "options": [
          {
            "cn": "右上腹",
            "en": "Right upper abdomen",
            "correct": true
          },
          {
            "cn": "左上腹",
            "en": "Left upper abdomen",
            "correct": false
          }
        ],
        "correctCN": "对，肝在右上腹。",
        "correctEN": "Yes — the liver is in the right upper abdomen.",
        "wrongCN": "再想想：肝在右，脾在左。",
        "wrongEN": "The liver is on the right; the spleen on the left."
      },
      "takeaways": [
        {
          "cn": "肝在右上腹，脾在左上腹。",
          "en": "Liver in the right upper abdomen; spleen in the left upper abdomen."
        }
      ],
      "sourceCN": "《断层影像解剖学》第七章 腹部 肝、脾；《影像解剖学》第九章 腹部"
    },
    "kidneys-aorta": {
      "titleCN": "双肾与主动脉",
      "titleEN": "Kidneys and aorta",
      "blurbCN": "左右肾位于脊柱两侧，主动脉在中线前方下降。",
      "blurbEN": "The kidneys lie on either side of the spine; the aorta descends anteriorly in the midline.",
      "steps": [
        {
          "kicker": "腹膜后 · RETROPERITONEAL",
          "art": "kidneys-vessels-coronal",
          "artTone": "soft",
          "artLabelCN": "真实 CT · 器官标注",
          "artLabelEN": "TotalSegmentator · CC BY 4.0",
          "alt": "腹部 CT 冠状位，彩色标注双肾和主动脉。",
          "titleCN": "双肾与主动脉",
          "titleEN": "Kidneys and aorta",
          "detailCN": "左右肾位于脊柱两侧，主动脉在中线前方下降。",
          "detailEN": "The kidneys lie on either side of the spine; the aorta descends anteriorly in the midline.",
          "noteCN": "肾在腹膜后，不在腹腔内。",
          "noteEN": "The kidneys are retroperitoneal, not intraperitoneal.",
          "terms": [
            "kidney",
            "aorta",
            "inferior-vena-cava"
          ]
        }
      ],
      "quiz": {
        "questionCN": "双肾相对脊柱的位置是？",
        "questionEN": "双肾相对脊柱的位置是？",
        "options": [
          {
            "cn": "两侧",
            "en": "On either side",
            "correct": true
          },
          {
            "cn": "前方",
            "en": "Anterior",
            "correct": false
          },
          {
            "cn": "后方",
            "en": "Posterior",
            "correct": false
          }
        ],
        "correctCN": "对，双肾在脊柱两侧。",
        "correctEN": "Yes — the kidneys are on either side of the spine.",
        "wrongCN": "再想想：肾在脊柱两侧，主动脉在中线。",
        "wrongEN": "The kidneys flank the spine; the aorta is midline."
      },
      "takeaways": [
        {
          "cn": "双肾在脊柱两侧；主动脉在中线。",
          "en": "Kidneys flank the spine; the aorta is midline."
        }
      ],
      "sourceCN": "《断层影像解剖学》第七章 腹部 泌尿系统、腹主动脉；《影像解剖学》第九章 腹部、第十章 泌尿生殖系统"
    },
    "head-brain-skull": {
      "titleCN": "脑与颅骨",
      "titleEN": "Brain and skull",
      "blurbCN": "脑位于颅腔内，由颅骨包绕。",
      "blurbEN": "The brain lies within the cranial cavity, enclosed by the skull.",
      "steps": [
        {
          "kicker": "头部 · HEAD",
          "art": "head-brain-skull-axial",
          "artTone": "soft",
          "artLabelCN": "真实 CT · 结构标注",
          "artLabelEN": "TotalSegmentator · CC BY 4.0",
          "alt": "头颈 CT 轴位，彩色标注脑和颅骨。",
          "titleCN": "脑与颅骨",
          "titleEN": "Brain and skull",
          "detailCN": "脑位于颅腔内，由颅骨包绕。",
          "detailEN": "The brain lies within the cranial cavity, enclosed by the skull.",
          "noteCN": "CT 上颅骨高密度、较亮；脑实质为软组织密度。",
          "noteEN": "On CT the skull is dense and bright; brain tissue is soft-tissue density.",
          "terms": [
            "brain",
            "skull"
          ]
        }
      ],
      "quiz": {
        "questionCN": "颅骨包绕的主要结构是？",
        "questionEN": "颅骨包绕的主要结构是？",
        "options": [
          {
            "cn": "脑",
            "en": "Brain",
            "correct": true
          },
          {
            "cn": "甲状腺",
            "en": "Thyroid",
            "correct": false
          },
          {
            "cn": "气管",
            "en": "Trachea",
            "correct": false
          }
        ],
        "correctCN": "对，颅骨包绕的是脑。",
        "correctEN": "Yes — the skull encloses the brain.",
        "wrongCN": "再想想：颅骨保护的是脑。",
        "wrongEN": "The skull protects the brain."
      },
      "takeaways": [
        {
          "cn": "脑在颅腔内，由颅骨包绕。",
          "en": "The brain lies in the cranial cavity, enclosed by the skull."
        }
      ]
    },
    "thyroid-trachea-esophagus": {
      "titleCN": "甲状腺、气管与食管",
      "titleEN": "Thyroid, trachea and esophagus",
      "blurbCN": "甲状腺位于气管两侧前方；气管在食管前方。",
      "blurbEN": "The thyroid lies anterolateral to the trachea; the trachea is anterior to the esophagus.",
      "steps": [
        {
          "kicker": "颈部 · NECK",
          "art": "thyroid-trachea-axial",
          "artTone": "soft",
          "artLabelCN": "真实 CT · 结构标注",
          "artLabelEN": "TotalSegmentator · CC BY 4.0",
          "alt": "头颈 CT 轴位，彩色标注甲状腺、气管和食管。",
          "titleCN": "甲状腺、气管与食管",
          "titleEN": "Thyroid, trachea and esophagus",
          "detailCN": "甲状腺位于气管两侧前方；气管在食管前方。",
          "detailEN": "The thyroid lies anterolateral to the trachea; the trachea is anterior to the esophagus.",
          "noteCN": "气管内是空气，CT 上呈黑色管腔。",
          "noteEN": "The trachea contains air and appears as a dark lumen on CT.",
          "terms": [
            "thyroid",
            "trachea",
            "esophagus"
          ]
        }
      ],
      "quiz": {
        "questionCN": "气管相对食管的位置是？",
        "questionEN": "气管相对食管的位置是？",
        "options": [
          {
            "cn": "前方",
            "en": "Anterior",
            "correct": true
          },
          {
            "cn": "后方",
            "en": "Posterior",
            "correct": false
          }
        ],
        "correctCN": "对，气管在食管前方。",
        "correctEN": "Yes — the trachea is anterior to the esophagus.",
        "wrongCN": "再想想：气管在前，食管在后。",
        "wrongEN": "The trachea is anterior, the esophagus posterior."
      },
      "takeaways": [
        {
          "cn": "甲状腺在气管两侧；气管在食管前方。",
          "en": "Thyroid beside the trachea; trachea anterior to the esophagus."
        }
      ]
    },
    "carotid-vertebrae": {
      "titleCN": "颈动脉与颈椎",
      "titleEN": "Carotid arteries and cervical spine",
      "blurbCN": "颈动脉位于颈椎两侧前方；脊髓在椎管内。",
      "blurbEN": "The carotid arteries lie anterolateral to the cervical spine; the spinal cord is within the spinal canal.",
      "steps": [
        {
          "kicker": "颈部 · NECK",
          "art": "carotid-vertebrae-axial",
          "artTone": "soft",
          "artLabelCN": "真实 CT · 结构标注",
          "artLabelEN": "TotalSegmentator · CC BY 4.0",
          "alt": "头颈 CT 轴位，彩色标注颈动脉和颈椎。",
          "titleCN": "颈动脉与颈椎",
          "titleEN": "Carotid arteries and cervical spine",
          "detailCN": "颈动脉位于颈椎两侧前方；脊髓在椎管内。",
          "detailEN": "The carotid arteries lie anterolateral to the cervical spine; the spinal cord is within the spinal canal.",
          "noteCN": "椎体在前，脊髓在后。",
          "noteEN": "The vertebral body is anterior; the spinal cord is posterior.",
          "terms": [
            "carotid-artery",
            "spinal-cord",
            "cervical-vertebrae"
          ]
        }
      ],
      "quiz": {
        "questionCN": "颈动脉大致位于颈椎的哪一侧？",
        "questionEN": "颈动脉大致位于颈椎的哪一侧？",
        "options": [
          {
            "cn": "两侧前方",
            "en": "Anterolateral",
            "correct": true
          },
          {
            "cn": "正后方",
            "en": "Directly posterior",
            "correct": false
          },
          {
            "cn": "下方",
            "en": "Inferior",
            "correct": false
          }
        ],
        "correctCN": "对，颈动脉位于颈椎两侧前方。",
        "correctEN": "Yes — the carotid arteries are anterolateral to the cervical spine.",
        "wrongCN": "再想想：颈动脉在颈椎两侧前方。",
        "wrongEN": "The carotids are anterolateral to the cervical spine."
      },
      "takeaways": [
        {
          "cn": "颈动脉在颈椎两侧前方；脊髓在椎管内。",
          "en": "Carotid arteries anterolateral to the spine; spinal cord within the canal."
        }
      ]
    }
  }
};
