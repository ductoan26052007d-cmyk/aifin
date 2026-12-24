/* =========================================================
   Ngân hàng câu hỏi trắc nghiệm bổ sung — Chương II (60 câu mới: q201–q260)
   Không gian Ơclit và Hình học Ơclit (§2.1–§2.10, mỗi mục 6 câu: 2 dễ, 2 trung bình, 2 khó)
   Theo giáo trình Hình học Cao cấp - Nguyễn Mộng Hy
   ========================================================= */

(function () {
  window.AfinApp = window.AfinApp || {};
  var more = [
    // =========================================================
    // §2.1: Tích vô hướng, Cauchy-Schwarz, độ dài, góc, trực giao, tích có hướng, tích hỗn hợp, Lagrange (q201–q206)
    // =========================================================
    {
      id: 'q201',
      chapter: 2,
      section: '2.1',
      difficulty: 'easy',
      question: 'Trong không gian vectơ Ơclit $\\mathbb{V}_E^n$, bất đẳng thức Cauchy–Schwarz khẳng định $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}||\\vec{b}|$ với mọi $\\vec{a}, \\vec{b} \\in \\mathbb{V}_E^n$. Dấu bằng xảy ra khi và chỉ khi nào?',
      options: [
        'Hai vectơ $\\vec{a}$ và $\\vec{b}$ phụ thuộc tuyến tính (tức cùng phương hoặc có ít nhất một vectơ bằng $\\vec{0}$).',
        'Hai vectơ $\\vec{a}$ và $\\vec{b}$ trực giao với nhau ($\\vec{a}\\cdot\\vec{b} = 0$).',
        'Hai vectơ $\\vec{a}$ và $\\vec{b}$ có cùng độ dài ($|\\vec{a}| = |\\vec{b}|$).',
        'Tích vô hướng $\\vec{a}\\cdot\\vec{b} \\ge 0$.'
      ],
      answerIndex: 0,
      explanation: 'Xét tam thức bậc hai $f(t) = (\\vec{a} + t\\vec{b})^2 = |\\vec{b}|^2 t^2 + 2(\\vec{a}\\cdot\\vec{b})t + |\\vec{a}|^2 \\ge 0$ với mọi $t \\in \\mathbb{R}$. Biệt thức thu gọn $\\Delta\' = (\\vec{a}\\cdot\\vec{b})^2 - |\\vec{a}|^2|\\vec{b}|^2 \\le 0$, và dấu bằng xảy ra khi và chỉ khi $\\vec{b} = \\vec{0}$ hoặc tồn tại $t_0 \\in \\mathbb{R}$ sao cho $\\vec{a} + t_0\\vec{b} = \\vec{0}$, tức $\\vec{a}, \\vec{b}$ phụ thuộc tuyến tính.'
    },
    {
      id: 'q202',
      chapter: 2,
      section: '2.1',
      difficulty: 'easy',
      question: 'Trong không gian vectơ Ơclit $\\mathbb{V}_E^n$, hệ thức nào sau đây luôn đúng với mọi $\\vec{a}, \\vec{b} \\in \\mathbb{V}_E^n$ (hệ thức hình bình hành)?',
      options: [
        '$|\\vec{a} + \\vec{b}|^2 + |\\vec{a} - \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2$',
        '$|\\vec{a} + \\vec{b}|^2 - |\\vec{a} - \\vec{b}|^2 = 2(\\vec{a}\\cdot\\vec{b})$',
        '$|\\vec{a} + \\vec{b}|^2 + |\\vec{a} - \\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)$',
        '$|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2$'
      ],
      answerIndex: 2,
      explanation: 'Khai triển bằng các tiên đề tích vô hướng: $|\\vec{a}+\\vec{b}|^2 = |\\vec{a}|^2 + 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2$ và $|\\vec{a}-\\vec{b}|^2 = |\\vec{a}|^2 - 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2$. Cộng hai đẳng thức thu được $|\\vec{a}+\\vec{b}|^2 + |\\vec{a}-\\vec{b}|^2 = 2(|\\vec{a}|^2 + |\\vec{b}|^2)$. (Lưu ý hiệu của chúng bằng $4\\vec{a}\\cdot\\vec{b}$, không phải $2\\vec{a}\\cdot\\vec{b}$.)'
    },
    {
      id: 'q203',
      chapter: 2,
      section: '2.1',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{V}_E^3$ với cơ sở trực chuẩn thuận, đồng nhất thức Lagrange cho tích vô hướng của hai tích có hướng $(\\vec{a} \\wedge \\vec{b}) \\cdot (\\vec{c} \\wedge \\vec{d})$ bằng biểu thức nào sau đây?',
      options: [
        '$(\\vec{a}\\cdot\\vec{b})(\\vec{c}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d})$',
        '$(\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$',
        '$(\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c}) - (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d})$',
        '$(\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) + (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$'
      ],
      answerIndex: 1,
      explanation: 'Theo đồng nhất thức Lagrange trong $\\mathbb{V}_E^3$: $(\\vec{a}\\wedge\\vec{b})\\cdot(\\vec{c}\\wedge\\vec{d}) = \\begin{vmatrix} \\vec{a}\\cdot\\vec{c} & \\vec{a}\\cdot\\vec{d} \\\\ \\vec{b}\\cdot\\vec{c} & \\vec{b}\\cdot\\vec{d} \\end{vmatrix} = (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c})$. Trường hợp riêng $\\vec{c}=\\vec{a}, \\vec{d}=\\vec{b}$ cho $|\\vec{a}\\wedge\\vec{b}|^2 = |\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2$.'
    },
    {
      id: 'q204',
      chapter: 2,
      section: '2.1',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{V}_E^3$, cho hai vectơ $\\vec{a}, \\vec{b}$ thỏa mãn $|\\vec{a}| = 3$, $|\\vec{b}| = 5$ và $\\vec{a}\\cdot\\vec{b} = 9$. Độ dài của tích có hướng $|\\vec{a} \\wedge \\vec{b}|$ bằng bao nhiêu?',
      options: [
        '$6$',
        '$8$',
        '$15$',
        '$12$'
      ],
      answerIndex: 3,
      explanation: 'Áp dụng hệ quả của đồng nhất thức Lagrange: $|\\vec{a}\\wedge\\vec{b}|^2 = |\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2 = 3^2\\cdot 5^2 - 9^2 = 225 - 81 = 144$. Do đó $|\\vec{a}\\wedge\\vec{b}| = 12$.'
    },
    {
      id: 'q205',
      chapter: 2,
      section: '2.1',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{V}_E^3$ với cơ sở trực chuẩn thuận, cho $\\vec{a} = (1, 2, -1)$, $\\vec{b} = (2, -1, 1)$ và $\\vec{c} = (0, 1, 2)$. Tọa độ của tích kép có hướng $\\vec{a} \\wedge (\\vec{b} \\wedge \\vec{c})$ là:',
      options: [
        '$(0, -1, -2)$',
        '$(2, -1, 1)$',
        '$(0, 1, 2)$',
        '$(-2, 1, -1)$'
      ],
      answerIndex: 2,
      explanation: 'Áp dụng công thức tích kép có hướng $\\vec{a}\\wedge(\\vec{b}\\wedge\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$. Ta có $\\vec{a}\\cdot\\vec{c} = 0 + 2 - 2 = 0$ và $\\vec{a}\\cdot\\vec{b} = 2 - 2 - 1 = -1$. Do đó $\\vec{a}\\wedge(\\vec{b}\\wedge\\vec{c}) = 0\\cdot\\vec{b} - (-1)\\vec{c} = \\vec{c} = (0, 1, 2)$. (Kiểm tra trực tiếp: $\\vec{b}\\wedge\\vec{c} = (-3, -4, 2)$ và $(1,2,-1)\\wedge(-3,-4,2) = (0, 1, 2)$.)'
    },
    {
      id: 'q206',
      chapter: 2,
      section: '2.1',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{V}_E^3$ với cơ sở trực chuẩn thuận, cho ba vectơ $\\vec{a} = (1, 1, 0)$, $\\vec{b} = (0, 1, 1)$ và $\\vec{c} = (1, 0, m)$. Tất cả các giá trị thực của $m$ để hình hộp dựng trên ba vectơ này có thể tích bằng $4$ là:',
      options: [
        '$m = 3$ hoặc $m = -5$',
        '$m = 3$ (duy nhất)',
        '$m = -3$ hoặc $m = 5$',
        '$m = 4$ hoặc $m = -4$'
      ],
      answerIndex: 0,
      explanation: 'Thể tích hình hộp dựng trên $\\vec{a}, \\vec{b}, \\vec{c}$ bằng trị tuyệt đối của tích hỗn hợp: $V = |(\\vec{a}, \\vec{b}, \\vec{c})| = \\left|\\begin{vmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & m \\end{vmatrix}\\right| = |m + 1|$. Giải $|m + 1| = 4$ thu được $m = 3$ hoặc $m = -5$.'
    },

    // =========================================================
    // §2.2: Không gian Ơclit E^n, mô hình R^n, phẳng con cảm sinh, phân biệt A^n vs E^n (q207–q212)
    // =========================================================
    {
      id: 'q207',
      chapter: 2,
      section: '2.2',
      difficulty: 'easy',
      question: 'Theo định nghĩa trong giáo trình, một không gian Ơclit $n$ chiều $\\mathbb{E}^n$ là:',
      options: [
        'Một không gian afin trên trường số phức $\\mathbb{C}$ được gắn một hệ tọa độ bất kì.',
        'Một tập điểm tùy ý có gắn một hàm khoảng cách mà không cần cấu trúc vectơ nền.',
        'Một không gian vectơ thực $n$ chiều có chỉ định sẵn một điểm gốc cố định duy nhất.',
        'Một không gian afin thực $n$ chiều mà không gian vectơ nền $\\mathbb{V}^n$ được trang bị một tích vô hướng (tức là không gian vectơ Ơclit $\\mathbb{V}_E^n$).'
      ],
      answerIndex: 3,
      explanation: 'Không gian Ơclit $\\mathbb{E}^n$ được định nghĩa là một không gian afin thực $n$ chiều mà không gian vectơ liên kết là không gian vectơ Ơclit $\\mathbb{V}_E^n$ (có tích vô hướng xác định dương).'
    },
    {
      id: 'q208',
      chapter: 2,
      section: '2.2',
      difficulty: 'easy',
      question: 'Trong mô hình Ơclit chính tắc của $\\mathbb{R}^4$ (với tích vô hướng chuẩn $\\vec{x}\\cdot\\vec{y} = \\sum_{i=1}^4 x_i y_i$), khoảng cách $d(A, B)$ giữa hai điểm $A(1, -2, 0, 2)$ và $B(3, 0, -1, 0)$ bằng:',
      options: [
        '$3$',
        '$\\sqrt{13}$',
        '$\\sqrt{11}$',
        '$\\sqrt{17}$'
      ],
      answerIndex: 1,
      explanation: 'Ta có $\\overrightarrow{AB} = (2, 2, -1, -2)$. Do đó $d(A, B) = |\\overrightarrow{AB}| = \\sqrt{2^2 + 2^2 + (-1)^2 + (-2)^2} = \\sqrt{4 + 4 + 1 + 4} = \\sqrt{13}$.'
    },
    {
      id: 'q209',
      chapter: 2,
      section: '2.2',
      difficulty: 'medium',
      question: 'Xét một $m$-phẳng con $\\alpha = (M_0, \\vec{\\alpha})$ ($0 \\le m \\le n$) của không gian Ơclit $\\mathbb{E}^n$. Khẳng định nào sau đây đúng về cấu trúc cảm sinh trên $\\alpha$?',
      options: [
        'Bằng cách thu hẹp tích vô hướng của $\\mathbb{V}_E^n$ lên không gian vectơ con $\\vec{\\alpha}$, phẳng $\\alpha$ trở thành một không gian Ơclit $m$ chiều $\\mathbb{E}^m$.',
        'Phẳng $\\alpha$ chỉ thừa hưởng cấu trúc Ơclit khi $\\alpha$ đi qua gốc mục tiêu $O$.',
        'Phẳng $\\alpha$ chỉ trở thành không gian Ơclit khi $m = n - 1$ (siêu phẳng).',
        'Cấu trúc Ơclit trên $\\alpha$ làm thay đổi khoảng cách giữa hai điểm $M, N \\in \\alpha$ so với khoảng cách của chúng trong $\\mathbb{E}^n$.'
      ],
      answerIndex: 0,
      explanation: 'Sự thu hẹp của một tích vô hướng lên bất kì không gian vectơ con $\\vec{\\alpha}$ nào vẫn thỏa mãn đủ bốn tiên đề của tích vô hướng. Do đó mọi $m$-phẳng $\\alpha$ đều trở thành không gian Ơclit $m$ chiều cảm sinh với cùng khoảng cách giữa hai điểm thuộc $\\alpha$.'
    },
    {
      id: 'q210',
      chapter: 2,
      section: '2.2',
      difficulty: 'medium',
      question: 'Phân biệt giả thiết $\\mathbb{A}^n$ và $\\mathbb{E}^n$: Cặp khái niệm nào sau đây KHÔNG xác định được trong không gian afin tổng quát $\\mathbb{A}^n$ mà đòi hỏi cấu trúc không gian Ơclit $\\mathbb{E}^n$?',
      options: [
        'Trung điểm đoạn thẳng và trọng tâm tam giác.',
        'Hai đường thẳng song song và hai đường thẳng chéo nhau.',
        'Đường tròn (tập điểm cách đều một điểm cố định) và đường phân giác của một góc.',
        'Tỉ số đơn $(ABC)$ của ba điểm thẳng hàng và tính đồng quy của ba đường thẳng.'
      ],
      answerIndex: 2,
      explanation: 'Các khái niệm trung điểm, trọng tâm, song song, chéo nhau, thẳng hàng, đồng quy và tỉ số đơn đều là khái niệm afin (có nghĩa trong $\\mathbb{A}^n$). Ngược lại, đường tròn và đường phân giác phụ thuộc vào độ dài và góc nên chỉ tồn tại trong không gian Ơclit $\\mathbb{E}^n$.'
    },
    {
      id: 'q211',
      chapter: 2,
      section: '2.2',
      difficulty: 'hard',
      question: 'Trên không gian afin $\\mathbb{R}^2$, ta trang bị một tích vô hướng không chính tắc $g(\\vec{u}, \\vec{v}) = 2u_1v_1 + u_1v_2 + u_2v_1 + u_2v_2$ (xác định dương vì $g(\\vec{u}, \\vec{u}) = u_1^2 + (u_1+u_2)^2$). Khoảng cách $d(A, B)$ giữa $A(1, 0)$ và $B(0, 2)$ trong không gian Ơclit $(\\mathbb{R}^2, g)$ bằng:',
      options: [
        '$\\sqrt{5}$',
        '$2$',
        '$\\sqrt{6}$',
        '$\\sqrt{2}$'
      ],
      answerIndex: 3,
      explanation: 'Ta có $\\overrightarrow{AB} = (-1, 2)$. Tính theo đúng tích vô hướng $g$: $d(A, B)^2 = g(\\overrightarrow{AB}, \\overrightarrow{AB}) = 2(-1)^2 + 2(-1)(2) + 2^2 = 2 - 4 + 4 = 2$, suy ra $d(A, B) = \\sqrt{2}$. (Bẫy: dùng công thức chính tắc sẽ ra sai $\\sqrt{(-1)^2 + 2^2} = \\sqrt{5}$.)'
    },
    {
      id: 'q212',
      chapter: 2,
      section: '2.2',
      difficulty: 'hard',
      question: 'Trên không gian vectơ $\\mathbb{R}^2$, xét dạng song tuyến tính đối xứng $g(\\vec{u}, \\vec{v}) = u_1v_1 + 2u_1v_2 + 2u_2v_1 + ku_2v_2$ ($k \\in \\mathbb{R}$). Giá trị nào của $k$ biến không gian afin $\\mathbb{R}^2$ (kèm $g$) thành một không gian Ơclit?',
      options: [
        '$k \\ge 4$',
        '$k > 4$',
        '$k > 0$',
        '$k \\neq 4$'
      ],
      answerIndex: 1,
      explanation: 'Ma trận của dạng song tuyến tính đối xứng $g$ là $G = \\begin{pmatrix} 1 & 2 \\\\ 2 & k \\end{pmatrix}$. Theo tiêu chuẩn Sylvester, $g$ xác định dương khi và chỉ khi các định thức con chính đều dương: $\\Delta_1 = 1 > 0$ và $\\Delta_2 = k - 4 > 0 \\iff k > 4$. (Khi $k = 4$, $g(\\vec{u}, \\vec{u}) = (u_1 + 2u_2)^2$ bằng $0$ tại $\\vec{u} = (2, -1) \\neq \\vec{0}$.)'
    },

    // =========================================================
    // §2.3: Mục tiêu trực chuẩn, ma trận chuyển trực giao, khoảng cách d(M,N), ma trận Gram (q213–q218)
    // =========================================================
    {
      id: 'q213',
      chapter: 2,
      section: '2.3',
      difficulty: 'easy',
      question: 'Trong không gian vectơ Ơclit $\\mathbb{V}_E^n$, nếu $C$ là ma trận chuyển từ cơ sở trực chuẩn $\\{\\vec{e}_i\\}$ sang cơ sở trực chuẩn $\\{\\vec{e}\'_i\\}$ thì ma trận nghịch đảo $C^{-1}$ bằng:',
      options: [
        '$-C$',
        '$C$',
        '$C^*$ (ma trận chuyển vị của $C$)',
        '$\\frac{1}{n} C^*$'
      ],
      answerIndex: 2,
      explanation: 'Vì $C$ là ma trận trực giao nên $C^* C = C C^* = I_n$, suy ra $C^{-1} = C^*$. Tính chất này giúp việc tìm công thức đổi tọa độ ngược trong hệ mục tiêu trực chuẩn rất thuận tiện.'
    },
    {
      id: 'q214',
      chapter: 2,
      section: '2.3',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2\\}$, xét mục tiêu trực chuẩn mới $\\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$ với $O\'(2, -1)$, $\\vec{e}\'_1 = (0, 1)$, $\\vec{e}\'_2 = (-1, 0)$. Khẳng định nào đúng về ma trận chuyển $C$ (hàng $i$ là tọa độ $\\vec{e}\'_i$) và định hướng của hai mục tiêu?',
      options: [
        '$C = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$, $\\det C = 1$, hai mục tiêu cùng hướng.',
        '$C = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, $\\det C = 1$, hai mục tiêu ngược hướng.',
        '$C = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$, $\\det C = -1$, hai mục tiêu ngược hướng.',
        '$C = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$, $\\det C = -1$, hai mục tiêu ngược hướng.'
      ],
      answerIndex: 0,
      explanation: 'Theo quy ước hàng $i$ của $C$ là tọa độ của $\\vec{e}\'_i$, ta có $C = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$. Tính định thức: $\\det C = 0\\cdot 0 - 1\\cdot(-1) = 1 > 0$, nên hai mục tiêu cùng hướng (quay hệ trục góc $+\\frac{\\pi}{2}$ và tịnh tiến gốc đến $O\'$).'
    },
    {
      id: 'q215',
      chapter: 2,
      section: '2.3',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^2$, cho mục tiêu $\\{O; \\vec{e}_1, \\vec{e}_2\\}$ KHÔNG trực chuẩn với $|\\vec{e}_1| = 2$, $|\\vec{e}_2| = 3$ và góc $\\widehat{(\\vec{e}_1, \\vec{e}_2)} = 60^\\circ$. Khoảng cách giữa $M(1, 2)$ và $N(3, 1)$ đối với mục tiêu này bằng:',
      options: [
        '$\\sqrt{5}$',
        '$5$',
        '$\\sqrt{19}$',
        '$\\sqrt{13}$'
      ],
      answerIndex: 3,
      explanation: 'Ta có $\\vec{e}_1^2 = 4$, $\\vec{e}_2^2 = 9$, $\\vec{e}_1\\cdot\\vec{e}_2 = 2\\cdot 3\\cos 60^\\circ = 3$, nên ma trận Gram là $G = \\begin{pmatrix} 4 & 3 \\\\ 3 & 9 \\end{pmatrix}$. Với $\\overrightarrow{MN} = (2, -1)$, ta tính $d(M, N)^2 = [\\overrightarrow{MN}]^* G [\\overrightarrow{MN}] = 4(2)^2 + 2(3)(2)(-1) + 9(-1)^2 = 16 - 12 + 9 = 13$, suy ra $d(M, N) = \\sqrt{13}$.'
    },
    {
      id: 'q216',
      chapter: 2,
      section: '2.3',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^3$, cho ba vectơ $\\vec{a}_1, \\vec{a}_2, \\vec{a}_3$ có ma trận Gram $G = \\begin{pmatrix} 2 & 1 & 0 \\\\ 1 & 2 & 1 \\\\ 0 & 1 & 2 \\end{pmatrix}$. Thể tích của hình hộp dựng trên ba vectơ đó bằng:',
      options: [
        '$4$',
        '$2$',
        '$\\sqrt{6}$',
        '$2\\sqrt{2}$'
      ],
      answerIndex: 1,
      explanation: 'Thể tích $V$ của hình hộp (khối song diện) dựng trên $\\{\\vec{a}_1, \\vec{a}_2, \\vec{a}_3\\}$ thỏa mãn $V^2 = \\det G$. Ta có $\\det G = 2(4 - 1) - 1(2 - 0) + 0 = 6 - 2 = 4$, suy ra $V = 2$.'
    },
    {
      id: 'q217',
      chapter: 2,
      section: '2.3',
      difficulty: 'hard',
      question: 'Cho cơ sở $\\{\\vec{e}_i\\}$ của $\\mathbb{V}_E^n$ có ma trận Gram $G$. Nếu đổi sang cơ sở mới $\\{\\vec{e}\'_i\\}$ với ma trận chuyển $C$ (hàng $i$ của $C$ là tọa độ $\\vec{e}\'_i$ theo $\\{\\vec{e}_j\\}$, tức $[x] = C^*[x\']$), thì ma trận Gram $G\'$ của cơ sở mới liên hệ với $G$ theo công thức nào?',
      options: [
        '$G\' = C G C^*$',
        '$G\' = C^* G C$',
        '$G\' = C^{-1} G C$',
        '$G\' = G C^* C$'
      ],
      answerIndex: 0,
      explanation: 'Với mọi $\\vec{u}, \\vec{v} \\in \\mathbb{V}_E^n$, ta có $\\vec{u}\\cdot\\vec{v} = [u]^* G [v] = (C^*[u\'])^* G (C^*[v\']) = [u\']^* (C G C^*) [v\']$. Do đó $G\' = C G C^*$. (Kiểm tra trực tiếp: $G\'_{ij} = \\vec{e}\'_i\\cdot\\vec{e}\'_j = \\sum_{k,l} c_{ik} G_{kl} c_{jl} = (CGC^*)_{ij}$.)'
    },
    {
      id: 'q218',
      chapter: 2,
      section: '2.3',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{V}_E^3$ với cơ sở trực chuẩn thuận, cho hai vectơ trực chuẩn $\\vec{e}\'_1 = \\left(\\frac{2}{3}, -\\frac{1}{3}, \\frac{2}{3}\\right)$ và $\\vec{e}\'_2 = \\left(\\frac{2}{3}, \\frac{2}{3}, -\\frac{1}{3}\\right)$. Vectơ $\\vec{e}\'_3$ nào sau đây bổ sung vào để $\\{\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3\\}$ lập thành cơ sở trực chuẩn thuận?',
      options: [
        '$\\left(\\frac{1}{3}, -\\frac{2}{3}, -\\frac{2}{3}\\right)$',
        '$\\left(\\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)$',
        '$\\left(-\\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)$',
        '$\\left(-\\frac{2}{3}, \\frac{1}{3}, \\frac{2}{3}\\right)$'
      ],
      answerIndex: 2,
      explanation: 'Để cơ sở trực chuẩn $\\{\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3\\}$ thuận (định thức ma trận chuyển $C$ bằng $+1$), ta lấy $\\vec{e}\'_3 = \\vec{e}\'_1 \\wedge \\vec{e}\'_2 = \\frac{1}{9}\\big((2,-1,2)\\wedge(2,2,-1)\\big) = \\frac{1}{9}(-3, 6, 6) = \\left(-\\frac{1}{3}, \\frac{2}{3}, \\frac{2}{3}\\right)$.'
    },

    // =========================================================
    // §2.4: Hai phẳng vuông góc & bù vuông góc, hình chiếu vuông góc, đường vuông góc chung, khoảng cách (q219–q224)
    // =========================================================
    {
      id: 'q219',
      chapter: 2,
      section: '2.4',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, khoảng cách từ điểm $M(2, -1, 3, 1)$ đến siêu phẳng $(\\alpha): 2x_1 - x_2 + 2x_3 - 4x_4 + 3 = 0$ bằng:',
      options: [
        '$1$',
        '$2$',
        '$\\frac{10}{\\sqrt{21}}$',
        '$\\frac{4}{5}$'
      ],
      answerIndex: 1,
      explanation: 'Áp dụng công thức khoảng cách từ điểm đến siêu phẳng: $d(M, \\alpha) = \\frac{|2(2) - (-1) + 2(3) - 4(1) + 3|}{\\sqrt{2^2 + (-1)^2 + 2^2 + (-4)^2}} = \\frac{|4 + 1 + 6 - 4 + 3|}{\\sqrt{25}} = \\frac{10}{5} = 2$.'
    },
    {
      id: 'q220',
      chapter: 2,
      section: '2.4',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^n$, cho phẳng $\\alpha$, điểm $M$ và hình chiếu vuông góc $H$ của $M$ lên $\\alpha$. Với mọi điểm $N \\in \\alpha$, khẳng định nào sau đây đúng?',
      options: [
        '$d(M, N) = d(M, H) + d(H, N)$',
        '$d(M, N) \\le d(M, H)$',
        '$d(M, H) = d(H, N)$ khi và chỉ khi $M \\in \\alpha$',
        '$d(M, N)^2 = d(M, H)^2 + d(H, N)^2$, nên $d(M, \\alpha) = d(M, H) = \\min_{N \\in \\alpha} d(M, N)$.'
      ],
      answerIndex: 3,
      explanation: 'Vì $\\overrightarrow{MH} \\perp \\vec{\\alpha}$ và $\\overrightarrow{HN} \\in \\vec{\\alpha}$ nên $\\overrightarrow{MH} \\perp \\overrightarrow{HN}$. Theo định lí Pythagore, $d(M, N)^2 = d(M, H)^2 + d(H, N)^2 \\ge d(M, H)^2$, dấu bằng xảy ra khi và chỉ khi $N = H$.'
    },
    {
      id: 'q221',
      chapter: 2,
      section: '2.4',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, tọa độ hình chiếu vuông góc $H$ của điểm $M(3, 1, -1, 2)$ lên siêu phẳng $(\\alpha): x_1 + x_2 - x_3 + x_4 - 3 = 0$ là:',
      options: [
        '$(4, 2, -2, 3)$',
        '$(1, -1, 1, 0)$',
        '$(2, 0, 0, 1)$',
        '$(2, 0, -2, 1)$'
      ],
      answerIndex: 2,
      explanation: 'Vectơ pháp tuyến của $(\\alpha)$ là $\\vec{n} = (1, 1, -1, 1)$ với $|\\vec{n}|^2 = 4$. Giá trị biểu thức $f(M) = 3 + 1 - (-1) + 2 - 3 = 4$. Khi đó $H = M - \\frac{f(M)}{|\\vec{n}|^2}\\vec{n} = (3, 1, -1, 2) - (1, 1, -1, 1) = (2, 0, 0, 1)$. (Kiểm tra: $H \\in (\\alpha)$ và $\\overrightarrow{MH} = (-1, -1, 1, -1) = -\\vec{n}$.)'
    },
    {
      id: 'q222',
      chapter: 2,
      section: '2.4',
      difficulty: 'medium',
      question: 'Trong không gian Ơclit $\\mathbb{E}^4$, cho hai $2$-phẳng $\\alpha$ và $\\beta$ thỏa mãn $\\vec{\\alpha} \\perp \\vec{\\beta}$ (vuông góc hoàn toàn). Khẳng định nào sau đây ĐÚNG?',
      options: [
        '$\\alpha$ và $\\beta$ tự động bù vuông góc (vì $\\dim\\alpha + \\dim\\beta = 4$), do đó $\\alpha \\cap \\beta$ luôn là đúng một điểm duy nhất.',
        '$\\alpha$ và $\\beta$ có thể chéo nhau hoàn toàn (không có điểm chung).',
        '$\\alpha$ và $\\beta$ có thể giao nhau theo một đường thẳng.',
        'Trong $\\mathbb{E}^4$ không tồn tại hai $2$-phẳng vuông góc hoàn toàn.'
      ],
      answerIndex: 0,
      explanation: 'Vì $\\vec{\\alpha} \\perp \\vec{\\beta}$ nên $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$ (vectơ vừa thuộc $\\vec{\\alpha}$ vừa thuộc $\\vec{\\beta}$ tự trực giao với chính nó nên phải bằng $\\vec{0}$). Kết hợp $\\dim\\vec{\\alpha} + \\dim\\vec{\\beta} = 2 + 2 = 4 = \\dim\\vec{\\mathbb{E}}^4$, ta có $\\vec{\\alpha} \\oplus \\vec{\\beta} = \\vec{\\mathbb{E}}^4$, tức $\\alpha$ và $\\beta$ bù vuông góc và cắt nhau tại duy nhất một điểm.'
    },
    {
      id: 'q223',
      chapter: 2,
      section: '2.4',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, cho $2$-phẳng $\\alpha$ đi qua gốc $A(0, 0, 0, 0)$ với cơ sở phương $\\vec{u} = (1, 1, 0, 0)$, $\\vec{v} = (0, 1, 1, 0)$ và điểm $M(1, 0, 1, 0)$. Khoảng cách $d(M, \\alpha)$ bằng:',
      options: [
        '$\\frac{\\sqrt{2}}{2}$',
        '$\\frac{2\\sqrt{3}}{3}$',
        '$\\sqrt{2}$',
        '$\\frac{1}{\\sqrt{3}}$'
      ],
      answerIndex: 1,
      explanation: 'Dùng định thức Gram: $G(\\vec{u}, \\vec{v}) = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ có $\\det G(\\vec{u}, \\vec{v}) = 3$. Với $\\overrightarrow{AM} = (1, 0, 1, 0)$, ta có $G(\\vec{u}, \\vec{v}, \\overrightarrow{AM}) = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$ có định thức $2(3) - 1(1) + 1(-1) = 4$. Vậy $d(M, \\alpha) = \\sqrt{\\frac{4}{3}} = \\frac{2\\sqrt{3}}{3}$.'
    },
    {
      id: 'q224',
      chapter: 2,
      section: '2.4',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, cho hai đường thẳng chéo nhau hoàn toàn $d_1$ đi qua $A(1, 3, 0, 0)$ có VTCP $\\vec{u}_1 = (1, 1, 0, 0)$ và $d_2$ đi qua $B(0, 0, 3, 1)$ có VTCP $\\vec{u}_2 = (0, 0, 1, -1)$. Hai giao điểm $I = \\Delta \\cap d_1$, $J = \\Delta \\cap d_2$ của đường vuông góc chung $\\Delta$ và khoảng cách $d(d_1, d_2)$ là:',
      options: [
        '$I(1, 3, 0, 0)$, $J(0, 0, 3, 1)$, $d(d_1, d_2) = 2\\sqrt{5}$',
        '$I(0, 2, 0, 0)$, $J(0, 0, 2, 2)$, $d(d_1, d_2) = 2\\sqrt{3}$',
        '$I(1, 1, 0, 0)$, $J(0, 0, 2, 2)$, $d(d_1, d_2) = \\sqrt{10}$',
        '$I(-1, 1, 0, 0)$, $J(0, 0, 2, 2)$, $d(d_1, d_2) = \\sqrt{10}$'
      ],
      answerIndex: 3,
      explanation: 'Lấy $I(1+s, 3+s, 0, 0) \\in d_1$ và $J(0, 0, 3+t, 1-t) \\in d_2$, suy ra $\\overrightarrow{IJ} = (-1-s, -3-s, 3+t, 1-t)$. Điều kiện vuông góc chung: $\\overrightarrow{IJ}\\cdot\\vec{u}_1 = -4 - 2s = 0 \\implies s = -2$ và $\\overrightarrow{IJ}\\cdot\\vec{u}_2 = 2 + 2t = 0 \\implies t = -1$. Do đó $I(-1, 1, 0, 0)$, $J(0, 0, 2, 2)$, $\\overrightarrow{IJ} = (1, -1, 2, 2)$ và $d(d_1, d_2) = \\sqrt{1 + 1 + 4 + 4} = \\sqrt{10}$.'
    },

    // =========================================================
    // §2.5: Góc giữa đường thẳng & siêu phẳng, góc hai siêu phẳng, Gram-Schmidt, định hướng E^n (q225–q230)
    // =========================================================
    {
      id: 'q225',
      chapter: 2,
      section: '2.5',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^n$, cho đường thẳng $d$ có VTCP $\\vec{u} \\neq \\vec{0}$ và siêu phẳng $\\alpha$ có VTPT $\\vec{n} \\neq \\vec{0}$. Góc $\\theta \\in \\left[0, \\frac{\\pi}{2}\\right]$ giữa $d$ và $\\alpha$ được xác định bởi công thức nào?',
      options: [
        '$\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$',
        '$\\cos\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$',
        '$\\sin\\theta = \\frac{\\vec{u}\\cdot\\vec{n}}{|\\vec{u}||\\vec{n}|}$',
        '$\\tan\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$'
      ],
      answerIndex: 0,
      explanation: 'Góc $\\theta$ giữa $d$ và $\\alpha$ phụ với góc $\\psi$ giữa $d$ và đường thẳng pháp tuyến của $\\alpha$ (tức $\\theta = \\frac{\\pi}{2} - \\psi$). Vì $\\cos\\psi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$ nên $\\sin\\theta = \\cos\\psi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$.'
    },
    {
      id: 'q226',
      chapter: 2,
      section: '2.5',
      difficulty: 'easy',
      question: 'Hai cơ sở bất kì $\\mathcal{B}$ và $\\mathcal{B}\'$ của không gian vectơ $\\mathbb{V}_E^n$ được gọi là **cùng hướng** (xác định cùng một định hướng trên $\\mathbb{E}^n$) khi và chỉ khi ma trận chuyển $C$ giữa chúng thỏa mãn điều kiện nào?',
      options: [
        '$\\det C = 1$',
        '$\\det C \\neq 0$',
        '$\\det C > 0$',
        '$C^* C = I_n$'
      ],
      answerIndex: 2,
      explanation: 'Quan hệ "cùng hướng" chia tập tất cả các cơ sở của $\\mathbb{V}_E^n$ thành đúng hai lớp tương đương: hai cơ sở cùng hướng khi và chỉ khi $\\det C > 0$ (và ngược hướng khi $\\det C < 0$). Điều kiện $\\det C = 1$ chỉ áp dụng cho cặp cơ sở trực chuẩn cùng hướng.'
    },
    {
      id: 'q227',
      chapter: 2,
      section: '2.5',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, góc giữa hai siêu phẳng $(\\alpha): x_1 + x_2 + x_3 + x_4 - 2 = 0$ và $(\\beta): x_1 + x_2 + 5 = 0$ bằng:',
      options: [
        '$\\frac{\\pi}{6}$',
        '$\\frac{\\pi}{3}$',
        '$\\frac{\\pi}{2}$',
        '$\\frac{\\pi}{4}$'
      ],
      answerIndex: 3,
      explanation: 'Hai vectơ pháp tuyến là $\\vec{n}_1 = (1, 1, 1, 1)$ ($|\\vec{n}_1| = 2$) và $\\vec{n}_2 = (1, 1, 0, 0)$ ($|\\vec{n}_2| = \\sqrt{2}$). Ta có $\\cos\\varphi = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|} = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2}$, suy ra $\\varphi = \\frac{\\pi}{4}$.'
    },
    {
      id: 'q228',
      chapter: 2,
      section: '2.5',
      difficulty: 'medium',
      question: 'Áp dụng quá trình trực giao hóa Gram–Schmidt cho hai vectơ $\\vec{u}_1 = (1, 1, 0)$ và $\\vec{u}_2 = (2, 0, 1)$ trong $\\mathbb{V}_E^3$ (giữ nguyên $\\vec{v}_1 = \\vec{u}_1$). Vectơ trực giao thứ hai $\\vec{v}_2$ (chưa chuẩn hóa) là:',
      options: [
        '$(1, 1, -1)$',
        '$(1, -1, 1)$',
        '$(-1, 1, 1)$',
        '$(2, -2, 1)$'
      ],
      answerIndex: 1,
      explanation: 'Theo công thức Gram–Schmidt: $\\vec{v}_2 = \\vec{u}_2 - \\frac{\\vec{u}_2\\cdot\\vec{v}_1}{|\\vec{v}_1|^2}\\vec{v}_1$. Ta có $\\vec{u}_2\\cdot\\vec{v}_1 = 2$ và $|\\vec{v}_1|^2 = 2$, suy ra $\\vec{v}_2 = (2, 0, 1) - 1\\cdot(1, 1, 0) = (1, -1, 1)$. (Kiểm tra: $\\vec{v}_2\\cdot\\vec{v}_1 = 1 - 1 + 0 = 0$.)'
    },
    {
      id: 'q229',
      chapter: 2,
      section: '2.5',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, cho đường thẳng $d$ có VTCP $\\vec{u} = (1, 0, 1, 0)$ và siêu phẳng $(\\alpha): x_1 + x_2 + x_3 + mx_4 = 0$. Tất cả các giá trị thực của $m$ để góc giữa $d$ và $(\\alpha)$ bằng $\\frac{\\pi}{6}$ là:',
      options: [
        '$m = \\sqrt{5}$ (duy nhất)',
        '$m = \\pm \\sqrt{3}$',
        '$m = \\pm \\sqrt{5}$',
        'Không tồn tại $m \\in \\mathbb{R}$'
      ],
      answerIndex: 2,
      explanation: 'Vectơ pháp tuyến của $(\\alpha)$ là $\\vec{n} = (1, 1, 1, m)$ với $|\\vec{n}| = \\sqrt{3 + m^2}$, còn $|\\vec{u}| = \\sqrt{2}$ và $\\vec{u}\\cdot\\vec{n} = 2$. Điều kiện góc bằng $\\frac{\\pi}{6}$ là $\\sin\\frac{\\pi}{6} = \\frac{1}{2} = \\frac{2}{\\sqrt{2}\\sqrt{3+m^2}} \\iff \\sqrt{3+m^2} = 2\\sqrt{2} \\iff 3 + m^2 = 8 \\iff m = \\pm\\sqrt{5}$.'
    },
    {
      id: 'q230',
      chapter: 2,
      section: '2.5',
      difficulty: 'hard',
      question: 'Thực hiện trực giao hóa Gram–Schmidt (không chuẩn hóa) trong $\\mathbb{V}_E^3$ cho hệ ba vectơ $\\vec{u}_1 = (1, 0, 1)$, $\\vec{u}_2 = (1, 1, 0)$, $\\vec{u}_3 = (0, 2, 1)$ theo thứ tự đó. Vectơ trực giao $\\vec{v}_3$ thu được là:',
      options: [
        '$(-1, 1, 1)$',
        '$(1, 1, -1)$',
        '$(-1, 2, 1)$',
        '$(0, 1, 0)$'
      ],
      answerIndex: 0,
      explanation: 'Ta có $\\vec{v}_1 = (1, 0, 1)$ ($|\\vec{v}_1|^2 = 2$); $\\vec{v}_2 = (1, 1, 0) - \\frac{1}{2}(1, 0, 1) = \\left(\\frac{1}{2}, 1, -\\frac{1}{2}\\right)$ ($|\\vec{v}_2|^2 = \\frac{3}{2}$). Tiếp theo $\\vec{u}_3\\cdot\\vec{v}_1 = 1$, $\\vec{u}_3\\cdot\\vec{v}_2 = \\frac{3}{2}$, nên $\\vec{v}_3 = (0, 2, 1) - \\frac{1}{2}(1, 0, 1) - 1\\left(\\frac{1}{2}, 1, -\\frac{1}{2}\\right) = (-1, 1, 1)$. (Kiểm tra: $\\vec{v}_3\\cdot\\vec{v}_1 = 0$ và $\\vec{v}_3\\cdot\\vec{v}_2 = 0$.)'
    },

    // =========================================================
    // §2.6: Phép dời hình (đẳng cự), loại 1 vs loại 2, phân loại trong E^2 & E^3 (q231–q236)
    // =========================================================
    {
      id: 'q231',
      chapter: 2,
      section: '2.6',
      difficulty: 'easy',
      question: 'Trong phân loại đầy đủ các phép dời hình của mặt phẳng Ơclit $\\mathbb{E}^2$ (khác phép đồng nhất), cặp nào sau đây gồm ĐÚNG các phép dời hình **loại 2** (nghịch hướng, $\\det A = -1$)?',
      options: [
        'Phép tịnh tiến và phép quay.',
        'Phép quay và phép đối xứng trục.',
        'Phép tịnh tiến và phép đối xứng trượt.',
        'Phép đối xứng trục và phép đối xứng trượt.'
      ],
      answerIndex: 3,
      explanation: 'Trong $\\mathbb{E}^2$, phép dời hình khác đồng nhất gồm 4 dạng: hai dạng loại 1 ($\\det A = 1$) là phép tịnh tiến và phép quay; hai dạng loại 2 ($\\det A = -1$) là phép đối xứng trục và phép đối xứng trượt.'
    },
    {
      id: 'q232',
      chapter: 2,
      section: '2.6',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^n$ với mục tiêu trực chuẩn, điều kiện cần và đủ để ánh xạ afin $f: [x\'] = A[x] + [b]$ là một phép dời hình là:',
      options: [
        '$\\det A = \\pm 1$',
        '$A^* A = I_n$ ($A$ là ma trận trực giao)',
        '$A^* = A$ ($A$ là ma trận đối xứng)',
        '$A^2 = I_n$'
      ],
      answerIndex: 1,
      explanation: 'Phép biến đổi afin $f$ là phép dời hình khi và chỉ khi ma trận $A$ trực giao, tức $A^* A = I_n$. Điều kiện $\\det A = \\pm 1$ chỉ là điều kiện cần (ví dụ ma trận $\\mathrm{diag}(2, 1/2)$ có $\\det = 1$ nhưng không phải phép dời hình).'
    },
    {
      id: 'q233',
      chapter: 2,
      section: '2.6',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, phép dời hình $f: \\begin{cases} x\'_1 = -x_2 + 2 \\\\ x\'_2 = x_1 + 4 \\end{cases}$ là phép biến đổi nào sau đây?',
      options: [
        'Phép quay tâm $I(-1, 3)$, góc quay $\\theta = \\frac{\\pi}{2}$.',
        'Phép quay tâm $I(-1, 3)$, góc quay $\\theta = -\\frac{\\pi}{2}$.',
        'Phép đối xứng trượt với vectơ trượt $(2, 4)$.',
        'Phép quay tâm $I(1, -3)$, góc quay $\\theta = \\frac{\\pi}{2}$.'
      ],
      answerIndex: 0,
      explanation: 'Ma trận $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$ thỏa $A^*A = I_2$ và $\\det A = 1$ ($A \\neq I_2$) nên $f$ là phép quay góc $\\theta$ với $\\cos\\theta = 0, \\sin\\theta = 1 \\implies \\theta = \\frac{\\pi}{2}$. Điểm bất động thỏa $x_1 = -x_2 + 2$ và $x_2 = x_1 + 4 \\implies x_1 = -1, x_2 = 3$.'
    },
    {
      id: 'q234',
      chapter: 2,
      section: '2.6',
      difficulty: 'medium',
      question: 'Trong không gian Ơclit $\\mathbb{E}^3$, mọi phép dời hình **loại 1** ($\\det A = 1$) khác phép đồng nhất thuộc đúng một trong ba dạng nào sau đây?',
      options: [
        'Phép tịnh tiến, phép đối xứng tâm, hoặc phép quay quanh một trục.',
        'Phép quay quanh một trục, phép đối xứng mặt phẳng, hoặc phép xoắn ốc.',
        'Phép tịnh tiến, phép quay quanh một trục, hoặc phép xoắn ốc.',
        'Phép tịnh tiến, phép đối xứng trượt, hoặc phép xoắn ốc.'
      ],
      answerIndex: 2,
      explanation: 'Trong $\\mathbb{E}^3$, mọi phép dời hình loại 1 khác đồng nhất là phép tịnh tiến ($A = I_3$), phép quay quanh trục $\\Delta$ ($A \\neq I_3$, có điểm bất động), hoặc phép xoắn ốc (tích giao hoán của phép quay quanh trục $\\Delta$ và phép tịnh tiến theo $\\vec{v} \\neq \\vec{0}$ song song với $\\Delta$). Chú ý phép đối xứng tâm trong $\\mathbb{E}^3$ có $\\det(-I_3) = -1$ nên là loại 2!'
    },
    {
      id: 'q235',
      chapter: 2,
      section: '2.6',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, xét phép dời hình $f: \\begin{cases} x\'_1 = \\frac{3}{5}x_1 + \\frac{4}{5}x_2 + 1 \\\\ x\'_2 = \\frac{4}{5}x_1 - \\frac{3}{5}x_2 + 2 \\end{cases}$. Khẳng định nào sau đây ĐÚNG về bản chất của $f$?',
      options: [
        '$f$ là phép đối xứng trục qua đường thẳng $2x_1 - 4x_2 + 3 = 0$.',
        '$f$ là phép đối xứng trượt dọc theo trục $d: 2x_1 - 4x_2 + 3 = 0$ với vectơ tịnh tiến $\\vec{v} = \\left(\\frac{8}{5}, \\frac{4}{5}\\right)$.',
        '$f$ là phép đối xứng trượt dọc theo trục $d: 2x_1 - 4x_2 + 3 = 0$ với vectơ tịnh tiến $\\vec{v} = (1, 2)$.',
        '$f$ là phép quay vì $A$ là ma trận đối xứng trực giao.'
      ],
      answerIndex: 1,
      explanation: 'Ta có $A = \\frac{1}{5}\\begin{pmatrix} 3 & 4 \\\\ 4 & -3 \\end{pmatrix}$ với $A^*A = I_2, \\det A = -1$ (loại 2). Kiểm tra $f^2(x) = x + (A[b]+[b])$: $A[b] + [b] = \\left(\\frac{11}{5}, -\\frac{2}{5}\\right)^* + (1, 2)^* = \\left(\\frac{16}{5}, \\frac{8}{5}\\right)^* \\neq [0]$, suy ra $f$ là phép đối xứng trượt với vectơ tịnh tiến $\\vec{v} = \\frac{1}{2}(A[b]+[b]) = \\left(\\frac{8}{5}, \\frac{4}{5}\\right)$. Trục đối xứng $d$ là tập điểm thỏa $f(M) = M + \\vec{v} \\iff 2x_1 - 4x_2 + 3 = 0$.'
    },
    {
      id: 'q236',
      chapter: 2,
      section: '2.6',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, phép dời hình $f: \\begin{cases} x\'_1 = -x_2 + 1 \\\\ x\'_2 = x_1 + 1 \\\\ x\'_3 = x_3 + 2 \\end{cases}$ là phép biến đổi nào sau đây?',
      options: [
        'Phép quay góc $\\frac{\\pi}{2}$ quanh trục $x_1 = 0, x_2 = 1$.',
        'Phép đối xứng mặt phẳng kết hợp tịnh tiến theo $(0, 0, 2)$.',
        'Phép tịnh tiến theo vectơ $(1, 1, 2)$.',
        'Phép xoắn ốc: tích giao hoán của phép quay góc $\\frac{\\pi}{2}$ quanh trục $\\Delta: \\begin{cases} x_1 = 0 \\\\ x_2 = 1 \\end{cases}$ và phép tịnh tiến theo vectơ $\\vec{v} = (0, 0, 2)$.'
      ],
      answerIndex: 3,
      explanation: 'Ma trận $A = \\begin{pmatrix} 0 & -1 & 0 \\\\ 1 & 0 & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}$ trực giao, $\\det A = 1$ (loại 1). Vectơ riêng ứng với trị riêng $1$ là $(0, 0, 1)$, thành phần của $[b]=(1,1,2)$ theo phương này là $\\vec{v}=(0,0,2)\\neq\\vec{0}$. Giải $f(M) = M + \\vec{v}$ cho trục xoắn ốc $\\Delta: x_1 = 0, x_2 = 1$, cùng góc quay $\\frac{\\pi}{2}$ quanh $\\Delta$.'
    },

    // =========================================================
    // §2.7: Hình học Ơclit & nhóm D^n ⊂ G^n ⊂ A^n, bất biến Ơclit, phương pháp hình tương đương afin (q237–q242)
    // =========================================================
    {
      id: 'q237',
      chapter: 2,
      section: '2.7',
      difficulty: 'easy',
      question: 'Theo quan điểm chương trình Erlangen, Hình học Ơclit của $\\mathbb{E}^n$ nghiên cứu các tính chất và đại lượng bất biến đối với nhóm biến đổi nào?',
      options: [
        'Nhóm afin tổng quát $\\mathscr{A}^n$',
        'Nhóm đồng dạng $\\mathscr{G}^n$',
        'Nhóm các phép dời hình (nhóm chuyển động) $\\mathscr{D}^n$',
        'Nhóm tất cả các song ánh liên tục của $\\mathbb{E}^n$'
      ],
      answerIndex: 2,
      explanation: 'Hình học Ơclit gắn liền với nhóm các phép dời hình $\\mathscr{D}^n$: hai hình được coi là bằng nhau (tương đương Ơclit) khi tồn tại một phép dời hình biến hình này thành hình kia.'
    },
    {
      id: 'q238',
      chapter: 2,
      section: '2.7',
      difficulty: 'easy',
      question: 'Hai hình $\\mathcal{H}_1, \\mathcal{H}_2$ trong không gian Ơclit $\\mathbb{E}^n$ được gọi là **bằng nhau** (tương đương Ơclit) khi và chỉ khi:',
      options: [
        'Tồn tại một phép dời hình $f \\in \\mathscr{D}^n$ sao cho $f(\\mathcal{H}_1) = \\mathcal{H}_2$.',
        'Chúng có cùng chu vi và cùng diện tích (hoặc cùng thể tích).',
        'Tồn tại một phép biến đổi afin $f \\in \\mathscr{A}^n$ sao cho $f(\\mathcal{H}_1) = \\mathcal{H}_2$.',
        'Tồn tại một phép đồng dạng $f \\in \\mathscr{G}^n$ sao cho $f(\\mathcal{H}_1) = \\mathcal{H}_2$.'
      ],
      answerIndex: 0,
      explanation: 'Theo định nghĩa hình học Ơclit, hai hình $\\mathcal{H}_1, \\mathcal{H}_2$ bằng nhau khi và chỉ khi chúng tương đương đối với nhóm dời hình $\\mathscr{D}^n$, tức có $f \\in \\mathscr{D}^n$ (có thể là loại 1 hoặc loại 2) sao cho $f(\\mathcal{H}_1) = \\mathcal{H}_2$.'
    },
    {
      id: 'q239',
      chapter: 2,
      section: '2.7',
      difficulty: 'medium',
      question: 'Trong mặt phẳng $\\mathbb{E}^2$, tính chất hoặc đại lượng nào sau đây là bất biến của **nhóm đồng dạng $\\mathscr{G}^2$** nhưng **không** là bất biến của **nhóm afin $\\mathscr{A}^2$**?',
      options: [
        'Tỉ số diện tích của hai tam giác bất kì.',
        'Số đo góc giữa hai đường thẳng và tỉ số độ dài hai đoạn thẳng không song song.',
        'Tính song song giữa hai đường thẳng.',
        'Chu vi và diện tích của một tam giác.'
      ],
      answerIndex: 1,
      explanation: 'Phép afin bảo toàn tính song song và tỉ số diện tích (vì hệ số $|\\det A|$ triệt tiêu khi lập tỉ số), nhưng làm thay đổi góc và tỉ số hai đoạn không song song. Ngược lại, phép đồng dạng bảo toàn góc và tỉ số mọi cặp đoạn thẳng, nhưng làm thay đổi chu vi ($k$ lần) và diện tích ($k^2$ lần).'
    },
    {
      id: 'q240',
      chapter: 2,
      section: '2.7',
      difficulty: 'medium',
      question: 'Khi chứng minh tính chất hình thang: *"Trong mọi hình thang $ABCD$ ($AB \\parallel CD$), giao điểm hai đường chéo, giao điểm hai cạnh bên và trung điểm hai đáy thẳng hàng"* bằng cách đưa $ABCD$ về hình thang cân $A\'B\'C\'D\'$, cơ sở đúng của phương pháp này là:',
      options: [
        'Tồn tại phép dời hình biến mọi hình thang thành hình thang cân.',
        'Mọi hình thang đều có cùng diện tích với một hình thang cân tương ứng.',
        'Mọi hình thang đều đồng dạng với một hình thang cân.',
        'Mọi hình thang đều tương đương afin với một hình thang cân, và toàn bộ giả thiết lẫn kết luận đều là bất biến afin.'
      ],
      answerIndex: 3,
      explanation: 'Dùng phép biến đổi afin thích hợp, ta luôn đưa được hình thang bất kì về hình thang cân. Vì song song, trung điểm, giao điểm và thẳng hàng đều được bảo toàn qua phép afin nên tính chất đúng cho hình thang cân thì cũng đúng cho hình thang ban đầu.'
    },
    {
      id: 'q241',
      chapter: 2,
      section: '2.7',
      difficulty: 'hard',
      question: 'Xét các tập con trong dãy bao hàm $\\mathscr{D}^n \\subset \\mathscr{G}^n \\subset \\mathscr{A}^n$. Gọi $\\mathscr{D}_+^n$ là tập các phép dời hình loại 1 ($\\det A = 1$) và $\\mathscr{D}_-^n$ là tập các phép dời hình loại 2 ($\\det A = -1$). Khẳng định nào sau đây ĐÚNG?',
      options: [
        '$\\mathscr{D}_+^n$ là một nhóm con của $\\mathscr{D}^n$, còn $\\mathscr{D}_-^n$ không phải là nhóm con.',
        'Cả $\\mathscr{D}_+^n$ và $\\mathscr{D}_-^n$ đều là các nhóm con của $\\mathscr{D}^n$.',
        '$\\mathscr{D}_-^n$ đóng kín đối với phép hợp thành hai ánh xạ.',
        'Phép hợp thành của một phép dời hình loại 1 với một phép dời hình loại 2 là phép dời hình loại 1.'
      ],
      answerIndex: 0,
      explanation: 'Vì $\\det(A_1 A_2) = \\det(A_1)\\det(A_2)$ nên $\\mathscr{D}_+^n$ chứa $\\mathrm{id}$ ($\\det = 1$), đóng với phép hợp thành và nghịch đảo, do đó là nhóm con (chuẩn tắc, chỉ số 2) của $\\mathscr{D}^n$. Ngược lại, $\\mathscr{D}_-^n$ không chứa $\\mathrm{id}$ và tích hai phép loại 2 lại thuộc $\\mathscr{D}_+^n$.'
    },
    {
      id: 'q242',
      chapter: 2,
      section: '2.7',
      difficulty: 'hard',
      question: 'Trong mặt phẳng $\\mathbb{E}^2$, xét hai mệnh đề:\n(I) Mọi elip $(E): \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b > 0$) đều tương đương afin với đường tròn đơn vị $x^2 + y^2 = 1$.\n(II) Mọi elip $(E): \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b > 0$) đều tương đương đồng dạng với đường tròn đơn vị $x^2 + y^2 = 1$.\nKết luận nào đúng?',
      options: [
        'Cả (I) và (II) đều đúng.',
        '(I) sai, (II) đúng.',
        '(I) đúng, (II) sai.',
        'Cả (I) và (II) đều sai.'
      ],
      answerIndex: 2,
      explanation: 'Phép afin co giãn $X = x/a, Y = y/b$ biến elip $(E)$ thành đường tròn đơn vị $X^2 + Y^2 = 1$ nên (I) đúng. Tuy nhiên phép đồng dạng biến đường tròn thành đường tròn (tâm sai $e = 0$), không thể biến elip có $a > b$ ($e = \\frac{\\sqrt{a^2-b^2}}{a} > 0$) thành đường tròn, nên (II) sai.'
    },

    // =========================================================
    // §2.8: Phép đồng dạng tỉ số k>0 (B^*B = k^2 I), phép vị tự, tỉ số diện tích/thể tích, tâm đồng dạng (q243–q248)
    // =========================================================
    {
      id: 'q243',
      chapter: 2,
      section: '2.8',
      difficulty: 'easy',
      question: 'Một phép đồng dạng trong $\\mathbb{E}^3$ có tỉ số đồng dạng $k = 3$ biến một khối đa diện có diện tích toàn phần $S$ và thể tích $V$ thành khối mới có diện tích toàn phần $S\'$ và thể tích $V\'$. Cặp tỉ số $\\left(\\frac{S\'}{S},\\, \\frac{V\'}{V}\\right)$ là:',
      options: [
        '$(3, 9)$',
        '$(9, 27)$',
        '$(6, 9)$',
        '$(9, 81)$'
      ],
      answerIndex: 1,
      explanation: 'Dưới phép đồng dạng tỉ số $k > 0$, khoảng cách tăng $k$ lần, diện tích tăng $k^2$ lần và thể tích tăng $k^3$ lần. Với $k = 3$, ta được $\\frac{S\'}{S} = 3^2 = 9$ và $\\frac{V\'}{V} = 3^3 = 27$.'
    },
    {
      id: 'q244',
      chapter: 2,
      section: '2.8',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^n$ với mục tiêu trực chuẩn, điều kiện cần và đủ để phép biến đổi afin $f: [x\'] = B[x] + [b]$ là một phép đồng dạng tỉ số $k > 0$ là:',
      options: [
        '$B^* B = k I_n$',
        '$|\\det B| = k^n$',
        '$B^* = k B$',
        '$B^* B = k^2 I_n$'
      ],
      answerIndex: 3,
      explanation: 'Ta có $|B[u]|^2 = [u]^* (B^* B) [u]$. Điều kiện $|B[u]| = k|[u]|$ với mọi $[u]$ tương đương với $[u]^* (B^* B) [u] = k^2 [u]^* I_n [u]$, tức ma trận đối xứng $B^* B = k^2 I_n$.'
    },
    {
      id: 'q245',
      chapter: 2,
      section: '2.8',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho phép đồng dạng $f: [x\'] = B[x] + [b]$ thỏa mãn $B^* B = 16 I_3$. Tỉ số đồng dạng $k$ và giá trị $|\\det B|$ lần lượt là:',
      options: [
        '$k = 4$ và $|\\det B| = 64$',
        '$k = 16$ và $|\\det B| = 64$',
        '$k = 4$ và $|\\det B| = 16$',
        '$k = 16$ và $|\\det B| = 4096$'
      ],
      answerIndex: 0,
      explanation: 'Từ $B^* B = k^2 I_3 = 16 I_3$ với $k > 0$, suy ra $k = 4$. Lấy định thức hai vế: $(\\det B)^2 = \\det(16 I_3) = 16^3 = 4^6$, do đó $|\\det B| = 4^3 = 64$.'
    },
    {
      id: 'q246',
      chapter: 2,
      section: '2.8',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, phép vị tự $V_{(I, -3)}$ tâm $I(1, -2)$, tỉ số $m = -3$ biến đường tròn $(C): (x_1 - 2)^2 + (x_2 - 1)^2 = 4$ thành đường tròn $(C\')$ có tâm $I\'$ và bán kính $R\'$ là:',
      options: [
        '$I\'(4, 7)$, $R\' = 6$',
        '$I\'(-2, -11)$, $R\' = 12$',
        '$I\'(-2, -11)$, $R\' = 6$',
        '$I\'(-5, -5)$, $R\' = 6$'
      ],
      answerIndex: 2,
      explanation: 'Đường tròn $(C)$ có tâm $O(2, 1)$ và bán kính $R = 2$. Ta có $\\overrightarrow{IO} = (1, 3)$, suy ra $\\overrightarrow{II\'} = -3\\overrightarrow{IO} = (-3, -9)$, do đó $I\' = (1 - 3, -2 - 9) = (-2, -11)$. Bán kính mới là $R\' = |m|R = |-3|\\cdot 2 = 6$.'
    },
    {
      id: 'q247',
      chapter: 2,
      section: '2.8',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^n$, vì sao mọi phép đồng dạng $f: [x\'] = B[x] + [b]$ có tỉ số $k \\neq 1$ đều có **đúng một** điểm bất động duy nhất (tâm đồng dạng)?',
      options: [
        'Vì khi $k \\neq 1$ thì $B$ luôn là ma trận đối xứng.',
        'Vì khi $k \\neq 1$ thì ma trận $B$ có định thức bằng $0$.',
        'Vì chỉ phép dời hình ($k = 1$) mới có thể không có điểm bất động do $\\det B = 1$.',
        'Vì phương trình điểm bất động là $(B - I_n)[x] = -[b]$; do $k \\neq 1$ nên $B[v] = [v]$ kéo theo $k|[v]| = |[v]| \\implies [v] = [0]$, tức $\\det(B - I_n) \\neq 0$.'
      ],
      answerIndex: 3,
      explanation: 'Nếu tồn tại vectơ $[v] \\neq [0]$ thuộc $\\ker(B - I_n)$ thì $B[v] = [v] \\implies |B[v]| = |[v]|$. Mặt khác vì $f$ là phép đồng dạng tỉ số $k$ nên $|B[v]| = k|[v]|$. Vì $|[v]| > 0$ nên $k = 1$, mâu thuẫn với giả thiết $k \\neq 1$. Do đó $\\det(B - I_n) \\neq 0$ và hệ có nghiệm duy nhất.'
    },
    {
      id: 'q248',
      chapter: 2,
      section: '2.8',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, xét phép đồng dạng $f: \\begin{cases} x\'_1 = 2x_1 - 2x_2 + 3 \\\\ x\'_2 = 2x_1 + 2x_2 - 1 \\end{cases}$. Tỉ số đồng dạng $k$, tính chất thuận/nghịch và tâm đồng dạng $I$ của $f$ là:',
      options: [
        '$k = 2\\sqrt{2}$, đồng dạng nghịch, tâm $I\\left(-\\frac{1}{5}, \\frac{7}{5}\\right)$.',
        '$k = 2\\sqrt{2}$, đồng dạng thuận (góc quay $\\frac{\\pi}{4}$), tâm $I\\left(-\\frac{1}{5}, \\frac{7}{5}\\right)$.',
        '$k = 8$, đồng dạng thuận, tâm $I\\left(\\frac{1}{5}, -\\frac{7}{5}\\right)$.',
        '$k = 2\\sqrt{2}$, đồng dạng thuận, tâm $I(1, 2)$.'
      ],
      answerIndex: 1,
      explanation: 'Ma trận $B = \\begin{pmatrix} 2 & -2 \\\\ 2 & 2 \\end{pmatrix}$ thỏa $B^*B = 8I_2$ nên $k = \\sqrt{8} = 2\\sqrt{2}$, và $\\det B = 8 > 0$ (đồng dạng thuận với phần quay $A = \\frac{1}{2\\sqrt{2}}B$ góc $\\frac{\\pi}{4}$). Điểm bất động thỏa $x_1 - 2x_2 = -3$ và $2x_1 + x_2 = 1 \\implies x_1 = -\\frac{1}{5},\\ x_2 = \\frac{7}{5}$.'
    },

    // =========================================================
    // §2.9: Siêu mặt bậc hai trong E^n, chéo hóa trực giao, trị riêng & phương chính, dạng chính tắc (q249–q254)
    // =========================================================
    {
      id: 'q249',
      chapter: 2,
      section: '2.9',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^n$, vì sao phần bậc hai $[x]^* A [x]$ của mọi siêu mặt bậc hai (với $A$ là ma trận đối xứng thực) luôn khử được toàn bộ số hạng chéo $x_i x_j$ ($i \\neq j$) bằng một phép đổi mục tiêu trực chuẩn?',
      options: [
        'Vì mọi ma trận đối xứng thực đều chéo hóa trực giao được: tồn tại ma trận trực giao $C$ sao cho $C A C^* = \\mathrm{diag}(\\lambda_1, \\dots, \\lambda_n)$ với $\\lambda_i \\in \\mathbb{R}$.',
        'Vì mọi ma trận vuông đều có $n$ trị riêng thực phân biệt.',
        'Vì phép tịnh tiến gốc tọa độ luôn làm triệt tiêu các số hạng chéo.',
        'Vì định thức $\\det A$ luôn khác $0$.'
      ],
      answerIndex: 0,
      explanation: 'Theo định lí phổ của ma trận đối xứng thực, tồn tại một cơ sở trực chuẩn gồm $n$ vectơ riêng của $A$ ứng với $n$ trị riêng thực $\\lambda_1, \\dots, \\lambda_n$ (kể cả bội). Khi chuyển sang cơ sở trực chuẩn này ($[x] = C^*[x\']$), phần bậc hai trở thành $[x\']^*(CAC^*)[x\'] = \\sum_{i=1}^n \\lambda_i (x\'_i)^2$.'
    },
    {
      id: 'q250',
      chapter: 2,
      section: '2.9',
      difficulty: 'easy',
      question: 'Cho $\\vec{c}_1, \\vec{c}_2$ là hai phương chính của siêu mặt bậc hai $(S)$ ứng với hai trị riêng **phân biệt** $\\lambda_1 \\neq \\lambda_2$ của ma trận đối xứng thực $A$. Khẳng định nào sau đây luôn đúng?',
      options: [
        '$\\vec{c}_1$ và $\\vec{c}_2$ cùng phương.',
        '$\\vec{c}_1$ và $\\vec{c}_2$ có độ dài bằng nhau.',
        '$\\vec{c}_1$ và $\\vec{c}_2$ trực giao với nhau ($\\vec{c}_1 \\cdot \\vec{c}_2 = 0$).',
        'Góc giữa $\\vec{c}_1$ và $\\vec{c}_2$ phụ thuộc vào vectơ $[a]$ và hệ số $a_0$.'
      ],
      answerIndex: 2,
      explanation: 'Vì $A$ đối xứng nên $\\lambda_1(\\vec{c}_1\\cdot\\vec{c}_2) = (A\\vec{c}_1)\\cdot\\vec{c}_2 = \\vec{c}_1\\cdot(A\\vec{c}_2) = \\lambda_2(\\vec{c}_1\\cdot\\vec{c}_2)$. Suy ra $(\\lambda_1 - \\lambda_2)(\\vec{c}_1\\cdot\\vec{c}_2) = 0$. Do $\\lambda_1 \\neq \\lambda_2$ nên $\\vec{c}_1\\cdot\\vec{c}_2 = 0$.'
    },
    {
      id: 'q251',
      chapter: 2,
      section: '2.9',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, đường bậc hai $(C): 2x_1^2 + 6x_1x_2 + 2x_2^2 - 10 = 0$ sau khi chéo hóa trực giao có phương trình chính tắc Ơclit và tên gọi là:',
      options: [
        '$\\frac{X_1^2}{5} + \\frac{X_2^2}{1} = 1$ (elip)',
        '$\\frac{X_1^2}{2} - \\frac{X_2^2}{10} = 1$ (hypebol)',
        '$\\frac{X_1^2}{10} - \\frac{X_2^2}{2} = 1$ (hypebol)',
        '$X_1^2 - 5X_2^2 = 10$ (cặp đường thẳng cắt nhau)'
      ],
      answerIndex: 1,
      explanation: 'Ma trận phần bậc hai $A = \\begin{pmatrix} 2 & 3 \\\\ 3 & 2 \\end{pmatrix}$ có phương trình đặc trưng $(2 - \\lambda)^2 - 9 = 0 \\iff \\lambda^2 - 4\\lambda - 5 = 0 \\implies \\lambda_1 = 5, \\lambda_2 = -1$. Phương trình trở thành $5X_1^2 - X_2^2 = 10 \\iff \\frac{X_1^2}{2} - \\frac{X_2^2}{10} = 1$, là một đường hypebol.'
    },
    {
      id: 'q252',
      chapter: 2,
      section: '2.9',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, xét mặt bậc hai $(S): 2x_1^2 + 2x_2^2 + 2x_3^2 + 2x_1x_2 + 2x_1x_3 + 2x_2x_3 = 4$. Các trị riêng của ma trận $A$ và dạng hình học của $(S)$ là:',
      options: [
        '$\\lambda = 2, 2, 2$ — mặt cầu bán kính $\\sqrt{2}$.',
        '$\\lambda = 3, 1, 0$ — mặt trụ eliptic.',
        '$\\lambda = 4, 1, -1$ — hypeboloit một tầng.',
        '$\\lambda = 4, 1, 1$ — mặt elipxoit (dạng chính tắc $X_1^2 + \\frac{X_2^2}{4} + \\frac{X_3^2}{4} = 1$).'
      ],
      answerIndex: 3,
      explanation: 'Ta có $A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix} = I_3 + J_3$ (với $J_3$ toàn số $1$, có các trị riêng $3, 0, 0$). Do đó trị riêng của $A$ là $4, 1, 1$. (Kiểm tra: vết $= 6$, $\\det A = 4$.) Phương trình chính tắc là $4X_1^2 + X_2^2 + X_3^2 = 4 \\iff X_1^2 + \\frac{X_2^2}{4} + \\frac{X_3^2}{4} = 1$ (mặt elipxoit tròn xoay).'
    },
    {
      id: 'q253',
      chapter: 2,
      section: '2.9',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, đưa đường bậc hai $(C): x_1^2 - 2x_1x_2 + x_2^2 - 4\\sqrt{2}x_1 - 4\\sqrt{2}x_2 + 2 = 0$ về dạng chính tắc Ơclit, ta thu được:',
      options: [
        'Parabol $Y_1^2 = 4Y_2$.',
        'Parabol $Y_1^2 = 8Y_2$.',
        'Cặp đường thẳng song song $Y_1^2 = 1$.',
        'Parabol $Y_1^2 = 2Y_2$.'
      ],
      answerIndex: 0,
      explanation: 'Ma trận $A = \\begin{pmatrix} 1 & -1 \\\\ -1 & 1 \\end{pmatrix}$ có trị riêng $\\lambda_1 = 2$ (vectơ riêng đơn vị $\\vec{e}\'_1 = \\left(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}\\right)$) và $\\lambda_2 = 0$ ($\\vec{e}\'_2 = \\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$). Thay $x_1 = \\frac{X_1+X_2}{\\sqrt{2}}, x_2 = \\frac{-X_1+X_2}{\\sqrt{2}}$ vào $(C)$ được $2X_1^2 - 8X_2 + 2 = 0 \\iff X_1^2 = 4\\left(X_2 - \\frac{1}{4}\\right)$. Tịnh tiến $Y_1 = X_1, Y_2 = X_2 - \\frac{1}{4}$ thu được parabol $Y_1^2 = 4Y_2$.'
    },
    {
      id: 'q254',
      chapter: 2,
      section: '2.9',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, dạng chính tắc Ơclit và tên gọi của mặt bậc hai $(S): x_1^2 + x_2^2 + 4x_3^2 - 2x_1x_2 - 2x_1 + 2x_2 - 3 = 0$ là:',
      options: [
        '$\\frac{Y_1^2}{4} + Y_3^2 = 1$ — mặt trụ eliptic.',
        '$\\frac{Y_1^2}{2} + \\frac{Y_2^2}{2} + Y_3^2 = 1$ — mặt elipxoit.',
        '$\\frac{Y_1^2}{2} + Y_3^2 = 1$ — mặt trụ eliptic.',
        '$\\frac{Y_1^2}{2} - Y_3^2 = 1$ — mặt trụ hypebolic.'
      ],
      answerIndex: 2,
      explanation: 'Viết lại $(x_1 - x_2)^2 - 2(x_1 - x_2) + 4x_3^2 - 3 = 0 \\iff (x_1 - x_2 - 1)^2 + 4x_3^2 = 4$. Thực hiện phép đổi mục tiêu trực chuẩn thuận $X_1 = \\frac{x_1 - x_2}{\\sqrt{2}}, X_2 = \\frac{x_1 + x_2}{\\sqrt{2}}, X_3 = x_3$ (các trị riêng của $A$ là $2, 0, 4$), ta có $2\\left(X_1 - \\frac{1}{\\sqrt{2}}\\right)^2 + 4X_3^2 = 4$. Tịnh tiến $Y_1 = X_1 - \\frac{1}{\\sqrt{2}}, Y_2 = X_2, Y_3 = X_3$ thu được $\\frac{Y_1^2}{2} + Y_3^2 = 1$ (mặt trụ eliptic). Bẫy: quên chia $\\sqrt{2}$ khi chuẩn hóa $x_1 - x_2$ sẽ ra sai mẫu số $4$.'
    },

    // =========================================================
    // §2.10: Siêu cầu (thực/ảo/điểm), phương tích, siêu phẳng đẳng phương, tâm đẳng phương, góc trực giao (q255–q260)
    // =========================================================
    {
      id: 'q255',
      chapter: 2,
      section: '2.10',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, siêu cầu tổng quát $(S): x_1^2 + x_2^2 + x_3^2 + x_4^2 - 2x_1 + 4x_2 - 6x_4 + 14 = 0$ thuộc loại nào sau đây?',
      options: [
        'Siêu cầu thực tâm $I(1, -2, 0, 3)$, bán kính $R = \\sqrt{14}$.',
        'Siêu cầu ảo tâm $I(1, -2, 0, 3)$.',
        'Siêu cầu thực tâm $I(-1, 2, 0, -3)$, bán kính $R = 1$.',
        'Siêu cầu điểm (chỉ chứa duy nhất tâm $I(1, -2, 0, 3)$).'
      ],
      answerIndex: 3,
      explanation: 'Các hệ số là $a_1 = -1, a_2 = 2, a_3 = 0, a_4 = -3, a_0 = 14$. Tính $\\sum_{i=1}^4 a_i^2 - a_0 = (-1)^2 + 2^2 + 0^2 + (-3)^2 - 14 = 1 + 4 + 9 - 14 = 0$. Vậy $(S)$ là siêu cầu điểm tại $I(1, -2, 0, 3)$: $(x_1-1)^2 + (x_2+2)^2 + x_3^2 + (x_4-3)^2 = 0$.'
    },
    {
      id: 'q256',
      chapter: 2,
      section: '2.10',
      difficulty: 'easy',
      question: 'Trong $\\mathbb{E}^n$, hai siêu cầu thực $(S_1)(I_1, R_1)$ và $(S_2)(I_2, R_2)$ được gọi là **trực giao** với nhau khi và chỉ khi điều kiện nào sau đây thỏa mãn?',
      options: [
        '$I_1 I_2 = R_1 + R_2$',
        '$I_1 I_2^2 = R_1^2 + R_2^2$',
        '$I_1 I_2^2 = |R_1^2 - R_2^2|$',
        '$I_1 I_2 = |R_1 - R_2|$'
      ],
      answerIndex: 1,
      explanation: 'Hai siêu cầu cắt nhau tại $M$ có góc vuông khi hai bán kính $I_1M$ và $I_2M$ vuông góc tại $M$. Theo định lí Pythagore, điều đó tương đương với $I_1 I_2^2 = R_1^2 + R_2^2$ (hay dưới dạng hệ số chuẩn hóa: $2\\sum_{i=1}^n a_i a\'_i = a_0 + a\'_0$).'
    },
    {
      id: 'q257',
      chapter: 2,
      section: '2.10',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho hai mặt cầu $(S_1): x_1^2 + x_2^2 + x_3^2 - 2x_1 - 4x_2 + 1 = 0$ và $(S_2): x_1^2 + x_2^2 + x_3^2 + 2x_1 - 2x_3 + m = 0$. Giá trị của $m$ để $(S_1)$ và $(S_2)$ trực giao nhau là:',
      options: [
        '$m = 3$',
        '$m = 1$',
        '$m = -3$',
        '$m = -1$'
      ],
      answerIndex: 2,
      explanation: 'Mặt cầu $(S_1)$ có $I_1(1, 2, 0), R_1^2 = 1 + 4 - 1 = 4$. Mặt cầu $(S_2)$ có $I_2(-1, 0, 1), R_2^2 = 1 + 1 - m = 2 - m$ (điều kiện thực: $m < 2$). Ta có $I_1I_2^2 = (-2)^2 + (-2)^2 + 1^2 = 9$. Điều kiện trực giao: $R_1^2 + R_2^2 = I_1I_2^2 \\iff 4 + (2 - m) = 9 \\iff m = -3$ (thỏa $m < 2$, tức $R_2 = \\sqrt{5}$).'
    },
    {
      id: 'q258',
      chapter: 2,
      section: '2.10',
      difficulty: 'medium',
      question: 'Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, cho ba đường tròn không đồng tâm $(C_1): x_1^2 + x_2^2 - 4 = 0$, $(C_2): x_1^2 + x_2^2 - 4x_1 = 0$ và $(C_3): x_1^2 + x_2^2 - 6x_2 + 2 = 0$. Tâm đẳng phương $K$ của ba đường tròn này là:',
      options: [
        '$K(1, 1)$',
        '$K(-1, 1)$',
        '$K(1, -1)$',
        '$K(2, 3)$'
      ],
      answerIndex: 0,
      explanation: 'Trục đẳng phương của $(C_1), (C_2)$ là $(C_1) - (C_2) = 0 \\iff 4x_1 - 4 = 0 \\iff x_1 = 1$. Trục đẳng phương của $(C_1), (C_3)$ là $(C_1) - (C_3) = 0 \\iff 6x_2 - 6 = 0 \\iff x_2 = 1$. Giao điểm là $K(1, 1)$, có cùng phương tích bằng $-2$ đối với cả ba đường tròn.'
    },
    {
      id: 'q259',
      chapter: 2,
      section: '2.10',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho hai mặt cầu $(S_1): x_1^2 + x_2^2 + x_3^2 = 4$ và $(S_2): x_1^2 + x_2^2 + x_3^2 - 4x_1 - 4x_2 - 4x_3 + 8 = 0$. Góc nhọn $\\varphi \\in \\left[0, \\frac{\\pi}{2}\\right]$ giữa hai tiếp phẳng của $(S_1)$ và $(S_2)$ tại một điểm chung bất kì bằng:',
      options: [
        '$\\frac{\\pi}{6}$',
        '$\\frac{\\pi}{4}$',
        '$\\frac{2\\pi}{3}$',
        '$\\frac{\\pi}{3}$'
      ],
      answerIndex: 3,
      explanation: 'Ta có $I_1(0, 0, 0), R_1 = 2$ và $I_2(2, 2, 2), R_2 = \\sqrt{4 + 4 + 4 - 8} = 2$. Khoảng cách giữa hai tâm là $d = I_1I_2 = 2\\sqrt{3}$ (thỏa $|R_1 - R_2| < d < R_1 + R_2$ nên hai mặt cầu cắt nhau). Áp dụng định lí côsin trong tam giác $I_1 M I_2$: $\\cos\\varphi = \\frac{|R_1^2 + R_2^2 - d^2|}{2R_1R_2} = \\frac{|4 + 4 - 12|}{2\\cdot 2\\cdot 2} = \\frac{1}{2}$, suy ra $\\varphi = \\frac{\\pi}{3}$.'
    },
    {
      id: 'q260',
      chapter: 2,
      section: '2.10',
      difficulty: 'hard',
      question: 'Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho ba mặt cầu $(S_1): x_1^2 + x_2^2 + x_3^2 - 1 = 0$, $(S_2): x_1^2 + x_2^2 + x_3^2 - 8x_1 + 15 = 0$ và $(S_3): x_1^2 + x_2^2 + x_3^2 - 8x_2 + 15 = 0$. Mặt cầu $(S)$ có tâm thuộc mặt phẳng $x_3 = 0$ và trực giao đồng thời với cả ba mặt cầu trên có phương trình là:',
      options: [
        '$(x_1 - 2)^2 + (x_2 - 2)^2 + x_3^2 = 8$',
        '$(x_1 - 2)^2 + (x_2 - 2)^2 + x_3^2 = 7$',
        '$(x_1 - 2)^2 + (x_2 - 2)^2 + x_3^2 = 9$',
        '$(x_1 - 4)^2 + (x_2 - 4)^2 + x_3^2 = 7$'
      ],
      answerIndex: 1,
      explanation: 'Tâm $K$ của $(S)$ phải nằm trên trục đẳng phương của $(S_1), (S_2), (S_3)$, xác định bởi $(S_1) - (S_2) = 0 \\iff 8x_1 - 16 = 0 \\iff x_1 = 2$ và $(S_1) - (S_3) = 0 \\iff 8x_2 - 16 = 0 \\iff x_2 = 2$. Kết hợp $x_3 = 0$ được $K(2, 2, 0)$. Bình phương bán kính của $(S)$ chính là phương tích của $K$ đối với $(S_1)$: $R^2 = \\mathscr{P}(K)/(S_1) = 2^2 + 2^2 + 0^2 - 1 = 7$. (Kiểm tra: $R^2 = \\mathscr{P}(K)/(S_2) = \\mathscr{P}(K)/(S_3) = 4 + 4 - 16 + 15 = 7$.)'
    }
  ];
  window.AfinApp.QUIZ_BANK = (window.AfinApp.QUIZ_BANK || []).concat(more);
})();
