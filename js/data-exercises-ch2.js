window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};

/* =========================================================
   §2.1 — Tích vô hướng, Tích có hướng & Tích hỗn hợp
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.1'] = [
  {
    id: 'prac-2.1-1',
    level: 'basic',
    title: 'Diện tích hình bình hành bằng tích có hướng trong $\\mathbf{V}_E^3$',
    source: 'SGK Bài 2.3',
    statement: 'Trong không gian vectơ Ơclit $\\mathbf{V}_E^3$ đối với một cơ sở trực chuẩn, cho hai vectơ $\\vec{a} = (8, 4, 1)$ và $\\vec{b} = (2, -3, 1)$. Tính diện tích hình bình hành dựng trên hai vectơ $\\vec{a}$ và $\\vec{b}$.',
    quickCheck: {
      placeholder: 'VD: sqrt(1109)',
      accept: ['sqrt(1109)', 'can(1109)'],
      displayAnswer: '$\\sqrt{1109}$'
    },
    hints: [
      'Diện tích hình bình hành dựng trên $\\vec{a}, \\vec{b}$ trong $\\mathbf{V}_E^3$ bằng mô-đun tích có hướng $|\\vec{a} \\wedge \\vec{b}|$.',
      'Kiểm tra lại bằng đẳng thức Lagrange: $|\\vec{a} \\wedge \\vec{b}|^2 = \\vec{a}^2\\vec{b}^2 - (\\vec{a}\\cdot\\vec{b})^2$.'
    ],
    solution: '<p>Trong cơ sở trực chuẩn của $\\mathbf{V}_E^3$, tọa độ tích có hướng $\\vec{a} \\wedge \\vec{b}$ là:</p>' +
      '$$\\vec{a} \\wedge \\vec{b} = \\left(\\begin{vmatrix} 4 & 1 \\\\ -3 & 1 \\end{vmatrix},\\ \\begin{vmatrix} 1 & 8 \\\\ 1 & 2 \\end{vmatrix},\\ \\begin{vmatrix} 8 & 4 \\\\ 2 & -3 \\end{vmatrix}\\right) = (7,\\ -6,\\ -32).$$' +
      '<p>Kiểm tra trực giao: $7\\cdot 8 + (-6)\\cdot 4 + (-32)\\cdot 1 = 0$ và $7\\cdot 2 + (-6)(-3) + (-32)\\cdot 1 = 0$ (đúng).</p>' +
      '<p>Vậy diện tích hình bình hành cần tìm là:</p>' +
      '$$S = |\\vec{a} \\wedge \\vec{b}| = \\sqrt{7^2 + (-6)^2 + (-32)^2} = \\sqrt{49 + 36 + 1024} = \\sqrt{1109}.$$'
  },
  {
    id: 'prac-2.1-2',
    level: 'basic',
    title: 'Tính tích hỗn hợp và xét hướng tam diện',
    source: 'SGK Bài 2.4',
    statement: 'Trong $\\mathbf{V}_E^3$ đối với cơ sở trực chuẩn, cho ba vectơ $\\vec{a} = (3, 1, 2)$, $\\vec{b} = (2, 7, 4)$ và $\\vec{c} = (1, 2, 1)$. Tính tích hỗn hợp $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c}$ và cho biết $(\\vec{a}, \\vec{b}, \\vec{c})$ là tam diện thuận hay tam diện nghịch.',
    quickCheck: {
      placeholder: 'Nhập giá trị tích hỗn hợp, VD: -7',
      accept: ['-7'],
      displayAnswer: '$-7$ (tam diện nghịch)'
    },
    hints: [
      'Tính $\\vec{a} \\wedge \\vec{b}$ trước rồi lấy tích vô hướng với $\\vec{c}$, hoặc tính trực tiếp định thức cấp $3$ gồm $3$ hàng là tọa độ $\\vec{a}, \\vec{b}, \\vec{c}$.',
      'Dấu của $(\\vec{a}, \\vec{b}, \\vec{c})$ quyết định hướng tam diện: dương là thuận, âm là nghịch.'
    ],
    solution: '<p>Trước hết ta tính tích có hướng $\\vec{a} \\wedge \\vec{b}$:</p>' +
      '$$\\vec{a} \\wedge \\vec{b} = \\left(\\begin{vmatrix} 1 & 2 \\\\ 7 & 4 \\end{vmatrix},\\ \\begin{vmatrix} 2 & 3 \\\\ 4 & 2 \\end{vmatrix},\\ \\begin{vmatrix} 3 & 1 \\\\ 2 & 7 \\end{vmatrix}\\right) = (-10,\\ -8,\\ 19).$$' +
      '<p>Suy ra tích hỗn hợp là:</p>' +
      '$$(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c} = (-10)\\cdot 1 + (-8)\\cdot 2 + 19\\cdot 1 = -10 - 16 + 19 = -7.$$' +
      '<p>Vì $(\\vec{a}, \\vec{b}, \\vec{c}) = -7 < 0$ nên bộ ba $(\\vec{a}, \\vec{b}, \\vec{c})$ lập thành một <strong>tam diện nghịch</strong>.</p>'
  },
  {
    id: 'prac-2.1-3',
    level: 'intermediate',
    title: 'Kiểm tra không thẳng hàng và tính diện tích tam giác trong $\\mathbf{E}^3$',
    source: 'SGK Bài 2.10',
    statement: 'Trong $\\mathbf{E}^3$ với hệ tọa độ trực chuẩn, cho ba điểm $A(3, 4, -1)$, $B(2, 0, 3)$ và $C(-3, 5, 4)$. Chứng tỏ $A, B, C$ không thẳng hàng và tính diện tích tam giác $ABC$.',
    quickCheck: {
      placeholder: 'VD: sqrt(1562)/2',
      accept: ['sqrt(1562)/2', 'can(1562)/2', '1/2sqrt(1562)', '0.5sqrt(1562)'],
      displayAnswer: '$\\frac{\\sqrt{1562}}{2}$'
    },
    hints: [
      'Tính $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$, sau đó tính tích có hướng $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$.',
      'Ba điểm $A, B, C$ không thẳng hàng $\\iff \\overrightarrow{AB} \\wedge \\overrightarrow{AC} \\neq \\vec{0}$, và $S_{\\triangle ABC} = \\frac{1}{2}|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}|$.'
    ],
    solution: '<p>Ta có $\\overrightarrow{AB} = (-1, -4, 4)$ và $\\overrightarrow{AC} = (-6, 1, 5)$. Tích có hướng của hai vectơ này là:</p>' +
      '$$\\overrightarrow{AB} \\wedge \\overrightarrow{AC} = \\left(\\begin{vmatrix} -4 & 4 \\\\ 1 & 5 \\end{vmatrix},\\ \\begin{vmatrix} 4 & -1 \\\\ 5 & -6 \\end{vmatrix},\\ \\begin{vmatrix} -1 & -4 \\\\ -6 & 1 \\end{vmatrix}\\right) = (-24,\\ -19,\\ -25).$$' +
      '<p>Vì $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} \\neq \\vec{0}$ nên $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ độc lập tuyến tính, suy ra $A, B, C$ không thẳng hàng.</p>' +
      '<p>Diện tích tam giác $ABC$ bằng:</p>' +
      '$$S_{\\triangle ABC} = \\frac{1}{2}|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}| = \\frac{1}{2}\\sqrt{(-24)^2 + (-19)^2 + (-25)^2} = \\frac{1}{2}\\sqrt{576 + 361 + 625} = \\frac{\\sqrt{1562}}{2}.$$'
  },
  {
    id: 'prac-2.1-4',
    level: 'intermediate',
    title: 'Tích kép có hướng và tích vô hướng của hai tích có hướng',
    source: 'SGK Bài 2.11',
    statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho các vectơ $\\vec{a} = (3, 0, -1)$, $\\vec{b} = (2, 4, 3)$, $\\vec{c} = (-1, 3, 2)$ và $\\vec{d} = (2, 0, 1)$. Tính $(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c}$ và $(\\vec{a} \\wedge \\vec{c}) \\cdot (\\vec{b} \\wedge \\vec{d})$.',
    quickCheck: {
      placeholder: 'Nhập giá trị (a∧c)·(b∧d), VD: -80',
      accept: ['-80'],
      displayAnswer: '$(\\vec{a}\\wedge\\vec{b})\\wedge\\vec{c} = (-58, -20, 1)$ và $(\\vec{a}\\wedge\\vec{c})\\cdot(\\vec{b}\\wedge\\vec{d}) = -80$'
    },
    hints: [
      'Có thể tính trực tiếp từng tích có hướng rồi đối chiếu bằng công thức $(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$.',
      'Với biểu thức thứ hai, có thể đối chiếu bằng đồng nhất thức $(\\vec{a}\\wedge\\vec{c})\\cdot(\\vec{b}\\wedge\\vec{d}) = (\\vec{a}\\cdot\\vec{b})(\\vec{c}\\cdot\\vec{d}) - (\\vec{a}\\cdot\\vec{d})(\\vec{c}\\cdot\\vec{b})$.'
    ],
    solution: '<p><strong>1. Tính $(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c}$:</strong></p>' +
      '<p>Ta có $\\vec{a} \\wedge \\vec{b} = (0\\cdot 3 - (-1)\\cdot 4,\\ (-1)\\cdot 2 - 3\\cdot 3,\\ 3\\cdot 4 - 0\\cdot 2) = (4, -11, 12)$.</p>' +
      '<p>Suy ra $(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c} = ((-11)\\cdot 2 - 12\\cdot 3,\\ 12(-1) - 4\\cdot 2,\\ 4\\cdot 3 - (-11)(-1)) = (-58, -20, 1)$.</p>' +
      '<p><em>Kiểm tra lại:</em> $\\vec{a}\\cdot\\vec{c} = -5$, $\\vec{b}\\cdot\\vec{c} = 16 \\Rightarrow -5(2,4,3) - 16(3,0,-1) = (-58, -20, 1)$ (chính xác).</p>' +
      '<p><strong>2. Tính $(\\vec{a} \\wedge \\vec{c}) \\cdot (\\vec{b} \\wedge \\vec{d})$:</strong></p>' +
      '<p>Ta tính $\\vec{a} \\wedge \\vec{c} = (3, -5, 9)$ và $\\vec{b} \\wedge \\vec{d} = (4, 4, -8)$. Do đó:</p>' +
      '$$(\\vec{a} \\wedge \\vec{c}) \\cdot (\\vec{b} \\wedge \\vec{d}) = 3\\cdot 4 + (-5)\\cdot 4 + 9\\cdot(-8) = 12 - 20 - 72 = -80.$$'
  },
  {
    id: 'prac-2.1-5',
    level: 'intermediate',
    title: 'Kiểm tra hệ trực giao và bổ sung cơ sở trực giao trong $\\mathbf{V}_E^4$',
    source: 'SGK Bài 2.2 & 2.8',
    statement: 'Trong $\\mathbf{V}_E^4$ đối với cơ sở trực chuẩn, cho ba vectơ $\\vec{a} = (1, 1, 1, 2)$, $\\vec{b} = (1, 2, 3, -3)$ và $\\vec{c} = (-7, 5, 0, 1)$. Chứng minh $\\vec{a} \\perp \\vec{b}$, $\\vec{b} \\perp \\vec{c}$, $\\vec{c} \\perp \\vec{a}$ và tìm một vectơ $\\vec{d} \\neq \\vec{0}$ để $\\{\\vec{a}, \\vec{b}, \\vec{c}, \\vec{d}\\}$ tạo thành một cơ sở trực giao của $\\mathbf{V}_E^4$.',
    quickCheck: null,
    hints: [
      'Kiểm tra từng tích vô hướng $\\vec{a}\\cdot\\vec{b}$, $\\vec{b}\\cdot\\vec{c}$ và $\\vec{c}\\cdot\\vec{a}$ đều bằng $0$.',
      'Đặt $\\vec{d} = (x, y, z, t)$ và giải hệ ba phương trình $\\vec{a}\\cdot\\vec{d} = 0,\\ \\vec{b}\\cdot\\vec{d} = 0,\\ \\vec{c}\\cdot\\vec{d} = 0$.'
    ],
    solution: '<p><strong>1. Chứng minh trực giao từng đôi:</strong></p>' +
      '<p>$\\vec{a}\\cdot\\vec{b} = 1\\cdot 1 + 1\\cdot 2 + 1\\cdot 3 + 2(-3) = 6 - 6 = 0 \\Rightarrow \\vec{a} \\perp \\vec{b}$.</p>' +
      '<p>$\\vec{b}\\cdot\\vec{c} = 1(-7) + 2\\cdot 5 + 3\\cdot 0 + (-3)\\cdot 1 = -7 + 10 - 3 = 0 \\Rightarrow \\vec{b} \\perp \\vec{c}$.</p>' +
      '<p>$\\vec{c}\\cdot\\vec{a} = (-7)\\cdot 1 + 5\\cdot 1 + 0\\cdot 1 + 1\\cdot 2 = -7 + 5 + 2 = 0 \\Rightarrow \\vec{c} \\perp \\vec{a}$.</p>' +
      '<p><strong>2. Bổ sung vectơ $\\vec{d}$:</strong> Gọi $\\vec{d} = (x, y, z, t)$ trực giao với cả $\\vec{a}, \\vec{b}, \\vec{c}$, ta có hệ:</p>' +
      '$$\\begin{cases} x + y + z + 2t = 0 \\\\ x + 2y + 3z - 3t = 0 \\\\ -7x + 5y + t = 0 \\end{cases}$$' +
      '<p>Trừ hai phương trình đầu được $y + 2z - 5t = 0 \\Rightarrow y = 5t - 2z$, thế vào phương trình đầu cho $x = z - 7t$. Thế vào phương trình thứ ba:</p>' +
      '$$-7(z - 7t) + 5(5t - 2z) + t = 0 \\iff -17z + 75t = 0 \\iff z = \\frac{75}{17}t.$$' +
      '<p>Chọn $t = 17$, ta thu được $z = 75$, $y = 85 - 150 = -65$, $x = 75 - 119 = -44$, tức $\\vec{d} = (-44, -65, 75, 17)$. Vì bốn vectơ khác $\\vec{0}$ đôi một trực giao nên $\\{\\vec{a}, \\vec{b}, \\vec{c}, \\vec{d}\\}$ là một cơ sở trực giao của $\\mathbf{V}_E^4$.</p>'
  },
  {
    id: 'prac-2.1-6',
    level: 'advanced',
    title: 'Đẳng thức Euler cho bốn điểm và trực tâm tam giác',
    source: 'SGK Bài 2.15',
    statement: 'Trong không gian Ơclit $\\mathbf{E}^n$ ($n \\ge 2$) cho bốn điểm $A, B, C, D$ tùy ý. Chứng minh đẳng thức: $$\\overrightarrow{AB}\\cdot\\overrightarrow{CD} + \\overrightarrow{AC}\\cdot\\overrightarrow{DB} + \\overrightarrow{AD}\\cdot\\overrightarrow{BC} = 0.$$ Từ đẳng thức trên hãy suy ra định lí đồng quy của ba đường cao trong một tam giác.',
    quickCheck: null,
    hints: [
      'Đưa các vectơ $\\overrightarrow{CD}, \\overrightarrow{DB}, \\overrightarrow{BC}$ về chung gốc $A$ bằng quy tắc Chasles.',
      'Nếu $D$ là giao điểm hai đường cao hạ từ $A$ và $B$ của $\\triangle ABC$, hai số hạng đầu sẽ bằng $0$.'
    ],
    solution: '<p><strong>1. Chứng minh đẳng thức:</strong> Đưa các vectơ về gốc $A$: $\\overrightarrow{CD} = \\overrightarrow{AD} - \\overrightarrow{AC}$, $\\overrightarrow{DB} = \\overrightarrow{AB} - \\overrightarrow{AD}$, $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$. Khi đó vế trái bằng:</p>' +
      '$$\\overrightarrow{AB}\\cdot(\\overrightarrow{AD} - \\overrightarrow{AC}) + \\overrightarrow{AC}\\cdot(\\overrightarrow{AB} - \\overrightarrow{AD}) + \\overrightarrow{AD}\\cdot(\\overrightarrow{AC} - \\overrightarrow{AB})$$' +
      '$$= (\\overrightarrow{AB}\\cdot\\overrightarrow{AD} - \\overrightarrow{AD}\\cdot\\overrightarrow{AB}) + (\\overrightarrow{AC}\\cdot\\overrightarrow{AB} - \\overrightarrow{AB}\\cdot\\overrightarrow{AC}) + (\\overrightarrow{AD}\\cdot\\overrightarrow{AC} - \\overrightarrow{AC}\\cdot\\overrightarrow{AD}) = 0.$$' +
      '<p><strong>2. Suy ra đồng quy ba đường cao trong $\\triangle ABC$:</strong></p>' +
      '<p>Trong mặt phẳng chứa $\\triangle ABC$, hai đường cao hạ từ $A$ và $B$ không song song (vì $BC$ và $AC$ cắt nhau) nên cắt nhau tại một điểm $H$. Khi đó $HA \\perp BC$ và $HB \\perp CA$, tức $\\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0$ và $\\overrightarrow{BH}\\cdot\\overrightarrow{CA} = \\overrightarrow{AC}\\cdot\\overrightarrow{HB} = 0$.</p>' +
      '<p>Áp dụng đẳng thức vừa chứng minh cho bộ bốn điểm $A, B, C, H$:</p>' +
      '$$\\overrightarrow{AB}\\cdot\\overrightarrow{CH} + \\overrightarrow{AC}\\cdot\\overrightarrow{HB} + \\overrightarrow{AH}\\cdot\\overrightarrow{BC} = 0 \\implies \\overrightarrow{AB}\\cdot\\overrightarrow{CH} = 0 \\implies CH \\perp AB.$$' +
      '<p>Vậy $H$ nằm trên đường cao thứ ba hạ từ $C$, suy ra ba đường cao của $\\triangle ABC$ đồng quy.</p>'
  }
];

/* =========================================================
   §2.2 — Không gian Ơclit E^n
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.2'] = [
  {
    id: 'prac-2.2-1',
    level: 'basic',
    title: 'Độ dài đường trung tuyến trong không gian $\\mathbf{E}^n$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong không gian Ơclit $\\mathbf{E}^n$, cho tam giác $ABC$ có $AB = 5$, $AC = 7$, $BC = 8$. Gọi $M$ là trung điểm của cạnh $BC$. Dùng phép tính tích vô hướng, tính độ dài đường trung tuyến $AM$.',
    quickCheck: {
      placeholder: 'VD: sqrt(21)',
      accept: ['sqrt(21)', 'can(21)'],
      displayAnswer: '$\\sqrt{21}$'
    },
    hints: [
      'Biểu diễn $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$ và $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB}$.',
      'Tính $4AM^2 = (\\overrightarrow{AB} + \\overrightarrow{AC})^2$ và $BC^2 = (\\overrightarrow{AC} - \\overrightarrow{AB})^2$ rồi cộng lại.'
    ],
    solution: '<p>Vì $M$ là trung điểm của $BC$ nên $\\overrightarrow{AM} = \\frac{1}{2}(\\overrightarrow{AB} + \\overrightarrow{AC})$. Ta có:</p>' +
      '$$4AM^2 = (\\overrightarrow{AB} + \\overrightarrow{AC})^2 = AB^2 + AC^2 + 2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}.$$' +
      '<p>Mặt khác, $BC^2 = (\\overrightarrow{AC} - \\overrightarrow{AB})^2 = AB^2 + AC^2 - 2\\overrightarrow{AB}\\cdot\\overrightarrow{AC}$. Cộng hai đẳng thức theo vế:</p>' +
      '$$4AM^2 + BC^2 = 2(AB^2 + AC^2) \\implies AM^2 = \\frac{2(AB^2 + AC^2) - BC^2}{4}.$$' +
      '<p>Thay số $AB = 5, AC = 7, BC = 8$:</p>' +
      '$$AM^2 = \\frac{2(25 + 49) - 64}{4} = \\frac{148 - 64}{4} = \\frac{84}{4} = 21 \\implies AM = \\sqrt{21}.$$'
  },
  {
    id: 'prac-2.2-2',
    level: 'basic',
    title: 'Độ dài đường chéo hình lập phương n chiều',
    source: 'SGK Bài 2.30',
    statement: 'Tìm độ dài đường chéo của hình lập phương $n$-chiều cạnh $a > 0$ trong không gian Ơclit $\\mathbf{E}^n$. Áp dụng tính độ dài đường chéo khi $n = 4$ và $a = 3$.',
    quickCheck: {
      placeholder: 'Nhập kết quả áp dụng khi n=4, a=3',
      accept: ['6'],
      displayAnswer: '$a\\sqrt{n}$ (khi $n=4, a=3$ kết quả là $6$)'
    },
    hints: [
      'Hình lập phương $n$-chiều cạnh $a$ được xác định bởi điểm gốc $A_0$ và $n$ vectơ cạnh $\\vec{u}_1, \\dots, \\vec{u}_n$ đôi một trực giao có độ dài bằng $a$.',
      'Đường chéo chính nối hai đỉnh đối diện ứng với vectơ $\\vec{d} = \\vec{u}_1 + \\vec{u}_2 + \\dots + \\vec{u}_n$.'
    ],
    solution: '<p>Giả sử hình lập phương $n$-chiều cạnh $a$ dựng từ gốc $A_0$ và $n$ vectơ cạnh $\\vec{u}_1, \\dots, \\vec{u}_n$ thỏa mãn $|\\vec{u}_i| = a$ và $\\vec{u}_i \\cdot \\vec{u}_j = 0$ với mọi $i \\neq j$.</p>' +
      '<p>Một đường chéo của hình lập phương nối hai đỉnh đối diện $P = A_0 + \\sum_{i=1}^n \\varepsilon_i \\vec{u}_i$ và $Q = A_0 + \\sum_{i=1}^n (1 - \\varepsilon_i)\\vec{u}_i$ (với $\\varepsilon_i \\in \\{0, 1\\}$), nên $\\overrightarrow{PQ} = \\sum_{i=1}^n \\pm \\vec{u}_i$. Bình phương độ dài đường chéo là:</p>' +
      '$$|\\overrightarrow{PQ}|^2 = \\sum_{i=1}^n |\\vec{u}_i|^2 + 2\\sum_{1 \\le i < j \\le n} (\\pm 1)(\\pm 1)\\vec{u}_i\\cdot\\vec{u}_j = n a^2.$$' +
      '<p>Suy ra độ dài đường chéo là $d = a\\sqrt{n}$. Với $n = 4, a = 3$, độ dài đường chéo là $3\\sqrt{4} = 6$.</p>'
  },
  {
    id: 'prac-2.2-3',
    level: 'intermediate',
    title: 'Đoạn nối trung điểm hai cạnh đối của tứ diện trong $\\mathbf{E}^n$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong không gian Ơclit $\\mathbf{E}^n$, cho bốn điểm $A, B, C, D$. Gọi $M, N$ lần lượt là trung điểm của các đoạn $AB$ và $CD$. Biết $AB = 6$, $CD = 8$ và $AC^2 + AD^2 + BC^2 + BD^2 = 136$. Tính độ dài đoạn thẳng $MN$.',
    quickCheck: {
      placeholder: 'VD: 3',
      accept: ['3'],
      displayAnswer: '$3$'
    },
    hints: [
      'Áp dụng công thức đường trung tuyến hai lần: tính $MC^2 + MD^2$ trước, rồi tính $MN^2$ trong tam giác $MCD$.',
      'Hoặc dùng đồng nhất thức $4MN^2 = AC^2 + AD^2 + BC^2 + BD^2 - AB^2 - CD^2$.'
    ],
    solution: '<p>Ta có $M$ là trung điểm $AB$, suy ra trong $\\mathbf{E}^n$:</p>' +
      '$$MC^2 = \\frac{2(AC^2 + BC^2) - AB^2}{4}, \\qquad MD^2 = \\frac{2(AD^2 + BD^2) - AB^2}{4}.$$' +
      '<p>Tương tự, $N$ là trung điểm $CD$ nên:</p>' +
      '$$MN^2 = \\frac{2(MC^2 + MD^2) - CD^2}{4} = \\frac{AC^2 + AD^2 + BC^2 + BD^2 - AB^2 - CD^2}{4}.$$' +
      '<p>Thay số đã cho vào hệ thức trên:</p>' +
      '$$MN^2 = \\frac{136 - 6^2 - 8^2}{4} = \\frac{136 - 36 - 64}{4} = \\frac{36}{4} = 9 \\implies MN = 3.$$'
  },
  {
    id: 'prac-2.2-4',
    level: 'intermediate',
    title: 'Côsin chỉ phương của vectơ đơn vị trong $\\mathbf{V}_E^n$',
    source: 'SGK Bài 2.13',
    statement: 'Trong không gian vectơ Ơclit $\\mathbf{V}_E^n$ đã chọn một cơ sở trực chuẩn $\\{\\vec{e}_1, \\vec{e}_2, \\dots, \\vec{e}_n\\}$. Đối với mỗi vectơ đơn vị $\\vec{e} \\in \\mathbf{V}_E^n$, đặt $\\alpha_i = (\\widehat{\\vec{e}, \\vec{e}_i})$ với $i = 1, \\dots, n$. Chứng minh rằng: $$\\vec{e} = \\sum_{i=1}^n (\\cos\\alpha_i)\\vec{e}_i \\quad \\text{và} \\quad \\sum_{i=1}^n \\cos^2\\alpha_i = 1.$$',
    quickCheck: null,
    hints: [
      'Khai triển $\\vec{e} = \\sum_{i=1}^n x_i \\vec{e}_i$ rồi lấy tích vô hướng hai vế với $\\vec{e}_k$.',
      'Sử dụng $|\\vec{e}| = |\\vec{e}_k| = 1$ để liên hệ $x_k = \\vec{e}\\cdot\\vec{e}_k$ với $\\cos\\alpha_k$.'
    ],
    solution: '<p>Vì $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ là một cơ sở của $\\mathbf{V}_E^n$, tồn tại duy nhất bộ số $(x_1, \\dots, x_n) \\in \\mathbb{R}^n$ sao cho $\\vec{e} = \\sum_{i=1}^n x_i \\vec{e}_i$.</p>' +
      '<p>Lấy tích vô hướng hai vế với $\\vec{e}_k$ và dùng tính trực chuẩn $\\vec{e}_i \\cdot \\vec{e}_k = \\delta_{ik}$, ta được:</p>' +
      '$$\\vec{e}\\cdot\\vec{e}_k = x_k.$$' +
      '<p>Mặt khác, theo định nghĩa góc giữa hai vectơ khác không (với $|\\vec{e}| = |\\vec{e}_k| = 1$):</p>' +
      '$$\\vec{e}\\cdot\\vec{e}_k = |\\vec{e}||\\vec{e}_k|\\cos\\alpha_k = \\cos\\alpha_k \\implies x_k = \\cos\\alpha_k.$$' +
      '<p>Do đó $\\vec{e} = \\sum_{i=1}^n (\\cos\\alpha_i)\\vec{e}_i$. Lấy bình phương độ dài hai vế trong cơ sở trực chuẩn:</p>' +
      '$$1 = |\\vec{e}|^2 = \\sum_{i=1}^n \\cos^2\\alpha_i.$$'
  },
  {
    id: 'prac-2.2-5',
    level: 'intermediate',
    title: 'Trang bị cấu trúc Ơclit lên không gian afin $\\mathbf{A}^n$',
    source: 'SGK Bài 2.41',
    statement: 'Cho không gian afin thực $n$-chiều $\\mathbf{A}^n$ ($n \\ge 1$) cùng một mục tiêu afin $\\mathcal{R} = \\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ cho trước. Chứng tỏ rằng luôn có thể biến $\\mathbf{A}^n$ trở thành một không gian Ơclit $n$-chiều sao cho $\\mathcal{R}$ trở thành một mục tiêu trực chuẩn.',
    quickCheck: null,
    hints: [
      'Gọi $\\mathbf{V}^n$ là không gian vectơ thực liên kết với $\\mathbf{A}^n$; ta cần định nghĩa một tích vô hướng trên $\\mathbf{V}^n$ theo cơ sở $\\{\\vec{e}_i\\}$.',
      'Kiểm tra $4$ tiên đề của tích vô hướng vừa định nghĩa và tính trực chuẩn của $\\mathcal{R}$.'
    ],
    solution: '<p>Với hai vectơ bất kì $\\vec{u} = \\sum_{i=1}^n u_i \\vec{e}_i$ và $\\vec{v} = \\sum_{i=1}^n v_i \\vec{e}_i$ thuộc không gian vectơ $\\mathbf{V}^n$ liên kết với $\\mathbf{A}^n$, ta định nghĩa phép toán:</p>' +
      '$$\\vec{u}\\cdot\\vec{v} = \\sum_{i=1}^n u_i v_i.$$' +
      '<p>Dễ thấy phép toán này thỏa mãn cả $4$ tiên đề tích vô hướng trên $\\mathbb{R}$:</p>' +
      '<p>1) Giao hoán: $\\vec{u}\\cdot\\vec{v} = \\sum u_i v_i = \\sum v_i u_i = \\vec{v}\\cdot\\vec{u}$.</p>' +
      '<p>2) Phân phối đối với phép cộng và 3) Thuần nhất đối với phép nhân vô hướng: suy ra trực tiếp từ tính tuyến tính của phép tổng hữu hạn.</p>' +
      '<p>4) Xác định dương: $\\vec{u}\\cdot\\vec{u} = \\sum_{i=1}^n u_i^2 \\ge 0$, và dấu bằng xảy ra $\\iff u_1 = \\dots = u_n = 0 \\iff \\vec{u} = \\vec{0}$.</p>' +
      '<p>Khi đó $\\mathbf{A}^n$ liên kết với không gian vectơ Ơclit $(\\mathbf{V}^n, \\cdot)$ trở thành không gian Ơclit $\\mathbf{E}^n$. Hơn nữa, theo định nghĩa trên, $\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$ với mọi $i, j$, nên $\\mathcal{R}$ chính là một mục tiêu trực chuẩn của $\\mathbf{E}^n$.</p>'
  },
  {
    id: 'prac-2.2-6',
    level: 'advanced',
    title: 'Bất đẳng thức tổng khoảng cách cho bốn điểm trong $\\mathbf{E}^n$',
    source: 'SGK Bài 2.16',
    statement: 'Chứng minh rằng với bốn điểm bất kì $A, B, C, D$ của không gian Ơclit $\\mathbf{E}^n$, ta luôn có bất đẳng thức: $$d(A,B) + d(C,D) + d(A,C) + d(B,D) \\ge d(A,D) + d(B,C).$$',
    quickCheck: null,
    hints: [
      'Áp dụng bất đẳng thức tam giác $d(X, Y) + d(Y, Z) \\ge d(X, Z)$ bốn lần một cách đối xứng cho $d(A,D)$ và $d(B,C)$.',
      'Cộng bốn bất đẳng thức lại và chia hai vế cho $2$.'
    ],
    solution: '<p>Áp dụng bất đẳng thức tam giác trong không gian Ơclit $\\mathbf{E}^n$, ta có bốn bất đẳng thức sau:</p>' +
      '$$d(A,B) + d(B,D) \\ge d(A,D)$$' +
      '$$d(A,C) + d(C,D) \\ge d(A,D)$$' +
      '$$d(A,B) + d(A,C) \\ge d(B,C)$$' +
      '$$d(B,D) + d(C,D) \\ge d(B,C)$$' +
      '<p>Cộng vế theo vế cả bốn bất đẳng thức trên:</p>' +
      '$$2\\big[d(A,B) + d(C,D) + d(A,C) + d(B,D)\\big] \\ge 2\\big[d(A,D) + d(B,C)\\big].$$' +
      '<p>Chia hai vế cho $2$, ta được điều phải chứng minh:</p>' +
      '$$d(A,B) + d(C,D) + d(A,C) + d(B,D) \\ge d(A,D) + d(B,C).$$'
  }
];

/* =========================================================
   §2.3 — Mục tiêu trực chuẩn & Khoảng cách d(M, N)
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.3'] = [
  {
    id: 'prac-2.3-1',
    level: 'basic',
    title: 'Khoảng cách giữa hai điểm trong $\\mathbf{E}^4$ trực chuẩn',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong không gian Ơclit $\\mathbf{E}^4$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3, \\vec{e}_4\\}$, cho hai điểm $A(1, -2, 3, 0)$ và $B(3, 0, 1, 2)$. Tính khoảng cách $d(A, B)$.',
    quickCheck: {
      placeholder: 'VD: 4',
      accept: ['4'],
      displayAnswer: '$4$'
    },
    hints: [
      'Tìm tọa độ vectơ $\\overrightarrow{AB} = (b_1 - a_1, b_2 - a_2, b_3 - a_3, b_4 - a_4)$.',
      'Trong mục tiêu trực chuẩn, $d(A, B) = \\sqrt{\\sum_{i=1}^4 (b_i - a_i)^2}$.'
    ],
    solution: '<p>Ta có $\\overrightarrow{AB} = (3 - 1,\\ 0 - (-2),\\ 1 - 3,\\ 2 - 0) = (2, 2, -2, 2)$.</p>' +
      '<p>Vì mục tiêu đã cho là trực chuẩn nên:</p>' +
      '$$d(A, B) = |\\overrightarrow{AB}| = \\sqrt{2^2 + 2^2 + (-2)^2 + 2^2} = \\sqrt{16} = 4.$$'
  },
  {
    id: 'prac-2.3-2',
    level: 'basic',
    title: 'Tính định thức Gram và độ dài qua cơ sở không trực chuẩn',
    source: 'SGK Bài 2.1b',
    statement: 'Trong $\\mathbf{V}_E^2$ cho hai vectơ $\\vec{a}_1, \\vec{a}_2$ có độ dài $|\\vec{a}_1| = 3$, $|\\vec{a}_2| = 4$ và góc $(\\widehat{\\vec{a}_1, \\vec{a}_2}) = 60^\\circ$. Hãy tính định thức ma trận Gram $\\det G(\\vec{a}_1, \\vec{a}_2)$ và độ dài vectơ $\\vec{u} = \\vec{a}_1 - 2\\vec{a}_2$.',
    quickCheck: {
      placeholder: 'Nhập giá trị det G, VD: 108',
      accept: ['108'],
      displayAnswer: '$\\det G = 108$ và $|\\vec{u}| = 7$'
    },
    hints: [
      'Tính $\\vec{a}_1 \\cdot \\vec{a}_2 = |\\vec{a}_1||\\vec{a}_2|\\cos 60^\\circ$.',
      'Lập ma trận Gram $G = \\begin{pmatrix} \\vec{a}_1^2 & \\vec{a}_1\\cdot\\vec{a}_2 \\\\ \\vec{a}_2\\cdot\\vec{a}_1 & \\vec{a}_2^2 \\end{pmatrix}$ và tính $|\\vec{u}|^2 = [1\\ \\ -2] G \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$.'
    ],
    solution: '<p>Ta có $\\vec{a}_1^2 = 9$, $\\vec{a}_2^2 = 16$ và $\\vec{a}_1\\cdot\\vec{a}_2 = 3\\cdot 4\\cdot \\cos 60^\\circ = 6$.</p>' +
      '<p>Ma trận Gram của hệ $\\{\\vec{a}_1, \\vec{a}_2\\}$ là:</p>' +
      '$$G = \\begin{pmatrix} 9 & 6 \\\\ 6 & 16 \\end{pmatrix} \\implies \\det G = 9\\cdot 16 - 6^2 = 144 - 36 = 108.$$' +
      '<p>Độ dài vectơ $\\vec{u} = \\vec{a}_1 - 2\\vec{a}_2$ thỏa:</p>' +
      '$$|\\vec{u}|^2 = \\vec{a}_1^2 - 4\\vec{a}_1\\cdot\\vec{a}_2 + 4\\vec{a}_2^2 = 9 - 24 + 64 = 49 \\implies |\\vec{u}| = 7.$$'
  },
  {
    id: 'prac-2.3-3',
    level: 'intermediate',
    title: 'Dựng hình vuông ABCD trong $\\mathbf{E}^3$ bằng trực giao và độ dài',
    source: 'SGK Bài 2.6',
    statement: 'Trong $\\mathbf{E}^3$ với hệ tọa độ trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, cho hai điểm $A(2, -1, 3)$, $B(1, 1, 5)$ và điểm $M_0\\left(\\frac{5}{2}, -3, 0\\right)$ thuộc mặt phẳng $(ABC)$ sao cho $ABCD$ là hình vuông. Tìm tọa độ các đỉnh $C$ và $D$ (nêu cả hai trường hợp; khi kiểm tra nhanh, nhập tọa độ điểm $C$ có hoành độ dương).',
    quickCheck: {
      placeholder: 'VD: (3,0,7)',
      accept: ['(3,0,7)', '3,0,7'],
      displayAnswer: '$C(3,0,7), D(4,-2,5)$ hoặc $C(-1,2,3), D(0,0,1)$'
    },
    hints: [
      'Vectơ $\\overrightarrow{BC} = \\overrightarrow{AD}$ nằm trong mặt phẳng $\\text{span}(\\overrightarrow{AB}, \\overrightarrow{AM_0})$, vuông góc với $\\overrightarrow{AB}$ và có độ dài bằng $AB$.',
      'Tìm $\\vec{u} = \\overrightarrow{AM_0} - \\lambda\\overrightarrow{AB}$ sao cho $\\vec{u}\\cdot\\overrightarrow{AB} = 0$, rồi chuẩn hóa độ dài bằng $AB = 3$.'
    ],
    solution: '<p>Ta có $\\overrightarrow{AB} = (-1, 2, 2)$, suy ra cạnh hình vuông $AB = \\sqrt{(-1)^2 + 2^2 + 2^2} = 3$. Đồng thời $\\overrightarrow{AM_0} = \\left(\\frac{1}{2}, -2, -3\\right)$.</p>' +
      '<p>Tìm vectơ $\\vec{u} = \\overrightarrow{AM_0} - \\lambda\\overrightarrow{AB}$ nằm trong phương mặt phẳng $(ABM_0)$ và vuông góc với $\\overrightarrow{AB}$:</p>' +
      '$$\\vec{u}\\cdot\\overrightarrow{AB} = 0 \\iff \\overrightarrow{AM_0}\\cdot\\overrightarrow{AB} - \\lambda|\\overrightarrow{AB}|^2 = 0 \\iff -\\frac{21}{2} - 9\\lambda = 0 \\iff \\lambda = -\\frac{7}{6}.$$' +
      '<p>Khi đó $\\vec{u} = \\left(\\frac{1}{2}, -2, -3\\right) + \\frac{7}{6}(-1, 2, 2) = \\left(-\\frac{2}{3}, \\frac{1}{3}, -\\frac{2}{3}\\right) = \\frac{1}{3}(-2, 1, -2)$.</p>' +
      '<p>Nhận xét $|(-2, 1, -2)| = \\sqrt{4+1+4} = 3 = AB$ và $(-2,1,-2)\\cdot(-1,2,2) = 0$. Vì $ABCD$ là hình vuông nên $\\overrightarrow{BC} = \\overrightarrow{AD} = \\pm(-2, 1, -2)$:</p>' +
      '<p>- Trường hợp 1: $\\overrightarrow{BC} = \\overrightarrow{AD} = (2, -1, 2) \\implies C(3, 0, 7),\\ D(4, -2, 5)$ (ở đây $x_C = 3 > 0$).</p>' +
      '<p>- Trường hợp 2: $\\overrightarrow{BC} = \\overrightarrow{AD} = (-2, 1, -2) \\implies C(-1, 2, 3),\\ D(0, 0, 1)$.</p>'
  },
  {
    id: 'prac-2.3-4',
    level: 'intermediate',
    title: 'Đổi tọa độ điểm giữa hai mục tiêu trực chuẩn trong $\\mathbf{E}^2$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^2$, cho hai mục tiêu trực chuẩn $\\mathcal{R} = \\{O; \\vec{e}_1, \\vec{e}_2\\}$ và $\\mathcal{R}\' = \\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$. Biết rằng đối với $\\mathcal{R}$ thì $O\'(2, -1)$, $\\vec{e}\'_1 = \\left(\\frac{3}{5}, \\frac{4}{5}\\right)$ và $\\vec{e}\'_2 = \\left(-\\frac{4}{5}, \\frac{3}{5}\\right)$. Tìm tọa độ của điểm $M(5, 3)$ (đối với $\\mathcal{R}$) trong mục tiêu mới $\\mathcal{R}\'$.',
    quickCheck: {
      placeholder: 'VD: (5,0)',
      accept: ['(5,0)', '5,0'],
      displayAnswer: '$(5, 0)$'
    },
    hints: [
      'Với mục tiêu trực chuẩn $\\mathcal{R}\'$, tọa độ của $M$ là $(x\'_1, x\'_2)$ với $x\'_i = \\overrightarrow{O\'M}\\cdot\\vec{e}\'_i$.',
      'Hoặc dùng công thức ma trận trực giao $[x\'] = A^T([x] - [x_{O\'}])$, trong đó các cột của $A$ là tọa độ $\\vec{e}\'_1, \\vec{e}\'_2$.'
    ],
    solution: '<p>Trong $\\mathcal{R}$, ta có $\\overrightarrow{O\'M} = (5 - 2,\\ 3 - (-1)) = (3, 4)$.</p>' +
      '<p>Vì $\\{\\vec{e}\'_1, \\vec{e}\'_2\\}$ là cơ sở trực chuẩn nên tọa độ $(x\'_1, x\'_2)$ của $M$ đối với $\\mathcal{R}\'$ là:</p>' +
      '$$x\'_1 = \\overrightarrow{O\'M}\\cdot\\vec{e}\'_1 = 3\\cdot\\frac{3}{5} + 4\\cdot\\frac{4}{5} = \\frac{9 + 16}{5} = 5,$$' +
      '$$x\'_2 = \\overrightarrow{O\'M}\\cdot\\vec{e}\'_2 = 3\\cdot\\left(-\\frac{4}{5}\\right) + 4\\cdot\\frac{3}{5} = \\frac{-12 + 12}{5} = 0.$$' +
      '<p>Vậy tọa độ của $M$ đối với $\\mathcal{R}\'$ là $(5, 0)$ (kiểm tra lại: $O\' + 5\\vec{e}\'_1 + 0\\vec{e}\'_2 = (2,-1) + (3,4) = (5,3)$).</p>'
  },
  {
    id: 'prac-2.3-5',
    level: 'advanced',
    title: 'Điều kiện cần và đủ det G > 0 để hệ vectơ độc lập tuyến tính',
    source: 'SGK Bài 2.1a',
    statement: 'Trong không gian vectơ Ơclit $\\mathbf{V}_E^n$, thành lập ma trận Gram $G = (\\vec{a}_i \\cdot \\vec{a}_j)_{n\\times n}$ từ hệ $n$ vectơ $\\{\\vec{a}_1, \\vec{a}_2, \\dots, \\vec{a}_n\\}$. Chứng minh rằng hệ vectơ đã cho độc lập tuyến tính khi và chỉ khi $\\det G > 0$.',
    quickCheck: null,
    hints: [
      'Chọn một cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ của $\\mathbf{V}_E^n$ và viết tọa độ các $\\vec{a}_i$ thành các cột của ma trận $P$.',
      'Biểu diễn $G = P^T P$ rồi lấy định thức $\\det G = (\\det P)^2$.'
    ],
    solution: '<p>Chọn một cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ của $\\mathbf{V}_E^n$. Gọi $P = (p_{ki})_{n\\times n}$ là ma trận có cột thứ $i$ là tọa độ của $\\vec{a}_i$ trong cơ sở trực chuẩn đó, tức $\\vec{a}_i = \\sum_{k=1}^n p_{ki}\\vec{e}_k$.</p>' +
      '<p>Khi đó với mọi $i, j \\in \\{1, \\dots, n\\}$:</p>' +
      '$$g_{ij} = \\vec{a}_i \\cdot \\vec{a}_j = \\sum_{k=1}^n p_{ki} p_{kj} = (P^T P)_{ij} \\implies G = P^T P.$$' +
      '<p>Lấy định thức hai vế ta thu được:</p>' +
      '$$\\det G = \\det(P^T P) = (\\det P^T)(\\det P) = (\\det P)^2 \\ge 0.$$' +
      '<p>Do đó: hệ $\\{\\vec{a}_1, \\dots, \\vec{a}_n\\}$ độc lập tuyến tính $\\iff \\operatorname{rank}(P) = n \\iff \\det P \\neq 0 \\iff (\\det P)^2 > 0 \\iff \\det G > 0$.</p>'
  },
  {
    id: 'prac-2.3-6',
    level: 'advanced',
    title: 'Hai mục tiêu trực chuẩn chung các điểm đơn vị trong $\\mathbf{E}^n$',
    source: 'SGK Bài 2.32',
    statement: 'Trong $\\mathbf{E}^n$ ($n \\ge 2$) cho hai mục tiêu trực chuẩn phân biệt $\\mathcal{R} = \\{E_0; E_1, \\dots, E_n\\}$ và $\\mathcal{R}\' = \\{E\'_0; E_1, \\dots, E_n\\}$ (tức cả $\\{\\overrightarrow{E_0E_i}\\}$ và $\\{\\overrightarrow{E\'_0E_i}\\}$ đều là cơ sở trực chuẩn, với $E\'_0 \\neq E_0$). Chứng minh đường thẳng $E_0E\'_0$ vuông góc với siêu phẳng chứa đơn hình $(E_1, \\dots, E_n)$ tại trọng tâm của đơn hình đó, và tìm tọa độ của $E\'_0$ đối với $\\mathcal{R}$.',
    quickCheck: null,
    hints: [
      'Đặt tọa độ của $E\'_0$ trong $\\mathcal{R}$ là $(x_1, \\dots, x_n)$ và sử dụng điều kiện $|\\overrightarrow{E\'_0E_i}|^2 = 1$ cho mỗi $i = 1, \\dots, n$.',
      'Suy ra $x_1 = \\dots = x_n = c$ và giải phương trình bậc hai cho $c \\neq 0$.'
    ],
    solution: '<p>Trong mục tiêu trực chuẩn $\\mathcal{R} = \\{E_0; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ với $\\vec{e}_i = \\overrightarrow{E_0E_i}$, điểm $E_i$ có tọa độ $(0, \\dots, 1, \\dots, 0)$ ($1$ ở vị trí thứ $i$). Gọi tọa độ của $E\'_0$ trong $\\mathcal{R}$ là $(x_1, \\dots, x_n)$.</p>' +
      '<p>Vì $\\mathcal{R}\'$ là mục tiêu trực chuẩn nên với mọi $i = 1, \\dots, n$, ta có $|\\overrightarrow{E\'_0 E_i}|^2 = 1$:</p>' +
      '$$(1 - x_i)^2 + \\sum_{k \\neq i} x_k^2 = 1 \\iff \\sum_{k=1}^n x_k^2 - 2x_i = 0 \\iff x_i = \\frac{1}{2}\\sum_{k=1}^n x_k^2.$$' +
      '<p>Vế phải không phụ thuộc vào $i$, suy ra $x_1 = x_2 = \\dots = x_n = c$. Thế trở lại ta được $2c = n c^2 \\iff c(nc - 2) = 0$. Do $E\'_0 \\neq E_0$ nên $c \\neq 0$, suy ra $c = \\frac{2}{n}$, tức:</p>' +
      '$$E\'_0\\left(\\frac{2}{n}, \\frac{2}{n}, \\dots, \\frac{2}{n}\\right).$$' +
      '<p>Thử lại trực tiếp: $\\overrightarrow{E\'_0 E_i}\\cdot\\overrightarrow{E\'_0 E_j} = \\sum_{k=1}^n c^2 - 2c = n\\frac{4}{n^2} - \\frac{4}{n} = 0$ ($i \\neq j$), nên tọa độ này thỏa mãn.</p>' +
      '<p>Trọng tâm của đơn hình $(E_1, \\dots, E_n)$ là $G\\left(\\frac{1}{n}, \\dots, \\frac{1}{n}\\right) = \\frac{1}{2}(E_0 + E\'_0)$, chính là trung điểm đoạn $E_0E\'_0$. Mặt khác siêu phẳng $(E_1, \\dots, E_n)$ có phương trình $\\sum_{i=1}^n x_i = 1$ với vectơ pháp tuyến $\\vec{n} = (1, 1, \\dots, 1)$ cùng phương với $\\overrightarrow{E_0E\'_0} = \\frac{2}{n}(1, 1, \\dots, 1)$. Vậy $E_0E\'_0$ vuông góc với siêu phẳng $(E_1, \\dots, E_n)$ tại trọng tâm $G$.</p>'
  }
];

/* =========================================================
   §2.4 — Các phẳng trong E^n, Bù vuông góc & Khoảng cách
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.4'] = [
  {
    id: 'prac-2.4-1',
    level: 'basic',
    title: 'Khoảng cách giữa hai mặt phẳng song song',
    source: 'SGK Bài 2.23',
    statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, tính khoảng cách giữa hai mặt phẳng song song $P: 2x_1 - x_2 + 2x_3 + 2 = 0$ và $P\': 4x_1 - 2x_2 + 4x_3 - 21 = 0$.',
    quickCheck: {
      placeholder: 'VD: 25/6',
      accept: ['25/6'],
      displayAnswer: '$\\frac{25}{6}$'
    },
    hints: [
      'Đưa hai phương trình về cùng một vectơ pháp tuyến $(2, -1, 2)$ bằng cách chia phương trình $P\'$ cho $2$.',
      'Với hai siêu phẳng song song $\\sum a_i x_i + b = 0$ và $\\sum a_i x_i + b\' = 0$, khoảng cách bằng $\\frac{|b - b\'|}{\\sqrt{\\sum a_i^2}}$.'
    ],
    solution: '<p>Chia hai vế phương trình của $P\'$ cho $2$, ta viết lại hai mặt phẳng với cùng vectơ pháp tuyến $\\vec{n} = (2, -1, 2)$:</p>' +
      '$$P: 2x_1 - x_2 + 2x_3 + 2 = 0, \\qquad P\': 2x_1 - x_2 + 2x_3 - \\frac{21}{2} = 0.$$' +
      '<p>Lấy một điểm $M_0 \\in P$ bất kì, khi đó $2x_1^0 - x_2^0 + 2x_3^0 = -2$, nên khoảng cách giữa $P$ và $P\'$ là:</p>' +
      '$$d(P, P\') = d(M_0, P\') = \\frac{\\left|2 - \\left(-\\frac{21}{2}\\right)\\right|}{\\sqrt{2^2 + (-1)^2 + 2^2}} = \\frac{\\frac{25}{2}}{3} = \\frac{25}{6}.$$'
  },
  {
    id: 'prac-2.4-2',
    level: 'basic',
    title: 'Tìm điểm đối xứng qua mặt phẳng và đường thẳng trong $\\mathbf{E}^3$',
    source: 'SGK Bài 2.24',
    statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, tìm điểm đối xứng của điểm $M(1, 2, 3)$ qua: a) mặt phẳng $(P): 2x_1 - 2x_2 + 5x_3 - 68 = 0$; b) đường thẳng $(d): x_1 - 8 = \\frac{x_2 - 11}{3} = -x_3 + 4$. (Khi kiểm tra nhanh, nhập tọa độ điểm đối xứng ở câu b).',
    quickCheck: {
      placeholder: 'VD: (9,2,11)',
      accept: ['(9,2,11)', '9,2,11'],
      displayAnswer: 'a) $\\left(\\frac{23}{3}, -\\frac{14}{3}, \\frac{59}{3}\\right)$; b) $(9, 2, 11)$'
    },
    hints: [
      'Tìm hình chiếu vuông góc $H$ của $M$ lên $(P)$ hoặc $(d)$, rồi dùng công thức trung điểm $M\' = 2H - M$.',
      'Ở câu (b), viết phương trình tham số của $(d)$ với vectơ chỉ phương $\\vec{u} = (1, 3, -1)$ và giải $\\overrightarrow{MK}\\cdot\\vec{u} = 0$.'
    ],
    solution: '<p><strong>a) Đối xứng qua mặt phẳng $(P)$:</strong></p>' +
      '<p>Đường thẳng qua $M(1,2,3)$ vuông góc với $(P)$ có tham số $H(1+2t,\\ 2-2t,\\ 3+5t)$. Thay vào $(P)$:</p>' +
      '$$2(1+2t) - 2(2-2t) + 5(3+5t) - 68 = 0 \\iff 33t - 55 = 0 \\iff t = \\frac{5}{3}.$$' +
      '<p>Suy ra $H\\left(\\frac{13}{3}, -\\frac{4}{3}, \\frac{34}{3}\\right)$ và điểm đối xứng là $M\' = 2H - M = \\left(\\frac{23}{3}, -\\frac{14}{3}, \\frac{59}{3}\\right)$.</p>' +
      '<p><strong>b) Đối xứng qua đường thẳng $(d)$:</strong></p>' +
      '<p>Đường thẳng $(d)$ đi qua $(8, 11, 4)$ có vectơ chỉ phương $\\vec{u} = (1, 3, -1)$, nên điểm $K \\in (d)$ có dạng $K(8+s,\\ 11+3s,\\ 4-s)$. Ta có $\\overrightarrow{MK} = (7+s,\\ 9+3s,\\ 1-s)$.</p>' +
      '<p>Điều kiện $\\overrightarrow{MK} \\perp \\vec{u}$ cho:</p>' +
      '$$(7+s)\\cdot 1 + (9+3s)\\cdot 3 + (1-s)(-1) = 0 \\iff 11s + 33 = 0 \\iff s = -3.$$' +
      '<p>Vậy $K = (5, 2, 7)$, suy ra điểm đối xứng là $M\'\' = 2K - M = (10-1,\\ 4-2,\\ 14-3) = (9, 2, 11)$.</p>'
  },
  {
    id: 'prac-2.4-3',
    level: 'intermediate',
    title: 'Khoảng cách điểm đến đường thẳng và giữa hai đường thẳng chéo nhau',
    source: 'SGK Bài 2.26 & 2.27a',
    statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn: a) Tính khoảng cách từ điểm $M(1, 3, 5)$ đến đường thẳng $d: \\begin{cases} 2x_1 + x_2 + x_3 - 1 = 0 \\\\ 3x_1 + x_2 + 2x_3 - 3 = 0 \\end{cases}$; b) Tính khoảng cách giữa hai đường thẳng $d_1: \\begin{cases} x_1 = 3+t \\\\ x_2 = 1-t \\\\ x_3 = 2-2t \\end{cases}$ và $d_2: \\begin{cases} x_1 = -u \\\\ x_2 = 2+3u \\\\ x_3 = 3u \\end{cases}$.',
    quickCheck: {
      placeholder: 'VD: sqrt(14)',
      accept: ['sqrt(14)', 'can(14)'],
      displayAnswer: 'Cả hai khoảng cách đều bằng $\\sqrt{14}$'
    },
    hints: [
      'Câu (a): tìm một điểm $A \\in d$ và vectơ chỉ phương $\\vec{u} = \\vec{n}_1 \\wedge \\vec{n}_2$, rồi tính $\\frac{|\\overrightarrow{AM} \\wedge \\vec{u}|}{|\\vec{u}|}$.',
      'Câu (b): dùng công thức $d(d_1, d_2) = \\frac{|(\\overrightarrow{A_1A_2}, \\vec{u}_1, \\vec{u}_2)|}{|\\vec{u}_1 \\wedge \\vec{u}_2|}$.'
    ],
    solution: '<p><strong>a) Khoảng cách từ $M$ đến $d$:</strong></p>' +
      '<p>Cho $x_3 = 0$ trong hệ phương trình của $d$, ta giải được $x_1 = 2, x_2 = -3$, suy ra điểm $A(2, -3, 0) \\in d$. Vectơ chỉ phương của $d$ là:</p>' +
      '$$\\vec{u} = (2, 1, 1) \\wedge (3, 1, 2) = (1, -1, -1).$$' +
      '<p>Với $\\overrightarrow{AM} = (-1, 6, 5)$, ta có $\\overrightarrow{AM} \\wedge \\vec{u} = (-1, 4, -5)$, nên:</p>' +
      '$$d(M, d) = \\frac{|\\overrightarrow{AM} \\wedge \\vec{u}|}{|\\vec{u}|} = \\frac{\\sqrt{1 + 16 + 25}}{\\sqrt{1 + 1 + 1}} = \\frac{\\sqrt{42}}{\\sqrt{3}} = \\sqrt{14}.$$' +
      '<p><strong>b) Khoảng cách giữa $d_1$ và $d_2$:</strong></p>' +
      '<p>Đường thẳng $d_1$ qua $A_1(3, 1, 2)$ với $\\vec{u}_1 = (1, -1, -2)$; $d_2$ qua $A_2(0, 2, 0)$ với $\\vec{u}_2 = (-1, 3, 3)$.</p>' +
      '<p>Ta tính $\\vec{u}_1 \\wedge \\vec{u}_2 = (3, -1, 2)$ và $\\overrightarrow{A_1A_2} = (-3, 1, -2)$. Vì $\\vec{u}_1 \\wedge \\vec{u}_2 \\neq \\vec{0}$ nên:</p>' +
      '$$d(d_1, d_2) = \\frac{|(\\vec{u}_1 \\wedge \\vec{u}_2) \\cdot \\overrightarrow{A_1A_2}|}{|\\vec{u}_1 \\wedge \\vec{u}_2|} = \\frac{|-9 - 1 - 4|}{\\sqrt{9 + 1 + 4}} = \\frac{14}{\\sqrt{14}} = \\sqrt{14}.$$'
  },
  {
    id: 'prac-2.4-4',
    level: 'intermediate',
    title: 'Đường vuông góc chung của mặt phẳng P và đường thẳng d trong $\\mathbf{E}^4$',
    source: 'SGK Bài 2.28',
    statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho mặt phẳng $(P)$ đi qua ba điểm $A(1,1,1,1)$, $B(2,2,0,0)$, $C(1,2,0,1)$ và đường thẳng $d$ đi qua hai điểm $D(1,1,1,2)$, $E(1,1,2,1)$. a) Chứng minh $(P)$ và $d$ chéo nhau hoàn toàn; b) Tìm đoạn vuông góc chung $HK$ ($H \\in P, K \\in d$) và tính độ dài của nó.',
    quickCheck: {
      placeholder: 'Nhập độ dài đoạn vuông góc chung, VD: 1/2',
      accept: ['1/2', '0.5'],
      displayAnswer: '$d(P, d) = \\frac{1}{2}$ với $H\\left(\\frac{3}{4},\\frac{3}{4},\\frac{5}{4},\\frac{5}{4}\\right)$, $K\\left(1,1,\\frac{3}{2},\\frac{3}{2}\\right)$'
    },
    hints: [
      'Tính $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{DE}, \\overrightarrow{AD}$ rồi xét định thức ma trận $4\\times 4$ tạo bởi $4$ vectơ đó.',
      'Tham số hóa $H = A + u\\overrightarrow{AB} + v\\overrightarrow{AC}$, $K = D + t\\overrightarrow{DE}$ và giải hệ $3$ phương trình $\\overrightarrow{HK}\\perp\\overrightarrow{AB},\\ \\overrightarrow{HK}\\perp\\overrightarrow{AC},\\ \\overrightarrow{HK}\\perp\\overrightarrow{DE}$.'
    ],
    solution: '<p><strong>a) Chứng minh $(P)$ và $d$ chéo nhau hoàn toàn:</strong></p>' +
      '<p>Ta có $\\overrightarrow{AB} = (1, 1, -1, -1)$, $\\overrightarrow{AC} = (0, 1, -1, 0)$, $\\overrightarrow{DE} = (0, 0, 1, -1)$ và $\\overrightarrow{AD} = (0, 0, 0, 1)$. Xét định thức:</p>' +
      '$$\\det \\begin{pmatrix} 1 & 1 & -1 & -1 \\\\ 0 & 1 & -1 & 0 \\\\ 0 & 0 & 1 & -1 \\\\ 0 & 0 & 0 & 1 \\end{pmatrix} = 1 \\neq 0.$$' +
      '<p>Do đó $4$ vectơ trên độc lập tuyến tính: suy ra $\\vec{P} \\cap \\vec{d} = \\{\\vec{0}\\}$ và $(P) \\cap d = \\emptyset$, tức $(P)$ và $d$ chéo nhau hoàn toàn.</p>' +
      '<p><strong>b) Đoạn vuông góc chung $HK$:</strong></p>' +
      '<p>Đặt $H = A + u\\overrightarrow{AB} + v\\overrightarrow{AC} = (1+u,\\ 1+u+v,\\ 1-u-v,\\ 1-u)$ và $K = D + t\\overrightarrow{DE} = (1,\\ 1,\\ 1+t,\\ 2-t)$. Khi đó $\\overrightarrow{HK} = (-u,\\ -u-v,\\ u+v+t,\\ 1+u-t)$.</p>' +
      '<p>Điều kiện trực giao với $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{DE}$ cho hệ:</p>' +
      '$$\\begin{cases} \\overrightarrow{HK}\\cdot\\overrightarrow{AB} = -4u - 2v - 1 = 0 \\\\ \\overrightarrow{HK}\\cdot\\overrightarrow{AC} = -2u - 2v - t = 0 \\\\ \\overrightarrow{HK}\\cdot\\overrightarrow{DE} = v + 2t - 1 = 0 \\end{cases}$$' +
      '<p>Từ phương trình (2) rút $t = -2u - 2v$, thay vào (3) được $-4u - 3v = 1$. Cộng với phương trình (1) ($4u + 2v = -1$) thu được $v = 0$, suy ra $u = -\\frac{1}{4}$ và $t = \\frac{1}{2}$.</p>' +
      '<p>Vậy $H\\left(\\frac{3}{4}, \\frac{3}{4}, \\frac{5}{4}, \\frac{5}{4}\\right)$, $K\\left(1, 1, \\frac{3}{2}, \\frac{3}{2}\\right)$, $\\overrightarrow{HK} = \\left(\\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4}\\right)$ và $d(P, d) = |\\overrightarrow{HK}| = \\frac{1}{2}$.</p>'
  },
  {
    id: 'prac-2.4-5',
    level: 'intermediate',
    title: 'Lập phương trình phẳng P và phẳng bù vuông góc Q trong $\\mathbf{E}^5$',
    source: 'SGK Bài 2.19',
    statement: 'Trong $\\mathbf{E}^5$ với mục tiêu trực chuẩn cho trước: a) Lập phương trình tổng quát của phẳng $P$ có số chiều bé nhất chứa hai điểm $A(1, 3, -1, 4, 5)$, $B(2, 3, -1, 4, 5)$ và chứa phương $\\vec{p} = (0, 1, 0, 0, 0)$; b) Lập phương trình tổng quát của phẳng $Q$ đi qua điểm $A$ và bù vuông góc với phẳng $P$.',
    quickCheck: null,
    hints: [
      'Phương $\\vec{P}$ là không gian con sinh bởi $\\overrightarrow{AB}$ và $\\vec{p}$.',
      'Phương $\\vec{Q}$ là phần bù vuông góc $\\vec{P}^\\perp$ trong $\\mathbf{V}_E^5$, nên $\\dim Q = 5 - \\dim P$.'
    ],
    solution: '<p><strong>a) Phương trình của phẳng $P$:</strong></p>' +
      '<p>Ta có $\\overrightarrow{AB} = (1, 0, 0, 0, 0) = \\vec{e}_1$ và $\\vec{p} = (0, 1, 0, 0, 0) = \\vec{e}_2$. Hai vectơ này độc lập tuyến tính nên phẳng $P$ nhỏ nhất chứa $A, B$ và phương $\\vec{p}$ là $2$-phẳng qua $A$ có phương $\\vec{P} = \\operatorname{span}(\\vec{e}_1, \\vec{e}_2)$.</p>' +
      '<p>Mọi điểm $M(x_1, x_2, x_3, x_4, x_5) \\in P$ có $\\overrightarrow{AM} \\in \\vec{P}$, do đó phương trình tổng quát của $P$ là:</p>' +
      '$$\\begin{cases} x_3 + 1 = 0 \\\\ x_4 - 4 = 0 \\\\ x_5 - 5 = 0 \\end{cases}$$' +
      '<p><strong>b) Phương trình của phẳng $Q$:</strong></p>' +
      '<p>Vì $Q$ bù vuông góc với $P$ nên $\\vec{Q} = \\vec{P}^\\perp = \\operatorname{span}(\\vec{e}_3, \\vec{e}_4, \\vec{e}_5)$ (có số chiều $\\dim Q = 3$). Điểm $M \\in Q \\iff \\overrightarrow{AM} \\perp \\vec{e}_1$ và $\\overrightarrow{AM} \\perp \\vec{e}_2$, nên phương trình tổng quát của $Q$ là:</p>' +
      '$$\\begin{cases} x_1 - 1 = 0 \\\\ x_2 - 3 = 0 \\end{cases}$$'
  },
  {
    id: 'prac-2.4-6',
    level: 'advanced',
    title: 'Hệ thức nghịch đảo bình phương khoảng cách tới siêu phẳng',
    source: 'SGK Bài 2.33',
    statement: 'Trong $\\mathbf{E}^n$ với mục tiêu trực chuẩn $\\{E_0; \\vec{e}_1, \\dots, \\vec{e}_n\\}$, trên các đường thẳng $E_0E_i$ lấy các điểm $A_i \\neq E_0$ có tọa độ $A_i(0, \\dots, a_i, \\dots, 0)$ với $a_i \\neq 0$ ở vị trí thứ $i$ ($i = 1, \\dots, n$). Chứng minh $n$ điểm $A_1, \\dots, A_n$ độc lập, viết phương trình siêu phẳng $P$ xác định bởi $n$ điểm đó và gọi $h = d(E_0, P)$, chứng minh hệ thức: $$\\frac{1}{h^2} = \\sum_{i=1}^n \\frac{1}{a_i^2}.$$',
    quickCheck: null,
    hints: [
      'Xét tính độc lập tuyến tính của $n-1$ vectơ $\\overrightarrow{A_1A_2}, \\dots, \\overrightarrow{A_1A_n}$ hoặc dùng định thức tọa độ mở rộng.',
      'Viết phương trình đoạn chắn $\\sum_{i=1}^n \\frac{x_i}{a_i} - 1 = 0$ rồi dùng công thức khoảng cách từ $E_0(0,\\dots,0)$ tới siêu phẳng $P$.'
    ],
    solution: '<p><strong>1. Chứng minh $A_1, \\dots, A_n$ độc lập và lập phương trình $(P)$:</strong></p>' +
      '<p>Xét hệ $n-1$ vectơ $\\overrightarrow{A_1A_k} = (-a_1, 0, \\dots, a_k, \\dots, 0)$ với $k = 2, \\dots, n$. Giả sử $\\sum_{k=2}^n \\lambda_k \\overrightarrow{A_1A_k} = \\vec{0}$; nhìn vào tọa độ thứ $k$ ($k \\ge 2$) ta được $\\lambda_k a_k = 0 \\implies \\lambda_k = 0$ (do $a_k \\neq 0$). Vậy $A_1, \\dots, A_n$ độc lập và xác định duy nhất một siêu phẳng $P$.</p>' +
      '<p>Xét siêu phẳng có phương trình $\\sum_{i=1}^n \\frac{x_i}{a_i} - 1 = 0$: rõ ràng phương trình này thỏa mãn khi thay tọa độ của từng điểm $A_1, \\dots, A_n$ (vì $\\frac{a_i}{a_i} - 1 = 0$), nên đó chính là phương trình tổng quát của $P$.</p>' +
      '<p><strong>2. Chứng minh hệ thức khoảng cách:</strong></p>' +
      '<p>Khoảng cách từ gốc $E_0(0, \\dots, 0)$ đến siêu phẳng $P$ trong mục tiêu trực chuẩn là:</p>' +
      '$$h = d(E_0, P) = \\frac{|-1|}{\\sqrt{\\sum_{i=1}^n \\left(\\frac{1}{a_i}\\right)^2}} = \\frac{1}{\\sqrt{\\sum_{i=1}^n \\frac{1}{a_i^2}}}.$$' +
      '<p>Bình phương hai vế và nghịch đảo, ta thu được $\\frac{1}{h^2} = \\sum_{i=1}^n \\frac{1}{a_i^2}$.</p>'
  }
];

/* =========================================================
   §2.5 — Góc trong E^n
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.5'] = [
  {
    id: 'prac-2.5-1',
    level: 'basic',
    title: 'Góc giữa hai đường thẳng trong $\\mathbf{E}^4$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong không gian $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho hai đường thẳng $d_1$ và $d_2$ lần lượt có các vectơ chỉ phương $\\vec{u} = (1, 1, 1, -1)$ và $\\vec{v} = (1, 1, 1, 1)$. Tính góc $\\varphi$ giữa $d_1$ và $d_2$.',
    quickCheck: {
      placeholder: 'VD: 60 hoặc pi/3',
      accept: ['60', '60do', 'pi/3'],
      displayAnswer: '$60^\\circ$ ($\\frac{\\pi}{3}$)'
    },
    hints: [
      'Góc $\\varphi \\in [0, \\frac{\\pi}{2}]$ giữa hai đường thẳng thỏa $\\cos\\varphi = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|}$.',
      'Tính $|\\vec{u}|, |\\vec{v}|$ và tích vô hướng $\\vec{u}\\cdot\\vec{v}$.'
    ],
    solution: '<p>Ta có $\\vec{u}\\cdot\\vec{v} = 1\\cdot 1 + 1\\cdot 1 + 1\\cdot 1 + (-1)\\cdot 1 = 2$, đồng thời $|\\vec{u}| = \\sqrt{1+1+1+1} = 2$ và $|\\vec{v}| = \\sqrt{1+1+1+1} = 2$.</p>' +
      '<p>Áp dụng công thức góc giữa hai đường thẳng:</p>' +
      '$$\\cos\\varphi = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|} = \\frac{|2|}{2\\cdot 2} = \\frac{1}{2} \\implies \\varphi = 60^\\circ = \\frac{\\pi}{3}.$$'
  },
  {
    id: 'prac-2.5-2',
    level: 'basic',
    title: 'Góc giữa hai siêu phẳng trong $\\mathbf{E}^4$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, tính góc $\\varphi$ giữa hai siêu phẳng $(\\alpha): x_1 + x_2 + x_3 + x_4 - 3 = 0$ và $(\\beta): x_1 + x_2 + 5 = 0$.',
    quickCheck: {
      placeholder: 'VD: 45 hoặc pi/4',
      accept: ['45', '45do', 'pi/4'],
      displayAnswer: '$45^\\circ$ ($\\frac{\\pi}{4}$)'
    },
    hints: [
      'Góc giữa hai siêu phẳng bằng góc giữa hai đường thẳng pháp tuyến của chúng.',
      'Đọc hai vectơ pháp tuyến $\\vec{n}_1 = (1, 1, 1, 1)$ và $\\vec{n}_2 = (1, 1, 0, 0)$.'
    ],
    solution: '<p>Hai siêu phẳng $(\\alpha)$ và $(\\beta)$ lần lượt nhận $\\vec{n}_1 = (1, 1, 1, 1)$ và $\\vec{n}_2 = (1, 1, 0, 0)$ làm vectơ pháp tuyến.</p>' +
      '<p>Ta có $\\vec{n}_1\\cdot\\vec{n}_2 = 1 + 1 + 0 + 0 = 2$, $|\\vec{n}_1| = 2$ và $|\\vec{n}_2| = \\sqrt{2}$. Suy ra:</p>' +
      '$$\\cos\\varphi = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|} = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies \\varphi = 45^\\circ = \\frac{\\pi}{4}.$$'
  },
  {
    id: 'prac-2.5-3',
    level: 'intermediate',
    title: 'Góc giữa đường thẳng và siêu phẳng trong $\\mathbf{E}^4$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho đường thẳng $d$ qua $A(1, -2, 1, 3)$ có vectơ chỉ phương $\\vec{u} = (1, 1, -1, -1)$ và siêu phẳng $(P): x_1 + x_2 + x_3 - x_4 + 4 = 0$. Tính $\\sin\\varphi$ và số đo góc $\\varphi$ giữa đường thẳng $d$ và siêu phẳng $(P)$.',
    quickCheck: {
      placeholder: 'VD: 30 hoặc pi/6',
      accept: ['30', '30do', 'pi/6'],
      displayAnswer: '$30^\\circ$ ($\\frac{\\pi}{6}$, $\\sin\\varphi = \\frac{1}{2}$)'
    },
    hints: [
      'Chú ý: góc giữa đường thẳng và siêu phẳng phụ với góc giữa vectơ chỉ phương $\\vec{u}$ và vectơ pháp tuyến $\\vec{n}$, nên dùng công thức $\\sin\\varphi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$.',
      'Tránh nhầm $\\sin\\varphi$ thành $\\cos\\varphi$!'
    ],
    solution: '<p>Đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (1, 1, -1, -1)$ với $|\\vec{u}| = 2$. Siêu phẳng $(P)$ có vectơ pháp tuyến $\\vec{n} = (1, 1, 1, -1)$ với $|\\vec{n}| = 2$.</p>' +
      '<p>Ta có $\\vec{u}\\cdot\\vec{n} = 1\\cdot 1 + 1\\cdot 1 + (-1)\\cdot 1 + (-1)(-1) = 2$. Suy ra:</p>' +
      '$$\\sin\\varphi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|} = \\frac{|2|}{2\\cdot 2} = \\frac{1}{2}.$$' +
      '<p>Vì $\\varphi \\in \\left[0, \\frac{\\pi}{2}\\right]$ nên $\\varphi = 30^\\circ = \\frac{\\pi}{6}$.</p>'
  },
  {
    id: 'prac-2.5-4',
    level: 'intermediate',
    title: 'Hình chiếu vuông góc của đường thẳng lên siêu phẳng và cosin góc',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho đường thẳng $d$ đi qua $A(1, 0, 2, -1)$ có vectơ chỉ phương $\\vec{u} = (1, 2, -1, 2)$ và siêu phẳng $(P): x_1 + x_2 + x_3 + x_4 - 2 = 0$. a) Viết phương trình tham số hình chiếu vuông góc $d\'$ của $d$ lên $(P)$; b) Tính $\\cos\\varphi$ của góc $\\varphi$ giữa $d$ và $(P)$.',
    quickCheck: {
      placeholder: 'Nhập cos(phi), VD: sqrt(15)/5',
      accept: ['sqrt(15)/5', 'can(15)/5', 'sqrt(3/5)', 'can(3/5)'],
      displayAnswer: '$\\cos\\varphi = \\frac{\\sqrt{15}}{5}$; $d\': (1, t, 2-2t, -1+t)$'
    },
    hints: [
      'Kiểm tra xem $A$ có thuộc $(P)$ không! Nếu $A \\in (P)$ thì $d\'$ đi qua chính điểm $A$.',
      'Hình chiếu vuông góc của $\\vec{u}$ lên $\\vec{P} = \\vec{n}^\\perp$ là $\\vec{u}\' = \\vec{u} - \\frac{\\vec{u}\\cdot\\vec{n}}{|\\vec{n}|^2}\\vec{n}$, và $\\cos\\varphi = \\frac{|\\vec{u}\'|}{|\\vec{u}|}$.'
    ],
    solution: '<p><strong>a) Phương trình hình chiếu $d\'$:</strong></p>' +
      '<p>Thử tọa độ $A(1, 0, 2, -1)$ vào $(P)$: $1 + 0 + 2 - 1 - 2 = 0$, nên $A \\in (P)$. Vectơ pháp tuyến của $(P)$ là $\\vec{n} = (1, 1, 1, 1)$ có $|\\vec{n}|^2 = 4$, và $\\vec{u}\\cdot\\vec{n} = 1 + 2 - 1 + 2 = 4$.</p>' +
      '<p>Hình chiếu vuông góc của vectơ chỉ phương $\\vec{u}$ lên phương $\\vec{P}$ là:</p>' +
      '$$\\vec{u}\' = \\vec{u} - \\frac{\\vec{u}\\cdot\\vec{n}}{|\\vec{n}|^2}\\vec{n} = (1, 2, -1, 2) - \\frac{4}{4}(1, 1, 1, 1) = (0, 1, -2, 1).$$' +
      '<p>Vì $A \\in (P)$ nên $d\'$ đi qua $A$ và nhận $\\vec{u}\' = (0, 1, -2, 1)$ làm vectơ chỉ phương:</p>' +
      '$$d\': \\begin{cases} x_1 = 1 \\\\ x_2 = t \\\\ x_3 = 2 - 2t \\\\ x_4 = -1 + t \\end{cases} \\quad (t \\in \\mathbb{R}).$$' +
      '<p><strong>b) Tính $\\cos\\varphi$:</strong></p>' +
      '<p>Vì $\\varphi$ là góc giữa $d$ và hình chiếu $d\'$ nên:</p>' +
      '$$\\cos\\varphi = \\frac{|\\vec{u}\'|}{|\\vec{u}|} = \\frac{\\sqrt{0 + 1 + 4 + 1}}{\\sqrt{1 + 4 + 1 + 4}} = \\frac{\\sqrt{6}}{\\sqrt{10}} = \\frac{\\sqrt{15}}{5}.$$'
  },
  {
    id: 'prac-2.5-5',
    level: 'intermediate',
    title: 'Góc giữa đường thẳng và 2-phẳng trong $\\mathbf{E}^4$ (hiện tượng đẳng nghiêng)',
    source: 'Nâng cao ĐHSP',
    statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho $2$-phẳng $(Q): x_3 = 0, x_4 = 0$ và $2$-phẳng $(P)$ đi qua $O$ có cơ sở $\\vec{u}_1 = (1, 0, 1, 0)$, $\\vec{u}_2 = (0, 1, 0, 1)$. Xét một đường thẳng $d \\subset (P)$ có vectơ chỉ phương $\\vec{u} = a\\vec{u}_1 + b\\vec{u}_2$ ($a^2 + b^2 > 0$). Chứng minh góc $\\varphi$ giữa $d$ và $(Q)$ không phụ thuộc vào $a, b$ và tìm số đo góc $\\varphi$ đó.',
    quickCheck: {
      placeholder: 'Nhập số đo góc (độ), VD: 45',
      accept: ['45', '45do', 'pi/4'],
      displayAnswer: '$45^\\circ$ ($\\cos\\varphi = \\frac{\\sqrt{2}}{2}$)'
    },
    hints: [
      'Chiếu vuông góc $\\vec{u} = (a, b, a, b)$ lên không gian con $\\vec{Q} = \\{(x_1, x_2, 0, 0)\\}$ để tìm $\\vec{u}\'$.',
      'Tính tỉ số $\\cos\\varphi = \\frac{|\\vec{u}\'|}{|\\vec{u}|}$.'
    ],
    solution: '<p>Ta có $\\vec{u} = a(1,0,1,0) + b(0,1,0,1) = (a, b, a, b)$, nên $|\\vec{u}| = \\sqrt{a^2 + b^2 + a^2 + b^2} = \\sqrt{2(a^2 + b^2)}$.</p>' +
      '<p>Vì $(Q)$ có phương $\\vec{Q} = \\operatorname{span}(\\vec{e}_1, \\vec{e}_2)$, hình chiếu vuông góc của $\\vec{u}$ lên $\\vec{Q}$ là $\\vec{u}\' = (a, b, 0, 0)$, có độ dài $|\\vec{u}\'| = \\sqrt{a^2 + b^2} > 0$.</p>' +
      '<p>Do đó góc $\\varphi$ giữa đường thẳng $d$ và $2$-phẳng $(Q)$ thỏa mãn:</p>' +
      '$$\\cos\\varphi = \\frac{|\\vec{u}\'|}{|\\vec{u}|} = \\frac{\\sqrt{a^2 + b^2}}{\\sqrt{2(a^2 + b^2)}} = \\frac{\\sqrt{2}}{2} \\implies \\varphi = 45^\\circ.$$' +
      '<p>Góc này hoàn toàn không phụ thuộc vào cách chọn $a, b$ (hai $2$-phẳng $(P)$ và $(Q)$ đẳng nghiêng nhau một góc $45^\\circ$).</p>'
  },
  {
    id: 'prac-2.5-6',
    level: 'advanced',
    title: 'Tính chất cực tiểu của góc giữa đường thẳng và m-phẳng',
    source: 'Nâng cao ĐHSP',
    statement: 'Trong $\\mathbf{E}^n$, cho đường thẳng $d$ đi qua $M_0$ với vectơ chỉ phương $\\vec{u} \\neq \\vec{0}$ và $m$-phẳng $(\\alpha)$ ($1 \\le m \\le n-1$) có phương $\\vec{\\alpha}$. Gọi $\\vec{u}_1 = \\operatorname{proj}_{\\vec{\\alpha}}(\\vec{u})$ là hình chiếu vuông góc của $\\vec{u}$ lên $\\vec{\\alpha}$ (giả sử $\\vec{u}_1 \\neq \\vec{0}$) và $\\varphi = (\\widehat{\\vec{u}, \\vec{u}_1})$ là góc giữa $d$ và $(\\alpha)$. Chứng minh rằng với mọi đường thẳng $\\Delta \\subset (\\alpha)$ có vectơ chỉ phương $\\vec{v} \\in \\vec{\\alpha} \\setminus \\{\\vec{0}\\}$, ta luôn có $(\\widehat{d, \\Delta}) \\ge \\varphi$.',
    quickCheck: null,
    hints: [
      'Phân tích $\\vec{u} = \\vec{u}_1 + \\vec{u}_2$ với $\\vec{u}_1 \\in \\vec{\\alpha}$ và $\\vec{u}_2 \\in \\vec{\\alpha}^\\perp$.',
      'Vì $\\vec{v} \\in \\vec{\\alpha}$ nên $\\vec{u}_2 \\cdot \\vec{v} = 0$. Áp dụng bất đẳng thức Cauchy–Schwarz cho $|\\vec{u}_1 \\cdot \\vec{v}|$.'
    ],
    solution: '<p>Phân tích trực giao $\\vec{u} = \\vec{u}_1 + \\vec{u}_2$ với $\\vec{u}_1 \\in \\vec{\\alpha}$ và $\\vec{u}_2 \\in \\vec{\\alpha}^\\perp$. Vì $\\vec{v} \\in \\vec{\\alpha}$ nên $\\vec{u}_2 \\cdot \\vec{v} = 0$, suy ra $\\vec{u} \\cdot \\vec{v} = \\vec{u}_1 \\cdot \\vec{v}$.</p>' +
      '<p>Gọi $\\psi = (\\widehat{d, \\Delta}) \\in [0, \\frac{\\pi}{2}]$. Theo bất đẳng thức Cauchy–Schwarz:</p>' +
      '$$\\cos\\psi = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|} = \\frac{|\\vec{u}_1\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|} \\le \\frac{|\\vec{u}_1||\\vec{v}|}{|\\vec{u}||\\vec{v}|} = \\frac{|\\vec{u}_1|}{|\\vec{u}|}.$$' +
      '<p>Mặt khác, $\\vec{u}\\cdot\\vec{u}_1 = (\\vec{u}_1 + \\vec{u}_2)\\cdot\\vec{u}_1 = |\\vec{u}_1|^2$, nên $\\cos\\varphi = \\frac{\\vec{u}\\cdot\\vec{u}_1}{|\\vec{u}||\\vec{u}_1|} = \\frac{|\\vec{u}_1|}{|\\vec{u}|}$.</p>' +
      '<p>Vậy $\\cos\\psi \\le \\cos\\varphi$. Vì hàm $\\cos$ nghịch biến trên $[0, \\frac{\\pi}{2}]$, suy ra $\\psi \\ge \\varphi$ (dấu bằng xảy ra $\\iff \\vec{v}$ cùng phương với $\\vec{u}_1$, tức $\\Delta \\parallel d\'$).</p>'
  }
];

/* =========================================================
   §2.6 — Ánh xạ đẳng cự, Phép dời hình & Phân loại E^2
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.6'] = [
  {
    id: 'prac-2.6-1',
    level: 'basic',
    title: 'Phương trình phép tịnh tiến và tính chất dời hình loại một',
    source: 'SGK Bài 2.44',
    statement: 'Trong $\\mathbf{E}^n$ với mục tiêu trực chuẩn, cho vectơ $\\vec{v} = (v_1, v_2, \\dots, v_n)$. Viết phương trình tọa độ của phép tịnh tiến $t_{\\vec{v}}$, chứng tỏ $t_{\\vec{v}}$ là phép dời hình loại một, và tìm ảnh $M\'$ của điểm $M(1, 2, 3)$ khi $n = 3$, $\\vec{v} = (2, -1, 4)$.',
    quickCheck: {
      placeholder: 'Nhập tọa độ M\' khi n=3, v=(2,-1,4), VD: (3,1,7)',
      accept: ['(3,1,7)', '3,1,7'],
      displayAnswer: '$x\'_i = x_i + v_i$; khi $n=3, \\vec{v}=(2,-1,4)$ thì $M\'(3, 1, 7)$'
    },
    hints: [
      'Phép tịnh tiến $t_{\\vec{v}}(M) = M\'$ được định nghĩa bởi $\\overrightarrow{MM\'} = \\vec{v}$.',
      'Ma trận của ánh xạ tuyến tính liên kết với $t_{\\vec{v}}$ là ma trận đơn vị $I_n$, có $\\det I_n = 1$.'
    ],
    solution: '<p>Theo định nghĩa $\\overrightarrow{MM\'} = \\vec{v}$, nếu $M(x_1, \\dots, x_n)$ và $M\'(x\'_1, \\dots, x\'_n)$ thì phương trình tọa độ của $t_{\\vec{v}}$ là:</p>' +
      '$$x\'_i = x_i + v_i \\qquad (i = 1, 2, \\dots, n).$$' +
      '<p>Ánh xạ tuyến tính liên kết $\\varphi$ chính là phép đồng nhất $\\operatorname{id}_{\\mathbf{V}_E^n}$, có ma trận $A = I_n$. Rõ ràng $A^T A = I_n$ (nên $t_{\\vec{v}}$ là phép dời hình) và $\\det A = 1 > 0$, nên $t_{\\vec{v}}$ là phép dời hình loại một.</p>' +
      '<p>Áp dụng với $n = 3$, $\\vec{v} = (2, -1, 4)$ và $M(1, 2, 3)$:</p>' +
      '$$M\' = (1 + 2,\\ 2 - 1,\\ 3 + 4) = (3, 1, 7).$$'
  },
  {
    id: 'prac-2.6-2',
    level: 'basic',
    title: 'Nhận dạng phép quay, tìm tâm quay và góc quay trong $\\mathbf{E}^2$',
    source: 'SGK Bài 2.42a',
    statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét phép biến đổi $f$ có phương trình: $$\\begin{cases} x\'_1 = \\frac{\\sqrt{2}}{2}x_1 - \\frac{\\sqrt{2}}{2}x_2 + 1 \\\\ x\'_2 = \\frac{\\sqrt{2}}{2}x_1 + \\frac{\\sqrt{2}}{2}x_2 \\end{cases}$$ Chứng tỏ $f$ là phép quay, xác định góc quay $\\alpha$ (tính bằng độ) và tọa độ tâm quay $I$.',
    quickCheck: {
      placeholder: 'Nhập góc quay (độ), VD: 45',
      accept: ['45', '45do', 'pi/4'],
      displayAnswer: 'Phép quay góc $45^\\circ$ quanh tâm $I\\left(\\frac{1}{2}, \\frac{\\sqrt{2}+1}{2}\\right)$'
    },
    hints: [
      'Kiểm tra ma trận $A$ có trực giao ($A^T A = I_2$) và $\\det A = +1$ hay $-1$.',
      'Giải hệ $f(I) = I$ để tìm tâm quay $I$; chú ý rút $x_1 = (\\sqrt{2}-1)x_2$ từ phương trình thứ hai.'
    ],
    solution: '<p>Ma trận của ánh xạ tuyến tính liên kết là $A = \\begin{pmatrix} \\frac{\\sqrt{2}}{2} & -\\frac{\\sqrt{2}}{2} \\\\ \\frac{\\sqrt{2}}{2} & \\frac{\\sqrt{2}}{2} \\end{pmatrix}$. Ta có $A^T A = I_2$ và $\\det A = \\frac{1}{2} + \\frac{1}{2} = 1$, nên $f$ là phép dời hình loại một (chính xác là phép quay góc $\\alpha = 45^\\circ$ vì $\\cos\\alpha = \\frac{\\sqrt{2}}{2}, \\sin\\alpha = \\frac{\\sqrt{2}}{2}$ và $A \\neq I_2$).</p>' +
      '<p>Tìm tâm quay $I(x_1, x_2)$ từ phương trình $f(I) = I$:</p>' +
      '$$\\begin{cases} \\left(1 - \\frac{\\sqrt{2}}{2}\\right)x_1 + \\frac{\\sqrt{2}}{2}x_2 = 1 \\\\ -\\frac{\\sqrt{2}}{2}x_1 + \\left(1 - \\frac{\\sqrt{2}}{2}\\right)x_2 = 0 \\end{cases}$$' +
      '<p>Từ phương trình thứ hai suy ra $x_1 = \\frac{1 - \\frac{\\sqrt{2}}{2}}{\\frac{\\sqrt{2}}{2}}x_2 = (\\sqrt{2} - 1)x_2$. Thế vào phương trình thứ nhất:</p>' +
      '$$\\left[\\frac{2 - \\sqrt{2}}{2}(\\sqrt{2} - 1) + \\frac{\\sqrt{2}}{2}\\right]x_2 = 1 \\iff (2\\sqrt{2} - 2)x_2 = 1 \\iff x_2 = \\frac{1}{2(\\sqrt{2}-1)} = \\frac{\\sqrt{2}+1}{2}.$$' +
      '<p>Từ đó $x_1 = (\\sqrt{2}-1)\\cdot\\frac{\\sqrt{2}+1}{2} = \\frac{1}{2}$. Vậy $f$ là phép quay góc $45^\\circ$ quanh tâm $I\\left(\\frac{1}{2}, \\frac{\\sqrt{2}+1}{2}\\right)$.</p>'
  },
  {
    id: 'prac-2.6-3',
    level: 'intermediate',
    title: 'Phép đối xứng qua trục trong $\\mathbf{E}^2$ và qua siêu phẳng trong $\\mathbf{E}^n$',
    source: 'SGK Bài 2.42b & 2.46',
    statement: 'a) Trong $\\mathbf{E}^2$ trực chuẩn, nhận dạng phép biến đổi $g$: $\\begin{cases} x\'_1 = -x_1 - 6 \\\\ x\'_2 = x_2 \\end{cases}$ và viết phương trình trục đối xứng của nó. b) Trong $\\mathbf{E}^n$ trực chuẩn, viết biểu thức tọa độ của phép đối xứng qua siêu phẳng $\\alpha: a_1x_1 + \\dots + a_nx_n + a_0 = 0$ (với $\\sum_{i=1}^n a_i^2 = 1$) và chứng tỏ $\\alpha$ gồm toàn điểm kép.',
    quickCheck: {
      placeholder: 'Nhập PT trục đối xứng câu (a), VD: x1=-3',
      accept: ['x1=-3', 'x1+3=0', 'x=-3', 'x+3=0'],
      displayAnswer: 'a) Đối xứng trục $x_1 + 3 = 0$; b) $x\'_i = x_i - 2a_i\\left(\\sum_{j=1}^n a_jx_j + a_0\\right)$'
    },
    hints: [
      'Với câu (a), tìm tập điểm bất động $g(M) = M$ và kiểm tra $\\det A = -1$.',
      'Với câu (b), $M\' = M - 2\\overrightarrow{HM}$ với $H$ là hình chiếu vuông góc của $M$ lên $\\alpha$, và $\\overrightarrow{HM} = \\left(\\sum_{j=1}^n a_jx_j + a_0\\right)\\vec{n}$ vì $|\\vec{n}| = 1$.'
    ],
    solution: '<p><strong>a) Nhận dạng phép biến đổi $g$:</strong></p>' +
      '<p>Ma trận $A = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ thỏa $A^T A = I_2$ và $\\det A = -1$, nên $g$ là phép dời hình loại hai. Tập điểm kép thỏa $-x_1 - 6 = x_1$ và $x_2 = x_2$, tức là đường thẳng $\\Delta: x_1 = -3$ (hay $x_1 + 3 = 0$). Vậy $g$ là phép đối xứng trục qua đường thẳng $x_1 + 3 = 0$.</p>' +
      '<p><strong>b) Phép đối xứng qua siêu phẳng $\\alpha$ trong $\\mathbf{E}^n$:</strong></p>' +
      '<p>Vì $\\sum_{i=1}^n a_i^2 = 1$ nên $\\vec{n} = (a_1, \\dots, a_n)$ là vectơ pháp tuyến đơn vị của $\\alpha$. Hình chiếu vuông góc $H$ của $M(x_1, \\dots, x_n)$ lên $\\alpha$ có dạng $H = M - t\\vec{n}$ với $t = \\sum_{j=1}^n a_j x_j + a_0$.</p>' +
      '<p>Điểm đối xứng $M\' = 2H - M = M - 2t\\vec{n}$, suy ra biểu thức tọa độ:</p>' +
      '$$x\'_i = x_i - 2a_i\\left(\\sum_{j=1}^n a_j x_j + a_0\\right) \\qquad (i = 1, \\dots, n).$$' +
      '<p>Nếu $M \\in \\alpha$ thì $\\sum_{j=1}^n a_j x_j + a_0 = 0 \\implies x\'_i = x_i$ với mọi $i$, tức $M\' = M$. Vậy siêu phẳng $\\alpha$ chứa toàn điểm kép.</p>'
  },
  {
    id: 'prac-2.6-4',
    level: 'intermediate',
    title: 'Phân loại và ý nghĩa hình học của phép đối xứng dạng chính tắc trong $\\mathbf{E}^n$',
    source: 'SGK Bài 2.45',
    statement: 'Trong $\\mathbf{E}^n$ với mục tiêu trực chuẩn, xét phép biến đổi $f$ cho bởi: $x\'_1 = x_1, \\dots, x\'_m = x_m,\\ x\'_{m+1} = -x_{m+1}, \\dots, x\'_n = -x_n$ ($0 \\le m \\le n$). a) Chứng tỏ $f$ là một phép đẳng cự; b) Với điều kiện nào của $m$ và $n$ thì $f$ là phép dời hình loại một hoặc loại hai? c) Mô tả phép đẳng cự $f$ khi $m = n - 1$ và khi $m = n - 2$.',
    quickCheck: null,
    hints: [
      'Viết ma trận đường chéo $A = \\operatorname{diag}(1, \\dots, 1, -1, \\dots, -1)$ và tính $A^T A$, $\\det A$.',
      'Xét tập điểm kép $\\{M : f(M) = M\\}$ khi $m = n - 1$ và $m = n - 2$.'
    ],
    solution: '<p><strong>a) Chứng minh $f$ là phép đẳng cự:</strong></p>' +
      '<p>Ma trận của $f$ là ma trận đường chéo $A = \\operatorname{diag}(\\underbrace{1, \\dots, 1}_{m}, \\underbrace{-1, \\dots, -1}_{n-m})$. Ta có $A^T A = A^2 = I_n$, nên $f$ là một phép dời hình (đẳng cự) của $\\mathbf{E}^n$.</p>' +
      '<p><strong>b) Điều kiện loại một / loại hai:</strong></p>' +
      '<p>Vì $\\det A = (-1)^{n-m}$ nên:</p>' +
      '<p>- $f$ là phép dời hình <strong>loại một</strong> khi và chỉ khi $n - m$ là số chẵn.</p>' +
      '<p>- $f$ là phép dời hình <strong>loại hai</strong> khi và chỉ khi $n - m$ là số lẻ.</p>' +
      '<p><strong>c) Mô tả khi $m = n - 1$ và $m = n - 2$:</strong></p>' +
      '<p>- Khi $m = n - 1$: $n - m = 1$ (loại hai), tập điểm kép là siêu phẳng $x_n = 0$; $f$ là phép đối xứng qua siêu phẳng tọa độ $x_n = 0$.</p>' +
      '<p>- Khi $m = n - 2$: $n - m = 2$ (loại một), tập điểm kép là $(n-2)$-phẳng $x_{n-1} = x_n = 0$; $f$ là phép đối xứng qua $(n-2)$-phẳng đó (trong $\\mathbf{E}^3$, đó là phép đối xứng qua trục $Ox_1$, hay phép quay góc $180^\\circ$ quanh trục $Ox_1$).</p>'
  },
  {
    id: 'prac-2.6-5',
    level: 'intermediate',
    title: 'Phân tích phép đối xứng trượt trong $\\mathbf{E}^2$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét phép biến đổi $h$ có phương trình: $$\\begin{cases} x\'_1 = \\frac{3}{5}x_1 + \\frac{4}{5}x_2 + 2 \\\\ x\'_2 = \\frac{4}{5}x_1 - \\frac{3}{5}x_2 + 1 \\end{cases}$$ Chứng tỏ $h$ là phép đối xứng trượt, xác định vectơ tịnh tiến $\\vec{v}$ song song với trục đối xứng và phương trình trục đối xứng $\\Delta$.',
    quickCheck: {
      placeholder: 'Nhập vectơ tịnh tiến v, VD: (2,1)',
      accept: ['(2,1)', '2,1'],
      displayAnswer: 'Đối xứng trượt với $\\vec{v} = (2, 1)$ và trục $\\Delta: x_1 - 2x_2 = 0$'
    },
    hints: [
      'Kiểm tra $A^T A = I_2$, $\\det A = -1$ và phương trình $h(M) = M$ vô nghiệm.',
      'Dùng tính chất $h \\circ h = t_{2\\vec{v}}$ để tìm $\\vec{v} = \\frac{1}{2}(A\\vec{b} + \\vec{b})$, sau đó $s_\\Delta = t_{-\\vec{v}} \\circ h$.'
    ],
    solution: '<p>Ma trận $A = \\begin{pmatrix} 3/5 & 4/5 \\\\ 4/5 & -3/5 \\end{pmatrix}$ thỏa $A^T A = I_2$ và $\\det A = -\\frac{9}{25} - \\frac{16}{25} = -1$, nên $h$ là phép dời hình loại hai.</p>' +
      '<p>Xét điểm bất động $h(M) = M$: hệ $\\begin{cases} -\\frac{2}{5}x_1 + \\frac{4}{5}x_2 = -2 \\\\ \\frac{4}{5}x_1 - \\frac{8}{5}x_2 = -1 \\end{cases} \\iff \\begin{cases} x_1 - 2x_2 = 5 \\\\ x_1 - 2x_2 = \\frac{5}{4} \\end{cases}$ vô nghiệm. Vậy $h$ là một <strong>phép đối xứng trượt</strong>.</p>' +
      '<p>Vì $h = t_{\\vec{v}} \\circ s_\\Delta$ với $\\vec{v}$ song song với $\\Delta$ nên $h^2 = t_{2\\vec{v}}$. Ta tính:</p>' +
      '$$2\\vec{v} = A\\vec{b} + \\vec{b} = \\begin{pmatrix} 3/5 & 4/5 \\\\ 4/5 & -3/5 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix} \\implies \\vec{v} = (2, 1).$$' +
      '<p>Khi đó phép đối xứng trục thành phần là $s_\\Delta = t_{-\\vec{v}} \\circ h$, có phương trình $\\begin{cases} x\'_1 = \\frac{3}{5}x_1 + \\frac{4}{5}x_2 \\\\ x\'_2 = \\frac{4}{5}x_1 - \\frac{3}{5}x_2 \\end{cases}$.</p>' +
      '<p>Tập điểm kép của $s_\\Delta$ thỏa $-\\frac{2}{5}x_1 + \\frac{4}{5}x_2 = 0 \\iff x_1 - 2x_2 = 0$. Vậy trục đối xứng là $\\Delta: x_1 - 2x_2 = 0$ và vectơ trượt là $\\vec{v} = (2, 1)$.</p>'
  },
  {
    id: 'prac-2.6-6',
    level: 'advanced',
    title: 'Nhóm các phép dời hình bảo toàn một elip trong $\\mathbf{E}^2$',
    source: 'SGK Bài 2.47',
    statement: 'Trong $\\mathbf{E}^2$ với hệ tọa độ trực chuẩn, cho elip $(E)$ có phương trình $\\frac{x_1^2}{a^2} + \\frac{x_2^2}{b^2} = 1$ với $a > b > 0$. Hỏi có bao nhiêu phép dời hình của $\\mathbf{E}^2$ (kể cả phép đồng nhất) biến elip $(E)$ thành chính nó? Viết phương trình tọa độ của tất cả các phép dời hình đó.',
    quickCheck: {
      placeholder: 'Nhập số lượng phép dời hình, VD: 4',
      accept: ['4'],
      displayAnswer: '$4$ phép dời hình: $\\operatorname{id}$, $Đ_O$, $Đ_{Ox_1}$, $Đ_{Ox_2}$'
    },
    hints: [
      'Phép dời hình biến $(E)$ thành chính nó phải giữ nguyên tâm đối xứng $O(0,0)$ của $(E)$.',
      'Nó cũng phải biến hai đỉnh trục lớn $(\\pm a, 0)$ (khoảng cách lớn nhất tới $O$) vào chính tập $\\{(\\pm a, 0)\\}$, và hai đỉnh trục nhỏ $(0, \\pm b)$ vào chính tập $\\{(0, \\pm b)\\}$.'
    ],
    solution: '<p>Giả sử $f$ là phép dời hình của $\\mathbf{E}^2$ sao cho $f(E) = E$. Vì $f$ là phép biến đổi afin nên $f$ bảo toàn tâm đối xứng duy nhất của $(E)$, tức $f(O) = O$. Do đó $f$ là phép biến đổi trực giao tuyến tính.</p>' +
      '<p>Trên $(E)$, khoảng cách từ tâm $O$ đến một điểm $M(x_1, x_2) \\in (E)$ đạt giá trị lớn nhất bằng $a$ chỉ tại hai đỉnh trục lớn $A_1(a, 0), A_2(-a, 0)$ và đạt giá trị nhỏ nhất bằng $b$ chỉ tại hai đỉnh trục nhỏ $B_1(0, b), B_2(0, -b)$ (vì $a > b > 0$).</p>' +
      '<p>Vì $f$ bảo toàn khoảng cách tới $O$, nên $f(\\{A_1, A_2\\}) = \\{A_1, A_2\\}$ và $f(\\{B_1, B_2\\}) = \\{B_1, B_2\\}$, kéo theo $f(\\vec{e}_1) = \\pm\\vec{e}_1$ và $f(\\vec{e}_2) = \\pm\\vec{e}_2$.</p>' +
      '<p>Ngược lại, cả $4$ khả năng dấu đều biến $(E)$ thành chính nó. Vậy có đúng <strong>$4$ phép dời hình</strong> thỏa mãn:</p>' +
      '<p>1) Phép đồng nhất: $\\begin{cases} x\'_1 = x_1 \\\\ x\'_2 = x_2 \\end{cases}$</p>' +
      '<p>2) Phép đối xứng tâm $O$: $\\begin{cases} x\'_1 = -x_1 \\\\ x\'_2 = -x_2 \\end{cases}$</p>' +
      '<p>3) Phép đối xứng trục $Ox_1$: $\\begin{cases} x\'_1 = x_1 \\\\ x\'_2 = -x_2 \\end{cases}$</p>' +
      '<p>4) Phép đối xứng trục $Ox_2$: $\\begin{cases} x\'_1 = -x_1 \\\\ x\'_2 = x_2 \\end{cases}$</p>'
  }
];

/* =========================================================
   §2.7 — Hình học Ơclit & Phương pháp hình tương đương afin
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.7'] = [
  {
    id: 'prac-2.7-1',
    level: 'basic',
    title: 'Phân loại khái niệm thuộc Hình học afin, đồng dạng và Ơclit',
    source: 'SGK Bài 2.51',
    statement: 'Cho $8$ khái niệm sau: (1) đường tròn, (2) đường elip, (3) đường thẳng, (4) khoảng cách giữa hai đường thẳng chéo nhau, (5) hình vuông, (6) hình bình hành, (7) trọng tâm tam giác, (8) khối tứ diện đều. Hãy phân loại các khái niệm trên vào $3$ cấp độ: Hình học afin, Hình học đồng dạng, Hình học Ơclit. Trong $8$ khái niệm đó, có bao nhiêu khái niệm là bất biến của <strong>Hình học afin</strong>?',
    quickCheck: {
      placeholder: 'Nhập số lượng khái niệm afin (trong 8 mục)',
      accept: ['4'],
      displayAnswer: '$4$ khái niệm afin: (2) elip, (3) đường thẳng, (6) hình bình hành, (7) trọng tâm tam giác'
    },
    hints: [
      'Nhớ chuỗi bao hàm $\\mathbf{D}^n \\subset \\mathbf{S}^n \\subset \\mathbf{A}^n$: mọi khái niệm afin đều thuộc đồng dạng và Ơclit; mọi khái niệm đồng dạng đều thuộc Ơclit.',
      'Kiểm tra xem khái niệm nào vẫn giữ nguyên khi bị biến đổi bởi một phép co giãn (afin bất kì).'
    ],
    solution: '<p>Phân loại theo từng nhóm bất biến:</p>' +
      '<p>- <strong>Thuộc Hình học afin</strong> (và đương nhiên cũng thuộc Hình học đồng dạng và Hình học Ơclit): có <strong>$4$ khái niệm</strong> là (2) đường elip, (3) đường thẳng, (6) hình bình hành, (7) trọng tâm của một tam giác (vì các phép biến đổi afin bảo toàn đường thẳng, tính song song, tâm tỉ cự và loại elip của siêu mặt bậc hai).</p>' +
      '<p>- <strong>Thuộc Hình học đồng dạng nhưng KHÔNG afin</strong> (và cũng thuộc Hình học Ơclit): (1) đường tròn, (5) hình vuông, (8) khối tứ diện đều (vì phép vị tự/đồng dạng bảo toàn góc và tỉ số các cạnh, nhưng phép co giãn afin biến đường tròn thành elip, hình vuông thành hình chữ nhật/bình hành).</p>' +
      '<p>- <strong>Chỉ thuộc Hình học Ơclit thuần túy</strong> (không đồng dạng, không afin): (4) khoảng cách giữa hai đường thẳng chéo nhau (vì phụ thuộc vào đơn vị đo độ dài, bị nhân với $k$ dưới phép đồng dạng tỉ số $k$).</p>'
  },
  {
    id: 'prac-2.7-2',
    level: 'basic',
    title: 'Đường trung tuyến, đường cao, phân giác, trung trực dưới góc nhìn Klein',
    source: 'SGK Bài 2.50',
    statement: 'Trong mặt phẳng $\\mathbf{E}^2$, xét $4$ đường đặc biệt của tam giác $ABC$: (1) đường trung tuyến, (2) đường cao, (3) đường phân giác trong, (4) đường trung trực. Chứng minh cả $4$ khái niệm đều thuộc Hình học đồng dạng, và cho biết khái niệm nào (theo số thứ tự $1, 2, 3, 4$) thuộc Hình học afin.',
    quickCheck: {
      placeholder: 'Nhập số thứ tự (1, 2, 3 hay 4) của khái niệm afin',
      accept: ['1'],
      displayAnswer: 'Chỉ có (1) đường trung tuyến là khái niệm afin'
    },
    hints: [
      'Phép đồng dạng bảo toàn trung điểm, tính vuông góc và số đo góc giữa hai đường thẳng.',
      'Phép biến đổi afin chỉ bảo toàn trung điểm (tỉ số đơn), không bảo toàn góc và tính vuông góc.'
    ],
    solution: '<p>Mọi phép đồng dạng $f$ của $\\mathbf{E}^2$ đều là phép biến đổi afin (nên bảo toàn đường thẳng, đoạn thẳng, trung điểm) và bảo toàn góc cũng như quan hệ vuông góc. Do đó ảnh qua $f$ của trung tuyến, đường cao, đường phân giác, đường trung trực của $\\triangle ABC$ lần lượt đúng là trung tuyến, đường cao, đường phân giác, đường trung trực của $\\triangle f(A)f(B)f(C)$. Vậy cả $4$ khái niệm đều thuộc <strong>Hình học đồng dạng</strong>.</p>' +
      '<p>Tuy nhiên, trong $4$ khái niệm trên <strong>chỉ có (1) đường trung tuyến là khái niệm afin</strong> (vì trung điểm là bất biến afin). Ba khái niệm còn lại đều dùng quan hệ vuông góc hoặc bằng nhau của hai góc, không được bảo toàn qua phép biến đổi afin tổng quát (ví dụ, đưa tam giác cân về tam giác thường thì đường cao/phân giác/trung trực không tương ứng nhau).</p>'
  },
  {
    id: 'prac-2.7-3',
    level: 'intermediate',
    title: 'Đồng quy ba đường chéo lục giác chia ba cạnh tam giác',
    source: 'SGK Bài 2.52',
    statement: 'Cho tam giác $ABC$. Mỗi cạnh của tam giác được chia thành ba phần bằng nhau. Nối các điểm chia với đỉnh đối diện của cạnh đó ta được sáu đường thẳng cắt nhau tạo nên một lục giác (không đều) nằm bên trong $\\triangle ABC$. Chứng minh ba đường chéo chính của lục giác đó đồng quy tại một điểm.',
    quickCheck: null,
    hints: [
      'Tính chia ba cạnh và sự đồng quy là các khái niệm afin, nên có thể dùng phép biến đổi afin đưa $\\triangle ABC$ về một tam giác đều $\\triangle A\'B\'C\'$.',
      'Xét tính đối xứng của $6$ đường thẳng trên trong tam giác đều $\\triangle A\'B\'C\'$.'
    ],
    solution: '<p>Các giả thiết chia đoạn thẳng theo tỉ số $\\frac{1}{3}$ và kết luận đồng quy của ba đường chéo đều là các bất biến của Hình học afin. Ta xét một phép biến đổi afin $f$ biến $\\triangle ABC$ thành một tam giác đều $\\triangle A\'B\'C\'$.</p>' +
      '<p>Khi đó ảnh của các điểm chia ba cạnh của $\\triangle ABC$ chính là các điểm chia ba cạnh của $\\triangle A\'B\'C\'$, nên $6$ đường thẳng đã cho biến thành $6$ đường thẳng nối các đỉnh của $\\triangle A\'B\'C\'$ tới các điểm chia ba cạnh đối diện, tạo thành lục giác $H\'$ bên trong $\\triangle A\'B\'C\'$.</p>' +
      '<p>Trong tam giác đều $\\triangle A\'B\'C\'$, ba trục đối xứng (chính là ba đường trung tuyến qua $A\', B\', C\'$) đều giữ nguyên tập hợp $6$ đường thẳng nói trên, do đó giữ nguyên lục giác $H\'$. Cụ thể, phép đối xứng qua mỗi đường trung tuyến của $\\triangle A\'B\'C\'$ tráo đổi cặp đường thẳng xuất phát từ hai đỉnh còn lại và để nguyên một cặp đỉnh đối diện của lục giác $H\'$ nằm ngay trên trục đối xứng đó.</p>' +
      '<p>Suy ra ba đường chéo chính của $H\'$ nằm đúng trên ba đường trung tuyến của $\\triangle A\'B\'C\'$, nên chúng đồng quy tại trọng tâm $G\'$ của $\\triangle A\'B\'C\'$. Tác động ngược lại bởi $f^{-1}$, ba đường chéo chính của lục giác ban đầu cũng đồng quy tại trọng tâm $G$ của $\\triangle ABC$.</p>'
  },
  {
    id: 'prac-2.7-4',
    level: 'intermediate',
    title: 'Hình bình hành nội tiếp elip và đường kính liên hợp',
    source: 'SGK Bài 2.53',
    statement: 'Trong mặt phẳng afin, cho hình bình hành $ABCD$ có bốn đỉnh nằm trên một elip $(E)$. Bằng phương pháp hình tương đương afin, hãy chứng minh tâm của hình bình hành trùng với tâm của elip $(E)$, và hai cạnh kề của hình bình hành song song với một cặp đường kính liên hợp của elip $(E)$.',
    quickCheck: null,
    hints: [
      'Dùng phép biến đổi afin đưa elip $(E)$ về đường tròn $(C)$. Khi đó hình bình hành $ABCD$ biến thành hình bình hành $A\'B\'C\'D\'$ nội tiếp đường tròn $(C)$.',
      'Một hình bình hành nội tiếp đường tròn bắt buộc phải là hình chữ nhật!'
    ],
    solution: '<p>Trong hệ tọa độ afin gắn với các trục của $(E)$, elip $(E)$ có dạng $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$. Xét phép biến đổi afin (co giãn) $f(x, y) = \\left(\\frac{x}{a}, \\frac{y}{b}\\right)$ biến elip $(E)$ thành đường tròn đơn vị $(C): u^2 + v^2 = 1$ có tâm $O\' = f(O)$.</p>' +
      '<p>Vì $f$ là phép biến đổi afin nên $f$ biến hình bình hành $ABCD$ nội tiếp $(E)$ thành hình bình hành $A\'B\'C\'D\'$ nội tiếp đường tròn $(C)$.</p>' +
      '<p>Một hình bình hành nội tiếp đường tròn luôn là một <strong>hình chữ nhật</strong> (vì hai góc đối vừa bằng nhau vừa bù nhau nên đều bằng $90^\\circ$). Do đó:</p>' +
      '<p>1) Tâm $I\'$ của hình chữ nhật $A\'B\'C\'D\'$ (giao điểm hai đường chéo) là tâm đường tròn ngoại tiếp $(C)$, tức $I\' = O\'$. Suy ra tâm $I = f^{-1}(I\')$ của $ABCD$ trùng với tâm $O$ của elip $(E)$.</p>' +
      '<p>2) Hai cạnh kề $A\'B\'$ và $B\'C\'$ vuông góc với nhau, nên chúng song song với hai đường kính vuông góc của $(C)$. Vì hai đường kính vuông góc của đường tròn chính là ảnh của một cặp đường kính liên hợp của elip $(E)$, suy ra $AB$ và $BC$ song song với một cặp đường kính liên hợp của $(E)$.</p>'
  },
  {
    id: 'prac-2.7-5',
    level: 'intermediate',
    title: 'Quỹ tích giao điểm tiếp tuyến tại hai đầu đường kính liên hợp của elip',
    source: 'SGK Bài 2.55',
    statement: 'Cho elip $(E): \\frac{x_1^2}{a^2} + \\frac{x_2^2}{b^2} = 1$ ($a, b > 0$) và $AB, CD$ là một cặp đường kính liên hợp bất kì của $(E)$. Các tiếp tuyến của $(E)$ tại $A$ và $C$ cắt nhau tại $M$. Dùng phương pháp hình tương đương afin đưa $(E)$ về đường tròn để tìm quỹ tích của $M$ (và cho biết tỉ số vị tự tâm $O$ biến $(E)$ thành quỹ tích của $M$).',
    quickCheck: {
      placeholder: 'Nhập tỉ số vị tự tâm O, VD: sqrt(2)',
      accept: ['sqrt(2)', 'can(2)'],
      displayAnswer: 'Elip $\\frac{x_1^2}{2a^2} + \\frac{x_2^2}{2b^2} = 1$ (ảnh của $(E)$ qua phép vị tự tâm $O$ tỉ số $\\sqrt{2}$)'
    },
    hints: [
      'Phép co giãn afin $f(x_1, x_2) = (x_1/a, x_2/b)$ biến $(E)$ thành đường tròn $u_1^2 + u_2^2 = 1$, biến cặp đường kính liên hợp $AB, CD$ thành hai đường kính vuông góc $A\'B\', C\'D\'$.',
      'Tiếp tuyến của đường tròn tại hai đầu hai bán kính vuông góc $O\'A\'$ và $O\'C\'$ tạo thành hình vuông cạnh $1$.'
    ],
    solution: '<p>Xét phép biến đổi afin $f: (x_1, x_2) \\mapsto (u_1, u_2) = \\left(\\frac{x_1}{a}, \\frac{x_2}{b}\\right)$, biến elip $(E)$ thành đường tròn đơn vị $(C): u_1^2 + u_2^2 = 1$ tâm $O(0,0)$.</p>' +
      '<p>Vì đường kính liên hợp và tiếp tuyến là các khái niệm afin, cặp đường kính liên hợp $AB, CD$ biến thành hai đường kính vuông góc $A\'B\' \\perp C\'D\'$ của $(C)$, còn các tiếp tuyến tại $A, C$ biến thành các tiếp tuyến của $(C)$ tại $A\', C\'$ cắt nhau tại $M\' = f(M)$.</p>' +
      '<p>Trong đường tròn đơn vị $(C)$, tứ giác $O A\' M\' C\'$ có ba góc vuông tại $A\', C\', O$ và $OA\' = OC\' = 1$, nên nó là hình vuông cạnh $1$. Suy ra $OM\' = \\sqrt{1^2 + 1^2} = \\sqrt{2}$, tức $M\'$ chạy trên đường tròn $(C\'): u_1^2 + u_2^2 = 2$ (và mọi điểm trên $(C\')$ đều có thể đạt được bằng cách xoay bán kính vuông góc).</p>' +
      '<p>Áp dụng phép biến đổi ngược $f^{-1}$, quỹ tích của điểm $M$ là elip đồng dạng:</p>' +
      '$$\\frac{x_1^2}{2a^2} + \\frac{x_2^2}{2b^2} = 1,$$' +
      '<p>chính là ảnh của $(E)$ qua phép vị tự tâm $O$ tỉ số $\\sqrt{2}$.</p>'
  },
  {
    id: 'prac-2.7-6',
    level: 'advanced',
    title: 'Tính diện tích tam giác Routh bằng bất biến tỉ số diện tích afin',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{A}^2$ (gắn với một mục tiêu chuẩn để đo diện tích), cho tam giác $ABC$ có diện tích $S_{\\triangle ABC} = 21$. Trên các cạnh $BC, CA, AB$ lần lượt lấy các điểm $M, N, P$ sao cho $\\overrightarrow{BM} = \\frac{1}{3}\\overrightarrow{BC}$, $\\overrightarrow{CN} = \\frac{1}{3}\\overrightarrow{CA}$ và $\\overrightarrow{AP} = \\frac{1}{3}\\overrightarrow{AB}$. Các đường thẳng $AM, BN, CP$ cắt nhau đôi một tạo thành tam giác $DEF$ ở giữa. Dùng phương pháp tương đương afin, tính diện tích tam giác $DEF$.',
    quickCheck: {
      placeholder: 'VD: 3',
      accept: ['3'],
      displayAnswer: '$3$'
    },
    hints: [
      'Tỉ số diện tích $\\frac{S_{\\triangle DEF}}{S_{\\triangle ABC}}$ là một bất biến afin (vì mọi phép biến đổi afin nhân diện tích với $|\\det A|$).',
      'Chọn phép biến đổi afin đưa $A \\mapsto (0, 0)$, $B \\mapsto (3, 0)$, $C \\mapsto (0, 3)$ để tính nhanh tọa độ $D, E, F$ và diện tích.'
    ],
    solution: '<p>Vì tỉ số diện tích giữa hai hình phẳng là bất biến qua mọi phép biến đổi afin, ta chọn phép biến đổi afin đưa $\\triangle ABC$ về tam giác vuông cân $\\triangle A\'B\'C\'$ có $A\'(0, 0)$, $B\'(3, 0)$, $C\'(0, 3)$ (diện tích $S_{\\triangle A\'B\'C\'} = \\frac{9}{2}$).</p>' +
      '<p>Khi đó ảnh của $M, N, P$ lần lượt là $M\'(2, 1)$, $N\'(0, 2)$, $P\'(1, 0)$. Phương trình ba đường thẳng $A\'M\', B\'N\', C\'P\'$ là:</p>' +
      '<p>- $A\'M\': x - 2y = 0$</p>' +
      '<p>- $B\'N\': 2x + 3y = 6$</p>' +
      '<p>- $C\'P\': 3x + y = 3$</p>' +
      '<p>Tìm giao điểm từng đôi: $D\' = A\'M\' \\cap B\'N\' = \\left(\\frac{12}{7}, \\frac{6}{7}\\right)$, $E\' = B\'N\' \\cap C\'P\' = \\left(\\frac{3}{7}, \\frac{12}{7}\\right)$, $F\' = C\'P\' \\cap A\'M\' = \\left(\\frac{6}{7}, \\frac{3}{7}\\right)$.</p>' +
      '<p>Ta có $\\overrightarrow{F\'D\'} = \\left(\\frac{6}{7}, \\frac{3}{7}\\right)$ và $\\overrightarrow{F\'E\'} = \\left(-\\frac{3}{7}, \\frac{9}{7}\\right)$, suy ra:</p>' +
      '$$S_{\\triangle D\'E\'F\'} = \\frac{1}{2}\\left|\\det\\begin{pmatrix} 6/7 & -3/7 \\\\ 3/7 & 9/7 \\end{pmatrix}\\right| = \\frac{1}{2}\\cdot\\frac{54 + 9}{49} = \\frac{9}{14}.$$' +
      '<p>Do đó $\\frac{S_{\\triangle DEF}}{S_{\\triangle ABC}} = \\frac{S_{\\triangle D\'E\'F\'}}{S_{\\triangle A\'B\'C\'}} = \\frac{9/14}{9/2} = \\frac{1}{7}$. Với $S_{\\triangle ABC} = 21$, ta thu được $S_{\\triangle DEF} = \\frac{21}{7} = 3$.</p>'
  }
];

/* =========================================================
   §2.8 — Hình học đồng dạng D^n ⊂ S^n ⊂ A^n
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.8'] = [
  {
    id: 'prac-2.8-1',
    level: 'basic',
    title: 'Phép vị tự là phép đồng dạng tỉ số |k|',
    source: 'SGK Bài 2.59',
    statement: 'Chứng minh rằng phép vị tự $V_O^k$ tâm $O$, tỉ số $k \\neq 0$ trong không gian $\\mathbf{E}^n$ là một phép đồng dạng của $\\mathbf{E}^n$ với tỉ số đồng dạng bằng $|k|$. Viết biểu thức tọa độ của $V_O^k$ trong $\\mathbf{E}^3$ khi $O(1, -2, 3)$, $k = -2$ và tìm ảnh $M\'$ của điểm $M(2, 0, 1)$.',
    quickCheck: {
      placeholder: 'Nhập tọa độ M\', VD: (-1,-6,7)',
      accept: ['(-1,-6,7)', '-1,-6,7'],
      displayAnswer: 'Tỉ số $|k|$; ảnh $M\'(-1, -6, 7)$'
    },
    hints: [
      'Với hai điểm bất kì $M, N$, ta có $\\overrightarrow{M\'N\'} = k\\overrightarrow{MN}$ nên $d(M\', N\') = |k|d(M, N)$, hoặc xét ánh xạ tuyến tính liên kết $\\varphi(\\vec{u}) = k\\vec{u}$.',
      'Trong tọa độ: $x\'_i = k(x_i - a_i) + a_i$.'
    ],
    solution: '<p>Phép vị tự $V_O^k$ xác định bởi $\\overrightarrow{OM\'} = k\\overrightarrow{OM}$ là một phép biến đổi afin có ánh xạ tuyến tính liên kết $\\varphi(\\vec{u}) = k\\vec{u}$ ($k \\neq 0$).</p>' +
      '<p>Với hai vectơ bất kì $\\vec{u}, \\vec{v} \\in \\mathbf{V}_E^n$, ta có:</p>' +
      '$$\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = (k\\vec{u})\\cdot(k\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v}) = |k|^2(\\vec{u}\\cdot\\vec{v}).$$' +
      '<p>Do đó $V_O^k$ là một phép đồng dạng của $\\mathbf{E}^n$ với tỉ số đồng dạng bằng $|k|$.</p>' +
      '<p>Trong $\\mathbf{E}^3$ với $O(1, -2, 3)$ và $k = -2$, biểu thức tọa độ của $V_O^{-2}$ là:</p>' +
      '$$\\begin{cases} x\'_1 = -2(x_1 - 1) + 1 = -2x_1 + 3 \\\\ x\'_2 = -2(x_2 + 2) - 2 = -2x_2 - 6 \\\\ x\'_3 = -2(x_3 - 3) + 3 = -2x_3 + 9 \\end{cases}$$' +
      '<p>Thay $M(2, 0, 1)$ ta được $M\'(-1, -6, 7)$.</p>'
  },
  {
    id: 'prac-2.8-2',
    level: 'basic',
    title: 'Khảo sát phép đồng dạng trong $\\mathbf{E}^2$ từ phương trình tọa độ',
    source: 'SGK Bài 2.62',
    statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét tính chất của phép biến đổi $f$ cho bởi phương trình: $$\\begin{cases} x\'_1 = 8x_1 - x_2 + 1 \\\\ x\'_2 = x_1 + 8x_2 \\end{cases}$$ Xác định tỉ số đồng dạng $k$, loại đồng dạng, tâm đồng dạng $I$ và góc quay thành phần $\\theta$.',
    quickCheck: {
      placeholder: 'Nhập tỉ số đồng dạng k, VD: sqrt(65)',
      accept: ['sqrt(65)', 'can(65)'],
      displayAnswer: 'Đồng dạng thuận tỉ số $k = \\sqrt{65}$, tâm $I\\left(-\\frac{7}{50}, \\frac{1}{50}\\right)$, góc quay $\\theta = \\arctan\\frac{1}{8}$'
    },
    hints: [
      'Tính $A^T A$ với $A = \\begin{pmatrix} 8 & -1 \\\\ 1 & 8 \\end{pmatrix}$ để kiểm tra dạng $k^2 I_2$, và tính $\\det A$.',
      'Tìm điểm kép $I$ bằng cách giải $f(I) = I$.'
    ],
    solution: '<p>Ma trận của ánh xạ tuyến tính liên kết với $f$ là $A = \\begin{pmatrix} 8 & -1 \\\\ 1 & 8 \\end{pmatrix}$. Ta có:</p>' +
      '$$A^T A = \\begin{pmatrix} 8 & 1 \\\\ -1 & 8 \\end{pmatrix}\\begin{pmatrix} 8 & -1 \\\\ 1 & 8 \\end{pmatrix} = \\begin{pmatrix} 65 & 0 \\\\ 0 & 65 \\end{pmatrix} = 65 I_2, \\qquad \\det A = 65 > 0.$$' +
      '<p>Suy ra $f$ là <strong>phép đồng dạng thuận (loại một)</strong> với tỉ số đồng dạng $k = \\sqrt{65}$.</p>' +
      '<p>Tìm điểm bất động (tâm đồng dạng) $I(x_1, x_2)$:</p>' +
      '$$\\begin{cases} 8x_1 - x_2 + 1 = x_1 \\\\ x_1 + 8x_2 = x_2 \\end{cases} \\iff \\begin{cases} 7x_1 - x_2 = -1 \\\\ x_1 = -7x_2 \\end{cases} \\iff x_2 = \\frac{1}{50},\\ x_1 = -\\frac{7}{50}.$$' +
      '<p>Phân tích $A = \\sqrt{65}\\begin{pmatrix} \\frac{8}{\\sqrt{65}} & -\\frac{1}{\\sqrt{65}} \\\\ \\frac{1}{\\sqrt{65}} & \\frac{8}{\\sqrt{65}} \\end{pmatrix}$, nên $f = V_I^{\\sqrt{65}} \\circ R(I, \\theta)$ với $\\cos\\theta = \\frac{8}{\\sqrt{65}},\\ \\sin\\theta = \\frac{1}{\\sqrt{65}}$ (tức $\\theta = \\arctan\\frac{1}{8}$).</p>'
  },
  {
    id: 'prac-2.8-3',
    level: 'intermediate',
    title: 'Tìm phép biến đổi tuyến tính và xác định tỉ số đồng dạng trong $\\mathbf{V}_E^3$',
    source: 'SGK Bài 2.58',
    statement: 'Trong $\\mathbf{V}_E^3$ với cơ sở trực chuẩn, cho các vectơ $\\vec{a} = (1, -2, 0)$, $\\vec{b} = (3, 1, 0)$, $\\vec{c} = (3, 1, 1)$ và $\\vec{a}\' = (-2, -4, 0)$, $\\vec{b}\' = (-6, 2, 0)$, $\\vec{c}\' = (-6, 2, 2)$. a) Xác định phép biến đổi tuyến tính $\\varphi$ sao cho $\\varphi(\\vec{a}) = \\vec{a}\'$, $\\varphi(\\vec{b}) = \\vec{b}\'$, $\\varphi(\\vec{c}) = \\vec{c}\'$. b) Giả sử $\\varphi$ liên kết với phép afin $f$, chứng tỏ $f$ là phép đồng dạng và tìm tỉ số đồng dạng của $f$.',
    quickCheck: {
      placeholder: 'Nhập tỉ số đồng dạng k, VD: 2',
      accept: ['2'],
      displayAnswer: '$\\varphi(x_1, x_2, x_3) = (-2x_1, 2x_2, 2x_3)$; $f$ là phép đồng dạng loại 2 tỉ số $k = 2$'
    },
    hints: [
      'Biểu diễn các vectơ cơ sở chuẩn $\\vec{e}_1, \\vec{e}_2, \\vec{e}_3$ qua $\\vec{a}, \\vec{b}, \\vec{c}$: chú ý $\\vec{c} - \\vec{b} = \\vec{e}_3$, $\\vec{a} + 2\\vec{b} = 7\\vec{e}_1$, $3\\vec{a} - \\vec{b} = -7\\vec{e}_2$.',
      'Kiểm tra ma trận $M(\\varphi)$ có thỏa $M^T M = k^2 I_3$.'
    ],
    solution: '<p><strong>a) Xác định $\\varphi$:</strong></p>' +
      '<p>Ta biểu diễn các vectơ cơ sở trực chuẩn $\\vec{e}_1, \\vec{e}_2, \\vec{e}_3$ theo $\\vec{a}, \\vec{b}, \\vec{c}$:</p>' +
      '<p>- $\\vec{e}_3 = \\vec{c} - \\vec{b} \\implies \\varphi(\\vec{e}_3) = \\vec{c}\' - \\vec{b}\' = (0, 0, 2) = 2\\vec{e}_3$.</p>' +
      '<p>- $7\\vec{e}_1 = \\vec{a} + 2\\vec{b} \\implies 7\\varphi(\\vec{e}_1) = \\vec{a}\' + 2\\vec{b}\' = (-14, 0, 0) \\implies \\varphi(\\vec{e}_1) = -2\\vec{e}_1$.</p>' +
      '<p>- $-7\\vec{e}_2 = 3\\vec{a} - \\vec{b} \\implies -7\\varphi(\\vec{e}_2) = 3\\vec{a}\' - \\vec{b}\' = (0, -14, 0) \\implies \\varphi(\\vec{e}_2) = 2\\vec{e}_2$.</p>' +
      '<p>Vậy ma trận của $\\varphi$ trong cơ sở trực chuẩn là $M = \\operatorname{diag}(-2, 2, 2)$, tức $\\varphi(x_1, x_2, x_3) = (-2x_1, 2x_2, 2x_3)$.</p>' +
      '<p><strong>b) Chứng tỏ $f$ là phép đồng dạng:</strong></p>' +
      '<p>Ta có $M^T M = \\operatorname{diag}(4, 4, 4) = 4 I_3$ và $\\det M = -8 < 0$. Do đó $\\varphi$ là ánh xạ tuyến tính đồng dạng (loại hai) với hệ số $k^2 = 4$, nên $f$ là phép đồng dạng nghịch của $\\mathbf{E}^3$ với tỉ số đồng dạng $k = 2$.</p>'
  },
  {
    id: 'prac-2.8-4',
    level: 'intermediate',
    title: 'Phương trình phép đồng dạng qua ảnh của mục tiêu trực chuẩn',
    source: 'SGK Bài 2.60',
    statement: 'Trong $\\mathbf{E}^2$, viết phương trình của phép đồng dạng thuận tỉ số $k > 0$ biến mục tiêu trực chuẩn $\\{E_0; \\vec{e}_1, \\vec{e}_2\\}$ thành mục tiêu $\\{E\'_0; \\vec{e}\'_1, \\vec{e}\'_2\\}$, biết góc định hướng $(\\widehat{\\vec{e}_1, \\vec{e}\'_1}) = \\alpha$ và tọa độ trực chuẩn của $E\'_0$ đối với $\\{E_0; \\vec{e}_1, \\vec{e}_2\\}$ là $(x_0, y_0)$. Áp dụng với $k = 2, \\alpha = 60^\\circ, E\'_0(1, -3)$ để tìm hoành độ $x\'_1$ của ảnh điểm $M(1, \\sqrt{3})$.',
    quickCheck: {
      placeholder: 'Nhập hoành độ x\'1 của M\' khi M(1, sqrt(3)), VD: -1',
      accept: ['-1'],
      displayAnswer: '$x\'_1 = k(\\cos\\alpha\\, x_1 - \\sin\\alpha\\, x_2) + x_0,\\ x\'_2 = k(\\sin\\alpha\\, x_1 + \\cos\\alpha\\, x_2) + y_0$; với $M(1,\\sqrt{3})$ thì $x\'_1 = -1$'
    },
    hints: [
      'Vì phép đồng dạng thuận góc $\\alpha$ tỉ số $k$, ta có $\\vec{e}\'_1 = k(\\cos\\alpha\\,\\vec{e}_1 + \\sin\\alpha\\,\\vec{e}_2)$ và $\\vec{e}\'_2 = k(-\\sin\\alpha\\,\\vec{e}_1 + \\cos\\alpha\\,\\vec{e}_2)$.',
      'Cột thứ nhất và thứ hai của ma trận biến đổi chính là tọa độ $\\vec{e}\'_1, \\vec{e}\'_2$.'
    ],
    solution: '<p>Phép đồng dạng thuận $f$ biến $E_0 \\mapsto E\'_0(x_0, y_0)$ và biến $\\{\\vec{e}_1, \\vec{e}_2\\}$ thành cặp vectơ trực giao cùng độ dài $k$ hợp với hướng dương một góc $\\alpha$:</p>' +
      '$$\\vec{e}\'_1 = (k\\cos\\alpha,\\ k\\sin\\alpha), \\qquad \\vec{e}\'_2 = (-k\\sin\\alpha,\\ k\\cos\\alpha).$$' +
      '<p>Do đó phương trình tọa độ của $f$ đối với mục tiêu $\\{E_0; \\vec{e}_1, \\vec{e}_2\\}$ là:</p>' +
      '$$\\begin{cases} x\'_1 = k\\cos\\alpha\\, x_1 - k\\sin\\alpha\\, x_2 + x_0 \\\\ x\'_2 = k\\sin\\alpha\\, x_1 + k\\cos\\alpha\\, x_2 + y_0 \\end{cases}$$' +
      '<p>Áp dụng với $k = 2$, $\\alpha = 60^\\circ$ ($\\cos 60^\\circ = \\frac{1}{2}, \\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$) và $E\'_0(1, -3)$:</p>' +
      '$$\\begin{cases} x\'_1 = x_1 - \\sqrt{3}x_2 + 1 \\\\ x\'_2 = \\sqrt{3}x_1 + x_2 - 3 \\end{cases}$$' +
      '<p>Với $M(1, \\sqrt{3})$, ta có $x\'_1 = 1 - \\sqrt{3}\\cdot\\sqrt{3} + 1 = -1$ (và $x\'_2 = 2\\sqrt{3} - 3$).</p>'
  },
  {
    id: 'prac-2.8-5',
    level: 'intermediate',
    title: 'Phép đồng dạng bảo toàn góc và tính vuông góc giữa các phẳng',
    source: 'SGK Bài 2.57',
    statement: 'Chứng tỏ rằng mọi phép đồng dạng $f$ của không gian Ơclit $\\mathbf{E}^n$ đều bảo toàn góc giữa hai đường thẳng, góc giữa đường thẳng và siêu phẳng, góc giữa hai siêu phẳng, và biến hai phẳng vuông góc thành hai phẳng vuông góc.',
    quickCheck: null,
    hints: [
      'Gọi $\\varphi$ là ánh xạ tuyến tính liên kết với $f$ ($\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$, $|\\varphi(\\vec{u})| = k|\\vec{u}|$ với $k > 0$).',
      'Chứng minh $\\cos(\\widehat{\\varphi(\\vec{u}), \\varphi(\\vec{v})}) = \\cos(\\widehat{\\vec{u}, \\vec{v}})$ và ảnh của $\\vec{\\alpha}^\\perp$ là $\\varphi(\\vec{\\alpha})^\\perp$.'
    ],
    solution: '<p>Gọi $\\varphi$ là ánh xạ tuyến tính liên kết với phép đồng dạng $f$ (tỉ số $k > 0$). Khi đó với mọi $\\vec{u}, \\vec{v} \\in \\mathbf{V}_E^n$:</p>' +
      '$$\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v}), \\qquad |\\varphi(\\vec{u})| = k|\\vec{u}|.$$' +
      '<p>1) <em>Bảo toàn góc giữa hai vectơ (nên bảo toàn góc giữa hai đường thẳng):</em> với $\\vec{u}, \\vec{v} \\neq \\vec{0}$,</p>' +
      '$$\\frac{|\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v})|}{|\\varphi(\\vec{u})||\\varphi(\\vec{v})|} = \\frac{k^2|\\vec{u}\\cdot\\vec{v}|}{k|\\vec{u}|\\cdot k|\\vec{v}|} = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|}.$$' +
      '<p>2) <em>Bảo toàn tính vuông góc giữa hai phẳng:</em> nếu $\\vec{\\alpha} \\perp \\vec{\\beta}$ (tức $\\vec{u}\\cdot\\vec{v} = 0$ với mọi $\\vec{u} \\in \\vec{\\alpha}, \\vec{v} \\in \\vec{\\beta}$) thì $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v}) = 0$, nên $f(\\alpha) \\perp f(\\beta)$.</p>' +
      '<p>3) <em>Bảo toàn góc đường thẳng – siêu phẳng và góc hai siêu phẳng:</em> vì $\\varphi$ biến đường thẳng pháp tuyến của siêu phẳng $(P)$ thành đường thẳng pháp tuyến của $f(P)$, và biến hình chiếu vuông góc $d\'$ của $d$ lên $(P)$ thành hình chiếu vuông góc $f(d\')$ của $f(d)$ lên $f(P)$, nên mọi góc liên quan đều được bảo toàn nguyên vẹn.</p>'
  },
  {
    id: 'prac-2.8-6',
    level: 'advanced',
    title: 'Điểm kép duy nhất của phép đồng dạng có tỉ số k khác 1 trong $\\mathbf{E}^2$',
    source: 'SGK Bài 2.61',
    statement: 'Chứng minh rằng bất kì một phép đồng dạng $f$ nào của mặt phẳng $\\mathbf{E}^2$ không phải là phép đẳng cự (tức có tỉ số đồng dạng $k \\neq 1$) đều có duy nhất một điểm kép.',
    quickCheck: null,
    hints: [
      'Phương trình tìm điểm kép là $(A - I_2)[x] = -[b]$. Cần chứng minh $\\det(A - I_2) \\neq 0$.',
      'Với ánh xạ tuyến tính đồng dạng $\\varphi$ trên $\\mathbf{V}_E^2$ có tỉ số $k \\neq 1$, nếu $\\varphi(\\vec{u}) = \\vec{u}$ thì $|\\varphi(\\vec{u})| = k|\\vec{u}| = |\\vec{u}| \\implies \\vec{u} = \\vec{0}$!'
    ],
    solution: '<p>Chọn một mục tiêu trực chuẩn của $\\mathbf{E}^2$. Phép đồng dạng $f$ có phương trình $[x\'] = A[x] + [b]$, với ánh xạ tuyến tính liên kết $\\varphi$ thỏa mãn $|\\varphi(\\vec{u})| = k|\\vec{u}|$ cho mọi $\\vec{u} \\in \\mathbf{V}_E^2$, trong đó $k > 0$ và $k \\neq 1$.</p>' +
      '<p>Phương trình xác định điểm kép $M(x)$ của $f$ là $f(M) = M \\iff (A - I_2)[x] = -[b]$.</p>' +
      '<p>Giả sử có vectơ $\\vec{u} \\in \\mathbf{V}_E^2$ thỏa $(A - I_2)[\\vec{u}] = [0]$, tức $\\varphi(\\vec{u}) = \\vec{u}$. Lấy độ dài hai vế:</p>' +
      '$$|\\varphi(\\vec{u})| = |\\vec{u}| \\iff k|\\vec{u}| = |\\vec{u}| \\iff (k - 1)|\\vec{u}| = 0.$$' +
      '<p>Vì $k \\neq 1$ nên bắt buộc $|\\vec{u}| = 0 \\implies \\vec{u} = \\vec{0}$. Điều đó chứng tỏ $\\ker(\\varphi - \\operatorname{id}) = \\{\\vec{0}\\}$, hay ma trận $A - I_2$ khả nghịch ($\\det(A - I_2) \\neq 0$).</p>' +
      '<p>Vậy hệ $(A - I_2)[x] = -[b]$ có nghiệm duy nhất $[x] = -(A - I_2)^{-1}[b]$, tức $f$ có duy nhất một điểm kép trong $\\mathbf{E}^2$ (lập luận hoàn toàn tương tự cũng đúng trong $\\mathbf{E}^n$ bất kì!).</p>'
  }
];

/* =========================================================
   §2.9 — Siêu mặt bậc hai trong E^n: Chéo hóa & Phương chính
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.9'] = [
  {
    id: 'prac-2.9-1',
    level: 'basic',
    title: 'Chính tắc hóa Ơclit đường bậc hai có tâm trong $\\mathbf{E}^2$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, cho đường bậc hai $(C): 5x_1^2 + 4x_1x_2 + 5x_2^2 - 21 = 0$. Đưa $(C)$ về dạng chính tắc Ơclit, gọi tên hình dạng của $(C)$ và tính độ dài bán trục lớn.',
    quickCheck: {
      placeholder: 'Nhập độ dài bán trục lớn, VD: sqrt(7)',
      accept: ['sqrt(7)', 'can(7)'],
      displayAnswer: 'Elip $\\frac{X_1^2}{3} + \\frac{X_2^2}{7} = 1$, bán trục lớn $\\sqrt{7}$'
    },
    hints: [
      'Lập ma trận đối xứng $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 5 \\end{pmatrix}$ của phần bậc hai và tìm các giá trị riêng $\\lambda_1, \\lambda_2$.',
      'Phương trình sau khi xoay trục trực chuẩn có dạng $\\lambda_1 X_1^2 + \\lambda_2 X_2^2 = 21$.'
    ],
    solution: '<p>Ma trận phần bậc hai của $(C)$ là $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 5 \\end{pmatrix}$. Phương trình đặc trưng:</p>' +
      '$$\\det(A - \\lambda I_2) = (5 - \\lambda)^2 - 4 = \\lambda^2 - 10\\lambda + 21 = 0 \\iff \\lambda_1 = 7,\\ \\lambda_2 = 3.$$' +
      '<p>Các vectơ riêng trực chuẩn tương ứng là $\\vec{e}\'_1 = \\frac{1}{\\sqrt{2}}(1, 1)$ (ứng với $\\lambda_1 = 7$) và $\\vec{e}\'_2 = \\frac{1}{\\sqrt{2}}(-1, 1)$ (ứng với $\\lambda_2 = 3$, lập thành cơ sở thuận).</p>' +
      '<p>Trong mục tiêu trực chuẩn mới $\\{O; \\vec{e}\'_1, \\vec{e}\'_2\\}$, phương trình $(C)$ trở thành:</p>' +
      '$$7X_1^2 + 3X_2^2 - 21 = 0 \\iff \\frac{X_1^2}{3} + \\frac{X_2^2}{7} = 1.$$' +
      '<p>Vậy $(C)$ là một <strong>đường elip</strong> có bán trục nhỏ $\\sqrt{3}$ và bán trục lớn $\\sqrt{7}$.</p>'
  },
  {
    id: 'prac-2.9-2',
    level: 'basic',
    title: 'Tìm tâm, dạng chính tắc và hai trục đối xứng của hypebol trong $\\mathbf{E}^2$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, cho đường bậc hai $(H): x_1x_2 - 4x_1 + 2x_2 - 10 = 0$. Tìm tọa độ tâm đối xứng $I$, đưa $(H)$ về dạng chính tắc Ơclit và viết phương trình hai trục đối xứng của $(H)$.',
    quickCheck: {
      placeholder: 'Nhập tọa độ tâm I, VD: (-2,4)',
      accept: ['(-2,4)', '-2,4'],
      displayAnswer: 'Tâm $I(-2, 4)$; chính tắc $\\frac{X_1^2}{4} - \\frac{X_2^2}{4} = 1$; hai trục: $x_1-x_2+6=0$ và $x_1+x_2-2=0$'
    },
    hints: [
      'Tìm tâm $I$ bằng cách giải hệ $\\frac{\\partial F}{\\partial x_1} = 0$ và $\\frac{\\partial F}{\\partial x_2} = 0$.',
      'Tịnh tiến gốc tọa độ về $I$ rồi xoay $45^\\circ$ để khử số hạng $u_1u_2$.'
    ],
    solution: '<p>Giải hệ tìm tâm đối xứng $I(x_1, x_2)$:</p>' +
      '$$\\begin{cases} x_2 - 4 = 0 \\\\ x_1 + 2 = 0 \\end{cases} \\implies I(-2, 4).$$' +
      '<p>Thực hiện phép tịnh tiến $x_1 = u_1 - 2,\\ x_2 = u_2 + 4$, phương trình $(H)$ trở thành:</p>' +
      '$$(u_1 - 2)(u_2 + 4) - 4(u_1 - 2) + 2(u_2 + 4) - 10 = u_1 u_2 - 2 = 0.$$' +
      '<p>Ma trận $A = \\begin{pmatrix} 0 & 1/2 \\\\ 1/2 & 0 \\end{pmatrix}$ có các giá trị riêng $\\lambda_1 = \\frac{1}{2}$ (vectơ riêng $\\vec{e}\'_1 = \\frac{1}{\\sqrt{2}}(1, 1)$) và $\\lambda_2 = -\\frac{1}{2}$ (vectơ riêng $\\vec{e}\'_2 = \\frac{1}{\\sqrt{2}}(-1, 1)$).</p>' +
      '<p>Xoay hệ trục $45^\\circ$ theo $u_1 = \\frac{X_1 - X_2}{\\sqrt{2}},\\ u_2 = \\frac{X_1 + X_2}{\\sqrt{2}}$, ta thu được phương trình chính tắc:</p>' +
      '$$\\frac{X_1^2 - X_2^2}{2} - 2 = 0 \\iff \\frac{X_1^2}{4} - \\frac{X_2^2}{4} = 1 \\quad (\\text{hypebol vuông}).$$' +
      '<p>Hai trục đối xứng đi qua tâm $I(-2, 4)$ theo các phương chính $(1, 1)$ và $(-1, 1)$ lần lượt có phương trình $x_1 - x_2 + 6 = 0$ và $x_1 + x_2 - 2 = 0$.</p>'
  },
  {
    id: 'prac-2.9-3',
    level: 'intermediate',
    title: 'Chính tắc hóa Ơclit đường parabol, tìm đỉnh và trục đối xứng',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, đưa đường bậc hai $(P): 9x_1^2 - 24x_1x_2 + 16x_2^2 - 10x_1 - 20x_2 + 25 = 0$ về dạng chính tắc Ơclit $X_1^2 = 2pX_2$ ($p > 0$). Tìm tham số tiêu $p$, tọa độ đỉnh $S$ và phương trình trục đối xứng của $(P)$.',
    quickCheck: {
      placeholder: 'Nhập tham số p, VD: 2/5',
      accept: ['2/5', '0.4'],
      displayAnswer: '$X_1^2 = \\frac{4}{5}X_2$ ($p = \\frac{2}{5}$), đỉnh $S\\left(\\frac{21}{25}, \\frac{22}{25}\\right)$, trục $3x_1 - 4x_2 + 1 = 0$'
    },
    hints: [
      'Nhận xét $9x_1^2 - 24x_1x_2 + 16x_2^2 = (3x_1 - 4x_2)^2$, nên ma trận $A$ có $\\lambda_1 = 25$ và $\\lambda_2 = 0$.',
      'Dùng cơ sở trực chuẩn thuận $\\vec{e}\'_1 = \\left(\\frac{3}{5}, -\\frac{4}{5}\\right)$, $\\vec{e}\'_2 = \\left(\\frac{4}{5}, \\frac{3}{5}\\right)$ để nhóm bình phương đủ theo $u_1$.'
    ],
    solution: '<p>Ma trận $A = \\begin{pmatrix} 9 & -12 \\\\ -12 & 16 \\end{pmatrix}$ có hai giá trị riêng $\\lambda_1 = 25$ (vectơ riêng $\\vec{e}\'_1 = \\left(\\frac{3}{5}, -\\frac{4}{5}\\right)$) và $\\lambda_2 = 0$ (vectơ riêng $\\vec{e}\'_2 = \\left(\\frac{4}{5}, \\frac{3}{5}\\right)$). Phép đổi tọa độ trực chuẩn thuận là:</p>' +
      '$$\\begin{cases} x_1 = \\frac{3}{5}u_1 + \\frac{4}{5}u_2 \\\\ x_2 = -\\frac{4}{5}u_1 + \\frac{3}{5}u_2 \\end{cases}$$' +
      '<p>Khi đó $3x_1 - 4x_2 = 5u_1$ và $-10x_1 - 20x_2 = 10u_1 - 20u_2$. Thế vào phương trình $(P)$:</p>' +
      '$$25u_1^2 + 10u_1 - 20u_2 + 25 = 0 \\iff 25\\left(u_1 + \\frac{1}{5}\\right)^2 = 20\\left(u_2 - \\frac{6}{5}\\right).$$' +
      '<p>Đặt $X_1 = u_1 + \\frac{1}{5},\\ X_2 = u_2 - \\frac{6}{5}$, ta được phương trình chính tắc:</p>' +
      '$$X_1^2 = \\frac{4}{5}X_2 \\implies 2p = \\frac{4}{5} \\implies p = \\frac{2}{5}.$$' +
      '<p>Đỉnh $S$ ứng với $u_1 = -\\frac{1}{5},\\ u_2 = \\frac{6}{5}$, cho tọa độ ban đầu $x_1 = \\frac{-3+24}{25} = \\frac{21}{25},\\ x_2 = \\frac{4+18}{25} = \\frac{22}{25}$, tức $S\\left(\\frac{21}{25}, \\frac{22}{25}\\right)$.</p>' +
      '<p>Trục đối xứng của parabol là $X_1 = 0 \\iff u_1 + \\frac{1}{5} = 0 \\iff \\frac{3}{5}x_1 - \\frac{4}{5}x_2 + \\frac{1}{5} = 0 \\iff 3x_1 - 4x_2 + 1 = 0$.</p>'
  },
  {
    id: 'prac-2.9-4',
    level: 'intermediate',
    title: 'Chính tắc hóa mặt bậc hai có tham số trong $\\mathbf{E}^3$',
    source: 'SGK Bài 2.70',
    statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho mặt bậc hai $(S): x_2x_3 + x_3x_1 + x_1x_2 + p(x_1 + x_2 + x_3) + q = 0$ với $p, q \\in \\mathbb{R}$. Hãy biện luận và viết phương trình chính tắc Ơclit của $(S)$ theo $p, q$, đồng thời tìm tọa độ tâm $I$ khi $p = 1, q = 0$.',
    quickCheck: {
      placeholder: 'Khi p=1, q=0, nhập tọa độ tâm I, VD: (-1/2,-1/2,-1/2)',
      accept: ['(-1/2,-1/2,-1/2)', '(-0.5,-0.5,-0.5)', '-1/2,-1/2,-1/2'],
      displayAnswer: 'Hypeboloit 2 tầng ($3p^2>4q$), mặt nón ($3p^2=4q$), hypeboloit 1 tầng ($3p^2<4q$); khi $p=1,q=0$: $I\\left(-\\frac{1}{2},-\\frac{1}{2},-\\frac{1}{2}\\right)$'
    },
    hints: [
      'Viết ma trận $A = \\frac{1}{2}(J - I_3)$ với $J$ là ma trận toàn số $1$, suy ra các giá trị riêng $1$ (bội $1$) và $-\\frac{1}{2}$ (bội $2$).',
      'Vectơ riêng ứng với $\\lambda_1 = 1$ là $\\vec{e}\'_1 = \\frac{1}{\\sqrt{3}}(1, 1, 1)$, nên $x_1 + x_2 + x_3 = \\sqrt{3}u_1$.'
    ],
    solution: '<p>Ma trận dạng toàn phương là $A = \\begin{pmatrix} 0 & 1/2 & 1/2 \\\\ 1/2 & 0 & 1/2 \\\\ 1/2 & 1/2 & 0 \\end{pmatrix}$. Dễ thấy $\\det(A - \\lambda I_3) = -(\\lambda - 1)\\left(\\lambda + \\frac{1}{2}\\right)^2$, nên $A$ có các giá trị riêng $\\lambda_1 = 1$ (bội $1$) và $\\lambda_2 = \\lambda_3 = -\\frac{1}{2}$ (bội $2$).</p>' +
      '<p>Chọn cơ sở trực chuẩn thuận gồm các vectơ riêng: $\\vec{e}\'_1 = \\frac{1}{\\sqrt{3}}(1, 1, 1)$, $\\vec{e}\'_2 = \\frac{1}{\\sqrt{2}}(1, -1, 0)$, $\\vec{e}\'_3 = \\frac{1}{\\sqrt{6}}(1, 1, -2)$. Vì $x_1 + x_2 + x_3 = \\sqrt{3}\\,u_1$, phương trình $(S)$ trở thành:</p>' +
      '$$u_1^2 - \\frac{1}{2}u_2^2 - \\frac{1}{2}u_3^2 + p\\sqrt{3}\\,u_1 + q = 0 \\iff \\left(u_1 + \\frac{p\\sqrt{3}}{2}\\right)^2 - \\frac{1}{2}u_2^2 - \\frac{1}{2}u_3^2 = \\frac{3p^2}{4} - q.$$' +
      '<p>Đặt $X_1 = u_1 + \\frac{p\\sqrt{3}}{2},\\ X_2 = u_2,\\ X_3 = u_3$ và $c = \\frac{3p^2}{4} - q$. Phương trình chính tắc là:</p>' +
      '<p>- Nếu $3p^2 > 4q$ ($c > 0$): $\\frac{X_1^2}{c} - \\frac{X_2^2}{2c} - \\frac{X_3^2}{2c} = 1$ (<strong>hypeboloit hai tầng</strong>).</p>' +
      '<p>- Nếu $3p^2 = 4q$ ($c = 0$): $X_1^2 - \\frac{1}{2}X_2^2 - \\frac{1}{2}X_3^2 = 0$ (<strong>mặt nón bậc hai</strong>).</p>' +
      '<p>- Nếu $3p^2 < 4q$ ($c < 0$): $\\frac{X_2^2}{2|c|} + \\frac{X_3^2}{2|c|} - \\frac{X_1^2}{|c|} = 1$ (<strong>hypeboloit một tầng</strong>).</p>' +
      '<p>Với $p = 1, q = 0$, tâm $I$ ứng với $u_1 = -\\frac{\\sqrt{3}}{2}, u_2 = u_3 = 0$, suy ra $I = -\\frac{\\sqrt{3}}{2}\\vec{e}\'_1 = \\left(-\\frac{1}{2}, -\\frac{1}{2}, -\\frac{1}{2}\\right)$.</p>'
  },
  {
    id: 'prac-2.9-5',
    level: 'advanced',
    title: 'Paraboloid eliptic: Phương chính, mặt phẳng kính chính và đỉnh trong $\\mathbf{E}^3$',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho mặt bậc hai $(S): 2x_1^2 + 2x_2^2 + 5x_3^2 - 4x_1x_2 - 4x_1 - 4x_2 - 10x_3 + 11 = 0$. Tìm các phương chính, các mặt phẳng kính chính, đưa $(S)$ về dạng chính tắc Ơclit và tìm tọa độ đỉnh của $(S)$.',
    quickCheck: {
      placeholder: 'Nhập tọa độ đỉnh, VD: (3/4,3/4,1)',
      accept: ['(3/4,3/4,1)', '(0.75,0.75,1)', '3/4,3/4,1'],
      displayAnswer: 'Paraboloid eliptic $4X_2^2 + 5X_3^2 = 4\\sqrt{2}X_1$, đỉnh $\\left(\\frac{3}{4}, \\frac{3}{4}, 1\\right)$'
    },
    hints: [
      'Ma trận $A$ là dạng khối với khối $2\\times 2$ $\\begin{pmatrix} 2 & -2 \\\\ -2 & 2 \\end{pmatrix}$ và phần tử $5$.',
      'Với phương chính không tiệm cận ứng với $\\lambda \\neq 0$, mặt phẳng kính chính được viết ngay qua $v_1 F\'_{x_1} + v_2 F\'_{x_2} + v_3 F\'_{x_3} = 0$.'
    ],
    solution: '<p>Ma trận $A = \\begin{pmatrix} 2 & -2 & 0 \\\\ -2 & 2 & 0 \\\\ 0 & 0 & 5 \\end{pmatrix}$ có ba giá trị riêng và ba phương chính trực chuẩn thuận là:</p>' +
      '<p>- $\\lambda_1 = 0$: $\\vec{e}\'_1 = \\frac{1}{\\sqrt{2}}(1, 1, 0)$ (có $x_1 + x_2 = \\sqrt{2}\\,u_1$).</p>' +
      '<p>- $\\lambda_2 = 4$: $\\vec{e}\'_2 = \\frac{1}{\\sqrt{2}}(-1, 1, 0)$.</p>' +
      '<p>- $\\lambda_3 = 5$: $\\vec{e}\'_3 = (0, 0, 1)$.</p>' +
      '<p>Chuyển sang tọa độ $(u_1, u_2, u_3)$ qua phép xoay trực giao trên:</p>' +
      '$$4u_2^2 + 5u_3^2 - 4\\sqrt{2}\\,u_1 - 10u_3 + 11 = 0 \\iff 4u_2^2 + 5(u_3 - 1)^2 = 4\\sqrt{2}\\left(u_1 - \\frac{3\\sqrt{2}}{4}\\right).$$' +
      '<p>Đặt $X_1 = u_1 - \\frac{3\\sqrt{2}}{4},\\ X_2 = u_2,\\ X_3 = u_3 - 1$, ta thu được dạng chính tắc của <strong>paraboloid eliptic</strong>:</p>' +
      '$$4X_2^2 + 5X_3^2 = 4\\sqrt{2}\\,X_1.$$' +
      '<p>Đỉnh ứng với $(X_1, X_2, X_3) = (0, 0, 0)$, tức $u_1 = \\frac{3\\sqrt{2}}{4}, u_2 = 0, u_3 = 1$, cho tọa độ gốc $I\\left(\\frac{3}{4}, \\frac{3}{4}, 1\\right)$.</p>' +
      '<p>Mặt bậc hai có hai mặt phẳng kính chính ứng với $\\lambda_2 = 4$ và $\\lambda_3 = 5$: $X_2 = 0 \\iff x_1 - x_2 = 0$ và $X_3 = 0 \\iff x_3 - 1 = 0$ (phương $\\lambda_1 = 0$ không có mặt phẳng kính chính).</p>'
  },
  {
    id: 'prac-2.9-6',
    level: 'advanced',
    title: 'Đặc trưng vectơ riêng của phương chính và siêu phẳng kính chính',
    source: 'Nâng cao ĐHSP',
    statement: 'Cho siêu mặt bậc hai $(S)$ trong $\\mathbf{E}^n$ có phương trình $F(x) = \\sum_{i,j=1}^n a_{ij}x_ix_j + 2\\sum_{i=1}^n a_i x_i + a_0 = 0$ ($A = (a_{ij}) \\neq 0$ đối xứng). Chứng minh rằng một vectơ $\\vec{v} \\neq \\vec{0}$ là phương chính của $(S)$ khi và chỉ khi $\\vec{v}$ là vectơ riêng của ma trận $A$, và nếu $\\vec{v}$ ứng với giá trị riêng $\\lambda \\neq 0$ thì siêu phẳng kính liên hợp với phương $\\vec{v}$ là một siêu phẳng đối xứng trực giao của $(S)$.',
    quickCheck: null,
    hints: [
      'Phương $\\vec{v}$ là phương chính của $(S)$ nếu đường kính liên hợp (siêu phẳng kính $\\sum v_i F\'_{x_i} = 0$) trực giao với $\\vec{v}$, hoặc nếu $A[\\vec{v}]$ cùng phương với $\\vec{v}$ (khi tiệm cận $\\vec{v}^T A \\vec{v} = 0$ cũng thỏa khi $A[\\vec{v}] = [0]$).',
      'Khi $A[\\vec{v}] = \\lambda[\\vec{v}]$ với $\\lambda \\neq 0$, xét phép đối xứng qua siêu phẳng kính đó.'
    ],
    solution: '<p>Trong mục tiêu trực chuẩn, siêu phẳng kính liên hợp với phương $\\vec{v} = (v_1, \\dots, v_n) \\neq \\vec{0}$ có phương trình:</p>' +
      '$$\\sum_{i=1}^n v_i \\left(\\sum_{j=1}^n a_{ij}x_j + a_i\\right) = 0 \\iff (A[\\vec{v}])^T [x] + [a]^T [\\vec{v}] = 0.$$' +
      '<p>Theo định nghĩa, $\\vec{v}$ là <strong>phương chính</strong> của $(S)$ nếu hoặc $A[\\vec{v}] = [0]$ (tức $\\vec{v}$ là vectơ riêng ứng với $\\lambda = 0$), hoặc $A[\\vec{v}] \\neq [0]$ và siêu phẳng kính liên hợp trực giao với $\\vec{v}$, tức vectơ pháp tuyến $A[\\vec{v}]$ của siêu phẳng kính đó cùng phương với $\\vec{v}$: tồn tại $\\lambda \\neq 0$ sao cho $A[\\vec{v}] = \\lambda[\\vec{v}]$. Hợp cả hai trường hợp lại, $\\vec{v}$ là phương chính $\\iff \\exists \\lambda \\in \\mathbb{R}: A[\\vec{v}] = \\lambda[\\vec{v}]$.</p>' +
      '<p>Khi $\\lambda \\neq 0$, phương trình siêu phẳng kính trở thành $\\lambda(\\vec{v}\\cdot\\vec{x}) + \\vec{a}\\cdot\\vec{v} = 0$ (luôn xác định một siêu phẳng $(\\Pi)$ trực giao với $\\vec{v}$). Mọi dây cung của $(S)$ song song với $\\vec{v}$ có trung điểm nằm trên $(\\Pi)$ và vuông góc với $(\\Pi)$, nên phép đối xứng qua siêu phẳng $(\\Pi)$ biến $(S)$ thành chính nó (tức $(\\Pi)$ là một siêu phẳng kính chính — đối xứng trực giao của $(S)$).</p>'
  }
];

/* =========================================================
   §2.10 — Siêu cầu, Phương tích & Siêu phẳng đẳng phương
   ========================================================= */
window.AfinApp.LESSON_EXERCISES['2.10'] = [
  {
    id: 'prac-2.10-1',
    level: 'basic',
    title: 'Tìm tâm và bán kính của mặt cầu trong $\\mathbf{E}^3$',
    source: 'SGK Bài 2.64',
    statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, xác định tâm và bán kính của hai mặt cầu sau: a) $(S_1): x_1^2 + x_2^2 + x_3^2 - 12x_1 + 4x_2 - 6x_3 = 0$; b) $(S_2): x_1^2 + x_2^2 + x_3^2 - 6x_3 - 7 = 0$. (Khi kiểm tra nhanh, nhập tổng $R_1 + R_2$).',
    quickCheck: {
      placeholder: 'Nhập tổng R1 + R2, VD: 11',
      accept: ['11'],
      displayAnswer: 'a) $I_1(6, -2, 3), R_1 = 7$; b) $I_2(0, 0, 3), R_2 = 4$ (tổng $R_1 + R_2 = 11$)'
    },
    hints: [
      'Nhóm bình phương đủ $(x_i - a_i)^2$ hoặc dùng công thức tâm $I_i = -b_i/2$ và $R = \\sqrt{\\sum a_i^2 - c}$.'
    ],
    solution: '<p><strong>a)</strong> Viết lại phương trình $(S_1)$ dưới dạng chính tắc:</p>' +
      '$$(x_1 - 6)^2 + (x_2 + 2)^2 + (x_3 - 3)^2 = 36 + 4 + 9 = 49.$$' +
      '<p>Vậy $(S_1)$ có tâm $I_1(6, -2, 3)$ và bán kính $R_1 = 7$.</p>' +
      '<p><strong>b)</strong> Viết lại phương trình $(S_2)$:</p>' +
      '$$x_1^2 + x_2^2 + (x_3 - 3)^2 = 9 + 7 = 16.$$' +
      '<p>Vậy $(S_2)$ có tâm $I_2(0, 0, 3)$ và bán kính $R_2 = 4$ (tổng $R_1 + R_2 = 11$).</p>'
  },
  {
    id: 'prac-2.10-2',
    level: 'basic',
    title: 'Vị trí tương đối giữa siêu phẳng và siêu cầu trong $\\mathbf{E}^n$',
    source: 'SGK Bài 2.66',
    statement: 'Trong $\\mathbf{E}^n$ với mục tiêu trực chuẩn, xét vị trí tương đối giữa siêu phẳng $(P): x_n = 0$ và siêu cầu $(S): \\sum_{i=1}^n (x_i - a_i)^2 - R^2 = 0$ ($R > 0$). Khi chúng cắt nhau, xác định tâm và bán kính của siêu cầu giao tuyến trong $(P)$. Áp dụng tính bán kính giao tuyến $r$ khi $n = 4$, $(a_1, a_2, a_3, a_4) = (1, 2, 3, 4)$ và $R = 5$.',
    quickCheck: {
      placeholder: 'Nhập bán kính giao tuyến r khi a4=4, R=5',
      accept: ['3'],
      displayAnswer: '$r = \\sqrt{R^2 - a_n^2}$; áp dụng được $r = 3$'
    },
    hints: [
      'Khoảng cách từ tâm $I(a_1, \\dots, a_n)$ đến siêu phẳng $(P): x_n = 0$ là $d(I, P) = |a_n|$.',
      'Khi $|a_n| < R$, thay $x_n = 0$ vào phương trình của $(S)$.'
    ],
    solution: '<p>Siêu cầu $(S)$ có tâm $I(a_1, \\dots, a_{n-1}, a_n)$ và bán kính $R > 0$. Khoảng cách từ $I$ đến siêu phẳng $(P): x_n = 0$ là $d(I, P) = |a_n|$.</p>' +
      '<p>- Nếu $|a_n| > R$: $(P)$ và $(S)$ không có điểm chung.</p>' +
      '<p>- Nếu $|a_n| = R$: $(P)$ tiếp xúc với $(S)$ tại điểm duy nhất $H(a_1, \\dots, a_{n-1}, 0)$.</p>' +
      '<p>- Nếu $|a_n| < R$: thay $x_n = 0$ vào $(S)$ ta thu được $\\sum_{i=1}^{n-1} (x_i - a_i)^2 = R^2 - a_n^2 > 0$. Do đó $(S) \\cap (P)$ là một $(n-2)$-siêu cầu nằm trong $(P)$ có tâm $H(a_1, \\dots, a_{n-1}, 0)$ và bán kính $r = \\sqrt{R^2 - a_n^2}$.</p>' +
      '<p>Áp dụng với $n = 4$, $a_4 = 4$, $R = 5$: $r = \\sqrt{5^2 - 4^2} = 3$.</p>'
  },
  {
    id: 'prac-2.10-3',
    level: 'intermediate',
    title: 'Siêu cầu ngoại tiếp đơn hình vuông góc (E_0, A_1, ..., A_n)',
    source: 'SGK Bài 2.68',
    statement: 'Trong $\\mathbf{E}^n$ với mục tiêu trực chuẩn $\\{E_0; \\vec{e}_1, \\dots, \\vec{e}_n\\}$, cho $n$ điểm $A_i = (0, \\dots, a_i, \\dots, 0)$ với $a_i \\neq 0$ ở tọa độ thứ $i$ ($i = 1, \\dots, n$). Xác định tâm và bán kính của siêu cầu đi qua $n+1$ điểm $E_0, A_1, \\dots, A_n$. Áp dụng tính bán kính $R$ khi $n = 3$ và $A_1(2,0,0), A_2(0,4,0), A_3(0,0,4)$.',
    quickCheck: {
      placeholder: 'Nhập bán kính R áp dụng, VD: 3',
      accept: ['3'],
      displayAnswer: '$I\\left(\\frac{a_1}{2}, \\dots, \\frac{a_n}{2}\\right)$, $R = \\frac{1}{2}\\sqrt{\\sum_{i=1}^n a_i^2}$ (áp dụng: $R = 3$)'
    },
    hints: [
      'Phương trình siêu cầu tổng quát đi qua gốc $E_0(0, \\dots, 0)$ có hệ số tự do bằng $0$: $\\sum_{i=1}^n x_i^2 - 2\\sum_{i=1}^n c_i x_i = 0$.',
      'Thay tọa độ từng điểm $A_i$ vào phương trình để tìm ngay $c_i$.'
    ],
    solution: '<p>Giả sử siêu cầu $(S)$ có tâm $I(c_1, c_2, \\dots, c_n)$ và bán kính $R$. Vì $(S)$ đi qua gốc tọa độ $E_0(0, \\dots, 0)$ nên phương trình của $(S)$ có dạng:</p>' +
      '$$\\sum_{k=1}^n x_k^2 - 2\\sum_{k=1}^n c_k x_k = 0.$$' +
      '<p>Thay tọa độ điểm $A_i(0, \\dots, a_i, \\dots, 0)$ ($a_i \\neq 0$) vào phương trình trên ta được $a_i^2 - 2c_i a_i = 0 \\implies c_i = \\frac{a_i}{2}$ với mọi $i = 1, \\dots, n$.</p>' +
      '<p>Vậy tâm siêu cầu là $I\\left(\\frac{a_1}{2}, \\frac{a_2}{2}, \\dots, \\frac{a_n}{2}\\right)$ và bán kính là:</p>' +
      '$$R = d(I, E_0) = \\frac{1}{2}\\sqrt{\\sum_{i=1}^n a_i^2}.$$' +
      '<p>Áp dụng với $n = 3$, $A_1(2,0,0), A_2(0,4,0), A_3(0,0,4)$: tâm $I(1, 2, 2)$ và $R = \\frac{1}{2}\\sqrt{2^2 + 4^2 + 4^2} = \\frac{6}{2} = 3$.</p>'
  },
  {
    id: 'prac-2.10-4',
    level: 'intermediate',
    title: 'Quỹ tích điểm thỏa mãn $d^2(M, A) + d^2(M, B) = d^2(M, C)$ trong $\\mathbf{E}^n$',
    source: 'SGK Bài 2.67',
    statement: 'Trong $\\mathbf{E}^n$, cho ba điểm $A, B, C$ phân biệt. Tìm quỹ tích những điểm $M \\in \\mathbf{E}^n$ thỏa mãn $d^2(M, A) + d^2(M, B) = d^2(M, C)$. Áp dụng trong $\\mathbf{E}^3$ với $A(1,0,0), B(-1,0,0), C(0,0,2)$ để tìm bán kính mặt cầu quỹ tích.',
    quickCheck: {
      placeholder: 'Nhập bán kính R áp dụng, VD: sqrt(6)',
      accept: ['sqrt(6)', 'can(6)'],
      displayAnswer: 'Khi $\\overrightarrow{CA}\\cdot\\overrightarrow{CB} > 0$: siêu cầu tâm $K = A + B - C$ bán kính $\\sqrt{2\\overrightarrow{CA}\\cdot\\overrightarrow{CB}}$ (áp dụng: $R = \\sqrt{6}$)'
    },
    hints: [
      'Tổng các hệ số là $1 + 1 - 1 = 1 \\neq 0$, nên tồn tại duy nhất điểm $K$ thỏa $\\overrightarrow{KA} + \\overrightarrow{KB} - \\overrightarrow{KC} = \\vec{0}$.',
      'Chèn điểm $K$ vào $\\overrightarrow{MA}, \\overrightarrow{MB}, \\overrightarrow{MC}$ rồi rút gọn $KA^2 + KB^2 - KC^2 = -2\\overrightarrow{CA}\\cdot\\overrightarrow{CB}$.'
    ],
    solution: '<p>Xét điểm $K$ xác định duy nhất bởi $\\overrightarrow{KA} + \\overrightarrow{KB} - \\overrightarrow{KC} = \\vec{0}$ (tức $\\overrightarrow{CK} = \\overrightarrow{CA} + \\overrightarrow{CB}$, hay $K = A + B - C$). Chèn $K$ vào hệ thức đề bài:</p>' +
      '$$(\\overrightarrow{MK} + \\overrightarrow{KA})^2 + (\\overrightarrow{MK} + \\overrightarrow{KB})^2 - (\\overrightarrow{MK} + \\overrightarrow{KC})^2 = 0$$' +
      '$$\\iff MK^2 + 2\\overrightarrow{MK}\\cdot(\\overrightarrow{KA} + \\overrightarrow{KB} - \\overrightarrow{KC}) + KA^2 + KB^2 - KC^2 = 0.$$' +
      '<p>Vì $\\overrightarrow{KA} = \\overrightarrow{CB}$, $\\overrightarrow{KB} = \\overrightarrow{CA}$ và $\\overrightarrow{KC} = \\overrightarrow{CA} + \\overrightarrow{CB}$, nên $KA^2 + KB^2 - KC^2 = -2\\overrightarrow{CA}\\cdot\\overrightarrow{CB}$. Hệ thức trở thành:</p>' +
      '$$d^2(M, K) = 2\\,\\overrightarrow{CA}\\cdot\\overrightarrow{CB}.$$' +
      '<p>Biện luận theo góc $\\widehat{ACB}$:</p>' +
      '<p>- Nếu $\\overrightarrow{CA}\\cdot\\overrightarrow{CB} > 0$ (góc $\\widehat{ACB}$ nhọn): quỹ tích là siêu cầu tâm $K$ bán kính $R = \\sqrt{2\\,\\overrightarrow{CA}\\cdot\\overrightarrow{CB}}$.</p>' +
      '<p>- Nếu $\\overrightarrow{CA}\\cdot\\overrightarrow{CB} = 0$ (góc $\\widehat{ACB} = 90^\\circ$): quỹ tích là điểm duy nhất $K$.</p>' +
      '<p>- Nếu $\\overrightarrow{CA}\\cdot\\overrightarrow{CB} < 0$ (góc $\\widehat{ACB}$ tù): quỹ tích là tập rỗng $\\emptyset$.</p>' +
      '<p>Áp dụng với $A(1,0,0), B(-1,0,0), C(0,0,2)$: $K(0,0,-2)$, $\\overrightarrow{CA} = (1,0,-2)$, $\\overrightarrow{CB} = (-1,0,-2)$, suy ra $\\overrightarrow{CA}\\cdot\\overrightarrow{CB} = 3 > 0$ và $R = \\sqrt{6}$.</p>'
  },
  {
    id: 'prac-2.10-5',
    level: 'intermediate',
    title: 'Phương tích, mặt phẳng đẳng phương và đường tròn giao tuyến hai mặt cầu',
    source: 'Củng cố chuẩn thi',
    statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho hai mặt cầu $(S_1): x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 - 4 = 0$ và $(S_2): x_1^2 + x_2^2 + x_3^2 + 2x_1 - 2x_3 - 2 = 0$. a) Tính phương tích $\\mathcal{P}(M_0)/(S_1)$ của $M_0(2, 1, 2)$ và viết phương trình mặt phẳng đẳng phương $(P)$ của $(S_1)$ và $(S_2)$; b) Chứng tỏ $(S_1)$ và $(S_2)$ cắt nhau, tìm tâm $H$ và bán kính $r$ của đường tròn giao tuyến.',
    quickCheck: {
      placeholder: 'Nhập phương tích P(M0)/(S1), VD: 5',
      accept: ['5'],
      displayAnswer: '$\\mathcal{P}(M_0)/(S_1) = 5$; mp đẳng phương $2x_1 - 2x_2 - x_3 + 1 = 0$; $H\\left(-\\frac{5}{9}, -\\frac{4}{9}, \\frac{7}{9}\\right)$, $r = \\frac{4\\sqrt{2}}{3}$'
    },
    hints: [
      'Nhớ đưa hệ số các bình phương về $1$ rồi mới thay tọa độ $M_0$ để tính phương tích và trừ hai phương trình để tìm mặt phẳng đẳng phương.',
      'Tâm $H$ của đường tròn giao tuyến là hình chiếu vuông góc của $I_1$ lên mặt phẳng đẳng phương $(P)$, và $r = \\sqrt{R_1^2 - d^2(I_1, P)}$.'
    ],
    solution: '<p><strong>a) Phương tích và mặt phẳng đẳng phương:</strong></p>' +
      '<p>Hai phương trình đều đã chuẩn hóa (hệ số $x_1^2, x_2^2, x_3^2$ bằng $1$). Ta có:</p>' +
      '<p>- Phương tích của $M_0(2, 1, 2)$ đối với $(S_1)$ là $\\mathcal{P}(M_0)/(S_1) = 2^2 + 1^2 + 2^2 - 2(2) + 4(1) - 4 = 5$.</p>' +
      '<p>- Mặt phẳng đẳng phương $(P)$ có phương trình $(S_1) - (S_2) = 0$:</p>' +
      '$$-4x_1 + 4x_2 + 2x_3 - 2 = 0 \\iff 2x_1 - 2x_2 - x_3 + 1 = 0.$$' +
      '<p><strong>b) Đường tròn giao tuyến:</strong></p>' +
      '<p>Mặt cầu $(S_1)$ có tâm $I_1(1, -2, 0)$, bán kính $R_1 = \\sqrt{1 + 4 + 0 + 4} = 3$; mặt cầu $(S_2)$ có tâm $I_2(-1, 0, 1)$, bán kính $R_2 = \\sqrt{1 + 0 + 1 + 2} = 2$.</p>' +
      '<p>Khoảng cách hai tâm là $I_1I_2 = \\sqrt{(-2)^2 + 2^2 + 1^2} = 3$. Vì $|R_1 - R_2| = 1 < 3 < 5 = R_1 + R_2$, nên $(S_1)$ và $(S_2)$ cắt nhau theo một đường tròn nằm trong $(P)$.</p>' +
      '<p>Khoảng cách từ $I_1(1, -2, 0)$ đến $(P)$ là $d(I_1, P) = \\frac{|2(1) - 2(-2) - 0 + 1|}{\\sqrt{4 + 4 + 1}} = \\frac{7}{3}$ (nằm cùng phía hay ngược phía đều dùng vectơ pháp tuyến $\\vec{n} = (2, -2, -1)$: tại $I_1$ giá trị vế trái là $7 > 0$, nên hình chiếu $H = I_1 - \\frac{7}{9}(2, -2, -1) = \\left(-\\frac{5}{9}, -\\frac{4}{9}, \\frac{7}{9}\\right)$).</p>' +
      '<p>Bán kính đường tròn giao tuyến là $r = \\sqrt{R_1^2 - d^2(I_1, P)} = \\sqrt{9 - \\frac{49}{9}} = \\frac{\\sqrt{32}}{3} = \\frac{4\\sqrt{2}}{3}$.</p>'
  },
  {
    id: 'prac-2.10-6',
    level: 'advanced',
    title: 'Siêu cầu ngoại tiếp n+1 điểm độc lập & Định lí phép afin bảo toàn siêu cầu',
    source: 'SGK Bài 2.63 & 2.69',
    statement: 'a) Chứng minh rằng $n+1$ điểm độc lập bất kì $A_0, A_1, \\dots, A_n$ trong $\\mathbf{E}^n$ luôn thuộc một siêu cầu duy nhất. b) Chứng minh rằng nếu một phép biến đổi afin $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ biến một siêu cầu $(S)$ tâm $O$ bán kính $R > 0$ thành một siêu cầu $(S\')$ tâm $O\'$ bán kính $R\' > 0$, thì $f$ là một phép đồng dạng của $\\mathbf{E}^n$ với tỉ số đồng dạng $k = \\frac{R\'}{R}$.',
    quickCheck: null,
    hints: [
      'Câu (a): đặt tâm $I$ thỏa $d^2(I, A_0) = d^2(I, A_k)$ ($k = 1, \\dots, n$) sẽ thu được hệ $n$ phương trình tuyến tính với ma trận hệ số gồm $n$ hàng là tọa độ các vectơ $\\overrightarrow{A_0A_k}$ độc lập tuyến tính.',
      'Câu (b): vì $O$ là tâm đối xứng duy nhất của $(S)$ nên $f(O) = O\'$. Với mọi vectơ đơn vị $\\vec{u}$, điểm $O + R\\vec{u} \\in (S)$ biến thành $O\' + R\\varphi(\\vec{u}) \\in (S\')$.'
    ],
    solution: '<p><strong>a) Tồn tại duy nhất siêu cầu qua $n+1$ điểm độc lập:</strong></p>' +
      '<p>Trong một mục tiêu trực chuẩn, giả sử $A_k$ có tọa độ $(a_{k1}, \\dots, a_{kn})$ ($k = 0, \\dots, n$). Điểm $I(x_1, \\dots, x_n)$ là tâm siêu cầu đi qua $A_0, \\dots, A_n$ khi và chỉ khi với mọi $k = 1, \\dots, n$:</p>' +
      '$$\\sum_{j=1}^n (x_j - a_{kj})^2 = \\sum_{j=1}^n (x_j - a_{0j})^2 \\iff \\sum_{j=1}^n (a_{kj} - a_{0j})x_j = \\frac{1}{2}\\sum_{j=1}^n (a_{kj}^2 - a_{0j}^2).$$' +
      '<p>Đây là hệ $n$ phương trình tuyến tính $n$ ẩn có ma trận hệ số gồm $n$ hàng là tọa độ của $n$ vectơ $\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_n}$. Vì $A_0, \\dots, A_n$ độc lập nên $n$ vectơ này độc lập tuyến tính, suy ra định thức ma trận hệ số khác $0$, hệ có nghiệm $I$ duy nhất, và $R = d(I, A_0) > 0$ (nếu $R = 0$ thì các điểm trùng nhau, mâu thuẫn).</p>' +
      '<p><strong>b) Phép afin biến siêu cầu thành siêu cầu là phép đồng dạng:</strong></p>' +
      '<p>Vì $f$ là phép biến đổi afin nên $f$ bảo toàn tâm đối xứng duy nhất của $(S)$, do đó $f(O) = O\'$. Gọi $\\varphi$ là ánh xạ tuyến tính liên kết với $f$.</p>' +
      '<p>Với mọi vectơ $\\vec{u} \\in \\mathbf{V}_E^n$ có $|\\vec{u}| = 1$, điểm $M = O + R\\vec{u}$ thuộc $(S)$, nên $f(M) = O\' + R\\varphi(\\vec{u})$ thuộc $(S\')$. Suy ra $|R\\varphi(\\vec{u})| = d(O\', f(M)) = R\'$, hay:</p>' +
      '$$|\\varphi(\\vec{u})| = \\frac{R\'}{R} = k \\qquad \\forall\\, |\\vec{u}| = 1.$$' +
      '<p>Với $\\vec{x} \\neq \\vec{0}$ bất kì, đặt $\\vec{u} = \\frac{\\vec{x}}{|\\vec{x}|}$ ($|\\vec{u}| = 1$), ta có $|\\varphi(\\vec{x})| = |\\vec{x}|\\,|\\varphi(\\vec{u})| = k|\\vec{x}|$ (và cũng đúng cho $\\vec{x} = \\vec{0}$). Dùng đồng nhất thức phân cực:</p>' +
      '$$\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = \\frac{1}{2}\\big(|\\varphi(\\vec{x}+\\vec{y})|^2 - |\\varphi(\\vec{x})|^2 - |\\varphi(\\vec{y})|^2\\big) = k^2(\\vec{x}\\cdot\\vec{y}).$$' +
      '<p>Vậy $f$ là phép đồng dạng của $\\mathbf{E}^n$ với tỉ số đồng dạng $k = \\frac{R\'}{R}$.</p>'
  }
];
