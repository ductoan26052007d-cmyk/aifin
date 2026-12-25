/* =========================================================
   Bổ sung 3 đề minh họa chuẩn cấu trúc 90 phút (5 bài × 2đ = 10đ)
   Bám sát cấu trúc Đề chính thức ĐHSP TP.HCM 2026 (Kỳ 1 - 25.26)
   và Đề minh họa + các bộ bài tập Azota thầy gửi.
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  window.AfinApp.EXAMS = window.AfinApp.EXAMS || [];

  var extraExams = [
    /* =========================================================
       ĐỀ MINH HỌA #3: SÁT ĐỀ 2026 & ĐỀ AZOTA (E⁵ + A³ + E³)
       ========================================================= */
    {
      id: 'exam-mock-3',
      title: 'Đề minh họa #3 — Sát cấu trúc Đề 2026 & Đề Azota',
      badge: 'Đề chuẩn 2026 + Azota',
      durationMinutes: 90,
      source: 'Biên soạn theo cấu trúc Kỳ 1 (25.26) & Đề minh họa Azota',
      description: 'Đề tự luận 90 phút gồm đúng 5 bài × 2 điểm: bảo toàn góc của phép đồng dạng & đối xứng trượt, hình chiếu vuông góc trong $\\mathbb{E}^5$, biện luận tâm & điểm kì dị của mặt bậc hai, chéo hóa trực giao $\\mathbb{E}^3$ và sự xác định phép biến đổi afin.',
      problems: [
        {
          number: 1,
          points: 2,
          chapter: 2,
          topic: '§2.6 & §2.8 Phép đồng dạng & Đối xứng trượt',
          statement: '<p><strong>a)</strong> Cho $f : \\mathbb{E}^n \\to \\mathbb{E}^n$ là phép đồng dạng tỉ số $k &gt; 0$. Chứng minh rằng $f$ bảo toàn góc giữa hai đường thẳng và biến hai siêu phẳng vuông góc thành hai siêu phẳng vuông góc.</p><p><strong>b)</strong> Trong mặt phẳng Euclid $\\mathbb{E}^2$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2\\}$, xét phép biến đổi $g$ có phương trình:</p>$$\\begin{cases} x\'_1 = x_1 - 4 \\\\ x\'_2 = -x_2 + 6. \\end{cases}$$<p>Chứng minh $g$ là phép dời hình loại $2$, xét điểm kép và phân tích $g = T_{\\vec{v}} \\circ S_\\Delta$ (ghi rõ phương trình trục $\\Delta$ và vectơ $\\vec{v}$).</p>',
          hints: [
            'Câu a): Dùng đẳng thức phân cực để suy ra $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$, từ đó chứng minh $\\vec{f}(\\vec{H}^\\perp) = (\\vec{f}(\\vec{H}))^\\perp$.',
            'Câu b): Kiểm tra $B^TB = I_2, \\det B = -1$, giải $g(M) = M$ để thấy vô nghiệm, rồi tìm trục $\\Delta: x_2 = 3$ và $\\vec{v} = (-4, 0) \\parallel \\Delta$.'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$ và bảo toàn góc hai đường thẳng', pts: 0.6 },
            { step: 'Câu a): Chứng minh bảo toàn bù vuông góc / vectơ pháp tuyến để suy ra vuông góc giữa hai siêu phẳng', pts: 0.4 },
            { step: 'Câu b): Kiểm tra $B^TB = I_2$, $\\det B = -1$ và kết luận không có điểm kép', pts: 0.5 },
            { step: 'Câu b): Phân tích chính xác trục $\\Delta: x_2 = 3$, vectơ $\\vec{v} = (-4, 0) \\parallel \\Delta$ và kiểm chứng hợp thành', pts: 0.5 }
          ],
          solution: '<p><strong>a)</strong> Gọi $\\vec{f}$ là ánh xạ tuyến tính liên kết với $f$. Vì $|\\vec{f}(\\vec{x})| = k|\\vec{x}|$ ($k &gt; 0$), theo đẳng thức phân cực:</p>$$\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = \\frac{1}{2}\\bigl(|\\vec{f}(\\vec{u}+\\vec{v})|^2 - |\\vec{f}(\\vec{u})|^2 - |\\vec{f}(\\vec{v})|^2\\bigr) = k^2(\\vec{u}\\cdot\\vec{v}).$$<ul><li>Với hai đường thẳng $d_1, d_2$ có VTCP $\\vec{u}_1, \\vec{u}_2 \\neq \\vec{0}$: $\\cos\\widehat{(f(d_1), f(d_2))} = \\frac{|\\vec{f}(\\vec{u}_1)\\cdot\\vec{f}(\\vec{u}_2)|}{|\\vec{f}(\\vec{u}_1)||\\vec{f}(\\vec{u}_2)|} = \\frac{k^2|\\vec{u}_1\\cdot\\vec{u}_2|}{k^2|\\vec{u}_1||\\vec{u}_2|} = \\cos\\widehat{(d_1, d_2)}$, nên góc được bảo toàn.</li><li>Vì $\\vec{u} \\perp \\vec{v} \\iff \\vec{f}(\\vec{u}) \\perp \\vec{f}(\\vec{v})$ và $\\vec{f}$ là đẳng cấu tuyến tính nên nếu $\\vec{n}$ là VTPT của siêu phẳng $H$ thì $\\vec{f}(\\vec{n})$ là VTPT của $f(H)$. Khi $H_1 \\perp H_2 \\iff \\vec{n}_1 \\cdot \\vec{n}_2 = 0 \\implies \\vec{f}(\\vec{n}_1)\\cdot\\vec{f}(\\vec{n}_2) = 0 \\implies f(H_1) \\perp f(H_2)$.</li></ul><p><strong>b)</strong> Phương trình ma trận của $g$ là $[x\'] = B[x] + [b]$ với $B = \\begin{pmatrix} 1 &amp; 0 \\\\ 0 &amp; -1 \\end{pmatrix}$, $[b] = \\begin{pmatrix} -4 \\\\ 6 \\end{pmatrix}$.</p><p>Ta có $B^TB = I_2$ và $\\det B = -1 &lt; 0$, nên $g$ là <strong>phép dời hình loại $2$</strong>.</p><p>Xét điểm kép $g(M) = M$: $\\begin{cases} x_1 - 4 = x_1 \\\\ -x_2 + 6 = x_2 \\end{cases} \\iff \\begin{cases} -4 = 0 \\\\ x_2 = 3 \\end{cases}$ (vô nghiệm). Vậy $g$ <strong>không có điểm kép</strong> (phép đối xứng trượt).</p><p>Chọn trục $\\Delta : x_2 = 3$ và vectơ trượt $\\vec{v} = (-4, 0) \\parallel \\Delta$. Khi đó $S_\\Delta(x_1, x_2) = (x_1, -x_2 + 6)$ và $T_{\\vec{v}}(x_1, x_2) = (x_1 - 4, x_2)$. Rõ ràng $(T_{\\vec{v}} \\circ S_\\Delta)(x_1, x_2) = (x_1 - 4, -x_2 + 6) = g(x_1, x_2)$.</p>'
        },
        {
          number: 2,
          points: 2,
          chapter: 2,
          topic: '§2.4 Hình chiếu vuông góc & Khoảng cách trong $\\mathbb{E}^5$',
          statement: '<p>Trong không gian Euclid $\\mathbb{E}^5$ với mục tiêu trực chuẩn, cho điểm $M(2, 0, 2, -1, -1)$ và $3$-phẳng $\\alpha$ xác định bởi hệ phương trình tổng quát:</p>$$\\begin{cases} x_1 + x_2 - x_4 + x_5 = 7 \\\\ x_1 - x_2 + x_3 - x_5 = 0. \\end{cases}$$<p>Tìm tọa độ hình chiếu vuông góc $H$ của $M$ trên $\\alpha$ và tính khoảng cách $d(M, \\alpha)$.</p>',
          hints: [
            'Lấy hai vectơ pháp tuyến $\\vec{n}_1 = (1, 1, 0, -1, 1)$ và $\\vec{n}_2 = (1, -1, 1, 0, -1)$ sinh bù vuông góc $\\vec{\\alpha}^\\perp$.',
            'Đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ và thay vào 2 phương trình của $\\alpha$ để lập hệ $2\\times 2$ tìm $(t_1, t_2)$.'
          ],
          rubric: [
            { step: 'Nêu đúng $\\vec{n}_1, \\vec{n}_2$ độc lập tuyến tính sinh ra $\\vec{\\alpha}^\\perp$', pts: 0.4 },
            { step: 'Biểu diễn $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ và lập đúng hệ $4t_1 - t_2 = 5$, $-t_1 + 4t_2 = -5$', pts: 0.6 },
            { step: 'Giải đúng $t_1 = 1, t_2 = -1$ và tìm đúng $H(2, 2, 1, -2, 1)$', pts: 0.6 },
            { step: 'Tính đúng $d(M, \\alpha) = |\\overrightarrow{MH}| = \\sqrt{10}$', pts: 0.4 }
          ],
          solution: '<p><strong>Bước 1:</strong> Hai vectơ pháp tuyến là $\\vec{n}_1 = (1, 1, 0, -1, 1)$ và $\\vec{n}_2 = (1, -1, 1, 0, -1)$. Vì chúng không tỉ lệ nên $\\vec{\\alpha}^\\perp = \\langle \\vec{n}_1, \\vec{n}_2 \\rangle$.</p><p><strong>Bước 2:</strong> Đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2 = (2+t_1+t_2,\\; t_1-t_2,\\; 2+t_2,\\; -1-t_1,\\; -1+t_1-t_2)$. Ta có:</p>$$\\vec{n}_1^2 = 4, \\quad \\vec{n}_2^2 = 4, \\quad \\vec{n}_1\\cdot\\vec{n}_2 = 1 - 1 + 0 + 0 - 1 = -1,$$<p>$$\\vec{n}_1\\cdot M = 2 + 0 + 1 - 1 = 2, \\qquad \\vec{n}_2\\cdot M = 2 + 0 + 2 + 1 = 5.$$<p>Điều kiện $H \\in \\alpha$ cho hệ:</p>$$\\begin{cases} 4t_1 - t_2 = 7 - 2 = 5 \\\\ -t_1 + 4t_2 = 0 - 5 = -5. \\end{cases}$$<p>Cộng hai phương trình: $3(t_1 + t_2) = 0 \\implies t_2 = -t_1$, thế vào phương trình đầu: $5t_1 = 5 \\implies t_1 = 1, t_2 = -1$.</p><p><strong>Bước 3:</strong> Vậy hình chiếu vuông góc là $H = M + \\vec{n}_1 - \\vec{n}_2 = (2, 2, 1, -2, 1)$.</p><p>Kiểm tra: $2+2-(-2)+1 = 7$ ✓; $2-2+1-1 = 0$ ✓.</p><p>Ta có $\\overrightarrow{MH} = (0, 2, -1, -1, 2)$, do đó khoảng cách là:</p>$$d(M, \\alpha) = \\sqrt{0^2 + 2^2 + (-1)^2 + (-1)^2 + 2^2} = \\sqrt{10}.$$'
        },
        {
          number: 3,
          points: 2,
          chapter: 1,
          topic: '§1.8 Tâm, Điểm kì dị & Phương tiệm cận trong $\\mathbf{A}^3$',
          statement: '<p>Trong không gian afin $\\mathbf{A}^3$, cho mặt bậc hai $(S_m)$ có phương trình:</p>$$x_1^2 + 2x_2^2 + x_3^2 + 2mx_1x_2 - 2x_2x_3 + 2x_1 + 2x_3 + 2 = 0.$$<p><strong>a)</strong> Tìm điều kiện của $m$ để $(S_m)$ có tâm duy nhất.</p><p><strong>b)</strong> Khi $m = 1$, chứng minh $(S_1)$ có vô số tâm lập thành một đường thẳng $\\Delta$, viết phương trình tham số $\\Delta$ và chứng minh mọi điểm trên $\\Delta$ đều là điểm kì dị của $(S_1)$.</p>',
          hints: [
            'Lập ma trận $A = \\begin{pmatrix} 1 &amp; m &amp; 0 \\\\ m &amp; 2 &amp; -1 \\\\ 0 &amp; -1 &amp; 1 \\end{pmatrix}$ và tính $\\det A = 1 - m^2$.',
            'Với $m = 1$, giải hệ $A[x] + [a] = [0]$ rồi kiểm tra $f_1(I) = [a]^*[I] + a_0 = 0$ với mọi tâm $I \\in \\Delta$.'
          ],
          rubric: [
            { step: 'Lập đúng $A$, $[a]$, $a_0$ và tính đúng $\\det A = 1 - m^2$', pts: 0.6 },
            { step: 'Kết luận $(S_m)$ có tâm duy nhất $\\iff m \\neq \\pm 1$', pts: 0.3 },
            { step: 'Với $m = 1$, giải đúng đường thẳng tâm $\\Delta: (t, -1-t, -2-t)$', pts: 0.6 },
            { step: 'Chứng minh mọi tâm $I \\in \\Delta$ đều thỏa $f_1(I) = 0$ (điểm kì dị)', pts: 0.5 }
          ],
          solution: '<p><strong>a)</strong> Ta có:</p>$$A = \\begin{pmatrix} 1 &amp; m &amp; 0 \\\\ m &amp; 2 &amp; -1 \\\\ 0 &amp; -1 &amp; 1 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} 1 \\\\ 0 \\\\ 1 \\end{pmatrix}, \\qquad a_0 = 2.$$<p>Siêu mặt $(S_m)$ có tâm duy nhất $\\iff \\det A \\neq 0$:</p>$$\\det A = 1(2\\cdot 1 - (-1)(-1)) - m(m\\cdot 1 - 0) = 1 - m^2 \\neq 0 \\iff m \\neq \\pm 1.$$<p><strong>b)</strong> Với $m = 1$, hệ tìm tâm $A[x] + [a] = [0]$ là:</p>$$\\begin{cases} x_1 + x_2 = -1 \\\\ x_1 + 2x_2 - x_3 = 0 \\\\ -x_2 + x_3 = -1. \\end{cases}$$<p>Cộng phương trình (2) và (3) thu được phương trình (1), nên hệ tương đương $\\begin{cases} x_2 = -1 - x_1 \\\\ x_3 = x_2 - 1 = -2 - x_1. \\end{cases}$ Đặt $x_1 = t \\in \\mathbb{R}$, tập hợp các tâm là đường thẳng:</p>$$\\Delta: \\begin{cases} x_1 = t \\\\ x_2 = -1 - t \\\\ x_3 = -2 - t \\end{cases} \\quad (t \\in \\mathbb{R}).$$<p>Với mỗi tâm $I \\in \\Delta$, ta có $f_1(I) = [a]^*[I] + a_0 = 1\\cdot t + 0\\cdot(-1-t) + 1\\cdot(-2-t) + 2 = 0$. Do đó mọi tâm $I \\in \\Delta$ đều thuộc $(S_1)$, tức đều là <strong>điểm kì dị</strong>.</p><p><em>Kiểm tra trực tiếp:</em> $f_1(x_1, x_2, x_3) = (x_1 + x_2 + 1)^2 + (-x_2 + x_3 + 1)^2 = 0 \\iff (x_1, x_2, x_3) \\in \\Delta$ ✓.</p>'
        },
        {
          number: 4,
          points: 2,
          chapter: 2,
          topic: '§2.9 Chéo hóa trực giao mặt bậc hai trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, cho mặt bậc hai $(S)$:</p>$$x_1^2 + 2x_2^2 + x_3^2 + 6x_1x_3 - 2x_1 + 4x_2 - 6x_3 - 5 = 0.$$<p>Tìm mục tiêu trực chuẩn mới để $(S)$ có phương trình chính tắc, viết phương trình chính tắc và nêu tên gọi của $(S)$.</p>',
          hints: [
            'Ma trận $A = \\begin{pmatrix} 1 &amp; 0 &amp; 3 \\\\ 0 &amp; 2 &amp; 0 \\\\ 3 &amp; 0 &amp; 1 \\end{pmatrix}$ có 3 trị riêng phân biệt $\\lambda_1 = 4, \\lambda_2 = 2, \\lambda_3 = -2$.',
            'Hoàn thành bình phương ở tọa độ cũ trước ($I(1, -1, 0)$) hoặc sau khi xoay trục trực giao đều cho ra $4z_1^2 + 2z_2^2 - 2z_3^2 = 8$.'
          ],
          rubric: [
            { step: 'Lập đúng ma trận $A$ và tìm đúng 3 trị riêng $4, 2, -2$', pts: 0.6 },
            { step: 'Tìm đúng cơ sở trực chuẩn vectơ riêng $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$', pts: 0.6 },
            { step: 'Tìm đúng tâm $I(1, -1, 0)$ và đưa về phương trình chính tắc $\\frac{z_1^2}{2} + \\frac{z_2^2}{4} - \\frac{z_3^2}{4} = 1$', pts: 0.6 },
            { step: 'Kết luận đúng tên gọi: mặt hypeboloit một tầng', pts: 0.2 }
          ],
          solution: '<p><strong>Bước 1:</strong> Ma trận phần bậc hai là $A = \\begin{pmatrix} 1 &amp; 0 &amp; 3 \\\\ 0 &amp; 2 &amp; 0 \\\\ 3 &amp; 0 &amp; 1 \\end{pmatrix}$ và $[a] = (-1, 2, -3)^T$, $a_0 = -5$.</p><p>Tìm tâm $I$ từ $A[x] + [a] = [0]$: $\\begin{cases} x_1 + 3x_3 = 1 \\\\ 2x_2 = -4 \\\\ 3x_1 + x_3 = 3 \\end{cases} \\iff I(1, -1, 0)$. Hằng số mới sau tịnh tiến gốc về $I$ là $a\'_0 = f(I) = [a]^*[I] + a_0 = (-1)(1) + 2(-1) + (-3)(0) - 5 = -8$.</p><p><strong>Bước 2:</strong> Đa thức đặc trưng:</p>$$\\det(A - \\lambda I) = (2 - \\lambda)\\bigl[(1 - \\lambda)^2 - 9\\bigr] = (2 - \\lambda)(\\lambda - 4)(\\lambda + 2) = 0.$$<p>Ba trị riêng phân biệt là $\\lambda_1 = 4, \\lambda_2 = 2, \\lambda_3 = -2$. Các vectơ riêng đơn vị trực chuẩn tương ứng là:</p>$$\\vec{u}_1 = \\frac{1}{\\sqrt{2}}(1, 0, 1), \\qquad \\vec{u}_2 = (0, 1, 0), \\qquad \\vec{u}_3 = \\frac{1}{\\sqrt{2}}(1, 0, -1).$$<p>Kiểm tra $\\det[\\vec{u}_1\\; \\vec{u}_2\\; \\vec{u}_3] = 1$ (tam diện thuận, phép quay thực thụ) và $\\vec{u}_i\\cdot\\vec{u}_j = \\delta_{ij}$.</p><p><strong>Bước 3:</strong> Trong mục tiêu trực chuẩn mới $\\{I; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$, phương trình của $(S)$ là:</p>$$4z_1^2 + 2z_2^2 - 2z_3^2 - 8 = 0 \\iff \\frac{z_1^2}{2} + \\frac{z_2^2}{4} - \\frac{z_3^2}{4} = 1.$$<p><strong>Kết luận:</strong> $(S)$ là <strong>mặt hypeboloit một tầng</strong>.</p>'
        },
        {
          number: 5,
          points: 2,
          chapter: 1,
          topic: '§1.1 & §1.6 Hệ điểm độc lập & Phép biến đổi afin trong $\\mathbb{A}^3$',
          statement: '<p><strong>a)</strong> Cho $m+1$ điểm $A_0, A_1, \\dots, A_m$ trong không gian afin $\\mathbb{A}^n$. Chứng minh hệ điểm độc lập khi và chỉ khi với một điểm $O \\in \\mathbb{A}^n$ tùy ý, từ $\\sum_{i=0}^m \\lambda_i\\overrightarrow{OA_i} = \\vec{0}$ và $\\sum_{i=0}^m \\lambda_i = 0$ luôn suy ra $\\lambda_0 = \\lambda_1 = \\dots = \\lambda_m = 0$.</p><p><strong>b)</strong> Trong $\\mathbb{A}^3$, xét $P_0(1,0,1), P_1(2,1,1), P_2(1,1,2), P_3(0,2,1)$ và $P\'_0(2,0,2), P\'_1(5,1,1), P\'_2(4,2,3), P\'_3(5,2,3)$. Chứng minh tồn tại duy nhất phép biến đổi afin $f$ biến $P_i \\mapsto P\'_i$ ($i=0,1,2,3$) và tìm phương trình của $f$.</p>',
          hints: [
            'Câu a): Thế $\\lambda_0 = -\\sum_{i=1}^m \\lambda_i$ vào tổng vectơ và dùng $\\overrightarrow{OA_i} - \\overrightarrow{OA_0} = \\overrightarrow{A_0A_i}$.',
            'Câu b): Lập $U = [\\overrightarrow{P_0P_1}\\; \\overrightarrow{P_0P_2}\\; \\overrightarrow{P_0P_3}]$, $U\' = [\\overrightarrow{P\'_0P\'_1}\\; \\overrightarrow{P\'_0P\'_2}\\; \\overrightarrow{P\'_0P\'_3}]$ rồi tính $B = U\'U^{-1}$ và $[b] = [P\'_0] - B[P_0]$.'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh chặt chẽ cả chiều thuận và chiều đảo', pts: 0.8 },
            { step: 'Câu b): Kiểm tra $\\det U = -3 \\neq 0$ và $\\det U\' = 3 \\neq 0$ để khẳng định $f$ song ánh duy nhất', pts: 0.4 },
            { step: 'Câu b): Lập chính xác ma trận $B$, vectơ $[b]$ và kiểm tra lại ảnh 4 điểm', pts: 0.8 }
          ],
          solution: '<p><strong>a)</strong> Vì $\\sum_{i=0}^m \\lambda_i = 0 \\iff \\lambda_0 = -\\sum_{i=1}^m \\lambda_i$, ta có đồng nhất thức:</p>$$\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\sum_{i=1}^m \\lambda_i (\\overrightarrow{OA_i} - \\overrightarrow{OA_0}) = \\sum_{i=1}^m \\lambda_i \\overrightarrow{A_0A_i}.$$<p>Do đó hệ thức $\\bigl(\\sum_{i=0}^m \\lambda_i\\overrightarrow{OA_i} = \\vec{0},\\; \\sum_{i=0}^m \\lambda_i = 0\\bigr)$ chỉ có nghiệm tầm thường $\\lambda_0 = \\dots = \\lambda_m = 0$ khi và chỉ khi hệ thức $\\sum_{i=1}^m \\lambda_i \\overrightarrow{A_0A_i} = \\vec{0}$ chỉ có nghiệm $\\lambda_1 = \\dots = \\lambda_m = 0$, tức $\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$ độc lập tuyến tính (hệ điểm độc lập).</p><p><strong>b)</strong> Lập các vectơ từ $P_0$ và $P\'_0$:</p>$$U = \\begin{pmatrix} 1 &amp; 0 &amp; -1 \\\\ 1 &amp; 1 &amp; 2 \\\\ 0 &amp; 1 &amp; 0 \\end{pmatrix}, \\qquad U\' = \\begin{pmatrix} 3 &amp; 2 &amp; 3 \\\\ 1 &amp; 2 &amp; 2 \\\\ -1 &amp; 1 &amp; 1 \\end{pmatrix}.$$<p>Ta có $\\det U = -1(1\\cdot 2 - (-1)\\cdot 1) = -3 \\neq 0$ và $\\det U\' = 3 \\neq 0$, nên cả hai hệ $4$ điểm đều là mục tiêu afin; do đó tồn tại duy nhất phép biến đổi afin (song ánh) $f$ biến $P_i \\mapsto P\'_i$.</p><p>Tính $U^{-1} = -\\frac{1}{3}\\begin{pmatrix} -2 &amp; -1 &amp; 1 \\\\ 0 &amp; 0 &amp; -3 \\\\ 1 &amp; -1 &amp; 1 \\end{pmatrix}$ rồi nhân $B = U\'U^{-1}$:</p>$$B = \\begin{pmatrix} 1 &amp; 2 &amp; 0 \\\\ 0 &amp; 1 &amp; 1 \\\\ -1 &amp; 0 &amp; 1 \\end{pmatrix}, \\qquad [b] = [P\'_0] - B[P_0] = \\begin{pmatrix} 2 \\\\ 0 \\\\ 2 \\end{pmatrix} - \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ -1 \\\\ 2 \\end{pmatrix}.$$<p>Phương trình phép biến đổi afin $f$: $\\begin{cases} x\'_1 = x_1 + 2x_2 + 1 \\\\ x\'_2 = x_2 + x_3 - 1 \\\\ x\'_3 = -x_1 + x_3 + 2. \\end{cases}$ (Kiểm tra $\\det B = -1 \\neq 0$, $f(P_1)=(5,1,1)$, $f(P_2)=(4,2,3)$, $f(P_3)=(5,2,3)$ đều đúng ✓.)</p>'
        }
      ]
    },

    /* =========================================================
       ĐỀ MINH HỌA #4: PHẲNG A⁴, ĐƯỜNG CHÉO NHAU, ĐƠN HÌNH & DỜI HÌNH
       ========================================================= */
    {
      id: 'exam-mock-4',
      title: 'Đề minh họa #4 — Dời hình, Đường chéo nhau, Phẳng $\\mathbb{A}^4$ & Đường bậc hai',
      badge: 'Đề chuẩn 2026 #4',
      durationMinutes: 90,
      source: 'Biên soạn theo cấu trúc Kỳ 1 (25.26) & BT Azota',
      description: 'Đề tự luận 90 phút gồm 5 bài × 2 điểm: chứng minh đặc trưng phép dời hình & phân loại $\\mathbb{E}^2$, đường vuông góc chung trong $\\mathbb{E}^3$, hai $2$-phẳng rời nhau trong $\\mathbb{A}^4$, quy tắc kết hợp tâm tỉ cự + tính lồi $m$-hộp, và tương đương afin đường bậc hai $\\mathbb{A}^2$.',
      problems: [
        {
          number: 1,
          points: 2,
          chapter: 2,
          topic: '§2.6 Phép dời hình & Phân loại trong $\\mathbb{E}^2$',
          statement: '<p><strong>a)</strong> Trong mục tiêu trực chuẩn của $\\mathbb{E}^n$, chứng minh phép biến đổi afin $f : [x\'] = B[x] + [b]$ là phép dời hình khi và chỉ khi $B^T B = I_n$ (tức $B$ là ma trận trực giao).</p><p><strong>b)</strong> Nêu bảng phân loại đầy đủ $4$ dạng phép dời hình trong mặt phẳng Euclid $\\mathbb{E}^2$ theo $\\det B$ và tập điểm kép.</p>',
          hints: [
            'Dùng công thức khoảng cách trực chuẩn $d^2(f(M), f(N)) = (B[u])^T(B[u]) = [u]^T(B^TB)[u]$ với $[u] = [MN]$.',
            'Trong $\\mathbb{E}^2$: xét $\\det B = +1$ (tịnh tiến, quay) và $\\det B = -1$ (đối xứng trục, đối xứng trượt).'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh chặt chẽ $[u]^T(B^TB - I_n)[u] = 0 \\iff B^TB = I_n$ bằng phân cực / ma trận đối xứng', pts: 1.0 },
            { step: 'Câu b): Phân loại đúng đủ 4 dạng (+ đồng nhất) kèm $\\det B$ và số điểm kép', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Với hai điểm bất kì $M, N \\in \\mathbb{E}^n$, đặt $[u] = [N] - [M]$. Khi đó $[f(N)] - [f(M)] = B[u]$. Do mục tiêu trực chuẩn:</p>$$d^2(f(M), f(N)) = d^2(M, N) \\iff (B[u])^T(B[u]) = [u]^T[u] \\iff [u]^T(B^TB)[u] = [u]^T[u] \\quad (\\forall [u] \\in \\mathbb{R}^n).$$<p>Chiều ($\\Leftarrow$): nếu $B^TB = I_n$ thì đẳng thức hiển nhiên đúng với mọi $[u]$, nên $f$ bảo toàn khoảng cách (là phép dời hình).</p><p>Chiều ($\\Rightarrow$): áp dụng đẳng thức phân cực cho mọi $[u], [v] \\in \\mathbb{R}^n$:</p>$$[u]^T(B^TB)[v] = [u]^T[v] \\iff [u]^T(B^TB - I_n)[v] = 0 \\quad (\\forall [u], [v]).$$<p>Lần lượt chọn $[u] = e_i, [v] = e_j$ suy ra mọi phần tử của $B^TB - I_n$ bằng $0$, tức $B^TB = I_n$ (và $\\det B = \\pm 1$).</p><p><strong>b)</strong> Bốn dạng phép dời hình trong $\\mathbb{E}^2$ (kể cả đồng nhất là trường hợp đặc biệt của tịnh tiến $\\vec{v} = \\vec{0}$):</p><ul><li><strong>Loại 1 ($\\det B = +1$):</strong> (1) <em>Phép tịnh tiến</em> $T_{\\vec{v}}$ ($B = I_2$: mọi điểm kép nếu $\\vec{v}=\\vec{0}$, không điểm kép nếu $\\vec{v}\\neq\\vec{0}$); (2) <em>Phép quay</em> $R_{I, \\varphi}$ ($B \\neq I_2$, $\\varphi \\in (0, 2\\pi)$: đúng $1$ điểm kép là tâm quay $I$).</li><li><strong>Loại 2 ($\\det B = -1$):</strong> (3) <em>Phép đối xứng trục</em> $S_\\Delta$ (tập điểm kép là đường thẳng trục $\\Delta$); (4) <em>Phép đối xứng trượt</em> $T_{\\vec{v}} \\circ S_\\Delta$ với $\\vec{v} \\parallel \\Delta, \\vec{v} \\neq \\vec{0}$ (không có điểm kép).</li></ul>'
        },
        {
          number: 2,
          points: 2,
          chapter: 2,
          topic: '§2.4 & §2.5 Đường vuông góc chung hai đường thẳng chéo nhau trong $\\mathbb{E}^3$',
          statement: '<p>Trong không gian Euclid $\\mathbb{E}^3$ với mục tiêu trực chuẩn, cho hai đường thẳng:</p>$$d_1: \\begin{cases} x = 1 + s \\\\ y = s \\\\ z = 2, \\end{cases} \\qquad d_2: \\begin{cases} x = 0 \\\\ y = 1 + t \\\\ z = t. \\end{cases}$$<p>Chứng minh $d_1, d_2$ chéo nhau, tìm tọa độ chân đường vuông góc chung $H \\in d_1, K \\in d_2$, viết phương trình đường vuông góc chung $\\Delta$ và tính khoảng cách $d(d_1, d_2)$.</p>',
          hints: [
            'Lập $H(1+s, s, 2) \\in d_1$, $K(0, 1+t, t) \\in d_2$ và giải hệ $\\overrightarrow{HK}\\cdot\\vec{u}_1 = 0, \\overrightarrow{HK}\\cdot\\vec{u}_2 = 0$.',
            'Tích hỗn hợp $(\\vec{u}_1, \\vec{u}_2, \\overrightarrow{P_1P_2}) \\neq 0$ chứng tỏ chéo nhau!'
          ],
          rubric: [
            { step: 'Chứng minh $d_1, d_2$ chéo nhau (tích hỗn hợp khác $0$)', pts: 0.4 },
            { step: 'Lập và giải đúng $s = \\frac{1}{3}, t = \\frac{2}{3}$', pts: 0.6 },
            { step: 'Tìm đúng $H(\\frac{4}{3}, \\frac{1}{3}, 2)$, $K(0, \\frac{5}{3}, \\frac{2}{3})$ và PT $\\Delta$', pts: 0.6 },
            { step: 'Tính đúng $d(d_1, d_2) = \\frac{4}{\\sqrt{3}} = \\frac{4\\sqrt{3}}{3}$', pts: 0.4 }
          ],
          solution: '<p>Ta có $P_1(1, 0, 2) \\in d_1, \\vec{u}_1 = (1, 1, 0)$ và $P_2(0, 1, 0) \\in d_2, \\vec{u}_2 = (0, 1, 1)$.</p><p>Vectơ pháp chung $\\vec{n} = \\vec{u}_1 \\wedge \\vec{u}_2 = (1, -1, 1)$ và $\\overrightarrow{P_1P_2} = (-1, 1, -2)$. Tích hỗn hợp $(\\vec{u}_1, \\vec{u}_2, \\overrightarrow{P_1P_2}) = \\vec{n}\\cdot\\overrightarrow{P_1P_2} = -1 - 1 - 2 = -4 \\neq 0$, nên $d_1, d_2$ chéo nhau và khoảng cách là:</p>$$d(d_1, d_2) = \\frac{|\\vec{n}\\cdot\\overrightarrow{P_1P_2}|}{|\\vec{n}|} = \\frac{4}{\\sqrt{3}} = \\frac{4\\sqrt{3}}{3}.$$<p>Đặt $H(1+s, s, 2) \\in d_1$, $K(0, 1+t, t) \\in d_2$, suy ra $\\overrightarrow{HK} = (-1-s, 1+t-s, t-2)$. Điều kiện $\\overrightarrow{HK} \\parallel \\vec{n} = (1, -1, 1)$ là $\\overrightarrow{HK} = k(1, -1, 1)$:</p>$$\\begin{cases} -1 - s = k \\\\ 1 + t - s = -k \\\\ t - 2 = k \\end{cases} \\implies s = -1 - k,\\; t = 2 + k \\implies 4 + 2k = -k \\implies k = -\\frac{4}{3}.$$<p>Vậy $s = \\frac{1}{3}, t = \\frac{2}{3}$, hai chân đường vuông góc chung là $H\\left(\\frac{4}{3}, \\frac{1}{3}, 2\\right)$ và $K\\left(0, \\frac{5}{3}, \\frac{2}{3}\\right)$.</p><p>Đường vuông góc chung $\\Delta$ đi qua $K\\left(0, \\frac{5}{3}, \\frac{2}{3}\\right)$ với VTCP $(1, -1, 1)$: $\\begin{cases} x = r \\\\ y = \\frac{5}{3} - r \\\\ z = \\frac{2}{3} + r. \\end{cases}$</p>'
        },
        {
          number: 3,
          points: 2,
          chapter: 1,
          topic: '§1.3 & §1.6 Hai $2$-phẳng trong $\\mathbb{A}^4$ & Bảo toàn tính song song',
          statement: '<p><strong>a)</strong> Trong $\\mathbb{A}^4$, xét vị trí tương đối của hai $2$-phẳng:</p><ul><li>$M$: đi qua $P(0, 0, 0, 1)$, có phương $\\vec{M} = \\langle \\vec{e}_1(1,0,0,0),\\; \\vec{e}_2(0,1,0,0) \\rangle$;</li><li>$N$: cho bởi hệ phương trình $\\begin{cases} x_3 = 1 \\\\ x_1 - x_2 = 0. \\end{cases}$</li></ul><p>Tính $\\dim(\\vec{M} \\cap \\vec{N})$ và $\\dim(M + N)$.</p><p><strong>b)</strong> Chứng minh mọi đẳng cấu afin $f: \\mathbb{A}^n \\to \\mathbb{A}^n$ đều bảo toàn tính song song và tính chéo nhau của hai phẳng bất kì.</p>',
          hints: [
            'Ở câu a), viết $M$ thành hệ $x_3 = 0, x_4 = 1$, ghép với hệ của $N$ thấy ngay $x_3 = 0$ và $x_3 = 1$ mâu thuẫn ($M \\cap N = \\emptyset$).',
            'Ở câu b), dùng tính chất bảo toàn quan hệ bao hàm $\\vec{\\alpha} \\subset \\vec{\\beta}$ và giao tập hợp của song ánh.'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh $M \\cap N = \\emptyset$ và tìm đúng $\\vec{M} \\cap \\vec{N} = \\langle (1,1,0,0) \\rangle$', pts: 0.7 },
            { step: 'Câu a): Kết luận $M, N$ chéo nhau không hoàn toàn và $\\dim(M + N) = 4$', pts: 0.3 },
            { step: 'Câu b): Chứng minh bảo toàn song song và bảo toàn chéo nhau bằng song ánh $f, \\vec{f}$', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Phương trình tổng quát của $M$ là $\\begin{cases} x_3 = 0 \\\\ x_4 = 1. \\end{cases}$ Ghép với $N: \\begin{cases} x_3 = 1 \\\\ x_1 - x_2 = 0 \\end{cases}$ ta được $0 = 1$ (vô nghiệm), nên $M \\cap N = \\emptyset$.</p><p>Xét phương $\\vec{M}: x_3 = x_4 = 0$ và $\\vec{N}: x_3 = 0, x_1 - x_2 = 0$. Giao $\\vec{M} \\cap \\vec{N}$ cho bởi $x_3 = x_4 = 0, x_1 = x_2$, tức là $\\vec{M} \\cap \\vec{N} = \\langle (1, 1, 0, 0) \\rangle$, có $\\dim(\\vec{M} \\cap \\vec{N}) = 1$.</p><p>Theo công thức số chiều: $\\dim(M + N) = \\dim M + \\dim N - \\dim(\\vec{M} \\cap \\vec{N}) + 1 = 2 + 2 - 1 + 1 = 4$, nên $M + N = \\mathbb{A}^4$. Hai phẳng $M, N$ <strong>chéo nhau không hoàn toàn</strong> (rời nhau nhưng có $1$ phương chung).</p><p><strong>b)</strong> Vì $f$ là đẳng cấu afin nên ánh xạ tuyến tính liên kết $\\vec{f}$ là đẳng cấu tuyến tính:</p><ul><li><em>Song song:</em> $\\alpha \\parallel \\beta \\iff \\vec{\\alpha} \\subset \\vec{\\beta}$ (hoặc $\\vec{\\beta} \\subset \\vec{\\alpha}$) $\\iff \\vec{f}(\\vec{\\alpha}) \\subset \\vec{f}(\\vec{\\beta})$ (hoặc ngược lại) $\\iff f(\\alpha) \\parallel f(\\beta)$.</li><li><em>Chéo nhau:</em> $f(\\alpha) \\cap f(\\beta) = f(\\alpha \\cap \\beta) = \\emptyset$ và $\\vec{f}(\\vec{\\alpha}) \\cap \\vec{f}(\\vec{\\beta}) = \\vec{f}(\\vec{\\alpha} \\cap \\vec{\\beta})$ bảo toàn nguyên vẹn số chiều (nên chéo nhau hoàn toàn hoặc không hoàn toàn đều được bảo toàn).</li></ul>'
        },
        {
          number: 4,
          points: 2,
          chapter: 1,
          topic: '§1.4 & §1.5 Quy tắc kết hợp tâm tỉ cự & Tính lồi của $m$-hộp',
          statement: '<p><strong>a)</strong> Phát biểu và chứng minh quy tắc kết hợp tâm tỉ cự đối với hệ điểm có trọng số $\\{(A_i, \\lambda_i)\\}_{i=1}^k$ ($\\sum_{i=1}^k \\lambda_i \\neq 0$).</p><p><strong>b)</strong> Trong $\\mathbb{A}^n$ thực, chứng minh hình hộp $m$-chiều $\\mathcal{H}(A_0; \\vec{u}_1, \\dots, \\vec{u}_m) = \\{A_0 + \\sum_{i=1}^m t_i\\vec{u}_i \\mid 0 \\le t_i \\le 1\\}$ là một tập lồi có tâm đối xứng $I = A_0 + \\frac{1}{2}\\sum_{i=1}^m \\vec{u}_i$.</p>',
          hints: [
            'Câu a): Tách tổng $\\sum_{i=1}^k \\lambda_i \\overrightarrow{OA_i} = \\sum_{i=1}^r \\lambda_i \\overrightarrow{OA_i} + \\sum_{i=r+1}^k \\lambda_i \\overrightarrow{OA_i}$ rồi thay tổng đầu bằng $\\Lambda_1 \\overrightarrow{OH}$.',
            'Câu b): Với $M, N \\in \\mathcal{H}$ có tham số $t_i, s_i \\in [0, 1]$ thì điểm $(1-\\alpha)M + \\alpha N$ có tham số $(1-\\alpha)t_i + \\alpha s_i \\in [0, 1]$; đối xứng $M\'$ ứng với $1 - t_i \\in [0, 1]$.'
          ],
          rubric: [
            { step: 'Câu a): Phát biểu đúng điều kiện $\\sum_{i=1}^r \\lambda_i \\neq 0$ và chứng minh trọn vẹn', pts: 1.0 },
            { step: 'Câu b): Chứng minh tính lồi và tính đối xứng tâm $I$', pts: 1.0 }
          ],
          solution: '<p><strong>a) Quy tắc kết hợp:</strong> Nếu hệ con $\\{(A_1, \\lambda_1), \\dots, (A_r, \\lambda_r)\\}$ có $\\Lambda = \\sum_{i=1}^r \\lambda_i \\neq 0$ và tâm tỉ cự $H$, thì tâm tỉ cự $G$ của toàn hệ $\\{(A_i, \\lambda_i)\\}_{i=1}^k$ trùng với tâm tỉ cự của hệ thu gọn $\\{(H, \\Lambda), (A_{r+1}, \\lambda_{r+1}), \\dots, (A_k, \\lambda_k)\\}$.</p><p><em>Chứng minh:</em> Chọn gốc $O$ tùy ý. Vì $H$ là tâm tỉ cự của $r$ điểm đầu nên $\\sum_{i=1}^r \\lambda_i \\overrightarrow{OA_i} = \\Lambda \\overrightarrow{OH}$. Suy ra:</p>$$\\sum_{i=1}^k \\lambda_i \\overrightarrow{OA_i} = \\Lambda\\overrightarrow{OH} + \\sum_{i=r+1}^k \\lambda_i \\overrightarrow{OA_i} = \\left(\\sum_{i=1}^k \\lambda_i\\right)\\overrightarrow{OG}.$$<p>Hơn nữa $\\Lambda + \\sum_{i=r+1}^k \\lambda_i = \\sum_{i=1}^k \\lambda_i \\neq 0$, nên theo tính duy nhất của tâm tỉ cự ta có điều phải chứng minh.</p><p><strong>b)</strong> Lấy $M, N \\in \\mathcal{H}$ ứng với $t_i, s_i \\in [0, 1]$ ($i = 1, \\dots, m$). Với mọi $\\alpha \\in [0, 1]$, điểm $X$ trên đoạn $MN$ thỏa:</p>$$\\overrightarrow{A_0X} = (1-\\alpha)\\overrightarrow{A_0M} + \\alpha\\overrightarrow{A_0N} = \\sum_{i=1}^m \\bigl[(1-\\alpha)t_i + \\alpha s_i\\bigr]\\vec{u}_i.$$<p>Do $0 \\le t_i, s_i \\le 1$ và $\\alpha \\in [0, 1]$ nên $0 \\le (1-\\alpha)t_i + \\alpha s_i \\le (1-\\alpha) + \\alpha = 1$, suy ra $X \\in \\mathcal{H}$. Vậy $\\mathcal{H}$ là tập lồi.</p><p>Với điểm $M\'$ đối xứng $M$ qua $I = A_0 + \\frac{1}{2}\\sum \\vec{u}_i$, ta có $\\overrightarrow{A_0M\'} = 2\\overrightarrow{A_0I} - \\overrightarrow{A_0M} = \\sum_{i=1}^m (1 - t_i)\\vec{u}_i$. Vì $0 \\le t_i \\le 1 \\iff 0 \\le 1 - t_i \\le 1$ nên $M\' \\in \\mathcal{H}$. Vậy $I$ là tâm đối xứng của $\\mathcal{H}$.</p>'
        },
        {
          number: 5,
          points: 2,
          chapter: 1,
          topic: '§1.8 Đường bậc hai trong $\\mathbb{A}^2$ — Chuẩn tắc & Tương đương afin',
          statement: '<p><strong>a)</strong> Đưa đường bậc hai $(G) : 4x^2 + 4xy + y^2 - 4x - 2y - 3 = 0$ trong $\\mathbb{A}^2$ về dạng chuẩn tắc afin và nêu tên gọi chính xác trong $9$ loại đường bậc hai.</p><p><strong>b)</strong> Chứng minh hai siêu mặt bậc hai trong $\\mathbb{A}^n$ tương đương afin khi và chỉ khi chúng có cùng loại chuẩn tắc.</p>',
          hints: [
            'Nhóm $4x^2 + 4xy + y^2 - 4x - 2y - 3 = (2x + y)^2 - 2(2x + y) - 3 = (2x + y - 1)^2 - 4 = 0$.',
            'Câu b): Dùng tính chất nhóm của $\\mathbf{GA}(\\mathbb{A}^n)$ kết hợp định luật quán tính Sylvester cho ma trận tương đẳng $B^*AB$.'
          ],
          rubric: [
            { step: 'Câu a): Hoàn thành bình phương đúng $(2x+y-1)^2 - 4 = 0$, đổi mục tiêu đưa về $X_1^2 - 1 = 0$', pts: 0.7 },
            { step: 'Câu a): Kết luận đúng: dạng I ($r=1, k=1$), cặp đường thẳng thực song song', pts: 0.3 },
            { step: 'Câu b): Chứng minh đủ cả hai chiều ($\\Leftarrow$ và $\\Rightarrow$)', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Biến đổi phương trình:</p>$$(2x + y)^2 - 2(2x + y) - 3 = 0 \\iff (2x + y - 1)^2 - 4 = 0 \\iff \\left(\\frac{2x + y - 1}{2}\\right)^2 - 1 = 0.$$<p>Đặt phép đổi mục tiêu afin $\\begin{cases} X_1 = x + \\frac{1}{2}y - \\frac{1}{2} \\\\ X_2 = y \\end{cases}$ (định thức $\\det = 1 \\neq 0$), ta thu được dạng chuẩn tắc:</p>$$X_1^2 - 1 = 0.$$<p>Đường $(G)$ thuộc dạng chuẩn tắc I ($r=1, k=1$), là <strong>cặp đường thẳng thực song song</strong> ($2x + y - 3 = 0$ và $2x + y + 1 = 0$).</p><p><strong>b)</strong> Hai siêu mặt gọi là cùng loại nếu đưa được về cùng một phương trình chuẩn tắc $\\mathcal{C}$:</p><ul><li><em>Chiều đảo ($\\Leftarrow$):</em> Nếu $f, g \\in \\mathbf{GA}$ lần lượt đưa $(S_1), (S_2)$ về cùng $\\mathcal{C}$ thì $g^{-1}\\circ f \\in \\mathbf{GA}$ biến $(S_1)$ thành $(S_2)$, nên chúng tương đương afin.</li><li><em>Chiều thuận ($\\Rightarrow$):</em> Nếu $h \\in \\mathbf{GA}$ biến $(S_1)$ thành $(S_2)$ và $f_1$ đưa $(S_1)$ về chuẩn tắc $\\mathcal{C}_1$, thì $f_1\\circ h^{-1}$ đưa $(S_2)$ về chính $\\mathcal{C}_1$. Vì phép tương đẳng $B^*AB$ bảo toàn hạng $r$ và cặp chỉ số quán tính (Sylvester), cũng như hạng của ma trận mở rộng $\\tilde{A}$ bất biến, nên $(S_1)$ và $(S_2)$ bắt buộc cùng loại.</li></ul>'
        }
      ]
    },

    /* =========================================================
       ĐỀ MINH HỌA #5: ĐỀ TỔNG LỰC 90 PHÚT KHÓA SỔ
       ========================================================= */
    {
      id: 'exam-mock-5',
      title: 'Đề minh họa #5 — Siêu cầu $\\mathbb{E}^4$, Paraboloit & Chéo hóa trị riêng bội',
      badge: 'Đề tổng lực #5',
      durationMinutes: 90,
      source: 'Biên soạn theo cấu trúc Kỳ 1 (25.26) & Đề minh họa Azota',
      description: 'Đề tổng hợp khóa sổ 90 phút gồm 5 bài × 2 điểm: siêu cầu & siêu phẳng đẳng phương trong $\\mathbb{E}^4$, hình chiếu vuông góc $\\mathbb{E}^4$, mặt paraboloit hypebolic bằng Lagrange $\\mathbb{A}^3$, phép afin & bất biến tỉ số đơn $\\mathbb{A}^2$, và chéo hóa trực giao trị riêng bội trong $\\mathbb{E}^3$.',
      problems: [
        {
          number: 1,
          points: 2,
          chapter: 2,
          topic: '§2.10 Siêu cầu, Siêu tiếp diện & Siêu phẳng đẳng phương trong $\\mathbb{E}^4$',
          statement: '<p>Trong không gian Euclid $\\mathbb{E}^4$ với mục tiêu trực chuẩn, cho hai siêu cầu:</p>$$(S_1): x_1^2+x_2^2+x_3^2+x_4^2 - 2x_1 - 8 = 0, \\qquad (S_2): x_1^2+x_2^2+x_3^2+x_4^2 - 6x_1 - 4x_2 + 8 = 0.$$<p><strong>a)</strong> Xác định tâm, bán kính và vị trí tương đối của $(S_1), (S_2)$.</p><p><strong>b)</strong> Lập phương trình siêu tiếp diện của $(S_1)$ tại $M_0(1, 0, 3, 0) \\in (S_1)$ và siêu phẳng đẳng phương $(H)$ của $(S_1), (S_2)$.</p>',
          hints: [
            'Hoàn thành bình phương để đọc $I_1(1,0,0,0), R_1 = 3$ và $I_2(3,2,0,0), R_2 = \\sqrt{5}$.',
            'Siêu tiếp diện tại $M_0$: $\\overrightarrow{I_1M_0}\\cdot\\overrightarrow{M_0M} = 0$. Siêu phẳng đẳng phương: $(S_1) - (S_2) = 0$.'
          ],
          rubric: [
            { step: 'Tìm đúng $I_1, R_1, I_2, R_2$ và chứng minh cắt nhau ($|R_1-R_2| < I_1I_2 < R_1+R_2$)', pts: 1.0 },
            { step: 'Viết đúng siêu tiếp diện $x_3 = 3$', pts: 0.5 },
            { step: 'Viết đúng siêu phẳng đẳng phương $x_1 + x_2 - 4 = 0$ và nhận xét vuông góc $I_1I_2$', pts: 0.5 }
          ],
          solution: '<p><strong>a)</strong> Đưa hai phương trình về dạng chuẩn:</p><ul><li>$(S_1): (x_1 - 1)^2 + x_2^2 + x_3^2 + x_4^2 = 9 \\implies I_1(1, 0, 0, 0),\\; R_1 = 3$.</li><li>$(S_2): (x_1 - 3)^2 + (x_2 - 2)^2 + x_3^2 + x_4^2 = 5 \\implies I_2(3, 2, 0, 0),\\; R_2 = \\sqrt{5}$.</li></ul><p>Khoảng cách hai tâm là $I_1I_2 = \\sqrt{2^2 + 2^2} = 2\\sqrt{2} \\approx 2{,}83$. Vì $3 - \\sqrt{5} \\approx 0{,}76 &lt; 2\\sqrt{2} &lt; 3 + \\sqrt{5} \\approx 5{,}24$, nên <strong>$(S_1)$ và $(S_2)$ cắt nhau</strong> (theo một mặt cầu $2$-chiều).</p><p><strong>b)</strong> Kiểm tra $M_0(1, 0, 3, 0)$: $(1-1)^2 + 0 + 3^2 + 0 = 9$ nên $M_0 \\in (S_1)$. Ta có $\\overrightarrow{I_1M_0} = (0, 0, 3, 0)$, do đó siêu tiếp diện tại $M_0$ là:</p>$$0(x_1-1) + 0x_2 + 3(x_3-3) + 0x_4 = 0 \\iff x_3 = 3.$$<p>Hệ số bậc hai của $(S_1)$ và $(S_2)$ đều bằng $1$, trừ vế theo vế ta được siêu phẳng đẳng phương $(H)$:</p>$$(S_1) - (S_2) = 0 \\iff 4x_1 + 4x_2 - 16 = 0 \\iff x_1 + x_2 - 4 = 0.$$<p>(Vectơ pháp tuyến $(1, 1, 0, 0)$ cùng phương với $\\overrightarrow{I_1I_2} = (2, 2, 0, 0)$, nên $(H) \\perp I_1I_2$ ✓.)</p>'
        },
        {
          number: 2,
          points: 2,
          chapter: 2,
          topic: '§2.4 Hình chiếu vuông góc & Khoảng cách trong $\\mathbb{E}^4$',
          statement: '<p>Trong $\\mathbb{E}^4$ với mục tiêu trực chuẩn, cho điểm $M(2, 0, 4, 0)$ và $2$-phẳng $(P)$:</p>$$\\begin{cases} x_1 + x_2 - x_3 + x_4 = 0 \\\\ 2x_1 + x_3 + x_4 = 4. \\end{cases}$$<p>Tìm tọa độ hình chiếu vuông góc $H$ của $M$ lên $(P)$ và tính khoảng cách $d(M, P)$.</p>',
          hints: [
            'Dùng bù vuông góc $\\vec{P}^\\perp = \\langle \\vec{n}_1(1, 1, -1, 1),\\; \\vec{n}_2(2, 0, 1, 1) \\rangle$.',
            'Giải hệ $4t_1 + 2t_2 = 2$, $2t_1 + 6t_2 = -4$ được $t_1 = 1, t_2 = -1$.'
          ],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$ và đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$', pts: 0.6 },
            { step: 'Lập và giải đúng hệ $t_1 = 1, t_2 = -1$', pts: 0.7 },
            { step: 'Tìm đúng $H(1, 1, 2, 0)$ và $d(M, P) = \\sqrt{6}$', pts: 0.7 }
          ],
          solution: '<p>Hai vectơ pháp tuyến là $\\vec{n}_1 = (1, 1, -1, 1)$ và $\\vec{n}_2 = (2, 0, 1, 1)$ (độc lập tuyến tính). Ta tính:</p>$$\\vec{n}_1^2 = 4, \\quad \\vec{n}_2^2 = 6, \\quad \\vec{n}_1\\cdot\\vec{n}_2 = 2 + 0 - 1 + 1 = 2,$$<p>$$\\vec{n}_1\\cdot M = 2 + 0 - 4 + 0 = -2, \\qquad \\vec{n}_2\\cdot M = 4 + 0 + 4 + 0 = 8.$$<p>Thế $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ vào hệ $(P)$:</p>$$\\begin{cases} 4t_1 + 2t_2 = 0 - (-2) = 2 \\\\ 2t_1 + 6t_2 = 4 - 8 = -4 \\end{cases} \\iff \\begin{cases} 2t_1 + t_2 = 1 \\\\ t_1 + 3t_2 = -2 \\end{cases} \\iff \\begin{cases} t_1 = 1 \\\\ t_2 = -1. \\end{cases}$$<p>Do đó $H = M + \\vec{n}_1 - \\vec{n}_2 = (1, 1, 2, 0)$. Kiểm tra: $1+1-2+0 = 0$ ✓; $2+2+0 = 4$ ✓.</p><p>Khoảng cách là $d(M, P) = |\\overrightarrow{MH}| = \\sqrt{(-1)^2 + 1^2 + (-2)^2 + 0^2} = \\sqrt{6}$.</p>'
        },
        {
          number: 3,
          points: 2,
          chapter: 1,
          topic: '§1.8 Chuẩn tắc afin Lagrange & Vị trí đường thẳng với mặt bậc hai',
          statement: '<p>Trong không gian afin $\\mathbb{A}^3$, cho mặt bậc hai $(S)$:</p>$$x_1^2 + 2x_1x_2 + 2x_2x_3 - x_3^2 + 2x_3 - 2 = 0.$$<p><strong>a)</strong> Đưa $(S)$ về dạng chuẩn tắc afin, chỉ rõ dạng (I, II hay III), tham số $(r, k)$ và tên gọi.</p><p><strong>b)</strong> Xét vị trí tương đối giữa $(S)$ và đường thẳng $(d)$ đi qua $A(-1, 0, 1)$ có vectơ chỉ phương $\\vec{u} = (0, 1, 0)$.</p>',
          hints: [
            'Hoàn thành bình phương theo $x_1$: $(x_1 + x_2)^2 - x_2^2 + 2x_2x_3 - x_3^2 + 2x_3 - 2 = (x_1 + x_2)^2 - (x_2 - x_3)^2 + 2(x_3 - 1) = 0$.',
            'Câu b): thế tham số $(-1, t, 1)$ vào phương trình $(S)$ thu được đẳng thức đồng nhất $0 = 0$.'
          ],
          rubric: [
            { step: 'Câu a): Hoàn thành bình phương đúng và đổi mục tiêu đưa về $X_1^2 - X_2^2 + 2X_3 = 0$', pts: 0.9 },
            { step: 'Câu a): Kết luận dạng III, $r = 2, k = 1$, mặt paraboloit hypebolic (yên ngựa)', pts: 0.3 },
            { step: 'Câu b): Thế tham số đúng và kết luận $(d) \\subset (S)$ (đường sinh thẳng)', pts: 0.8 }
          ],
          solution: '<p><strong>a)</strong> Hoàn thành bình phương lần lượt theo $x_1$ và $x_2$:</p>$$x_1^2 + 2x_1x_2 + 2x_2x_3 - x_3^2 + 2x_3 - 2 = (x_1 + x_2)^2 - (x_2^2 - 2x_2x_3 + x_3^2) + 2(x_3 - 1) = (x_1 + x_2)^2 - (x_2 - x_3)^2 + 2(x_3 - 1) = 0.$$<p>Đặt phép đổi mục tiêu afin $\\begin{cases} X_1 = x_1 + x_2 \\\\ X_2 = x_2 - x_3 \\\\ X_3 = x_3 - 1 \\end{cases}$ (định thức $\\det = 1 \\neq 0$), ta thu được:</p>$$X_1^2 - X_2^2 + 2X_3 = 0.$$<p>Đây là <strong>dạng chuẩn tắc III</strong> với <strong>$r = 2, k = 1$</strong>, tên gọi là <strong>mặt paraboloit hypebolic</strong> (mặt yên ngựa).</p><p><strong>b)</strong> Phương trình tham số của $(d)$ là $(x_1, x_2, x_3) = (-1, t, 1)$ ($t \\in \\mathbb{R}$). Thế trực tiếp vào biểu thức $(x_1 + x_2)^2 - (x_2 - x_3)^2 + 2(x_3 - 1)$:</p>$$(-1 + t)^2 - (t - 1)^2 + 2(1 - 1) = 0 \\quad (\\forall t \\in \\mathbb{R}).$$<p>Phương trình nghiệm đúng với mọi $t \\in \\mathbb{R}$. Vậy <strong>$(d)$ nằm hoàn toàn trên $(S)$</strong> ($(d)$ là một đường sinh thẳng của mặt yên ngựa $(S)$).</p>'
        },
        {
          number: 4,
          points: 2,
          chapter: 1,
          topic: '§1.5, §1.6 & §1.7 Phép biến đổi afin trong $\\mathbb{A}^2$ & Bất biến tỉ số đơn',
          statement: '<p><strong>a)</strong> Trong $\\mathbb{A}^2$, tìm phương trình phép biến đổi afin $f$ biến $A(1, 0), B(2, 1), C(0, 2)$ lần lượt thành $A\'(2, 1), B\'(4, 3), C\'(1, 5)$ và tìm điểm bất động (nếu có) của $f$.</p><p><strong>b)</strong> Chứng minh mọi phép biến đổi afin $f : \\mathbb{A}^n \\to \\mathbb{A}^n$ bảo toàn tỉ số đơn $(MPQ)$ của $3$ điểm thẳng hàng ($M \\neq Q$).</p>',
          hints: [
            'Lập $U = [\\overrightarrow{AB}\\; \\overrightarrow{AC}] = \\begin{pmatrix} 1 &amp; -1 \\\\ 1 &amp; 2 \\end{pmatrix}$, $U\' = [\\overrightarrow{A\'B\'}\\; \\overrightarrow{A\'C\'}] = \\begin{pmatrix} 2 &amp; -1 \\\\ 2 &amp; 4 \\end{pmatrix}$ rồi tính $B = U\'U^{-1}$.',
            'Câu b): Từ $\\overrightarrow{MP} = k\\overrightarrow{MQ}$, tác động ánh xạ tuyến tính liên kết $\\vec{f}$ lên hai vế.'
          ],
          rubric: [
            { step: 'Câu a): Tính đúng $\\det U = 3 \\neq 0$, ma trận $B = \\frac{1}{3}\\begin{pmatrix} 5 &amp; 1 \\\\ 0 &amp; 6 \\end{pmatrix}$ và $[b] = \\left(\\frac{1}{3}, 1\\right)^T$', pts: 0.8 },
            { step: 'Câu a): Giải đúng điểm bất động duy nhất $F(0, -1)$', pts: 0.4 },
            { step: 'Câu b): Chứng minh $(f(M)f(P)f(Q)) = (MPQ)$ và nêu rõ $f(M) \\neq f(Q)$ do $f$ đơn ánh', pts: 0.8 }
          ],
          solution: '<p><strong>a)</strong> Ta có $U = \\begin{pmatrix} 1 &amp; -1 \\\\ 1 &amp; 2 \\end{pmatrix}$ ($\\det U = 3 \\neq 0$) và $U\' = \\begin{pmatrix} 2 &amp; -1 \\\\ 2 &amp; 4 \\end{pmatrix}$. Nghịch đảo $U^{-1} = \\frac{1}{3}\\begin{pmatrix} 2 &amp; 1 \\\\ -1 &amp; 1 \\end{pmatrix}$:</p>$$B = U\'U^{-1} = \\frac{1}{3}\\begin{pmatrix} 5 &amp; 1 \\\\ 0 &amp; 6 \\end{pmatrix} = \\begin{pmatrix} \\frac{5}{3} &amp; \\frac{1}{3} \\\\ 0 &amp; 2 \\end{pmatrix}, \\qquad [b] = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} - B\\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{3} \\\\ 1 \\end{pmatrix}.$$<p>Vậy $f: \\begin{cases} x\' = \\frac{5}{3}x + \\frac{1}{3}y + \\frac{1}{3} \\\\ y\' = 2y + 1. \\end{cases}$ (Kiểm tra: $f(B)=(4,3)$, $f(C)=(1,5)$ ✓; $\\det B = \\frac{10}{3} \\neq 0$.)</p><p>Điểm bất động $f(F) = F$: $\\begin{cases} \\frac{5}{3}x + \\frac{1}{3}y + \\frac{1}{3} = x \\\\ 2y + 1 = y \\end{cases} \\iff \\begin{cases} y = -1 \\\\ \\frac{2}{3}x = 0 \\end{cases} \\iff F(0, -1)$.</p><p><strong>b)</strong> Giả sử $M, P, Q$ thẳng hàng với $M \\neq Q$ và $(MPQ) = k$, tức $\\overrightarrow{MP} = k\\overrightarrow{MQ}$. Tác động ánh xạ tuyến tính liên kết $\\vec{f}$ vào hai vế:</p>$$\\overrightarrow{f(M)f(P)} = \\vec{f}(\\overrightarrow{MP}) = \\vec{f}(k\\overrightarrow{MQ}) = k\\,\\vec{f}(\\overrightarrow{MQ}) = k\\,\\overrightarrow{f(M)f(Q)}.$$<p>Vì $f$ là phép biến đổi afin (đơn ánh) và $M \\neq Q$ nên $f(M) \\neq f(Q)$, kéo theo $f(M), f(P), f(Q)$ thẳng hàng và $(f(M)f(P)f(Q)) = k = (MPQ)$.</p>'
        },
        {
          number: 5,
          points: 2,
          chapter: 2,
          topic: '§2.9 Chéo hóa trực giao trị riêng bội $2$ trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, cho mặt bậc hai $(S)$:</p>$$2x_1^2 + 2x_2^2 + 2x_3^2 + 2x_1x_2 + 2x_1x_3 + 2x_2x_3 - 2x_1 + 2x_2 - 2 = 0.$$<p>Đưa $(S)$ về phương trình chính tắc bằng phép biến đổi trực chuẩn (nêu rõ mục tiêu trực chuẩn mới), gọi tên mặt bậc hai và chỉ ra một trục đối xứng (trục quay) của $(S)$.</p>',
          hints: [
            'Ma trận $A = \\begin{pmatrix} 2 &amp; 1 &amp; 1 \\\\ 1 &amp; 2 &amp; 1 \\\\ 1 &amp; 1 &amp; 2 \\end{pmatrix}$ có trị riêng đơn $\\lambda_1 = 4$ và trị riêng bội $2$: $\\lambda_2 = \\lambda_3 = 1$.',
            'Nhớ trực giao hóa hai vectơ riêng trong không gian con $\\ker(A - I) : x_1 + x_2 + x_3 = 0$.'
          ],
          rubric: [
            { step: 'Tìm đúng tâm $I(1, -1, 0)$ và hằng số $f(I) = -4$', pts: 0.5 },
            { step: 'Tìm đúng trị riêng $\\lambda_1 = 4$, $\\lambda_2 = \\lambda_3 = 1$', pts: 0.5 },
            { step: 'Xây dựng đúng cơ sở trực chuẩn $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$', pts: 0.6 },
            { step: 'Viết đúng chính tắc $z_1^2 + \\frac{z_2^2}{4} + \\frac{z_3^2}{4} = 1$ (elipxoit tròn xoay) và trục quay qua $I$ chỉ phương $(1,1,1)$', pts: 0.4 }
          ],
          solution: '<p><strong>Bước 1:</strong> Ma trận $A = \\begin{pmatrix} 2 &amp; 1 &amp; 1 \\\\ 1 &amp; 2 &amp; 1 \\\\ 1 &amp; 1 &amp; 2 \\end{pmatrix}$, $[a] = (-1, 1, 0)^T$, $a_0 = -2$.</p><p>Giải hệ tâm $A[x] + [a] = [0]$: $\\begin{cases} 2x_1+x_2+x_3 = 1 \\\\ x_1+2x_2+x_3 = -1 \\\\ x_1+x_2+2x_3 = 0. \\end{cases}$ Cộng 3 PT được $x_1+x_2+x_3 = 0$, trừ lại suy ra $I(1, -1, 0)$. Hằng số mới $f(I) = [a]^*[I] + a_0 = -1 - 1 + 0 - 2 = -4$.</p><p><strong>Bước 2:</strong> Vì $A = I_3 + J$ (mọi phần tử $J$ bằng $1$), các trị riêng là $\\lambda_1 = 4$ (bội $1$) và $\\lambda_2 = \\lambda_3 = 1$ (bội $2$).</p><ul><li>Ứng với $\\lambda_1 = 4$: $\\vec{u}_1 = \\frac{1}{\\sqrt{3}}(1, 1, 1)$.</li><li>Ứng với $\\lambda = 1$ ($x_1 + x_2 + x_3 = 0$): chọn $\\vec{v}_2 = (1, -1, 0)$ và $\\vec{v}_3 = (1, 1, -2)$ (đã trực giao với nhau!), chuẩn hóa được:</li></ul>$$\\vec{u}_2 = \\frac{1}{\\sqrt{2}}(1, -1, 0), \\qquad \\vec{u}_3 = \\frac{1}{\\sqrt{6}}(1, 1, -2).$$<p><strong>Bước 3:</strong> Trong mục tiêu trực chuẩn $\\{I; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$, phương trình chính tắc là:</p>$$4z_1^2 + z_2^2 + z_3^2 = 4 \\iff z_1^2 + \\frac{z_2^2}{4} + \\frac{z_3^2}{4} = 1.$$<p>Vậy $(S)$ là <strong>mặt elipxoit tròn xoay</strong> (vì hai bán trục $b = c = 2$ bằng nhau), nhận đường thẳng qua tâm $I(1, -1, 0)$ có VTCP $(1, 1, 1)$ làm <strong>trục quay</strong>.</p>'
        }
      ]
    }
  ];

  /* Giữ bản sao để Phòng thi thử nạp vào nhóm Cấu trúc 2025, đồng thời vẫn đưa 15 câu vào Bài tập! */
  window.AfinApp.EXTRA_2025_EXAMS = extraExams;
  window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};
  extraExams.forEach(function (ex, exIdx) {
    var mockNo = exIdx + 3;
    ex.problems.forEach(function (pr) {
      var m = String(pr.topic || '').match(/§(\d+\.\d+)/);
      var lessonId = pr.lessonId || (m ? m[1] : (pr.chapter === 2 ? '2.4' : '1.8'));
      var cleanTitle = String(pr.topic || '').replace(/^(?:§[\d.]+\s*(?:,|&)?\s*)+/, '').trim();
      if (!window.AfinApp.LESSON_EXERCISES[lessonId]) window.AfinApp.LESSON_EXERCISES[lessonId] = [];
      window.AfinApp.LESSON_EXERCISES[lessonId].push({
        id: 'mock-moved-' + mockNo + '-' + pr.number,
        format: pr.quickCheck ? 'calc' : 'proof',
        level: 'advanced',
        title: cleanTitle || ('Bài tự luận tổng hợp #' + mockNo + '.' + pr.number),
        source: 'Tách từ Đề luyện cũ #' + mockNo + ' (2.0 điểm)',
        statement: pr.statement,
        quickCheck: pr.quickCheck || null,
        hints: pr.hints || [],
        solution: pr.solution
      });
    });
  });
})();
