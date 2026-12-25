/* =========================================================
   Kho Đề Nhóm 2 (Mở rộng #4–#8): Bám sát 100% ảnh "ĐỀ MINH HỌA"
   - Bài 1 (2.0đ): E⁵ — hình chiếu vuông góc điểm M lên 3-phẳng α
   - Bài 2 (2.0đ): A² — tìm phương tiệm cận của đường bậc hai (S)
   - Bài 3 (2.0đ): E³ — mục tiêu trực chuẩn & chính tắc mặt bậc hai (S)
   - Bài 4 (2.0đ): Aⁿ / Eⁿ — chứng minh định lý cấu trúc / bảo toàn (a, b)
   - Bài 5 (2.0đ): A² — chuẩn tắc afin & phân loại đường bậc hai
   Tổng cộng khi kết hợp #1–#3 = 8 đề tự luận chuẩn ảnh ĐỀ MINH HỌA!
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  window.AfinApp.EXAMS = window.AfinApp.EXAMS || [];

  // Tag existing #1, #2, #3 as 'azota-mh'
  window.AfinApp.EXAMS.forEach(function (ex) {
    if (ex.id === 'exam-azota-1' || ex.id === 'exam-azota-2' || ex.id === 'exam-azota-3') {
      ex.examTrack = 'azota-mh';
    }
  });

  var extraMhExams = [
    /* #4: Elipxoit + Elip ảo & Cặp ĐT song song */
    {
      id: 'exam-azota-4',
      examTrack: 'azota-mh',
      badge: 'Bám Đề MH #4',
      title: 'Đề bám ảnh MH #4 — Elipxoit, Tiêu chuẩn chéo nhau & Elip ảo',
      durationMinutes: 90,
      source: 'Mô phỏng sát 100% khung 5 bài ảnh ĐỀ MINH HỌA gốc',
      description: 'Đủ 5 câu đúng form ảnh: chiếu $\\mathbb{E}^5$ ($d=4$), phương tiệm cận $\\mathbb{A}^2$ (2 phương vuông góc), chính tắc mặt elipxoit $\\mathbb{E}^3$, chứng minh tiêu chuẩn hai phẳng chéo nhau $\\mathbb{A}^n$, phân loại elip ảo & cặp ĐT thực song song.',
      problems: [
        {
          number: 1, points: 2, chapter: 2, lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc lên 3-phẳng trong $\\mathbb{E}^5$',
          statement: '<p>Trong $\\mathbb{E}^5$, tìm tọa độ hình chiếu vuông góc $H$ của $M(2; -2; 4; 1; 0)$ lên cái phẳng $\\alpha$ cho bởi:</p>$$\\begin{cases} x_1 + x_2 + x_4 + x_5 - 3 = 0, \\\\ x_1 - x_2 + x_3 + x_4 - 2 = 0. \\end{cases}$$',
          quickCheck: { placeholder: 'VD: (1,1,2,0,1)', accept: ['(1,1,2,0,1)', '1,1,2,0,1'], displayAnswer: '$H(1, 1, 2, 0, 1)$' },
          hints: ['Đặt $H = M + t_1(1,1,0,1,1) + t_2(1,-1,1,1,0)$.', 'Giải hệ $4t_1 + t_2 = 2$, $t_1 + 4t_2 = -7$ được $t_1 = 1, t_2 = -2$.'],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$ sinh $\\vec{\\alpha}^\\perp$', pts: 0.4 },
            { step: 'Lập đúng hệ $4t_1 + t_2 = 2, t_1 + 4t_2 = -7$', pts: 0.6 },
            { step: 'Giải đúng $t_1 = 1, t_2 = -2$', pts: 0.5 },
            { step: 'Kết luận $H(1, 1, 2, 0, 1)$ và kiểm chứng ($d = 4$)', pts: 0.5 }
          ],
          solution: '<p>Với $\\vec{n}_1 = (1,1,0,1,1), \\vec{n}_2 = (1,-1,1,1,0)$ ta có $\\vec{n}_1^2 = \\vec{n}_2^2 = 4, \\vec{n}_1\\cdot\\vec{n}_2 = 1, \\vec{n}_1\\cdot M = 1, \\vec{n}_2\\cdot M = 9$. Hệ $4t_1+t_2=2, t_1+4t_2=-7$ cho $t_1=1, t_2=-2$. Vậy $H = (1, 1, 2, 0, 1)$ (kiểm tra: $1+1+0+1=3$ ✓; $1-1+2+0=2$ ✓) và $d(M, \\alpha) = \\sqrt{16} = 4$.</p>'
        },
        {
          number: 2, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Phương tiệm cận đường bậc hai trong $\\mathbb{A}^2$',
          statement: '<p>Trong $\\mathbb{A}^2$, tìm phương tiệm cận của đường bậc hai $(S): x^2 - y^2 - 4x + 2y + 7 = 0$.</p>',
          hints: ['Xét $c_1^2 - c_2^2 = (c_1 - c_2)(c_1 + c_2) = 0$.'],
          rubric: [
            { step: 'Viết đúng $\\varphi(c_1, c_2) = c_1^2 - c_2^2 = 0$ ($\\vec{c} \\neq \\vec{0}$)', pts: 0.8 },
            { step: 'Kết luận 2 phương tiệm cận thực $\\vec{c}_1 = (1, 1), \\vec{c}_2 = (1, -1)$', pts: 1.2 }
          ],
          solution: '<p>Phương trình $\\varphi(c_1, c_2) = c_1^2 - c_2^2 = 0 \\iff c_2 = c_1$ hoặc $c_2 = -c_1$. Vậy $(S)$ có $2$ phương tiệm cận thực phân biệt với VTCP $\\vec{c}_1 = (1, 1)$ và $\\vec{c}_2 = (1, -1)$.</p>'
        },
        {
          number: 3, points: 2, chapter: 2, lessonId: '2.9',
          topic: '§2.9 Chính tắc Ơclit mặt elipxoit trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ trực chuẩn, đưa $(S)$ về dạng chính tắc và nêu mục tiêu trực chuẩn mới:</p>$$2x_1^2 + 2x_2^2 + 4x_3^2 - 2x_1x_2 - 6x_2 - 8x_3 - 2 = 0.$$',
          hints: ['Ma trận $A = \\begin{pmatrix} 2 & -1 & 0 \\\\ -1 & 2 & 0 \\\\ 0 & 0 & 4 \\end{pmatrix}$ có trị riêng $1, 3, 4$.', 'Tâm $I(1, 2, 1)$, $f(I) = -12$.'],
          rubric: [
            { step: 'Tìm đúng tâm $I(1, 2, 1)$ và hằng số $f(I) = -12$', pts: 0.5 },
            { step: 'Tìm đúng trị riêng $\\lambda_1 = 1, \\lambda_2 = 3, \\lambda_3 = 4$', pts: 0.5 },
            { step: 'Xây dựng cơ sở trực chuẩn $\\frac{1}{\\sqrt{2}}(1,1,0), \\frac{1}{\\sqrt{2}}(-1,1,0), (0,0,1)$', pts: 0.6 },
            { step: 'Chính tắc $\\frac{z_1^2}{12} + \\frac{z_2^2}{4} + \\frac{z_3^2}{3} = 1$ (mặt elipxoit)', pts: 0.4 }
          ],
          solution: '<p>Ta có $[a] = (0, -3, -4)^T, a_0 = -2$. Hệ tâm cho $I(1, 2, 1)$ và $f(I) = 0 - 6 - 4 - 2 = -12$. Trị riêng của $A$: $\\lambda_1 = 1, \\lambda_2 = 3, \\lambda_3 = 4$ với cơ sở trực chuẩn $\\vec{u}_1 = \\frac{1}{\\sqrt{2}}(1,1,0)$, $\\vec{u}_2 = \\frac{1}{\\sqrt{2}}(-1,1,0)$, $\\vec{u}_3 = (0,0,1)$ ($\\det Q = +1$). Phương trình chính tắc: $\\frac{z_1^2}{12} + \\frac{z_2^2}{4} + \\frac{z_3^2}{3} = 1$ — <strong>mặt elipxoit</strong>.</p>'
        },
        {
          number: 4, points: 2, chapter: 1, lessonId: '1.3',
          topic: '§1.3 Tiêu chuẩn hai phẳng chéo nhau trong $\\mathbb{A}^n$',
          statement: '<p>Trong $\\mathbb{A}^n$, cho hai phẳng $\\alpha, \\beta$ lần lượt có phương $\\vec{\\alpha}, \\vec{\\beta}$ và $A \\in \\alpha, B \\in \\beta$. Chứng minh:</p><p><strong>a)</strong> $\\alpha$ và $\\beta$ chéo nhau ($\\alpha \\cap \\beta = \\emptyset$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$) $\\iff \\overrightarrow{AB}, \\vec{\\alpha}, \\vec{\\beta}$ độc lập hoàn toàn (tổng trực tiếp $\\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\langle \\overrightarrow{AB} \\rangle$).</p><p><strong>b)</strong> Hai phẳng chéo nhau luôn thỏa $\\dim\\alpha + \\dim\\beta \\le n - 1$.</p>',
          hints: ['Dùng tiêu chuẩn giao nhau $\\alpha \\cap \\beta = \\emptyset \\iff \\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$.'],
          rubric: [
            { step: 'Câu a): Chứng minh đủ hai chiều ($\\Rightarrow$ và $\\Leftarrow$) của tổng trực tiếp', pts: 1.3 },
            { step: 'Câu b): Lấy số chiều trong $\\mathbb{A}^n$ suy ra $\\dim\\alpha + \\dim\\beta + 1 \\le n$', pts: 0.7 }
          ],
          solution: '<p><strong>a)</strong> Ta có $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\} \\iff \\vec{\\alpha} + \\vec{\\beta} = \\vec{\\alpha} \\oplus \\vec{\\beta}$, và $\\alpha \\cap \\beta = \\emptyset \\iff \\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$. Ghép lại tương đương $\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\langle \\overrightarrow{AB} \\rangle$.</p><p><strong>b)</strong> Từ (a), $\\dim\\alpha + \\dim\\beta + 1 = \\dim(\\alpha + \\beta) \\le n \\implies \\dim\\alpha + \\dim\\beta \\le n - 1$.</p>'
        },
        {
          number: 5, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Chuẩn tắc afin & Phân loại elip ảo / cặp ĐT song song',
          statement: '<p>Dựa vào phương trình chuẩn tắc afin trong $\\mathbb{A}^2$, phân loại và nêu tên gọi chính xác của hai đường bậc hai sau:</p>$$(G_1): x^2 + 2xy + 2y^2 + 2x + 2y + 3 = 0, \\qquad (G_2): x^2 + 4xy + 4y^2 - 4 = 0.$$',
          hints: ['$(G_1)$: $(x+y+1)^2 + y^2 + 2 = 0$; $(G_2)$: $(x+2y)^2 - 4 = 0$.'],
          rubric: [
            { step: '$(G_1) \\to X_1^2 + X_2^2 + 1 = 0$: dạng I ($r=2, k=0$), elip ảo', pts: 1.0 },
            { step: '$(G_2) \\to Y_1^2 - 1 = 0$: dạng I ($r=1, k=1$), cặp đường thẳng thực song song', pts: 1.0 }
          ],
          solution: '<ul><li>$(G_1): (x+y+1)^2 + y^2 + 2 = 0$. Đặt $X_1 = \\frac{x+y+1}{\\sqrt{2}}, X_2 = \\frac{y}{\\sqrt{2}}$ ($\\det = \\frac{1}{2} \\neq 0$), được $X_1^2 + X_2^2 + 1 = 0$ — dạng I ($r=2, k=0$), <strong>đường elip ảo</strong>.</li><li>$(G_2): (x+2y)^2 - 4 = 0$. Đặt $Y_1 = \\frac{x+2y}{2}, Y_2 = y$ ($\\det = \\frac{1}{2} \\neq 0$), được $Y_1^2 - 1 = 0$ — dạng I ($r=1, k=1$), <strong>cặp đường thẳng thực song song</strong>.</li></ul>'
        }
      ]
    },

    /* #5: Trụ eliptic + Hypebol & Đường thẳng kép */
    {
      id: 'exam-azota-5',
      examTrack: 'azota-mh',
      badge: 'Bám Đề MH #5',
      title: 'Đề bám ảnh MH #5 — Trụ eliptic, Siêu phẳng song song & Hypebol',
      durationMinutes: 90,
      source: 'Mô phỏng sát 100% khung 5 bài ảnh ĐỀ MINH HỌA gốc',
      description: 'Đủ 5 câu đúng form ảnh: chiếu $\\mathbb{E}^5$ ($d=2\\sqrt{6}$), phương tiệm cận $\\mathbb{A}^2$ (1 phương kép), chính tắc mặt trụ eliptic $\\mathbb{E}^3$, chứng minh tiêu chuẩn hai siêu phẳng cắt/song song $\\mathbb{A}^n$, phân loại hypebol & cặp ĐT trùng nhau.',
      problems: [
        {
          number: 1, points: 2, chapter: 2, lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc lên 3-phẳng trong $\\mathbb{E}^5$',
          statement: '<p>Trong $\\mathbb{E}^5$, tìm hình chiếu vuông góc $H$ của $M(-2; 1; -2; 0; -4)$ lên cái phẳng $\\alpha$:</p>$$\\begin{cases} x_1 + x_3 + x_4 + x_5 - 1 = 0, \\\\ x_2 + x_3 - x_4 + x_5 - 1 = 0. \\end{cases}$$',
          quickCheck: { placeholder: 'VD: (0,2,1,1,-1)', accept: ['(0,2,1,1,-1)', '0,2,1,1,-1'], displayAnswer: '$H(0, 2, 1, 1, -1)$' },
          hints: ['Giải hệ $4t_1 + t_2 = 9$, $t_1 + 4t_2 = 6$ được $t_1 = 2, t_2 = 1$.'],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$', pts: 0.4 },
            { step: 'Lập và giải $t_1 = 2, t_2 = 1$', pts: 1.0 },
            { step: 'Kết luận $H(0, 2, 1, 1, -1)$ ($d = 2\\sqrt{6}$)', pts: 0.6 }
          ],
          solution: '<p>Với $\\vec{n}_1=(1,0,1,1,1), \\vec{n}_2=(0,1,1,-1,1)$ ta có hệ $4t_1+t_2=9, t_1+4t_2=6 \\implies t_1=2, t_2=1$. Vậy $H = M + 2\\vec{n}_1 + \\vec{n}_2 = (0, 2, 1, 1, -1)$ (kiểm tra: $0+1+1-1=1$ ✓; $2+1-1-1=1$ ✓) và $d(M, \\alpha) = \\sqrt{24} = 2\\sqrt{6}$.</p>'
        },
        {
          number: 2, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Phương tiệm cận đường bậc hai trong $\\mathbb{A}^2$ (kép)',
          statement: '<p>Trong $\\mathbb{A}^2$, tìm phương tiệm cận của $(S): 9x^2 - 6xy + y^2 + 4x - 2y + 3 = 0$.</p>',
          hints: ['Phần bậc hai là $(3c_1 - c_2)^2 = 0$.'],
          rubric: [
            { step: 'Lập đúng $(3c_1 - c_2)^2 = 0$', pts: 1.0 },
            { step: 'Kết luận duy nhất 1 phương kép $\\vec{c} = (1, 3)$', pts: 1.0 }
          ],
          solution: '<p>$(3c_1 - c_2)^2 = 0 \\iff c_2 = 3c_1$. Vậy $(S)$ có duy nhất $1$ phương tiệm cận thực (kép) với VTCP $\\vec{c} = (1, 3)$.</p>'
        },
        {
          number: 3, points: 2, chapter: 2, lessonId: '2.9',
          topic: '§2.9 Chính tắc Ơclit mặt trụ eliptic trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ trực chuẩn, đưa $(S)$ về dạng chính tắc Ơclit và gọi tên:</p>$$5x_1^2 + 5x_2^2 - 8x_1x_2 - 2x_1 - 2x_2 - 7 = 0.$$',
          hints: ['Trị riêng của $A$ là $9, 1, 0$; đặt $y_1 = \\frac{x_1-x_2}{\\sqrt{2}}, y_2 = \\frac{x_1+x_2}{\\sqrt{2}}$.'],
          rubric: [
            { step: 'Tìm đúng trị riêng $\\lambda_1 = 9, \\lambda_2 = 1, \\lambda_3 = 0$', pts: 0.6 },
            { step: 'Tìm đúng cơ sở trực chuẩn $\\frac{1}{\\sqrt{2}}(1,-1,0), \\frac{1}{\\sqrt{2}}(1,1,0), (0,0,1)$', pts: 0.6 },
            { step: 'Viết chính tắc $z_1^2 + \\frac{z_2^2}{9} = 1$ (mặt trụ eliptic)', pts: 0.8 }
          ],
          solution: '<p>Xoay trục theo $\\vec{u}_1 = \\frac{1}{\\sqrt{2}}(1,-1,0)$ ($\\lambda_1=9$), $\\vec{u}_2 = \\frac{1}{\\sqrt{2}}(1,1,0)$ ($\\lambda_2=1$), $\\vec{u}_3 = (0,0,1)$ ($\\lambda_3=0$) thu được $9y_1^2 + y_2^2 - 2\\sqrt{2}y_2 - 7 = 0 \\iff 9y_1^2 + (y_2 - \\sqrt{2})^2 = 9$. Tịnh tiến về $O\'(1, 1, 0)$ được $z_1^2 + \\frac{z_2^2}{9} = 1$ — <strong>mặt trụ eliptic</strong> (đường sinh song song $Ox_3$).</p>'
        },
        {
          number: 4, points: 2, chapter: 1, lessonId: '1.3',
          topic: '§1.3 Hai siêu phẳng song song & cắt nhau trong $\\mathbb{A}^n$',
          statement: '<p>Trong $\\mathbb{A}^n$, cho hai siêu phẳng $H_1: \\sum a_ix_i + a_0 = 0$ và $H_2: \\sum b_ix_i + b_0 = 0$. Chứng minh:</p><p><strong>a)</strong> $H_1 \\parallel H_2$ (hoặc trùng) $\\iff (a_1, \\dots, a_n)$ và $(b_1, \\dots, b_n)$ tỉ lệ.</p><p><strong>b)</strong> Nếu $H_1$ không song song $H_2$ thì $H_1 \\cap H_2$ là một $(n-2)$-phẳng.</p>',
          hints: ['Xét hạng ma trận hệ số $A$ kích thước $2 \\times n$ và áp dụng định lý Rouché–Capelli.'],
          rubric: [
            { step: 'Câu a): Chứng minh hai siêu phẳng cùng phương $\\iff \\operatorname{rank}(A) = 1$', pts: 1.0 },
            { step: 'Câu b): Khi $\\operatorname{rank}(A) = 2$, hệ có nghiệm tạo thành $(n-2)$-phẳng', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Phương của $H_1, H_2$ có số chiều $n - 1$, nên $\\vec{H}_1 = \\vec{H}_2 \\iff$ hai phương trình tuyến tính thuần nhất $\\sum a_ix_i = 0$ và $\\sum b_ix_i = 0$ tương đương $\\iff$ hai bộ hệ số $(a_1,\\dots,a_n)$ và $(b_1,\\dots,b_n)$ tỉ lệ.</p><p><strong>b)</strong> Nếu không tỉ lệ thì $\\operatorname{rank}(A) = \\operatorname{rank}(A|\\bar{b}) = 2$, nên hệ luôn có nghiệm và không gian nghiệm có số chiều $n - 2$ (tức $H_1 \\cap H_2$ là một $(n-2)$-phẳng).</p>'
        },
        {
          number: 5, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Chuẩn tắc afin & Phân loại hypebol / đường thẳng kép',
          statement: '<p>Trong $\\mathbb{A}^2$, đưa về dạng chuẩn tắc afin và gọi tên hai đường bậc hai:</p>$$(G_1): x^2 - 2xy - 2x + 2y - 3 = 0, \\qquad (G_2): 4x^2 + 12xy + 9y^2 - 4x - 6y + 1 = 0.$$',
          hints: ['$(G_1)$: $(x-y-1)^2 - y^2 - 4 = 0$; $(G_2)$: $(2x+3y-1)^2 = 0$.'],
          rubric: [
            { step: '$(G_1) \\to X_1^2 - X_2^2 - 1 = 0$: dạng I ($r=2, k=1$), hypebol', pts: 1.0 },
            { step: '$(G_2) \\to Y_1^2 = 0$: dạng II ($r=1$), cặp đường thẳng trùng nhau', pts: 1.0 }
          ],
          solution: '<ul><li>$(G_1): (x-y-1)^2 - y^2 - 4 = 0 \\implies X_1^2 - X_2^2 - 1 = 0$ (đặt $X_1 = \\frac{x-y-1}{2}, X_2 = \\frac{y}{2}$, $\\det = \\frac{1}{4}$): dạng I ($r=2, k=1$), <strong>đường hypebol</strong>.</li><li>$(G_2): (2x+3y-1)^2 = 0 \\implies Y_1^2 = 0$ (đặt $Y_1 = 2x+3y-1, Y_2 = y$, $\\det = 2$): dạng II ($r=1$), <strong>cặp đường thẳng trùng nhau</strong>.</li></ul>'
        }
      ]
    },

    /* #6: Trụ hypebolic + Dời hình Eⁿ + ĐT cắt nhau & ĐT ảo song song */
    {
      id: 'exam-azota-6',
      examTrack: 'azota-mh',
      badge: 'Bám Đề MH #6',
      title: 'Đề bám ảnh MH #6 — Trụ hypebolic, Bảo toàn dời hình & ĐT cắt nhau',
      durationMinutes: 90,
      source: 'Mô phỏng sát 100% khung 5 bài ảnh ĐỀ MINH HỌA gốc',
      description: 'Đủ 5 câu đúng form ảnh: chiếu $\\mathbb{E}^5$ pháp tuyến trực giao ($d=5$), phương tiệm cận $\\mathbb{A}^2$ (vô nghiệm thực), chính tắc mặt trụ hypebolic $\\mathbb{E}^3$, chứng minh phép dời hình bảo toàn khoảng cách/góc/thể tích $\\mathbb{E}^n$, phân loại cặp ĐT cắt nhau & cặp ĐT ảo song song.',
      problems: [
        {
          number: 1, points: 2, chapter: 2, lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc lên 3-phẳng trong $\\mathbb{E}^5$',
          statement: '<p>Trong $\\mathbb{E}^5$, tìm hình chiếu vuông góc $H$ của $M(1; -1; 2; 5; 3)$ lên cái phẳng $\\alpha$:</p>$$\\begin{cases} x_1 + 2x_2 - 4 = 0, \\\\ x_3 + 2x_4 - 2 = 0. \\end{cases}$$',
          quickCheck: { placeholder: 'VD: (2,1,0,1,3)', accept: ['(2,1,0,1,3)', '2,1,0,1,3'], displayAnswer: '$H(2, 1, 0, 1, 3)$' },
          hints: ['Hai pháp tuyến $\\vec{n}_1 = (1,2,0,0,0)$ và $\\vec{n}_2 = (0,0,1,2,0)$ đã trực giao nhau!'],
          rubric: [
            { step: 'Phát hiện $\\vec{n}_1 \\perp \\vec{n}_2$ sinh $\\vec{\\alpha}^\\perp$', pts: 0.5 },
            { step: 'Giải đúng $t_1 = 1, t_2 = -2$', pts: 0.8 },
            { step: 'Kết luận $H(2, 1, 0, 1, 3)$ và $d(M, \\alpha) = 5$', pts: 0.7 }
          ],
          solution: '<p>Vì $\\vec{n}_1\\cdot\\vec{n}_2 = 0$ nên $5t_1 = 4 - (-1) = 5 \\implies t_1 = 1$ và $5t_2 = 2 - 12 = -10 \\implies t_2 = -2$. Vậy $H = M + \\vec{n}_1 - 2\\vec{n}_2 = (2, 1, 0, 1, 3)$ (kiểm tra: $2+2=4$ ✓; $0+2=2$ ✓) và $d(M, \\alpha) = \\sqrt{1+4+4+16} = 5$.</p>'
        },
        {
          number: 2, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Phương tiệm cận đường bậc hai trong $\\mathbb{A}^2$ (elip)',
          statement: '<p>Trong $\\mathbb{A}^2$, tìm các phương tiệm cận thực của $(S): 3x^2 - 2xy + 3y^2 + x - 5y + 4 = 0$.</p>',
          hints: ['Xét $3c_1^2 - 2c_1c_2 + 3c_2^2 = 0$ có $\\Delta\' = 1 - 9 = -8 < 0$.'],
          rubric: [
            { step: 'Lập đúng $\\varphi(c_1, c_2) = 3c_1^2 - 2c_1c_2 + 3c_2^2 = 0$', pts: 0.8 },
            { step: 'Chứng minh không có nghiệm thực khác $(0, 0)$ (thuộc nhóm elip)', pts: 1.2 }
          ],
          solution: '<p>$3c_1^2 - 2c_1c_2 + 3c_2^2 = (c_1-c_2)^2 + 2c_1^2 + 2c_2^2 = 0 \\implies c_1 = c_2 = 0$. Do đó $(S)$ <strong>không có phương tiệm cận thực</strong> nào (thuộc nhóm elip).</p>'
        },
        {
          number: 3, points: 2, chapter: 2, lessonId: '2.9',
          topic: '§2.9 Chính tắc Ơclit mặt trụ hypebolic trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ trực chuẩn, đưa $(S)$ về dạng chính tắc Ơclit và gọi tên:</p>$$x_1^2 + x_2^2 - 4x_1x_2 + 6x_2 - 6 = 0.$$',
          hints: ['Trị riêng của $A = \\begin{pmatrix} 1 & -2 & 0 \\\\ -2 & 1 & 0 \\\\ 0 & 0 & 0 \\end{pmatrix}$ là $3, -1, 0$.'],
          rubric: [
            { step: 'Tìm đúng trị riêng $3, -1, 0$ và cơ sở trực chuẩn', pts: 1.0 },
            { step: 'Hoàn thành bình phương được $z_1^2 - \\frac{z_2^2}{3} = 1$ (mặt trụ hypebolic)', pts: 1.0 }
          ],
          solution: '<p>Cơ sở trực chuẩn $\\vec{u}_1 = \\frac{1}{\\sqrt{2}}(1,-1,0)$ ($\\lambda_1=3$), $\\vec{u}_2 = \\frac{1}{\\sqrt{2}}(1,1,0)$ ($\\lambda_2=-1$), $\\vec{u}_3 = (0,0,1)$ ($\\lambda_3=0$). Thay $x_1 = \\frac{y_1+y_2}{\\sqrt{2}}, x_2 = \\frac{-y_1+y_2}{\\sqrt{2}}$ được $3y_1^2 - y_2^2 - 3\\sqrt{2}y_1 + 3\\sqrt{2}y_2 - 6 = 0 \\iff 3(y_1 - \\frac{\\sqrt{2}}{2})^2 - (y_2 - \\frac{3\\sqrt{2}}{2})^2 = 3$. Tịnh tiến về $O\'(2, 1, 0)$ được $z_1^2 - \\frac{z_2^2}{3} = 1$ — <strong>mặt trụ hypebolic</strong>.</p>'
        },
        {
          number: 4, points: 2, chapter: 2, lessonId: '2.6',
          topic: '§2.6 Phép dời hình bảo toàn khoảng cách, góc & thể tích đơn hình',
          statement: '<p>Cho phép dời hình $f: \\mathbb{E}^n \\to \\mathbb{E}^n$ ($\\vec{f}$ trực giao). Chứng minh:</p><p><strong>a)</strong> $f$ bảo toàn góc giữa hai vectơ và góc giữa hai đường thẳng.</p><p><strong>b)</strong> $f$ bảo toàn thể tích của mọi $n$-đơn hình $\\Delta = [A_0, A_1, \\dots, A_n]$.</p>',
          hints: ['Dùng $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$ và định thức Gram / $|\\det B| = 1$.'],
          rubric: [
            { step: 'Câu a): Chứng minh bảo toàn $\\cos$ góc vectơ và $|\\cos|$ góc đường thẳng', pts: 1.0 },
            { step: 'Câu b): Chứng minh ma trận Gram / $|\\det\\vec{f}| = 1$ giữ nguyên thể tích', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Vì $\\vec{f}$ trực giao nên $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$ và $|\\vec{f}(\\vec{u})| = |\\vec{u}|$, kéo theo $\\cos\\widehat{(\\vec{f}(\\vec{u}), \\vec{f}(\\vec{v}))} = \\cos\\widehat{(\\vec{u}, \\vec{v})}$, suy ra bảo toàn góc giữa hai vectơ và hai đường thẳng.</p><p><strong>b)</strong> Thể tích $n$-đơn hình là $V = \\frac{1}{n!}\\sqrt{\\det G(\\overrightarrow{A_0A_1},\\dots,\\overrightarrow{A_0A_n})}$. Do $\\vec{f}$ bảo toàn mọi tích vô hướng nên mọi phần tử ma trận Gram không đổi, dẫn đến $V(f(\\Delta)) = V(\\Delta)$.</p>'
        },
        {
          number: 5, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Chuẩn tắc afin & Phân loại ĐT cắt nhau / ĐT ảo song song',
          statement: '<p>Trong $\\mathbb{A}^2$, đưa về dạng chuẩn tắc afin và gọi tên hai đường bậc hai:</p>$$(G_1): x^2 + 2xy - 3y^2 - 4x - 4y + 4 = 0, \\qquad (G_2): x^2 - 6xy + 9y^2 + 2x - 6y + 5 = 0.$$',
          hints: ['$(G_1)$: $(x+y-2)^2 - 4y^2 = 0$; $(G_2)$: $(x-3y+1)^2 + 4 = 0$.'],
          rubric: [
            { step: '$(G_1) \\to X_1^2 - X_2^2 = 0$: dạng II ($r=2, k=1$), cặp ĐT thực cắt nhau', pts: 1.0 },
            { step: '$(G_2) \\to Y_1^2 + 1 = 0$: dạng I ($r=1, k=0$), cặp ĐT ảo song song', pts: 1.0 }
          ],
          solution: '<ul><li>$(G_1): (x+y-2)^2 - (2y)^2 = 0 \\implies X_1^2 - X_2^2 = 0$ ($\\det = 2 \\neq 0$): dạng II ($r=2, k=1$), <strong>cặp đường thẳng thực cắt nhau</strong>.</li><li>$(G_2): (x-3y+1)^2 + 4 = 0 \\implies Y_1^2 + 1 = 0$ ($Y_1 = \\frac{x-3y+1}{2}, Y_2 = y$, $\\det = \\frac{1}{2}$): dạng I ($r=1, k=0$), <strong>cặp đường thẳng ảo song song</strong>.</li></ul>'
        }
      ]
    },

    /* #7: Mặt nón tròn xoay + Ảnh m-phẳng + Parabol & Elip thực */
    {
      id: 'exam-azota-7',
      examTrack: 'azota-mh',
      badge: 'Bám Đề MH #7',
      title: 'Đề bám ảnh MH #7 — Mặt nón E³, Phép afin bảo toàn phẳng & Parabol',
      durationMinutes: 90,
      source: 'Mô phỏng sát 100% khung 5 bài ảnh ĐỀ MINH HỌA gốc',
      description: 'Đủ 5 câu đúng form ảnh: chiếu $\\mathbb{E}^5$ ($d=\\sqrt{6}$), phương tiệm cận $\\mathbb{A}^2$ (2 phương thực), chính tắc mặt nón bậc hai tròn xoay $\\mathbb{E}^3$, chứng minh phép afin biến $m$-phẳng thành $m$-phẳng & bảo toàn song song, phân loại parabol & elip thực.',
      problems: [
        {
          number: 1, points: 2, chapter: 2, lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc lên 3-phẳng trong $\\mathbb{E}^5$',
          statement: '<p>Trong $\\mathbb{E}^5$, tìm hình chiếu vuông góc $H$ của $M(2; 2; 0; 0; 0)$ lên cái phẳng $\\alpha$:</p>$$\\begin{cases} x_1 + x_2 - x_3 + x_5 - 1 = 0, \\\\ x_1 - x_2 + x_4 + x_5 - 3 = 0. \\end{cases}$$',
          quickCheck: { placeholder: 'VD: (2,0,1,1,0)', accept: ['(2,0,1,1,0)', '2,0,1,1,0'], displayAnswer: '$H(2, 0, 1, 1, 0)$' },
          hints: ['Giải hệ $4t_1 + t_2 = -3$, $t_1 + 4t_2 = 3$ được $t_1 = -1, t_2 = 1$.'],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$', pts: 0.4 },
            { step: 'Giải đúng $t_1 = -1, t_2 = 1$', pts: 1.0 },
            { step: 'Kết luận $H(2, 0, 1, 1, 0)$ ($d = \\sqrt{6}$)', pts: 0.6 }
          ],
          solution: '<p>Với $\\vec{n}_1=(1,1,-1,0,1), \\vec{n}_2=(1,-1,0,1,1)$, hệ $4t_1+t_2=-3, t_1+4t_2=3$ cho $t_1=-1, t_2=1$. Vậy $H = M - \\vec{n}_1 + \\vec{n}_2 = (2, 0, 1, 1, 0)$ (kiểm tra: $2+0-1+0=1$ ✓; $2-0+1+0=3$ ✓) và $d(M, \\alpha) = \\sqrt{6}$.</p>'
        },
        {
          number: 2, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Phương tiệm cận đường bậc hai trong $\\mathbb{A}^2$',
          statement: '<p>Trong $\\mathbb{A}^2$, tìm phương tiệm cận của $(S): x^2 + 5xy + 6y^2 - 3x + y - 2 = 0$.</p>',
          hints: ['Phân tích $(c_1 + 2c_2)(c_1 + 3c_2) = 0$.'],
          rubric: [
            { step: 'Viết đúng $\\varphi(c_1, c_2) = (c_1 + 2c_2)(c_1 + 3c_2) = 0$', pts: 1.0 },
            { step: 'Kết luận 2 phương thực $\\vec{c}_1 = (-2, 1), \\vec{c}_2 = (-3, 1)$', pts: 1.0 }
          ],
          solution: '<p>$(c_1 + 2c_2)(c_1 + 3c_2) = 0 \\iff c_1 = -2c_2$ hoặc $c_1 = -3c_2$. Vậy có $2$ phương tiệm cận thực phân biệt: $\\vec{c}_1 = (-2, 1)$ và $\\vec{c}_2 = (-3, 1)$.</p>'
        },
        {
          number: 3, points: 2, chapter: 2, lessonId: '2.9',
          topic: '§2.9 Chính tắc Ơclit mặt nón bậc hai trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ trực chuẩn, đưa $(S)$ về dạng chính tắc Ơclit và gọi tên:</p>$$-2x_1^2 + x_2^2 - 2x_3^2 + 4x_1x_2 - 8x_1x_3 + 4x_2x_3 + 12x_1 - 8x_2 + 12x_3 - 12 = 0.$$',
          hints: ['Tâm/đỉnh $I(1, 0, 1)$, $f(I) = 0$; trị riêng $\\lambda_1 = -7, \\lambda_2 = \\lambda_3 = 2$.'],
          rubric: [
            { step: 'Tìm đỉnh $I(1, 0, 1)$ và $f(I) = 0$', pts: 0.5 },
            { step: 'Tìm trị riêng $-7, 2, 2$ và cơ sở trực chuẩn hữu tỉ', pts: 1.0 },
            { step: 'Chính tắc $2z_2^2 + 2z_3^2 - 7z_1^2 = 0$ (mặt nón tròn xoay)', pts: 0.5 }
          ],
          solution: '<p>Với $\\vec{u}_1 = \\frac{1}{3}(2,-1,2)$ ($\\lambda_1=-7$), $\\vec{u}_2 = \\frac{1}{3}(2,2,-1)$, $\\vec{u}_3 = \\frac{1}{3}(-1,2,2)$ ($\\lambda_2=\\lambda_3=2$) và đỉnh $I(1,0,1)$ ($f(I)=0$), phương trình chính tắc là $2z_2^2 + 2z_3^2 - 7z_1^2 = 0$ — <strong>mặt nón bậc hai thực tròn xoay</strong>.</p>'
        },
        {
          number: 4, points: 2, chapter: 1, lessonId: '1.6',
          topic: '§1.6 Phép biến đổi afin bảo toàn $m$-phẳng & tính song song',
          statement: '<p>Cho phép biến đổi afin $f: \\mathbb{A}^n \\to \\mathbb{A}^n$. Chứng minh rằng:</p><p><strong>a)</strong> Ảnh của mọi $m$-phẳng $\\alpha$ là một $m$-phẳng $f(\\alpha)$.</p><p><strong>b)</strong> Nếu hai phẳng $\\alpha, \\beta$ song song thì $f(\\alpha)$ và $f(\\beta)$ song song.</p>',
          hints: ['Dùng $f(I + \\vec{\\alpha}) = f(I) + \\vec{f}(\\vec{\\alpha})$ và tính đẳng cấu tuyến tính của $\\vec{f}$.'],
          rubric: [
            { step: 'Câu a): Chứng minh $\\dim\\vec{f}(\\vec{\\alpha}) = \\dim\\vec{\\alpha} = m$', pts: 1.0 },
            { step: 'Câu b): Từ $\\vec{\\alpha} \\subseteq \\vec{\\beta} \\implies \\vec{f}(\\vec{\\alpha}) \\subseteq \\vec{f}(\\vec{\\beta})$', pts: 1.0 }
          ],
          solution: '<p><strong>a)</strong> Giả sử $\\alpha$ qua $I$ có phương $\\vec{\\alpha}$ ($\\dim\\vec{\\alpha} = m$). Với mọi $M \\in \\alpha$, $\\overrightarrow{f(I)f(M)} = \\vec{f}(\\overrightarrow{IM}) \\in \\vec{f}(\\vec{\\alpha})$, nên $f(\\alpha)$ là phẳng qua $f(I)$ có phương $\\vec{f}(\\vec{\\alpha})$. Do $\\vec{f}$ là đẳng cấu tuyến tính nên $\\dim\\vec{f}(\\vec{\\alpha}) = m$, vậy $f(\\alpha)$ là $m$-phẳng.</p><p><strong>b)</strong> Nếu $\\alpha \\parallel \\beta$ tức $\\vec{\\alpha} \\subseteq \\vec{\\beta}$ (hoặc ngược lại) thì $\\vec{f}(\\vec{\\alpha}) \\subseteq \\vec{f}(\\vec{\\beta})$. Nếu chúng rời nhau thì ảnh qua song ánh $f$ cũng rời nhau. Vậy $f(\\alpha) \\parallel f(\\beta)$.</p>'
        },
        {
          number: 5, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Chuẩn tắc afin & Phân loại parabol / elip thực',
          statement: '<p>Trong $\\mathbb{A}^2$, đưa về dạng chuẩn tắc afin và gọi tên:</p>$$(G_1): 4x^2 + 4xy + y^2 - 2x + 4y + 1 = 0, \\qquad (G_2): 2x^2 - 4xy + 3y^2 - 4x + 8y + 2 = 0.$$',
          hints: ['$(G_1)$: $(2x+y)^2 - 2(x - 2y - \\frac{1}{2}) = 0$; $(G_2)$: $2(x-y-1)^2 + (y+2)^2 - 4 = 0$.'],
          rubric: [
            { step: '$(G_1) \\to X_1^2 - 2X_2 = 0$: dạng III ($r=1, k=1$), parabol', pts: 1.0 },
            { step: '$(G_2) \\to Y_1^2 + Y_2^2 - 1 = 0$: dạng I ($r=2, k=2$), elip thực', pts: 1.0 }
          ],
          solution: '<ul><li>$(G_1): (2x+y)^2 - 2(x - 2y - \\frac{1}{2}) = 0 \\implies X_1^2 - 2X_2 = 0$ ($\\det = -5 \\neq 0$): dạng III ($r=1, k=1$), <strong>đường parabol</strong>.</li><li>$(G_2): 2(x-y-1)^2 + (y+2)^2 - 4 = 0 \\implies Y_1^2 + Y_2^2 - 1 = 0$ ($Y_1 = \\frac{x-y-1}{\\sqrt{2}}, Y_2 = \\frac{y+2}{2}$, $\\det \\neq 0$): dạng I ($r=2, k=2$), <strong>đường elip thực</strong>.</li></ul>'
        }
      ]
    },

    /* #8: Hypeboloit hai tầng tròn xoay + Tâm tỉ cự + Điểm đơn & Bất biến (r, k) */
    {
      id: 'exam-azota-8',
      examTrack: 'azota-mh',
      badge: 'Bám Đề MH #8',
      title: 'Đề bám ảnh MH #8 — Hypeboloit hai tầng, Tâm tỉ cự & Bất biến (r, k)',
      durationMinutes: 90,
      source: 'Mô phỏng sát 100% khung 5 bài ảnh ĐỀ MINH HỌA gốc',
      description: 'Đủ 5 câu đúng form ảnh: chiếu $\\mathbb{E}^5$ ($d=\\sqrt{10}$), phương tiệm cận $\\mathbb{A}^2$ (1 phương kép), chính tắc mặt hypeboloit hai tầng tròn xoay $\\mathbb{E}^3$, chứng minh quy tắc chèn tâm tỉ cự $\\mathbb{A}^n$, phân loại hypebol & điểm đơn.',
      problems: [
        {
          number: 1, points: 2, chapter: 2, lessonId: '2.4',
          topic: '§2.4 Hình chiếu vuông góc lên 3-phẳng trong $\\mathbb{E}^5$',
          statement: '<p>Trong $\\mathbb{E}^5$, tìm hình chiếu vuông góc $H$ của $M(0; -1; 0; 0; -2)$ lên cái phẳng $\\alpha$:</p>$$\\begin{cases} x_1 + x_2 + x_3 + x_4 - 4 = 0, \\\\ x_2 - x_3 + x_4 + x_5 - 2 = 0. \\end{cases}$$',
          quickCheck: { placeholder: 'VD: (1,1,0,2,-1)', accept: ['(1,1,0,2,-1)', '1,1,0,2,-1'], displayAnswer: '$H(1, 1, 0, 2, -1)$' },
          hints: ['Giải hệ $4t_1 + t_2 = 5$, $t_1 + 4t_2 = 5$ được $t_1 = t_2 = 1$.'],
          rubric: [
            { step: 'Xác định $\\vec{n}_1, \\vec{n}_2$', pts: 0.4 },
            { step: 'Lập và giải $t_1 = 1, t_2 = 1$', pts: 1.0 },
            { step: 'Kết luận $H(1, 1, 0, 2, -1)$ ($d = \\sqrt{10}$)', pts: 0.6 }
          ],
          solution: '<p>Hệ $4t_1+t_2=5, t_1+4t_2=5$ cho nghiệm ngay $t_1 = t_2 = 1$. Vậy $H = M + \\vec{n}_1 + \\vec{n}_2 = (1, 1, 0, 2, -1)$ (kiểm tra: $1+1+0+2=4$ ✓; $1-0+2-1=2$ ✓) và $d(M, \\alpha) = \\sqrt{1+4+0+4+1} = \\sqrt{10}$.</p>'
        },
        {
          number: 2, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Phương tiệm cận đường bậc hai trong $\\mathbb{A}^2$ (kép)',
          statement: '<p>Trong $\\mathbb{A}^2$, tìm phương tiệm cận của $(S): x^2 - 4xy + 4y^2 + 3x + y - 5 = 0$.</p>',
          hints: ['Phần bậc hai là $(c_1 - 2c_2)^2 = 0$.'],
          rubric: [
            { step: 'Viết $(c_1 - 2c_2)^2 = 0$', pts: 1.0 },
            { step: 'Kết luận duy nhất 1 phương kép $\\vec{c} = (2, 1)$', pts: 1.0 }
          ],
          solution: '<p>$(c_1 - 2c_2)^2 = 0 \\iff c_1 = 2c_2$. Vậy $(S)$ có duy nhất $1$ phương tiệm cận thực (kép) với VTCP $\\vec{c} = (2, 1)$.</p>'
        },
        {
          number: 3, points: 2, chapter: 2, lessonId: '2.9',
          topic: '§2.9 Chính tắc Ơclit mặt hypeboloit hai tầng tròn xoay trong $\\mathbb{E}^3$',
          statement: '<p>Trong $\\mathbb{E}^3$ trực chuẩn, đưa $(S)$ về dạng chính tắc Ơclit và gọi tên:</p>$$2x_1^2 - x_2^2 + 2x_3^2 - 4x_1x_2 + 8x_1x_3 - 4x_2x_3 - 4x_1 + 6x_2 - 17 = 0.$$',
          hints: ['Trị riêng của $A = \\begin{pmatrix} 2 & -2 & 4 \\\\ -2 & -1 & -2 \\\\ 4 & -2 & 2 \\end{pmatrix}$ là $7, -2, -2$.', 'Tâm $I(0, 1, 1)$, $f(I) = -14$.'],
          rubric: [
            { step: 'Tìm đúng tâm $I(0, 1, 1)$ và $f(I) = -14$', pts: 0.5 },
            { step: 'Tìm trị riêng $7, -2, -2$ và cơ sở trực chuẩn hữu tỉ', pts: 1.0 },
            { step: 'Chính tắc $\\frac{z_1^2}{2} - \\frac{z_2^2}{7} - \\frac{z_3^2}{7} = 1$ (hypeboloit hai tầng tròn xoay)', pts: 0.5 }
          ],
          solution: '<p>Ta có $[a] = (-2, 3, 0)^T, a_0 = -17$. Hệ tâm cho $I(0, 1, 1)$ và $f(I) = 0 + 3 + 0 - 17 = -14$. Trị riêng $\\lambda_1 = 7, \\lambda_2 = \\lambda_3 = -2$ với $\\vec{u}_1 = \\frac{1}{3}(2,-1,2), \\vec{u}_2 = \\frac{1}{3}(2,2,-1), \\vec{u}_3 = \\frac{1}{3}(-1,2,2)$ ($\\det Q = +1$). Chính tắc: $7z_1^2 - 2z_2^2 - 2z_3^2 - 14 = 0 \\iff \\frac{z_1^2}{2} - \\frac{z_2^2}{7} - \\frac{z_3^2}{7} = 1$ — <strong>mặt hypeboloit hai tầng tròn xoay</strong>.</p>'
        },
        {
          number: 4, points: 2, chapter: 1, lessonId: '1.4',
          topic: '§1.4 Quy tắc kết hợp tâm tỉ cự trong $\\mathbb{A}^n$',
          statement: '<p>Trong $\\mathbb{A}^n$, cho hệ điểm có trọng số $\\{(A_1, m_1), \\dots, (A_k, m_k), (B_1, n_1), \\dots, (B_l, n_l)\\}$ với $M = \\sum m_i \\neq 0$, $N = \\sum n_j \\neq 0$ và $M + N \\neq 0$. Chứng minh rằng nếu $G_A$ là tâm tỉ cự của $\\{(A_i, m_i)\\}$ và $G_B$ là tâm tỉ cự của $\\{(B_j, n_j)\\}$ thì tâm tỉ cự $G$ của toàn bộ hệ trùng với tâm tỉ cự của $\\{(G_A, M), (G_B, N)\\}$.</p>',
          hints: ['Dùng đẳng thức $\\sum m_i \\overrightarrow{OA_i} = M\\overrightarrow{OG_A}$ và $\\sum n_j \\overrightarrow{OB_j} = N\\overrightarrow{OG_B}$.'],
          rubric: [
            { step: 'Viết biểu thức tâm tỉ cự gốc $O$ tùy ý cho $G_A, G_B$', pts: 0.9 },
            { step: 'Chứng minh $M\\overrightarrow{GG_A} + N\\overrightarrow{GG_B} = \\vec{0}$ và kết luận', pts: 1.1 }
          ],
          solution: '<p>Với mọi gốc $O \\in \\mathbb{A}^n$, từ định nghĩa tâm tỉ cự ta có $\\sum_{i=1}^k m_i \\overrightarrow{OA_i} = M\\overrightarrow{OG_A}$ và $\\sum_{j=1}^l n_j \\overrightarrow{OB_j} = N\\overrightarrow{OG_B}$. Thay $O = G$ (tâm tỉ cự của toàn hệ) ta được:</p>$$M\\overrightarrow{GG_A} + N\\overrightarrow{GG_B} = \\sum m_i\\overrightarrow{GA_i} + \\sum n_j\\overrightarrow{GB_j} = \\vec{0}.$$<p>Vì $M + N \\neq 0$, theo tính duy nhất của tâm tỉ cự, $G$ chính là tâm tỉ cự của $\\{(G_A, M), (G_B, N)\\}$.</p>'
        },
        {
          number: 5, points: 2, chapter: 1, lessonId: '1.8',
          topic: '§1.8 Chuẩn tắc afin & Phân loại hypebol / điểm đơn',
          statement: '<p>Trong $\\mathbb{A}^2$, đưa về dạng chuẩn tắc afin, nêu cặp bất biến $(r, k)$ và tên gọi của:</p>$$(G_1): x^2 - y^2 + 4x - 2y - 1 = 0, \\qquad (G_2): 2x^2 - 2xy + y^2 - 2x + 1 = 0.$$',
          hints: ['$(G_1)$: $(x+2)^2 - (y+1)^2 - 4 = 0$; $(G_2)$: $(x-y)^2 + (x-1)^2 = 0$.'],
          rubric: [
            { step: '$(G_1) \\to X_1^2 - X_2^2 - 1 = 0$: dạng I ($r=2, k=1$), hypebol', pts: 1.0 },
            { step: '$(G_2) \\to Y_1^2 + Y_2^2 = 0$: dạng II ($r=2, k=2$), cặp ĐT ảo cắt nhau (điểm thực $(1, 1)$)', pts: 1.0 }
          ],
          solution: '<ul><li>$(G_1): (x+2)^2 - (y+1)^2 - 4 = 0 \\implies X_1^2 - X_2^2 - 1 = 0$ ($X_1=\\frac{x+2}{2}, X_2=\\frac{y+1}{2}$): dạng I ($r=2, k=1$), <strong>đường hypebol</strong>.</li><li>$(G_2): (x-y)^2 + (x-1)^2 = 0 \\implies Y_1^2 + Y_2^2 = 0$ ($\\det = 1 \\neq 0$): dạng II ($r=2, k=2$), <strong>cặp đường thẳng ảo cắt nhau</strong> (duy nhất điểm thực $(1, 1)$).</li></ul>'
        }
      ]
    }
  ];

  window.AfinApp.EXAMS = window.AfinApp.EXAMS.concat(extraMhExams);
})();
