window.PLACEMENT = {
  "titleCN": "分诊小测",
  "titleEN": "Placement check",
  "introCN": "8 道题，帮你找合适的起点。不会的可以空着；不计分。",
  "introEN": "Eight quick questions to suggest a starting point. Leave blanks if unsure. No score.",
  "questions": [
    {
      "id": "orientation-side",
      "topicCN": "横断位方位",
      "topicEN": "Axial orientation",
      "questionCN": "标准横断位 CT 上，画面右侧通常是患者的哪一侧？",
      "questionEN": "On a standard axial CT, the right side of the image is usually the patient's...",
      "options": [
        { "cn": "左侧", "en": "Left", "correct": true },
        { "cn": "右侧", "en": "Right", "correct": false },
        { "cn": "后方", "en": "Posterior", "correct": false }
      ],
      "explainCN": "标准横断位像从脚底往头看：图像左 = 患者右，图像右 = 患者左。",
      "explainEN": "A standard axial view is seen from the feet: image left is the patient's right.",
      "lesson": "orientation",
      "step": 0
    },
    {
      "id": "planes",
      "topicCN": "三个标准切面",
      "topicEN": "The three standard planes",
      "questionCN": "把身体分成左、右两部分的切面是哪一个？",
      "questionEN": "Which plane separates the body into left and right?",
      "options": [
        { "cn": "冠状位", "en": "Coronal", "correct": false },
        { "cn": "矢状位", "en": "Sagittal", "correct": true },
        { "cn": "横断位", "en": "Axial", "correct": false }
      ],
      "explainCN": "矢状位分开左右；冠状位分开前后；横断位分开上下。",
      "explainEN": "Sagittal separates left from right; coronal separates front from back; axial separates top from bottom.",
      "lesson": "orientation",
      "step": 1
    },
    {
      "id": "density",
      "topicCN": "CT 值与黑白",
      "topicEN": "CT attenuation",
      "questionCN": "在 CT 上，空气通常显示成什么灰度？",
      "questionEN": "On CT, air is usually displayed as...",
      "options": [
        { "cn": "黑色", "en": "Black", "correct": true },
        { "cn": "白色", "en": "White", "correct": false },
        { "cn": "中等灰色", "en": "Mid-grey", "correct": false }
      ],
      "explainCN": "空气的 CT 值最低，在 CT 上最黑；骨等高密度结构偏白。",
      "explainEN": "Air has the lowest CT attenuation and appears darkest; bone and other dense tissues appear white.",
      "lesson": "density",
      "step": 0
    },
    {
      "id": "window",
      "topicCN": "窗技术",
      "topicEN": "Windowing",
      "questionCN": "同一层胸部 CT，要看肺纹理，还要看纵隔软组织，哪种做法正确？",
      "questionEN": "To see lung markings and mediastinal soft tissue on the same CT, what should you do?",
      "options": [
        { "cn": "必须再拍两次，分别拍肺窗和纵隔窗", "en": "Repeat the scan twice, once for each window", "correct": false },
        { "cn": "分别用肺窗和纵隔窗观察同一层", "en": "View the same slice with a lung window and a mediastinal window", "correct": true },
        { "cn": "换窗会重新采集一遍数据", "en": "Changing the window reacquires the CT data", "correct": false }
      ],
      "explainCN": "窗是显示设置，不改变原始数据；同一层可以换不同窗观察。",
      "explainEN": "A window is a display setting, not a new acquisition; the same slice can be viewed with different windows.",
      "lesson": "density",
      "step": 1
    },
    {
      "id": "volume",
      "topicCN": "体数据与多平面",
      "topicEN": "Volume and planes",
      "questionCN": "同一套 CT 体数据可以重建出哪些标准切面？",
      "questionEN": "Which standard planes can be reconstructed from one CT volume?",
      "options": [
        { "cn": "横断位、冠状位和矢状位", "en": "Axial, coronal and sagittal", "correct": true },
        { "cn": "只有横断位", "en": "Axial only", "correct": false },
        { "cn": "只有矢状位", "en": "Sagittal only", "correct": false }
      ],
      "explainCN": "CT 是三维体数据；三个标准切面来自同一套体素。",
      "explainEN": "CT is a three-dimensional volume; the three standard planes come from the same voxels.",
      "lesson": "volume",
      "step": 0
    },
    {
      "id": "lobes",
      "topicCN": "肺叶",
      "topicEN": "Lung lobes",
      "questionCN": "右肺通常分为几叶？",
      "questionEN": "How many lobes does the right lung usually have?",
      "options": [
        { "cn": "两叶", "en": "Two", "correct": false },
        { "cn": "三叶", "en": "Three", "correct": true },
        { "cn": "四叶", "en": "Four", "correct": false }
      ],
      "explainCN": "右肺有上、中、下三叶；左肺有上、下两叶。",
      "explainEN": "The right lung has upper, middle and lower lobes; the left has upper and lower lobes.",
      "lesson": "lobes-pleura",
      "step": 0
    },
    {
      "id": "mediastinum",
      "topicCN": "纵隔位置",
      "topicEN": "Mediastinum",
      "questionCN": "纵隔位于哪里？",
      "questionEN": "Where is the mediastinum?",
      "options": [
        { "cn": "两肺之间", "en": "Between the two lungs", "correct": true },
        { "cn": "肺叶内部", "en": "Inside a lung lobe", "correct": false },
        { "cn": "胸壁外面", "en": "Outside the chest wall", "correct": false }
      ],
      "explainCN": "纵隔在左、右两肺之间，里面包含心脏和大血管等结构。",
      "explainEN": "The mediastinum lies between the lungs and contains the heart, great vessels and other structures.",
      "lesson": "chest-overview",
      "step": 0
    },
    {
      "id": "bronchovascular",
      "topicCN": "支气管血管伴行",
      "topicEN": "Bronchovascular pairing",
      "questionCN": "肺内的肺动脉通常与哪个结构伴行、一起分支？",
      "questionEN": "Pulmonary arteries usually travel and branch with which structure?",
      "options": [
        { "cn": "支气管", "en": "Bronchus", "correct": true },
        { "cn": "肺静脉", "en": "Pulmonary vein", "correct": false },
        { "cn": "食管", "en": "Oesophagus", "correct": false }
      ],
      "explainCN": "肺动脉与支气管伴行；肺静脉走的路不同。",
      "explainEN": "Pulmonary arteries travel with the bronchi; pulmonary veins follow a different course.",
      "lesson": "paired-bronchus",
      "step": 0
    }
  ]
};
