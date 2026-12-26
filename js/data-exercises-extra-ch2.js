window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};
(function () {
  var extra = {
    /* =========================================================
       §2.1 — Tích vô hướng, Tích có hướng & Tích hỗn hợp
       ========================================================= */
    '2.1': [
      {
        id: 'x2-2.1-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Đẳng thức Lagrange giữa tích có hướng và tích vô hướng',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Trong không gian vectơ Ơclit $\\mathbf{V}_E^3$, với mọi $\\vec{a}, \\vec{b} \\in \\mathbf{V}_E^3$, ta luôn có đẳng thức Lagrange $|\\vec{a} \\wedge \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2\\,|\\vec{b}|^2$.</p>',
        isTrue: true,
        hints: [
          'Nhắc lại định nghĩa độ dài tích có hướng $|\\vec{a} \\wedge \\vec{b}| = |\\vec{a}|\\,|\\vec{b}|\\sin\\theta$ và tích vô hướng $\\vec{a} \\cdot \\vec{b} = |\\vec{a}|\\,|\\vec{b}|\\cos\\theta$.',
          'Với $\\vec{a} = \\vec{0}$ hoặc $\\vec{b} = \\vec{0}$, cả hai vế đều bằng $0$.'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Nếu $\\vec{a} = \\vec{0}$ hoặc $\\vec{b} = \\vec{0}$ thì cả hai vế đều bằng $0$.</p>' +
          '<p>Nếu $\\vec{a} \\neq \\vec{0}$ và $\\vec{b} \\neq \\vec{0}$, gọi $\\theta = (\\widehat{\\vec{a}, \\vec{b}}) \\in [0, \\pi]$. Khi đó:</p>' +
          '$$|\\vec{a} \\wedge \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2(\\sin^2\\theta + \\cos^2\\theta) = |\\vec{a}|^2|\\vec{b}|^2.$$'
      },
      {
        id: 'x2-2.1-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tìm tham số để hai vectơ trực giao trong $\\mathbf{V}_E^3$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{V}_E^3$ với cơ sở trực chuẩn, cho hai vectơ $\\vec{u} = (2, -3, 1)$ và $\\vec{v} = (m, 2, -4)$. Hai vectơ $\\vec{u}$ và $\\vec{v}$ vuông góc với nhau khi $m =$ [ ___ ].</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 5',
          accept: ['5', 'm=5'],
          displayAnswer: '$5$'
        },
        hints: [
          'Hai vectơ vuông góc (trực giao) khi và chỉ khi $\\vec{u} \\cdot \\vec{v} = 0$.',
          'Trong cơ sở trực chuẩn, $\\vec{u} \\cdot \\vec{v} = u_1 v_1 + u_2 v_2 + u_3 v_3$.'
        ],
        solution: '<p>Trong cơ sở trực chuẩn của $\\mathbf{V}_E^3$, điều kiện trực giao là:</p>' +
          '$$\\vec{u} \\cdot \\vec{v} = 2m + (-3)\\cdot 2 + 1\\cdot(-4) = 2m - 10 = 0 \\iff m = 5.$$' +
          '<p>Kiểm tra lại: với $m = 5$, $\\vec{v} = (5, 2, -4)$ và $\\vec{u} \\cdot \\vec{v} = 10 - 6 - 4 = 0$.</p>'
      },
      {
        id: 'x2-2.1-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tính tọa độ tích có hướng trong cơ sở trực chuẩn thuận',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{V}_E^3$ với cơ sở trực chuẩn thuận, cho hai vectơ $\\vec{a} = (1, -2, 2)$ và $\\vec{b} = (2, 1, 0)$. Tọa độ của tích có hướng $\\vec{a} \\wedge \\vec{b}$ là:</p>',
        options: ['$(-2, 4, 5)$', '$(2, -4, -5)$', '$(-2, -4, 5)$', '$(2, 4, 3)$'],
        answerIndex: 0,
        hints: [
          'Dùng định thức hình thức hoặc quy tắc hoành-tung-cao: $(a_2 b_3 - a_3 b_2,\\ a_3 b_1 - a_1 b_3,\\ a_1 b_2 - a_2 b_1)$.',
          'Kiểm tra nhanh bằng điều kiện $(\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{a} = 0$ và $(\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{b} = 0$.'
        ],
        solution: '<p>Trong cơ sở trực chuẩn thuận, ta có:</p>' +
          '$$\\vec{a} \\wedge \\vec{b} = \\big((-2)\\cdot 0 - 2\\cdot 1,\\; 2\\cdot 2 - 1\\cdot 0,\\; 1\\cdot 1 - (-2)\\cdot 2\\big) = (-2, 4, 5).$$' +
          '<p>Kiểm tra tính trực giao: $(-2)\\cdot 1 + 4\\cdot(-2) + 5\\cdot 2 = 0$ và $(-2)\\cdot 2 + 4\\cdot 1 + 5\\cdot 0 = 0$. Vậy chọn <strong>$(-2, 4, 5)$</strong>.</p>'
      },
      {
        id: 'x2-2.1-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tính tích kép có hướng trong $\\mathbf{V}_E^3$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{V}_E^3$ với cơ sở trực chuẩn thuận, cho ba vectơ $\\vec{a} = (1, 2, -1)$, $\\vec{b} = (2, -1, 1)$ và $\\vec{c} = (0, 3, 2)$. Hãy tính tọa độ của vectơ tích kép có hướng $(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c}$.</p>',
        quickCheck: {
          placeholder: 'VD: (9,-2,3)',
          accept: ['(9,-2,3)', '9,-2,3'],
          displayAnswer: '$(9, -2, 3)$'
        },
        hints: [
          'Có thể dùng công thức Lagrange về tích kép có hướng: $(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c} = (\\vec{a} \\cdot \\vec{c})\\vec{b} - (\\vec{b} \\cdot \\vec{c})\\vec{a}$.',
          'Hoặc tính trực tiếp $\\vec{a} \\wedge \\vec{b}$ trước rồi lấy tích có hướng với $\\vec{c}$ để đối chiếu.'
        ],
        solution: '<p>Áp dụng công thức tích kép có hướng $(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c} = (\\vec{a} \\cdot \\vec{c})\\vec{b} - (\\vec{b} \\cdot \\vec{c})\\vec{a}$:</p>' +
          '<ul><li>$\\vec{a} \\cdot \\vec{c} = 1\\cdot 0 + 2\\cdot 3 + (-1)\\cdot 2 = 4$.</li>' +
          '<li>$\\vec{b} \\cdot \\vec{c} = 2\\cdot 0 + (-1)\\cdot 3 + 1\\cdot 2 = -1$.</li></ul>' +
          '<p>Do đó:</p>' +
          '$$(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c} = 4(2, -1, 1) - (-1)(1, 2, -1) = (8 + 1,\\ -4 + 2,\\ 4 - 1) = (9, -2, 3).$$' +
          '<p>Đối chiếu trực tiếp: $\\vec{a} \\wedge \\vec{b} = (1, -3, -5)$, và $(1, -3, -5) \\wedge (0, 3, 2) = (-6 + 15,\\ 0 - 2,\\ 3 - 0) = (9, -2, 3)$.</p>'
      }
    ],

    /* =========================================================
       §2.2 — Không gian Ơclit E^n
       ========================================================= */
    '2.2': [
      {
        id: 'x2-2.2-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Dấu bằng trong bất đẳng thức tam giác của không gian $\\mathbf{E}^n$',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Trong không gian Ơclit $\\mathbf{E}^n$, với ba điểm bất kì $A, B, C$, đẳng thức $d(A, C) = d(A, B) + d(B, C)$ xảy ra khi và chỉ khi điểm $B$ nằm trên đoạn thẳng $AC$.</p>',
        isTrue: true,
        hints: [
          'Viết $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{BC}$ rồi bình phương hai vế của đẳng thức $|\\overrightarrow{AB} + \\overrightarrow{BC}| = |\\overrightarrow{AB}| + |\\overrightarrow{BC}|$.',
          'Đẳng thức tương đương với $\\overrightarrow{AB} \\cdot \\overrightarrow{BC} = |\\overrightarrow{AB}|\\,|\\overrightarrow{BC}|$, tức dấu bằng trong bất đẳng thức Cauchy–Schwarz.'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Bình phương hai vế không âm của $|\\overrightarrow{AB} + \\overrightarrow{BC}| = |\\overrightarrow{AB}| + |\\overrightarrow{BC}|$, ta được:</p>' +
          '$$|\\overrightarrow{AB}|^2 + 2\\overrightarrow{AB}\\cdot\\overrightarrow{BC} + |\\overrightarrow{BC}|^2 = |\\overrightarrow{AB}|^2 + 2|\\overrightarrow{AB}|\\,|\\overrightarrow{BC}| + |\\overrightarrow{BC}|^2 \\iff \\overrightarrow{AB}\\cdot\\overrightarrow{BC} = |\\overrightarrow{AB}|\\,|\\overrightarrow{BC}|.$$' +
          '<p>Theo điều kiện xảy ra dấu bằng của bất đẳng thức Cauchy–Schwarz, điều này tương đương với việc một trong hai vectơ bằng $\\vec{0}$ (tức $B \\equiv A$ hoặc $B \\equiv C$) hoặc hai vectơ $\\overrightarrow{AB}, \\overrightarrow{BC}$ cùng hướng — gộp lại chính là $B$ thuộc đoạn thẳng $AC$.</p>'
      },
      {
        id: 'x2-2.2-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tính tích vô hướng từ độ dài ba cạnh tam giác trong $\\mathbf{E}^n$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong không gian Ơclit $\\mathbf{E}^n$, cho tam giác $ABC$ có độ dài các cạnh $AB = 5$, $AC = 7$ và $BC = 8$. Giá trị tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 5',
          accept: ['5'],
          displayAnswer: '$5$'
        },
        hints: [
          'Dùng đẳng thức $BC^2 = |\\overrightarrow{AC} - \\overrightarrow{AB}|^2 = AC^2 + AB^2 - 2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$, suy ra:</p>' +
          '$$BC^2 = AC^2 + AB^2 - 2\\overrightarrow{AB}\\cdot\\overrightarrow{AC} \\implies \\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\frac{AB^2 + AC^2 - BC^2}{2} = \\frac{25 + 49 - 64}{2} = 5.$$'
      },
      {
        id: 'x2-2.2-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tổng bình phương khoảng cách từ trọng tâm đến ba đỉnh',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong không gian Ơclit $\\mathbf{E}^n$, cho tam giác $ABC$ có $AB = 3$, $BC = 4$, $CA = 5$ và $G$ là trọng tâm của tam giác. Giá trị $GA^2 + GB^2 + GC^2$ bằng:</p>',
        options: ['$\\frac{50}{3}$', '$\\frac{25}{3}$', '$25$', '$\\frac{100}{3}$'],
        answerIndex: 0,
        hints: [
          'Dùng hệ thức trọng tâm $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$ để khai triển $AB^2 + BC^2 + CA^2 = |\\overrightarrow{GB} - \\overrightarrow{GA}|^2 + |\\overrightarrow{GC} - \\overrightarrow{GB}|^2 + |\\overrightarrow{GA} - \\overrightarrow{GC}|^2$.',
          'Kết quả thu gọn là $GA^2 + GB^2 + GC^2 = \\frac{1}{3}(AB^2 + BC^2 + CA^2)$.'
        ],
        solution: '<p>Khai triển tổng bình phương ba cạnh theo trọng tâm $G$:</p>' +
          '$$AB^2 + BC^2 + CA^2 = 2(GA^2 + GB^2 + GC^2) - 2(\\overrightarrow{GA}\\cdot\\overrightarrow{GB} + \\overrightarrow{GB}\\cdot\\overrightarrow{GC} + \\overrightarrow{GC}\\cdot\\overrightarrow{GA}).$$' +
          '<p>Mặt khác, từ $|\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}|^2 = 0$, ta có $-2(\\overrightarrow{GA}\\cdot\\overrightarrow{GB} + \\overrightarrow{GB}\\cdot\\overrightarrow{GC} + \\overrightarrow{GC}\\cdot\\overrightarrow{GA}) = GA^2 + GB^2 + GC^2$.</p>' +
          '<p>Suy ra $GA^2 + GB^2 + GC^2 = \\frac{1}{3}(AB^2 + BC^2 + CA^2) = \\frac{9 + 16 + 25}{3} = \\frac{50}{3}$. Vậy chọn <strong>$\\frac{50}{3}$</strong>.</p>'
      },
      {
        id: 'x2-2.2-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tính độ dài đoạn thẳng chia cạnh bằng hệ thức Stewart trong $\\mathbf{E}^n$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong không gian Ơclit $\\mathbf{E}^n$, cho tam giác $ABC$ có $AB = 10$, $AC = 10$, $BC = 12$. Điểm $D$ nằm trên đoạn thẳng $BC$ sao cho $BD = 3$ và $DC = 9$. Hãy tính giá trị $AD^2$.</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 73',
          accept: ['73'],
          displayAnswer: '$73$'
        },
        hints: [
          'Biểu diễn $\\overrightarrow{AD} = \\frac{3}{4}\\overrightarrow{AB} + \\frac{1}{4}\\overrightarrow{AC}$ (do $\\overrightarrow{BD} = \\frac{1}{4}\\overrightarrow{BC}$).',
          'Tính $\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$ từ $BC^2 = AB^2 + AC^2 - 2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$, hoặc áp dụng hệ thức Stewart: $AB^2\\cdot DC + AC^2\\cdot BD = BC(AD^2 + BD\\cdot DC)$.'
        ],
        solution: '<p><strong>Cách 1 (dùng tích vô hướng trong $\\mathbf{E}^n$):</strong></p>' +
          '<p>Từ $BC^2 = AB^2 + AC^2 - 2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$, ta có $\\overrightarrow{AB}\\cdot\\overrightarrow{AC} = \\frac{100 + 100 - 144}{2} = 28$.</p>' +
          '<p>Vì $D$ thuộc đoạn $BC$ và $\\frac{BD}{BC} = \\frac{1}{4}$, ta có $\\overrightarrow{AD} = \\frac{3}{4}\\overrightarrow{AB} + \\frac{1}{4}\\overrightarrow{AC}$. Bình phương hai vế:</p>' +
          '$$AD^2 = \\frac{9}{16}AB^2 + \\frac{6}{16}(\\overrightarrow{AB}\\cdot\\overrightarrow{AC}) + \\frac{1}{16}AC^2 = \\frac{900 + 168 + 100}{16} = \\frac{1168}{16} = 73.$$' +
          '<p><strong>Cách 2 (hệ thức Stewart):</strong> $AD^2 = \\frac{AB^2\\cdot DC + AC^2\\cdot BD}{BC} - BD\\cdot DC = \\frac{100\\cdot 9 + 100\\cdot 3}{12} - 3\\cdot 9 = 100 - 27 = 73$.</p>'
      }
    ],

    /* =========================================================
       §2.3 — Mục tiêu trực chuẩn & Khoảng cách d(M, N)
       ========================================================= */
    '2.3': [
      {
        id: 'x2-2.3-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Định thức của ma trận trực giao',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Nếu $P$ là ma trận chuyển cơ sở giữa hai cơ sở trực chuẩn của $\\mathbf{V}_E^n$ (tức $P$ là ma trận trực giao) thì $\\det(P)$ luôn bằng $1$.</p>',
        isTrue: false,
        hints: [
          'Ma trận trực giao thỏa mãn $P^T P = I_n$.',
          'Lấy định thức hai vế của đẳng thức $P^T P = I_n$ rồi tìm các giá trị thực có thể của $\\det(P)$.'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Từ $P^T P = I_n$, lấy định thức hai vế ta được:</p>' +
          '$$\\det(P^T)\\det(P) = (\\det P)^2 = 1 \\implies \\det(P) = 1 \\text{ hoặc } \\det(P) = -1.$$' +
          '<p>Hai cơ sở trực chuẩn cùng hướng thì $\\det(P) = 1$, còn nếu ngược hướng thì $\\det(P) = -1$. Phản ví dụ trong $\\mathbf{V}_E^2$: $P = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ là ma trận trực giao nhưng $\\det(P) = -1$.</p>'
      },
      {
        id: 'x2-2.3-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Khoảng cách Ơclit giữa hai điểm trong $\\mathbf{E}^3$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong không gian $\\mathbf{E}^3$ gắn mục tiêu trực chuẩn, cho hai điểm $A(1, -2, 3)$ và $B(5, 2, 1)$. Khoảng cách $d(A, B)$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 6',
          accept: ['6'],
          displayAnswer: '$6$'
        },
        hints: [
          'Trong mục tiêu trực chuẩn, $d(A, B) = \\sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{AB} = (5 - 1,\\ 2 - (-2),\\ 1 - 3) = (4, 4, -2)$. Vì mục tiêu là trực chuẩn:</p>' +
          '$$d(A, B) = \\sqrt{4^2 + 4^2 + (-2)^2} = \\sqrt{16 + 16 + 4} = \\sqrt{36} = 6.$$'
      },
      {
        id: 'x2-2.3-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tính bình phương độ dài vectơ qua ma trận Gram',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{V}_E^2$, cho cơ sở không trực chuẩn $\\mathcal{B} = (\\vec{e}_1, \\vec{e}_2)$ có ma trận Gram $G = \\begin{pmatrix} 4 & 2 \\\\ 2 & 3 \\end{pmatrix}$. Biết vectơ $\\vec{u}$ có tọa độ $[\\vec{u}]_{\\mathcal{B}} = (1, -2)^T$. Giá trị $|\\vec{u}|^2$ bằng:</p>',
        options: ['$8$', '$16$', '$4$', '$12$'],
        answerIndex: 0,
        hints: [
          'Sử dụng công thức $|\\vec{u}|^2 = [\\vec{u}]_{\\mathcal{B}}^T \\, G \\, [\\vec{u}]_{\\mathcal{B}}$.',
          'Không được dùng công thức $1^2 + (-2)^2$ vì $\\mathcal{B}$ không trực chuẩn.'
        ],
        solution: '<p>Trong cơ sở có ma trận Gram $G$, bình phương độ dài vectơ $\\vec{u} = \\vec{e}_1 - 2\\vec{e}_2$ là:</p>' +
          '$$|\\vec{u}|^2 = \\begin{pmatrix} 1 & -2 \\end{pmatrix} \\begin{pmatrix} 4 & 2 \\\\ 2 & 3 \\end{pmatrix} \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix} = \\begin{pmatrix} 1 & -2 \\end{pmatrix} \\begin{pmatrix} 0 \\\\ -4 \\end{pmatrix} = 8.$$' +
          '<p>Kiểm tra thêm: $G_{11} = 4 > 0$ và $\\det(G) = 12 - 4 = 8 > 0$, nên $G$ xác định dương (là ma trận Gram hợp lệ). Vậy chọn <strong>$8$</strong>.</p>'
      },
      {
        id: 'x2-2.3-4',
        format: 'calc',
        level: 'advanced',
        title: 'Bước trực giao hóa Gram–Schmidt trong $\\mathbf{V}_E^3$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{V}_E^3$ với cơ sở trực chuẩn, cho hai vectơ độc lập tuyến tính $\\vec{u}_1 = (1, 1, 0)$ và $\\vec{u}_2 = (2, 0, 1)$. Áp dụng quá trình trực giao hóa Gram–Schmidt, đặt $\\vec{v}_1 = \\vec{u}_1$ và $\\vec{v}_2 = \\vec{u}_2 - \\frac{\\vec{u}_2 \\cdot \\vec{v}_1}{|\\vec{v}_1|^2}\\vec{v}_1$. Hãy tìm tọa độ của vectơ $\\vec{v}_2$.</p>',
        quickCheck: {
          placeholder: 'VD: (1,-1,1)',
          accept: ['(1,-1,1)', '1,-1,1'],
          displayAnswer: '$(1, -1, 1)$'
        },
        hints: [
          'Tính tích vô hướng $\\vec{u}_2 \\cdot \\vec{v}_1$ và bình phương độ dài $|\\vec{v}_1|^2$.',
          'Sau khi tìm được $\\vec{v}_2$, luôn kiểm tra lại điều kiện trực giao $\\vec{v}_1 \\cdot \\vec{v}_2 = 0$.'
        ],
        solution: '<p>Với $\\vec{v}_1 = \\vec{u}_1 = (1, 1, 0)$, ta tính:</p>' +
          '<ul><li>$\\vec{u}_2 \\cdot \\vec{v}_1 = 2\\cdot 1 + 0\\cdot 1 + 1\\cdot 0 = 2$.</li>' +
          '<li>$|\\vec{v}_1|^2 = 1^2 + 1^2 + 0^2 = 2$.</li></ul>' +
          '<p>Suy ra hệ số chiếu là $\\frac{\\vec{u}_2 \\cdot \\vec{v}_1}{|\\vec{v}_1|^2} = \\frac{2}{2} = 1$, và:</p>' +
          '$$\\vec{v}_2 = (2, 0, 1) - 1\\cdot(1, 1, 0) = (1, -1, 1).$$' +
          '<p>Kiểm tra trực giao: $\\vec{v}_1 \\cdot \\vec{v}_2 = 1\\cdot 1 + 1\\cdot(-1) + 0\\cdot 1 = 0$.</p>'
      }
    ],

    /* =========================================================
       §2.4 — Các phẳng trong E^n, Bù vuông góc & Khoảng cách
       ========================================================= */
    '2.4': [
      {
        id: 'x2-2.4-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Sự tồn tại và duy nhất của phẳng bù vuông góc qua một điểm',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Trong không gian Ơclit $\\mathbf{E}^n$, cho một $p$-phẳng $\\alpha$ ($1 \\le p \\le n - 1$) và một điểm $M \\notin \\alpha$. Luôn tồn tại duy nhất một $(n - p)$-phẳng $\\beta$ đi qua $M$ và hoàn toàn vuông góc với $\\alpha$.</p>',
        isTrue: true,
        hints: [
          'Trong không gian vectơ Ơclit $\\overrightarrow{\\mathbf{E}^n}$, không gian con bù vuông góc $\\vec{\\alpha}^{\\perp}$ có duy nhất không và có số chiều bằng bao nhiêu?',
          'Một phẳng được xác định duy nhất bởi một điểm đi qua ($M$) và không gian vectơ chỉ phương ($\\vec{\\alpha}^{\\perp}$).'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Phương $\\vec{\\alpha}$ là không gian con $p$ chiều của $\\overrightarrow{\\mathbf{E}^n}$, do đó tồn tại duy nhất không gian con bù vuông góc $\\vec{\\alpha}^{\\perp}$ có số chiều $\\dim(\\vec{\\alpha}^{\\perp}) = n - p$.</p>' +
          '<p>Phẳng $\\beta$ cần tìm phải có phương $\\vec{\\beta} = \\vec{\\alpha}^{\\perp}$ và đi qua $M$, nên $\\beta = M + \\vec{\\alpha}^{\\perp}$ tồn tại và duy nhất.</p>'
      },
      {
        id: 'x2-2.4-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Khoảng cách từ điểm đến mặt phẳng trong $\\mathbf{E}^3$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong không gian $\\mathbf{E}^3$ gắn mục tiêu trực chuẩn, khoảng cách từ điểm $M(3, -1, 4)$ đến mặt phẳng $(P): 2x - 2y + z - 6 = 0$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 2',
          accept: ['2'],
          displayAnswer: '$2$'
        },
        hints: [
          'Áp dụng công thức $d(M, (P)) = \\frac{|Ax_M + By_M + Cz_M + D|}{\\sqrt{A^2 + B^2 + C^2}}$.'
        ],
        solution: '<p>Thay tọa độ $M(3, -1, 4)$ vào công thức khoảng cách từ điểm đến siêu phẳng:</p>' +
          '$$d(M, (P)) = \\frac{|2\\cdot 3 - 2\\cdot(-1) + 4 - 6|}{\\sqrt{2^2 + (-2)^2 + 1^2}} = \\frac{|6 + 2 + 4 - 6|}{\\sqrt{9}} = \\frac{6}{3} = 2.$$'
      },
      {
        id: 'x2-2.4-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Hình chiếu vuông góc của điểm lên mặt phẳng trong $\\mathbf{E}^3$',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, tọa độ hình chiếu vuông góc $H$ của điểm $M(2, 1, -1)$ lên mặt phẳng $(P): x + 2y - 2z + 3 = 0$ là:</p>',
        options: ['$(1, -1, 1)$', '$(3, 3, -3)$', '$(1, 1, -1)$', '$(0, -1, 1)$'],
        answerIndex: 0,
        hints: [
          'Điểm $H$ nằm trên đường thẳng qua $M$ nhận vectơ pháp tuyến $\\vec{n} = (1, 2, -2)$ làm vectơ chỉ phương: $H(2 + t,\\ 1 + 2t,\\ -1 - 2t)$.',
          'Thay tọa độ $H$ vào phương trình mặt phẳng $(P)$ để giải tìm tham số $t$.'
        ],
        solution: '<p>Mặt phẳng $(P)$ có vectơ pháp tuyến $\\vec{n} = (1, 2, -2)$. Vì $H \\in (P)$ và $\\overrightarrow{MH} \\parallel \\vec{n}$, ta viết:</p>' +
          '$$H(2 + t,\\; 1 + 2t,\\; -1 - 2t).$$' +
          '<p>Thay vào phương trình $(P)$:</p>' +
          '$$(2 + t) + 2(1 + 2t) - 2(-1 - 2t) + 3 = 0 \\iff 9t + 9 = 0 \\iff t = -1.$$' +
          '<p>Suy ra $H = (1, -1, 1)$. Kiểm tra: $1 + 2(-1) - 2(1) + 3 = 0$. Vậy chọn <strong>$(1, -1, 1)$</strong>.</p>'
      },
      {
        id: 'x2-2.4-4',
        format: 'calc',
        level: 'advanced',
        title: 'Khoảng cách từ điểm đến 2-phẳng trong $\\mathbf{E}^4$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong không gian $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho điểm $M(4, -1, 5, 0)$ và 2-phẳng $\\alpha$ đi qua $A(1, 0, 1, 0)$ có phương $\\vec{\\alpha}$ sinh bởi hai vectơ trực giao $\\vec{u}_1 = (1, 1, 0, 0)$ và $\\vec{u}_2 = (0, 0, 1, 1)$. Hãy tính khoảng cách $d(M, \\alpha)$.</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 4',
          accept: ['4'],
          displayAnswer: '$4$'
        },
        hints: [
          'Vì $\\vec{u}_1 \\perp \\vec{u}_2$, hình chiếu vuông góc $\\vec{p}$ của $\\overrightarrow{AM}$ lên $\\vec{\\alpha}$ là $\\frac{\\overrightarrow{AM}\\cdot\\vec{u}_1}{|\\vec{u}_1|^2}\\vec{u}_1 + \\frac{\\overrightarrow{AM}\\cdot\\vec{u}_2}{|\\vec{u}_2|^2}\\vec{u}_2$.',
          'Khoảng cách cần tìm chính là độ dài thành phần vuông góc $d(M, \\alpha) = |\\overrightarrow{AM} - \\vec{p}|$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{AM} = (3, -1, 4, 0)$. Vì $\\vec{u}_1 \\cdot \\vec{u}_2 = 0$ và $|\\vec{u}_1|^2 = |\\vec{u}_2|^2 = 2$, hình chiếu vuông góc của $\\overrightarrow{AM}$ lên $\\vec{\\alpha}$ là:</p>' +
          '$$\\vec{p} = \\frac{\\overrightarrow{AM}\\cdot\\vec{u}_1}{2}\\vec{u}_1 + \\frac{\\overrightarrow{AM}\\cdot\\vec{u}_2}{2}\\vec{u}_2 = \\frac{3 - 1}{2}(1, 1, 0, 0) + \\frac{4 + 0}{2}(0, 0, 1, 1) = (1, 1, 2, 2).$$' +
          '<p>Vectơ thành phần vuông góc với $\\vec{\\alpha}$ là:</p>' +
          '$$\\vec{w} = \\overrightarrow{AM} - \\vec{p} = (3, -1, 4, 0) - (1, 1, 2, 2) = (2, -2, 2, -2).$$' +
          '<p>Kiểm tra: $\\vec{w} \\cdot \\vec{u}_1 = 0$ và $\\vec{w} \\cdot \\vec{u}_2 = 0$. Vậy khoảng cách là:</p>' +
          '$$d(M, \\alpha) = |\\vec{w}| = \\sqrt{2^2 + (-2)^2 + 2^2 + (-2)^2} = \\sqrt{16} = 4.$$'
      }
    ],

    /* =========================================================
       §2.5 — Góc trong E^n
       ========================================================= */
    '2.5': [
      {
        id: 'x2-2.5-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Miền giá trị của góc giữa hai phẳng trong $\\mathbf{E}^n$',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Trong không gian Ơclit $\\mathbf{E}^n$, theo định nghĩa chuẩn, góc giữa hai phẳng bất kì (có thể khác số chiều, ví dụ đường thẳng với phẳng hoặc hai siêu phẳng) luôn là một số thực thuộc đoạn $\\left[0, \\frac{\\pi}{2}\\right]$.</p>',
        isTrue: true,
        hints: [
          'Khác với góc giữa hai vectơ thuộc $[0, \\pi]$, khi định nghĩa góc giữa hai phẳng người ta luôn lấy giá trị tuyệt đối trong công thức $\\cos\\varphi$ hoặc $\\sin\\varphi$.'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Các công thức tính góc giữa hai đường thẳng, giữa đường thẳng và $p$-phẳng, hoặc giữa hai siêu phẳng trong $\\mathbf{E}^n$ đều dùng giá trị tuyệt đối để đảm bảo $\\cos\\varphi \\in [0, 1]$ (hoặc $\\sin\\varphi \\in [0, 1]$), nên góc $\\varphi$ giữa hai phẳng luôn nằm trong đoạn $\\left[0, \\frac{\\pi}{2}\\right]$.</p>'
      },
      {
        id: 'x2-2.5-2',
        format: 'fillblank',
        level: 'intermediate',
        title: 'Tính sin góc giữa đường thẳng và mặt phẳng trong $\\mathbf{E}^3$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (2, 2, 1)$ và mặt phẳng $(P): 2x + y + 2z - 5 = 0$. Gọi $\\varphi = \\widehat{(d, (P))}$. Giá trị $\\sin\\varphi$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: 8/9',
          accept: ['8/9'],
          displayAnswer: '$\\frac{8}{9}$'
        },
        hints: [
          'Với đường thẳng (vectơ chỉ phương $\\vec{u}$) và siêu phẳng (vectơ pháp tuyến $\\vec{n}$), ta có $\\sin\\varphi = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}$.'
        ],
        solution: '<p>Mặt phẳng $(P)$ có vectơ pháp tuyến $\\vec{n} = (2, 1, 2)$. Ta tính:</p>' +
          '<ul><li>$|\\vec{u} \\cdot \\vec{n}| = |2\\cdot 2 + 2\\cdot 1 + 1\\cdot 2| = 8$.</li>' +
          '<li>$|\\vec{u}| = \\sqrt{4 + 4 + 1} = 3$, &nbsp; $|\\vec{n}| = \\sqrt{4 + 1 + 4} = 3$.</li></ul>' +
          '<p>Do đó $\\sin\\varphi = \\frac{8}{3 \\cdot 3} = \\frac{8}{9}$.</p>'
      },
      {
        id: 'x2-2.5-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Góc giữa đường thẳng và 2-phẳng trong $\\mathbf{E}^4$',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (1, 1, 1, 1)$ và 2-phẳng $\\alpha$ có phương được sinh bởi hai vectơ trực chuẩn $\\vec{e}_1 = (1, 0, 0, 0)$, $\\vec{e}_2 = (0, 1, 0, 0)$. Số đo góc $\\varphi = \\widehat{(d, \\alpha)}$ bằng:</p>',
        options: ['$45^\\circ$', '$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        answerIndex: 0,
        hints: [
          'Góc giữa đường thẳng $d$ và phẳng $\\alpha$ bằng góc giữa $d$ và hình chiếu vuông góc $d\'$ của $d$ lên $\\alpha$.',
          'Do đó $\\cos\\varphi = \\frac{|\\vec{u}\'|}{|\\vec{u}|}$, với $\\vec{u}\'$ là hình chiếu vuông góc của $\\vec{u}$ lên $\\vec{\\alpha}$.'
        ],
        solution: '<p>Hình chiếu vuông góc của $\\vec{u} = (1, 1, 1, 1)$ lên $\\vec{\\alpha} = \\operatorname{span}\\{\\vec{e}_1, \\vec{e}_2\\}$ là $\\vec{u}\' = (1, 1, 0, 0)$.</p>' +
          '<p>Ta có $|\\vec{u}\'| = \\sqrt{2}$ và $|\\vec{u}| = \\sqrt{4} = 2$. Suy ra:</p>' +
          '$$\\cos\\varphi = \\frac{|\\vec{u}\'|}{|\\vec{u}|} = \\frac{\\sqrt{2}}{2} \\implies \\varphi = 45^\\circ.$$' +
          '<p>Vậy chọn <strong>$45^\\circ$</strong>.</p>'
      },
      {
        id: 'x2-2.5-4',
        format: 'calc',
        level: 'advanced',
        title: 'Góc giữa đường thẳng và 2-phẳng với cơ sở không trực giao trong $\\mathbf{E}^4$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (3, 0, 0, 1)$ và 2-phẳng $\\alpha$ có phương được sinh bởi cơ sở không trực giao $\\vec{a}_1 = (1, 1, 0, 0)$, $\\vec{a}_2 = (0, 1, 1, 0)$. Gọi $\\varphi = \\widehat{(d, \\alpha)}$. Hãy tính giá trị $\\cos^2\\varphi$.</p>',
        quickCheck: {
          placeholder: 'VD: 3/5 hoặc 0.6',
          accept: ['3/5', '0.6'],
          displayAnswer: '$\\frac{3}{5}$'
        },
        hints: [
          'Tìm hình chiếu vuông góc $\\vec{u}\' = c_1\\vec{a}_1 + c_2\\vec{a}_2$ bằng hệ phương trình chuẩn $G\\begin{pmatrix} c_1 \\\\ c_2 \\end{pmatrix} = \\begin{pmatrix} \\vec{u}\\cdot\\vec{a}_1 \\\\ \\vec{u}\\cdot\\vec{a}_2 \\end{pmatrix}$, với $G$ là ma trận Gram của $(\\vec{a}_1, \\vec{a}_2)$.',
          'Khi đó $\\cos^2\\varphi = \\frac{|\\vec{u}\'|^2}{|\\vec{u}|^2}$.'
        ],
        solution: '<p>Ma trận Gram của cơ sở $(\\vec{a}_1, \\vec{a}_2)$ và vế phải tương ứng là:</p>' +
          '$$G = \\begin{pmatrix} \\vec{a}_1\\cdot\\vec{a}_1 & \\vec{a}_1\\cdot\\vec{a}_2 \\\\ \\vec{a}_2\\cdot\\vec{a}_1 & \\vec{a}_2\\cdot\\vec{a}_2 \\end{pmatrix} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}, \\qquad \\begin{pmatrix} \\vec{u}\\cdot\\vec{a}_1 \\\\ \\vec{u}\\cdot\\vec{a}_2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix}.$$' +
          '<p>Giải hệ $\\begin{cases} 2c_1 + c_2 = 3 \\\\ c_1 + 2c_2 = 0 \\end{cases}$, ta được $c_1 = 2$, $c_2 = -1$.</p>' +
          '<p>Suy ra hình chiếu vuông góc là $\\vec{u}\' = 2(1, 1, 0, 0) - (0, 1, 1, 0) = (2, 1, -1, 0)$.</p>' +
          '<p>Với $|\\vec{u}\'|^2 = 4 + 1 + 1 + 0 = 6$ và $|\\vec{u}|^2 = 9 + 0 + 0 + 1 = 10$, ta nhận được:</p>' +
          '$$\\cos^2\\varphi = \\frac{|\\vec{u}\'|^2}{|\\vec{u}|^2} = \\frac{6}{10} = \\frac{3}{5}.$$'
      }
    ],

    /* =========================================================
       §2.6 — Ánh xạ đẳng cự, Phép dời hình & Phân loại E^2
       ========================================================= */
    '2.6': [
      {
        id: 'x2-2.6-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Hợp thành của hai phép đối xứng trục trong $\\mathbf{E}^2$',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Trong mặt phẳng Ơclit $\\mathbf{E}^2$, hợp thành (tích) của hai phép đối xứng trục bất kì luôn là một phép đối xứng trục.</p>',
        isTrue: false,
        hints: [
          'Phép đối xứng trục là phép dời hình loại 2 (đảo hướng, có $\\det A = -1$).',
          'Xét định thức của ma trận trực giao của phép hợp thành.'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Mỗi phép đối xứng trục có ma trận trực giao với định thức bằng $-1$, do đó tích của hai phép đối xứng trục có định thức bằng $(-1)\\cdot(-1) = 1$, tức là <strong>phép dời hình loại 1</strong> (không thể là phép đối xứng trục).</p>' +
          '<p>Cụ thể, tích của hai phép đối xứng trục trong $\\mathbf{E}^2$ là phép tịnh tiến (nếu hai trục song song hoặc trùng nhau) hoặc phép quay (nếu hai trục cắt nhau).</p>'
      },
      {
        id: 'x2-2.6-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Ảnh của điểm qua phép đối xứng trục y = x',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$ gắn mục tiêu trực chuẩn, ảnh của điểm $M(3, -5)$ qua phép đối xứng trục qua đường phân giác $d: y = x$ là điểm $M\'$ có tọa độ [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (-5,3)',
          accept: ['(-5,3)', '-5,3'],
          displayAnswer: '$(-5, 3)$'
        },
        hints: [
          'Phép đối xứng qua đường thẳng $y = x$ có phương trình tọa độ $x\' = y,\\ y\' = x$.'
        ],
        solution: '<p>Phép đối xứng qua trục $d: y = x$ hoán đổi hai tọa độ $(x, y) \\mapsto (y, x)$. Do đó ảnh của $M(3, -5)$ là $M\'(-5, 3)$.</p>' +
          '<p>Kiểm tra nhanh: trung điểm $MM\'$ là $(-1, -1) \\in d$, và $\\overrightarrow{MM\'} = (-8, 8)$ vuông góc với vectơ chỉ phương $(1, 1)$ của $d$.</p>'
      },
      {
        id: 'x2-2.6-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Nhận dạng phép đối xứng tâm từ phương trình tọa độ',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét phép dời hình $f$ có phương trình $\\begin{cases} x\' = -x + 4 \\\\ y\' = -y + 2 \\end{cases}$. Khẳng định nào sau đây mô tả chính xác phép dời hình $f$?</p>',
        options: [
          'Phép đối xứng tâm (phép quay góc $\\pi$) tâm $I(2, 1)$',
          'Phép đối xứng trục qua đường thẳng $x + y - 3 = 0$',
          'Phép đối xứng trượt theo vectơ $\\vec{v} = (4, 2)$',
          'Phép tịnh tiến theo vectơ $\\vec{v} = (4, 2)$'
        ],
        answerIndex: 0,
        hints: [
          'Tính $\\det(A)$ với $A = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ để phân biệt loại 1 và loại 2.',
          'Giải hệ điểm bất động $x\' = x,\\ y\' = y$ để tìm tâm quay.'
        ],
        solution: '<p>Ma trận phần tuyến tính là $A = \\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix} = -I_2$ có $A^T A = I_2$ và $\\det(A) = 1$, nên $f$ là phép dời hình loại 1 (và $A \\neq I_2$ nên là phép quay).</p>' +
          '<p>Vì $\\cos\\theta = -1, \\sin\\theta = 0$ nên góc quay là $\\theta = \\pi$. Tìm điểm bất động:</p>' +
          '$$\\begin{cases} x = -x + 4 \\\\ y = -y + 2 \\end{cases} \\iff \\begin{cases} x = 2 \\\\ y = 1 \\end{cases} \\implies I(2, 1).$$' +
          '<p>Vậy $f$ là <strong>phép đối xứng tâm (phép quay góc $\\pi$) tâm $I(2, 1)$</strong>.</p>'
      },
      {
        id: 'x2-2.6-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm vectơ trượt của phép đối xứng trượt trong $\\mathbf{E}^2$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét phép đối xứng trượt $f$ có phương trình:</p>' +
          '$$\\begin{cases} x\' = \\frac{3}{5}x + \\frac{4}{5}y + 1 \\\\ y\' = \\frac{4}{5}x - \\frac{3}{5}y + 3 \\end{cases}$$' +
          '<p>Hãy tìm tọa độ vectơ trượt $\\vec{v}$ của phép đối xứng trượt $f$ (sao cho $f = T_{\\vec{v}} \\circ \\text{Đ}_d = \\text{Đ}_d \\circ T_{\\vec{v}}$).</p>',
        quickCheck: {
          placeholder: 'VD: (2,1)',
          accept: ['(2,1)', '2,1'],
          displayAnswer: '$(2, 1)$'
        },
        hints: [
          'Với phép đối xứng trượt $f = T_{\\vec{v}} \\circ \\text{Đ}_d = \\text{Đ}_d \\circ T_{\\vec{v}}$, ta có $f \\circ f = T_{2\\vec{v}}$!',
          'Do đó $2\\vec{v} = \\overrightarrow{O f(f(O))}$, hay trực tiếp $2\\vec{v} = (A + I_2)\\vec{b}$ với $\\vec{b} = (1, 3)^T$.'
        ],
        solution: '<p>Ta có $A = \\begin{pmatrix} 3/5 & 4/5 \\\\ 4/5 & -3/5 \\end{pmatrix}$ thỏa mãn $A^T A = I_2$, $\\det(A) = -1$ và $A^2 = I_2$, cùng vectơ tịnh tiến $\\vec{b} = \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix}$.</p>' +
          '<p>Vì $f = T_{\\vec{v}} \\circ \\text{Đ}_d = \\text{Đ}_d \\circ T_{\\vec{v}}$, hợp thành hai lần cho $f^2 = T_{2\\vec{v}}$. Mặt khác, $f(f(X)) = A(AX + \\vec{b}) + \\vec{b} = X + (A + I_2)\\vec{b}$, nên:</p>' +
          '$$2\\vec{v} = (A + I_2)\\vec{b} = \\begin{pmatrix} 8/5 & 4/5 \\\\ 4/5 & 2/5 \\end{pmatrix} \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 20/5 \\\\ 10/5 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}.$$' +
          '<p>Do đó vectơ trượt là $\\vec{v} = (2, 1)$. Kiểm tra: $A\\vec{v} = \\vec{v}$ nên $\\vec{v}$ song song với trục đối xứng $d$.</p>'
      }
    ],

    /* =========================================================
       §2.7 — Hình học Ơclit & Phương pháp hình tương đương afin
       ========================================================= */
    '2.7': [
      {
        id: 'x2-2.7-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bất biến tỉ số diện tích trong Hình học afin',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Diện tích của một tam giác không phải là bất biến của hình học afin, nhưng tỉ số diện tích của hai tam giác (hoặc hai đa giác đồng phẳng) lại là một bất biến afin.</p>',
        isTrue: true,
        hints: [
          'Một phép biến đổi afin $f$ có ma trận tuyến tính $A$ nhân diện tích mọi đa giác phẳng lên bao nhiêu lần?',
          'Khi lập tỉ số diện tích của hai miền phẳng qua cùng một phép biến đổi afin $f$, hệ số $|\\det A|$ có triệt tiêu không?'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Dưới tác động của phép biến đổi afin $f$ trong $\\mathbf{E}^2$ có ma trận tuyến tính $A$ ($\\det A \\neq 0$), diện tích của mọi miền đa giác $D$ biến đổi theo quy tắc $S(f(D)) = |\\det A|\\, S(D)$.</p>' +
          '<p>Vì vậy diện tích riêng lẻ bị thay đổi khi $|\\det A| \\neq 1$, nhưng tỉ số diện tích $\\frac{S(f(D_1))}{S(f(D_2))} = \\frac{|\\det A|\\,S(D_1)}{|\\det A|\\,S(D_2)} = \\frac{S(D_1)}{S(D_2)}$ luôn được bảo toàn.</p>'
      },
      {
        id: 'x2-2.7-2',
        format: 'fillblank',
        level: 'intermediate',
        title: 'Diện tích tứ giác tạo bởi trọng tâm và hai trung điểm',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$, cho tam giác $ABC$ có diện tích $S = 48$. Gọi $N, P$ lần lượt là trung điểm của các cạnh $CA, AB$ và $G$ là trọng tâm tam giác $ABC$. Diện tích tứ giác $APGN$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 16',
          accept: ['16'],
          displayAnswer: '$16$'
        },
        hints: [
          'Vì tỉ số diện tích, trung điểm và trọng tâm đều là khái niệm afin, ta có thể đưa $\\triangle ABC$ về một tam giác đều bằng phép tương đương afin.',
          'Trong tam giác đều, ba đường trung tuyến chia tam giác thành $6$ tam giác nhỏ bằng nhau.'
        ],
        solution: '<p>Áp dụng phép biến đổi afin biến tam giác $ABC$ thành tam giác đều $A\'B\'C\'$. Vì trung điểm, trọng tâm và tỉ số diện tích đều được bảo toàn:</p>' +
          '<p>Ba đường trung tuyến của tam giác đều $A\'B\'C\'$ chia nó thành $6$ tam giác nhỏ có diện tích bằng nhau. Tứ giác $A\'P\'G\'N\'$ gồm $2$ tam giác nhỏ ($\\triangle A\'P\'G\'$ và $\\triangle A\'N\'G\'$), nên:</p>' +
          '$$\\frac{S_{APGN}}{S_{ABC}} = \\frac{S_{A\'P\'G\'N\'}}{S_{A\'B\'C\'}} = \\frac{2}{6} = \\frac{1}{3} \\implies S_{APGN} = \\frac{48}{3} = 16.$$'
      },
      {
        id: 'x2-2.7-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Nhận diện tính chất afin của elip qua phép đưa về đường tròn',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$, xét elip $(E)$ có hai bán trục $a \\neq b$. Khẳng định nào sau đây là một <strong>tính chất afin</strong> đúng và chứng minh được trực tiếp bằng cách đưa $(E)$ về đường tròn đơn vị?</p>',
        options: [
          'Trung điểm của các dây cung song song đều nằm trên một đường kính đi qua tâm $O$',
          'Tổng khoảng cách từ một điểm trên $(E)$ đến hai tiêu điểm bằng hằng số $2a$',
          'Độ dài mọi đường kính của $(E)$ đều bằng nhau',
          'Hai đường kính liên hợp bất kì của $(E)$ luôn vuông góc với nhau'
        ],
        answerIndex: 0,
        hints: [
          'Loại các tính chất sử dụng khoảng cách tuyệt đối hoặc góc vuông (vì đó là khái niệm Ơclit, không phải afin).',
          'Kiểm tra xem tính chất còn lại có đúng với mọi đường tròn và có bảo toàn tính song song, trung điểm, thẳng hàng hay không.'
        ],
        solution: '<p>Trên đường tròn đơn vị, các dây cung song song nhận đường kính vuông góc với chúng làm trục đối xứng, nên trung điểm của mọi dây cung song song đều nằm trên một đường kính qua tâm.</p>' +
          '<p>Vì <em>tính song song</em>, <em>trung điểm</em>, <em>tâm đối xứng</em> và <em>tính thẳng hàng</em> đều là bất biến afin, mệnh đề vẫn đúng với mọi elip $(E)$. Hai phương án cuối sai với elip ($a \\neq b$), còn tính chất hai tiêu điểm thuộc hình học Ơclit. Vậy chọn phương án đầu tiên.</p>'
      },
      {
        id: 'x2-2.7-4',
        format: 'calc',
        level: 'advanced',
        title: 'Diện tích hình bình hành ngoại tiếp elip theo đường kính liên hợp',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), cho elip $(E): x^2 + 4y^2 = 36$. Một hình bình hành $\\mathcal{H}$ ngoại tiếp elip $(E)$ tại bốn tiếp điểm là hai cặp đầu mút của hai đường kính liên hợp bất kì (ảnh của hai đường kính vuông góc của đường tròn đơn vị qua phép co giãn biến đường tròn thành $(E)$). Hãy tính diện tích của hình bình hành $\\mathcal{H}$.</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 72',
          accept: ['72'],
          displayAnswer: '$72$'
        },
        hints: [
          'Đưa phương trình elip về dạng chính tắc $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ để xác định $a, b$.',
          'Xét phép biến đổi afin $f: (X, Y) \\mapsto (aX, bY)$ biến đường tròn đơn vị thành $(E)$: hình vuông ngoại tiếp đường tròn đơn vị có diện tích bằng $4$, và $|\\det(A_f)| = ab$.'
        ],
        solution: '<p>Chia hai vế của $x^2 + 4y^2 = 36$ cho $36$, ta được phương trình chính tắc:</p>' +
          '$$(E): \\frac{x^2}{36} + \\frac{y^2}{9} = 1 \\implies a = 6,\\; b = 3.$$' +
          '<p>Xét phép biến đổi afin $f(X, Y) = (6X, 3Y)$ có ma trận tuyến tính $A = \\begin{pmatrix} 6 & 0 \\\\ 0 & 3 \\end{pmatrix}$ ($|\\det A| = 18$). Phép $f$ biến đường tròn đơn vị $(C): X^2 + Y^2 = 1$ thành elip $(E)$, biến tiếp tuyến thành tiếp tuyến và biến hai đường kính vuông góc của $(C)$ thành hai đường kính liên hợp của $(E)$.</p>' +
          '<p>Tạo ảnh $f^{-1}(\\mathcal{H})$ là một hình vuông ngoại tiếp đường tròn đơn vị $(C)$ (cạnh bằng đường kính $2$), nên $S(f^{-1}(\\mathcal{H})) = 2^2 = 4$.</p>' +
          '<p>Vậy diện tích hình bình hành $\\mathcal{H}$ không phụ thuộc vào cặp đường kính liên hợp được chọn và bằng:</p>' +
          '$$S(\\mathcal{H}) = |\\det A| \\cdot S(f^{-1}(\\mathcal{H})) = 18 \\cdot 4 = 72.$$'
      }
    ],

    /* =========================================================
       §2.8 — Hình học đồng dạng D^n ⊂ S^n ⊂ A^n
       ========================================================= */
    '2.8': [
      {
        id: 'x2-2.8-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Ảnh hưởng của phép đồng dạng lên diện tích và thể tích',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Mọi phép đồng dạng tỉ số $k > 0$ trong không gian $\\mathbf{E}^n$ ($n \\ge 2$) đều bảo toàn diện tích (khi $n = 2$) hoặc thể tích (khi $n = 3$).</p>',
        isTrue: false,
        hints: [
          'Nếu ma trận tuyến tính $A$ thỏa $A^T A = k^2 I_n$, thì $|\\det A|$ bằng bao nhiêu?',
          'Phép đồng dạng tỉ số $k$ chỉ là phép dời hình khi $k = 1$.'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Một phép đồng dạng tỉ số $k > 0$ trong $\\mathbf{E}^n$ có $|\\det A| = k^n$.</p>' +
          '<p>Do đó nó nhân diện tích lên $k^2$ lần (khi $n = 2$) và nhân thể tích lên $k^3$ lần (khi $n = 3$). Nó chỉ bảo toàn diện tích/thể tích khi $k = 1$ (tức là phép dời hình).</p>'
      },
      {
        id: 'x2-2.8-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Diện tích ảnh của tam giác qua phép đồng dạng tỉ số k',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$, một phép đồng dạng $s$ có tỉ số $k = 3$ biến tam giác $ABC$ có diện tích $S_{ABC} = 7$ thành tam giác $A\'B\'C\'$. Diện tích tam giác $A\'B\'C\'$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 63',
          accept: ['63'],
          displayAnswer: '$63$'
        },
        hints: [
          'Áp dụng công thức $S_{A\'B\'C\'} = k^2 S_{ABC}$.'
        ],
        solution: '<p>Vì tỉ số đồng dạng là $k = 3$, diện tích của tam giác ảnh tăng $k^2 = 9$ lần:</p>' +
          '$$S_{A\'B\'C\'} = 3^2 \\cdot 7 = 63.$$'
      },
      {
        id: 'x2-2.8-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Kiểm tra phép đồng dạng và phân loại qua ma trận tuyến tính',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét phép biến đổi afin $f$ có ma trận tuyến tính $A = \\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix}$. Khẳng định nào sau đây đúng?</p>',
        options: [
          'Đồng dạng thuận (loại 1) với tỉ số $k = 5$',
          'Đồng dạng nghịch (loại 2) với tỉ số $k = 5$',
          'Đồng dạng thuận (loại 1) với tỉ số $k = 25$',
          'Không phải phép đồng dạng'
        ],
        answerIndex: 0,
        hints: [
          'Tính $A^T A$ để kiểm tra xem $A^T A$ có dạng $k^2 I_2$ ($k > 0$) hay không.',
          'Xét dấu của $\\det(A)$ để phân biệt đồng dạng thuận (loại 1) và nghịch (loại 2).'
        ],
        solution: '<p>Ta tính tích ma trận:</p>' +
          '$$A^T A = \\begin{pmatrix} 3 & 4 \\\\ -4 & 3 \\end{pmatrix} \\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix} = \\begin{pmatrix} 25 & 0 \\\\ 0 & 25 \\end{pmatrix} = 5^2 I_2.$$' +
          '<p>Do đó $f$ là phép đồng dạng với tỉ số $k = 5$ (không phải $25$!). Hơn nữa $\\det(A) = 3\\cdot 3 - (-4)\\cdot 4 = 25 > 0$, nên $f$ là <strong>đồng dạng thuận (loại 1) với tỉ số $k = 5$</strong>.</p>'
      },
      {
        id: 'x2-2.8-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm điểm bất động duy nhất của phép đồng dạng trong $\\mathbf{E}^3$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^3$ gắn mục tiêu trực chuẩn, xét phép biến đổi đồng dạng $s(x, y, z) = (x\', y\', z\')$ cho bởi:</p>' +
          '$$\\begin{cases} x\' = 2x - 2y + z \\\\ y\' = x + 2y + 2z + 1 \\\\ z\' = -2x - y + 2z + 3 \\end{cases}$$' +
          '<p>Hãy tìm tọa độ điểm bất động duy nhất $I(x, y, z)$ của phép đồng dạng $s$.</p>',
        quickCheck: {
          placeholder: 'VD: (1,0,-1)',
          accept: ['(1,0,-1)', '1,0,-1'],
          displayAnswer: '$(1, 0, -1)$'
        },
        hints: [
          'Đặt $x\' = x, y\' = y, z\' = z$ để lập hệ phương trình tuyến tính 3 ẩn $(A - I_3)X = -\\vec{b}$.',
          'Lưu ý kiểm tra $A^T A = 9I_3$ ($k = 3 \\neq 1$) nên hệ luôn có nghiệm duy nhất.'
        ],
        solution: '<p>Ma trận $A = \\begin{pmatrix} 2 & -2 & 1 \\\\ 1 & 2 & 2 \\\\ -2 & -1 & 2 \\end{pmatrix}$ thỏa mãn $A^T A = 9I_3$, nên $s$ là phép đồng dạng tỉ số $k = 3 \\neq 1$ (do đó có điểm bất động duy nhất vì $\\det(A - I_3) = 14 \\neq 0$).</p>' +
          '<p>Điều kiện $s(I) = I$ dẫn tới hệ phương trình:</p>' +
          '$$\\begin{cases} x - 2y + z = 0 \\\\ x + y + 2z = -1 \\\\ -2x - y + z = -3 \\end{cases}$$' +
          '<p>Lấy phương trình (2) trừ (1): $3y + z = -1 \\implies z = -1 - 3y$. Thay vào (1): $x = 2y - z = 5y + 1$.</p>' +
          '<p>Thay $x, z$ vào (3): $-2(5y + 1) - y + (-1 - 3y) = -3 \\iff -14y - 3 = -3 \\iff y = 0$.</p>' +
          '<p>Suy ra $x = 1,\\ y = 0,\\ z = -1$. Vậy điểm bất động duy nhất là $I(1, 0, -1)$.</p>'
      }
    ],

    /* =========================================================
       §2.9 — Siêu mặt bậc hai trong E^n: Chéo hóa trực giao & Phương chính
       ========================================================= */
    '2.9': [
      {
        id: 'x2-2.9-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Định lí phổ đối với ma trận phần bậc hai',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Ma trận phần bậc hai $A$ (ma trận thực đối xứng) của bất kì siêu mặt bậc hai nào trong $\\mathbf{E}^n$ đều có mọi giá trị riêng là số thực và luôn chéo hóa được bởi một ma trận trực giao $P$.</p>',
        isTrue: true,
        hints: [
          'Nhắc lại định lí phổ cho ma trận thực đối xứng $A = A^T$ trong không gian vectơ Ơclit $\\mathbf{V}_E^n$.'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Theo định lí phổ, mọi ma trận thực đối xứng $A$ đều có tất cả giá trị riêng thuộc $\\mathbb{R}$, và tồn tại cơ sở trực chuẩn của $\\mathbf{V}_E^n$ gồm toàn các vectơ riêng của $A$ (tức ma trận trực giao $P$ sao cho $P^T A P$ là ma trận đường chéo).</p>' +
          '<p>Đây chính là cơ sở lí thuyết để đưa mọi siêu mặt bậc hai trong $\\mathbf{E}^n$ về dạng chính tắc Ơclit bằng một phép dời hình (đổi mục tiêu trực chuẩn).</p>'
      },
      {
        id: 'x2-2.9-2',
        format: 'fillblank',
        level: 'intermediate',
        title: 'Giá trị riêng lớn nhất của ma trận phần bậc hai',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), xét đường bậc hai $(C): 5x^2 + 6xy + 5y^2 = 16$. Giá trị riêng lớn nhất $\\lambda_{\\max}$ của ma trận phần bậc hai $A$ của $(C)$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 8',
          accept: ['8'],
          displayAnswer: '$8$'
        },
        hints: [
          'Nhớ chia đôi hệ số của $xy$ khi lập ma trận đối xứng: $A = \\begin{pmatrix} 5 & 3 \\\\ 3 & 5 \\end{pmatrix}$.',
          'Giải phương trình đặc trưng $\\det(A - \\lambda I_2) = 0$.'
        ],
        solution: '<p>Ma trận phần bậc hai là $A = \\begin{pmatrix} 5 & 3 \\\\ 3 & 5 \\end{pmatrix}$. Phương trình đặc trưng:</p>' +
          '$$\\det(A - \\lambda I_2) = (5 - \\lambda)^2 - 9 = 0 \\iff 5 - \\lambda = \\pm 3 \\iff \\lambda = 8 \\text{ hoặc } \\lambda = 2.$$' +
          '<p>Vậy giá trị riêng lớn nhất là $\\lambda_{\\max} = 8$ (dạng chính tắc là $8X^2 + 2Y^2 = 16 \\iff \\frac{X^2}{2} + \\frac{Y^2}{8} = 1$, một elip).</p>'
      },
      {
        id: 'x2-2.9-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Nhận dạng đường bậc hai suy biến hay parabol trong $\\mathbf{E}^2$',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), xét đường bậc hai $(C\'): 2x^2 + 4xy + 2y^2 - 8x + 8y = 0$. Sau khi chéo hóa trực giao, $(C\')$ thuộc loại nào sau đây?</p>',
        options: ['Parabol', 'Hai đường thẳng song song', 'Elip', 'Hypebol'],
        answerIndex: 0,
        hints: [
          'Nhận xét phần bậc hai là $2(x + y)^2$, và phần bậc nhất là $-8(x - y)$.',
          'Đổi sang mục tiêu trực chuẩn với $X = \\frac{x + y}{\\sqrt{2}}$ và $Y = \\frac{-x + y}{\\sqrt{2}}$.'
        ],
        solution: '<p>Ma trận phần bậc hai $A = \\begin{pmatrix} 2 & 2 \\\\ 2 & 2 \\end{pmatrix}$ có hai giá trị riêng là $\\lambda_1 = 4$ (vectơ riêng đơn vị $\\vec{e}_1\' = \\frac{1}{\\sqrt{2}}(1, 1)$) và $\\lambda_2 = 0$ (vectơ riêng đơn vị $\\vec{e}_2\' = \\frac{1}{\\sqrt{2}}(-1, 1)$).</p>' +
          '<p>Thực hiện phép quay trực giao $\\begin{cases} X = \\frac{x + y}{\\sqrt{2}} \\\\ Y = \\frac{-x + y}{\\sqrt{2}} \\end{cases}$, phương trình $(C\')$ trở thành:</p>' +
          '$$4X^2 + 8\\sqrt{2}Y = 0 \\iff X^2 = -2\\sqrt{2}Y.$$' +
          '<p>Vì hệ số của $Y$ khác $0$, $(C\')$ là một <strong>parabol</strong> (không phải hai đường thẳng song song).</p>'
      },
      {
        id: 'x2-2.9-4',
        format: 'calc',
        level: 'advanced',
        title: 'Chéo hóa trực giao mặt elipsoid trong $\\mathbf{E}^3$ và tính tổng ba bán trục',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), xét mặt bậc hai $(S): 2x^2 + 2y^2 + 2z^2 + 2xy + 2xz + 2yz = 36$. Đưa $(S)$ về dạng chính tắc Ơclit $\\frac{X^2}{a^2} + \\frac{Y^2}{b^2} + \\frac{Z^2}{c^2} = 1$ ($a, b, c > 0$). Hãy tính tổng ba bán trục $a + b + c$.</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 15',
          accept: ['15'],
          displayAnswer: '$15$'
        },
        hints: [
          'Lập ma trận đối xứng $A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix} = I_3 + J_3$, trong đó $J_3$ là ma trận toàn số $1$.',
          'Mọi vectơ trực giao với $(1, 1, 1)$ đều là vectơ riêng của $A$ ứng với giá trị riêng $\\lambda = 1$, còn $(1, 1, 1)$ ứng với $\\lambda = 4$.'
        ],
        solution: '<p>Ma trận phần bậc hai của $(S)$ là:</p>' +
          '$$A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}.$$' +
          '<p>Ta kiểm tra trực tiếp các giá trị riêng của $A$:</p>' +
          '<ul><li>$A(1, 1, 1)^T = (4, 4, 4)^T \\implies \\lambda_1 = 4$ (ứng với vectơ riêng đơn vị $\\vec{e}_1\' = \\frac{1}{\\sqrt{3}}(1, 1, 1)$).</li>' +
          '<li>Với mọi $(u, v, w)$ thỏa $u + v + w = 0$, ta có $A(u, v, w)^T = (u, v, w)^T \\implies \\lambda_2 = \\lambda_3 = 1$ (bội $2$, chọn cơ sở trực chuẩn $\\vec{e}_2\' = \\frac{1}{\\sqrt{2}}(1, -1, 0)$, $\\vec{e}_3\' = \\frac{1}{\\sqrt{6}}(1, 1, -2)$).</li></ul>' +
          '<p>Trong mục tiêu trực chuẩn mới $(O; \\vec{e}_1\', \\vec{e}_2\', \\vec{e}_3\')$, phương trình $(S)$ có dạng chính tắc:</p>' +
          '$$4X^2 + Y^2 + Z^2 = 36 \\iff \\frac{X^2}{9} + \\frac{Y^2}{36} + \\frac{Z^2}{36} = 1.$$' +
          '<p>Ba bán trục của elipsoid (tròn xoay) là $a = 3,\\ b = 6,\\ c = 6$. Vậy tổng ba bán trục là $a + b + c = 3 + 6 + 6 = 15$.</p>'
      }
    ],

    /* =========================================================
       §2.10 — Siêu cầu, Phương tích & Siêu phẳng đẳng phương
       ========================================================= */
    '2.10': [
      {
        id: 'x2-2.10-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Dấu của phương tích đối với điểm nằm trong siêu cầu',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét mệnh đề sau: Trong không gian $\\mathbf{E}^n$, điểm $M_0$ nằm bên trong siêu cầu thực $(S)$ có tâm $I$ và bán kính $R > 0$ khi và chỉ khi phương tích $\\mathcal{P}_{M_0/(S)} > 0$.</p>',
        isTrue: false,
        hints: [
          'Nhắc lại định nghĩa $\\mathcal{P}_{M_0/(S)} = IM_0^2 - R^2$.',
          'So sánh $IM_0$ với $R$ khi $M_0$ nằm trong siêu cầu.'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Vì phương tích được định nghĩa là $\\mathcal{P}_{M_0/(S)} = IM_0^2 - R^2$:</p>' +
          '<ul><li>$M_0$ nằm <strong>bên trong</strong> $(S) \\iff IM_0 < R \\iff \\mathcal{P}_{M_0/(S)} < 0$.</li>' +
          '<li>$M_0$ nằm <strong>trên</strong> $(S) \\iff IM_0 = R \\iff \\mathcal{P}_{M_0/(S)} = 0$.</li>' +
          '<li>$M_0$ nằm <strong>bên ngoài</strong> $(S) \\iff IM_0 > R \\iff \\mathcal{P}_{M_0/(S)} > 0$.</li></ul>'
      },
      {
        id: 'x2-2.10-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tìm bán kính mặt cầu từ phương trình tổng quát trong $\\mathbf{E}^3$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^3$ gắn mục tiêu trực chuẩn, cho mặt cầu $(S): x^2 + y^2 + z^2 - 4x + 6y - 2z - 11 = 0$. Bán kính $R$ của mặt cầu $(S)$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 5',
          accept: ['5'],
          displayAnswer: '$5$'
        },
        hints: [
          'Đưa phương trình về dạng $(x - a)^2 + (y - b)^2 + (z - c)^2 = R^2$, hoặc dùng $R = \\sqrt{a^2 + b^2 + c^2 - d}$.'
        ],
        solution: '<p>Từ phương trình tổng quát, ta xác định $a = 2,\\ b = -3,\\ c = 1$ và $d = -11$. Tâm mặt cầu là $I(2, -3, 1)$ và:</p>' +
          '$$R^2 = 2^2 + (-3)^2 + 1^2 - (-11) = 4 + 9 + 1 + 11 = 25 \\implies R = 5.$$'
      },
      {
        id: 'x2-2.10-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Độ dài đoạn tiếp tuyến từ phương tích trong $\\mathbf{E}^3$',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^3$ gắn mục tiêu trực chuẩn, cho điểm $M(1, 2, -2)$ và mặt cầu $(S): x^2 + y^2 + z^2 - 2x + 4y - 4z - 7 = 0$. Biết $M$ nằm ngoài $(S)$, độ dài đoạn tiếp tuyến $MT$ kẻ từ $M$ đến $(S)$ bằng:</p>',
        options: ['$4$', '$16$', '$2\\sqrt{2}$', '$5$'],
        answerIndex: 0,
        hints: [
          'Với mặt cầu có hệ số trước $x^2, y^2, z^2$ đều bằng $1$, phương tích $\\mathcal{P}_{M/(S)}$ thu được bằng cách thay trực tiếp tọa độ $M$ vào vế trái của $(S)$.',
          'Nhớ rằng $\\mathcal{P}_{M/(S)} = MT^2$, nên $MT = \\sqrt{\\mathcal{P}_{M/(S)}}$.'
        ],
        solution: '<p>Thay tọa độ $M(1, 2, -2)$ vào vế trái đã chuẩn hóa của $(S)$, ta được phương tích:</p>' +
          '$$\\mathcal{P}_{M/(S)} = 1^2 + 2^2 + (-2)^2 - 2(1) + 4(2) - 4(-2) - 7 = 9 - 2 + 8 + 8 - 7 = 16 > 0.$$' +
          '<p>Vì $\\mathcal{P}_{M/(S)} = IM^2 - R^2 = MT^2$ (theo định lí Pythagore tại tiếp điểm $T$), suy ra $MT = \\sqrt{16} = 4$. (Kiểm tra thêm: $(S)$ là mặt cầu thực vì $R^2 = 1 + 4 + 4 + 7 = 16 > 0$). Vậy chọn <strong>$4$</strong>.</p>'
      },
      {
        id: 'x2-2.10-4',
        format: 'calc',
        level: 'advanced',
        title: 'Khoảng cách từ gốc tọa độ đến siêu phẳng đẳng phương trong $\\mathbf{E}^4$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{E}^4$ gắn mục tiêu trực chuẩn, cho hai siêu cầu không đồng tâm:</p>' +
          '$$(S_1): x_1^2 + x_2^2 + x_3^2 + x_4^2 - 2x_1 - 4x_2 - 10 = 0$$' +
          '$$(S_2): 2x_1^2 + 2x_2^2 + 2x_3^2 + 2x_4^2 - 8x_1 - 16x_2 - 8x_3 + 4 = 0$$' +
          '<p>Gọi $(H)$ là siêu phẳng đẳng phương của $(S_1)$ và $(S_2)$. Hãy tính khoảng cách $d(O, (H))$ từ gốc tọa độ $O(0, 0, 0, 0)$ đến siêu phẳng $(H)$.</p>',
        quickCheck: {
          placeholder: 'Nhập số nguyên, VD: 2',
          accept: ['2'],
          displayAnswer: '$2$'
        },
        hints: [
          'Bắt buộc phải chia phương trình $(S_2)$ cho $2$ để hệ số trước $\\sum x_i^2$ đều bằng $1$ trước khi trừ hai phương trình!',
          'Sau khi tìm được phương trình siêu phẳng đẳng phương $(H): \\sum a_i x_i + d = 0$, áp dụng công thức $d(O, (H)) = \\frac{|d|}{\\sqrt{\\sum a_i^2}}$.'
        ],
        solution: '<p>Chuẩn hóa phương trình $(S_2)$ bằng cách chia cả hai vế cho $2$:</p>' +
          '$$(S_2\'): x_1^2 + x_2^2 + x_3^2 + x_4^2 - 4x_1 - 8x_2 - 4x_3 + 2 = 0.$$' +
          '<p>(Kiểm tra cả hai đều là siêu cầu thực: $I_1(1, 2, 0, 0)$ có $R_1^2 = 1 + 4 + 10 = 15 > 0$; $I_2(2, 4, 2, 0)$ có $R_2^2 = 4 + 16 + 4 - 2 = 22 > 0$ và $I_1 \\neq I_2$.)</p>' +
          '<p>Lấy $(S_1) - (S_2\') = 0$, ta thu được phương trình siêu phẳng đẳng phương $(H)$:</p>' +
          '$$2x_1 + 4x_2 + 4x_3 - 12 = 0 \\iff x_1 + 2x_2 + 2x_3 - 6 = 0.$$' +
          '<p>Khoảng cách từ gốc tọa độ $O(0, 0, 0, 0)$ đến siêu phẳng $(H)$ là:</p>' +
          '$$d(O, (H)) = \\frac{|-6|}{\\sqrt{1^2 + 2^2 + 2^2 + 0^2}} = \\frac{6}{3} = 2.$$'
      }
    ]
  };

  for (var k in extra) {
    if (Object.prototype.hasOwnProperty.call(extra, k)) {
      window.AfinApp.LESSON_EXERCISES[k] = (window.AfinApp.LESSON_EXERCISES[k] || []).concat(extra[k]);
    }
  }
})();
