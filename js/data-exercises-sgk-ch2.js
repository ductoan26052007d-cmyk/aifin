window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};
(function () {
  var sgk = {
    /* =========================================================
       §2.1 — Tích vô hướng, Tích có hướng & Tích hỗn hợp
       ========================================================= */
    '2.1': [
      {
        id: 'sgk-2.1-1',
        format: 'proof',
        level: 'basic',
        title: 'Đẳng thức hình bình hành và định lí Apollonius trong $\\mathbf{V}_E^n$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong không gian vectơ Ơclit $\\mathbf{V}_E^n$ ($n \\ge 2$):</p><p>a) Từ các tiên đề của tích vô hướng, chứng minh <strong>đẳng thức hình bình hành</strong>: $$|\\vec{u} + \\vec{v}|^2 + |\\vec{u} - \\vec{v}|^2 = 2(|\\vec{u}|^2 + |\\vec{v}|^2) \\quad \\forall\\, \\vec{u}, \\vec{v} \\in \\mathbf{V}_E^n.$$ Từ đó nêu ý nghĩa hình học về độ dài hai đường chéo và bốn cạnh của một hình bình hành $ABCD$.</p><p>b) Suy ra <strong>định lí Apollonius</strong>: với tam giác $ABC$ bất kì có $BC = a$, $CA = b$, $AB = c$ và $M$ là trung điểm cạnh $BC$, chứng minh đường trung tuyến $m_a = AM$ thỏa mãn $$m_a^2 = \\frac{2b^2 + 2c^2 - a^2}{4}.$$</p>',
        quickCheck: null,
        thinking: 'Nhận diện bài chứng minh đẳng thức mô-đun kinh điển từ tiên đề song tuyến tính và đối xứng của tích vô hướng.',
        approach: 'Khai triển $|\\vec{u} + \\vec{v}|^2 = (\\vec{u} + \\vec{v})\\cdot(\\vec{u} + \\vec{v})$ và $|\\vec{u} - \\vec{v}|^2$ rồi cộng theo vế để triệt tiêu số hạng chéo $2\\vec{u}\\cdot\\vec{v}$.',
        steps: [
          'Khai triển bình phương độ dài tổng và hiệu bằng tính chất song tuyến tính, đối xứng.',
          'Cộng vế theo vế để thu được đẳng thức hình bình hành và thay $\\vec{u} = \\overrightarrow{AB}$, $\\vec{v} = \\overrightarrow{AD}$.',
          'Với tam giác $ABC$, đặt $\\vec{u} = \\overrightarrow{AB}$, $\\vec{v} = \\overrightarrow{AC}$ và dùng $\\vec{u} + \\vec{v} = 2\\overrightarrow{AM}$, $\\vec{v} - \\vec{u} = \\overrightarrow{BC}$.'
        ],
        pitfalls: [
          'Không được dùng công thức tọa độ trực chuẩn khi đề yêu cầu chứng minh trực tiếp từ tiên đề tích vô hướng trong $\\mathbf{V}_E^n$.',
          'Nhầm dấu trừ trước $a^2$ trong định lí Apollonius: cạnh đối diện $a = BC$ mới mang dấu trừ.'
        ],
        hints: [
          'Dùng $|\\vec{x}|^2 = \\vec{x}\\cdot\\vec{x}$, tính giao hoán $\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}$ và tính phân phối của tích vô hướng.',
          'Trong câu b), đặt $\\vec{u} = \\overrightarrow{AB}$ và $\\vec{v} = \\overrightarrow{AC}$; khi đó $M$ là trung điểm $BC$ nên $\\overrightarrow{AM} = \\frac{1}{2}(\\vec{u} + \\vec{v})$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Đẳng thức hình bình hành):</strong> Sử dụng định nghĩa $|\\vec{x}|^2 = \\vec{x}\\cdot\\vec{x}$, tính phân phối và tính giao hoán $\\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u}$, ta có:</p>' +
          '$$|\\vec{u} + \\vec{v}|^2 = (\\vec{u} + \\vec{v})\\cdot(\\vec{u} + \\vec{v}) = |\\vec{u}|^2 + 2\\vec{u}\\cdot\\vec{v} + |\\vec{v}|^2,$$' +
          '$$|\\vec{u} - \\vec{v}|^2 = (\\vec{u} - \\vec{v})\\cdot(\\vec{u} - \\vec{v}) = |\\vec{u}|^2 - 2\\vec{u}\\cdot\\vec{v} + |\\vec{v}|^2.$$' +
          '<p>Cộng vế theo vế hai đẳng thức trên, số hạng $\\pm 2\\vec{u}\\cdot\\vec{v}$ tự triệt tiêu, thu được:</p>' +
          '$$|\\vec{u} + \\vec{v}|^2 + |\\vec{u} - \\vec{v}|^2 = 2(|\\vec{u}|^2 + |\\vec{v}|^2).$$' +
          '<p><strong>Ý nghĩa hình học:</strong> Với hình bình hành $ABCD$, đặt $\\vec{u} = \\overrightarrow{AB}$ và $\\vec{v} = \\overrightarrow{AD}$. Khi đó $\\vec{u} + \\vec{v} = \\overrightarrow{AC}$ và $\\vec{u} - \\vec{v} = \\overrightarrow{DB}$, đồng thời $AB = CD$ và $AD = BC$. Đẳng thức trở thành:</p>' +
          '$$AC^2 + BD^2 = AB^2 + BC^2 + CD^2 + DA^2,$$' +
          '<p>tức là tổng bình phương độ dài hai đường chéo bằng tổng bình phương độ dài bốn cạnh của hình bình hành.</p>' +
          '<p><strong>Bước 2 (Câu b — Định lí Apollonius):</strong> Trong $\\triangle ABC$, đặt $\\vec{u} = \\overrightarrow{AB}$ ($|\\vec{u}| = c$) và $\\vec{v} = \\overrightarrow{AC}$ ($|\\vec{v}| = b$). Vì $M$ là trung điểm $BC$ nên $\\vec{u} + \\vec{v} = 2\\overrightarrow{AM}$ ($|\\vec{u} + \\vec{v}| = 2m_a$) và $\\vec{v} - \\vec{u} = \\overrightarrow{BC}$ ($|\\vec{u} - \\vec{v}| = a$). Áp dụng đẳng thức hình bình hành:</p>' +
          '$$(2m_a)^2 + a^2 = 2(c^2 + b^2) \\iff 4m_a^2 = 2b^2 + 2c^2 - a^2 \\iff m_a^2 = \\frac{2b^2 + 2c^2 - a^2}{4}.$$'
      },
      {
        id: 'sgk-2.1-2',
        format: 'proof',
        level: 'intermediate',
        title: 'Chứng minh bất đẳng thức Cauchy–Schwarz và hệ quả trong $\\mathbf{V}_E^n$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong không gian vectơ Ơclit $\\mathbf{V}_E^n$:</p><p>a) Chứng minh <strong>bất đẳng thức Cauchy–Schwarz</strong>: $|\\vec{u}\\cdot\\vec{v}| \\le |\\vec{u}|\\,|\\vec{v}|$ với mọi $\\vec{u}, \\vec{v} \\in \\mathbf{V}_E^n$. Chỉ rõ điều kiện cần và đủ để dấu bằng xảy ra.</p><p>b) Suy ra bất đẳng thức tam giác $|\\vec{u} + \\vec{v}| \\le |\\vec{u}| + |\\vec{v}|$ (kèm điều kiện dấu bằng) và bất đẳng thức số thực: $$\\left(\\sum_{i=1}^n a_i\\right)^2 \\le n\\sum_{i=1}^n a_i^2 \\quad \\forall\\, a_1, \\dots, a_n \\in \\mathbb{R}.$$</p>',
        quickCheck: null,
        thinking: 'Xét tam thức bậc hai không âm $f(t) = |\\vec{u} + t\\vec{v}|^2 \\ge 0$ để chứng minh Cauchy–Schwarz không cần dùng khái niệm góc (vì chính Cauchy–Schwarz dùng để định nghĩa góc!).',
        approach: 'Tách riêng trường hợp $\\vec{v} = \\vec{0}$; khi $\\vec{v} \\neq \\vec{0}$ dùng biệt thức $\\Delta\' \\le 0$ của $f(t) = |\\vec{v}|^2 t^2 + 2(\\vec{u}\\cdot\\vec{v})t + |\\vec{u}|^2$.',
        steps: [
          'Kiểm tra riêng trường hợp $\\vec{v} = \\vec{0}$ (dấu bằng hiển nhiên).',
          'Khi $\\vec{v} \\neq \\vec{0}$, lập $f(t) = |\\vec{u} + t\\vec{v}|^2 \\ge 0$ với mọi $t \\in \\mathbb{R}$ và suy ra $\\Delta\' = (\\vec{u}\\cdot\\vec{v})^2 - |\\vec{u}|^2|\\vec{v}|^2 \\le 0$.',
          'Xét điều kiện $\\Delta\' = 0$: tồn tại nghiệm thực $t_0$ sao cho $f(t_0) = 0 \\iff \\vec{u} = -t_0\\vec{v}$.',
          'Khai triển $|\\vec{u}+\\vec{v}|^2$ để suy ra bất đẳng thức tam giác, rồi áp dụng Cauchy–Schwarz cho $(a_1,\\dots,a_n)$ và $(1,\\dots,1)$.'
        ],
        pitfalls: [
          'Lập luận vòng tròn nếu dùng $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos\\theta$ để chứng minh Cauchy–Schwarz.',
          'Điều kiện dấu bằng của bất đẳng thức tam giác chặt hơn Cauchy–Schwarz: cần $\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|$ (tức cùng hướng), không chỉ phụ thuộc tuyến tính.'
        ],
        hints: [
          'Với $\\vec{v} \\neq \\vec{0}$, $|\\vec{u} + t\\vec{v}|^2$ là tam thức bậc hai theo $t$ luôn nhận giá trị không âm trên $\\mathbb{R}$.',
          'Ở câu b), lưu ý $\\vec{u}\\cdot\\vec{v} \\le |\\vec{u}\\cdot\\vec{v}| \\le |\\vec{u}||\\vec{v}|$, dấu bằng đầu đòi hỏi $\\vec{u}\\cdot\\vec{v} \\ge 0$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Cauchy–Schwarz):</strong></p>' +
          '<p>- Nếu $\\vec{v} = \\vec{0}$ thì cả hai vế đều bằng $0$, bất đẳng thức và dấu bằng đều hiển nhiên đúng (khi đó $\\vec{u}, \\vec{v}$ phụ thuộc tuyến tính).</p>' +
          '<p>- Nếu $\\vec{v} \\neq \\vec{0}$, với mọi $t \\in \\mathbb{R}$, theo tiên đề xác định dương:</p>' +
          '$$f(t) = |\\vec{u} + t\\vec{v}|^2 = |\\vec{v}|^2 t^2 + 2(\\vec{u}\\cdot\\vec{v})t + |\\vec{u}|^2 \\ge 0.$$' +
          '<p>Vì hệ số $|\\vec{v}|^2 > 0$, tam thức bậc hai $f(t)$ luôn không âm trên $\\mathbb{R}$ khi và chỉ khi biệt thức thu gọn $\\Delta\' \\le 0$:</p>' +
          '$$\\Delta\' = (\\vec{u}\\cdot\\vec{v})^2 - |\\vec{u}|^2|\\vec{v}|^2 \\le 0 \\iff |\\vec{u}\\cdot\\vec{v}| \\le |\\vec{u}|\\,|\\vec{v}|.$$' +
          '<p><em>Điều kiện dấu bằng (khi $\\vec{v} \\neq \\vec{0}$):</em> xảy ra $\\iff \\Delta\' = 0 \\iff f(t)$ có nghiệm kép thực $t_0 \\iff |\\vec{u} + t_0\\vec{v}|^2 = 0 \\iff \\vec{u} = -t_0\\vec{v}$ (tức $\\vec{u}$ cùng phương với $\\vec{v}$). Gộp cả trường hợp $\\vec{v} = \\vec{0}$, dấu bằng xảy ra khi và chỉ khi $\\vec{u}, \\vec{v}$ <strong>phụ thuộc tuyến tính</strong>.</p>' +
          '<p><strong>Bước 2 (Câu b — Bất đẳng thức tam giác):</strong> Ta có:</p>' +
          '$$|\\vec{u} + \\vec{v}|^2 = |\\vec{u}|^2 + 2\\vec{u}\\cdot\\vec{v} + |\\vec{v}|^2 \\le |\\vec{u}|^2 + 2|\\vec{u}\\cdot\\vec{v}| + |\\vec{v}|^2 \\le |\\vec{u}|^2 + 2|\\vec{u}|\\,|\\vec{v}| + |\\vec{v}|^2 = (|\\vec{u}| + |\\vec{v}|)^2.$$' +
          '<p>Lấy căn bậc hai hai vế không âm được $|\\vec{u} + \\vec{v}| \\le |\\vec{u}| + |\\vec{v}|$. Dấu bằng xảy ra $\\iff \\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|$, tức là ít nhất một vectơ bằng $\\vec{0}$ hoặc $\\vec{u} = k\\vec{v}$ với $k > 0$ (hai vectơ cùng hướng).</p>' +
          '<p><strong>Bước 3 (Hệ quả đại số):</strong> Trong $\\mathbb{R}^n$ với tích vô hướng chính tắc, đặt $\\vec{a} = (a_1, \\dots, a_n)$ và $\\vec{1} = (1, \\dots, 1)$. Áp dụng $(\\vec{a}\\cdot\\vec{1})^2 \\le |\\vec{a}|^2|\\vec{1}|^2$:</p>' +
          '$$\\left(\\sum_{i=1}^n a_i\\right)^2 \\le \\left(\\sum_{i=1}^n a_i^2\\right)\\left(\\sum_{i=1}^n 1^2\\right) = n\\sum_{i=1}^n a_i^2,$$' +
          '<p>dấu bằng xảy ra khi và chỉ khi $a_1 = a_2 = \\dots = a_n$.</p>'
      },
      {
        id: 'sgk-2.1-3',
        format: 'proof',
        level: 'intermediate',
        title: 'Công thức tích kép có hướng a∧(b∧c) và đẳng thức Jacobi',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong không gian vectơ Ơclit định hướng $\\mathbf{V}_E^3$, với ba vectơ bất kì $\\vec{a}, \\vec{b}, \\vec{c}$:</p><p>a) Chứng minh công thức <strong>tích kép có hướng</strong>: $$\\vec{a} \\wedge (\\vec{b} \\wedge \\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}.$$</p><p>b) Suy ra <strong>đẳng thức Jacobi</strong>: $$\\vec{a} \\wedge (\\vec{b} \\wedge \\vec{c}) + \\vec{b} \\wedge (\\vec{c} \\wedge \\vec{a}) + \\vec{c} \\wedge (\\vec{a} \\wedge \\vec{b}) = \\vec{0}.$$</p>',
        quickCheck: null,
        thinking: 'Dùng phương pháp chọn cơ sở trực chuẩn thuận thích nghi với cặp $(\\vec{b}, \\vec{c})$ để rút gọn tính toán tọa độ xuống mức tối giản, đồng thời kiểm soát trường hợp suy biến.',
        approach: 'Nếu $\\vec{b}, \\vec{c}$ phụ thuộc tuyến tính thì hai vế đều bằng $\\vec{0}$. Nếu $\\vec{b}, \\vec{c}$ độc lập tuyến tính, chọn cơ sở trực chuẩn thuận $(\\vec{i}, \\vec{j}, \\vec{k})$ với $\\vec{i}$ cùng hướng $\\vec{b}$ và $\\vec{c} \\in \\operatorname{span}(\\vec{i}, \\vec{j})$.',
        steps: [
          'Kiểm tra trường hợp $\\vec{b}, \\vec{c}$ phụ thuộc tuyến tính (chẳng hạn $\\vec{b} = \\vec{0}$ hoặc $\\vec{c} = \\lambda\\vec{b}$).',
          'Khi $\\vec{b}, \\vec{c}$ độc lập tuyến tính, dựng cơ sở trực chuẩn thuận $(\\vec{i}, \\vec{j}, \\vec{k})$ để $\\vec{b} = (b_1, 0, 0)$ và $\\vec{c} = (c_1, c_2, 0)$ ($b_1 > 0, c_2 \\neq 0$).',
          'Đặt $\\vec{a} = (a_1, a_2, a_3)$, tính trực tiếp $\\vec{b}\\wedge\\vec{c}$ rồi $\\vec{a}\\wedge(\\vec{b}\\wedge\\vec{c})$ và đối chiếu với $(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$.',
          'Hoán vị vòng quanh $(\\vec{a}, \\vec{b}, \\vec{c})$ và cộng ba đẳng thức để thu được đẳng thức Jacobi.'
        ],
        pitfalls: [
          'Bỏ sót trường hợp $\\vec{b}, \\vec{c}$ cùng phương khi chọn cơ sở thích nghi.',
          'Nhầm thứ tự hai số hạng: $\\vec{a}\\wedge(\\vec{b}\\wedge\\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c}$ (mẹo nhớ: "bạc trừ cạp": $\\vec{b}(\\vec{a}\\cdot\\vec{c}) - \\vec{c}(\\vec{a}\\cdot\\vec{b})$).'
        ],
        hints: [
          'Nhận xét $\\vec{a}\\wedge(\\vec{b}\\wedge\\vec{c})$ vuông góc với $\\vec{b}\\wedge\\vec{c}$ nên nó luôn nằm trong $\\operatorname{span}(\\vec{b}, \\vec{c})$.',
          'Với $\\vec{b} = (b_1, 0, 0)$ và $\\vec{c} = (c_1, c_2, 0)$, ta có $\\vec{b}\\wedge\\vec{c} = (0, 0, b_1c_2)$ rất gọn!'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Trường hợp suy biến):</strong> Nếu $\\vec{b}, \\vec{c}$ phụ thuộc tuyến tính thì $\\vec{b}\\wedge\\vec{c} = \\vec{0}$, nên vế trái bằng $\\vec{0}$. Về vế phải: nếu $\\vec{b} = \\vec{0}$ hiển nhiên bằng $\\vec{0}$; nếu $\\vec{c} = \\lambda\\vec{b}$ thì $(\\vec{a}\\cdot\\lambda\\vec{b})\\vec{b} - (\\vec{a}\\cdot\\vec{b})(\\lambda\\vec{b}) = \\vec{0}$. Đẳng thức đúng.</p>' +
          '<p><strong>Bước 2 (Trường hợp $\\vec{b}, \\vec{c}$ độc lập tuyến tính):</strong> Chọn $\\vec{i} = \\frac{\\vec{b}}{|\\vec{b}|}$, chọn vectơ đơn vị $\\vec{j} \\in \\operatorname{span}(\\vec{b}, \\vec{c})$ trực giao với $\\vec{i}$ (bằng Gram–Schmidt), và đặt $\\vec{k} = \\vec{i}\\wedge\\vec{j}$. Khi đó $(\\vec{i}, \\vec{j}, \\vec{k})$ là cơ sở trực chuẩn thuận của $\\mathbf{V}_E^3$, trong đó:</p>' +
          '$$\\vec{b} = (b_1, 0, 0), \\quad \\vec{c} = (c_1, c_2, 0), \\quad \\vec{a} = (a_1, a_2, a_3).$$' +
          '<p>Tính vế trái: $\\vec{b}\\wedge\\vec{c} = (0, 0, b_1 c_2)$, suy ra:</p>' +
          '$$\\vec{a} \\wedge (\\vec{b} \\wedge \\vec{c}) = (a_1, a_2, a_3) \\wedge (0, 0, b_1 c_2) = (a_2 b_1 c_2,\\; -a_1 b_1 c_2,\\; 0).$$' +
          '<p>Tính vế phải: ta có $\\vec{a}\\cdot\\vec{c} = a_1 c_1 + a_2 c_2$ và $\\vec{a}\\cdot\\vec{b} = a_1 b_1$, do đó:</p>' +
          '$$(\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c} = (a_1 c_1 + a_2 c_2)(b_1, 0, 0) - a_1 b_1(c_1, c_2, 0) = (a_2 b_1 c_2,\\; -a_1 b_1 c_2,\\; 0).$$' +
          '<p>Hai vế bằng nhau trong cơ sở đã chọn, mà đẳng thức độc lập với việc chọn cơ sở trực chuẩn thuận, nên nó đúng với mọi $\\vec{a}, \\vec{b}, \\vec{c} \\in \\mathbf{V}_E^3$.</p>' +
          '<p><strong>Bước 3 (Câu b — Đẳng thức Jacobi):</strong> Áp dụng công thức câu a) cho ba hoán vị vòng quanh:</p>' +
          '$$\\vec{a} \\wedge (\\vec{b} \\wedge \\vec{c}) = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{a}\\cdot\\vec{b})\\vec{c},$$' +
          '$$\\vec{b} \\wedge (\\vec{c} \\wedge \\vec{a}) = (\\vec{b}\\cdot\\vec{a})\\vec{c} - (\\vec{b}\\cdot\\vec{c})\\vec{a},$$' +
          '$$\\vec{c} \\wedge (\\vec{a} \\wedge \\vec{b}) = (\\vec{c}\\cdot\\vec{b})\\vec{a} - (\\vec{c}\\cdot\\vec{a})\\vec{b}.$$' +
          '<p>Cộng vế theo vế và dùng tính giao hoán của tích vô hướng, cả ba cặp số hạng theo $\\vec{a}, \\vec{b}, \\vec{c}$ đều triệt tiêu từng đôi, suy ra tổng bằng $\\vec{0}$.</p>'
      },
      {
        id: 'sgk-2.1-4',
        format: 'calc',
        level: 'advanced',
        title: 'Đẳng thức Binet–Cauchy và đường cao tứ diện bằng tích hỗn hợp',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn thuận:</p><p>a) Chứng minh đẳng thức <strong>Binet–Cauchy</strong>: $$(\\vec{a}\\wedge\\vec{b})\\cdot(\\vec{c}\\wedge\\vec{d}) = \\begin{vmatrix} \\vec{a}\\cdot\\vec{c} & \\vec{a}\\cdot\\vec{d} \\\\ \\vec{b}\\cdot\\vec{c} & \\vec{b}\\cdot\\vec{d} \\end{vmatrix},$$ và kiểm chứng trực tiếp với $\\vec{a}=(1,2,-1)$, $\\vec{b}=(2,0,3)$, $\\vec{c}=(-1,1,2)$, $\\vec{d}=(3,-1,1)$.</p><p>b) Cho tứ diện $ABCD$ có $A(1,0,1)$, $B(2,2,0)$, $C(0,1,3)$, $D(4,-1,2)$. Chứng minh công thức đường cao hạ từ $D$ là $h_D = \\frac{|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})|}{|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}|}$ và tính $h_D$ (khi kiểm tra nhanh, nhập giá trị $h_D$).</p>',
        quickCheck: {
          placeholder: 'VD: 19/sqrt(35)',
          accept: ['19/sqrt(35)', '19sqrt(35)/35', '19/can(35)', '19can(35)/35'],
          displayAnswer: '$h_D = \\frac{19}{\\sqrt{35}} = \\frac{19\\sqrt{35}}{35}$'
        },
        thinking: 'Dùng tính hoán vị vòng quanh của tích hỗn hợp để biến $(\\vec{a}\\wedge\\vec{b})\\cdot(\\vec{c}\\wedge\\vec{d})$ thành tích kép có hướng, còn đường cao tứ diện suy ra từ công thức thể tích $V = \\frac{1}{3} S_{\\triangle ABC} h_D$.',
        approach: 'Đặt $\\vec{u} = \\vec{a}\\wedge\\vec{b}$, biến đổi $\\vec{u}\\cdot(\\vec{c}\\wedge\\vec{d}) = (\\vec{u}\\wedge\\vec{c})\\cdot\\vec{d}$ rồi áp dụng công thức tích kép có hướng.',
        steps: [
          'Viết $(\\vec{a}\\wedge\\vec{b})\\cdot(\\vec{c}\\wedge\\vec{d}) = \\big((\\vec{a}\\wedge\\vec{b})\\wedge\\vec{c}\\big)\\cdot\\vec{d}$ và khai triển $(\\vec{a}\\wedge\\vec{b})\\wedge\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$.',
          'Tính trực tiếp hai tích có hướng và đối chiếu với định thức Gram $2\\times 2$ cho bộ vectơ đã cho.',
          'Tính $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$, lập tích có hướng $\\overrightarrow{AB}\\wedge\\overrightarrow{AC}$ và tích hỗn hợp.',
          'Áp dụng $h_D = \\frac{3V}{S_{\\triangle ABC}} = \\frac{|(\\overrightarrow{AB},\\overrightarrow{AC},\\overrightarrow{AD})|}{|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}|}$.'
        ],
        pitfalls: [
          'Quên trị tuyệt đối ở tử số $|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})|$ khi tính thể tích hoặc chiều cao.',
          'Nhầm hệ số $\\frac{1}{6}$ với $\\frac{1}{2}$: $V = \\frac{1}{6}|(\\overrightarrow{AB},\\overrightarrow{AC},\\overrightarrow{AD})|$ và $S = \\frac{1}{2}|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}|$, nên khi chia $3V/S$ hệ số $3\\cdot\\frac{1}{6} / \\frac{1}{2} = 1$.'
        ],
        hints: [
          'Sử dụng tính chất $(\\vec{x}, \\vec{y}, \\vec{z}) = \\vec{x}\\cdot(\\vec{y}\\wedge\\vec{z}) = (\\vec{x}\\wedge\\vec{y})\\cdot\\vec{z}$ với $\\vec{x} = \\vec{a}\\wedge\\vec{b}$, $\\vec{y} = \\vec{c}$, $\\vec{z} = \\vec{d}$.',
          'Nhớ rằng $\\overrightarrow{AB}\\wedge\\overrightarrow{AC} \\neq \\vec{0}$ và tích hỗn hợp khác $0$ đồng thời khẳng định $A, B, C, D$ không đồng phẳng.'
        ],
        solution: '<p><strong>Bước 1 (Chứng minh Binet–Cauchy):</strong> Áp dụng tính chất tích hỗn hợp $(\\vec{x}\\wedge\\vec{y})\\cdot\\vec{z} = \\vec{x}\\cdot(\\vec{y}\\wedge\\vec{z})$ với $\\vec{x} = \\vec{a}\\wedge\\vec{b}$:</p>' +
          '$$(\\vec{a}\\wedge\\vec{b})\\cdot(\\vec{c}\\wedge\\vec{d}) = \\big((\\vec{a}\\wedge\\vec{b})\\wedge\\vec{c}\\big)\\cdot\\vec{d} = \\big((\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}\\big)\\cdot\\vec{d}$$' +
          '$$= (\\vec{a}\\cdot\\vec{c})(\\vec{b}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{b}\\cdot\\vec{c}) = \\begin{vmatrix} \\vec{a}\\cdot\\vec{c} & \\vec{a}\\cdot\\vec{d} \\\\ \\vec{b}\\cdot\\vec{c} & \\vec{b}\\cdot\\vec{d} \\end{vmatrix}.$$' +
          '<p><em>Kiểm chứng bằng số:</em></p>' +
          '<p>- Cách 1: $\\vec{a}\\wedge\\vec{b} = (2\\cdot 3 - (-1)\\cdot 0,\\; (-1)\\cdot 2 - 1\\cdot 3,\\; 1\\cdot 0 - 2\\cdot 2) = (6, -5, -4)$ và $\\vec{c}\\wedge\\vec{d} = (1\\cdot 1 - 2(-1),\\; 2\\cdot 3 - (-1)\\cdot 1,\\; (-1)(-1) - 1\\cdot 3) = (3, 7, -2)$. Suy ra $(\\vec{a}\\wedge\\vec{b})\\cdot(\\vec{c}\\wedge\\vec{d}) = 18 - 35 + 8 = -9$.</p>' +
          '<p>- Cách 2: $\\vec{a}\\cdot\\vec{c} = -1+2-2 = -1$, $\\vec{a}\\cdot\\vec{d} = 3-2-1 = 0$, $\\vec{b}\\cdot\\vec{c} = -2+0+6 = 4$, $\\vec{b}\\cdot\\vec{d} = 6+0+3 = 9$. Định thức bằng $(-1)\\cdot 9 - 0\\cdot 4 = -9$ (trùng khớp!).</p>' +
          '<p><strong>Bước 2 (Câu b — Đường cao tứ diện):</strong> Thể tích tứ diện $ABCD$ thỏa mãn $V = \\frac{1}{3} S_{\\triangle ABC} h_D$, đồng thời $V = \\frac{1}{6}|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})|$ và $S_{\\triangle ABC} = \\frac{1}{2}|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}|$ (khác $0$ vì $A,B,C$ không thẳng hàng). Suy ra:</p>' +
          '$$h_D = \\frac{3V}{S_{\\triangle ABC}} = \\frac{\\frac{1}{2}|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})|}{\\frac{1}{2}|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}|} = \\frac{|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})|}{|\\overrightarrow{AB}\\wedge\\overrightarrow{AC}|}.$$' +
          '<p>Thay số: $\\overrightarrow{AB} = (1, 2, -1)$, $\\overrightarrow{AC} = (-1, 1, 2)$, $\\overrightarrow{AD} = (3, -1, 1)$. Ta tính được:</p>' +
          '$$\\overrightarrow{AB}\\wedge\\overrightarrow{AC} = (4 - (-1),\\; 1 - 2,\\; 1 - (-2)) = (5, -1, 3), \\quad |\\overrightarrow{AB}\\wedge\\overrightarrow{AC}| = \\sqrt{25 + 1 + 9} = \\sqrt{35}.$$' +
          '$$(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}) = (5, -1, 3)\\cdot(3, -1, 1) = 15 + 1 + 3 = 19 \\neq 0.$$' +
          '<p>Vậy đường cao $h_D = \\frac{19}{\\sqrt{35}} = \\frac{19\\sqrt{35}}{35}$.</p>'
      }
    ],

    /* =========================================================
       §2.2 — Không gian Ơclit E^n
       ========================================================= */
    '2.2': [
      {
        id: 'sgk-2.2-1',
        format: 'proof',
        level: 'basic',
        title: 'Kiểm chứng tích vô hướng không chính tắc trên $\\mathbf{R}^2$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trên $\\mathbb{R}^2$, với mọi $\\vec{u} = (u_1, u_2)$ và $\\vec{v} = (v_1, v_2)$, định nghĩa phép toán: $$\\langle \\vec{u}, \\vec{v} \\rangle = 2u_1 v_1 - u_1 v_2 - u_2 v_1 + 3u_2 v_2.$$</p><p>a) Chứng minh $\\langle \\cdot, \\cdot \\rangle$ là một tích vô hướng trên $\\mathbb{R}^2$ (từ đó trang bị cấu trúc vectơ Ơclit mới cho $\\mathbb{R}^2$).</p><p>b) Tính độ dài $\\|\\vec{a}\\|$, $\\|\\vec{b}\\|$ và $\\cos(\\widehat{\\vec{a}, \\vec{b}})$ đối với tích vô hướng này khi $\\vec{a} = (1, 2)$ và $\\vec{b} = (2, -1)$. (Khi kiểm tra nhanh, nhập $\\|\\vec{a}\\|$).</p>',
        quickCheck: {
          placeholder: 'VD: sqrt(10)',
          accept: ['sqrt(10)', 'can(10)'],
          displayAnswer: '$\\|\\vec{a}\\| = \\sqrt{10}$, $\\|\\vec{b}\\| = \\sqrt{15}$, $\\cos(\\widehat{\\vec{a},\\vec{b}}) = -\\frac{1}{\\sqrt{6}}$'
        },
        thinking: 'Kiểm tra đủ $4$ tiên đề tích vô hướng; khâu quan trọng nhất là tách bình phương đủ để chứng minh tính xác định dương $\\langle \\vec{u}, \\vec{u} \\rangle > 0$ khi $\\vec{u} \\neq \\vec{0}$.',
        approach: 'Viết $\\langle \\vec{u}, \\vec{u} \\rangle = 2u_1^2 - 2u_1u_2 + 3u_2^2 = 2\\left(u_1 - \\frac{1}{2}u_2\\right)^2 + \\frac{5}{2}u_2^2$ để lập luận cả hai số hạng không âm.',
        steps: [
          'Kiểm tra tính đối xứng: $\\langle \\vec{v}, \\vec{u} \\rangle = \\langle \\vec{u}, \\vec{v} \\rangle$.',
          'Kiểm tra tính cộng tính và thuần nhất ở biến thứ nhất (biến thứ hai suy ra nhờ đối xứng).',
          'Tách bình phương đủ $\\langle \\vec{u}, \\vec{u} \\rangle$ để chứng minh xác định dương.',
          'Tính $\\langle \\vec{a}, \\vec{a} \\rangle$, $\\langle \\vec{b}, \\vec{b} \\rangle$, $\\langle \\vec{a}, \\vec{b} \\rangle$ rồi áp dụng công thức $\\cos\\theta = \\frac{\\langle \\vec{a}, \\vec{b} \\rangle}{\\|\\vec{a}\\|\\,\\|\\vec{b}\\|}$.'
        ],
        pitfalls: [
          'Thấy $\\vec{a} = (1, 2)$ và $\\vec{b} = (2, -1)$ rồi kết luận vội chúng vuông góc theo tích vô hướng chính tắc — ở đây $\\langle \\vec{a}, \\vec{b} \\rangle = -5 \\neq 0$!',
          'Quên kiểm tra chiều ngược lại của tiên đề xác định dương: $\\langle \\vec{u}, \\vec{u} \\rangle = 0 \\implies \\vec{u} = \\vec{0}$.'
        ],
        hints: [
          'Có thể viết gọn $\\langle \\vec{u}, \\vec{v} \\rangle = \\vec{u}^T G \\vec{v}$ với ma trận đối xứng $G = \\begin{pmatrix} 2 & -1 \\\\ -1 & 3 \\end{pmatrix}$.',
          'Để tách bình phương đủ: $2u_1^2 - 2u_1u_2 = 2\\left(u_1 - \\frac{u_2}{2}\\right)^2 - \\frac{u_2^2}{2}$.'
        ],
        solution: '<p><strong>Bước 1 (Kiểm chứng 4 tiên đề):</strong> Viết $\\langle \\vec{u}, \\vec{v} \\rangle = \\vec{u}^T G \\vec{v}$ với ma trận đối xứng $G = \\begin{pmatrix} 2 & -1 \\\\ -1 & 3 \\end{pmatrix}$ ($G^T = G$).</p>' +
          '<p>1) <em>Đối xứng:</em> $\\langle \\vec{v}, \\vec{u} \\rangle = \\vec{v}^T G \\vec{u} = (\\vec{v}^T G \\vec{u})^T = \\vec{u}^T G^T \\vec{v} = \\vec{u}^T G \\vec{v} = \\langle \\vec{u}, \\vec{v} \\rangle$.</p>' +
          '<p>2) <em>Cộng tính & 3) Thuần nhất:</em> với mọi $\\vec{u}, \\vec{w}, \\vec{v} \\in \\mathbb{R}^2$ và $\\lambda \\in \\mathbb{R}$, nhờ tính tuyến tính của phép nhân ma trận:</p>' +
          '$$\\langle \\vec{u} + \\vec{w}, \\vec{v} \\rangle = (\\vec{u}+\\vec{w})^T G \\vec{v} = \\langle \\vec{u}, \\vec{v} \\rangle + \\langle \\vec{w}, \\vec{v} \\rangle, \\qquad \\langle \\lambda\\vec{u}, \\vec{v} \\rangle = \\lambda\\langle \\vec{u}, \\vec{v} \\rangle.$$' +
          '<p>4) <em>Xác định dương:</em></p>' +
          '$$\\langle \\vec{u}, \\vec{u} \\rangle = 2u_1^2 - 2u_1u_2 + 3u_2^2 = 2\\left(u_1 - \\frac{1}{2}u_2\\right)^2 + \\frac{5}{2}u_2^2 \\ge 0.$$' +
          '<p>Dấu bằng xảy ra $\\iff \\begin{cases} u_2 = 0 \\\\ u_1 - \\frac{1}{2}u_2 = 0 \\end{cases} \\iff u_1 = u_2 = 0 \\iff \\vec{u} = \\vec{0}$. Vậy $\\langle \\cdot, \\cdot \\rangle$ là một tích vô hướng trên $\\mathbb{R}^2$.</p>' +
          '<p><strong>Bước 2 (Tính toán độ dài và góc):</strong> Với $\\vec{a} = (1, 2)$ và $\\vec{b} = (2, -1)$:</p>' +
          '$$\\|\\vec{a}\\|^2 = 2(1)^2 - 2(1)(2) + 3(2)^2 = 2 - 4 + 12 = 10 \\implies \\|\\vec{a}\\| = \\sqrt{10}.$$' +
          '$$\\|\\vec{b}\\|^2 = 2(2)^2 - 2(2)(-1) + 3(-1)^2 = 8 + 4 + 3 = 15 \\implies \\|\\vec{b}\\| = \\sqrt{15}.$$' +
          '$$\\langle \\vec{a}, \\vec{b} \\rangle = 2(1)(2) - (1)(-1) - (2)(2) + 3(2)(-1) = 4 + 1 - 4 - 6 = -5.$$' +
          '<p>Do đó:</p>' +
          '$$\\cos(\\widehat{\\vec{a}, \\vec{b}}) = \\frac{-5}{\\sqrt{10}\\cdot\\sqrt{15}} = \\frac{-5}{5\\sqrt{6}} = -\\frac{1}{\\sqrt{6}} = -\\frac{\\sqrt{6}}{6}.$$'
      },
      {
        id: 'sgk-2.2-2',
        format: 'proof',
        level: 'intermediate',
        title: 'Bất đẳng thức tam giác ngược và đặc trưng đoạn thẳng trong $\\mathbf{E}^n$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong không gian Ơclit $\\mathbf{E}^n$ ($n \\ge 1$), cho ba điểm bất kì $A, B, C$.</p><p>a) Chứng minh bất đẳng thức tam giác $d(A, C) \\le d(A, B) + d(B, C)$ và bất đẳng thức tam giác ngược $$|d(A, B) - d(A, C)| \\le d(B, C).$$</p><p>b) Chứng minh đặc trưng hình học của đoạn thẳng: $d(A, B) + d(B, C) = d(A, C) \\iff B \\in [AC]$ (tức tồn tại $t \\in [0, 1]$ sao cho $\\overrightarrow{AB} = t\\overrightarrow{AC}$). Từ đó tìm tập hợp các điểm $M \\in \\mathbf{E}^n$ làm $d(M, A) + d(M, B)$ đạt giá trị nhỏ nhất (với $A \\neq B$).</p>',
        quickCheck: null,
        thinking: 'Đưa toàn bộ khoảng cách về mô-đun vectơ $d(X,Y) = |\\overrightarrow{XY}|$ và khai thác chính xác điều kiện dấu bằng của bất đẳng thức tam giác.',
        approach: 'Câu a) áp dụng $|\\vec{u}+\\vec{v}| \\le |\\vec{u}|+|\\vec{v}|$ cho cả hai hoán vị $(A,B,C)$ và $(A,C,B)$. Câu b) xét hai trường hợp $B=A$, $B=C$ và $B \\notin \\{A, C\\}$ để chứng minh $\\overrightarrow{AB} = t\\overrightarrow{AC}$ với $t \\in [0,1]$.',
        steps: [
          'Đặt $\\vec{u} = \\overrightarrow{AB}$, $\\vec{v} = \\overrightarrow{BC}$, suy ra $\\overrightarrow{AC} = \\vec{u} + \\vec{v}$ và chứng minh $d(A,C) \\le d(A,B) + d(B,C)$.',
          'Chuyển vế hai bất đẳng thức $d(A,B) \\le d(A,C) + d(C,B)$ và $d(A,C) \\le d(A,B) + d(B,C)$ để suy ra $|d(A,B) - d(A,C)| \\le d(B,C)$.',
          'Chứng minh cả chiều thuận lẫn chiều đảo của $d(A,B)+d(B,C)=d(A,C) \\iff \\exists t\\in[0,1]: \\overrightarrow{AB}=t\\overrightarrow{AC}$.',
          'Áp dụng cho $d(M, A) + d(M, B) \\ge d(A, B)$ để kết luận giá trị nhỏ nhất là $AB$, đạt được khi và chỉ khi $M \\in [AB]$.'
        ],
        pitfalls: [
          'Khi suy ra $\\overrightarrow{AB} = t\\overrightarrow{AC}$, quên kiểm tra $t \\le 1$ (chỉ chứng minh $t \\ge 0$ mới suy ra $B$ thuộc tia $AC$, chưa đủ để $B \\in [AC]$).',
          'Bỏ sót hai đầu mút $B = A$ ($t = 0$) và $B = C$ ($t = 1$).'
        ],
        hints: [
          'Khi $\\vec{u} \\neq \\vec{0}$ và $\\vec{v} = k\\vec{u}$ với $k > 0$, tính $\\overrightarrow{AC} = (1+k)\\overrightarrow{AB}$ rồi đặt $t = \\frac{1}{1+k} \\in (0, 1)$.',
          'Nhận xét $d(M, A) + d(M, B) \\ge d(A, B)$ là một bất đẳng thức độc lập vị trí của $M$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a):</strong> Theo quy tắc Chasles, $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{BC}$. Áp dụng bất đẳng thức tam giác cho hai vectơ trong $\\mathbf{V}_E^n$:</p>' +
          '$$d(A, C) = |\\overrightarrow{AB} + \\overrightarrow{BC}| \\le |\\overrightarrow{AB}| + |\\overrightarrow{BC}| = d(A, B) + d(B, C).$$' +
          '<p>Đổi vai trò $B$ và $C$ (dùng $d(C,B) = d(B,C)$), ta đồng thời có:</p>' +
          '$$d(A, C) - d(A, B) \\le d(B, C) \\quad \\text{và} \\quad d(A, B) - d(A, C) \\le d(B, C),$$' +
          '<p>suy ra $|d(A, B) - d(A, C)| \\le d(B, C)$.</p>' +
          '<p><strong>Bước 2 (Câu b — Đặc trưng đoạn thẳng):</strong></p>' +
          '<p>- <em>Chiều đảo ($\\Leftarrow$):</em> Nếu $\\overrightarrow{AB} = t\\overrightarrow{AC}$ với $t \\in [0, 1]$ thì $\\overrightarrow{BC} = (1 - t)\\overrightarrow{AC}$ với $1 - t \\ge 0$. Do đó:</p>' +
          '$$d(A, B) + d(B, C) = t|\\overrightarrow{AC}| + (1 - t)|\\overrightarrow{AC}| = |\\overrightarrow{AC}| = d(A, C).$$' +
          '<p>- <em>Chiều thuận ($\\Rightarrow$):</em> Giả sử $|\\overrightarrow{AB} + \\overrightarrow{BC}| = |\\overrightarrow{AB}| + |\\overrightarrow{BC}|$. Theo điều kiện dấu bằng của bất đẳng thức tam giác:</p>' +
          '<p>+ Nếu $\\overrightarrow{AB} = \\vec{0}$ ($B = A$), chọn $t = 0 \\in [0,1]$ (chú ý nếu $A=C$ thì $B=A=C$, vẫn đúng với mọi $t\\in[0,1]$).</p>' +
          '<p>+ Nếu $\\overrightarrow{BC} = \\vec{0}$ ($B = C$), chọn $t = 1 \\in [0,1]$.</p>' +
          '<p>+ Nếu $\\overrightarrow{AB} \\neq \\vec{0}$ và $\\overrightarrow{BC} \\neq \\vec{0}$, tồn tại $k > 0$ sao cho $\\overrightarrow{BC} = k\\overrightarrow{AB}$. Khi đó $\\overrightarrow{AC} = (1 + k)\\overrightarrow{AB}$, suy ra $\\overrightarrow{AB} = t\\overrightarrow{AC}$ với $t = \\frac{1}{1+k} \\in (0, 1)$.</p>' +
          '<p><strong>Bước 3 (Ứng dụng cực tiểu):</strong> Với mọi $M \\in \\mathbf{E}^n$, ta có $d(M, A) + d(M, B) \\ge d(A, B) > 0$. Vậy giá trị nhỏ nhất của $d(M, A) + d(M, B)$ bằng $d(A, B)$, đạt được khi và chỉ khi $d(A, M) + d(M, B) = d(A, B) \\iff M \\in [AB]$.</p>'
      },
      {
        id: 'sgk-2.2-3',
        format: 'proof',
        level: 'intermediate',
        title: 'Cấu trúc Ơclit cảm sinh trên m-phẳng trong $\\mathbf{E}^n$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Cho $P$ là một $m$-phẳng ($1 \\le m \\le n$) của không gian Ơclit $\\mathbf{E}^n$ có phương $\\vec{P} \\subset \\mathbf{V}_E^n$. Chứng minh rằng bằng cách thu hẹp tích vô hướng của $\\mathbf{V}_E^n$ lên $\\vec{P}$, phẳng $P$ trở thành một không gian Ơclit $m$-chiều $\\mathbf{E}^m$ với khoảng cách cảm sinh trùng hoàn toàn với khoảng cách trong $\\mathbf{E}^n$.</p><p>b) Áp dụng cho mặt phẳng $(P): x_1 + x_2 - x_3 = 1$ trong $\\mathbf{E}^3$ trực chuẩn và ba điểm $A(1,0,0), B(0,1,0), C(1,1,1) \\in (P)$: lập một mục tiêu trực chuẩn $\\{A; \\vec{e}_1, \\vec{e}_2\\}$ của $(P)$ (lấy $\\vec{e}_1$ cùng hướng $\\overrightarrow{AB}$), tìm tọa độ của $B, C$ trong mục tiêu đó và kiểm chứng $d_P(B, C) = d_{\\mathbf{E}^3}(B, C)$. (Khi kiểm tra nhanh, nhập $d_P(B, C)$).</p>',
        quickCheck: {
          placeholder: 'VD: sqrt(2)',
          accept: ['sqrt(2)', 'can(2)'],
          displayAnswer: '$d_P(B, C) = d_{\\mathbf{E}^3}(B, C) = \\sqrt{2}$'
        },
        thinking: 'Đây là định lí nền tảng cho phép coi mọi đường thẳng, mặt phẳng, $m$-phẳng trong $\\mathbf{E}^n$ như không gian Ơclit độc lập $\\mathbf{E}^m$ mà không làm thay đổi phép đo độ dài và góc.',
        approach: 'Kiểm tra $P$ là không gian afin $m$-chiều liên kết với $\\vec{P}$, rồi kiểm tra hạn chế của tích vô hướng lên $\\vec{P}$ vẫn thỏa mãn $4$ tiên đề.',
        steps: [
          'Khẳng định $P$ là không gian afin liên kết với không gian vectơ con $\\vec{P}$ có $\\dim\\vec{P} = m$.',
          'Kiểm tra hạn chế $\\langle \\cdot, \\cdot \\rangle|_{\\vec{P}\\times\\vec{P}}$ bảo toàn $4$ tiên đề (đặc biệt xác định dương vì $\\vec{0} \\in \\vec{P}$).',
          'Đối chiếu $d_P(M,N) = \\sqrt{\\langle\\overrightarrow{MN},\\overrightarrow{MN}\\rangle|_{\\vec{P}}} = d_{\\mathbf{E}^n}(M,N)$ với mọi $M, N \\in P$.',
          'Trực chuẩn hóa $\\overrightarrow{AB}, \\overrightarrow{AC}$ để lập $\\{\\vec{e}_1, \\vec{e}_2\\}$ và kiểm tra khoảng cách trong tọa độ mới.'
        ],
        pitfalls: [
          'Trong câu b), quên kiểm tra ba điểm $A, B, C$ thực sự thuộc $(P)$ và không thẳng hàng trước khi dùng $\\overrightarrow{AB}, \\overrightarrow{AC}$ sinh phương $\\vec{P}$.',
          'Tính tọa độ của $C$ đối với mục tiêu trực chuẩn $\\{A; \\vec{e}_1, \\vec{e}_2\\}$ bị nhầm dấu khi lấy $\\overrightarrow{AC}\\cdot\\vec{e}_i$.'
        ],
        hints: [
          'Một biểu thức dạng toàn phương xác định dương trên toàn không gian $\\mathbf{V}_E^n$ thì tự động xác định dương trên mọi không gian con $\\vec{P}$.',
          'Ở câu b), $\\overrightarrow{AB} = (-1, 1, 0)$ và $\\overrightarrow{AC} = (0, 1, 1)$ đều vuông góc với pháp tuyến $\\vec{n} = (1, 1, -1)$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Cấu trúc Ơclit cảm sinh):</strong> Theo định nghĩa phẳng, $P$ cùng với không gian vectơ con $m$-chiều $\\vec{P} \\subset \\mathbf{V}_E^n$ lập thành một không gian afin $m$-chiều. Xét hạn chế của tích vô hướng $(\\cdot)$ từ $\\mathbf{V}_E^n$ lên $\\vec{P} \\times \\vec{P}$:</p>' +
          '<p>- Vì $\\vec{P}$ là không gian vectơ con nên các đẳng thức đối xứng, cộng tính, thuần nhất đúng với mọi vectơ trong $\\mathbf{V}_E^n$ hiển nhiên đúng với mọi vectơ trong $\\vec{P}$.</p>' +
          '<p>- Với mọi $\\vec{u} \\in \\vec{P}$, ta có $\\vec{u}\\cdot\\vec{u} \\ge 0$, và $\\vec{u}\\cdot\\vec{u} = 0 \\iff \\vec{u} = \\vec{0}$ (đúng vì $\\vec{u} \\in \\mathbf{V}_E^n$).</p>' +
          '<p>Do đó $(\\vec{P}, \\cdot)$ là không gian vectơ Ơclit $m$-chiều, kéo theo $P$ trở thành một không gian Ơclit $m$-chiều (gọi là <em>cấu trúc Ơclit cảm sinh</em>). Hơn nữa, với mọi $M, N \\in P$, ta có $\\overrightarrow{MN} \\in \\vec{P}$, nên:</p>' +
          '$$d_P(M, N) = \\sqrt{\\overrightarrow{MN}\\cdot\\overrightarrow{MN}} = d_{\\mathbf{E}^n}(M, N).$$' +
          '<p><strong>Bước 2 (Câu b — Áp dụng trong $\\mathbf{E}^3$):</strong> Kiểm tra: $1+0-0=1$, $0+1-0=1$, $1+1-1=1$, nên $A, B, C \\in (P)$. Ta có $\\overrightarrow{AB} = (-1, 1, 0)$ và $\\overrightarrow{AC} = (0, 1, 1)$ độc lập tuyến tính nên sinh phương $\\vec{P}$.</p>' +
          '<p>Trực chuẩn hóa Gram–Schmidt:</p>' +
          '$$\\vec{e}_1 = \\frac{\\overrightarrow{AB}}{|\\overrightarrow{AB}|} = \\frac{1}{\\sqrt{2}}(-1, 1, 0).$$' +
          '$$\\vec{f}_2 = \\overrightarrow{AC} - (\\overrightarrow{AC}\\cdot\\vec{e}_1)\\vec{e}_1 = (0, 1, 1) - \\frac{1}{2}(-1, 1, 0) = \\left(\\frac{1}{2}, \\frac{1}{2}, 1\\right) = \\frac{1}{2}(1, 1, 2).$$' +
          '$$\\vec{e}_2 = \\frac{\\vec{f}_2}{|\\vec{f}_2|} = \\frac{1}{\\sqrt{6}}(1, 1, 2).$$' +
          '<p>Kiểm tra $\\vec{e}_1\\cdot\\vec{e}_2 = 0$ và $|\\vec{e}_1| = |\\vec{e}_2| = 1$. Tọa độ của $B, C$ trong mục tiêu trực chuẩn $\\{A; \\vec{e}_1, \\vec{e}_2\\}$ là:</p>' +
          '<p>- $B$: $(\\overrightarrow{AB}\\cdot\\vec{e}_1,\\; \\overrightarrow{AB}\\cdot\\vec{e}_2) = (\\sqrt{2},\\; 0)$.</p>' +
          '<p>- $C$: $(\\overrightarrow{AC}\\cdot\\vec{e}_1,\\; \\overrightarrow{AC}\\cdot\\vec{e}_2) = \\left(\\frac{1}{\\sqrt{2}},\\; \\frac{3}{\\sqrt{6}}\\right) = \\left(\\frac{\\sqrt{2}}{2},\\; \\frac{\\sqrt{6}}{2}\\right)$.</p>' +
          '<p>Khoảng cách cảm sinh trong $(P)$:</p>' +
          '$$d_P(B, C) = \\sqrt{\\left(\\frac{\\sqrt{2}}{2} - \\sqrt{2}\\right)^2 + \\left(\\frac{\\sqrt{6}}{2} - 0\\right)^2} = \\sqrt{\\frac{2}{4} + \\frac{6}{4}} = \\sqrt{2}.$$' +
          '<p>Kiểm chứng trong $\\mathbf{E}^3$: $\\overrightarrow{BC} = (1, 0, 1) \\implies d_{\\mathbf{E}^3}(B, C) = \\sqrt{1^2 + 0^2 + 1^2} = \\sqrt{2}$ (trùng khớp!).</p>'
      },
      {
        id: 'sgk-2.2-4',
        format: 'calc',
        level: 'advanced',
        title: 'Trực giao trong không gian đa thức P_2(R) và không gian ma trận M_2(R)',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Trên không gian đa thức $\\mathcal{P}_2(\\mathbb{R})$ (bậc $\\le 2$), xét tích vô hướng $\\langle p, q \\rangle = \\int_{-1}^1 p(x)q(x)\\,dx$. Chứng minh hệ $\\{1,\\; x,\\; 3x^2 - 1\\}$ là một cơ sở trực giao của $\\mathcal{P}_2(\\mathbb{R})$ (các đa thức Legendre đầu tiên) và tìm giá trị nhỏ nhất của $I(a, b) = \\int_{-1}^1 (x^2 - ax - b)^2\\,dx$ với $a, b \\in \\mathbb{R}$.</p><p>b) Trên không gian ma trận vuông $M_2(\\mathbb{R})$ với tích vô hướng Frobenius $\\langle A, B \\rangle = \\operatorname{tr}(A^T B)$, chứng minh không gian các ma trận đối xứng $\\operatorname{Sym}_2$ và phản đối xứng $\\operatorname{Skew}_2$ là hai phần bù vuông góc của nhau.</p><p>(Khi kiểm tra nhanh, nhập giá trị nhỏ nhất của $I(a, b)$ ở câu a).</p>',
        quickCheck: {
          placeholder: 'VD: 8/45',
          accept: ['8/45'],
          displayAnswer: '$\\min I(a,b) = \\frac{8}{45}$ (đạt tại $a = 0, b = \\frac{1}{3}$)'
        },
        thinking: 'Mở rộng trực giác hình học Ơclit sang không gian hàm và ma trận: cực tiểu hóa $\\int_{-1}^1 (x^2 - q(x))^2\\,dx$ chính là tìm khoảng cách từ $x^2$ đến phẳng $W = \\operatorname{span}(1, x)$!',
        approach: 'Trong câu a), tính các tích phân $\\langle p_i, p_j \\rangle$ và dùng định lí hình chiếu vuông góc $q_0 = \\operatorname{proj}_W(x^2)$. Trong câu b), khai triển $A = \\frac{A+A^T}{2} + \\frac{A-A^T}{2}$ và chứng minh $\\operatorname{tr}(S^T K) = 0$.',
        steps: [
          'Tính ba tích vô hướng từng đôi của $p_0 = 1$, $p_1 = x$, $p_2 = 3x^2 - 1$ trên $[-1, 1]$ (tận dụng tính chẵn lẻ) và xác nhận cả ba đều khác $0$.',
          'Chiếu vuông góc $x^2$ lên $W = \\operatorname{span}(1, x)$: $q_0(x) = \\frac{\\langle x^2, 1 \\rangle}{\\langle 1, 1 \\rangle}\\cdot 1 + \\frac{\\langle x^2, x \\rangle}{\\langle x, x \\rangle}\\,x$.',
          'Tính $\\min I = \\|x^2 - q_0\\|^2 = \\int_{-1}^1 \\left(x^2 - \\frac{1}{3}\\right)^2 dx$.',
          'Với $S \\in \\operatorname{Sym}_2$ ($S^T = S$) và $K \\in \\operatorname{Skew}_2$ ($K^T = -K$), dùng $\\operatorname{tr}(M) = \\operatorname{tr}(M^T)$ để chứng minh $\\langle S, K \\rangle = 0$ rồi dùng số chiều.'
        ],
        pitfalls: [
          'Khi chiếu $x^2$ lên $\\operatorname{span}(1, x)$, quên chia cho $\\|1\\|^2 = \\int_{-1}^1 1\\,dx = 2$ (rất dễ nhầm thành $1$!).',
          'Trong câu b), chỉ chứng minh $\\operatorname{Sym}_2 \\perp \\operatorname{Skew}_2$ mà quên kiểm tra $M_2(\\mathbb{R}) = \\operatorname{Sym}_2 + \\operatorname{Skew}_2$ (hoặc so sánh số chiều $3 + 1 = 4$) để kết luận là bù vuông góc.'
        ],
        hints: [
          'Tích phân của hàm lẻ trên đoạn đối xứng $[-1, 1]$ luôn bằng $0$.',
          'Với $S^T = S$ và $K^T = -K$: $\\operatorname{tr}(S^T K) = \\operatorname{tr}((S^T K)^T) = \\operatorname{tr}(K^T S) = -\\operatorname{tr}(KS) = -\\operatorname{tr}(SK) = -\\operatorname{tr}(S^T K)$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Cơ sở trực giao Legendre):</strong> Đặt $p_0(x) = 1$, $p_1(x) = x$, $p_2(x) = 3x^2 - 1$. Các hàm này đều khác đa thức $0$ (nên có chuẩn dương). Tính tích vô hướng từng đôi:</p>' +
          '<p>- $\\langle p_0, p_1 \\rangle = \\int_{-1}^1 x\\,dx = 0$ (hàm lẻ).</p>' +
          '<p>- $\\langle p_1, p_2 \\rangle = \\int_{-1}^1 x(3x^2 - 1)\\,dx = 0$ (hàm lẻ).</p>' +
          '<p>- $\\langle p_0, p_2 \\rangle = \\int_{-1}^1 (3x^2 - 1)\\,dx = \\left[x^3 - x\\right]_{-1}^1 = 0 - 0 = 0$.</p>' +
          '<p>Ba vectơ khác $\\vec{0}$ đôi một trực giao trong không gian $3$-chiều $\\mathcal{P}_2(\\mathbb{R})$ nên lập thành một <strong>cơ sở trực giao</strong>.</p>' +
          '<p><strong>Bước 2 (Xấp xỉ bình phương tối thiểu):</strong> Ta có $I(a, b) = \\|x^2 - (ax + b)\\|^2$, đạt cực tiểu duy nhất khi $q_0(x) = ax + b$ là hình chiếu vuông góc của $x^2$ lên $W = \\operatorname{span}(p_0, p_1)$:</p>' +
          '$$q_0(x) = \\frac{\\langle x^2, 1 \\rangle}{\\langle 1, 1 \\rangle}\\cdot 1 + \\frac{\\langle x^2, x \\rangle}{\\langle x, x \\rangle}\\,x = \\frac{2/3}{2}\\cdot 1 + \\frac{0}{2/3}\\,x = \\frac{1}{3}.$$' +
          '<p>Suy ra $a = 0$, $b = \\frac{1}{3}$ (lưu ý $x^2 - \\frac{1}{3} = \\frac{1}{3}(3x^2 - 1) \\perp W$!). Giá trị nhỏ nhất là:</p>' +
          '$$\\min I(a, b) = \\int_{-1}^1 \\left(x^2 - \\frac{1}{3}\\right)^2 dx = \\int_{-1}^1 \\left(x^4 - \\frac{2}{3}x^2 + \\frac{1}{9}\\right) dx = 2\\left(\\frac{1}{5} - \\frac{2}{9} + \\frac{1}{9}\\right) = 2\\left(\\frac{1}{5} - \\frac{1}{9}\\right) = \\frac{8}{45}.$$' +
          '<p><strong>Bước 3 (Câu b — Bù vuông góc trong $M_2(\\mathbb{R})$):</strong> Lấy $S \\in \\operatorname{Sym}_2$ ($S^T = S$) và $K \\in \\operatorname{Skew}_2$ ($K^T = -K$). Dùng tính chất $\\operatorname{tr}(M^T) = \\operatorname{tr}(M)$ và $\\operatorname{tr}(XY) = \\operatorname{tr}(YX)$:</p>' +
          '$$\\langle S, K \\rangle = \\operatorname{tr}(S^T K) = \\operatorname{tr}(SK) = \\operatorname{tr}((SK)^T) = \\operatorname{tr}(K^T S^T) = \\operatorname{tr}(-KS) = -\\operatorname{tr}(SK) = -\\langle S, K \\rangle.$$' +
          '<p>Suy ra $2\\langle S, K \\rangle = 0 \\implies \\langle S, K \\rangle = 0$, tức $\\operatorname{Skew}_2 \\subset \\operatorname{Sym}_2^\\perp$. Mặt khác, mọi ma trận $A \\in M_2(\\mathbb{R})$ phân tích duy nhất thành $A = \\frac{A + A^T}{2} + \\frac{A - A^T}{2}$ với $\\frac{A+A^T}{2} \\in \\operatorname{Sym}_2$ và $\\frac{A-A^T}{2} \\in \\operatorname{Skew}_2$, nên $M_2(\\mathbb{R}) = \\operatorname{Sym}_2 \\oplus \\operatorname{Skew}_2$ (và $\\dim\\operatorname{Sym}_2 = 3$, $\\dim\\operatorname{Skew}_2 = 1$). Do đó $\\operatorname{Sym}_2^\\perp = \\operatorname{Skew}_2$ và $\\operatorname{Skew}_2^\\perp = \\operatorname{Sym}_2$.</p>'
      }
    ],

    /* =========================================================
       §2.3 — Mục tiêu trực chuẩn, Gram–Schmidt & Khoảng cách
       ========================================================= */
    '2.3': [
      {
        id: 'sgk-2.3-1',
        format: 'calc',
        level: 'basic',
        title: 'Trực giao hóa Gram–Schmidt đầy đủ và phân tích vectơ trong $\\mathbf{V}_E^3$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{V}_E^3$ đối với cơ sở trực chuẩn thuận, cho ba vectơ $\\vec{a}_1 = (1, 0, 1)$, $\\vec{a}_2 = (1, 1, 0)$ và $\\vec{a}_3 = (0, 1, 1)$.</p><p>a) Chứng minh $\\{\\vec{a}_1, \\vec{a}_2, \\vec{a}_3\\}$ là một cơ sở và áp dụng thuật toán <strong>Gram–Schmidt</strong> để xây dựng cơ sở trực chuẩn $\\{\\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$. Cho biết cơ sở thu được là thuận hay nghịch.</p><p>b) Tìm tọa độ $(y_1, y_2, y_3)$ của vectơ $\\vec{x} = (2, 1, 0)$ trong cơ sở trực chuẩn $\\{\\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$. (Khi kiểm tra nhanh, nhập giá trị $y_1$).</p>',
        quickCheck: {
          placeholder: 'VD: sqrt(2)',
          accept: ['sqrt(2)', 'can(2)'],
          displayAnswer: '$y_1 = \\sqrt{2}$, $y_2 = \\frac{2\\sqrt{6}}{3}$, $y_3 = -\\frac{\\sqrt{3}}{3}$'
        },
        thinking: 'Thực hiện trọn vẹn quy trình Gram–Schmidt 3 bước (trực giao hóa trước, chuẩn hóa sau để tránh phân số căn rối), sau đó tính tọa độ bằng phép chiếu $y_i = \\vec{x}\\cdot\\vec{e}_i$.',
        approach: 'Dựng lần lượt $\\vec{f}_1 = \\vec{a}_1$, $\\vec{f}_2 = \\vec{a}_2 - \\frac{\\vec{a}_2\\cdot\\vec{f}_1}{|\\vec{f}_1|^2}\\vec{f}_1$, $\\vec{f}_3 = \\vec{a}_3 - \\frac{\\vec{a}_3\\cdot\\vec{f}_1}{|\\vec{f}_1|^2}\\vec{f}_1 - \\frac{\\vec{a}_3\\cdot\\vec{f}_2}{|\\vec{f}_2|^2}\\vec{f}_2$ rồi chuẩn hóa.',
        steps: [
          'Tính $\\det(\\vec{a}_1, \\vec{a}_2, \\vec{a}_3) = 2 \\neq 0$ để khẳng định đây là một cơ sở (thuận).',
          'Tính các vectơ trực giao $\\vec{f}_1, \\vec{f}_2, \\vec{f}_3$ và kiểm tra từng cặp tích vô hướng bằng $0$.',
          'Chuẩn hóa $\\vec{e}_i = \\vec{f}_i / |\\vec{f}_i|$ và kiểm tra định thức $\\det(\\vec{e}_1, \\vec{e}_2, \\vec{e}_3) = +1$.',
          'Tính $y_i = \\vec{x}\\cdot\\vec{e}_i$ và kiểm chứng $|\\vec{x}|^2 = y_1^2 + y_2^2 + y_3^2$.'
        ],
        pitfalls: [
          'Khi tính $\\vec{f}_3$, quên trừ số hạng chiếu lên $\\vec{f}_2$ hoặc lấy nhầm $\\vec{a}_2$ thay vì $\\vec{f}_2$!',
          'Quên chia cho $|\\vec{f}_i|^2$ (không phải $|\\vec{f}_i|$) trong công thức chiếu khi $\\vec{f}_i$ chưa được chuẩn hóa.'
        ],
        hints: [
          'Khi tính $\\vec{f}_2 = \\left(\\frac{1}{2}, 1, -\\frac{1}{2}\\right)$, có thể dùng vectơ cùng phương $(1, 2, -1)$ để chuẩn hóa cho gọn.',
          'Kiểm tra tổng bình phương tọa độ mới: $y_1^2 + y_2^2 + y_3^2$ phải đúng bằng $2^2 + 1^2 + 0^2 = 5$.'
        ],
        solution: '<p><strong>Bước 1 (Kiểm tra cơ sở):</strong></p>' +
          '$$\\det\\begin{pmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{pmatrix} = 1(1 - 0) - 1(0 - 1) = 2 > 0,$$' +
          '<p>nên $\\{\\vec{a}_1, \\vec{a}_2, \\vec{a}_3\\}$ là một cơ sở thuận của $\\mathbf{V}_E^3$.</p>' +
          '<p><strong>Bước 2 (Trực giao hóa Gram–Schmidt):</strong></p>' +
          '<p>- Đặt $\\vec{f}_1 = \\vec{a}_1 = (1, 0, 1)$, có $|\\vec{f}_1|^2 = 2$.</p>' +
          '<p>- $\\vec{a}_2\\cdot\\vec{f}_1 = 1$, suy ra:</p>' +
          '$$\\vec{f}_2 = \\vec{a}_2 - \\frac{1}{2}\\vec{f}_1 = (1, 1, 0) - \\left(\\frac{1}{2}, 0, \\frac{1}{2}\\right) = \\left(\\frac{1}{2}, 1, -\\frac{1}{2}\\right) = \\frac{1}{2}(1, 2, -1), \\quad |\\vec{f}_2|^2 = \\frac{3}{2}.$$' +
          '<p>- $\\vec{a}_3\\cdot\\vec{f}_1 = 1$ và $\\vec{a}_3\\cdot\\vec{f}_2 = 1 - \\frac{1}{2} = \\frac{1}{2}$, suy ra:</p>' +
          '$$\\vec{f}_3 = \\vec{a}_3 - \\frac{1}{2}\\vec{f}_1 - \\frac{1/2}{3/2}\\vec{f}_2 = (0, 1, 1) - \\left(\\frac{1}{2}, 0, \\frac{1}{2}\\right) - \\left(\\frac{1}{6}, \\frac{1}{3}, -\\frac{1}{6}\\right) = \\left(-\\frac{2}{3}, \\frac{2}{3}, \\frac{2}{3}\\right) = \\frac{2}{3}(-1, 1, 1).$$' +
          '<p>Kiểm tra: $(1,0,1)\\cdot(1,2,-1) = 0$, $(1,0,1)\\cdot(-1,1,1) = 0$, $(1,2,-1)\\cdot(-1,1,1) = 0$ (chính xác).</p>' +
          '<p><strong>Bước 3 (Chuẩn hóa & xét hướng):</strong></p>' +
          '$$\\vec{e}_1 = \\frac{1}{\\sqrt{2}}(1, 0, 1), \\quad \\vec{e}_2 = \\frac{1}{\\sqrt{6}}(1, 2, -1), \\quad \\vec{e}_3 = \\frac{1}{\\sqrt{3}}(-1, 1, 1).$$' +
          '<p>Vì $\\det(\\vec{e}_1, \\vec{e}_2, \\vec{e}_3) = \\frac{1}{\\sqrt{2}\\sqrt{6}\\sqrt{3}}\\det\\begin{pmatrix} 1 & 1 & -1 \\\\ 0 & 2 & 1 \\\\ 1 & -1 & 1 \\end{pmatrix} = \\frac{6}{6} = +1$, nên đây là <strong>cơ sở trực chuẩn thuận</strong> (bảo toàn hướng của cơ sở ban đầu).</p>' +
          '<p><strong>Bước 4 (Tọa độ của $\\vec{x} = (2, 1, 0)$):</strong></p>' +
          '$$y_1 = \\vec{x}\\cdot\\vec{e}_1 = \\frac{2}{\\sqrt{2}} = \\sqrt{2}, \\quad y_2 = \\vec{x}\\cdot\\vec{e}_2 = \\frac{4}{\\sqrt{6}} = \\frac{2\\sqrt{6}}{3}, \\quad y_3 = \\vec{x}\\cdot\\vec{e}_3 = \\frac{-1}{\\sqrt{3}} = -\\frac{\\sqrt{3}}{3}.$$' +
          '<p><em>Kiểm tra:</em> $y_1^2 + y_2^2 + y_3^2 = 2 + \\frac{8}{3} + \\frac{1}{3} = 5 = 2^2 + 1^2 + 0^2$.</p>'
      },
      {
        id: 'sgk-2.3-2',
        format: 'proof',
        level: 'basic',
        title: 'Đặc trưng ma trận chuyển trực giao và cấu trúc nhóm O(n), SO(n)',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{V}_E^n$, gọi $\\mathcal{B} = \\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ là một cơ sở trực chuẩn và $C = (c_{ij})_{n\\times n}$ là ma trận chuyển từ $\\mathcal{B}$ sang một cơ sở $\\mathcal{B}\' = \\{\\vec{e}\'_1, \\dots, \\vec{e}\'_n\\}$ (tức cột thứ $j$ của $C$ là tọa độ của $\\vec{e}\'_j$ trong $\\mathcal{B}$).</p><p>a) Chứng minh $\\mathcal{B}\'$ là cơ sở trực chuẩn $\\iff C^T C = I_n$. Từ đó suy ra $C C^T = I_n$, $C^{-1} = C^T$, các hàng của $C$ cũng lập thành hệ trực chuẩn và $\\det C = \\pm 1$.</p><p>b) Chứng minh tập hợp các ma trận trực giao $O(n)$ là một nhóm con của $GL(n, \\mathbb{R})$ và $SO(n) = \\{C \\in O(n) : \\det C = 1\\}$ là nhóm con chuẩn tắc của $O(n)$.</p>',
        quickCheck: null,
        thinking: 'Nhận ra phần tử $(i, j)$ của tích ma trận $C^T C$ chính là tích vô hướng $\\vec{e}\'_i \\cdot \\vec{e}\'_j$ trong cơ sở trực chuẩn $\\mathcal{B}$.',
        approach: 'Ánh xạ điều kiện $\\vec{e}\'_i \\cdot \\vec{e}\'_j = \\delta_{ij}$ thành phương trình ma trận $C^T C = I_n$, sau đó sử dụng định lí nghịch đảo trái đồng thời là nghịch đảo phải cho ma trận vuông.',
        steps: [
          'Tính $(C^T C)_{ij} = \\sum_{k=1}^n c_{ki} c_{kj} = \\vec{e}\'_i\\cdot\\vec{e}\'_j$ và đối chiếu với $(I_n)_{ij} = \\delta_{ij}$.',
          'Từ $C^T C = I_n$ suy ra $C$ khả nghịch với $C^{-1} = C^T$, do đó $CC^T = I_n$ (các hàng trực chuẩn).',
          'Lấy định thức $(\\det C)^2 = 1 \\implies \\det C = \\pm 1$.',
          'Kiểm tra $3$ tiêu chuẩn nhóm con cho $O(n)$ và dùng đồng cấu nhóm $\\det: O(n) \\to \\{\\pm 1\\}$ để suy ra $SO(n) = \\ker(\\det) \\trianglelefteq O(n)$.'
        ],
        pitfalls: [
          'Nhầm thứ tự: $(C^T C)_{ij}$ là tích vô hướng hai <strong>cột</strong>, còn $(CC^T)_{ij}$ là tích vô hướng hai <strong>hàng</strong>.',
          'Kết luận $\\det C = \\pm 1 \\implies C$ trực giao (chiều đảo SAI, ví dụ $\\begin{pmatrix} 2 & 0 \\\\ 0 & 1/2 \\end{pmatrix}$ có $\\det = 1$ nhưng không trực giao!).'
        ],
        hints: [
          'Đối với ma trận vuông trên $\\mathbb{R}$, nếu $AB = I_n$ thì $A$ khả nghịch và $B = A^{-1}$, nên tự động có $BA = I_n$.',
          'Với mọi $A \\in O(n)$ và $B \\in SO(n)$, kiểm tra $\\det(ABA^{-1}) = \\det B = 1$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Đặc trưng $C^T C = I_n$):</strong> Vì cột thứ $j$ của $C$ là tọa độ $\\vec{e}\'_j = \\sum_{k=1}^n c_{kj}\\vec{e}_k$ trong cơ sở trực chuẩn $\\mathcal{B}$, ta có:</p>' +
          '$$\\vec{e}\'_i \\cdot \\vec{e}\'_j = \\sum_{k=1}^n c_{ki} c_{kj} = \\sum_{k=1}^n (C^T)_{ik} C_{kj} = (C^T C)_{ij}.$$' +
          '<p>Do đó $\\mathcal{B}\'$ trực chuẩn $\\iff \\vec{e}\'_i \\cdot \\vec{e}\'_j = \\delta_{ij}\\ (\\forall i, j) \\iff C^T C = I_n$.</p>' +
          '<p>Vì $C$ là ma trận vuông, $C^T C = I_n$ suy ra $C$ khả nghịch với $C^{-1} = C^T$, kéo theo $C C^T = C C^{-1} = I_n$. Đẳng thức $(CC^T)_{ij} = \\sum_{k=1}^n c_{ik} c_{jk} = \\delta_{ij}$ chứng tỏ $n$ hàng của $C$ cũng lập thành một hệ trực chuẩn trong $\\mathbb{R}^n$. Lấy định thức hai vế:</p>' +
          '$$\\det(C^T C) = \\det I_n \\iff (\\det C)^2 = 1 \\iff \\det C = \\pm 1.$$' +
          '<p><strong>Bước 2 (Câu b — Cấu trúc nhóm $O(n)$ và $SO(n)$):</strong></p>' +
          '<p>- Rõ ràng $I_n^T I_n = I_n$ nên $I_n \\in O(n)$.</p>' +
          '<p>- Nếu $A, B \\in O(n)$ thì $(AB)^T(AB) = B^T(A^T A)B = B^T I_n B = I_n$, nên $AB \\in O(n)$.</p>' +
          '<p>- Nếu $A \\in O(n)$ thì $A^{-1} = A^T$ và $(A^{-1})^T A^{-1} = A A^T = I_n$, nên $A^{-1} \\in O(n)$.</p>' +
          '<p>Vậy $O(n)$ là một nhóm con của $GL(n, \\mathbb{R})$. Hơn nữa, ánh xạ $\\det: O(n) \\to \\{-1, 1\\}$ là một đồng cấu nhóm (vì $\\det(AB) = \\det A\\,\\det B$) và là toàn ánh (vì $\\operatorname{diag}(-1, 1, \\dots, 1) \\in O(n)$ có định thức $-1$). Hạt nhân của đồng cấu này chính là $\\ker(\\det) = \\{C \\in O(n) : \\det C = 1\\} = SO(n)$, nên $SO(n)$ là một <strong>nhóm con chuẩn tắc</strong> (chỉ số $2$) của $O(n)$.</p>'
      },
      {
        id: 'sgk-2.3-3',
        format: 'calc',
        level: 'intermediate',
        title: 'Khoảng cách d(M, N) và diện tích tam giác trong mục tiêu xiên qua ma trận Gram',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$ cho một mục tiêu afin xiên $\\mathcal{R} = \\{O; \\vec{a}_1, \\vec{a}_2, \\vec{a}_3\\}$ biết $|\\vec{a}_1| = 1$, $|\\vec{a}_2| = 2$, $|\\vec{a}_3| = 2$, $(\\widehat{\\vec{a}_1, \\vec{a}_2}) = 60^\\circ$, $(\\widehat{\\vec{a}_2, \\vec{a}_3}) = 60^\\circ$ và $(\\widehat{\\vec{a}_1, \\vec{a}_3}) = 90^\\circ$.</p><p>a) Lập ma trận Gram $G$ của cơ sở $\\{\\vec{a}_1, \\vec{a}_2, \\vec{a}_3\\}$ và kiểm chứng $G$ xác định dương (tính $\\det G$).</p><p>b) Với hai điểm $M(2, -1, 1)$ và $N(0, 1, 2)$ đối với $\\mathcal{R}$, tính khoảng cách $d(M, N)$ và diện tích tam giác $OMN$ bằng định thức Gram. (Khi kiểm tra nhanh, nhập $d(M, N)$).</p>',
        quickCheck: {
          placeholder: 'VD: 2sqrt(6)',
          accept: ['2sqrt(6)', 'sqrt(24)', '2*sqrt(6)', '2can(6)', 'can(24)'],
          displayAnswer: '$d(M, N) = 2\\sqrt{6}$ và $S_{\\triangle OMN} = 2\\sqrt{6}$'
        },
        thinking: 'Trong mục tiêu KHÔNG trực chuẩn, tuyệt đối không dùng công thức Pythagoras $\\sqrt{\\sum (x_i - y_i)^2}$! Phải đưa mọi tích vô hướng về dạng song tuyến tính $X^T G Y$.',
        approach: 'Lập $G_{ij} = \\vec{a}_i\\cdot\\vec{a}_j$, tính $d(M, N)^2 = [\\overrightarrow{MN}]^T G [\\overrightarrow{MN}]$, và tính $S_{\\triangle OMN} = \\frac{1}{2}\\sqrt{\\det G(\\overrightarrow{OM}, \\overrightarrow{ON})}$.',
        steps: [
          'Tính 6 tích vô hướng $\\vec{a}_i\\cdot\\vec{a}_j$ để lập ma trận Gram đối xứng $G$.',
          'Kiểm tra $3$ định thức con chính góc trên trái $\\Delta_1, \\Delta_2, \\Delta_3 > 0$ (tiêu chuẩn Sylvester).',
          'Tính $\\overrightarrow{MN} = (-2, 2, 1)$ rồi tính $d(M, N) = \\sqrt{[\\overrightarrow{MN}]^T G [\\overrightarrow{MN}]}$.',
          'Tính ba tích vô hướng $\\overrightarrow{OM}^2$, $\\overrightarrow{OM}\\cdot\\overrightarrow{ON}$, $\\overrightarrow{ON}^2$ rồi áp dụng $S = \\frac{1}{2}\\sqrt{\\overrightarrow{OM}^2\\overrightarrow{ON}^2 - (\\overrightarrow{OM}\\cdot\\overrightarrow{ON})^2}$.'
        ],
        pitfalls: [
          'Dùng nhầm $\\sqrt{(-2)^2 + 2^2 + 1^2} = 3$ — đó là kết quả sai nghiêm trọng vì $\\mathcal{R}$ là mục tiêu xiên!',
          'Tính sai dấu của số hạng chéo $2g_{ij}x_ix_j$ khi khai triển dạng toàn phương.'
        ],
        hints: [
          'Ta có $\\vec{a}_1\\cdot\\vec{a}_2 = 1\\cdot 2\\cdot\\frac{1}{2} = 1$, $\\vec{a}_2\\cdot\\vec{a}_3 = 2\\cdot 2\\cdot\\frac{1}{2} = 2$, $\\vec{a}_1\\cdot\\vec{a}_3 = 0$.',
          'Định thức Gram của hai vectơ $\\vec{u}, \\vec{v}$ chính là $|\\vec{u}|^2|\\vec{v}|^2\\sin^2\\theta = (2S)^2$.'
        ],
        solution: '<p><strong>Bước 1 (Ma trận Gram $G$):</strong> Ta tính $\\vec{a}_1^2 = 1$, $\\vec{a}_2^2 = 4$, $\\vec{a}_3^2 = 4$, $\\vec{a}_1\\cdot\\vec{a}_2 = 1\\cdot 2\\cos 60^\\circ = 1$, $\\vec{a}_2\\cdot\\vec{a}_3 = 2\\cdot 2\\cos 60^\\circ = 2$, $\\vec{a}_1\\cdot\\vec{a}_3 = 0$. Do đó:</p>' +
          '$$G = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 4 & 2 \\\\ 0 & 2 & 4 \\end{pmatrix}.$$' +
          '<p>Các định thức con chính góc trên trái là $\\Delta_1 = 1 > 0$, $\\Delta_2 = \\begin{vmatrix} 1 & 1 \\\\ 1 & 4 \\end{vmatrix} = 3 > 0$, và $\\Delta_3 = \\det G = 1(16 - 4) - 1(4 - 0) = 8 > 0$. Vậy $G$ xác định dương (hệ $\\{\\vec{a}_1, \\vec{a}_2, \\vec{a}_3\\}$ thực sự tạo thành một cơ sở khả dĩ trong $\\mathbf{V}_E^3$).</p>' +
          '<p><strong>Bước 2 (Tính $d(M, N)$):</strong> Ta có $\\overrightarrow{MN} = (0 - 2,\\; 1 - (-1),\\; 2 - 1) = (-2, 2, 1)$. Nhân $G[\\overrightarrow{MN}]$:</p>' +
          '$$G\\begin{pmatrix} -2 \\\\ 2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -2 + 2 + 0 \\\\ -2 + 8 + 2 \\\\ 0 + 4 + 4 \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 8 \\\\ 8 \\end{pmatrix}.$$' +
          '<p>Suy ra:</p>' +
          '$$d(M, N)^2 = \\begin{pmatrix} -2 & 2 & 1 \\end{pmatrix}\\begin{pmatrix} 0 \\\\ 8 \\\\ 8 \\end{pmatrix} = 0 + 16 + 8 = 24 \\implies d(M, N) = 2\\sqrt{6}.$$' +
          '<p><strong>Bước 3 (Diện tích $\\triangle OMN$):</strong> Với $[\\overrightarrow{OM}] = (2, -1, 1)^T$ và $[\\overrightarrow{ON}] = (0, 1, 2)^T$:</p>' +
          '<p>- $G[\\overrightarrow{OM}] = (1, 0, 2)^T$, $G[\\overrightarrow{ON}] = (1, 8, 10)^T$.</p>' +
          '<p>- $\\overrightarrow{OM}^2 = 2(1) + (-1)(0) + 1(2) = 4$.</p>' +
          '<p>- $\\overrightarrow{ON}^2 = 0(1) + 1(8) + 2(10) = 28$.</p>' +
          '<p>- $\\overrightarrow{OM}\\cdot\\overrightarrow{ON} = 2(1) + (-1)(8) + 1(10) = 4$.</p>' +
          '<p>Vậy diện tích tam giác $OMN$ là:</p>' +
          '$$S_{\\triangle OMN} = \\frac{1}{2}\\sqrt{\\det\\begin{pmatrix} 4 & 4 \\\\ 4 & 28 \\end{pmatrix}} = \\frac{1}{2}\\sqrt{112 - 16} = \\frac{1}{2}\\sqrt{96} = 2\\sqrt{6}.$$'
      },
      {
        id: 'sgk-2.3-4',
        format: 'proof',
        level: 'advanced',
        title: 'Phân tích QR qua Gram–Schmidt và bất đẳng thức Hadamard',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{V}_E^n$ đã chọn một cơ sở trực chuẩn, cho ma trận vuông $A \\in M_n(\\mathbb{R})$ có các cột là $n$ vectơ $\\vec{a}_1, \\dots, \\vec{a}_n$.</p><p>a) Khi $A$ khả nghịch, chứng minh từ thuật toán Gram–Schmidt tồn tại duy nhất cách phân tích $A = QR$, trong đó $Q \\in O(n)$ và $R = (r_{ij})$ là ma trận tam giác trên có các phần tử đường chéo $r_{kk} > 0$.</p><p>b) Chứng minh <strong>bất đẳng thức Hadamard</strong> (cho cả trường hợp $A$ suy biến): $$|\\det A| \\le \\prod_{k=1}^n |\\vec{a}_k|,$$ và chứng minh nếu các cột đều khác $\\vec{0}$ thì dấu bằng xảy ra khi và chỉ khi các cột của $A$ đôi một trực giao.</p>',
        quickCheck: null,
        thinking: 'Nhìn lại thuật toán Gram–Schmidt dưới dạng ma trận: mỗi bước viết $\\vec{a}_k = \\sum_{j=1}^{k-1} (\\vec{a}_k\\cdot\\vec{e}_j)\\vec{e}_j + r_{kk}\\vec{e}_k$ chính là cột thứ $k$ của đẳng thức $A = QR$!',
        approach: 'Thiết lập $A = QR$ trực tiếp từ bước chuẩn hóa Gram–Schmidt; tính duy nhất chứng minh bằng cách xét $Q_1^T Q_2 = R_1 R_2^{-1}$ (vừa trực giao vừa tam giác trên với đường chéo dương $\\implies I_n$). Sau đó dùng Pythagoras $|\\vec{a}_k|^2 = \\sum_{j=1}^k r_{jk}^2 \\ge r_{kk}^2$.',
        steps: [
          'Đặt $r_{jk} = \\vec{a}_k\\cdot\\vec{e}_j$ ($j < k$), $\\vec{f}_k = \\vec{a}_k - \\sum_{j=1}^{k-1} r_{jk}\\vec{e}_j$, $r_{kk} = |\\vec{f}_k| > 0$, $\\vec{e}_k = \\vec{f}_k / r_{kk}$.',
          'Viết lại hệ thức thành $A = QR$ với cột $Q$ là $\\vec{e}_1, \\dots, \\vec{e}_n$ và $R$ tam giác trên đường chéo dương.',
          'Chứng minh tính duy nhất của $(Q, R)$ từ $Q_1^T Q_2 = R_1 R_2^{-1}$.',
          'Lấy định thức $|\\det A| = |\\det Q|\\prod_{k=1}^n r_{kk} = \\prod_{k=1}^n r_{kk} \\le \\prod_{k=1}^n |\\vec{a}_k|$ và xét điều kiện $r_{jk} = 0$ ($\\forall j < k$).'
        ],
        pitfalls: [
          'Quên xử lí trường hợp $A$ suy biến khi chứng minh bất đẳng thức Hadamard (khi $\\det A = 0$, vế trái bằng $0 \\le$ vế phải là hiển nhiên!).',
          'Khi chứng minh duy nhất, không chỉ ra vì sao ma trận vừa trực giao vừa tam giác trên có đường chéo dương bắt buộc là $I_n$.'
        ],
        hints: [
          'Nếu $D = R_1 R_2^{-1}$ là ma trận tam giác trên và đồng thời trực giao, thì $D^{-1} = D^T$ vừa tam giác trên vừa tam giác dưới, nên $D$ là ma trận đường chéo!',
          'Dấu bằng $|\\vec{a}_k|^2 = r_{kk}^2$ xảy ra $\\iff r_{jk} = 0$ với mọi $j < k \\iff \\vec{a}_k = r_{kk}\\vec{e}_k$.'
        ],
        solution: '<p><strong>Bước 1 (Tồn tại phân tích $A = QR$):</strong> Vì $A$ khả nghịch, các cột $\\vec{a}_1, \\dots, \\vec{a}_n$ độc lập tuyến tính. Áp dụng Gram–Schmidt theo quy nạp: giả sử đã có hệ trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_{k-1}\\}$ cùng span với $\\{\\vec{a}_1, \\dots, \\vec{a}_{k-1}\\}$. Đặt:</p>' +
          '$$r_{jk} = \\vec{a}_k\\cdot\\vec{e}_j \\ (j < k), \\qquad \\vec{f}_k = \\vec{a}_k - \\sum_{j=1}^{k-1} r_{jk}\\vec{e}_j.$$' +
          '<p>Do $\\vec{a}_k \\notin \\operatorname{span}(\\vec{a}_1, \\dots, \\vec{a}_{k-1})$ nên $\\vec{f}_k \\neq \\vec{0}$, tức $r_{kk} = |\\vec{f}_k| > 0$. Đặt $\\vec{e}_k = \\frac{\\vec{f}_k}{r_{kk}}$, ta thu được $\\vec{a}_k = \\sum_{j=1}^k r_{jk}\\vec{e}_j$. Xếp $Q = [\\vec{e}_1\\ \\cdots\\ \\vec{e}_n] \\in O(n)$ và $R = (r_{jk})$ (với $r_{jk} = 0$ khi $j > k$), ta có $A = QR$ với $r_{kk} > 0$.</p>' +
          '<p><strong>Bước 2 (Tính duy nhất):</strong> Giả sử $A = Q_1 R_1 = Q_2 R_2$. Vì $R_1, R_2$ khả nghịch (đường chéo dương), đặt $D = Q_1^T Q_2 = R_1 R_2^{-1}$. Ma trận $D$ vừa thuộc $O(n)$, vừa tam giác trên có đường chéo dương (tích hai ma trận tam giác trên có đường chéo dương). Suy ra $D^T = D^{-1}$ cũng tam giác trên, mà $D^T$ tam giác dưới, nên $D$ là ma trận đường chéo. Vì $D \\in O(n)$ nên $d_{kk}^2 = 1$; lại có $d_{kk} > 0$ nên $d_{kk} = 1$, tức $D = I_n$. Do đó $Q_1 = Q_2$ và $R_1 = R_2$.</p>' +
          '<p><strong>Bước 3 (Bất đẳng thức Hadamard):</strong></p>' +
          '<p>- Nếu $A$ suy biến thì $|\\det A| = 0 \\le \\prod_{k=1}^n |\\vec{a}_k|$ (hiển nhiên). Nếu các cột đều khác $\\vec{0}$ thì vế phải dương chặt, nên không thể xảy ra dấu bằng (và các cột suy biến khác $\\vec{0}$ cũng không thể đôi một trực giao).</p>' +
          '<p>- Nếu $A$ khả nghịch, viết $A = QR$. Do $|\\det Q| = 1$ và $R$ tam giác trên với $r_{kk} > 0$, ta có:</p>' +
          '$$|\\det A| = |\\det Q|\\,|\\det R| = \\prod_{k=1}^n r_{kk}.$$' +
          '<p>Mặt khác, theo định lí Pythagoras trong hệ trực chuẩn $\\{\\vec{e}_j\\}$, với mỗi $k = 1, \\dots, n$:</p>' +
          '$$|\\vec{a}_k|^2 = \\sum_{j=1}^k r_{jk}^2 = r_{kk}^2 + \\sum_{j=1}^{k-1} r_{jk}^2 \\ge r_{kk}^2 \\implies r_{kk} \\le |\\vec{a}_k|.$$' +
          '<p>Nhân $n$ bất đẳng thức dương trên thu được $|\\det A| \\le \\prod_{k=1}^n |\\vec{a}_k|$. Dấu bằng xảy ra $\\iff r_{jk} = 0$ với mọi $1 \\le j < k \\le n \\iff \\vec{a}_k = r_{kk}\\vec{e}_k$ với mọi $k \\iff$ các cột $\\vec{a}_1, \\dots, \\vec{a}_n$ đôi một trực giao.</p>'
      }
    ],

    /* =========================================================
       §2.4 — Bù vuông góc, hình chiếu & khoảng cách
       ========================================================= */
    '2.4': [
      {
        id: 'sgk-2.4-1',
        format: 'calc',
        level: 'basic',
        title: 'Đường vuông góc chung và chân đoạn vuông góc chung của hai đường thẳng chéo nhau trong $\\mathbf{E}^3$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho hai đường thẳng: $$d_1: \\begin{cases} x_1 = -1 + t \\\\ x_2 = 4 - t \\\\ x_3 = 0 \\end{cases} \\qquad \\text{và} \\qquad d_2: \\begin{cases} x_1 = 3 + u \\\\ x_2 = 3 \\\\ x_3 = -u \\end{cases} \\quad (t, u \\in \\mathbb{R}).$$</p><p>a) Chứng minh $d_1, d_2$ chéo nhau và tính khoảng cách $d(d_1, d_2)$.</p><p>b) Tìm tọa độ hai chân đường vuông góc chung $H \\in d_1$, $K \\in d_2$ và viết phương trình đường vuông góc chung $\\Delta = HK$. (Khi kiểm tra nhanh, nhập tọa độ điểm $H$).</p>',
        quickCheck: {
          placeholder: 'VD: (1,2,0)',
          accept: ['(1,2,0)', '1,2,0'],
          displayAnswer: '$H(1, 2, 0)$, $K(2, 3, 1)$, $d(d_1, d_2) = \\sqrt{3}$'
        },
        thinking: 'Tham số hóa $H(t) \\in d_1$ và $K(u) \\in d_2$ rồi giải hệ $2$ phương trình $\\overrightarrow{HK}\\cdot\\vec{u}_1 = 0$, $\\overrightarrow{HK}\\cdot\\vec{u}_2 = 0$ để tìm đồng thời $H, K$, khoảng cách và đường vuông góc chung.',
        approach: 'Kiểm chứng $(\\overrightarrow{A_1A_2}, \\vec{u}_1, \\vec{u}_2) \\neq 0$ để khẳng định chéo nhau, sau đó giải hệ trực giao tìm $(t, u)$.',
        steps: [
          'Đọc điểm và VTCP: $A_1(-1, 4, 0), \\vec{u}_1(1, -1, 0)$ và $A_2(3, 3, 0), \\vec{u}_2(1, 0, -1)$.',
          'Tính $\\vec{u}_1\\wedge\\vec{u}_2 = (1, 1, 1)$ và tích hỗn hợp $(\\overrightarrow{A_1A_2}, \\vec{u}_1, \\vec{u}_2) = 3 \\neq 0$, suy ra chéo nhau và $d = \\frac{3}{\\sqrt{3}} = \\sqrt{3}$.',
          'Lập $\\overrightarrow{HK} = (4 + u - t,\\; -1 + t,\\; -u)$ và giải hệ $\\overrightarrow{HK}\\cdot\\vec{u}_1 = 0$, $\\overrightarrow{HK}\\cdot\\vec{u}_2 = 0$.',
          'Suy ra $H, K$, đối chiếu $|\\overrightarrow{HK}| = \\sqrt{3}$ và viết phương trình chính tắc của $\\Delta = HK$.'
        ],
        pitfalls: [
          'Dùng nhầm cùng một tham số $t$ cho cả hai đường thẳng $d_1$ và $d_2$!',
          'Viết $\\Delta$ đi qua $H$ nhưng quên kiểm tra $\\overrightarrow{HK}$ thực sự song song với $\\vec{u}_1\\wedge\\vec{u}_2$.'
        ],
        hints: [
          'Từ $\\overrightarrow{HK}\\cdot\\vec{u}_1 = 0$ được $5 + u - 2t = 0$; từ $\\overrightarrow{HK}\\cdot\\vec{u}_2 = 0$ được $4 + 2u - t = 0$.',
          'Sau khi tìm được $H, K$, kiểm chứng lại $\\overrightarrow{HK}\\cdot\\vec{u}_1 = 0$, $\\overrightarrow{HK}\\cdot\\vec{u}_2 = 0$ và $|\\overrightarrow{HK}| = d(d_1, d_2)$.'
        ],
        solution: '<p><strong>Bước 1 (Chứng minh chéo nhau và khoảng cách):</strong> Ta có $A_1(-1, 4, 0)$, $\\vec{u}_1 = (1, -1, 0)$ và $A_2(3, 3, 0)$, $\\vec{u}_2 = (1, 0, -1)$, nên $\\overrightarrow{A_1A_2} = (4, -1, 0)$. Tính:</p>' +
          '$$\\vec{u}_1 \\wedge \\vec{u}_2 = \\left(\\begin{vmatrix} -1 & 0 \\\\ 0 & -1 \\end{vmatrix},\\; \\begin{vmatrix} 0 & 1 \\\\ -1 & 1 \\end{vmatrix},\\; \\begin{vmatrix} 1 & -1 \\\\ 1 & 0 \\end{vmatrix}\\right) = (1, 1, 1).$$' +
          '$$(\\overrightarrow{A_1A_2}, \\vec{u}_1, \\vec{u}_2) = (4, -1, 0)\\cdot(1, 1, 1) = 3 \\neq 0.$$' +
          '<p>Vậy $d_1, d_2$ chéo nhau và khoảng cách giữa chúng là $d(d_1, d_2) = \\frac{|3|}{|(1,1,1)|} = \\frac{3}{\\sqrt{3}} = \\sqrt{3}$.</p>' +
          '<p><strong>Bước 2 (Tìm $H, K$ và đường vuông góc chung $\\Delta$):</strong> Lấy $H(-1+t,\\; 4-t,\\; 0) \\in d_1$ và $K(3+u,\\; 3,\\; -u) \\in d_2$, ta có $\\overrightarrow{HK} = (4+u-t,\\; t-1,\\; -u)$. Điều kiện vuông góc chung:</p>' +
          '$$\\begin{cases} \\overrightarrow{HK}\\cdot\\vec{u}_1 = 0 \\\\ \\overrightarrow{HK}\\cdot\\vec{u}_2 = 0 \\end{cases} \\iff \\begin{cases} (4+u-t) - (t-1) = 0 \\\\ (4+u-t) + u = 0 \\end{cases} \\iff \\begin{cases} 2t - u = 5 \\\\ t - 2u = 4 \\end{cases}$$' +
          '<p>Giải hệ: nhân phương trình (2) với $2$ rồi trừ (1) được $-3u = 3 \\iff u = -1$, suy ra $t = 2$.</p>' +
          '<p>Vậy $H(1, 2, 0)$ và $K(2, 3, 1)$. Kiểm tra: $\\overrightarrow{HK} = (1, 1, 1) = \\vec{u}_1\\wedge\\vec{u}_2$ và $|\\overrightarrow{HK}| = \\sqrt{3} = d(d_1, d_2)$ (chính xác!). Phương trình đường vuông góc chung $\\Delta$ là:</p>' +
          '$$\\Delta: \\frac{x_1 - 1}{1} = \\frac{x_2 - 2}{1} = \\frac{x_3}{1}.$$'
      },
      {
        id: 'sgk-2.4-2',
        format: 'proof',
        level: 'basic',
        title: 'Phân tích trực giao, bù vuông góc kép và định lí hình chiếu ngắn nhất',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Trong $\\mathbf{V}_E^n$, cho hai không gian vectơ con $W, W_1, W_2$. Chứng minh: $$\\mathbf{V}_E^n = W \\oplus W^\\perp, \\qquad (W^\\perp)^\\perp = W, \\qquad (W_1 + W_2)^\\perp = W_1^\\perp \\cap W_2^\\perp.$$</p><p>b) Trong $\\mathbf{E}^n$, cho một $m$-phẳng $P$ và một điểm $M \\notin P$. Chứng minh hình chiếu vuông góc $H$ của $M$ lên $P$ tồn tại duy nhất và là điểm duy nhất của $P$ gần $M$ nhất (tức $d(M, X) > d(M, H)$ với mọi $X \\in P \\setminus \\{H\\}$).</p>',
        quickCheck: null,
        thinking: 'Đây là bộ ba tính chất cốt lõi của quan hệ trực giao trong không gian hữu hạn chiều $\\mathbf{V}_E^n$ và ý nghĩa biến phân của phép chiếu vuông góc.',
        approach: 'Dùng cơ sở trực chuẩn của $W$ để chứng minh $\\mathbf{V}_E^n = W \\oplus W^\\perp$, sau đó so sánh số chiều để suy ra $(W^\\perp)^\\perp = W$. Trong câu b), áp dụng định lí Pythagoras cho $\\overrightarrow{MX} = \\overrightarrow{MH} + \\overrightarrow{HX}$.',
        steps: [
          'Chứng minh $W \\cap W^\\perp = \\{\\vec{0}\\}$ bằng tiên đề xác định dương.',
          'Chọn cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_m\\}$ của $W$, phân tích $\\vec{v} = \\vec{w} + (\\vec{v} - \\vec{w})$ với $\\vec{w} = \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)\\vec{e}_i \\in W$ và chứng minh $\\vec{v} - \\vec{w} \\in W^\\perp$.',
          'Chứng minh $W \\subset (W^\\perp)^\\perp$ rồi so sánh số chiều để có dấu bằng; kiểm tra $(W_1 + W_2)^\\perp = W_1^\\perp \\cap W_2^\\perp$ hai chiều bao hàm.',
          'Tách $\\overrightarrow{MX} = \\overrightarrow{MH} + \\overrightarrow{HX}$ với $\\overrightarrow{MH} \\in \\vec{P}^\\perp, \\overrightarrow{HX} \\in \\vec{P}$ để thu được $d(M, X)^2 = d(M, H)^2 + d(H, X)^2$.'
        ],
        pitfalls: [
          'Trong không gian hữu hạn chiều, $(W^\\perp)^\\perp = W$ cần bước so sánh số chiều (nếu chỉ chứng minh $W \\subset (W^\\perp)^\\perp$ thì chưa hoàn chỉnh!).',
          'Trong câu b), quên xử lí trường hợp $W = \\{\\vec{0}\\}$ (khi $m = 0$, $P$ là một điểm duy nhất).'
        ],
        hints: [
          'Từ $\\mathbf{V}_E^n = W \\oplus W^\\perp$, ta có $\\dim W + \\dim W^\\perp = n$. Áp dụng lại cho $W^\\perp$ được $\\dim(W^\\perp)^\\perp = n - \\dim W^\\perp = \\dim W$.',
          'Để chỉ ra $H \\in P$ tồn tại duy nhất: lấy $A \\in P$ bất kì, phân tích $\\overrightarrow{AM} = \\vec{w} + \\vec{w}^\\perp$ rồi đặt $H = A + \\vec{w}$.'
        ],
        solution: '<p><strong>Bước 1 (Chứng minh $\\mathbf{V}_E^n = W \\oplus W^\\perp$):</strong> Nếu $\\vec{x} \\in W \\cap W^\\perp$ thì $\\vec{x}\\cdot\\vec{x} = 0$, suy ra $\\vec{x} = \\vec{0}$, nên $W \\cap W^\\perp = \\{\\vec{0}\\}$.</p>' +
          '<p>Tiếp theo, nếu $W = \\{\\vec{0}\\}$ thì $W^\\perp = \\mathbf{V}_E^n$ (hiển nhiên). Nếu $m = \\dim W \\ge 1$, bằng Gram–Schmidt ta chọn một cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_m\\}$ của $W$. Với mọi $\\vec{v} \\in \\mathbf{V}_E^n$, đặt $\\vec{w} = \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)\\vec{e}_i \\in W$ và $\\vec{u} = \\vec{v} - \\vec{w}$. Với mỗi $k \\in \\{1, \\dots, m\\}$:</p>' +
          '$$\\vec{u}\\cdot\\vec{e}_k = \\vec{v}\\cdot\\vec{e}_k - \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)(\\vec{e}_i\\cdot\\vec{e}_k) = \\vec{v}\\cdot\\vec{e}_k - \\vec{v}\\cdot\\vec{e}_k = 0.$$' +
          '<p>Suy ra $\\vec{u}$ trực giao với mọi tổ hợp tuyến tính của $\\{\\vec{e}_k\\}$, tức $\\vec{u} \\in W^\\perp$. Vì $\\vec{v} = \\vec{w} + \\vec{u}$, ta được $\\mathbf{V}_E^n = W \\oplus W^\\perp$ và $\\dim W^\\perp = n - \\dim W$.</p>' +
          '<p><strong>Bước 2 ($(W^\\perp)^\\perp = W$ và $(W_1+W_2)^\\perp = W_1^\\perp \\cap W_2^\\perp$):</strong></p>' +
          '<p>- Với mọi $\\vec{w} \\in W$, $\\vec{w}\\cdot\\vec{u} = 0$ với mọi $\\vec{u} \\in W^\\perp$, nên $W \\subset (W^\\perp)^\\perp$. Mặt khác, $\\dim(W^\\perp)^\\perp = n - \\dim W^\\perp = \\dim W$. Do đó $(W^\\perp)^\\perp = W$.</p>' +
          '<p>- Ta có: $\\vec{x} \\in (W_1 + W_2)^\\perp \\iff \\vec{x} \\perp (\\vec{w}_1 + \\vec{w}_2)\\ (\\forall \\vec{w}_1\\in W_1, \\vec{w}_2\\in W_2) \\iff (\\vec{x}\\perp W_1 \\text{ và } \\vec{x}\\perp W_2) \\iff \\vec{x} \\in W_1^\\perp \\cap W_2^\\perp$.</p>' +
          '<p><strong>Bước 3 (Câu b — Định lí hình chiếu ngắn nhất):</strong> Chọn $A \\in P$. Nhờ phân tích duy nhất $\\overrightarrow{AM} = \\vec{w} + \\vec{u}$ ($\\vec{w} \\in \\vec{P}$, $\\vec{u} \\in \\vec{P}^\\perp$), tồn tại duy nhất điểm $H = A + \\vec{w} \\in P$ sao cho $\\overrightarrow{HM} = \\vec{u} \\in \\vec{P}^\\perp$ (nếu $H\' \\in P$ cũng có $\\overrightarrow{H\'M} \\in \\vec{P}^\\perp$ thì $\\overrightarrow{H\'H} = \\overrightarrow{H\'M} - \\overrightarrow{HM} \\in \\vec{P} \\cap \\vec{P}^\\perp = \\{\\vec{0}\\} \\implies H\' = H$).</p>' +
          '<p>Với mọi $X \\in P$, ta có $\\overrightarrow{HX} \\in \\vec{P}$ nên $\\overrightarrow{MH}\\cdot\\overrightarrow{HX} = 0$. Theo Pythagoras:</p>' +
          '$$d(M, X)^2 = |\\overrightarrow{MH} + \\overrightarrow{HX}|^2 = d(M, H)^2 + d(H, X)^2 \\ge d(M, H)^2,$$' +
          '<p>và dấu bằng xảy ra khi và chỉ khi $d(H, X) = 0 \\iff X = H$. Vậy $H$ là điểm duy nhất của $P$ gần $M$ nhất.</p>'
      },
      {
        id: 'sgk-2.4-3',
        format: 'calc',
        level: 'intermediate',
        title: 'Hình chiếu vuông góc, điểm đối xứng và khoảng cách từ điểm đến 2-phẳng trong $\\mathbf{E}^4$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho $2$-phẳng $(P): \\begin{cases} x_1 + x_2 + x_3 = 1 \\\\ x_2 + x_3 + x_4 = 2 \\end{cases}$ và điểm $M(2, 2, 2, 3)$.</p><p>a) Viết phương trình tham số của $2$-phẳng $(Q)$ đi qua $M$ và bù vuông góc với $(P)$.</p><p>b) Tìm hình chiếu vuông góc $H$ của $M$ lên $(P)$, tính khoảng cách $d(M, P)$ và tìm điểm đối xứng $M\'$ của $M$ qua $(P)$. (Khi kiểm tra nhanh, nhập tọa độ điểm $H$).</p>',
        quickCheck: {
          placeholder: 'VD: (1,0,0,2)',
          accept: ['(1,0,0,2)', '1,0,0,2'],
          displayAnswer: '$H(1, 0, 0, 2)$, $d(M, P) = \\sqrt{10}$, $M\'(0, -2, -2, 1)$'
        },
        thinking: 'Khi $P$ cho bằng hệ phương trình tổng quát trực chuẩn, các vectơ pháp tuyến $\\vec{n}_1, \\vec{n}_2$ lập ngay thành cơ sở của phương bù vuông góc $\\vec{Q} = \\vec{P}^\\perp$!',
        approach: 'Tham số hóa $H = M + \\lambda\\vec{n}_1 + \\mu\\vec{n}_2 \\in Q$ rồi thay vào hệ phương trình của $(P)$ — thu được hệ Gram $2\\times 2$ rất gọn.',
        steps: [
          'Đọc hai vectơ pháp tuyến $\\vec{n}_1 = (1, 1, 1, 0)$ và $\\vec{n}_2 = (0, 1, 1, 1)$, kiểm tra chúng độc lập tuyến tính nên sinh $\\vec{P}^\\perp$.',
          'Viết phương trình tham số của $(Q) = M + \\operatorname{span}(\\vec{n}_1, \\vec{n}_2)$.',
          'Thay tọa độ điểm $H = M + \\lambda\\vec{n}_1 + \\mu\\vec{n}_2$ vào hệ phương trình của $(P)$ để giải tìm $(\\lambda, \\mu)$.',
          'Tính $H$, $d(M, P) = |\\overrightarrow{MH}|$ và điểm đối xứng $M\' = 2H - M$.'
        ],
        pitfalls: [
          'Quên kiểm tra hai phương trình xác định $(P)$ độc lập tuyến tính (để chắc chắn $\\dim P = 2$ và $\\dim\\vec{P}^\\perp = 2$).',
          'Nhầm lẫn khi hai pháp tuyến không trực giao ($\\vec{n}_1\\cdot\\vec{n}_2 = 2 \\neq 0$): không thể tách riêng hai phép chiếu lên từng siêu phẳng rồi cộng lại!'
        ],
        hints: [
          'Vì $\\vec{n}_1$ không vuông góc với $\\vec{n}_2$, ta phải giải đồng thời hệ $\\begin{cases} 3\\lambda + 2\\mu = -5 \\\\ 2\\lambda + 3\\mu = -5 \\end{cases}$.',
          'Kiểm tra lại bằng cách thử $H$ vào cả hai phương trình của $(P)$ và xác nhận $\\overrightarrow{HM} \\in \\operatorname{span}(\\vec{n}_1, \\vec{n}_2)$.'
        ],
        solution: '<p><strong>Bước 1 (Phương trình $2$-phẳng bù vuông góc $Q$):</strong> Hai siêu phẳng xác định $(P)$ có hai vectơ pháp tuyến $\\vec{n}_1 = (1, 1, 1, 0)$ và $\\vec{n}_2 = (0, 1, 1, 1)$, hiển nhiên độc lập tuyến tính (tọa độ thứ nhất và thứ tư lần lượt là $(1, 0)$ và $(0, 1)$). Do đó $\\dim P = 2$ và phần bù vuông góc của $\\vec{P}$ là $\\vec{Q} = \\vec{P}^\\perp = \\operatorname{span}(\\vec{n}_1, \\vec{n}_2)$.</p>' +
          '<p>Phương trình tham số của $(Q)$ đi qua $M(2, 2, 2, 3)$ là:</p>' +
          '$$(Q): \\begin{cases} x_1 = 2 + \\lambda \\\\ x_2 = 2 + \\lambda + \\mu \\\\ x_3 = 2 + \\lambda + \\mu \\\\ x_4 = 3 + \\mu \\end{cases} \\quad (\\lambda, \\mu \\in \\mathbb{R}).$$' +
          '<p><strong>Bước 2 (Tìm hình chiếu $H = P \\cap Q$):</strong> Thay tọa độ $H \\in (Q)$ vào hệ phương trình của $(P)$:</p>' +
          '$$\\begin{cases} (2+\\lambda) + (2+\\lambda+\\mu) + (2+\\lambda+\\mu) = 1 \\\\ (2+\\lambda+\\mu) + (2+\\lambda+\\mu) + (3+\\mu) = 2 \\end{cases} \\iff \\begin{cases} 3\\lambda + 2\\mu = -5 \\\\ 2\\lambda + 3\\mu = -5 \\end{cases}$$' +
          '<p>Trừ hai phương trình được $\\lambda - \\mu = 0 \\implies \\lambda = \\mu$; thế vào phương trình đầu được $5\\lambda = -5 \\implies \\lambda = \\mu = -1$.</p>' +
          '<p>Thay lại vào tham số của $(Q)$ ta được $H(1, 0, 0, 2)$. Kiểm chứng: $1+0+0=1$ và $0+0+2=2$ ($H \\in P$), đồng thời $\\overrightarrow{HM} = (1, 2, 2, 1) = \\vec{n}_1 + \\vec{n}_2 \\in \\vec{P}^\\perp$.</p>' +
          '<p><strong>Bước 3 (Khoảng cách và điểm đối xứng):</strong></p>' +
          '$$d(M, P) = |\\overrightarrow{HM}| = \\sqrt{1^2 + 2^2 + 2^2 + 1^2} = \\sqrt{10}.$$' +
          '<p>Điểm đối xứng $M\'$ của $M$ qua $(P)$ thỏa mãn $H$ là trung điểm $MM\'$:</p>' +
          '$$M\' = 2H - M = (2 - 2,\\; 0 - 2,\\; 0 - 2,\\; 4 - 3) = (0, -2, -2, 1).$$'
      },
      {
        id: 'sgk-2.4-4',
        format: 'calc',
        level: 'advanced',
        title: 'Khoảng cách giữa hai 2-phẳng không cắt nhau trong $\\mathbf{E}^5$ (trường hợp có vô số đoạn vuông góc chung)',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Chứng minh rằng với hai phẳng bất kì $P = A + \\vec{P}$ và $Q = B + \\vec{Q}$ trong $\\mathbf{E}^n$, khoảng cách $d(P, Q) = \\inf_{X\\in P, Y\\in Q} d(X, Y)$ luôn bằng $|\\operatorname{proj}_{(\\vec{P}+\\vec{Q})^\\perp}(\\overrightarrow{AB})|$, và nếu $\\vec{P} \\cap \\vec{Q} = \\{\\vec{0}\\}$ thì đoạn vuông góc chung $HK$ là duy nhất.</p><p>b) Trong $\\mathbf{E}^5$ trực chuẩn, xét hai $2$-phẳng $P = A + \\operatorname{span}(\\vec{u}, \\vec{p})$ và $Q = B + \\operatorname{span}(\\vec{u}, \\vec{q})$ với $A(1,0,1,0,0)$, $B(2,-1,0,3,1)$, $\\vec{u}=(1,1,0,0,0)$, $\\vec{p}=(0,0,1,0,0)$, $\\vec{q}=(0,0,0,1,1)$. Tính $d(P, Q)$ và mô tả tập hợp tất cả các đoạn vuông góc chung $HK$ ($H\\in P, K\\in Q$). (Khi kiểm tra nhanh, nhập $d(P, Q)$).</p>',
        quickCheck: {
          placeholder: 'VD: 2',
          accept: ['2'],
          displayAnswer: '$d(P, Q) = 2$ (vô số đoạn vuông góc chung song song dọc theo phương $(1,-1,0,1,-1)$)'
        },
        thinking: 'Đưa bài toán cực tiểu hai điểm $(X, Y) \\in P \\times Q$ về bài toán khoảng cách từ điểm $B$ đến phẳng phụ $P + \\vec{Q}$ có phương $W = \\vec{P} + \\vec{Q}$.',
        approach: 'Phân tích $\\overrightarrow{AB} = \\vec{w} + \\vec{n}$ với $\\vec{w} \\in \\vec{P} + \\vec{Q}$ và $\\vec{n} \\in (\\vec{P} + \\vec{Q})^\\perp$; khi $\\vec{P}\\cap\\vec{Q} \\neq \\{\\vec{0}\\}$, các chân vuông góc chung chạy trên một phẳng song song với $\\vec{P}\\cap\\vec{Q}$!',
        steps: [
          'Viết $\\overrightarrow{XY} = \\overrightarrow{AB} + \\vec{v}_Q - \\vec{v}_P$ với $\\vec{v}_Q - \\vec{v}_P$ quét toàn bộ không gian con $W = \\vec{P} + \\vec{Q}$.',
          'Dùng Pythagoras $|\\overrightarrow{XY}|^2 = |\\vec{n}|^2 + |\\vec{w} + \\vec{v}_Q - \\vec{v}_P|^2 \\ge |\\vec{n}|^2$ để chứng minh $d(P, Q) = |\\vec{n}|$ và điều kiện đạt dấu bằng.',
          'Tính một cơ sở của $W^\\perp = (\\vec{P} + \\vec{Q})^\\perp$ trong $\\mathbf{E}^5$ và phân tích $\\overrightarrow{AB} = \\alpha\\vec{u} + \\beta\\vec{p} + \\gamma\\vec{q} + \\vec{n}$.',
          'Suy ra $d(P, Q) = |\\vec{n}|$ và viết biểu diễn tham số của mọi cặp $(H, K)$ thỏa $\\overrightarrow{HK} = \\vec{n}$.'
        ],
        pitfalls: [
          'Ngộ nhận rằng hai phẳng không cắt nhau luôn có duy nhất một đoạn vuông góc chung (chỉ đúng khi $\\vec{P}\\cap\\vec{Q} = \\{\\vec{0}\\}$, tức hai phẳng chéo nhau hoàn toàn!).',
          'Viết nhầm dấu trong $\\overrightarrow{HK} = \\overrightarrow{AB} + \\vec{v}_Q - \\vec{v}_P$: để $\\vec{w} + \\vec{v}_Q - \\vec{v}_P = \\vec{0}$ thì $\\vec{v}_P - \\vec{v}_Q = \\vec{w}$.'
        ],
        hints: [
          'Trong $\\mathbf{E}^5$, không gian con $W = \\operatorname{span}(\\vec{u}, \\vec{p}, \\vec{q})$ có số chiều $3$, nên $W^\\perp$ có số chiều $2$.',
          'Các vectơ $\\vec{u}, \\vec{p}, \\vec{q}$ đã đôi một trực giao! Nên việc phân tích $\\overrightarrow{AB}$ cực kì nhanh gọn.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Công thức tổng quát):</strong> Đặt $W = \\vec{P} + \\vec{Q}$. Nhờ phân tích trực giao $\\mathbf{V}_E^n = W \\oplus W^\\perp$, viết duy nhất $\\overrightarrow{AB} = \\vec{w} + \\vec{n}$ với $\\vec{w} \\in W$ và $\\vec{n} = \\operatorname{proj}_{W^\\perp}(\\overrightarrow{AB}) \\in W^\\perp$. Với $X = A + \\vec{v}_P \\in P$ và $Y = B + \\vec{v}_Q \\in Q$, ta có:</p>' +
          '$$\\overrightarrow{XY} = \\overrightarrow{AB} + \\vec{v}_Q - \\vec{v}_P = \\vec{n} + (\\vec{w} + \\vec{v}_Q - \\vec{v}_P).$$' +
          '<p>Vì $\\vec{n} \\perp W$ và $\\vec{w} + \\vec{v}_Q - \\vec{v}_P \\in W$, theo định lí Pythagoras:</p>' +
          '$$d(X, Y)^2 = |\\vec{n}|^2 + |\\vec{w} + \\vec{v}_Q - \\vec{v}_P|^2 \\ge |\\vec{n}|^2.$$' +
          '<p>Dấu bằng xảy ra $\\iff \\vec{v}_P - \\vec{v}_Q = \\vec{w}$. Vì $\\vec{w} \\in \\vec{P} + \\vec{Q}$, luôn tồn tại ít nhất một cặp $(\\vec{v}_P, \\vec{v}_Q) \\in \\vec{P}\\times\\vec{Q}$ thỏa mãn (và khi đó $\\overrightarrow{XY} = \\vec{n} \\perp \\vec{P}, \\vec{Q}$, tức $XY$ là đoạn vuông góc chung). Do đó $d(P, Q) = |\\vec{n}|$. Nếu $\\vec{P} \\cap \\vec{Q} = \\{\\vec{0}\\}$ thì tổng $\\vec{P} \\oplus \\vec{Q}$ là trực tiếp nên cách tách $\\vec{w} = \\vec{v}_P + (-\\vec{v}_Q)$ là duy nhất, tức đoạn vuông góc chung $HK$ là duy nhất.</p>' +
          '<p><strong>Bước 2 (Câu b — Tính trong $\\mathbf{E}^5$):</strong> Ta thấy $\\vec{u} = (1,1,0,0,0)$, $\\vec{p} = (0,0,1,0,0)$, $\\vec{q} = (0,0,0,1,1)$ đôi một trực giao với $|\\vec{u}|^2 = 2, |\\vec{p}|^2 = 1, |\\vec{q}|^2 = 2$, nên $W = \\vec{P} + \\vec{Q}$ có $\\dim W = 3$ và $\\vec{P}\\cap\\vec{Q} = \\operatorname{span}(\\vec{u})$ ($\\dim = 1$).</p>' +
          '<p>Ta có $\\overrightarrow{AB} = (1, -1, -1, 3, 1)$. Hình chiếu vuông góc của $\\overrightarrow{AB}$ lên $W$ là:</p>' +
          '$$\\vec{w} = \\frac{\\overrightarrow{AB}\\cdot\\vec{u}}{|\\vec{u}|^2}\\vec{u} + \\frac{\\overrightarrow{AB}\\cdot\\vec{p}}{|\\vec{p}|^2}\\vec{p} + \\frac{\\overrightarrow{AB}\\cdot\\vec{q}}{|\\vec{q}|^2}\\vec{q} = 0\\cdot\\vec{u} + (-1)\\vec{p} + \\frac{4}{2}\\vec{q} = (0, 0, -1, 2, 2).$$' +
          '<p>Do đó thành phần trực giao là:</p>' +
          '$$\\vec{n} = \\overrightarrow{AB} - \\vec{w} = (1, -1, 0, 1, -1).$$' +
          '<p>Kiểm tra: $\\vec{n}\\cdot\\vec{u} = 0$, $\\vec{n}\\cdot\\vec{p} = 0$, $\\vec{n}\\cdot\\vec{q} = 0$. Vậy khoảng cách là:</p>' +
          '$$d(P, Q) = |\\vec{n}| = \\sqrt{1 + 1 + 0 + 1 + 1} = 2.$$' +
          '<p><strong>Bước 3 (Tất cả các đoạn vuông góc chung):</strong> Điều kiện $\\vec{v}_P - \\vec{v}_Q = \\vec{w} = -\\vec{p} + 2\\vec{q}$ tương đương với $\\vec{v}_P = t\\vec{u} - \\vec{p}$ và $\\vec{v}_Q = t\\vec{u} - 2\\vec{q}$ ($t \\in \\mathbb{R}$ tùy ý). Vậy có <strong>vô số đoạn vuông góc chung</strong> $H_t K_t$ song song với nhau theo vectơ $\\vec{n} = (1, -1, 0, 1, -1)$, với:</p>' +
          '$$H_t = A + t\\vec{u} - \\vec{p} = (1+t,\\; t,\\; 0,\\; 0,\\; 0), \\qquad K_t = B + t\\vec{u} - 2\\vec{q} = (2+t,\\; -1+t,\\; 0,\\; 1,\\; -1) \\quad (t \\in \\mathbb{R}).$$'
      }
    ],

    /* =========================================================
       §2.5 — Góc trong E^n
       ========================================================= */
    '2.5': [
      {
        id: 'sgk-2.5-1',
        format: 'calc',
        level: 'basic',
        title: 'Đối chiếu sin và cosin khi tính góc đường–mặt, mặt–mặt và đường–đường trong $\\mathbf{E}^3$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho hai mặt phẳng $(P): 2x_1 - x_2 + 2x_3 - 5 = 0$, $(Q): x_1 + 2x_2 + 2x_3 + 1 = 0$, giao tuyến $d = (P) \\cap (Q)$, và đường thẳng $\\Delta$ có vectơ chỉ phương $\\vec{u}_\\Delta = (1, 0, 1)$.</p><p>Tính: a) $\\cos\\widehat{(P, Q)}$; b) $\\sin\\widehat{(\\Delta, P)}$ và $\\cos\\widehat{(\\Delta, P)}$; c) $\\cos\\widehat{(\\Delta, d)}$. (Khi kiểm tra nhanh, nhập $\\cos\\widehat{(P, Q)}$).</p>',
        quickCheck: {
          placeholder: 'VD: 4/9',
          accept: ['4/9'],
          displayAnswer: '$\\cos\\widehat{(P,Q)} = \\frac{4}{9}$, $\\sin\\widehat{(\\Delta,P)} = \\frac{2\\sqrt{2}}{3}$, $\\cos\\widehat{(\\Delta,P)} = \\frac{1}{3}$, $\\cos\\widehat{(\\Delta,d)} = \\frac{1}{\\sqrt{130}}$'
        },
        thinking: 'Luyện phản xạ phân biệt dứt khoát giữa góc dùng $\\cos$ (cùng loại đối tượng: đường–đường, mặt–mặt) và góc dùng $\\sin$ (khác loại: đường–mặt).',
        approach: 'Lấy pháp tuyến $\\vec{n}_1, \\vec{n}_2$ của $(P), (Q)$ và VTCP $\\vec{u}_d = \\vec{n}_1\\wedge\\vec{n}_2$ của giao tuyến $d$, rồi áp dụng đúng công thức góc nhọn/vuông trong $[0, \\frac{\\pi}{2}]$.',
        steps: [
          'Tính $\\cos\\widehat{(P, Q)} = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$.',
          'Tính $\\sin\\widehat{(\\Delta, P)} = \\frac{|\\vec{u}_\\Delta\\cdot\\vec{n}_1|}{|\\vec{u}_\\Delta||\\vec{n}_1|}$, rồi suy ra $\\cos\\widehat{(\\Delta, P)} = \\sqrt{1 - \\sin^2\\widehat{(\\Delta, P)}}$.',
          'Tìm $\\vec{u}_d = \\vec{n}_1\\wedge\\vec{n}_2$ và tính $\\cos\\widehat{(\\Delta, d)} = \\frac{|\\vec{u}_\\Delta\\cdot\\vec{u}_d|}{|\\vec{u}_\\Delta||\\vec{u}_d|}$.'
        ],
        pitfalls: [
          'Dùng nhầm $\\cos$ thay vì $\\sin$ khi tính góc giữa $\\Delta$ và $(P)$ — vì góc $(\\Delta, P)$ PHỤ với góc giữa $\\vec{u}_\\Delta$ và pháp tuyến $\\vec{n}_1$.',
          'Quên dấu giá trị tuyệt đối ở tử số khiến $\\cos$ hoặc $\\sin$ ra số âm (góc giữa các phẳng không định hướng luôn thuộc $[0, \\frac{\\pi}{2}]$).'
        ],
        hints: [
          'Độ dài cả hai vectơ pháp tuyến đều bằng $3$: $|(2,-1,2)| = |(1,2,2)| = 3$.',
          'Vectơ chỉ phương giao tuyến $d$ là $\\vec{u}_d = (2,-1,2)\\wedge(1,2,2) = (-6, -2, 5)$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Góc giữa hai mặt phẳng):</strong> Hai mặt phẳng $(P), (Q)$ có các vectơ pháp tuyến $\\vec{n}_1 = (2, -1, 2)$ và $\\vec{n}_2 = (1, 2, 2)$, với $|\\vec{n}_1| = |\\vec{n}_2| = 3$ và $\\vec{n}_1\\cdot\\vec{n}_2 = 2 - 2 + 4 = 4$. Do đó:</p>' +
          '$$\\cos\\widehat{(P, Q)} = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|} = \\frac{4}{3\\cdot 3} = \\frac{4}{9}.$$' +
          '<p><strong>Bước 2 (Câu b — Góc giữa đường thẳng $\\Delta$ và mặt phẳng $(P)$):</strong> Vì góc $\\varphi = \\widehat{(\\Delta, P)} \\in [0, \\frac{\\pi}{2}]$ phụ với góc giữa $\\vec{u}_\\Delta = (1, 0, 1)$ và $\\vec{n}_1 = (2, -1, 2)$ nên:</p>' +
          '$$\\sin\\varphi = \\frac{|\\vec{u}_\\Delta\\cdot\\vec{n}_1|}{|\\vec{u}_\\Delta||\\vec{n}_1|} = \\frac{|2 + 0 + 2|}{\\sqrt{2}\\cdot 3} = \\frac{4}{3\\sqrt{2}} = \\frac{2\\sqrt{2}}{3}.$$' +
          '<p>Vì $\\cos\\varphi \\ge 0$ nên $\\cos\\varphi = \\sqrt{1 - \\sin^2\\varphi} = \\sqrt{1 - \\frac{8}{9}} = \\frac{1}{3}$.</p>' +
          '<p><strong>Bước 3 (Câu c — Góc giữa hai đường thẳng $\\Delta$ và $d$):</strong> Vì $d = (P)\\cap(Q)$, vectơ chỉ phương của $d$ là:</p>' +
          '$$\\vec{u}_d = \\vec{n}_1\\wedge\\vec{n}_2 = (-2 - 4,\\; 2 - 4,\\; 4 + 1) = (-6, -2, 5), \\qquad |\\vec{u}_d| = \\sqrt{36 + 4 + 25} = \\sqrt{65}.$$' +
          '<p>Ta có $\\vec{u}_\\Delta\\cdot\\vec{u}_d = -6 + 0 + 5 = -1$. Vậy:</p>' +
          '$$\\cos\\widehat{(\\Delta, d)} = \\frac{|-1|}{\\sqrt{2}\\cdot\\sqrt{65}} = \\frac{1}{\\sqrt{130}} = \\frac{\\sqrt{130}}{130}.$$'
      },
      {
        id: 'sgk-2.5-2',
        format: 'calc',
        level: 'intermediate',
        title: 'Tìm tham số để góc đường thẳng – mặt phẳng đạt giá trị cho trước và cực trị',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (1, 1, 0)$ và họ mặt phẳng $(P_m): mx_1 + x_2 + (m - 1)x_3 - 3 = 0$ ($m \\in \\mathbb{R}$). Gọi $\\varphi(m) = \\widehat{(d, P_m)} \\in \\left[0, \\frac{\\pi}{2}\\right]$.</p><p>a) Tìm tất cả các giá trị thực của $m$ sao cho $\\varphi(m) = 30^\\circ$.</p><p>b) Tìm $m$ để góc $\\varphi(m)$ đạt giá trị lớn nhất và xác định giá trị lớn nhất đó. (Khi kiểm tra nhanh, nhập giá trị $m$ ở câu a).</p>',
        quickCheck: {
          placeholder: 'VD: 0',
          accept: ['0', 'm=0'],
          displayAnswer: 'a) $m = 0$; b) $\\max\\varphi = 90^\\circ$ đạt khi $m = 1$'
        },
        thinking: 'Biểu diễn $\\sin\\varphi(m)$ thành hàm số theo $m$, giải phương trình lượng giác (câu a) và tìm giá trị lớn nhất của biểu thức hữu tỉ bằng biệt thức $\\Delta \\ge 0$ (câu b).',
        approach: 'Thiết lập $\\sin\\varphi(m) = \\frac{|m + 1|}{2\\sqrt{m^2 - m + 1}}$, chú ý mẫu thức luôn dương với mọi $m \\in \\mathbb{R}$.',
        steps: [
          'Viết $\\vec{n}_m = (m, 1, m - 1)$, tính $|\\vec{n}_m|^2 = 2(m^2 - m + 1) > 0$ và $|\\vec{u}\\cdot\\vec{n}_m| = |m + 1|$.',
          'Giải $\\sin\\varphi(m) = \\frac{1}{2}$ bằng cách bình phương hai vế (đã đều không âm!).',
          'Đặt $k = 4\\sin^2\\varphi(m) = \\frac{(m+1)^2}{m^2 - m + 1}$, chuyển về phương trình bậc hai theo $m$ và xét $\\Delta \\ge 0$ để tìm $\\max k$ và giá trị $m$ tương ứng.',
          'Kiểm chứng hình học giá trị $m$ cực trị: khi $\\varphi = 90^\\circ$ thì $\\vec{n}_m \\parallel \\vec{u}$.'
        ],
        pitfalls: [
          'Nhầm $\\sin 30^\\circ = \\frac{\\sqrt{3}}{2}$ thay vì $\\frac{1}{2}$ (lẫn giữa $\\sin$ và $\\cos$).',
          'Tưởng phương trình bậc hai sau khi bình phương luôn cho hai nghiệm $m$ — ở đây hạng tử $m^2$ triệt tiêu nên chỉ còn duy nhất $m = 0$!'
        ],
        hints: [
          'Tính $|\\vec{n}_m|^2 = m^2 + 1 + (m-1)^2 = 2m^2 - 2m + 2 = 2\\left[(m - \\frac{1}{2})^2 + \\frac{3}{4}\\right] > 0$.',
          'Bất phương trình $k \\le 4$ tương đương với $3m^2 - 6m + 3 \\ge 0 \\iff 3(m-1)^2 \\ge 0$!'
        ],
        solution: '<p><strong>Bước 1 (Thiết lập công thức $\\sin\\varphi(m)$):</strong> Vectơ pháp tuyến của $(P_m)$ là $\\vec{n}_m = (m, 1, m - 1)$, có $|\\vec{n}_m|^2 = m^2 + 1 + (m - 1)^2 = 2(m^2 - m + 1) > 0$ với mọi $m \\in \\mathbb{R}$ (nên $(P_m)$ luôn là mặt phẳng). Với $\\vec{u} = (1, 1, 0)$, $|\\vec{u}| = \\sqrt{2}$ và $\\vec{u}\\cdot\\vec{n}_m = m + 1$, ta có:</p>' +
          '$$\\sin\\varphi(m) = \\frac{|m + 1|}{\\sqrt{2}\\cdot\\sqrt{2(m^2 - m + 1)}} = \\frac{|m + 1|}{2\\sqrt{m^2 - m + 1}}.$$' +
          '<p><strong>Bước 2 (Câu a — Tìm $m$ để $\\varphi = 30^\\circ$):</strong> Vì hai vế đều không âm:</p>' +
          '$$\\sin\\varphi(m) = \\frac{1}{2} \\iff |m + 1| = \\sqrt{m^2 - m + 1} \\iff m^2 + 2m + 1 = m^2 - m + 1 \\iff 3m = 0 \\iff m = 0.$$' +
          '<p>Kiểm tra: với $m = 0$, $\\vec{n}_0 = (0, 1, -1)$, $\\sin\\varphi(0) = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2} \\implies \\varphi = 30^\\circ$ (chính xác!).</p>' +
          '<p><strong>Bước 3 (Câu b — Cực trị góc $\\varphi(m)$):</strong> Vì hàm $\\sin$ đồng biến trên $[0, \\frac{\\pi}{2}]$, $\\varphi(m)$ lớn nhất khi $k(m) = 4\\sin^2\\varphi(m) = \\frac{(m+1)^2}{m^2 - m + 1}$ lớn nhất. Ta có đánh giá trực tiếp:</p>' +
          '$$4 - \\frac{(m + 1)^2}{m^2 - m + 1} = \\frac{4m^2 - 4m + 4 - (m^2 + 2m + 1)}{m^2 - m + 1} = \\frac{3(m - 1)^2}{m^2 - m + 1} \\ge 0 \\quad \\forall m \\in \\mathbb{R}.$$' +
          '<p>Suy ra $k(m) \\le 4 \\implies \\sin\\varphi(m) \\le 1 \\implies \\varphi(m) \\le 90^\\circ$. Dấu bằng xảy ra $\\iff m = 1$. (Kiểm chứng hình học: tại $m = 1$, $\\vec{n}_1 = (1, 1, 0) = \\vec{u}$, nên $d \\perp (P_1)$).</p>'
      },
      {
        id: 'sgk-2.5-3',
        format: 'proof',
        level: 'intermediate',
        title: 'Bất đẳng thức tam giác cho góc giữa ba vectơ và ba đường thẳng trong $\\mathbf{E}^n$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{V}_E^n$ ($n \\ge 2$):</p><p>a) Cho ba vectơ đơn vị $\\vec{a}, \\vec{b}, \\vec{c}$, đặt $\\alpha = (\\widehat{\\vec{b}, \\vec{c}})$, $\\beta = (\\widehat{\\vec{c}, \\vec{a}})$, $\\gamma = (\\widehat{\\vec{a}, \\vec{b}}) \\in [0, \\pi]$. Chứng minh bất đẳng thức tam giác cho góc: $$\\gamma \\le \\alpha + \\beta.$$</p><p>b) Suy ra rằng với ba đường thẳng $d_1, d_2, d_3$ bất kì trong $\\mathbf{E}^n$, các góc không định hướng thuộc $[0, \\frac{\\pi}{2}]$ thỏa mãn: $$\\widehat{(d_1, d_3)} \\le \\widehat{(d_1, d_2)} + \\widehat{(d_2, d_3)}.$$</p>',
        quickCheck: null,
        thinking: 'Chiếu $\\vec{a}$ và $\\vec{b}$ theo phương vectơ trung gian $\\vec{c}$ để tách $\\vec{a}\\cdot\\vec{b}$ thành $\\cos\\alpha\\cos\\beta + \\vec{a}_\\perp\\cdot\\vec{b}_\\perp$, rồi áp dụng Cauchy–Schwarz để xuất hiện $\\cos(\\alpha + \\beta)$!',
        approach: 'Nếu $\\alpha + \\beta \\ge \\pi$ thì $\\gamma \\le \\pi \\le \\alpha + \\beta$ là hiển nhiên. Nếu $\\alpha + \\beta < \\pi$, chỉ cần chứng minh $\\cos\\gamma \\ge \\cos(\\alpha + \\beta)$ (vì $\\cos$ nghịch biến trên $[0, \\pi]$).',
        steps: [
          'Loại ngay trường hợp $\\alpha + \\beta \\ge \\pi$.',
          'Phân tích $\\vec{a} = (\\cos\\beta)\\vec{c} + \\vec{a}_\\perp$ và $\\vec{b} = (\\cos\\alpha)\\vec{c} + \\vec{b}_\\perp$ với $\\vec{a}_\\perp, \\vec{b}_\\perp \\perp \\vec{c}$.',
          'Tính $|\\vec{a}_\\perp| = \\sin\\beta$, $|\\vec{b}_\\perp| = \\sin\\alpha$ và dùng Cauchy–Schwarz: $\\vec{a}_\\perp\\cdot\\vec{b}_\\perp \\ge -\\sin\\alpha\\sin\\beta$.',
          'Suy ra $\\cos\\gamma = \\cos\\alpha\\cos\\beta + \\vec{a}_\\perp\\cdot\\vec{b}_\\perp \\ge \\cos(\\alpha+\\beta) \\implies \\gamma \\le \\alpha+\\beta$; rồi chọn hướng VTCP $\\vec{u}_1, \\vec{u}_3$ hợp góc nhọn/vuông với $\\vec{u}_2$ cho câu b).'
        ],
        pitfalls: [
          'Quên tách trường hợp $\\alpha + \\beta \\ge \\pi$ (nếu không, không thể dùng tính nghịch biến của $\\cos$ trên $[0, \\pi]$!).',
          'Trong câu b), chọn tùy tiện dấu của VTCP $\\vec{u}_1, \\vec{u}_2, \\vec{u}_3$ — phải đổi dấu $\\vec{u}_1, \\vec{u}_3$ để $(\\widehat{\\vec{u}_1, \\vec{u}_2}) = \\widehat{(d_1, d_2)}$ và $(\\widehat{\\vec{u}_2, \\vec{u}_3}) = \\widehat{(d_2, d_3)}$.'
        ],
        hints: [
          'Chú ý $\\vec{a}\\cdot\\vec{b} = (\\cos\\beta\\,\\vec{c} + \\vec{a}_\\perp)\\cdot(\\cos\\alpha\\,\\vec{c} + \\vec{b}_\\perp) = \\cos\\alpha\\cos\\beta + \\vec{a}_\\perp\\cdot\\vec{b}_\\perp$.',
          'Ở câu b), với hai vectơ đơn vị $\\vec{u}_1, \\vec{u}_3$, ta có $\\widehat{(d_1, d_3)} = \\min\\big((\\widehat{\\vec{u}_1, \\vec{u}_3}),\\; \\pi - (\\widehat{\\vec{u}_1, \\vec{u}_3})\\big) \\le (\\widehat{\\vec{u}_1, \\vec{u}_3})$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Trường hợp hiển nhiên):</strong> Nếu $\\alpha + \\beta \\ge \\pi$, vì $\\gamma \\in [0, \\pi]$ nên $\\gamma \\le \\pi \\le \\alpha + \\beta$.</p>' +
          '<p><strong>Bước 2 (Trường hợp $\\alpha + \\beta < \\pi$):</strong> Vì $\\vec{c}$ là vectơ đơn vị, ta phân tích trực giao:</p>' +
          '$$\\vec{a} = (\\vec{a}\\cdot\\vec{c})\\vec{c} + \\vec{a}_\\perp = (\\cos\\beta)\\vec{c} + \\vec{a}_\\perp, \\qquad \\vec{b} = (\\vec{b}\\cdot\\vec{c})\\vec{c} + \\vec{b}_\\perp = (\\cos\\alpha)\\vec{c} + \\vec{b}_\\perp,$$' +
          '<p>trong đó $\\vec{a}_\\perp, \\vec{b}_\\perp \\perp \\vec{c}$. Theo định lí Pythagoras (vì $\\alpha, \\beta \\in [0, \\pi]$ nên $\\sin\\alpha, \\sin\\beta \\ge 0$):</p>' +
          '$$|\\vec{a}_\\perp| = \\sqrt{1 - \\cos^2\\beta} = \\sin\\beta, \\qquad |\\vec{b}_\\perp| = \\sqrt{1 - \\cos^2\\alpha} = \\sin\\alpha.$$' +
          '<p>Lấy tích vô hướng $\\vec{a}\\cdot\\vec{b}$ và áp dụng Cauchy–Schwarz $\\vec{a}_\\perp\\cdot\\vec{b}_\\perp \\ge -|\\vec{a}_\\perp||\\vec{b}_\\perp| = -\\sin\\alpha\\sin\\beta$:</p>' +
          '$$\\cos\\gamma = \\vec{a}\\cdot\\vec{b} = \\cos\\alpha\\cos\\beta + \\vec{a}_\\perp\\cdot\\vec{b}_\\perp \\ge \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta = \\cos(\\alpha + \\beta).$$' +
          '<p>Vì cả $\\gamma$ và $\\alpha + \\beta$ đều thuộc $[0, \\pi]$ mà hàm $\\cos$ nghịch biến chặt trên $[0, \\pi]$, ta suy ra $\\gamma \\le \\alpha + \\beta$. (Dấu bằng xảy ra khi $\\alpha + \\beta \\le \\pi$ và $\\vec{a}_\\perp, \\vec{b}_\\perp$ ngược hướng hoặc có một vectơ bằng $\\vec{0}$, tức $\\vec{c}$ nằm trong góc phẳng lồi $\\widehat{(\\vec{a}, \\vec{b})}$.)</p>' +
          '<p><strong>Bước 3 (Câu b — Ba đường thẳng trong $\\mathbf{E}^n$):</strong> Chọn các vectơ chỉ phương đơn vị $\\vec{u}_1, \\vec{u}_2, \\vec{u}_3$ của $d_1, d_2, d_3$. Bằng cách thay $\\vec{u}_1$ bởi $-\\vec{u}_1$ (nếu cần) và $\\vec{u}_3$ bởi $-\\vec{u}_3$ (nếu cần), ta đảm bảo $\\vec{u}_1\\cdot\\vec{u}_2 \\ge 0$ và $\\vec{u}_2\\cdot\\vec{u}_3 \\ge 0$, tức:</p>' +
          '$$(\\widehat{\\vec{u}_1, \\vec{u}_2}) = \\widehat{(d_1, d_2)} \\in \\left[0, \\frac{\\pi}{2}\\right], \\qquad (\\widehat{\\vec{u}_2, \\vec{u}_3}) = \\widehat{(d_2, d_3)} \\in \\left[0, \\frac{\\pi}{2}\\right].$$' +
          '<p>Áp dụng câu a) và lưu ý $\\widehat{(d_1, d_3)} = \\min\\big((\\widehat{\\vec{u}_1, \\vec{u}_3}),\\; \\pi - (\\widehat{\\vec{u}_1, \\vec{u}_3})\\big) \\le (\\widehat{\\vec{u}_1, \\vec{u}_3})$, ta được:</p>' +
          '$$\\widehat{(d_1, d_3)} \\le (\\widehat{\\vec{u}_1, \\vec{u}_3}) \\le (\\widehat{\\vec{u}_1, \\vec{u}_2}) + (\\widehat{\\vec{u}_2, \\vec{u}_3}) = \\widehat{(d_1, d_2)} + \\widehat{(d_2, d_3)}.$$'
      },
      {
        id: 'sgk-2.5-4',
        format: 'calc',
        level: 'advanced',
        title: 'Bất đẳng thức và cực trị tổng hai góc từ một đường thẳng đến hai mặt phẳng cắt nhau',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$, cho hai mặt phẳng $(P), (Q)$ cắt nhau theo giao tuyến $\\Delta$ và tạo với nhau một góc $\\alpha \\in \\left(0, \\frac{\\pi}{2}\\right]$. Xét một đường thẳng $d$ bất kì hợp với $(P)$ góc $\\beta \\in [0, \\frac{\\pi}{2}]$ và hợp với $(Q)$ góc $\\gamma \\in [0, \\frac{\\pi}{2}]$.</p><p>a) Chứng minh rằng $\\beta + \\gamma \\le \\pi - \\alpha$, và trong trường hợp đặc biệt $(P) \\perp (Q)$ ($\\alpha = \\frac{\\pi}{2}$) hãy chứng minh thêm $\\sin^2\\beta + \\sin^2\\gamma \\le 1$.</p><p>b) Áp dụng cho $(P): x_1 = 0$ và $(Q): x_1 - \\sqrt{3}x_2 = 0$: tìm giá trị lớn nhất của $\\beta + \\gamma$ (tính bằng độ) và một vectơ chỉ phương $\\vec{u}$ của $d$ đạt dấu bằng.</p>',
        quickCheck: {
          placeholder: 'Nhập GTLN của beta + gamma (độ), VD: 120',
          accept: ['120', '120do', '2pi/3'],
          displayAnswer: '$\\max(\\beta + \\gamma) = 120^\\circ$ (khi $\\beta = \\gamma = 60^\\circ$, $\\vec{u} = \\left(\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}, 0\\right)$)'
        },
        thinking: 'Áp dụng trực tiếp bất đẳng thức tam giác cho góc giữa ba đường thẳng ($d$ và hai pháp tuyến $n_1, n_2$ của $(P), (Q)$)!',
        approach: 'Vì $\\widehat{(d, n_1)} = \\frac{\\pi}{2} - \\beta$, $\\widehat{(d, n_2)} = \\frac{\\pi}{2} - \\gamma$, và $\\widehat{(n_1, n_2)} = \\alpha$, bất đẳng thức tam giác cho góc $\\alpha \\le (\\frac{\\pi}{2}-\\beta) + (\\frac{\\pi}{2}-\\gamma)$ cho ngay điều phải chứng minh!',
        steps: [
          'Gọi $n_1, n_2$ là hai đường thẳng pháp tuyến của $(P), (Q)$ qua gốc; ghi rõ $\\widehat{(n_1, n_2)} = \\alpha$, $\\widehat{(d, n_1)} = \\frac{\\pi}{2} - \\beta$, $\\widehat{(d, n_2)} = \\frac{\\pi}{2} - \\gamma$.',
          'Áp dụng bất đẳng thức tam giác $\\widehat{(n_1, n_2)} \\le \\widehat{(n_1, d)} + \\widehat{(d, n_2)}$ để suy ra $\\beta + \\gamma \\le \\pi - \\alpha$.',
          'Khi $(P)\\perp(Q)$, bổ sung $n_3 \\parallel \\Delta$ để $\\{n_1, n_2, n_3\\}$ tạo thành ba trục trực chuẩn, dùng $\\sum \\cos^2\\alpha_i = 1$.',
          'Tính $\\alpha = 60^\\circ$ cho hai mặt phẳng đã cho, suy ra $\\max(\\beta + \\gamma) = 120^\\circ$ đạt khi VTCP $\\vec{u}$ phân giác góc nhọn giữa hai pháp tuyến.'
        ],
        pitfalls: [
          'Tưởng nhầm $\\beta + \\gamma \\le \\alpha$ — với hai mặt phẳng cắt góc nhỏ $\\alpha = 30^\\circ$, đường thẳng phân giác nhị diện tù có $\\beta = \\gamma = 75^\\circ$, tổng bằng $150^\\circ = \\pi - \\alpha$!',
          'Khi tìm $\\vec{u}$ đạt dấu bằng, chọn phân giác góc tù giữa hai pháp tuyến (sẽ chỉ cho $\\beta = \\gamma = 30^\\circ$, không phải cực đại!).'
        ],
        hints: [
          'Phân giác của góc nhọn $\\alpha$ giữa hai pháp tuyến đơn vị $\\vec{n}_1, \\vec{n}_2$ (với $\\vec{n}_1\\cdot\\vec{n}_2 = \\cos\\alpha > 0$) chính là hướng của $\\vec{n}_1 + \\vec{n}_2$.',
          'Với $\\vec{n}_1 = (1, 0, 0)$ và $\\vec{n}_2 = \\left(\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}, 0\\right)$, tính $\\vec{n}_1\\cdot\\vec{n}_2 = \\frac{1}{2} = \\cos 60^\\circ$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Chứng minh $\\beta + \\gamma \\le \\pi - \\alpha$):</strong> Gọi $n_1, n_2$ lần lượt là hai đường thẳng pháp tuyến của $(P)$ và $(Q)$. Theo định nghĩa góc trong $\\mathbf{E}^3$, ta có:</p>' +
          '$$\\widehat{(n_1, n_2)} = \\alpha, \\qquad \\widehat{(d, n_1)} = \\frac{\\pi}{2} - \\beta, \\qquad \\widehat{(d, n_2)} = \\frac{\\pi}{2} - \\gamma.$$' +
          '<p>Áp dụng bất đẳng thức tam giác cho góc giữa ba đường thẳng $n_1, d, n_2$:</p>' +
          '$$\\widehat{(n_1, n_2)} \\le \\widehat{(n_1, d)} + \\widehat{(d, n_2)} \\iff \\alpha \\le \\left(\\frac{\\pi}{2} - \\beta\\right) + \\left(\\frac{\\pi}{2} - \\gamma\\right) \\iff \\beta + \\gamma \\le \\pi - \\alpha.$$' +
          '<p><em>Trường hợp $(P) \\perp (Q)$ ($\\alpha = \\frac{\\pi}{2}$):</em> Gọi $\\vec{e}_1, \\vec{e}_2$ là hai vectơ pháp tuyến đơn vị vuông góc của $(P), (Q)$ và $\\vec{e}_3 = \\vec{e}_1\\wedge\\vec{e}_2$ (chỉ phương giao tuyến $\\Delta$). Với VTCP đơn vị $\\vec{u}$ của $d$, dùng hệ thức côsin chỉ phương:</p>' +
          '$$1 = (\\vec{u}\\cdot\\vec{e}_1)^2 + (\\vec{u}\\cdot\\vec{e}_2)^2 + (\\vec{u}\\cdot\\vec{e}_3)^2 = \\sin^2\\beta + \\sin^2\\gamma + (\\vec{u}\\cdot\\vec{e}_3)^2 \\ge \\sin^2\\beta + \\sin^2\\gamma.$$' +
          '<p>Vậy $\\sin^2\\beta + \\sin^2\\gamma \\le 1$ (dấu bằng khi $d$ nằm trong mặt phẳng vuông góc với $\\Delta$, khi đó $\\beta + \\gamma = 90^\\circ$).</p>' +
          '<p><strong>Bước 2 (Câu b — Áp dụng cụ thể):</strong> Chọn hai vectơ pháp tuyến đơn vị của $(P)$ và $(Q)$ là $\\vec{n}_1 = (1, 0, 0)$ và $\\vec{n}_2 = \\left(\\frac{1}{2}, -\\frac{\\sqrt{3}}{2}, 0\\right)$. Ta có $\\vec{n}_1\\cdot\\vec{n}_2 = \\frac{1}{2} = \\cos 60^\\circ$, suy ra $\\alpha = 60^\\circ$.</p>' +
          '<p>Theo câu a), $\\beta + \\gamma \\le 180^\\circ - 60^\\circ = 120^\\circ$. Dấu bằng đạt được khi $\\vec{u}$ cùng phương với đường phân giác trong $\\vec{n}_1 + \\vec{n}_2 = \\left(\\frac{3}{2}, -\\frac{\\sqrt{3}}{2}, 0\\right)$, chuẩn hóa thành $\\vec{u} = \\left(\\frac{\\sqrt{3}}{2}, -\\frac{1}{2}, 0\\right)$.</p>' +
          '<p><em>Kiểm tra trực tiếp:</em> $\\sin\\beta = |\\vec{u}\\cdot\\vec{n}_1| = \\frac{\\sqrt{3}}{2} \\implies \\beta = 60^\\circ$; $\\sin\\gamma = |\\vec{u}\\cdot\\vec{n}_2| = \\left|\\frac{\\sqrt{3}}{4} + \\frac{\\sqrt{3}}{4}\\right| = \\frac{\\sqrt{3}}{2} \\implies \\gamma = 60^\\circ$, nên $\\beta + \\gamma = 120^\\circ$.</p>'
      }
    ],

    /* =========================================================
       §2.6 — Ánh xạ đẳng cự & Phép dời hình
       ========================================================= */
    '2.6': [
      {
        id: 'sgk-2.6-1',
        format: 'proof',
        level: 'basic',
        title: 'Ánh xạ đẳng cự bảo toàn tích vô hướng, trung điểm và tâm tỉ cự',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Cho ánh xạ đẳng cự $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ (tức $d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$). Cố định một điểm gốc $O \\in \\mathbf{E}^n$, đặt $O\' = f(O)$ và xét ánh xạ vectơ $\\varphi: \\mathbf{V}_E^n \\to \\mathbf{V}_E^n$ xác định bởi $\\varphi(\\overrightarrow{OM}) = \\overrightarrow{O\'f(M)}$.</p><p>a) Chứng minh trực tiếp (dùng đồng nhất thức phân cực) rằng $\\varphi$ bảo toàn tích vô hướng, là song ánh tuyến tính trực giao.</p><p>b) Suy ra $f$ là phép biến đổi afin, bảo toàn trung điểm, <strong>tâm tỉ cự</strong> của hệ điểm có trọng số $\\{(A_i, \\alpha_i)\\}_{i=1}^k$ ($\\sum \\alpha_i \\neq 0$), và bảo toàn góc/tính trực giao.</p>',
        quickCheck: null,
        thinking: 'Đây là mắt xích logic quan trọng nhất chứng minh một ánh xạ chỉ cần giả thiết bảo toàn khoảng cách đã tự động là phép biến đổi afin trực giao!',
        approach: 'Áp dụng đẳng thức $\\vec{u}\\cdot\\vec{v} = \\frac{1}{2}(|\\vec{u}|^2 + |\\vec{v}|^2 - |\\vec{u} - \\vec{v}|^2)$ để suy ra $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$, sau đó chứng minh $|\\varphi(\\vec{u} + \\vec{v}) - \\varphi(\\vec{u}) - \\varphi(\\vec{v})|^2 = 0$!',
        steps: [
          'Chứng minh $|\\varphi(\\vec{u})| = |\\vec{u}|$ và $|\\varphi(\\vec{u}) - \\varphi(\\vec{v})| = |\\vec{u} - \\vec{v}|$.',
          'Dùng đồng nhất thức phân cực để suy ra $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$ với mọi $\\vec{u}, \\vec{v} \\in \\mathbf{V}_E^n$.',
          'Khai triển $|\\varphi(\\vec{u}+\\vec{v}) - \\varphi(\\vec{u}) - \\varphi(\\vec{v})|^2 = 0$ và $|\\varphi(\\lambda\\vec{u}) - \\lambda\\varphi(\\vec{u})|^2 = 0$ để suy ra $\\varphi$ tuyến tính; dùng $\\ker\\varphi = \\{\\vec{0}\\}$ trong hữu hạn chiều để suy ra song ánh.',
          'Từ $\\overrightarrow{f(M)f(N)} = \\varphi(\\overrightarrow{MN})$, chứng minh $f$ bảo toàn đẳng thức $\\sum \\alpha_i \\overrightarrow{GA_i} = \\vec{0}$ (tâm tỉ cự và trung điểm).'
        ],
        pitfalls: [
          'Dùng sẵn định lí "$f$ là phép biến đổi afin" mà đề bài đang yêu cầu chứng minh!',
          'Quên chứng minh tính toàn ánh của $\\varphi$ (trong hữu hạn chiều, đơn ánh $\\iff$ song ánh — cần nêu rõ).'
        ],
        hints: [
          'Với $\\vec{u} = \\overrightarrow{OM}$ và $\\vec{v} = \\overrightarrow{ON}$, lưu ý $|\\vec{u} - \\vec{v}| = d(M, N) = d(f(M), f(N)) = |\\varphi(\\vec{u}) - \\varphi(\\vec{v})|$.',
          'Trong bước chứng minh tuyến tính, mọi tích vô hướng của $\\varphi(\\dots)$ đều thay được bằng tích vô hướng gốc nhờ bước trước!'
        ],
        solution: '<p><strong>Bước 1 (Bảo toàn chuẩn và tích vô hướng):</strong> Lấy hai vectơ bất kì $\\vec{u} = \\overrightarrow{OM}$, $\\vec{v} = \\overrightarrow{ON}$ ($M, N \\in \\mathbf{E}^n$). Do $f$ đẳng cự:</p>' +
          '$$|\\varphi(\\vec{u})| = d(O\', f(M)) = d(O, M) = |\\vec{u}|, \\qquad |\\varphi(\\vec{u}) - \\varphi(\\vec{v})| = d(f(M), f(N)) = d(M, N) = |\\vec{u} - \\vec{v}|.$$' +
          '<p>Áp dụng đồng nhất thức phân cực $\\vec{x}\\cdot\\vec{y} = \\frac{1}{2}(|\\vec{x}|^2 + |\\vec{y}|^2 - |\\vec{x} - \\vec{y}|^2)$:</p>' +
          '$$\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\frac{1}{2}\\big(|\\varphi(\\vec{u})|^2 + |\\varphi(\\vec{v})|^2 - |\\varphi(\\vec{u}) - \\varphi(\\vec{v})|^2\\big) = \\frac{1}{2}\\big(|\\vec{u}|^2 + |\\vec{v}|^2 - |\\vec{u} - \\vec{v}|^2\\big) = \\vec{u}\\cdot\\vec{v}.$$' +
          '<p><strong>Bước 2 (Chứng minh $\\varphi$ tuyến tính và song ánh):</strong> Với mọi $\\vec{u}, \\vec{v} \\in \\mathbf{V}_E^n$ và $\\lambda \\in \\mathbb{R}$, khai triển bình phương độ dài rồi thay mỗi $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y})$ bằng $\\vec{x}\\cdot\\vec{y}$:</p>' +
          '$$|\\varphi(\\vec{u} + \\vec{v}) - \\varphi(\\vec{u}) - \\varphi(\\vec{v})|^2 = |(\\vec{u}+\\vec{v}) - \\vec{u} - \\vec{v}|^2 = 0 \\implies \\varphi(\\vec{u} + \\vec{v}) = \\varphi(\\vec{u}) + \\varphi(\\vec{v}),$$' +
          '$$|\\varphi(\\lambda\\vec{u}) - \\lambda\\varphi(\\vec{u})|^2 = |\\lambda\\vec{u} - \\lambda\\vec{u}|^2 = 0 \\implies \\varphi(\\lambda\\vec{u}) = \\lambda\\varphi(\\vec{u}).$$' +
          '<p>Hơn nữa, nếu $\\varphi(\\vec{u}) = \\vec{0}$ thì $|\\vec{u}| = |\\varphi(\\vec{u})| = 0 \\implies \\vec{u} = \\vec{0}$. Do $\\dim \\mathbf{V}_E^n = n < \\infty$, đơn ánh tuyến tính $\\varphi$ đồng thời là song ánh trực giao (tự động kéo theo $f$ là song ánh).</p>' +
          '<p><strong>Bước 3 (Câu b — Phép afin, tâm tỉ cự, trung điểm, góc):</strong> Với mọi $M, N$, $\\overrightarrow{f(M)f(N)} = \\overrightarrow{O\'f(N)} - \\overrightarrow{O\'f(M)} = \\varphi(\\overrightarrow{ON}) - \\varphi(\\overrightarrow{OM}) = \\varphi(\\overrightarrow{MN})$. Vậy $f$ là phép biến đổi afin (liên kết với ánh xạ trực giao $\\varphi$).</p>' +
          '<p>Nếu $G$ là tâm tỉ cự của hệ $\\{(A_i, \\alpha_i)\\}_{i=1}^k$ ($\\sum \\alpha_i \\neq 0$), tức $\\sum_{i=1}^k \\alpha_i \\overrightarrow{GA_i} = \\vec{0}$, thì nhờ tính tuyến tính của $\\varphi$:</p>' +
          '$$\\sum_{i=1}^k \\alpha_i \\overrightarrow{f(G)f(A_i)} = \\varphi\\left(\\sum_{i=1}^k \\alpha_i \\overrightarrow{GA_i}\\right) = \\varphi(\\vec{0}) = \\vec{0}.$$' +
          '<p>Do đó $f(G)$ là tâm tỉ cự của $\\{(f(A_i), \\alpha_i)\\}$ (đặc biệt khi $k = 2, \\alpha_1 = \\alpha_2 = 1$: bảo toàn trung điểm). Vì $\\varphi$ bảo toàn tích vô hướng và độ dài, $f$ cũng bảo toàn góc và tính trực giao.</p>'
      },
      {
        id: 'sgk-2.6-2',
        format: 'calc',
        level: 'intermediate',
        title: 'Hợp thành hai phép đối xứng qua đường thẳng trong $\\mathbf{E}^2$ và qua hai mặt phẳng song song trong $\\mathbf{E}^3$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, cho $\\sigma_1$ là phép đối xứng qua đường thẳng $d_1: x_2 = 0$ và $\\sigma_2$ là phép đối xứng qua đường thẳng $d_2: \\sqrt{3}x_1 - x_2 + 2 = 0$. Viết biểu thức tọa độ của $\\sigma_1$, $\\sigma_2$, $\\sigma_2 \\circ \\sigma_1$ và $\\sigma_1 \\circ \\sigma_2$; xác định tâm quay và góc quay của hai phép hợp thành này.</p><p>b) Trong $\\mathbf{E}^3$, chứng minh hợp thành $\\sigma_{P_2} \\circ \\sigma_{P_1}$ của hai phép đối xứng qua hai mặt phẳng song song $P_1 \\parallel P_2$ là một phép tịnh tiến với vectơ tịnh tiến $2\\overrightarrow{H_1H_2}$ (trong đó $H_1 \\in P_1$, $H_2 \\in P_2$ và $H_1H_2 \\perp P_1$). (Khi kiểm tra nhanh, nhập góc quay định hướng của $\\sigma_2 \\circ \\sigma_1$ theo độ).</p>',
        quickCheck: {
          placeholder: 'VD: 120',
          accept: ['120', '+120', '120do', '2pi/3'],
          displayAnswer: '$\\sigma_2\\circ\\sigma_1 = R\\left(I, +120^\\circ\\right)$ và $\\sigma_1\\circ\\sigma_2 = R\\left(I, -120^\\circ\\right)$ với $I\\left(-\\frac{2}{\\sqrt{3}}, 0\\right)$'
        },
        thinking: 'Tính chính xác công thức phản xạ qua đường thẳng $d_2$ bằng $\\sigma_2(M) = M - 2\\frac{ax_1+bx_2+c}{a^2+b^2}(a, b)$, rồi nhân hợp hai phép biến đổi để chứng kiến trực tiếp tính không giao hoán!',
        approach: 'Trong câu a), viết rõ $\\sigma_1, \\sigma_2$, hợp theo đúng thứ tự phải sang trái ($\\sigma_2\\circ\\sigma_1$ tác động $\\sigma_1$ trước). Trong câu b), chọn trục $Ox_3 \\perp P_1$ để chứng minh trong $3$ dòng.',
        steps: [
          'Viết $\\sigma_1(x_1, x_2) = (x_1, -x_2)$ và $\\sigma_2(x_1, x_2) = M - 2\\frac{\\sqrt{3}x_1 - x_2 + 2}{4}(\\sqrt{3}, -1)$.',
          'Tính $f = \\sigma_2 \\circ \\sigma_1$ và $g = \\sigma_1 \\circ \\sigma_2$, so sánh để thấy $f \\neq g$.',
          'Tìm giao điểm $I = d_1 \\cap d_2$ và đọc góc quay từ ma trận $\\begin{pmatrix}\\cos\\theta & -\\sin\\theta\\\\ \\sin\\theta & \\cos\\theta\\end{pmatrix}$.',
          'Với $P_1: x_3 = 0$ và $P_2: x_3 = h$, tính trực tiếp $\\sigma_{P_2}(\\sigma_{P_1}(x_1, x_2, x_3))$.'
        ],
        pitfalls: [
          'Nhầm thứ tự hợp thành: $(\\sigma_2 \\circ \\sigma_1)(M) = \\sigma_2(\\sigma_1(M))$ cho góc quay $+2\\widehat{(d_1, d_2)}$, ngược dấu với $\\sigma_1 \\circ \\sigma_2$!',
          'Trong câu b), viết sai chiều vectơ tịnh tiến: phải là $2\\overrightarrow{H_1H_2}$ (từ mặt tác động TRƯỚC sang mặt tác động SAU).'
        ],
        hints: [
          'Góc định hướng từ $d_1$ ($x_2=0$) đến $d_2$ ($x_2 = \\sqrt{3}x_1 + 2$) là $+60^\\circ$, nên $\\sigma_2\\circ\\sigma_1$ quay $+120^\\circ$!',
          'Thử lại bằng điểm $(0, 0)$: $\\sigma_2(\\sigma_1(0,0)) = (-\\sqrt{3}, 1)$ còn $\\sigma_1(\\sigma_2(0,0)) = (-\\sqrt{3}, -1)$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Biểu thức $\\sigma_1$ và $\\sigma_2$):</strong></p>' +
          '<p>- Phép đối xứng qua $d_1: x_2 = 0$ là $\\sigma_1(x_1, x_2) = (x_1, -x_2)$.</p>' +
          '<p>- Đường thẳng $d_2: \\sqrt{3}x_1 - x_2 + 2 = 0$ có pháp tuyến $\\vec{n} = (\\sqrt{3}, -1)$ ($|\\vec{n}|^2 = 4$), nên ảnh của $M(x_1, x_2)$ qua $\\sigma_2$ là:</p>' +
          '$$\\sigma_2(x_1, x_2) = (x_1, x_2) - \\frac{\\sqrt{3}x_1 - x_2 + 2}{2}(\\sqrt{3}, -1) = \\left(-\\frac{1}{2}x_1 + \\frac{\\sqrt{3}}{2}x_2 - \\sqrt{3},\\; \\frac{\\sqrt{3}}{2}x_1 + \\frac{1}{2}x_2 + 1\\right).$$' +
          '<p><strong>Bước 2 (Hai phép hợp thành):</strong></p>' +
          '$$(\\sigma_2 \\circ \\sigma_1)(x_1, x_2) = \\sigma_2(x_1, -x_2) = \\left(-\\frac{1}{2}x_1 - \\frac{\\sqrt{3}}{2}x_2 - \\sqrt{3},\\; \\frac{\\sqrt{3}}{2}x_1 - \\frac{1}{2}x_2 + 1\\right).$$' +
          '$$(\\sigma_1 \\circ \\sigma_2)(x_1, x_2) = \\left(-\\frac{1}{2}x_1 + \\frac{\\sqrt{3}}{2}x_2 - \\sqrt{3},\\; -\\frac{\\sqrt{3}}{2}x_1 - \\frac{1}{2}x_2 - 1\\right).$$' +
          '<p>Cả hai đều giữ cố định giao điểm $I = d_1 \\cap d_2 = \\left(-\\frac{2}{\\sqrt{3}}, 0\\right)$ (kiểm tra: $-\\frac{1}{2}\\cdot(-\\frac{2}{\\sqrt{3}}) - \\sqrt{3} = \\frac{1}{\\sqrt{3}} - \\sqrt{3} = -\\frac{2}{\\sqrt{3}}$ và $-1 + 1 = 0$).</p>' +
          '<p>- Ma trận của $\\sigma_2\\circ\\sigma_1$ là $\\begin{pmatrix} -1/2 & -\\sqrt{3}/2 \\\\ \\sqrt{3}/2 & -1/2 \\end{pmatrix} = \\begin{pmatrix} \\cos 120^\\circ & -\\sin 120^\\circ \\\\ \\sin 120^\\circ & \\cos 120^\\circ \\end{pmatrix}$, nên $\\sigma_2\\circ\\sigma_1 = R(I, +120^\\circ)$.</p>' +
          '<p>- Ma trận của $\\sigma_1\\circ\\sigma_2$ là $\\begin{pmatrix} -1/2 & \\sqrt{3}/2 \\\\ -\\sqrt{3}/2 & -1/2 \\end{pmatrix}$, nên $\\sigma_1\\circ\\sigma_2 = R(I, -120^\\circ) \\neq \\sigma_2\\circ\\sigma_1$.</p>' +
          '<p><strong>Bước 3 (Câu b — Hai mặt phẳng song song trong $\\mathbf{E}^3$):</strong> Chọn mục tiêu trực chuẩn sao cho $P_1: x_3 = 0$ và $P_2: x_3 = h$ ($h \\in \\mathbb{R}$, với $H_1(0,0,0), H_2(0,0,h)$, nên $\\overrightarrow{H_1H_2} = (0, 0, h)$). Khi đó $\\sigma_{P_1}(x_1, x_2, x_3) = (x_1, x_2, -x_3)$ và $\\sigma_{P_2}(x_1, x_2, x_3) = (x_1, x_2, 2h - x_3)$. Hợp thành:</p>' +
          '$$(\\sigma_{P_2}\\circ\\sigma_{P_1})(x_1, x_2, x_3) = \\sigma_{P_2}(x_1, x_2, -x_3) = (x_1, x_2, x_3 + 2h) = M + 2\\overrightarrow{H_1H_2}.$$' +
          '<p>Vậy $\\sigma_{P_2}\\circ\\sigma_{P_1}$ là phép tịnh tiến theo vectơ $2\\overrightarrow{H_1H_2}$.</p>'
      },
      {
        id: 'sgk-2.6-3',
        format: 'calc',
        level: 'intermediate',
        title: 'Phân loại hai phép dời hình trong $\\mathbf{E}^2$: tìm tâm quay và trục đối xứng trượt',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn thuận, xét hai phép biến đổi: $$f_1: \\begin{cases} x\'_1 = \\frac{3}{5}x_1 - \\frac{4}{5}x_2 \\\\ x\'_2 = \\frac{4}{5}x_1 + \\frac{3}{5}x_2 - 2 \\end{cases} \\qquad \\text{và} \\qquad f_2: \\begin{cases} x\'_1 = -\\frac{3}{5}x_1 + \\frac{4}{5}x_2 + \\frac{1}{5} \\\\ x\'_2 = \\frac{4}{5}x_1 + \\frac{3}{5}x_2 + \\frac{12}{5} \\end{cases}$$</p><p>Chứng minh cả $f_1, f_2$ đều là phép dời hình của $\\mathbf{E}^2$, phân loại mỗi phép và tìm đầy đủ yếu tố hình học (tâm quay, góc quay của $f_1$; trục đối xứng $\\Delta$ và vectơ trượt $\\vec{v}$ của $f_2$). (Khi kiểm tra nhanh, nhập tọa độ tâm quay $I_1$ của $f_1$).</p>',
        quickCheck: {
          placeholder: 'VD: (2,-1)',
          accept: ['(2,-1)', '2,-1'],
          displayAnswer: '$f_1$ quay tâm $I_1(2, -1)$, $\\cos\\theta=\\frac{3}{5}, \\sin\\theta=\\frac{4}{5}$; $f_2$ đối xứng trượt trục $\\Delta: 2x_1 - x_2 + 1 = 0$, $\\vec{v} = (1, 2)$'
        },
        thinking: 'Kiểm tra $A^T A = I_2$ để xác nhận dời hình, xét dấu $\\det A$ để tách loại một (tịnh tiến / quay) và loại hai (đối xứng trục / đối xứng trượt).',
        approach: 'Với $f_2$ loại hai không có điểm kép, tính $f_2^2 = T_{2\\vec{v}}$ để rút ra ngay vectơ trượt $\\vec{v}$, còn trục $\\Delta$ là quỹ tích trung điểm của $M$ và $f_2(M)$ (tức điểm thỏa $f_2(M) - M = \\vec{v}$)!',
        steps: [
          'Kiểm tra $A_1^T A_1 = I_2$, $\\det A_1 = +1$ (và $A_1 \\neq I_2 \\implies$ phép quay); giải $f_1(I_1) = I_1$ tìm tâm quay.',
          'Kiểm tra $A_2^T A_2 = I_2$, $\\det A_2 = -1$; giải $f_2(M) = M$ thấy vô nghiệm $\\implies$ phép đối xứng trượt.',
          'Tính $f_2^2(x) = x + (A_2 + I_2)b_2 = x + 2\\vec{v}$ để tìm chính xác vectơ trượt $\\vec{v}$.',
          'Lập phương trình trục $\\Delta = \\{M : f_2(M) - M = \\vec{v}\\}$ (hoặc quỹ tích trung điểm $\\frac{M+f_2(M)}{2}$).'
        ],
        pitfalls: [
          'Khi dùng $f_2^2 = T_{2\\vec{v}}$, quên chia đôi nên nhầm vectơ trượt $\\vec{v}$ thành $2\\vec{v}$!',
          'Viết phương trình trục $\\Delta$ theo vectơ riêng $\\lambda = +1$ nhưng quên lấy đúng hằng số tự do (đi qua trung điểm của $O$ và $f_2(O)$!).'
        ],
        hints: [
          'Điểm $O(0, 0)$ có ảnh $f_2(O) = \\left(\\frac{1}{5}, \\frac{12}{5}\\right)$, trung điểm của $O$ và $f_2(O)$ là $\\left(\\frac{1}{10}, \\frac{6}{5}\\right)$ bắt buộc nằm trên trục $\\Delta$!',
          'Vectơ trượt $\\vec{v}$ luôn song song với trục $\\Delta$ (thuộc không gian riêng $\\lambda = +1$ của $A_2$).'
        ],
        solution: '<p><strong>Bước 1 (Phân tích $f_1$):</strong> Ma trận của $f_1$ là $A_1 = \\frac{1}{5}\\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix}$. Ta có $A_1^T A_1 = \\frac{1}{25}\\begin{pmatrix} 25 & 0 \\\\ 0 & 25 \\end{pmatrix} = I_2$ và $\\det A_1 = \\frac{9+16}{25} = +1$, $A_1 \\neq I_2$. Vậy $f_1$ là một <strong>phép quay</strong> với góc quay $\\theta$ thỏa $\\cos\\theta = \\frac{3}{5},\\; \\sin\\theta = \\frac{4}{5}$ ($\\theta = \\arccos\\frac{3}{5} \\approx 53{,}13^\\circ$).</p>' +
          '<p>Tìm tâm quay $I_1(x_1, x_2)$ từ $f_1(I_1) = I_1$:</p>' +
          '$$\\begin{cases} \\frac{3}{5}x_1 - \\frac{4}{5}x_2 = x_1 \\\\ \\frac{4}{5}x_1 + \\frac{3}{5}x_2 - 2 = x_2 \\end{cases} \\iff \\begin{cases} -2x_1 - 4x_2 = 0 \\\\ 4x_1 - 2x_2 = 10 \\end{cases} \\iff \\begin{cases} x_1 = -2x_2 \\\\ -10x_2 = 10 \\end{cases} \\implies I_1(2, -1).$$' +
          '<p><strong>Bước 2 (Phân tích $f_2$):</strong> Ma trận $A_2 = \\frac{1}{5}\\begin{pmatrix} -3 & 4 \\\\ 4 & 3 \\end{pmatrix}$ và $b_2 = \\begin{pmatrix} 1/5 \\\\ 12/5 \\end{pmatrix}$. Ta có $A_2^T A_2 = I_2$ và $\\det A_2 = \\frac{-9-16}{25} = -1$, nên $f_2$ là phép dời hình loại hai.</p>' +
          '<p>Xét bình phương $f_2^2(x) = A_2(A_2 x + b_2) + b_2 = x + (A_2 + I_2)b_2$ (vì $A_2^2 = I_2$):</p>' +
          '$$(A_2 + I_2)b_2 = \\frac{1}{5}\\begin{pmatrix} 2 & 4 \\\\ 4 & 8 \\end{pmatrix}\\begin{pmatrix} 1/5 \\\\ 12/5 \\end{pmatrix} = \\frac{1}{25}\\begin{pmatrix} 50 \\\\ 100 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 4 \\end{pmatrix} \\neq \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}.$$' +
          '<p>Vì $f_2^2 = T_{(2, 4)} \\neq \\operatorname{id}$ nên $f_2$ không có điểm kép; vậy $f_2$ là <strong>phép đối xứng trượt</strong> với vectơ trượt $\\vec{v} = \\frac{1}{2}(2, 4) = (1, 2)$.</p>' +
          '<p><strong>Bước 3 (Tìm trục đối xứng $\\Delta$):</strong> Điểm $M(x_1, x_2) \\in \\Delta \\iff f_2(M) = M + \\vec{v}$:</p>' +
          '$$\\begin{cases} -\\frac{8}{5}x_1 + \\frac{4}{5}x_2 + \\frac{1}{5} = 1 \\\\ \\frac{4}{5}x_1 - \\frac{2}{5}x_2 + \\frac{12}{5} = 2 \\end{cases} \\iff \\begin{cases} -8x_1 + 4x_2 = 4 \\\\ 4x_1 - 2x_2 = -2 \\end{cases} \\iff 2x_1 - x_2 + 1 = 0.$$' +
          '<p><em>Kiểm tra:</em> $\\vec{v} = (1, 2)$ có $2(1) - 1(2) = 0$ (song song $\\Delta$), và trung điểm của $O(0,0)$ với $f_2(O)\\left(\\frac{1}{5}, \\frac{12}{5}\\right)$ là $\\left(\\frac{1}{10}, \\frac{6}{5}\\right)$ thỏa $2\\cdot\\frac{1}{10} - \\frac{6}{5} + 1 = 0$ (đúng!).</p>'
      },
      {
        id: 'sgk-2.6-4',
        format: 'proof',
        level: 'advanced',
        title: 'Định lí Cartan–Dieudonné sơ cấp trong $\\mathbf{E}^2$ (hợp thành tối đa 3 phép đối xứng trục)',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Chứng minh rằng mọi phép dời hình $f$ của mặt phẳng Ơclit $\\mathbf{E}^2$ đều phân tích được thành hợp thành của <strong>tối đa $3$ phép đối xứng trục</strong> (đặc biệt: $f$ là phép dời hình loại một khi và chỉ khi $f$ là hợp thành của một số chẵn — $0$ hoặc $2$ — phép đối xứng trục; loại hai khi và chỉ khi $f$ là hợp thành của $1$ hoặc $3$ phép đối xứng trục).</p><p>b) Minh họa cụ thể: phân tích phép đối xứng trượt $f_2$ (trục $\\Delta: 2x_1 - x_2 + 1 = 0$, vectơ trượt $\\vec{v} = (1, 2)$) thành hợp thành của đúng $3$ phép đối xứng trục.</p>',
        quickCheck: null,
        thinking: 'Chiến lược quy nạp điểm bất động kinh điển: lấy một tam giác $ABC$, dùng tối đa $3$ phép phản xạ qua đường trung trực để đưa $f(A), f(B), f(C)$ lần lượt về đúng $A, B, C$!',
        approach: 'Chọn $3$ điểm không thẳng hàng $A, B, C$ trong $\\mathbf{E}^2$. Từng bước khử sự khác biệt $A\' \\neq A$, $B\'\' \\neq B$, $C\'\'\' \\neq C$ bằng phép đối xứng qua đường trung trực (chú ý các điểm đã khớp luôn nằm trên trục trung trực mới!).',
        steps: [
          'Nếu $A\' = f(A) \\neq A$, tác động $\\sigma_1$ là đối xứng qua đường trung trực của $AA\'$ để được $f_1 = \\sigma_1\\circ f$ thỏa $f_1(A) = A$.',
          'Nếu $B_1 = f_1(B) \\neq B$, tác động $\\sigma_2$ qua đường trung trực của $BB_1$: vì $AB_1 = f_1(A)f_1(B) = AB$ nên $A$ nằm trên trung trực $BB_1$, suy ra $f_2(A)=A, f_2(B)=B$!',
          'Nếu $C_2 = f_2(C) \\neq C$, tác động $\\sigma_3$ qua đường thẳng $AB$ (vì $AC_2 = AC, BC_2 = BC$ nên $AB$ chính là trung trực của $CC_2$!), suy ra $f_3 = \\operatorname{id}$.',
          'Đảo ngược $f = \\sigma_1 \\circ \\sigma_2 \\circ \\sigma_3$ (bỏ các $\\sigma_i$ không cần) và xét tính chẵn lẻ của $\\det$; áp dụng viết $\\vec{v} = 2\\overrightarrow{H_1H_2}$ để tách $f_2$ thành $3$ đối xứng trục.'
        ],
        pitfalls: [
          'Quên chứng minh rằng một phép dời hình của $\\mathbf{E}^2$ giữ cố định $3$ điểm không thẳng hàng $A, B, C$ bắt buộc là phép đồng nhất $\\operatorname{id}$.',
          'Trong bước $3$, không giải thích vì sao đường thẳng $AB$ chính là đường trung trực của $CC_2$.'
        ],
        hints: [
          'Nếu $g$ là phép dời hình giữ nguyên $A, B, C$ không thẳng hàng thì ánh xạ tuyến tính liên kết $\\psi$ giữ nguyên cơ sở $\\{\\overrightarrow{AB}, \\overrightarrow{AC}\\}$ nên $\\psi = \\operatorname{id}$, kéo theo $g = \\operatorname{id}$.',
          'Với đối xứng trượt $f_2 = T_{\\vec{v}} \\circ \\sigma_\\Delta$, viết $T_{\\vec{v}} = \\sigma_{d_2} \\circ \\sigma_{d_1}$ với $d_1, d_2 \\perp \\Delta$ cách nhau $\\frac{|\\vec{v}|}{2}$.'
        ],
        solution: '<p><strong>Bước 1 (Bổ đề):</strong> Nếu phép dời hình $g$ của $\\mathbf{E}^2$ giữ cố định $3$ điểm không thẳng hàng $A, B, C$ thì ánh xạ tuyến tính liên kết $\\psi$ thỏa $\\psi(\\overrightarrow{AB}) = \\overrightarrow{AB}$ và $\\psi(\\overrightarrow{AC}) = \\overrightarrow{AC}$. Vì $\\{\\overrightarrow{AB}, \\overrightarrow{AC}\\}$ là cơ sở của $\\mathbf{V}_E^2$ nên $\\psi = \\operatorname{id}$; kết hợp $g(A) = A$ suy ra $g = \\operatorname{id}$.</p>' +
          '<p><strong>Bước 2 (Câu a — Quy nạp 3 điểm):</strong> Lấy một tam giác $ABC$ bất kì trong $\\mathbf{E}^2$, đặt $g = f$. Ta thực hiện tối đa $3$ bước:</p>' +
          '<p>1) Nếu $g(A) \\neq A$, đặt $\\sigma_1$ là phép đối xứng qua đường trung trực của đoạn $Ag(A)$ và thay $g$ bởi $g_1 = \\sigma_1 \\circ g$. Khi đó $g_1(A) = A$. (Nếu $g(A) = A$, đặt $g_1 = g$.)</p>' +
          '<p>2) Nếu $g_1(B) \\neq B$, đặt $\\sigma_2$ là phép đối xứng qua đường trung trực của đoạn $Bg_1(B)$ và $g_2 = \\sigma_2 \\circ g_1$. Vì $g_1$ đẳng cự nên $d(A, g_1(B)) = d(g_1(A), g_1(B)) = d(A, B)$, chứng tỏ $A$ nằm trên trung trực của $Bg_1(B)$. Vậy $\\sigma_2(A) = A$, nên $g_2(A) = A$ và $g_2(B) = B$. (Nếu $g_1(B) = B$, đặt $g_2 = g_1$.)</p>' +
          '<p>3) Nếu $g_2(C) \\neq C$, tương tự $d(A, g_2(C)) = d(A, C)$ và $d(B, g_2(C)) = d(B, C)$, nên đường thẳng $AB$ chính là đường trung trực của $Cg_2(C)$. Đặt $\\sigma_3 = \\sigma_{AB}$ và $g_3 = \\sigma_3 \\circ g_2$; ta có $g_3(A) = A, g_3(B) = B, g_3(C) = C$. (Nếu $g_2(C) = C$, đặt $g_3 = g_2$.)</p>' +
          '<p>Theo bổ đề, $g_3 = \\operatorname{id}$. Vì mỗi phép đối xứng trục thỏa $\\sigma_i^{-1} = \\sigma_i$, chuyển ngược lại ta thu được $f = \\sigma_{i_1} \\circ \\dots \\circ \\sigma_{i_k}$ với $0 \\le k \\le 3$. Vì mỗi phép đối xứng trục có định thức ma trận tuyến tính bằng $-1$, ta có $\\det(A_f) = (-1)^k$, suy ra $f$ loại một $\\iff k \\in \\{0, 2\\}$ và $f$ loại hai $\\iff k \\in \\{1, 3\\}$.</p>' +
          '<p><strong>Bước 3 (Câu b — Phân tích $f_2$):</strong> Ta có $f_2 = T_{\\vec{v}} \\circ \\sigma_\\Delta$ với $\\Delta: 2x_1 - x_2 + 1 = 0$ và $\\vec{v} = (1, 2)$ song song với $\\Delta$. Để tách $T_{\\vec{v}} = \\sigma_{d_2} \\circ \\sigma_{d_1}$ với $d_1, d_2 \\perp \\Delta$, lấy $H_1(0, 1) \\in \\Delta$ và $H_2 = H_1 + \\frac{1}{2}\\vec{v} = \\left(\\frac{1}{2}, 2\\right) \\in \\Delta$ (khi đó $2\\overrightarrow{H_1H_2} = \\vec{v}$). Đường thẳng $d_1$ qua $H_1$ có pháp tuyến $(1, 2)$ là $x_1 + 2x_2 - 2 = 0$; đường thẳng $d_2$ qua $H_2$ có pháp tuyến $(1, 2)$ là $x_1 + 2x_2 - \\frac{9}{2} = 0$ (tức $2x_1 + 4x_2 - 9 = 0$). Vậy:</p>' +
          '$$f_2 = \\sigma_{d_2} \\circ \\sigma_{d_1} \\circ \\sigma_\\Delta.$$'
      }
    ],

    /* =========================================================
       §2.7 — Hình học Ơclit & Phương pháp hình tương đương afin
       ========================================================= */
    '2.7': [
      {
        id: 'sgk-2.7-1',
        format: 'proof',
        level: 'basic',
        title: 'Chứng minh định lí Ceva (dạng afin) bằng phép biến đổi afin',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Cho tam giác $ABC$ trong mặt phẳng afin $\\mathbf{A}^2$. Trên ba đường thẳng $BC, CA, AB$, lần lượt lấy ba điểm $D, E, F$ khác các đỉnh $A, B, C$. Chứng minh <strong>định lí Ceva</strong>: ba đường thẳng $AD, BE, CF$ đồng quy hoặc đôi một song song khi và chỉ khi $$\\frac{\\overline{DB}}{\\overline{DC}}\\cdot\\frac{\\overline{EC}}{\\overline{EA}}\\cdot\\frac{\\overline{FA}}{\\overline{FB}} = -1.$$ (Từ đó nhận xét trường hợp $D, E, F$ nằm trên ba cạnh mở $BC, CA, AB$.)</p>',
        quickCheck: null,
        thinking: 'Tất cả giả thiết và kết luận của định lí Ceva (tỉ số đơn $\\frac{\\overline{DB}}{\\overline{DC}}$, thẳng hàng, đồng quy/song song) đều là các <strong>bất biến afin</strong>!',
        approach: 'Áp dụng phép biến đổi afin đưa $\\triangle ABC$ về tam giác vuông cân chuẩn $A\'(0,0), B\'(1,0), C\'(0,1)$ để viết gọn ba phương trình $A\'D\', B\'E\', C\'F\'$ và xét định thức cấp $3$.',
        steps: [
          'Khẳng định tính bất biến afin của tỉ số đơn, tính đồng quy và tính song song.',
          'Chọn phép biến đổi afin $f$ biến $A\\mapsto A\'(0,0)$, $B\\mapsto B\'(1,0)$, $C\\mapsto C\'(0,1)$.',
          'Đặt $\\frac{\\overline{D\'B\'}}{\\overline{D\'C\'}} = -\\lambda$, $\\frac{\\overline{E\'C\'}}{\\overline{E\'A\'}} = -\\mu$, $\\frac{\\overline{F\'A\'}}{\\overline{F\'B\'}} = -\\nu$ ($\\lambda, \\mu, \\nu \\neq 0, -1$) và tìm tọa độ $D\', E\', F\'$.',
          'Viết phương trình $A\'D\', B\'E\', C\'F\'$ và chứng minh đồng quy/song song $\\iff \\det = 1 - \\lambda\\mu\\nu = 0 \\iff -\\lambda\\mu\\nu = -1$.'
        ],
        pitfalls: [
          'Phát biểu thiếu khả năng "hoặc đôi một song song" khi $D, E, F$ được phép nằm trên phần kéo dài của các cạnh (trường hợp ngoài tam giác)!',
          'Quên dấu trừ ở vế phải ($-1$ chứ không phải $+1$) khi dùng tỉ số độ dài đại số $\\frac{\\overline{DB}}{\\overline{DC}}$ (chỉ khi dùng độ dài không âm $\\frac{DB}{DC}$ mới bằng $+1$!).'
        ],
        hints: [
          'Từ $\\overrightarrow{D\'B\'} = -\\lambda\\overrightarrow{D\'C\'}$, suy ra $D\' = \\frac{B\' + \\lambda C\'}{1 + \\lambda} = \\left(\\frac{1}{1+\\lambda},\\; \\frac{\\lambda}{1+\\lambda}\\right)$.',
          'Định thức hệ phương trình ba đường thẳng $a_i x + b_i y + c_i = 0$ bằng $0$ cho điều kiện đồng quy hoặc song song!'
        ],
        solution: '<p><strong>Bước 1 (Đưa về tam giác chuẩn):</strong> Vì tỉ số đơn trên một đường thẳng, tính đồng quy và tính song song đều bất biến qua mọi phép biến đổi afin, ta xét phép biến đổi afin $f$ biến mục tiêu $\\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$ thành mục tiêu chuẩn $\\{A\'(0,0); \\vec{e}_1, \\vec{e}_2\\}$, tức $A\'(0,0)$, $B\'(1,0)$, $C\'(0,1)$.</p>' +
          '<p>Đặt $\\frac{\\overline{D\'B\'}}{\\overline{D\'C\'}} = -\\lambda$, $\\frac{\\overline{E\'C\'}}{\\overline{E\'A\'}} = -\\mu$, $\\frac{\\overline{F\'A\'}}{\\overline{F\'B\'}} = -\\nu$. Do $D, E, F$ khác $A, B, C$ và hữu hạn nên $\\lambda, \\mu, \\nu \\in \\mathbb{R}\\setminus\\{0, -1\\}$. Từ công thức chia điểm theo tỉ số đơn:</p>' +
          '$$D\'\\left(\\frac{1}{1+\\lambda},\\; \\frac{\\lambda}{1+\\lambda}\\right), \\qquad E\'\\left(0,\\; \\frac{1}{1+\\mu}\\right), \\qquad F\'\\left(\\frac{\\nu}{1+\\nu},\\; 0\\right).$$' +
          '<p><strong>Bước 2 (Phương trình ba đường thẳng):</strong></p>' +
          '<p>- $A\'D\': \\lambda x - y = 0$</p>' +
          '<p>- $B\'E\': x + (1 + \\mu)y - 1 = 0$ (kiểm tra: $B\'(1,0)$ cho $1-1=0$; $E\'$ cho $1-1=0$).</p>' +
          '<p>- $C\'F\': (1 + \\nu)x + \\nu y - \\nu = 0$ (kiểm tra: $C\'(0,1)$ cho $\\nu-\\nu=0$; $F\'$ cho $\\nu-\\nu=0$).</p>' +
          '<p><strong>Bước 3 (Điều kiện đồng quy hoặc đôi một song song):</strong> Xét định thức hệ $3$ phương trình tuyến tính:</p>' +
          '$$\\Delta = \\begin{vmatrix} \\lambda & -1 & 0 \\\\ 1 & 1+\\mu & -1 \\\\ 1+\\nu & \\nu & -\\nu \\end{vmatrix} = \\lambda\\big(-\\nu - \\mu\\nu + \\nu\\big) + 1\\big(-\\nu + 1 + \\nu\\big) = 1 - \\lambda\\mu\\nu.$$' +
          '<p>- <em>Chiều thuận:</em> Nếu $A\'D\', B\'E\', C\'F\'$ đồng quy tại $(x_0, y_0)$ thì hệ thuần nhất có nghiệm khác không $(x_0, y_0, 1)$, nên $\\Delta = 0 \\iff \\lambda\\mu\\nu = 1$. Nếu chúng đôi một song song thì $\\frac{\\lambda}{1} = \\frac{-1}{1+\\mu} \\implies \\lambda = -\\frac{1}{1+\\mu}$ (suy ra $1+\\lambda = \\frac{\\mu}{1+\\mu} \\neq 0$) và $\\frac{\\lambda}{1+\\nu} = \\frac{-1}{\\nu} \\implies \\nu = -\\frac{1}{1+\\lambda} = -\\frac{1+\\mu}{\\mu}$, nên $\\lambda\\mu\\nu = \\left(-\\frac{1}{1+\\mu}\\right)\\cdot\\mu\\cdot\\left(-\\frac{1+\\mu}{\\mu}\\right) = 1$.</p>' +
          '<p>- <em>Chiều đảo:</em> Nếu $\\lambda\\mu\\nu = 1$, thì $\\Delta = 0$. Nếu hai đường thẳng $A\'D\'$ và $B\'E\'$ cắt nhau tại $I(x_0, y_0)$ thì $I$ cũng phải thỏa phương trình thứ ba (vì hàng $1$ và $2$ độc lập tuyến tính nên hàng $3$ là tổ hợp tuyến tính của chúng), tức đồng quy. Nếu $A\'D\' \\parallel B\'E\'$ thì $\\lambda(1+\\mu) = -1 \\implies \\mu = -\\frac{1+\\lambda}{\\lambda}$ (nên $1+\\lambda \\neq 0$ vì $\\mu \\neq 0$), suy ra $\\nu = \\frac{1}{\\lambda\\mu} = -\\frac{1}{1+\\lambda}$, kéo theo phương trình $C\'F\'$ trở thành $\\frac{1}{1+\\lambda}(\\lambda x - y + 1) = 0 \\iff \\lambda x - y + 1 = 0$ (còn $A\'D\': \\lambda x - y = 0$ và $B\'E\': \\lambda x - y - \\lambda = 0$), tức ba đường thẳng đôi một song song và phân biệt (do $\\lambda \\neq 0, -1$).</p>' +
          '<p>Do đó $AD, BE, CF$ đồng quy hoặc đôi một song song $\\iff \\lambda\\mu\\nu = 1 \\iff (-\\lambda)(-\\mu)(-\\nu) = -1$. Khi $D, E, F$ nằm trong các cạnh mở, mọi cặp đường thẳng đều cắt nhau trong miền tam giác nên không thể đôi một song song, tức bắt buộc đồng quy.</p>'
      },
      {
        id: 'sgk-2.7-2',
        format: 'proof',
        level: 'intermediate',
        title: 'Định lí bổ đề hình thang bằng hình tương đương afin',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Cho một hình thang lồi $ABCD$ có hai đáy song song $AB \\parallel CD$ và $AB \\neq CD$. Gọi $I$ là giao điểm của hai đường thẳng chứa cạnh bên $AD, BC$; $O$ là giao điểm của hai đường chéo $AC, BD$; $M, N$ lần lượt là trung điểm của hai đáy $AB, CD$. Bằng phương pháp hình tương đương afin, chứng minh bốn điểm $I, M, N, O$ thẳng hàng.</p>',
        quickCheck: null,
        thinking: 'Nhận ra tính song song, trung điểm, giao điểm và thẳng hàng đều là bất biến afin! Ta có thể duỗi góc $\\widehat{DAB}$ thành góc vuông $90^\\circ$ để triệt tiêu toàn bộ tính toán lượng giác.',
        approach: 'Chọn phép biến đổi afin biến $\\{A; \\overrightarrow{AB}, \\overrightarrow{AD}\\}$ thành mục tiêu chuẩn $\\{A\'(0,0); \\vec{e}_1, \\vec{e}_2\\}$, khi đó $C\'(k, 1)$ với $k > 0, k \\neq 1$.',
        steps: [
          'Kiểm tra tất cả giả thiết và kết luận đều là khái niệm afin.',
          'Chọn phép biến đổi afin đưa $A\\mapsto(0,0)$, $B\\mapsto(1,0)$, $D\\mapsto(0,1)$, và do $\\overrightarrow{DC} = k\\overrightarrow{AB}$ (lồi, không phải hình bình hành) nên $C\\mapsto(k, 1)$ với $k > 0, k \\neq 1$.',
          'Tìm tọa độ trung điểm $M\'(\\frac{1}{2}, 0)$, $N\'(\\frac{k}{2}, 1)$ và giao điểm $I\' = A\'D\' \\cap B\'C\'$, $O\' = A\'C\' \\cap B\'D\'$.',
          'Viết phương trình đường thẳng $M\'N\'$ và thế trực tiếp tọa độ $I\', O\'$ để kiểm chứng thẳng hàng.'
        ],
        pitfalls: [
          'Nhầm đưa hình thang bất kì về hình thang cân (cũng được, nhưng đưa về hình thang vuông $A\'(0,0), B\'(1,0), D\'(0,1), C\'(k,1)$ tính toán đơn giản hơn gấp đôi!).',
          'Quên loại điều kiện $k = 1$ (ứng với $AB = CD$, hình bình hành không có $I$ hữu hạn) và $k = -1$ (hình thang tự cắt có $AC \\parallel BD$).'
        ],
        hints: [
          'Phương trình đường thẳng $M\'N\'$ rất gọn: $x = \\frac{1}{2} + \\frac{k-1}{2}y$.',
          'Đường thẳng $A\'D\'$ là $x = 0$, $A\'C\'$ là $x = ky$, và $B\'D\'$ là $x + y = 1$.'
        ],
        solution: '<p><strong>Bước 1 (Áp dụng phép biến đổi afin):</strong> Tính song song của hai đáy, trung điểm hai đáy, giao điểm các đường thẳng và tính thẳng hàng của $4$ điểm đều là các bất biến afin. Xét phép biến đổi afin $f$ biến mục tiêu afin $\\{A; \\overrightarrow{AB}, \\overrightarrow{AD}\\}$ thành mục tiêu chuẩn trong $\\mathbb{R}^2$:</p>' +
          '$$A\'(0, 0), \\qquad B\'(1, 0), \\qquad D\'(0, 1).$$' +
          '<p>Vì $ABCD$ là hình thang lồi có $AB \\parallel CD$ và $AB \\neq CD$, tồn tại số thực $k > 0$, $k \\neq 1$ sao cho $\\overrightarrow{DC} = k\\overrightarrow{AB}$. Bảo toàn quan hệ vectơ qua $f$, ta được $C\'(k, 1)$.</p>' +
          '<p><strong>Bước 2 (Tìm tọa độ $M\', N\', I\', O\'$):</strong></p>' +
          '<p>- Trung điểm hai đáy: $M\'\\left(\\frac{1}{2}, 0\\right)$ và $N\'\\left(\\frac{k}{2}, 1\\right)$.</p>' +
          '<p>- Đường thẳng $A\'D\': x = 0$; đường thẳng $B\'C\': \\frac{x - 1}{k - 1} = y$. Giao điểm $I\' = A\'D\' \\cap B\'C\'$ (tồn tại vì $k \\neq 1$) ứng với $x = 0 \\implies y = \\frac{1}{1 - k}$, tức $I\'\\left(0, \\frac{1}{1 - k}\\right)$.</p>' +
          '<p>- Đường thẳng $A\'C\': x = ky$; đường thẳng $B\'D\': x + y = 1$. Giao điểm $O\' = A\'C\' \\cap B\'D\'$ (tồn tại vì $k > 0 \\implies k + 1 > 0$) cho $(k+1)y = 1 \\implies O\'\\left(\\frac{k}{k+1},\\; \\frac{1}{k+1}\\right)$.</p>' +
          '<p><strong>Bước 3 (Kiểm chứng thẳng hàng):</strong> Phương trình đường thẳng $M\'N\'$ đi qua $\\left(\\frac{1}{2}, 0\\right)$ và $\\left(\\frac{k}{2}, 1\\right)$ là:</p>' +
          '$$x = \\frac{1}{2} + \\frac{k - 1}{2}y.$$' +
          '<p>Thử tọa độ $I\'$: $\\frac{1}{2} + \\frac{k - 1}{2}\\cdot\\frac{1}{1 - k} = \\frac{1}{2} - \\frac{1}{2} = 0 = x_{I\'}$ $\\implies I\' \\in M\'N\'$.</p>' +
          '<p>Thử tọa độ $O\'$: $\\frac{1}{2} + \\frac{k - 1}{2}\\cdot\\frac{1}{k + 1} = \\frac{(k + 1) + (k - 1)}{2(k + 1)} = \\frac{k}{k + 1} = x_{O\'}$ $\\implies O\' \\in M\'N\'$.</p>' +
          '<p>Vậy $I\', M\', N\', O\'$ thẳng hàng. Tác động bởi phép biến đổi afin ngược $f^{-1}$, ta kết luận bốn điểm $I, M, N, O$ thẳng hàng.</p>'
      },
      {
        id: 'sgk-2.7-3',
        format: 'proof',
        level: 'intermediate',
        title: 'Dây cung, tiếp tuyến và đường kính liên hợp của elip qua phép đưa về đường tròn',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong mặt phẳng Ơclit $\\mathbf{E}^2$, cho elip $(E): \\frac{x_1^2}{a^2} + \\frac{x_2^2}{b^2} = 1$ ($a, b > 0$) có tâm $O$ và một dây cung $AB$ không phải là đường kính. Gọi $M$ là trung điểm $AB$, $T$ là giao điểm hai tiếp tuyến của $(E)$ tại $A$ và $B$. Dùng phương pháp hình tương đương afin đưa $(E)$ về đường tròn để chứng minh:</p><p>a) Ba điểm $O, M, T$ thẳng hàng và đường thẳng $OT$ là đường kính liên hợp với phương dây cung $AB$.</p><p>b) Tia $OM$ cắt $(E)$ tại $P$ thì tiếp tuyến của $(E)$ tại $P$ song song với $AB$, và tỉ số dọc theo tia thỏa mãn $\\frac{OM}{OP} = \\frac{OP}{OT}$ (tức $OP^2 = OM\\cdot OT$).</p>',
        quickCheck: null,
        thinking: 'Phép co giãn afin $f(x_1, x_2) = (x_1/a, x_2/b)$ biến elip thành đường tròn đơn vị, biến bài toán phức tạp về elip thành bài toán tam giác vuông cơ bản lớp 9!',
        approach: 'Đưa $(E) \\mapsto (C): u_1^2 + u_2^2 = 1$; chứng minh đầy đủ trên đường tròn $(C)$ (bao gồm cả tính duy nhất của $T$ khi $AB$ không phải đường kính), rồi kéo ngược bằng $f^{-1}$ dựa trên các bất biến afin (tiếp tuyến, trung điểm, đường kính liên hợp, song song, tỉ số trên CÙNG một đường thẳng).',
        steps: [
          'Định nghĩa phép biến đổi afin $f(x_1, x_2) = (x_1/a, x_2/b)$, kiểm tra $f(E) = (C)$ là đường tròn đơn vị tâm $O\'(0,0)$.',
          'Chứng minh trên $(C)$: $O\'A\' = O\'B\' = 1$, $T\'A\' = T\'B\'$, $O\'A\' \\perp T\'A\'$, suy ra $O\'T\'$ là trung trực của $A\'B\'$ (đi qua $M\'$ và vuông góc với $A\'B\'$).',
          'Trong tam giác vuông $O\'A\'T\'$ đường cao $A\'M\'$, chứng minh $O\'M\'\\cdot O\'T\' = O\'A\'^2 = O\'P\'^2$ và tiếp tuyến tại $P\'$ vuông góc $O\'P\'$ nên song song với $A\'B\'$.',
          'Kéo ngược qua $f^{-1}$ và nhấn mạnh vì sao $\\frac{OM}{OP} = \\frac{OP}{OT}$ được bảo toàn (cả $O, M, P, T$ nằm trên CÙNG một đường thẳng!).'
        ],
        pitfalls: [
          'Nhấn mạnh SAI rằng $OM\\cdot OT = OP^2$ do phép afin bảo toàn độ dài (SAI! Phép afin KHÔNG bảo toàn độ dài; nó chỉ bảo toàn TỈ SỐ độ dài trên cùng một đường thẳng: $\\frac{OM}{OP} = \\frac{OP}{OT}$, từ đó mới suy ra $OP^2 = OM\\cdot OT$!).',
          'Quên giả thiết $AB$ không phải đường kính (nếu $AB$ là đường kính thì hai tiếp tuyến tại $A, B$ song song, không có điểm $T$ hữu hạn).'
        ],
        hints: [
          'Vì $f$ bảo toàn tỉ số đơn, các điểm cùng nằm trên một đường thẳng $O\'M\'P\'T\'$ giữ nguyên tỉ số $\\frac{\\overline{OM}}{\\overline{OP}} = \\frac{\\overline{O\'M\'}}{\\overline{O\'P\'}}$ và $\\frac{\\overline{OP}}{\\overline{OT}} = \\frac{\\overline{O\'P\'}}{\\overline{O\'T\'}}$!',
          'Trên đường tròn, hai đường kính vuông góc tương ứng với một cặp đường kính liên hợp trên elip.'
        ],
        solution: '<p><strong>Bước 1 (Đưa elip về đường tròn):</strong> Xét phép biến đổi afin khả nghịch $f(x_1, x_2) = \\left(\\frac{x_1}{a}, \\frac{x_2}{b}\\right)$. Khi đó $f(O) = O\'(0, 0)$ và $f(E) = (C): u_1^2 + u_2^2 = 1$ (đường tròn đơn vị tâm $O\'$). Đặt $A\' = f(A), B\' = f(B), M\' = f(M), T\' = f(T), P\' = f(P)$.</p>' +
          '<p>Do $f$ là phép biến đổi afin nên $M\'$ là trung điểm $A\'B\'$, $A\'B\'$ không là đường kính của $(C)$, hai tiếp tuyến tại $A, B$ biến thành hai tiếp tuyến của $(C)$ tại $A\', B\'$ cắt nhau tại $T\'$, và $P\'$ là giao điểm của tia $O\'M\'$ với $(C)$ (chú ý $M\' \\neq O\'$ vì $A\'B\'$ không là đường kính).</p>' +
          '<p><strong>Bước 2 (Chứng minh trên đường tròn $(C)$):</strong></p>' +
          '<p>- Ta có $O\'A\' = O\'B\' = 1$ và theo tính chất hai tiếp tuyến cắt nhau, $T\'A\' = T\'B\'$. Do đó $O\'T\'$ là đường trung trực của $A\'B\'$, suy ra $O\'T\'$ đi qua trung điểm $M\'$ (nên $O\', M\', T\'$ thẳng hàng) và $O\'T\' \\perp A\'B\'$.</p>' +
          '<p>- Vì hai đường kính vuông góc của $(C)$ ứng qua $f^{-1}$ với cặp đường kính liên hợp của $(E)$, đường thẳng $O\'T\'$ (vuông góc với phương $A\'B\'$) tương ứng với đường kính $OT$ liên hợp với phương dây cung $AB$.</p>' +
          '<p>- Tia $O\'M\'$ trùng với tia $O\'T\'$ nên giao điểm $P\'$ nằm trên đoạn $M\'T\'$ (vì $O\'M\' < 1 = O\'P\' < O\'T\'$). Tiếp tuyến của $(C)$ tại $P\'$ vuông góc với bán kính $O\'P\' = O\'T\'$, mà $A\'B\' \\perp O\'T\'$, nên tiếp tuyến tại $P\'$ song song với $A\'B\'$.</p>' +
          '<p>- Trong tam giác vuông $O\'A\'T\'$ vuông tại $A\'$ có đường cao $A\'M\'$, theo hệ thức lượng:</p>' +
          '$$O\'M\' \\cdot O\'T\' = O\'A\'^2 = 1 = O\'P\'^2 \\implies \\frac{\\overline{O\'M\'}}{\\overline{O\'P\'}} = \\frac{\\overline{O\'P\'}}{\\overline{O\'T\'}}.$$' +
          '<p><strong>Bước 3 (Kéo ngược qua $f^{-1}$):</strong> Vì $f^{-1}$ bảo toàn tính thẳng hàng, tính tiếp xúc, tính song song, đường kính liên hợp và <strong>tỉ số độ dài đại số trên cùng một đường thẳng</strong>, ta thu được ngay:</p>' +
          '<p>a) $O, M, T$ thẳng hàng và $OT$ liên hợp với phương dây cung $AB$.</p>' +
          '<p>b) Tiếp tuyến của $(E)$ tại $P$ song song với $AB$, và dọc theo tia $OM$ ta có $\\frac{\\overline{OM}}{\\overline{OP}} = \\frac{\\overline{OP}}{\\overline{OT}}$ (cả $M, P, T$ cùng phía so với $O$ nên $\\frac{OM}{OP} = \\frac{OP}{OT} \\iff OP^2 = OM\\cdot OT$).</p>'
      },
      {
        id: 'sgk-2.7-4',
        format: 'proof',
        level: 'advanced',
        title: 'Tứ diện bất kì qua phương pháp tương đương afin: trọng tâm, đường nối trung điểm và bát diện giữa',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Cho một tứ diện bất kì $ABCD$ trong $\\mathbf{E}^3$. Bằng phương pháp hình tương đương afin, chứng minh:</p><p>a) Ba đoạn thẳng nối trung điểm các cặp cạnh đối diện ($M_{AB}M_{CD}$, $M_{AC}M_{BD}$, $M_{AD}M_{BC}$) đồng quy tại trung điểm $G$ của mỗi đoạn.</p><p>b) Bốn đường thẳng nối mỗi đỉnh với trọng tâm mặt đối diện ($AG_A, BG_B, CG_C, DG_D$) đồng quy tại chính điểm $G$ và thỏa mãn $\\frac{\\overline{AG}}{\\overline{GG_A}} = 3$ (tương tự cho các đỉnh còn lại).</p><p>c) Thể tích khối bát diện có $6$ đỉnh là trung điểm $6$ cạnh của tứ diện $ABCD$ đúng bằng $\\frac{1}{2} V_{ABCD}$.</p>',
        quickCheck: null,
        thinking: 'Trong $\\mathbf{A}^3$, MỌI tứ diện đều tương đương afin với đơn hình chuẩn $A\'(0,0,0), B\'(1,0,0), C\'(0,1,0), D\'(0,0,1)$ — ở đó mọi phép tính đều chỉ là cộng các phân số $\\frac{1}{2}, \\frac{1}{3}, \\frac{1}{4}$!',
        approach: 'Áp dụng phép biến đổi afin đưa $ABCD$ về đơn hình chuẩn $A\'B\'C\'D\'$, chứng minh từng mệnh đề a), b), c) bằng tọa độ cực ngắn và viện dẫn bất biến tỉ số thể tích $|\\det P|$.',
        steps: [
          'Chọn phép biến đổi afin $f$ biến mục tiêu $\\{A; \\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}\\}$ thành mục tiêu chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$.',
          'Viết tọa độ $6$ trung điểm cạnh và kiểm chứng trung điểm cả $3$ đoạn nối cạnh đối đều là $G\'(\\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4})$.',
          'Tính trọng tâm $G\'_A, G\'_B, G\'_C, G\'_D$ của $4$ mặt và kiểm chứng $\\overrightarrow{A\'G\'} = 3\\overrightarrow{G\'G\'_A}$ (tương tự $B\', C\', D\'$).',
          'Chứng minh $4$ tứ diện góc bị cắt đi có phần trong đôi một rời nhau, mỗi tứ diện có thể tích $\\frac{1}{8}V\'$, suy ra tỉ số thể tích bát diện bằng $1 - 4\\cdot\\frac{1}{8} = \\frac{1}{2}$ và bất biến qua $f^{-1}$.'
        ],
        pitfalls: [
          'Nhầm tỉ số $\\frac{\\overline{AG}}{\\overline{GG_A}} = 3$ với $\\frac{\\overline{AG}}{\\overline{AG_A}} = \\frac{3}{4}$!',
          'Trong câu c), quên chứng minh $4$ tứ diện ở $4$ đỉnh có phần trong rời nhau (chỉ khi đó mới được cộng trừ thể tích!).'
        ],
        hints: [
          'Tứ diện ở $A\'$ là $x + y + z < \\frac{1}{2}$, ở $B\'$ là $x > \\frac{1}{2}$, ở $C\'$ là $y > \\frac{1}{2}$, ở $D\'$ là $z > \\frac{1}{2}$ bên trong đơn hình $\\{x,y,z\\ge 0, x+y+z\\le 1\\}$.',
          'Hai bất đẳng thức $x > \\frac{1}{2}$ và $y > \\frac{1}{2}$ kéo theo $x + y > 1$, mâu thuẫn với $x + y + z \\le 1$!'
        ],
        solution: '<p><strong>Bước 1 (Đưa về đơn hình chuẩn):</strong> Vì trung điểm, trọng tâm, đồng quy, tỉ số đơn và tỉ số thể tích đều là bất biến afin, ta xét phép biến đổi afin $f$ biến $ABCD$ thành đơn hình chuẩn $A\'(0,0,0)$, $B\'(1,0,0)$, $C\'(0,1,0)$, $D\'(0,0,1)$ (tập hợp $\\{x, y, z \\ge 0,\\; x+y+z \\le 1\\}$, thể tích $V\' = \\frac{1}{6}$).</p>' +
          '<p><strong>Bước 2 (Câu a — Ba đoạn nối trung điểm cạnh đối):</strong> Tọa độ $6$ trung điểm cạnh là:</p>' +
          '$$M\'_{AB}\\!\\left(\\tfrac{1}{2},0,0\\right),\\ M\'_{CD}\\!\\left(0,\\tfrac{1}{2},\\tfrac{1}{2}\\right),\\ M\'_{AC}\\!\\left(0,\\tfrac{1}{2},0\\right),\\ M\'_{BD}\\!\\left(\\tfrac{1}{2},0,\\tfrac{1}{2}\\right),\\ M\'_{AD}\\!\\left(0,0,\\tfrac{1}{2}\\right),\\ M\'_{BC}\\!\\left(\\tfrac{1}{2},\\tfrac{1}{2},0\\right).$$' +
          '<p>Dễ kiểm tra trung điểm của cả ba cặp $(M\'_{AB}, M\'_{CD})$, $(M\'_{AC}, M\'_{BD})$, $(M\'_{AD}, M\'_{BC})$ đều trùng nhau tại điểm $G\'\\left(\\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4}\\right)$. Kéo ngược bởi $f^{-1}$, ta có điều phải chứng minh ở câu a).</p>' +
          '<p><strong>Bước 3 (Câu b — Bốn trọng tuyến của tứ diện):</strong> Tọa độ trọng tâm các mặt đối diện $A\', B\', C\', D\'$ lần lượt là $G\'_A\\left(\\frac{1}{3}, \\frac{1}{3}, \\frac{1}{3}\\right)$, $G\'_B\\left(0, \\frac{1}{3}, \\frac{1}{3}\\right)$, $G\'_C\\left(\\frac{1}{3}, 0, \\frac{1}{3}\\right)$, $G\'_D\\left(\\frac{1}{3}, \\frac{1}{3}, 0\\right)$. Ta tính trực tiếp:</p>' +
          '$$\\overrightarrow{A\'G\'} = \\left(\\tfrac{1}{4}, \\tfrac{1}{4}, \\tfrac{1}{4}\\right) = 3\\left(\\tfrac{1}{12}, \\tfrac{1}{12}, \\tfrac{1}{12}\\right) = 3\\overrightarrow{G\'G\'_A},$$' +
          '$$\\overrightarrow{B\'G\'} = \\left(-\\tfrac{3}{4}, \\tfrac{1}{4}, \\tfrac{1}{4}\\right) = 3\\left(-\\tfrac{1}{4}, \\tfrac{1}{12}, \\tfrac{1}{12}\\right) = 3\\overrightarrow{G\'G\'_B}.$$' +
          '<p>Hoàn toàn tương tự theo tính đối xứng của $x, y, z$, ta có $\\overrightarrow{C\'G\'} = 3\\overrightarrow{G\'G\'_C}$ và $\\overrightarrow{D\'G\'} = 3\\overrightarrow{G\'G\'_D}$. Vậy bốn đường thẳng đồng quy tại $G = f^{-1}(G\')$ với $\\frac{\\overline{AG}}{\\overline{GG_A}} = \\frac{\\overline{BG}}{\\overline{GG_B}} = \\frac{\\overline{CG}}{\\overline{GG_C}} = \\frac{\\overline{DG}}{\\overline{GG_D}} = 3$.</p>' +
          '<p><strong>Bước 4 (Câu c — Thể tích khối bát diện giữa):</strong> Cắt đơn hình chuẩn bởi $4$ mặt phẳng $x + y + z = \\frac{1}{2}$, $x = \\frac{1}{2}$, $y = \\frac{1}{2}$, $z = \\frac{1}{2}$ (mỗi mặt phẳng đi qua $3$ trung điểm kề một đỉnh). Phần còn lại chính là khối bát diện lồi $\\mathcal{O}\'$ có $6$ đỉnh là $6$ trung điểm cạnh, và $4$ phần bị cắt bỏ là $4$ tứ diện góc:</p>' +
          '<p>$T_A: x+y+z < \\frac{1}{2}$, $T_B: x > \\frac{1}{2}$, $T_C: y > \\frac{1}{2}$, $T_D: z > \\frac{1}{2}$ (trong đơn hình). Bốn miền này đôi một rời nhau (vì nếu hai trong các bất đẳng thức $x>\\frac{1}{2}, y>\\frac{1}{2}, z>\\frac{1}{2}$ đồng thời xảy ra thì $x+y+z>1$, và nếu $x>\\frac{1}{2}$ thì $x+y+z>\\frac{1}{2}$). Mỗi tứ diện góc là ảnh vị tự tỉ số $\\frac{1}{2}$ của $A\'B\'C\'D\'$, nên có thể tích $\\left(\\frac{1}{2}\\right)^3 V\' = \\frac{1}{8}V\'$. Do đó:</p>' +
          '$$V(\\mathcal{O}\') = V\' - 4\\cdot\\frac{1}{8}V\' = \\frac{1}{2}V\' \\implies \\frac{V(\\mathcal{O})}{V_{ABCD}} = \\frac{V(\\mathcal{O}\')}{V\'} = \\frac{1}{2}.$$'
      }
    ],

    /* =========================================================
       §2.8 — Phép đồng dạng tỉ số k
       ========================================================= */
    '2.8': [
      {
        id: 'sgk-2.8-1',
        format: 'proof',
        level: 'basic',
        title: 'Phép đồng dạng tỉ số k: góc định hướng, diện tích ($k^2$) và thể tích ($k^3$)',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Cho phép đồng dạng $f$ có tỉ số $k > 0$ và ánh xạ tuyến tính liên kết $\\varphi$ (thỏa mãn $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$).</p><p>a) Chứng minh $\\varphi = k\\psi$ với $\\psi$ là một ánh xạ tuyến tính trực giao, từ đó suy ra $\\det\\varphi = \\pm k^n$ trong $\\mathbf{E}^n$.</p><p>b) Trong $\\mathbf{E}^2$, chứng minh $f$ bảo toàn góc định hướng nếu $f$ là đồng dạng thuận ($\\det\\varphi = +k^2$), đổi dấu góc định hướng nếu $f$ là đồng dạng nghịch ($\\det\\varphi = -k^2$), và nhân diện tích mọi tam giác với $k^2$.</p><p>c) Trong $\\mathbf{E}^3$, chứng minh $f$ nhân thể tích mọi tứ diện với $k^3$.</p>',
        quickCheck: null,
        thinking: 'Tách yếu tố co giãn $k$ khỏi yếu tố trực giao $\\psi = \\frac{1}{k}\\varphi$ giúp chứng minh cùng lúc định thức, hướng góc, diện tích và thể tích bằng một dòng tính toán.',
        approach: 'Đặt $\\psi = \\frac{1}{k}\\varphi$, kiểm tra $\\psi$ bảo toàn tích vô hướng ($\\psi \\in O(n)$), rồi biểu diễn góc định hướng/diện tích/thể tích qua định thức và tích hỗn hợp.',
        steps: [
          'Đặt $\\psi = \\frac{1}{k}\\varphi$ ($k > 0$), kiểm tra $\\psi(\\vec{u})\\cdot\\psi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$ và suy ra $\\det\\varphi = k^n\\det\\psi = \\pm k^n$.',
          'Trong $\\mathbf{E}^2$, chứng minh $\\cos\\widehat{(\\varphi(\\vec{u}), \\varphi(\\vec{v}))} = \\cos\\widehat{(\\vec{u}, \\vec{v})}$ và $\\sin\\widehat{(\\varphi(\\vec{u}), \\varphi(\\vec{v}))} = (\\operatorname{sgn}\\det\\varphi)\\sin\\widehat{(\\vec{u}, \\vec{v})}$.',
          'Tính $S_{f(A)f(B)f(C)} = \\frac{1}{2}|\\det[\\varphi(\\overrightarrow{AB}), \\varphi(\\overrightarrow{AC})]| = |\\det\\varphi|\\,S_{ABC} = k^2 S_{ABC}$.',
          'Trong $\\mathbf{E}^3$, tính $V_{f(A)f(B)f(C)f(D)} = \\frac{1}{6}|\\det[\\varphi(\\overrightarrow{AB}), \\varphi(\\overrightarrow{AC}), \\varphi(\\overrightarrow{AD})]| = |\\det\\varphi|\\,V_{ABCD} = k^3 V_{ABCD}$.'
        ],
        pitfalls: [
          'Nhầm $\\det(k\\psi) = k\\det\\psi$ thay vì $k^n\\det\\psi$!',
          'Khẳng định phép đồng dạng nghịch bảo toàn góc định hướng (SAI: nó bảo toàn góc KHÔNG định hướng nhưng ĐỔI DẤU góc định hướng!).'
        ],
        hints: [
          'Trong $\\mathbf{E}^2$ với cơ sở trực chuẩn thuận, với hai vectơ $\\vec{u}, \\vec{v} \\neq \\vec{0}$, $\\sin(\\widehat{\\vec{u}, \\vec{v}}) = \\frac{\\det[\\vec{u}, \\vec{v}]}{|\\vec{u}||\\vec{v}|}$.',
          'Với mọi ma trận $A$ của $\\varphi$ và hai vectơ cột $U = [\\vec{u}\\ \\vec{v}]$, ta có $[\\varphi(\\vec{u})\\ \\varphi(\\vec{v})] = AU$, nên $\\det(AU) = (\\det A)(\\det U)$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Phân tích $\\varphi = k\\psi$):</strong> Vì $k > 0$, định nghĩa ánh xạ tuyến tính $\\psi = \\frac{1}{k}\\varphi$. Với mọi $\\vec{u}, \\vec{v} \\in \\mathbf{V}_E^n$:</p>' +
          '$$\\psi(\\vec{u})\\cdot\\psi(\\vec{v}) = \\frac{1}{k^2}\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\frac{1}{k^2}\\cdot k^2(\\vec{u}\\cdot\\vec{v}) = \\vec{u}\\cdot\\vec{v}.$$' +
          '<p>Vậy $\\psi$ là ánh xạ tuyến tính trực giao ($\\det\\psi = \\pm 1$). Trong mọi cơ sở trực chuẩn, ma trận của $\\varphi$ là $A = kQ$ với $Q \\in O(n)$, suy ra:</p>' +
          '$$\\det\\varphi = \\det(kQ) = k^n \\det Q = \\pm k^n.$$' +
          '<p><strong>Bước 2 (Câu b — Góc định hướng và diện tích trong $\\mathbf{E}^2$):</strong> Với hai vectơ $\\vec{u}, \\vec{v} \\neq \\vec{0}$, đặt $\\theta = (\\vec{u}, \\vec{v})$ và $\\theta\' = (\\varphi(\\vec{u}), \\varphi(\\vec{v}))$ là các góc định hướng trong cơ sở trực chuẩn thuận:</p>' +
          '$$\\cos\\theta\' = \\frac{\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v})}{|\\varphi(\\vec{u})||\\varphi(\\vec{v})|} = \\frac{k^2(\\vec{u}\\cdot\\vec{v})}{k|\\vec{u}|\\cdot k|\\vec{v}|} = \\cos\\theta,$$' +
          '$$\\sin\\theta\' = \\frac{\\det[\\varphi(\\vec{u}), \\varphi(\\vec{v})]}{|\\varphi(\\vec{u})||\\varphi(\\vec{v})|} = \\frac{(\\det\\varphi)\\det[\\vec{u}, \\vec{v}]}{k^2|\\vec{u}||\\vec{v}|} = \\frac{\\det\\varphi}{k^2}\\sin\\theta.$$' +
          '<p>- Nếu $f$ là đồng dạng thuận ($\\det\\varphi = +k^2$): $\\cos\\theta\' = \\cos\\theta$ và $\\sin\\theta\' = \\sin\\theta \\implies \\theta\' \\equiv \\theta \\pmod{2\\pi}$ (bảo toàn góc định hướng).</p>' +
          '<p>- Nếu $f$ là đồng dạng nghịch ($\\det\\varphi = -k^2$): $\\cos\\theta\' = \\cos\\theta$ và $\\sin\\theta\' = -\\sin\\theta \\implies \\theta\' \\equiv -\\theta \\pmod{2\\pi}$ (đổi dấu góc định hướng).</p>' +
          '<p>Đối với tam giác $ABC$ bất kì, ảnh $A\'B\'C\'$ có diện tích:</p>' +
          '$$S_{A\'B\'C\'} = \\frac{1}{2}|\\det[\\varphi(\\overrightarrow{AB}), \\varphi(\\overrightarrow{AC})]| = \\frac{1}{2}|\\det\\varphi|\\,|\\det[\\overrightarrow{AB}, \\overrightarrow{AC}]| = k^2 S_{ABC}.$$' +
          '<p><strong>Bước 3 (Câu c — Thể tích trong $\\mathbf{E}^3$):</strong> Với tứ diện $ABCD$ bất kì và ảnh $A\'B\'C\'D\'$, ta có $\\det\\varphi = \\pm k^3$, suy ra:</p>' +
          '$$V_{A\'B\'C\'D\'} = \\frac{1}{6}|\\det[\\varphi(\\overrightarrow{AB}), \\varphi(\\overrightarrow{AC}), \\varphi(\\overrightarrow{AD})]| = \\frac{1}{6}|\\det\\varphi|\\,|\\det[\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}]| = k^3 V_{ABCD}.$$'
      },
      {
        id: 'sgk-2.8-2',
        format: 'calc',
        level: 'intermediate',
        title: 'Hợp thành hai phép đồng dạng trong $\\mathbf{E}^2$: vị tự và quay (tính không giao hoán)',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Chứng minh rằng hợp thành $f_2 \\circ f_1$ của hai phép đồng dạng $f_1$ (tỉ số $k_1$) và $f_2$ (tỉ số $k_2$) của $\\mathbf{E}^n$ là một phép đồng dạng tỉ số $k_1 k_2$, và cùng loại (thuận) khi $f_1, f_2$ cùng loại, nghịch khi khác loại.</p><p>b) Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn thuận, cho phép vị tự $f_1 = V_{O_1}^2$ ($O_1(1, 0)$) và phép quay $f_2 = R(O_2, 90^\\circ)$ ($O_2(0, 2)$). Viết phương trình tọa độ của $g = f_2 \\circ f_1$ và $h = f_1 \\circ f_2$, xác định tỉ số, góc quay và tọa độ tâm đồng dạng $I_g, I_h$ của mỗi phép. (Khi kiểm tra nhanh, nhập tọa độ tâm $I_g$ của $g = f_2\\circ f_1$).</p>',
        quickCheck: {
          placeholder: 'VD: (0,1)',
          accept: ['(0,1)', '0,1'],
          displayAnswer: '$I_g(0, 1)$, $I_h(-1, 2)$; cả hai đồng dạng thuận tỉ số $k = 2$, góc quay $90^\\circ$'
        },
        thinking: 'Hợp thành hai phép đồng dạng luôn nhân tỉ số và cộng góc quay (nếu đều thuận), NHƯNG tâm đồng dạng phụ thuộc vào thứ tự thực hiện!',
        approach: 'Câu a) áp dụng định nghĩa khoảng cách $d(f_2(f_1(M)), f_2(f_1(N))) = k_2 d(f_1(M), f_1(N)) = k_1k_2 d(M,N)$ và $\\det(A_2A_1) = \\det A_2\\det A_1$. Câu b) viết rõ phương trình $f_1, f_2$ rồi thế trực tiếp theo đúng thứ tự.',
        steps: [
          'Chứng minh tỉ số và dấu định thức của hợp thành $f_2 \\circ f_1$ (khẳng định tập hợp các phép đồng dạng $\\operatorname{Sim}(\\mathbf{E}^n)$ lập thành một nhóm!).',
          'Viết $f_1(x_1, x_2) = (2x_1 - 1,\\; 2x_2)$ và $f_2(x_1, x_2) = (-x_2 + 2,\\; x_1 + 2)$.',
          'Tính $g(x_1, x_2) = f_2(f_1(x_1, x_2))$ và giải $g(I_g) = I_g$.',
          'Tính $h(x_1, x_2) = f_1(f_2(x_1, x_2))$ và giải $h(I_h) = I_h$, so sánh $I_g \\neq I_h$.'
        ],
        pitfalls: [
          'Ngộ nhận vị tự và quay luôn giao hoán — chúng CHỈ giao hoán khi đồng tâm ($O_1 = O_2$)!',
          'Đổi nhầm thứ tự tác động: $g = f_2 \\circ f_1$ nghĩa là tác động $f_1$ TRƯỚC, rồi lấy kết quả đưa vào $f_2$.'
        ],
        hints: [
          'Phép quay $+90^\\circ$ quanh $O_2(0, 2)$: $\\begin{pmatrix} x\'_1 \\\\ x\'_2 - 2 \\end{pmatrix} = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}\\begin{pmatrix} x_1 \\\\ x_2 - 2 \\end{pmatrix}$.',
          'Hai phép $g, h$ đều có cùng ma trận tuyến tính $A = \\begin{pmatrix} 0 & -2 \\\\ 2 & 0 \\end{pmatrix}$ nhưng khác vectơ tịnh tiến!'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Luật hợp thành):</strong> Với mọi $M, N \\in \\mathbf{E}^n$:</p>' +
          '$$d\\big((f_2\\circ f_1)(M),\\; (f_2\\circ f_1)(N)\\big) = k_2\\,d(f_1(M), f_1(N)) = k_1 k_2\\,d(M, N).$$' +
          '<p>Suy ra $f_2 \\circ f_1$ là phép đồng dạng tỉ số $k_1 k_2$. Hơn nữa, ma trận tuyến tính liên kết là $A_{f_2\\circ f_1} = A_2 A_1$, có $\\det(A_2 A_1) = (\\det A_2)(\\det A_1)$, nên dấu của định thức tuân theo quy tắc nhân dấu (cùng loại $\\to$ thuận, khác loại $\\to$ nghịch).</p>' +
          '<p><strong>Bước 2 (Câu b — Phương trình $f_1, f_2$):</strong></p>' +
          '<p>- Phép vị tự $f_1 = V_{O_1}^2$ ($O_1(1, 0)$): $x\'_1 = 2(x_1 - 1) + 1 = 2x_1 - 1$, $x\'_2 = 2x_2$.</p>' +
          '<p>- Phép quay $f_2 = R(O_2, 90^\\circ)$ ($O_2(0, 2)$): $x\'_1 = -(x_2 - 2) = -x_2 + 2$, $x\'_2 = x_1 + 2$.</p>' +
          '<p><strong>Bước 3 (Tính $g = f_2 \\circ f_1$ và tâm $I_g$):</strong></p>' +
          '$$g(x_1, x_2) = f_2(2x_1 - 1,\\; 2x_2) = (-2x_2 + 2,\\; 2x_1 + 1).$$' +
          '<p>Cả $g$ và $h$ đều có ma trận $A = \\begin{pmatrix} 0 & -2 \\\\ 2 & 0 \\end{pmatrix} = 2\\begin{pmatrix} \\cos 90^\\circ & -\\sin 90^\\circ \\\\ \\sin 90^\\circ & \\cos 90^\\circ \\end{pmatrix}$, tức đồng dạng thuận tỉ số $k = 2$, góc quay $+90^\\circ$. Điểm kép $I_g$:</p>' +
          '$$\\begin{cases} x_1 = -2x_2 + 2 \\\\ x_2 = 2x_1 + 1 \\end{cases} \\implies x_1 = -2(2x_1 + 1) + 2 = -4x_1 \\implies 5x_1 = 0 \\implies I_g(0, 1).$$' +
          '<p><strong>Bước 4 (Tính $h = f_1 \\circ f_2$ và tâm $I_h$):</strong></p>' +
          '$$h(x_1, x_2) = f_1(-x_2 + 2,\\; x_1 + 2) = \\big(2(-x_2 + 2) - 1,\\; 2(x_1 + 2)\\big) = (-2x_2 + 3,\\; 2x_1 + 4).$$' +
          '<p>Điểm kép $I_h$:</p>' +
          '$$\\begin{cases} x_1 = -2x_2 + 3 \\\\ x_2 = 2x_1 + 4 \\end{cases} \\implies x_1 = -4x_1 - 8 + 3 = -4x_1 - 5 \\implies x_1 = -1,\\ x_2 = 2 \\implies I_h(-1, 2).$$' +
          '<p>Kiểm tra: $g(0,1) = (0,1)$, $h(-1,2) = (-1,2)$, và $I_g \\neq I_h$ nên $f_2 \\circ f_1 \\neq f_1 \\circ f_2$.</p>'
      },
      {
        id: 'sgk-2.8-3',
        format: 'calc',
        level: 'intermediate',
        title: 'Phân tích chính tắc phép đồng dạng nghịch trong $\\mathbf{E}^2$: tâm, trục đối xứng và đường thẳng bất biến',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét phép biến đổi: $$f: \\begin{cases} x\'_1 = \\frac{6}{5}x_1 + \\frac{8}{5}x_2 - 2 \\\\ x\'_2 = \\frac{8}{5}x_1 - \\frac{6}{5}x_2 - 1 \\end{cases}$$</p><p>a) Chứng minh $f$ là một phép đồng dạng nghịch và tìm tỉ số đồng dạng $k$ cùng tâm đồng dạng duy nhất $I$.</p><p>b) Chứng minh $f$ viết được dưới dạng $f = V_I^k \\circ \\sigma_\\Delta$ (và giao hoán $\\sigma_\\Delta \\circ V_I^k$), xác định phương trình trục đối xứng $\\Delta$ và phương trình đường thẳng bất biến thứ hai $\\Delta\'$ đi qua $I$ ($\\Delta\' \\perp \\Delta$). (Khi kiểm tra nhanh, nhập tọa độ tâm $I$).</p>',
        quickCheck: {
          placeholder: 'VD: (2,1)',
          accept: ['(2,1)', '2,1'],
          displayAnswer: '$I(2, 1)$, $k = 2$, $\\Delta: x_1 - 2x_2 = 0$, $\\Delta\': 2x_1 + x_2 - 5 = 0$'
        },
        thinking: 'Một phép đồng dạng nghịch tỉ số $k \\neq 1$ trong $\\mathbf{E}^2$ luôn là hợp thành giao hoán của phép vị tự tâm $I$ tỉ số $k$ với phép đối xứng qua trục $\\Delta$ đi qua $I$ (trục ứng với giá trị riêng $+k$ của ma trận $A$)!',
        approach: 'Kiểm tra $A^T A = k^2 I_2$, $\\det A = -k^2 < 0$, giải hệ $(A - I_2)I = -b$, rồi tìm hai không gian riêng ứng với $\\lambda = +k$ (trục $\\Delta$) và $\\lambda = -k$ (đường thẳng $\\Delta\'$).',
        steps: [
          'Tính $A^T A = 4I_2$ ($k = 2$) và $\\det A = -4 < 0$ để khẳng định $f$ là phép đồng dạng nghịch tỉ số $2$.',
          'Giải $f(I) = I$ để tìm tâm đồng dạng duy nhất $I(2, 1)$.',
          'Đặt $Q = \\frac{1}{2}A$; kiểm tra $Q^T Q = I_2$, $Q^T = Q$ và $\\det Q = -1$ nên $Q$ là ma trận đối xứng trục qua phương riêng $\\lambda = +1$ của $Q$ (tức $\\lambda = +2$ của $A$).',
          'Lập phương trình $\\Delta$ (qua $I$, chỉ phương $\\vec{v}_+$) và $\\Delta\'$ (qua $I$, chỉ phương $\\vec{v}_-$); kiểm chứng $V_I^2 \\circ \\sigma_\\Delta = \\sigma_\\Delta \\circ V_I^2 = f$.'
        ],
        pitfalls: [
          'Lẫn giữa trục phản xạ $\\Delta$ (ứng với $\\lambda = +k = +2$, các điểm trên tia giữ nguyên hướng) với đường $\\Delta\'$ (ứng với $\\lambda = -k = -2$, các điểm bị đổi hướng qua $I$!).',
          'Chỉ ghi $\\Delta$ qua gốc $O$ theo vectơ riêng mà quên tịnh tiến $\\Delta$ đi qua tâm $I(2, 1)$ (ngẫu nhiên ở đây $I(2,1)$ có $x_1 - 2x_2 = 0$, nhưng về nguyên tắc luôn phải lập phương trình qua $I$!).'
        ],
        hints: [
          'Vectơ riêng ứng với $\\lambda = +2$ thỏa $(A - 2I_2)\\vec{v} = \\vec{0} \\iff -4v_1 + 8v_2 = 0 \\iff \\vec{v}_+ = (2, 1)$.',
          'Vì $\\Delta$ đi qua tâm vị tự $I$, phép vị tự $V_I^k$ và phép đối xứng $\\sigma_\\Delta$ luôn giao hoán với nhau.'
        ],
        solution: '<p><strong>Bước 1 (Xác nhận đồng dạng nghịch và tìm tâm $I$):</strong> Ma trận $A = \\frac{1}{5}\\begin{pmatrix} 6 & 8 \\\\ 8 & -6 \\end{pmatrix}$ thỏa mãn:</p>' +
          '$$A^T A = \\frac{1}{25}\\begin{pmatrix} 36+64 & 48-48 \\\\ 48-48 & 64+36 \\end{pmatrix} = \\begin{pmatrix} 4 & 0 \\\\ 0 & 4 \\end{pmatrix} = 4I_2, \\qquad \\det A = \\frac{-36 - 64}{25} = -4 < 0.$$' +
          '<p>Vậy $f$ là <strong>phép đồng dạng nghịch</strong> với tỉ số $k = \\sqrt{4} = 2$. Điểm bất động duy nhất $I(x_1, x_2)$ thỏa $f(I) = I$:</p>' +
          '$$\\begin{cases} \\frac{1}{5}x_1 + \\frac{8}{5}x_2 = 2 \\\\ \\frac{8}{5}x_1 - \\frac{11}{5}x_2 = 1 \\end{cases} \\iff \\begin{cases} x_1 + 8x_2 = 10 \\\\ 8x_1 - 11x_2 = 5 \\end{cases} \\iff \\begin{cases} x_1 = 10 - 8x_2 \\\\ 75x_2 = 75 \\end{cases} \\implies I(2, 1).$$' +
          '<p><strong>Bước 2 (Phân tích $f = V_I^2 \\circ \\sigma_\\Delta = \\sigma_\\Delta \\circ V_I^2$):</strong> Viết lại $f(M) - I = A(M - I) = 2Q(M - I)$ với $Q = \\frac{1}{5}\\begin{pmatrix} 3 & 4 \\\\ 4 & -3 \\end{pmatrix}$. Ta có $Q^T = Q$, $Q^2 = I_2$ và $\\det Q = -1$, nên phép biến đổi tuyến tính $Q$ quanh gốc $I$ chính là phép đối xứng trục $\\sigma_\\Delta$ qua đường thẳng $\\Delta$ đi qua $I$ có vectơ chỉ phương ứng với giá trị riêng $+1$ của $Q$ (tức $+2$ của $A$):</p>' +
          '$$(Q - I_2)\\vec{v} = \\vec{0} \\iff -2v_1 + 4v_2 = 0 \\iff v_1 = 2v_2 \\implies \\vec{v}_+ = (2, 1).$$' +
          '<p>Vì $I \\in \\Delta$, hai phép $V_I^2$ và $\\sigma_\\Delta$ giao hoán (cả hai đều tương ứng với $2Q = Q\\cdot(2I_2)$ khi đặt gốc tại $I$), tức $f = V_I^2 \\circ \\sigma_\\Delta = \\sigma_\\Delta \\circ V_I^2$.</p>' +
          '<p><strong>Bước 3 (Phương trình $\\Delta$ và $\\Delta\'$):</strong></p>' +
          '<p>- Trục đối xứng $\\Delta$ đi qua $I(2, 1)$ có VTCP $(2, 1)$: $x_1 - 2x_2 = 0$ (kiểm chứng: với $M(2t, t) \\in \\Delta$, $f(M) = (4t-2,\\; 2t-1) = I + 2(M - I)$).</p>' +
          '<p>- Đường thẳng bất biến thứ hai $\\Delta\'$ ứng với giá trị riêng $-1$ của $Q$ (tức $-2$ của $A$) có VTCP $\\vec{v}_- = (1, -2) \\perp \\vec{v}_+$, đi qua $I(2, 1)$: $2(x_1 - 2) + (x_2 - 1) = 0 \\iff 2x_1 + x_2 - 5 = 0$ (trên $\\Delta\'$, $f(M) - I = -2(M - I)$).</p>'
      },
      {
        id: 'sgk-2.8-4',
        format: 'proof',
        level: 'advanced',
        title: 'Sự tồn tại duy nhất của phép đồng dạng biến đoạn AB thành A\'B\' và tâm đồng dạng xoắn',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong mặt phẳng Ơclit định hướng $\\mathbf{E}^2$, cho bốn điểm $A, B, A\', B\'$ thỏa mãn $A \\neq B$ và $A\' \\neq B\'$.</p><p>a) Chứng minh tồn tại <strong>duy nhất</strong> một phép đồng dạng thuận $f$ sao cho $f(A) = A\'$, $f(B) = B\'$ (và duy nhất một phép đồng dạng nghịch $g$ có cùng tính chất).</p><p>b) Đồng nhất $\\mathbf{E}^2$ với mặt phẳng phức $\\mathbb{C}$ ($M(x, y) \\leftrightarrow z = x + iy$), biểu diễn $f$ dưới dạng $z\' = az + b$ ($a \\in \\mathbb{C}^*, b \\in \\mathbb{C}$) và suy ra công thức tâm đồng dạng xoắn $I$ khi $a \\neq 1$. Áp dụng cho $A(0,0)$, $B(2,0)$, $A\'(1,1)$, $B\'(1,5)$ để tìm tọa độ tâm $I$. (Khi kiểm tra nhanh, nhập tọa độ tâm $I$).</p>',
        quickCheck: {
          placeholder: 'VD: (-1/5,3/5)',
          accept: ['(-1/5,3/5)', '(-0.2,0.6)', '-1/5,3/5'],
          displayAnswer: '$I\\left(-\\frac{1}{5}, \\frac{3}{5}\\right)$, tỉ số $k = 2$, góc quay $+90^\\circ$'
        },
        thinking: 'Trong $\\mathbf{E}^2$, một phép đồng dạng thuận được xác định duy nhất bởi ảnh của MỘT cặp điểm phân biệt (nhờ $z\' = az + b$ có đúng $2$ tham số phức $a, b$)!',
        approach: 'Dùng biểu diễn số phức $z\' = az + b$ (đồng dạng thuận) và $z\' = a\\bar{z} + b$ (đồng dạng nghịch) — hoặc dựng trực tiếp mục tiêu trực chuẩn gắn với đoạn $AB$ và $A\'B\'$!',
        steps: [
          'Chứng minh mọi phép đồng dạng thuận của $\\mathbf{E}^2$ tương ứng $1$–$1$ với $z\' = az + b$ ($a = k e^{i\\theta} \\in \\mathbb{C}^*$, $b \\in \\mathbb{C}$); nghịch ứng với $z\' = a\\bar{z} + b$.',
          'Giải hệ $az_A + b = z_{A\'}$ và $az_B + b = z_{B\'}$ (vì $z_A \\neq z_B$ nên nghiệm $(a, b)$ tồn tại duy nhất và $a \\neq 0$ do $z_{A\'} \\neq z_{B\'}$).',
          'Khi $a \\neq 1$, giải $az_I + b = z_I \\implies z_I = \\frac{b}{1 - a} = \\frac{z_A z_{B\'} - z_B z_{A\'}}{(z_A - z_B) - (z_{A\'} - z_{B\'})}$.',
          'Thay số $z_A = 0, z_B = 2, z_{A\'} = 1+i, z_{B\'} = 1+5i$ để tính $a, b$ và $z_I$.'
        ],
        pitfalls: [
          'Quên xử lí trường hợp $a = 1$ (khi $\\overrightarrow{AB} = \\overrightarrow{A\'B\'}$): lúc đó $f$ là phép tịnh tiến và không có tâm đồng dạng $I$ hữu hạn!',
          'Dùng nhầm công thức $z\' = az + b$ cho phép đồng dạng nghịch (đồng dạng nghịch phải lấy liên hợp $\\bar{z}$: $z\' = a\\bar{z} + b$).'
        ],
        hints: [
          'Đặt $a = r e^{i\\theta} = r(\\cos\\theta + i\\sin\\theta)$: nhân với $a$ quay vectơ một góc $\\theta$ và co giãn tỉ số $r = |a|$.',
          'Từ $a = \\frac{z_{B\'} - z_{A\'}}{z_B - z_A}$, tính $a = \\frac{4i}{2} = 2i$ rồi giải $z_I = \\frac{1+i}{1-2i}$.'
        ],
        solution: '<p><strong>Bước 1 (Biểu diễn phức của phép đồng dạng trong $\\mathbf{E}^2$):</strong> Một phép đồng dạng thuận tỉ số $k > 0$ có phương trình tọa độ:</p>' +
          '$$\\begin{cases} x\' = k(\\cos\\theta\\,x - \\sin\\theta\\,y) + b_1 \\\\ y\' = k(\\sin\\theta\\,x + \\cos\\theta\\,y) + b_2 \\end{cases} \\iff z\' = az + b,$$' +
          '<p>với $a = k(\\cos\\theta + i\\sin\\theta) \\in \\mathbb{C}^*$ và $b = b_1 + ib_2 \\in \\mathbb{C}$ (kiểm chứng ngược: $|z\'_1 - z\'_2| = |a||z_1 - z_2|$ và $\\arg(z\'_1 - z\'_2) \\equiv \\arg(z_1 - z_2) + \\theta$). Tương tự, mọi phép đồng dạng nghịch có dạng duy nhất $z\' = a\\bar{z} + b$ ($a \\in \\mathbb{C}^*, b \\in \\mathbb{C}$).</p>' +
          '<p><strong>Bước 2 (Chứng minh tồn tại và duy nhất):</strong> Điều kiện $f(A) = A\'$ và $f(B) = B\'$ tương đương với hệ tuyến tính trên $\\mathbb{C}$:</p>' +
          '$$\\begin{cases} a z_A + b = z_{A\'} \\\\ a z_B + b = z_{B\'} \\end{cases}$$' +
          '<p>Vì $A \\neq B$ nên $z_B - z_A \\neq 0$; trừ hai phương trình thu được duy nhất:</p>' +
          '$$a = \\frac{z_{B\'} - z_{A\'}}{z_B - z_A} \\neq 0 \\quad (\\text{do } A\' \\neq B\'), \\qquad b = z_{A\'} - a z_A = \\frac{z_B z_{A\'} - z_A z_{B\'}}{z_B - z_A}.$$' +
          '<p>Do đó phép đồng dạng thuận $f$ tồn tại duy nhất (với tỉ số $k = |a| = \\frac{A\'B\'}{AB}$ và góc quay $\\theta = \\arg a$). Hoàn toàn tương tự, hệ $a\\bar{z}_A + b = z_{A\'}$, $a\\bar{z}_B + b = z_{B\'}$ có nghiệm duy nhất $a = \\frac{z_{B\'} - z_{A\'}}{\\bar{z}_B - \\bar{z}_A} \\neq 0$ và $b = z_{A\'} - a\\bar{z}_A$, nên phép đồng dạng nghịch $g$ cũng tồn tại duy nhất.</p>' +
          '<p><strong>Bước 3 (Công thức tâm đồng dạng xoắn $I$ và áp dụng):</strong> Khi $a \\neq 1$, phương trình điểm kép $az_I + b = z_I$ có nghiệm duy nhất:</p>' +
          '$$z_I = \\frac{b}{1 - a} = \\frac{z_B z_{A\'} - z_A z_{B\'}}{(z_B - z_A) - (z_{B\'} - z_{A\'})} = \\frac{z_A z_{B\'} - z_B z_{A\'}}{(z_A - z_B) - (z_{A\'} - z_{B\'})}.$$' +
          '<p>Áp dụng với $z_A = 0$, $z_B = 2$, $z_{A\'} = 1 + i$, $z_{B\'} = 1 + 5i$:</p>' +
          '$$a = \\frac{(1 + 5i) - (1 + i)}{2 - 0} = \\frac{4i}{2} = 2i, \\qquad b = 1 + i.$$' +
          '<p>Vậy $f(z) = 2iz + 1 + i$ (tỉ số $k = 2$, góc quay $+90^\\circ$) và tâm đồng dạng xoắn là:</p>' +
          '$$z_I = \\frac{1 + i}{1 - 2i} = \\frac{(1 + i)(1 + 2i)}{1^2 + 2^2} = \\frac{-1 + 3i}{5} \\implies I\\left(-\\frac{1}{5},\\; \\frac{3}{5}\\right).$$' +
          '<p><em>Kiểm tra:</em> $f(x, y) = (-2y + 1,\\; 2x + 1)$ cho $f(0,0)=(1,1)$, $f(2,0)=(1,5)$, và $f\\left(-\\frac{1}{5}, \\frac{3}{5}\\right) = \\left(-\\frac{1}{5}, \\frac{3}{5}\\right)$.</p>'
      }
    ],

    /* =========================================================
       §2.9 — Rút gọn phương trình bậc hai bằng chéo hóa trực giao
       ========================================================= */
    '2.9': [
      {
        id: 'sgk-2.9-1',
        format: 'calc',
        level: 'basic',
        title: 'Chéo hóa trực giao elip có số hạng chéo xy (góc xoay không phải 45°)',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2\\}$, cho đường bậc hai: $$(E): 8x_1^2 - 12x_1x_2 + 17x_2^2 - 100 = 0.$$</p><p>Bằng cách chéo hóa trực giao ma trận phần bậc hai, hãy đưa $(E)$ về dạng chính tắc Ơclit, nhận dạng $(E)$, tìm độ dài hai bán trục và viết phương trình hai trục đối xứng (phương chính) trong tọa độ ban đầu. (Khi kiểm tra nhanh, nhập độ dài bán trục lớn $a$).</p>',
        quickCheck: {
          placeholder: 'VD: 2sqrt(5)',
          accept: ['2sqrt(5)', 'sqrt(20)', '2*sqrt(5)', '2can(5)', 'can(20)'],
          displayAnswer: 'Elip $\\frac{X_1^2}{20} + \\frac{X_2^2}{5} = 1$, bán trục lớn $2\\sqrt{5}$, bán trục nhỏ $\\sqrt{5}$'
        },
        thinking: 'Số hạng $-12x_1x_2$ đòi hỏi xoay hệ trục trực chuẩn một góc $\\theta$ với $\\tan\\theta = \\frac{1}{2}$ (không phải $45^\\circ$!), thực hiện gọn gàng nhờ tìm vectơ riêng của ma trận đối xứng $A$.',
        approach: 'Lập $A = \\begin{pmatrix} 8 & -6 \\\\ -6 & 17 \\end{pmatrix}$, giải phương trình đặc trưng tìm $\\lambda_1 = 5, \\lambda_2 = 20$, chuẩn hóa thành cơ sở trực chuẩn thuận $\\{\\vec{e}\'_1, \\vec{e}\'_2\\}$.',
        steps: [
          'Lập $A = \\begin{pmatrix} 8 & -6 \\\\ -6 & 17 \\end{pmatrix}$ (chia đôi hệ số $-12$ của $x_1x_2$).',
          'Giải $\\det(A - \\lambda I_2) = \\lambda^2 - 25\\lambda + 100 = 0 \\implies \\lambda_1 = 5, \\lambda_2 = 20$.',
          'Tìm cặp vectơ riêng trực chuẩn thuận $\\vec{e}\'_1 = \\frac{1}{\\sqrt{5}}(2, 1)$ và $\\vec{e}\'_2 = \\frac{1}{\\sqrt{5}}(-1, 2)$.',
          'Viết phương trình chính tắc $\\frac{X_1^2}{20} + \\frac{X_2^2}{5} = 1$, đọc bán trục và viết phương trình hai trục $X_2 = 0$, $X_1 = 0$.'
        ],
        pitfalls: [
          'Quên chia đôi hệ số của $x_1x_2$ khi lập ma trận $A$ (viết $-12$ thay vì $-6$!).',
          'Chọn cơ sở trực chuẩn có $\\det Q = -1$ (cơ sở nghịch, không tương ứng phép xoay mà kèm phản xạ) — kiểm tra $\\det\\begin{pmatrix} 2 & -1 \\\\ 1 & 2 \\end{pmatrix} = +5 > 0$.'
        ],
        hints: [
          'Kiểm tra nhanh trị riêng: tổng $\\lambda_1 + \\lambda_2 = \\operatorname{tr}(A) = 8 + 17 = 25$ và tích $\\lambda_1\\lambda_2 = \\det A = 136 - 36 = 100$.',
          'Bán trục lớn ứng với giá trị riêng NHỎ hơn ($\\frac{100}{5} = 20 > \\frac{100}{20} = 5$)!'
        ],
        solution: '<p><strong>Bước 1 (Giá trị riêng):</strong> Ma trận đối xứng của phần bậc hai là $A = \\begin{pmatrix} 8 & -6 \\\\ -6 & 17 \\end{pmatrix}$. Phương trình đặc trưng:</p>' +
          '$$\\det(A - \\lambda I_2) = (8 - \\lambda)(17 - \\lambda) - 36 = \\lambda^2 - 25\\lambda + 100 = (\\lambda - 5)(\\lambda - 20) = 0.$$' +
          '<p>Do đó $A$ có hai giá trị riêng $\\lambda_1 = 5$ và $\\lambda_2 = 20$ (đều dương).</p>' +
          '<p><strong>Bước 2 (Vectơ riêng trực chuẩn thuận):</strong></p>' +
          '<p>- Với $\\lambda_1 = 5$: $(A - 5I_2)\\vec{v} = \\begin{pmatrix} 3 & -6 \\\\ -6 & 12 \\end{pmatrix}\\vec{v} = \\vec{0} \\iff v_1 = 2v_2$, chọn $\\vec{e}\'_1 = \\frac{1}{\\sqrt{5}}(2, 1)$.</p>' +
          '<p>- Với $\\lambda_2 = 20$: $(A - 20I_2)\\vec{v} = \\begin{pmatrix} -12 & -6 \\\\ -6 & -3 \\end{pmatrix}\\vec{v} = \\vec{0} \\iff v_2 = -2v_1$, chọn $\\vec{e}\'_2 = \\frac{1}{\\sqrt{5}}(-1, 2)$.</p>' +
          '<p>Kiểm tra: $\\vec{e}\'_1\\cdot\\vec{e}\'_2 = 0$ và $\\det[\\vec{e}\'_1, \\vec{e}\'_2] = \\frac{4 - (-1)}{5} = +1$ (cơ sở trực chuẩn thuận).</p>' +
          '<p><strong>Bước 3 (Dạng chính tắc và yếu tố hình học):</strong> Thực hiện phép đổi tọa độ trực chuẩn $\\begin{cases} x_1 = \\frac{2X_1 - X_2}{\\sqrt{5}} \\\\ x_2 = \\frac{X_1 + 2X_2}{\\sqrt{5}} \\end{cases}$, phương trình $(E)$ trở thành:</p>' +
          '$$5X_1^2 + 20X_2^2 - 100 = 0 \\iff \\frac{X_1^2}{20} + \\frac{X_2^2}{5} = 1.$$' +
          '<p>Vậy $(E)$ là một <strong>đường elip</strong> tâm $O(0, 0)$, bán trục lớn $a = \\sqrt{20} = 2\\sqrt{5}$, bán trục nhỏ $b = \\sqrt{5}$.</p>' +
          '<p>Trục lớn ($X_2 = 0$) có phương trình $-x_1 + 2x_2 = 0 \\iff x_1 - 2x_2 = 0$; trục nhỏ ($X_1 = 0$) có phương trình $2x_1 + x_2 = 0$.</p>'
      },
      {
        id: 'sgk-2.9-2',
        format: 'calc',
        level: 'intermediate',
        title: 'Chính tắc hóa hypebol có tâm khác gốc, tìm phương chính và tiệm cận',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, cho đường bậc hai: $$(H): 11x_1^2 + 24x_1x_2 + 4x_2^2 + 26x_1 - 8x_2 - 41 = 0.$$</p><p>Tìm tọa độ tâm đối xứng $I$, chéo hóa trực giao để đưa $(H)$ về dạng chính tắc Ơclit, nhận dạng $(H)$, viết phương trình hai trục đối xứng (siêu phẳng kính chính) và hai đường tiệm cận trong tọa độ ban đầu. (Khi kiểm tra nhanh, nhập tọa độ tâm $I$).</p>',
        quickCheck: {
          placeholder: 'VD: (1,-2)',
          accept: ['(1,-2)', '1,-2'],
          displayAnswer: 'Tâm $I(1, -2)$, hypebol $X_1^2 - \\frac{X_2^2}{4} = 1$, tiệm cận $11x_1+2x_2-7=0$ và $x_1+2x_2+3=0$'
        },
        thinking: 'Với đường bậc hai có tâm ($\\det A \\neq 0$), bước 1 luôn là TỊNH TIẾN về tâm $I$ (để khử hoàn toàn bậc nhất), bước 2 mới XOAY trục trực chuẩn bằng chéo hóa $A$!',
        approach: 'Giải hệ $\\frac{\\partial F}{\\partial x_1} = 0, \\frac{\\partial F}{\\partial x_2} = 0$ tìm $I$, tính giá trị hằng số mới $F(I)$, rồi chéo hóa $A = \\begin{pmatrix} 11 & 12 \\\\ 12 & 4 \\end{pmatrix}$.',
        steps: [
          'Giải hệ đạo hàm riêng bằng $0$ để tìm tâm $I(1, -2)$ và tính $F(I) = -20$.',
          'Đặt $u_1 = x_1 - 1, u_2 = x_2 + 2$ được $11u_1^2 + 24u_1u_2 + 4u_2^2 - 20 = 0$.',
          'Tìm giá trị riêng $\\lambda_1 = 20, \\lambda_2 = -5$ và cơ sở trực chuẩn thuận $\\vec{e}\'_1 = \\frac{1}{5}(4, 3)$, $\\vec{e}\'_2 = \\frac{1}{5}(-3, 4)$.',
          'Viết phương trình chính tắc $X_1^2 - \\frac{X_2^2}{4} = 1$, hai trục ($X_2 = 0, X_1 = 0$) và hai tiệm cận ($X_2 = \\pm 2X_1$) về hệ tọa độ $(x_1, x_2)$.'
        ],
        pitfalls: [
          'Tính sai hằng số sau tịnh tiến: mẹo nhanh nhất và ít nhầm nhất là $c\' = F(x_I, y_I) = \\vec{a}\\cdot\\vec{x}_I + a_0$ (vì $A\\vec{x}_I + \\vec{a} = \\vec{0}$)!',
          'Quên kiểm tra phương trình hai đường tiệm cận có thực sự đi qua tâm $I(1, -2)$ hay không.'
        ],
        hints: [
          'Tính nhanh hằng số mới bằng $c\' = \\frac{1}{2}(26\\cdot x_I - 8\\cdot y_I) - 41 = 13(1) - 4(-2) - 41 = -20$.',
          'Trong tọa độ mới, $X_1 = \\frac{4(x_1-1) + 3(x_2+2)}{5} = \\frac{4x_1 + 3x_2 + 2}{5}$ và $X_2 = \\frac{-3x_1 + 4x_2 + 11}{5}$.'
        ],
        solution: '<p><strong>Bước 1 (Tìm tâm $I$ và tịnh tiến):</strong> Ma trận $A = \\begin{pmatrix} 11 & 12 \\\\ 12 & 4 \\end{pmatrix}$ có $\\det A = 44 - 144 = -100 < 0$ (nên $(H)$ có tâm duy nhất và thuộc loại hypebol). Giải hệ tìm tâm:</p>' +
          '$$\\begin{cases} \\frac{1}{2}F\'_{x_1} = 11x_1 + 12x_2 + 13 = 0 \\\\ \\frac{1}{2}F\'_{x_2} = 12x_1 + 4x_2 - 4 = 0 \\end{cases} \\iff \\begin{cases} 11x_1 + 12x_2 = -13 \\\\ 36x_1 + 12x_2 = 12 \\end{cases}$$' +
          '<p>Trừ phương trình trên khỏi phương trình dưới được $25x_1 = 25 \\implies x_1 = 1$, suy ra $x_2 = -2$. Vậy tâm là $I(1, -2)$. Giá trị hằng số mới là $F(I) = 11 - 48 + 16 + 26 + 16 - 41 = -20$.</p>' +
          '<p>Tịnh tiến $u_1 = x_1 - 1, u_2 = x_2 + 2$, phương trình thành $11u_1^2 + 24u_1u_2 + 4u_2^2 - 20 = 0$.</p>' +
          '<p><strong>Bước 2 (Chéo hóa trực giao $A$):</strong> Phương trình đặc trưng:</p>' +
          '$$\\lambda^2 - 15\\lambda - 100 = 0 \\iff (\\lambda - 20)(\\lambda + 5) = 0 \\implies \\lambda_1 = 20,\\; \\lambda_2 = -5.$$' +
          '<p>- Với $\\lambda_1 = 20$: $(A - 20I_2)\\vec{v} = \\begin{pmatrix} -9 & 12 \\\\ 12 & -16 \\end{pmatrix}\\vec{v} = \\vec{0} \\implies \\vec{e}\'_1 = \\frac{1}{5}(4, 3)$.</p>' +
          '<p>- Với $\\lambda_2 = -5$: $(A + 5I_2)\\vec{v} = \\begin{pmatrix} 16 & 12 \\\\ 12 & 9 \\end{pmatrix}\\vec{v} = \\vec{0} \\implies \\vec{e}\'_2 = \\frac{1}{5}(-3, 4)$.</p>' +
          '<p>Kiểm tra $\\det[\\vec{e}\'_1, \\vec{e}\'_2] = \\frac{16+9}{25} = +1$ (thuận). Quan hệ tọa độ ngược là:</p>' +
          '$$X_1 = \\frac{4(x_1 - 1) + 3(x_2 + 2)}{5} = \\frac{4x_1 + 3x_2 + 2}{5}, \\qquad X_2 = \\frac{-3(x_1 - 1) + 4(x_2 + 2)}{5} = \\frac{-3x_1 + 4x_2 + 11}{5}.$$' +
          '<p><strong>Bước 3 (Dạng chính tắc, trục và tiệm cận):</strong></p>' +
          '$$20X_1^2 - 5X_2^2 - 20 = 0 \\iff X_1^2 - \\frac{X_2^2}{4} = 1 \\quad (\\text{hypebol, } a = 1,\\; b = 2).$$' +
          '<p>- Trục thực ($X_2 = 0$): $3x_1 - 4x_2 - 11 = 0$; trục ảo ($X_1 = 0$): $4x_1 + 3x_2 + 2 = 0$.</p>' +
          '<p>- Hai tiệm cận ($X_2 = \\pm 2X_1$):</p>' +
          '<p>+ $X_2 = 2X_1 \\iff -3x_1 + 4x_2 + 11 = 8x_1 + 6x_2 + 4 \\iff 11x_1 + 2x_2 - 7 = 0$.</p>' +
          '<p>+ $X_2 = -2X_1 \\iff -3x_1 + 4x_2 + 11 = -8x_1 - 6x_2 - 4 \\iff x_1 + 2x_2 + 3 = 0$.</p>' +
          '<p><em>Kiểm tra:</em> cả hai tiệm cận đều đi qua $I(1, -2)$, và $(11x_1 + 2x_2 - 7)(x_1 + 2x_2 + 3) - 20 = 11x_1^2 + 24x_1x_2 + 4x_2^2 + 26x_1 - 8x_2 - 41$ (chính xác tuyệt đối!).</p>'
      },
      {
        id: 'sgk-2.9-3',
        format: 'calc',
        level: 'intermediate',
        title: 'Chéo hóa trực giao mặt elipxoit có 3 giá trị riêng phân biệt trong $\\mathbf{E}^3$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, xét mặt bậc hai: $$(S): 3x_1^2 + 2x_2^2 + 3x_3^2 - 2x_1x_2 - 2x_2x_3 - 6x_1 + 6x_3 - 6 = 0.$$</p><p>Tìm tâm $I$, chéo hóa trực giao ma trận $A$ (tìm đủ $3$ giá trị riêng phân biệt và $3$ phương chính trực chuẩn thuận), đưa $(S)$ về dạng chính tắc Ơclit, gọi tên mặt và viết phương trình $3$ mặt phẳng kính chính. (Khi kiểm tra nhanh, nhập tích ba bán trục $abc$ của elipxoit).</p>',
        quickCheck: {
          placeholder: 'VD: 12',
          accept: ['12'],
          displayAnswer: 'Elipxoit $\\frac{X_1^2}{12} + \\frac{X_2^2}{3} + \\frac{X_3^2}{4} = 1$, ba bán trục $2\\sqrt{3}, \\sqrt{3}, 2$, tích $abc = 12$'
        },
        thinking: 'Ma trận ba đường chéo đối xứng $\\begin{pmatrix} 3 & -1 & 0 \\\\ -1 & 2 & -1 \\\\ 0 & -1 & 3 \\end{pmatrix}$ có $3$ giá trị riêng phân biệt nên $3$ phương chính tự động đôi một trực giao (không cần Gram–Schmidt)!',
        approach: 'Tìm tâm $I$ từ $\\nabla F = 0$, khai triển đa thức đặc trưng bậc $3$ (nhận ra nghiệm nguyên $\\lambda = 3$ từ tính đối xứng $x_1 \\leftrightarrow x_3$!), rồi lập cơ sở trực chuẩn thuận.',
        steps: [
          'Giải hệ $\\nabla F = 0$ để tìm tâm $I(1, 0, -1)$ và tính $F(I) = -12$.',
          'Giải $\\det(A - \\lambda I_3) = (3 - \\lambda)(\\lambda - 1)(\\lambda - 4) = 0$ để tìm $3$ giá trị riêng $1, 3, 4$.',
          'Tìm $3$ vectơ riêng tương ứng và chuẩn hóa thành cơ sở thuận $\\{\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3\\}$.',
          'Viết phương trình chính tắc $\\frac{X_1^2}{12} + \\frac{X_2^2}{3} + \\frac{X_3^2}{4} = 1$ và $3$ mặt phẳng kính chính đi qua $I$ vuông góc với từng $\\vec{e}\'_i$.'
        ],
        pitfalls: [
          'Xếp thứ tự $3$ vectơ riêng tùy ý mà không kiểm tra $\\det[\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3] = +1$ (muốn phép đổi mục tiêu là phép dời hình thuận!).',
          'Quên đổi dấu hệ số $x_1x_2, x_2x_3$ khi chia đôi đưa vào $A$ ($a_{12} = a_{21} = -1$, $a_{23} = a_{32} = -1$, $a_{13} = 0$).'
        ],
        hints: [
          'Khai triển $\\det(A - \\lambda I_3)$ theo hàng $1$: $(3 - \\lambda)\\big[(2-\\lambda)(3-\\lambda) - 1\\big] - (3 - \\lambda) = (3-\\lambda)(\\lambda^2 - 5\\lambda + 4)$!',
          'Mỗi mặt phẳng kính chính đi qua $I(1, 0, -1)$ nhận chính vectơ riêng $\\vec{e}\'_i$ làm vectơ pháp tuyến.'
        ],
        solution: '<p><strong>Bước 1 (Tìm tâm $I$ và tịnh tiến):</strong> Hệ phương trình tìm tâm $\\frac{1}{2}\\nabla F = \\vec{0}$ là:</p>' +
          '$$\\begin{cases} 3x_1 - x_2 - 3 = 0 \\\\ -x_1 + 2x_2 - x_3 = 0 \\\\ -x_2 + 3x_3 + 3 = 0 \\end{cases}$$' +
          '<p>Cộng phương trình (1) và (3) được $3(x_1 + x_3) - 2x_2 = 0$; thay $x_1 + x_3 = 2x_2$ từ (2) được $4x_2 = 0 \\implies x_2 = 0$, suy ra $x_1 = 1, x_3 = -1$. Vậy tâm $I(1, 0, -1)$.</p>' +
          '<p>Giá trị hằng số mới: $F(I) = 3 + 0 + 3 - 6 - 6 - 6 = -12$. Tịnh tiến $\\vec{u} = \\vec{x} - I$ được $3u_1^2 + 2u_2^2 + 3u_3^2 - 2u_1u_2 - 2u_2u_3 - 12 = 0$.</p>' +
          '<p><strong>Bước 2 (Chéo hóa trực giao $A$):</strong> Với $A = \\begin{pmatrix} 3 & -1 & 0 \\\\ -1 & 2 & -1 \\\\ 0 & -1 & 3 \\end{pmatrix}$:</p>' +
          '$$\\det(A - \\lambda I_3) = (3 - \\lambda)\\big[(2 - \\lambda)(3 - \\lambda) - 1\\big] - 1\\cdot(3 - \\lambda) = (3 - \\lambda)(\\lambda^2 - 5\\lambda + 4) = -(\\lambda - 1)(\\lambda - 3)(\\lambda - 4).$$' +
          '<p>Ba giá trị riêng phân biệt là $\\lambda_1 = 1$, $\\lambda_2 = 4$, $\\lambda_3 = 3$ (kiểm tra vết: $1+4+3=8=3+2+3$; định thức: $1\\cdot 4\\cdot 3 = 12$).</p>' +
          '<p>- $\\lambda_1 = 1$: vectơ riêng $(1, 2, 1) \\implies \\vec{e}\'_1 = \\frac{1}{\\sqrt{6}}(1, 2, 1)$.</p>' +
          '<p>- $\\lambda_2 = 4$: vectơ riêng $(1, -1, 1) \\implies \\vec{e}\'_2 = \\frac{1}{\\sqrt{3}}(1, -1, 1)$.</p>' +
          '<p>- $\\lambda_3 = 3$: vectơ riêng $(1, 0, -1) \\implies \\vec{e}\'_3 = \\frac{1}{\\sqrt{2}}(1, 0, -1)$.</p>' +
          '<p>Kiểm tra trực giao từng đôi đều bằng $0$, và $\\det\\begin{pmatrix} 1 & 1 & 1 \\\\ 2 & -1 & 0 \\\\ 1 & 1 & -1 \\end{pmatrix} = 6 > 0$, nên $\\{\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3\\}$ là cơ sở trực chuẩn thuận.</p>' +
          '<p><strong>Bước 3 (Dạng chính tắc và $3$ mặt phẳng kính chính):</strong></p>' +
          '$$X_1^2 + 4X_2^2 + 3X_3^2 - 12 = 0 \\iff \\frac{X_1^2}{12} + \\frac{X_2^2}{3} + \\frac{X_3^2}{4} = 1.$$' +
          '<p>Đây là <strong>mặt elipxoit</strong> tâm $I(1, 0, -1)$ với ba bán trục $a = 2\\sqrt{3}$, $b = \\sqrt{3}$, $c = 2$ (tích $abc = 12$).</p>' +
          '<p>Ba mặt phẳng kính chính đi qua $I(1, 0, -1)$ lần lượt vuông góc với $\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3$:</p>' +
          '<p>- $X_1 = 0: (x_1 - 1) + 2x_2 + (x_3 + 1) = 0 \\iff x_1 + 2x_2 + x_3 = 0$.</p>' +
          '<p>- $X_2 = 0: (x_1 - 1) - x_2 + (x_3 + 1) = 0 \\iff x_1 - x_2 + x_3 = 0$.</p>' +
          '<p>- $X_3 = 0: (x_1 - 1) - (x_3 + 1) = 0 \\iff x_1 - x_3 - 2 = 0$.</p>'
      },
      {
        id: 'sgk-2.9-4',
        format: 'calc',
        level: 'advanced',
        title: 'Rút gọn paraboloid hypebolic (mặt yên ngựa) trong $\\mathbf{E}^3$ bằng chéo hóa trực giao',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, xét mặt bậc hai: $$(S): -x_2^2 + x_3^2 + 4x_1x_2 + 4x_1x_3 - 6x_1 + 2x_2 - 10x_3 + 6 = 0.$$</p><p>Chéo hóa trực giao ma trận phần bậc hai $A$ (xác định các phương chính), đưa $(S)$ về dạng chính tắc Ơclit, nhận dạng $(S)$, tìm tọa độ đỉnh (điểm yên ngựa) $I$ và viết phương trình các mặt phẳng kính chính. (Khi kiểm tra nhanh, nhập tọa độ đỉnh $I$).</p>',
        quickCheck: {
          placeholder: 'VD: (1,1,1)',
          accept: ['(1,1,1)', '1,1,1'],
          displayAnswer: 'Paraboloid hypebolic $X_1^2 - X_2^2 = 2X_3$, đỉnh $I(1, 1, 1)$'
        },
        thinking: 'Khi $\\det A = 0$ (có giá trị riêng $\\lambda_3 = 0$), KHÔNG có tâm duy nhất — phải XOAY trục trực chuẩn trước để khử số hạng chéo, rồi mới nhóm bình phương đủ theo $u_1, u_2$ và tịnh tiến về đỉnh!',
        approach: 'Lập $A = \\begin{pmatrix} 0 & 2 & 2 \\\\ 2 & -1 & 0 \\\\ 2 & 0 & 1 \\end{pmatrix}$, tính $\\det(A - \\lambda I_3) = -\\lambda(\\lambda - 3)(\\lambda + 3)$, chọn cơ sở trực chuẩn thuận và đổi biến để nhóm bình phương đủ.',
        steps: [
          'Giải $\\det(A - \\lambda I_3) = -\\lambda^3 + 9\\lambda = 0 \\implies \\lambda_1 = 3, \\lambda_2 = -3, \\lambda_3 = 0$.',
          'Tìm cơ sở trực chuẩn thuận $\\vec{e}\'_1 = \\frac{1}{3}(2, 1, 2)$, $\\vec{e}\'_2 = \\frac{1}{3}(-2, 2, 1)$, $\\vec{e}\'_3 = \\frac{1}{3}(-1, -2, 2)$.',
          'Thay $\\vec{x} = u_1\\vec{e}\'_1 + u_2\\vec{e}\'_2 + u_3\\vec{e}\'_3$ vào $(S)$ để tính phần bậc nhất $(-6, 2, -10)\\cdot\\vec{x}$.',
          'Nhóm bình phương đủ theo $u_1, u_2$, đưa về $3X_1^2 - 3X_2^2 = 6X_3 \\iff X_1^2 - X_2^2 = 2X_3$, đổi ngược $(u_1, u_2, u_3)$ về tọa độ đỉnh $I$ và viết $2$ mặt phẳng kính chính.'
        ],
        pitfalls: [
          'Cố tìm tâm bằng $\\nabla F = 0$ khi $\\det A = 0$ (hệ vô nghiệm với paraboloid!).',
          'Nhầm rằng paraboloid hypebolic có $3$ mặt phẳng kính chính — phương tiệm cận ứng với $\\lambda_3 = 0$ KHÔNG có mặt phẳng kính chính!'
        ],
        hints: [
          'Tích vô hướng phần tuyến tính $\\vec{l} = (-6, 2, -10)$ với từng vectơ riêng cho ngay hệ số của $u_1, u_2, u_3$: $\\vec{l}\\cdot\\vec{e}\'_1 = -10$, $\\vec{l}\\cdot\\vec{e}\'_2 = 2$, $\\vec{l}\\cdot\\vec{e}\'_3 = -6$.',
          'Kiểm tra lại: $I = u_1^0\\vec{e}\'_1 + u_2^0\\vec{e}\'_2 + u_3^0\\vec{e}\'_3$ phải thỏa $F(I) = 0$!'
        ],
        solution: '<p><strong>Bước 1 (Chéo hóa trực giao ma trận $A$):</strong> Ma trận phần bậc hai là $A = \\begin{pmatrix} 0 & 2 & 2 \\\\ 2 & -1 & 0 \\\\ 2 & 0 & 1 \\end{pmatrix}$. Khai triển phương trình đặc trưng:</p>' +
          '$$\\det(A - \\lambda I_3) = -\\lambda(-1-\\lambda)(1-\\lambda) - 2\\big(2(1-\\lambda)\\big) + 2\\big(-2(-1-\\lambda)\\big)$$' +
          '$$= -\\lambda(\\lambda^2 - 1) - 4(1 - \\lambda) + 4(1 + \\lambda) = -\\lambda^3 + 9\\lambda = -\\lambda(\\lambda - 3)(\\lambda + 3) = 0.$$' +
          '<p>Ba giá trị riêng là $\\lambda_1 = 3$, $\\lambda_2 = -3$, $\\lambda_3 = 0$. Tìm các vectơ riêng trực chuẩn tương ứng:</p>' +
          '<p>- $\\lambda_1 = 3$: $\\vec{e}\'_1 = \\frac{1}{3}(2, 1, 2)$ (kiểm tra: $A(2,1,2) = (6,3,6) = 3(2,1,2)$).</p>' +
          '<p>- $\\lambda_2 = -3$: $\\vec{e}\'_2 = \\frac{1}{3}(-2, 2, 1)$ (kiểm tra: $A(-2,2,1) = (6,-6,-3) = -3(-2,2,1)$).</p>' +
          '<p>- $\\lambda_3 = 0$: $\\vec{e}\'_3 = \\frac{1}{3}(-1, -2, 2)$ (kiểm tra: $A(-1,-2,2) = (0,0,0)$).</p>' +
          '<p>Dễ thấy $\\vec{e}\'_1\\wedge\\vec{e}\'_2 = \\frac{1}{9}(1 - 4,\\; -4 - 2,\\; 4 + 2) = \\frac{1}{3}(-1, -2, 2) = \\vec{e}\'_3$, nên $\\{\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3\\}$ là cơ sở trực chuẩn thuận.</p>' +
          '<p><strong>Bước 2 (Xoay trục và nhóm bình phương đủ):</strong> Đặt $\\vec{x} = u_1\\vec{e}\'_1 + u_2\\vec{e}\'_2 + u_3\\vec{e}\'_3$. Với $\\vec{l} = (-6, 2, -10)$, ta tính:</p>' +
          '<p>$\\vec{l}\\cdot\\vec{e}\'_1 = \\frac{-12 + 2 - 20}{3} = -10$, &nbsp; $\\vec{l}\\cdot\\vec{e}\'_2 = \\frac{12 + 4 - 10}{3} = 2$, &nbsp; $\\vec{l}\\cdot\\vec{e}\'_3 = \\frac{6 - 4 - 20}{3} = -6$.</p>' +
          '<p>Phương trình $(S)$ trở thành:</p>' +
          '$$3u_1^2 - 3u_2^2 - 10u_1 + 2u_2 - 6u_3 + 6 = 0$$' +
          '$$\\iff 3\\left(u_1 - \\frac{5}{3}\\right)^2 - 3\\left(u_2 - \\frac{1}{3}\\right)^2 - 6\\left(u_3 + \\frac{1}{3}\\right) = 0.$$' +
          '<p>(Kiểm tra hằng số: $\\frac{25}{3} - \\frac{1}{3} - 2 = \\frac{24}{3} - 2 = 6$, chính xác!)</p>' +
          '<p><strong>Bước 3 (Dạng chính tắc, đỉnh và mặt phẳng kính chính):</strong> Đặt $X_1 = u_1 - \\frac{5}{3}$, $X_2 = u_2 - \\frac{1}{3}$, $X_3 = u_3 + \\frac{1}{3}$, ta thu được:</p>' +
          '$$3X_1^2 - 3X_2^2 = 6X_3 \\iff X_1^2 - X_2^2 = 2X_3.$$' +
          '<p>Vậy $(S)$ là <strong>paraboloid hypebolic</strong> (mặt yên ngựa). Đỉnh $I$ ứng với $(u_1, u_2, u_3) = \\left(\\frac{5}{3}, \\frac{1}{3}, -\\frac{1}{3}\\right)$:</p>' +
          '$$I = \\frac{5}{3}\\cdot\\frac{1}{3}(2,1,2) + \\frac{1}{3}\\cdot\\frac{1}{3}(-2,2,1) - \\frac{1}{3}\\cdot\\frac{1}{3}(-1,-2,2) = \\frac{1}{9}(10 - 2 + 1,\\; 5 + 2 + 2,\\; 10 + 1 - 2) = (1, 1, 1).$$' +
          '<p>Hai mặt phẳng kính chính (ứng với $\\lambda_1 = 3$ và $\\lambda_2 = -3$) đi qua $I(1, 1, 1)$ là:</p>' +
          '<p>- $X_1 = 0: 2(x_1 - 1) + (x_2 - 1) + 2(x_3 - 1) = 0 \\iff 2x_1 + x_2 + 2x_3 - 5 = 0$.</p>' +
          '<p>- $X_2 = 0: -2(x_1 - 1) + 2(x_2 - 1) + (x_3 - 1) = 0 \\iff 2x_1 - 2x_2 - x_3 + 1 = 0$.</p>'
      }
    ],

    /* =========================================================
       §2.10 — Siêu cầu & Siêu mặt cầu
       ========================================================= */
    '2.10': [
      {
        id: 'sgk-2.10-1',
        format: 'calc',
        level: 'basic',
        title: 'Phương trình mặt cầu qua 4 điểm không đồng phẳng và tiếp diện tại một đỉnh',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho bốn điểm $P_1(3, 0, 4)$, $P_2(-1, -1, 5)$, $P_3(2, -4, 1)$ và $P_4(3, -3, 1)$.</p><p>a) Chứng minh $P_1, P_2, P_3, P_4$ không đồng phẳng và lập phương trình mặt cầu $(S)$ đi qua cả bốn điểm; tìm tâm $I$ và bán kính $R$ của $(S)$.</p><p>b) Chứng minh tiếp diện của mặt cầu $(S)$ tại một điểm $M_0 \\in (S)$ có phương trình $\\overrightarrow{IM_0}\\cdot\\overrightarrow{M_0M} = 0$, và viết phương trình tiếp diện của $(S)$ tại $P_4$. (Khi kiểm tra nhanh, nhập tọa độ tâm $I$).</p>',
        quickCheck: {
          placeholder: 'VD: (1,-2,3)',
          accept: ['(1,-2,3)', '1,-2,3'],
          displayAnswer: '$I(1, -2, 3)$, $R = 3$; $(S): x_1^2+x_2^2+x_3^2-2x_1+4x_2-6x_3+5=0$; tiếp diện tại $P_4$: $2x_1-x_2-2x_3-7=0$'
        },
        thinking: 'Gọi phương trình mặt cầu dưới dạng khai triển tuyến tính theo $(a, b, c, d)$ để tránh giải hệ bậc hai!',
        approach: 'Kiểm tra $\\det(\\overrightarrow{P_1P_2}, \\overrightarrow{P_1P_3}, \\overrightarrow{P_1P_4}) \\neq 0$, thay $4$ điểm vào $x_1^2 + x_2^2 + x_3^2 - 2ax_1 - 2bx_2 - 2cx_3 + d = 0$ để giải hệ $4$ ẩn tuyến tính $(a, b, c, d)$.',
        steps: [
          'Tính $\\overrightarrow{P_1P_2}, \\overrightarrow{P_1P_3}, \\overrightarrow{P_1P_4}$ và kiểm tra định thức bằng $-6 \\neq 0$.',
          'Thay $4$ điểm vào dạng chuẩn hóa $x_1^2+x_2^2+x_3^2-2ax_1-2bx_2-2cx_3+d=0$ và khử $d$ bằng cách trừ phương trình thứ nhất.',
          'Giải hệ $3$ ẩn tìm tâm $I(a, b, c) = (1, -2, 3)$, suy ra $d = 5$ và $R = \\sqrt{a^2+b^2+c^2-d} = 3$.',
          'Chứng minh công thức tiếp diện (chỉ giao $(S)$ tại duy nhất $M_0$) và thay $I(1,-2,3), P_4(3,-3,1)$.'
        ],
        pitfalls: [
          'Nhầm dấu tọa độ tâm khi đặt $+2ax_1 + 2bx_2 + 2cx_3 + d = 0$ (khi đó tâm là $(-a, -b, -c)$, KHÔNG phải $(a, b, c)$!).',
          'Quên kiểm tra điều kiện $a^2 + b^2 + c^2 - d > 0$ (thực ra với $4$ điểm không đồng phẳng thì luôn thỏa mãn tự động!).'
        ],
        hints: [
          'Đặt $x_1^2+x_2^2+x_3^2 - 2ax_1 - 2bx_2 - 2cx_3 + d = 0$ giúp đọc thẳng tâm $I(a, b, c)$ không lo nhầm dấu!',
          'Mọi điểm $M$ trên mặt phẳng $\\overrightarrow{IM_0}\\cdot\\overrightarrow{M_0M} = 0$ thỏa $IM^2 = IM_0^2 + M_0M^2 = R^2 + M_0M^2 \\ge R^2$.'
        ],
        solution: '<p><strong>Bước 1 (Chứng minh không đồng phẳng):</strong> Ta có $\\overrightarrow{P_1P_2} = (-4, -1, 1)$, $\\overrightarrow{P_1P_3} = (-1, -4, -3)$ và $\\overrightarrow{P_1P_4} = (0, -3, -3)$. Tính định thức:</p>' +
          '$$\\det\\begin{pmatrix} -4 & -1 & 1 \\\\ -1 & -4 & -3 \\\\ 0 & -3 & -3 \\end{pmatrix} = -4(12 - 9) + 1(3 - 0) + 1(3 - 0) = -12 + 3 + 3 = -6 \\neq 0.$$' +
          '<p>Do đó bốn điểm $P_1, P_2, P_3, P_4$ không đồng phẳng, tồn tại duy nhất mặt cầu $(S)$ đi qua chúng.</p>' +
          '<p><strong>Bước 2 (Lập phương trình mặt cầu):</strong> Gọi $(S): x_1^2 + x_2^2 + x_3^2 - 2ax_1 - 2bx_2 - 2cx_3 + d = 0$ (tâm $I(a, b, c)$). Thay tọa độ $4$ điểm:</p>' +
          '$$\\begin{cases} 6a + 8c - d = 25 & (1) \\\\ -2a - 2b + 10c - d = 27 & (2) \\\\ 4a - 8b + 2c - d = 21 & (3) \\\\ 6a - 6b + 2c - d = 19 & (4) \\end{cases}$$' +
          '<p>Trừ (3) khỏi (4) được $2a + 2b = -2 \\implies a + b = -1$. Trừ (1) khỏi (2) được $-8a - 2b + 2c = 2$; trừ (1) khỏi (4) được $-6b - 6c = -6 \\implies b + c = 1$.</p>' +
          '<p>Thế $b = -1 - a$ và $c = 1 - b = 2 + a$ vào $-8a - 2b + 2c = 2$: $-8a + 2 + 2a + 4 + 2a = 2 \\implies -4a = -4 \\implies a = 1$. Suy ra $b = -2$, $c = 3$, và từ (1): $d = 6 + 24 - 25 = 5$.</p>' +
          '<p>Vậy phương trình mặt cầu là:</p>' +
          '$$(S): x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 - 6x_3 + 5 = 0 \\iff (x_1 - 1)^2 + (x_2 + 2)^2 + (x_3 - 3)^2 = 9,$$' +
          '<p>có tâm $I(1, -2, 3)$ và bán kính $R = \\sqrt{1 + 4 + 9 - 5} = 3$.</p>' +
          '<p><strong>Bước 3 (Câu b — Tiếp diện tại $P_4$):</strong> Với mặt phẳng $(\\Pi): \\overrightarrow{IM_0}\\cdot\\overrightarrow{M_0M} = 0$, rõ ràng $M_0 \\in (\\Pi) \\cap (S)$. Với mọi điểm $M \\in (\\Pi)$, theo Pythagoras:</p>' +
          '$$IM^2 = |\\overrightarrow{IM_0} + \\overrightarrow{M_0M}|^2 = IM_0^2 + M_0M^2 = R^2 + M_0M^2 \\ge R^2,$$' +
          '<p>dấu bằng xảy ra $\\iff M = M_0$, tức $(\\Pi) \\cap (S) = \\{M_0\\}$ (và $d(I, \\Pi) = R$). Vậy $(\\Pi)$ là tiếp diện duy nhất tại $M_0$.</p>' +
          '<p>Với $M_0 = P_4(3, -3, 1)$, ta có $\\overrightarrow{IP_4} = (2, -1, -2)$, nên tiếp diện tại $P_4$ là:</p>' +
          '$$2(x_1 - 3) - (x_2 + 3) - 2(x_3 - 1) = 0 \\iff 2x_1 - x_2 - 2x_3 - 7 = 0.$$' +
          '<p><em>Kiểm tra:</em> $d(I, \\Pi) = \\frac{|2 + 2 - 6 - 7|}{\\sqrt{4+1+4}} = \\frac{9}{3} = 3 = R$.</p>'
      },
      {
        id: 'sgk-2.10-2',
        format: 'proof',
        level: 'intermediate',
        title: 'Phương tích và định lí cát tuyến đối với siêu cầu trong $\\mathbf{E}^n$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Trong $\\mathbf{E}^n$, cho siêu cầu $(S)$ tâm $I$, bán kính $R > 0$, và một điểm $M$ bất kì. Một đường thẳng $d$ qua $M$ có vectơ chỉ phương đơn vị $\\vec{u}$ ($|\\vec{u}| = 1$) cắt $(S)$ tại hai điểm $A, B$ (có thể trùng nhau). Chứng minh tích độ dài đại số $\\overline{MA}\\cdot\\overline{MB} = IM^2 - R^2 = \\mathcal{P}_{M/(S)}$ hoàn toàn không phụ thuộc vào đường thẳng $d$ (<strong>định lí cát tuyến</strong>). Khi $M$ ở ngoài $(S)$ và $MT$ là tiếp tuyến ($T \\in S$), suy ra $MT^2 = \\overline{MA}\\cdot\\overline{MB}$.</p><p>b) Kiểm chứng bằng số trong $\\mathbf{E}^4$ trực chuẩn với $(S): (x_1-1)^2+(x_2+1)^2+x_3^2+(x_4-2)^2 = 9$, điểm $M(4, 3, 0, 2)$ và đường thẳng qua $M$ có $\\vec{u} = \\left(\\frac{3}{5}, \\frac{4}{5}, 0, 0\\right)$. (Khi kiểm tra nhanh, nhập phương tích $\\mathcal{P}_{M/(S)}$).</p>',
        quickCheck: {
          placeholder: 'VD: 16',
          accept: ['16'],
          displayAnswer: '$\\mathcal{P}_{M/(S)} = 16$ (giao điểm $t_1 = -2, t_2 = -8$, tích $(-2)(-8) = 16$)'
        },
        thinking: 'Viết điểm trên đường thẳng $d$ dưới dạng $X(t) = M + t\\vec{u}$ với $|\\vec{u}| = 1$ để $t$ chính là độ dài đại số $\\overline{MX}$, rồi áp dụng định lí Viète cho phương trình bậc hai theo $t$!',
        approach: 'Thay $X(t) = M + t\\vec{u}$ vào $|\\overrightarrow{IX}|^2 = R^2$ thu được $t^2 + 2(\\overrightarrow{IM}\\cdot\\vec{u})t + (IM^2 - R^2) = 0$; theo Viète, $t_1 t_2 = IM^2 - R^2$.',
        steps: [
          'Giải thích vì sao khi $|\\vec{u}| = 1$ thì $t_1 = \\overline{MA}$ và $t_2 = \\overline{MB}$ (cùng chiều dương $\\vec{u}$).',
          'Khai triển $|\\overrightarrow{IM} + t\\vec{u}|^2 = R^2$ thành phương trình bậc hai theo $t$ với hệ số $t^2$ bằng $1$.',
          'Áp dụng định lí Viète $t_1 t_2 = IM^2 - R^2 = \\mathcal{P}_{M/(S)}$ (kể cả khi nghiệm kép $t_1 = t_2 = \\overline{MT}$, khi đó $MT^2 = \\mathcal{P}_{M/(S)}$!).',
          'Thay số câu b) trong $\\mathbf{E}^4$, tìm đúng hai giao điểm $A, B$ và đối chiếu $\\overline{MA}\\cdot\\overline{MB} = 16$.'
        ],
        pitfalls: [
          'Quên giả thiết vectơ chỉ phương $\\vec{u}$ phải có độ dài bằng $1$ ($|\\vec{u}| = 1$) — nếu $|\\vec{u}| \\neq 1$ thì hệ số của $t^2$ là $|\\vec{u}|^2$ và $t_1t_2 \\neq \\overline{MA}\\cdot\\overline{MB}$!',
          'Ngộ nhận định lí cát tuyến chỉ đúng khi $M$ ở ngoài siêu cầu — nó đúng cả khi $M$ ở TRONG siêu cầu (lúc đó $\\overline{MA}$ và $\\overline{MB}$ trái dấu nên tích âm!) và khi $M \\in (S)$ (tích bằng $0$).'
        ],
        hints: [
          'Khi $M$ nằm ngoài $(S)$ và $d$ tiếp xúc với $(S)$ tại $T$, phương trình bậc hai có nghiệm kép $t_1 = t_2 = \\overline{MT}$, nên $t_1 t_2 = MT^2$.',
          'Trong câu b), đặt $X(t) = \\left(4 + \\frac{3}{5}t,\\; 3 + \\frac{4}{5}t,\\; 0,\\; 2\\right)$ và chú ý $(3 + \\frac{3}{5}t)^2 + (4 + \\frac{4}{5}t)^2 = (5 + t)^2$!'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Chứng minh định lí cát tuyến):</strong> Định hướng đường thẳng $d$ theo vectơ đơn vị $\\vec{u}$ ($|\\vec{u}| = 1$). Mọi điểm $X \\in d$ có dạng $X = M + t\\vec{u}$ với độ dài đại số $\\overline{MX} = t$. Điểm $X$ thuộc $(S)$ khi và chỉ khi:</p>' +
          '$$|\\overrightarrow{IX}|^2 = R^2 \\iff |\\overrightarrow{IM} + t\\vec{u}|^2 = R^2 \\iff |\\vec{u}|^2 t^2 + 2(\\overrightarrow{IM}\\cdot\\vec{u})t + (IM^2 - R^2) = 0.$$' +
          '<p>Vì $|\\vec{u}| = 1$, đây là phương trình bậc hai monic (hệ số cao nhất bằng $1$):</p>' +
          '$$t^2 + 2(\\overrightarrow{IM}\\cdot\\vec{u})t + (IM^2 - R^2) = 0.$$' +
          '<p>Khi $d$ cắt $(S)$ tại hai điểm $A, B$ (tức $\\Delta\' = (\\overrightarrow{IM}\\cdot\\vec{u})^2 - (IM^2 - R^2) \\ge 0$), ứng với hai nghiệm thực $t_1 = \\overline{MA}$ và $t_2 = \\overline{MB}$ (kể cả khi $A \\equiv B$ là nghiệm kép), theo định lí Viète:</p>' +
          '$$\\overline{MA}\\cdot\\overline{MB} = t_1 t_2 = IM^2 - R^2 = \\mathcal{P}_{M/(S)}.$$' +
          '<p>Vế phải hoàn toàn không phụ thuộc vào $\\vec{u}$ (không phụ thuộc đường thẳng $d$). Đặc biệt khi $M$ ở ngoài $(S)$ ($\\mathcal{P}_{M/(S)} > 0$) và $d$ là tiếp tuyến tại $T$ ($A \\equiv B \\equiv T$), ta được $MT^2 = \\overline{MT}^2 = IM^2 - R^2 = \\overline{MA}\\cdot\\overline{MB}$ (trùng với định lí Pythagoras trong tam giác vuông $ITM$).</p>' +
          '<p><strong>Bước 2 (Câu b — Kiểm chứng trong $\\mathbf{E}^4$):</strong> Tâm $I(1, -1, 0, 2)$, bán kính $R = 3$, điểm $M(4, 3, 0, 2)$. Phương tích là:</p>' +
          '$$\\mathcal{P}_{M/(S)} = IM^2 - R^2 = (4 - 1)^2 + (3 + 1)^2 + 0^2 + 0^2 - 9 = 9 + 16 - 9 = 16.$$' +
          '<p>Tham số hóa đường thẳng với $|\\vec{u}| = \\sqrt{\\frac{9}{25} + \\frac{16}{25}} = 1$: $X(t) = \\left(4 + \\frac{3}{5}t,\\; 3 + \\frac{4}{5}t,\\; 0,\\; 2\\right)$. Thay vào $(S)$:</p>' +
          '$$\\left(3 + \\frac{3}{5}t\\right)^2 + \\left(4 + \\frac{4}{5}t\\right)^2 = 9 \\iff (9 + 16)\\left(1 + \\frac{t}{5}\\right)^2 = 9 \\iff (5 + t)^2 = 9 \\iff \\left[\\begin{array}{l} t_1 = -2 \\\\ t_2 = -8 \\end{array}\\right.$$' +
          '<p>Hai giao điểm là $A\\left(\\frac{14}{5}, \\frac{7}{5}, 0, 2\\right)$ và $B\\left(-\\frac{4}{5}, -\\frac{17}{5}, 0, 2\\right)$, và $\\overline{MA}\\cdot\\overline{MB} = (-2)(-8) = 16 = \\mathcal{P}_{M/(S)}$ (chính xác!).</p>'
      },
      {
        id: 'sgk-2.10-3',
        format: 'proof',
        level: 'intermediate',
        title: 'Mặt phẳng đẳng phương và trục đẳng phương của ba mặt cầu trong $\\mathbf{E}^3$',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Trong $\\mathbf{E}^3$, chứng minh quỹ tích các điểm có cùng phương tích đối với hai mặt cầu không đồng tâm $(S_1)(I_1, R_1)$ và $(S_2)(I_2, R_2)$ là một mặt phẳng $(\\Pi_{12})$ vuông góc với đường thẳng nối tâm $I_1I_2$ (<em>mặt phẳng đẳng phương</em>).</p><p>b) Với ba mặt cầu $(S_1), (S_2), (S_3)$ có ba tâm $I_1, I_2, I_3$ không thẳng hàng, chứng minh ba mặt phẳng đẳng phương $(\\Pi_{12}), (\\Pi_{23}), (\\Pi_{31})$ cắt nhau theo một đường thẳng duy nhất $\\Delta$ (<em>trục đẳng phương</em>) vuông góc với mặt phẳng $(I_1I_2I_3)$.</p><p>c) Tìm phương trình tham số của trục đẳng phương $\\Delta$ của ba mặt cầu $(S_1): \\sum x_i^2 - 2x_1 - 4 = 0$, $(S_2): \\sum x_i^2 - 4x_2 - 1 = 0$, $(S_3): \\sum x_i^2 - 2x_1 - 2x_2 - 6x_3 + 2 = 0$. (Khi kiểm tra nhanh, nhập tọa độ điểm trên $\\Delta$ có $x_3 = 1$).</p>',
        quickCheck: {
          placeholder: 'VD: (-3/2,0,1)',
          accept: ['(-3/2,0,1)', '(-1.5,0,1)', '-3/2,0,1'],
          displayAnswer: '$\\Delta: \\left(\\frac{9}{2} - 6t,\\; 3 - 3t,\\; t\\right)$; khi $x_3 = 1$: $\\left(-\\frac{3}{2}, 0, 1\\right)$'
        },
        thinking: 'Trừ hai phương trình mặt cầu chuẩn hóa tự động khử sạch $x_1^2 + x_2^2 + x_3^2$ để sinh ra phương trình tuyến tính của mặt phẳng đẳng phương, có pháp tuyến đúng bằng $2\\overrightarrow{I_1I_2}$!',
        approach: 'Dùng dạng chuẩn hóa $S_k(M) = \\mathcal{P}_{M/(S_k)} = 0$ để trừ hai vế. Trong câu b), vì $\\overrightarrow{I_1I_2}$ và $\\overrightarrow{I_1I_3}$ độc lập tuyến tính nên $(\\Pi_{12})\\cap(\\Pi_{13})$ là một đường thẳng $\\Delta$, và theo tính bắc cầu $\\Delta \\subset (\\Pi_{23})$.',
        steps: [
          'Viết $\\mathcal{P}_{M/(S_1)} - \\mathcal{P}_{M/(S_2)} = 2\\overrightarrow{I_1I_2}\\cdot\\overrightarrow{OM} + (I_1^2 - I_2^2 - R_1^2 + R_2^2) = 0$ để khẳng định $(\\Pi_{12})$ là mặt phẳng vuông góc với $I_1I_2$.',
          'Chứng minh hai mặt phẳng $(\\Pi_{12}), (\\Pi_{13})$ cắt nhau theo một đường thẳng $\\Delta$ (vì hai pháp tuyến không cùng phương), $\\Delta \\subset (\\Pi_{23})$ nhờ tính bắc cầu của dấu $=$, và $\\Delta \\perp (I_1I_2I_3)$.',
          'Giải hệ $S_1 - S_2 = 0$ và $S_1 - S_3 = 0$ để tìm phương trình tham số của $\\Delta$.',
          'Kiểm chứng vectơ chỉ phương của $\\Delta$ song song với $\\overrightarrow{I_1I_2}\\wedge\\overrightarrow{I_1I_3}$ và kiểm tra ba phương tích bằng nhau tại điểm $x_3 = 1$.'
        ],
        pitfalls: [
          'Khi trừ hai phương trình mặt cầu không đồng hệ số, quên chia về dạng chuẩn hóa (hệ số $x_1^2 + x_2^2 + x_3^2$ bằng $1$) trước khi trừ!',
          'Chú ý: ba mặt cầu có tâm thẳng hàng nhưng đôi một không đồng tâm thì ba mặt phẳng đẳng phương song song hoặc trùng nhau, KHÔNG có trục đẳng phương duy nhất.'
        ],
        hints: [
          'Tính bắc cầu: nếu $M \\in (\\Pi_{12}) \\cap (\\Pi_{13})$ thì $\\mathcal{P}_{M/(S_2)} = \\mathcal{P}_{M/(S_1)} = \\mathcal{P}_{M/(S_3)}$, nên $M \\in (\\Pi_{23})$!',
          'Chú ý: khi mở rộng cho $4$ mặt cầu có $4$ tâm không đồng phẳng, ta thu được duy nhất một điểm gọi là <em>tâm đẳng phương</em>.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Mặt phẳng đẳng phương):</strong> Với gốc $O$ bất kì và $M \\in \\mathbf{E}^3$, ta có:</p>' +
          '$$\\mathcal{P}_{M/(S_1)} - \\mathcal{P}_{M/(S_2)} = (|\\overrightarrow{OM} - \\overrightarrow{OI_1}|^2 - R_1^2) - (|\\overrightarrow{OM} - \\overrightarrow{OI_2}|^2 - R_2^2)$$ ' +
          '$$= 2\\overrightarrow{I_1I_2}\\cdot\\overrightarrow{OM} + (OI_1^2 - OI_2^2 - R_1^2 + R_2^2).$$' +
          '<p>Vì $(S_1), (S_2)$ không đồng tâm nên $\\overrightarrow{I_1I_2} \\neq \\vec{0}$. Do đó phương trình $\\mathcal{P}_{M/(S_1)} = \\mathcal{P}_{M/(S_2)}$ là phương trình bậc nhất khác suy biến, xác định một mặt phẳng $(\\Pi_{12})$ có vectơ pháp tuyến $\\overrightarrow{I_1I_2}$, tức $(\\Pi_{12}) \\perp I_1I_2$.</p>' +
          '<p><strong>Bước 2 (Câu b — Trục đẳng phương):</strong> Do $I_1, I_2, I_3$ không thẳng hàng, hai vectơ pháp tuyến $\\overrightarrow{I_1I_2}$ và $\\overrightarrow{I_1I_3}$ của $(\\Pi_{12})$ và $(\\Pi_{13})$ độc lập tuyến tính. Suy ra $(\\Pi_{12})$ và $(\\Pi_{13})$ cắt nhau theo một đường thẳng duy nhất $\\Delta$. Vì $\\Delta$ nằm trong cả $(\\Pi_{12})$ và $(\\Pi_{13})$, vectơ chỉ phương của $\\Delta$ vuông góc với cả $\\overrightarrow{I_1I_2}$ lẫn $\\overrightarrow{I_1I_3}$, nên $\\Delta \\perp (I_1I_2I_3)$.</p>' +
          '<p>Hơn nữa, với mọi $M \\in \\Delta$, ta có $\\mathcal{P}_{M/(S_2)} = \\mathcal{P}_{M/(S_1)} = \\mathcal{P}_{M/(S_3)}$, suy ra $M \\in (\\Pi_{23})$. Vậy cả ba mặt phẳng cùng đi qua đường thẳng duy nhất $\\Delta$ (trục đẳng phương).</p>' +
          '<p><strong>Bước 3 (Câu c — Tìm $\\Delta$ cụ thể):</strong> Ba phương trình đã ở dạng chuẩn hóa (tâm $I_1(1,0,0), I_2(0,2,0), I_3(1,1,3)$ không thẳng hàng). Trừ từng cặp:</p>' +
          '<p>- $(\\Pi_{12}): S_1 - S_2 = 0 \\iff -2x_1 + 4x_2 - 3 = 0$.</p>' +
          '<p>- $(\\Pi_{13}): S_1 - S_3 = 0 \\iff 2x_2 + 6x_3 - 6 = 0 \\iff x_2 + 3x_3 = 3$.</p>' +
          '<p>Đặt $x_3 = t \\in \\mathbb{R}$, suy ra $x_2 = 3 - 3t$ và $x_1 = \\frac{4x_2 - 3}{2} = \\frac{9}{2} - 6t$. Vậy phương trình tham số của $\\Delta$ là:</p>' +
          '$$\\Delta: \\begin{cases} x_1 = \\frac{9}{2} - 6t \\\\ x_2 = 3 - 3t \\\\ x_3 = t \\end{cases} \\quad (t \\in \\mathbb{R}).$$' +
          '<p><em>Kiểm tra:</em> VTCP $\\vec{u}_\\Delta = (-6, -3, 1)$ ngược hướng với $\\overrightarrow{I_1I_2}\\wedge\\overrightarrow{I_1I_3} = (-1,2,0)\\wedge(0,1,3) = (6, 3, -1)$ (đúng!). Tại $t = 1$ ($x_3 = 1$), ta có điểm $Q\\left(-\\frac{3}{2}, 0, 1\\right)$, cả ba phương tích đều bằng $\\frac{9}{4} + 0 + 1 + 3 - 4 = \\frac{9}{4}$ (trùng khớp!).</p>'
      },
      {
        id: 'sgk-2.10-4',
        format: 'proof',
        level: 'advanced',
        title: 'Hai siêu cầu trực giao (R1^2 + R2^2 = I1I2^2) và dựng mặt cầu trực giao với hai mặt cầu cho trước',
        source: 'Giáo trình Nguyễn Mộng Hy · Ch.II',
        statement: '<p>a) Hai siêu cầu $(S_1)(I_1, R_1)$ và $(S_2)(I_2, R_2)$ trong $\\mathbf{E}^n$ cắt nhau được gọi là <strong>trực giao</strong> nếu tại mỗi điểm chung $M \\in (S_1) \\cap (S_2)$, hai tiếp diện của chúng vuông góc với nhau. Chứng minh rằng $(S_1) \\perp (S_2) \\iff R_1^2 + R_2^2 = I_1I_2^2 \\iff \\mathcal{P}_{I_1/(S_2)} = R_1^2$ (và $\\mathcal{P}_{I_2/(S_1)} = R_2^2$).</p><p>b) Chứng minh tập hợp tâm các mặt cầu trực giao với cả $(S_1)$ và $(S_2)$ nằm trên mặt phẳng đẳng phương $(\\Pi_{12})$ (ở phần nằm ngoài cả hai mặt cầu). Áp dụng trong $\\mathbf{E}^3$: tìm tâm $I_3$ và bán kính $R_3$ của mặt cầu $(S_3)$ có tâm nằm trên đường thẳng $d: \\begin{cases} x_1 = 1 + t \\\\ x_2 = 2 + t \\\\ x_3 = 1 + t \\end{cases}$ và trực giao với cả $(S_1): (x_1 - 2)^2 + x_2^2 + x_3^2 = 4$ và $(S_2): 2x_1^2 + 2x_2^2 + 2x_3^2 - 8x_2 - 8x_3 + 8 = 0$. (Khi kiểm tra nhanh, nhập tọa độ tâm $I_3$).</p>',
        quickCheck: {
          placeholder: 'VD: (0,1,0)',
          accept: ['(0,1,0)', '0,1,0'],
          displayAnswer: '$I_3(0, 1, 0)$, $R_3 = 1$; $(S_3): x_1^2 + (x_2 - 1)^2 + x_3^2 = 1$'
        },
        thinking: 'Tiếp diện tại $M$ có vectơ pháp tuyến chính là bán kính $\\overrightarrow{I_k M}$, nên hai tiếp diện vuông góc $\\iff \\overrightarrow{I_1 M} \\perp \\overrightarrow{I_2 M} \\iff \\triangle I_1 M I_2$ vuông tại $M$!',
        approach: 'Áp dụng định lí Pythagoras (chiều thuận và đảo) cho tam giác $I_1 M I_2$, kết hợp điều kiện cắt nhau $|R_1 - R_2| < I_1I_2 < R_1 + R_2$ tự động thỏa khi $I_1I_2^2 = R_1^2 + R_2^2$!',
        steps: [
          'Chứng minh hai tiếp diện tại $M \\in S_1 \\cap S_2$ vuông góc $\\iff \\overrightarrow{I_1 M}\\cdot\\overrightarrow{I_2 M} = 0 \\iff I_1I_2^2 = R_1^2 + R_2^2$ (và kiểm chứng điều kiện tồn tại giao điểm!).',
          'Biến đổi $I_1I_2^2 = R_1^2 + R_2^2 \\iff I_1I_2^2 - R_2^2 = R_1^2 \\iff \\mathcal{P}_{I_1/(S_2)} = R_1^2$.',
          'Nếu $(S)(I, R)$ trực giao cả $(S_1), (S_2)$ thì $\\mathcal{P}_{I/(S_1)} = R^2 = \\mathcal{P}_{I/(S_2)}$, nên $I \\in (\\Pi_{12})$ và $\\mathcal{P}_{I/(S_1)} > 0$.',
          'Chia phương trình $(S_2)$ cho $2$ để chuẩn hóa, lập mặt phẳng đẳng phương $(\\Pi_{12})$, cắt với $d$ tìm $I_3$, rồi tính $R_3 = \\sqrt{\\mathcal{P}_{I_3/(S_1)}}$.'
        ],
        pitfalls: [
          'Quên chia phương trình $(S_2)$ cho $2$ trước khi trừ $(S_1) - (S_2)$ để tìm mặt phẳng đẳng phương $(\\Pi_{12})$ (bẫy kinh điển!).',
          'Trong chứng minh chiều đảo, quên kiểm chứng rằng đẳng thức $I_1I_2^2 = R_1^2 + R_2^2$ (với $R_1, R_2 > 0$) đảm bảo $|R_1 - R_2| < I_1I_2 < R_1 + R_2$, nên $(S_1)$ và $(S_2)$ thực sự cắt nhau!'
        ],
        hints: [
          'Chú ý $(R_1 - R_2)^2 = R_1^2 + R_2^2 - 2R_1R_2 < R_1^2 + R_2^2 < R_1^2 + R_2^2 + 2R_1R_2 = (R_1 + R_2)^2$ với mọi $R_1, R_2 > 0$!',
          'Sau khi tìm được $I_3$ và $R_3$, luôn thử lại trực tiếp cả hai đẳng thức $I_1I_3^2 = R_1^2 + R_3^2$ và $I_2I_3^2 = R_2^2 + R_3^2$.'
        ],
        solution: '<p><strong>Bước 1 (Câu a — Điều kiện trực giao):</strong> Gọi $M$ là một giao điểm của $(S_1)$ và $(S_2)$ (tức $I_1M = R_1$, $I_2M = R_2$). Hai tiếp diện tại $M$ lần lượt nhận $\\overrightarrow{I_1M}$ và $\\overrightarrow{I_2M}$ làm vectơ pháp tuyến, nên vuông góc với nhau khi và chỉ khi:</p>' +
          '$$\\overrightarrow{I_1M}\\cdot\\overrightarrow{I_2M} = 0 \\iff I_1I_2^2 = |\\overrightarrow{I_2M} - \\overrightarrow{I_1M}|^2 = I_1M^2 + I_2M^2 = R_1^2 + R_2^2.$$' +
          '<p>Đảo lại, nếu $R_1^2 + R_2^2 = I_1I_2^2$ (với $R_1, R_2 > 0$) thì $(R_1 - R_2)^2 < I_1I_2^2 < (R_1 + R_2)^2$, tức $|R_1 - R_2| < I_1I_2 < R_1 + R_2$, nên hai siêu cầu thực sự cắt nhau, và tại MỌI điểm chung $M$ đều có $\\overrightarrow{I_1M}\\cdot\\overrightarrow{I_2M} = \\frac{1}{2}(R_1^2 + R_2^2 - I_1I_2^2) = 0$. Chuyển vế ta cũng có:</p>' +
          '$$R_1^2 + R_2^2 = I_1I_2^2 \\iff \\mathcal{P}_{I_1/(S_2)} = I_1I_2^2 - R_2^2 = R_1^2 \\iff \\mathcal{P}_{I_2/(S_1)} = I_1I_2^2 - R_1^2 = R_2^2.$$' +
          '<p><strong>Bước 2 (Câu b — Quỹ tích tâm và áp dụng trong $\\mathbf{E}^3$):</strong> Một mặt cầu $(S)(I, R)$ ($R > 0$) trực giao với cả $(S_1)$ và $(S_2)$ khi và chỉ khi:</p>' +
          '$$\\mathcal{P}_{I/(S_1)} = R^2 \\quad \\text{và} \\quad \\mathcal{P}_{I/(S_2)} = R^2 \\iff I \\in (\\Pi_{12}) \\text{ và } \\mathcal{P}_{I/(S_1)} > 0$$ ' +
          '<p>(tức $I$ nằm trên mặt phẳng đẳng phương ở phần nằm ngoài cả hai mặt cầu, và $R = \\sqrt{\\mathcal{P}_{I/(S_1)}}$ là độ dài đoạn tiếp tuyến từ $I$ đến $(S_1)$ và $(S_2)$).</p>' +
          '<p>Chuẩn hóa phương trình hai mặt cầu đã cho:</p>' +
          '<p>- $(S_1): x_1^2 + x_2^2 + x_3^2 - 4x_1 = 0$ (tâm $I_1(2, 0, 0)$, bán kính $R_1 = 2$).</p>' +
          '<p>- Chia $(S_2)$ cho $2$: $x_1^2 + x_2^2 + x_3^2 - 4x_2 - 4x_3 + 4 = 0$ (tâm $I_2(0, 2, 2)$, bán kính $R_2 = \\sqrt{4 + 4 - 4} = 2$).</p>' +
          '<p>Trừ hai phương trình được mặt phẳng đẳng phương $(\\Pi_{12})$:</p>' +
          '$$-4x_1 + 4x_2 + 4x_3 - 4 = 0 \\iff x_1 - x_2 - x_3 + 1 = 0.$$' +
          '<p>Tìm giao điểm $I_3 = d \\cap (\\Pi_{12})$: thay $(1+t,\\; 2+t,\\; 1+t)$ vào $(\\Pi_{12})$:</p>' +
          '$$(1 + t) - (2 + t) - (1 + t) + 1 = 0 \\iff -t - 1 = 0 \\iff t = -1 \\implies I_3(0, 1, 0).$$' +
          '<p>Tính phương tích: $\\mathcal{P}_{I_3/(S_1)} = 0^2 + 1^2 + 0^2 - 0 = 1 > 0$ (và $\\mathcal{P}_{I_3/(S_2)} = 0 + 1 + 0 - 4 + 4 = 1 > 0$). Do đó tồn tại duy nhất mặt cầu $(S_3)$ thỏa mãn, có tâm $I_3(0, 1, 0)$ và bán kính $R_3 = \\sqrt{1} = 1$, phương trình:</p>' +
          '$$(S_3): x_1^2 + (x_2 - 1)^2 + x_3^2 = 1.$$' +
          '<p><em>Kiểm tra trực giao:</em> $I_1I_3^2 = 4 + 1 + 0 = 5 = 2^2 + 1^2 = R_1^2 + R_3^2$ và $I_2I_3^2 = 0 + 1 + 4 = 5 = 2^2 + 1^2 = R_2^2 + R_3^2$ (chính xác!).</p>'
      }
    ]
  };

  Object.keys(sgk).forEach(function (k) {
    window.AfinApp.LESSON_EXERCISES[k] = (window.AfinApp.LESSON_EXERCISES[k] || []).concat(sgk[k]);
  });
})();
