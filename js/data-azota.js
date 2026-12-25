/* =========================================================
   Đề Minh Họa & Bài Tập Thầy Giao Trên Azota (17 bài gốc)
   Đã trích xuất & số hóa KaTeX chuẩn xác từ 5 ảnh gốc trong
   folder "bài tập thầy giao trên azota" (đồng thời đính kèm ảnh gốc)
   ========================================================= */
window.AfinApp = window.AfinApp || {};

window.AfinApp.AZOTA_SETS = [
  {
    id: 'de-minh-hoa',
    title: 'Đề Minh Họa (5 bài × 2.0đ)',
    shortTitle: 'Đề minh họa',
    desc: 'Đề kiểm tra tổng hợp Chương I & II: hình chiếu trong E⁵, phương tiệm cận A², chính tắc E³, công thức số chiều và phân loại 9 đường bậc hai.',
    images: [{ label: 'Ảnh gốc: Đề minh họa afin.jpg', src: 'assets/azota/de-minh-hoa.jpg' }]
  },
  {
    id: 'bt-anhxa-phang',
    title: 'Bộ BT 1 — Ánh xạ afin & Phẳng A⁴',
    shortTitle: 'Ánh xạ & Phẳng',
    desc: 'Lập phương trình phép biến đổi afin từ ảnh tứ diện, chứng minh bảo toàn tính chéo nhau và xét vị trí tương đối 2-phẳng trong A⁴.',
    images: [{ label: 'Ảnh gốc: Bộ bài tập 1', src: 'assets/azota/bt-anhxa-phang.jpg' }]
  },
  {
    id: 'bt-sieu-mat',
    title: 'Bộ BT 2 — Siêu mặt bậc hai (Câu 1–6)',
    shortTitle: 'Siêu mặt bậc hai',
    desc: 'Phương trình ma trận, giao đường thẳng với siêu mặt bậc hai trong A⁴, tâm & điểm kì dị, phương tiệm cận, chuẩn tắc afin và phân loại.',
    images: [
      { label: 'Ảnh gốc: Câu 1–3', src: 'assets/azota/bt-sieu-mat-1.jpg' },
      { label: 'Ảnh gốc: Câu 4–6', src: 'assets/azota/bt-sieu-mat-2.jpg' }
    ]
  },
  {
    id: 'bt-phep-doi',
    title: 'Bộ BT 3 — Phép dời, Đồng dạng & Biến đổi TT',
    shortTitle: 'Dời hình & Đồng dạng',
    desc: 'Phân tích đối xứng trượt trong E², chứng minh phép đồng dạng bảo toàn góc và xác định phép biến đổi tuyến tính trên V_E³.',
    images: [{ label: 'Ảnh gốc: Bộ bài tập 3', src: 'assets/azota/bt-phep-doi-dong-dang.png' }]
  }
];

window.AfinApp.AZOTA_PROBLEMS = [
  /* ===================== ĐỀ MINH HỌA (5 BÀI) ===================== */
  {
    id: 'az-dmh-1',
    setId: 'de-minh-hoa',
    code: 'Đề MH · Bài 1',
    points: '2.0 điểm',
    chapter: 2,
    lessonId: '2.4',
    format: 'calc',
    level: 'advanced',
    title: 'Hình chiếu vuông góc của điểm $M$ lên $3$-phẳng $\\alpha$ trong $\\mathbf{E}^5$',
    source: 'Azota · Đề minh họa',
    origImages: ['assets/azota/de-minh-hoa.jpg'],
    statement: '<p>Trong không gian Euclid $\\mathbf{E}^5$, tìm tọa độ hình chiếu vuông góc của điểm $M(5; 4; 3; 2; 1)$ trên cái phẳng $\\alpha$ được cho bởi phương trình tổng quát sau:</p>$$\\begin{cases} 5x_1 + 6x_2 - 2x_3 + 7x_4 + 4x_5 - 3 = 0, \\\\ 2x_1 + 3x_2 - x_3 + 4x_4 + 2x_5 - 6 = 0. \\end{cases}$$',
    quickCheck: {
      placeholder: 'VD: (-137/32,23/32,131/32,151/32,-19/16)',
      accept: ['(-137/32,23/32,131/32,151/32,-19/16)', '-137/32,23/32,131/32,151/32,-19/16'],
      displayAnswer: '$H\\left(-\\frac{137}{32}, \\frac{23}{32}, \\frac{131}{32}, \\frac{151}{32}, -\\frac{19}{16}\\right)$'
    },
    thinking: 'Tìm hình chiếu vuông góc $H$ của $M$ lên phẳng $\\alpha$ cho bởi hệ phương trình tổng quát gồm $k=2$ phương trình độc lập trong $\\mathbf{E}^5$.',
    approach: 'Không cần tìm cơ sở của $\\vec{\\alpha}$ (3 vectơ)! Thay vào đó, tận dụng ngay 2 vectơ pháp tuyến $\\vec{n}_1, \\vec{n}_2$ sinh ra bù vuông góc $\\vec{\\alpha}^\\perp$: viết $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$ rồi thế thẳng vào hệ phương trình của $\\alpha$.',
    steps: [
      'Đọc 2 vectơ pháp tuyến $\\vec{n}_1, \\vec{n}_2$ từ hệ số của hệ phương trình và kiểm tra chúng độc lập tuyến tính.',
      'Vì $\\overrightarrow{MH} \\in \\vec{\\alpha}^\\perp = \\langle \\vec{n}_1, \\vec{n}_2 \\rangle$, đặt $H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2$.',
      'Tính 3 tích vô hướng $\\vec{n}_1^2, \\vec{n}_1\\cdot\\vec{n}_2, \\vec{n}_2^2$ và thế tọa độ $H$ vào 2 phương trình của $\\alpha$ để lập hệ $2\\times 2$ theo $(t_1, t_2)$.',
      'Giải tìm $(t_1, t_2)$, tính $H$ và thử lại trực tiếp vào cả 2 phương trình gốc.'
    ],
    pitfalls: [
      'Đừng mất công giải tìm 3 vectơ chỉ phương của $\\alpha$ — cách dùng bù vuông góc chỉ cần giải hệ $2\\times 2$ siêu gọn!',
      'Kiểm tra kỹ dấu khi tính $\\vec{n}_1\\cdot M - 3$ và $\\vec{n}_2\\cdot M - 6$, nhớ rút gọn phân số tối giản.'
    ],
    hints: [
      'Hai vectơ pháp tuyến là $\\vec{n}_1 = (5, 6, -2, 7, 4)$ và $\\vec{n}_2 = (2, 3, -1, 4, 2)$.',
      'Tính được $\\vec{n}_1^2 = 130$, $\\vec{n}_1\\cdot\\vec{n}_2 = 66$, $\\vec{n}_2^2 = 34$, hệ theo $(t_1, t_2)$ có định thức $130\\cdot 34 - 66^2 = 64$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Hai vectơ pháp tuyến của hai siêu phẳng xác định $\\alpha$ là:</p>$$\\vec{n}_1 = (5, 6, -2, 7, 4), \\qquad \\vec{n}_2 = (2, 3, -1, 4, 2).$$<p>Hai vectơ này không tỉ lệ (vì $\\frac{5}{2} \\neq \\frac{6}{3}$), nên độc lập tuyến tính và $\\vec{\\alpha}^\\perp = \\langle \\vec{n}_1, \\vec{n}_2 \\rangle$.</p><p><strong>Bước 2:</strong> Gọi $H$ là hình chiếu vuông góc của $M(5, 4, 3, 2, 1)$ lên $\\alpha$. Khi đó $H \\in \\alpha$ và $\\overrightarrow{MH} \\in \\vec{\\alpha}^\\perp$, nên tồn tại duy nhất $t_1, t_2 \\in \\mathbf{R}$ sao cho:</p>$$H = M + t_1\\vec{n}_1 + t_2\\vec{n}_2 = (5+5t_1+2t_2,\\; 4+6t_1+3t_2,\\; 3-2t_1-t_2,\\; 2+7t_1+4t_2,\\; 1+4t_1+2t_2).$$<p><strong>Bước 3:</strong> Tính các tích vô hướng:</p>$$\\vec{n}_1^2 = 25+36+4+49+16 = 130, \\quad \\vec{n}_1\\cdot\\vec{n}_2 = 10+18+2+28+8 = 66, \\quad \\vec{n}_2^2 = 4+9+1+16+4 = 34.$$<p>$$\\vec{n}_1\\cdot M = 25+24-6+14+4 = 61, \\qquad \\vec{n}_2\\cdot M = 10+12-3+8+2 = 29.$$<p>Điều kiện $H \\in \\alpha$ trở thành hệ:</p>$$\\begin{cases} 130t_1 + 66t_2 = 3 - 61 = -58 \\\\ 66t_1 + 34t_2 = 6 - 29 = -23 \\end{cases} \\iff \\begin{cases} 65t_1 + 33t_2 = -29 \\\\ 33t_1 + 17t_2 = -\\frac{23}{2}. \\end{cases}$$<p>Định thức hệ gốc là $\\Delta = 130\\cdot 34 - 66^2 = 4420 - 4356 = 64$. Theo quy tắc Cramer:</p>$$t_1 = \\frac{(-58)(34) - (-23)(66)}{64} = \\frac{-1972 + 1518}{64} = -\\frac{454}{64} = -\\frac{227}{32},$$<p>$$t_2 = \\frac{(130)(-23) - (66)(-58)}{64} = \\frac{-2990 + 3828}{64} = \\frac{838}{64} = \\frac{419}{32}.$$<p><strong>Bước 4:</strong> Thay $(t_1, t_2)$ vào biểu thức tọa độ của $H$:</p><ul><li>$x_1 = 5 + 5\\left(-\\frac{227}{32}\\right) + 2\\left(\\frac{419}{32}\\right) = \\frac{160 - 1135 + 838}{32} = -\\frac{137}{32}$.</li><li>$x_2 = 4 + 6\\left(-\\frac{227}{32}\\right) + 3\\left(\\frac{419}{32}\\right) = \\frac{128 - 1362 + 1257}{32} = \\frac{23}{32}$.</li><li>$x_3 = 3 - 2\\left(-\\frac{227}{32}\\right) - \\frac{419}{32} = \\frac{96 + 454 - 419}{32} = \\frac{131}{32}$.</li><li>$x_4 = 2 + 7\\left(-\\frac{227}{32}\\right) + 4\\left(\\frac{419}{32}\\right) = \\frac{64 - 1589 + 1676}{32} = \\frac{151}{32}$.</li><li>$x_5 = 1 + 4\\left(-\\frac{227}{32}\\right) + 2\\left(\\frac{419}{32}\\right) = \\frac{32 - 908 + 838}{32} = -\\frac{38}{32} = -\\frac{19}{16}$.</li></ul><p><strong>Kiểm tra:</strong> $5(-\\frac{137}{32}) + 6(\\frac{23}{32}) - 2(\\frac{131}{32}) + 7(\\frac{151}{32}) + 4(-\\frac{38}{32}) = \\frac{96}{32} = 3$ ✓; phương trình thứ hai cho $\\frac{192}{32} = 6$ ✓.</p>'
  },
  {
    id: 'az-dmh-2',
    setId: 'de-minh-hoa',
    code: 'Đề MH · Bài 2',
    points: '2.0 điểm',
    chapter: 1,
    lessonId: '1.8',
    format: 'calc',
    level: 'basic',
    title: 'Tìm phương tiệm cận của đường bậc hai $(S)$ trong $\\mathbf{A}^2$',
    source: 'Azota · Đề minh họa',
    origImages: ['assets/azota/de-minh-hoa.jpg'],
    statement: '<p>Trong $\\mathbf{A}^2$, hãy tìm phương tiệm cận của đường bậc hai $(S)$ có phương trình đối với một mục tiêu afin cho trước là:</p>$$3x^2 - 2xy - y^2 + 2x - 4y + 1 = 0.$$',
    quickCheck: null,
    thinking: 'Xác định các phương tiệm cận (vectơ $\\vec{c} \\neq \\vec{0}$ thỏa mãn dạng toàn phương thuần nhất bậc hai $\\varphi(\\vec{c}) = 0$) của một đường bậc hai trong $\\mathbf{A}^2$.',
    approach: 'Chỉ giữ lại phần bậc hai $\\varphi(c_1, c_2) = 3c_1^2 - 2c_1c_2 - c_2^2 = 0$, phân tích thành nhân tử để đọc thẳng hai họ vectơ chỉ phương tiệm cận.',
    steps: [
      'Tách dạng toàn phương ứng với phần bậc hai: $\\varphi(c_1, c_2) = 3c_1^2 - 2c_1c_2 - c_2^2$.',
      'Giải phương trình thuần nhất $\\varphi(c_1, c_2) = 0$ với điều kiện $(c_1, c_2) \\neq (0, 0)$.',
      'Kết luận rõ cả hai phương (không gian vectơ 1 chiều sinh bởi mỗi vectơ chỉ phương).'
    ],
    pitfalls: [
      'Không đưa phần bậc nhất $+2x - 4y$ và hằng số $+1$ vào phương trình tìm phương tiệm cận!',
      'Nhớ nêu điều kiện $\\vec{c} \\neq \\vec{0}$ và viết đầy đủ dạng vectơ $t(1, 1), t(1, -3)$ ($t \\neq 0$).'
    ],
    hints: [
      'Phân tích nhân tử: $3c_1^2 - 2c_1c_2 - c_2^2 = (3c_1 + c_2)(c_1 - c_2)$.',
      'Mỗi nhân tử cho một phương tiệm cận riêng biệt.'
    ],
    solution: '<p>Vectơ $\\vec{c} = (c_1, c_2) \\neq \\vec{0}$ xác định một phương tiệm cận của $(S)$ khi và chỉ khi nó là vectơ đẳng hướng của dạng toàn phương phần bậc hai $\\varphi$:</p>$$\\varphi(c_1, c_2) = 3c_1^2 - 2c_1c_2 - c_2^2 = 0.$$<p>Phân tích thành nhân tử:</p>$$(c_1 - c_2)(3c_1 + c_2) = 0 \\iff c_2 = c_1 \\quad \\text{hoặc} \\quad c_2 = -3c_1.$$<p><strong>Kết luận:</strong> Đường bậc hai $(S)$ có đúng <strong>hai phương tiệm cận</strong> phân biệt:</p><ul><li>Phương $1$: xác định bởi vectơ chỉ phương $\\vec{c}_1 = (1, 1)$ (tập $t(1, 1), t \\neq 0$);</li><li>Phương $2$: xác định bởi vectơ chỉ phương $\\vec{c}_2 = (1, -3)$ (tập $t(1, -3), t \\neq 0$).</li></ul><p>(Ghi chú: vì $ac - b^2 = 3(-1) - (-1)^2 = -4 < 0$ nên $(S)$ thuộc loại hypebol hoặc cặp đường cắt nhau.)</p>'
  },
  {
    id: 'az-dmh-3',
    setId: 'de-minh-hoa',
    code: 'Đề MH · Bài 3',
    points: '2.0 điểm',
    chapter: 2,
    lessonId: '2.9',
    format: 'calc',
    level: 'advanced',
    title: 'Đưa siêu mặt bậc hai $(S)$ trong $\\mathbf{E}^3$ về dạng chính tắc Ơclit',
    source: 'Azota · Đề minh họa',
    origImages: ['assets/azota/de-minh-hoa.jpg'],
    statement: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, cho siêu mặt bậc hai $(S)$ có phương trình:</p>$$x_1^2 + x_2^2 + 4x_3^2 + 2x_1x_2 + 4x_1x_3 + 4x_2x_3 - 6x_3 + 1 = 0.$$<p>Hãy tìm mục tiêu trực chuẩn sao cho $(S)$ có dạng chính tắc và viết phương trình chính tắc đó.</p>',
    quickCheck: null,
    thinking: 'Đưa phương trình mặt bậc hai trong $\\mathbf{E}^3$ về dạng chính tắc Ơclit bằng chéo hóa trực giao ma trận đối xứng $A$ rồi tịnh tiến gốc.',
    approach: 'Nhận xét nhanh phần bậc hai chính là bình phương đúng $(x_1 + x_2 + 2x_3)^2$! Do đó $A = \\vec{v}\\vec{v}^T$ có hạng $1$, ba trị riêng là $\\lambda_1 = 6, \\lambda_2 = \\lambda_3 = 0$ — chọn ngay một cơ sở trực chuẩn bắt đầu từ $\\vec{u}_1 = \\frac{1}{\\sqrt{6}}(1, 1, 2)$.',
    steps: [
      'Lập ma trận đối xứng $A$ của phần bậc hai và tìm đa thức đặc trưng $\\det(A - \\lambda I) = 0$.',
      'Tìm cơ sở trực chuẩn $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ gồm các vectơ riêng của $A$ (nhớ chuẩn hóa và trực giao hóa không gian riêng ứng với $\\lambda = 0$).',
      'Viết công thức xoay trực giao $[x] = Q[y]$, thế vào $(S)$ để khử các số hạng chéo.',
      'Hoàn thành bình phương theo $y_1$, gom các số hạng tuyến tính còn lại (nếu có) thành biến $y_3\'$, và xác định gốc mục tiêu mới $O\'$.'
    ],
    pitfalls: [
      'Không được quên chuẩn hóa các vectơ riêng — trong $\\mathbf{E}^3$, phép biến đổi bắt buộc phải là trực giao ($Q^T Q = I$).',
      'Đảm bảo $\\vec{u}_2 \\perp \\vec{u}_3$ trong không gian riêng 2 chiều $\\ker(A)$ ứng với $\\lambda = 0$.'
    ],
    hints: [
      '$x_1^2 + x_2^2 + 4x_3^2 + 2x_1x_2 + 4x_1x_3 + 4x_2x_3 = (x_1 + x_2 + 2x_3)^2$.',
      'Chọn $\\vec{u}_1 = \\frac{1}{\\sqrt{6}}(1,1,2)$, $\\vec{u}_2 = \\frac{1}{\\sqrt{2}}(1,-1,0)$, $\\vec{u}_3 = \\frac{1}{\\sqrt{3}}(1,1,-1)$ (thỏa $\\det Q = +1$).'
    ],
    solution: '<p><strong>Bước 1: Ma trận &amp; Trị riêng.</strong> Ma trận phần bậc hai là:</p>$$A = \\begin{pmatrix} 1 & 1 & 2 \\\\ 1 & 1 & 2 \\\\ 2 & 2 & 4 \\end{pmatrix}.$$<p>Vì cả 3 hàng đều tỉ lệ với $(1, 1, 2)$ nên $\\operatorname{rank}(A) = 1$, suy ra $\\lambda_2 = \\lambda_3 = 0$ và $\\lambda_1 = \\operatorname{tr}(A) = 1 + 1 + 4 = 6$.</p><p><strong>Bước 2: Cơ sở trực chuẩn vectơ riêng.</strong></p><ul><li>Ứng với $\\lambda_1 = 6$: $A\\vec{u} = 6\\vec{u} \\implies \\vec{u}_1 = \\frac{1}{\\sqrt{6}}(1, 1, 2)$.</li><li>Ứng với $\\lambda = 0$: phương trình $x_1 + x_2 + 2x_3 = 0$. Chọn hai vectơ trực giao trong mặt phẳng này rồi chuẩn hóa:</li></ul>$$\\vec{u}_2 = \\frac{1}{\\sqrt{2}}(1, -1, 0), \\qquad \\vec{u}_3 = \\frac{1}{\\sqrt{3}}(1, 1, -1).$$<p>Kiểm tra: $\\vec{u}_i \\cdot \\vec{u}_j = \\delta_{ij}$ với mọi $i, j$. Đặt ma trận trực giao $Q = [\\vec{u}_1\\; \\vec{u}_2\\; \\vec{u}_3]$:</p>$$\\begin{cases} x_1 = \\frac{1}{\\sqrt{6}}y_1 + \\frac{1}{\\sqrt{2}}y_2 + \\frac{1}{\\sqrt{3}}y_3 \\\\ x_2 = \\frac{1}{\\sqrt{6}}y_1 - \\frac{1}{\\sqrt{2}}y_2 + \\frac{1}{\\sqrt{3}}y_3 \\\\ x_3 = \\frac{2}{\\sqrt{6}}y_1 - \\frac{1}{\\sqrt{3}}y_3. \\end{cases}$$<p><strong>Bước 3: Thay vào $(S)$ và tịnh tiến gốc.</strong> Vì $x_1 + x_2 + 2x_3 = \\sqrt{6}\\,y_1$ nên phương trình trở thành:</p>$$6y_1^2 - 6\\left(\\frac{2}{\\sqrt{6}}y_1 - \\frac{1}{\\sqrt{3}}y_3\\right) + 1 = 0 \\iff 6y_1^2 - 2\\sqrt{6}\\,y_1 + 2\\sqrt{3}\\,y_3 + 1 = 0.$$<p>Hoàn thành bình phương theo $y_1$:</p>$$6\\left(y_1 - \\frac{1}{\\sqrt{6}}\\right)^2 + 2\\sqrt{3}\\,y_3 = 0.$$<p>Đặt phép tịnh tiến $\\begin{cases} z_1 = y_1 - \\frac{1}{\\sqrt{6}} \\\\ z_2 = y_2 \\\\ z_3 = y_3 \\end{cases}$, ta thu được phương trình chính tắc (<strong>mặt trụ parabolic</strong>):</p>$$z_1^2 = -\\frac{\\sqrt{3}}{3}\\,z_3 \\quad \\left(\\text{hay } z_1^2 = \\frac{\\sqrt{3}}{3}\\,z_3\' \\text{ nếu đổi chiều } \\vec{u}_3\' = -\\vec{u}_3\\right).$$<p><strong>Mục tiêu trực chuẩn cần tìm:</strong> $\\{O\'; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ với gốc $O\'$ ứng với $(y_1, y_2, y_3) = \\left(\\frac{1}{\\sqrt{6}}, 0, 0\\right)$, tức tọa độ cũ $O\'\\left(\\frac{1}{6}, \\frac{1}{6}, \\frac{1}{3}\\right)$.</p>'
  },
  {
    id: 'az-dmh-4',
    setId: 'de-minh-hoa',
    code: 'Đề MH · Bài 4',
    points: '2.0 điểm',
    chapter: 1,
    lessonId: '1.3',
    format: 'proof',
    level: 'intermediate',
    title: 'Chứng minh công thức số chiều $\\dim(\\alpha + \\beta)$ trong $\\mathbf{A}^n$',
    source: 'Azota · Đề minh họa',
    origImages: ['assets/azota/de-minh-hoa.jpg'],
    statement: '<p>Trong không gian afin $\\mathbf{A}^n$, cho hai cái phẳng $\\alpha$ và $\\beta$ lần lượt có phương là $\\vec{\\alpha}$ và $\\vec{\\beta}$. Chứng minh rằng:</p><p>a) Nếu $\\alpha$ và $\\beta$ cắt nhau thì $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha \\cap \\beta)$.</p><p>b) Nếu $\\alpha$ và $\\beta$ không cắt nhau thì $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$.</p>',
    quickCheck: null,
    thinking: 'Chứng minh công thức Grassmann afin cho tổng hai cái phẳng trong cả hai trường hợp $\\alpha \\cap \\beta \\neq \\emptyset$ và $\\alpha \\cap \\beta = \\emptyset$.',
    approach: 'Gọi $A \\in \\alpha, B \\in \\beta$ và mô tả không gian vectơ phương $\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle$. Sau đó áp dụng công thức Grassmann tuyến tính $\\dim(\\vec{\\alpha}+\\vec{\\beta}) = \\dim\\vec{\\alpha} + \\dim\\vec{\\beta} - \\dim(\\vec{\\alpha}\\cap\\vec{\\beta})$.',
    steps: [
      'Chứng minh $\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle$ với $A \\in \\alpha, B \\in \\beta$ cố định.',
      'Trường hợp (a): chọn $A = B \\in \\alpha \\cap \\beta$ nên $\\overrightarrow{AB} = \\vec{0}$, và phương của $\\alpha \\cap \\beta$ đúng bằng $\\vec{\\alpha} \\cap \\vec{\\beta}$.',
      'Trường hợp (b): chứng minh $\\alpha \\cap \\beta = \\emptyset \\iff \\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$, nên cộng thêm đúng $1$ chiều.'
    ],
    pitfalls: [
      'Ở câu (b), phải chứng minh rõ $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$ bằng phản chứng thay vì chỉ khẳng định suông!',
      'Phân biệt đúng ký hiệu $\\dim(\\alpha \\cap \\beta)$ ở (a) với $\\dim(\\vec{\\alpha} \\cap \\vec{\\beta})$ ở (b) vì khi không cắt nhau thì $\\alpha \\cap \\beta = \\emptyset$.'
    ],
    hints: [
      'Nếu có $M \\in \\alpha \\cap \\beta$ thì $\\overrightarrow{AB} = \\overrightarrow{AM} + \\overrightarrow{MB} \\in \\vec{\\alpha} + \\vec{\\beta}$.',
      'Đảo lại, nếu $\\overrightarrow{AB} = \\vec{u} + \\vec{v}$ ($\\vec{u}\\in\\vec{\\alpha}, \\vec{v}\\in\\vec{\\beta}$) thì điểm $M$ với $\\overrightarrow{AM}=\\vec{u}$ nằm trong cả $\\alpha$ và $\\beta$!'
    ],
    solution: '<p>Lấy cố định $A \\in \\alpha$ và $B \\in \\beta$. Cái phẳng tổng $\\alpha + \\beta$ là cái phẳng nhỏ nhất chứa $\\alpha$ và $\\beta$, nên nó đi qua $A$ và có không gian vectơ phương là:</p>$$\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta} + \\langle \\overrightarrow{AB} \\rangle.$$<p><strong>a) Trường hợp $\\alpha \\cap \\beta \\neq \\emptyset$:</strong> Chọn $A = B = I \\in \\alpha \\cap \\beta$, khi đó $\\overrightarrow{AB} = \\vec{0}$ nên $\\overrightarrow{\\alpha + \\beta} = \\vec{\\alpha} + \\vec{\\beta}$. Đồng thời $M \\in \\alpha \\cap \\beta \\iff \\overrightarrow{IM} \\in \\vec{\\alpha}$ và $\\overrightarrow{IM} \\in \\vec{\\beta} \\iff \\overrightarrow{IM} \\in \\vec{\\alpha} \\cap \\vec{\\beta}$, suy ra $\\overrightarrow{\\alpha \\cap \\beta} = \\vec{\\alpha} \\cap \\vec{\\beta}$. Áp dụng công thức Grassmann cho hai không gian vectơ con:</p>$$\\dim(\\alpha + \\beta) = \\dim(\\vec{\\alpha} + \\vec{\\beta}) = \\dim\\vec{\\alpha} + \\dim\\vec{\\beta} - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha \\cap \\beta).$$<p><strong>b) Trường hợp $\\alpha \\cap \\beta = \\emptyset$:</strong> Ta chứng minh $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$. Thật vậy, giả sử ngược lại $\\overrightarrow{AB} = \\vec{u} + \\vec{v}$ với $\\vec{u} \\in \\vec{\\alpha}, \\vec{v} \\in \\vec{\\beta}$. Gọi $M \\in \\mathbf{A}^n$ là điểm duy nhất thỏa mãn $\\overrightarrow{AM} = \\vec{u}$, suy ra $M \\in \\alpha$. Mặt khác $\\overrightarrow{BM} = \\overrightarrow{BA} + \\overrightarrow{AM} = -(\\vec{u}+\\vec{v}) + \\vec{u} = -\\vec{v} \\in \\vec{\\beta}$ nên $M \\in \\beta$, mâu thuẫn với $\\alpha \\cap \\beta = \\emptyset$!</p><p>Do đó $\\langle \\overrightarrow{AB} \\rangle \\cap (\\vec{\\alpha} + \\vec{\\beta}) = \\{\\vec{0}\\}$, tức là $\\overrightarrow{\\alpha + \\beta} = (\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\langle \\overrightarrow{AB} \\rangle$, suy ra:</p>$$\\dim(\\alpha + \\beta) = \\dim(\\vec{\\alpha} + \\vec{\\beta}) + 1 = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1.$$'
  },
  {
    id: 'az-dmh-5',
    setId: 'de-minh-hoa',
    code: 'Đề MH · Bài 5',
    points: '2.0 điểm',
    chapter: 1,
    lessonId: '1.8',
    format: 'proof',
    level: 'basic',
    title: 'Phân loại và nêu tên $9$ loại đường bậc hai trong $\\mathbf{A}^2$',
    source: 'Azota · Đề minh họa',
    origImages: ['assets/azota/de-minh-hoa.jpg'],
    statement: '<p>Trong không gian afin $\\mathbf{A}^2$, siêu mặt bậc hai còn được gọi là đường bậc hai và có phương trình tổng quát là:</p>$$a_{11}x_1^2 + a_{22}x_2^2 + 2a_{12}x_1x_2 + 2a_1x_1 + 2a_2x_2 + a_0 = 0.$$<p>Dựa vào phương trình chuẩn tắc của chúng, hãy phân loại đường bậc hai sau đây và nêu tên gọi tương ứng.</p>',
    quickCheck: null,
    thinking: 'Tổng hợp trọn vẹn bảng 9 loại đường bậc hai trong mặt phẳng afin thực $\\mathbf{A}^2$ theo 3 dạng chuẩn tắc (I), (II), (III).',
    approach: 'Gắn theo cặp số nguyên $(r, k)$ (hạng $r \\in \\{1, 2\\}$ của ma trận phần bậc hai và chỉ số quán tính dương/dương cực đại $k$) qua 3 dạng chuẩn tắc afin: I ($\\sum = 1$), II ($\\sum = 0$), III ($\\sum = 2x_{r+1}$).',
    steps: [
      'Liệt kê đủ 5 loại thuộc dạng I ($\\pm x_1^2 \\pm x_2^2 = 1$ hoặc $\\pm x_1^2 = 1$).',
      'Liệt kê đủ 3 loại thuộc dạng II ($\\pm x_1^2 \\pm x_2^2 = 0$ hoặc $x_1^2 = 0$).',
      'Liệt kê 1 loại thuộc dạng III ($x_1^2 = 2x_2$). Kiểm tra tổng đúng $5 + 3 + 1 = 9$ loại!'
    ],
    pitfalls: [
      'Rất dễ sót đường **elip ảo** ($x_1^2 + x_2^2 + 1 = 0$), **cặp đường thẳng song song ảo** ($x_1^2 + 1 = 0$) hoặc **cặp đường cắt nhau ảo** ($x_1^2 + x_2^2 = 0$ — chỉ 1 điểm thực)!',
      'Chú ý quy ước dấu chuẩn hóa: luôn viết đủ cả dạng thực và dạng ảo.'
    ],
    hints: [
      'Khi $r = 2$: có $3$ trường hợp dấu không kể đổi toàn bộ dấu — $(+,+,+)$, $(+,+,-)$, $(+,+,0)$, $(+,-,0)$, $(+,-,-)$.',
      'Khi $r = 1$: có $x_1^2 = 1$, $x_1^2 = -1$, $x_1^2 = 0$, $x_1^2 = 2x_2$.'
    ],
    solution: '<p>Bằng phép biến đổi afin thích hợp, mọi đường bậc hai trong $\\mathbf{A}^2$ ($r = \\operatorname{rank}(A) \\in \\{1, 2\\}$) đều đưa được về đúng <strong>$9$ phương trình chuẩn tắc</strong> sau:</p><table style="width:100%;border-collapse:collapse;font-size:0.94em"><thead><tr><th style="text-align:left;padding:6px;border-bottom:1px solid var(--border-subtle)">STT</th><th style="text-align:left;padding:6px;border-bottom:1px solid var(--border-subtle)">Dạng</th><th style="text-align:left;padding:6px;border-bottom:1px solid var(--border-subtle)">Phương trình chuẩn tắc</th><th style="text-align:left;padding:6px;border-bottom:1px solid var(--border-subtle)">Tên gọi</th></tr></thead><tbody><tr><td>1</td><td>I ($r=2$)</td><td>$x_1^2 + x_2^2 - 1 = 0$</td><td><strong>Elip thực</strong> (đường elip)</td></tr><tr><td>2</td><td>I ($r=2$)</td><td>$x_1^2 + x_2^2 + 1 = 0$</td><td><strong>Elip ảo</strong> (tập thực $\\emptyset$)</td></tr><tr><td>3</td><td>I ($r=2$)</td><td>$x_1^2 - x_2^2 - 1 = 0$</td><td><strong>Hypebol</strong></td></tr><tr><td>4</td><td>II ($r=2$)</td><td>$x_1^2 + x_2^2 = 0$</td><td><strong>Cặp đường thẳng ảo cắt nhau</strong> (1 điểm thực)</td></tr><tr><td>5</td><td>II ($r=2$)</td><td>$x_1^2 - x_2^2 = 0$</td><td><strong>Cặp đường thẳng thực cắt nhau</strong></td></tr><tr><td>6</td><td>III ($r=1$)</td><td>$x_1^2 - 2x_2 = 0$</td><td><strong>Parabol</strong></td></tr><tr><td>7</td><td>I ($r=1$)</td><td>$x_1^2 - 1 = 0$</td><td><strong>Cặp đường thẳng thực song song</strong></td></tr><tr><td>8</td><td>I ($r=1$)</td><td>$x_1^2 + 1 = 0$</td><td><strong>Cặp đường thẳng ảo song song</strong> (tập thực $\\emptyset$)</td></tr><tr><td>9</td><td>II ($r=1$)</td><td>$x_1^2 = 0$</td><td><strong>Cặp đường thẳng trùng nhau</strong> (đường kép)</td></tr></tbody></table><p style="margin-top:8px"><em>Ghi chú:</em> $5$ loại có $r = 2$ (có tâm duy nhất) và $4$ loại có $r = 1$ (không có tâm hoặc vô số tâm).</p>'
  },

  /* ===================== BỘ BT 1: ÁNH XẠ & PHẲNG (3 BÀI) ===================== */
  {
    id: 'az-bt1-1',
    setId: 'bt-anhxa-phang',
    code: 'Bộ BT1 · Bài 1',
    chapter: 1,
    lessonId: '1.6',
    format: 'calc',
    level: 'intermediate',
    title: 'Lập phương trình phép biến đổi afin $f$ từ ảnh $4$ điểm trong $\\mathbf{A}^3$',
    source: 'Azota · Bộ BT 1',
    origImages: ['assets/azota/bt-anhxa-phang.jpg'],
    statement: '<p>Trong không gian afin $3$ chiều $\\mathbf{A}^3$ đối với mục tiêu đã chọn, hãy lập phương trình của phép biến đổi afin $f$ biến các điểm</p>$$A(2, 1, 3),\\; B(1, -1, 2),\\; C(1, 2, -1),\\; D(0, 3, 1)$$<p>lần lượt thành các điểm</p>$$A\'(-2, -5, 1),\\; B\'(-3, 1, 0),\\; C\'(2, 1, 3),\\; D\'(1, 4, -3).$$',
    quickCheck: null,
    thinking: 'Xác định công thức $[x\'] = B[x] + [b]$ của ánh xạ afin đi qua $4$ cặp điểm tương ứng trong $\\mathbf{A}^3$.',
    approach: 'Chọn gốc $A$, tính $3$ cặp vectơ $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$ và ảnh tương ứng $\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}, \\overrightarrow{A\'D\'}$. Xếp thành cột của ma trận $U$ và $U\'$, khi đó $B = U\' U^{-1}$ và $[b] = [A\'] - B[A]$.',
    steps: [
      'Tính $U = [\\overrightarrow{AB}\\; \\overrightarrow{AC}\\; \\overrightarrow{AD}]$ và kiểm tra $\\det U \\neq 0$ (chứng tỏ $4$ điểm độc lập, $f$ duy nhất).',
      'Tính $U\' = [\\overrightarrow{A\'B\'}\\; \\overrightarrow{A\'C\'}\\; \\overrightarrow{A\'D\'}]$ và tính $B = U\' U^{-1}$.',
      'Tìm $[b] = [A\'] - B[A]$ và thử lại trực tiếp trên cả $4$ điểm $A, B, C, D$.'
    ],
    pitfalls: [
      'Dễ nhầm thứ tự $B = U^{-1} U\'$ thay vì $U\' U^{-1}$ (vì phải có $BU = U\'$!).',
      'Kiểm tra lại bằng cách thay tọa độ $B, C, D$ vào phương trình cuối — chỉ cần lệch 1 số là phát hiện ngay.'
    ],
    hints: [
      '$\\overrightarrow{AB}=(-1,-2,-1)$, $\\overrightarrow{AC}=(-1,1,-4)$, $\\overrightarrow{AD}=(-2,2,-2)$, có $\\det U = -18$.',
      'Ma trận $B$ có phần tử mẫu số $6$ và $3$: dòng 1 là $\\left(\\frac{1}{6}, \\frac{5}{6}, -\\frac{5}{6}\\right)$.'
    ],
    solution: '<p><strong>Bước 1:</strong> Lập các vectơ xuất phát từ $A$ và $A\'$:</p>$$\\overrightarrow{AB}=(-1,-2,-1),\\; \\overrightarrow{AC}=(-1,1,-4),\\; \\overrightarrow{AD}=(-2,2,-2),$$<p>$$\\overrightarrow{A\'B\'}=(-1,6,-1),\\; \\overrightarrow{A\'C\'}=(4,6,2),\\; \\overrightarrow{A\'D\'}=(3,9,-4).$$<p>Đặt $U = \\begin{pmatrix} -1 & -1 & -2 \\\\ -2 & 1 & 2 \\\\ -1 & -4 & -2 \\end{pmatrix}$, ta có $\\det U = -1(-2+8)+1(4+2)-2(8+1) = -6 + 6 - 18 = -18 \\neq 0$, nên hệ $4$ điểm độc lập và phép afin $f$ tồn tại duy nhất.</p><p><strong>Bước 2:</strong> Vì $\\vec{f}(\\overrightarrow{AB}) = \\overrightarrow{A\'B\'}$, $\\vec{f}(\\overrightarrow{AC}) = \\overrightarrow{A\'C\'}$, $\\vec{f}(\\overrightarrow{AD}) = \\overrightarrow{A\'D\'}$ nên $BU = U\' \\implies B = U\'U^{-1}$:</p>$$U^{-1} = -\\frac{1}{18}\\begin{pmatrix} 6 & 6 & 0 \\\\ -6 & 0 & 6 \\\\ 9 & -3 & -3 \\end{pmatrix} = \\frac{1}{6}\\begin{pmatrix} -2 & -2 & 0 \\\\ 2 & 0 & -2 \\\\ -3 & 1 & 1 \\end{pmatrix}.$$<p>Nhân $B = U\'U^{-1}$ với $U\' = \\begin{pmatrix} -1 & 4 & 3 \\\\ 6 & 6 & 9 \\\\ -1 & 2 & -4 \\end{pmatrix}$:</p>$$B = \\begin{pmatrix} \\frac{1}{6} & \\frac{5}{6} & -\\frac{5}{6} \\\\ -\\frac{9}{2} & -\\frac{1}{2} & -\\frac{1}{2} \\\\ 3 & -\\frac{1}{3} & -\\frac{4}{3} \\end{pmatrix}.$$<p><strong>Bước 3:</strong> Tìm $[b] = [A\'] - B[A]$ với $A(2,1,3)$, $A\'(-2,-5,1)$:</p>$$[b] = \\begin{pmatrix} -2 \\\\ -5 \\\\ 1 \\end{pmatrix} - \\begin{pmatrix} -\\frac{4}{3} \\\\ -11 \\\\ \\frac{5}{3} \\end{pmatrix} = \\begin{pmatrix} -\\frac{2}{3} \\\\ 6 \\\\ -\\frac{2}{3} \\end{pmatrix}.$$<p><strong>Phương trình phép biến đổi afin $f$:</strong></p>$$\\begin{cases} x\'_1 = \\frac{1}{6}x_1 + \\frac{5}{6}x_2 - \\frac{5}{6}x_3 - \\frac{2}{3} \\\\ x\'_2 = -\\frac{9}{2}x_1 - \\frac{1}{2}x_2 - \\frac{1}{2}x_3 + 6 \\\\ x\'_3 = 3x_1 - \\frac{1}{3}x_2 - \\frac{4}{3}x_3 - \\frac{2}{3}. \\end{cases}$$<p>(Kiểm tra: $\\det B = -\\frac{26}{3} \\neq 0$, $f(A)=(-2,-5,1)$, $f(B)=(-3,1,0)$, $f(C)=(2,1,3)$, $f(D)=(1,4,-3)$ đều khớp!)</p>'
  },
  {
    id: 'az-bt1-2',
    setId: 'bt-anhxa-phang',
    code: 'Bộ BT1 · Bài 2',
    chapter: 1,
    lessonId: '1.6',
    format: 'proof',
    level: 'basic',
    title: 'Đẳng cấu afin bảo toàn $m$-phẳng và tính chéo nhau của các phẳng',
    source: 'Azota · Bộ BT 1',
    origImages: ['assets/azota/bt-anhxa-phang.jpg'],
    statement: '<p>Cho $\\mathbb{A}, \\mathbb{A}\'$ là hai $\\mathbb{K}$-không gian affine cùng số chiều và $f: \\mathbb{A} \\to \\mathbb{A}\'$ là một đẳng cấu affine. Chứng minh rằng:</p><p>a) Nếu $\\alpha$ là $m$-phẳng của $\\mathbb{A}$ thì $f(\\alpha)$ là $m$-phẳng của $\\mathbb{A}\'$.</p><p>b) $f$ bảo toàn tính chéo nhau của các phẳng.</p>',
    quickCheck: null,
    thinking: 'Chứng minh tính bảo toàn số chiều phẳng và vị trí tương đối chéo nhau qua song ánh afin $f$.',
    approach: 'Khai thác tính song ánh của ánh xạ tuyến tính liên kết $\\vec{f}$: ảnh của không gian con $m$-chiều là không gian con $m$-chiều, và phép song ánh bảo toàn cả giao ($f(\\alpha\\cap\\beta)=f(\\alpha)\\cap f(\\beta)$) lẫn giao của các phương ($\\vec{f}(\\vec{\\alpha}\\cap\\vec{\\beta})=\\vec{f}(\\vec{\\alpha})\\cap\\vec{f}(\\vec{\\beta})$).',
    steps: [
      'Câu (a): viết $\\alpha = I + \\vec{\\alpha}$, chứng minh $f(\\alpha) = f(I) + \\vec{f}(\\vec{\\alpha})$ và dùng tính đẳng cấu của $\\vec{f}$ suy ra $\\dim \\vec{f}(\\vec{\\alpha}) = m$.',
      'Câu (b): nhắc lại định nghĩa hai phẳng $\\alpha, \\beta$ chéo nhau: $\\alpha \\cap \\beta = \\emptyset$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$.',
      'Dùng tính đơn ánh của $f$ và $\\vec{f}$ để suy ra đồng thời $f(\\alpha) \\cap f(\\beta) = \\emptyset$ và $\\vec{f}(\\vec{\\alpha}) \\cap \\vec{f}(\\vec{\\beta}) = \\{\\vec{0}\\}$.'
    ],
    pitfalls: [
      'Lưu ý trong giáo trình có phân biệt chéo nhau hoàn toàn ($\\alpha\\cap\\beta=\\emptyset, \\vec{\\alpha}\\cap\\vec{\\beta}=\\{\\vec{0}\\}$) và không song song ($\\vec{\\alpha}\\not\\subset\\vec{\\beta}, \\vec{\\beta}\\not\\subset\\vec{\\alpha}$): đẳng cấu afin bảo toàn cả hai!'
    ],
    hints: [
      'Vì $f$ là đẳng cấu affine nên ánh xạ tuyến tính liên kết $\\vec{f}$ cũng là một đẳng cấu tuyến tính.',
      'Với song ánh bất kỳ $g$: $g(X \\cap Y) = g(X) \\cap g(Y)$.'
    ],
    solution: '<p>Gọi $\\vec{f}: \\vec{\\mathbb{A}} \\to \\vec{\\mathbb{A}\'}$ là ánh xạ tuyến tính liên kết với $f$. Vì $f$ là đẳng cấu affine (song ánh afin) nên $\\vec{f}$ là đẳng cấu tuyến tính (song ánh tuyến tính).</p><p><strong>a)</strong> Giả sử $\\alpha = \\{M \\in \\mathbb{A} \\mid \\overrightarrow{IM} \\in \\vec{\\alpha}\\}$ là $m$-phẳng qua $I$ có phương $\\vec{\\alpha}$ ($\\dim\\vec{\\alpha} = m$). Với mọi $M\' \\in \\mathbb{A}\'$, do $f$ song ánh nên tồn tại duy nhất $M \\in \\mathbb{A}$ sao cho $M\' = f(M)$. Ta có:</p>$$M\' \\in f(\\alpha) \\iff M \\in \\alpha \\iff \\overrightarrow{IM} \\in \\vec{\\alpha} \\iff \\vec{f}(\\overrightarrow{IM}) \\in \\vec{f}(\\vec{\\alpha}) \\iff \\overrightarrow{f(I)M\'} \\in \\vec{f}(\\vec{\\alpha}).$$<p>Do $\\vec{f}$ là đẳng cấu tuyến tính nên $\\vec{f}(\\vec{\\alpha})$ là không gian vectơ con có $\\dim\\vec{f}(\\vec{\\alpha}) = \\dim\\vec{\\alpha} = m$. Vậy $f(\\alpha)$ là $m$-phẳng của $\\mathbb{A}\'$ đi qua $f(I)$ có phương $\\vec{f}(\\vec{\\alpha})$.</p><p><strong>b)</strong> Giả sử hai phẳng $\\alpha, \\beta$ chéo nhau trong $\\mathbb{A}$ (không có điểm chung và phương của phẳng này không chứa trong phương phẳng kia; hoặc ở nghĩa chéo nhau hoàn toàn: $\\alpha \\cap \\beta = \\emptyset$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$). Vì $f$ và $\\vec{f}$ đều là song ánh:</p><ul><li>$f(\\alpha) \\cap f(\\beta) = f(\\alpha \\cap \\beta) = f(\\emptyset) = \\emptyset$;</li><li>$\\vec{f}(\\vec{\\alpha}) \\cap \\vec{f}(\\vec{\\beta}) = \\vec{f}(\\vec{\\alpha} \\cap \\vec{\\beta}) = \\vec{f}(\\{\\vec{0}\\}) = \\{\\vec{0}\\}$ (và tương tự $\\vec{f}(\\vec{\\alpha}) \\subset \\vec{f}(\\vec{\\beta}) \\iff \\vec{\\alpha} \\subset \\vec{\\beta}$).</li></ul><p>Do đó $f(\\alpha)$ và $f(\\beta)$ cũng chéo nhau trong $\\mathbb{A}\'$ (theo cả hai nghĩa).</p>'
  },
  {
    id: 'az-bt1-3',
    setId: 'bt-anhxa-phang',
    code: 'Bộ BT1 · Bài 3',
    chapter: 1,
    lessonId: '1.3',
    format: 'calc',
    level: 'intermediate',
    title: 'Vị trí tương đối giữa hai $2$-phẳng $M$ và $N$ trong $\\mathbf{A}^4$',
    source: 'Azota · Bộ BT 1',
    origImages: ['assets/azota/bt-anhxa-phang.jpg'],
    statement: '<p>Trong không gian $\\mathbb{A}^4$, xét vị trí tương đối giữa hai phẳng $M$ và $N$:</p><ul><li>$M$ đi qua $P(1, 0, 1, 2)$ và có phương $V_M = \\langle \\vec{u}_1(1, 2, 0, 1),\\; \\vec{u}_2(0, 1, -1, 1) \\rangle$.</li><li>$N$ có hệ phương trình tổng quát:</li></ul>$$\\begin{cases} x + y - z + t = 1 \\\\ 2x - y + z - 2t = 0. \\end{cases}$$',
    quickCheck: {
      placeholder: 'VD: (9/10,-2/5,6/5,17/10)',
      accept: ['(9/10,-2/5,6/5,17/10)', '9/10,-2/5,6/5,17/10', '(0.9,-0.4,1.2,1.7)'],
      displayAnswer: 'Cắt nhau tại điểm duy nhất $I\\left(\\frac{9}{10}, -\\frac{2}{5}, \\frac{6}{5}, \\frac{17}{10}\\right)$'
    },
    thinking: 'Xét vị trí tương đối giữa một phẳng cho dạng tham số và một phẳng cho dạng tổng quát trong $\\mathbf{A}^4$.',
    approach: 'Thay trực tiếp phương trình tham số của $M$ ($x = 1+s, y = 2s+t_0, z = 1-t_0, t = 2+s+t_0$) vào $2$ phương trình tổng quát của $N$ — thu ngay hệ $2\\times 2$ cực nhanh!',
    steps: [
      'Viết dạng tham số của $M$ (dùng tham số $s, r$ để tránh trùng tên biến $t$!).',
      'Thế vào $2$ phương trình của $N$ để lập hệ tuyến tính $2\\times 2$ theo $(s, r)$.',
      'Giải tìm $(s, r)$, suy ra giao điểm duy nhất $I$ và kiểm tra lại cả $2$ phương trình.'
    ],
    pitfalls: [
      'Đặt tên tham số khác $t$ (ví dụ $s, r$) để tránh nhầm với tọa độ thứ tư $t$!'
    ],
    hints: [
      'Hệ theo $(s, r)$ là $\\begin{cases} 4s + 3r = -1 \\\\ 2s + 4r = -1. \\end{cases}$',
      'Nghiệm $s = -\\frac{1}{10}, r = -\\frac{1}{5}$ duy nhất chứng tỏ $M \\cap N$ là đúng $1$ điểm!'
    ],
    solution: '<p>Dùng tham số $(s, r) \\in \\mathbf{R}^2$ (để tránh trùng tọa độ $t$), phương trình tham số của $M$ là:</p>$$\\begin{cases} x = 1 + s \\\\ y = 2s + r \\\\ z = 1 - r \\\\ t = 2 + s + r. \\end{cases}$$<p>Thay vào hệ phương trình tổng quát của $N$:</p><ul><li>PT 1: $(1+s) + (2s+r) - (1-r) + (2+s+r) = 1 \\iff 4s + 3r = -1$.</li><li>PT 2: $2(1+s) - (2s+r) + (1-r) - 2(2+s+r) = 0 \\iff -2s - 4r = 1 \\iff 2s + 4r = -1$.</li></ul><p>Giải hệ $\\begin{cases} 4s + 3r = -1 \\\\ 4s + 8r = -2 \\end{cases} \\implies 5r = -1 \\implies r = -\\frac{1}{5}$, $s = -\\frac{1}{10}$.</p><p>Hệ có nghiệm duy nhất, nên <strong>$M$ và $N$ cắt nhau tại đúng một điểm duy nhất $I$</strong> (hai $2$-phẳng giao nhau tại $0$-phẳng, tức $M + N = \\mathbb{A}^4$):</p>$$I = \\left(\\frac{9}{10},\\; -\\frac{2}{5},\\; \\frac{6}{5},\\; \\frac{17}{10}\\right).$$'
  },

  /* ===================== BỘ BT 2: SIÊU MẶT BẬC HAI (6 CÂU) ===================== */
  {
    id: 'az-bt2-1',
    setId: 'bt-sieu-mat',
    code: 'Bộ BT2 · Câu 1',
    chapter: 1,
    lessonId: '1.8',
    format: 'calc',
    level: 'basic',
    title: 'Viết phương trình mặt bậc hai $(S)$ dưới dạng ma trận $[x]^*A[x]+2[a]^*[x]+a_0=0$',
    source: 'Azota · Bộ BT 2',
    origImages: ['assets/azota/bt-sieu-mat-1.jpg'],
    statement: '<p>Trong không gian afin $A^3$ với mục tiêu afin $\\{E_0; E_1, E_2, E_3\\}$, cho siêu mặt bậc hai $(S)$ có phương trình:</p>$$2x^2 + y^2 - z^2 - 4xy + 6xz + 2yz - 6x + 8y - 4z + 10 = 0.$$<p>Hãy viết phương trình của mặt bậc hai $(S)$ dưới dạng ma trận $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$.</p>',
    quickCheck: null,
    thinking: 'Đọc trực tiếp ma trận đối xứng $A$, vectơ cột $[a]$ và hệ số tự do $a_0$ từ phương trình bậc hai 3 biến.',
    approach: 'Các hệ số đường chéo $a_{ii}$ lấy đúng hệ số của $x_i^2$; các hệ số ngoài đường chéo $a_{ij}$ ($i\\neq j$) và các thành phần $a_i$ bắt buộc phải chia đôi!',
    steps: [
      'Gán $a_{11}=2, a_{22}=1, a_{33}=-1$ và chia đôi các hệ số chéo: $a_{12}=-2, a_{13}=3, a_{23}=1$.',
      'Chia đôi các hệ số bậc nhất: $a_1=-3, a_2=4, a_3=-2$, và $a_0 = 10$.',
      'Nhân kiểm chứng lại tại 1 điểm (ví dụ $(1, 2, 3)$) để chắc chắn không sai hệ số $2$.'
    ],
    pitfalls: [
      'Lỗi phổ biến nhất là quên chia đôi các hệ số $xy, xz, yz$ và $x, y, z$!'
    ],
    hints: [
      '$a_{12} = a_{21} = -4/2 = -2$; $a_{13} = a_{31} = 6/2 = 3$; $a_{23} = a_{32} = 2/2 = 1$.'
    ],
    solution: '<p>Với $[x] = \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix}$, áp dụng quy ước $a_{ii}$ giữ nguyên, $a_{ij} = a_{ji} = \\frac{1}{2}(\\text{hệ số } x_ix_j)$ và $a_i = \\frac{1}{2}(\\text{hệ số } x_i)$:</p>$$A = \\begin{pmatrix} 2 & -2 & 3 \\\\ -2 & 1 & 1 \\\\ 3 & 1 & -1 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} -3 \\\\ 4 \\\\ -2 \\end{pmatrix}, \\qquad a_0 = 10.$$<p>Phương trình ma trận $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$ viết cụ thể là:</p>$$\\begin{pmatrix} x & y & z \\end{pmatrix} \\begin{pmatrix} 2 & -2 & 3 \\\\ -2 & 1 & 1 \\\\ 3 & 1 & -1 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} + 2\\begin{pmatrix} -3 & 4 & -2 \\end{pmatrix}\\begin{pmatrix} x \\\\ y \\\\ z \\end{pmatrix} + 10 = 0.$$<p><em>Kiểm tra nhanh tại $(1, 2, 3)$:</em> vế ma trận $= 27$, phương trình gốc $= 2 + 4 - 9 - 8 + 18 + 12 - 6 + 16 - 12 + 10 = 27$ ✓.</p>'
  },
  {
    id: 'az-bt2-2',
    setId: 'bt-sieu-mat',
    code: 'Bộ BT2 · Câu 2',
    chapter: 1,
    lessonId: '1.8',
    format: 'calc',
    level: 'basic',
    title: 'Vị trí tương đối của đường thẳng $(d)$ và siêu mặt bậc hai $(S)$ trong $\\mathbf{A}^4$',
    source: 'Azota · Bộ BT 2',
    origImages: ['assets/azota/bt-sieu-mat-1.jpg'],
    statement: '<p>Trong không gian afin thực $A^4$ với mục tiêu afin cho trước, cho siêu mặt bậc hai $(S)$ có phương trình:</p>$$x_1^2 + x_2^2 - 2x_1x_2 - 3x_1x_3 + 4x_2x_4 + x_3 + x_4 = 0$$<p>và đường thẳng $(d)$ đi qua hai điểm $A(0, 0, 3, -3)$ và $B(0, 0, 11, -11)$. Hãy xét vị trí tương đối của đường thẳng $(d)$ và siêu mặt bậc hai $(S)$.</p>',
    quickCheck: null,
    thinking: 'Xét giao điểm giữa một đường thẳng và một siêu mặt bậc hai bằng cách thế phương trình tham số vào phương trình $(S)$.',
    approach: 'Viết phương trình tham số gọn nhất của $(d)$: nhận thấy cả $A$ và $B$ đều có $x_1 = x_2 = 0$ và $x_3 + x_4 = 0$, nên $(d)$ chính là $(0, 0, t, -t)$!',
    steps: [
      'Lập vectơ chỉ phương $\\overrightarrow{AB} = (0, 0, 8, -8) = 8(0, 0, 1, -1)$ và viết tham số $(d)$: $(0, 0, t, -t)$.',
      'Thế tọa độ điểm trên $(d)$ vào phương trình $(S)$.',
      'Kết luận: phương trình bậc hai suy biến thành $0 = 0$ đúng với mọi $t \\in \\mathbf{R} \\implies (d) \\subset (S)$!'
    ],
    pitfalls: [
      'Đừng kết luận "không cắt" khi hệ số bậc hai bằng $0$ — phải xét luôn cả hệ số bậc nhất và hằng số!'
    ],
    hints: [
      'Dùng điểm $(0, 0, 0, 0)$ (ứng với $t = 0$) và vectơ chỉ phương $\\vec{u} = (0, 0, 1, -1)$ cho tham số siêu gọn.'
    ],
    solution: '<p>Vectơ chỉ phương của $(d)$ là $\\overrightarrow{AB} = (0, 0, 8, -8) = 8(0, 0, 1, -1)$. Chọn $\\vec{u} = (0, 0, 1, -1)$, phương trình tham số của $(d)$ qua $A(0, 0, 3, -3)$ là:</p>$$\\begin{cases} x_1 = 0 \\\\ x_2 = 0 \\\\ x_3 = 3 + t \\\\ x_4 = -3 - t \\end{cases} \\quad (t \\in \\mathbf{R}).$$<p>Thay vào phương trình của $(S)$:</p>$$0 + 0 - 0 - 0 + 0 + (3 + t) + (-3 - t) = 0 \\iff 0\\cdot t^2 + 0\\cdot t + 0 = 0.$$<p>Phương trình đúng với <strong>mọi</strong> $t \\in \\mathbf{R}$. Vậy <strong>đường thẳng $(d)$ nằm hoàn toàn trên siêu mặt bậc hai $(S)$</strong> ($(d) \\subset (S)$).</p>'
  },
  {
    id: 'az-bt2-3',
    setId: 'bt-sieu-mat',
    code: 'Bộ BT2 · Câu 3',
    chapter: 1,
    lessonId: '1.8',
    format: 'calc',
    level: 'intermediate',
    title: 'Tâm duy nhất, đường thẳng các tâm và điểm kì dị của siêu mặt $(S_m)$',
    source: 'Azota · Bộ BT 2',
    origImages: ['assets/azota/bt-sieu-mat-1.jpg'],
    statement: '<p>Trong không gian afin $A^3$, cho siêu mặt bậc hai $(S)$ phụ thuộc tham số $m$ có phương trình:</p>$$x^2 + 2y^2 + z^2 - 2xy + 2mxz - 2yz + 2x - 4y + 2z + 2 = 0.$$<p>a) Tìm điều kiện của $m$ để siêu mặt $(S)$ có tâm duy nhất.</p><p>b) Xét trường hợp $m = 1$. Chứng minh rằng $(S_1)$ có vô số tâm. Hãy viết phương trình đường thẳng là tập hợp các tâm đó.</p><p>c) Với $m = 1$, chứng minh rằng mọi tâm của $(S_1)$ đều là điểm kì dị của siêu mặt này.</p>',
    quickCheck: {
      placeholder: 'VD: m!=0,m!=1',
      accept: ['m!=0,m!=1', 'mkhac0vamkhac1'],
      displayAnswer: '$m \\neq 0$ và $m \\neq 1$'
    },
    thinking: 'Biện luận hệ tâm $A[x] + [a] = [0]$ và kiểm tra điều kiện điểm kì dị (tâm đồng thời nằm trên siêu mặt $(S)$).',
    approach: 'Tâm duy nhất $\\iff \\det A \\neq 0$. Với $m=1$, giải hệ tìm tập nghiệm $1$-chiều (đường thẳng), sau đó kiểm chứng $f(I) = [a]^*[I] + a_0 = 0$ với mọi tâm $I$!',
    steps: [
      'Lập $A = \\begin{pmatrix} 1 & -1 & m \\\\ -1 & 2 & -1 \\\\ m & -1 & 1 \\end{pmatrix}$ và tính $\\det A = 2m(1 - m)$.',
      'Với $m = 1$: giải hệ $A[x] = -[a]$ tìm họ điểm $(t, 1, -t)$.',
      'Kiểm tra $I(t, 1, -t) \\in (S_1)$ (tức $f(t, 1, -t) = 0$) để kết luận mọi tâm đều là điểm kì dị.'
    ],
    pitfalls: [
      'Đừng bỏ sót nghiệm $m = 0$ khi giải $\\det A = 2m - 2m^2 = 0$!'
    ],
    hints: [
      '$\\det A = 1(2-1) + 1(-1+m) + m(1-2m) = 2m - 2m^2 = 2m(1-m)$.',
      'Với tâm $I$, có công thức siêu nhanh: $I$ kì dị $\\iff [a]^*[I] + a_0 = 0$!'
    ],
    solution: '<p><strong>a)</strong> Ma trận $A$ và vectơ $[a]$ là:</p>$$A = \\begin{pmatrix} 1 & -1 & m \\\\ -1 & 2 & -1 \\\\ m & -1 & 1 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} 1 \\\\ -2 \\\\ 1 \\end{pmatrix}, \\qquad a_0 = 2.$$<p>Siêu mặt $(S)$ có tâm duy nhất khi và chỉ khi hệ $A[x] + [a] = [0]$ có nghiệm duy nhất, tức $\\det A \\neq 0$:</p>$$\\det A = 1(2-1) - (-1)(-1+m) + m(1-2m) = 1 + (m-1) + m - 2m^2 = 2m(1 - m).$$<p>Do đó $(S)$ có tâm duy nhất $\\iff m \\neq 0$ và $m \\neq 1$.</p><p><strong>b)</strong> Với $m = 1$, hệ tìm tâm $A[x] + [a] = [0]$ là:</p>$$\\begin{cases} x - y + z = -1 \\\\ -x + 2y - z = 2 \\\\ x - y + z = -1. \\end{cases}$$<p>Phương trình 1 và 3 trùng nhau. Cộng phương trình 1 và 2 được $y = 1$, thế lại được $x + z = 0 \\iff z = -x$. Vậy $(S_1)$ có vô số tâm lập thành đường thẳng $\\Delta$:</p>$$\\Delta: \\begin{cases} x = t \\\\ y = 1 \\\\ z = -t \\end{cases} \\quad (t \\in \\mathbf{R}).$$<p><strong>c)</strong> Một tâm $I$ là điểm kì dị khi và chỉ khi $I \\in (S_1)$ (tức $f(I) = 0$). Ta có tính chất: với mọi tâm $I$ ($A[I]+[a]=[0]$), $f(I) = [a]^*[I] + a_0$. Thế $I(t, 1, -t)$:</p>$$f(t, 1, -t) = 1\\cdot t + (-2)\\cdot 1 + 1\\cdot(-t) + 2 = 0 \\quad (\\forall t \\in \\mathbf{R}).$$<p>Vậy mọi tâm trên $\\Delta$ đều thuộc $(S_1)$, tức đều là <strong>điểm kì dị</strong> của $(S_1)$. (Thực chất $f_1(x,y,z) = (x - y + z + 1)^2 + (y - 1)^2 = 0$, nên tập điểm thực của $(S_1)$ chính là đường thẳng $\\Delta$!)</p>'
  },
  {
    id: 'az-bt2-4',
    setId: 'bt-sieu-mat',
    code: 'Bộ BT2 · Câu 4',
    chapter: 1,
    lessonId: '1.8',
    format: 'calc',
    level: 'basic',
    title: 'Phương tiệm cận và mặt nón tiệm cận thực của $(S)$ trong $\\mathbf{A}^3$',
    source: 'Azota · Bộ BT 2',
    origImages: ['assets/azota/bt-sieu-mat-2.jpg'],
    statement: '<p>Trong không gian afin $A^3$, cho mặt bậc hai $(S)$ có phương trình:</p>$$x^2 + 3y^2 - z^2 + 5x + 2y - 9 = 0.$$<p>a) Thiết lập phương trình xác định các phương tiệm cận của mặt bậc hai $(S)$ và chỉ ra một vectơ chỉ phương tiệm cận $\\mathbf{c}_1$ có tọa độ nguyên dương.</p><p>b) Vì sao tập hợp tất cả các đường thẳng đi qua gốc tọa độ $O$ nhận phương tiệm cận của $(S)$ làm chỉ phương tạo thành một mặt nón bậc hai thực trong $A^3$?</p>',
    quickCheck: null,
    thinking: 'Thiết lập phương trình phương tiệm cận $\\varphi(c_1, c_2, c_3) = 0$ và nhận diện tập hợp đường thẳng qua $O$ là mặt nón bậc hai thực không suy biến.',
    approach: 'Dạng toàn phương bậc hai là $\\varphi(x, y, z) = x^2 + 3y^2 - z^2$. Nó có hạng $r = 3$ và dấu $(+, +, -)$, nên phương trình $x^2 + 3y^2 - z^2 = 0$ mô tả đúng một mặt nón bậc hai thực đỉnh $O$!',
    steps: [
      'Ghi phương trình xác định phương tiệm cận $c_1^2 + 3c_2^2 - c_3^2 = 0$ với $(c_1, c_2, c_3) \\neq (0, 0, 0)$.',
      'Chọn bộ nguyên dương đơn giản nhất thỏa mãn: $\\mathbf{c}_1 = (1, 1, 2)$.',
      'Chứng minh tập mọi điểm $M(x, y, z)$ trên các đường thẳng qua $O$ có chỉ phương $\\mathbf{c}$ thỏa đúng $x^2 + 3y^2 - z^2 = 0$ (mặt nón bậc hai thực có $r=3$, không chỉ gồm 1 điểm $O$).'
    ],
    pitfalls: [
      'Ở câu (b), cần chỉ rõ cả hai ý: (1) phương trình là bậc hai thuần nhất $x^2 + 3y^2 - z^2 = 0$ hạng $3$; (2) có vô số nghiệm thực khác $(0,0,0)$ do dấu $(+,+,-)$ (không phải nón ảo $x^2+y^2+z^2=0$).'
    ],
    hints: [
      'Kiểm tra $1^2 + 3\\cdot 1^2 - 2^2 = 1 + 3 - 4 = 0$!'
    ],
    solution: '<p><strong>a)</strong> Phần bậc hai của $(S)$ là dạng toàn phương $\\varphi(x, y, z) = x^2 + 3y^2 - z^2$. Vectơ $\\mathbf{c} = (c_1, c_2, c_3) \\neq (0, 0, 0)$ xác định một phương tiệm cận của $(S)$ khi và chỉ khi:</p>$$c_1^2 + 3c_2^2 - c_3^2 = 0.$$<p>Chọn $c_1 = 1, c_2 = 1 \\implies c_3^2 = 4 \\implies c_3 = 2$. Vậy một vectơ chỉ phương tiệm cận có tọa độ nguyên dương là $\\mathbf{c}_1 = (1, 1, 2)$.</p><p><strong>b)</strong> Xét điểm $M(x, y, z)$ nằm trên đường thẳng qua gốc $O(0, 0, 0)$ nhận phương tiệm cận $\\mathbf{c}$ làm chỉ phương: khi đó $\\overrightarrow{OM} = t\\mathbf{c}$ ($t \\in \\mathbf{R}$). Do tính thuần nhất bậc hai của $\\varphi$:</p>$$\\varphi(x, y, z) = t^2\\varphi(\\mathbf{c}) = 0 \\iff x^2 + 3y^2 - z^2 = 0.$$<p>Đảo lại, mọi điểm $M(x, y, z) \\neq O$ thỏa $x^2 + 3y^2 - z^2 = 0$ đều sinh ra đường thẳng $OM$ nhận $\\overrightarrow{OM}$ làm chỉ phương tiệm cận. Phương trình $x^2 + 3y^2 - z^2 = 0$ có dạng chuẩn tắc bậc hai loại II ($r=3$), có dấu không xác định $(+, +, -)$ nên tồn tại vô số hướng thực (ví dụ $(1,1,2)$). Vì vậy tập hợp đó tạo thành một <strong>mặt nón bậc hai thực</strong> đỉnh $O$ trong $A^3$.</p>'
  },
  {
    id: 'az-bt2-5',
    setId: 'bt-sieu-mat',
    code: 'Bộ BT2 · Câu 5',
    chapter: 1,
    lessonId: '1.8',
    format: 'calc',
    level: 'intermediate',
    title: 'Đưa $(S)$ trong $\\mathbf{A}^3$ về chuẩn tắc afin &amp; xác định dạng I/II/III, tham số $r, k$',
    source: 'Azota · Bộ BT 2',
    origImages: ['assets/azota/bt-sieu-mat-2.jpg'],
    statement: '<p>Trong không gian afin $A^3$, cho siêu mặt bậc hai $(S)$ có phương trình:</p>$$x_1^2 + 2x_2^2 + 3x_3^2 + 2x_1x_2 + 2x_1 - 4x_3 + 1 = 0.$$<p>a) Hãy dùng các phép biến đổi tọa độ và mục tiêu thích hợp để đưa phương trình của $(S)$ về dạng chuẩn tắc.</p><p>b) Cho biết siêu mặt $(S)$ thuộc dạng chuẩn tắc nào (I, II hay III) và chỉ ra các tham số $r, k$ tương ứng.</p>',
    quickCheck: null,
    thinking: 'Đưa phương trình bậc hai 3 biến về dạng chuẩn tắc afin bằng phương pháp Lagrange (hoàn thành bình phương từng biến).',
    approach: 'Gom toàn bộ số hạng chứa $x_1$ thành $(x_1 + x_2 + 1)^2$, sau đó gom theo $x_2$ và $x_3$. Không cần tìm trị riêng vì đây là chuẩn tắc **afin**!',
    steps: [
      'Nhóm $x_1^2 + 2x_1(x_2 + 1) = (x_1 + x_2 + 1)^2 - (x_2 + 1)^2$.',
      'Thu gọn phần còn lại theo $x_2$ và $x_3$, rồi hoàn thành bình phương cả hai biến.',
      'Đổi biến afin (chia hằng số $\\frac{7}{3}$ và căn $\\sqrt{3}$), kết luận dạng I, $r = 3, k = 3$ (elipxoit thực!).'
    ],
    pitfalls: [
      'Cẩn thận dấu của hằng số tự do: $1 - 1 - 1 - \\frac{4}{3} = -\\frac{7}{3}$ ở vế trái, chuyển sang vế phải thành $+\\frac{7}{3} > 0$ nên đây là elipxoit **thực** ($X_1^2 + X_2^2 + X_3^2 = 1$), KHÔNG phải elipxoit ảo!'
    ],
    hints: [
      'Sau khi hoàn thành bình phương: $(x_1 + x_2 + 1)^2 + (x_2 - 1)^2 + 3\\left(x_3 - \\frac{2}{3}\\right)^2 = \\frac{7}{3}$.'
    ],
    solution: '<p><strong>a) Hoàn thành bình phương theo Lagrange:</strong></p>$$x_1^2 + 2x_1(x_2 + 1) + 2x_2^2 + 3x_3^2 - 4x_3 + 1 = 0$$$$\\iff (x_1 + x_2 + 1)^2 - (x_2^2 + 2x_2 + 1) + 2x_2^2 + 3x_3^2 - 4x_3 + 1 = 0$$$$\\iff (x_1 + x_2 + 1)^2 + (x_2^2 - 2x_2) + 3\\left(x_3^2 - \\frac{4}{3}x_3\\right) = 0$$$$\\iff (x_1 + x_2 + 1)^2 + (x_2 - 1)^2 - 1 + 3\\left(x_3 - \\frac{2}{3}\\right)^2 - \\frac{4}{3} = 0$$$$\\iff (x_1 + x_2 + 1)^2 + (x_2 - 1)^2 + 3\\left(x_3 - \\frac{2}{3}\\right)^2 - \\frac{7}{3} = 0.$$<p><em>Kiểm tra tại điểm tâm $I(-2, 1, \\frac{2}{3})$:</em> $f(I) = 4 + 2 + \\frac{4}{3} - 4 - 4 - \\frac{8}{3} + 1 = -\\frac{7}{3}$ ✓!</p><p>Đặt phép đổi mục tiêu afin (định thức ma trận hệ số $= \\sqrt{\\frac{3}{7}}\\cdot\\sqrt{\\frac{3}{7}}\\cdot\\sqrt{\\frac{9}{7}} = \\frac{9}{7\\sqrt{7}} \\neq 0$):</p>$$\\begin{cases} X_1 = \\sqrt{\\frac{3}{7}}(x_1 + x_2 + 1) \\\\ X_2 = \\sqrt{\\frac{3}{7}}(x_2 - 1) \\\\ X_3 = \\frac{3}{\\sqrt{7}}\\left(x_3 - \\frac{2}{3}\\right). \\end{cases}$$<p>Ta thu được phương trình chuẩn tắc afin của <strong>mặt elipxoit thực</strong>:</p>$$X_1^2 + X_2^2 + X_3^2 - 1 = 0.$$<p><strong>b) Phân loại:</strong> $(S)$ thuộc <strong>dạng chuẩn tắc I</strong> ($X_1^2 + \\dots + X_k^2 - X_{k+1}^2 - \\dots - X_r^2 - 1 = 0$) với <strong>$r = 3$</strong> và <strong>$k = 3$</strong>.</p>'
  },
  {
    id: 'az-bt2-6',
    setId: 'bt-sieu-mat',
    code: 'Bộ BT2 · Câu 6',
    chapter: 1,
    lessonId: '1.8',
    format: 'proof',
    level: 'intermediate',
    title: 'Tương đương afin của siêu mặt bậc hai &amp; nhận dạng $(G)$ trong $9$ loại',
    source: 'Azota · Bộ BT 2',
    origImages: ['assets/azota/bt-sieu-mat-2.jpg'],
    statement: '<p>a) Chứng minh rằng hai siêu mặt bậc hai trong $A^n$ tương đương afin khi và chỉ khi chúng cùng thuộc một loại.</p><p>b) Cho đường bậc hai $(G)$ trong mặt phẳng afin $A^2$ có phương trình:</p>$$x^2 + 4xy + 4y^2 - 2x - 4y = 0.$$<p>Hãy xác định dạng chuẩn tắc afin của $(G)$ và cho biết $(G)$ thuộc loại đường nào trong $9$ loại đường bậc hai của $A^2$.</p>',
    quickCheck: null,
    thinking: 'Chứng minh tính chất phân lớp tương đương afin dựa trên định luật quán tính Sylvester và đưa $(G)$ về chuẩn tắc.',
    approach: 'Câu (a): khai thác tính chất bắc cầu & đối xứng của quan hệ tương đương afin cùng sự duy nhất của dạng chuẩn tắc (định luật quán tính Sylvester). Câu (b): gom $(x + 2y)^2 - 2(x + 2y) = (x + 2y - 1)^2 - 1 = 0$!',
    steps: [
      'Câu (a) chiều ($\\Leftarrow$): hai siêu mặt cùng loại cùng đưa được về chung 1 phương trình chuẩn tắc $\\mathcal{C}$ qua $f, g \\in \\mathbf{GA}$, suy ra $g^{-1}\\circ f$ biến $(S_1)$ thành $(S_2)$.',
      'Câu (a) chiều ($\\Rightarrow$): nếu $h \\in \\mathbf{GA}$ biến $(S_1)$ thành $(S_2)$, ma trận bậc hai mới $A_2 = B^* A_1 B$ đồng dạng (tương đẳng) với $A_1$ nên bất biến $(r, k, \\text{dạng I/II/III})$.',
      'Câu (b): hoàn thành bình phương theo $x + 2y$ để thu được $X_1^2 - 1 = 0$ — cặp đường thẳng thực song song!'
    ],
    pitfalls: [
      'Trong câu (a), chiều thuận cần nêu rõ tính bất biến của hạng $r$ và chỉ số quán tính theo định luật Sylvester (hoặc tính duy nhất của phân loại chuẩn tắc).'
    ],
    hints: [
      '$x^2 + 4xy + 4y^2 - 2x - 4y = (x + 2y)^2 - 2(x + 2y) = (x + 2y - 1)^2 - 1$.'
    ],
    solution: '<p><strong>a)</strong> Hai siêu mặt bậc hai $(S_1), (S_2)$ gọi là <em>cùng loại</em> nếu chúng có cùng dạng chuẩn tắc (cùng loại I, II hoặc III và cùng cặp tham số $(r, k)$ — xét cả trường hợp tương đương $k \\leftrightarrow r - k$ ở dạng II).</p><ul><li><strong>Chiều đảo ($\\Leftarrow$):</strong> Giả sử $(S_1)$ và $(S_2)$ cùng thuộc một loại, tức tồn tại các phép biến đổi mục tiêu afin $f, g$ đưa phương trình của cả $(S_1)$ và $(S_2)$ về cùng một phương trình chuẩn tắc $\\mathcal{C}$. Khi đó phép biến đổi afin hợp thành $g^{-1} \\circ f$ biến $(S_1)$ thành $(S_2)$, nên chúng tương đương afin.</li><li><strong>Chiều thuận ($\\Rightarrow$):</strong> Giả sử tồn tại phép biến đổi afin $h$ biến $(S_1)$ thành $(S_2)$. Nếu $f_1$ đưa $(S_1)$ về phương trình chuẩn tắc $\\mathcal{C}_1$, thì $f_1 \\circ h^{-1}$ đưa $(S_2)$ về đúng $\\mathcal{C}_1$. Vì các bộ bất biến $(r, k)$ và tính suy biến (I, II, III) không đổi dưới phép biến đổi afin (do định luật quán tính Sylvester cho phép tương đẳng ma trận $B^*AB$ và tính bất biến của hạng ma trận mở rộng $\\tilde{A}$), nên $(S_2)$ bắt buộc cùng loại với $(S_1)$.</li></ul><p><strong>b)</strong> Biến đổi phương trình đường bậc hai $(G)$:</p>$$x^2 + 4xy + 4y^2 - 2x - 4y = 0 \\iff (x + 2y)^2 - 2(x + 2y) = 0 \\iff (x + 2y - 1)^2 - 1 = 0.$$<p>Đặt phép đổi mục tiêu afin $\\begin{cases} X_1 = x + 2y - 1 \\\\ X_2 = y \\end{cases}$ (định thức $\\det = 1 \\neq 0$), ta thu được dạng chuẩn tắc afin:</p>$$X_1^2 - 1 = 0.$$<p><strong>Kết luận:</strong> $(G)$ thuộc dạng chuẩn tắc I ($r = 1, k = 1$), là <strong>cặp đường thẳng thực song song</strong> (cụ thể $x + 2y = 0$ và $x + 2y - 2 = 0$).</p>'
  },

  /* ===================== BỘ BT 3: PHÉP DỜI, ĐỒNG DẠNG & TT (3 CÂU) ===================== */
  {
    id: 'az-bt3-1',
    setId: 'bt-phep-doi',
    code: 'Bộ BT3 · Câu 1',
    chapter: 2,
    lessonId: '2.6',
    format: 'calc',
    level: 'basic',
    title: 'Nhận dạng phép dời hình loại $2$ &amp; phân tích đối xứng trượt trong $\\mathbb{E}^2$',
    source: 'Azota · Bộ BT 3',
    origImages: ['assets/azota/bt-phep-doi-dong-dang.png'],
    statement: '<p>Trong mặt phẳng Euclid $\\mathbb{E}^2$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2\\}$ cho phép biến đổi Affine $f$ có phương trình:</p>$$\\begin{cases} x\'_1 = -x_1 - 2 \\\\ x\'_2 = x_2 + 5. \\end{cases}$$<p>a) Chứng minh $f$ là một phép dời hình loại $2$. Phép biến đổi $f$ có điểm kép hay không?</p><p>b) Phân tích $f$ thành tích của một phép đối xứng trục $S_\\Delta$ và một phép tịnh tiến $T_{\\vec{v}}$ (chỉ rõ phương trình của trục $\\Delta$ và tọa độ của vector $\\vec{v}$).</p>',
    quickCheck: null,
    thinking: 'Kiểm chứng phép dời hình loại 2 ($B^TB=I, \\det B=-1$), xét điểm kép và tách $f = T_{\\vec{v}} \\circ S_\\Delta$ (đối xứng trượt).',
    approach: 'Viết $f$ dưới dạng $[x\'] = B[x] + [b]$ với $B = \\operatorname{diag}(-1, 1)$. Giải $f(M)=M$ xem có điểm kép không, rồi tách thẳng thành $S_\\Delta(x_1, x_2) = (-x_1 - 2, x_2)$ và $T_{\\vec{v}}(x_1, x_2) = (x_1, x_2 + 5)$!',
    steps: [
      'Kiểm tra $B^T B = I_2$ và $\\det B = -1 \\implies f$ là phép dời hình loại 2.',
      'Giải hệ $x_1 = -x_1 - 2, x_2 = x_2 + 5$ (vô nghiệm $0 = 5$) $\\implies$ không có điểm kép.',
      'Xác định trục đối xứng $\\Delta: x_1 = -1$ và vectơ trượt $\\vec{v} = (0, 5) \\parallel \\Delta$, kiểm tra $T_{\\vec{v}}\\circ S_\\Delta = S_\\Delta\\circ T_{\\vec{v}} = f$.'
    ],
    pitfalls: [
      'Khi phân tích chuẩn tắc đối xứng trượt, luôn kiểm tra thêm $\\vec{v}$ có **song song** trục $\\Delta$ không (nhờ vậy $T_{\\vec{v}}$ và $S_\\Delta$ giao hoán với nhau!).'
    ],
    hints: [
      'Trục đối xứng $\\Delta$ là tập trung điểm $\\frac{x_1 + x\'_1}{2} = -1$, tức $x_1 = -1$.'
    ],
    solution: '<p><strong>a)</strong> Phương trình ma trận của $f$ là $[x\'] = B[x] + [b]$ với $B = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ và $[b] = \\begin{pmatrix} -2 \\\\ 5 \\end{pmatrix}$.</p><ul><li>Ta có $B^T B = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I_2$ nên $f$ là phép dời hình;</li><li>$\\det B = (-1)\\cdot 1 - 0 = -1 < 0$ nên $f$ là <strong>phép dời hình loại $2$</strong> (đảo hướng).</li></ul><p>Tìm điểm kép $f(M) = M$: $\\begin{cases} -x_1 - 2 = x_1 \\\\ x_2 + 5 = x_2 \\end{cases} \\iff \\begin{cases} x_1 = -1 \\\\ 0 = 5 \\end{cases}$ (vô nghiệm!). Vậy <strong>$f$ không có điểm kép</strong> (chính là một phép đối xứng trượt).</p><p><strong>b)</strong> Xét đường thẳng $\\Delta: x_1 = -1$ và vectơ $\\vec{v} = (0, 5)$ (rõ ràng $\\vec{v}$ song song với trục $\\Delta$):</p><ul><li>Phép đối xứng trục $S_\\Delta: \\begin{cases} x\'_1 = -x_1 - 2 \\\\ x\'_2 = x_2; \\end{cases}$</li><li>Phép tịnh tiến $T_{\\vec{v}}: \\begin{cases} x\'\'_1 = x\'_1 \\\\ x\'\'_2 = x\'_2 + 5. \\end{cases}$</li></ul><p>Hợp thành: $T_{\\vec{v}} \\circ S_\\Delta (x_1, x_2) = (-x_1 - 2, x_2 + 5) = f(x_1, x_2)$, và cũng bằng $S_\\Delta \\circ T_{\\vec{v}}(x_1, x_2)$.</p>'
  },
  {
    id: 'az-bt3-2',
    setId: 'bt-phep-doi',
    code: 'Bộ BT3 · Câu 2',
    chapter: 2,
    lessonId: '2.8',
    format: 'proof',
    level: 'intermediate',
    title: 'Chứng minh phép đồng dạng $f$ của $\\mathbb{E}^n$ bảo toàn các loại góc &amp; tính vuông góc',
    source: 'Azota · Bộ BT 3',
    origImages: ['assets/azota/bt-phep-doi-dong-dang.png'],
    statement: '<p>Chứng tỏ rằng phép đồng dạng $f$ của $\\mathbb{E}^n$ bảo toàn góc giữa hai đường thẳng, góc giữa hai siêu phẳng, góc giữa đường thẳng và siêu phẳng, và biến hai cái phẳng vuông góc với nhau thành hai cái phẳng cũng vuông góc với nhau.</p>',
    quickCheck: null,
    thinking: 'Chứng minh mọi phép đồng dạng tỉ số $k > 0$ bảo toàn toàn bộ các loại góc và quan hệ trực giao trong $\\mathbf{E}^n$.',
    approach: 'Dùng tính chất cốt lõi của ánh xạ tuyến tính liên kết $\\vec{f}$: $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$ và $|\\vec{f}(\\vec{u})| = k|\\vec{u}|$ ($k > 0$). Do đó mọi tỉ số $\\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|}$ đều được bảo toàn nguyên vẹn (tử và mẫu đều nhân $k^2$)!',
    steps: [
      'Chứng minh $\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$ bằng đẳng thức phân cực, suy ra $\\cos(\\widehat{\\vec{f}(\\vec{u}), \\vec{f}(\\vec{v})}) = \\cos(\\widehat{\\vec{u}, \\vec{v}})$ và bảo toàn trực giao.',
      'Chứng minh $\\vec{f}$ biến bù vuông góc $\\vec{\\alpha}^\\perp$ thành $(\\vec{f}(\\vec{\\alpha}))^\\perp$, nên pháp tuyến của siêu phẳng ảnh chính là ảnh của pháp tuyến!',
      'Từ đó suy ra tức thì: góc 2 đường thẳng, góc 2 siêu phẳng, góc đường–siêu phẳng và tính vuông góc giữa 2 phẳng bất kì đều được bảo toàn.'
    ],
    pitfalls: [
      'Không được quên bước chứng minh $\\vec{f}(\\vec{n}) \\perp \\vec{f}(\\vec{H})$ cho siêu phẳng ảnh! Nếu không chứng minh điều này thì chưa thể lấy $\\vec{f}(\\vec{n})$ làm pháp tuyến của $f(H)$.'
    ],
    hints: [
      'Với $k > 0$: $\\frac{k^2(\\vec{u}\\cdot\\vec{v})}{(k|\\vec{u}|)(k|\\vec{v}|)} = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$.'
    ],
    solution: '<p>Giả sử $f$ là phép đồng dạng tỉ số $k > 0$ có ánh xạ tuyến tính liên kết $\\vec{f}$. Với mọi $\\vec{u}, \\vec{v} \\in \\mathbf{V}_E^n$, do $|\\vec{f}(\\vec{x})| = k|\\vec{x}|$, áp dụng đẳng thức phân cực:</p>$$\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = \\frac{1}{2}\\bigl(|\\vec{f}(\\vec{u}+\\vec{v})|^2 - |\\vec{f}(\\vec{u})|^2 - |\\vec{f}(\\vec{v})|^2\\bigr) = k^2(\\vec{u}\\cdot\\vec{v}).$$<p><strong>1. Bảo toàn góc giữa 2 vectơ &amp; tính trực giao:</strong></p>$$\\cos\\bigl(\\widehat{\\vec{f}(\\vec{u}), \\vec{f}(\\vec{v})}\\bigr) = \\frac{k^2(\\vec{u}\\cdot\\vec{v})}{k|\\vec{u}|\\cdot k|\\vec{v}|} = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|} = \\cos(\\widehat{\\vec{u}, \\vec{v}}).$$<p>Đặc biệt $\\vec{u} \\perp \\vec{v} \\iff \\vec{u}\\cdot\\vec{v} = 0 \\iff \\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{v}) = 0 \\iff \\vec{f}(\\vec{u}) \\perp \\vec{f}(\\vec{v})$.</p><p><strong>2. Bảo toàn bù vuông góc &amp; vectơ pháp tuyến:</strong> Với mọi phẳng $\\alpha$, vì $\\vec{f}$ là song ánh bảo toàn trực giao và bảo toàn số chiều nên $\\vec{f}(\\vec{\\alpha}^\\perp) = \\bigl(\\vec{f}(\\vec{\\alpha})\\bigr)^\\perp$. Do đó nếu $\\vec{n}$ là pháp tuyến của siêu phẳng $H$ thì $\\vec{f}(\\vec{n})$ là pháp tuyến của siêu phẳng $f(H)$.</p><p><strong>3. Suy ra cả 4 kết luận:</strong></p><ul><li><em>Hai đường thẳng $d_1, d_2$:</em> $\\cos\\widehat{(f(d_1), f(d_2))} = \\frac{|\\vec{f}(\\vec{u}_1)\\cdot\\vec{f}(\\vec{u}_2)|}{|\\vec{f}(\\vec{u}_1)||\\vec{f}(\\vec{u}_2)|} = \\frac{|\\vec{u}_1\\cdot\\vec{u}_2|}{|\\vec{u}_1||\\vec{u}_2|} = \\cos\\widehat{(d_1, d_2)}$.</li><li><em>Hai siêu phẳng $H_1, H_2$:</em> góc bằng góc hai pháp tuyến $\\vec{n}_1, \\vec{n}_2$ nên cũng được bảo toàn nguyên vẹn.</li><li><em>Đường thẳng $d$ và siêu phẳng $H$:</em> $\\sin\\widehat{(f(d), f(H))} = \\frac{|\\vec{f}(\\vec{u})\\cdot\\vec{f}(\\vec{n})|}{|\\vec{f}(\\vec{u})||\\vec{f}(\\vec{n})|} = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|} = \\sin\\widehat{(d, H)}$.</li><li><em>Hai phẳng $\\alpha, \\beta$ vuông góc:</em> $\\vec{\\alpha} \\subset \\vec{\\beta}^\\perp$ (hoặc ngược lại) $\\implies \\vec{f}(\\vec{\\alpha}) \\subset \\vec{f}(\\vec{\\beta}^\\perp) = \\bigl(\\vec{f}(\\vec{\\beta})\\bigr)^\\perp \\implies f(\\alpha) \\perp f(\\beta)$.</li></ul>'
  },
  {
    id: 'az-bt3-3',
    setId: 'bt-phep-doi',
    code: 'Bộ BT3 · Câu 3',
    chapter: 2,
    lessonId: '2.8',
    format: 'calc',
    level: 'basic',
    title: 'Xác định phép biến đổi tuyến tính $\\varphi$ trên $V_E^3$ từ ảnh $3$ vectơ',
    source: 'Azota · Bộ BT 3',
    origImages: ['assets/azota/bt-phep-doi-dong-dang.png'],
    statement: '<p>Trong $V_E^3$ với cơ sở trực chuẩn cho các vector:</p>$$\\vec{a}_1 = (1, -2, 0), \\qquad \\vec{a}_2 = (3, 1, 0), \\qquad \\vec{a}_3 = (3, 1, 1)$$<p>$$\\vec{a}\'_1 = (-2, -4, 0), \\qquad \\vec{a}\'_2 = (-6, 2, 0), \\qquad \\vec{a}\'_3 = (-6, 2, 2).$$<p>Xác định phép biến đổi tuyến tính $\\varphi$ sao cho $\\varphi(\\vec{a}_1) = \\vec{a}\'_1$, $\\varphi(\\vec{a}_2) = \\vec{a}\'_2$, $\\varphi(\\vec{a}_3) = \\vec{a}\'_3$. <em>(Ghi chú: ảnh gốc ghi ký hiệu tắt $\\varphi(\\vec{a})=\\vec{a}\', \\varphi(\\vec{b})=\\vec{b}\', \\varphi(\\vec{c})=\\vec{c}\'$ tương ứng với $\\vec{a}_1, \\vec{a}_2, \\vec{a}_3$.)</em></p>',
    quickCheck: null,
    thinking: 'Tìm ma trận và biểu thức tọa độ của ánh xạ tuyến tính $\\varphi$ xác định trên một cơ sở của $V_E^3$.',
    approach: 'Nhìn nhanh cặp tọa độ: mọi vectơ ảnh đều có công thức $\\vec{a}\'_i = (-2x_i,\\; 2y_i,\\; 2z_i)$! Ta có thể chứng minh chuẩn xác bằng $M = A\' A^{-1}$ và nhận xét thêm $\\varphi$ là phép đồng dạng nghịch tỉ số $2$!',
    steps: [
      'Xếp $\\vec{a}_1, \\vec{a}_2, \\vec{a}_3$ làm 3 cột ma trận $A$, kiểm tra $\\det A = 7 \\neq 0$ (là cơ sở nên $\\varphi$ duy nhất).',
      'Xếp $\\vec{a}\'_1, \\vec{a}\'_2, \\vec{a}\'_3$ làm 3 cột ma trận $A\'$, tính $M = A\' A^{-1}$.',
      'Viết biểu thức tọa độ $\\varphi(x_1, x_2, x_3)$ và nhận xét tính chất hình học.'
    ],
    pitfalls: [
      'Nhớ dùng phép nhân $M = A\'A^{-1}$ (xếp vectơ theo **cột**), không đảo nhầm thứ tự $A^{-1}A\'$!'
    ],
    hints: [
      'So sánh $(1, -2, 0) \\mapsto (-2, -4, 0)$ và $(3, 1, 1) \\mapsto (-6, 2, 2)$ — thấy ngay quy luật dấu của $x_1$!'
    ],
    solution: '<p>Xếp các vectơ thành cột của hai ma trận $A$ và $A\'$:</p>$$A = \\begin{pmatrix} 1 & 3 & 3 \\\\ -2 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix}, \\qquad A\' = \\begin{pmatrix} -2 & -6 & -6 \\\\ -4 & 2 & 2 \\\\ 0 & 0 & 2 \\end{pmatrix}.$$<p>Ta có $\\det A = 1\\cdot(1\\cdot 1 - (-2)\\cdot 3) = 7 \\neq 0$, nên $\\{\\vec{a}_1, \\vec{a}_2, \\vec{a}_3\\}$ là một cơ sở của $V_E^3$ và phép biến đổi tuyến tính $\\varphi$ tồn tại duy nhất.</p><p>Tìm ma trận $M$ của $\\varphi$ trong cơ sở trực chuẩn ban đầu qua $MA = A\' \\implies M = A\'A^{-1}$. Nhận thấy ngay:</p>$$A\' = \\begin{pmatrix} -2 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix} \\begin{pmatrix} 1 & 3 & 3 \\\\ -2 & 1 & 1 \\\\ 0 & 0 & 1 \\end{pmatrix} \\implies M = \\begin{pmatrix} -2 & 0 & 0 \\\\ 0 & 2 & 0 \\\\ 0 & 0 & 2 \\end{pmatrix}.$$<p>Vậy biểu thức tọa độ của phép biến đổi tuyến tính $\\varphi$ là:</p>$$\\varphi(x_1, x_2, x_3) = (-2x_1,\\; 2x_2,\\; 2x_3).$$<p><em>Nhận xét hình học:</em> $M^T M = 4I_3$ và $\\det M = -8 < 0$, nên $\\varphi$ là một <strong>phép đồng dạng tuyến tính loại $2$ (đảo hướng)</strong> tỉ số $k = 2$ — hợp thành của phép đối xứng qua mặt phẳng $Ox_2x_3$ và phép vị tự tâm $O$ tỉ số $2$.</p>'
  }
];
