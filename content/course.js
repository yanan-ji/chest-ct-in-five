window.COURSE = {
  "meta": {
    "version": "2.4.0",
    "titleCN": "胸 CT 五分钟",
    "titleEN": "Chest CT in Five",
    "taglineCN": "每天 5 分钟，看懂胸部 CT",
    "taglineEN": "Five minutes a day. Read the chest CT.",
    "descriptionCN": "为“三维解剖指纹”课题组准备的入门短课：听、看、点一下，一次只学一个概念。",
    "lessonMinutes": 5
  },
  "modules": [
    {
      "id": "first-look",
      "no": "01",
      "titleCN": "先会看",
      "titleEN": "FIRST LOOK",
      "blurbCN": "方向、黑白、切面——三件小事先放对。",
      "blurbEN": "Orientation, greyscale and slices.",
      "accent": "blue",
      "lessons": [
        "orientation",
        "density",
        "volume",
        "chest-overview"
      ]
    },
    {
      "id": "chest-anatomy",
      "no": "02",
      "titleCN": "胸部解剖主线",
      "titleEN": "CHEST ANATOMY",
      "blurbCN": "沿着气道、血管、肺叶和纵隔，认识胸部 CT 的主干。",
      "blurbEN": "Airways, vessels, lobes and mediastinum.",
      "accent": "sand",
      "lessons": [
        "two-trees",
        "paired-bronchus",
        "pulmonary-veins",
        "airway-tree",
        "lobes-pleura",
        "mediastinum"
      ]
    },
    {
      "id": "report",
      "no": "03",
      "titleCN": "读懂报告",
      "titleEN": "READ THE REPORT",
      "blurbCN": "从报告结构到常见词，知道医生在说什么。",
      "blurbEN": "Report structure and common wording.",
      "accent": "coral",
      "lessons": [
        "windows-contrast",
        "report-structure",
        "report-words",
        "report-uncertainty"
      ]
    },
    {
      "id": "project",
      "no": "04",
      "titleCN": "为什么能做这个课题",
      "titleEN": "WHY THIS PROJECT",
      "blurbCN": "从发育、遗传到个体匹配，理解“解剖指纹”。",
      "blurbEN": "Development, genetics and matching.",
      "accent": "green",
      "lessons": [
        "individuality",
        "genetics",
        "fingerprint"
      ]
    },
    {
      "id": "pelvis-landmarks",
      "no": "05",
      "titleCN": "骨盆与 landmark",
      "titleEN": "PELVIC LANDMARKS",
      "blurbCN": "骨骼 CT、骨盆三块骨和 57 个 landmark，够用来听懂课题。",
      "blurbEN": "Bone window, pelvic bones and 57 landmarks.",
      "accent": "bone",
      "lessons": [
        "bone-window",
        "pelvis-bones",
        "pelvic-landmarks",
        "landmark-error"
      ]
    }
  ],
  "lessons": {
    "orientation": {
      "titleCN": "先把左右放对",
      "titleEN": "Put left and right back in place",
      "blurbCN": "轴位图上的左右，和站在床边看到的相反。",
      "blurbEN": "First, make sure left is left.",
      "steps": [
        {
          "kicker": "方位 · ORIENTATION",
          "art": "ct-orientation-axial",
          "alt": "真实胸部 CT 轴位，标出 R/L、A/P 方位。",
          "titleCN": "轴位像，是从脚底往上看",
          "titleEN": "An axial slice is viewed from the feet.",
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
          "titleCN": "再看一例：先找后方",
          "titleEN": "Another example: find the back first.",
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
      ]
    },
    "density": {
      "titleCN": "CT 的黑白是什么",
      "titleEN": "What CT shades mean",
      "blurbCN": "空气黑、骨白、软组织灰；调窗只是换一种看法。",
      "blurbEN": "Air is dark, bone is bright, and windows change the view.",
      "steps": [
        {
          "kicker": "密度 · ATTENUATION",
          "art": "ct-density-hu",
          "alt": "真实胸部 CT 轴位，旁边有 HU 参考色阶：空气 -1000、水 0、骨 +1000。",
          "titleCN": "CT 的黑白，是密度",
          "titleEN": "CT shade reflects tissue density.",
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
          "titleCN": "调窗，是换一种看法",
          "titleEN": "Windowing changes the view, not the data.",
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
          "titleCN": "再看一例：同一层，三扇窗",
          "titleEN": "Another look: one slice, three windows.",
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
      ]
    },
    "volume": {
      "titleCN": "从切片到三维",
      "titleEN": "From slices to 3D",
      "blurbCN": "一张 CT 是一个体数据；它还能被压成中心线和图。",
      "blurbEN": "A scan is a volume; it can become a centerline and a graph.",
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
          "kicker": "从体素到图 · REPRESENTATION",
          "art": "ct-volume-segmentation",
          "alt": "真实胸部 CT 轴位，叠加公开肺叶分割标签的彩色区域。",
          "titleCN": "解剖可以压缩成一张图",
          "titleEN": "Anatomy can be compressed into a graph.",
          "detailCN": "先给体素贴标签（分割），再把结构变细（中心线），最后用节点和边做成图。",
          "detailEN": "Assign labels to voxels (segmentation), thin the structure (a centerline), then turn branch points into nodes and segments into edges.",
          "noteCN": "这就是课题里的“稀疏血管拓扑”。",
          "noteEN": "This is the “sparse vessel topology” used in the project.",
          "terms": [
            "segmentation",
            "centerline",
            "graph"
          ],
          "artTone": "dark",
          "artLabelCN": "真实 CT · 肺叶分割",
          "artLabelEN": "real CT"
        },
        {
          "kicker": "再看一例 · THREE VIEWS",
          "art": "ct-volume-crosshair",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 三平面定位",
          "artLabelEN": "real CT · 3-plane crosshair",
          "alt": "同一处体素在轴位、冠状位、矢状位三张真实 CT 中的十字线位置。",
          "titleCN": "再看一例：同一个点，三个方向",
          "titleEN": "Another look: one point, three views.",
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
        "questionCN": "把分叉点当节点、血管段当边，会得到什么？",
        "questionEN": "If branch points are nodes and vessel segments are edges, what do you get?",
        "options": [
          {
            "cn": "一张灰度照片",
            "en": "A greyscale photograph",
            "correct": false
          },
          {
            "cn": "一张血管图（graph）",
            "en": "A vessel graph",
            "correct": true
          },
          {
            "cn": "一个窗位",
            "en": "A window level",
            "correct": false
          }
        ],
        "correctCN": "对，是一张图：节点和边保留了关键拓扑。",
        "correctEN": "Yes — a graph: nodes and edges keep the key topology.",
        "wrongCN": "再想想：节点和边组成的，是哪种表示？",
        "wrongEN": "Try again: what is made of nodes and edges?"
      },
      "takeaways": [
        {
          "cn": "CT 是三维体数据；分割、中心线、图是逐层压缩的表示。",
          "en": "CT is a 3D volume; segmentation, centerlines and graphs compress it step by step."
        }
      ]
    },
    "chest-overview": {
      "titleCN": "胸部 CT 里有什么",
      "titleEN": "What is in a chest CT?",
      "blurbCN": "先分区域：胸壁、胸膜、肺、纵隔、气道。",
      "blurbEN": "Chest wall, pleura, lung, mediastinum, airway.",
      "steps": [
        {
          "kicker": "五个区域 · FIVE ZONES",
          "art": "ct-chest-zones",
          "alt": "真实胸部 CT 轴位，用数字 1–5 标出胸壁、胸膜、肺、纵隔和气道。",
          "titleCN": "从外到内，按层次看",
          "titleEN": "Read the chest from outside in.",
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
          "titleCN": "一张胸部 CT 不只看肺",
          "titleEN": "A chest CT is more than the lungs.",
          "detailCN": "还要看气道、肺血管、心脏、大血管、食管和淋巴结。",
          "detailEN": "Also check airways, pulmonary vessels, heart, great vessels, esophagus and lymph nodes.",
          "noteCN": "先认区域，再认结构；不要一上来就盯着一个小点。",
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
          "titleCN": "再看一例：换一个切面，纵隔还在中间",
          "titleEN": "Another look: the mediastinum stays in the middle.",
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
      ]
    },
    "two-trees": {
      "titleCN": "肺里有两套血管",
      "titleEN": "Two vessel trees in the lungs",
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
          "art": "two-trees",
          "alt": "蓝色肺动脉和珊瑚色肺静脉在肺内走向不同。",
          "titleCN": "两棵树，各有各的路线",
          "titleEN": "Two trees, two different routes.",
          "detailCN": "肺动脉跟着支气管分支；肺静脉走另一条路，回到左心房。",
          "detailEN": "Pulmonary arteries branch with the bronchi; pulmonary veins take another route back to the left atrium.",
          "noteCN": "接下来几课，就沿着这两条路线走。",
          "noteEN": "The next lessons follow these two routes.",
          "terms": [
            "pulmonary-artery",
            "pulmonary-vein"
          ]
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
      ]
    },
    "paired-bronchus": {
      "titleCN": "肺动脉跟着支气管走",
      "titleEN": "Pulmonary arteries travel with the bronchi",
      "blurbCN": "在 CT 上找一对同行的结构。",
      "blurbEN": "Find the pair that travels together on CT.",
      "steps": [
        {
          "kicker": "伴行 · TRAVEL TOGETHER",
          "art": "paired-bronchus",
          "alt": "一条支气管和一条蓝色的肺动脉并行分支，二者用虚线圈出。",
          "titleCN": "肺动脉跟着支气管走",
          "titleEN": "Pulmonary arteries travel with the bronchi.",
          "detailCN": "在肺里，肺动脉和支气管常常成对出现。",
          "detailEN": "In the lung, pulmonary arteries and bronchi usually travel together.",
          "noteCN": "找成对的结构：一条气道，一条动脉。",
          "noteEN": "Look for a pair: one airway, one artery.",
          "terms": [
            "bronchus",
            "pulmonary-artery"
          ]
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
      ]
    },
    "pulmonary-veins": {
      "titleCN": "肺静脉回到左心房",
      "titleEN": "Pulmonary veins return to the left atrium",
      "blurbCN": "它们走另一条路线，最后进入左心房。",
      "blurbEN": "They take a different route back to the left atrium.",
      "steps": [
        {
          "kicker": "回流 · RETURN",
          "art": "left-atrium",
          "alt": "简化的心脏正面图：四支珊瑚色肺静脉汇入高亮的左心房。",
          "titleCN": "肺静脉回到左心房",
          "titleEN": "Pulmonary veins return to the left atrium.",
          "detailCN": "通常有四支主肺静脉，把氧合血送入左心房。",
          "detailEN": "Usually four main pulmonary veins deliver oxygenated blood to the left atrium.",
          "noteCN": "深橙色区域是左心房。",
          "noteEN": "The deep coral area is the left atrium.",
          "terms": [
            "left-atrium"
          ]
        },
        {
          "kicker": "不同的路线 · A DIFFERENT ROUTE",
          "art": "left-atrium",
          "alt": "肺静脉从两侧肺向中央的左心房汇合。",
          "titleCN": "它们不跟着支气管走",
          "titleEN": "They do not follow the bronchi.",
          "detailCN": "肺静脉走行在肺段之间，最后一起回到左心房。",
          "detailEN": "Pulmonary veins run between segments and end at the left atrium.",
          "noteCN": "在 CT 上，判断动脉还是静脉，不能只看亮不亮。",
          "noteEN": "On CT, do not judge artery versus vein by brightness alone.",
          "terms": [
            "pulmonary-vein",
            "left-atrium"
          ]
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
      ]
    },
    "airway-tree": {
      "titleCN": "气道树：从气管到肺段",
      "titleEN": "The airway tree",
      "blurbCN": "气管在隆突分叉，再一层层分成支气管。",
      "blurbEN": "The trachea divides at the carina, then branches again and again.",
      "steps": [
        {
          "kicker": "分叉 · CARINA",
          "art": "airway-tree",
          "alt": "气管在隆突处分成左右主支气管，再向两侧分支。",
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
          ]
        },
        {
          "kicker": "支气管树 · BRONCHIAL TREE",
          "art": "airway-tree",
          "alt": "从主支气管到叶、段支气管的树状分支示意。",
          "titleCN": "支气管越分越细",
          "titleEN": "The bronchial tree keeps branching.",
          "detailCN": "主支气管 → 叶支气管 → 段支气管，像一棵树。",
          "detailEN": "Main bronchi → lobar bronchi → segmental bronchi, like a tree.",
          "noteCN": "肺动脉沿着这棵树一起分支。",
          "noteEN": "Pulmonary arteries branch along this tree.",
          "terms": [
            "bronchial-tree"
          ]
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
        "wrongCN": "再想想：气管分叉处的地标叫什么？",
        "wrongEN": "Try again: what is the landmark at the tracheal split?"
      },
      "takeaways": [
        {
          "cn": "气道从气管→隆突→主支气管→叶/段支气管；肺动脉跟着它走。",
          "en": "Airway: trachea → carina → main bronchi → lobar and segmental bronchi; the pulmonary artery follows."
        }
      ]
    },
    "lobes-pleura": {
      "titleCN": "肺叶、叶间裂和胸膜",
      "titleEN": "Lobes, fissures and pleura",
      "blurbCN": "右三叶、左两叶；叶间裂分叶，胸膜围成胸膜腔。",
      "blurbEN": "Right three, left two; fissures divide, pleura wraps.",
      "steps": [
        {
          "kicker": "肺叶 · LOBES",
          "art": "lobes-pleura",
          "alt": "肺的冠状位示意：右肺三叶、左肺两叶，标出叶间裂和胸膜。",
          "titleCN": "右肺三叶，左肺两叶",
          "titleEN": "Right lung: three lobes. Left lung: two.",
          "detailCN": "右肺：上、中、下叶；左肺：上、下叶，左肺上叶还包含舌叶。",
          "detailEN": "Right: upper, middle, lower. Left: upper and lower; the left upper lobe includes the lingula.",
          "noteCN": "右肺有水平裂；左右肺都有斜裂。",
          "noteEN": "The right lung has a horizontal fissure; both lungs have an oblique fissure.",
          "terms": [
            "lobe",
            "fissure"
          ]
        },
        {
          "kicker": "胸膜 · PLEURA",
          "art": "lobes-pleura",
          "alt": "肺表面和胸壁内侧的胸膜双线，以及两侧肺叶的叶间裂。",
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
          ]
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
        "wrongCN": "再想想：右三左二。",
        "wrongEN": "Try again: right three, left two."
      },
      "takeaways": [
        {
          "cn": "右三叶、左两叶；叶间裂分叶，胸膜围成胸膜腔。",
          "en": "Right three lobes, left two; fissures divide lobes and pleura encloses the pleural cavity."
        }
      ]
    },
    "mediastinum": {
      "titleCN": "纵隔里谁挨着谁",
      "titleEN": "Who sits next to whom in the mediastinum",
      "blurbCN": "心脏、大血管、气管和食管都在两肺之间。",
      "blurbEN": "Heart, great vessels, trachea and esophagus sit between the lungs.",
      "steps": [
        {
          "kicker": "纵隔 · MEDIASTINUM",
          "art": "mediastinum",
          "alt": "纵隔轴位示意，标出升主动脉、肺动脉干、上腔静脉、气管、食管和降主动脉。",
          "titleCN": "纵隔在两肺之间",
          "titleEN": "The mediastinum sits between the lungs.",
          "detailCN": "里面有心脏、大血管、气管、食管和淋巴结。",
          "detailEN": "It contains the heart, great vessels, trachea, esophagus and lymph nodes.",
          "noteCN": "知道“谁挨着谁”，比一开始背所有名字更重要。",
          "noteEN": "Knowing what sits next to what matters more than memorizing every name.",
          "terms": [
            "mediastinum"
          ]
        },
        {
          "kicker": "相对位置 · NEIGHBORS",
          "art": "mediastinum",
          "alt": "纵隔大血管的相对位置：升主动脉在前，降主动脉在左后，上腔静脉在右前，肺动脉干在左前。",
          "titleCN": "大血管先记相对位置",
          "titleEN": "Learn great vessels by their neighbors.",
          "detailCN": "升主动脉在前；降主动脉在左后；上腔静脉在右前；肺动脉干在左前。",
          "detailEN": "Ascending aorta is anterior; descending aorta is left-posterior; SVC is right-anterior; pulmonary trunk is left-anterior.",
          "noteCN": "食管在气管后方。",
          "noteEN": "The esophagus lies behind the trachea.",
          "terms": [
            "trachea"
          ]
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
        "wrongCN": "再想想：沿着食管吞下去，它在气管后面。",
        "wrongEN": "Try again: the esophagus runs behind the trachea."
      },
      "takeaways": [
        {
          "cn": "纵隔在两肺之间：心脏、大血管、气管、食管、淋巴结。",
          "en": "The mediastinum lies between the lungs: heart, great vessels, trachea, esophagus, lymph nodes."
        }
      ]
    },
    "windows-contrast": {
      "titleCN": "肺窗、纵隔窗、平扫和增强",
      "titleEN": "Lung window, mediastinal window, non-contrast and contrast",
      "blurbCN": "同一张 CT 可以换窗；增强能让血管变亮。",
      "blurbEN": "Window settings change the view; contrast brightens vessels.",
      "steps": [
        {
          "kicker": "窗 · WINDOW",
          "art": "windows-contrast",
          "alt": "四个示意面板：肺窗、纵隔窗、平扫和增强。",
          "titleCN": "同一张 CT，可以有两种黑白",
          "titleEN": "One CT, two ways of seeing.",
          "detailCN": "肺窗看肺纹理和结节；纵隔窗看心脏、血管和淋巴结。",
          "detailEN": "Lung window for lung texture and nodules; mediastinal window for heart, vessels and nodes.",
          "noteCN": "常用起点：肺窗 W1500 / L−600；纵隔窗 W350 / L40。",
          "noteEN": "Typical starting points: lung window W1500 / L−600; mediastinal window W350 / L40.",
          "terms": [
            "lung-window",
            "mediastinal-window"
          ]
        },
        {
          "kicker": "增强 · CONTRAST",
          "art": "windows-contrast",
          "alt": "平扫和增强后的血管对比示意：增强后血管更亮。",
          "titleCN": "增强 CT，让血管变亮",
          "titleEN": "Contrast makes vessels bright.",
          "detailCN": "平扫不打造影剂；增强后血管变亮，可以看管腔和充盈缺损。",
          "detailEN": "Non-contrast CT uses no contrast agent; after contrast, vessels brighten and the lumen can be assessed.",
          "noteCN": "CTPA = CT pulmonary angiography，是专门看肺动脉的增强 CT。",
          "noteEN": "CTPA means CT pulmonary angiography, a contrast CT focused on the pulmonary arteries.",
          "terms": [
            "contrast",
            "enhanced",
            "ctpa"
          ]
        }
      ],
      "quiz": {
        "questionCN": "要看清心脏、大血管和纵隔结构，通常先看哪个窗？",
        "questionEN": "To see the heart, great vessels and mediastinum, which window is usually used?",
        "options": [
          {
            "cn": "肺窗",
            "en": "Lung window",
            "correct": false
          },
          {
            "cn": "纵隔窗",
            "en": "Mediastinal window",
            "correct": true
          }
        ],
        "correctCN": "对，纵隔窗。",
        "correctEN": "Yes — the mediastinal window.",
        "wrongCN": "再想想：看血管和心脏用哪个窗？",
        "wrongEN": "Try again: which window shows vessels and the heart?"
      },
      "takeaways": [
        {
          "cn": "肺窗看肺，纵隔窗看软组织，增强 CT 看血管腔。",
          "en": "Lung window for lungs, mediastinal window for soft tissues, contrast CT for vessel lumens."
        }
      ]
    },
    "report-structure": {
      "titleCN": "一份 CT 报告的骨架",
      "titleEN": "The skeleton of a CT report",
      "blurbCN": "先读印象，再回所见；comparison 不是造影剂。",
      "blurbEN": "Read the impression first; comparison is not contrast.",
      "steps": [
        {
          "kicker": "报告骨架 · REPORT",
          "art": "report",
          "alt": "一张胸部 CT 报告示意：上方是检查类型、病史、对比和技术，中间是所见，下方是印象。",
          "titleCN": "先读印象，再回所见",
          "titleEN": "Read the impression first, then the findings.",
          "detailCN": "“印象”是总结和建议；“所见”是逐项描述。",
          "detailEN": "The impression is the summary and recommendation; the findings are the item-by-item description.",
          "noteCN": "印象可能包含下一步检查或随访建议。",
          "noteEN": "The impression may include further imaging or follow-up advice.",
          "terms": [
            "findings",
            "impression"
          ]
        },
        {
          "kicker": "别混两个词 · COMPARISON vs CONTRAST",
          "art": "report",
          "alt": "报告示意，强调 comparison 与 contrast 两个词的区别。",
          "titleCN": "Comparison 不是造影剂",
          "titleEN": "Comparison is not contrast.",
          "detailCN": "Comparison = 和旧片比较；contrast = 造影剂。两个词别混。",
          "detailEN": "Comparison means prior imaging; contrast means contrast media. Keep them apart.",
          "noteCN": "报告通常有：检查类型、病史、对比、技术、所见、印象。",
          "noteEN": "A report usually has exam type, history, comparison, technique, findings and impression.",
          "terms": [
            "comparison",
            "contrast"
          ]
        }
      ],
      "quiz": {
        "questionCN": "报告中的 Comparison 通常指什么？",
        "questionEN": "What does Comparison usually mean in a radiology report?",
        "options": [
          {
            "cn": "注射造影剂",
            "en": "Injecting contrast",
            "correct": false
          },
          {
            "cn": "和以前的影像比较",
            "en": "Comparison with prior imaging",
            "correct": true
          },
          {
            "cn": "检查时用的窗",
            "en": "The window used for display",
            "correct": false
          }
        ],
        "correctCN": "对，是与旧片或旧检查比较。",
        "correctEN": "Yes — comparison with a prior study.",
        "wrongCN": "再想想：contrast 才是造影剂。",
        "wrongEN": "Try again: contrast is the contrast agent."
      },
      "takeaways": [
        {
          "cn": "Impression = 总结；Findings = 细节；Comparison = 与旧片比较。",
          "en": "Impression = summary; Findings = details; Comparison = prior imaging."
        }
      ]
    },
    "report-words": {
      "titleCN": "六个常见影像词",
      "titleEN": "Six common imaging words",
      "blurbCN": "结节、磨玻璃影、实变；不张、积液、气胸。",
      "blurbEN": "Nodule, GGO, consolidation; atelectasis, effusion, pneumothorax.",
      "steps": [
        {
          "kicker": "影像词 · PATTERNS",
          "art": "patterns",
          "alt": "六格胸部 CT 示意：结节、磨玻璃影、实变、不张、胸腔积液、气胸。",
          "titleCN": "结节、磨玻璃影、实变",
          "titleEN": "Nodule, ground-glass, consolidation.",
          "detailCN": "结节是局灶的圆影；磨玻璃影是雾状但血管仍可见；实变更密，血管被遮住。",
          "detailEN": "A nodule is a focal rounded opacity; ground-glass is hazy but vessels remain visible; consolidation is denser and obscures vessels.",
          "noteCN": "这些都是描述词，不等于某个确定诊断。",
          "noteEN": "These are descriptive words, not a definite diagnosis.",
          "terms": [
            "nodule",
            "ground-glass",
            "consolidation"
          ]
        },
        {
          "kicker": "再看三个词 · THREE MORE",
          "art": "patterns",
          "alt": "六格胸部 CT 示意，其中不张、胸腔积液和气胸三格被重点讲解。",
          "titleCN": "不张、积液、气胸",
          "titleEN": "Atelectasis, effusion, pneumothorax.",
          "detailCN": "不张 = 肺塌陷；积液 = 胸膜腔液体；气胸 = 胸膜腔气体。",
          "detailEN": "Atelectasis is collapsed lung; effusion is fluid in the pleural space; pneumothorax is air there.",
          "noteCN": "PE 是肺栓塞；CTPA 用来看肺动脉里的充盈缺损。",
          "noteEN": "PE means pulmonary embolism; CTPA shows a filling defect in the pulmonary artery.",
          "terms": [
            "atelectasis",
            "pleural-effusion",
            "pneumothorax",
            "pulmonary-embolism"
          ]
        }
      ],
      "quiz": {
        "questionCN": "肺里一片雾状影，但仍能看见血管，叫？",
        "questionEN": "A hazy lung opacity with vessels still visible is called what?",
        "options": [
          {
            "cn": "实变",
            "en": "Consolidation",
            "correct": false
          },
          {
            "cn": "磨玻璃影",
            "en": "Ground-glass opacity",
            "correct": true
          },
          {
            "cn": "胸腔积液",
            "en": "Pleural effusion",
            "correct": false
          }
        ],
        "correctCN": "对，是磨玻璃影（GGO）。",
        "correctEN": "Yes — ground-glass opacity (GGO).",
        "wrongCN": "再想想：雾状、但血管还能透过去看，是哪一个？",
        "wrongEN": "Try again: hazy, but vessels remain visible — which one?"
      },
      "takeaways": [
        {
          "cn": "结节、磨玻璃影、实变、不张、积液、气胸——先当描述词记。",
          "en": "Nodule, ground-glass, consolidation, atelectasis, effusion, pneumothorax — learn them first as descriptive words."
        }
      ]
    },
    "report-uncertainty": {
      "titleCN": "没写死的话怎么读",
      "titleEN": "How to read uncertain wording",
      "blurbCN": "考虑、不除外、结合临床；还有几个常见缩写。",
      "blurbEN": "Consider, cannot exclude, correlate clinically — and a few abbreviations.",
      "steps": [
        {
          "kicker": "不确定的语气 · UNCERTAINTY",
          "art": "report",
          "alt": "报告上所见的蓝框和印象的橙框，表示不同确定性层级的语言。",
          "titleCN": "报告里没写死的话",
          "titleEN": "The report’s uncertain words.",
          "detailCN": "“考虑”倾向于此；“不除外 / 待排”尚未确认；“建议结合临床”表示还要看症状和其他检查。",
          "detailEN": "“Consider” leans toward; “cannot exclude / to be excluded” is not confirmed; “correlate with clinical” means use symptoms and tests.",
          "noteCN": "“随访” = 过一段时间再复查影像；危急值 = 需按规定立即通知医生。",
          "noteEN": "“Follow-up” means repeat imaging later; a critical value must be reported promptly under local policy.",
          "terms": [
            "impression",
            "critical-value"
          ]
        },
        {
          "kicker": "缩写 · ABBREVIATIONS",
          "art": "report",
          "alt": "一份 CT 报告示意，用来提示常见临床缩写。",
          "titleCN": "几个常见缩写",
          "titleEN": "A few common abbreviations.",
          "detailCN": "COPD 慢阻肺；ILD 间质性肺病；PE 肺栓塞；CTPA CT 肺动脉造影。",
          "detailEN": "COPD: chronic obstructive pulmonary disease; ILD: interstitial lung disease; PE: pulmonary embolism; CTPA: CT pulmonary angiography.",
          "noteCN": "缩写依赖语境；不确定就直接问。",
          "noteEN": "Abbreviations depend on context; ask when unsure.",
          "terms": [
            "copd",
            "ild",
            "pulmonary-embolism",
            "ctpa"
          ]
        }
      ],
      "quiz": {
        "questionCN": "“不除外肺炎”最准确的意思是？",
        "questionEN": "What does “cannot exclude pneumonia” mean?",
        "options": [
          {
            "cn": "已经确诊肺炎",
            "en": "Pneumonia is confirmed",
            "correct": false
          },
          {
            "cn": "肯定不是肺炎",
            "en": "It is definitely not pneumonia",
            "correct": false
          },
          {
            "cn": "不能完全排除肺炎，需要结合其他信息",
            "en": "Pneumonia cannot be fully excluded; other information is needed",
            "correct": true
          }
        ],
        "correctCN": "对，这是“未排除”，不是确诊。",
        "correctEN": "Yes — it is not excluded, not confirmed.",
        "wrongCN": "再想想：“不除外”既不是确诊，也不是排除。",
        "wrongEN": "Try again: “cannot exclude” is neither confirmed nor ruled out."
      },
      "takeaways": [
        {
          "cn": "“不除外”不是确诊；“建议结合临床”= 还需要症状和其他检查。",
          "en": "“Cannot exclude” is not a diagnosis; “correlate clinically” means more clinical information is needed."
        }
      ]
    },
    "individuality": {
      "titleCN": "为什么每个人的解剖既不同又稳定",
      "titleEN": "Why anatomy is individual yet stable",
      "blurbCN": "基因、发育随机性、环境与力学一起塑形。",
      "blurbEN": "Genes, developmental chance, environment and physical forces.",
      "steps": [
        {
          "kicker": "发育 · DEVELOPMENT",
          "art": "individuality",
          "alt": "两棵相似但不完全相同的分支树，以及基因、随机性、环境三个图标。",
          "titleCN": "你的解剖，是发育算出来的",
          "titleEN": "Your anatomy is an outcome of development.",
          "detailCN": "基因提供方案；细胞按信号迁移、增殖、分化。随机性和机械力也在塑形。",
          "detailEN": "Genes provide the program; cells migrate, divide and differentiate in response to signals. Chance and mechanical forces also shape the result.",
          "noteCN": "所以人和人不同，但整体方案相似。",
          "noteEN": "So people differ, while sharing a similar overall plan.",
          "terms": [
            "genotype",
            "phenotype"
          ]
        },
        {
          "kicker": "同卵双胞胎 · TWINS",
          "art": "individuality",
          "alt": "两棵不完全相同的血管树，提示同卵双胞胎的解剖也不会完全相同。",
          "titleCN": "同卵双胞胎也不会一模一样",
          "titleEN": "Identical twins are not anatomically identical.",
          "detailCN": "基因组相同，发育随机性、表观遗传和环境仍会带来细微差别。",
          "detailEN": "They share a genome, but developmental noise, epigenetics and environment still create differences.",
          "noteCN": "“遗传”不是“复制”。",
          "noteEN": "Inheritance is not copying.",
          "terms": [
            "genotype",
            "phenotype"
          ]
        }
      ],
      "quiz": {
        "questionCN": "同卵双胞胎基因组相同，为什么血管树仍不完全相同？",
        "questionEN": "Identical twins share a genome. Why can their vessel trees still differ?",
        "options": [
          {
            "cn": "只有环境，没有遗传",
            "en": "Only environment matters, not genes",
            "correct": false
          },
          {
            "cn": "他们的基因完全不同",
            "en": "Their genomes are completely different",
            "correct": false
          },
          {
            "cn": "发育随机性、表观遗传和环境也有作用",
            "en": "Developmental chance, epigenetics and environment also matter",
            "correct": true
          }
        ],
        "correctCN": "对。基因组相同，但发育不是复制粘贴。",
        "correctEN": "Yes. The genome is shared, but development is not copy-and-paste.",
        "wrongCN": "再想想：同卵双胞胎的 DNA 基本相同。",
        "wrongEN": "Try again: identical twins have essentially the same DNA."
      },
      "takeaways": [
        {
          "cn": "解剖变异 = 遗传 + 发育随机性 + 环境/力学，不是单一基因决定。",
          "en": "Anatomical variation = genetics + developmental chance + environment/mechanics; no single gene decides it."
        }
      ]
    },
    "genetics": {
      "titleCN": "遗传度、双胞胎和 GWAS",
      "titleEN": "Heritability, twins and GWAS",
      "blurbCN": "遗传度是群体概念，不是个人的命运百分比。",
      "blurbEN": "Heritability is a population idea, not a personal fate score.",
      "steps": [
        {
          "kicker": "基因型与表型 · GENOTYPE → PHENOTYPE",
          "art": "genetics",
          "alt": "基因、细胞、组织、器官四个阶段，下面标注发育、环境和随机性。",
          "titleCN": "基因型 ≠ 表型",
          "titleEN": "Genotype is not phenotype.",
          "detailCN": "基因型是遗传信息；表型是你能看到、测到的特征，比如血管分叉。",
          "detailEN": "Genotype is inherited information; phenotype is what you can observe or measure, such as vessel branching.",
          "noteCN": "从基因到表型，中间隔着细胞、组织、发育和环境。",
          "noteEN": "Between gene and phenotype lie cells, tissues, development and environment.",
          "terms": [
            "genotype",
            "phenotype"
          ]
        },
        {
          "kicker": "群体遗传 · POPULATION",
          "art": "genetics",
          "alt": "从基因型到表型的长链条，以及发育、环境和随机性的作用。",
          "titleCN": "遗传度、双胞胎、GWAS",
          "titleEN": "Heritability, twins, GWAS.",
          "detailCN": "遗传度描述群体差异中遗传因素占多少，不是某个人被决定的百分比。GWAS 找常见变异与表型的关联。",
          "detailEN": "Heritability describes how much of the variation in a population is associated with genetic differences, not a fixed percentage for one person. GWAS links common variants to traits.",
          "noteCN": "UK Biobank 这样的大队列，把基因和影像放在一起。",
          "noteEN": "Large cohorts such as UK Biobank combine genomes with imaging.",
          "terms": [
            "heritability",
            "gwas"
          ]
        }
      ],
      "quiz": {
        "questionCN": "遗传度高是否说明某个人的解剖完全由基因决定？",
        "questionEN": "Does high heritability mean a person’s anatomy is completely determined by genes?",
        "options": [
          {
            "cn": "是，与环境和随机性无关",
            "en": "Yes, environment and chance do not matter",
            "correct": false
          },
          {
            "cn": "是，百分之百由基因决定",
            "en": "Yes, it is 100% genetic",
            "correct": false
          },
          {
            "cn": "不是，遗传度是群体层面的统计概念",
            "en": "No; heritability is a population-level statistical concept",
            "correct": true
          }
        ],
        "correctCN": "对。遗传度不是“个人有百分之多少被基因决定”。",
        "correctEN": "Yes. Heritability is not a personal “percentage determined by genes”.",
        "wrongCN": "再想想：遗传度描述的是群体差异。",
        "wrongEN": "Try again: heritability describes variation in a population."
      },
      "takeaways": [
        {
          "cn": "遗传度是群体概念；高遗传度不等于个人解剖被基因写死。",
          "en": "Heritability is a population concept; high heritability does not mean a person’s anatomy is fixed by genes."
        }
      ]
    },
    "fingerprint": {
      "titleCN": "什么是指纹？如何检验",
      "titleEN": "What is a fingerprint, and how do we test it?",
      "blurbCN": "把解剖压成图，再问：同一个人是否更像自己？",
      "blurbEN": "Compress anatomy into a graph; ask whether the same person matches better.",
      "steps": [
        {
          "kicker": "假说 · THE HYPOTHESIS",
          "art": "fingerprint",
          "alt": "两张相似但不同的解剖图，虚线连接对应节点，中央有匹配成功的勾。",
          "titleCN": "解剖指纹假说",
          "titleEN": "The anatomical fingerprint hypothesis.",
          "detailCN": "人的解剖结构里，可能藏着分布广泛、长期稳定、跨成像方式仍然保留的个体信息。",
          "detailEN": "Human anatomy may contain distributed identity information that stays stable over time and across imaging modalities.",
          "noteCN": "身份识别不是目的，而是检验解剖信息是否被保真的试金石。",
          "noteEN": "Identification is not the goal; it is a test of how faithfully anatomy can be compressed.",
          "terms": [
            "anatomical-fingerprint",
            "modality"
          ]
        },
        {
          "kicker": "怎么验证 · TEST IT",
          "art": "fingerprint",
          "alt": "两个血管图匹配的示意：节点对应、边相连，中间勾表示正确匹配。",
          "titleCN": "五个维度，一个匹配问题",
          "titleEN": "Five dimensions, one matching question.",
          "detailCN": "独特性、普适性、持久性、模态不变性、分布式冗余。把解剖压成中心线、分叉点和图，再看同一个人是否更像自己。",
          "detailEN": "Uniqueness, universality, persistence, modality invariance and distributed redundancy. Compress anatomy into centerlines, branch points and graphs, then ask whether the same person matches better.",
          "noteCN": "AUC 看区分能力；Top-1 看候选库中排第一是否找对人。候选库越大，Top-1 越难。",
          "noteEN": "AUC measures separation; Top-1 asks whether the right person ranks first. Larger galleries make Top-1 harder.",
          "terms": [
            "centerline",
            "graph",
            "anatomical-fingerprint"
          ]
        }
      ],
      "quiz": {
        "questionCN": "候选库从 1,000 人扩大到 100 万人，Top-1 通常会怎样？",
        "questionEN": "If the gallery grows from 1,000 to one million people, what usually happens to Top-1?",
        "options": [
          {
            "cn": "更容易，通常上升",
            "en": "Easier; it usually rises",
            "correct": false
          },
          {
            "cn": "更难，通常下降",
            "en": "Harder; it usually falls",
            "correct": true
          },
          {
            "cn": "完全不变",
            "en": "It stays exactly the same",
            "correct": false
          }
        ],
        "correctCN": "对。候选越多，排第一找对人的难度通常越高。",
        "correctEN": "Yes. More candidates usually make a correct rank-1 match harder.",
        "wrongCN": "再想想：候选库里的人越多，排第一越难还是越容易？",
        "wrongEN": "Try again: with more people in the gallery, is rank 1 easier or harder?"
      },
      "takeaways": [
        {
          "cn": "课题：把 3D 解剖压成图，再验证它能否稳定识别同一个人。",
          "en": "The project: compress 3D anatomy into a graph, then test whether it can reliably identify the same person."
        }
      ]
    },
    "bone-window": {
      "titleCN": "骨窗：把骨头看清楚",
      "titleEN": "Bone window: seeing the skeleton",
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
          "titleCN": "换窗，不是重新拍片",
          "titleEN": "A window is not a new scan.",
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
          "titleCN": "先认外圈，再看里面",
          "titleEN": "Read the outer rim, then the inside.",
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
      ]
    },
    "pelvis-bones": {
      "titleCN": "骨盆不是一块骨头",
      "titleEN": "The pelvis is not one bone",
      "blurbCN": "左右髋骨，骶骨和尾骨，一起围成一个环。",
      "blurbEN": "Two hip bones and the sacrum form a ring.",
      "steps": [
        {
          "kicker": "骨盆 · PELVIS",
          "art": "pelvis-bones-labelmap",
          "artTone": "dark",
          "artLabelCN": "真实 CT · 三块骨 mask",
          "artLabelEN": "real CT · mask labels",
          "alt": "骨盆 CT 的冠状投影与三块骨的彩色标记：左右髋骨和中央骶骨；颜色并非诊断意义。",
          "titleCN": "骨盆 = 两块髋骨 + 骶骨",
          "titleEN": "Two hip bones plus the sacrum.",
          "detailCN": "骨盆还包含尾骨；这个数据集的骨分割只标了左右髋骨和骶骨。",
          "detailEN": "The pelvis also contains the coccyx. This dataset segments only two hip bones and the sacrum.",
          "noteCN": "先把三块大轮廓认清，再学 57 个点。",
          "noteEN": "Learn the three big pieces before the 57 points.",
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
          "titleCN": "髋臼：髋骨上的杯口",
          "titleEN": "The acetabulum: a cup on the hip bone.",
          "detailCN": "髋臼把股骨头包在里头，组成髋关节。",
          "detailEN": "The acetabulum holds the femoral head, forming the hip joint.",
          "noteCN": "髋臼前壁、后壁也都是 landmark 的名字。",
          "noteEN": "The acetabular walls are landmark names too.",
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
          "cn": "骨盆由左右髋骨、骶骨和尾骨围成；这个数据集的 mask 分三块。",
          "en": "The pelvis is formed by the two hip bones, the sacrum and the coccyx; this dataset labels three pieces."
        },
        {
          "cn": "髋臼是髋骨上的杯口，包住股骨头，形成髋关节。",
          "en": "The acetabulum is the cup on the hip bone that holds the femoral head and forms the hip joint."
        }
      ]
    },
    "pelvic-landmarks": {
      "titleCN": "57 个点，是骨头的门牌号",
      "titleEN": "57 landmarks: addresses on the bones",
      "blurbCN": "同一个名字，指向同一个可以重复找到的 3D 点。",
      "blurbEN": "A name that points to the same repeatable 3-D point.",
      "steps": [
        {
          "kicker": "LANDMARK · 标志点",
          "art": "landmark-overview",
          "artTone": "soft",
          "artLabelCN": "真实 CT · MIP 投影",
          "artLabelEN": "real CT · MIP projections",
          "alt": "一张骨盆 CT 的冠状和轴位投影，上面标着 57 个红色 landmark 点。",
          "titleCN": "landmark 是可重复的解剖点",
          "titleEN": "A landmark is a repeatable anatomical point.",
          "detailCN": "它有一个固定名字，例如“左髂前上棘”；不是随便点的位置。",
          "detailEN": "It has a fixed name, such as “left anterior superior iliac spine”—not just any point.",
          "noteCN": "课题的任务：CT 输入，预测 57 个这样的 3D 点。",
          "noteEN": "The task: CT in, 57 such 3-D points out.",
          "terms": [
            "landmark",
            "segmentation"
          ]
        },
        {
          "kicker": "57 = 19 + 19 + 19",
          "art": "landmark-count",
          "alt": "示意图：左髋骨 19 个、右髋骨 19 个、骶骨 19 个，共 57 个 landmark。",
          "titleCN": "57 个点，分布在三块骨上",
          "titleEN": "57 points, split across three bones.",
          "detailCN": "左髋骨 19 个，右髋骨 19 个，骶骨 19 个；每个点都有自己的名字和误差。",
          "detailEN": "Nineteen on each hip bone and nineteen on the sacrum. Each point has its own name and error.",
          "noteCN": "例：ASIS_L = 左髂前上棘；_L 指患者的左侧。",
          "noteEN": "Example: ASIS_L means the left anterior superior iliac spine; _L is the patient’s left side.",
          "terms": [
            "asis",
            "sacrum"
          ]
        }
      ],
      "quiz": {
        "questionCN": "ASIS_L 这个 landmark 的名字里，_L 表示什么？",
        "questionEN": "In the landmark name ASIS_L, what does _L mean?",
        "options": [
          {
            "cn": "患者的左侧",
            "en": "The patient’s left side",
            "correct": true
          },
          {
            "cn": "图像的左侧",
            "en": "The left side of the image",
            "correct": false
          },
          {
            "cn": "左肺",
            "en": "The left lung",
            "correct": false
          }
        ],
        "correctCN": "对：_L 指患者的左侧。",
        "correctEN": "Yes: _L means the patient’s left side.",
        "wrongCN": "再看一眼：landmark 的 _L/_R 指患者的左/右，不是图上的左右。",
        "wrongEN": "Look again: landmark _L/_R means the patient’s left/right, not the image’s left/right."
      },
      "takeaways": [
        {
          "cn": "landmark 是骨头上有固定名字、可重复定位的 3D 点。",
          "en": "A landmark is a named, repeatable 3-D point on bone."
        },
        {
          "cn": "这块骨盆有 57 个点：左髋 19 + 右髋 19 + 骶骨 19。",
          "en": "This pelvis has 57 points: 19 left hip, 19 right hip and 19 sacrum."
        }
      ]
    },
    "landmark-error": {
      "titleCN": "同一个点，为什么会差几毫米",
      "titleEN": "Why the same landmark can shift by millimetres",
      "blurbCN": "标注也有不确定性；模型误差要跟人的误差一起看。",
      "blurbEN": "Annotations vary. Compare model error with human variation.",
      "steps": [
        {
          "kicker": "标注误差 · ANNOTATION VARIATION",
          "art": "landmark-error",
          "alt": "示意图：同一个 landmark 的不同次标注会相差几毫米；同一医生重复约 3.4 毫米，不同医生约 4.6 毫米。",
          "titleCN": "参考点，也不是完美真值",
          "titleEN": "Even a reference point can move.",
          "detailCN": "在这个数据集的 10 例检查里：同一位医生重复标，平均差约 3.4 mm；不同医生之间约 4.6 mm。",
          "detailEN": "In a 10-case subset of this dataset, repeat annotations by the same operator differed by about 3.4 mm on average; different operators by about 4.6 mm.",
          "noteCN": "这不是说 CT 不准；是 3D 点的定义和手工落点有不确定性。",
          "noteEN": "That does not mean CT is inaccurate; the definition and manual placement of a 3-D point are uncertain.",
          "terms": [
            "inter-observer",
            "landmark"
          ]
        },
        {
          "kicker": "热图 · HEATMAP",
          "art": "heatmap-peak",
          "alt": "示意图：网格状热图里最亮的峰值被圈出，标为预测的 landmark 位置。",
          "titleCN": "热图最亮处 = 预测点",
          "titleEN": "The brightest peak is the predicted point.",
          "detailCN": "landmark 模型给每个体素打分；最亮的峰，就是它预测的 3D 坐标。",
          "detailEN": "A landmark model scores every voxel; the brightest peak is its predicted 3-D coordinate.",
          "noteCN": "把预测点和参考点相比，用毫米报告误差；每个点都要看。",
          "noteEN": "Compare the prediction with the reference in millimetres—and look at every point.",
          "terms": [
            "heatmap",
            "landmark"
          ]
        }
      ],
      "quiz": {
        "questionCN": "模型输出一张 landmark 热图，最亮的峰值通常代表什么？",
        "questionEN": "A landmark model outputs a heatmap. What does its brightest peak usually represent?",
        "options": [
          {
            "cn": "预测的 landmark 位置",
            "en": "The predicted landmark position",
            "correct": true
          },
          {
            "cn": "疾病的严重程度",
            "en": "How severe a disease is",
            "correct": false
          },
          {
            "cn": "CT 的层厚",
            "en": "The CT slice thickness",
            "correct": false
          }
        ],
        "correctCN": "对：峰值被取作预测的 3D 坐标。",
        "correctEN": "Yes: the peak is taken as the predicted 3-D coordinate.",
        "wrongCN": "再想想：热图每个体素是“这里像不像 landmark”的分数，不是疾病或层厚。",
        "wrongEN": "Try again: each voxel is scored for being the landmark—not for disease or slice thickness."
      },
      "takeaways": [
        {
          "cn": "同一个点的标注本身也会差几毫米；模型误差要和人的误差一起解释。",
          "en": "Even the reference point varies by millimetres; interpret model error alongside human variation."
        },
        {
          "cn": "热图最亮的峰值给预测坐标；把预测和参考点比，用 mm 报告误差。",
          "en": "The brightest heatmap peak gives the predicted coordinate; compare it with the reference in mm."
        }
      ]
    }
  }
};
