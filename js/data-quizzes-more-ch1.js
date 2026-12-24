/* =========================================================
   Ngân hàng câu hỏi trắc nghiệm bổ sung — Chương I (48 câu)
   Không gian Afin và Hình học Afin (§1.1 – §1.8)
   Mỗi mục: 6 câu (2 easy, 2 medium, 2 hard) | ID: q101 – q148
   Theo giáo trình Hình học Cao cấp - Nguyễn Mộng Hy
   ========================================================= */

(function () {
  window.AfinApp = window.AfinApp || {};

  var more = [
    // =========================================================
    // §1.1: KHÔNG GIAN AFIN, TIÊN ĐỀ CHASLES, HỆ ĐIỂM ĐỘC LẬP (6 câu)
    // =========================================================
    {
      id: 'q101',
      chapter: 1,
      section: '1.1',
      difficulty: 'easy',
      question: 'Từ tiên đề Chasles $\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$ trong không gian afin $(A, f, V)$, hai hệ quả cơ bản nào sau đây đúng với mọi $M, N \\in A$?',
      options: [
        '$\\overrightarrow{MM} = \\vec{0}$ và $\\overrightarrow{NM} = \\overrightarrow{MN}$',
        '$\\overrightarrow{MM} = \\vec{0}$ và $\\overrightarrow{NM} = -\\overrightarrow{MN}$',
        '$\\overrightarrow{MN} + \\overrightarrow{NM} = 2\\overrightarrow{MM}$ với $\\overrightarrow{MM} \\neq \\vec{0}$',
        'Tồn tại điểm $O$ sao cho $\\overrightarrow{OO} = \\vec{u}$ với mọi $\\vec{u} \\in V$'
      ],
      answerIndex: 1,
      explanation: 'Chọn $M = N = P$ trong hệ thức Chasles ta được $\\overrightarrow{MM} + \\overrightarrow{MM} = \\overrightarrow{MM} \\implies \\overrightarrow{MM} = \\vec{0}$. Sau đó chọn $P = M$ được $\\overrightarrow{MN} + \\overrightarrow{NM} = \\overrightarrow{MM} = \\vec{0} \\implies \\overrightarrow{NM} = -\\overrightarrow{MN}$.'
    },
    {
      id: 'q102',
      chapter: 1,
      section: '1.1',
      difficulty: 'easy',
      question: 'Theo tiêu chuẩn điểm gốc $O$ trong không gian afin $A$, hệ $m+1$ điểm $A_0, A_1, \\dots, A_m$ độc lập khi và chỉ khi với một điểm $O \\in A$ (hay mọi $O \\in A$), điều kiện nào sau đây được thỏa mãn?',
      options: [
        'Các vectơ $\\overrightarrow{OA_0}, \\overrightarrow{OA_1}, \\dots, \\overrightarrow{OA_m}$ độc lập tuyến tính trong $V$.',
        'Với mọi bộ số thực $\\lambda_0, \\dots, \\lambda_m$, từ $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ suy ra $\\lambda_0 = \\dots = \\lambda_m = 0$.',
        'Tồn tại bộ số thực $\\lambda_0, \\dots, \\lambda_m$ không đồng thời bằng $0$ sao cho $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ và $\\sum_{i=0}^m \\lambda_i = 0$.',
        'Từ $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ và $\\sum_{i=0}^m \\lambda_i = 0$ luôn suy ra $\\lambda_0 = \\lambda_1 = \\dots = \\lambda_m = 0$.'
      ],
      answerIndex: 3,
      explanation: 'Vì $\\lambda_0 = -\\sum_{i=1}^m \\lambda_i$ nên $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\sum_{i=1}^m \\lambda_i (\\overrightarrow{OA_i} - \\overrightarrow{OA_0}) = \\sum_{i=1}^m \\lambda_i \\overrightarrow{A_0A_i}$. Do đó hệ $A_0, \\dots, A_m$ độc lập khi và chỉ khi $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ cùng với $\\sum_{i=0}^m \\lambda_i = 0$ kéo theo mọi $\\lambda_i = 0$.'
    },
    {
      id: 'q103',
      chapter: 1,
      section: '1.1',
      difficulty: 'medium',
      question: 'Trong không gian afin $\\mathbb{A}^3$, xét bốn điểm $A_0(0, 1, 2)$, $A_1(1, 2, 1)$, $A_2(2, 1, 3)$ và $A_3(3, 2, m)$. Hệ bốn điểm này phụ thuộc afin khi và chỉ khi:',
      options: [
        '$m = 2$',
        '$m = -2$',
        '$m = 1$',
        '$m = 3$'
      ],
      answerIndex: 0,
      explanation: 'Ta có $\\overrightarrow{A_0A_1} = (1, 1, -1)$, $\\overrightarrow{A_0A_2} = (2, 0, 1)$, $\\overrightarrow{A_0A_3} = (3, 1, m - 2)$. Khai triển định thức theo cột 2: $\\Delta = -1\\bigl[2(m - 2) - 3\\bigr] - 1\\bigl[1\\cdot 1 - (-1)\\cdot 2\\bigr] = -(2m - 7) - 3 = -2m + 4$. Hệ phụ thuộc $\\iff \\Delta = 0 \\iff m = 2$ (khi đó $\\overrightarrow{A_0A_3} = \\overrightarrow{A_0A_1} + \\overrightarrow{A_0A_2}$).'
    },
    {
      id: 'q104',
      chapter: 1,
      section: '1.1',
      difficulty: 'medium',
      question: 'Với bốn điểm bất kì $A, B, C, D$ trong không gian afin $A$, đẳng thức vectơ nào sau đây luôn ĐÚNG?',
      options: [
        '$\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{AC} + \\overrightarrow{BD}$',
        '$\\overrightarrow{AB} - \\overrightarrow{CD} = \\overrightarrow{AC} - \\overrightarrow{BD}$',
        '$\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{AD} + \\overrightarrow{CB}$',
        '$\\overrightarrow{AB} + \\overrightarrow{BC} + \\overrightarrow{CD} = \\overrightarrow{DA}$'
      ],
      answerIndex: 2,
      explanation: 'Áp dụng hệ thức Chasles: $\\overrightarrow{AB} + \\overrightarrow{CD} = (\\overrightarrow{AD} + \\overrightarrow{DB}) + (\\overrightarrow{CB} + \\overrightarrow{BD}) = \\overrightarrow{AD} + \\overrightarrow{CB} + (\\overrightarrow{DB} + \\overrightarrow{BD}) = \\overrightarrow{AD} + \\overrightarrow{CB}$.'
    },
    {
      id: 'q105',
      chapter: 1,
      section: '1.1',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^2$, cho ba điểm $A(1, 2)$, $B(3, -1)$, $C(m, 5)$ và định thức cấp $3$: $D = \\det\\begin{pmatrix} 1 & 2 & 1 \\\\ 3 & -1 & 1 \\\\ m & 5 & 1 \\end{pmatrix}$. Biểu thức rút gọn của $D$ và giá trị của $m$ để $A, B, C$ thẳng hàng là:',
      options: [
        '$D = 3m - 3$; thẳng hàng khi $m = 1$',
        '$D = -3m + 3$; thẳng hàng khi $m = 1$',
        '$D = 3m + 9$; thẳng hàng khi $m = -3$',
        '$D = 3m + 3$; thẳng hàng khi $m = -1$'
      ],
      answerIndex: 3,
      explanation: 'Khai triển $D$ theo cột 3: $D = 1(15 + m) - 1(5 - 2m) + 1(-1 - 6) = 3m + 3$. (Kiểm tra bằng $D = (-1)^2 \\Delta_2$: $\\overrightarrow{AB} = (2, -3), \\overrightarrow{AC} = (m - 1, 3) \\implies \\Delta_2 = 6 + 3(m - 1) = 3m + 3$.) Ba điểm thẳng hàng khi và chỉ khi $D = 0 \\iff m = -1$.'
    },
    {
      id: 'q106',
      chapter: 1,
      section: '1.1',
      difficulty: 'hard',
      question: 'Trong không gian afin $A$, cho hệ $m+1$ điểm độc lập $A_0, A_1, \\dots, A_m$ và thêm điểm $M$. Khẳng định nào sau đây là điều kiện cần và đủ để hệ $m+2$ điểm $\\{A_0, A_1, \\dots, A_m, M\\}$ phụ thuộc afin?',
      options: [
        'Tồn tại duy nhất bộ số thực $(\\alpha_0, \\alpha_1, \\dots, \\alpha_m)$ với $\\sum_{i=0}^m \\alpha_i = 1$ sao cho $\\overrightarrow{OM} = \\sum_{i=0}^m \\alpha_i \\overrightarrow{OA_i}$ với mọi điểm gốc $O \\in A$.',
        'Tồn tại bộ số thực $(\\alpha_0, \\alpha_1, \\dots, \\alpha_m)$ bất kì sao cho $\\overrightarrow{OM} = \\sum_{i=0}^m \\alpha_i \\overrightarrow{OA_i}$ với một điểm gốc $O$ cố định.',
        'Tồn tại bộ số thực $(\\alpha_0, \\alpha_1, \\dots, \\alpha_m)$ với $\\sum_{i=0}^m \\alpha_i = 0$ sao cho $\\overrightarrow{OM} = \\sum_{i=0}^m \\alpha_i \\overrightarrow{OA_i}$.',
        'Với mọi điểm $O \\in A$, vectơ $\\overrightarrow{OM}$ vuông góc với mọi $\\overrightarrow{A_0A_i}$.'
      ],
      answerIndex: 0,
      explanation: 'Hệ $\\{A_0, \\dots, A_m, M\\}$ phụ thuộc $\\iff \\overrightarrow{A_0M}$ là tổ hợp tuyến tính duy nhất của hệ độc lập $\\{\\overrightarrow{A_0A_i}\\}_{i=1}^m$: $\\overrightarrow{A_0M} = \\sum_{i=1}^m \\alpha_i \\overrightarrow{A_0A_i}$. Chèn điểm $O$ bất kì: $\\overrightarrow{OM} - \\overrightarrow{OA_0} = \\sum_{i=1}^m \\alpha_i (\\overrightarrow{OA_i} - \\overrightarrow{OA_0}) \\iff \\overrightarrow{OM} = \\alpha_0 \\overrightarrow{OA_0} + \\sum_{i=1}^m \\alpha_i \\overrightarrow{OA_i}$ với $\\alpha_0 = 1 - \\sum_{i=1}^m \\alpha_i$, tức $\\sum_{i=0}^m \\alpha_i = 1$.'
    },

    // =========================================================
    // §1.2: MỤC TIÊU AFIN, TỌA ĐỘ, MA TRẬN CHUYỂN C VÀ C* (6 câu)
    // =========================================================
    {
      id: 'q107',
      chapter: 1,
      section: '1.2',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{A}^n$, theo quy ước của giáo trình Nguyễn Mộng Hy, ma trận chuyển $C = (c_{ij})$ từ cơ sở cũ $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ sang cơ sở mới $\\{\\vec{e}\'_1, \\dots, \\vec{e}\'_n\\}$ được lập bằng cách nào?',
      options: [
        'Cột thứ $j$ của $C$ là tọa độ của vectơ cơ sở cũ $\\vec{e}_j$ đối với cơ sở mới.',
        'Cột thứ $i$ của $C$ là tọa độ của vectơ cơ sở mới $\\vec{e}\'_i$ đối với cơ sở cũ.',
        'Hàng thứ $i$ của $C$ là tọa độ của vectơ cơ sở mới $\\vec{e}\'_i$ đối với cơ sở cũ ($\\vec{e}\'_i = \\sum_{j=1}^n c_{ij} \\vec{e}_j$).',
        'Hàng thứ $i$ của $C$ là tọa độ của điểm đơn vị mới $E\'_i$ trong mục tiêu cũ.'
      ],
      answerIndex: 2,
      explanation: 'Theo quy ước theo hàng trong giáo trình, $\\vec{e}\'_i = \\sum_{j=1}^n c_{ij} \\vec{e}_j$, tức hàng thứ $i$ của $C$ gồm các tọa độ của $\\vec{e}\'_i$ trong cơ sở cũ. Do đó khi viết tọa độ vectơ theo cột ta có $[\\bar{x}] = C^*[x\']$, trong đó $C^*$ là ma trận chuyển vị của $C$.'
    },
    {
      id: 'q108',
      chapter: 1,
      section: '1.2',
      difficulty: 'easy',
      question: 'Từ công thức đổi mục tiêu afin $[x] = C^*[x\'] + [a_0]$ (với $\\det C \\neq 0$), công thức nghịch đảo tính cột tọa độ mới $[x\']$ theo cột tọa độ cũ $[x]$ là:',
      options: [
        '$[x\'] = (C^*)^{-1}([x] - [a_0])$',
        '$[x\'] = C^*([x] - [a_0])$',
        '$[x\'] = (C^*)^{-1}[x] + [a_0]$',
        '$[x\'] = C^{-1}[x] - [a_0]$'
      ],
      answerIndex: 0,
      explanation: 'Từ $[x] = C^*[x\'] + [a_0]$ ta chuyển vế được $C^*[x\'] = [x] - [a_0]$. Vì $\\det C^* = \\det C \\neq 0$ nên $C^*$ khả nghịch, suy ra $[x\'] = (C^*)^{-1}([x] - [a_0])$.'
    },
    {
      id: 'q109',
      chapter: 1,
      section: '1.2',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^2$, xét mục tiêu mới $\\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$ với gốc $O\'(2, -1)$ và $\\vec{e}\'_1 = (1, 2)$, $\\vec{e}\'_2 = (3, 1)$ trong mục tiêu cũ. Nếu điểm $M$ có tọa độ mới là $(2, -1)$ thì tọa độ cũ của $M$ là:',
      options: [
        '$(2, 4)$',
        '$(-1, 3)$',
        '$(3, 1)$',
        '$(1, 2)$'
      ],
      answerIndex: 3,
      explanation: 'Ma trận chuyển theo hàng là $C = \\begin{pmatrix} 1 & 2 \\\\ 3 & 1 \\end{pmatrix}$, nên $C^* = \\begin{pmatrix} 1 & 3 \\\\ 2 & 1 \\end{pmatrix}$. Áp dụng $[x] = C^*[x\'] + [a_0]$ với $[x\'] = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$ và $[a_0] = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$: $[x] = \\begin{pmatrix} 1\\cdot 2 + 3(-1) \\\\ 2\\cdot 2 + 1(-1) \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 3 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$.'
    },
    {
      id: 'q110',
      chapter: 1,
      section: '1.2',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^2$, xét mục tiêu mới $\\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$ với $O\'(1, -2)$, $\\vec{e}\'_1 = (1, 2)$ và $\\vec{e}\'_2 = (0, 1)$ đối với mục tiêu cũ. Điểm $N$ có tọa độ cũ $(4, 3)$ sẽ có tọa độ MỚI là:',
      options: [
        '$(-7, 5)$',
        '$(3, -1)$',
        '$(3, 11)$',
        '$(1, 5)$'
      ],
      answerIndex: 1,
      explanation: 'Ta có $C = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix} \\implies C^* = \\begin{pmatrix} 1 & 0 \\\\ 2 & 1 \\end{pmatrix} \\implies (C^*)^{-1} = \\begin{pmatrix} 1 & 0 \\\\ -2 & 1 \\end{pmatrix}$. Với $[x] - [a_0] = \\begin{pmatrix} 4 - 1 \\\\ 3 - (-2) \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix}$, ta có $[x\'] = (C^*)^{-1}\\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -6 + 5 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -1 \\end{pmatrix}$. Kiểm tra: $O\' + 3\\vec{e}\'_1 - \\vec{e}\'_2 = (1 + 3, -2 + 6 - 1) = (4, 3)$.'
    },
    {
      id: 'q111',
      chapter: 1,
      section: '1.2',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^n$, cho hai lần đổi mục tiêu liên tiếp: $[x] = C^*[x\'] + [a_0]$ (từ mục tiêu 1 sang 2) và $[x\'] = D^*[x\'\'] + [b_0]$ (từ mục tiêu 2 sang 3). Công thức đổi trực tiếp từ mục tiêu 1 sang 3 và ma trận chuyển theo hàng $E$ tương ứng là:',
      options: [
        '$[x] = (CD)^*[x\'\'] + C^*[b_0] + [a_0]$ với $E = CD$',
        '$[x] = D^*C^*[x\'\'] + D^*[a_0] + [b_0]$ với $E = DC$',
        '$[x] = (DC)^*[x\'\'] + C^*[b_0] + [a_0]$ với $E = DC$',
        '$[x] = C^*D^*[x\'\'] + [a_0] + [b_0]$ với $E = CD$'
      ],
      answerIndex: 2,
      explanation: 'Thay $[x\'] = D^*[x\'\'] + [b_0]$ vào $[x] = C^*[x\'] + [a_0]$ ta được $[x] = C^*D^*[x\'\'] + C^*[b_0] + [a_0]$. Vì $(DC)^* = C^*D^*$, nên ma trận chuyển theo hàng từ cơ sở 1 sang cơ sở 3 là $E = DC$ (thật vậy, $\\vec{e}\'\'_i = \\sum_k d_{ik}\\vec{e}\'_k = \\sum_{k,j} d_{ik}c_{kj}\\vec{e}_j = \\sum_j (DC)_{ij}\\vec{e}_j$).'
    },
    {
      id: 'q112',
      chapter: 1,
      section: '1.2',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^2$, đường thẳng $d$ có phương trình $x_1 - 2x_2 + 3 = 0$ trong mục tiêu cũ. Chuyển sang mục tiêu mới với $O\'(1, 1)$, $\\vec{e}\'_1 = (2, 0)$ và $\\vec{e}\'_2 = (1, 1)$, phương trình của $d$ trong mục tiêu mới là:',
      options: [
        '$2x\'_1 - x\'_2 + 2 = 0$',
        '$x\'_2 - 1 = 0$',
        '$2x\'_1 + x\'_2 + 2 = 0$',
        '$2x\'_1 - x\'_2 - 2 = 0$'
      ],
      answerIndex: 0,
      explanation: 'Ta có $C = \\begin{pmatrix} 2 & 0 \\\\ 1 & 1 \\end{pmatrix} \\implies C^* = \\begin{pmatrix} 2 & 1 \\\\ 0 & 1 \\end{pmatrix}$, nên $\\begin{cases} x_1 = 2x\'_1 + x\'_2 + 1 \\\\ x_2 = x\'_2 + 1 \\end{cases}$. Thế vào phương trình của $d$: $(2x\'_1 + x\'_2 + 1) - 2(x\'_2 + 1) + 3 = 0 \\iff 2x\'_1 - x\'_2 + 2 = 0$.'
    },

    // =========================================================
    // §1.3: m-PHẲNG, SIÊU PHẲNG, VỊ TRÍ TƯƠNG ĐỐI, dim(α + β) (6 câu)
    // =========================================================
    {
      id: 'q113',
      chapter: 1,
      section: '1.3',
      difficulty: 'easy',
      question: 'Trong không gian afin $n$-chiều $\\mathbb{A}^n$ ($n \\ge 1$), một siêu phẳng có số chiều bằng bao nhiêu và phương trình tổng quát có dạng nào?',
      options: [
        'Số chiều $n - 1$; phương trình $a_1 x_1 + \\dots + a_n x_n + a_0 = 0$ với $a_0 \\neq 0$.',
        'Số chiều $n - 1$; phương trình $a_1 x_1 + \\dots + a_n x_n + a_0 = 0$ với $(a_1, \\dots, a_n) \\neq (0, \\dots, 0)$.',
        'Số chiều $n - 2$; phương trình $a_1 x_1 + \\dots + a_n x_n = 0$.',
        'Số chiều $1$; phương trình gồm $n - 1$ phương trình tuyến tính độc lập.'
      ],
      answerIndex: 1,
      explanation: 'Siêu phẳng là $(n-1)$-phẳng trong $\\mathbb{A}^n$, được xác định bởi đúng một phương trình tuyến tính bậc nhất không tầm thường: $a_1 x_1 + \\dots + a_n x_n + a_0 = 0$ trong đó các hệ số $a_1, \\dots, a_n$ không đồng thời bằng $0$ (còn $a_0$ tùy ý).'
    },
    {
      id: 'q114',
      chapter: 1,
      section: '1.3',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{A}^n$, cho phẳng $\\alpha$ đi qua $A$ có phương $\\vec{\\alpha}$ và phẳng $\\beta$ đi qua $B$ có phương $\\vec{\\beta}$. Tiêu chuẩn cần và đủ để $\\alpha$ và $\\beta$ cắt nhau ($\\alpha \\cap \\beta \\neq \\emptyset$) là:',
      options: [
        '$\\overrightarrow{AB} \\in \\vec{\\alpha} \\cap \\vec{\\beta}$',
        '$\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$',
        '$\\dim\\alpha + \\dim\\beta \\ge n$',
        '$\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$'
      ],
      answerIndex: 3,
      explanation: 'Tồn tại $M \\in \\alpha \\cap \\beta \\iff \\overrightarrow{AM} \\in \\vec{\\alpha}$ và $\\overrightarrow{BM} \\in \\vec{\\beta} \\iff \\overrightarrow{AB} = \\overrightarrow{AM} - \\overrightarrow{BM} \\in \\vec{\\alpha} + \\vec{\\beta}$. Đây là tiêu chuẩn cắt nhau tổng quát của hai phẳng trong $\\mathbb{A}^n$.'
    },
    {
      id: 'q115',
      chapter: 1,
      section: '1.3',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^3$, xét đường thẳng $d_1$ đi qua $A(1, 0, 2)$ có vectơ chỉ phương $\\vec{u} = (1, 2, -1)$ và đường thẳng $d_2$ đi qua $B(2, 1, m)$ có vectơ chỉ phương $\\vec{v} = (2, 1, 1)$. Giá trị của $m$ để $d_1$ và $d_2$ chéo nhau là:',
      options: [
        '$m = 2$',
        '$m \\neq -2$',
        '$m \\neq 2$',
        'Mọi $m \\in \\mathbb{R}$'
      ],
      answerIndex: 2,
      explanation: 'Hai vectơ $\\vec{u} = (1, 2, -1)$ và $\\vec{v} = (2, 1, 1)$ không cùng phương nên $d_1, d_2$ không song song và không trùng nhau. Chúng chéo nhau khi và chỉ khi $\\overrightarrow{AB} = (1, 1, m - 2) \\notin \\mathrm{span}\\{\\vec{u}, \\vec{v}\\}$, tức $\\det\\begin{pmatrix} 1 & 2 & -1 \\\\ 2 & 1 & 1 \\\\ 1 & 1 & m - 2 \\end{pmatrix} = 6 - 3m \\neq 0 \\iff m \\neq 2$.'
    },
    {
      id: 'q116',
      chapter: 1,
      section: '1.3',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^4$, cho hai $2$-phẳng $\\alpha$ và $\\beta$ có điểm chung ($\\alpha \\cap \\beta \\neq \\emptyset$). Biết $\\dim(\\alpha + \\beta) = 3$. Khi đó $\\alpha \\cap \\beta$ là một phẳng có số chiều bằng:',
      options: [
        '$1$ (một đường thẳng)',
        '$0$ (một điểm duy nhất)',
        '$2$ (hai phẳng trùng nhau)',
        '$3$ (một siêu phẳng)'
      ],
      answerIndex: 0,
      explanation: 'Vì $\\alpha \\cap \\beta \\neq \\emptyset$, áp dụng công thức Grassmann cho phẳng giao và phẳng tổng: $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha \\cap \\beta)$. Suy ra $\\dim(\\alpha \\cap \\beta) = 2 + 2 - 3 = 1$, tức hai $2$-phẳng cắt nhau theo một đường thẳng.'
    },
    {
      id: 'q117',
      chapter: 1,
      section: '1.3',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^5$, giả sử $\\alpha$ và $\\beta$ là hai $2$-phẳng chéo nhau hoàn toàn. Số chiều của phẳng tổng $\\alpha + \\beta$ và nhận xét về sự tồn tại hai $2$-phẳng chéo nhau hoàn toàn trong $\\mathbb{A}^4$ là:',
      options: [
        '$\\dim(\\alpha + \\beta) = 4$; tồn tại trong $\\mathbb{A}^4$.',
        '$\\dim(\\alpha + \\beta) = 4$; không tồn tại trong $\\mathbb{A}^4$.',
        '$\\dim(\\alpha + \\beta) = 5$; tồn tại trong $\\mathbb{A}^4$.',
        '$\\dim(\\alpha + \\beta) = 5$; không tồn tại trong $\\mathbb{A}^4$.'
      ],
      answerIndex: 3,
      explanation: 'Chéo nhau hoàn toàn nghĩa là $\\alpha \\cap \\beta = \\emptyset$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$ (tức $\\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) = 0$). Công thức số chiều khi không cắt nhau cho $\\dim(\\alpha + \\beta) = 2 + 2 - 0 + 1 = 5$. Vì vậy trong $\\mathbb{A}^4$ ($5 > 4$) không thể tồn tại hai $2$-phẳng chéo nhau hoàn toàn.'
    },
    {
      id: 'q118',
      chapter: 1,
      section: '1.3',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^3$, phương trình tổng quát của mặt phẳng $\\alpha$ chứa đường thẳng $d: \\begin{cases} x_1 = 1 + t \\\\ x_2 = 2 - t \\\\ x_3 = t \\end{cases}$ và song song với đường thẳng $\\Delta: \\begin{cases} x_1 - x_2 + x_3 = 1 \\\\ x_1 + x_2 = 2 \\end{cases}$ là:',
      options: [
        '$x_1 + x_2 - 2 = 0$',
        '$x_1 + x_2 - 3 = 0$',
        '$x_1 - x_2 + x_3 + 1 = 0$',
        '$x_1 + x_2 + x_3 - 3 = 0$'
      ],
      answerIndex: 1,
      explanation: 'Đường $d$ đi qua $A(1, 2, 0)$ với vtcp $\\vec{u} = (1, -1, 1)$. Giải hệ thuần nhất của $\\Delta$ được vtcp $\\vec{v} = (1, -1, -2)$. Phương trình của $\\alpha$ là $\\det\\begin{pmatrix} x_1 - 1 & x_2 - 2 & x_3 \\\\ 1 & -1 & 1 \\\\ 1 & -1 & -2 \\end{pmatrix} = 0 \\iff 3(x_1 - 1) + 3(x_2 - 2) = 0 \\iff x_1 + x_2 - 3 = 0$. Kiểm tra: trên $\\Delta$ luôn có $x_1 + x_2 = 2 \\neq 3$, nên $\\Delta \\parallel \\alpha$ và $\\Delta \\not\\subset \\alpha$.'
    },

    // =========================================================
    // §1.4: TÂM TỈ CỰ, TRỌNG TÂM, TÍNH ĐỒNG NHẤT & KẾT HỢP (6 câu)
    // =========================================================
    {
      id: 'q119',
      chapter: 1,
      section: '1.4',
      difficulty: 'easy',
      question: 'Cho $G$ là tâm tỉ cự của hệ điểm $(A_1, A_2, \\dots, A_k)$ gắn với bộ hệ số $(\\lambda_1, \\lambda_2, \\dots, \\lambda_k)$ ($\\sum_{i=1}^k \\lambda_i \\neq 0$). Với mọi số thực $c \\neq 0$, tâm tỉ cự của hệ $(A_1, A_2, \\dots, A_k)$ gắn với bộ hệ số $(c\\lambda_1, c\\lambda_2, \\dots, c\\lambda_k)$ là:',
      options: [
        'Vẫn là điểm $G$ (tính đồng nhất của tâm tỉ cự).',
        'Ảnh của $G$ qua phép vị tự tỉ số $c$.',
        'Ảnh của $G$ qua phép vị tự tỉ số $\\frac{1}{c}$.',
        'Không tồn tại nếu $c < 0$.'
      ],
      answerIndex: 0,
      explanation: 'Vì $\\sum_{i=1}^k (c\\lambda_i) = c\\sum_{i=1}^k \\lambda_i \\neq 0$ và $\\sum_{i=1}^k (c\\lambda_i)\\overrightarrow{GA_i} = c\\sum_{i=1}^k \\lambda_i\\overrightarrow{GA_i} = \\vec{0}$, nên tâm tỉ cự không đổi khi nhân tất cả các hệ số với cùng một số thực khác $0$.'
    },
    {
      id: 'q120',
      chapter: 1,
      section: '1.4',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{A}^3$, cho tứ diện $ABCD$ với $A(1, 0, 2)$, $B(3, 2, 0)$, $C(-1, 4, 2)$ và $D(1, 2, 4)$. Tọa độ trọng tâm $G$ của tứ diện $ABCD$ là:',
      options: [
        '$(2, 2, 2)$',
        '$(1, 3, 2)$',
        '$(1, 2, 2)$',
        '$(4, 8, 8)$'
      ],
      answerIndex: 2,
      explanation: 'Trọng tâm $G$ là tâm tỉ cự của $(A, B, C, D)$ ứng với bộ hệ số $(1, 1, 1, 1)$, nên $x_G = \\frac{1 + 3 - 1 + 1}{4} = 1$, $y_G = \\frac{0 + 2 + 4 + 2}{4} = 2$, $z_G = \\frac{2 + 0 + 2 + 4}{4} = 2$. Vậy $G(1, 2, 2)$.'
    },
    {
      id: 'q121',
      chapter: 1,
      section: '1.4',
      difficulty: 'medium',
      question: 'Cho $m+1$ điểm độc lập $A_0, A_1, \\dots, A_m$ trong $\\mathbb{A}^n$. Điều kiện cần và đủ để điểm $M$ thuộc $m$-phẳng $\\alpha$ đi qua $A_0, A_1, \\dots, A_m$ là tồn tại duy nhất bộ số thực $(\\lambda_0, \\lambda_1, \\dots, \\lambda_m)$ thỏa mãn:',
      options: [
        '$\\sum_{i=0}^m \\lambda_i = 0$ và $\\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i}$',
        '$\\lambda_i \\ge 0$ với mọi $i$, $\\sum_{i=0}^m \\lambda_i = 1$ và $\\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i}$',
        '$\\sum_{i=0}^m \\lambda_i = m + 1$ và $\\sum_{i=0}^m \\lambda_i \\overrightarrow{MA_i} = \\vec{0}$',
        '$\\sum_{i=0}^m \\lambda_i = 1$ và $\\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i}$ (tương đương $\\sum_{i=0}^m \\lambda_i \\overrightarrow{MA_i} = \\vec{0}$)'
      ],
      answerIndex: 3,
      explanation: 'Với ràng buộc chuẩn hóa $\\sum_{i=0}^m \\lambda_i = 1$, mỗi điểm $M$ trên $m$-phẳng $\\alpha = \\langle A_0, \\dots, A_m \\rangle$ được biểu diễn duy nhất như tâm tỉ cự của $(A_0, \\dots, A_m)$ với các trọng số $(\\lambda_0, \\dots, \\lambda_m)$ (còn nếu thêm $\\lambda_i \\ge 0$ thì ta chỉ thu được $m$-đơn hình).'
    },
    {
      id: 'q122',
      chapter: 1,
      section: '1.4',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^2$, cho tam giác $ABC$. Gọi $G$ là tâm tỉ cự của hệ $(A, B, C)$ với bộ hệ số $(1, 2, -1)$ và $I$ là tâm tỉ cự của $(B, C)$ với bộ hệ số $(2, -1)$. Khẳng định nào sau đây đúng về vị trí của $I$ và $G$?',
      options: [
        '$I$ là trung điểm $BC$ và $G$ là trung điểm $AI$.',
        '$B$ là trung điểm đoạn $IC$ và $G$ là trung điểm đoạn $AI$.',
        '$C$ là trung điểm đoạn $IB$ và $G$ là trung điểm đoạn $AI$.',
        '$B$ là trung điểm đoạn $IC$ và $A$ là trung điểm đoạn $GI$.'
      ],
      answerIndex: 1,
      explanation: 'Từ $2\\overrightarrow{IB} - \\overrightarrow{IC} = \\vec{0} \\implies 2\\overrightarrow{IB} = \\overrightarrow{IB} + \\overrightarrow{BC} \\implies \\overrightarrow{IB} = \\overrightarrow{BC}$, nên $B$ là trung điểm của $IC$. Theo tính chất kết hợp tâm tỉ cự (tổng hệ số của $B, C$ là $2 - 1 = 1$), $G$ là tâm tỉ cự của $(A, I)$ với cặp hệ số $(1, 1)$, tức $G$ là trung điểm của $AI$.'
    },
    {
      id: 'q123',
      chapter: 1,
      section: '1.4',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^2$, cho hình bình hành $ABCD$. Bộ hệ số $(\\lambda_A, \\lambda_B, \\lambda_C)$ có tổng bằng $1$ để đỉnh $D$ là tâm tỉ cự của hệ ba điểm $(A, B, C)$ là:',
      options: [
        '$(1, -1, 1)$',
        '$(-1, 1, 1)$',
        '$(1, 1, -1)$',
        '$(2, -2, 1)$'
      ],
      answerIndex: 0,
      explanation: 'Vì $ABCD$ là hình bình hành nên $\\overrightarrow{AD} = \\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$. Với điểm gốc $O$ tùy ý, $\\overrightarrow{OD} - \\overrightarrow{OA} = \\overrightarrow{OC} - \\overrightarrow{OB} \\iff \\overrightarrow{OD} = 1\\cdot\\overrightarrow{OA} + (-1)\\cdot\\overrightarrow{OB} + 1\\cdot\\overrightarrow{OC}$. Tổng hệ số là $1 - 1 + 1 = 1$, nên bộ hệ số duy nhất là $(1, -1, 1)$.'
    },
    {
      id: 'q124',
      chapter: 1,
      section: '1.4',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^3$, cho tứ diện $ABCD$. Lấy $M \\in AB$ và $N \\in CD$ sao cho $\\overrightarrow{MA} = -2\\overrightarrow{MB}$ và $\\overrightarrow{NC} = -2\\overrightarrow{ND}$. Gọi $I$ là trung điểm đoạn $MN$, còn $P$ và $Q$ lần lượt là trung điểm của $AC$ và $BD$. Tỉ số đơn $(IPQ)$ bằng:',
      options: [
        '$-\\frac{1}{2}$',
        '$-1$',
        '$-2$',
        '$2$'
      ],
      answerIndex: 2,
      explanation: 'Ta có $M$ là tâm tỉ cự của $(A:1, B:2)$ (tổng $3$) và $N$ là tâm tỉ cự của $(C:1, D:2)$ (tổng $3$). Trung điểm $I$ của $MN$ là tâm tỉ cự của $(M:3, N:3)$, tức của $(A:1, B:2, C:1, D:2)$. Nhóm lại theo $(A, C)$ và $(B, D)$: $I$ là tâm tỉ cự của $(P:2, Q:4)$, nghĩa là $2\\overrightarrow{IP} + 4\\overrightarrow{IQ} = \\vec{0} \\implies \\overrightarrow{IP} = -2\\overrightarrow{IQ}$. Vậy $(IPQ) = -2$.'
    },

    // =========================================================
    // §1.5: ĐOẠN THẲNG, TẬP LỒI, TỈ SỐ ĐƠN, ĐƠN HÌNH & HÌNH HỘP (6 câu)
    // =========================================================
    {
      id: 'q125',
      chapter: 1,
      section: '1.5',
      difficulty: 'easy',
      question: 'Trong không gian afin thực $\\mathbb{A}^n$, khẳng định nào sau đây ĐÚNG về tập lồi?',
      options: [
        'Hợp của hai tập lồi bất kì luôn là một tập lồi.',
        'Giao của một họ bất kì các tập lồi luôn là một tập lồi.',
        'Mọi tập hợp chứa ít nhất hai điểm đều là tập lồi.',
        'Đường tròn (hay đường biên của một elip) trong $\\mathbb{A}^2$ là một tập lồi.'
      ],
      answerIndex: 1,
      explanation: 'Nếu $\\{C_i\\}_{i \\in I}$ là một họ các tập lồi và $A, B \\in \\bigcap_{i \\in I} C_i$ thì với mọi $i$, $A, B \\in C_i \\implies [AB] \\subset C_i$, do đó $[AB] \\subset \\bigcap_{i \\in I} C_i$. Ngược lại, hợp hai tập lồi rời nhau rõ ràng không lồi.'
    },
    {
      id: 'q126',
      chapter: 1,
      section: '1.5',
      difficulty: 'easy',
      question: 'Trên đường thẳng afin thực qua hai điểm phân biệt $P, Q$, điểm $M$ ($M \\neq Q$) nằm TRONG đoạn thẳng mở $(PQ)$ khi và chỉ khi tỉ số đơn $(MPQ)$ thỏa mãn:',
      options: [
        '$(MPQ) > 0$',
        '$(MPQ) > 1$',
        '$0 < (MPQ) < 1$',
        '$(MPQ) < 0$'
      ],
      answerIndex: 3,
      explanation: 'Vì $\\overrightarrow{MP} = (MPQ)\\overrightarrow{MQ}$, điểm $M$ nằm giữa $P$ và $Q$ khi và chỉ khi hai vectơ $\\overrightarrow{MP}$ và $\\overrightarrow{MQ}$ ngược hướng, tương đương $(MPQ) < 0$ (đặc biệt $(MPQ) = -1$ khi $M$ là trung điểm $PQ$).'
    },
    {
      id: 'q127',
      chapter: 1,
      section: '1.5',
      difficulty: 'medium',
      question: 'Cho ba điểm phân biệt thẳng hàng $M, P, Q$ thỏa mãn tỉ số đơn $(MPQ) = -2$. Giá trị của hai tỉ số đơn $(PMQ)$ và $(PQM)$ lần lượt là:',
      options: [
        '$\\frac{2}{3}$ và $\\frac{3}{2}$',
        '$\\frac{1}{3}$ và $3$',
        '$-\\frac{1}{2}$ và $-2$',
        '$\\frac{3}{2}$ và $\\frac{2}{3}$'
      ],
      answerIndex: 0,
      explanation: 'Đặt $k = (MPQ) = -2$. Áp dụng công thức hoán vị tỉ số đơn: $(PMQ) = \\frac{k}{k - 1} = \\frac{-2}{-2 - 1} = \\frac{2}{3}$ và $(PQM) = \\frac{1}{(PMQ)} = \\frac{k - 1}{k} = \\frac{3}{2}$. Kiểm tra với tọa độ $M = 0, P = -2, Q = 1$: $\\overrightarrow{MP} = -2\\overrightarrow{MQ}$, $\\overrightarrow{PM} = 2 = \\frac{2}{3}\\overrightarrow{PQ}$ và $\\overrightarrow{PQ} = 3 = \\frac{3}{2}\\overrightarrow{PM}$.'
    },
    {
      id: 'q128',
      chapter: 1,
      section: '1.5',
      difficulty: 'medium',
      question: 'Số mặt $k$-chiều của một đơn hình $m$-chiều $S(A_0, \\dots, A_m)$ là $C_{m+1}^{k+1}$. Đối với một $4$-đơn hình ($m = 4$), số cạnh ($1$-mặt) và số mặt tam giác ($2$-mặt) lần lượt là:',
      options: [
        '$5$ và $10$',
        '$8$ và $12$',
        '$10$ và $10$',
        '$10$ và $6$'
      ],
      answerIndex: 2,
      explanation: 'Một $4$-đơn hình có $4 + 1 = 5$ đỉnh. Mỗi cạnh xác định bởi $2$ đỉnh nên có $C_5^2 = 10$ cạnh; mỗi mặt tam giác ($2$-mặt) xác định bởi $3$ đỉnh nên có $C_5^3 = 10$ mặt tam giác.'
    },
    {
      id: 'q129',
      chapter: 1,
      section: '1.5',
      difficulty: 'hard',
      question: 'Số đỉnh và số cạnh ($1$-mặt) của một hình hộp $4$-chiều $H(A_0, A_1, A_2, A_3, A_4)$ trong $\\mathbb{A}^n$ ($n \\ge 4$) lần lượt là:',
      options: [
        '$8$ đỉnh và $16$ cạnh',
        '$16$ đỉnh và $24$ cạnh',
        '$12$ đỉnh và $32$ cạnh',
        '$16$ đỉnh và $32$ cạnh'
      ],
      answerIndex: 3,
      explanation: 'Hình hộp $m$-chiều có $2^m$ đỉnh (mỗi đỉnh ứng với một bộ $\\lambda_i \\in \\{0, 1\\}$). Từ mỗi đỉnh có đúng $m$ cạnh xuất phát và mỗi cạnh nối $2$ đỉnh, nên số cạnh là $\\frac{m\\cdot 2^m}{2} = m\\cdot 2^{m-1}$. Với $m = 4$: số đỉnh là $2^4 = 16$, số cạnh là $4\\cdot 2^3 = 32$.'
    },
    {
      id: 'q130',
      chapter: 1,
      section: '1.5',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^3$, xét bốn điểm độc lập $A_0, A_1, A_2, A_3$ và điểm $M$ sao cho $\\overrightarrow{A_0M} = \\lambda_1\\overrightarrow{A_0A_1} + \\lambda_2\\overrightarrow{A_0A_2} + \\lambda_3\\overrightarrow{A_0A_3}$. So sánh điều kiện để $M$ thuộc $3$-đơn hình $S(A_0, A_1, A_2, A_3)$ và điều kiện để $M$ thuộc $3$-hình hộp $H(A_0, A_1, A_2, A_3)$:',
      options: [
        'Thuộc $S$: $0 \\le \\lambda_i \\le 1$; thuộc $H$: $\\lambda_i \\ge 0$ và $\\sum \\lambda_i \\le 1$.',
        'Thuộc $S$: $\\lambda_i \\ge 0$ và $\\lambda_1 + \\lambda_2 + \\lambda_3 \\le 1$; thuộc $H$: $0 \\le \\lambda_i \\le 1$ với $i = 1, 2, 3$.',
        'Thuộc $S$: $\\lambda_1 + \\lambda_2 + \\lambda_3 = 1$; thuộc $H$: $\\lambda_1 + \\lambda_2 + \\lambda_3 \\le 3$.',
        'Thuộc $S$: $\\lambda_i > 0$ và $\\sum \\lambda_i = 1$; thuộc $H$: $-1 \\le \\lambda_i \\le 1$.'
      ],
      answerIndex: 1,
      explanation: 'Điểm $M$ thuộc $m$-đơn hình $S(A_0, \\dots, A_m)$ khi và chỉ khi $\\overrightarrow{A_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{A_0A_i}$ với $\\lambda_i \\ge 0$ và $\\sum_{i=1}^m \\lambda_i \\le 1$ (đặt $\\lambda_0 = 1 - \\sum_{i=1}^m \\lambda_i \\ge 0$). Trong khi đó $M$ thuộc $m$-hình hộp $H(A_0, \\dots, A_m)$ khi và chỉ khi $0 \\le \\lambda_i \\le 1$ độc lập cho mọi $i = 1, \\dots, m$.'
    },

    // =========================================================
    // §1.6: ÁNH XẠ AFIN, PHÉP THẤU XẠ, TRƯỢT, VỊ TỰ, ĐỐI XỨNG (6 câu)
    // =========================================================
    {
      id: 'q131',
      chapter: 1,
      section: '1.6',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{A}^n$, phép vị tự tâm $I$ (có cột tọa độ $[x_I]$) tỉ số $k \\neq 0$ được định nghĩa bởi $\\overrightarrow{IM\'} = k\\overrightarrow{IM}$. Phương trình ma trận của phép vị tự này đối với một mục tiêu bất kì là:',
      options: [
        '$[x\'] = k[x] + [x_I]$',
        '$[x\'] = k[x] + k[x_I]$',
        '$[x\'] = k[x] + (1 - k)[x_I]$',
        '$[x\'] = (1 - k)[x] + k[x_I]$'
      ],
      answerIndex: 2,
      explanation: 'Từ $\\overrightarrow{IM\'} = k\\overrightarrow{IM} \\iff [x\'] - [x_I] = k([x] - [x_I]) \\iff [x\'] = k[x] + (1 - k)[x_I]$. Ma trận liên kết là $B = kI_n$ có $\\det B = k^n \\neq 0$.'
    },
    {
      id: 'q132',
      chapter: 1,
      section: '1.6',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{A}^n$, cho $m$-phẳng $\\alpha$ và không gian vectơ con $(n-m)$-chiều $\\vec{\\beta}$ sao cho $\\overline{\\mathbb{A}^n} = \\vec{\\alpha} \\oplus \\vec{\\beta}$. Phép đối xứng afin qua $\\alpha$ theo phương $\\vec{\\beta}$ là phép biến đổi afin $f$ có tính chất đặc trưng nào?',
      options: [
        '$f$ là phép đối hợp ($f^2 = \\mathrm{Id}$), có tập hợp điểm kép chính là $\\alpha$, và $\\overrightarrow{MM\'} \\in \\vec{\\beta}$ với mọi $M$.',
        '$f$ có duy nhất một điểm kép và $\\det B = 1$.',
        '$f$ biến mọi điểm $M$ thành hình chiếu song song của $M$ lên $\\alpha$ theo phương $\\vec{\\beta}$.',
        '$f$ luôn có ma trận $B = -I_n$ đối với mọi mục tiêu afin.'
      ],
      answerIndex: 0,
      explanation: 'Với mỗi $M$, gọi $H$ là hình chiếu song song của $M$ lên $\\alpha$ theo phương $\\vec{\\beta}$; ảnh $M\' = f(M)$ thỏa $\\overrightarrow{HM\'} = -\\overrightarrow{HM}$. Do đó $M\' = M \\iff M \\in \\alpha$, $\\overrightarrow{MM\'} = -2\\overrightarrow{HM} \\in \\vec{\\beta}$ và $f(M\') = M$ (tức $f^2 = \\mathrm{Id}$).'
    },
    {
      id: 'q133',
      chapter: 1,
      section: '1.6',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^2$, xét phép thấu xạ afin $f$ có trục $\\Delta: x_2 = 0$, phương $\\vec{d} = (1, 1)$ và tỉ số $k = 3$ (nghĩa là nếu $H \\in \\Delta$ sao cho $\\overrightarrow{HM} \\parallel \\vec{d}$ thì $\\overrightarrow{HM\'} = 3\\overrightarrow{HM}$). Phương trình của $f$ là:',
      options: [
        '$\\begin{cases} x\'_1 = x_1 \\\\ x\'_2 = 3x_2 \\end{cases}$',
        '$\\begin{cases} x\'_1 = x_1 + 2x_2 \\\\ x\'_2 = 3x_2 \\end{cases}$',
        '$\\begin{cases} x\'_1 = 3x_1 + 2x_2 \\\\ x\'_2 = 3x_2 \\end{cases}$',
        '$\\begin{cases} x\'_1 = x_1 + 3x_2 \\\\ x\'_2 = 3x_2 \\end{cases}$'
      ],
      answerIndex: 1,
      explanation: 'Chiếu $M(x_1, x_2)$ lên $\\Delta: x_2 = 0$ theo phương $\\vec{d} = (1, 1)$: ta có $H(h_1, 0)$ với $(x_1 - h_1, x_2) = x_2(1, 1) \\implies h_1 = x_1 - x_2$, tức $H(x_1 - x_2, 0)$ và $\\overrightarrow{HM} = (x_2, x_2)$. Khi đó $\\overrightarrow{HM\'} = 3\\overrightarrow{HM} = (3x_2, 3x_2)$, suy ra $M\' = H + (3x_2, 3x_2) = (x_1 + 2x_2, 3x_2)$. Kiểm tra: $x_2 = 0 \\implies M\' = M$ và $\\overrightarrow{MM\'} = 2x_2(1, 1) \\parallel \\vec{d}$.'
    },
    {
      id: 'q134',
      chapter: 1,
      section: '1.6',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^2$, cho phép trượt afin $f: \\begin{cases} x\'_1 = x_1 + 2x_2 \\\\ x\'_2 = x_2 \\end{cases}$. Tập hợp điểm kép và họ tất cả các đường thẳng kép (bất biến) của $f$ lần lượt là:',
      options: [
        'Điểm kép duy nhất $O(0, 0)$; đường thẳng kép là các đường đi qua $O$.',
        'Trục $x_1 = 0$; đường thẳng kép là $x_1 = c$ ($c \\in \\mathbb{R}$).',
        'Không có điểm kép; đường thẳng kép duy nhất là $x_2 = 0$.',
        'Trục $x_2 = 0$; đường thẳng kép là tất cả các đường thẳng có dạng $x_2 = c$ ($c \\in \\mathbb{R}$).'
      ],
      answerIndex: 3,
      explanation: 'Điểm kép thỏa $x_1 + 2x_2 = x_1 \\iff x_2 = 0$ (mọi điểm trên trục $x_2 = 0$). Xét đường thẳng $d: ax_1 + bx_2 + c = 0$; qua $f^{-1}(x\'_1, x\'_2) = (x\'_1 - 2x\'_2, x\'_2)$, ảnh $f(d)$ là $ax\'_1 + (b - 2a)x\'_2 + c = 0$. Để $f(d) = d$, phải có $(a, b - 2a, c) = \\lambda(a, b, c)$. Nếu $a \\neq 0$ thì $\\lambda = 1 \\implies -2a = 0$ (vô lí). Vậy $a = 0, b \\neq 0$, tức các đường thẳng kép chính là họ đường thẳng song song $x_2 = c$.'
    },
    {
      id: 'q135',
      chapter: 1,
      section: '1.6',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^2$, cho phép biến đổi afin $f: \\begin{cases} x\'_1 = 2x_1 - x_2 + 1 \\\\ x\'_2 = x_1 + 2 \\end{cases}$ và đường thẳng $d: x_1 + x_2 - 1 = 0$. Phương trình của đường thẳng ảnh $d\' = f(d)$ là:',
      options: [
        '$x\'_1 + 3x\'_2 - 6 = 0$',
        '$x\'_1 - 3x\'_2 - 6 = 0$',
        '$x\'_1 - 3x\'_2 + 6 = 0$',
        '$3x\'_1 - x\'_2 + 6 = 0$'
      ],
      answerIndex: 2,
      explanation: 'Giải ngược tìm $f^{-1}$: từ $x\'_2 = x_1 + 2$ suy ra $x_1 = x\'_2 - 2$; thay vào phương trình đầu được $x_2 = 2x_1 - x\'_1 + 1 = -x\'_1 + 2x\'_2 - 3$. Thế vào $d$: $(x\'_2 - 2) + (-x\'_1 + 2x\'_2 - 3) - 1 = 0 \\iff -x\'_1 + 3x\'_2 - 6 = 0 \\iff x\'_1 - 3x\'_2 + 6 = 0$. (Kiểm tra: $P(1,0) \\in d \\mapsto P\'(3,3) \\in d\'$; $Q(0,1) \\in d \\mapsto Q\'(0,2) \\in d\'$.)'
    },
    {
      id: 'q136',
      chapter: 1,
      section: '1.6',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^3$, xét phép biến đổi afin $f: \\begin{cases} x\'_1 = 2x_1 - x_2 + 1 \\\\ x\'_2 = x_1 + 1 \\\\ x\'_3 = x_1 - x_2 + x_3 + 1 \\end{cases}$. Tập hợp điểm kép và bản chất hình học của $f$ là:',
      options: [
        'Mặt phẳng điểm kép $x_1 - x_2 + 1 = 0$; $f$ là phép trượt afin theo phương $\\vec{d} = (1, 1, 1)$.',
        'Điểm kép duy nhất $I(0, 1, 0)$; $f$ là phép vị tự tâm $I$.',
        'Mặt phẳng điểm kép $x_1 - x_2 + 1 = 0$; $f$ là phép thấu xạ afin có phương $(1, 1, 1)$ cắt mặt phẳng kép.',
        'Phép $f$ không có điểm kép nào.'
      ],
      answerIndex: 0,
      explanation: 'Ta có $\\det B = \\det\\begin{pmatrix} 2 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 1 & -1 & 1 \\end{pmatrix} = 1 \\neq 0$. Với mọi điểm $M(x_1, x_2, x_3)$, vectơ dời là $\\overrightarrow{MM\'} = (x_1 - x_2 + 1)(1, 1, 1)$. Do đó tập hợp điểm kép ($\\overrightarrow{MM\'} = \\vec{0}$) là mặt phẳng $\\Pi: x_1 - x_2 + 1 = 0$. Hơn nữa, vectơ phương $\\vec{d} = (1, 1, 1)$ thỏa $1 - 1 = 0$ nên song song với $\\Pi$. Vì vậy $f$ là một phép trượt afin trong $\\mathbb{A}^3$.'
    },

    // =========================================================
    // §1.7: NHÓM AFIN, BẤT BIẾN AFIN, MÉNÉLAUS & CÉVA (6 câu)
    // =========================================================
    {
      id: 'q137',
      chapter: 1,
      section: '1.7',
      difficulty: 'easy',
      question: 'Gọi $\\mathscr{A}^n$ là nhóm các phép biến đổi afin và $\\mathscr{D}^n$ là nhóm các phép dời hình (đẳng cự) của không gian Ơclit $\\mathbb{E}^n$. Vì $\\mathscr{D}^n \\subset \\mathscr{A}^n$ là nhóm con thực sự, khẳng định nào sau đây đúng theo quan điểm nhóm (Erlangen)?',
      options: [
        'Mọi bất biến của hình học Ơclit đều là bất biến của hình học afin.',
        'Hình học Ơclit là một bộ phận của hình học afin.',
        'Hai hình tương đương Ơclit thì chưa chắc tương đương afin.',
        'Mọi bất biến của hình học afin đều là bất biến của hình học Ơclit (nhưng điều ngược lại không đúng).'
      ],
      answerIndex: 3,
      explanation: 'Nếu $F\'$ là nhóm con của $F$ thì mọi tính chất bất biến dưới tác động của mọi phép thuộc $F$ đương nhiên cũng bất biến dưới tác động của mọi phép thuộc $F\'$. Do $\\mathscr{D}^n \\subset \\mathscr{A}^n$, mọi bất biến afin đều là bất biến Ơclit (và hình học afin là một bộ phận của hình học Ơclit).'
    },
    {
      id: 'q138',
      chapter: 1,
      section: '1.7',
      difficulty: 'easy',
      question: 'Trong không gian afin $\\mathbb{A}^n$, khẳng định nào sau đây ĐÚNG về tập hợp tất cả các phép vị tự?',
      options: [
        'Lập thành một nhóm con của $\\mathscr{A}^n$ vì mọi phép vị tự đều khả nghịch.',
        'Không lập thành một nhóm, vì tích của hai phép vị tự khác tâm có tích tỉ số $k_1 k_2 = 1$ là một phép tịnh tiến (không phải phép vị tự).',
        'Chỉ lập thành một nhóm khi xét các phép vị tự có tỉ số $k > 0$.',
        'Hợp của tập các phép vị tự và các phép tịnh tiến không lập thành nhóm.'
      ],
      answerIndex: 1,
      explanation: 'Nếu $f_1$ là vị tự tỉ số $k_1$ tâm $I_1$ và $f_2$ là vị tự tỉ số $k_2 = \\frac{1}{k_1}$ tâm $I_2 \\neq I_1$, thì phép hợp $f_2 \\circ f_1$ có ma trận tuyến tính $B = k_2 k_1 I_n = I_n$ và không có điểm kép, tức là một phép tịnh tiến khác đồng nhất. Muốn thành nhóm phải bổ sung tập tất cả các phép tịnh tiến.'
    },
    {
      id: 'q139',
      chapter: 1,
      section: '1.7',
      difficulty: 'medium',
      question: 'Trong mặt phẳng afin $\\mathbb{A}^2$, phép biến đổi afin $f$ có phương trình $[x\'] = B[x] + [b]$ ($\\det B \\neq 0$) biến tam giác $ABC$ thành tam giác $A\'B\'C\'$. Tỉ số diện tích $\\frac{S_{A\'B\'C\'}}{S_{ABC}}$ bằng:',
      options: [
        '$\\frac{1}{|\\det B|}$',
        '$(\\det B)^2$',
        '$|\\det B|$',
        '$|\\operatorname{tr} B|$'
      ],
      answerIndex: 2,
      explanation: 'Với $S_{ABC} = \\frac{1}{2}|\\det([\\overrightarrow{AB}], [\\overrightarrow{AC}])|$ và $[\\overrightarrow{A\'B\'}] = B[\\overrightarrow{AB}]$, $[\\overrightarrow{A\'C\'}] = B[\\overrightarrow{AC}]$, ta có $\\det([\\overrightarrow{A\'B\'}], [\\overrightarrow{A\'C\'}]) = (\\det B)\\det([\\overrightarrow{AB}], [\\overrightarrow{AC}])$, nên $\\frac{S_{A\'B\'C\'}}{S_{ABC}} = |\\det B|$. Các phép biến đổi với $|\\det B| = 1$ bảo toàn diện tích.'
    },
    {
      id: 'q140',
      chapter: 1,
      section: '1.7',
      difficulty: 'medium',
      question: 'Cho tam giác $ABC$ trong $\\mathbb{A}^2$. Điểm $P \\in BC$ thỏa $(PBC) = -2$, điểm $Q \\in CA$ thỏa $(QCA) = -\\frac{1}{3}$ và điểm $R \\in AB$ sao cho $P, Q, R$ thẳng hàng. Giá trị của $(RAB)$ và vị trí của $R$ đối với đoạn $AB$ là:',
      options: [
        '$(RAB) = \\frac{3}{2}$, $R$ nằm ngoài đoạn $AB$ về phía $B$.',
        '$(RAB) = -\\frac{3}{2}$, $R$ nằm trong đoạn $AB$.',
        '$(RAB) = \\frac{2}{3}$, $R$ nằm ngoài đoạn $AB$ về phía $A$.',
        '$(RAB) = \\frac{3}{2}$, $R$ nằm ngoài đoạn $AB$ về phía $A$.'
      ],
      answerIndex: 0,
      explanation: 'Theo định lí Ménélaus: $(PBC)\\cdot(QCA)\\cdot(RAB) = 1 \\implies (-2)\\left(-\\frac{1}{3}\\right)(RAB) = 1 \\implies (RAB) = \\frac{3}{2}$. Do $\\overrightarrow{RA} = \\frac{3}{2}\\overrightarrow{RB}$ (hai vectơ cùng hướng và độ dài $RA > RB$), nên $R$ nằm ngoài đoạn $AB$ về phía $B$.'
    },
    {
      id: 'q141',
      chapter: 1,
      section: '1.7',
      difficulty: 'hard',
      question: 'Trong mặt phẳng afin $\\mathbb{A}^2$ (xét như $\\mathbb{E}^2$ để đo tỉ số diện tích), cho điểm $O$ nằm trong tam giác $ABC$. Các đường thẳng $AO, BO, CO$ lần lượt cắt $BC, CA, AB$ tại $A\', B\', C\'$. Biết $\\frac{S_{OBC}}{S_{OCA}} = \\frac{3}{2}$ và $\\frac{S_{OCA}}{S_{OAB}} = \\frac{4}{3}$. Tỉ số đơn $(C\'AB)$ bằng:',
      options: [
        '$-\\frac{3}{2}$',
        '$-\\frac{3}{4}$',
        '$-2$',
        '$-\\frac{2}{3}$'
      ],
      answerIndex: 3,
      explanation: 'Từ $\\frac{S_{OBC}}{S_{OCA}} = \\frac{3}{2} = \\frac{6}{4}$ và $\\frac{S_{OCA}}{S_{OAB}} = \\frac{4}{3}$, ta có $S_{OBC} : S_{OCA} : S_{OAB} = 6 : 4 : 3$. Điểm $C\'$ chia đoạn $AB$ theo tỉ số $\\frac{C\'A}{C\'B} = \\frac{S_{OCA}}{S_{OBC}} = \\frac{4}{6} = \\frac{2}{3}$ (hai tam giác $OCA$ và $OBC$ chung đáy $OC$). Vì $C\'$ nằm trong đoạn $AB$ nên $(C\'AB) = -\\frac{2}{3}$. (Kiểm tra bằng Céva: $(A\'BC) = -\\frac{3}{4}$, $(B\'CA) = -2$, $(C\'AB) = -\\frac{2}{3}$, tích bằng $-1$.)'
    },
    {
      id: 'q142',
      chapter: 1,
      section: '1.7',
      difficulty: 'hard',
      question: 'Cho tam giác $ABC$ và ba điểm $A\' \\in BC$, $B\' \\in CA$, $C\' \\in AB$ (khác các đỉnh). Biết $B\'$ là trung điểm của $CA$ (tức $(B\'CA) = -1$) và $(A\'BC) = \\frac{1}{2}$. Để ba đường thẳng $AA\', BB\', CC\'$ đôi một song song thì tỉ số đơn $(C\'AB)$ bằng:',
      options: [
        '$-2$',
        '$2$',
        '$-\\frac{1}{2}$',
        '$\\frac{1}{2}$'
      ],
      answerIndex: 1,
      explanation: 'Theo định lí Céva đầy đủ (cho cả hai trường hợp đồng quy hoặc đôi một song song): $(A\'BC)\\cdot(B\'CA)\\cdot(C\'AB) = -1$. Thay số: $\\frac{1}{2}\\cdot(-1)\\cdot(C\'AB) = -1 \\implies (C\'AB) = 2$. (Kiểm tra trong mục tiêu $\\{A; B, C\\}$: $B\'(0, \\frac{1}{2})$, $A\'(2, -1)$, $C\'(2, 0)$ cho ba đường thẳng song song $x_1 + 2x_2 = 0$, $x_1 + 2x_2 = 1$, $x_1 + 2x_2 = 2$.)'
    },

    // =========================================================
    // §1.8: SIÊU MẶT BẬC HAI TRONG A^n, TÂM, TIỆM CẬN, PHÂN LOẠI (6 câu)
    // =========================================================
    {
      id: 'q143',
      chapter: 1,
      section: '1.8',
      difficulty: 'easy',
      question: 'Theo định lí phân loại afin các siêu mặt bậc hai trong giáo trình Nguyễn Mộng Hy, số loại đường bậc hai trong $\\mathbb{A}^2$ và số loại mặt bậc hai trong $\\mathbb{A}^3$ lần lượt là:',
      options: [
        '$9$ loại đường bậc hai và $17$ loại mặt bậc hai.',
        '$6$ loại đường bậc hai và $12$ loại mặt bậc hai.',
        '$8$ loại đường bậc hai và $16$ loại mặt bậc hai.',
        '$9$ loại đường bậc hai và $15$ loại mặt bậc hai.'
      ],
      answerIndex: 0,
      explanation: 'Từ 3 dạng chuẩn tắc afin (Dạng I vế phải $= 1$, Dạng II vế phải $= 0$, Dạng III vế phải $= 2x_{r+1}$), ta phân loại được đúng $9$ loại đường bậc hai trong $\\mathbb{A}^2$ ($n = 2$) và đúng $17$ loại mặt bậc hai trong $\\mathbb{A}^3$ ($n = 3$).'
    },
    {
      id: 'q144',
      chapter: 1,
      section: '1.8',
      difficulty: 'easy',
      question: 'Vectơ $\\vec{c} \\neq \\vec{0}$ là phương tiệm cận của siêu mặt bậc hai $(S): [x]^*A[x] + 2[a]^*[x] + a_0 = 0$ khi $[c]^*A[c] = 0$. Các phương tiệm cận của đường bậc hai $(S): x_1^2 - 4x_2^2 + 2x_1 - 5 = 0$ cùng phương với cặp vectơ nào?',
      options: [
        '$(1, 2)$ và $(-1, 2)$',
        '$(1, 4)$ và $(-1, 4)$',
        '$(4, 1)$ và $(-4, 1)$',
        '$(2, 1)$ và $(-2, 1)$'
      ],
      answerIndex: 3,
      explanation: 'Ma trận phần bậc hai là $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -4 \\end{pmatrix}$. Phương trình phương tiệm cận: $[c]^*A[c] = c_1^2 - 4c_2^2 = 0 \\iff (c_1 - 2c_2)(c_1 + 2c_2) = 0 \\iff c_1 = \\pm 2c_2$. Vậy hai phương tiệm cận được sinh bởi $(2, 1)$ và $(-2, 1)$.'
    },
    {
      id: 'q145',
      chapter: 1,
      section: '1.8',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^3$, xét mặt bậc hai $(S): x_1^2 + x_2^2 - x_3^2 - 2x_1 + 4x_2 + 6x_3 - 6 = 0$. Tọa độ tâm đối xứng $I$ và tên loại afin của $(S)$ là:',
      options: [
        '$I(1, -2, 3)$, mặt hypeboloit hai tầng.',
        '$I(-1, 2, -3)$, mặt hypeboloit một tầng.',
        '$I(1, -2, 3)$, mặt hypeboloit một tầng (mặt kẻ).',
        '$I(1, -2, 3)$, mặt nón bậc hai.'
      ],
      answerIndex: 2,
      explanation: 'Nhóm bình phương: $(x_1 - 1)^2 + (x_2 + 2)^2 - (x_3 - 3)^2 = 1 + 4 - 9 + 6 = 2$. Hệ tìm tâm $A[x] + [a] = 0$ cho nghiệm duy nhất $I(1, -2, 3)$. Vì $f(I) = -2 \\neq 0$ nên $I \\notin (S)$ (không có điểm kì dị). Đổi biến $X_1 = \\frac{x_1 - 1}{\\sqrt{2}}, X_2 = \\frac{x_2 + 2}{\\sqrt{2}}, X_3 = \\frac{x_3 - 3}{\\sqrt{2}}$ được $X_1^2 + X_2^2 - X_3^2 = 1$: mặt hypeboloit một tầng (mặt kẻ).'
    },
    {
      id: 'q146',
      chapter: 1,
      section: '1.8',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{A}^2$, đường bậc hai $(S): x_1^2 - 2x_1x_2 + x_2^2 - 4x_1 + 4x_2 + 3 = 0$ (có $\\operatorname{rank} A = 1$ và $\\operatorname{rank} \\bar{A} = 2$) thuộc loại nào sau đây?',
      options: [
        'Cặp đường thẳng trùng nhau.',
        'Cặp đường thẳng song song phân biệt.',
        'Đường parabol.',
        'Cặp đường thẳng cắt nhau.'
      ],
      answerIndex: 1,
      explanation: 'Đặt $u = x_1 - x_2$, phương trình trở thành $u^2 - 4u + 3 = 0 \\iff (u - 1)(u - 3) = 0 \\iff (x_1 - x_2 - 1)(x_1 - x_2 - 3) = 0$. Đây là cặp đường thẳng song song phân biệt (dạng chuẩn tắc $X_1^2 = 1$ với $\\operatorname{rank} A = 1, \\operatorname{rank} \\bar{A} = 2$).'
    },
    {
      id: 'q147',
      chapter: 1,
      section: '1.8',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^3$, xét mặt bậc hai $(S): x_1^2 + x_2^2 + 2x_3^2 + 2x_1x_3 - 2x_1 + 2x_2 - 4x_3 + m = 0$. Giá trị của $m$ để $(S)$ có điểm kì dị (trở thành mặt nón ảo) và tọa độ điểm kì dị đó là:',
      options: [
        '$m = 1$, điểm kì dị $I(0, -1, 1)$.',
        '$m = 3$, điểm kì dị $I(0, -1, 1)$.',
        '$m = 3$, điểm kì dị $I(1, -1, 0)$.',
        '$m = -3$, điểm kì dị $I(0, 1, -1)$.'
      ],
      answerIndex: 1,
      explanation: 'Hệ tìm tâm $A[x] + [a] = 0$ là $\\begin{cases} x_1 + x_3 - 1 = 0 \\\\ x_2 + 1 = 0 \\\\ x_1 + 2x_3 - 2 = 0 \\end{cases}$, có nghiệm duy nhất $I(0, -1, 1)$. Biến đổi thành tổng bình phương: $f = (x_1 + x_3 - 1)^2 + (x_2 + 1)^2 + (x_3 - 1)^2 + (m - 3) = 0$. Điểm $I$ là điểm kì dị khi và chỉ khi $f(I) = m - 3 = 0 \\iff m = 3$; khi đó phương trình là $X_1^2 + X_2^2 + X_3^2 = 0$ (mặt nón ảo).'
    },
    {
      id: 'q148',
      chapter: 1,
      section: '1.8',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{A}^3$, xét mặt bậc hai $(S): x_1^2 + 2x_1x_2 - 2x_2x_3 - x_3^2 - 2x_1 = 0$, có ma trận $A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 0 & -1 \\\\ 0 & -1 & -1 \\end{pmatrix}$ và ma trận mở rộng $\\bar{A} = \\begin{pmatrix} 1 & 1 & 0 & -1 \\\\ 1 & 0 & -1 & 0 \\\\ 0 & -1 & -1 & 0 \\\\ -1 & 0 & 0 & 0 \\end{pmatrix}$. Bằng cách tính $\\operatorname{rank} A$, $\\operatorname{rank} \\bar{A}$ và dấu $\\det \\bar{A}$, hãy phân loại $(S)$:',
      options: [
        'Mặt trụ hypebolic ($\\operatorname{rank} A = 2, \\operatorname{rank} \\bar{A} = 3$).',
        'Mặt paraboloit eliptic ($\\operatorname{rank} A = 2, \\operatorname{rank} \\bar{A} = 4, \\det \\bar{A} < 0$).',
        'Mặt paraboloit hypebolic / yên ngựa ($\\operatorname{rank} A = 2, \\operatorname{rank} \\bar{A} = 4, \\det \\bar{A} > 0$).',
        'Mặt hypeboloit một tầng ($\\operatorname{rank} A = 3, \\operatorname{rank} \\bar{A} = 4, \\det \\bar{A} > 0$).'
      ],
      answerIndex: 2,
      explanation: 'Ta có $\\det A = 1(0 - 1) - 1(-1 - 0) = 0$ và định thức con góc trên $2\\times 2$ bằng $-1 \\neq 0$, nên $\\operatorname{rank} A = 2$. Khai triển $\\det \\bar{A}$ theo hàng 4: $\\det \\bar{A} = (-1)^{4+1}(-1)\\det\\begin{pmatrix} 1 & 0 & -1 \\\\ 0 & -1 & 0 \\\\ -1 & -1 & 0 \\end{pmatrix} = (-1)\\det\\begin{pmatrix} 0 & -1 \\\\ -1 & -1 \\end{pmatrix} = +1 > 0$, nên $\\operatorname{rank} \\bar{A} = 4$. (Đặt $u = x_1 + x_2, v = x_2 + x_3, w = x_1$ độc lập ta có $u^2 - v^2 = 2w$.) Vậy $(S)$ là mặt paraboloit hypebolic (mặt yên ngựa).'
    }
  ];

  window.AfinApp.QUIZ_BANK = (window.AfinApp.QUIZ_BANK || []).concat(more);
})();
