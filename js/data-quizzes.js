/* =========================================================
   Ngân hàng câu hỏi trắc nghiệm (>= 50 câu) & Flashcards (>= 32 thẻ)
   Học phần: Hình học Afin và Ơclit (Chương I & Chương II)
   Theo giáo trình Hình học Cao cấp - Nguyễn Mộng Hy
   ========================================================= */

window.AfinApp = window.AfinApp || {};

window.AfinApp.QUIZ_BANK = [
  // =========================================================
  // CHƯƠNG I: KHÔNG GIAN AFIN VÀ HÌNH HỌC AFIN (28 câu)
  // =========================================================
  {
    id: 'q1',
    chapter: 1,
    section: '1.1',
    difficulty: 'easy',
    question: 'Bộ ba $(A, f, V)$ (với $A \\neq \\emptyset$, $V$ là không gian vectơ trên trường $K$, $f: A \\times A \\to V$ kí hiệu $f(M,N) = \\overrightarrow{MN}$) là một không gian afin khi thỏa mãn hai tiên đề nào sau đây?',
    options: [
      'Với mọi $M \\in A, \\vec{u} \\in V$ có duy nhất $N \\in A$ sao cho $\\overrightarrow{MN} = \\vec{u}$; và $\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$ với mọi $M, N, P \\in A$.',
      'Với mọi $M, N \\in A$ có $\\overrightarrow{MN} = \\overrightarrow{NM}$; và $V$ là không gian vectơ hữu hạn chiều.',
      'Ánh xạ $f$ là song ánh từ $A \\times A$ lên $V$; và $\\overrightarrow{MM} = \\vec{0}$ với mọi $M \\in A$.',
      'Tồn tại điểm gốc $O \\in A$ sao cho $\\overrightarrow{OM} + \\overrightarrow{ON} = \\overrightarrow{MN}$ với mọi $M, N \\in A$.'
    ],
    answerIndex: 0,
    explanation: 'Theo định nghĩa không gian afin (§1.1), hai tiên đề đặc trưng là: (i) Với mọi $M \\in A$ và $\\vec{u} \\in V$ tồn tại duy nhất $N \\in A$ sao cho $\\overrightarrow{MN} = \\vec{u}$; (ii) Hệ thức Chasles: $\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$ với mọi $M, N, P \\in A$.'
  },
  {
    id: 'q2',
    chapter: 1,
    section: '1.1',
    difficulty: 'easy',
    question: 'Trong không gian afin $A$, cho bốn điểm bất kì $A_1, B_1, C_1, D_1$. Đẳng thức vectơ $\\overrightarrow{A_1B_1} = \\overrightarrow{C_1D_1}$ tương đương với đẳng thức nào sau đây?',
    options: [
      '$\\overrightarrow{A_1D_1} = \\overrightarrow{C_1B_1}$',
      '$\\overrightarrow{A_1C_1} = \\overrightarrow{B_1D_1}$',
      '$\\overrightarrow{B_1A_1} = \\overrightarrow{C_1D_1}$',
      '$\\overrightarrow{A_1C_1} + \\overrightarrow{B_1D_1} = \\vec{0}$'
    ],
    answerIndex: 1,
    explanation: 'Ta có $\\overrightarrow{A_1B_1} = \\overrightarrow{C_1D_1} \\iff \\overrightarrow{A_1B_1} + \\overrightarrow{B_1C_1} = \\overrightarrow{B_1C_1} + \\overrightarrow{C_1D_1} \\iff \\overrightarrow{A_1C_1} = \\overrightarrow{B_1D_1}$ (tính chất quy tắc hình bình hành trong không gian afin).'
  },
  {
    id: 'q3',
    chapter: 1,
    section: '1.1',
    difficulty: 'easy',
    question: 'Trong không gian afin $n$ chiều $\\mathbb{A}^n$, số điểm tối đa trong một hệ điểm độc lập là bao nhiêu?',
    options: [
      '$n - 1$',
      '$n$',
      '$n + 1$',
      '$n + 2$'
    ],
    answerIndex: 2,
    explanation: 'Hệ $m+1$ điểm $A_0, A_1, \\dots, A_m$ độc lập khi và chỉ khi $m$ vectơ $\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}$ độc lập tuyến tính trong không gian vectơ nền $n$ chiều $\\mathbb{V}^n$. Vì vậy $m \\le n$, suy ra có tối đa $n + 1$ điểm độc lập.'
  },
  {
    id: 'q4',
    chapter: 1,
    section: '1.1',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{A}^3$ với mục tiêu afin cho trước, xét bốn điểm $A_0(1,1,1)$, $A_1(2,0,1)$, $A_2(1,2,0)$, $A_3(2,1,k)$. Giá trị nào của $k$ làm cho hệ bốn điểm này KHÔNG độc lập?',
    options: [
      '$k = 0$',
      '$k = 1$',
      '$k = -1$',
      '$k = 2$'
    ],
    answerIndex: 0,
    explanation: 'Ta có $\\overrightarrow{A_0A_1} = (1, -1, 0)$, $\\overrightarrow{A_0A_2} = (0, 1, -1)$, $\\overrightarrow{A_0A_3} = (1, 0, k-1)$. Định thức của ma trận tạo bởi 3 vectơ này là $\\Delta = 1(k-1) + 1(1) = k$. Hệ 4 điểm không độc lập khi và chỉ khi $\\Delta = 0 \\iff k = 0$ (khi đó $\\overrightarrow{A_0A_3} = \\overrightarrow{A_0A_1} + \\overrightarrow{A_0A_2}$).'
  },
  {
    id: 'q5',
    chapter: 1,
    section: '1.2',
    difficulty: 'easy',
    question: 'Đối với mục tiêu afin $\\{E_0; E_1, E_2, \\dots, E_n\\}$ trong $\\mathbb{A}^n$, điểm $E_k$ ($1 \\le k \\le n$) có tọa độ afin là:',
    options: [
      '$(1, 1, \\dots, 1)$',
      '$(0, \\dots, 0, 1, 0, \\dots, 0)$ với số $1$ ở vị trí thứ $k$',
      '$(0, \\dots, 0, -1, 0, \\dots, 0)$ với số $-1$ ở vị trí thứ $k$',
      '$(k, 0, \\dots, 0)$'
    ],
    answerIndex: 1,
    explanation: 'Vì $\\overrightarrow{E_0E_k} = 0\\overrightarrow{E_0E_1} + \\dots + 1\\overrightarrow{E_0E_k} + \\dots + 0\\overrightarrow{E_0E_n}$, nên tọa độ afin của đỉnh $E_k$ là $(0, \\dots, 0, 1, 0, \\dots, 0)$ (số $1$ tại thành phần thứ $k$, còn gốc $E_0$ có tọa độ $(0, \\dots, 0)$).'
  },
  {
    id: 'q6',
    chapter: 1,
    section: '1.2',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{A}^n$, cho hai mục tiêu afin $\\{E_0; E_i\\}$ và $\\{E\'_0; E\'_i\\}$. Gọi $C$ là ma trận chuyển từ cơ sở $\\{\\overrightarrow{E_0E_i}\\}$ sang cơ sở $\\{\\overrightarrow{E\'_0E\'_i}\\}$ (hàng $i$ của $C$ là tọa độ $\\overrightarrow{E\'_0E\'_i}$) và $[a_0]$ là cột tọa độ của $E\'_0$ đối với mục tiêu cũ. Công thức đổi mục tiêu liên hệ cột tọa độ cũ $[x]$ và cột tọa độ mới $[x\']$ là:',
    options: [
      '$[x] = C[x\'] + [a_0]$',
      '$[x] = C^*[x\'] + [a_0]$',
      '$[x\'] = C^*[x] + [a_0]$',
      '$[x] = (C^*)^{-1}[x\'] - [a_0]$'
    ],
    answerIndex: 1,
    explanation: 'Từ $\\overrightarrow{E_0X} = \\overrightarrow{E_0E\'_0} + \\overrightarrow{E\'_0X}$ và công thức đổi cơ sở $[\\bar{x}] = C^*[x\']$ (với $C^*$ là chuyển vị của $C$), ta thu được công thức đổi mục tiêu afin chuẩn trong giáo trình: $[x] = C^*[x\'] + [a_0]$.'
  },
  {
    id: 'q7',
    chapter: 1,
    section: '1.2',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{A}^2$, cho hình bình hành $ABCD$. Biết điểm $M$ có tọa độ $(4, -1)$ đối với mục tiêu afin $\\{A; B, D\\}$. Tọa độ của $M$ đối với mục tiêu afin $\\{C; B, D\\}$ là:',
    options: [
      '$(2, -3)$',
      '$(-2, 3)$',
      '$(3, -2)$',
      '$(-3, 2)$'
    ],
    answerIndex: 0,
    explanation: 'Trong mục tiêu $\\{A; B, D\\}$: $A(0,0), B(1,0), D(0,1), C(1,1)$, $M(4,-1)$. Với mục tiêu mới $\\{C; B, D\\}$, gốc là $C$ và hai vectơ cơ sở là $\\overrightarrow{CB} = (0, -1)$, $\\overrightarrow{CD} = (-1, 0)$. Ta có $\\overrightarrow{CM} = (4-1, -1-1) = (3, -2) = 2\\overrightarrow{CB} - 3\\overrightarrow{CD}$. Vậy tọa độ mới của $M$ là $(2, -3)$.'
  },
  {
    id: 'q8',
    chapter: 1,
    section: '1.2',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{A}^n$ với mục tiêu afin cho trước, cho $n+1$ điểm $B_i(b_{i1}, b_{i2}, \\dots, b_{in})$ với $i = 0, 1, \\dots, n$. Giả sử $\\Delta_n = \\det[(b_{ij} - b_{0j})]_{i,j=1}^n$ và $D$ là định thức cấp $n+1$ có hàng thứ $i$ là $(b_{i1}, \\dots, b_{in}, 1)$ ($i=0,\\dots,n$). Hệ thức nào sau đây đúng?',
    options: [
      '$D = \\Delta_n$',
      '$D = (-1)^n \\Delta_n$',
      '$D = (-1)^{n+1} \\Delta_n$',
      '$D = n \\Delta_n$'
    ],
    answerIndex: 1,
    explanation: 'Lấy hàng $i$ ($i=1,\\dots,n$) của $D$ trừ đi hàng đầu (ứng với $B_0$), cột cuối trở thành $(1, 0, \\dots, 0)^T$. Khai triển theo cột cuối ở hàng $1$, cột $n+1$ cho dấu $(-1)^{1+(n+1)} = (-1)^n$ nhân với $\\Delta_n$. Vậy $D = (-1)^n \\Delta_n$.'
  },
  {
    id: 'q9',
    chapter: 1,
    section: '1.3',
    difficulty: 'easy',
    question: 'Trong không gian afin $\\mathbb{A}^n$, phương trình tổng quát của một $m$-phẳng ($0 \\le m < n$) là một hệ phương trình tuyến tính gồm $n-m$ phương trình có hạng của ma trận hệ số bằng bao nhiêu?',
    options: [
      '$m$',
      '$n - m$',
      '$m + 1$',
      '$n$'
    ],
    answerIndex: 1,
    explanation: 'Mỗi $m$-phẳng trong $\\mathbb{A}^n$ tương ứng với giao của $n-m$ siêu phẳng độc lập, do đó phương trình tổng quát là một hệ phương trình tuyến tính có hạng bằng $n - m$.'
  },
  {
    id: 'q10',
    chapter: 1,
    section: '1.3',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{A}^n$, xét $p$-phẳng $\\alpha$ có phương $\\vec{\\alpha}$ và $q$-phẳng $\\beta$ có phương $\\vec{\\beta}$ ($p \\le q$). Nếu $\\alpha \\cap \\beta = \\emptyset$ và $\\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) = r$ với $0 < r < p$, thì vị trí tương đối của $\\alpha$ và $\\beta$ được gọi là:',
    options: [
      '$\\alpha$ song song với $\\beta$',
      '$\\alpha$ và $\\beta$ chéo nhau hoàn toàn',
      '$\\alpha$ và $\\beta$ chéo nhau không hoàn toàn (có $r$ phương chung, không có điểm chung)',
      '$\\alpha$ bị chứa trong $\\beta$'
    ],
    answerIndex: 2,
    explanation: 'Theo bảng phân loại vị trí tương đối các phẳng trong $\\mathbb{A}^n$ (§1.3.6): khi $\\alpha \\cap \\beta = \\emptyset$ và $0 < r < p \\le q$, hai phẳng có phương chung nhưng không song song và không cắt nhau, gọi là chéo nhau không hoàn toàn.'
  },
  {
    id: 'q11',
    chapter: 1,
    section: '1.3',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{A}^n$, cho hai phẳng $\\alpha$ và $\\beta$ KHÔNG cắt nhau ($\\alpha \\cap \\beta = \\emptyset$). Công thức đúng cho số chiều của phẳng tổng $\\alpha + \\beta$ là:',
    options: [
      '$\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta})$',
      '$\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$',
      '$\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta + 1$',
      '$\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) - 1$'
    ],
    answerIndex: 1,
    explanation: 'Khi $\\alpha \\cap \\beta = \\emptyset$, lấy $A \\in \\alpha, B \\in \\beta$ thì $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$. Phương của $\\alpha + \\beta$ là $(\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\text{span}(\\overrightarrow{AB})$, nên $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$.'
  },
  {
    id: 'q12',
    chapter: 1,
    section: '1.3',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{A}^4$, xét hai 2-phẳng $\\alpha: \\begin{cases} x_1+x_2-x_3 = 1 \\\\ x_2+x_3+x_4 = 0 \\end{cases}$ và $\\beta: \\begin{cases} x_1+x_2-x_3 = 3 \\\\ x_1-x_2+x_4 = 2 \\end{cases}$. Số chiều của phẳng tổng $\\dim(\\alpha + \\beta)$ và vị trí tương đối của $\\alpha, \\beta$ là:',
    options: [
      '$\\dim(\\alpha+\\beta)=3$, $\\alpha \\parallel \\beta$',
      '$\\dim(\\alpha+\\beta)=4$, $\\alpha$ và $\\beta$ chéo nhau hoàn toàn',
      '$\\dim(\\alpha+\\beta)=4$, $\\alpha$ và $\\beta$ chéo nhau không hoàn toàn ($\\dim(\\vec{\\alpha}\\cap\\vec{\\beta})=1$)',
      '$\\dim(\\alpha+\\beta)=3$, $\\alpha$ và $\\beta$ cắt nhau theo một đường thẳng'
    ],
    answerIndex: 2,
    explanation: 'Vì $x_1+x_2-x_3 = 1$ và $x_1+x_2-x_3 = 3$ mâu thuẫn nên $\\alpha \\cap \\beta = \\emptyset$. Giải hệ phương thuần nhất cho $\\vec{\\alpha} \\cap \\vec{\\beta}$: từ $x_3 = x_1+x_2$, $x_4 = -x_1-2x_2 = -x_1+x_2 \\implies x_2 = 0$, nên $\\vec{\\alpha}\\cap\\vec{\\beta} = \\text{span}\\{(1,0,1,-1)\\}$ có chiều $r=1$. Do $0 < 1 < 2$, $\\alpha$ và $\\beta$ chéo nhau không hoàn toàn và $\\dim(\\alpha+\\beta) = 2+2-1+1 = 4$.'
  },
  {
    id: 'q13',
    chapter: 1,
    section: '1.4',
    difficulty: 'easy',
    question: 'Cho hệ $k$ điểm $P_1, P_2, \\dots, P_k$ trong không gian afin $A$ và $k$ số thực $\\lambda_1, \\lambda_2, \\dots, \\lambda_k$. Điều kiện để tồn tại duy nhất điểm $G \\in A$ thỏa mãn $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$ là:',
    options: [
      '$\\lambda_i > 0$ với mọi $i = 1, \\dots, k$',
      '$\\sum_{i=1}^k \\lambda_i = 1$',
      '$\\sum_{i=1}^k \\lambda_i \\neq 0$',
      '$\\sum_{i=1}^k \\lambda_i = 0$'
    ],
    answerIndex: 2,
    explanation: 'Với $O$ tùy ý, $\\sum \\lambda_i \\overrightarrow{GP_i} = \\vec{0} \\iff \\left(\\sum \\lambda_i\\right)\\overrightarrow{OG} = \\sum \\lambda_i \\overrightarrow{OP_i}$. Điểm $G$ tồn tại và duy nhất khi và chỉ khi $\\sum_{i=1}^k \\lambda_i \\neq 0$.'
  },
  {
    id: 'q14',
    chapter: 1,
    section: '1.4',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{A}^3$, cho ba điểm $A(1, -2, 3)$, $B(4, 1, -1)$, $C(0, 2, 5)$. Tọa độ tâm tỉ cự $G$ của hệ điểm $(A, B, C)$ gắn với bộ hệ số $(2, -1, 3)$ là:',
    options: [
      '$\\left(-\\frac{1}{2}, \\frac{1}{4}, \\frac{11}{2}\\right)$',
      '$\\left(\\frac{1}{2}, -\\frac{1}{4}, \\frac{11}{2}\\right)$',
      '$\\left(-\\frac{1}{2}, \\frac{1}{4}, \\frac{5}{2}\\right)$',
      '$(-2, 1, 22)$'
    ],
    answerIndex: 0,
    explanation: 'Tổng hệ số $\\lambda = 2 + (-1) + 3 = 4$. Tọa độ của $G$ là $x_1 = \\frac{2(1)-1(4)+3(0)}{4} = -\\frac{1}{2}$, $x_2 = \\frac{2(-2)-1(1)+3(2)}{4} = \\frac{1}{4}$, $x_3 = \\frac{2(3)-1(-1)+3(5)}{4} = \\frac{22}{4} = \\frac{11}{2}$.'
  },
  {
    id: 'q15',
    chapter: 1,
    section: '1.4',
    difficulty: 'medium',
    question: 'Tập hợp tất cả các tâm tỉ cự của hệ $m+1$ điểm độc lập $P_0, P_1, \\dots, P_m$ trong $\\mathbb{A}^n$ khi các hệ số $(\\lambda_0, \\dots, \\lambda_m)$ thay đổi tùy ý (sao cho $\\sum \\lambda_i \\neq 0$) là:',
    options: [
      'Đơn hình $m$-chiều $S(P_0, P_1, \\dots, P_m)$',
      'Hình hộp $m$-chiều $H(P_0, P_1, \\dots, P_m)$',
      '$m$-phẳng duy nhất đi qua $P_0, P_1, \\dots, P_m$',
      'Toàn bộ không gian $\\mathbb{A}^n$'
    ],
    answerIndex: 2,
    explanation: 'Khi không ràng buộc dấu của $\\lambda_i$, điều kiện $\\overrightarrow{P_0G} = \\sum_{i=1}^m \\mu_i \\overrightarrow{P_0P_i}$ với $\\mu_i \\in \\mathbb{R}$ bất kì cho ta toàn bộ $m$-phẳng đi qua $P_0, \\dots, P_m$ (chỉ khi ràng buộc $\\lambda_i \\ge 0$ mới được $m$-đơn hình).'
  },
  {
    id: 'q16',
    chapter: 1,
    section: '1.4',
    difficulty: 'hard',
    question: 'Cho $G$ là tâm tỉ cự của hệ điểm $(M_1, M_2, M_3, M_4)$ gắn với hệ số $(2, 3, -1, 4)$, và $H$ là tâm tỉ cự của hệ $(M_1, M_2, M_3)$ gắn với hệ số $(2, 3, -1)$. Theo tính chất kết hợp tâm tỉ cự, $G$ trùng với tâm tỉ cự của cặp điểm $(H, M_4)$ ứng với cặp hệ số nào?',
    options: [
      '$(4, 4)$ (tức $G$ là trung điểm của đoạn $HM_4$)',
      '$(6, 4)$',
      '$(1, 4)$',
      '$(3, 4)$'
    ],
    answerIndex: 0,
    explanation: 'Tổng hệ số của hệ con $(M_1, M_2, M_3)$ là $2 + 3 + (-1) = 4 \\neq 0$, suy ra $2\\overrightarrow{GM_1} + 3\\overrightarrow{GM_2} - \\overrightarrow{GM_3} = 4\\overrightarrow{GH}$. Do đó $4\\overrightarrow{GH} + 4\\overrightarrow{GM_4} = \\vec{0}$, nghĩa là $G$ là tâm tỉ cự của $(H, M_4)$ với hệ số $(4, 4)$ (trung điểm $HM_4$).'
  },
  {
    id: 'q17',
    chapter: 1,
    section: '1.5',
    difficulty: 'easy',
    question: 'Trong không gian afin thực $A$, cho hai điểm phân biệt $P, Q$ và điểm $M$ thuộc đường thẳng $PQ$ ($M \\neq Q$). Tỉ số đơn $(MPQ)$ bằng $k$ được định nghĩa bởi hệ thức nào?',
    options: [
      '$\\overrightarrow{PM} = k\\overrightarrow{MQ}$',
      '$\\overrightarrow{MP} = k\\overrightarrow{MQ}$',
      '$\\overrightarrow{PQ} = k\\overrightarrow{PM}$',
      '$\\overrightarrow{QM} = k\\overrightarrow{QP}$'
    ],
    answerIndex: 1,
    explanation: 'Theo giáo trình (§1.5.2): $(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$ ($k \\in \\mathbb{R} \\setminus \\{1\\}$). Khi $M$ là trung điểm của $PQ$ thì $\\overrightarrow{MP} = -\\overrightarrow{MQ}$, tức $(MPQ) = -1$.'
  },
  {
    id: 'q18',
    chapter: 1,
    section: '1.5',
    difficulty: 'medium',
    question: 'Cho ba điểm phân biệt thẳng hàng $A, B, C$ trong không gian afin thực thỏa mãn tỉ số đơn $(ABC) = 3$. Giá trị của $(BAC)$ và $(CBA)$ lần lượt là:',
    options: [
      '$\\frac{3}{2}$ và $-2$',
      '$\\frac{1}{3}$ và $-3$',
      '$-\\frac{3}{2}$ và $2$',
      '$\\frac{2}{3}$ và $-2$'
    ],
    answerIndex: 0,
    explanation: 'Áp dụng công thức hoán vị tỉ số đơn: $(BAC) = \\frac{(ABC)}{(ABC)-1} = \\frac{3}{3-1} = \\frac{3}{2}$; và $(CBA) = 1 - (ABC) = 1 - 3 = -2$. Có thể kiểm tra bằng tọa độ $A=0, C=1, B=3$: $\\overrightarrow{BA} = \\frac{3}{2}\\overrightarrow{BC}$ và $\\overrightarrow{CB} = -2\\overrightarrow{CA}$.'
  },
  {
    id: 'q19',
    chapter: 1,
    section: '1.5',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{A}^n$, xét một $m$-đơn hình $S(P_0, \\dots, P_m)$ và một $m$-hình hộp $H(P_0, \\dots, P_m)$ xác định từ cùng $m+1$ điểm độc lập ($m \\ge 1$). Số đỉnh của $m$-đơn hình và $m$-hình hộp lần lượt là:',
    options: [
      '$m$ và $2m$',
      '$m+1$ và $2m$',
      '$m+1$ và $2^m$',
      '$2m$ và $2^m$'
    ],
    answerIndex: 2,
    explanation: 'Đơn hình $m$ chiều có $m+1$ đỉnh ($P_0, \\dots, P_m$). Hình hộp $m$ chiều gồm các điểm $\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{P_0P_i}$ với $0 \\le \\lambda_i \\le 1$; mỗi đỉnh ứng với một bộ $\\lambda_i \\in \\{0, 1\\}$, nên có đúng $2^m$ đỉnh.'
  },
  {
    id: 'q20',
    chapter: 1,
    section: '1.5',
    difficulty: 'hard',
    question: 'Trong mặt phẳng afin $\\mathbb{A}^2$, cho tam giác $ABC$ và các điểm $A\' \\in BC, B\' \\in CA, C\' \\in AB$ (khác các đỉnh) sao cho $(A\'BC) = 2$ và $(B\'CA) = -\\frac{1}{3}$. Để ba đường thẳng $AA\', BB\', CC\'$ đồng quy thì tỉ số đơn $(C\'AB)$ bằng bao nhiêu?',
    options: [
      '$\\frac{3}{2}$',
      '$-\\frac{3}{2}$',
      '$\\frac{2}{3}$',
      '$-\\frac{2}{3}$'
    ],
    answerIndex: 0,
    explanation: 'Theo định lý Céva trong mặt phẳng afin, điều kiện để $AA\', BB\', CC\'$ đồng quy là $(A\'BC)\\cdot(B\'CA)\\cdot(C\'AB) = -1$. Thay số: $2 \\cdot \\left(-\\frac{1}{3}\\right) \\cdot (C\'AB) = -1 \\implies (C\'AB) = \\frac{3}{2}$.'
  },
  {
    id: 'q21',
    chapter: 1,
    section: '1.6',
    difficulty: 'easy',
    question: 'Cho $n+1$ điểm độc lập $M_0, M_1, \\dots, M_n$ trong $\\mathbb{A}^n$ và $n+1$ điểm tùy ý $M\'_0, M\'_1, \\dots, M\'_n$ trong không gian afin $A\'$. Khẳng định nào sau đây đúng?',
    options: [
      'Chỉ tồn tại ánh xạ afin $f: \\mathbb{A}^n \\to A\'$ với $f(M_i)=M\'_i$ khi $M\'_0, \\dots, M\'_n$ cũng độc lập.',
      'Luôn có một và chỉ một ánh xạ afin $f: \\mathbb{A}^n \\to A\'$ sao cho $f(M_i) = M\'_i$ với $i = 0, 1, \\dots, n$.',
      'Có vô số ánh xạ afin thỏa mãn $f(M_i) = M\'_i$ nếu $A\'$ có số chiều lớn hơn $n$.',
      'Ánh xạ afin $f$ luôn là một đẳng cấu afin.'
    ],
    answerIndex: 1,
    explanation: 'Hệ $\\{\\overrightarrow{M_0M_i}\\}_{i=1}^n$ là cơ sở của $\\mathbb{V}^n$, nên có duy nhất ánh xạ tuyến tính $\\varphi: \\mathbb{V}^n \\to \\vec{A\'}$ biến $\\overrightarrow{M_0M_i}$ thành $\\overrightarrow{M\'_0M\'_i}$, và từ đó xác định duy nhất ánh xạ afin $f$ với $f(M_0) = M\'_0$. Nếu $M\'_0,\\dots,M\'_n$ không độc lập thì $f$ không phải song ánh nhưng vẫn tồn tại duy nhất.'
  },
  {
    id: 'q22',
    chapter: 1,
    section: '1.6',
    difficulty: 'medium',
    question: 'Phép biến đổi afin $f: \\mathbb{A}^n \\to \\mathbb{A}^n$ đối với mục tiêu cho trước có phương trình $[x\'] = B[x] + [b]$ ($\\det B \\neq 0$). Phép $f$ là một phép tịnh tiến khi và chỉ khi:',
    options: [
      '$[b] = [0]$',
      '$B = I_n$ (ma trận đơn vị cấp $n$)',
      '$B = -I_n$',
      '$\\det B = 1$'
    ],
    answerIndex: 1,
    explanation: 'Phép biến đổi afin $f$ là phép tịnh tiến khi và chỉ khi phép biến đổi tuyến tính liên kết $\\varphi$ là phép đồng nhất $\\mathrm{Id}_V$, tức là ma trận $B = I_n$. Khi đó $\\overrightarrow{MM\'} = \\vec{v}$ không đổi với tọa độ $[b]$.'
  },
  {
    id: 'q23',
    chapter: 1,
    section: '1.6',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{A}^2$ với mục tiêu đã chọn, cho phép biến đổi afin $f$ có phương trình $\\begin{cases} x\'_1 = 3x_1 + 2x_2 - 2 \\\\ x\'_2 = 2x_1 + 2x_2 - 1 \\end{cases}$. Điểm kép (điểm bất động) của $f$ là:',
    options: [
      '$I(0, 1)$',
      '$I(1, 0)$',
      '$I(-1, 2)$',
      'Phép biến đổi $f$ không có điểm kép'
    ],
    answerIndex: 0,
    explanation: 'Điểm kép thỏa $x\'_1 = x_1, x\'_2 = x_2$, tức hệ $\\begin{cases} 2x_1 + 2x_2 = 2 \\\\ 2x_1 + x_2 = 1 \\end{cases}$. Trừ hai phương trình được $x_2 = 1$, suy ra $x_1 = 0$. Vậy $f$ có điểm kép duy nhất $I(0, 1)$.'
  },
  {
    id: 'q24',
    chapter: 1,
    section: '1.6',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{A}^n$, phép biến đổi afin $f$ có phương trình $[x\'] = B[x] + [b]$ đối với mục tiêu $\\{E_0; E_i\\}$. Nếu chuyển sang mục tiêu $\\{E\'_0; E\'_i\\}$ với $C$ là ma trận chuyển cơ sở từ $\\{\\overrightarrow{E_0E_i}\\}$ sang $\\{\\overrightarrow{E\'_0E\'_i}\\}$, thì ma trận $B\'$ của $f$ trong mục tiêu mới là:',
    options: [
      '$B\' = C B C^{-1}$',
      '$B\' = (C^*)^{-1} B C^*$',
      '$B\' = C^* B C$',
      '$B\' = B^*$'
    ],
    answerIndex: 1,
    explanation: 'Vì $[x] = C^*[x\'] + [a_0]$ nên ma trận chuyển cơ sở theo quy ước cột là $C^*$. Theo công thức đổi ma trận của ánh xạ tuyến tính liên kết $\\varphi$, ta có $B\' = (C^*)^{-1} B C^*$.'
  },
  {
    id: 'q25',
    chapter: 1,
    section: '1.7',
    difficulty: 'easy',
    question: 'Trong mặt phẳng Ơclit (xem như mặt phẳng afin), tính chất nào sau đây KHÔNG thuộc hình học afin?',
    options: [
      'Ba đường trung tuyến của một tam giác đồng quy.',
      'Hai đường chéo của hình bình hành cắt nhau tại trung điểm của mỗi đường.',
      'Ba đường phân giác trong của một tam giác đồng quy.',
      'Tỉ số đơn của ba điểm thẳng hàng được bảo toàn.'
    ],
    answerIndex: 2,
    explanation: 'Đường phân giác liên quan đến độ lớn góc (khái niệm Ơclit/đồng dạng), không bất biến qua phép biến đổi afin. Ngược lại, trung điểm, trung tuyến, hình bình hành, tỉ số đơn và sự đồng quy đều là bất biến afin.'
  },
  {
    id: 'q26',
    chapter: 1,
    section: '1.7',
    difficulty: 'medium',
    question: 'Khẳng định nào sau đây ĐÚNG về quan hệ tương đương afin trong $\\mathbb{A}^2$ và $\\mathbb{A}^3$?',
    options: [
      'Mọi hình thang bất kì đều tương đương afin với một hình bình hành.',
      'Hai hình bình hành bất kì trong $\\mathbb{A}^2$ luôn tương đương afin với nhau.',
      'Hai hình tam giác chỉ tương đương afin khi chúng đồng dạng với nhau.',
      'Một đường tròn không tương đương afin với đường elip.'
    ],
    answerIndex: 1,
    explanation: 'Cho hai hình bình hành $ABCD$ và $A\'B\'C\'D\'$, ta có hai bộ 3 điểm độc lập $\\{A, B, D\\}$ và $\\{A\', B\', D\'\\}$. Tồn tại duy nhất phép afin $f$ biến $A\\to A\', B\\to B\', D\\to D\'$, khi đó do bảo toàn quan hệ song song (hoặc $\\overrightarrow{AC}=\\overrightarrow{AB}+\\overrightarrow{AD}$), $f(C)=C\'$. Vậy mọi hình bình hành đều tương đương afin với nhau.'
  },
  {
    id: 'q27',
    chapter: 1,
    section: '1.8',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{A}^n$, siêu mặt bậc hai $(S)$ có phương trình $[x]^* A [x] + 2[a]^*[x] + a_0 = 0$ ($A = A^*$). Điều kiện cần và đủ để $(S)$ có tâm duy nhất là:',
    options: [
      '$a_0 \\neq 0$',
      '$\\det A \\neq 0$',
      '$\\det A = 0$ và $[a] = [0]$',
      'Hạng của $A$ lớn hơn hoặc bằng $1$'
    ],
    answerIndex: 1,
    explanation: 'Tọa độ tâm của $(S)$ là nghiệm của hệ phương trình tuyến tính $A[x] + [a] = 0$. Hệ này có nghiệm duy nhất khi và chỉ khi $\\det A \\neq 0$.'
  },
  {
    id: 'q28',
    chapter: 1,
    section: '1.8',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{A}^2$, cho đường bậc hai $(S): x_1^2 + 4x_1x_2 + x_2^2 - 2x_1 + 4x_2 - 5 = 0$. Đường kính của $(S)$ liên hợp với phương $\\vec{c} = (1, 2)$ có phương trình là:',
    options: [
      '$5x_1 + 4x_2 + 3 = 0$',
      '$5x_1 + 4x_2 - 3 = 0$',
      '$x_1 + 2x_2 + 1 = 0$',
      '$3x_1 + 6x_2 + 2 = 0$'
    ],
    answerIndex: 0,
    explanation: 'Ta có $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$, $[a] = \\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$. Vì $[c]^* A [c] = 1 + 8 + 4 = 13 \\neq 0$, phương $\\vec{c}$ không phải phương tiệm cận. Đường kính liên hợp có phương trình $[c]^*(A[x]+[a]) = 0 \\iff 1(x_1+2x_2-1) + 2(2x_1+x_2+2) = 0 \\iff 5x_1 + 4x_2 + 3 = 0$.'
  },

  // =========================================================
  // CHƯƠNG II: KHÔNG GIAN ƠCLIT VÀ HÌNH HỌC ƠCLIT (28 câu)
  // =========================================================
  {
    id: 'q29',
    chapter: 2,
    section: '2.1',
    difficulty: 'easy',
    question: 'Cho không gian vectơ thực $V$. Phép toán tích vô hướng $\\vec{a}\\cdot\\vec{b}$ cần thỏa mãn bốn tiên đề nào?',
    options: [
      'Đối xứng, phân phối đối với phép cộng, thuần nhất với phép nhân vô hướng, và xác định dương ($\\vec{a}^2 \\ge 0$, $=0 \\iff \\vec{a}=\\vec{0}$).',
      'Phản đối xứng, kết hợp, phân phối và $\\vec{a}^2 > 0$ với mọi $\\vec{a}$.',
      'Giao hoán, kết hợp tích ba vectơ, phân phối và tồn tại phần tử đơn vị.',
      'Song tuyến tính và $\\vec{a}\\cdot\\vec{b} \\ge 0$ với mọi $\\vec{a}, \\vec{b} \\in V$.'
    ],
    answerIndex: 0,
    explanation: 'Theo §2.1.1: (1) $\\vec{a}\\cdot\\vec{b} = \\vec{b}\\cdot\\vec{a}$; (2) $\\vec{a}\\cdot(\\vec{b}+\\vec{c}) = \\vec{a}\\cdot\\vec{b}+\\vec{a}\\cdot\\vec{c}$; (3) $(\\lambda\\vec{a})\\cdot\\vec{b} = \\lambda(\\vec{a}\\cdot\\vec{b})$; (4) $\\vec{a}\\cdot\\vec{a} \\ge 0$ và dấu bằng xảy ra $\\iff \\vec{a} = \\vec{0}$.'
  },
  {
    id: 'q30',
    chapter: 2,
    section: '2.1',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{V}_E^3$ với cơ sở trực chuẩn thuận, cho ba vectơ $\\vec{a} = (3, 1, 2)$, $\\vec{b} = (2, 7, 4)$, $\\vec{c} = (1, 2, 1)$. Giá trị tích hỗn hợp $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c}$ bằng:',
    options: [
      '$-7$',
      '$7$',
      '$11$',
      '$-19$'
    ],
    answerIndex: 0,
    explanation: 'Ta tính định thức $(\\vec{a}, \\vec{b}, \\vec{c}) = \\begin{vmatrix} 3 & 1 & 2 \\\\ 2 & 7 & 4 \\\\ 1 & 2 & 1 \\end{vmatrix} = 3(7-8) - 1(2-4) + 2(4-7) = -3 + 2 - 6 = -7$.'
  },
  {
    id: 'q31',
    chapter: 2,
    section: '2.1',
    difficulty: 'hard',
    question: 'Trong không gian vectơ Ơclit $\\mathbb{V}_E^n$, cho hệ vectơ $\\{\\vec{a}_1, \\dots, \\vec{a}_m\\}$ với ma trận Gram $G = [\\vec{a}_i \\cdot \\vec{a}_j]$. Khẳng định nào sau đây đúng?',
    options: [
      'Hệ $\\{\\vec{a}_1, \\dots, \\vec{a}_m\\}$ độc lập tuyến tính khi và chỉ khi $\\det G = 0$.',
      'Hệ $\\{\\vec{a}_1, \\dots, \\vec{a}_m\\}$ độc lập tuyến tính khi và chỉ khi $\\det G > 0$.',
      '$\\det G$ có thể nhận giá trị âm nếu góc giữa các vectơ là góc tù.',
      '$\\det G$ chỉ dương khi các vectơ đôi một trực giao.'
    ],
    answerIndex: 1,
    explanation: 'Với $\\vec{x} = \\sum c_i \\vec{a}_i$, ta có $\\vec{x}^2 = [c]^* G [c] \\ge 0$. Nếu hệ độc lập tuyến tính thì dạng toàn phương $[c]^* G [c]$ xác định dương nên $\\det G > 0$; ngược lại nếu phụ thuộc tuyến tính thì các hàng của $G$ phụ thuộc tuyến tính nên $\\det G = 0$.'
  },
  {
    id: 'q32',
    chapter: 2,
    section: '2.2',
    difficulty: 'easy',
    question: 'Cho hai mục tiêu trực chuẩn $\\{O; \\vec{e}_i\\}$ và $\\{O\'; \\vec{e}\'_i\\}$ trong $\\mathbb{E}^n$. Ma trận chuyển $C$ từ cơ sở trực chuẩn $\\{\\vec{e}_i\\}$ sang cơ sở trực chuẩn $\\{\\vec{e}\'_i\\}$ có tính chất gì?',
    options: [
      '$C$ là ma trận đối xứng ($C^* = C$).',
      '$C$ là ma trận trực giao ($C^* C = I_n$, suy ra $\\det C = \\pm 1$).',
      '$C$ là ma trận đường chéo với các phần tử bằng $\\pm 1$.',
      '$\\det C = 1$ luôn luôn.'
    ],
    answerIndex: 1,
    explanation: 'Các vectơ hàng (và cột) của $C$ lập thành cơ sở trực chuẩn nên $C C^* = C^* C = I_n$, tức $C$ là ma trận trực giao và $\\det C = \\pm 1$.'
  },
  {
    id: 'q33',
    chapter: 2,
    section: '2.2',
    difficulty: 'easy',
    question: 'Trong $\\mathbb{E}^n$, cho ba điểm phân biệt $M, N, P$. Điều kiện cần và đủ để điểm $N$ thuộc đoạn thẳng $MP$ là:',
    options: [
      '$d(M, N) + d(N, P) > d(M, P)$',
      '$d(M, N) = d(N, P)$',
      '$d(M, N) + d(N, P) = d(M, P)$',
      '$d(M, N)^2 + d(N, P)^2 = d(M, P)^2$'
    ],
    answerIndex: 2,
    explanation: 'Dấu bằng trong bất đẳng thức tam giác $d(M, N) + d(N, P) \\ge d(M, P)$ xảy ra khi và chỉ khi $\\overrightarrow{MN}$ và $\\overrightarrow{NP}$ cùng hướng, tức $N$ nằm trên đoạn thẳng $MP$.'
  },
  {
    id: 'q34',
    chapter: 2,
    section: '2.2',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{V}_E^4$ với cơ sở trực chuẩn, cho hai vectơ trực giao $\\vec{a} = (1, 1, 1, 2)$ và $\\vec{b} = (1, 2, 3, -3)$. Vectơ $\\vec{c}$ nào sau đây trực giao với cả $\\vec{a}$ và $\\vec{b}$?',
    options: [
      '$\\vec{c} = (-7, 5, 0, 1)$',
      '$\\vec{c} = (7, 5, 0, -1)$',
      '$\\vec{c} = (-7, -5, 1, 0)$',
      '$\\vec{c} = (1, -1, 0, 0)$'
    ],
    answerIndex: 0,
    explanation: 'Kiểm tra tích vô hướng với $\\vec{c} = (-7, 5, 0, 1)$: $\\vec{a}\\cdot\\vec{c} = 1(-7) + 1(5) + 1(0) + 2(1) = 0$ và $\\vec{b}\\cdot\\vec{c} = 1(-7) + 2(5) + 3(0) - 3(1) = 0$.'
  },
  {
    id: 'q35',
    chapter: 2,
    section: '2.3',
    difficulty: 'easy',
    question: 'Trong $\\mathbb{E}^n$, hai phẳng $\\alpha$ và $\\beta$ (có phương lần lượt là $\\vec{\\alpha}$ và $\\vec{\\beta}$) được gọi là bù vuông góc với nhau khi nào?',
    options: [
      'Mọi vectơ của $\\vec{\\alpha}$ trực giao với mọi vectơ của $\\vec{\\beta}$ và $\\alpha \\cap \\beta = \\emptyset$.',
      '$\\vec{\\alpha} \\perp \\vec{\\beta}$ và $\\vec{\\alpha} \\oplus \\vec{\\beta} = \\vec{\\mathbb{E}}^n$ (tức $\\dim\\alpha + \\dim\\beta = n$).',
      '$\\dim\\alpha = \\dim\\beta$ và $\\alpha \\cap \\beta$ là một điểm.',
      'Hai phẳng song song và có phương trực giao với một đường thẳng.'
    ],
    answerIndex: 1,
    explanation: 'Theo §2.4.1: Hai phẳng $\\alpha, \\beta$ vuông góc nếu $\\vec{\\alpha} \\perp \\vec{\\beta}$; chúng bù vuông góc nếu $\\vec{\\alpha}$ và $\\vec{\\beta}$ bù trực giao trong $\\vec{\\mathbb{E}}^n$, nghĩa là $\\vec{\\alpha} \\perp \\vec{\\beta}$ và $\\dim\\alpha + \\dim\\beta = n$.'
  },
  {
    id: 'q36',
    chapter: 2,
    section: '2.3',
    difficulty: 'medium',
    question: 'Trong không gian Ơclit $\\mathbb{E}^n$, khẳng định nào sau đây SAI về hai phẳng vuông góc?',
    options: [
      'Hai phẳng vuông góc với nhau có không quá một điểm chung.',
      'Hai phẳng bù vuông góc với nhau luôn có đúng một điểm chung duy nhất.',
      'Qua một điểm cho trước có duy nhất một phẳng bù vuông góc với một phẳng đã cho.',
      'Trong $\\mathbb{E}^3$, hai mặt phẳng phân biệt vuông góc theo nghĩa phổ thông cũng là hai phẳng vuông góc theo nghĩa hoàn toàn ở đây.'
    ],
    answerIndex: 3,
    explanation: 'Chú ý trong giáo trình (§2.4.1, trang 95): trong $\\mathbb{E}^3$, hai mặt phẳng vuông góc theo nghĩa phổ thông giao nhau theo một đường thẳng (phương giao có chiều $1$), nên KHÔNG vuông góc hoàn toàn theo định nghĩa $\\vec{\\alpha} \\perp \\vec{\\beta}$. Trong $\\mathbb{E}^3$, chỉ đường thẳng và mặt phẳng (hoặc hai đường thẳng) mới có thể vuông góc theo định nghĩa này.'
  },
  {
    id: 'q37',
    chapter: 2,
    section: '2.3',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, cho đường thẳng $(d): x_1 = 1+t,\\ x_2 = 2-t,\\ x_3 = 3+2t,\\ x_4 = -1+t$. Phương trình của phẳng $(P)$ đi qua $M(1, 0, 2, 1)$ và bù vuông góc với $(d)$ là:',
    options: [
      '$x_1 - x_2 + 2x_3 + x_4 - 6 = 0$',
      '$x_1 + x_2 + 2x_3 - x_4 - 4 = 0$',
      '$x_1 - x_2 + 2x_3 + x_4 + 6 = 0$',
      '$2x_1 - x_2 + x_3 + x_4 - 5 = 0$'
    ],
    answerIndex: 0,
    explanation: 'Phẳng $(P)$ bù vuông góc với đường thẳng $(d)$ là một siêu phẳng (3-phẳng) nhận vectơ chỉ phương $\\vec{u} = (1, -1, 2, 1)$ của $(d)$ làm vectơ pháp tuyến. Vì $M(1,0,2,1) \\in (P)$ nên $(x_1-1) - x_2 + 2(x_3-2) + (x_4-1) = 0 \\iff x_1 - x_2 + 2x_3 + x_4 - 6 = 0$.'
  },
  {
    id: 'q38',
    chapter: 2,
    section: '2.4',
    difficulty: 'easy',
    question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, khoảng cách giữa hai siêu phẳng song song $(P): x_1 - 2x_2 + 2x_3 - 4x_4 + 5 = 0$ và $(Q): 2x_1 - 4x_2 + 4x_3 - 8x_4 - 10 = 0$ bằng:',
    options: [
      '$1$',
      '$2$',
      '$3$',
      '$\\frac{15}{5}$'
    ],
    answerIndex: 1,
    explanation: 'Chia phương trình $(Q)$ cho $2$ được $x_1 - 2x_2 + 2x_3 - 4x_4 - 5 = 0$. Vectơ pháp tuyến chung $\\vec{n} = (1, -2, 2, -4)$ có $|\\vec{n}| = \\sqrt{1+4+4+16} = 5$. Khoảng cách $d(P, Q) = \\frac{|5 - (-5)|}{5} = \\frac{10}{5} = 2$.'
  },
  {
    id: 'q39',
    chapter: 2,
    section: '2.4',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, khoảng cách từ điểm $M(1, -2, 3)$ đến đường thẳng $\\Delta$ đi qua $A(2, 0, 1)$ và $B(3, -1, 2)$ là:',
    options: [
      '$\\sqrt{3}$',
      '$\\sqrt{6}$',
      '$3\\sqrt{2}$',
      '$2\\sqrt{3}$'
    ],
    answerIndex: 1,
    explanation: 'Ta có $\\overrightarrow{AB} = (1, -1, 1)$ ($|\\overrightarrow{AB}| = \\sqrt{3}$) và $\\overrightarrow{AM} = (-1, -2, 2)$. Tích có hướng $\\overrightarrow{AB} \\wedge \\overrightarrow{AM} = (0, -3, -3)$ có độ dài $\\sqrt{18}$. Vậy $d(M, \\Delta) = \\frac{\\sqrt{18}}{\\sqrt{3}} = \\sqrt{6}$.'
  },
  {
    id: 'q40',
    chapter: 2,
    section: '2.4',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, khoảng cách giữa hai đường thẳng chéo nhau $\\Delta_1: \\frac{x}{1} = \\frac{y-4}{-3} = \\frac{z-3}{-2}$ và $\\Delta_2: x = y = z-1$ bằng:',
    options: [
      '$\\frac{4}{\\sqrt{26}}$ (tức $\\frac{2\\sqrt{26}}{13}$)',
      '$\\frac{2}{\\sqrt{26}}$',
      '$\\frac{4}{\\sqrt{14}}$',
      '$\\sqrt{26}$'
    ],
    answerIndex: 0,
    explanation: '$\\Delta_1$ qua $M_1(0,4,3)$, VTCP $\\vec{a}_1 = (1,-3,-2)$; $\\Delta_2$ qua $M_2(0,0,1)$, VTCP $\\vec{a}_2 = (1,1,1)$. Ta có $\\overrightarrow{M_1M_2} = (0,-4,-2)$, $|(\\vec{a}_1, \\vec{a}_2, \\overrightarrow{M_1M_2})| = 4$, $|\\vec{a}_1 \\wedge \\vec{a}_2| = |(-1,-3,4)| = \\sqrt{26}$. Suy ra $d(\\Delta_1, \\Delta_2) = \\frac{4}{\\sqrt{26}} = \\frac{2\\sqrt{26}}{13}$.'
  },
  {
    id: 'q41',
    chapter: 2,
    section: '2.4',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^n$, điều kiện nào đảm bảo hai phẳng $\\alpha$ và $\\beta$ có ĐÚNG MỘT đường vuông góc chung $\\Delta$, và khi đó $d(\\alpha, \\beta)$ bằng gì?',
    options: [
      '$\\alpha \\parallel \\beta$ ($\\vec{\\alpha} \\subset \\vec{\\beta}$); khi đó $d(\\alpha, \\beta) = d(I, J)$.',
      '$\\alpha$ và $\\beta$ chéo nhau hoàn toàn ($\\alpha \\cap \\beta = \\emptyset$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$); khi đó $d(\\alpha, \\beta) = d(I, J)$ với $I = \\Delta \\cap \\alpha, J = \\Delta \\cap \\beta$.',
      '$\\alpha$ và $\\beta$ cắt nhau tại một điểm; khi đó $\\Delta$ là đường thẳng đi qua giao điểm.',
      '$\\alpha$ và $\\beta$ chéo nhau không hoàn toàn ($\\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) > 0$).'
    ],
    answerIndex: 1,
    explanation: 'Theo định lí §2.4.2d: Hai phẳng $\\alpha, \\beta$ có đường vuông góc chung duy nhất khi và chỉ khi chúng chéo nhau hoàn toàn ($\\alpha \\cap \\beta = \\emptyset$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$). Nếu $\\alpha \\parallel \\beta$ thì có vô số đường vuông góc chung.'
  },
  {
    id: 'q42',
    chapter: 2,
    section: '2.5',
    difficulty: 'easy',
    question: 'Trong không gian Ơclit $\\mathbb{E}^n$, góc $\\varphi$ giữa hai vectơ khác $\\vec{0}$ và góc $\\psi$ giữa hai đường thẳng lần lượt thuộc các đoạn nào?',
    options: [
      '$\\varphi \\in [0, \\pi]$ và $\\psi \\in [0, \\frac{\\pi}{2}]$',
      '$\\varphi \\in [0, \\frac{\\pi}{2}]$ và $\\psi \\in [0, \\pi]$',
      'Cả $\\varphi$ và $\\psi$ đều thuộc $[0, \\pi]$',
      'Cả $\\varphi$ và $\\psi$ đều thuộc $[0, \\frac{\\pi}{2}]$'
    ],
    answerIndex: 0,
    explanation: 'Góc giữa hai vectơ xác định bởi $\\cos\\varphi = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|} \\in [-1, 1]$ nên $\\varphi \\in [0, \\pi]$. Góc giữa hai đường thẳng xác định bởi $\\cos\\psi = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}||\\vec{b}|} \\in [0, 1]$ nên $\\psi \\in [0, \\frac{\\pi}{2}]$.'
  },
  {
    id: 'q43',
    chapter: 2,
    section: '2.5',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, góc $\\theta$ giữa đường thẳng $(d)$ có VTCP $\\vec{u} = (1, 1, 0, 0)$ và siêu phẳng $(\\alpha): x_1 + x_2 + x_3 - x_4 + 3 = 0$ bằng:',
    options: [
      '$\\frac{\\pi}{6}$',
      '$\\frac{\\pi}{4}$',
      '$\\frac{\\pi}{3}$',
      '$\\frac{\\pi}{2}$'
    ],
    answerIndex: 1,
    explanation: 'Vectơ pháp tuyến của $(\\alpha)$ là $\\vec{n} = (1, 1, 1, -1)$ với $|\\vec{n}| = 2$, còn $|\\vec{u}| = \\sqrt{2}$. Ta có $\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|} = \\frac{|1+1+0+0|}{\\sqrt{2}\\cdot 2} = \\frac{\\sqrt{2}}{2}$, suy ra $\\theta = \\frac{\\pi}{4}$.'
  },
  {
    id: 'q44',
    chapter: 2,
    section: '2.5',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, góc giữa hai siêu phẳng $(\\alpha): x_1 + x_2 + x_3 + x_4 - 1 = 0$ và $(\\beta): x_1 - x_2 + x_3 + x_4 + 2 = 0$ bằng:',
    options: [
      '$\\frac{\\pi}{6}$',
      '$\\frac{\\pi}{4}$',
      '$\\frac{\\pi}{3}$',
      '$\\arccos\\frac{1}{4}$'
    ],
    answerIndex: 2,
    explanation: 'Góc giữa hai siêu phẳng là góc giữa hai đường thẳng pháp tuyến của chúng: $\\vec{n}_1 = (1,1,1,1)$ ($|\\vec{n}_1|=2$) và $\\vec{n}_2 = (1,-1,1,1)$ ($|\\vec{n}_2|=2$). Ta có $\\cos\\varphi = \\frac{|1-1+1+1|}{2\\cdot 2} = \\frac{1}{2} \\implies \\varphi = \\frac{\\pi}{3}$.'
  },
  {
    id: 'q45',
    chapter: 2,
    section: '2.6',
    difficulty: 'easy',
    question: 'Theo định nghĩa (§2.6.1), ánh xạ $f: E \\to E\'$ giữa hai không gian Ơclit được gọi là ánh xạ đẳng cự khi nào?',
    options: [
      '$f$ là một song ánh liên tục bất kì.',
      '$f$ là một ánh xạ afin mà ánh xạ tuyến tính liên kết $\\varphi: \\vec{E} \\to \\vec{E\'}$ là ánh xạ tuyến tính trực giao.',
      '$f$ biến hình vuông thành hình chữ nhật.',
      '$f$ bảo toàn tỉ số đơn của ba điểm thẳng hàng.'
    ],
    answerIndex: 1,
    explanation: 'Ánh xạ $f: E \\to E\'$ là ánh xạ đẳng cự nếu $f$ là ánh xạ afin có ánh xạ tuyến tính liên kết $\\varphi$ là ánh xạ tuyến tính trực giao (tức $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$). Định lí đảo chứng tỏ điều này tương đương với $d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in E$.'
  },
  {
    id: 'q46',
    chapter: 2,
    section: '2.6',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^n$ với mục tiêu trực chuẩn, phép dời hình $f$ có phương trình $[x\'] = A[x] + [b]$ ($A$ là ma trận trực giao). Phép $f$ được gọi là phép dời hình loại 1 (phép dời hình thuận) khi nào?',
    options: [
      '$A = I_n$',
      '$\\det A = 1$',
      '$\\det A = -1$',
      '$[b] = [0]$'
    ],
    answerIndex: 1,
    explanation: 'Vì $A^* A = I_n$ nên $\\det A = \\pm 1$. Nếu $\\det A = 1$, $f$ gọi là phép dời hình loại 1 (thuận); nếu $\\det A = -1$, $f$ gọi là phép dời hình loại 2 (nghịch).'
  },
  {
    id: 'q47',
    chapter: 2,
    section: '2.6',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, cho phép dời hình $f$ có phương trình $\\begin{cases} x\'_1 = -x_1 + 4 \\\\ x\'_2 = x_2 - 2 \\end{cases}$. Bản chất hình học của $f$ là:',
    options: [
      'Phép đối xứng qua đường thẳng $x_1 = 2$.',
      'Phép tịnh tiến theo vectơ $\\vec{v} = (4, -2)$.',
      'Phép dời hình loại 2 (đối xứng trượt): tích của phép đối xứng qua đường thẳng $x_1 = 2$ và phép tịnh tiến theo vectơ $\\vec{v} = (0, -2)$ cùng phương với đường thẳng đó.',
      'Phép quay một góc $\\pi$ quanh điểm $(2, -1)$.'
    ],
    answerIndex: 2,
    explanation: 'Ma trận $A = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ trực giao có $\\det A = -1$ (loại 2). Ta phân tích $f = t_{\\vec{v}} \\circ Đ_d$, trong đó $Đ_d$ là phép đối xứng qua $d: x_1 = 2$ ($x\'\'_1 = -x_1+4, x\'\'_2 = x_2$) và $t_{\\vec{v}}$ là phép tịnh tiến theo $\\vec{v} = (0, -2)$ song song với trục $d$.'
  },
  {
    id: 'q48',
    chapter: 2,
    section: '2.6',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^n$ với mục tiêu trực chuẩn, cho siêu phẳng $\\alpha$ có phương trình $\\sum_{i=1}^n a_i x_i + a_0 = 0$ với $\\sum_{i=1}^n a_i^2 = 1$. Phương trình của phép đối xứng qua siêu phẳng $\\alpha$ là:',
    options: [
      '$x\'_i = x_i - a_i\\left(\\sum_{j=1}^n a_j x_j + a_0\\right)$',
      '$x\'_i = x_i - 2a_i\\left(\\sum_{j=1}^n a_j x_j + a_0\\right)$',
      '$x\'_i = -x_i + 2a_i a_0$',
      '$x\'_i = x_i + 2a_i\\left(\\sum_{j=1}^n a_j x_j + a_0\\right)$'
    ],
    answerIndex: 1,
    explanation: 'Hình chiếu vuông góc $H$ của $X$ lên $\\alpha$ có tọa độ $x_{H,i} = x_i - a_i(\\sum a_j x_j + a_0)$ (vì $|\\vec{n}|=1$). Do $X\'$ đối xứng với $X$ qua $H$ nên $\\overrightarrow{XX\'} = 2\\overrightarrow{XH}$, suy ra $x\'_i = x_i - 2a_i(\\sum_{j=1}^n a_j x_j + a_0)$.'
  },
  {
    id: 'q49',
    chapter: 2,
    section: '2.7',
    difficulty: 'easy',
    question: 'Gọi $\\mathscr{D}^n$, $\\mathscr{G}^n$, $\\mathscr{A}^n$ lần lượt là nhóm dời hình, nhóm đồng dạng và nhóm afin của $\\mathbb{E}^n$. Quan hệ bao hàm nào sau đây đúng?',
    options: [
      '$\\mathscr{A}^n \\subset \\mathscr{G}^n \\subset \\mathscr{D}^n$ và Hình học afin phong phú hơn Hình học Ơclit.',
      '$\\mathscr{D}^n \\subset \\mathscr{G}^n \\subset \\mathscr{A}^n$ và Hình học Ơclit phong phú hơn Hình học đồng dạng, Hình học đồng dạng phong phú hơn Hình học afin.',
      '$\\mathscr{G}^n \\subset \\mathscr{D}^n \\subset \\mathscr{A}^n$.',
      'Ba nhóm này rời nhau từng đôi một.'
    ],
    answerIndex: 1,
    explanation: 'Mọi phép dời hình đều là phép đồng dạng (tỉ số $k=1$), và mọi phép đồng dạng đều là phép afin: $\\mathscr{D}^n \\subset \\mathscr{G}^n \\subset \\mathscr{A}^n$. Nhóm con càng nhỏ thì các bất biến của nó càng nhiều, nên Hình học afin $\\subset$ Hình học đồng dạng $\\subset$ Hình học Ơclit.'
  },
  {
    id: 'q50',
    chapter: 2,
    section: '2.7',
    difficulty: 'medium',
    question: 'Trong các khái niệm sau đây của mặt phẳng $\\mathbb{E}^2$: (1) Trọng tâm tam giác; (2) Đường tròn; (3) Độ dài đoạn thẳng; (4) Đường phân giác của tam giác. Khái niệm nào thuộc hình học đồng dạng nhưng KHÔNG thuộc hình học afin và KHÔNG phải bất biến của riêng phép đồng dạng về trị số?',
    options: [
      '(1) Trọng tâm tam giác',
      '(2) Đường tròn và (4) Đường phân giác là khái niệm đồng dạng (không afin); còn (3) Độ dài đoạn thẳng chỉ thuộc hình học Ơclit.',
      '(3) Độ dài đoạn thẳng là khái niệm đồng dạng.',
      'Cả 4 khái niệm đều thuộc hình học afin.'
    ],
    answerIndex: 1,
    explanation: 'Trọng tâm thuộc hình học afin (nên cũng thuộc đồng dạng và Ơclit). Đường tròn và đường phân giác bảo toàn qua phép đồng dạng (nhưng mất đi qua phép afin tổng quát), nên thuộc hình học đồng dạng. Độ dài đoạn thẳng thay đổi theo tỉ số $k$, nên chỉ là bất biến của hình học Ơclit.'
  },
  {
    id: 'q51',
    chapter: 2,
    section: '2.8',
    difficulty: 'medium',
    question: 'Ánh xạ tuyến tính $\\varphi: \\vec{\\mathbb{E}}^n \\to \\vec{\\mathbb{E}}^n$ liên kết với một phép biến đổi đồng dạng tỉ số $k > 0$ thỏa mãn hệ thức nào với mọi $\\vec{x}, \\vec{y} \\in \\vec{\\mathbb{E}}^n$?',
    options: [
      '$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = k\\, \\vec{x}\\cdot\\vec{y}$',
      '$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = k^2\\, \\vec{x}\\cdot\\vec{y}$',
      '$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = \\sqrt{k}\\, \\vec{x}\\cdot\\vec{y}$',
      '$|\\varphi(\\vec{x})| = k^2 |\\vec{x}|$'
    ],
    answerIndex: 1,
    explanation: 'Phép đồng dạng tỉ số $k > 0$ thỏa $d(M\', N\') = k\\,d(M, N)$, tức $|\\varphi(\\vec{x})| = k|\\vec{x}|$, suy ra $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = k^2 (\\vec{x}\\cdot\\vec{y})$.'
  },
  {
    id: 'q52',
    chapter: 2,
    section: '2.8',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, cho phép biến đổi $f: \\begin{cases} x\'_1 = 8x_1 - x_2 + 1 \\\\ x\'_2 = x_1 + 8x_2 \\end{cases}$. Khẳng định nào sau đây đúng về $f$?',
    options: [
      '$f$ là phép đồng dạng tỉ số $k = 65$.',
      '$f$ là phép đồng dạng tỉ số $k = \\sqrt{65}$ và có điểm kép duy nhất $I\\left(-\\frac{7}{50}, \\frac{1}{50}\\right)$.',
      '$f$ là phép dời hình loại 1 vì $8^2 + 1^2 > 0$.',
      '$f$ là phép đồng dạng nghịch tỉ số $k = \\sqrt{65}$.'
    ],
    answerIndex: 1,
    explanation: 'Ma trận tuyến tính $B = \\begin{pmatrix} 8 & -1 \\\\ 1 & 8 \\end{pmatrix}$ thỏa $B^*B = 65 I_2$ và $\\det B = 65 > 0$, nên $f$ là phép đồng dạng thuận tỉ số $k = \\sqrt{65}$. Giải $f(x_1,x_2) = (x_1,x_2)$: $7x_1 - x_2 = -1$ và $x_1 + 7x_2 = 0 \\implies x_2 = \\frac{1}{50}, x_1 = -\\frac{7}{50}$.'
  },
  {
    id: 'q53',
    chapter: 2,
    section: '2.9',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^n$ với mục tiêu trực chuẩn, cho siêu mặt bậc hai $(S): [x]^*A[x] + 2[a]^*[x] + a_0 = 0$. Vectơ $\\vec{c} \\neq \\vec{0}$ là phương chính của $(S)$ khi và chỉ khi:',
    options: [
      '$[c]^* A [c] = 0$',
      '$A[c] + [a] = 0$',
      '$[c]$ là vectơ riêng của ma trận đối xứng $A$ (tức $A[c] = \\lambda [c]$).',
      '$[c]$ vuông góc với $[a]$.'
    ],
    answerIndex: 2,
    explanation: 'Theo §2.9.3: Vectơ $\\vec{c} \\neq \\vec{0}$ gọi là phương chính của $(S)$ nếu $A[c] = \\lambda[c]$, tức $\\vec{c}$ là vectơ riêng của $A$. Siêu phẳng kính liên hợp với phương chính không tiệm cận ($\\lambda \\neq 0$) luôn vuông góc với phương chính đó (siêu phẳng kính chính).'
  },
  {
    id: 'q54',
    chapter: 2,
    section: '2.9',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho mặt bậc hai $(S): x_1^2 + x_2^2 + 4x_3^2 + 2x_1x_2 + 4x_1x_3 + 4x_2x_3 - 6x_3 + 1 = 0$. Đưa $(S)$ về dạng chính tắc Ơclit, ta nhận được mặt nào?',
    options: [
      'Mặt elipxoit',
      'Mặt trụ eliptic',
      'Mặt trụ parabolic ($\\sqrt{3}X_3^2 + X_2 = 0$)',
      'Mặt paraboloid eliptic'
    ],
    answerIndex: 2,
    explanation: 'Ma trận $A = \\begin{pmatrix} 1 & 1 & 2 \\\\ 1 & 1 & 2 \\\\ 2 & 2 & 4 \\end{pmatrix}$ có hạng $1$ và đa thức đặc trưng $-\\lambda^2(\\lambda-6)$, suy ra các giá trị riêng là $\\lambda_1=\\lambda_2=0, \\lambda_3=6$. Sau biến đổi trực giao và tịnh tiến mục tiêu, ta được $6X_3^2 + \\frac{6}{\\sqrt{3}}X_2 = 0 \\iff \\sqrt{3}X_3^2 + X_2 = 0$, là mặt trụ parabolic.'
  },
  {
    id: 'q55',
    chapter: 2,
    section: '2.10',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, siêu cầu tổng quát $(S): x_1^2 + x_2^2 + x_3^2 - 4x_1 + 2x_2 - 6x_3 + 15 = 0$ là:',
    options: [
      'Mặt cầu thực tâm $I(2, -1, 3)$, bán kính $R = 1$.',
      'Mặt cầu điểm tại $I(2, -1, 3)$.',
      'Mặt cầu ảo tâm $I(2, -1, 3)$ (không chứa điểm thực nào).',
      'Mặt cầu thực tâm $I(-2, 1, -3)$, bán kính $R = \\sqrt{29}$.'
    ],
    answerIndex: 2,
    explanation: 'Ta có $a_1 = -2, a_2 = 1, a_3 = -3, a_0 = 15$. Tổng $\\sum_{i=1}^3 a_i^2 - a_0 = (-2)^2 + 1^2 + (-3)^2 - 15 = 4 + 1 + 9 - 15 = -1 < 0$. Do đó $(S)$ là siêu cầu ảo tâm $I(2, -1, 3)$.'
  },
  {
    id: 'q56',
    chapter: 2,
    section: '2.10',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho hai mặt cầu $(S_1): x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 + 1 = 0$ và $(S_2): x_1^2 + x_2^2 + x_3^2 + 4x_1 - 2x_3 - 5 = 0$. Phương trình mặt phẳng đẳng phương của $(S_1)$ và $(S_2)$ là:',
    options: [
      '$3x_1 - 2x_2 - x_3 - 3 = 0$',
      '$3x_1 + 2x_2 - x_3 + 3 = 0$',
      '$6x_1 - 4x_2 + 2x_3 - 6 = 0$',
      '$x_1 - 2x_2 - x_3 - 2 = 0$'
    ],
    answerIndex: 0,
    explanation: 'Mặt phẳng đẳng phương là tập hợp các điểm có cùng phương tích đối với $(S_1)$ và $(S_2)$, tức $f_1(x) - f_2(x) = 0 \\iff -6x_1 + 4x_2 + 2x_3 + 6 = 0 \\iff 3x_1 - 2x_2 - x_3 - 3 = 0$.'
  },
  {
    id: 'q57',
    chapter: 1,
    section: '1.7',
    difficulty: 'medium',
    question: 'Trong mặt phẳng afin $\\mathbb{A}^2$, cho tam giác $ABC$ và các điểm $A\' \\in BC, B\' \\in CA, C\' \\in AB$ (không trùng các đỉnh). Biết tỉ số đơn $(A\'BC) = -3$ và $(B\'CA) = \\frac{2}{3}$. Theo định lí Ménélaus, ba điểm $A\', B\', C\'$ thẳng hàng khi và chỉ khi tỉ số đơn $(C\'AB)$ bằng:',
    options: [
      '$-\\frac{1}{2}$',
      '$\\frac{1}{2}$',
      '$-2$',
      '$2$'
    ],
    answerIndex: 0,
    explanation: 'Theo định lí Ménélaus trong mặt phẳng afin $\\mathbb{A}^2$, ba điểm $A\' \\in BC, B\' \\in CA, C\' \\in AB$ thẳng hàng khi và chỉ khi $(A\'BC)\\cdot(B\'CA)\\cdot(C\'AB) = 1$. Thay số: $(-3)\\cdot\\frac{2}{3}\\cdot(C\'AB) = 1 \\implies -2(C\'AB) = 1 \\implies (C\'AB) = -\\frac{1}{2}$. (Lưu ý phân biệt với định lí Céva đồng quy có tích bằng $-1$).'
  },
  {
    id: 'q58',
    chapter: 1,
    section: '1.7',
    difficulty: 'hard',
    question: 'Trong mặt phẳng afin $\\mathbb{A}^2$, cho tam giác $ABC$. Gọi $M$ là trung điểm của cạnh $BC$, $N$ thuộc cạnh $AC$ sao cho $\\overrightarrow{AN} = \\frac{1}{3}\\overrightarrow{AC}$, và $P = AM \\cap BN$. Giá trị của tỉ số đơn $(PBN)$ bằng:',
    options: [
      '$-\\frac{1}{3}$',
      '$-3$',
      '$3$',
      '$-2$'
    ],
    answerIndex: 1,
    explanation: 'Vì tỉ số đơn là bất biến afin, ta chọn mục tiêu afin $(A; \\overrightarrow{AB}, \\overrightarrow{AC})$ với $A(0,0), B(1,0), C(0,1)$. Khi đó $M\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$ và $N\\left(0, \\frac{1}{3}\\right)$. Đường thẳng $AM: x_1 = x_2$ cắt $BN: x_1 + 3x_2 = 1$ tại $P\\left(\\frac{1}{4}, \\frac{1}{4}\\right)$. Ta có $\\overrightarrow{PB} = \\left(\\frac{3}{4}, -\\frac{1}{4}\\right)$ và $\\overrightarrow{PN} = \\left(-\\frac{1}{4}, \\frac{1}{12}\\right)$, suy ra $\\overrightarrow{PB} = -3\\overrightarrow{PN}$, do đó $(PBN) = -3$.'
  },
  {
    id: 'q59',
    chapter: 1,
    section: '1.8',
    difficulty: 'medium',
    question: 'Trong không gian afin $\\mathbb{A}^3$, cho mặt bậc hai $(S): x_1^2 + 2x_2^2 - 3x_3^2 + 2x_1x_3 - 4x_2 + 1 = 0$. Vectơ nào sau đây là một phương tiệm cận của $(S)$?',
    options: [
      '$\\vec{c} = (1, 1, 1)$',
      '$\\vec{c} = (1, 0, 1)$',
      '$\\vec{c} = (1, 0, -1)$',
      '$\\vec{c} = (0, 1, 1)$'
    ],
    answerIndex: 1,
    explanation: 'Dạng toàn phương liên kết của $(S)$ là $[c]^*A[c] = c_1^2 + 2c_2^2 - 3c_3^2 + 2c_1c_3$. Vectơ $\\vec{c} \\neq \\vec{0}$ là phương tiệm cận của $(S)$ khi và chỉ khi $[c]^*A[c] = 0$. Thử $\\vec{c} = (1, 0, 1)$: $1^2 + 2(0)^2 - 3(1)^2 + 2(1)(1) = 0$. Ba phương án còn lại lần lượt cho giá trị $2, -4, -1 \\neq 0$.'
  },
  {
    id: 'q60',
    chapter: 1,
    section: '1.8',
    difficulty: 'hard',
    question: 'Trong không gian afin $\\mathbb{A}^3$, xét mặt paraboloit hypebolic $(S): -x_1^2 + x_2^2 = 2x_3$ và điểm $M(1, 3, 4) \\in (S)$. Đường thẳng nào sau đây là một đường sinh thẳng của $(S)$ đi qua $M$?',
    options: [
      '$\\begin{cases} x_1 + x_2 - x_3 = 0 \\\\ x_2 - x_1 - 2 = 0 \\end{cases}$',
      '$\\begin{cases} x_1 + x_2 - x_3 = 0 \\\\ x_2 - x_1 + 2 = 0 \\end{cases}$',
      '$\\begin{cases} x_1 + x_2 - 4 = 0 \\\\ x_2 - x_1 - x_3 + 2 = 0 \\end{cases}$',
      '$\\begin{cases} x_1 - x_2 + 2 = 0 \\\\ x_3 - 4 = 0 \\end{cases}$'
    ],
    answerIndex: 0,
    explanation: 'Viết lại $(S): (x_2 + x_1)(x_2 - x_1) = 2x_3$. Hai họ đường sinh thẳng của mặt kẻ này có dạng $\\begin{cases} p(x_2+x_1) = qx_3 \\\\ q(x_2-x_1) = 2p \\end{cases}$ và $\\begin{cases} p\'(x_2+x_1) = 2q\' \\\\ q\'(x_2-x_1) = p\'x_3 \\end{cases}$. Với $M(1,3,4)$, chọn $p=q=1$ ở họ thứ nhất ta được đường thẳng $\\begin{cases} x_1+x_2-x_3 = 0 \\\\ x_2-x_1-2 = 0 \\end{cases}$: mọi điểm trên đường thẳng này đều thỏa $(x_2+x_1)(x_2-x_1) = x_3\\cdot 2 = 2x_3$ và đi qua $M(1,3,4)$.'
  },
  {
    id: 'q61',
    chapter: 2,
    section: '2.7',
    difficulty: 'easy',
    question: 'Khi giải một bài toán chứng minh trong $\\mathbb{E}^2$ bằng phương pháp hình tương đương afin, người ta chỉ được phép thay một tam giác bất kì bằng tam giác đều (hoặc hình bình hành bất kì bằng hình vuông) khi nào?',
    options: [
      'Cả giả thiết lẫn kết luận của bài toán chỉ liên quan đến các khái niệm và tính chất bất biến afin.',
      'Giả thiết có độ dài cạnh và góc, còn kết luận nói về tính đồng quy.',
      'Hai hình có cùng chu vi và diện tích.',
      'Kết luận bài toán liên quan đến trực tâm hoặc tâm đường tròn ngoại tiếp.'
    ],
    answerIndex: 0,
    explanation: 'Phép biến đổi afin chỉ bảo toàn các khái niệm afin (thẳng hàng, đồng quy, song song, trung điểm, trọng tâm, tỉ số đơn) và làm biến đổi độ dài, góc, tính vuông góc, trực tâm, tâm đường tròn ngoại tiếp. Do đó chỉ áp dụng được phương pháp hình tương đương afin khi toàn bộ giả thiết và kết luận đều là khái niệm afin.'
  },
  {
    id: 'q62',
    chapter: 2,
    section: '2.7',
    difficulty: 'hard',
    question: 'Trong mặt phẳng $\\mathbb{E}^2$, bài toán nào sau đây KHÔNG THỂ chứng minh bằng phương pháp hình tương đương afin?',
    options: [
      'Chứng minh hai đường chéo của hình bình hành cắt nhau tại trung điểm mỗi đường.',
      'Chứng minh đường thẳng nối một đỉnh của hình bình hành với trung điểm một cạnh đối chia đường chéo không đi qua đỉnh đó theo tỉ số $1:2$.',
      'Chứng minh trong tam giác bất kì, trực tâm $H$, trọng tâm $G$ và tâm đường tròn ngoại tiếp $O$ thẳng hàng (đường thẳng Euler).',
      'Chứng minh trong hình thang, trung điểm hai đáy, giao điểm hai cạnh bên và giao điểm hai đường chéo thẳng hàng.'
    ],
    answerIndex: 2,
    explanation: 'Trực tâm $H$ (giao các đường cao) và tâm đường tròn ngoại tiếp $O$ (giao các đường trung trực) là các khái niệm thuộc Hình học Ơclit (phụ thuộc tính vuông góc và khoảng cách), không phải bất biến của nhóm afin $\\mathscr{A}^2$. Ba bài toán còn lại chỉ dùng song song, trung điểm, giao điểm, thẳng hàng và tỉ số đơn nên đều thuộc Hình học afin.'
  },
  {
    id: 'q63',
    chapter: 2,
    section: '2.8',
    difficulty: 'easy',
    question: 'Trong không gian Ơclit $\\mathbb{E}^n$, xét phép vị tự tâm $I$, tỉ số $m \\in \\mathbb{R} \\setminus \\{0\\}$ xác định bởi $\\overrightarrow{IM\'} = m\\overrightarrow{IM}$. Khẳng định nào sau đây ĐÚNG?',
    options: [
      'Phép vị tự là phép đồng dạng tỉ số $k = m$ ngay cả khi $m < 0$.',
      'Phép vị tự là phép đồng dạng tỉ số $k = |m| > 0$, và khi $m = -1$ nó là phép đối xứng tâm $I$ (thuộc $\\mathscr{D}^n$).',
      'Phép vị tự chỉ là phép biến đổi afin, không thuộc nhóm đồng dạng $\\mathscr{S}^n$.',
      'Phép vị tự bảo toàn độ dài mọi đoạn thẳng với mọi $m \\neq 0$.'
    ],
    answerIndex: 1,
    explanation: 'Với $M\' = V_{(I,m)}(M)$ và $N\' = V_{(I,m)}(N)$, ta có $\\overrightarrow{M\'N\'} = m\\overrightarrow{MN} \\implies d(M\', N\') = |m|\\,d(M, N)$. Do đó phép vị tự tỉ số $m \\neq 0$ luôn là phép đồng dạng tỉ số $k = |m| > 0$ thuộc $\\mathscr{S}^n$. Riêng $m = -1$ cho $k = 1$ (phép dời hình thuộc $\\mathscr{D}^n \\subset \\mathscr{S}^n$), là phép đối xứng tâm $I$.'
  },
  {
    id: 'q64',
    chapter: 2,
    section: '2.8',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, cho phép biến đổi $f: \\begin{cases} x\'_1 = 3x_1 + 4x_2 - 2 \\\\ x\'_2 = 4x_1 - 3x_2 + 5 \\end{cases}$. Khẳng định nào sau đây đúng về $f$?',
    options: [
      '$f$ là phép đồng dạng thuận tỉ số $k = 5$.',
      '$f$ là phép đồng dạng nghịch (loại 2) tỉ số $k = 5$.',
      '$f$ là phép đồng dạng nghịch tỉ số $k = 25$.',
      '$f$ là phép biến đổi afin nhưng không phải phép đồng dạng.'
    ],
    answerIndex: 1,
    explanation: 'Ma trận tuyến tính $B = \\begin{pmatrix} 3 & 4 \\\\ 4 & -3 \\end{pmatrix}$ có hai cột $(3,4)$ và $(4,-3)$ trực giao ($3\\cdot 4 + 4\\cdot(-3) = 0$) và cùng độ dài $\\sqrt{3^2+4^2} = 5$, tức $B^*B = 25I_2$. Vì vậy $f$ là phép đồng dạng tỉ số $k = 5$. Mặt khác $\\det B = -9 - 16 = -25 < 0$ nên $f$ là phép đồng dạng nghịch (loại 2).'
  },
  {
    id: 'q65',
    chapter: 2,
    section: '2.9',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, cho đường bậc hai $(C): 5x_1^2 + 4x_1x_2 + 2x_2^2 - 14x_1 - 8x_2 + 3 = 0$. Hai đường kính chính (trục đối xứng) của $(C)$ có phương trình là:',
    options: [
      '$x_1 - 2x_2 + 1 = 0$ và $2x_1 + x_2 - 3 = 0$',
      '$x_1 + 2x_2 - 3 = 0$ và $2x_1 - x_2 - 1 = 0$',
      '$x_1 - 2x_2 - 1 = 0$ và $2x_1 + x_2 + 3 = 0$',
      '$2x_1 + 2x_2 - 4 = 0$ và $5x_1 + 2x_2 - 7 = 0$'
    ],
    answerIndex: 0,
    explanation: 'Ma trận phần bậc hai $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 2 \\end{pmatrix}$ có $\\det(A - \\lambda I) = \\lambda^2 - 7\\lambda + 6 = 0 \\implies \\lambda_1 = 1, \\lambda_2 = 6$, với các phương chính tương ứng $\\vec{c}_1 = (1, -2)$ và $\\vec{c}_2 = (2, 1)$. Với $[a] = (-7, -4)^*$, đường kính chính liên hợp với $\\vec{c}_i$ có phương trình $[c_i]^*(A[x] + [a]) = 0$: ứng với $\\vec{c}_1$ là $x_1 - 2x_2 + 1 = 0$; ứng với $\\vec{c}_2$ là $12x_1 + 6x_2 - 18 = 0 \\iff 2x_1 + x_2 - 3 = 0$.'
  },
  {
    id: 'q66',
    chapter: 2,
    section: '2.9',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, xét hai elip $(E_1): \\frac{x_1^2}{4} + \\frac{x_2^2}{9} = 1$ và $(E_2): 4x_1^2 + 9x_2^2 - 16x_1 + 18x_2 - 11 = 0$. Khẳng định nào sau đây ĐÚNG?',
    options: [
      '$(E_1)$ và $(E_2)$ tương đương afin nhưng KHÔNG bằng nhau (không tương đương Ơclit) vì thứ tự bán trục khác nhau.',
      '$(E_1)$ và $(E_2)$ bằng nhau (tương đương Ơclit) vì có thể đưa $(E_2)$ về cùng phương trình chính tắc $\\frac{X_1^2}{4} + \\frac{X_2^2}{9} = 1$ bằng một phép dời hình.',
      '$(E_1)$ và $(E_2)$ đồng dạng với tỉ số $k = 36$, không bằng nhau.',
      '$(E_1)$ là đường tròn trong $\\mathbb{E}^2$ còn $(E_2)$ là elip.'
    ],
    answerIndex: 1,
    explanation: 'Biến đổi $(E_2)$: $4(x_1 - 2)^2 + 9(x_2 + 1)^2 = 36 \\iff \\frac{(x_1 - 2)^2}{9} + \\frac{(x_2 + 1)^2}{4} = 1$. Thực hiện phép dời hình thuận (quay $90^\\circ$ kết hợp tịnh tiến) $X_1 = -(x_2 + 1),\\; X_2 = x_1 - 2$, ta thu được $\\frac{X_1^2}{4} + \\frac{X_2^2}{9} = 1$, trùng với phương trình chính tắc của $(E_1)$. Vậy $(E_1)$ và $(E_2)$ bằng nhau trong $\\mathbb{E}^2$.'
  },
  {
    id: 'q67',
    chapter: 2,
    section: '2.10',
    difficulty: 'medium',
    question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho mặt cầu $(S): 2x_1^2 + 2x_2^2 + 2x_3^2 - 4x_1 + 8x_2 - 12x_3 - 10 = 0$ và điểm $M_0(3, -1, 2)$. Phương tích $\\mathscr{P}(M_0)/(S)$ bằng bao nhiêu và vị trí của $M_0$ đối với $(S)$ là gì?',
    options: [
      '$\\mathscr{P}(M_0)/(S) = -26$, điểm $M_0$ nằm ở miền trong của $(S)$.',
      '$\\mathscr{P}(M_0)/(S) = -13$, điểm $M_0$ nằm ở miền trong của $(S)$.',
      '$\\mathscr{P}(M_0)/(S) = 13$, điểm $M_0$ nằm ở miền ngoài của $(S)$.',
      '$\\mathscr{P}(M_0)/(S) = -5$, điểm $M_0$ nằm trên mặt cầu $(S)$.'
    ],
    answerIndex: 1,
    explanation: 'Bắt buộc chia phương trình $(S)$ cho $2$ để chuẩn hóa hệ số của $\\sum x_i^2$ về $1$: $f(x) = x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 - 6x_3 - 5 = 0$ (tâm $I(1,-2,3)$, $R^2 = 1 + 4 + 9 + 5 = 19$). Khi đó $\\mathscr{P}(M_0)/(S) = f(3,-1,2) = 9 + 1 + 4 - 6 - 4 - 12 - 5 = -13 < 0$ (kiểm tra bằng $d^2(M_0,I)-R^2 = 6 - 19 = -13$). Vì phương tích âm nên $M_0$ nằm ở miền trong của $(S)$.'
  },
  {
    id: 'q68',
    chapter: 2,
    section: '2.10',
    difficulty: 'hard',
    question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho hai mặt cầu $(S_1): x_1^2 + x_2^2 + x_3^2 - 4x_1 + 2x_2 - 5 = 0$ và $(S_2): 3x_1^2 + 3x_2^2 + 3x_3^2 + 6x_1 - 12x_2 + 6x_3 - 9 = 0$. Khẳng định nào sau đây ĐÚNG về mặt phẳng đẳng phương $(\\Pi)$ của $(S_1)$ và $(S_2)$?',
    options: [
      '$(\\Pi): 3x_1 - 3x_2 + x_3 + 1 = 0$, và $(\\Pi)$ vuông góc với đường thẳng nối tâm $I_1I_2$.',
      '$(\\Pi): 3x_1 - 3x_2 + x_3 - 1 = 0$, và $(\\Pi)$ đi qua trung điểm của $I_1I_2$.',
      '$(\\Pi): 5x_1 - 7x_2 + 3x_3 - 2 = 0$, và $(\\Pi)$ song song với $I_1I_2$.',
      'Không tồn tại mặt phẳng đẳng phương vì hệ số bậc hai của $(S_1)$ và $(S_2)$ khác nhau.'
    ],
    answerIndex: 0,
    explanation: 'Chia $(S_2)$ cho $3$ để chuẩn hóa về hệ số bậc hai bằng $1$: $(S_2): x_1^2 + x_2^2 + x_3^2 + 2x_1 - 4x_2 + 2x_3 - 3 = 0$ (tâm $I_2(-1,2,-1)$, còn $(S_1)$ có tâm $I_1(2,-1,0) \\neq I_2$). Lấy hiệu hai phương trình đã chuẩn hóa: $(-4-2)x_1 + (2+4)x_2 + (0-2)x_3 + (-5+3) = 0 \\iff -6x_1 + 6x_2 - 2x_3 - 2 = 0 \\iff 3x_1 - 3x_2 + x_3 + 1 = 0$. Vectơ pháp tuyến $\\vec{n} = (3,-3,1) = -\\overrightarrow{I_1I_2}$, nên $(\\Pi)$ vuông góc với đường nối tâm $I_1I_2$.'
  }
];

window.AfinApp.FLASHCARDS = [
  // =========================================================
  // CHƯƠNG I: KHÔNG GIAN AFIN VÀ HÌNH HỌC AFIN (18 thẻ)
  // =========================================================
  {
    id: 'fc1',
    chapter: 1,
    tag: '§1.1 Không gian afin',
    front: 'Hai tiên đề định nghĩa Không gian afin $(A, f, V)$ là gì?',
    back: '(i) Với mọi $M \\in A$ và $\\vec{u} \\in V$, tồn tại duy nhất $N \\in A$ sao cho $\\overrightarrow{MN} = \\vec{u}$.\n(ii) Hệ thức Chasles: Với mọi $M, N, P \\in A$, ta có $\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$.',
    formula: '$\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$'
  },
  {
    id: 'fc2',
    chapter: 1,
    tag: '§1.1 Hệ điểm độc lập',
    front: 'Khi nào hệ $m+1$ điểm $A_0, A_1, \\dots, A_m$ ($m \\ge 1$) gọi là độc lập trong $A$?',
    back: 'Khi hệ $m$ vectơ $\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\dots, \\overrightarrow{A_0A_m}$ độc lập tuyến tính trong không gian vectơ nền $\\vec{A}$. Trong $\\mathbb{A}^n$, có tối đa $n+1$ điểm độc lập.',
    formula: '$m \\le n \\iff \\text{tối đa } n+1 \\text{ điểm độc lập}$'
  },
  {
    id: 'fc3',
    chapter: 1,
    tag: '§1.2 Mục tiêu afin',
    front: 'Mục tiêu afin và Tọa độ afin của điểm $X \\in \\mathbb{A}^n$ được định nghĩa như thế nào?',
    back: 'Mục tiêu afin là bộ có thứ tự $n+1$ điểm độc lập $\\{E_0; E_1, \\dots, E_n\\}$ (hoặc $\\{O; \\vec{e}_i\\}$ với $\\vec{e}_i = \\overrightarrow{E_0E_i}$). Tọa độ của $X$ là bộ tọa độ $(x_1,\\dots,x_n)$ của vectơ $\\overrightarrow{E_0X}$ đối với cơ sở nền $\\{\\vec{e}_i\\}$.',
    formula: '$\\overrightarrow{E_0X} = \\sum_{i=1}^n x_i \\overrightarrow{E_0E_i}$'
  },
  {
    id: 'fc4',
    chapter: 1,
    tag: '§1.2 Đổi mục tiêu afin',
    front: 'Công thức đổi mục tiêu afin từ $\\{E_0; E_i\\}$ sang $\\{E\'_0; E\'_i\\}$ là gì?',
    back: 'Với $C$ là ma trận chuyển từ cơ sở $\\{\\overrightarrow{E_0E_i}\\}$ sang $\\{\\overrightarrow{E\'_0E\'_i}\\}$ (hàng $i$ của $C$ là $\\overrightarrow{E\'_0E\'_i}$), $C^*$ là chuyển vị của $C$, và $[a_0]$ là cột tọa độ của $E\'_0$ trong mục tiêu cũ.',
    formula: '$[x] = C^*[x\'] + [a_0], \\quad [x\'] = (C^*)^{-1}([x] - [a_0])$'
  },
  {
    id: 'fc5',
    chapter: 1,
    tag: '§1.2 Tiêu chuẩn định thức',
    front: 'Điều kiện cần và đủ bằng định thức để $n+1$ điểm $B_0, \\dots, B_n$ trong $\\mathbb{A}^n$ độc lập?',
    back: 'Ta bổ sung cột toàn số $1$ vào bên phải ma trận tọa độ của $n+1$ điểm để lập ma trận vuông cấp $n+1$. Hệ điểm độc lập khi và chỉ khi định thức này khác $0$.',
    formula: '$\\det\\begin{pmatrix} b_{01} & \\dots & b_{0n} & 1 \\\\ \\vdots & \\ddots & \\vdots & \\vdots \\\\ b_{n1} & \\dots & b_{nn} & 1 \\end{pmatrix} \\neq 0$'
  },
  {
    id: 'fc6',
    chapter: 1,
    tag: '§1.3 Phẳng afin',
    front: 'Phương trình tham số và tổng quát của $m$-phẳng trong $\\mathbb{A}^n$ có dạng gì?',
    back: 'Phương trình tham số đi qua $A_0,\\dots,A_m$ độc lập dùng $m$ tham số $t_1,\\dots,t_m$ với ma trận hệ số có hạng $m$. Phương trình tổng quát là hệ $n-m$ phương trình tuyến tính thuần nhất/không thuần nhất có hạng bằng $n-m$.',
    formula: '$\\overrightarrow{A_0X} = \\sum_{i=1}^m t_i \\overrightarrow{A_0A_i}, \\quad \\mathrm{rank}(c_{ij})_{(n-m)\\times n} = n-m$'
  },
  {
    id: 'fc7',
    chapter: 1,
    tag: '§1.3 Vị trí tương đối',
    front: 'Phân biệt "chéo nhau hoàn toàn" và "chéo nhau không hoàn toàn" của hai phẳng $A^p, A^q$ ($p \\le q$) trong $\\mathbb{A}^n$?',
    back: 'Cả hai đều có $A^p \\cap A^q = \\emptyset$. Nếu $\\vec{V}^p \\cap \\vec{V}^q = \\{\\vec{0}\\}$ ($r=0$) thì chéo nhau hoàn toàn. Nếu $\\dim(\\vec{V}^p \\cap \\vec{V}^q) = r$ với $0 < r < p$ thì chéo nhau không hoàn toàn (khi $r = p$ thì $A^p \\parallel A^q$).',
    formula: '$A^p \\cap A^q = \\emptyset \\text{ và } 0 < r < p \\implies \\text{chéo không hoàn toàn}$'
  },
  {
    id: 'fc8',
    chapter: 1,
    tag: '§1.3 Tổng & Giao phẳng',
    front: 'Công thức số chiều của tổng $\\alpha + \\beta$ hai phẳng trong $\\mathbb{A}^n$?',
    back: 'Nếu $\\alpha \\cap \\beta \\neq \\emptyset$ thì $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha \\cap \\beta)$. Nếu $\\alpha \\cap \\beta = \\emptyset$ thì cộng thêm $1$ (do có thêm phương $\\overrightarrow{AB}$ với $A \\in \\alpha, B \\in \\beta$).',
    formula: '$\\dim(\\alpha+\\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha}\\cap\\vec{\\beta}) + \\delta$'
  },
  {
    id: 'fc9',
    chapter: 1,
    tag: '§1.4 Tâm tỉ cự',
    front: 'Định nghĩa tâm tỉ cự $G$ và trọng tâm của hệ $k$ điểm $P_1, \\dots, P_k$?',
    back: 'Với $\\sum_{i=1}^k \\lambda_i \\neq 0$, tâm tỉ cự $G$ là điểm duy nhất thỏa $\\sum \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$. Khi $\\lambda_1 = \\dots = \\lambda_k \\neq 0$, $G$ là trọng tâm của hệ điểm.',
    formula: '$\\overrightarrow{OG} = \\frac{\\sum_{i=1}^k \\lambda_i \\overrightarrow{OP_i}}{\\sum_{i=1}^k \\lambda_i}$'
  },
  {
    id: 'fc10',
    chapter: 1,
    tag: '§1.4 Tính chất tâm tỉ cự',
    front: 'Quy tắc kết hợp tâm tỉ cự (tâm tỉ cự từng phần) và điều kiện điểm thuộc $m$-phẳng?',
    back: 'Có thể thay một hệ con có tổng hệ số $\\Lambda \\neq 0$ bởi tâm tỉ cự $H$ của nó gắn hệ số $\\Lambda$. Điểm $M$ thuộc $m$-phẳng qua $P_0,\\dots,P_m$ độc lập $\\iff \\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OP_i}$ với $\\sum_{i=0}^m \\lambda_i = 1$.',
    formula: '$M \\in \\mathrm{aff}(P_0,\\dots,P_m) \\iff \\sum_{i=0}^m \\lambda_i = 1$'
  },
  {
    id: 'fc11',
    chapter: 1,
    tag: '§1.5 Tỉ số đơn',
    front: 'Các công thức hoán vị tỉ số đơn $(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$?',
    back: 'Đổi chỗ hai điểm sau thì nghịch đảo; đổi chỗ hai điểm đầu thì lấy $\\frac{k}{k-1}$; đảo ngược thứ tự cả ba điểm thì lấy $1 - k$. Trung điểm ứng với $k = -1$.',
    formula: '$(MQP) = \\frac{1}{k}, \\quad (PMQ) = \\frac{k}{k-1}, \\quad (QPM) = 1 - k$'
  },
  {
    id: 'fc12',
    chapter: 1,
    tag: '§1.5 Tập lồi & Đơn hình',
    front: 'Tập lồi và $m$-đơn hình trong không gian afin thực $\\mathbb{A}^n$ được định nghĩa ra sao?',
    back: 'Tập $X$ lồi nếu với mọi $P, Q \\in X$, đoạn $PQ$ nằm trọn trong $X$. $m$-đơn hình $S(A_0,\\dots,A_m)$ gồm các điểm $\\overrightarrow{OX} = \\sum_{i=0}^m t_i \\overrightarrow{OA_i}$ với $t_i \\ge 0$ và $\\sum_{i=0}^m t_i = 1$; mọi đơn hình đều là tập lồi.',
    formula: '$S(A_0,\\dots,A_m):\\ \\sum_{i=0}^m t_i = 1,\\ t_i \\ge 0$'
  },
  {
    id: 'fc13',
    chapter: 1,
    tag: '§1.5 Hình hộp m-chiều',
    front: 'Định nghĩa $m$-hình hộp $H(P_0, P_1, \\dots, P_m)$ và các đặc trưng tổ hợp của nó?',
    back: 'Là tập hợp các điểm $M$ thỏa $\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{P_0P_i}$ với $0 \\le \\lambda_i \\le 1$. Mọi $m$-hình hộp đều là tập lồi, có $2^m$ đỉnh (ứng với $\\lambda_i \\in \\{0, 1\\}$).',
    formula: '$H(P_0,\\dots,P_m):\\ \\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{P_0P_i},\\ 0 \\le \\lambda_i \\le 1$'
  },
  {
    id: 'fc14',
    chapter: 1,
    tag: '§1.6 Ánh xạ afin',
    front: 'Định nghĩa ánh xạ afin $f: A \\to A\'$ và tính chất xác định duy nhất?',
    back: 'Ánh xạ $f$ là afin nếu có ánh xạ tuyến tính $\\varphi: \\vec{A} \\to \\vec{A\'}$ sao cho $\\overrightarrow{f(M)f(N)} = \\varphi(\\overrightarrow{MN})$ với mọi $M, N \\in A$. Cho $n+1$ điểm độc lập ở $\\mathbb{A}^n$ và $n+1$ ảnh tùy ý ở $A\'$, có duy nhất ánh xạ afin $f$ thực hiện tương ứng đó.',
    formula: '$\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$'
  },
  {
    id: 'fc15',
    chapter: 1,
    tag: '§1.6 Phép biến đổi afin',
    front: 'Phương trình phép biến đổi afin và các bất biến cơ bản của phép biến đổi afin?',
    back: 'Trong mục tiêu cố định: $[x\'] = B[x] + [b]$ với $\\det B \\neq 0$. Phép afin biến $m$-phẳng thành $m$-phẳng, bảo toàn tính song song/cắt/chéo, bảo toàn tỉ số đơn, biến đơn hình/hình hộp $m$ chiều thành đơn hình/hình hộp $m$ chiều.',
    formula: '$[x\'] = B[x] + [b], \\quad \\det B \\neq 0$'
  },
  {
    id: 'fc16',
    chapter: 1,
    tag: '§1.7 Hình học afin',
    front: 'Hình học afin nghiên cứu gì? Hãy kể tên các khái niệm afin và phi-afin.',
    back: 'Nghiên cứu các bất biến của nhóm biến đổi afin $\\mathscr{A}^n$. Khái niệm afin: điểm, đường thẳng, trung điểm, trọng tâm, trung tuyến, hình bình hành, tỉ số đơn, elip/hypebol/parabol. Phi-afin: độ dài, góc, vuông góc, đường cao, phân giác, hình vuông, đường tròn.',
    formula: '$H_1 \\stackrel{\\mathscr{A}}{\\sim} H_2 \\iff \\exists f \\in \\mathscr{A}^n: f(H_1) = H_2$'
  },
  {
    id: 'fc17',
    chapter: 1,
    tag: '§1.8 Tâm & Điểm kì dị',
    front: 'Cách tìm tâm và điểm kì dị của siêu mặt bậc hai $(S): [x]^*A[x] + 2[a]^*[x] + a_0 = 0$?',
    back: 'Tọa độ tâm là nghiệm của $A[x] + [a] = 0$. $(S)$ có tâm duy nhất khi $\\det A \\neq 0$, vô tâm khi $\\det A = 0$. Điểm $I$ là điểm kì dị nếu $I$ vừa là tâm vừa nằm trên $(S)$.',
    formula: '$A[x] + [a] = 0 \\quad (\\text{có tâm duy nhất} \\iff \\det A \\neq 0)$'
  },
  {
    id: 'fc18',
    chapter: 1,
    tag: '§1.8 Phương tiệm cận & Kính',
    front: 'Phương tiệm cận và Siêu phẳng kính liên hợp với phương $\\vec{c}$ của $(S)$ được xác định ra sao?',
    back: '$\\vec{c} \\neq \\vec{0}$ là phương tiệm cận nếu $[c]^* A [c] = 0$. Nếu $\\vec{c}$ không là phương tiệm cận, tập trung điểm các dây cung song song $\\vec{c}$ nằm trên siêu phẳng kính $[c]^*(A[x] + [a]) = 0$.',
    formula: '$[c]^*(A[x] + [a]) = 0 \\quad (\\text{với } [c]^*A[c] \\neq 0)$'
  },

  // =========================================================
  // CHƯƠNG II: KHÔNG GIAN ƠCLIT VÀ HÌNH HỌC ƠCLIT (18 thẻ)
  // =========================================================
  {
    id: 'fc19',
    chapter: 2,
    tag: '§2.1 Tích vô hướng',
    front: 'Không gian vectơ Ơclit $\\mathbb{V}_E^n$ là gì? Hệ thức liên hệ mô-đun và góc?',
    back: 'Là không gian vectơ thực hữu hạn chiều được trang bị một tích vô hướng $\\vec{a}\\cdot\\vec{b}$. Mô-đun $|\\vec{a}| = \\sqrt{\\vec{a}^2}$, và $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos(\\widehat{\\vec{a},\\vec{b}})$. Hai vectơ trực giao $\\iff \\vec{a}\\cdot\\vec{b} = 0$.',
    formula: '$|\\vec{a}| = \\sqrt{\\vec{a}^2}, \\quad \\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0$'
  },
  {
    id: 'fc20',
    chapter: 2,
    tag: '§2.1 Tích có hướng & hỗn hợp',
    front: 'Ý nghĩa hình học của tích có hướng $\\vec{a}\\wedge\\vec{b}$ và tích hỗn hợp $(\\vec{a},\\vec{b},\\vec{c})$ trong $\\mathbb{V}_E^3$?',
    back: '$|\\vec{a}\\wedge\\vec{b}|$ bằng diện tích hình bình hành dựng trên $\\vec{a},\\vec{b}$. $|(\\vec{a},\\vec{b},\\vec{c})| = |(\\vec{a}\\wedge\\vec{b})\\cdot\\vec{c}|$ bằng thể tích khối hộp dựng trên $\\vec{a},\\vec{b},\\vec{c}$ (tứ diện bằng $\\frac{1}{6}$). Ba vectơ đồng phẳng $\\iff (\\vec{a},\\vec{b},\\vec{c})=0$.',
    formula: '$S_{\\square} = |\\vec{a} \\wedge \\vec{b}|, \\quad V_{\\text{hộp}} = |(\\vec{a}, \\vec{b}, \\vec{c})|$'
  },
  {
    id: 'fc21',
    chapter: 2,
    tag: '§2.1 Ma trận Gram',
    front: 'Định nghĩa Ma trận Gram $G(\\vec{a}_1, \\dots, \\vec{a}_m)$ và ý nghĩa định thức của nó?',
    back: 'Ma trận Gram có phần tử $g_{ij} = \\vec{a}_i \\cdot \\vec{a}_j$. Hệ vectơ độc lập tuyến tính $\\iff \\det G > 0$. Định thức $\\det G$ bằng bình phương thể tích $m$-chiều của khối hộp dựng trên các vectơ đó.',
    formula: '$G = [\\vec{a}_i \\cdot \\vec{a}_j], \\quad \\text{ĐLTT} \\iff \\det G > 0$'
  },
  {
    id: 'fc22',
    chapter: 2,
    tag: '§2.2 Mục tiêu trực chuẩn',
    front: 'Mục tiêu trực chuẩn và đặc trưng của ma trận chuyển giữa hai mục tiêu trực chuẩn?',
    back: 'Mục tiêu $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ trực chuẩn nếu $\\vec{e}_i\\cdot\\vec{e}_j = \\delta_{ij}$. Ma trận chuyển $C$ giữa hai cơ sở trực chuẩn là ma trận trực giao: $C^* C = I_n$, $C^{-1} = C^*$, $\\det C = \\pm 1$.',
    formula: '$\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}, \\quad C^* C = I_n$'
  },
  {
    id: 'fc23',
    chapter: 2,
    tag: '§2.2 Khoảng cách 2 điểm',
    front: 'Công thức khoảng cách giữa hai điểm $M(x_i)$ và $N(y_i)$ trong mục tiêu trực chuẩn của $\\mathbb{E}^n$?',
    back: 'Khoảng cách $d(M,N) = |\\overrightarrow{MN}| = \\sqrt{\\overrightarrow{MN}^2}$. Trong mục tiêu trực chuẩn, tích vô hướng $\\vec{a}\\cdot\\vec{b} = \\sum_{i=1}^n a_i b_i$, từ đó có công thức tọa độ.',
    formula: '$d(M, N) = \\sqrt{\\sum_{i=1}^n (y_i - x_i)^2}$'
  },
  {
    id: 'fc24',
    chapter: 2,
    tag: '§2.3 Vuông góc & Bù vuông góc',
    front: 'Phân biệt hai phẳng $\\alpha, \\beta$ vuông góc và bù vuông góc trong $\\mathbb{E}^n$?',
    back: '$\\alpha \\perp \\beta \\iff \\vec{\\alpha} \\perp \\vec{\\beta}$ (khi đó $|\\alpha \\cap \\beta| \\le 1$). Chúng bù vuông góc nếu thêm $\\vec{\\alpha} \\oplus \\vec{\\beta} = \\vec{\\mathbb{E}}^n$ (tức $\\dim\\alpha + \\dim\\beta = n$), khi đó $\\alpha \\cap \\beta$ là một điểm duy nhất.',
    formula: '$\\alpha \\perp \\beta \\text{ bù nhau} \\iff \\vec{\\alpha} \\oplus^{\\perp} \\vec{\\beta} = \\vec{\\mathbb{E}}^n$'
  },
  {
    id: 'fc25',
    chapter: 2,
    tag: '§2.4 Khoảng cách siêu phẳng',
    front: 'Công thức khoảng cách từ điểm $I(x_1^0,\\dots,x_n^0)$ đến siêu phẳng $\\alpha: \\sum_{i=1}^n a_i x_i + a_0 = 0$ trong $\\mathbb{E}^n$?',
    back: 'Sử dụng mục tiêu trực chuẩn với vectơ pháp tuyến $\\vec{n} = (a_1,\\dots,a_n)$. Nếu biết hình chiếu vuông góc $J$ của $I$ lên $\\alpha$, ta luôn có $d(I, \\alpha) = d(I, J)$.',
    formula: '$d(I, \\alpha) = \\frac{|\\sum_{i=1}^n a_i x_i^0 + a_0|}{\\sqrt{\\sum_{i=1}^n a_i^2}}$'
  },
  {
    id: 'fc26',
    chapter: 2,
    tag: '§2.4 Khoảng cách trong E³',
    front: 'Công thức khoảng cách từ điểm $M$ đến đường thẳng $AB$ và giữa hai đường chéo nhau $\\Delta_1, \\Delta_2$ trong $\\mathbb{E}^3$?',
    back: 'Dựa trên diện tích hình bình hành và thể tích hình hộp trong $\\mathbb{E}^3$: chiều cao bằng diện tích chia cạnh đáy, hoặc thể tích chia diện tích đáy.',
    formula: '$d(M, AB) = \\frac{|\\overrightarrow{AB} \\wedge \\overrightarrow{AM}|}{|\\overrightarrow{AB}|}, \\quad d(\\Delta_1, \\Delta_2) = \\frac{|(\\vec{a}_1, \\vec{a}_2, \\overrightarrow{M_1M_2})|}{|\\vec{a}_1 \\wedge \\vec{a}_2|}$'
  },
  {
    id: 'fc27',
    chapter: 2,
    tag: '§2.4 Đường vuông góc chung',
    front: 'Cách tìm khoảng cách giữa điểm $I$ đến $m$-phẳng $\\alpha$ bất kì và giữa hai phẳng chéo hoàn toàn $\\alpha, \\beta$ trong $\\mathbb{E}^n$?',
    back: 'Cách 1: Lập phẳng bù vuông góc (cho điểm) hoặc tìm đoạn vuông góc chung $IJ$ ($\\overrightarrow{IJ} \\perp \\vec{\\alpha}, \\vec{\\beta}$). Cách 2: Dùng tỉ số định thức Gram.',
    formula: '$d^2(I, \\alpha) = \\frac{\\det G(\\vec{u}_1,\\dots,\\vec{u}_m, \\overrightarrow{SI})}{\\det G(\\vec{u}_1,\\dots,\\vec{u}_m)}$'
  },
  {
    id: 'fc28',
    chapter: 2,
    tag: '§2.5 Góc vectơ & đường thẳng',
    front: 'Phân biệt công thức góc giữa hai vectơ và góc giữa hai đường thẳng trong $\\mathbb{E}^n$?',
    back: 'Góc giữa hai vectơ $\\vec{u}, \\vec{v}$ có thể tù ($0 \\le \\varphi \\le \\pi$). Góc giữa hai đường thẳng có VTCP $\\vec{a}, \\vec{b}$ không vượt quá góc vuông ($0 \\le \\psi \\le \\frac{\\pi}{2}$) nên lấy trị tuyệt đối tích vô hướng.',
    formula: '$\\cos(\\vec{u},\\vec{v}) = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}, \\quad \\cos(d_1,d_2) = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}||\\vec{b}|}$'
  },
  {
    id: 'fc29',
    chapter: 2,
    tag: '§2.5 Góc đường thẳng & siêu phẳng',
    front: 'Công thức tính góc $\\theta$ giữa đường thẳng $d$ (VTCP $\\vec{u}$) và siêu phẳng $\\beta$ (VTPT $\\vec{n}$) trong $\\mathbb{E}^n$?',
    back: 'Nếu $d \\not\\perp \\beta$, lấy $d\' \\perp \\beta$ và gọi $\\varphi$ là góc giữa $d$ và $d\'$, khi đó $\\theta = \\frac{\\pi}{2} - \\varphi \\in [0, \\frac{\\pi}{2}]$, suy ra $\\sin\\theta = \\cos\\varphi$.',
    formula: '$\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}, \\quad 0 \\le \\theta \\le \\frac{\\pi}{2}$'
  },
  {
    id: 'fc30',
    chapter: 2,
    tag: '§2.6 Ánh xạ đẳng cự',
    front: 'Hai cách phát biểu tương đương của ánh xạ đẳng cự $f: E \\to E\'$?',
    back: '(1) $f$ là ánh xạ afin có ánh xạ tuyến tính liên kết $\\varphi$ là ánh xạ tuyến tính trực giao.\n(2) $f$ bảo toàn khoảng cách giữa hai điểm bất kì: $d(f(M), f(N)) = d(M, N),\\ \\forall M, N \\in E$.',
    formula: '$f \\text{ đẳng cự} \\iff d(f(M), f(N)) = d(M, N)\\ \\forall M, N$'
  },
  {
    id: 'fc31',
    chapter: 2,
    tag: '§2.6 Phép dời hình',
    front: 'Phương trình và phân loại phép dời hình (biến đổi đẳng cự) $f: \\mathbb{E}^n \\to \\mathbb{E}^n$?',
    back: 'Trong mục tiêu trực chuẩn, $f$ có dạng $[x\'] = A[x] + [b]$ với $A^* A = I_n$ ($A$ trực giao). Nếu $\\det A = 1$: phép dời hình loại 1 (thuận); nếu $\\det A = -1$: phép dời hình loại 2 (nghịch).',
    formula: '$[x\'] = A[x] + [b], \\quad A^* A = I_n, \\quad \\det A = \\pm 1$'
  },
  {
    id: 'fc32',
    chapter: 2,
    tag: '§2.6 Dời hình trong E²',
    front: 'Phân loại đầy đủ mọi phép dời hình trong mặt phẳng $\\mathbb{E}^2$?',
    back: 'Loại 1 ($\\det A = 1$): Phép tịnh tiến (nếu $A = I_2$), hoặc phép quay quanh điểm kép duy nhất (nếu $A \\neq I_2$, chính là tích phép tịnh tiến và phép quay).\nLoại 2 ($\\det A = -1$): Phép đối xứng trục (nếu $b_1 = 0$ trong dạng chuẩn) hoặc phép đối xứng trượt (đối xứng trục hợp thành với tịnh tiến dọc trục).',
    formula: '$A \\in \\left\\{ I_2,\\ R_\\varphi,\\ \\mathrm{diag}(1, -1) \\right\\}$'
  },
  {
    id: 'fc33',
    chapter: 2,
    tag: '§2.7 Hình học Ơclit',
    front: 'Mối quan hệ giữa Hình học afin, Hình học đồng dạng và Hình học Ơclit trên $\\mathbb{E}^n$?',
    back: 'Vì $\\mathscr{D}^n \\subset \\mathscr{G}^n \\subset \\mathscr{A}^n$, mọi định lí/tính chất afin đều là tính chất đồng dạng và Ơclit, nhưng chiều ngược lại không đúng. Phương pháp hình tương đương afin dùng kết quả Ơclit (vd: tam giác đều) để giải bài toán afin.',
    formula: '$\\mathscr{D}^n \\subset \\mathscr{G}^n \\subset \\mathscr{A}^n$'
  },
  {
    id: 'fc34',
    chapter: 2,
    tag: '§2.8 Phép đồng dạng',
    front: 'Định nghĩa phép đồng dạng tỉ số $k > 0$ và biểu diễn tọa độ trong mục tiêu trực chuẩn?',
    back: '$f: \\mathbb{E}^n \\to \\mathbb{E}^n$ bảo toàn tỉ số khoảng cách $d(f(M), f(N)) = k\\,d(M, N)$. Mọi phép đồng dạng đều là phép biến đổi afin; ma trận $B$ của nó thỏa $B^* B = k^2 I_n$, và bảo toàn góc giữa các phẳng.',
    formula: '$d(M\', N\') = k\\,d(M, N) \\iff B^* B = k^2 I_n$'
  },
  {
    id: 'fc35',
    chapter: 2,
    tag: '§2.9 Siêu mặt bậc hai Eⁿ',
    front: 'Phương pháp đưa siêu mặt bậc hai $(S)$ về dạng chính tắc trong $\\mathbb{E}^n$ và khái niệm phương chính?',
    back: 'Dùng phép biến đổi trực giao $[x] = B[x\']$ ($B$ trực giao gồm các vectơ riêng trực chuẩn hóa của $A$) để chéo hóa $A$ thành $\\mathrm{diag}(\\lambda_1,\\dots,\\lambda_r, 0,\\dots,0)$, rồi tịnh tiến/xoay nốt các biến bậc nhất. Các vectơ riêng của $A$ gọi là các phương chính.',
    formula: '$A[c] = \\lambda [c], \\quad B^* A B = \\mathrm{diag}(\\lambda_1, \\dots, \\lambda_n)$'
  },
  {
    id: 'fc36',
    chapter: 2,
    tag: '§2.10 Siêu cầu & Đẳng phương',
    front: 'Siêu cầu tổng quát, phương tích của điểm $M_0$ và siêu phẳng đẳng phương trong $\\mathbb{E}^n$?',
    back: 'Siêu cầu $(S): \\sum x_i^2 + 2\\sum a_i x_i + a_0 = 0$ thực khi $\\sum a_i^2 - a_0 > 0$. Phương tích $\\mathscr{P}(M_0)/(S) = f(x^0) = \\overrightarrow{M_0M_1}\\cdot\\overrightarrow{M_0M_2}$. Siêu phẳng đẳng phương $f_1(x) - f_2(x) = 0$ vuông góc với đường nối hai tâm.',
    formula: '$\\mathscr{P}(M_0)/(S) = f(x_1^0,\\dots,x_n^0) = \\overline{M_0M_1}\\cdot\\overline{M_0M_2}$'
  }
];
