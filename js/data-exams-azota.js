/* =========================================================
   3 Đề Minh Họa Bám Sát 100% Form Ảnh "ĐỀ MINH HỌA"
   - Bài 1 (2.0đ): E⁵ — hình chiếu vuông góc điểm M lên 3-phẳng α (2 PT tổng quát)
   - Bài 2 (2.0đ): A² — tìm phương tiệm cận của đường bậc hai (S)
   - Bài 3 (2.0đ): E³ — mục tiêu trực chuẩn & phương trình chính tắc mặt bậc hai (S)
   - Bài 4 (2.0đ): Aⁿ / Eⁿ — chứng minh định lý cấu trúc / số chiều / bảo toàn (a, b)
   - Bài 5 (2.0đ): A² — dựa vào chuẩn tắc afin, phân loại đường bậc hai & tên gọi

   Đồng thời bảo toàn 7 câu cũ (5 câu BT1–BT3 + 2 câu A³ nâng cao) bằng cách
   chuyển sang mục Bài tập (LESSON_EXERCISES) VÀ tab riêng trong "Bài tập Azota".
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  window.AfinApp.EXAMS = window.AfinApp.EXAMS || [];
  window.AfinApp.AZOTA_SETS = window.AfinApp.AZOTA_SETS || [];
  window.AfinApp.AZOTA_PROBLEMS = window.AfinApp.AZOTA_PROBLEMS || [];
  window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};

  var azotaMockExams = [
    /* =========================================================
       ĐỀ MH BÁM ẢNH #1 (GIỮ NGUYÊN — ĐÃ KHỚP 5/5 DẠNG BÀI)
       ========================================================= */
    {
      id: 'exam-azota-1',
      title: 'Đề minh họa bám ảnh #1 — Hypebol, Trụ parabolic & dim(α+β)',
      badge: 'Bám Đề MH #1',
      durationMinutes: 90,
      source: 'Mô phỏng sát 100% khung 5 bài ảnh ĐỀ MINH HỌA gốc',
      description: 'Khớp đúng từng câu 1–5: chiếu vuông góc $\\mathbb{E}^5$, phương tiệm cận $\\mathbb{A}^2$ (2 phương thực), chính tắc mặt trụ parabolic hạng $1$ trong $\\mathbb{E}^3$, chứng minh $\\dim(\\alpha + \\beta)$ và phân loại chuẩn tắc $4$ loại đường bậc hai $r = 1$.',
      azotaSetId: 'dmh-azota-1',
      azotaShort: 'Bám Đề MH #1',
      problems: [
        {
          number: 1,
          points: 2,
          chapter: 2,
          lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc lên 3-phẳng trong $\\mathbb{E}^5$',
          statement: '<p>Trong không gian Euclid $\\mathbb{E}^5$, tìm tọa độ hình chiếu vuông góc $H$ của điểm $M(1; -1; 3; -2; 4)$ trên cái phẳng $\\alpha$ cho bởi hệ phương trình tổng quát:</p>$$\\begin{cases} 2x_1 + x_2 + x_3 - x_4 + x_5 - 6 = 0, \\\\ x_1 + 2x_2 - x_3 + x_4 - 6 = 0. \\end{cases}$$',
          quickCheck: {
            placeholder: 'VD: (1,2,0,1,3)',
            accept: ['(1,2,0,1,3)', '1,2,0,1,3'],
            displayAnswer: '$H(1, 2, 0, 1, 3)$'
          },
          hints: [
            'Hai vectơ pháp tuyến $\\vec{n}_1 = (2, 1, 1, -1, 1)$ và $\\vec{n}_2 = (1, 2, -1, 1, 0)$ độc lập tuyến tính sinh bù vuông góc $\\vec{\\alpha}^\\perp$.',
            'Đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ và giải hệ $8t_1 + 2t_2 = -4$, $2t_1 + 7t_2 = 12$.'
          ],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$ độc lập tuyến tính sinh ra $\\vec{\\alpha}^\\perp$', pts: 0.4 },
            { step: 'Đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ và lập đúng hệ phương trình theo $(t_1, t_2)$', pts: 0.6 },
            { step: 'Giải đúng $t_1 = -1, t_2 = 2$', pts: 0.5 },
            { step: 'Kết luận đúng $H(1, 2, 0, 1, 3)$ và kiểm tra lại hai phương trình', pts: 0.5 }
          ],
          solution: '<p><strong>Bước 1:</strong> Hai vectơ pháp tuyến của hai siêu phẳng xác định $\\alpha$ là $\\vec{n}_1 = (2, 1, 1, -1, 1)$ và $\\vec{n}_2 = (1, 2, -1, 1, 0)$. Vì $\\frac{2}{1} \\neq \\frac{1}{2}$ nên chúng độc lập tuyến tính và $\\vec{\\alpha}^\\perp = \\langle \\vec{n}_1, \\vec{n}_2 \\rangle$.</p><p><strong>Bước 2:</strong> Gọi $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ ($t_1, t_2 \\in \\mathbb{R}$). Ta tính:</p>$$\\vec{n}_1^2 = 8, \\quad \\vec{n}_2^2 = 7, \\quad \\vec{n}_1\\cdot\\vec{n}_2 = 2 + 2 - 1 - 1 = 2,$$$$\\vec{n}_1\\cdot M = 2 - 1 + 3 + 2 + 4 = 10, \\qquad \\vec{n}_2\\cdot M = 1 - 2 - 3 - 2 + 0 = -6.$$<p>Điều kiện $H \\in \\alpha$ cho hệ:</p>$$\\begin{cases} 8t_1 + 2t_2 = 6 - 10 = -4 \\\\ 2t_1 + 7t_2 = 6 - (-6) = 12 \\end{cases} \\iff \\begin{cases} 4t_1 + t_2 = -2 \\\\ 2t_1 + 7t_2 = 12. \\end{cases}$$<p><strong>Bước 3:</strong> Từ phương trình đầu $t_2 = -2 - 4t_1$, thế vào phương trình hai: $-26t_1 = 26 \\iff t_1 = -1$, suy ra $t_2 = 2$.</p><p><strong>Bước 4:</strong> Tọa độ hình chiếu vuông góc là:</p>$$H = M - \\vec{n}_1 + 2\\vec{n}_2 = (1, 2, 0, 1, 3).$$<p><em>Kiểm tra:</em> $2(1)+2+0-1+3 = 6$ ✓; $1+2(2)-0+1 = 6$ ✓. (Khoảng cách $d(M, \\alpha) = \\sqrt{0+9+9+9+1} = 2\\sqrt{7}$.) </p>'
        },
        {
          number: 2,
          points: 2,
          chapter: 1,
          lessonId: '1.8',
          topic: '§1.8 Phương tiệm cận của đường bậc hai trong $\\mathbb{A}^2$ (2 phương thực)',
          statement: '<p>Trong $\\mathbb{A}^2$, hãy tìm tất cả các phương tiệm cận của đường bậc hai $(S)$ có phương trình đối với một mục tiêu afin cho trước là:</p>$$2x^2 + 3xy - 2y^2 - 4x + y + 5 = 0.$$<p>Cho biết đường bậc hai $(S)$ có phải là đường loại có hai phương tiệm cận thực phân biệt hay không và chỉ ra hai vectơ chỉ phương tiệm cận nguyên đơn giản nhất.</p>',
          hints: [
            'Chỉ lấy phần bậc hai thuần nhất $\\varphi(c_1, c_2) = 2c_1^2 + 3c_1c_2 - 2c_2^2 = 0$.',
            'Phân tích nhân tử $(2c_1 - c_2)(c_1 + 2c_2) = 0$.'
          ],
          rubric: [
            { step: 'Nêu đúng phương trình phương tiệm cận $\\varphi(c_1, c_2) = 2c_1^2 + 3c_1c_2 - 2c_2^2 = 0$ ($\\vec{c} \\neq \\vec{0}$)', pts: 0.6 },
            { step: 'Phân tích nhân tử đúng $(2c_1 - c_2)(c_1 + 2c_2) = 0$', pts: 0.6 },
            { step: 'Kết luận đúng 2 phương tiệm cận thực phân biệt $\\vec{c}_1 = (1, 2)$, $\\vec{c}_2 = (2, -1)$', pts: 0.8 }
          ],
          solution: '<p>Vectơ $\\vec{c} = (c_1, c_2) \\neq (0, 0)$ xác định một phương tiệm cận của $(S)$ khi và chỉ khi:</p>$$\\varphi(c_1, c_2) = 2c_1^2 + 3c_1c_2 - 2c_2^2 = 0.$$<p>Phân tích thành nhân tử:</p>$$(2c_1 - c_2)(c_1 + 2c_2) = 0 \\iff c_2 = 2c_1 \\quad \\text{hoặc} \\quad c_1 = -2c_2.$$<p><strong>Kết luận:</strong> $(S)$ có đúng <strong>hai phương tiệm cận thực phân biệt</strong> (thuộc nhóm hypebol hoặc cặp đường thẳng cắt nhau), với hai vectơ chỉ phương nguyên đơn giản nhất là $\\vec{c}_1 = (1, 2)$ và $\\vec{c}_2 = (2, -1)$.</p>'
        },
        {
          number: 3,
          points: 2,
          chapter: 2,
          lessonId: '2.9',
          topic: '§2.9 Chính tắc Ơclit mặt bậc hai trong $\\mathbb{E}^3$ (hạng 1)',
          statement: '<p>Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, cho mặt bậc hai $(S)$ có phương trình:</p>$$4x_1^2 + x_2^2 + 4x_3^2 - 4x_1x_2 + 8x_1x_3 - 4x_2x_3 + 18x_2 - 18x_3 + 9 = 0.$$<p>Hãy tìm mục tiêu trực chuẩn mới sao cho $(S)$ có dạng chính tắc, viết phương trình chính tắc đó và nêu tên gọi của $(S)$.</p>',
          hints: [
            'Phần bậc hai là bình phương đúng $(2x_1 - x_2 + 2x_3)^2$, nên ma trận $A$ hạng $1$ có trị riêng $\\lambda_1 = 9, \\lambda_2 = \\lambda_3 = 0$.',
            'Chọn cơ sở trực chuẩn hữu tỉ: $\\vec{u}_1 = \\frac{1}{3}(2,-1,2)$, $\\vec{u}_2 = \\frac{1}{3}(2,2,-1)$, $\\vec{u}_3 = \\frac{1}{3}(-1,2,2)$.'
          ],
          rubric: [
            { step: 'Lập đúng $A$, tìm đúng trị riêng $\\lambda_1 = 9, \\lambda_2 = \\lambda_3 = 0$', pts: 0.5 },
            { step: 'Tìm đúng cơ sở trực chuẩn $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ ($\\det Q = +1$)', pts: 0.6 },
            { step: 'Chuyển đổi đúng về $9(y_1 - 1)^2 + 18y_2 = 0$, tìm gốc $O\'(\\frac{2}{3}, -\\frac{1}{3}, \\frac{2}{3})$', pts: 0.6 },
            { step: 'Viết đúng chính tắc $z_1^2 = -2z_2$ (hoặc $z_1^2 = 2z_2\'$) và gọi tên mặt trụ parabolic', pts: 0.3 }
          ],
          solution: '<p><strong>Bước 1:</strong> Ma trận phần bậc hai là $A = \\begin{pmatrix} 4 & -2 & 4 \\\\ -2 & 1 & -2 \\\\ 4 & -2 & 4 \\end{pmatrix} = \\vec{v}\\vec{v}^T$ với $\\vec{v} = (2, -1, 2)^T$. Vì $\\operatorname{rank}(A) = 1$ nên các trị riêng là $\\lambda_2 = \\lambda_3 = 0$ và $\\lambda_1 = \\operatorname{tr}(A) = 9$.</p><p><strong>Bước 2:</strong> Chọn cơ sở trực chuẩn gồm các vectơ riêng:</p>$$\\vec{u}_1 = \\frac{1}{3}(2, -1, 2), \\qquad \\vec{u}_2 = \\frac{1}{3}(2, 2, -1), \\qquad \\vec{u}_3 = \\frac{1}{3}(-1, 2, 2).$$<p>Kiểm tra: $\\vec{u}_i \\cdot \\vec{u}_j = \\delta_{ij}$ và $\\det[\\vec{u}_1\\; \\vec{u}_2\\; \\vec{u}_3] = +1$. Phép xoay trục $[x] = Q[y]$ cho $2x_1 - x_2 + 2x_3 = 3y_1$ và $x_2 - x_3 = -y_1 + y_2$.</p><p><strong>Bước 3:</strong> Thay vào phương trình $(S)$:</p>$$9y_1^2 + 18(-y_1 + y_2) + 9 = 0 \\iff 9(y_1 - 1)^2 + 18y_2 = 0.$$<p>Đặt $z_1 = y_1 - 1, z_2 = y_2, z_3 = y_3$, thu được phương trình chính tắc:</p>$$z_1^2 = -2z_2 \\quad \\bigl(\\text{hay } z_1^2 = 2z_2\' \\text{ nếu đổi } \\vec{u}_2\' = -\\vec{u}_2\\bigr).$$<p><strong>Kết luận:</strong> $(S)$ là <strong>mặt trụ parabolic</strong> trong mục tiêu trực chuẩn mới $\\{O\'; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ với $O\'\\left(\\frac{2}{3}, -\\frac{1}{3}, \\frac{2}{3}\\right)$.</p>'
        },
        {
          number: 4,
          points: 2,
          chapter: 1,
          lessonId: '1.3',
          topic: '§1.3 Công thức số chiều $\\dim(\\alpha + \\beta)$ trong $\\mathbb{A}^n$',
          statement: '<p>Trong không gian afin $\\mathbb{A}^n$, cho hai phẳng $\\alpha$ và $\\beta$ lần lượt có phương $\\vec{\\alpha}$ và $\\vec{\\beta}$. Chứng minh rằng:</p><p><strong>a)</strong> $\\alpha \\cap \\beta \\neq \\emptyset \\iff \\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$ với mọi $A \\in \\alpha, B \\in \\beta$.</p><p><strong>b)</strong> Từ đó suy ra công thức $\\dim(\\alpha + \\beta)$ trong cả hai trường hợp $\\alpha$ và $\\beta$ cắt nhau và không cắt nhau.</p>',
          hints: [
            'Câu a): Chiều thuận viết $\\overrightarrow{AB} = \\overrightarrow{AM} + \\overrightarrow{MB}$; chiều đảo tách $\\overrightarrow{AB} = \\vec{u} + \\vec{v}$ rồi dựng $M$ với $\\overrightarrow{AM} = \\vec{u}$.',
            'Câu b): Dùng $\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle$ và công thức Grassmann tuyến tính.'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh đủ hai chiều ($\\Rightarrow$ và $\\Leftarrow$) của tiêu chuẩn giao nhau', pts: 1.0 },
            { step: 'Câu b): Nêu đúng $\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle$', pts: 0.4 },
            { step: 'Câu b): Suy ra đúng cả 2 công thức $\\dim(\\alpha + \\beta)$ (cắt nhau và không cắt nhau)', pts: 0.6 }
          ],
          solution: '<p><strong>a)</strong> Lấy cố định $A \\in \\alpha$ và $B \\in \\beta$.</p><ul><li><em>Chiều thuận ($\\Rightarrow$):</em> Nếu có điểm chung $M \\in \\alpha \\cap \\beta$ thì $\\overrightarrow{AM} \\in \\vec{\\alpha}$ và $\\overrightarrow{MB} = -\\overrightarrow{BM} \\in \\vec{\\beta}$, nên $\\overrightarrow{AB} = \\overrightarrow{AM} + \\overrightarrow{MB} \\in \\vec{\\alpha} + \\vec{\\beta}$.</li><li><em>Chiều đảo ($\\Leftarrow$):</em> Nếu $\\overrightarrow{AB} = \\vec{u} + \\vec{v}$ ($\\vec{u} \\in \\vec{\\alpha}, \\vec{v} \\in \\vec{\\beta}$), dựng $M$ duy nhất sao cho $\\overrightarrow{AM} = \\vec{u} \\in \\vec{\\alpha}$ ($\\Rightarrow M \\in \\alpha$). Khi đó $\\overrightarrow{BM} = \\overrightarrow{BA} + \\overrightarrow{AM} = -\\vec{v} \\in \\vec{\\beta}$ ($\\Rightarrow M \\in \\beta$). Vậy $M \\in \\alpha \\cap \\beta \\neq \\emptyset$.</li></ul><p><strong>b)</strong> Phương của $\\alpha + \\beta$ là $\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle$. Kết hợp công thức Grassmann:</p><ul><li><em>Khi $\\alpha \\cap \\beta \\neq \\emptyset$:</em> $\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$ nên $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha \\cap \\beta)$.</li><li><em>Khi $\\alpha \\cap \\beta = \\emptyset$:</em> $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$ nên $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$.</li></ul>'
        },
        {
          number: 5,
          points: 2,
          chapter: 1,
          lessonId: '1.8',
          topic: '§1.8 Chuẩn tắc afin & Phân loại $4$ đường bậc hai $r = 1$ trong $\\mathbb{A}^2$',
          statement: '<p>Trong không gian afin $\\mathbb{A}^2$, dựa vào phương trình chuẩn tắc afin:</p><p><strong>a)</strong> Đưa đường bậc hai $(G): 9x^2 - 12xy + 4y^2 - 6x + 4y - 8 = 0$ về dạng chuẩn tắc afin và nêu tên gọi chính xác trong $9$ loại đường bậc hai.</p><p><strong>b)</strong> Nêu phương trình chuẩn tắc và tên gọi của đầy đủ $4$ loại đường bậc hai có hạng ma trận phần bậc hai $r = 1$ trong $\\mathbb{A}^2$.</p>',
          hints: [
            'Nhóm $(3x - 2y)^2 - 2(3x - 2y) - 8 = (3x - 2y - 1)^2 - 9 = 0$.',
            'Với $r = 1$: có $x_1^2 - 1 = 0$, $x_1^2 + 1 = 0$, $x_1^2 = 0$, và $x_1^2 - 2x_2 = 0$.'
          ],
          rubric: [
            { step: 'Câu a): Hoàn thành bình phương đúng về $X_1^2 - 1 = 0$ và gọi tên cặp đường thẳng thực song song', pts: 1.0 },
            { step: 'Câu b): Liệt kê chính xác đủ 4 loại có $r = 1$ kèm tên gọi và dạng I/II/III', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Biến đổi phương trình:</p>$$9x^2 - 12xy + 4y^2 - 6x + 4y - 8 = (3x - 2y - 1)^2 - 9 = 0.$$<p>Đặt $\\begin{cases} X_1 = x - \\frac{2}{3}y - \\frac{1}{3} \\\\ X_2 = y \\end{cases}$ ($\\det = 1 \\neq 0$), ta được $X_1^2 - 1 = 0$ — dạng I ($r = 1, k = 1$), <strong>cặp đường thẳng thực song song</strong> ($3x - 2y = 4$ và $3x - 2y = -2$).</p><p><strong>b)</strong> Đầy đủ $4$ loại đường bậc hai ứng với $r = 1$:</p><ul><li>Dạng I ($r=1, k=1$): $X_1^2 - 1 = 0$ — <strong>Cặp đường thẳng thực song song</strong>;</li><li>Dạng I ($r=1, k=0$): $X_1^2 + 1 = 0$ — <strong>Cặp đường thẳng ảo song song</strong>;</li><li>Dạng II ($r=1$): $X_1^2 = 0$ — <strong>Cặp đường thẳng trùng nhau</strong>;</li><li>Dạng III ($r=1, k=1$): $X_1^2 - 2X_2 = 0$ — <strong>Đường parabol</strong>.</li></ul>'
        }
      ]
    },

    /* =========================================================
       ĐỀ MH BÁM ẢNH #2 (MỚI — KHỚP 5/5 FORM ẢNH ĐỀ MINH HỌA)
       ========================================================= */
    {
      id: 'exam-azota-2',
      title: 'Đề minh họa bám ảnh #2 — Parabol, Trị riêng bội & Phân loại r = 2',
      badge: 'Bám Đề MH #2',
      durationMinutes: 90,
      source: 'Mô phỏng sát 100% khung 5 bài ảnh ĐỀ MINH HỌA gốc',
      description: 'Khớp đúng từng câu 1–5: chiếu vuông góc $\\mathbb{E}^5$ ($d = 4$ nguyên đẹp), phương tiệm cận $\\mathbb{A}^2$ (1 phương kép — parabol), chính tắc Ơclit $\\mathbb{E}^3$ trị riêng bội $2$ (hypeboloit tròn xoay), chứng minh song song & $\\dim(\\alpha + \\beta)$ trong $\\mathbb{A}^n$, và phân loại $5$ đường bậc hai $r = 2$.',
      azotaSetId: 'dmh-azota-2',
      azotaShort: 'Bám Đề MH #2',
      problems: [
        {
          number: 1,
          points: 2,
          chapter: 2,
          lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc lên 3-phẳng trong $\\mathbb{E}^5$',
          statement: '<p>Trong không gian Euclid $\\mathbb{E}^5$ với mục tiêu trực chuẩn, tìm tọa độ hình chiếu vuông góc $H$ của điểm $M(2; -1; -1; 3; 2)$ trên cái phẳng $\\alpha$ cho bởi hệ phương trình tổng quát:</p>$$\\begin{cases} x_1 + x_2 + x_3 + x_5 - 4 = 0, \\\\ x_1 - x_2 + x_4 + x_5 - 1 = 0. \\end{cases}$$',
          quickCheck: {
            placeholder: 'VD: (1,2,0,1,1)',
            accept: ['(1,2,0,1,1)', '1,2,0,1,1'],
            displayAnswer: '$H(1, 2, 0, 1, 1)$'
          },
          hints: [
            'Hai vectơ pháp tuyến là $\\vec{n}_1 = (1, 1, 1, 0, 1)$ và $\\vec{n}_2 = (1, -1, 0, 1, 1)$.',
            'Đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$, giải hệ $4t_1 + t_2 = 2$, $t_1 + 4t_2 = -7$.'
          ],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$ độc lập tuyến tính sinh ra $\\vec{\\alpha}^\\perp$', pts: 0.4 },
            { step: 'Đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ và lập đúng hệ $4t_1 + t_2 = 2$, $t_1 + 4t_2 = -7$', pts: 0.6 },
            { step: 'Giải đúng $t_1 = 1, t_2 = -2$', pts: 0.5 },
            { step: 'Kết luận $H(1, 2, 0, 1, 1)$ và kiểm tra lại hai phương trình (tính thêm $d(M, \\alpha) = 4$)', pts: 0.5 }
          ],
          solution: '<p><strong>Bước 1:</strong> Hai vectơ pháp tuyến là $\\vec{n}_1 = (1, 1, 1, 0, 1)$ và $\\vec{n}_2 = (1, -1, 0, 1, 1)$, rõ ràng độc lập tuyến tính nên $\\vec{\\alpha}^\\perp = \\langle \\vec{n}_1, \\vec{n}_2 \\rangle$.</p><p><strong>Bước 2:</strong> Đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$. Tính các tích vô hướng:</p>$$\\vec{n}_1^2 = 4, \\quad \\vec{n}_2^2 = 4, \\quad \\vec{n}_1\\cdot\\vec{n}_2 = 1, \\quad \\vec{n}_1\\cdot M = 2, \\quad \\vec{n}_2\\cdot M = 8.$$<p>Điều kiện $H \\in \\alpha$ cho hệ:</p>$$\\begin{cases} 4t_1 + t_2 = 4 - 2 = 2 \\\\ t_1 + 4t_2 = 1 - 8 = -7. \\end{cases}$$<p><strong>Bước 3:</strong> Từ phương trình đầu $t_2 = 2 - 4t_1$, thế vào phương trình hai: $t_1 + 4(2 - 4t_1) = -7 \\iff -15t_1 = -15 \\iff t_1 = 1$, suy ra $t_2 = -2$.</p><p><strong>Bước 4:</strong> Tọa độ hình chiếu vuông góc là:</p>$$H = M + \\vec{n}_1 - 2\\vec{n}_2 = (2+1-2,\\; -1+1+2,\\; -1+1-0,\\; 3+0-2,\\; 2+1-2) = (1, 2, 0, 1, 1).$$<p><em>Kiểm tra:</em> $1+2+0+1 = 4$ ✓; $1-2+1+1 = 1$ ✓. Khoảng cách $d(M, \\alpha) = |\\overrightarrow{MH}| = \\sqrt{1 + 9 + 1 + 4 + 1} = \\sqrt{16} = 4$.</p>'
        },
        {
          number: 2,
          points: 2,
          chapter: 1,
          lessonId: '1.8',
          topic: '§1.8 Phương tiệm cận của đường bậc hai trong $\\mathbb{A}^2$ (1 phương kép)',
          statement: '<p>Trong $\\mathbb{A}^2$, hãy tìm tất cả các phương tiệm cận của đường bậc hai $(S)$ có phương trình đối với một mục tiêu afin cho trước là:</p>$$4x^2 - 4xy + y^2 + 6x - 3y + 2 = 0.$$<p>Nhận xét số lượng phương tiệm cận thực của $(S)$ và chỉ ra tên nhóm đường bậc hai tương ứng.</p>',
          hints: [
            'Lấy phần bậc hai thuần nhất $\\varphi(c_1, c_2) = 4c_1^2 - 4c_1c_2 + c_2^2 = 0$.',
            'Nhận ra hằng đẳng thức $(2c_1 - c_2)^2 = 0$ cho duy nhất một phương tiệm cận kép.'
          ],
          rubric: [
            { step: 'Nêu đúng phương trình phương tiệm cận $\\varphi(c_1, c_2) = 4c_1^2 - 4c_1c_2 + c_2^2 = 0$ ($\\vec{c} \\neq \\vec{0}$)', pts: 0.7 },
            { step: 'Biến đổi $(2c_1 - c_2)^2 = 0 \\iff c_2 = 2c_1$, tìm vectơ chỉ phương $\\vec{c} = (1, 2)$', pts: 0.8 },
            { step: 'Kết luận đúng có duy nhất 1 phương tiệm cận thực kép (nhóm parabol / cặp ĐT song song hoặc trùng)', pts: 0.5 }
          ],
          solution: '<p>Vectơ $\\vec{c} = (c_1, c_2) \\neq (0, 0)$ xác định một phương tiệm cận của $(S)$ khi và chỉ khi:</p>$$\\varphi(c_1, c_2) = 4c_1^2 - 4c_1c_2 + c_2^2 = 0 \\iff (2c_1 - c_2)^2 = 0 \\iff c_2 = 2c_1.$$<p><strong>Kết luận:</strong> $(S)$ có <strong>duy nhất một phương tiệm cận thực (kép)</strong> với vectơ chỉ phương nguyên đơn giản nhất $\\vec{c} = (1, 2)$. Do đó $(S)$ thuộc nhóm suy biến phương bậc hai ($r = 1$: parabol hoặc cặp đường thẳng song song/trùng nhau).</p>'
        },
        {
          number: 3,
          points: 2,
          chapter: 2,
          lessonId: '2.9',
          topic: '§2.9 Chính tắc Ơclit mặt bậc hai trong $\\mathbb{E}^3$ (trị riêng bội 2)',
          statement: '<p>Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, cho mặt bậc hai $(S)$ có phương trình:</p>$$3x_1^2 + 6x_2^2 + 3x_3^2 + 4x_1x_2 - 8x_1x_3 + 4x_2x_3 + 2x_1 - 8x_2 + 2x_3 - 16 = 0.$$<p>Hãy tìm mục tiêu trực chuẩn sao cho $(S)$ có dạng chính tắc, viết phương trình chính tắc đó và nêu tên gọi của $(S)$.</p>',
          hints: [
            'Ma trận $A = \\begin{pmatrix} 3 & 2 & -4 \\\\ 2 & 6 & 2 \\\\ -4 & 2 & 3 \\end{pmatrix}$ có trị riêng đơn $\\lambda_1 = -2$ và trị riêng bội $2$: $\\lambda_2 = \\lambda_3 = 7$.',
            'Tâm $I(1, 0, 1)$, $f(I) = -14$ và cơ sở trực chuẩn hữu tỉ $\\vec{u}_1 = \\frac{1}{3}(2,-1,2)$, $\\vec{u}_2 = \\frac{1}{3}(2,2,-1)$, $\\vec{u}_3 = \\frac{1}{3}(-1,2,2)$.'
          ],
          rubric: [
            { step: 'Lập $A, [a], a_0$ đúng, tìm đúng tâm $I(1, 0, 1)$ và hằng số $f(I) = -14$', pts: 0.5 },
            { step: 'Tìm đúng trị riêng $\\lambda_1 = -2$ và trị riêng bội $\\lambda_2 = \\lambda_3 = 7$', pts: 0.5 },
            { step: 'Tìm đúng cơ sở trực chuẩn $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ ($\\det Q = +1$)', pts: 0.6 },
            { step: 'Viết đúng chính tắc $\\frac{z_2^2}{2} + \\frac{z_3^2}{2} - \\frac{z_1^2}{7} = 1$ và gọi tên mặt hypeboloit một tầng tròn xoay', pts: 0.4 }
          ],
          solution: '<p><strong>Bước 1:</strong> Ta có $A = \\begin{pmatrix} 3 & 2 & -4 \\\\ 2 & 6 & 2 \\\\ -4 & 2 & 3 \\end{pmatrix}$, $[a] = (1, -4, 1)^T$, $a_0 = -16$. Hệ tâm $A[x] + [a] = [0]$:</p>$$\\begin{cases} 3x_1 + 2x_2 - 4x_3 = -1 \\\\ 2x_1 + 6x_2 + 2x_3 = 4 \\\\ -4x_1 + 2x_2 + 3x_3 = -1 \\end{cases} \\iff I(1, 0, 1).$$<p>Hằng số sau khi tịnh tiến gốc về $I$: $a\'_0 = f(I) = [a]^*[I] + a_0 = 1 + 0 + 1 - 16 = -14$.</p><p><strong>Bước 2:</strong> Xét $A - 7I_3 = \\begin{pmatrix} -4 & 2 & -4 \\\\ 2 & -1 & 2 \\\\ -4 & 2 & -4 \\end{pmatrix}$, rõ ràng có hạng $1$! Do đó $\\lambda_2 = \\lambda_3 = 7$ là trị riêng bội $2$, và trị riêng còn lại là $\\lambda_1 = \\operatorname{tr}(A) - 14 = 12 - 14 = -2$.</p><ul><li>Với $\\lambda_1 = -2$: $\\vec{u}_1 = \\frac{1}{3}(2, -1, 2)$;</li><li>Với $\\lambda = 7$ ($2x_1 - x_2 + 2x_3 = 0$): chọn cặp vectơ riêng trực giao $\\vec{u}_2 = \\frac{1}{3}(2, 2, -1)$ và $\\vec{u}_3 = \\frac{1}{3}(-1, 2, 2)$.</li></ul><p>Kiểm tra $\\vec{u}_i \\cdot \\vec{u}_j = \\delta_{ij}$ và $\\det[\\vec{u}_1\\; \\vec{u}_2\\; \\vec{u}_3] = +1$.</p><p><strong>Bước 3:</strong> Trong mục tiêu trực chuẩn mới $\\{I; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$, phương trình chính tắc là:</p>$$-2z_1^2 + 7z_2^2 + 7z_3^2 - 14 = 0 \\iff \\frac{z_2^2}{2} + \\frac{z_3^2}{2} - \\frac{z_1^2}{7} = 1.$$<p><strong>Kết luận:</strong> $(S)$ là <strong>mặt hypeboloit một tầng tròn xoay</strong> (trục quay qua $I(1, 0, 1)$ có VTCP $(2, -1, 2)$).</p>'
        },
        {
          number: 4,
          points: 2,
          chapter: 1,
          lessonId: '1.3',
          topic: '§1.3 Quan hệ song song & Số chiều $\\dim(\\alpha + \\beta)$ trong $\\mathbb{A}^n$',
          statement: '<p>Trong không gian afin $\\mathbb{A}^n$, cho hai cái phẳng $\\alpha$ và $\\beta$ lần lượt có phương $\\vec{\\alpha}$ và $\\vec{\\beta}$ thỏa mãn $\\vec{\\alpha} \\subseteq \\vec{\\beta}$ (tức $\\alpha$ song song hoặc chứa trong $\\beta$). Chứng minh rằng:</p><p><strong>a)</strong> Nếu $\\alpha \\cap \\beta \\neq \\emptyset$ thì $\\alpha \\subseteq \\beta$ (và suy ra $\\dim(\\alpha + \\beta) = \\dim\\beta$).</p><p><strong>b)</strong> Nếu $\\alpha \\cap \\beta = \\emptyset$ thì $\\dim(\\alpha + \\beta) = \\dim\\beta + 1$.</p>',
          hints: [
            'Câu a): Lấy $I \\in \\alpha \\cap \\beta$, với mọi $M \\in \\alpha$ ta có $\\overrightarrow{IM} \\in \\vec{\\alpha} \\subseteq \\vec{\\beta} \\implies M \\in \\beta$.',
            'Câu b): Lấy $A \\in \\alpha, B \\in \\beta$; dùng $\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle = \\vec{\\beta} \\oplus \\langle \\overrightarrow{AB} \\rangle$.'
          ],
          rubric: [
            { step: 'Câu a): Chứng minh chặt chẽ $M \\in \\alpha \\implies M \\in \\beta$, kết luận $\\alpha \\subseteq \\beta$ và $\\alpha + \\beta = \\beta$', pts: 1.0 },
            { step: 'Câu b): Chứng minh $\\overrightarrow{AB} \\notin \\vec{\\beta}$ (phản chứng) và suy ra $\\dim(\\alpha + \\beta) = \\dim\\beta + 1$', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Giả sử tồn tại $I \\in \\alpha \\cap \\beta$. Với mọi điểm $M \\in \\alpha$, vì $I, M \\in \\alpha$ nên $\\overrightarrow{IM} \\in \\vec{\\alpha}$. Do giả thiết $\\vec{\\alpha} \\subseteq \\vec{\\beta}$ nên $\\overrightarrow{IM} \\in \\vec{\\beta}$. Lại có $I \\in \\beta$ nên suy ra $M \\in \\beta$. Vậy $\\alpha \\subseteq \\beta$.</p><p>Khi đó cái phẳng nhỏ nhất chứa $\\alpha \\cup \\beta$ chính là $\\beta$, tức $\\alpha + \\beta = \\beta$, suy ra $\\dim(\\alpha + \\beta) = \\dim\\beta$.</p><p><strong>b)</strong> Chọn cố định $A \\in \\alpha$ và $B \\in \\beta$. Phương của $\\alpha + \\beta$ là:</p>$$\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle = \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle \\quad (\\text{vì } \\vec{\\alpha} \\subseteq \\vec{\\beta}).$$<p>Ta khẳng định $\\overrightarrow{AB} \\notin \\vec{\\beta}$: thật vậy, nếu $\\overrightarrow{AB} \\in \\vec{\\beta}$ thì $\\overrightarrow{BA} = -\\overrightarrow{AB} \\in \\vec{\\beta}$, kết hợp $B \\in \\beta$ suy ra $A \\in \\beta$, dẫn đến $A \\in \\alpha \\cap \\beta$ (mâu thuẫn $\\alpha \\cap \\beta = \\emptyset$).</p><p>Do đó tổng trên là trực tiếp: $\\overrightarrow{\\alpha + \\beta} = \\vec{\\beta} \\oplus \\langle \\overrightarrow{AB} \\rangle$. Suy ra:</p>$$\\dim(\\alpha + \\beta) = \\dim\\vec{\\beta} + 1 = \\dim\\beta + 1.$$'
        },
        {
          number: 5,
          points: 2,
          chapter: 1,
          lessonId: '1.8',
          topic: '§1.8 Chuẩn tắc afin & Phân loại $5$ đường bậc hai $r = 2$ trong $\\mathbb{A}^2$',
          statement: '<p>Trong không gian afin $\\mathbb{A}^2$, dựa vào phương trình chuẩn tắc afin:</p><p><strong>a)</strong> Đưa hai đường bậc hai sau về dạng chuẩn tắc afin và nêu tên gọi chính xác của từng đường:</p>$$(G_1): 2x^2 + 2xy + y^2 - 2x - 2y = 0, \\qquad (G_2): x^2 - 4y^2 - 2x + 8y - 3 = 0.$$<p><strong>b)</strong> Nêu phương trình chuẩn tắc và tên gọi của đầy đủ $5$ loại đường bậc hai có hạng ma trận phần bậc hai $r = 2$ (có tâm duy nhất) trong $\\mathbb{A}^2$.</p>',
          hints: [
            '$(G_1)$: nhóm $(x + y - 1)^2 + x^2 - 1 = 0$; $(G_2)$: nhóm $(x - 1)^2 - 4(y - 1)^2 = 0$.',
            'Với $r = 2$: có 3 loại dạng I ($x_1^2+x_2^2-1$, $x_1^2+x_2^2+1$, $x_1^2-x_2^2-1$) và 2 loại dạng II ($x_1^2+x_2^2$, $x_1^2-x_2^2$).'
          ],
          rubric: [
            { step: 'Câu a): Chuẩn tắc đúng $(G_1) \\to X_1^2+X_2^2-1=0$ (elip thực) và $(G_2) \\to Y_1^2-Y_2^2=0$ (cặp ĐT thực cắt nhau)', pts: 1.0 },
            { step: 'Câu b): Liệt kê đủ và chính xác cả 5 loại đường bậc hai $r = 2$ kèm dạng I/II và $(r, k)$', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong></p><ul><li>Với $(G_1)$: $2x^2 + 2xy + y^2 - 2x - 2y = (x + y - 1)^2 + x^2 - 1 = 0$. Đặt $\\begin{cases} X_1 = x + y - 1 \\\\ X_2 = x \\end{cases}$ ($\\det = -1 \\neq 0$), được $X_1^2 + X_2^2 - 1 = 0$ — dạng I ($r=2, k=2$), <strong>đường elip (thực)</strong>.</li><li>Với $(G_2)$: $x^2 - 4y^2 - 2x + 8y - 3 = (x - 1)^2 - 4(y - 1)^2 = 0$. Đặt $\\begin{cases} Y_1 = x - 1 \\\\ Y_2 = 2(y - 1) \\end{cases}$ ($\\det = 2 \\neq 0$), được $Y_1^2 - Y_2^2 = 0$ — dạng II ($r=2, k=1$), <strong>cặp đường thẳng thực cắt nhau</strong>.</li></ul><p><strong>b)</strong> Đầy đủ $5$ loại đường bậc hai trong $\\mathbb{A}^2$ có $r = 2$:</p><ul><li>Dạng I ($r=2, k=2$): $X_1^2 + X_2^2 - 1 = 0$ — <strong>Elip thực</strong>;</li><li>Dạng I ($r=2, k=0$): $X_1^2 + X_2^2 + 1 = 0$ — <strong>Elip ảo</strong> (tập thực $\\emptyset$);</li><li>Dạng I ($r=2, k=1$): $X_1^2 - X_2^2 - 1 = 0$ — <strong>Hypebol</strong>;</li><li>Dạng II ($r=2, k=2$): $X_1^2 + X_2^2 = 0$ — <strong>Cặp đường thẳng ảo cắt nhau</strong> (1 điểm thực);</li><li>Dạng II ($r=2, k=1$): $X_1^2 - X_2^2 = 0$ — <strong>Cặp đường thẳng thực cắt nhau</strong>.</li></ul>'
        }
      ]
    },

    /* =========================================================
       ĐỀ MH BÁM ẢNH #3 (TÙY CHỈNH P2 & P5 CHO KHỚP 5/5 ẢNH ĐỀ MH)
       ========================================================= */
    {
      id: 'exam-azota-3',
      title: 'Đề minh họa bám ảnh #3 — Elip, 3 trị riêng phân biệt & 9 loại A²',
      badge: 'Bám Đề MH #3',
      durationMinutes: 90,
      source: 'Mô phỏng sát 100% khung 5 bài ảnh ĐỀ MINH HỌA gốc (mức nâng cao)',
      description: 'Khớp đúng từng câu 1–5: chiếu vuông góc $\\mathbb{E}^5$, phương tiệm cận $\\mathbb{A}^2$ (0 phương thực — elip), chéo hóa trực giao $3$ trị riêng phân biệt hữu tỉ ($4, -2, 1$) trong $\\mathbb{E}^3$, chứng minh đồng dạng bảo toàn góc đường–mặt / $2$ siêu phẳng & diện tích $k^2$, và phân loại parabol / điểm đơn trong $9$ loại.',
      azotaSetId: 'dmh-azota-3',
      azotaShort: 'Bám Đề MH #3',
      problems: [
        {
          number: 1,
          points: 2,
          chapter: 2,
          lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc & Khoảng cách trong $\\mathbb{E}^5$',
          statement: '<p>Trong $\\mathbb{E}^5$ với mục tiêu trực chuẩn, tìm tọa độ hình chiếu vuông góc $H$ của điểm $M(-2, 1, 1, -2, -3)$ lên $3$-phẳng $\\alpha$ và tính $d(M, \\alpha)$:</p>$$\\begin{cases} x_1 + x_2 + x_3 + x_4 = 4, \\\\ x_1 - x_2 + x_4 + x_5 = 1. \\end{cases}$$',
          quickCheck: {
            placeholder: 'VD: (1,0,2,1,-1)',
            accept: ['(1,0,2,1,-1)', '1,0,2,1,-1'],
            displayAnswer: '$H(1, 0, 2, 1, -1)$'
          },
          hints: [
            'Lấy $\\vec{n}_1 = (1,1,1,1,0)$ và $\\vec{n}_2 = (1,-1,0,1,1)$, tính $\\vec{n}_1^2 = 4, \\vec{n}_2^2 = 4, \\vec{n}_1\\cdot\\vec{n}_2 = 1$.',
            'Giải hệ $4t_1 + t_2 = 6$, $t_1 + 4t_2 = 9$ được $t_1 = 1, t_2 = 2$.'
          ],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$ và đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$', pts: 0.5 },
            { step: 'Lập và giải đúng $t_1 = 1, t_2 = 2$', pts: 0.7 },
            { step: 'Tìm đúng $H(1, 0, 2, 1, -1)$ và tính $d(M, \\alpha) = 2\\sqrt{6}$', pts: 0.8 }
          ],
          solution: '<p>Hai vectơ pháp tuyến là $\\vec{n}_1 = (1, 1, 1, 1, 0)$ và $\\vec{n}_2 = (1, -1, 0, 1, 1)$, ta có $\\vec{n}_1^2 = 4$, $\\vec{n}_2^2 = 4$, $\\vec{n}_1\\cdot\\vec{n}_2 = 1$, $\\vec{n}_1\\cdot M = -2$ và $\\vec{n}_2\\cdot M = -8$.</p><p>Thế $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ vào hệ $\\alpha$:</p>$$\\begin{cases} 4t_1 + t_2 = 6 \\\\ t_1 + 4t_2 = 9 \\end{cases} \\iff \\begin{cases} t_1 = 1 \\\\ t_2 = 2. \\end{cases}$$<p>Vậy $H = M + \\vec{n}_1 + 2\\vec{n}_2 = (1, 0, 2, 1, -1)$ (kiểm tra: $1+0+2+1=4$ ✓; $1-0+1-1=1$ ✓) và $d(M, \\alpha) = \\sqrt{9+1+1+9+4} = 2\\sqrt{6}$.</p>'
        },
        {
          number: 2,
          points: 2,
          chapter: 1,
          lessonId: '1.8',
          topic: '§1.8 Phương tiệm cận của đường bậc hai trong $\\mathbb{A}^2$ (vô nghiệm thực)',
          statement: '<p>Trong $\\mathbb{A}^2$, hãy tìm phương tiệm cận (trên $\\mathbb{R}$) của đường bậc hai $(S)$ có phương trình đối với một mục tiêu afin cho trước là:</p>$$2x^2 - 2xy + 5y^2 + 4x - 2y - 7 = 0.$$<p>Từ kết quả đó, cho biết $(S)$ có thể thuộc những loại nào trong $9$ loại đường bậc hai afin thực?</p>',
          hints: [
            'Xét phần bậc hai thuần nhất $\\varphi(c_1, c_2) = 2c_1^2 - 2c_1c_2 + 5c_2^2 = 0$ với $(c_1, c_2) \\neq (0, 0)$.',
            'Nhóm bình phương $2\\left(c_1 - \\frac{1}{2}c_2\\right)^2 + \\frac{9}{2}c_2^2 = 0$ (hoặc xét $\\Delta\' = -9 < 0$).'
          ],
          rubric: [
            { step: 'Lập đúng $\\varphi(c_1, c_2) = 2c_1^2 - 2c_1c_2 + 5c_2^2 = 0$ ($\\vec{c} \\neq \\vec{0}$)', pts: 0.7 },
            { step: 'Chứng minh chỉ có nghiệm tầm thường $\\vec{c} = \\vec{0}$ ($\\Delta\' < 0$ hoặc dạng xác định dương)', pts: 0.8 },
            { step: 'Kết luận $(S)$ không có phương tiệm cận thực, chỉ có thể là elip thực, elip ảo hoặc cặp ĐT ảo cắt nhau (1 điểm thực)', pts: 0.5 }
          ],
          solution: '<p>Vectơ $\\vec{c} = (c_1, c_2) \\neq (0, 0)$ là vectơ chỉ phương tiệm cận của $(S)$ khi và chỉ khi:</p>$$\\varphi(c_1, c_2) = 2c_1^2 - 2c_1c_2 + 5c_2^2 = 0 \\iff 2\\left(c_1 - \\frac{1}{2}c_2\\right)^2 + \\frac{9}{2}c_2^2 = 0.$$<p>Vì tổng hai bình phương không âm bằng $0$ nên $c_2 = 0$ và $c_1 = 0$ (vô nghiệm $\\vec{c} \\neq \\vec{0}$; cũng vì $\\Delta\' = (-1)^2 - 2\\cdot 5 = -9 < 0$).</p><p><strong>Kết luận:</strong> $(S)$ <strong>không có phương tiệm cận thực</strong> nào. Trong $9$ loại đường bậc hai thực của $\\mathbb{A}^2$, dạng toàn phương xác định ($r = 2, k \\in \\{0, 2\\}$) chỉ có thể là <strong>elip thực</strong>, <strong>elip ảo</strong> hoặc <strong>cặp đường thẳng ảo cắt nhau</strong> (1 điểm thực).</p>'
        },
        {
          number: 3,
          points: 2,
          chapter: 2,
          lessonId: '2.9',
          topic: '§2.9 Chéo hóa trực giao 3 trị riêng phân biệt trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, đưa mặt bậc hai sau về dạng chính tắc Ơclit, nêu rõ mục tiêu trực chuẩn mới và tên gọi:</p>$$x_1^2 + 2x_3^2 - 4x_1x_2 + 4x_1x_3 + 2x_1 + 4x_2 - 4x_3 - 7 = 0.$$',
          hints: [
            'Ma trận $A = \\begin{pmatrix} 1 & -2 & 2 \\\\ -2 & 0 & 0 \\\\ 2 & 0 & 2 \\end{pmatrix}$ có 3 trị riêng nguyên phân biệt $4, -2, 1$.',
            'Bộ cơ sở trực chuẩn hữu tỉ: $\\vec{u}_1 = \\frac{1}{3}(2,-1,2)$, $\\vec{u}_2 = \\frac{1}{3}(2,2,-1)$, $\\vec{u}_3 = \\frac{1}{3}(-1,2,2)$.'
          ],
          rubric: [
            { step: 'Tìm đúng tâm $I(1, 1, 0)$ và hằng số mới $f(I) = -4$', pts: 0.5 },
            { step: 'Tìm đúng 3 trị riêng $\\lambda_1 = 4, \\lambda_2 = -2, \\lambda_3 = 1$', pts: 0.5 },
            { step: 'Tìm đúng cơ sở trực chuẩn $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ ($\\det Q = +1$)', pts: 0.6 },
            { step: 'Kết luận chính tắc $z_1^2 - \\frac{z_2^2}{2} + \\frac{z_3^2}{4} = 1$ (mặt hypeboloit một tầng)', pts: 0.4 }
          ],
          solution: '<p><strong>Bước 1:</strong> Ta có $A = \\begin{pmatrix} 1 & -2 & 2 \\\\ -2 & 0 & 0 \\\\ 2 & 0 & 2 \\end{pmatrix}$, $[a] = (1, 2, -2)^T$, $a_0 = -7$. Giải hệ tâm được $I(1, 1, 0)$ và hằng số mới $a\'_0 = f(I) = 1 + 2 + 0 - 7 = -4$.</p><p><strong>Bước 2:</strong> Đa thức đặc trưng:</p>$$\\det(A - \\lambda I) = -\\lambda^3 + 3\\lambda^2 + 6\\lambda - 8 = -(\\lambda - 4)(\\lambda + 2)(\\lambda - 1).$$<p>Các vectơ riêng đơn vị trực chuẩn tương ứng với $\\lambda_1 = 4, \\lambda_2 = -2, \\lambda_3 = 1$ là $\\vec{u}_1 = \\frac{1}{3}(2, -1, 2)$, $\\vec{u}_2 = \\frac{1}{3}(2, 2, -1)$, $\\vec{u}_3 = \\frac{1}{3}(-1, 2, 2)$ ($\\det Q = +1$).</p><p><strong>Bước 3:</strong> Trong mục tiêu $\\{I; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$, phương trình chính tắc là:</p>$$4z_1^2 - 2z_2^2 + z_3^2 - 4 = 0 \\iff z_1^2 - \\frac{z_2^2}{2} + \\frac{z_3^2}{4} = 1.$$<p>Vậy $(S)$ là <strong>mặt hypeboloit một tầng</strong>.</p>'
        },
        {
          number: 4,
          points: 2,
          chapter: 2,
          lessonId: '2.8',
          topic: '§2.5 & §2.8 Chứng minh phép đồng dạng bảo toàn góc đường–mặt & 2 siêu phẳng',
          statement: '<p>Cho phép đồng dạng $f: \\mathbb{E}^n \\to \\mathbb{E}^n$ tỉ số $k &gt; 0$. Chứng minh rằng:</p><p><strong>a)</strong> $f$ bảo toàn góc giữa đường thẳng $d$ và siêu phẳng $H$.</p><p><strong>b)</strong> $f$ bảo toàn góc giữa hai siêu phẳng $H_1$ và $H_2$, đồng thời nhân diện tích hình phẳng lên $k^2$ lần.</p>',
          hints: [
            'Dùng $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$ và chứng minh $\\vec{f}(\\vec{n})$ là VTPT của $f(H)$.',
            'Góc đường–siêu phẳng dùng $\\sin$, góc hai siêu phẳng dùng $|\\cos|$.'
          ],
          rubric: [
            { step: 'Chứng minh $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$ và $\\vec{f}(\\vec{n})$ là VTPT của $f(H)$', pts: 0.8 },
            { step: 'Câu a): Chứng minh $\\sin\\widehat{(f(d), f(H))} = \\sin\\widehat{(d, H)}$', pts: 0.5 },
            { step: 'Câu b): Chứng minh góc hai siêu phẳng bảo toàn và diện tích nhân $k^2$', pts: 0.7 }
          ],
          solution: '<p>Gọi $\\vec{f}$ là ánh xạ tuyến tính liên kết. Từ $|\\vec{f}(\\vec{x})| = k|\\vec{x}|$ và đẳng thức phân cực suy ra $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$. Đặc biệt $\\vec{u} \\perp \\vec{v} \\iff \\vec{f}(\\vec{u}) \\perp \\vec{f}(\\vec{v})$, nên $\\vec{f}(\\vec{n})$ là VTPT của $f(H)$.</p><p><strong>a)</strong> $\\sin\\widehat{(f(d), f(H))} = \\frac{|\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{n})|}{|\\vec{f}(\\vec{u})||\\vec{f}(\\vec{n})|} = \\frac{k^2|\\vec{u}\\cdot\\vec{n}|}{k^2|\\vec{u}||\\vec{n}|} = \\sin\\widehat{(d, H)}$, suy ra hai góc bằng nhau (thuộc $[0, \\frac{\\pi}{2}]$).</p><p><strong>b)</strong> Tương tự $\\cos\\widehat{(f(H_1), f(H_2))} = \\cos\\widehat{(H_1, H_2)}$, nên góc hai siêu phẳng bảo toàn. Diện tích hình phẳng nhân theo $|\\vec{f}(\\vec{a}) \\wedge \\vec{f}(\\vec{b})| = k^2|\\vec{a} \\wedge \\vec{b}|$, tức tăng đúng $k^2$ lần.</p>'
        },
        {
          number: 5,
          points: 2,
          chapter: 1,
          lessonId: '1.8',
          topic: '§1.8 Chuẩn tắc afin & Phân loại đầy đủ $9$ đường bậc hai trong $\\mathbb{A}^2$',
          statement: '<p>Trong không gian afin $\\mathbb{A}^2$, dựa vào phương trình chuẩn tắc afin:</p><p><strong>a)</strong> Đưa hai đường bậc hai sau về dạng chuẩn tắc afin và nêu tên gọi tương ứng:</p>$$(C_1): x^2 - 2xy + y^2 + 2x + 2y + 1 = 0, \\qquad (C_2): 5x^2 + 4xy + y^2 - 6x - 2y + 2 = 0.$$<p><strong>b)</strong> Lập bảng tóm tắt dạng chuẩn tắc, cặp tham số $(r, k)$ và tên gọi của đầy đủ $9$ loại đường bậc hai thực trong $\\mathbb{A}^2$.</p>',
          hints: [
            '$(C_1)$: nhóm $(x - y)^2 + 2(x + y) + 1 = 0$ rồi đặt $X_1 = x - y, X_2 = -x - y - \\frac{1}{2}$ ($\\det = -2 \\neq 0$).',
            '$(C_2)$: nhóm $(2x + y - 1)^2 + (x - 1)^2 = 0$ ($\\det = -1 \\neq 0$).'
          ],
          rubric: [
            { step: 'Câu a): Chuẩn tắc đúng $(C_1) \\to X_1^2 - 2X_2 = 0$ (parabol) và $(C_2) \\to Y_1^2 + Y_2^2 = 0$ (cặp ĐT ảo cắt nhau / điểm thực $(1,-1)$)', pts: 1.0 },
            { step: 'Câu b): Nêu chính xác đủ 9 loại đường bậc hai (I/II/III, $r, k$, tên gọi)', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong></p><ul><li>$(C_1)$: $(x - y)^2 + 2(x + y) + 1 = 0$. Đặt $\\begin{cases} X_1 = x - y \\\\ X_2 = -x - y - \\frac{1}{2} \\end{cases}$ ($\\det = -2 \\neq 0$), thu được $X_1^2 - 2X_2 = 0$ — dạng III ($r = 1, k = 1$), <strong>đường parabol</strong>.</li><li>$(C_2)$: $(2x + y - 1)^2 + (x - 1)^2 = 0$. Đặt $\\begin{cases} Y_1 = 2x + y - 1 \\\\ Y_2 = x - 1 \\end{cases}$ ($\\det = -1 \\neq 0$), thu được $Y_1^2 + Y_2^2 = 0$ — dạng II ($r = 2, k = 2$), <strong>cặp đường thẳng ảo cắt nhau</strong> (duy nhất 1 điểm thực $(1, -1)$).</li></ul><p><strong>b)</strong> Bảng đủ $9$ loại đường bậc hai thực trong $\\mathbb{A}^2$:</p><ul><li>Dạng I ($r=2, k=2$): $X_1^2 + X_2^2 - 1 = 0$ (elip thực); ($r=2, k=0$): $X_1^2 + X_2^2 + 1 = 0$ (elip ảo); ($r=2, k=1$): $X_1^2 - X_2^2 - 1 = 0$ (hypebol);</li><li>Dạng I ($r=1, k=1$): $X_1^2 - 1 = 0$ (cặp ĐT thực song song); ($r=1, k=0$): $X_1^2 + 1 = 0$ (cặp ĐT ảo song song);</li><li>Dạng II ($r=2, k=2$): $X_1^2 + X_2^2 = 0$ (cặp ĐT ảo cắt nhau); ($r=2, k=1$): $X_1^2 - X_2^2 = 0$ (cặp ĐT thực cắt nhau); ($r=1$): $X_1^2 = 0$ (cặp ĐT trùng nhau);</li><li>Dạng III ($r=1, k=1$): $X_1^2 - 2X_2 = 0$ (parabol).</li></ul>'
        }
      ]
    }
  ];

  /* =========================================================
     7 CÂU CŨ CHUYỂN QUA BÀI TẬP & TAB AZOTA RIÊNG
     (5 câu BT 1, 2 & 3 từ exam-azota-2 cũ + 2 câu A³ từ exam-azota-3 cũ)
     ========================================================= */
  var movedLegacyProblems = [
    {
      id: 'az-moved-bt-1',
      code: 'BT mở rộng · Bài 1',
      points: '2.0 điểm',
      chapter: 1,
      lessonId: '1.6',
      format: 'calc',
      level: 'intermediate',
      title: 'Lập phép biến đổi afin từ ảnh $4$ điểm trong $\\mathbb{A}^3$',
      source: 'Chuyển từ đề cũ (bám BT1 Azota)',
      statement: '<p>Trong $\\mathbb{A}^3$, lập phương trình phép biến đổi afin $f$ biến bốn điểm</p>$$P_0(1, 0, 2),\\; P_1(2, 1, 2),\\; P_2(1, 2, 3),\\; P_3(0, 1, 1)$$<p>lần lượt thành</p>$$P\'_0(4, 4, 2),\\; P\'_1(5, 3, 4),\\; P\'_2(6, 3, 4),\\; P\'_3(1, 2, 2).$$',
      quickCheck: null,
      hints: [
        'Lập $U = [\\overrightarrow{P_0P_1}\\; \\overrightarrow{P_0P_2}\\; \\overrightarrow{P_0P_3}]$ và $U\' = [\\overrightarrow{P\'_0P\'_1}\\; \\overrightarrow{P\'_0P\'_2}\\; \\overrightarrow{P\'_0P\'_3}]$.',
        'Tính $\\det U = -4 \\neq 0$, rồi tính $B = U\'U^{-1}$ và $[b] = [P\'_0] - B[P_0]$.'
      ],
      solution: '<p>Ta có $U = \\begin{pmatrix} 1 & 0 & -1 \\\\ 1 & 2 & 1 \\\\ 0 & 1 & -1 \\end{pmatrix}$ ($\\det U = -4 \\neq 0$) và $U\' = \\begin{pmatrix} 1 & 2 & -3 \\\\ -1 & -1 & -2 \\\\ 2 & 2 & 0 \\end{pmatrix}$. Nghịch đảo $U^{-1} = \\frac{1}{4}\\begin{pmatrix} 3 & 1 & -2 \\\\ -1 & 1 & 2 \\\\ -1 & 1 & -2 \\end{pmatrix}$, suy ra:</p>$$B = U\'U^{-1} = \\begin{pmatrix} 1 & 0 & 2 \\\\ 0 & -1 & 1 \\\\ 1 & 1 & 0 \\end{pmatrix}, \\qquad [b] = (-1, 2, 1)^T.$$<p>Phương trình $f$: $\\begin{cases} x\'_1 = x_1 + 2x_3 - 1 \\\\ x\'_2 = -x_2 + x_3 + 2 \\\\ x\'_3 = x_1 + x_2 + 1 \\end{cases}$ ($\\det B = +1$).</p>'
    },
    {
      id: 'az-moved-bt-2',
      code: 'BT mở rộng · Bài 2',
      points: '2.0 điểm',
      chapter: 1,
      lessonId: '1.3',
      format: 'calc',
      level: 'intermediate',
      title: 'Vị trí tương đối hai 2-phẳng trong $\\mathbb{A}^4$',
      source: 'Chuyển từ đề cũ (bám BT1 Azota)',
      statement: '<p>Trong $\\mathbb{A}^4$, xét vị trí tương đối giữa hai phẳng $M$ và $N$:</p><ul><li>$M$ đi qua $P(0, 1, 1, 2)$ có phương $V_M = \\langle \\vec{u}_1(1, 1, 0, -1),\\; \\vec{u}_2(0, 1, -1, 1) \\rangle$;</li><li>$N$ có hệ phương trình tổng quát $\\begin{cases} x_1 + x_2 + x_3 + x_4 = 4 \\\\ 2x_1 - x_2 + x_3 - x_4 = 3. \\end{cases}$</li></ul>',
      quickCheck: {
        placeholder: 'VD: (1,1,2,0)',
        accept: ['(1,1,2,0)', '1,1,2,0'],
        displayAnswer: 'Cắt nhau tại điểm duy nhất $I(1, 1, 2, 0)$'
      },
      hints: [
        'Viết tham số của $M$: $(s, 1+s+r, 1-r, 2-s+r)$.',
        'Thế vào $N$ thu được hệ $s + r = 0$, $2s - 3r = 5$.'
      ],
      solution: '<p>Thế $(x_1, x_2, x_3, x_4) = (s,\\; 1+s+r,\\; 1-r,\\; 2-s+r)$ vào $N$ được hệ $s + r = 0$ và $2s - 3r = 5$, có nghiệm duy nhất $s = 1, r = -1$. Do đó <strong>$M$ và $N$ cắt nhau tại đúng một điểm duy nhất $I(1, 1, 2, 0)$</strong>.</p>'
    },
    {
      id: 'az-moved-bt-3',
      code: 'BT mở rộng · Bài 3',
      points: '2.0 điểm',
      chapter: 1,
      lessonId: '1.8',
      format: 'proof',
      level: 'intermediate',
      title: 'Ma trận, Biện luận tâm & Điểm kì dị của $(S_m)$',
      source: 'Chuyển từ đề cũ (bám BT2 Azota)',
      statement: '<p>Trong $\\mathbb{A}^3$, cho mặt bậc hai $(S_m): x^2 + 2y^2 + z^2 - 2xy + 2mxz + 2yz + 2x - 2y + 1 = 0$.</p><p><strong>a)</strong> Viết dạng ma trận $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$ và tìm $m$ để $(S_m)$ có tâm duy nhất.</p><p><strong>b)</strong> Với $m = 0$, tìm đường thẳng tập hợp tâm và chứng minh mọi tâm đều là điểm kì dị của $(S_0)$.</p>',
      quickCheck: null,
      hints: [
        'Tính $\\det A = -2m(m + 1)$.',
        'Với $m = 0$, giải ra đường thẳng $(t, t+1, -t-1)$ rồi kiểm tra $f_0(I) = [a]^*[I] + a_0 = 0$.'
      ],
      solution: '<p><strong>a)</strong> $A = \\begin{pmatrix} 1 & -1 & m \\\\ -1 & 2 & 1 \\\\ m & 1 & 1 \\end{pmatrix}$, $[a] = (1, -1, 0)^T$, $a_0 = 1$, $\\det A = -2m(m+1)$. Có tâm duy nhất $\\iff m \\neq 0, -1$.</p><p><strong>b)</strong> Khi $m = 0$, hệ tâm có đường thẳng nghiệm $\\Delta: (t, t+1, -t-1)$ ($t \\in \\mathbb{R}$). Với mọi tâm $I$, $f_0(I) = t - (t+1) + 1 = 0$, nên mọi tâm đều là <strong>điểm kì dị</strong>.</p>'
    },
    {
      id: 'az-moved-bt-4',
      code: 'BT mở rộng · Bài 4',
      points: '2.0 điểm',
      chapter: 1,
      lessonId: '1.8',
      format: 'proof',
      level: 'intermediate',
      title: 'Vị trí đường thẳng – siêu mặt $\\mathbb{A}^4$ & Mặt nón tiệm cận',
      source: 'Chuyển từ đề cũ (bám BT2 Azota)',
      statement: '<p><strong>a)</strong> Trong $\\mathbb{A}^4$, xét vị trí tương đối giữa đường thẳng $(d)$ đi qua $A(1, 1, 0, 0), B(2, 1, 1, 0)$ và siêu mặt bậc hai $(S): x_1^2 + x_2^2 + 2x_3^2 - 2x_1x_3 + x_4^2 - 2x_1 - 2x_2 + 3 = 0$.</p><p><strong>b)</strong> Trong $\\mathbb{A}^3$, chứng minh tập các đường thẳng qua gốc $O$ nhận phương tiệm cận của $(T): 2x^2 - y^2 + 2z^2 + 4x - 2y + 7 = 0$ làm VTCP là một mặt nón bậc hai thực, và chỉ ra một vectơ tiệm cận nguyên dương.</p>',
      quickCheck: null,
      hints: [
        'Câu a): Thế $(1+t, 1, t, 0)$ vào $(S)$ thu được $(t - 1)^2 = 0$.',
        'Câu b): Phương trình tiệm cận là $2c_1^2 - c_2^2 + 2c_3^2 = 0$, thử $\\vec{c}_1 = (1, 2, 1)$.'
      ],
      solution: '<p><strong>a)</strong> Thế tham số $(d)$ vào $(S)$ được $(t - 1)^2 = 0$, nghiệm kép duy nhất $t = 1$. Vậy <strong>$(d)$ tiếp xúc với $(S)$ tại $B(2, 1, 1, 0)$</strong>.</p><p><strong>b)</strong> Đường thẳng qua $O$ nhận phương tiệm cận làm VTCP thỏa $2x^2 - y^2 + 2z^2 = 0$ (dấu $(+,-,+)$, có nghiệm thực $\\vec{c}_1 = (1, 2, 1)$), tạo thành <strong>mặt nón bậc hai thực đỉnh $O$</strong>.</p>'
    },
    {
      id: 'az-moved-bt-5',
      code: 'BT mở rộng · Bài 5',
      points: '2.0 điểm',
      chapter: 2,
      lessonId: '2.6',
      format: 'proof',
      level: 'intermediate',
      title: 'Đối xứng trượt $\\mathbb{E}^2$ & Ánh xạ tuyến tính $V_E^3$',
      source: 'Chuyển từ đề cũ (bám BT3 Azota)',
      statement: '<p><strong>a)</strong> Trong $\\mathbb{E}^2$ trực chuẩn, cho $f: \\begin{cases} x\'_1 = -x_2 + 3 \\\\ x\'_2 = -x_1 + 1. \\end{cases}$ Chứng minh $f$ là phép dời hình loại $2$, không có điểm kép và phân tích $f = T_{\\vec{v}} \\circ S_\\Delta$.</p><p><strong>b)</strong> Trong $V_E^3$ trực chuẩn, xác định phép biến đổi tuyến tính $\\varphi$ thỏa $\\varphi(1,0,1) = (3,0,3)$, $\\varphi(2,1,0) = (6,-3,0)$ và $\\varphi(0,1,1) = (0,-3,3)$. Cho biết $\\varphi$ có phải phép đồng dạng không?</p>',
      quickCheck: null,
      hints: [
        'Câu a): Trục $\\Delta: x_1 + x_2 = 2$ và vectơ trượt $\\vec{v} = (1, -1)$.',
        'Câu b): Kiểm tra $\\det V = 3 \\neq 0$ và nhận xét $\\varphi = \\operatorname{diag}(3, -3, 3)$.'
      ],
      solution: '<p><strong>a)</strong> $B^TB = I_2, \\det B = -1$ (loại 2). Điểm kép $x_1+x_2=3$ và $x_1+x_2=1$ vô nghiệm. Phân tích $f = T_{\\vec{v}} \\circ S_\\Delta$ với $\\Delta: x_1+x_2=2$, $\\vec{v}=(1,-1) \\parallel \\Delta$.</p><p><strong>b)</strong> $\\det V = 3 \\neq 0$, $\\varphi(x_1, x_2, x_3) = (3x_1, -3x_2, 3x_3)$ có $M^TM = 9I_3, \\det M = -27 < 0$ → <strong>phép đồng dạng tuyến tính loại $2$ tỉ số $k = 3$</strong>.</p>'
    },
    {
      id: 'az-moved-a3-1',
      code: 'BT mở rộng · Bài 6',
      points: '2.0 điểm',
      chapter: 1,
      lessonId: '1.8',
      format: 'proof',
      level: 'advanced',
      title: 'Phương tiệm cận & Mặt nón bậc hai đỉnh $A(1, 0, 2)$ trong $\\mathbb{A}^3$',
      source: 'Chuyển từ đề cũ (bám BT2 Azota)',
      statement: '<p>Trong $\\mathbb{A}^3$, cho mặt bậc hai $(S): 2x^2 - y^2 + 2z^2 - 6x + 4y - 2z - 3 = 0$.</p><p><strong>a)</strong> Thiết lập phương trình xác định phương tiệm cận và chỉ ra một vectơ tiệm cận có tọa độ nguyên dương.</p><p><strong>b)</strong> Chứng minh tập đường thẳng qua $A(1, 0, 2)$ nhận phương tiệm cận làm chỉ phương là một mặt nón bậc hai thực đỉnh $A$, và viết phương trình mặt nón đó.</p>',
      quickCheck: null,
      hints: [
        'Phương trình phương tiệm cận là $2c_1^2 - c_2^2 + 2c_3^2 = 0$, lấy $\\vec{c}_1 = (1, 2, 1)$.',
        'Thay $\\overrightarrow{AM} = (x-1, y, z-2)$ vào $\\varphi(\\overrightarrow{AM}) = 0$.'
      ],
      solution: '<p><strong>a)</strong> $2c_1^2 - c_2^2 + 2c_3^2 = 0$, chọn $\\vec{c}_1 = (1, 2, 1)$ ($2 - 4 + 2 = 0$ ✓).</p><p><strong>b)</strong> Phương trình mặt nón là $2(x - 1)^2 - y^2 + 2(z - 2)^2 = 0$ (dạng II, $r = 3$, dấu $(+, -, +)$) nên có vô số đường sinh thực — là <strong>mặt nón bậc hai thực đỉnh $A(1, 0, 2)$</strong>.</p>'
    },
    {
      id: 'az-moved-a3-2',
      code: 'BT mở rộng · Bài 7',
      points: '2.0 điểm',
      chapter: 1,
      lessonId: '1.8',
      format: 'calc',
      level: 'advanced',
      title: 'Chuẩn tắc afin Lagrange & Tham số $(r, k)$ trong $\\mathbb{A}^3$',
      source: 'Chuyển từ đề cũ (bám BT2 Azota)',
      statement: '<p>Trong không gian afin $\\mathbb{A}^3$, cho mặt bậc hai $(S)$:</p>$$x_1^2 + 2x_1x_2 + 2x_2^2 - x_3^2 + 2x_1 + 6x_2 + 2x_3 + 5 = 0.$$<p><strong>a)</strong> Dùng phương pháp Lagrange đưa $(S)$ về dạng chuẩn tắc afin.</p><p><strong>b)</strong> Xác định dạng chuẩn tắc (I, II hay III), các tham số $(r, k)$ và tên gọi của mặt bậc hai $(S)$.</p>',
      quickCheck: null,
      hints: [
        'Nhóm $(x_1 + x_2 + 1)^2 + (x_2 + 2)^2 - (x_3 - 1)^2 + 1 = 0$.',
        'Đổi dấu toàn phương trình: $X_1^2 - X_2^2 - X_3^2 - 1 = 0$.'
      ],
      solution: '<p><strong>a)</strong> $(x_1 + x_2 + 1)^2 + (x_2 + 2)^2 - (x_3 - 1)^2 + 1 = 0$. Đặt $X_1 = x_3 - 1, X_2 = x_1 + x_2 + 1, X_3 = x_2 + 2$ ($\\det = 1$), được $X_1^2 - X_2^2 - X_3^2 - 1 = 0$.</p><p><strong>b)</strong> <strong>Dạng chuẩn tắc I</strong>, <strong>$r = 3, k = 1$</strong> — <strong>mặt hypeboloit hai tầng</strong>.</p>'
    }
  ];

  // 1. Register 3 exact-form mock exams into Phòng thi thử
  window.AfinApp.EXAMS = window.AfinApp.EXAMS.concat(azotaMockExams);

  // 2. Register 3 exact-form sets into "Bài tập Azota"
  azotaMockExams.forEach(function (ex, eIdx) {
    window.AfinApp.AZOTA_SETS.push({
      id: ex.azotaSetId,
      title: ex.title,
      shortTitle: ex.azotaShort,
      isBonus: true,
      desc: ex.description,
      images: []
    });
    ex.problems.forEach(function (pr) {
      window.AfinApp.AZOTA_PROBLEMS.push({
        id: 'azm-' + (eIdx + 1) + '-' + pr.number,
        setId: ex.azotaSetId,
        code: 'Bám Đề MH #' + (eIdx + 1) + ' · Bài ' + pr.number,
        points: pr.points + '.0 điểm',
        chapter: pr.chapter,
        lessonId: pr.lessonId,
        format: pr.quickCheck ? 'calc' : 'proof',
        level: pr.number === 1 || pr.number === 3 ? 'advanced' : 'intermediate',
        title: pr.topic.replace(/^(?:§[\d.]+\s*(?:&\s*)?)+/, ''),
        source: 'Bám Đề MH #' + (eIdx + 1),
        origImages: [],
        statement: pr.statement,
        quickCheck: pr.quickCheck || null,
        hints: pr.hints || [],
        solution: pr.solution
      });
    });
  });

  // 3. Register the 7 displaced problems into BOTH "Bài tập Azota" AND "LESSON_EXERCISES"
  window.AfinApp.AZOTA_SETS.push({
    id: 'bt-chuyen-tu-de',
    title: 'Bài tập tổng hợp BT 1, 2 & 3 (chuyển từ các đề cũ)',
    shortTitle: 'BT mở rộng (đề cũ)',
    isBonus: true,
    desc: '7 câu tự luận hay được tách từ các đề trước chưa bám form ảnh Đề minh họa (lập phép afin $\\mathbb{A}^3$, 2-phẳng $\\mathbb{A}^4$, tâm kì dị, tiếp xúc $\\mathbb{A}^4$, đối xứng trượt, mặt nón tiệm cận và chuẩn tắc Lagrange $\\mathbb{A}^3$).',
    images: []
  });
  movedLegacyProblems.forEach(function (pr) {
    window.AfinApp.AZOTA_PROBLEMS.push(Object.assign({}, pr, {
      setId: 'bt-chuyen-tu-de',
      origImages: []
    }));
    if (!window.AfinApp.LESSON_EXERCISES[pr.lessonId]) {
      window.AfinApp.LESSON_EXERCISES[pr.lessonId] = [];
    }
    window.AfinApp.LESSON_EXERCISES[pr.lessonId].push({
      id: pr.id,
      format: pr.format,
      level: pr.level,
      title: pr.title,
      source: pr.source,
      statement: pr.statement,
      quickCheck: pr.quickCheck || null,
      hints: pr.hints || [],
      solution: pr.solution
    });
  });
})();
