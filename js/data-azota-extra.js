/* =========================================================
   12 Bài Tập Luyện Thêm Theo Đúng Form Đề Azota & Đề 2026
   (Rõ ràng tách riêng với 17 bài gốc từ ảnh thầy gửi)
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  window.AfinApp.AZOTA_SETS = window.AfinApp.AZOTA_SETS || [];
  window.AfinApp.AZOTA_PROBLEMS = window.AfinApp.AZOTA_PROBLEMS || [];

  var bonusSets = [
    {
      id: 'luyen-them-ch1',
      title: 'Luyện thêm Ch.I — Theo form Azota & Đề 2026 (6 bài)',
      shortTitle: 'Luyện thêm Ch.I',
      isBonus: true,
      desc: '6 bài tập mới bám sát Bộ BT 1–2 Azota: giao 2-phẳng A⁴, lập phép afin A³, biện luận tâm mặt bậc hai, đường thẳng giao siêu mặt A⁴, phương tiệm cận và chuẩn tắc Lagrange.',
      images: []
    },
    {
      id: 'luyen-them-ch2',
      title: 'Luyện thêm Ch.II — Theo form Azota & Đề 2026 (6 bài)',
      shortTitle: 'Luyện thêm Ch.II',
      isBonus: true,
      desc: '6 bài tập mới bám sát Đề MH & Bộ BT 3: hình chiếu E⁵, khoảng cách E⁴, phân tích đối xứng trượt, xác định phép biến đổi tuyến tính và chéo hóa trực giao E², E³.',
      images: []
    }
  ];

  var bonusProblems = [
    /* ================= LUYỆN THÊM CHƯƠNG I (6 BÀI) ================= */
    {
      id: 'azex-1-1',
      setId: 'luyen-them-ch1',
      code: 'LT Ch.I · Bài 1',
      chapter: 1,
      lessonId: '1.3',
      format: 'calc',
      level: 'intermediate',
      title: 'Xét vị trí tương đối hai $2$-phẳng cắt nhau theo đường thẳng trong $\\mathbf{A}^4$',
      source: 'Luyện thêm · Form BT1 Azota',
      origImages: [],
      statement: '<p>Trong không gian afin $\\mathbb{A}^4$, xét vị trí tương đối của hai $2$-phẳng $M$ và $N$:</p><ul><li>$M$ đi qua $P(1, 0, 0, 1)$, có phương $V_M = \\langle \\vec{u}_1(1, 1, 0, 1),\\; \\vec{u}_2(0, 1, 1, -1) \\rangle$;</li><li>$N$ có hệ phương trình tổng quát $\\begin{cases} x_1 - x_2 + x_3 = 1 \\\\ x_2 + x_4 = 1. \\end{cases}$</li></ul><p>Nếu cắt nhau, hãy viết phương trình tham số giao tuyến và tính $\\dim(M + N)$.</p>',
      quickCheck: null,
      thinking: 'Thay tham số của $M$ vào hệ phương trình tổng quát của $N$ trong $\\mathbb{A}^4$.',
      approach: 'Nếu hệ theo $(s, t)$ có hạng $1$ (một phương trình tự triệt tiêu $0=0$), giao $M \\cap N$ là một **đường thẳng** ($1$-phẳng)!',
      steps: [
        'Viết phương trình tham số của $M$ theo $(s, t)$.',
        'Thế vào 2 phương trình của $N$, rút ra điều kiện $s = 0$ (tùy ý $t$).',
        'Suy ra giao tuyến $d = M \\cap N$ và áp dụng $\\dim(M + N) = 2 + 2 - 1 = 3$.'
      ],
      pitfalls: ['Không vội kết luận chỉ cắt tại 1 điểm khi gặp hai $2$-phẳng trong $\\mathbb{A}^4$ — chúng có thể cắt theo đường thẳng!'],
      hints: ['PT 1 của $N$ sau khi thế trở thành $1 = 1$ (luôn đúng), PT 2 cho $s = 0$.'],
      solution: '<p>Phương trình tham số của $M$: $(x_1, x_2, x_3, x_4) = (1 + s,\\; s + t,\\; t,\\; 1 + s - t)$. Thế vào hệ $N$:</p><ul><li>PT 1: $(1+s) - (s+t) + t = 1 \\iff 1 = 1$ (luôn đúng);</li><li>PT 2: $(s+t) + (1+s-t) = 1 \\iff 1 + 2s = 1 \\iff s = 0$.</li></ul><p>Với $s = 0$ và $t \\in \\mathbb{R}$ tùy ý, $M$ và $N$ <strong>cắt nhau theo một đường thẳng $d$</strong> có phương trình tham số:</p>$$d: \\begin{cases} x_1 = 1 \\\\ x_2 = t \\\\ x_3 = t \\\\ x_4 = 1 - t \\end{cases} \\quad (t \\in \\mathbb{R}).$$<p>Số chiều của phẳng tổng: $\\dim(M + N) = \\dim M + \\dim N - \\dim(M \\cap N) = 2 + 2 - 1 = 3$ (hai $2$-phẳng cùng nằm trong một siêu phẳng).</p>'
    },
    {
      id: 'azex-1-2',
      setId: 'luyen-them-ch1',
      code: 'LT Ch.I · Bài 2',
      chapter: 1,
      lessonId: '1.6',
      format: 'calc',
      level: 'intermediate',
      title: 'Lập phương trình phép biến đổi afin từ ảnh tứ diện trong $\\mathbf{A}^3$',
      source: 'Luyện thêm · Form BT1 Azota',
      origImages: [],
      statement: '<p>Trong $\\mathbb{A}^3$, cho $Q_0(0,1,2), Q_1(1,1,1), Q_2(2,0,2), Q_3(0,2,1)$ và $Q\'_0(3,1,-2), Q\'_1(4,2,-1), Q\'_2(7,2,-3), Q\'_3(2,2,0)$. Chứng minh tồn tại duy nhất phép biến đổi afin $f$ biến $Q_i \\mapsto Q\'_i$ và lập phương trình của $f$.</p>',
      quickCheck: null,
      thinking: 'Áp dụng công thức $B = U\'U^{-1}$ và $[b] = [Q\'_0] - B[Q_0]$ trong $\\mathbb{A}^3$.',
      approach: 'Xếp tọa độ 3 vectơ xuất phát từ $Q_0$ thành cột của $U$ và kiểm tra $\\det U \\neq 0$, $\\det U\' \\neq 0$.',
      steps: [
        'Tính $U = [\\overrightarrow{Q_0Q_1}\\; \\overrightarrow{Q_0Q_2}\\; \\overrightarrow{Q_0Q_3}]$ và $U\'$.',
        'Tính $U^{-1}$, nhân $B = U\'U^{-1}$ và tìm $[b] = [Q\'_0] - B[Q_0]$.',
        'Thử lại trên cả 4 điểm $Q_0, Q_1, Q_2, Q_3$.'
      ],
      pitfalls: ['Đừng quên kiểm tra cả $\\det B \\neq 0$ để khẳng định $f$ là phép biến đổi afin (song ánh)!'],
      hints: ['$\\det U = -1$ nên $U^{-1}$ có toàn bộ phần tử nguyên!'],
      solution: '<p>Ta có $U = \\begin{pmatrix} 1 &amp; 2 &amp; 0 \\\\ 0 &amp; -1 &amp; 1 \\\\ -1 &amp; 0 &amp; -1 \\end{pmatrix}$ ($\\det U = -1$) và $U\' = \\begin{pmatrix} 1 &amp; 4 &amp; -1 \\\\ 1 &amp; 1 &amp; 1 \\\\ 1 &amp; -1 &amp; 2 \\end{pmatrix}$ ($\\det U\' = 1$).</p><p>Tính nghịch đảo $U^{-1} = \\begin{pmatrix} -1 &amp; -2 &amp; -2 \\\\ 1 &amp; 1 &amp; 1 \\\\ 1 &amp; 2 &amp; 1 \\end{pmatrix}$. Nhân $B = U\'U^{-1}$:</p>$$B = \\begin{pmatrix} 2 &amp; 0 &amp; 1 \\\\ 1 &amp; 1 &amp; 0 \\\\ 0 &amp; 1 &amp; -1 \\end{pmatrix}, \\qquad [b] = \\begin{pmatrix} 3 \\\\ 1 \\\\ -2 \\end{pmatrix} - B\\begin{pmatrix} 0 \\\\ 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ 0 \\\\ -1 \\end{pmatrix}.$$<p>Phương trình phép biến đổi afin duy nhất $f$ ($\\det B = -1 \\neq 0$): $\\begin{cases} x\'_1 = 2x_1 + x_3 + 1 \\\\ x\'_2 = x_1 + x_2 \\\\ x\'_3 = x_2 - x_3 - 1. \\end{cases}$ Kiểm tra: $f(Q_1)=(4,2,-1), f(Q_2)=(7,2,-3), f(Q_3)=(2,2,0)$ ✓.</p>'
    },
    {
      id: 'azex-1-3',
      setId: 'luyen-them-ch1',
      code: 'LT Ch.I · Bài 3',
      chapter: 1,
      lessonId: '1.8',
      format: 'calc',
      level: 'intermediate',
      title: 'Biện luận tâm duy nhất &amp; kiểm tra điểm kì dị của mặt $(S_m)$ trong $\\mathbf{A}^3$',
      source: 'Luyện thêm · Form BT2 Azota',
      origImages: [],
      statement: '<p>Trong $\\mathbb{A}^3$, cho mặt bậc hai $(S_m): x_1^2 + x_2^2 + 2x_3^2 + 2x_1x_2 + 2mx_1x_3 + 2x_2x_3 - 2x_1 - 2x_2 - 2x_3 + 2 = 0$.</p><p><strong>a)</strong> Tìm $m$ để $(S_m)$ có tâm duy nhất.</p><p><strong>b)</strong> Với $m = 1$, tìm tập hợp tâm của $(S_1)$ và cho biết các tâm đó có phải điểm kì dị không?</p>',
      quickCheck: {
        placeholder: 'VD: m!=1',
        accept: ['m!=1', 'mkhac1'],
        displayAnswer: '$m \\neq 1$'
      },
      thinking: 'Phân biệt trường hợp vô số tâm **không** phải điểm kì dị (khác với BT2 Câu 3!).',
      approach: 'Tính $\\det A = -(m - 1)^2$. Khi $m = 1$, giải ra đường thẳng tâm $(t, 1-t, 0)$, sau đó tính $f_1(t, 1-t, 0) = 1 \\neq 0$!',
      steps: [
        'Lập $A$ và tính $\\det A = -(m-1)^2$.',
        'Khi $m = 1$, giải hệ tìm tâm thu được đường thẳng $\\Delta: (t, 1-t, 0)$.',
        'Kiểm tra $f_1(I) = [a]^*[I] + a_0 = 1 \\neq 0$ nên KHÔNG có điểm kì dị (trụ elip ảo!).'
      ],
      pitfalls: ['Đừng mặc định mọi đường thẳng tâm đều là điểm kì dị — bắt buộc kiểm tra $f(I) = 0$!'],
      hints: ['$[a] = (-1, -1, -1)^T, a_0 = 2$.'],
      solution: '<p><strong>a)</strong> Ma trận $A = \\begin{pmatrix} 1 &amp; 1 &amp; m \\\\ 1 &amp; 1 &amp; 1 \\\\ m &amp; 1 &amp; 2 \\end{pmatrix}$ có định thức:</p>$$\\det A = 1(2-1) - 1(2-m) + m(1-m) = -m^2 + 2m - 1 = -(m - 1)^2.$$<p>Vậy $(S_m)$ có tâm duy nhất $\\iff m \\neq 1$.</p><p><strong>b)</strong> Với $m = 1$, hệ $A[x] + [a] = [0]$ là $\\begin{cases} x_1 + x_2 + x_3 = 1 \\\\ x_1 + x_2 + x_3 = 1 \\\\ x_1 + x_2 + 2x_3 = 1. \\end{cases}$ Trừ phương trình (1) khỏi (3) được $x_3 = 0$, kéo theo $x_1 + x_2 = 1$. Tập tâm là đường thẳng $\\Delta: (t, 1-t, 0)$ ($t \\in \\mathbb{R}$).</p><p>Tính $f_1(I) = [a]^*[I] + a_0 = -t - (1-t) - 0 + 2 = 1 \\neq 0$ với mọi $t$. Vậy <strong>không có tâm nào là điểm kì dị</strong>! (Thực chất $(S_1): (x_1 + x_2 + x_3 - 1)^2 + x_3^2 + 1 = 0$ là mặt trụ elip ảo.)</p>'
    },
    {
      id: 'azex-1-4',
      setId: 'luyen-them-ch1',
      code: 'LT Ch.I · Bài 4',
      chapter: 1,
      lessonId: '1.8',
      format: 'calc',
      level: 'basic',
      title: 'Giao điểm của đường thẳng $(d)$ và siêu mặt bậc hai $(S)$ trong $\\mathbf{A}^4$',
      source: 'Luyện thêm · Form BT2 Azota',
      origImages: [],
      statement: '<p>Trong $\\mathbb{A}^4$, xét vị trí tương đối giữa đường thẳng $(d)$ đi qua $A(1, 0, 1, 0), B(2, 1, 1, 1)$ và siêu mặt bậc hai $(S)$:</p>$$x_1^2 - x_2^2 + x_3^2 - x_4^2 - 2x_1x_3 + 2x_2x_4 + 2x_2 - 3 = 0.$$',
      quickCheck: null,
      thinking: 'Thế phương trình tham số đường thẳng $(d)$ vào phương trình $(S)$ trong $\\mathbb{A}^4$.',
      approach: 'Viết $(d): (1+t, t, 1, t)$, rút gọn thành phương trình bậc hai theo $t$ rồi giải tìm giao điểm.',
      steps: [
        'Lập VTCP $\\overrightarrow{AB} = (1, 1, 0, 1)$ và PT tham số của $(d)$.',
        'Thế vào $(S)$ thu được $t^2 + 2t - 3 = 0$.',
        'Giải $t = 1, t = -3$ và ghi đủ 2 giao điểm.'
      ],
      pitfalls: ['Cẩn thận khai triển $-2x_1x_3 = -2(1+t)$ và $+2x_2x_4 = +2t^2$.'],
      hints: ['Nghiệm $t = 1$ chính là điểm $B(2, 1, 1, 1)$!'],
      solution: '<p>Tham số của $(d)$ là $(x_1, x_2, x_3, x_4) = (1+t,\\; t,\\; 1,\\; t)$. Thế vào $(S)$:</p>$$(1+t)^2 - t^2 + 1 - t^2 - 2(1+t) + 2t^2 + 2t - 3 = 0 \\iff t^2 + 2t - 3 = 0.$$<p>Phương trình có $2$ nghiệm phân biệt $t_1 = 1$ và $t_2 = -3$. Vậy <strong>$(d)$ cắt $(S)$ tại $2$ điểm phân biệt</strong>:</p>$$M_1(2, 1, 1, 1) \\quad \\text{và} \\quad M_2(-2, -3, 1, -3).$$'
    },
    {
      id: 'azex-1-5',
      setId: 'luyen-them-ch1',
      code: 'LT Ch.I · Bài 5',
      chapter: 1,
      lessonId: '1.8',
      format: 'proof',
      level: 'basic',
      title: 'Phương tiệm cận &amp; phân biệt nón tiệm cận thực vs ảo trong $\\mathbf{A}^3$',
      source: 'Luyện thêm · Form Đề MH & BT2',
      origImages: [],
      statement: '<p>Trong $\\mathbb{A}^3$, xét hai mặt bậc hai $(S_1): 2x^2 + y^2 + 3z^2 - 4x + 6z - 1 = 0$ và $(S_2): x^2 - 2y^2 + z^2 + 2xy - 4z = 0$.</p><p>Tìm phương trình phương tiệm cận của mỗi mặt và giải thích vì sao $(S_1)$ <strong>không có phương tiệm cận thực</strong> còn $(S_2)$ có vô số phương tiệm cận thực.</p>',
      quickCheck: null,
      thinking: 'Xét nghiệm thực khác $(0,0,0)$ của dạng toàn phương phần bậc hai $\\varphi(\\vec{c}) = 0$.',
      approach: 'Với $(S_1)$, tổng bình phương dương $= 0 \\implies \\vec{c}=\\vec{0}$. Với $(S_2)$, chỉ cần chỉ ra ít nhất một vectơ thực $\\vec{c} \\neq \\vec{0}$ (hoặc đưa về hiệu bình phương).',
      steps: [
        'Tách $\\varphi_1(c_1, c_2, c_3) = 2c_1^2 + c_2^2 + 3c_3^2 = 0$.',
        'Tách $\\varphi_2(c_1, c_2, c_3) = (c_1 + c_2)^2 - 3c_2^2 + c_3^2 = 0$.',
        'Kết luận tính tồn tại phương tiệm cận thực của từng mặt.'
      ],
      pitfalls: ['Đừng nhầm $(0, 0, 0)$ là phương tiệm cận — vectơ chỉ phương bắt buộc khác $\\vec{0}$!'],
      hints: ['Với $(S_2)$, chỉ cần chỉ ra một vectơ thực khác $\\vec{0}$ như $\\vec{c} = (0, 1, \\sqrt{2})$ thỏa $0 - 2 + 2 + 0 = 0$!'],
      solution: '<p><strong>Với $(S_1)$:</strong> phương trình phương tiệm cận là $2c_1^2 + c_2^2 + 3c_3^2 = 0$. Vì $2c_1^2, c_2^2, 3c_3^2 \\ge 0$ nên phương trình chỉ có nghiệm duy nhất $(0, 0, 0)$. Do đó $(S_1)$ <strong>không có phương tiệm cận thực</strong> (dạng elipxoit).</p><p><strong>Với $(S_2)$:</strong> phương trình là $c_1^2 - 2c_2^2 + c_3^2 + 2c_1c_2 = 0 \\iff (c_1 + c_2)^2 + c_3^2 - 3c_2^2 = 0$. Chọn bất kì $c_2 \\neq 0$ và góc $\\theta$ sao cho $c_1 + c_2 = \\sqrt{3}\\,c_2\\cos\\theta$, $c_3 = \\sqrt{3}\\,c_2\\sin\\theta$, ta thu được vô số nghiệm thực khác $(0, 0, 0)$ (ví dụ $\\vec{c} = (0, 1, \\sqrt{2})$ thỏa $0 - 2 + 2 + 0 = 0$ ✓). Vậy $(S_2)$ có <strong>vô số phương tiệm cận thực</strong> lập thành mặt nón bậc hai thực đỉnh $O$.</p>'
    },
    {
      id: 'azex-1-6',
      setId: 'luyen-them-ch1',
      code: 'LT Ch.I · Bài 6',
      chapter: 1,
      lessonId: '1.8',
      format: 'calc',
      level: 'basic',
      title: 'Đưa $(G)$ trong $\\mathbf{A}^2$ về chuẩn tắc afin &amp; nhận dạng parabol',
      source: 'Luyện thêm · Form BT2 & Đề MH',
      origImages: [],
      statement: '<p>Trong $\\mathbb{A}^2$, đưa đường bậc hai $(G): x^2 - 6xy + 9y^2 + 4x - 10y + 5 = 0$ về dạng chuẩn tắc afin, xác định dạng (I, II hay III), tham số $(r, k)$ và tên gọi.</p>',
      quickCheck: null,
      thinking: 'Nhận diện $(x - 3y)^2$ ở phần bậc hai — không thể gom phần tuyến tính vào $x - 3y$ nên chắc chắn là **parabol** (dạng III)!',
      approach: 'Viết $(x - 3y + 2)^2 + 2y + 1 = 0$ rồi đặt $X_1 = x - 3y + 2$, $X_2 = -y - \\frac{1}{2}$.',
      steps: [
        'Gom $(x - 3y)^2 + 4(x - 3y) + 2y + 5 = 0$.',
        'Hoàn thành bình phương $(x - 3y + 2)^2 + 2y + 1 = 0$.',
        'Đổi mục tiêu afin về $X_1^2 - 2X_2 = 0$ (dạng III, $r=1, k=1$, parabol).'
      ],
      pitfalls: ['Kiểm tra hệ số $y$: $-12y + 2y = -10y$ — nhớ cộng bù $+2y$ khi rút $4(x - 3y)$!'],
      hints: ['$4x - 10y = 4(x - 3y) + 2y$.'],
      solution: '<p>Biến đổi:</p>$$x^2 - 6xy + 9y^2 + 4x - 10y + 5 = (x - 3y)^2 + 4(x - 3y) + 2y + 5 = (x - 3y + 2)^2 + 2y + 1 = 0.$$<p>Đặt phép đổi mục tiêu afin $\\begin{cases} X_1 = x - 3y + 2 \\\\ X_2 = -y - \\frac{1}{2} \\end{cases}$ (định thức $\\det = -1 \\neq 0$), ta thu được:</p>$$X_1^2 - 2X_2 = 0.$$<p>Đường $(G)$ thuộc <strong>dạng chuẩn tắc III</strong> ($r = 1, k = 1$), là một <strong>đường parabol</strong>.</p>'
    },

    /* ================= LUYỆN THÊM CHƯƠNG II (6 BÀI) ================= */
    {
      id: 'azex-2-1',
      setId: 'luyen-them-ch2',
      code: 'LT Ch.II · Bài 1',
      chapter: 2,
      lessonId: '2.4',
      format: 'calc',
      level: 'advanced',
      title: 'Hình chiếu vuông góc của điểm $M$ lên $3$-phẳng $\\alpha$ trong $\\mathbf{E}^5$',
      source: 'Luyện thêm · Form Đề MH Bài 1',
      origImages: [],
      statement: '<p>Trong không gian Euclid $\\mathbb{E}^5$, tìm hình chiếu vuông góc $H$ của $M(1, 3, 1, 3, -1)$ lên $3$-phẳng $\\alpha$:</p>$$\\begin{cases} x_1 + 2x_2 + x_4 - x_5 = 2 \\\\ x_1 - x_2 + 2x_3 + x_5 = 8. \\end{cases}$$',
      quickCheck: {
        placeholder: 'VD: (1,0,3,2,1)',
        accept: ['(1,0,3,2,1)', '1,0,3,2,1'],
        displayAnswer: '$H(1, 0, 3, 2, 1)$'
      },
      thinking: 'Áp dụng trực tiếp phương pháp bù vuông góc $\\vec{\\alpha}^\\perp = \\langle \\vec{n}_1, \\vec{n}_2 \\rangle$ trong $\\mathbb{E}^5$.',
      approach: 'Viết $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$, tính 3 tích vô hướng $\\vec{n}_1^2 = 7, \\vec{n}_2^2 = 7, \\vec{n}_1\\cdot\\vec{n}_2 = -2$ và giải hệ $2\\times 2$.',
      steps: [
        'Lấy $\\vec{n}_1 = (1, 2, 0, 1, -1)$ và $\\vec{n}_2 = (1, -1, 2, 0, 1)$.',
        'Tính $\\vec{n}_1\\cdot M = 11, \\vec{n}_2\\cdot M = -1$ và giải hệ $7t_1 - 2t_2 = -9$, $-2t_1 + 7t_2 = 9$.',
        'Tìm $t_1 = -1, t_2 = 1 \\implies H(1, 0, 3, 2, 1)$ và $d = 3\\sqrt{2}$.'
      ],
      pitfalls: ['Kiểm tra lại bằng cách thay $H$ vào cả 2 phương trình gốc của $\\alpha$.'],
      hints: ['Cộng hai phương trình theo $(t_1, t_2)$ thấy ngay $t_1 + t_2 = 0$!'],
      solution: '<p>Ta có $\\vec{n}_1 = (1, 2, 0, 1, -1)$, $\\vec{n}_2 = (1, -1, 2, 0, 1)$, $\\vec{n}_1^2 = 7$, $\\vec{n}_2^2 = 7$, $\\vec{n}_1\\cdot\\vec{n}_2 = -2$.</p><p>Tính $\\vec{n}_1\\cdot M = 1 + 6 + 0 + 3 + 1 = 11$ và $\\vec{n}_2\\cdot M = 1 - 3 + 2 + 0 - 1 = -1$. Đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ và thế vào hệ:</p>$$\\begin{cases} 7t_1 - 2t_2 = 2 - 11 = -9 \\\\ -2t_1 + 7t_2 = 8 - (-1) = 9. \\end{cases}$$<p>Cộng hai PT được $5(t_1 + t_2) = 0 \\implies t_2 = -t_1$, thế vào PT đầu: $9t_1 = -9 \\implies t_1 = -1, t_2 = 1$.</p><p>Vậy hình chiếu vuông góc là $H = M - \\vec{n}_1 + \\vec{n}_2 = (1, 0, 3, 2, 1)$ (khoảng cách $d(M, \\alpha) = \\sqrt{0+9+4+1+4} = 3\\sqrt{2}$). Kiểm tra: $1+0+2-1 = 2$ ✓; $1-0+6+1 = 8$ ✓.</p>'
    },
    {
      id: 'azex-2-2',
      setId: 'luyen-them-ch2',
      code: 'LT Ch.II · Bài 2',
      chapter: 2,
      lessonId: '2.4',
      format: 'calc',
      level: 'intermediate',
      title: 'Khoảng cách từ điểm $M$ đến $2$-phẳng $(P)$ trong $\\mathbf{E}^4$',
      source: 'Luyện thêm · Form Đề 2026 Bài 2',
      origImages: [],
      statement: '<p>Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, tính khoảng cách từ $M(2, 3, 1, 3)$ đến $2$-phẳng $(P)$:</p>$$\\begin{cases} x_1 + 2x_2 + x_3 - x_4 = 1 \\\\ x_1 - x_3 + 2x_4 = 3. \\end{cases}$$',
      quickCheck: {
        placeholder: 'VD: 3',
        accept: ['3', 'd=3'],
        displayAnswer: '$d(M, P) = 3$'
      },
      thinking: 'Dùng phương pháp bù vuông góc y hệt Đề chính thức 2026 Bài 2.',
      approach: 'Tìm hình chiếu $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ rồi tính $|\\overrightarrow{MH}|$.',
      steps: [
        'Lấy $\\vec{n}_1 = (1, 2, 1, -1)$ ($|\\vec{n}_1|^2 = 7$), $\\vec{n}_2 = (1, 0, -1, 2)$ ($|\\vec{n}_2|^2 = 6$), $\\vec{n}_1\\cdot\\vec{n}_2 = -2$.',
        'Giải hệ tìm $t_1 = -1, t_2 = -1 \\implies H(0, 1, 1, 2)$.',
        'Tính $d(M, P) = \\sqrt{4+4+0+1} = 3$.'
      ],
      pitfalls: ['Đừng quên căn bậc hai khi kết luận $d(M, P) = \\sqrt{9} = 3$.'],
      hints: ['$\\overrightarrow{MH} = (-2, -2, 0, -1)$ có độ dài đúng bằng $3$!'],
      solution: '<p>Với $\\vec{n}_1 = (1, 2, 1, -1)$ và $\\vec{n}_2 = (1, 0, -1, 2)$: $\\vec{n}_1^2 = 7, \\vec{n}_2^2 = 6, \\vec{n}_1\\cdot\\vec{n}_2 = -2$, $\\vec{n}_1\\cdot M = 6, \\vec{n}_2\\cdot M = 7$. Hệ tìm $(t_1, t_2)$:</p>$$\\begin{cases} 7t_1 - 2t_2 = 1 - 6 = -5 \\\\ -2t_1 + 6t_2 = 3 - 7 = -4 \\end{cases} \\iff \\begin{cases} t_1 = -1 \\\\ t_2 = -1. \\end{cases}$$<p>Hình chiếu $H = M - \\vec{n}_1 - \\vec{n}_2 = (0, 1, 1, 2)$. Khoảng cách: $d(M, P) = \\sqrt{(-2)^2 + (-2)^2 + 0^2 + (-1)^2} = \\sqrt{9} = 3$.</p>'
    },
    {
      id: 'azex-2-3',
      setId: 'luyen-them-ch2',
      code: 'LT Ch.II · Bài 3',
      chapter: 2,
      lessonId: '2.6',
      format: 'calc',
      level: 'basic',
      title: 'Chứng minh &amp; phân tích phép đối xứng trượt trong $\\mathbf{E}^2$',
      source: 'Luyện thêm · Form BT3 Azota',
      origImages: [],
      statement: '<p>Trong $\\mathbb{E}^2$ trực chuẩn, cho $f: \\begin{cases} x\'_1 = x_2 + 2 \\\\ x\'_2 = x_1 + 2. \\end{cases}$ Chứng minh $f$ là phép dời hình loại $2$, xét điểm kép và phân tích $f = T_{\\vec{v}} \\circ S_\\Delta$.</p>',
      quickCheck: null,
      thinking: 'Ma trận $B = \\begin{pmatrix} 0 &amp; 1 \\\\ 1 &amp; 0 \\end{pmatrix}$ là phản xạ qua đường phân giác $x_1 = x_2$!',
      approach: 'Tìm phương trục $\\Delta$ là không gian riêng $\\lambda = +1$ của $B$ (VTCP $(1, 1)$), tách $[b] = \\vec{v} + \\vec{w}$ với $\\vec{v} \\parallel \\Delta$ và $\\vec{w} \\perp \\Delta$. Ở đây $(2, 2)$ đã song song sẵn $\\Delta$!',
      steps: [
        'Kiểm tra $B^TB = I_2, \\det B = -1$.',
        'Giải $f(M)=M \\implies$ vô nghiệm ($0 = 4$).',
        'Tách trục $\\Delta: x_1 - x_2 = 0$ và vectơ trượt $\\vec{v} = (2, 2) \\parallel \\Delta$.'
      ],
      pitfalls: ['Khi $[b]$ không song song $\\Delta$, phải chiếu $[b]$ lên $\\Delta$ để tìm $\\vec{v}$ — ở bài này $(2,2)$ nằm sẵn trên $x_1 = x_2$ nên trục $\\Delta$ đi qua gốc $O$.'],
      hints: ['$S_\\Delta(x_1, x_2) = (x_2, x_1)$ với $\\Delta: x_1 = x_2$.'],
      solution: '<p>Ta có $B = \\begin{pmatrix} 0 &amp; 1 \\\\ 1 &amp; 0 \\end{pmatrix}$, $B^TB = I_2$, $\\det B = -1$, nên $f$ là <strong>phép dời hình loại $2$</strong>.</p><p>Giải $f(M) = M$: $\\begin{cases} x_2 + 2 = x_1 \\\\ x_1 + 2 = x_2 \\end{cases} \\implies 0 = 4$ (vô nghiệm), nên $f$ không có điểm kép.</p><p>Chọn trục $\\Delta: x_1 - x_2 = 0$ và $\\vec{v} = (2, 2) \\parallel \\Delta$. Ta có $S_\\Delta(x_1, x_2) = (x_2, x_1)$ và $(T_{\\vec{v}}\\circ S_\\Delta)(x_1, x_2) = (x_2 + 2, x_1 + 2) = f(x_1, x_2)$.</p>'
    },
    {
      id: 'azex-2-4',
      setId: 'luyen-them-ch2',
      code: 'LT Ch.II · Bài 4',
      chapter: 2,
      lessonId: '2.8',
      format: 'calc',
      level: 'basic',
      title: 'Xác định phép biến đổi tuyến tính $\\varphi$ trên $V_E^3$ &amp; nhận dạng đồng dạng',
      source: 'Luyện thêm · Form BT3 Azota',
      origImages: [],
      statement: '<p>Trong $V_E^3$ (cơ sở trực chuẩn), xác định phép biến đổi tuyến tính $\\varphi$ thỏa mãn:</p>$$\\varphi(1,0,1) = (0,3,3), \\qquad \\varphi(0,1,1) = (-3,0,3), \\qquad \\varphi(1,1,0) = (-3,3,0).$$<p>Hỏi $\\varphi$ có phải phép đồng dạng tuyến tính không? Nếu có, tìm tỉ số $k$ và loại ($1$ hay $2$).</p>',
      quickCheck: null,
      thinking: 'Xếp 3 cặp vectơ theo cột để tìm $M = A\'A^{-1}$ và kiểm tra $M^TM = k^2 I_3$.',
      approach: 'Nhận xét ngay mẫu biến đổi $(x_1, x_2, x_3) \\mapsto (-3x_2, 3x_1, 3x_3)$ rồi kiểm chứng bằng $\\det A = -2 \\neq 0$!',
      steps: [
        'Kiểm tra $\\det A = -2 \\neq 0$ (là cơ sở nên $\\varphi$ duy nhất).',
        'Tìm ma trận $M = \\begin{pmatrix} 0 &amp; -3 &amp; 0 \\\\ 3 &amp; 0 &amp; 0 \\\\ 0 &amp; 0 &amp; 3 \\end{pmatrix}$.',
        'Kiểm tra $M^TM = 9I_3$, $\\det M = +27 > 0 \\implies$ đồng dạng loại $1$, tỉ số $k = 3$.'
      ],
      pitfalls: ['Đừng nhầm $k = 9$! Vì $M^TM = k^2 I_3 = 9I_3$ nên tỉ số đồng dạng là $k = \\sqrt{9} = 3$.'],
      hints: ['$(1, 0, 1) \\mapsto (-3\\cdot 0, 3\\cdot 1, 3\\cdot 1) = (0, 3, 3)$.'],
      solution: '<p>Đặt $A = \\begin{pmatrix} 1 &amp; 0 &amp; 1 \\\\ 0 &amp; 1 &amp; 1 \\\\ 1 &amp; 1 &amp; 0 \\end{pmatrix}$ ($\\det A = -2 \\neq 0$) nên $\\varphi$ tồn tại duy nhất. Xếp $A\' = \\begin{pmatrix} 0 &amp; -3 &amp; -3 \\\\ 3 &amp; 0 &amp; 3 \\\\ 3 &amp; 3 &amp; 0 \\end{pmatrix}$, ta kiểm chứng trực tiếp:</p>$$M = \\begin{pmatrix} 0 &amp; -3 &amp; 0 \\\\ 3 &amp; 0 &amp; 0 \\\\ 0 &amp; 0 &amp; 3 \\end{pmatrix} \\implies MA = A\'.$$<p>Do đó $\\varphi(x_1, x_2, x_3) = (-3x_2,\\; 3x_1,\\; 3x_3)$. Vì $M^TM = 9I_3$ và $\\det M = 27 &gt; 0$, $\\varphi$ là <strong>phép đồng dạng tuyến tính loại $1$</strong> tỉ số $k = 3$ (quay $90^\\circ$ quanh trục $Ox_3$ rồi vị tự tỉ số $3$).</p>'
    },
    {
      id: 'azex-2-5',
      setId: 'luyen-them-ch2',
      code: 'LT Ch.II · Bài 5',
      chapter: 2,
      lessonId: '2.9',
      format: 'calc',
      level: 'intermediate',
      title: 'Chéo hóa trực giao đưa đường bậc hai trong $\\mathbf{E}^2$ về chính tắc',
      source: 'Luyện thêm · Form Đề MH Bài 3',
      origImages: [],
      statement: '<p>Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, đưa đường bậc hai $(E): 5x_1^2 + 4x_1x_2 + 2x_2^2 - 6 = 0$ về dạng chính tắc Ơclit và chỉ rõ mục tiêu trực chuẩn mới.</p>',
      quickCheck: null,
      thinking: 'Tìm trị riêng và vectơ riêng đơn vị trực chuẩn của $A = \\begin{pmatrix} 5 &amp; 2 \\\\ 2 &amp; 2 \\end{pmatrix}$.',
      approach: '$\\operatorname{tr}(A) = 7, \\det(A) = 6 \\implies \\lambda_1 = 6, \\lambda_2 = 1$. Xoay theo góc $\\cos\\varphi = \\frac{2}{\\sqrt{5}}, \\sin\\varphi = \\frac{1}{\\sqrt{5}}$.',
      steps: [
        'Lập $A = \\begin{pmatrix} 5 &amp; 2 \\\\ 2 &amp; 2 \\end{pmatrix}$ và giải $\\lambda^2 - 7\\lambda + 6 = 0$.',
        'Tìm $\\vec{u}_1 = \\frac{1}{\\sqrt{5}}(2, 1)$ và $\\vec{u}_2 = \\frac{1}{\\sqrt{5}}(-1, 2)$ ($\\det Q = +1$).',
        'Viết phương trình chính tắc $y_1^2 + \\frac{y_2^2}{6} = 1$ (elip).'
      ],
      pitfalls: ['Nhớ kiểm tra $\\det Q = +1$ để bảo đảm đó là phép quay thực thụ giữ hướng!'],
      hints: ['$6y_1^2 + y_2^2 = 6$.'],
      solution: '<p>Ma trận $A = \\begin{pmatrix} 5 &amp; 2 \\\\ 2 &amp; 2 \\end{pmatrix}$ có phương trình đặc trưng $\\lambda^2 - 7\\lambda + 6 = 0 \\iff \\lambda_1 = 6, \\lambda_2 = 1$.</p><p>Cơ sở trực chuẩn gồm các vectơ riêng: $\\vec{u}_1 = \\frac{1}{\\sqrt{5}}(2, 1)$ và $\\vec{u}_2 = \\frac{1}{\\sqrt{5}}(-1, 2)$ ($\\det Q = \\frac{4+1}{5} = +1$).</p><p>Trong mục tiêu trực chuẩn mới $\\{O; \\vec{u}_1, \\vec{u}_2\\}$, phương trình chính tắc của $(E)$ là:</p>$$6y_1^2 + y_2^2 - 6 = 0 \\iff y_1^2 + \\frac{y_2^2}{6} = 1.$$<p>Vậy $(E)$ là một <strong>elip</strong> có bán trục lớn $\\sqrt{6}$ (nằm trên trục $Oy_2$) và bán trục nhỏ $1$ (nằm trên trục $Oy_1$).</p>'
    },
    {
      id: 'azex-2-6',
      setId: 'luyen-them-ch2',
      code: 'LT Ch.II · Bài 6',
      chapter: 2,
      lessonId: '2.9',
      format: 'calc',
      level: 'advanced',
      title: 'Chéo hóa trực giao mặt bậc hai $2x_1x_2 + 2x_1x_3 + 2x_2x_3 - 2 = 0$ trong $\\mathbf{E}^3$',
      source: 'Luyện thêm · Form Đề MH Bài 3',
      origImages: [],
      statement: '<p>Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn, đưa mặt bậc hai $(H): 2x_1x_2 + 2x_1x_3 + 2x_2x_3 - 2 = 0$ về phương trình chính tắc, tìm mục tiêu trực chuẩn mới và gọi tên.</p>',
      quickCheck: null,
      thinking: 'Ma trận $A = \\begin{pmatrix} 0 &amp; 1 &amp; 1 \\\\ 1 &amp; 0 &amp; 1 \\\\ 1 &amp; 1 &amp; 0 \\end{pmatrix} = J - I_3$ có trị riêng siêu đẹp $2, -1, -1$.',
      approach: 'Chọn cùng cơ sở trực chuẩn kinh điển $\\vec{u}_1 = \\frac{1}{\\sqrt{3}}(1,1,1), \\vec{u}_2 = \\frac{1}{\\sqrt{2}}(1,-1,0), \\vec{u}_3 = \\frac{1}{\\sqrt{6}}(1,1,-2)$.',
      steps: [
        'Tìm trị riêng $\\lambda_1 = 2$ (bội 1), $\\lambda_2 = \\lambda_3 = -1$ (bội 2).',
        'Xây dựng cơ sở trực chuẩn $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ và viết PT chính tắc.',
        'Kết luận: mặt hypeboloit hai tầng tròn xoay!'
      ],
      pitfalls: ['Đừng nhầm với hypeboloit một tầng: ở đây có **2 dấu âm, 1 dấu dương** ở vế trái khi vế phải bằng $+1$!'],
      hints: ['$2y_1^2 - y_2^2 - y_3^2 = 2$.'],
      solution: '<p>Ma trận $A = \\begin{pmatrix} 0 &amp; 1 &amp; 1 \\\\ 1 &amp; 0 &amp; 1 \\\\ 1 &amp; 1 &amp; 0 \\end{pmatrix}$ có trị riêng $\\lambda_1 = 2$ (bội 1) và $\\lambda_2 = \\lambda_3 = -1$ (bội 2).</p><p>Cơ sở trực chuẩn vectơ riêng:</p>$$\\vec{u}_1 = \\frac{1}{\\sqrt{3}}(1, 1, 1), \\qquad \\vec{u}_2 = \\frac{1}{\\sqrt{2}}(1, -1, 0), \\qquad \\vec{u}_3 = \\frac{1}{\\sqrt{6}}(1, 1, -2).$$<p>Trong mục tiêu trực chuẩn mới $\\{O; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$, phương trình chính tắc là:</p>$$2y_1^2 - y_2^2 - y_3^2 - 2 = 0 \\iff y_1^2 - \\frac{y_2^2}{2} - \\frac{y_3^2}{2} = 1.$$<p>Vậy $(H)$ là <strong>mặt hypeboloit hai tầng tròn xoay</strong> (trục quay qua $O$, VTCP $(1, 1, 1)$).</p>'
    }
  ];

  window.AfinApp.AZOTA_SETS = window.AfinApp.AZOTA_SETS.concat(bonusSets);
  window.AfinApp.AZOTA_PROBLEMS = window.AfinApp.AZOTA_PROBLEMS.concat(bonusProblems);
})();
