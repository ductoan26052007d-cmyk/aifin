/* =========================================================
   Kho Đề Nhóm 1: Cấu trúc Đề chính thức / Minh họa 2025–2026
   (ĐHSP TP.HCM · 90 phút · 5 bài tự luận × 2.0 điểm = 10.0 điểm)
   - Gắn nhãn examTrack = '2025' cho 3 đề sẵn có (exam-2026, mock-1, mock-2)
   - Khôi phục 3 đề #3, #4, #5 từ EXTRA_2025_EXAMS (không trùng Bài tập)
   - Bổ sung mới 2 đề #6 & #7 (tổng cộng 8 đề tự luận cấu trúc 2025!)
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  window.AfinApp.EXAMS = window.AfinApp.EXAMS || [];

  // 1. Tag existing 2025/2026 exams
  window.AfinApp.EXAMS.forEach(function (ex) {
    if (ex.id === 'exam-2026' || ex.id === 'exam-mock-1' || ex.id === 'exam-mock-2') {
      ex.examTrack = '2025';
    }
  });

  // 2. Restore the 3 verified 2025-structure exams (re-ID cleanly)
  var restored = (window.AfinApp.EXTRA_2025_EXAMS || []).map(function (ex, idx) {
    var num = idx + 3;
    return Object.assign({}, ex, {
      id: 'exam-2025-' + num,
      examTrack: '2025',
      badge: 'Cấu trúc 2025 #' + num,
      title: 'Đề cấu trúc 2025 #' + num + ' — ' + String(ex.title || '').replace(/^Đề minh họa #\d+\s*[—-]\s*/, '')
    });
  });

  // 3. Add 2 brand-new math-verified 2025-structure exams (#6 & #7)
  var brandNew2025 = [
    {
      id: 'exam-2025-6',
      examTrack: '2025',
      badge: 'Cấu trúc 2025 #6',
      title: 'Đề cấu trúc 2025 #6 — Đẳng cự Eⁿ, Phẳng A⁴, Đổi mục tiêu & Ménélaüs',
      durationMinutes: 90,
      source: 'Biên soạn bám sát cấu trúc Đề chính thức 2025–2026 (5 bài × 2đ)',
      description: 'Đủ mảng trọng tâm 2025: chứng minh ánh xạ đẳng cự bảo toàn trọng tâm trong $\\mathbb{E}^n$, hình chiếu & khoảng cách $\\mathbb{E}^4$, giao hai $2$-phẳng trong $\\mathbb{A}^4$, đổi mục tiêu afin & tính lồi trong $\\mathbb{A}^3$, định lý Ménélaüs trong $\\mathbb{A}^2$.',
      problems: [
        {
          number: 1,
          points: 2,
          chapter: 2,
          lessonId: '2.6',
          topic: '§2.6 Ánh xạ đẳng cự & Bảo toàn trọng tâm trong $\\mathbb{E}^n$',
          statement: '<p>Cho ánh xạ $f: \\mathbb{E}^n \\to \\mathbb{E}^n$ bảo toàn khoảng cách ($d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in \\mathbb{E}^n$). Chứng minh rằng:</p><p><strong>a)</strong> $f$ là một phép biến đổi afin (đặc biệt là phép dời hình).</p><p><strong>b)</strong> Với mọi hệ điểm $\\{A_0, A_1, \\dots, A_k\\}$ có trọng tâm $G$, điểm $f(G)$ là trọng tâm của hệ $\\{f(A_0), \\dots, f(A_k)\\}$.</p>',
          hints: [
            'Chọn gốc $O \\in \\mathbb{E}^n$, xét ánh xạ $\\vec{f}(\\overrightarrow{OM}) = \\overrightarrow{f(O)f(M)}$ và dùng đẳng thức phân cực để chứng minh $\\vec{f}$ bảo toàn tích vô hướng, từ đó chứng minh $\\vec{f}$ tuyến tính.',
            'Từ tính afin suy ra $\\sum \\overrightarrow{f(G)f(A_i)} = \\vec{f}(\\sum \\overrightarrow{GA_i}) = \\vec{0}$.'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh $\\vec{f}$ bảo toàn tích vô hướng qua đẳng thức phân cực', pts: 0.6 },
            { step: 'Câu a): Chứng minh $\\vec{f}$ tuyến tính (xét $|\\vec{f}(\\alpha u + \\beta v) - \\alpha \\vec{f}(u) - \\beta \\vec{f}(v)|^2 = 0$) và song ánh', pts: 0.7 },
            { step: 'Câu b): Chứng minh $f(G)$ là trọng tâm hệ ảnh', pts: 0.7 }
          ],
          solution: '<p><strong>a)</strong> Cố định $O \\in \\mathbb{E}^n$, đặt $O\' = f(O)$ và định nghĩa $\\vec{f}: V \\to V$ bởi $\\vec{f}(\\overrightarrow{OM}) = \\overrightarrow{O\'f(M)}$. Với mọi $M, N$, $|\\vec{f}(\\overrightarrow{OM}) - \\vec{f}(\\overrightarrow{ON})| = d(f(M), f(N)) = d(M, N) = |\\overrightarrow{OM} - \\overrightarrow{ON}|$. Đặc biệt $|\\vec{f}(\\vec{u})| = |\\vec{u}|$, suy ra theo đẳng thức phân cực:</p>$$\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = \\frac{1}{2}\\bigl(|\\vec{u}|^2 + |\\vec{v}|^2 - |\\vec{u}-\\vec{v}|^2\\bigr) = \\vec{u}\\cdot\\vec{v}.$$<p>Đặt $\\vec{w} = \\vec{f}(\\alpha\\vec{u} + \\beta\\vec{v}) - \\alpha\\vec{f}(\\vec{u}) - \\beta\\vec{f}(\\vec{v})$, khai triển $\\vec{w}\\cdot\\vec{w}$ và thay mọi tích vô hướng $\\vec{f}(\\vec{x})\\cdot\\vec{f}(\\vec{y}) = \\vec{x}\\cdot\\vec{y}$ ta được $|\\vec{w}|^2 = 0 \\implies \\vec{w} = \\vec{0}$. Vậy $\\vec{f}$ tuyến tính trực giao (đơn ánh giữa hai không gian cùng chiều hữu hạn nên song ánh), kéo theo $f$ là phép biến đổi afin (phép dời hình).</p><p><strong>b)</strong> Do $G$ là trọng tâm nên $\\sum_{i=0}^k \\overrightarrow{GA_i} = \\vec{0}$. Vì $f$ afin nên $\\sum_{i=0}^k \\overrightarrow{f(G)f(A_i)} = \\vec{f}\\!\\left(\\sum_{i=0}^k \\overrightarrow{GA_i}\\right) = \\vec{f}(\\vec{0}) = \\vec{0}$, tức $f(G)$ là trọng tâm hệ ảnh.</p>'
        },
        {
          number: 2,
          points: 2,
          chapter: 2,
          lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc & Khoảng cách trong $\\mathbb{E}^4$',
          statement: '<p>Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, tìm tọa độ hình chiếu vuông góc $H$ của $M(0, 1, 0, 3)$ lên $2$-phẳng $\\alpha$ và tính $d(M, \\alpha)$:</p>$$\\begin{cases} x_1 + x_2 + x_3 = 2, \\\\ x_2 + x_3 + x_4 = 3. \\end{cases}$$',
          quickCheck: {
            placeholder: 'VD: (1,1,0,2)',
            accept: ['(1,1,0,2)', '1,1,0,2'],
            displayAnswer: '$H(1, 1, 0, 2)$'
          },
          hints: [
            'Lấy $\\vec{n}_1 = (1, 1, 1, 0)$, $\\vec{n}_2 = (0, 1, 1, 1)$, tính $\\vec{n}_1^2 = 3, \\vec{n}_2^2 = 3, \\vec{n}_1\\cdot\\vec{n}_2 = 2$.',
            'Giải hệ $3t_1 + 2t_2 = 1$, $2t_1 + 3t_2 = -1$ được $t_1 = 1, t_2 = -1$.'
          ],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$ sinh $\\vec{\\alpha}^\\perp$ và đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$', pts: 0.5 },
            { step: 'Lập và giải đúng $t_1 = 1, t_2 = -1$', pts: 0.8 },
            { step: 'Tìm $H(1, 1, 0, 2)$ và $d(M, \\alpha) = \\sqrt{2}$', pts: 0.7 }
          ],
          solution: '<p>Ta có $\\vec{n}_1 = (1,1,1,0)$, $\\vec{n}_2 = (0,1,1,1)$, $\\vec{n}_1^2 = \\vec{n}_2^2 = 3$, $\\vec{n}_1\\cdot\\vec{n}_2 = 2$, $\\vec{n}_1\\cdot M = 1$, $\\vec{n}_2\\cdot M = 4$. Thế $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ vào hệ:</p>$$\\begin{cases} 3t_1 + 2t_2 = 2 - 1 = 1 \\\\ 2t_1 + 3t_2 = 3 - 4 = -1 \\end{cases} \\iff \\begin{cases} t_1 = 1 \\\\ t_2 = -1. \\end{cases}$$<p>Vậy $H = M + \\vec{n}_1 - \\vec{n}_2 = (1, 1, 0, 2)$ (kiểm tra: $1+1+0=2$ ✓; $1+0+2=3$ ✓) và $d(M, \\alpha) = |\\overrightarrow{MH}| = \\sqrt{1^2 + 0 + 0 + (-1)^2} = \\sqrt{2}$.</p>'
        },
        {
          number: 3,
          points: 2,
          chapter: 1,
          lessonId: '1.3',
          topic: '§1.3 Phương trình tham số $2$-phẳng & Vị trí tương đối trong $\\mathbb{A}^4$',
          statement: '<p>Trong $\\mathbb{A}^4$, xét hai $2$-phẳng:</p><ul><li>$P$ đi qua $A(1, 0, 0, 2)$ có phương $\\vec{P} = \\langle (1, 0, 1, 1),\\; (0, 1, -1, 0) \\rangle$;</li><li>$Q: \\begin{cases} x_1 + x_2 + x_3 = 5 \\\\ x_2 - x_3 + x_4 = 4. \\end{cases}$</li></ul><p><strong>a)</strong> Viết phương trình tham số của $P$ và xác định $P \\cap Q$.</p><p><strong>b)</strong> Tính $\\dim(P + Q)$.</p>',
          hints: [
            'Tham số của $P$: $(1+s, r, s-r, 2+s)$.',
            'Thế vào $Q$ được $2s + 1 = 5$ và $2r + 2 = 4$.'
          ],
          rubric: [
            { step: 'Câu a): Viết đúng tham số $P$ và giải $s = 2, r = 1$ được giao điểm duy nhất $I(3, 1, 1, 4)$', pts: 1.4 },
            { step: 'Câu b): Áp dụng $\\dim(P + Q) = \\dim P + \\dim Q - \\dim(P \\cap Q) = 4$', pts: 0.6 }
          ],
          solution: '<p><strong>a)</strong> Tham số của $P$: $(x_1, x_2, x_3, x_4) = (1+s,\\; r,\\; s-r,\\; 2+s)$ ($s, r \\in \\mathbb{R}$). Thế vào $Q$:</p>$$\\begin{cases} (1+s) + r + (s-r) = 5 \\\\ r - (s-r) + (2+s) = 4 \\end{cases} \\iff \\begin{cases} 2s = 4 \\\\ 2r = 2 \\end{cases} \\iff s = 2, r = 1.$$<p>Vậy $P$ và $Q$ cắt nhau tại điểm duy nhất $I(3, 1, 1, 4)$.</p><p><strong>b)</strong> Vì $P \\cap Q = \\{I\\}$ ($\\dim = 0$), nên $\\dim(P + Q) = 2 + 2 - 0 = 4$ (tức $P + Q = \\mathbb{A}^4$).</p>'
        },
        {
          number: 4,
          points: 2,
          chapter: 1,
          lessonId: '1.5',
          topic: '§1.2 & §1.5 Đổi mục tiêu afin & Chứng minh tính lồi của $m$-đơn hình',
          statement: '<p><strong>a)</strong> Trong $\\mathbb{A}^3$, chứng minh rằng mọi tập con lồi $C$ luôn có ảnh $f(C)$ là tập lồi qua một ánh xạ afin $f: \\mathbb{A}^3 \\to \\mathbb{A}^3$.</p><p><strong>b)</strong> Từ đó chứng minh rằng $m$-đơn hình $\\Delta_m = [A_0, A_1, \\dots, A_m]$ là một tập lồi (định nghĩa theo tọa độ tâm tỉ cự $\\lambda_i \\ge 0, \\sum \\lambda_i = 1$).</p>',
          hints: [
            'Câu a): Lấy $M\' = f(M), N\' = f(N)$, dùng $f((1-t)M + tN) = (1-t)f(M) + tf(N)$.',
            'Câu b): Với $M = \\sum \\lambda_i A_i, N = \\sum \\mu_i A_i$, xét $(1-t)\\lambda_i + t\\mu_i$.'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh $f$ bảo toàn tổ hợp afin/tâm tỉ cự với $t \\in [0, 1]$', pts: 1.0 },
            { step: 'Câu b): Kiểm tra $(1-t)\\lambda_i + t\\mu_i \\ge 0$ và tổng bằng $1$', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Lấy hai điểm bất kỳ $M\' = f(M), N\' = f(N) \\in f(C)$ và $t \\in [0, 1]$. Xét điểm $K$ chia đoạn $MN$ theo tỉ lệ $\\overrightarrow{MK} = t\\overrightarrow{MN}$. Vì $C$ lồi nên $K \\in C$. Do $f$ là ánh xạ afin nên $\\overrightarrow{M\'f(K)} = \\vec{f}(t\\overrightarrow{MN}) = t\\overrightarrow{M\'N\'}$, tức mọi điểm thuộc đoạn $[M\', N\']$ đều là ảnh của $K \\in C$, nên $[M\', N\'] \\subseteq f(C)$. Vậy $f(C)$ lồi.</p><p><strong>b)</strong> Lấy $M = \\sum_{i=0}^m \\lambda_i A_i$, $N = \\sum_{i=0}^m \\mu_i A_i \\in \\Delta_m$ ($\\lambda_i, \\mu_i \\ge 0$, $\\sum \\lambda_i = \\sum \\mu_i = 1$) và $t \\in [0, 1]$. Điểm $K = (1-t)M + tN$ có các hệ số $\\gamma_i = (1-t)\\lambda_i + t\\mu_i \\ge 0$ và $\\sum_{i=0}^m \\gamma_i = (1-t)\\cdot 1 + t\\cdot 1 = 1$, nên $K \\in \\Delta_m$. Vậy $\\Delta_m$ lồi.</p>'
        },
        {
          number: 5,
          points: 2,
          chapter: 1,
          lessonId: '1.5',
          topic: '§1.5 Định lý Ménélaüs trong mặt phẳng afin $\\mathbb{A}^2$',
          statement: '<p>Trong mặt phẳng afin $\\mathbb{A}^2$, cho tam giác $ABC$ và một đường thẳng $d$ không đi qua đỉnh nào, cắt các đường thẳng $BC, CA, AB$ lần lượt tại $M, N, P$ (với $M, N, P$ khác các đỉnh). Dùng mục tiêu afin $\\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$, hãy chứng minh định lý Ménélaüs:</p>$$(MBC)\\cdot(NCA)\\cdot(PAB) = 1.$$',
          hints: [
            'Đặt $P(p, 0)$, $N(0, n)$ với $p, n \\neq 0, 1$; viết phương trình đường thẳng $PN: \\frac{x}{p} + \\frac{y}{n} = 1$.',
            'Tìm giao điểm $M$ của $PN$ với $BC: x + y = 1$, tính $(MBC), (NCA), (PAB)$ rồi nhân lại.'
          ],
          rubric: [
            { step: 'Thiết lập mục tiêu $\\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$ và viết đúng phương trình $PN, BC$', pts: 0.6 },
            { step: 'Tính đúng tỉ số đơn $(PAB) = \\frac{p}{p-1}$, $(NCA) = \\frac{1-n}{-n}$ và tọa độ $M$', pts: 0.8 },
            { step: 'Nhân đúng $(MBC)\\cdot(NCA)\\cdot(PAB) = 1$ (chú ý quy ước dấu $(XYZ) = k \\iff \\overrightarrow{XY} = k\\overrightarrow{XZ}$)', pts: 0.6 }
          ],
          solution: '<p>Trong mục tiêu afin $\\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$, ta có $A(0,0), B(1,0), C(0,1)$. Giả sử $P(p, 0)$ và $N(0, n)$ ($p, n \\neq 0, 1$). Theo quy ước $(XYZ) = k \\iff \\overrightarrow{XY} = k\\overrightarrow{XZ}$:</p>$$(PAB) = \\frac{-p}{1 - p} = \\frac{p}{p - 1}, \\qquad (NCA) = \\frac{1 - n}{-n} = \\frac{n - 1}{n}.$$<p>Đường thẳng $d = PN$ có phương trình $\\frac{x}{p} + \\frac{y}{n} = 1$, còn $BC$ có phương trình $x + y = 1$. (Vì $d$ cắt $BC$ tại $M$ nên $p \\neq n$.) Giải hệ được $x_M = \\frac{p(n-1)}{n-p}$, $y_M = \\frac{n(p-1)}{p-n}$.</p><p>Do đó:</p>$$(MBC) = \\frac{1 - x_M}{-x_M} = \\frac{n - p - p(n-1)}{-p(n-1)} = \\frac{n(1-p)}{-p(n-1)} = \\frac{n(p-1)}{p(n-1)}.$$<p>Nhân ba tỉ số đơn lại: $(MBC)\\cdot(NCA)\\cdot(PAB) = \\frac{n(p-1)}{p(n-1)}\\cdot\\frac{n-1}{n}\\cdot\\frac{p}{p-1} = 1$.</p>'
        }
      ]
    },
    {
      id: 'exam-2025-7',
      examTrack: '2025',
      badge: 'Cấu trúc 2025 #7',
      title: 'Đề cấu trúc 2025 #7 — Đồng dạng E², Chéo nhau E⁴, Mặt cầu & Mặt nón',
      durationMinutes: 90,
      source: 'Biên soạn bám sát cấu trúc Đề chính thức 2025–2026 (5 bài × 2đ)',
      description: 'Đủ dạng thi cuối kỳ 2025: phân tích phép đồng dạng $f = H_{I,k}\\circ g$ trong $\\mathbb{E}^2$, đường vuông góc chung hai đường thẳng chéo nhau $\\mathbb{E}^4$, mặt cầu qua $4$ điểm & tiếp diện $\\mathbb{E}^3$, tiêu chuẩn định thức $(n+1)$ điểm $\\mathbb{A}^n$, chính tắc mặt nón bậc hai $\\mathbb{E}^3$.',
      problems: [
        {
          number: 1,
          points: 2,
          chapter: 2,
          lessonId: '2.8',
          topic: '§2.8 Phân tích phép đồng dạng trong $\\mathbb{E}^2$',
          statement: '<p>Trong $\\mathbb{E}^2$ trực chuẩn, xét phép biến đổi $f: \\begin{cases} x\'_1 = 2x_2 \\\\ x\'_2 = -2x_1 + 5. \\end{cases}$</p><p><strong>a)</strong> Chứng minh $f$ là phép đồng dạng loại $1$, tìm tỉ số $k$ và tâm (điểm bất động duy nhất) $I$.</p><p><strong>b)</strong> Phân tích $f = H_{I, k} \\circ Q_{I, \\varphi}$ (ghi rõ góc quay $\\varphi$).</p>',
          hints: [
            'Kiểm tra $B^TB = 4I_2$ và $\\det B = +4 > 0$, suy ra $k = 2$.',
            'Giải $x_1 = 2x_2, x_2 = -2x_1 + 5$ được $I(2, 1)$.'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh $B^TB = 4I_2$, $\\det B = 4 > 0$, loại $1$, tỉ số $k = 2$', pts: 0.7 },
            { step: 'Câu a): Giải đúng tâm duy nhất $I(2, 1)$', pts: 0.5 },
            { step: 'Câu b): Nhận dạng $R = \\frac{1}{2}B = \\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$ là phép quay góc $-\\frac{\\pi}{2}$ quanh $I$', pts: 0.8 }
          ],
          solution: '<p><strong>a)</strong> Ma trận $B = \\begin{pmatrix} 0 & 2 \\\\ -2 & 0 \\end{pmatrix}$ thỏa $B^TB = 4I_2$ và $\\det B = +4 > 0$, nên $f$ là <strong>phép đồng dạng loại $1$</strong> tỉ số $k = 2$. Giải điểm kép $f(I) = I$: $\\begin{cases} x_1 = 2x_2 \\\\ x_2 = -2x_1 + 5 \\end{cases} \\implies x_2 = -4x_2 + 5 \\implies x_2 = 1, x_1 = 2$. Vậy tâm duy nhất là $I(2, 1)$.</p><p><strong>b)</strong> Tách $B = 2\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix} = 2R_{-\\pi/2}$. Vì cả $H_{I, 2}$ và $Q_{I, -\\pi/2}$ cùng giữ cố định $I(2, 1)$ nên $f = H_{I, 2} \\circ Q_{I, -\\pi/2}$ (quay góc $-\\frac{\\pi}{2}$ rồi vị tự tỉ số $2$ quanh $I$).</p>'
        },
        {
          number: 2,
          points: 2,
          chapter: 2,
          lessonId: '2.4',
          topic: '§2.4 Đường vuông góc chung & Khoảng cách hai đường chéo nhau trong $\\mathbb{E}^4$',
          statement: '<p>Trong $\\mathbb{E}^4$ trực chuẩn, cho hai đường thẳng:</p>$$d_1: (t, 0, 1, t), \\qquad d_2: (2, s, 1-s, 0) \\quad (t, s \\in \\mathbb{R}).$$<p>Tìm cặp điểm $P \\in d_1, Q \\in d_2$ sao cho $PQ$ là đoạn vuông góc chung và tính $d(d_1, d_2)$.</p>',
          quickCheck: {
            placeholder: 'VD: sqrt(2)',
            accept: ['sqrt(2)', 'can 2', '√2'],
            displayAnswer: '$P(1,0,1,1), Q(2,0,1,0), d = \\sqrt{2}$'
          },
          hints: [
            'Lập $\\overrightarrow{PQ} = (2-t, s, -s, -t)$ vuông góc với $\\vec{u}_1 = (1, 0, 0, 1)$ và $\\vec{u}_2 = (0, 1, -1, 0)$.',
            'Giải ra $t = 1, s = 0$.'
          ],
          rubric: [
            { step: 'Lập $\\overrightarrow{PQ} = (2-t, s, -s, -t)$ và hệ $\\overrightarrow{PQ}\\cdot\\vec{u}_1 = 0, \\overrightarrow{PQ}\\cdot\\vec{u}_2 = 0$', pts: 0.8 },
            { step: 'Giải đúng $t = 1, s = 0$ và tìm $P(1,0,1,1), Q(2,0,1,0)$', pts: 0.7 },
            { step: 'Tính đúng $d(d_1, d_2) = \\sqrt{2}$', pts: 0.5 }
          ],
          solution: '<p>Với $P(t, 0, 1, t) \\in d_1$ và $Q(2, s, 1-s, 0) \\in d_2$, ta có $\\overrightarrow{PQ} = (2-t, s, -s, -t)$. Điều kiện $PQ \\perp d_1, d_2$:</p>$$\\begin{cases} \\overrightarrow{PQ}\\cdot(1,0,0,1) = 2 - 2t = 0 \\\\ \\overrightarrow{PQ}\\cdot(0,1,-1,0) = 2s = 0 \\end{cases} \\iff t = 1, s = 0.$$<p>Vậy $P(1, 0, 1, 1)$, $Q(2, 0, 1, 0)$, $\\overrightarrow{PQ} = (1, 0, 0, -1)$ và $d(d_1, d_2) = |\\overrightarrow{PQ}| = \\sqrt{2}$.</p>'
        },
        {
          number: 3,
          points: 2,
          chapter: 2,
          lessonId: '2.10',
          topic: '§2.10 Mặt cầu qua $4$ điểm & Mặt phẳng tiếp diện trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ trực chuẩn, viết phương trình mặt cầu $(S)$ đi qua bốn điểm $O(0,0,0)$, $A(2,0,0)$, $B(0,4,0)$, $C(0,0,6)$ và viết phương trình mặt phẳng tiếp diện với $(S)$ tại điểm $O$.</p>',
          hints: [
            'Gọi $(S): x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$; thay $O, A, B, C$ để tìm ngay $d = 0, a = 1, b = 2, c = 3$.',
            'VTPT của tiếp diện tại $O$ chính là $\\overrightarrow{IO} = (-1, -2, -3)$.'
          ],
          rubric: [
            { step: 'Tìm đúng $d = 0$, tâm $I(1, 2, 3)$ và bán kính $R = \\sqrt{14}$', pts: 1.2 },
            { step: 'Viết đúng mặt phẳng tiếp diện $x + 2y + 3z = 0$ tại $O$', pts: 0.8 }
          ],
          solution: '<p>Thay $O, A, B, C$ vào $x^2 + y^2 + z^2 - 2ax - 2by - 2cz + d = 0$ thu được $d = 0$, $4 - 4a = 0 \\implies a = 1$, $16 - 8b = 0 \\implies b = 2$, $36 - 12c = 0 \\implies c = 3$. Do đó $(S)$ có tâm $I(1, 2, 3)$, $R = \\sqrt{14}$:</p>$$(x - 1)^2 + (y - 2)^2 + (z - 3)^2 = 14.$$<p>Mặt phẳng tiếp diện tại $O(0,0,0)$ đi qua $O$ và có VTPT $\\overrightarrow{OI} = (1, 2, 3)$, phương trình là $x + 2y + 3z = 0$.</p>'
        },
        {
          number: 4,
          points: 2,
          chapter: 1,
          lessonId: '1.1',
          topic: '§1.1 & §1.2 Tiêu chuẩn định thức cho $(n+1)$ điểm độc lập trong $\\mathbb{A}^n$',
          statement: '<p>Trong không gian afin $\\mathbb{A}^n$ với mục tiêu afin cho trước, cho $(n+1)$ điểm $A_0, A_1, \\dots, A_n$ có tọa độ $A_i(a_{i1}, a_{i2}, \\dots, a_{in})$. Chứng minh rằng hệ $\\{A_0, A_1, \\dots, A_n\\}$ độc lập khi và chỉ khi:</p>$$D = \\begin{vmatrix} a_{01} & a_{02} & \\cdots & a_{0n} & 1 \\\\ a_{11} & a_{12} & \\cdots & a_{1n} & 1 \\\\ \\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\ a_{n1} & a_{n2} & \\cdots & a_{nn} & 1 \\end{vmatrix} \\neq 0.$$',
          hints: [
            'Biến đổi sơ cấp hàng: lấy hàng $i$ trừ hàng $0$ ($i = 1, \\dots, n$) không đổi định thức.',
            'Khai triển theo cột cuối cùng để đưa về định thức của hệ $n$ vectơ $\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_n}\\}$.'
          ],
          rubric: [
            { step: 'Nêu định nghĩa: hệ điểm độc lập $\\iff \\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_n}\\}$ ĐLTT', pts: 0.6 },
            { step: 'Biến đổi hàng $h_i \\leftarrow h_i - h_0$ và khai triển Laplace theo cột cuối', pts: 1.0 },
            { step: 'Kết luận $D \\neq 0 \\iff \\det[\\overrightarrow{A_0A_i}] \\neq 0 \\iff$ hệ điểm độc lập', pts: 0.4 }
          ],
          solution: '<p>Theo định nghĩa, hệ $(n+1)$ điểm $\\{A_0, \\dots, A_n\\}$ độc lập khi và chỉ khi $n$ vectơ $\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_n}\\}$ độc lập tuyến tính trong $V^n$, tương đương định thức ma trận tọa độ của chúng khác $0$.</p><p>Thực hiện phép biến đổi hàng $h_i \\leftarrow h_i - h_0$ ($i = 1, \\dots, n$) trong $D$ (giá trị định thức không đổi), cột cuối trở thành $(1, 0, \\dots, 0)^T$ và hàng $i$ ($i \\ge 1$) chứa tọa độ vectơ $\\overrightarrow{A_0A_i}$. Khai triển Laplace theo cột thứ $(n+1)$:</p>$$D = (-1)^{1+(n+1)}\\cdot 1 \\cdot \\det\\bigl(a_{ij} - a_{0j}\\bigr)_{1\\le i,j\\le n} = (-1)^n \\det\\bigl[\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_n}\\bigr].$$<p>Do đó $D \\neq 0 \\iff \\det[\\overrightarrow{A_0A_i}] \\neq 0 \\iff \\{A_0, A_1, \\dots, A_n\\}$ độc lập.</p>'
        },
        {
          number: 5,
          points: 2,
          chapter: 2,
          lessonId: '2.9',
          topic: '§2.9 Chính tắc Ơclit mặt nón bậc hai tròn xoay trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ trực chuẩn, đưa mặt bậc hai sau về dạng chính tắc Ơclit, nêu rõ mục tiêu trực chuẩn mới và tên gọi:</p>$$-2x_1^2 + x_2^2 - 2x_3^2 + 4x_1x_2 - 8x_1x_3 + 4x_2x_3 + 12x_1 - 8x_2 + 12x_3 - 12 = 0.$$',
          hints: [
            'Ma trận $A = \\begin{pmatrix} -2 & 2 & -4 \\\\ 2 & 1 & 2 \\\\ -4 & 2 & -2 \\end{pmatrix}$ có trị riêng đơn $\\lambda_1 = -7$ và bội $2$: $\\lambda_2 = \\lambda_3 = 2$.',
            'Tâm $I(1, 0, 1)$, $f(I) = 0$ — đỉnh của mặt nón!'
          ],
          rubric: [
            { step: 'Tìm đúng đỉnh/tâm $I(1, 0, 1)$ và chứng minh $f(I) = 0$', pts: 0.5 },
            { step: 'Tìm đúng trị riêng $\\lambda_1 = -7, \\lambda_2 = \\lambda_3 = 2$', pts: 0.5 },
            { step: 'Xây dựng cơ sở trực chuẩn $\\vec{u}_1 = \\frac{1}{3}(2,-1,2), \\vec{u}_2 = \\frac{1}{3}(2,2,-1), \\vec{u}_3 = \\frac{1}{3}(-1,2,2)$', pts: 0.6 },
            { step: 'Viết chính tắc $2z_2^2 + 2z_3^2 - 7z_1^2 = 0$ và gọi tên mặt nón bậc hai tròn xoay đỉnh $I$', pts: 0.4 }
          ],
          solution: '<p>Ta có $A = \\begin{pmatrix} -2 & 2 & -4 \\\\ 2 & 1 & 2 \\\\ -4 & 2 & -2 \\end{pmatrix}$, $[a] = (6, -4, 6)^T$, $a_0 = -12$. Hệ tâm $A[x] + [a] = [0]$ cho $I(1, 0, 1)$ và $f(I) = 6 + 0 + 6 - 12 = 0$.</p><p>Vì $A - 2I_3 = \\begin{pmatrix} -4 & 2 & -4 \\\\ 2 & -1 & 2 \\\\ -4 & 2 & -4 \\end{pmatrix}$ có hạng $1$, nên $\\lambda_2 = \\lambda_3 = 2$ (bội 2) và $\\lambda_1 = \\operatorname{tr}(A) - 4 = -7$. Với bộ cơ sở trực chuẩn $\\vec{u}_1 = \\frac{1}{3}(2,-1,2), \\vec{u}_2 = \\frac{1}{3}(2,2,-1), \\vec{u}_3 = \\frac{1}{3}(-1,2,2)$ ($\\det Q = +1$), phương trình chính tắc là:</p>$$2z_2^2 + 2z_3^2 - 7z_1^2 = 0.$$<p>Vậy $(S)$ là <strong>mặt nón bậc hai thực tròn xoay</strong> đỉnh $I(1, 0, 1)$ (trục qua $I$ chỉ phương $(2, -1, 2)$).</p>'
        }
      ]
    }
  ];

  window.AfinApp.EXAMS = window.AfinApp.EXAMS.concat(restored, brandNew2025);
})();
