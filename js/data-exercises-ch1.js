window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};

/* =========================================================
   CHƯƠNG I: KHÔNG GIAN AFIN VÀ HÌNH HỌC AFIN (§1.1 - §1.8)
   48 bài tập củng cố (6 bài/mục × 8 mục) bám sát SGK Nguyễn Mộng Hy
   & chuẩn đề thi ĐHSP TP.HCM
   ========================================================= */

window.AfinApp.LESSON_EXERCISES['1.1'] = [
  {
    id: 'prac-1.1-1',
    level: 'basic',
    title: 'Tiêu chuẩn điểm gốc tùy ý cho hệ điểm độc lập',
    source: 'SGK Bài 1.1',
    statement: '<p>Cho $m+1$ điểm $A_0, A_1, \\dots, A_m$ trong không gian afin $\\mathbf{A}$. Chứng minh rằng hệ điểm $A_0, A_1, \\dots, A_m$ độc lập khi và chỉ khi với một điểm $O \\in \\mathbf{A}$ tùy ý, từ hệ thức</p>$$\\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OA_i} = \\vec{0} \\quad \\text{và} \\quad \\sum_{i=0}^{m} \\lambda_i = 0$$<p>luôn suy ra $\\lambda_0 = \\lambda_1 = \\dots = \\lambda_m = 0$.</p>',
    quickCheck: null,
    hints: [
      'Từ giả thiết $\\sum_{i=0}^{m} \\lambda_i = 0$, biểu diễn $\\lambda_0 = -\\sum_{i=1}^{m} \\lambda_i$.',
      'Thế $\\lambda_0$ vào $\\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ và dùng hệ thức $\\overrightarrow{OA_i} - \\overrightarrow{OA_0} = \\overrightarrow{A_0A_i}$.'
    ],
    solution: '<p><strong>Chiều thuận ($\\Rightarrow$):</strong> Giả sử $A_0, A_1, \\dots, A_m$ độc lập, tức là hệ $m$ vectơ $\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$ độc lập tuyến tính.</p><p>Xét điểm $O \\in \\mathbf{A}$ bất kỳ và các số thực $\\lambda_0, \\dots, \\lambda_m$ thỏa mãn $\\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ và $\\sum_{i=0}^{m} \\lambda_i = 0$. Khi đó $\\lambda_0 = -\\sum_{i=1}^{m} \\lambda_i$. Thay vào đẳng thức vectơ:</p>$$\\left(-\\sum_{i=1}^{m} \\lambda_i\\right)\\overrightarrow{OA_0} + \\sum_{i=1}^{m} \\lambda_i \\overrightarrow{OA_i} = \\vec{0} \\iff \\sum_{i=1}^{m} \\lambda_i \\left(\\overrightarrow{OA_i} - \\overrightarrow{OA_0}\\right) = \\vec{0} \\iff \\sum_{i=1}^{m} \\lambda_i \\overrightarrow{A_0A_i} = \\vec{0}.$$<p>Vì các vectơ $\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}$ độc lập tuyến tính nên $\\lambda_1 = \\dots = \\lambda_m = 0$, kéo theo $\\lambda_0 = -\\sum_{i=1}^{m} \\lambda_i = 0$.</p><p><strong>Chiều đảo ($\\Leftarrow$):</strong> Giả sử điều kiện ở đề bài đúng với điểm $O$ nào đó. Nếu có $\\sum_{i=1}^{m} \\lambda_i \\overrightarrow{A_0A_i} = \\vec{0}$, đặt thêm $\\lambda_0 = -\\sum_{i=1}^{m} \\lambda_i$ thì ta có $\\sum_{i=0}^{m} \\lambda_i = 0$ và:</p>$$\\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OA_i} = \\sum_{i=1}^{m} \\lambda_i \\left(\\overrightarrow{OA_i} - \\overrightarrow{OA_0}\\right) = \\sum_{i=1}^{m} \\lambda_i \\overrightarrow{A_0A_i} = \\vec{0}.$$<p>Theo giả thiết suy ra $\\lambda_0 = \\lambda_1 = \\dots = \\lambda_m = 0$. Vậy $\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$ độc lập tuyến tính, tức hệ $A_0, \\dots, A_m$ độc lập.</p>'
  },
  {
    id: 'prac-1.1-2',
    level: 'basic',
    title: 'Kiểm tra tính độc lập của 4 điểm trong $\\mathbf{A}^3$ bằng định thức',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong không gian afin $\\mathbf{A}^3$, cho 4 điểm $A_0(1, 2, -1)$, $A_1(2, 0, 1)$, $A_2(0, 3, 1)$, $A_3(3, 1, 2)$. Tính định thức $D = \\det(\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3})$ (xếp tọa độ các vectơ theo hàng) để kết luận tính độc lập của 4 điểm này.</p>',
    quickCheck: {
      placeholder: 'VD: -5',
      accept: ['-11'],
      displayAnswer: '$D = -11 \\neq 0$ (hệ 4 điểm độc lập)'
    },
    hints: [
      'Tính tọa độ 3 vectơ xuất phát từ $A_0$: $\\overrightarrow{A_0A_i} = A_i - A_0$.',
      'Khai triển định thức cấp 3 theo hàng thứ nhất hoặc dùng quy tắc Sarrus.'
    ],
    solution: '<p><strong>Bước 1:</strong> Tính tọa độ các vectơ xuất phát từ $A_0$:</p>$$\\overrightarrow{A_0A_1} = (1, -2, 2), \\qquad \\overrightarrow{A_0A_2} = (-1, 1, 2), \\qquad \\overrightarrow{A_0A_3} = (2, -1, 3).$$<p><strong>Bước 2:</strong> Lập và tính định thức $D$:</p>$$D = \\det \\begin{pmatrix} 1 & -2 & 2 \\\\ -1 & 1 & 2 \\\\ 2 & -1 & 3 \\end{pmatrix} = 1(3 + 2) - (-2)(-3 - 4) + 2(1 - 2) = 5 - 14 - 2 = -11.$$<p><strong>Kết luận:</strong> Vì $D = -11 \\neq 0$ nên ba vectơ $\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3}$ độc lập tuyến tính, do đó 4 điểm $A_0, A_1, A_2, A_3$ độc lập.</p>'
  },
  {
    id: 'prac-1.1-3',
    level: 'intermediate',
    title: 'Tìm tham số để 4 điểm phụ thuộc trong $\\mathbf{A}^3$',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong không gian afin $\\mathbf{A}^3$, xét 4 điểm $A_0(1, 0, 2)$, $A_1(2, 1, 0)$, $A_2(0, 2, 1)$, $A_3(4, 1, m)$. Tìm giá trị của tham số $m$ để 4 điểm $A_0, A_1, A_2, A_3$ phụ thuộc (tức đồng phẳng).</p>',
    quickCheck: {
      placeholder: 'VD: 3',
      accept: ['-2', 'm=-2'],
      displayAnswer: '$m = -2$'
    },
    hints: [
      'Hệ 4 điểm phụ thuộc khi và chỉ khi 3 vectơ $\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3}$ phụ thuộc tuyến tính.',
      'Giải phương trình $\\det(\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3}) = 0$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Tính tọa độ các vectơ từ gốc $A_0$:</p>$$\\overrightarrow{A_0A_1} = (1, 1, -2), \\qquad \\overrightarrow{A_0A_2} = (-1, 2, -1), \\qquad \\overrightarrow{A_0A_3} = (3, 1, m - 2).$$<p><strong>Bước 2:</strong> Tính định thức:</p>$$D = \\det \\begin{pmatrix} 1 & 1 & -2 \\\\ -1 & 2 & -1 \\\\ 3 & 1 & m - 2 \\end{pmatrix} = 1\\bigl[2(m-2) + 1\\bigr] - 1\\bigl[-(m-2) + 3\\bigr] - 2(-1 - 6)$$<p>$$= (2m - 3) - (-m + 5) + 14 = 3m + 6.$$<p><strong>Bước 3:</strong> Hệ 4 điểm phụ thuộc $\\iff D = 0 \\iff 3m + 6 = 0 \\iff m = -2$.</p>'
  },
  {
    id: 'prac-1.1-4',
    level: 'intermediate',
    title: 'Hệ thức vectơ xác định hình bình hành trong $\\mathbf{A}^3$',
    source: 'SGK Bài 1.2',
    statement: '<p>Trong $\\mathbf{A}^3$ với mục tiêu cho trước, cho ba điểm $A(1, -2, 3)$, $B(4, 1, 0)$, $C(2, 5, -1)$. Tìm tọa độ đỉnh $D$ sao cho $\\overrightarrow{AB} = \\overrightarrow{DC}$ (tức $ABCD$ là hình bình hành).</p>',
    quickCheck: {
      placeholder: 'VD: (1,2,3)',
      accept: ['(-1,2,2)', '-1,2,2'],
      displayAnswer: '$D(-1, 2, 2)$'
    },
    hints: [
      'Sử dụng $\\overrightarrow{DC} = \\overrightarrow{OC} - \\overrightarrow{OD} = \\overrightarrow{AB}$.',
      'Suy ra tọa độ $D = A + C - B$.'
    ],
    solution: '<p>Ta có $\\overrightarrow{AB} = (4 - 1, 1 - (-2), 0 - 3) = (3, 3, -3)$.</p><p>Gọi $D(x_1, x_2, x_3)$. Điều kiện $\\overrightarrow{DC} = \\overrightarrow{AB}$ tương đương với:</p>$$\\begin{cases} 2 - x_1 = 3 \\\\ 5 - x_2 = 3 \\\\ -1 - x_3 = -3 \\end{cases} \\iff \\begin{cases} x_1 = -1 \\\\ x_2 = 2 \\\\ x_3 = 2. \\end{cases}$$<p>Vậy tọa độ cần tìm là $D(-1, 2, 2)$.</p>'
  },
  {
    id: 'prac-1.1-5',
    level: 'intermediate',
    title: 'Chứng minh tiêu chuẩn định thức bổ sung cột $1$ (Đề ĐHSP 2026)',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong $\\mathbf{A}^n$ với mục tiêu cho trước, cho $n+1$ điểm $B_0, B_1, \\dots, B_n$ có tọa độ $B_i(b_{i1}, b_{i2}, \\dots, b_{in})$ với $i = 0, 1, \\dots, n$. Chứng minh rằng hệ $n+1$ điểm $B_0, B_1, \\dots, B_n$ độc lập khi và chỉ khi</p>$$\\Delta = \\det \\begin{pmatrix} b_{01} & b_{02} & \\dots & b_{0n} & 1 \\\\ b_{11} & b_{12} & \\dots & b_{1n} & 1 \\\\ \\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\ b_{n1} & b_{n2} & \\dots & b_{nn} & 1 \\end{pmatrix} \\neq 0.$$',
    quickCheck: null,
    hints: [
      'Lấy hàng $1$ (tương ứng với $B_0$) trừ vào từng hàng $2, 3, \\dots, n+1$.',
      'Khai triển định thức thu được theo cột cuối cùng (cột thứ $n+1$).'
    ],
    solution: '<p><strong>Bước 1:</strong> Trong định thức $\\Delta$, lấy hàng $1$ trừ lần lượt vào các hàng $2, 3, \\dots, n+1$ (phép biến đổi sơ cấp này giữ nguyên giá trị $\\Delta$):</p>$$\\Delta = \\det \\begin{pmatrix} b_{01} & b_{02} & \\dots & b_{0n} & 1 \\\\ b_{11}-b_{01} & b_{12}-b_{02} & \\dots & b_{1n}-b_{0n} & 0 \\\\ \\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\ b_{n1}-b_{01} & b_{n2}-b_{02} & \\dots & b_{nn}-b_{0n} & 0 \\end{pmatrix}.$$<p><strong>Bước 2:</strong> Khai triển Laplace theo cột cuối cùng (chỉ có phần tử ở hàng $1$, cột $n+1$ bằng $1 \\neq 0$):</p>$$\\Delta = (-1)^{1+(n+1)} \\cdot 1 \\cdot \\det \\begin{pmatrix} b_{11}-b_{01} & \\dots & b_{1n}-b_{0n} \\\\ \\vdots & \\ddots & \\vdots \\\\ b_{n1}-b_{01} & \\dots & b_{nn}-b_{0n} \\end{pmatrix} = (-1)^n \\det(\\overrightarrow{B_0B_1}, \\dots, \\overrightarrow{B_0B_n}).$$<p><strong>Bước 3:</strong> Hệ $B_0, B_1, \\dots, B_n$ độc lập $\\iff$ $n$ vectơ $\\overrightarrow{B_0B_1}, \\dots, \\overrightarrow{B_0B_n}$ độc lập tuyến tính $\\iff \\det(\\overrightarrow{B_0B_1}, \\dots, \\overrightarrow{B_0B_n}) \\neq 0 \\iff \\Delta \\neq 0$.</p>'
  },
  {
    id: 'prac-1.1-6',
    level: 'advanced',
    title: 'Tính độc lập của hệ trung điểm các cạnh đa giác afin',
    source: 'Nâng cao ĐHSP',
    statement: '<p>Trong không gian afin $\\mathbf{A}$, cho $n+1$ điểm độc lập $A_0, A_1, \\dots, A_n$ ($n \\ge 2$). Gọi $M_i$ là trung điểm của đoạn $A_i A_{i+1}$ với $i = 0, 1, \\dots, n-1$, và $M_n$ là trung điểm của đoạn $A_n A_0$. Chứng minh rằng hệ $n+1$ điểm $M_0, M_1, \\dots, M_n$ độc lập khi và chỉ khi $n$ là số chẵn.</p>',
    quickCheck: null,
    hints: [
      'Dùng tiêu chuẩn điểm gốc $O$ tùy ý: giả sử $\\sum_{i=0}^{n} \\lambda_i \\overrightarrow{OM_i} = \\vec{0}$ với $\\sum_{i=0}^{n} \\lambda_i = 0$.',
      'Thay $\\overrightarrow{OM_i} = \\frac{1}{2}(\\overrightarrow{OA_i} + \\overrightarrow{OA_{i+1}})$ (quy ước $A_{n+1} = A_0$), gom hệ số theo $\\overrightarrow{OA_i}$ và dùng tính độc lập của $A_0, \\dots, A_n$.'
    ],
    solution: '<p>Lấy $O \\in \\mathbf{A}$ tùy ý và quy ước chỉ số theo modulo $n+1$ ($A_{n+1} \\equiv A_0$, $\\lambda_{-1} \\equiv \\lambda_n$). Vì $M_i$ là trung điểm $A_i A_{i+1}$ nên $\\overrightarrow{OM_i} = \\frac{1}{2}(\\overrightarrow{OA_i} + \\overrightarrow{OA_{i+1}})$.</p><p>Xét hệ thức $\\sum_{i=0}^{n} \\lambda_i \\overrightarrow{OM_i} = \\vec{0}$ với $\\sum_{i=0}^{n} \\lambda_i = 0$. Thay biểu thức $\\overrightarrow{OM_i}$ vào ta được:</p>$$\\sum_{i=0}^{n} \\frac{\\lambda_i + \\lambda_{i-1}}{2} \\overrightarrow{OA_i} = \\vec{0}.$$<p>Nhận xét tổng các hệ số của $\\overrightarrow{OA_i}$ bằng $\\sum_{i=0}^{n} \\frac{\\lambda_i + \\lambda_{i-1}}{2} = \\sum_{i=0}^{n} \\lambda_i = 0$. Vì $A_0, \\dots, A_n$ độc lập nên theo tiêu chuẩn điểm gốc tùy ý:</p>$$\\lambda_i + \\lambda_{i-1} = 0 \\quad (\\forall i = 0, 1, \\dots, n).$$<p>Từ đó $\\lambda_k = (-1)^k \\lambda_0$ với mọi $k = 0, 1, \\dots, n$, và phương trình cuối $\\lambda_0 + \\lambda_n = 0$ trở thành $\\bigl(1 + (-1)^n\\bigr)\\lambda_0 = 0$.</p><ul><li><strong>Nếu $n$ chẵn:</strong> $(-1)^n = 1 \\implies 2\\lambda_0 = 0 \\implies \\lambda_0 = 0 \\implies \\lambda_0 = \\lambda_1 = \\dots = \\lambda_n = 0$. Vậy $M_0, \\dots, M_n$ độc lập.</li><li><strong>Nếu $n$ lẻ:</strong> $(-1)^n = -1$ và $n+1$ chẵn. Chọn $\\lambda_k = (-1)^k$ ($k = 0, \\dots, n$), khi đó $\\sum_{k=0}^{n} \\lambda_k = 0$ và $\\lambda_i + \\lambda_{i-1} = 0$ với mọi $i$, suy ra $\\sum_{i=0}^{n} (-1)^i \\overrightarrow{OM_i} = \\vec{0}$ dù các hệ số khác $0$. Vậy $M_0, \\dots, M_n$ phụ thuộc.</li></ul>'
  }
];

window.AfinApp.LESSON_EXERCISES['1.2'] = [
  {
    id: 'prac-1.2-1',
    level: 'basic',
    title: 'Tính tọa độ điểm trong mục tiêu mới ở $\\mathbf{A}^2$',
    source: 'SGK Bài 1.4',
    statement: '<p>Trong $\\mathbf{A}^2$ với mục tiêu $\\mathscr{R} = \\{O; \\vec{e}_1, \\vec{e}_2\\}$, xét mục tiêu mới $\\mathscr{R}\' = \\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$ biết $O\'(2, -1)$, $\\vec{e}\'_1 = \\vec{e}_1 + 2\\vec{e}_2$ và $\\vec{e}\'_2 = -\\vec{e}_1 + \\vec{e}_2$. Cho điểm $M$ có tọa độ trong $\\mathscr{R}$ là $(3, 4)$. Tìm tọa độ $(x\'_1, x\'_2)$ của $M$ trong mục tiêu $\\mathscr{R}\'$.</p>',
    quickCheck: {
      placeholder: 'VD: (1,2)',
      accept: ['(2,1)', '2,1'],
      displayAnswer: '$(2, 1)$'
    },
    hints: [
      'Viết công thức đổi mục tiêu $\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = C \\begin{pmatrix} x\'_1 \\\\ x\'_2 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$ với cột của $C$ là tọa độ $\\vec{e}\'_1, \\vec{e}\'_2$.',
      'Thay $(x_1, x_2) = (3, 4)$ và giải hệ hai phương trình tuyến tính tìm $(x\'_1, x\'_2)$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Lập công thức đổi mục tiêu từ $\\mathscr{R}$ sang $\\mathscr{R}\'$:</p>$$\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} 1 & -1 \\\\ 2 & 1 \\end{pmatrix}\\begin{pmatrix} x\'_1 \\\\ x\'_2 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix} \\iff \\begin{cases} x_1 = x\'_1 - x\'_2 + 2 \\\\ x_2 = 2x\'_1 + x\'_2 - 1. \\end{cases}$$<p><strong>Bước 2:</strong> Thay tọa độ $M(3, 4)$ vào hệ:</p>$$\\begin{cases} x\'_1 - x\'_2 + 2 = 3 \\\\ 2x\'_1 + x\'_2 - 1 = 4 \\end{cases} \\iff \\begin{cases} x\'_1 - x\'_2 = 1 \\\\ 2x\'_1 + x\'_2 = 5. \\end{cases}$$<p>Cộng hai phương trình được $3x\'_1 = 6 \\implies x\'_1 = 2$, suy ra $x\'_2 = 1$. Vậy tọa độ của $M$ trong $\\mathscr{R}\'$ là $(2, 1)$.</p>'
  },
  {
    id: 'prac-1.2-2',
    level: 'basic',
    title: 'Tọa độ trọng tâm trong mục tiêu afin gắn với tam giác',
    source: 'SGK Bài 1.5',
    statement: '<p>Cho tam giác $ABC$ trong mặt phẳng afin $\\mathbf{A}^2$. Xét mục tiêu afin $\\mathscr{R} = \\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$. Gọi $G$ là trọng tâm tam giác $ABC$. Tìm tọa độ của $G$ trong mục tiêu $\\mathscr{R}$.</p>',
    quickCheck: {
      placeholder: 'VD: (1/2,1/2)',
      accept: ['(1/3,1/3)', '1/3,1/3'],
      displayAnswer: '$G\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$'
    },
    hints: [
      'Dùng định nghĩa trọng tâm $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.',
      'Biểu diễn $\\overrightarrow{AG}$ theo $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$.'
    ],
    solution: '<p>Vì $G$ là trọng tâm tam giác $ABC$ nên $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.</p><p>Chèn điểm $A$ vào ta có:</p>$$\\overrightarrow{GA} + (\\overrightarrow{GA} + \\overrightarrow{AB}) + (\\overrightarrow{GA} + \\overrightarrow{AC}) = \\vec{0} \\iff 3\\overrightarrow{GA} + \\overrightarrow{AB} + \\overrightarrow{AC} = \\vec{0} \\iff \\overrightarrow{AG} = \\frac{1}{3}\\overrightarrow{AB} + \\frac{1}{3}\\overrightarrow{AC}.$$<p>Do đó trong mục tiêu $\\mathscr{R} = \\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$, trọng tâm $G$ có tọa độ là $\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$.</p>'
  },
  {
    id: 'prac-1.2-3',
    level: 'intermediate',
    title: 'Chuyển phương trình đường thẳng qua phép đổi mục tiêu trong $\\mathbf{A}^2$',
    source: 'SGK Bài 1.8',
    statement: '<p>Trong $\\mathbf{A}^2$ với mục tiêu $\\mathscr{R} = \\{O; \\vec{e}_1, \\vec{e}_2\\}$, đường thẳng $(d)$ có phương trình $3x_1 - x_2 + 2 = 0$. Cho mục tiêu mới $\\mathscr{R}\' = \\{A_0; \\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}\\}$ với $A_0(1, 1)$, $A_1(2, 3)$, $A_2(0, 2)$. Phương trình của $(d)$ trong $\\mathscr{R}\'$ có dạng $ax\'_1 + bx\'_2 + 4 = 0$. Tìm cặp số $(a, b)$.</p>',
    quickCheck: {
      placeholder: 'VD: (2,-1)',
      accept: ['(1,-4)', '1,-4'],
      displayAnswer: '$(a, b) = (1, -4)$ (tức $x\'_1 - 4x\'_2 + 4 = 0$)'
    },
    hints: [
      'Tính $\\vec{e}\'_1 = \\overrightarrow{A_0A_1}$ và $\\vec{e}\'_2 = \\overrightarrow{A_0A_2}$, từ đó viết $x_1, x_2$ theo $x\'_1, x\'_2$.',
      'Thay biểu thức $x_1, x_2$ vào phương trình $3x_1 - x_2 + 2 = 0$ và rút gọn.'
    ],
    solution: '<p><strong>Bước 1:</strong> Tính các vectơ cơ sở mới:</p>$$\\vec{e}\'_1 = \\overrightarrow{A_0A_1} = (1, 2), \\qquad \\vec{e}\'_2 = \\overrightarrow{A_0A_2} = (-1, 1).$$<p>Công thức đổi mục tiêu là:</p>$$\\begin{cases} x_1 = x\'_1 - x\'_2 + 1 \\\\ x_2 = 2x\'_1 + x\'_2 + 1. \\end{cases}$$<p><strong>Bước 2:</strong> Thế vào phương trình của $(d)$:</p>$$3(x\'_1 - x\'_2 + 1) - (2x\'_1 + x\'_2 + 1) + 2 = 0 \\iff (3 - 2)x\'_1 + (-3 - 1)x\'_2 + (3 - 1 + 2) = 0$$<p>$$\\iff x\'_1 - 4x\'_2 + 4 = 0.$$<p>Vậy $(a, b) = (1, -4)$.</p>'
  },
  {
    id: 'prac-1.2-4',
    level: 'intermediate',
    title: 'Đổi mục tiêu qua 4 điểm độc lập trong $\\mathbf{A}^3$',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong $\\mathbf{A}^3$, xét mục tiêu mới $\\mathscr{R}\' = \\{A_0; \\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3}\\}$ với $A_0(1, 0, 1)$, $A_1(2, 1, 1)$, $A_2(1, 2, 3)$, $A_3(0, 1, 2)$. Tìm tọa độ của điểm $M(3, 4, 6)$ trong mục tiêu $\\mathscr{R}\'$.</p>',
    quickCheck: {
      placeholder: 'VD: (1,2,3)',
      accept: ['(-1,4,-3)', '-1,4,-3'],
      displayAnswer: '$(-1, 4, -3)$'
    },
    hints: [
      'Tính $\\vec{e}\'_1 = \\overrightarrow{A_0A_1}$, $\\vec{e}\'_2 = \\overrightarrow{A_0A_2}$, $\\vec{e}\'_3 = \\overrightarrow{A_0A_3}$ và $\\overrightarrow{A_0M}$.',
      'Giải hệ phương trình $x\'_1\\vec{e}\'_1 + x\'_2\\vec{e}\'_2 + x\'_3\\vec{e}\'_3 = \\overrightarrow{A_0M}$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Tính các vectơ:</p>$$\\vec{e}\'_1 = (1, 1, 0), \\quad \\vec{e}\'_2 = (0, 2, 2), \\quad \\vec{e}\'_3 = (-1, 1, 1), \\quad \\overrightarrow{A_0M} = (2, 4, 5).$$<p>Kiểm tra $\\det(\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3) = 1(2-2) - 0 + (-1)(2-0) = -2 \\neq 0$, nên $\\mathscr{R}\'$ là mục tiêu hợp lệ.</p><p><strong>Bước 2:</strong> Giải hệ $\\overrightarrow{A_0M} = x\'_1\\vec{e}\'_1 + x\'_2\\vec{e}\'_2 + x\'_3\\vec{e}\'_3$:</p>$$\\begin{cases} x\'_1 - x\'_3 = 2 \\\\ x\'_1 + 2x\'_2 + x\'_3 = 4 \\\\ 2x\'_2 + x\'_3 = 5. \\end{cases}$$<p>Lấy phương trình (2) trừ (3) được $x\'_1 = -1$. Thay vào (1) được $x\'_3 = -3$, và thay vào (3) được $2x\'_2 = 8 \\implies x\'_2 = 4$.</p><p>Vậy tọa độ của $M$ trong $\\mathscr{R}\'$ là $(-1, 4, -3)$.</p>'
  },
  {
    id: 'prac-1.2-5',
    level: 'intermediate',
    title: 'Công thức đổi mục tiêu hợp thành và đổi ngược trong $\\mathbf{A}^n$',
    source: 'SGK Bài 1.9',
    statement: '<p>Trong $\\mathbf{A}^n$, cho ba mục tiêu afin $\\mathscr{R}_1, \\mathscr{R}_2, \\mathscr{R}_3$. Biết công thức đổi mục tiêu từ $\\mathscr{R}_1$ sang $\\mathscr{R}_2$ là $[x] = C_1[x\'] + [a_1]$ và từ $\\mathscr{R}_2$ sang $\\mathscr{R}_3$ là $[x\'] = C_2[x\'\'] + [a_2]$ (trong đó $[x], [x\'], [x\'\']$ là các vectơ cột tọa độ của cùng một điểm $M$). Hãy thiết lập công thức đổi mục tiêu trực tiếp từ $\\mathscr{R}_1$ sang $\\mathscr{R}_3$ và công thức đổi ngược từ $\\mathscr{R}_2$ về $\\mathscr{R}_1$.</p>',
    quickCheck: null,
    hints: [
      'Thế biểu thức của $[x\']$ vào công thức $[x] = C_1[x\'] + [a_1]$.',
      'Với công thức ngược, chú ý $\\det C_1 \\neq 0$ nên tồn tại ma trận nghịch đảo $C_1^{-1}$.'
    ],
    solution: '<p><strong>1. Đổi mục tiêu từ $\\mathscr{R}_1$ sang $\\mathscr{R}_3$:</strong></p><p>Thay $[x\'] = C_2[x\'\'] + [a_2]$ vào $[x] = C_1[x\'] + [a_1]$:</p>$$[x] = C_1\\bigl(C_2[x\'\'] + [a_2]\\bigr) + [a_1] = (C_1 C_2)[x\'\'] + (C_1[a_2] + [a_1]).$$<p>Ở đây $C_1 C_2$ là ma trận chuyển cơ sở từ $\\mathscr{R}_1$ sang $\\mathscr{R}_3$, còn $C_1[a_2] + [a_1]$ chính là tọa độ gốc $O_3$ của $\\mathscr{R}_3$ trong $\\mathscr{R}_1$.</p><p><strong>2. Đổi ngược từ $\\mathscr{R}_2$ về $\\mathscr{R}_1$:</strong></p><p>Vì $C_1$ khả nghịch, nhân hai vế của $[x] - [a_1] = C_1[x\']$ bên trái với $C_1^{-1}$:</p>$$[x\'] = C_1^{-1}[x] - C_1^{-1}[a_1].$$<p>Trong đó $-C_1^{-1}[a_1]$ là tọa độ của gốc $O_1$ trong mục tiêu $\\mathscr{R}_2$.</p>'
  },
  {
    id: 'prac-1.2-6',
    level: 'advanced',
    title: 'Đổi mục tiêu gắn với tam giác chia cạnh theo tỉ lệ $k$',
    source: 'Nâng cao ĐHSP',
    statement: '<p>Cho tam giác $ABC$. Với $k \\in \\mathbb{R}$, trên các đường thẳng $BC, CA, AB$ lần lượt lấy các điểm $A\', B\', C\'$ sao cho $\\overrightarrow{BA\'} = k\\overrightarrow{BC}$, $\\overrightarrow{CB\'} = k\\overrightarrow{CA}$, $\\overrightarrow{AC\'} = k\\overrightarrow{AB}$. Chứng minh rằng với mọi $k \\in \\mathbb{R}$, ba điểm $A\', B\', C\'$ luôn không thẳng hàng và lập công thức đổi mục tiêu từ $\\mathscr{R} = \\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$ sang $\\mathscr{R}\' = \\{A\'; \\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}\\}$, từ đó chứng minh $\\triangle ABC$ và $\\triangle A\'B\'C\'$ có cùng trọng tâm.</p>',
    quickCheck: null,
    hints: [
      'Tìm tọa độ của $A\', B\', C\'$ trong mục tiêu $\\mathscr{R} = \\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$ (nơi $A(0,0), B(1,0), C(0,1)$).',
      'Tính $\\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}) = 3k^2 - 3k + 1 > 0$ với mọi $k \\in \\mathbb{R}$.',
      'Áp dụng công thức đổi mục tiêu vào tọa độ $\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$ của trọng tâm $G\'$ trong $\\mathscr{R}\'$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Trong mục tiêu $\\mathscr{R} = \\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$, ta có $A(0,0)$, $B(1,0)$, $C(0,1)$.</p><p>Từ giả thiết tỉ lệ suy ra:</p><ul><li>$\\overrightarrow{AA\'} = (1-k)\\overrightarrow{AB} + k\\overrightarrow{AC} \\implies A\'(1-k, k)$;</li><li>$\\overrightarrow{AB\'} = (1-k)\\overrightarrow{AC} \\implies B\'(0, 1-k)$;</li><li>$\\overrightarrow{AC\'} = k\\overrightarrow{AB} \\implies C\'(k, 0)$.</li></ul><p><strong>Bước 2:</strong> Tính các vectơ cơ sở mới $\\overrightarrow{A\'B\'} = (k-1, 1-2k)$ và $\\overrightarrow{A\'C\'} = (2k-1, -k)$. Ta có:</p>$$\\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}) = (k-1)(-k) - (1-2k)(2k-1) = 3k^2 - 3k + 1 = 3\\left(k - \\frac{1}{2}\\right)^2 + \\frac{1}{4} > 0, \\quad \\forall k \\in \\mathbb{R}.$$<p>Do đó $A\', B\', C\'$ luôn không thẳng hàng và $\\mathscr{R}\'$ là một mục tiêu afin.</p><p><strong>Bước 3:</strong> Công thức đổi mục tiêu từ $\\mathscr{R}$ sang $\\mathscr{R}\'$ là:</p>$$\\begin{cases} x_1 = (k-1)x\'_1 + (2k-1)x\'_2 + (1-k) \\\\ x_2 = (1-2k)x\'_1 - kx\'_2 + k. \\end{cases}$$<p>Trọng tâm $G\'$ của $\\triangle A\'B\'C\'$ có tọa độ trong $\\mathscr{R}\'$ là $\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$. Thay vào công thức trên:</p>$$x_1 = \\frac{(k-1) + (2k-1)}{3} + 1 - k = \\frac{3k - 2 + 3 - 3k}{3} = \\frac{1}{3}, \\qquad x_2 = \\frac{(1-2k) - k}{3} + k = \\frac{1 - 3k + 3k}{3} = \\frac{1}{3}.$$<p>Vậy $G\'\\left(\\frac{1}{3}, \\frac{1}{3}\\right)$ trong $\\mathscr{R}$, trùng với trọng tâm $G$ của $\\triangle ABC$.</p>'
  }
];

window.AfinApp.LESSON_EXERCISES['1.3'] = [
  {
    id: 'prac-1.3-1',
    level: 'basic',
    title: 'Lập phương trình tổng quát của siêu phẳng qua 3 điểm trong $\\mathbf{A}^3$',
    source: 'SGK Bài 1.12',
    statement: '<p>Trong $\\mathbf{A}^3$, cho ba điểm $A(1, 0, 2)$, $B(2, 1, 1)$, $C(3, 1, 2)$. Phương trình tổng quát của $2$-phẳng $(P)$ đi qua $A, B, C$ có dạng $x_1 + ax_2 + bx_3 + c = 0$. Tìm bộ ba số $(a, b, c)$.</p>',
    quickCheck: {
      placeholder: 'VD: (1,-2,3)',
      accept: ['(-2,-1,1)', '-2,-1,1'],
      displayAnswer: '$(-2, -1, 1)$ (tức $x_1 - 2x_2 - x_3 + 1 = 0$)'
    },
    hints: [
      'Điểm $X(x_1, x_2, x_3) \\in (P)$ khi và chỉ khi 3 vectơ $\\overrightarrow{AX}, \\overrightarrow{AB}, \\overrightarrow{AC}$ phụ thuộc tuyến tính.',
      'Giải phương trình định thức $\\det(\\overrightarrow{AX}, \\overrightarrow{AB}, \\overrightarrow{AC}) = 0$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Tính $\\overrightarrow{AB} = (1, 1, -1)$ và $\\overrightarrow{AC} = (2, 1, 0)$ (hai vectơ không cùng phương nên $A, B, C$ độc lập).</p><p><strong>Bước 2:</strong> Với $X(x_1, x_2, x_3) \\in (P)$, ta có $\\overrightarrow{AX} = (x_1 - 1, x_2, x_3 - 2)$ phụ thuộc tuyến tính với $\\overrightarrow{AB}, \\overrightarrow{AC}$:</p>$$\\det \\begin{pmatrix} x_1 - 1 & x_2 & x_3 - 2 \\\\ 1 & 1 & -1 \\\\ 2 & 1 & 0 \\end{pmatrix} = 0.$$<p>Khai triển theo hàng 1:</p>$$(x_1 - 1)(0 + 1) - x_2(0 + 2) + (x_3 - 2)(1 - 2) = 0 \\iff x_1 - 2x_2 - x_3 + 1 = 0.$$<p>Đối chiếu dạng $x_1 + ax_2 + bx_3 + c = 0$, ta được $(a, b, c) = (-2, -1, 1)$.</p>'
  },
  {
    id: 'prac-1.3-2',
    level: 'basic',
    title: 'Xác định số chiều và phương trình tham số từ phương trình tổng quát',
    source: 'SGK Bài 1.14',
    statement: '<p>Trong $\\mathbf{A}^4$, xét phẳng $(P)$ xác định bởi hệ phương trình tổng quát:</p>$$\\begin{cases} x_1 + 2x_2 - x_3 + x_4 = 3 \\\\ 2x_1 + 4x_2 - x_3 + 3x_4 = 7. \\end{cases}$$<p>Hãy tính số chiều $\\dim(P)$ và viết một phương trình tham số của $(P)$.</p>',
    quickCheck: {
      placeholder: 'VD: 1',
      accept: ['2'],
      displayAnswer: '$\\dim(P) = 2$'
    },
    hints: [
      'Tìm hạng $r$ của ma trận hệ số; khi đó $\\dim(P) = 4 - r$.',
      'Đặt 2 ẩn tự do (ví dụ $x_2 = t_1, x_4 = t_2$) để biểu diễn $x_1, x_3$ theo $t_1, t_2$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Xét ma trận hệ số mở rộng và khử Gauss:</p>$$\\begin{pmatrix} 1 & 2 & -1 & 1 & 3 \\\\ 2 & 4 & -1 & 3 & 7 \\end{pmatrix} \\xrightarrow{H_2 - 2H_1} \\begin{pmatrix} 1 & 2 & -1 & 1 & 3 \\\\ 0 & 0 & 1 & 1 & 1 \\end{pmatrix}.$$<p>Hạng của ma trận hệ số là $r = 2$, nên số chiều của phẳng là $\\dim(P) = 4 - 2 = 2$.</p><p><strong>Bước 2:</strong> Đặt hai tham số tự do $x_2 = t_1 \\in \\mathbb{R}$ và $x_4 = t_2 \\in \\mathbb{R}$. Từ hàng 2 ta có $x_3 = 1 - t_2$, thế vào hàng 1 được $x_1 = 3 - 2t_1 + (1 - t_2) - t_2 = 4 - 2t_1 - 2t_2$. Vậy phương trình tham số của $(P)$ là:</p>$$\\begin{cases} x_1 = 4 - 2t_1 - 2t_2 \\\\ x_2 = t_1 \\\\ x_3 = 1 - t_2 \\\\ x_4 = t_2 \\end{cases} \\quad (t_1, t_2 \\in \\mathbb{R}).$$'
  },
  {
    id: 'prac-1.3-3',
    level: 'intermediate',
    title: 'Giao điểm và số chiều phẳng tổng của đường thẳng với $2$-phẳng trong $\\mathbf{A}^4$',
    source: 'SGK Bài 1.15',
    statement: '<p>Trong $\\mathbf{A}^4$, cho đường thẳng $d$ đi qua $A(0, 1, -1, 2)$ có vectơ chỉ phương $\\vec{u} = (1, -1, 2, 0)$ và $2$-phẳng $(P)$ có phương trình:</p>$$\\begin{cases} x_1 + x_2 - x_3 + x_4 = 2 \\\\ 2x_1 - x_2 + x_3 - x_4 = 1. \\end{cases}$$<p>Xét vị trí tương đối giữa $d$ và $(P)$, và tính số chiều $\\dim(d + P)$.</p>',
    quickCheck: {
      placeholder: 'VD: 4',
      accept: ['3'],
      displayAnswer: '$\\dim(d + P) = 3$'
    },
    hints: [
      'Viết phương trình tham số của $d$ theo $t$ rồi thế vào hệ phương trình của $(P)$.',
      'Khi $d \\cap (P) \\neq \\varnothing$, áp dụng công thức $\\dim(d + P) = \\dim d + \\dim P - \\dim(d \\cap P)$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Phương trình tham số của $d$ là $(x_1, x_2, x_3, x_4) = (t, 1-t, -1+2t, 2)$. Thế vào hệ phương trình của $(P)$:</p>$$\\begin{cases} t + (1 - t) - (-1 + 2t) + 2 = 2 \\\\ 2t - (1 - t) + (-1 + 2t) - 2 = 1 \\end{cases} \\iff \\begin{cases} 4 - 2t = 2 \\\\ 5t - 4 = 1 \\end{cases} \\iff t = 1.$$<p><strong>Bước 2:</strong> Hệ có nghiệm duy nhất $t = 1$, nên $d$ và $(P)$ cắt nhau tại điểm duy nhất $I(1, 0, 1, 2)$. Do đó $\\dim(d \\cap P) = 0$.</p><p><strong>Bước 3:</strong> Áp dụng công thức số chiều cho hai phẳng cắt nhau:</p>$$\\dim(d + P) = \\dim d + \\dim P - \\dim(d \\cap P) = 1 + 2 - 0 = 3.$$'
  },
  {
    id: 'prac-1.3-4',
    level: 'intermediate',
    title: 'Số chiều phẳng tổng của hai $2$-phẳng chéo nhau trong $\\mathbf{A}^5$',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong $\\mathbf{A}^5$, xét hai $2$-phẳng $\\alpha$ và $\\beta$ có phương trình tham số:</p>$$\\alpha: \\begin{cases} x_1 = 1 + t_1 \\\\ x_2 = t_2 \\\\ x_3 = 0 \\\\ x_4 = t_1 + t_2 \\\\ x_5 = 2 \\end{cases} \\qquad \\beta: \\begin{cases} x_1 = s_1 \\\\ x_2 = 1 + s_2 \\\\ x_3 = 1 \\\\ x_4 = s_1 + s_2 \\\\ x_5 = s_1 - s_2. \\end{cases}$$<p>Tính số chiều $\\dim(\\alpha + \\beta)$ của phẳng nhỏ nhất chứa cả $\\alpha$ và $\\beta$.</p>',
    quickCheck: {
      placeholder: 'VD: 3',
      accept: ['4'],
      displayAnswer: '$\\dim(\\alpha + \\beta) = 4$'
    },
    hints: [
      'Kiểm tra xem $\\alpha \\cap \\beta$ có rỗng hay không (chú ý tọa độ $x_3$).',
      'Tìm $\\dim(W_\\alpha + W_\\beta)$ từ các vectơ chỉ phương của $\\alpha$ và $\\beta$, rồi dùng $\\dim(\\alpha + \\beta) = \\dim(W_\\alpha + W_\\beta) + 1$ khi $\\alpha \\cap \\beta = \\varnothing$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Mọi điểm thuộc $\\alpha$ đều có $x_3 = 0$, còn mọi điểm thuộc $\\beta$ đều có $x_3 = 1$, suy ra $\\alpha \\cap \\beta = \\varnothing$.</p><p><strong>Bước 2:</strong> Không gian chỉ phương của $\\alpha$ và $\\beta$ lần lượt là:</p>$$W_\\alpha = \\operatorname{span}\\{u_1 = (1, 0, 0, 1, 0), \\; u_2 = (0, 1, 0, 1, 0)\\},$$<p>$$W_\\beta = \\operatorname{span}\\{v_1 = (1, 0, 0, 1, 1), \\; v_2 = (0, 1, 0, 1, -1)\\}.$$<p>Nhận xét $v_1 - u_1 = (0, 0, 0, 0, 1)$ và $v_2 - u_2 = (0, 0, 0, 0, -1) = -(v_1 - u_1)$. Vậy $W_\\alpha + W_\\beta = \\operatorname{span}\\{u_1, u_2, (0, 0, 0, 0, 1)\\}$, có số chiều $\\dim(W_\\alpha + W_\\beta) = 3$.</p><p><strong>Bước 3:</strong> Vì $\\alpha \\cap \\beta = \\varnothing$, vectơ $\\overrightarrow{AB}$ (với $A \\in \\alpha, B \\in \\beta$) có tọa độ thứ 3 bằng $1 \\neq 0$ nên không thuộc $W_\\alpha + W_\\beta$. Do đó:</p>$$\\dim(\\alpha + \\beta) = \\dim(W_\\alpha + W_\\beta) + 1 = 3 + 1 = 4.$$'
  },
  {
    id: 'prac-1.3-5',
    level: 'intermediate',
    title: 'Lập phương trình tổng quát của $2$-phẳng trong $\\mathbf{A}^5$',
    source: 'SGK Bài 1.18',
    statement: '<p>Trong $\\mathbf{A}^5$, cho $2$-phẳng $(P)$ đi qua ba điểm $A_0(1, 0, 1, 0, 1)$, $A_1(2, 1, 1, 1, 0)$ và $A_2(1, 1, 2, 0, 2)$. Hãy lập phương trình tham số và một hệ phương trình tổng quát của $(P)$.</p>',
    quickCheck: null,
    hints: [
      'Tìm hai vectơ chỉ phương $\\vec{u}_1 = \\overrightarrow{A_0A_1}$ và $\\vec{u}_2 = \\overrightarrow{A_0A_2}$ để viết phương trình tham số.',
      'Khử hai tham số $t_1, t_2$ để thu được đúng $5 - 2 = 3$ phương trình tuyến tính độc lập.'
    ],
    solution: '<p><strong>Bước 1:</strong> Tính $\\vec{u}_1 = \\overrightarrow{A_0A_1} = (1, 1, 0, 1, -1)$ và $\\vec{u}_2 = \\overrightarrow{A_0A_2} = (0, 1, 1, 0, 1)$. Hai vectơ này không tỉ lệ nên $A_0, A_1, A_2$ độc lập.</p><p><strong>Bước 2:</strong> Phương trình tham số của $(P)$ ($t_1, t_2 \\in \\mathbb{R}$):</p>$$\\begin{cases} x_1 = 1 + t_1 \\\\ x_2 = t_1 + t_2 \\\\ x_3 = 1 + t_2 \\\\ x_4 = t_1 \\\\ x_5 = 1 - t_1 + t_2. \\end{cases}$$<p><strong>Bước 3:</strong> Từ phương trình thứ 4 và thứ 3 rút ra $t_1 = x_4$ và $t_2 = x_3 - 1$. Thay vào 3 phương trình còn lại:</p>$$\\begin{cases} x_1 - x_4 = 1 \\\\ x_2 - x_3 - x_4 = -1 \\\\ x_3 - x_4 - x_5 = 0. \\end{cases}$$<p>Ma trận hệ số của 3 phương trình này có hạng bằng $3 = 5 - 2$, nên đây chính là một hệ phương trình tổng quát của $(P)$.</p>'
  },
  {
    id: 'prac-1.3-6',
    level: 'advanced',
    title: 'Chứng minh công thức số chiều $\\dim(\\alpha + \\beta)$ của hai phẳng',
    source: 'Nâng cao ĐHSP',
    statement: '<p>Trong không gian afin $\\mathbf{A}^n$, cho hai phẳng $\\alpha = A + W_1$ ($\\dim \\alpha = p$) và $\\beta = B + W_2$ ($\\dim \\beta = q$). Gọi $\\alpha + \\beta$ là phẳng nhỏ nhất chứa cả $\\alpha$ và $\\beta$. Chứng minh rằng:</p><p>(a) Nếu $\\alpha \\cap \\beta \\neq \\varnothing$ thì $\\dim(\\alpha + \\beta) = p + q - \\dim(\\alpha \\cap \\beta)$.</p><p>(b) Nếu $\\alpha \\cap \\beta = \\varnothing$ thì $\\dim(\\alpha + \\beta) = p + q - \\dim(W_1 \\cap W_2) + 1$.</p>',
    quickCheck: null,
    hints: [
      'Chứng minh không gian chỉ phương của $\\alpha + \\beta$ là $W = W_1 + W_2 + \\operatorname{span}\\{\\overrightarrow{AB}\\}$.',
      'Xét điều kiện $\\overrightarrow{AB} \\in W_1 + W_2 \\iff \\alpha \\cap \\beta \\neq \\varnothing$ và kết hợp công thức Grassmann $\\dim(W_1 + W_2) = \\dim W_1 + \\dim W_2 - \\dim(W_1 \\cap W_2)$.'
    ],
    solution: '<p>Gọi $W$ là không gian chỉ phương của phẳng tổng $\\alpha + \\beta$. Vì $\\alpha + \\beta$ là phẳng nhỏ nhất chứa $A + W_1$ và $B + W_2$, nó phải chứa $A, B$, nên $\\overrightarrow{AB} \\in W$, $W_1 \\subset W$ và $W_2 \\subset W$, suy ra $W_1 + W_2 + \\operatorname{span}\\{\\overrightarrow{AB}\\} \\subset W$. Mặt khác, phẳng $A + \\bigl(W_1 + W_2 + \\operatorname{span}\\{\\overrightarrow{AB}\\}\\bigr)$ chứa cả $\\alpha$ và $\\beta$, nên:</p>$$W = W_1 + W_2 + \\operatorname{span}\\{\\overrightarrow{AB}\\}.$$<p><strong>(a) Khi $\\alpha \\cap \\beta \\neq \\varnothing$:</strong> Chọn $I \\in \\alpha \\cap \\beta$. Khi đó $\\alpha = I + W_1$, $\\beta = I + W_2$ và $\\alpha \\cap \\beta = I + (W_1 \\cap W_2)$, suy ra $\\dim(\\alpha \\cap \\beta) = \\dim(W_1 \\cap W_2)$ và $\\overrightarrow{II} = \\vec{0} \\in W_1 + W_2$. Do đó $W = W_1 + W_2$ và theo công thức Grassmann:</p>$$\\dim(\\alpha + \\beta) = \\dim(W_1 + W_2) = p + q - \\dim(W_1 \\cap W_2) = p + q - \\dim(\\alpha \\cap \\beta).$$<p><strong>(b) Khi $\\alpha \\cap \\beta = \\varnothing$:</strong> Ta khẳng định $\\overrightarrow{AB} \\notin W_1 + W_2$. Thật vậy, nếu $\\overrightarrow{AB} = \\vec{w}_1 - \\vec{w}_2$ ($\\vec{w}_i \\in W_i$) thì điểm $M = A + \\vec{w}_1 = B + \\vec{w}_2$ thuộc cả $\\alpha$ và $\\beta$, vô lý. Vì $\\overrightarrow{AB} \\notin W_1 + W_2$ nên $\\dim W = \\dim(W_1 + W_2) + 1$, suy ra:</p>$$\\dim(\\alpha + \\beta) = p + q - \\dim(W_1 \\cap W_2) + 1.$$'
  }
];

window.AfinApp.LESSON_EXERCISES['1.4'] = [
  {
    id: 'prac-1.4-1',
    level: 'basic',
    title: 'Tính tọa độ tâm tỉ cự của hệ điểm gắn hệ số trong $\\mathbf{A}^3$',
    source: 'SGK Bài 1.20',
    statement: '<p>Trong $\\mathbf{A}^3$, cho ba điểm $A(1, -2, 3)$, $B(4, 1, -1)$ và $C(-2, 7, 3)$. Tìm tọa độ tâm tỉ cự $G$ của hệ điểm gắn hệ số $\\{(A, 2), (B, -1), (C, 3)\\}$.</p>',
    quickCheck: {
      placeholder: 'VD: (1,2,3)',
      accept: ['(-2,4,4)', '-2,4,4'],
      displayAnswer: '$G(-2, 4, 4)$'
    },
    hints: [
      'Kiểm tra tổng các hệ số $S = 2 + (-1) + 3 \\neq 0$.',
      'Áp dụng công thức $G = \\frac{2A - B + 3C}{2 - 1 + 3}$.'
    ],
    solution: '<p>Tổng các hệ số là $S = 2 - 1 + 3 = 4 \\neq 0$ nên tồn tại duy nhất tâm tỉ cự $G(x_1, x_2, x_3)$.</p><p>Áp dụng công thức tọa độ tâm tỉ cự:</p>$$x_1 = \\frac{2(1) - 1(4) + 3(-2)}{4} = \\frac{-8}{4} = -2,$$<p>$$x_2 = \\frac{2(-2) - 1(1) + 3(7)}{4} = \\frac{16}{4} = 4,$$<p>$$x_3 = \\frac{2(3) - 1(-1) + 3(3)}{4} = \\frac{16}{4} = 4.$$<p>Vậy tọa độ cần tìm là $G(-2, 4, 4)$.</p>'
  },
  {
    id: 'prac-1.4-2',
    level: 'basic',
    title: 'Tìm điểm chưa biết khi biết tâm tỉ cự',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong $\\mathbf{A}^2$, biết điểm $G(1, 2)$ là tâm tỉ cự của hệ $\\{(A, 3), (B, -2), (C, 4)\\}$ với $A(-1, 0)$ và $B(2, 3)$. Tìm tọa độ điểm $C$.</p>',
    quickCheck: {
      placeholder: 'VD: (1,2)',
      accept: ['(3,4)', '3,4'],
      displayAnswer: '$C(3, 4)$'
    },
    hints: [
      'Từ $(3 - 2 + 4)\\overrightarrow{OG} = 3\\overrightarrow{OA} - 2\\overrightarrow{OB} + 4\\overrightarrow{OC}$, rút ra $4C = 5G - 3A + 2B$.'
    ],
    solution: '<p>Tổng hệ số $3 - 2 + 4 = 5$. Từ định nghĩa tâm tỉ cự với gốc $O$:</p>$$5\\overrightarrow{OG} = 3\\overrightarrow{OA} - 2\\overrightarrow{OB} + 4\\overrightarrow{OC} \\implies 4\\overrightarrow{OC} = 5\\overrightarrow{OG} - 3\\overrightarrow{OA} + 2\\overrightarrow{OB}.$$<p>Tính theo tọa độ:</p>$$4C = 5(1, 2) - 3(-1, 0) + 2(2, 3) = (5 + 3 + 4, \\; 10 - 0 + 6) = (12, 16) \\implies C = (3, 4).$$'
  },
  {
    id: 'prac-1.4-3',
    level: 'intermediate',
    title: 'Dùng quy tắc kết hợp tâm tỉ cự tìm tỉ số chia đoạn thẳng',
    source: 'SGK Bài 1.22',
    statement: '<p>Cho tam giác $ABC$. Lấy điểm $M$ trên đường thẳng $BC$ sao cho $\\overrightarrow{MB} + 2\\overrightarrow{MC} = \\vec{0}$, điểm $N$ trên đường thẳng $AC$ sao cho $3\\overrightarrow{NA} + 2\\overrightarrow{NC} = \\vec{0}$. Gọi $I$ là giao điểm của $AM$ và $BN$. Dùng quy tắc kết hợp tâm tỉ cự để tính tỉ số đại số $k = \\frac{\\overline{IA}}{\\overline{IM}}$ (tức hệ số $k$ sao cho $\\overrightarrow{IA} = k\\overrightarrow{IM}$).</p>',
    quickCheck: {
      placeholder: 'VD: -2',
      accept: ['-1'],
      displayAnswer: '$k = -1$ ($I$ là trung điểm $AM$)'
    },
    hints: [
      'Nhận xét $M$ là tâm tỉ cự của $\\{(B, 1), (C, 2)\\}$ và $N$ là tâm tỉ cự của $\\{(A, 3), (C, 2)\\}$.',
      'Xét tâm tỉ cự $G$ của hệ $\\{(A, 3), (B, 1), (C, 2)\\}$ và gộp theo hai cách khác nhau.'
    ],
    solution: '<p>Theo giả thiết, $M$ là tâm tỉ cự của $\\{(B, 1), (C, 2)\\}$ (tổng hệ số $3$) và $N$ là tâm tỉ cự của $\\{(A, 3), (C, 2)\\}$ (tổng hệ số $5$).</p><p>Xét tâm tỉ cự $G$ của hệ $\\{(A, 3), (B, 1), (C, 2)\\}$ (tổng hệ số $6 \\neq 0$). Áp dụng quy tắc kết hợp tâm tỉ cự:</p><ul><li>Gộp $(B, 1)$ và $(C, 2)$ thành $(M, 3)$: $G$ là tâm tỉ cự của $\\{(A, 3), (M, 3)\\}$, nên $G \\in AM$ và $3\\overrightarrow{GA} + 3\\overrightarrow{GM} = \\vec{0} \\iff \\overrightarrow{GA} = -\\overrightarrow{GM}$ ($G$ là trung điểm $AM$).</li><li>Gộp $(A, 3)$ và $(C, 2)$ thành $(N, 5)$: $G$ là tâm tỉ cự của $\\{(N, 5), (B, 1)\\}$, nên $G \\in BN$.</li></ul><p>Vì $AM$ và $BN$ phân biệt nên giao điểm duy nhất $I$ trùng với $G$. Do đó $\\overrightarrow{IA} = -\\overrightarrow{IM}$, suy ra $k = -1$.</p>'
  },
  {
    id: 'prac-1.4-4',
    level: 'intermediate',
    title: 'Tính đồng quy của các đường nối trung điểm cạnh đối trong tứ diện',
    source: 'SGK Bài 1.23',
    statement: '<p>Cho tứ diện $ABCD$ trong $\\mathbf{A}^3$. Gọi $M, N$ lần lượt là trung điểm các cạnh đối $AB, CD$; $P, Q$ là trung điểm $AC, BD$; $R, S$ là trung điểm $AD, BC$. Chứng minh rằng ba đoạn thẳng $MN, PQ, RS$ đồng quy tại trọng tâm $G$ của tứ diện và $G$ là trung điểm của mỗi đoạn thẳng ấy.</p>',
    quickCheck: null,
    hints: [
      'Trọng tâm $G$ của tứ diện là tâm tỉ cự của hệ $\\{(A, 1), (B, 1), (C, 1), (D, 1)\\}$.',
      'Áp dụng quy tắc kết hợp tâm tỉ cự bằng cách gộp từng cặp đỉnh tương ứng.'
    ],
    solution: '<p>Gọi $G$ là trọng tâm của tứ diện $ABCD$, tức là tâm tỉ cự của hệ $\\{(A, 1), (B, 1), (C, 1), (D, 1)\\}$.</p><p>Theo quy tắc kết hợp tâm tỉ cự:</p><ul><li>Gộp $(A, 1), (B, 1)$ thành trung điểm $(M, 2)$ và gộp $(C, 1), (D, 1)$ thành trung điểm $(N, 2)$, ta suy ra $G$ là tâm tỉ cự của $\\{(M, 2), (N, 2)\\}$, tức là $G$ chính là trung điểm của đoạn $MN$.</li><li>Hoàn toàn tương tự, gộp $\\{(A, C), (B, D)\\}$ cho $G$ là trung điểm của $PQ$; gộp $\\{(A, D), (B, C)\\}$ cho $G$ là trung điểm của $RS$.</li></ul><p>Vậy $MN, PQ, RS$ cùng đi qua trọng tâm $G$ và nhận $G$ làm trung điểm chung.</p>'
  },
  {
    id: 'prac-1.4-5',
    level: 'intermediate',
    title: 'Liên hệ giữa tỉ số hệ số tâm tỉ cự và tỉ số đơn',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trên đường thẳng afin chứa hai điểm phân biệt $A, B$, gọi $M$ là tâm tỉ cự của hệ $\\{(A, \\alpha), (B, \\beta)\\}$ với $\\alpha + \\beta \\neq 0$ và $\\beta \\neq 0$. Biết tỉ số đơn $(MAB) = -3$, hãy tính tỉ số $\\frac{\\alpha}{\\beta}$.</p>',
    quickCheck: {
      placeholder: 'VD: 1/2',
      accept: ['1/3'],
      displayAnswer: '$\\frac{\\alpha}{\\beta} = \\frac{1}{3}$'
    },
    hints: [
      'Theo định nghĩa tỉ số đơn (Nguyễn Mộng Hy), $(MAB) = -3 \\iff \\overrightarrow{MA} = -3\\overrightarrow{MB}$.',
      'Thay vào hệ thức tâm tỉ cự $\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} = \\vec{0}$.'
    ],
    solution: '<p>Từ $(MAB) = -3$, theo định nghĩa tỉ số đơn ta có $\\overrightarrow{MA} = -3\\overrightarrow{MB}$ (và $M \\neq B$ nên $\\overrightarrow{MB} \\neq \\vec{0}$).</p><p>Vì $M$ là tâm tỉ cự của $\\{(A, \\alpha), (B, \\beta)\\}$ nên:</p>$$\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} = \\vec{0} \\iff \\alpha(-3\\overrightarrow{MB}) + \\beta\\overrightarrow{MB} = \\vec{0} \\iff (-3\\alpha + \\beta)\\overrightarrow{MB} = \\vec{0}.$$<p>Do $\\overrightarrow{MB} \\neq \\vec{0}$, suy ra $-3\\alpha + \\beta = 0 \\iff \\frac{\\alpha}{\\beta} = \\frac{1}{3}$.</p>'
  },
  {
    id: 'prac-1.4-6',
    level: 'advanced',
    title: 'Tập hợp các tâm tỉ cự của hệ $m+1$ điểm độc lập',
    source: 'Nâng cao ĐHSP',
    statement: '<p>Trong không gian afin $\\mathbf{A}^n$, cho $m+1$ điểm độc lập $A_0, A_1, \\dots, A_m$. Chứng minh rằng tập hợp tất cả các tâm tỉ cự của hệ điểm $\\{A_0, A_1, \\dots, A_m\\}$ (khi cho các hệ số $\\alpha_0, \\alpha_1, \\dots, \\alpha_m \\in \\mathbb{R}$ thay đổi sao cho $\\sum_{i=0}^{m} \\alpha_i \\neq 0$) chính là $m$-phẳng duy nhất đi qua $m+1$ điểm đó.</p>',
    quickCheck: null,
    hints: [
      'Gọi $\\mathscr{B}$ là tập các tâm tỉ cự và $\\Pi$ là $m$-phẳng đi qua $A_0, \\dots, A_m$. Chứng minh $\\mathscr{B} \\subset \\Pi$ và $\\Pi \\subset \\mathscr{B}$.',
      'Dùng điểm gốc $A_0$: $M \\in \\Pi \\iff \\overrightarrow{A_0M} = \\sum_{i=1}^m t_i \\overrightarrow{A_0A_i}$.'
    ],
    solution: '<p>Gọi $\\Pi = A_0 + \\operatorname{span}\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$ là $m$-phẳng đi qua $A_0, \\dots, A_m$, và $\\mathscr{B}$ là tập hợp mọi tâm tỉ cự của hệ $m+1$ điểm trên.</p><p><strong>1. Chứng minh $\\mathscr{B} \\subset \\Pi$:</strong> Nếu $M$ là tâm tỉ cự ứng với bộ $(\\alpha_0, \\dots, \\alpha_m)$ có $S = \\sum_{i=0}^m \\alpha_i \\neq 0$, lấy gốc $O = A_0$ trong công thức tâm tỉ cự ta được:</p>$$\\overrightarrow{A_0M} = \\frac{1}{S}\\sum_{i=0}^{m} \\alpha_i \\overrightarrow{A_0A_i} = \\sum_{i=1}^{m} \\frac{\\alpha_i}{S} \\overrightarrow{A_0A_i} \\in \\operatorname{span}\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\} \\implies M \\in \\Pi.$$<p><strong>2. Chứng minh $\\Pi \\subset \\mathscr{B}$:</strong> Lấy $M \\in \\Pi$ bất kỳ. Khi đó tồn tại $t_1, \\dots, t_m \\in \\mathbb{R}$ sao cho $\\overrightarrow{A_0M} = \\sum_{i=1}^m t_i \\overrightarrow{A_0A_i}$. Chọn $\\alpha_i = t_i$ ($i = 1, \\dots, m$) và $\\alpha_0 = 1 - \\sum_{i=1}^m t_i$. Ta có $\\sum_{i=0}^m \\alpha_i = 1 \\neq 0$ và:</p>$$\\sum_{i=0}^{m} \\alpha_i \\overrightarrow{A_0A_i} = \\sum_{i=1}^{m} t_i \\overrightarrow{A_0A_i} = \\overrightarrow{A_0M} = \\left(\\sum_{i=0}^{m} \\alpha_i\\right)\\overrightarrow{A_0M},$$<p>chứng tỏ $M$ chính là tâm tỉ cự của hệ $\\{(A_i, \\alpha_i)\\}_{i=0}^m$, tức $M \\in \\mathscr{B}$. Vậy $\\mathscr{B} = \\Pi$.</p>'
  }
];

window.AfinApp.LESSON_EXERCISES['1.5'] = [
  {
    id: 'prac-1.5-1',
    level: 'basic',
    title: 'Đổi thứ tự ba điểm trong tỉ số đơn',
    source: 'SGK Bài 1.24',
    statement: '<p>Cho ba điểm thẳng hàng $M, P, Q$ đôi một phân biệt thỏa mãn tỉ số đơn $(MPQ) = 4$. Tính giá trị của tỉ số đơn $(PMQ)$.</p>',
    quickCheck: {
      placeholder: 'VD: -2/3',
      accept: ['4/3'],
      displayAnswer: '$(PMQ) = \\frac{4}{3}$'
    },
    hints: [
      'Từ $(MPQ) = 4 \\implies \\overrightarrow{MP} = 4\\overrightarrow{MQ}$, hãy biểu diễn $\\overrightarrow{PM}$ và $\\overrightarrow{PQ}$ theo $\\overrightarrow{MQ}$.',
      'Hoặc dùng công thức $(PMQ) = \\frac{(MPQ)}{(MPQ) - 1}$.'
    ],
    solution: '<p>Theo định nghĩa tỉ số đơn, $(MPQ) = 4 \\iff \\overrightarrow{MP} = 4\\overrightarrow{MQ}$.</p><p>Khi đó:</p>$$\\overrightarrow{PM} = -\\overrightarrow{MP} = -4\\overrightarrow{MQ}, \\qquad \\overrightarrow{PQ} = \\overrightarrow{MQ} - \\overrightarrow{MP} = \\overrightarrow{MQ} - 4\\overrightarrow{MQ} = -3\\overrightarrow{MQ}.$$<p>Suy ra $\\overrightarrow{PM} = \\frac{4}{3}\\overrightarrow{PQ}$, tức là $(PMQ) = \\frac{4}{3}$.</p><p><em>(Kiểm tra bằng công thức: $(PMQ) = \\frac{4}{4 - 1} = \\frac{4}{3}$.)</em></p>'
  },
  {
    id: 'prac-1.5-2',
    level: 'basic',
    title: 'Tính tỉ số đơn từ tọa độ ba điểm thẳng hàng trong $\\mathbf{A}^3$',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong $\\mathbf{A}^3$, cho ba điểm thẳng hàng $P(2, 1, -1)$, $Q(4, 3, 1)$ và $M(5, 4, 2)$. Tính tỉ số đơn $(MPQ)$.</p>',
    quickCheck: {
      placeholder: 'VD: -2',
      accept: ['3'],
      displayAnswer: '$(MPQ) = 3$'
    },
    hints: [
      'Điểm đầu tiên $M$ trong ký hiệu $(MPQ)$ là gốc của cả hai vectơ $\\overrightarrow{MP}$ và $\\overrightarrow{MQ}$.',
      'Tìm $k$ sao cho $\\overrightarrow{MP} = k\\overrightarrow{MQ}$.'
    ],
    solution: '<p>Tính tọa độ hai vectơ xuất phát từ điểm đầu $M$:</p>$$\\overrightarrow{MP} = (2 - 5, \\; 1 - 4, \\; -1 - 2) = (-3, -3, -3),$$<p>$$\\overrightarrow{MQ} = (4 - 5, \\; 3 - 4, \\; 1 - 2) = (-1, -1, -1).$$<p>Dễ thấy $\\overrightarrow{MP} = 3\\overrightarrow{MQ}$, vậy $(MPQ) = 3$.</p>'
  },
  {
    id: 'prac-1.5-3',
    level: 'intermediate',
    title: 'Đếm số cạnh của hình hộp $4$-chiều',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong $\\mathbf{A}^n$ ($n \\ge 4$), xét hình hộp $4$-chiều $H(P_0, P_1, P_2, P_3, P_4)$. Tính tổng số cạnh (tức các mặt bên $1$-chiều) của hình hộp $4$-chiều này.</p>',
    quickCheck: {
      placeholder: 'VD: 24',
      accept: ['32'],
      displayAnswer: '$32$ cạnh'
    },
    hints: [
      'Mỗi cạnh của $m$-hộp ứng với việc chọn $1$ tham số $\\lambda_i \\in [0, 1]$ thay đổi và cố định $m-1$ tham số còn lại bằng $0$ hoặc $1$.',
      'Số cạnh của $m$-hộp bằng $C_m^1 \\cdot 2^{m-1}$.'
    ],
    solution: '<p>Hình hộp $m$-chiều là tập hợp các điểm $M$ thỏa $\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{P_0P_i}$ với $0 \\le \\lambda_i \\le 1$.</p><p>Một cạnh (mặt bên $1$-chiều) được tạo thành bằng cách cho đúng $1$ trong $m$ tham số chạy trên $[0, 1]$ (có $\\binom{m}{1} = m$ cách chọn) và gán $m - 1$ tham số còn lại nhận giá trị $0$ hoặc $1$ (có $2^{m-1}$ cách gán).</p><p>Với $m = 4$, số cạnh của hình hộp $4$-chiều là:</p>$$\\binom{4}{1} \\cdot 2^{4-1} = 4 \\cdot 8 = 32 \\text{ (cạnh)}.$$'
  },
  {
    id: 'prac-1.5-4',
    level: 'intermediate',
    title: 'Chứng minh $m$-đơn hình là tập lồi (Đề ĐHSP 2026 — Bài 3b)',
    source: 'SGK Bài 1.28',
    statement: '<p>Trong không gian afin $\\mathbf{A}^n$, cho $m+1$ điểm độc lập $A_0, A_1, \\dots, A_m$ ($0 \\le m \\le n$). Chứng minh rằng $m$-đơn hình $S(A_0, A_1, \\dots, A_m)$ xác định từ $m+1$ điểm độc lập trên là một tập lồi.</p>',
    quickCheck: null,
    hints: [
      'Lấy hai điểm $M, N \\in S(A_0, \\dots, A_m)$ biểu diễn qua hệ số $\\lambda_i \\ge 0$ ($\\sum \\lambda_i = 1$) và $\\mu_i \\ge 0$ ($\\sum \\mu_i = 1$).',
      'Chứng minh mọi điểm $X$ trên đoạn $MN$ với $\\overrightarrow{OX} = t\\overrightarrow{OM} + (1-t)\\overrightarrow{ON}$ ($0 \\le t \\le 1$) cũng có các hệ số không âm có tổng bằng $1$.'
    ],
    solution: '<p>Lấy hai điểm bất kỳ $M, N \\in S(A_0, A_1, \\dots, A_m)$ và một điểm gốc $O$ cố định. Theo định nghĩa $m$-đơn hình:</p>$$\\overrightarrow{OM} = \\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OA_i} \\; \\left(\\lambda_i \\ge 0, \\; \\sum_{i=0}^{m} \\lambda_i = 1\\right), \\qquad \\overrightarrow{ON} = \\sum_{i=0}^{m} \\mu_i \\overrightarrow{OA_i} \\; \\left(\\mu_i \\ge 0, \\; \\sum_{i=0}^{m} \\mu_i = 1\\right).$$<p>Xét điểm $X$ bất kỳ thuộc đoạn thẳng $MN$: $\\overrightarrow{OX} = t\\overrightarrow{OM} + (1 - t)\\overrightarrow{ON}$ với $0 \\le t \\le 1$. Thế vào ta được:</p>$$\\overrightarrow{OX} = \\sum_{i=0}^{m} \\bigl[t\\lambda_i + (1 - t)\\mu_i\\bigr]\\overrightarrow{OA_i}.$$<p>Đặt $\\gamma_i = t\\lambda_i + (1 - t)\\mu_i$. Ta có:</p><ul><li>Vì $t \\ge 0$, $1 - t \\ge 0$, $\\lambda_i \\ge 0$, $\\mu_i \\ge 0$ nên $\\gamma_i \\ge 0$ với mọi $i = 0, \\dots, m$;</li><li>$\\sum_{i=0}^{m} \\gamma_i = t\\sum_{i=0}^{m} \\lambda_i + (1 - t)\\sum_{i=0}^{m} \\mu_i = t\\cdot 1 + (1 - t)\\cdot 1 = 1$.</li></ul><p>Suy ra $X \\in S(A_0, A_1, \\dots, A_m)$, tức cả đoạn thẳng $MN$ nằm trong đơn hình. Vậy $m$-đơn hình là một tập lồi.</p>'
  },
  {
    id: 'prac-1.5-5',
    level: 'intermediate',
    title: 'Tính lồi và đồng quy của các đường chéo trong $m$-hộp',
    source: 'SGK Bài 1.30',
    statement: '<p>Cho hình hộp $m$-chiều $H(P_0, P_1, \\dots, P_m)$ trong $\\mathbf{A}^n$. Chứng minh rằng:</p><p>(a) $H(P_0, P_1, \\dots, P_m)$ là một tập lồi.</p><p>(b) Tất cả các đường chéo (đoạn thẳng nối hai đỉnh đối diện có bộ tham số $(\\varepsilon_1, \\dots, \\varepsilon_m)$ và $(1-\\varepsilon_1, \\dots, 1-\\varepsilon_m)$ trong $\\{0, 1\\}^m$) đều đồng quy tại trung điểm chung $I$ thỏa $\\overrightarrow{P_0I} = \\frac{1}{2}\\sum_{i=1}^m \\overrightarrow{P_0P_i}$, đồng thời $I$ là trọng tâm của tất cả $2^m$ đỉnh của hình hộp.</p>',
    quickCheck: null,
    hints: [
      'Ở câu (a), kiểm tra $0 \\le \\lambda_i, \\mu_i \\le 1$ kéo theo $0 \\le t\\lambda_i + (1-t)\\mu_i \\le 1$ với $t \\in [0, 1]$.',
      'Ở câu (b), tính tọa độ trung điểm của hai đỉnh đối diện và tính trung bình cộng của cả $2^m$ bộ $(\\varepsilon_1, \\dots, \\varepsilon_m) \\in \\{0, 1\\}^m$.'
    ],
    solution: '<p><strong>(a) Chứng minh tính lồi:</strong> Lấy $M, N \\in H$ với $\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{P_0P_i}$ và $\\overrightarrow{P_0N} = \\sum_{i=1}^m \\mu_i \\overrightarrow{P_0P_i}$ ($0 \\le \\lambda_i, \\mu_i \\le 1$). Với $X \\in MN$ có $\\overrightarrow{P_0X} = t\\overrightarrow{P_0M} + (1-t)\\overrightarrow{P_0N}$ ($0 \\le t \\le 1$), tọa độ mới của $X$ theo cơ sở $\\{\\overrightarrow{P_0P_i}\\}$ là $\\gamma_i = t\\lambda_i + (1-t)\\mu_i$. Ta có:</p>$$0 \\le t\\cdot 0 + (1-t)\\cdot 0 \\le \\gamma_i \\le t\\cdot 1 + (1-t)\\cdot 1 = 1.$$<p>Vậy $X \\in H$, chứng tỏ $H$ là tập lồi.</p><p><strong>(b) Đồng quy các đường chéo & trọng tâm:</strong> Hai đỉnh đối diện $U, V$ ứng với $\\overrightarrow{P_0U} = \\sum_{i=1}^m \\varepsilon_i \\overrightarrow{P_0P_i}$ và $\\overrightarrow{P_0V} = \\sum_{i=1}^m (1 - \\varepsilon_i) \\overrightarrow{P_0P_i}$ ($\\varepsilon_i \\in \\{0, 1\\}$). Trung điểm của $UV$ thỏa:</p>$$\\frac{1}{2}(\\overrightarrow{P_0U} + \\overrightarrow{P_0V}) = \\frac{1}{2}\\sum_{i=1}^m (\\varepsilon_i + 1 - \\varepsilon_i)\\overrightarrow{P_0P_i} = \\frac{1}{2}\\sum_{i=1}^m \\overrightarrow{P_0P_i} = \\overrightarrow{P_0I}.$$<p>Do đó mọi đường chéo đều đi qua $I$ và nhận $I$ làm trung điểm. Mặt khác, trong $2^m$ đỉnh $(\\varepsilon_1, \\dots, \\varepsilon_m) \\in \\{0, 1\\}^m$, với mỗi $i$ cố định có đúng $2^{m-1}$ đỉnh có $\\varepsilon_i = 1$ và $2^{m-1}$ đỉnh có $\\varepsilon_i = 0$, nên trọng tâm $G$ của $2^m$ đỉnh thỏa:</p>$$\\overrightarrow{P_0G} = \\frac{1}{2^m}\\sum_{\\varepsilon \\in \\{0,1\\}^m} \\sum_{i=1}^m \\varepsilon_i \\overrightarrow{P_0P_i} = \\sum_{i=1}^m \\frac{2^{m-1}}{2^m}\\overrightarrow{P_0P_i} = \\frac{1}{2}\\sum_{i=1}^m \\overrightarrow{P_0P_i} = \\overrightarrow{P_0I}.$$<p>Vậy $I$ cũng chính là trọng tâm của tất cả $2^m$ đỉnh hình hộp.</p>'
  },
  {
    id: 'prac-1.5-6',
    level: 'advanced',
    title: 'Tìm tham số để điểm nằm trong $2$-đơn hình',
    source: 'Nâng cao ĐHSP',
    statement: '<p>Trong $\\mathbf{A}^2$, xét tam giác ($2$-đơn hình) $S(A, B, C)$ với $A(1, 1)$, $B(4, 1)$, $C(1, 5)$. Tìm giá trị lớn nhất của $k$ sao cho điểm $M(2, k)$ thuộc $2$-đơn hình $S(A, B, C)$.</p>',
    quickCheck: {
      placeholder: 'VD: 7/3',
      accept: ['11/3'],
      displayAnswer: '$k_{\\max} = \\frac{11}{3}$'
    },
    hints: [
      'Viết $M = \\lambda_0 A + \\lambda_1 B + \\lambda_2 C$ với $\\lambda_0 + \\lambda_1 + \\lambda_2 = 1$ và $\\lambda_0, \\lambda_1, \\lambda_2 \\ge 0$.',
      'Giải tìm $\\lambda_0, \\lambda_1, \\lambda_2$ theo $k$ rồi giải hệ bất phương trình $\\lambda_i \\ge 0$.'
    ],
    solution: '<p>Điểm $M(2, k) \\in S(A, B, C)$ khi và chỉ khi tồn tại $\\lambda_0, \\lambda_1, \\lambda_2 \\ge 0$ với $\\lambda_0 + \\lambda_1 + \\lambda_2 = 1$ sao cho:</p>$$\\begin{cases} \\lambda_0(1) + \\lambda_1(4) + \\lambda_2(1) = 2 \\\\ \\lambda_0(1) + \\lambda_1(1) + \\lambda_2(5) = k \\\\ \\lambda_0 + \\lambda_1 + \\lambda_2 = 1. \\end{cases}$$<p>Trừ phương trình thứ ba vào hai phương trình đầu ta có:</p>$$3\\lambda_1 = 1 \\implies \\lambda_1 = \\frac{1}{3}; \\qquad 4\\lambda_2 = k - 1 \\implies \\lambda_2 = \\frac{k - 1}{4}.$$<p>Từ đó $\\lambda_0 = 1 - \\frac{1}{3} - \\frac{k - 1}{4} = \\frac{2}{3} - \\frac{k - 1}{4}$. Điều kiện $\\lambda_i \\ge 0$ cho:</p>$$\\begin{cases} \\frac{k - 1}{4} \\ge 0 \\\\ \\frac{2}{3} - \\frac{k - 1}{4} \\ge 0 \\end{cases} \\iff 1 \\le k \\le 1 + \\frac{8}{3} = \\frac{11}{3}.$$<p>Vậy giá trị lớn nhất của $k$ là $\\frac{11}{3}$.</p>'
  }
];

window.AfinApp.LESSON_EXERCISES['1.6'] = [
  {
    id: 'prac-1.6-1',
    level: 'basic',
    title: 'Lập phương trình phép biến đổi afin qua 3 cặp điểm (Đề ĐHSP 2026 — Bài 4)',
    source: 'SGK Bài 1.43',
    statement: '<p>Trong $\\mathbf{A}^2$, cho các điểm $A(1, 0)$, $B(0, 2)$, $C(-3, 0)$ và $A\'(2, 3)$, $B\'(-1, 4)$, $C\'(-2, -1)$. Biết có duy nhất một phép biến đổi afin $f$ biến $A \\mapsto A\'$, $B \\mapsto B\'$, $C \\mapsto C\'$. Hãy lập phương trình của $f$ và tìm tọa độ ảnh $M\' = f(M)$ của điểm $M(2, 1)$.</p>',
    quickCheck: {
      placeholder: 'VD: (1,3)',
      accept: ['(2,5)', '2,5'],
      displayAnswer: '$M\'(2, 5)$ (với $x\'_1 = x_1 - x_2 + 1,\\; x\'_2 = x_1 + x_2 + 2$)'
    },
    hints: [
      'Kiểm tra $\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) \\neq 0$ và $\\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}) \\neq 0$.',
      'Đặt $x\'_1 = a_1 x_1 + a_2 x_2 + c_1$, $x\'_2 = b_1 x_1 + b_2 x_2 + c_2$ rồi thay tọa độ 3 cặp điểm vào giải hệ.'
    ],
    solution: '<p><strong>Bước 1:</strong> Kiểm tra tính độc lập:</p>$$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\det\\begin{pmatrix} -1 & 2 \\\\ -4 & 0 \\end{pmatrix} = 8 \\neq 0, \\qquad \\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}) = \\det\\begin{pmatrix} -3 & 1 \\\\ -4 & -4 \\end{pmatrix} = 16 \\neq 0.$$<p>Vì cả hai bộ ba điểm đều độc lập nên tồn tại duy nhất phép biến đổi afin $f$ thỏa yêu cầu.</p><p><strong>Bước 2:</strong> Đặt phương trình $f$: $\\begin{cases} x\'_1 = a_1 x_1 + a_2 x_2 + c_1 \\\\ x\'_2 = b_1 x_1 + b_2 x_2 + c_2. \\end{cases}$ Thay 3 cặp điểm ta được:</p>$$\\begin{cases} a_1 + c_1 = 2 \\\\ 2a_2 + c_1 = -1 \\\\ -3a_1 + c_1 = -2 \\end{cases} \\implies \\begin{cases} a_1 = 1 \\\\ a_2 = -1 \\\\ c_1 = 1 \\end{cases} \\qquad \\text{và} \\qquad \\begin{cases} b_1 + c_2 = 3 \\\\ 2b_2 + c_2 = 4 \\\\ -3b_1 + c_2 = -1 \\end{cases} \\implies \\begin{cases} b_1 = 1 \\\\ b_2 = 1 \\\\ c_2 = 2. \\end{cases}$$<p>Vậy $f$ có phương trình: $\\begin{cases} x\'_1 = x_1 - x_2 + 1 \\\\ x\'_2 = x_1 + x_2 + 2. \\end{cases}$</p><p><strong>Bước 3:</strong> Ảnh của $M(2, 1)$ là $M\'(2 - 1 + 1, \\; 2 + 1 + 2) = M\'(2, 5)$.</p>'
  },
  {
    id: 'prac-1.6-2',
    level: 'basic',
    title: 'Tìm ảnh của đường thẳng qua phép biến đổi afin trong $\\mathbf{A}^2$',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong $\\mathbf{A}^2$, cho phép biến đổi afin $f$ có phương trình:</p>$$\\begin{cases} x\'_1 = 2x_1 + x_2 - 1 \\\\ x\'_2 = x_1 + x_2 + 2. \\end{cases}$$<p>Ảnh của đường thẳng $(d): x_1 - 3x_2 - 17 = 0$ qua $f$ là đường thẳng $(d\')$ có phương trình $ax\'_1 + bx\'_2 + 1 = 0$. Tìm cặp số $(a, b)$.</p>',
    quickCheck: {
      placeholder: 'VD: (2,-3)',
      accept: ['(4,-7)', '4,-7'],
      displayAnswer: '$(a, b) = (4, -7)$ (tức $4x\'_1 - 7x\'_2 + 1 = 0$)'
    },
    hints: [
      'Giải ngược $x_1, x_2$ theo $x\'_1, x\'_2$ từ phương trình của $f$.',
      'Thay biểu thức của $x_1, x_2$ vào phương trình của $(d)$ và rút gọn.'
    ],
    solution: '<p><strong>Bước 1:</strong> Từ hệ phương trình của $f$, giải $x_1, x_2$ theo $x\'_1, x\'_2$:</p>$$\\begin{cases} 2x_1 + x_2 = x\'_1 + 1 \\\\ x_1 + x_2 = x\'_2 - 2. \\end{cases}$$<p>Lấy phương trình trên trừ phương trình dưới được $x_1 = x\'_1 - x\'_2 + 3$, suy ra $x_2 = (x\'_2 - 2) - x_1 = -x\'_1 + 2x\'_2 - 5$.</p><p><strong>Bước 2:</strong> Điểm $M\'(x\'_1, x\'_2) \\in (d\') \\iff M(x_1, x_2) \\in (d)$:</p>$$(x\'_1 - x\'_2 + 3) - 3(-x\'_1 + 2x\'_2 - 5) - 17 = 0 \\iff 4x\'_1 - 7x\'_2 + 1 = 0.$$<p>Vậy $(a, b) = (4, -7)$.</p>'
  },
  {
    id: 'prac-1.6-3',
    level: 'intermediate',
    title: 'Tìm điểm bất động (điểm kép) của phép biến đổi afin trong $\\mathbf{A}^3$',
    source: 'SGK Bài 1.44',
    statement: '<p>Trong $\\mathbf{A}^3$, cho phép biến đổi afin $f$ có phương trình:</p>$$\\begin{cases} x\'_1 = 2x_1 - x_2 + x_3 \\\\ x\'_2 = x_1 + 3x_2 - x_3 - 5 \\\\ x\'_3 = -x_1 + x_2 + 2x_3 + 2. \\end{cases}$$<p>Tìm tọa độ điểm bất động (điểm kép) duy nhất $I$ của $f$.</p>',
    quickCheck: {
      placeholder: 'VD: (1,0,-1)',
      accept: ['(2,1,-1)', '2,1,-1'],
      displayAnswer: '$I(2, 1, -1)$'
    },
    hints: [
      'Điểm $I(x_1, x_2, x_3)$ bất động khi $f(I) = I$, tức là $x\'_1 = x_1, x\'_2 = x_2, x\'_3 = x_3$.',
      'Giải hệ 3 phương trình bậc nhất thu được.'
    ],
    solution: '<p>Điểm $I(x_1, x_2, x_3)$ là điểm bất động của $f$ khi và chỉ khi $f(I) = I$:</p>$$\\begin{cases} 2x_1 - x_2 + x_3 = x_1 \\\\ x_1 + 3x_2 - x_3 - 5 = x_2 \\\\ -x_1 + x_2 + 2x_3 + 2 = x_3 \\end{cases} \\iff \\begin{cases} x_1 - x_2 + x_3 = 0 \\quad (1) \\\\ x_1 + 2x_2 - x_3 = 5 \\quad (2) \\\\ -x_1 + x_2 + x_3 = -2 \\quad (3). \\end{cases}$$<p>Cộng (1) và (3) được $2x_3 = -2 \\implies x_3 = -1$. Cộng (1) và (2) được $2x_1 + x_2 = 5$. Từ (1) với $x_3 = -1$ có $x_1 - x_2 = 1$.</p><p>Giải tiếp được $3x_1 = 6 \\implies x_1 = 2$, suy ra $x_2 = 1$. Vậy $I(2, 1, -1)$ là điểm kép duy nhất của $f$.</p>'
  },
  {
    id: 'prac-1.6-4',
    level: 'intermediate',
    title: 'Đổi mục tiêu cho ma trận của phép biến đổi afin',
    source: 'SGK Bài 1.46',
    statement: '<p>Trong $\\mathbf{A}^2$ đối với mục tiêu $\\mathscr{R} = \\{O; \\vec{e}_1, \\vec{e}_2\\}$, phép biến đổi afin $f$ có phương trình cột $[x\'] = B[x] + [b]$ với $B = \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}$. Xét mục tiêu mới $\\mathscr{R}\' = \\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$ với $\\vec{e}\'_1 = \\vec{e}_1 + \\vec{e}_2$ và $\\vec{e}\'_2 = \\vec{e}_1 - \\vec{e}_2$. Trong mục tiêu $\\mathscr{R}\'$, $f$ có ma trận tuyến tính liên kết là $B\' = C^{-1}BC$. Tính phần tử $b\'_{12}$ (hàng 1, cột 2) của ma trận $B\'$.</p>',
    quickCheck: {
      placeholder: 'VD: 3',
      accept: ['-2'],
      displayAnswer: '$b\'_{12} = -2$ với $B\' = \\begin{pmatrix} 3 & -2 \\\\ 0 & 1 \\end{pmatrix}$'
    },
    hints: [
      'Lập ma trận chuyển cơ sở viết theo cột $C = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ và tính $C^{-1}$.',
      'Tính tích $B\' = C^{-1} B C$ (chú ý thứ tự nhân ma trận).'
    ],
    solution: '<p><strong>Bước 1:</strong> Ma trận chuyển từ cơ sở $\\{\\vec{e}_1, \\vec{e}_2\\}$ sang $\\{\\vec{e}\'_1, \\vec{e}\'_2\\}$ (xếp tọa độ $\\vec{e}\'_1, \\vec{e}\'_2$ theo cột) là:</p>$$C = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix} \\implies \\det C = -2 \\implies C^{-1} = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}.$$<p><strong>Bước 2:</strong> Tính ma trận $B\' = C^{-1} B C$:</p>$$BC = \\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix} = \\begin{pmatrix} 3 & -1 \\\\ 3 & -3 \\end{pmatrix},$$<p>$$B\' = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}\\begin{pmatrix} 3 & -1 \\\\ 3 & -3 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 6 & -4 \\\\ 0 & 2 \\end{pmatrix} = \\begin{pmatrix} 3 & -2 \\\\ 0 & 1 \\end{pmatrix}.$$<p>Vậy phần tử ở hàng 1, cột 2 là $b\'_{12} = -2$.</p>'
  },
  {
    id: 'prac-1.6-5',
    level: 'intermediate',
    title: 'Phân biệt ánh xạ afin và phép biến đổi afin: Phép chiếu song song',
    source: 'SGK Bài 1.45',
    statement: '<p>Trong $\\mathbf{A}^n$, cho $m$-phẳng $\\alpha$ ($0 < m < n$) có phương $\\overline{\\alpha}$ và không gian vectơ $\\mathbf{W}$ bù với $\\overline{\\alpha}$ (tức $\\mathbf{V} = \\overline{\\alpha} \\oplus \\mathbf{W}$). Xét phép chiếu song song $p: \\mathbf{A}^n \\to \\mathbf{A}^n$ lên $\\alpha$ theo phương $\\mathbf{W}$ (tức $p(M) = M\' \\in \\alpha$ sao cho $\\overrightarrow{MM\'} \\in \\mathbf{W}$). Chứng minh $p$ là một ánh xạ afin, tìm ánh xạ tuyến tính liên kết của $p$, và giải thích vì sao $p$ không phải là phép biến đổi afin.</p>',
    quickCheck: null,
    hints: [
      'Phân tích $\\overrightarrow{MN} = \\overrightarrow{MM\'} + \\overrightarrow{M\'N\'} + \\overrightarrow{N\'N}$ với $\\overrightarrow{M\'N\'} \\in \\overline{\\alpha}$ và $\\overrightarrow{MM\'} - \\overrightarrow{NN\'} \\in \\mathbf{W}$.',
      'Kiểm tra xem $p$ có phải là song ánh của $\\mathbf{A}^n$ lên $\\mathbf{A}^n$ hay không.'
    ],
    solution: '<p><strong>1. Tính xác định và ánh xạ tuyến tính liên kết:</strong> Với mọi $M \\in \\mathbf{A}^n$, phẳng $M + \\mathbf{W}$ và $\\alpha$ có không gian chỉ phương bù nhau ($\\mathbf{V} = \\overline{\\alpha} \\oplus \\mathbf{W}$) nên cắt nhau tại một điểm duy nhất $M\' = p(M)$.</p><p>Lấy $M, N \\in \\mathbf{A}^n$, đặt $M\' = p(M) \\in \\alpha$ và $N\' = p(N) \\in \\alpha$. Ta có:</p>$$\\overrightarrow{MN} = \\overrightarrow{M\'N\'} + \\bigl(\\overrightarrow{MM\'} - \\overrightarrow{NN\'}\\bigr).$$<p>Ở đây $\\overrightarrow{M\'N\'} \\in \\overline{\\alpha}$ còn $\\overrightarrow{MM\'} - \\overrightarrow{NN\'} \\in \\mathbf{W}$. Vì $\\mathbf{V} = \\overline{\\alpha} \\oplus \\mathbf{W}$ nên $\\overrightarrow{M\'N\'} = \\pi(\\overrightarrow{MN})$, trong đó $\\pi: \\mathbf{V} \\to \\mathbf{V}$ là phép chiếu tuyến tính lên $\\overline{\\alpha}$ song song với $\\mathbf{W}$. Vậy $p$ là ánh xạ afin liên kết với $\\pi$.</p><p><strong>2. Vì sao $p$ không phải phép biến đổi afin:</strong> Vì $m < n$ nên $\\dim \\mathbf{W} = n - m \\ge 1$, do đó $\\ker \\pi = \\mathbf{W} \\neq \\{\\vec{0}\\}$ (và $p(\\mathbf{A}^n) = \\alpha \\neq \\mathbf{A}^n$). Vì $p$ không là song ánh nên $p$ không phải là phép biến đổi afin.</p>'
  },
  {
    id: 'prac-1.6-6',
    level: 'advanced',
    title: 'Chứng minh tính bảo toàn tỉ số đơn và đơn hình của phép afin',
    source: 'Nâng cao ĐHSP',
    statement: '<p>Cho ánh xạ afin $f: \\mathbf{A}^n \\to \\mathbf{A}\'^k$ liên kết với ánh xạ tuyến tính $\\varphi: \\mathbf{V} \\to \\mathbf{V}\'$. Chứng minh rằng:</p><p>(a) Nếu ba điểm phân biệt $M, P, Q$ thẳng hàng và $f(P) \\neq f(Q)$ thì $f(M), f(P), f(Q)$ thẳng hàng và $(f(M)f(P)f(Q)) = (MPQ)$.</p><p>(b) Nếu $f$ là phép biến đổi afin của $\\mathbf{A}^n$ thì $f$ biến mọi $m$-đơn hình $S(A_0, \\dots, A_m)$ thành $m$-đơn hình $S(f(A_0), \\dots, f(A_m))$.</p>',
    quickCheck: null,
    hints: [
      'Ở câu (a), viết $\\overrightarrow{MP} = \\lambda \\overrightarrow{MQ}$ rồi tác động $\\varphi$ vào hai vế.',
      'Ở câu (b), dùng tính đẳng cấu tuyến tính của $\\varphi$ để khẳng định $f(A_0), \\dots, f(A_m)$ độc lập, rồi tác động $\\varphi$ lên tổ hợp tâm tỉ cự.'
    ],
    solution: '<p><strong>(a) Bảo toàn tỉ số đơn:</strong> Giả sử $(MPQ) = \\lambda$, nghĩa là $\\overrightarrow{MP} = \\lambda \\overrightarrow{MQ}$. Ký hiệu $M\' = f(M), P\' = f(P), Q\' = f(Q)$. Do tính tuyến tính của $\\varphi$:</p>$$\\overrightarrow{M\'P\'} = \\varphi(\\overrightarrow{MP}) = \\varphi(\\lambda \\overrightarrow{MQ}) = \\lambda \\varphi(\\overrightarrow{MQ}) = \\lambda \\overrightarrow{M\'Q\'}.$$<p>Vì $P\' \\neq Q\'$, đẳng thức trên chứng tỏ $M\', P\', Q\'$ thẳng hàng và $(M\'P\'Q\') = \\lambda = (MPQ)$.</p><p><strong>(b) Ảnh của $m$-đơn hình:</strong> Vì $f$ là phép biến đổi afin nên $\\varphi$ là phép đẳng cấu tuyến tính. Hệ $A_0, \\dots, A_m$ độc lập kéo theo $\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$ độc lập tuyến tính, do đó ảnh $\\{\\overrightarrow{A\'_0A\'_1}, \\dots, \\overrightarrow{A\'_0A\'_m}\\}$ cũng độc lập tuyến tính ($A\'_i = f(A_i)$), nên $S(A\'_0, \\dots, A\'_m)$ là một $m$-đơn hình.</p><p>Với điểm $O$ cố định và $O\' = f(O)$, điểm $X \\in S(A_0, \\dots, A_m)$ khi và chỉ khi $\\overrightarrow{OX} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i}$ ($\\lambda_i \\ge 0, \\sum_{i=0}^m \\lambda_i = 1$). Tác động đẳng cấu tuyến tính $\\varphi$ vào hai vế được:</p>$$\\overrightarrow{O\'f(X)} = \\varphi(\\overrightarrow{OX}) = \\sum_{i=0}^{m} \\lambda_i \\varphi(\\overrightarrow{OA_i}) = \\sum_{i=0}^{m} \\lambda_i \\overrightarrow{O\'A\'_i}.$$<p>Vì $\\varphi$ là song ánh nên phép tương ứng $X \\leftrightarrow f(X)$ cho $f\\bigl(S(A_0, \\dots, A_m)\\bigr) = S(A\'_0, \\dots, A\'_m)$.</p>'
  }
];

window.AfinApp.LESSON_EXERCISES['1.7'] = [
  {
    id: 'prac-1.7-1',
    level: 'basic',
    title: 'Nhận diện các khái niệm thuộc Hình học afin',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong các khái niệm và tính chất sau đây của mặt phẳng:</p><p>(1) Quan hệ hai đường thẳng song song; &nbsp; (2) Tam giác cân; &nbsp; (3) Trọng tâm của tam giác; &nbsp; (4) Đường tròn; &nbsp; (5) Tỉ số đơn của ba điểm thẳng hàng; &nbsp; (6) Đường phân giác trong của góc.</p><p>Có bao nhiêu tính chất thuộc Hình học afin (tức là bất biến qua nhóm afin $\\mathscr{A}^2$)?</p>',
    quickCheck: {
      placeholder: 'VD: 2',
      accept: ['3'],
      displayAnswer: '$3$ tính chất: (1), (3), (5)'
    },
    hints: [
      'Hình học afin chỉ bảo toàn các quan hệ liên thuộc, song song, tỉ số đơn và tâm tỉ cự.',
      'Mọi khái niệm liên quan đến độ dài đoạn thẳng và số đo góc đều KHÔNG thuộc Hình học afin.'
    ],
    solution: '<p>Kiểm tra từng tính chất dưới tác động của nhóm afin $\\mathscr{A}^2$:</p><ul><li><strong>(1) Hai đường thẳng song song:</strong> Bất biến afin (phép afin bảo toàn tính song song).</li><li><strong>(2) Tam giác cân:</strong> Không bất biến (phụ thuộc độ dài cạnh).</li><li><strong>(3) Trọng tâm tam giác:</strong> Bất biến afin (là tâm tỉ cự với các hệ số bằng nhau).</li><li><strong>(4) Đường tròn:</strong> Không bất biến (trong $\\mathbf{A}^2$ đường tròn tương đương afin với đường elip).</li><li><strong>(5) Tỉ số đơn của 3 điểm thẳng hàng:</strong> Bất biến afin.</li><li><strong>(6) Đường phân giác:</strong> Không bất biến (phụ thuộc số đo góc).</li></ul><p>Vậy có đúng $3$ tính chất thuộc Hình học afin là (1), (3) và (5).</p>'
  },
  {
    id: 'prac-1.7-2',
    level: 'basic',
    title: 'Áp dụng định lí Ménélaus tính tỉ số đơn',
    source: 'SGK Bài 1.50',
    statement: '<p>Cho tam giác $ABC$. Lấy điểm $P$ trên đường thẳng $BC$ sao cho $(PBC) = 2$, điểm $Q$ trên đường thẳng $CA$ sao cho $(QCA) = -3$. Đường thẳng $PQ$ cắt đường thẳng $AB$ tại $R$. Tính tỉ số đơn $(RAB)$.</p>',
    quickCheck: {
      placeholder: 'VD: 1/3',
      accept: ['-1/6'],
      displayAnswer: '$(RAB) = -\\frac{1}{6}$'
    },
    hints: [
      'Ba điểm $P \\in BC, Q \\in CA, R \\in AB$ thẳng hàng nên thỏa mãn định lí Ménélaus.',
      'Thay $(PBC) = 2$ và $(QCA) = -3$ vào $(PBC)\\cdot(QCA)\\cdot(RAB) = 1$.'
    ],
    solution: '<p>Vì ba điểm $P \\in BC$, $Q \\in CA$, $R \\in AB$ (không trùng các đỉnh) thẳng hàng, theo định lí Ménélaus ta có:</p>$$(PBC)\\cdot(QCA)\\cdot(RAB) = 1.$$<p>Thay $(PBC) = 2$ và $(QCA) = -3$ vào hệ thức trên:</p>$$2 \\cdot (-3) \\cdot (RAB) = 1 \\iff -6\\,(RAB) = 1 \\iff (RAB) = -\\frac{1}{6}.$$<p><em>(Vì $(RAB) = -\\frac{1}{6} \\neq 1$ nên $PQ$ thực sự cắt $AB$ tại $R$ nằm giữa $A$ và $B$.)</em></p>'
  },
  {
    id: 'prac-1.7-3',
    level: 'intermediate',
    title: 'Áp dụng định lí Céva cho ba đường thẳng đồng quy',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Cho tam giác $ABC$. Lấy $A\' \\in BC$ thỏa $\\overrightarrow{A\'B} = -2\\overrightarrow{A\'C}$ và $B\' \\in CA$ thỏa $\\overrightarrow{B\'C} = -\\frac{1}{3}\\overrightarrow{B\'A}$. Biết ba đường thẳng $AA\', BB\', CC\'$ đồng quy tại $O$ (với $C\' = CO \\cap AB$). Tính tỉ số đơn $(C\'AB)$.</p>',
    quickCheck: {
      placeholder: 'VD: -2',
      accept: ['-3/2'],
      displayAnswer: '$(C\'AB) = -\\frac{3}{2}$'
    },
    hints: [
      'Đọc đúng hai tỉ số đơn $(A\'BC) = -2$ và $(B\'CA) = -\\frac{1}{3}$ theo thứ tự điểm.',
      'Áp dụng định lí Céva $(A\'BC)\\cdot(B\'CA)\\cdot(C\'AB) = -1$.'
    ],
    solution: '<p>Từ giả thiết ta có $(A\'BC) = -2$ và $(B\'CA) = -\\frac{1}{3}$.</p><p>Vì ba đường thẳng $AA\', BB\', CC\'$ đồng quy tại $O$, theo định lí Céva ta có:</p>$$(A\'BC)\\cdot(B\'CA)\\cdot(C\'AB) = -1.$$<p>Thay số vào được:</p>$$(-2)\\cdot\\left(-\\frac{1}{3}\\right)\\cdot(C\'AB) = -1 \\iff \\frac{2}{3}(C\'AB) = -1 \\iff (C\'AB) = -\\frac{3}{2}.$$'
  },
  {
    id: 'prac-1.7-4',
    level: 'intermediate',
    title: 'Chứng minh định lí Ménélaus trong $\\mathbf{A}^n$',
    source: 'SGK Bài 1.51',
    statement: '<p>Cho tam giác $ABC$ trong $\\mathbf{A}^n$ và ba điểm $P, Q, R$ lần lượt nằm trên các đường thẳng $BC, CA, AB$ (không trùng với các đỉnh $A, B, C$). Chứng minh rằng $P, Q, R$ thẳng hàng khi và chỉ khi</p>$$(PBC)\\cdot(QCA)\\cdot(RAB) = 1.$$',
    quickCheck: null,
    hints: [
      'Chọn mục tiêu afin $\\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$ trong mặt phẳng $(ABC)$ và đặt $(PBC) = \\alpha$, $(QCA) = \\beta$, $(RAB) = \\gamma$.',
      'Tính tọa độ $P, Q, R$ theo $\\alpha, \\beta, \\gamma$ rồi xét điều kiện định thức cấp 3 (bổ sung cột $1$) bằng $0$.'
    ],
    solution: '<p>Đặt $(PBC) = \\alpha$, $(QCA) = \\beta$, $(RAB) = \\gamma$. Vì $P, Q, R$ không trùng các đỉnh nên $\\alpha, \\beta, \\gamma \\notin \\{0, 1\\}$.</p><p>Trong mặt phẳng $(ABC)$, chọn mục tiêu afin $\\mathscr{R} = \\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$. Từ $\\overrightarrow{PB} = \\alpha\\overrightarrow{PC}$ suy ra $\\overrightarrow{AB} - \\overrightarrow{AP} = \\alpha(\\overrightarrow{AC} - \\overrightarrow{AP})$, nên $\\overrightarrow{AP} = \\frac{1}{1-\\alpha}\\overrightarrow{AB} - \\frac{\\alpha}{1-\\alpha}\\overrightarrow{AC}$. Tương tự cho $Q, R$, ta có tọa độ của 3 điểm là:</p>$$P\\left(\\frac{1}{1-\\alpha}, \\frac{-\\alpha}{1-\\alpha}\\right), \\qquad Q\\left(0, \\frac{1}{1-\\beta}\\right), \\qquad R\\left(\\frac{-\\gamma}{1-\\gamma}, 0\\right).$$<p>Ba điểm $P, Q, R$ thẳng hàng (tức phụ thuộc trong $\\mathbf{A}^2$) khi và chỉ khi:</p>$$\\det \\begin{pmatrix} \\frac{1}{1-\\alpha} & \\frac{-\\alpha}{1-\\alpha} & 1 \\\\ 0 & \\frac{1}{1-\\beta} & 1 \\\\ \\frac{-\\gamma}{1-\\gamma} & 0 & 1 \\end{pmatrix} = 0 \\iff \\det \\begin{pmatrix} 1 & -\\alpha & 1-\\alpha \\\\ 0 & 1 & 1-\\beta \\\\ -\\gamma & 0 & 1-\\gamma \\end{pmatrix} = 0.$$<p>Khai triển định thức vế phải ta được:</p>$$(1 - \\gamma) + \\alpha\\gamma(1 - \\beta) + \\gamma(1 - \\alpha) = 1 - \\alpha\\beta\\gamma = 0 \\iff \\alpha\\beta\\gamma = 1.$$<p>Vậy $P, Q, R$ thẳng hàng $\\iff (PBC)\\cdot(QCA)\\cdot(RAB) = 1$.</p>'
  },
  {
    id: 'prac-1.7-5',
    level: 'intermediate',
    title: 'Kiểm tra cấu trúc nhóm của phép tịnh tiến và phép vị tự',
    source: 'SGK Bài 1.49',
    statement: '<p>Trong $\\mathbf{A}^n$:</p><p>(a) Chứng minh tập hợp $\\mathscr{T}$ tất cả các phép tịnh tiến lập thành một nhóm con chuẩn tắc của nhóm afin $\\mathscr{A}^n$.</p><p>(b) Tập hợp $\\mathscr{H}$ tất cả các phép vị tự (kể cả phép đồng nhất) có lập thành một nhóm các phép biến đổi hay không? Giải thích bằng phản ví dụ cụ thể trong $\\mathbf{A}^2$.</p>',
    quickCheck: null,
    hints: [
      'Ở (a), chứng minh $\\mathscr{T}$ đóng với hợp thành và nghịch đảo, rồi tính $f \\circ t_{\\vec{u}} \\circ f^{-1}$ với $f \\in \\mathscr{A}^n$.',
      'Ở (b), lấy hai phép vị tự khác tâm có tích hai tỉ số $k_1 k_2 = 1$ (ví dụ $k_1 = 2, k_2 = 1/2$).'
    ],
    solution: '<p><strong>(a) $\\mathscr{T}$ là nhóm con chuẩn tắc của $\\mathscr{A}^n$:</strong></p><ul><li>Mọi phép tịnh tiến $t_{\\vec{u}}$ là song ánh afin có ánh xạ liên kết $\\mathrm{Id}_{\\mathbf{V}}$, nên $\\mathscr{T} \\subset \\mathscr{A}^n$.</li><li>Với $t_{\\vec{u}}, t_{\\vec{v}} \\in \\mathscr{T}$: $t_{\\vec{u}} \\circ t_{\\vec{v}} = t_{\\vec{u}+\\vec{v}} \\in \\mathscr{T}$ và $(t_{\\vec{u}})^{-1} = t_{-\\vec{u}} \\in \\mathscr{T}$, nên $\\mathscr{T}$ là nhóm con.</li><li>Với $f \\in \\mathscr{A}^n$ liên kết với $\\varphi$ và $M\' = f(M)$: $f(t_{\\vec{u}}(f^{-1}(M\')))$ có $\\overrightarrow{M\' f(t_{\\vec{u}}(M))} = \\varphi(\\overrightarrow{M t_{\\vec{u}}(M)}) = \\varphi(\\vec{u})$, suy ra $f \\circ t_{\\vec{u}} \\circ f^{-1} = t_{\\varphi(\\vec{u})} \\in \\mathscr{T}$. Do đó $\\mathscr{T}$ là nhóm con chuẩn tắc.</li></ul><p><strong>(b) $\\mathscr{H}$ KHÔNG là một nhóm:</strong></p><p>Trong $\\mathbf{A}^2$, xét $h_1$ là phép vị tự tâm $I_1(0, 0)$ tỉ số $k_1 = 2$: $h_1(x_1, x_2) = (2x_1, 2x_2)$, và $h_2$ là phép vị tự tâm $I_2(1, 0)$ tỉ số $k_2 = \\frac{1}{2}$: $h_2(y_1, y_2) = \\left(\\frac{1}{2}(y_1 - 1) + 1, \\; \\frac{1}{2}y_2\\right)$.</p><p>Hợp thành $(h_2 \\circ h_1)(x_1, x_2) = \\left(x_1 + \\frac{1}{2}, \\; x_2\\right)$ là phép tịnh tiến theo vectơ $\\left(\\frac{1}{2}, 0\\right) \\neq \\vec{0}$, không có điểm bất động nào nên không thể là phép vị tự. Vậy $\\mathscr{H}$ không đóng với phép hợp thành, nên không lập thành nhóm.</p>'
  },
  {
    id: 'prac-1.7-6',
    level: 'advanced',
    title: 'Kết hợp Céva và Ménélaus tính tỉ số liên hợp điều hòa',
    source: 'Nâng cao ĐHSP',
    statement: '<p>Cho tam giác $ABC$. Ba đường thẳng $AA\', BB\', CC\'$ ($A\' \\in BC, B\' \\in CA, C\' \\in AB$, không trùng đỉnh) đồng quy tại $O$, biết $(A\'BC) = -\\frac{1}{2}$ và $(B\'CA) = -3$. Đường thẳng $B\'C\'$ cắt đường thẳng $BC$ tại $K$. Tính tỉ số đơn $(KBC)$.</p>',
    quickCheck: {
      placeholder: 'VD: 2',
      accept: ['1/2', '0.5'],
      displayAnswer: '$(KBC) = \\frac{1}{2}$'
    },
    hints: [
      'Bước 1: Dùng định lí Céva cho $AA\', BB\', CC\'$ đồng quy để tính $(C\'AB)$.',
      'Bước 2: Dùng định lí Ménélaus cho 3 điểm thẳng hàng $K, B\', C\'$ trên 3 cạnh tam giác $ABC$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Vì $AA\', BB\', CC\'$ đồng quy, áp dụng định lí Céva:</p>$$(A\'BC)\\cdot(B\'CA)\\cdot(C\'AB) = -1 \\implies \\left(-\\frac{1}{2}\\right)(-3)(C\'AB) = -1 \\implies (C\'AB) = -\\frac{2}{3}.$$<p><strong>Bước 2:</strong> Vì $K \\in BC$, $B\' \\in CA$, $C\' \\in AB$ thẳng hàng, áp dụng định lí Ménélaus:</p>$$(KBC)\\cdot(B\'CA)\\cdot(C\'AB) = 1 \\implies (KBC)\\cdot(-3)\\cdot\\left(-\\frac{2}{3}\\right) = 1 \\implies 2(KBC) = 1 \\implies (KBC) = \\frac{1}{2}.$$<p><em>(Nhận xét: $(KBC) = -(A\'BC)$, nghĩa là $A\'$ và $K$ chia điều hòa đoạn $BC$.)</em></p>'
  }
];

window.AfinApp.LESSON_EXERCISES['1.8'] = [
  {
    id: 'prac-1.8-1',
    level: 'basic',
    title: 'Tìm tâm của mặt bậc hai trong $\\mathbf{A}^3$',
    source: 'SGK Bài 1.56',
    statement: '<p>Trong $\\mathbf{A}^3$, cho mặt bậc hai $(S)$ có phương trình:</p>$$x_1^2 + 2x_2^2 - x_3^2 + 2x_1 x_2 - 4x_1 + 2x_2 + 6x_3 - 5 = 0.$$<p>Tìm tọa độ tâm $I$ của $(S)$ và kiểm tra xem $I$ có phải điểm kì dị của $(S)$ hay không.</p>',
    quickCheck: {
      placeholder: 'VD: (1,-2,3)',
      accept: ['(5,-3,3)', '5,-3,3'],
      displayAnswer: '$I(5, -3, 3)$ (không phải điểm kì dị)'
    },
    hints: [
      'Viết phương trình dưới dạng ma trận $[x]^* A [x] + 2[a]^* [x] + a_0 = 0$.',
      'Giải hệ phương trình tâm $A[x] + [a] = 0$, sau đó thay $I$ vào vế trái của $(S)$ để xét tính kì dị.'
    ],
    solution: '<p><strong>Bước 1:</strong> Viết ma trận đối xứng $A$ và vectơ cột $[a]$:</p>$$A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 2 & 0 \\\\ 0 & 0 & -1 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} -2 \\\\ 1 \\\\ 3 \\end{pmatrix}, \\qquad a_0 = -5.$$<p>Ta có $\\det A = -1(2 - 1) = -1 \\neq 0$, nên $(S)$ có tâm duy nhất.</p><p><strong>Bước 2:</strong> Giải hệ $A[x] + [a] = 0$:</p>$$\\begin{cases} x_1 + x_2 - 2 = 0 \\\\ x_1 + 2x_2 + 1 = 0 \\\\ -x_3 + 3 = 0 \\end{cases} \\iff \\begin{cases} x_3 = 3 \\\\ x_2 = -3 \\\\ x_1 = 5. \\end{cases}$$<p>Vậy tâm của $(S)$ là $I(5, -3, 3)$.</p><p><strong>Bước 3:</strong> Kiểm tra điểm kì dị bằng cách tính $f(I) = [a]^*[x_0] + a_0$:</p>$$f(5, -3, 3) = (-2)(5) + 1(-3) + 3(3) - 5 = -9 \\neq 0.$$<p>Vì $I \\notin (S)$ nên $I$ không phải là điểm kì dị của $(S)$.</p>'
  },
  {
    id: 'prac-1.8-2',
    level: 'basic',
    title: 'Viết phương trình mặt phẳng kính liên hợp với một phương',
    source: 'Củng cố chuẩn thi',
    statement: '<p>Trong $\\mathbf{A}^3$, cho mặt bậc hai $(S): 2x_1^2 - x_2^2 + 3x_3^2 + 2x_1 x_3 - 4x_1 + 6x_2 - 2x_3 + 1 = 0$. Mặt phẳng kính liên hợp với phương vectơ $\\vec{c} = (1, 1, 0)$ có phương trình dạng $2x_1 + ax_2 + bx_3 + d = 0$. Tìm bộ ba số $(a, b, d)$.</p>',
    quickCheck: {
      placeholder: 'VD: (1,-2,3)',
      accept: ['(-1,1,1)', '-1,1,1'],
      displayAnswer: '$(a, b, d) = (-1, 1, 1)$ (tức $2x_1 - x_2 + x_3 + 1 = 0$)'
    },
    hints: [
      'Kiểm tra $[c]^* A [c] \\neq 0$ (tức $\\vec{c}$ không phải phương tiệm cận).',
      'Áp dụng công thức siêu phẳng kính $[c]^*(A[x] + [a]) = 0$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Xác định $A$ và $[a]$:</p>$$A = \\begin{pmatrix} 2 & 0 & 1 \\\\ 0 & -1 & 0 \\\\ 1 & 0 & 3 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} -2 \\\\ 3 \\\\ -1 \\end{pmatrix}.$$<p>Với $[c] = (1, 1, 0)^T$, ta có $A[c] = (2, -1, 1)^T$, nên $[c]^* A [c] = 1(2) + 1(-1) + 0(1) = 1 \\neq 0$. Vậy tồn tại duy nhất mặt phẳng kính liên hợp với $\\vec{c}$.</p><p><strong>Bước 2:</strong> Phương trình mặt phẳng kính là $[c]^*(A[x] + [a]) = 0$:</p>$$(2x_1 - x_2 + x_3) + \\bigl(1(-2) + 1(3) + 0(-1)\\bigr) = 0 \\iff 2x_1 - x_2 + x_3 + 1 = 0.$$<p>Vậy $(a, b, d) = (-1, 1, 1)$.</p>'
  },
  {
    id: 'prac-1.8-3',
    level: 'intermediate',
    title: 'Đưa đường bậc hai về dạng chuẩn tắc afin và phân loại trong $\\mathbf{A}^2$',
    source: 'SGK Bài 1.58',
    statement: '<p>Trong $\\mathbf{A}^2$, xét đường bậc hai $(C)$ có phương trình:</p>$$x_1^2 + 4x_1 x_2 + 4x_2^2 - 2x_1 + 4x_2 + 5 = 0.$$<p>Bằng cách biến đổi về dạng chuẩn tắc afin, hãy cho biết tên gọi của đường bậc hai $(C)$ trong 9 loại đường bậc hai ở $\\mathbf{A}^2$ (ví dụ: <em>elip</em>, <em>hypebol</em>, <em>parabol</em>...).</p>',
    quickCheck: {
      placeholder: 'VD: elip',
      accept: ['parabol', 'duongparabol', 'đườngparabol'],
      displayAnswer: 'Đường parabol ($x\'_1^2 = 2x\'_2$)'
    },
    hints: [
      'Nhận xét $x_1^2 + 4x_1 x_2 + 4x_2^2 = (x_1 + 2x_2)^2$.',
      'Biểu diễn phần bậc nhất theo $x_1 + 2x_2$ và $x_2$, rồi đặt đổi biến afin để đưa về một trong 3 dạng chuẩn tắc.'
    ],
    solution: '<p><strong>Bước 1:</strong> Gom bình phương đủ ở phần bậc hai:</p>$$(x_1 + 2x_2)^2 - 2x_1 + 4x_2 + 5 = 0.$$<p>Viết $-2x_1 + 4x_2 = -2(x_1 + 2x_2) + 8x_2$:</p>$$(x_1 + 2x_2)^2 - 2(x_1 + 2x_2) + 1 + 8x_2 + 4 = 0 \\iff (x_1 + 2x_2 - 1)^2 = -8\\left(x_2 + \\frac{1}{2}\\right).$$<p><strong>Bước 2:</strong> Thực hiện phép đổi mục tiêu afin: $\\begin{cases} x\'_1 = x_1 + 2x_2 - 1 \\\\ x\'_2 = -4x_2 - 2 \\end{cases}$ (ma trận biến đổi có $\\det = -4 \\neq 0$, hợp lệ). Khi đó phương trình trở thành:</p>$$x\'_1{}^2 = 2x\'_2.$$<p>Đây là dạng chuẩn tắc (III) với $r = 1$, nên $(C)$ là một <strong>đường parabol</strong>.</p>'
  },
  {
    id: 'prac-1.8-4',
    level: 'intermediate',
    title: 'Đưa mặt bậc hai về dạng chuẩn tắc afin trong $\\mathbf{A}^3$',
    source: 'SGK Bài 1.60',
    statement: '<p>Trong $\\mathbf{A}^3$, đưa mặt bậc hai $(S): -x_1^2 + 2x_3^2 - 2x_1 x_2 - 2x_2 x_3 + 2x_3 = 0$ về dạng chuẩn tắc afin $\\sum_{i=1}^r \\varepsilon_i x\'_i{}^2 = 1$ (trong đó $\\varepsilon_i = \\pm 1$ và có $k$ dấu trừ). Hãy xác định cặp chỉ số $(r, k)$ và gọi tên mặt bậc hai $(S)$.</p>',
    quickCheck: {
      placeholder: 'VD: (3,0)',
      accept: ['(3,1)', '3,1'],
      displayAnswer: '$(r, k) = (3, 1)$ — Mặt hypeboloit một tầng'
    },
    hints: [
      'Dùng thuật toán Lagrange: gom theo $x_1$ trước: $-(x_1^2 + 2x_1 x_2) = -(x_1 + x_2)^2 + x_2^2$.',
      'Tiếp tục gom theo $x_2$, rồi gom theo $x_3$ để hoàn thành bình phương.'
    ],
    solution: '<p><strong>Bước 1:</strong> Áp dụng phép biến đổi Lagrange lần lượt theo $x_1, x_2, x_3$:</p>$$-(x_1^2 + 2x_1 x_2) + 2x_3^2 - 2x_2 x_3 + 2x_3 = 0$$<p>$$\\iff -(x_1 + x_2)^2 + \\bigl(x_2^2 - 2x_2 x_3\\bigr) + 2x_3^2 + 2x_3 = 0$$<p>$$\\iff -(x_1 + x_2)^2 + (x_2 - x_3)^2 - x_3^2 + 2x_3^2 + 2x_3 = 0$$<p>$$\\iff -(x_1 + x_2)^2 + (x_2 - x_3)^2 + (x_3 + 1)^2 = 1.$$<p><strong>Bước 2:</strong> Đặt phép đổi mục tiêu afin: $\\begin{cases} x\'_1 = x_1 + x_2 \\\\ x\'_2 = x_2 - x_3 \\\\ x\'_3 = x_3 + 1 \\end{cases}$ ($\\det = 1 \\neq 0$), phương trình chuẩn tắc của $(S)$ là:</p>$$-x\'_1{}^2 + x\'_2{}^2 + x\'_3{}^2 = 1.$$<p>Đây là dạng chuẩn tắc (I) với $r = 3$, số dấu trừ $k = 1$, nên $(r, k) = (3, 1)$ và $(S)$ là <strong>mặt hypeboloit một tầng</strong>.</p>'
  },
  {
    id: 'prac-1.8-5',
    level: 'intermediate',
    title: 'Tìm hai họ đường sinh thẳng của mặt paraboloit hypebolic',
    source: 'SGK Bài 1.62',
    statement: '<p>Trong $\\mathbf{A}^3$, xét mặt paraboloit hypebolic (mặt yên ngựa) có phương trình $x_1^2 - x_2^2 = 2x_3$.</p><p>(a) Viết phương trình hai họ đường sinh thẳng nằm hoàn toàn trên mặt này.</p><p>(b) Tìm phương trình hai đường sinh thẳng đi qua điểm $M(3, 1, 4)$ thuộc mặt bậc hai đó.</p>',
    quickCheck: null,
    hints: [
      'Phân tích vế trái thành $(x_1 - x_2)(x_1 + x_2) = 2x_3$.',
      'Tách thành hệ hai phương trình bậc nhất theo tham số $\\lambda \\in \\mathbb{R}$ hoặc $\\mu \\in \\mathbb{R}$, rồi thay tọa độ $M(3, 1, 4)$ để tìm $\\lambda, \\mu$.'
    ],
    solution: '<p><strong>(a) Hai họ đường sinh thẳng:</strong> Viết lại phương trình mặt dưới dạng $(x_1 - x_2)(x_1 + x_2) = 2x_3$. Với mỗi tham số thực $\\lambda \\in \\mathbb{R}$ và $\\mu \\in \\mathbb{R}$, ta có hai họ đường thẳng sau đều nằm trọn trên mặt:</p><ul><li><strong>Họ thứ nhất ($d_\\lambda$):</strong> $\\begin{cases} x_1 - x_2 = 2\\lambda \\\\ \\lambda(x_1 + x_2) = x_3 \\end{cases} \\quad (\\lambda \\in \\mathbb{R});$</li><li><strong>Họ thứ hai ($\\delta_\\mu$):</strong> $\\begin{cases} x_1 + x_2 = 2\\mu \\\\ \\mu(x_1 - x_2) = x_3 \\end{cases} \\quad (\\mu \\in \\mathbb{R}).$</li></ul><p>(Thật vậy, nhân hai phương trình trong mỗi hệ luôn suy ra $(x_1 - x_2)(x_1 + x_2) = 2x_3$, và trong mỗi hệ hai mặt phẳng cắt nhau theo một đường thẳng vì hai vectơ pháp tuyến không cùng phương.)</p><p><strong>(b) Hai đường sinh đi qua $M(3, 1, 4)$:</strong> Kiểm tra $3^2 - 1^2 = 8 = 2(4)$, nên $M$ thuộc mặt.</p><ul><li>Thay $M$ vào họ $d_\\lambda$: $3 - 1 = 2\\lambda \\implies \\lambda = 1$, được đường sinh $d_1: \\begin{cases} x_1 - x_2 = 2 \\\\ x_1 + x_2 - x_3 = 0. \\end{cases}$</li><li>Thay $M$ vào họ $\\delta_\\mu$: $3 + 1 = 2\\mu \\implies \\mu = 2$, được đường sinh $\\delta_2: \\begin{cases} x_1 + x_2 = 4 \\\\ 2x_1 - 2x_2 - x_3 = 0. \\end{cases}$</li></ul>'
  },
  {
    id: 'prac-1.8-6',
    level: 'advanced',
    title: 'Điều kiện đường thẳng nằm trên siêu mặt bậc hai & Ứng dụng mặt kẻ',
    source: 'Nâng cao ĐHSP',
    statement: '<p>Trong $\\mathbf{A}^n$, xét siêu mặt bậc hai $(S): [x]^* A [x] + 2[a]^*[x] + a_0 = 0$ và đường thẳng $d$ đi qua $B \\in (S)$ có vectơ chỉ phương $\\vec{c} \\neq \\vec{0}$.</p><p>(a) Chứng minh đường thẳng $d$ nằm hoàn toàn trên $(S)$ khi và chỉ khi $\\vec{c}$ là một phương tiệm cận của $(S)$ và $B$ thuộc siêu phẳng $[c]^*(A[x] + [a]) = 0$.</p><p>(b) Áp dụng kết quả trên, chứng minh qua mỗi điểm $M$ thuộc mặt hypeboloit một tầng $x_1^2 + x_2^2 - x_3^2 = 1$ có đúng hai đường sinh thẳng nằm trên mặt đó.</p>',
    quickCheck: null,
    hints: [
      'Ở (a), thế phương trình tham số $[x] = [b] + t[c]$ vào phương trình của $(S)$ để thu được tam thức theo $t$.',
      'Ở (b), chuẩn hóa $c_3 = 1$ rồi xét giao điểm của đường tròn $c_1^2 + c_2^2 = 1$ và đường thẳng $b_1 c_1 + b_2 c_2 = b_3$.'
    ],
    solution: '<p><strong>(a) Điều kiện $d \\subset (S)$:</strong> Viết phương trình tham số của $d$: $[x] = [b] + t[c]$ ($t \\in \\mathbb{R}$). Thế vào phương trình của $(S)$:</p>$$([c]^* A [c])t^2 + 2\\bigl([c]^*(A[b] + [a])\\bigr)t + f(B) = 0.$$<p>Vì $B \\in (S)$ nên $f(B) = 0$. Đường thẳng $d$ nằm hoàn toàn trên $(S)$ khi và chỉ khi phương trình trên nghiệm đúng với mọi $t \\in \\mathbb{R}$, tương đương với mọi hệ số của $t^2$ và $t$ đều bằng $0$:</p>$$[c]^* A [c] = 0 \\quad \\text{và} \\quad [c]^*(A[b] + [a]) = 0.$$<p>Điều này có nghĩa là $\\vec{c}$ là phương tiệm cận và $B$ nằm trên siêu phẳng $[c]^*(A[x] + [a]) = 0$.</p><p><strong>(b) Áp dụng cho hypeboloit một tầng $x_1^2 + x_2^2 - x_3^2 = 1$:</strong> Lấy điểm $M(b_1, b_2, b_3)$ bất kỳ trên mặt, tức $b_1^2 + b_2^2 - b_3^2 = 1$. Theo câu (a), đường thẳng qua $M$ có vectơ chỉ phương $\\vec{c} = (c_1, c_2, c_3) \\neq \\vec{0}$ nằm trên mặt khi và chỉ khi:</p>$$\\begin{cases} c_1^2 + c_2^2 - c_3^2 = 0 \\\\ b_1 c_1 + b_2 c_2 - b_3 c_3 = 0. \\end{cases}$$<p>Nhận xét $c_3 \\neq 0$ (vì nếu $c_3 = 0$ thì $c_1^2 + c_2^2 = 0 \\implies c_1 = c_2 = 0$, vô lý). Chuẩn hóa phương bằng cách chọn $c_3 = 1$, hệ trở thành tìm giao điểm của đường tròn $c_1^2 + c_2^2 = 1$ và đường thẳng $b_1 c_1 + b_2 c_2 = b_3$ trong mặt phẳng tọa độ $(c_1, c_2)$.</p><p>Khoảng cách từ gốc $(0, 0)$ đến đường thẳng $b_1 c_1 + b_2 c_2 = b_3$ là:</p>$$\\delta = \\frac{|b_3|}{\\sqrt{b_1^2 + b_2^2}} = \\frac{|b_3|}{\\sqrt{1 + b_3^2}} < 1.$$<p>Vì $\\delta < 1$ (bán kính đường tròn) nên đường thẳng luôn cắt đường tròn tại đúng $2$ điểm phân biệt $(c_1, c_2)$, cho ra đúng $2$ phương $\\vec{c}$ không tỉ lệ. Vậy qua mọi điểm $M$ trên mặt đều có đúng $2$ đường sinh thẳng.</p>'
  }
];
