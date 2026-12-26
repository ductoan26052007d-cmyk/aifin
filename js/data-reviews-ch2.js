window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_REVIEWS = window.AfinApp.LESSON_REVIEWS || {};

window.AfinApp.LESSON_REVIEWS['2.1'] = {
  id: '2.1',
  chapter: 2,
  code: '§2.1',
  title: 'Tích vô hướng, Tích có hướng & Tích hỗn hợp',
  examStars: 2,
  examWeight: 'Nền tảng quan trọng',
  examTag: 'Công cụ cốt lõi cho toàn Chương II & hình học giải tích $\\mathbf{E}^3$',
  oneLineSummary: 'Trang bị tích vô hướng (độ dài, góc, trực giao) cho không gian vectơ $\\mathbf{V}_E^n$ và hai phép toán đặc thù 3 chiều $\\vec{a} \\wedge \\vec{b}$, $(\\vec{a}, \\vec{b}, \\vec{c})$.',
  focusPoints: [
    'Tích vô hướng trên $\\mathbf{V}$ (trên $\\mathbf{R}$) thỏa 4 tiên đề: giao hoán, phân phối, thuần nhất và xác định dương.',
    'Từ tích vô hướng suy ra mô-đun $|\\vec{a}| = \\sqrt{\\vec{a}\\cdot\\vec{a}}$, bất đẳng thức Cauchy-Schwarz $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}||\\vec{b}|$ và điều kiện trực giao $\\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0$.',
    'Tích có hướng $\\vec{a} \\wedge \\vec{b}$ chỉ định nghĩa trong $\\mathbf{V}_E^3$: vuông góc với cả $\\vec{a}, \\vec{b}$, độ dài bằng diện tích hình bình hành $S_{\\text{hbh}}(\\vec{a}, \\vec{b})$ và $(\\vec{a}, \\vec{b}, \\vec{a} \\wedge \\vec{b})$ là tam diện thuận.',
    'Tích hỗn hợp $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c}$ có trị tuyệt đối bằng thể tích hình hộp; ba vectơ đồng phẳng $\\iff (\\vec{a}, \\vec{b}, \\vec{c}) = 0$.',
    'Đẳng thức Lagrange $(\\vec{a} \\wedge \\vec{b})^2 + (\\vec{a} \\cdot \\vec{b})^2 = \\vec{a}^2 \\vec{b}^2$ nối trực tiếp tích có hướng với tích vô hướng.'
  ],
  coreFormulas: [
    {
      name: 'Bất đẳng thức Cauchy-Schwarz & Góc hai vectơ',
      latex: '$|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}||\\vec{b}|, \\qquad \\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos(\\widehat{\\vec{a}, \\vec{b}})$',
      note: 'Áp dụng trong mọi không gian vectơ Ơclit $\\mathbf{V}_E^n$.'
    },
    {
      name: 'Độ dài tích có hướng & Đẳng thức Lagrange',
      latex: '$|\\vec{a} \\wedge \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin(\\widehat{\\vec{a}, \\vec{b}}), \\qquad (\\vec{a} \\wedge \\vec{b})^2 + (\\vec{a}\\cdot\\vec{b})^2 = \\vec{a}^2\\vec{b}^2$',
      note: 'Chỉ dùng trong $\\mathbf{V}_E^3$; diện tích tam giác $ABC$ là $\\frac{1}{2}|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}|$.'
    },
    {
      name: 'Tích hỗn hợp & Điều kiện đồng phẳng',
      latex: '$(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c} = \\pm V_{\\text{hình hộp}}, \\qquad \\text{đồng phẳng} \\iff (\\vec{a}, \\vec{b}, \\vec{c}) = 0$',
      note: 'Dương nếu $(\\vec{a}, \\vec{b}, \\vec{c})$ là tam diện thuận, âm nếu nghịch; hoán vị vòng quanh không đổi giá trị.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Chứng minh đẳng thức, bất đẳng thức vectơ trong $\\mathbf{V}_E^n$ hoặc $\\mathbf{V}_E^3$',
      recognition: 'Khi đề cho các vectơ trong không gian Ơclit trừu tượng (không có tọa độ) và yêu cầu chứng minh trực giao, tính độ dài hoặc chứng minh đẳng thức tích vô hướng/có hướng.',
      methodSteps: [
        'Bước 1: Biểu diễn độ dài bình phương qua tích vô hướng $|\\vec{u} \\pm \\vec{v}|^2 = \\vec{u}^2 \\pm 2\\vec{u}\\cdot\\vec{v} + \\vec{v}^2$.',
        'Bước 2: Áp dụng 4 tiên đề tích vô hướng để khai triển và thu gọn.',
        'Bước 3: Nếu trong $\\mathbf{V}_E^3$ có tích có hướng, dùng tính phản giao hoán $\\vec{a}\\wedge\\vec{b} = -\\vec{b}\\wedge\\vec{a}$, hoán vị vòng quanh của tích hỗn hợp và đẳng thức Lagrange.'
      ],
      examRef: 'Bài tập 2.1 – 2.10 SGK Nguyễn Mộng Hy'
    },
    {
      title: 'Dạng 2: Tính diện tích, thể tích và xét đồng phẳng, hướng tam diện trong $\\mathbf{E}^3$',
      recognition: 'Khi đề cho tọa độ trực chuẩn của 3 hoặc 4 điểm trong $\\mathbf{E}^3$ và hỏi diện tích tam giác, thể tích tứ diện/hình hộp hoặc kiểm tra đồng phẳng.',
      methodSteps: [
        'Bước 1: Lập các vectơ chung gốc $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}$.',
        'Bước 2: Tính tích có hướng $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$ để suy ra $S_{\\triangle ABC} = \\frac{1}{2}|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}|$.',
        'Bước 3: Tính tích hỗn hợp $(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}) = (\\overrightarrow{AB} \\wedge \\overrightarrow{AC}) \\cdot \\overrightarrow{AD}$ để suy ra $V_{ABCD} = \\frac{1}{6}|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})|$ và dấu xác định tam diện thuận/nghịch.'
      ],
      examRef: 'Ứng dụng chuẩn trong các bài hình học không gian $\\mathbf{E}^3$'
    }
  ],
  commonTraps: [
    'Dùng tích có hướng $\\vec{a} \\wedge \\vec{b}$ cho không gian $n$ chiều ($n \\neq 3$) như $\\mathbf{E}^2$ hay $\\mathbf{E}^4$ — sai hoàn toàn về bản chất!',
    'Suy luận sai $\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c}$ ($\\vec{c} \\neq \\vec{0}$) $\\Rightarrow \\vec{a} = \\vec{b}$ (thực tế chỉ suy ra $\\vec{a} - \\vec{b}$ cùng phương $\\vec{c}$).',
    'Nhầm thể tích tứ diện $ABCD$ với thể tích hình hộp: $V_{\\text{tứ diện}} = \\frac{1}{6}|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})|$ chứ không phải $\\frac{1}{2}$ hay $1$.'
  ],
  selfChecklist: [
    'Phát biểu trôi chảy 4 tiên đề tích vô hướng và chứng minh được bất đẳng thức Cauchy-Schwarz.',
    'Phân biệt chính xác phép nhân vô hướng, phép nhân có hướng (ra vectơ) và tích hỗn hợp (ra số thực).',
    'Nhớ dấu hoán vị của tích hỗn hợp: hoán vị vòng quanh giữ nguyên dấu, đổi chỗ hai vectơ kề đổi dấu.',
    'Tính nhanh không sai dấu định thức $2\\times 2$ và $3\\times 3$ của tích có hướng và tích hỗn hợp.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.1-1',
      title: 'Chứng minh đẳng thức Lagrange & Tính đồng phẳng',
      difficulty: 'Cơ bản',
      statement: 'Cho hai vectơ $\\vec{a}, \\vec{b} \\in \\mathbf{V}_E^3$. Chứng minh đẳng thức Lagrange $(\\vec{a} \\wedge \\vec{b})^2 + (\\vec{a}\\cdot\\vec{b})^2 = \\vec{a}^2\\vec{b}^2$. Từ đó suy ra điều kiện cần và đủ để $\\vec{a} \\wedge \\vec{b} = \\vec{0}$.',
      hints: [
        'Xét hai trường hợp: có ít nhất một vectơ bằng $\\vec{0}$, hoặc cả hai vectơ đều khác $\\vec{0}$.',
        'Khi $\\vec{a}, \\vec{b} \\neq \\vec{0}$, gọi $\\varphi = (\\widehat{\\vec{a}, \\vec{b}})$ và thay $|\\vec{a} \\wedge \\vec{b}| = |\\vec{a}||\\vec{b}|\\sin\\varphi$, $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|\\cos\\varphi$.'
      ],
      solution: '<p><strong>1. Chứng minh đẳng thức Lagrange:</strong></p>' +
        '<p>- Nếu $\\vec{a} = \\vec{0}$ hoặc $\\vec{b} = \\vec{0}$ thì $\\vec{a} \\wedge \\vec{b} = \\vec{0}$ và $\\vec{a}\\cdot\\vec{b} = 0$, nên cả hai vế đều bằng $0$.</p>' +
        '<p>- Nếu $\\vec{a} \\neq \\vec{0}$ và $\\vec{b} \\neq \\vec{0}$, gọi $\\varphi = (\\widehat{\\vec{a}, \\vec{b}}) \\in [0, \\pi]$. Theo định nghĩa độ dài tích có hướng và tích vô hướng:</p>' +
        '$$(\\vec{a} \\wedge \\vec{b})^2 + (\\vec{a}\\cdot\\vec{b})^2 = |\\vec{a}|^2|\\vec{b}|^2\\sin^2\\varphi + |\\vec{a}|^2|\\vec{b}|^2\\cos^2\\varphi = |\\vec{a}|^2|\\vec{b}|^2(\\sin^2\\varphi + \\cos^2\\varphi) = \\vec{a}^2\\vec{b}^2.$$' +
        '<p><strong>2. Suy ra điều kiện $\\vec{a} \\wedge \\vec{b} = \\vec{0}$:</strong></p>' +
        '<p>Từ $(\\vec{a} \\wedge \\vec{b})^2 = \\vec{a}^2\\vec{b}^2 - (\\vec{a}\\cdot\\vec{b})^2$, ta có $\\vec{a} \\wedge \\vec{b} = \\vec{0} \\iff |\\vec{a}\\cdot\\vec{b}| = |\\vec{a}||\\vec{b}|$, tức dấu đẳng thức trong bất đẳng thức Cauchy-Schwarz xảy ra $\\iff$ $\\vec{a}$ và $\\vec{b}$ phụ thuộc tuyến tính (cùng phương).</p>'
    },
    {
      id: 'ex-2.1-2',
      title: 'Diện tích tam giác, thể tích tứ diện & hướng tam diện trong $\\mathbf{E}^3$',
      difficulty: 'Thi cử',
      statement: 'Trong không gian $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho bốn điểm $A(1,0,2)$, $B(2,1,0)$, $C(0,3,1)$ và $D(3,2,3)$. Tính diện tích tam giác $ABC$, thể tích tứ diện $ABCD$ và cho biết bộ ba $(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$ lập thành tam diện thuận hay nghịch.',
      hints: [
        'Tính tọa độ $\\overrightarrow{AB} = (1, 1, -2)$, $\\overrightarrow{AC} = (-1, 3, -1)$, $\\overrightarrow{AD} = (2, 2, 1)$.',
        'Tính $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$, kiểm tra tính vuông góc với cả $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$ để tránh sai dấu.'
      ],
      solution: '<p>Ta có $\\overrightarrow{AB} = (1, 1, -2)$, $\\overrightarrow{AC} = (-1, 3, -1)$ và $\\overrightarrow{AD} = (2, 2, 1)$.</p>' +
        '<p><strong>Bước 1:</strong> Tính tích có hướng $\\overrightarrow{AB} \\wedge \\overrightarrow{AC}$:</p>' +
        '$$\\overrightarrow{AB} \\wedge \\overrightarrow{AC} = \\left( \\begin{vmatrix} 1 & -2 \\\\ 3 & -1 \\end{vmatrix},\\ \\begin{vmatrix} -2 & 1 \\\\ -1 & -1 \\end{vmatrix},\\ \\begin{vmatrix} 1 & 1 \\\\ -1 & 3 \\end{vmatrix} \\right) = (5,\\ 3,\\ 4).$$' +
        '<p><strong>Bước 2:</strong> Diện tích tam giác $ABC$ là:</p>' +
        '$$S_{\\triangle ABC} = \\frac{1}{2}|\\overrightarrow{AB} \\wedge \\overrightarrow{AC}| = \\frac{1}{2}\\sqrt{5^2 + 3^2 + 4^2} = \\frac{\\sqrt{50}}{2} = \\frac{5\\sqrt{2}}{2}.$$' +
        '<p><strong>Bước 3:</strong> Tính tích hỗn hợp:</p>' +
        '$$(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}) = (\\overrightarrow{AB} \\wedge \\overrightarrow{AC}) \\cdot \\overrightarrow{AD} = 5\\cdot 2 + 3\\cdot 2 + 4\\cdot 1 = 20.$$' +
        '<p>Vì $20 > 0$ nên bộ ba $(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})$ lập thành một <strong>tam diện thuận</strong>. Thể tích tứ diện $ABCD$ là:</p>' +
        '$$V_{ABCD} = \\frac{1}{6}|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD})| = \\frac{20}{6} = \\frac{10}{3}.$$'
    }
  ],
  relatedLab: null,
  relatedGame: { id: 'flashcards', label: 'Thẻ Ghi Nhớ 3D (SRS)' }
};

window.AfinApp.LESSON_REVIEWS['2.2'] = {
  id: '2.2',
  chapter: 2,
  code: '§2.2',
  title: 'Không gian Ơclit $\\mathbf{E}^n$',
  examStars: 1,
  examWeight: 'Nền tảng quan trọng',
  examTag: 'Cầu nối lý thuyết giữa không gian afin và hình học mêtric',
  oneLineSummary: 'Không gian Ơclit $\\mathbf{E}^n$ là không gian afin thực $n$-chiều liên kết với một không gian vectơ Ơclit $\\mathbf{V}_E^n$.',
  focusPoints: [
    'Định nghĩa chuẩn: $\\mathbf{E}^n$ trước hết là một không gian afin thực $\\mathbf{A}^n$, đồng thời không gian vectơ liên kết $\\overline{\\mathbf{E}^n}$ được trang bị tích vô hướng.',
    'Mọi tính chất và định lí afin (tâm tỉ cự, tỉ số đơn, phẳng, vị trí tương đối, Ménélaus, Céva) đều đúng tự động trong $\\mathbf{E}^n$.',
    'Hai mô hình cơ bản: mô hình hình học phổ thông $\\mathbf{E}^2, \\mathbf{E}^3$ và mô hình số học $\\mathbf{R}^n$ với tích vô hướng chính tắc $\\sum_{i=1}^n a_i b_i$.',
    'Mọi $m$-phẳng $\\alpha$ của $\\mathbf{E}^n$ đều cảm sinh một không gian Ơclit $m$-chiều thông qua thu hẹp tích vô hướng lên $\\vec{\\alpha}$.'
  ],
  coreFormulas: [
    {
      name: 'Cấu trúc không gian Ơclit n-chiều',
      latex: '$\\mathbf{E}^n = (\\text{Không gian afin thực } n\\text{-chiều},\\ \\text{tích vô hướng trên } \\overline{\\mathbf{E}^n})$',
      note: 'Kết hợp phép tính vectơ điểm (tâm tỉ cự) với độ dài và trực giao.'
    },
    {
      name: 'Mô hình số học chuẩn hóa',
      latex: '$\\vec{a} \\cdot \\vec{b} = \\sum_{i=1}^{n} a_i b_i \\quad \\text{trên } \\mathbf{R}^n$',
      note: 'Là tích vô hướng chính tắc khiến $\\mathbf{R}^n$ trở thành $\\mathbf{E}^n$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Chứng minh các định lí hình học mêtric trong $\\mathbf{E}^n$ tổng quát bằng vectơ & tâm tỉ cự',
      recognition: 'Khi đề cho một bài toán về trung điểm, trọng tâm, tổng bình phương khoảng cách hoặc đường trung tuyến trong $\\mathbf{E}^n$ bất kỳ.',
      methodSteps: [
        'Bước 1: Biểu diễn các điểm trung gian (trung điểm, trọng tâm) bằng đẳng thức tâm tỉ cự afin.',
        'Bước 2: Dùng công thức $MN^2 = \\overrightarrow{MN}^2 = (\\overrightarrow{IN} - \\overrightarrow{IM})^2$ để chuyển độ dài về tích vô hướng.',
        'Bước 3: Khai triển và triệt tiêu các số hạng nhờ tính chất trọng tâm $\\sum \\alpha_i \\overrightarrow{GI_i} = \\vec{0}$.'
      ],
      examRef: 'Bài tập chứng minh đẳng thức mêtric trong $\\mathbf{E}^n$'
    },
    {
      title: 'Dạng 2: Kiểm tra mô hình không gian Ơclit hoặc không gian con cảm sinh',
      recognition: 'Khi đề yêu cầu kiểm tra một tập hợp hoặc $m$-phẳng có lập thành không gian Ơclit hay không.',
      methodSteps: [
        'Bước 1: Kiểm tra tính chất không gian afin của tập hợp (hoặc phương $\\vec{\\alpha}$ là không gian vectơ con).',
        'Bước 2: Kiểm tra tích vô hướng cảm sinh vẫn thỏa mãn đủ 4 tiên đề (đặc biệt tính xác định dương trên không gian con).'
      ],
      examRef: 'Câu hỏi lý thuyết nền Chương II'
    }
  ],
  commonTraps: [
    'Áp dụng nhầm khái niệm độ dài, góc hay đường cao vào bài toán phát biểu trong $\\mathbf{A}^n$ thuần túy (chưa có tích vô hướng).',
    'Ngộ nhận rằng mọi kết quả chứng minh trong $\\mathbf{E}^3$ (như tích có hướng) đều tự động đúng trong $\\mathbf{E}^n$ với $n \\ge 4$.'
  ],
  selfChecklist: [
    'Giải thích được tại sao mọi định lí ở Chương I đều áp dụng được cho $\\mathbf{E}^n$.',
    'Viết được đẳng thức trọng tâm kết hợp bình phương khoảng cách (định lí Leibniz trong $\\mathbf{E}^n$).',
    'Hiểu vì sao $m$-phẳng trong $\\mathbf{E}^n$ là một không gian Ơclit $m$-chiều.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.2-1',
      title: 'Đặc trưng Ơclit của hình bình hành trong $\\mathbf{E}^n$',
      difficulty: 'Cơ bản',
      statement: 'Trong không gian Ơclit $\\mathbf{E}^n$ ($n \\ge 2$), cho bốn điểm phân biệt $A, B, C, D$. Chứng minh rằng $ABCD$ là hình bình hành (tức $\\overrightarrow{AB} = \\overrightarrow{DC}$) khi và chỉ khi: $$AB^2 + BC^2 + CD^2 + DA^2 = AC^2 + BD^2.$$',
      hints: [
        'Gọi $I$ là trung điểm của $AC$ và $J$ là trung điểm của $BD$ (tồn tại theo cấu trúc afin của $\\mathbf{E}^n$).',
        'Dùng công thức trung tuyến trong $\\mathbf{E}^n$: $MA^2 + MC^2 = 2MI^2 + \\frac{1}{2}AC^2$ để biểu diễn hiệu $AB^2 + BC^2 + CD^2 + DA^2 - AC^2 - BD^2$ theo $IJ^2$.'
      ],
      solution: '<p>Gọi $I$ là trung điểm của đoạn $AC$ và $J$ là trung điểm của đoạn $BD$. Với mọi điểm $M \\in \\mathbf{E}^n$, vì $\\overrightarrow{IA} + \\overrightarrow{IC} = \\vec{0}$ nên:</p>' +
        '$$MA^2 + MC^2 = (\\overrightarrow{MI} + \\overrightarrow{IA})^2 + (\\overrightarrow{MI} + \\overrightarrow{IC})^2 = 2MI^2 + \\overrightarrow{IA}^2 + \\overrightarrow{IC}^2 + 2\\overrightarrow{MI}\\cdot(\\overrightarrow{IA}+\\overrightarrow{IC}) = 2MI^2 + \\frac{1}{2}AC^2.$$' +
        '<p>Áp dụng lần lượt cho $M = B$ và $M = D$ rồi cộng vế theo vế:</p>' +
        '$$AB^2 + BC^2 + CD^2 + DA^2 = 2(BI^2 + DI^2) + AC^2.$$' +
        '<p>Áp dụng tương tự công thức trung tuyến cho $I$ và đoạn $BD$ (trung điểm $J$): $BI^2 + DI^2 = 2IJ^2 + \\frac{1}{2}BD^2$. Thay vào trên ta thu được:</p>' +
        '$$AB^2 + BC^2 + CD^2 + DA^2 = AC^2 + BD^2 + 4IJ^2.$$' +
        '<p>Do đó $AB^2 + BC^2 + CD^2 + DA^2 = AC^2 + BD^2 \\iff IJ^2 = 0 \\iff I \\equiv J \\iff$ hai đường chéo $AC$ và $BD$ cắt nhau tại trung điểm mỗi đường $\\iff \\overrightarrow{AB} = \\overrightarrow{DC}$, tức $ABCD$ là hình bình hành.</p>'
    }
  ],
  relatedLab: { id: 'euclid', label: 'Lab 4: Phép dời hình & Phương tích' },
  relatedGame: { id: 'invariants', label: 'Thợ Săn Bất Biến (60s)' }
};

window.AfinApp.LESSON_REVIEWS['2.3'] = {
  id: '2.3',
  chapter: 2,
  code: '§2.3',
  title: 'Mục tiêu trực chuẩn & Khoảng cách d(M, N)',
  examStars: 2,
  examWeight: 'Hay ra thi',
  examTag: 'Nền tảng tính tọa độ, đổi mục tiêu trực giao & ma trận Gram',
  oneLineSummary: 'Mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ đơn giản hóa tích vô hướng và khoảng cách $d(M,N)$ về tổng bình phương tọa độ, với ma trận chuyển trực giao $C^*C = I$.',
  focusPoints: [
    'Mục tiêu trực chuẩn (hệ Đề-các vuông góc) thỏa $\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$ ($1$ khi $i=j$, $0$ khi $i \\neq j$).',
    'Ma trận chuyển $C$ giữa hai mục tiêu trực chuẩn luôn là ma trận trực giao: $C^* C = C C^* = I$, $C^{-1} = C^*$ và $\\det C = \\pm 1$.',
    'Công thức đổi mục tiêu trực chuẩn giữ nguyên dạng $[x] = C^*[x\'] + [a_0]$, suy ra đổi ngược $[x\'] = C([x] - [a_0])$ rất nhanh không cần nghịch đảo.',
    'Trong mục tiêu trực chuẩn: $d(M, N) = \\sqrt{\\sum_{i=1}^n (y_i - x_i)^2}$ và $\\vec{a}\\cdot\\vec{b} = \\sum_{i=1}^n a_i b_i$.',
    'Nếu cơ sở không trực chuẩn, dùng ma trận Gram $G = [\\vec{e}_i \\cdot \\vec{e}_j]$: $\\vec{u}\\cdot\\vec{v} = [u]^* G [v]$, và hệ độc lập tuyến tính $\\iff \\det G > 0$.'
  ],
  coreFormulas: [
    {
      name: 'Điều kiện trực chuẩn & Đổi mục tiêu trực chuẩn',
      latex: '$\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}, \\qquad C^* C = I_n \\implies [x] = C^*[x\'] + [a_0], \\quad [x\'] = C([x]-[a_0])$',
      note: 'Hàng $i$ của $C$ là tọa độ $\\vec{e}\'_i$ theo $\\{\\vec{e}_j\\}$; $\\det C = +1$ cùng hướng, $\\det C = -1$ ngược hướng.'
    },
    {
      name: 'Khoảng cách & Tích vô hướng trong mục tiêu trực chuẩn',
      latex: '$d(M, N) = \\sqrt{\\sum_{i=1}^{n}(y_i - x_i)^2}, \\qquad \\vec{a}\\cdot\\vec{b} = \\sum_{i=1}^{n} a_i b_i$',
      note: 'Khoảng cách thỏa 4 tính chất mêtric và $N \\in [MP] \\iff d(M,N)+d(N,P) = d(M,P)$.'
    },
    {
      name: 'Tích vô hướng trong cơ sở tổng quát (Ma trận Gram)',
      latex: '$G = [\\vec{e}_i \\cdot \\vec{e}_j]_{n\\times n}, \\qquad \\vec{u}\\cdot\\vec{v} = [u]^* G [v]$',
      note: 'Bắt buộc dùng khi mục tiêu không trực chuẩn.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Kiểm tra mục tiêu trực chuẩn & Đổi tọa độ giữa hai mục tiêu trực chuẩn',
      recognition: 'Khi đề cho gốc mới $O\'$ và các vectơ $\\vec{e}\'_i$, yêu cầu chứng minh trực chuẩn và tìm tọa độ mới/cũ của điểm hoặc phương trình.',
      methodSteps: [
        'Bước 1: Kiểm tra $\\vec{e}\'_i \\cdot \\vec{e}\'_j = \\delta_{ij}$ với mọi $i, j$ (hoặc kiểm tra $C C^* = I_n$).',
        'Bước 2: Lập ma trận $C$ (các hàng là tọa độ của $\\vec{e}\'_i$) và cột $[a_0]$ (tọa độ của $O\'$).',
        'Bước 3: Áp dụng $[x] = C^*[x\'] + [a_0]$ để đổi từ mới sang cũ, hoặc $[x\'] = C([x] - [a_0])$ để đổi từ cũ sang mới.'
      ],
      examRef: 'Bài tập 2.11 – 2.20 SGK Nguyễn Mộng Hy'
    },
    {
      title: 'Dạng 2: Tính độ dài, khoảng cách khi mục tiêu KHÔNG trực chuẩn (dùng ma trận Gram)',
      recognition: 'Khi đề cho $|\\vec{e}_i|$ và góc giữa các vectơ cơ sở $\\vec{e}_i, \\vec{e}_j$ chứ không nói mục tiêu trực chuẩn.',
      methodSteps: [
        'Bước 1: Tính các phần tử $g_{ij} = \\vec{e}_i \\cdot \\vec{e}_j = |\\vec{e}_i||\\vec{e}_j|\\cos(\\widehat{\\vec{e}_i, \\vec{e}_j})$ để lập ma trận Gram $G$.',
        'Bước 2: Tính tọa độ vectơ $\\overrightarrow{AB} = (b_1-a_1, \\dots, b_n-a_n)$.',
        'Bước 3: Tính $d(A, B) = \\sqrt{[\\overrightarrow{AB}]^* G [\\overrightarrow{AB}]}$.'
      ],
      examRef: 'Bài 2.1 SGK & các bài toán mêtric trong hệ tọa độ xiên'
    }
  ],
  commonTraps: [
    'Nhầm lẫn chiều của ma trận chuyển $C$: nếu xếp tọa độ $\\vec{e}\'_i$ theo hàng thì $[x] = C^*[x\'] + [a_0]$; nếu xếp theo cột thì đó chính là $C^*$!',
    'Dùng nhầm công thức $\\sqrt{\\sum (y_i - x_i)^2}$ khi đề bài cho mục tiêu afin không trực chuẩn (ví dụ mục tiêu gắn với hình bình hành hay tam giác thường).'
  ],
  selfChecklist: [
    'Giải thích được tại sao ma trận chuyển giữa hai cơ sở trực chuẩn lại thỏa $C^*C = I$ và $\\det C = \\pm 1$.',
    'Biết cách đổi ngược $[x\'] = C([x] - [a_0])$ mà không cần tính định thức hay ma trận phụ hợp.',
    'Biết lập ma trận Gram $G$ và chứng minh $\\{\\vec{a}_1, \\dots, \\vec{a}_n\\}$ độc lập tuyến tính $\\iff \\det G > 0$.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.3-1',
      title: 'Đổi mục tiêu trực chuẩn và kiểm chứng bất biến khoảng cách',
      difficulty: 'Thi cử',
      statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, xét điểm $O\'(1, -1, 2)$ và bộ ba vectơ $\\vec{e}\'_1 = \\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, 0\\right)$, $\\vec{e}\'_2 = \\left(-\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}, 0\\right)$, $\\vec{e}\'_3 = (0, 0, 1)$.<br>a) Chứng minh $\\{O\'; \\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3\\}$ là một mục tiêu trực chuẩn và viết công thức đổi tọa độ.<br>b) Tìm tọa độ của điểm $M(3, 1, 5)$ đối với mục tiêu mới và kiểm tra lại khoảng cách $d(O\', M)$ trong cả hai mục tiêu.',
      hints: [
        'Kiểm tra $\\vec{e}\'_i \\cdot \\vec{e}\'_j = \\delta_{ij}$ bằng cách nhân từng cặp tọa độ.',
        'Lập $C$ có các hàng là $\\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3$, suy ra $[x\'] = C([x] - [a_0])$.'
      ],
      solution: '<p><strong>a)</strong> Ta kiểm tra trực tiếp:</p>' +
        '$$|\\vec{e}\'_1|^2 = \\frac{1}{2}+\\frac{1}{2}+0 = 1, \\quad |\\vec{e}\'_2|^2 = \\frac{1}{2}+\\frac{1}{2}+0 = 1, \\quad |\\vec{e}\'_3|^2 = 1,$$' +
        '$$\\vec{e}\'_1\\cdot\\vec{e}\'_2 = -\\frac{1}{2}+\\frac{1}{2}+0 = 0, \\quad \\vec{e}\'_1\\cdot\\vec{e}\'_3 = 0, \\quad \\vec{e}\'_2\\cdot\\vec{e}\'_3 = 0.$$' +
        '<p>Vậy $\\{O\'; \\vec{e}\'_1, \\vec{e}\'_2, \\vec{e}\'_3\\}$ là một mục tiêu trực chuẩn. Ma trận chuyển $C$ (các hàng là $\\vec{e}\'_i$) và chuyển vị $C^*$ là:</p>' +
        '$$C = \\begin{pmatrix} \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0 \\\\ -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}, \\qquad C^* = \\begin{pmatrix} \\frac{1}{\\sqrt{2}} & -\\frac{1}{\\sqrt{2}} & 0 \\\\ \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0 \\\\ 0 & 0 & 1 \\end{pmatrix}.$$' +
        '<p>Công thức đổi tọa độ $[x] = C^*[x\'] + [a_0]$ với $[a_0] = (1, -1, 2)^*$:</p>' +
        '$$\\begin{cases} x_1 = \\frac{1}{\\sqrt{2}}x\'_1 - \\frac{1}{\\sqrt{2}}x\'_2 + 1 \\\\ x_2 = \\frac{1}{\\sqrt{2}}x\'_1 + \\frac{1}{\\sqrt{2}}x\'_2 - 1 \\\\ x_3 = x\'_3 + 2. \\end{cases}$$' +
        '<p><strong>b)</strong> Vì $C$ trực giao nên $(C^*)^{-1} = C$, suy ra $[x\'] = C([x] - [a_0])$. Với $M(3, 1, 5)$, ta có $[x] - [a_0] = (2, 2, 3)^*$, do đó:</p>' +
        '$$\\begin{pmatrix} x\'_1 \\\\ x\'_2 \\\\ x\'_3 \\end{pmatrix} = \\begin{pmatrix} \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0 \\\\ -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{2}} & 0 \\\\ 0 & 0 & 1 \\end{pmatrix} \\begin{pmatrix} 2 \\\\ 2 \\\\ 3 \\end{pmatrix} = \\begin{pmatrix} 2\\sqrt{2} \\\\ 0 \\\\ 3 \\end{pmatrix}.$$' +
        '<p>Vậy tọa độ của $M$ trong mục tiêu mới là $(2\\sqrt{2}, 0, 3)$. Trong mục tiêu cũ $d(O\', M) = \\sqrt{(3-1)^2+(1+1)^2+(5-2)^2} = \\sqrt{17}$; trong mục tiêu mới $O\'(0,0,0)$ nên $d(O\', M) = \\sqrt{(2\\sqrt{2})^2+0^2+3^2} = \\sqrt{8+9} = \\sqrt{17}$ (hoàn toàn trùng khớp).</p>'
    },
    {
      id: 'ex-2.3-2',
      title: 'Tính khoảng cách trong mục tiêu không trực chuẩn bằng ma trận Gram',
      difficulty: 'Cơ bản',
      statement: 'Trong $\\mathbf{E}^2$ cho mục tiêu afin $\\{O; \\vec{e}_1, \\vec{e}_2\\}$ biết $|\\vec{e}_1| = 2$, $|\\vec{e}_2| = 1$ và $(\\widehat{\\vec{e}_1, \\vec{e}_2}) = 60^\\circ$. Tính khoảng cách $d(A, B)$ giữa $A(1, 3)$ và $B(3, 2)$.',
      hints: [
        'Tính $g_{11} = \\vec{e}_1^2$, $g_{22} = \\vec{e}_2^2$ và $g_{12} = \\vec{e}_1\\cdot\\vec{e}_2$.',
        'Biểu diễn $\\overrightarrow{AB} = 2\\vec{e}_1 - \\vec{e}_2$ rồi tính bình phương độ dài.'
      ],
      solution: '<p>Ma trận Gram của cơ sở $\\{\\vec{e}_1, \\vec{e}_2\\}$ có các phần tử: $g_{11} = |\\vec{e}_1|^2 = 4$, $g_{22} = |\\vec{e}_2|^2 = 1$, $g_{12} = g_{21} = |\\vec{e}_1||\\vec{e}_2|\\cos 60^\\circ = 2\\cdot 1\\cdot\\frac{1}{2} = 1$.</p>' +
        '<p>Ta có $\\overrightarrow{AB} = (3-1, 2-3) = (2, -1)$, tức $\\overrightarrow{AB} = 2\\vec{e}_1 - \\vec{e}_2$. Do đó:</p>' +
        '$$d^2(A, B) = \\overrightarrow{AB}^2 = 4\\vec{e}_1^2 - 4\\vec{e}_1\\cdot\\vec{e}_2 + \\vec{e}_2^2 = 4(4) - 4(1) + 1 = 13.$$' +
        '<p>Vậy $d(A, B) = \\sqrt{13}$.</p>'
    }
  ],
  relatedLab: { id: 'euclid', label: 'Lab 4: Phép dời hình & Phương tích' },
  relatedGame: { id: 'speedrun', label: 'Bác Sĩ Tọa Độ 60s' }
};

window.AfinApp.LESSON_REVIEWS['2.4'] = {
  id: '2.4',
  chapter: 2,
  code: '§2.4',
  title: 'Các phẳng trong $\\mathbf{E}^n$, Bù vuông góc & Khoảng cách',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề ĐHSP 2026 (Bài 2) & Đề thi thử #1 (Bài 3)',
  oneLineSummary: 'Hai phẳng vuông góc có $\\le 1$ điểm chung, hai phẳng bù vuông góc cắt nhau tại đúng 1 điểm (chân đường vuông góc), còn hai phẳng chéo nhau hoàn toàn có đường vuông góc chung duy nhất.',
  focusPoints: [
    'Phẳng $\\alpha \\perp \\beta \\iff \\vec{\\alpha} \\perp \\vec{\\beta}$ (mọi vectơ của $\\vec{\\alpha}$ trực giao mọi vectơ của $\\vec{\\beta}$); chú ý hai mặt phẳng "vuông góc" kiểu phổ thông trong $\\mathbf{E}^3$ KHÔNG phải $\\alpha \\perp \\beta$ theo nghĩa này.',
    'Hai phẳng $\\alpha, \\beta$ bù vuông góc khi $\\vec{\\alpha} \\perp \\vec{\\beta}$ và $\\dim\\alpha + \\dim\\beta = n$; qua mỗi điểm $A$ có duy nhất phẳng bù vuông góc với $\\beta$, và chúng cắt nhau tại đúng 1 điểm (hình chiếu vuông góc $A\'$).',
    'Khoảng cách điểm đến $m$-phẳng tổng quát: lập phẳng bù vuông góc qua $M$, tìm giao điểm $M_0$, rồi tính $d(M, \\alpha) = |\\overrightarrow{MM_0}|$ (bài tủ trong $\\mathbf{E}^4$).',
    'Hai phẳng chéo nhau hoàn toàn ($\\alpha \\cap \\beta = \\varnothing$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$) luôn có một đường vuông góc chung duy nhất $IJ$, và $d(\\alpha, \\beta) = d(I, J)$.',
    'Công thức nhanh cho siêu phẳng $\\alpha: \\sum_{i=1}^n a_i x_i + a_0 = 0$: $d(I, \\alpha) = \\frac{|\\sum a_i x_i^0 + a_0|}{\\sqrt{\\sum a_i^2}}$.'
  ],
  coreFormulas: [
    {
      name: 'Khoảng cách từ điểm I đến siêu phẳng (trong mục tiêu trực chuẩn)',
      latex: '$d(I, \\alpha) = \\frac{\\left|\\sum_{i=1}^n a_i x_i^0 + a_0\\right|}{\\sqrt{\\sum_{i=1}^n a_i^2}}$',
      note: 'Chỉ áp dụng khi $\\alpha$ là siêu phẳng ($\\dim\\alpha = n-1$) và mục tiêu là trực chuẩn.'
    },
    {
      name: 'Điều kiện chân đường vuông góc chung I in alpha, J in beta',
      latex: '$\\overrightarrow{IJ} \\cdot \\vec{u}_i = 0 \\; (\\forall \\vec{u}_i \\in \\vec{\\alpha}), \\qquad \\overrightarrow{IJ} \\cdot \\vec{v}_j = 0 \\; (\\forall \\vec{v}_j \\in \\vec{\\beta})$',
      note: 'Giải hệ trực giao để tìm tham số của $I$ và $J$, rồi $d(\\alpha, \\beta) = |\\overrightarrow{IJ}|$.'
    },
    {
      name: 'Khoảng cách nhanh trong E^3 & Công thức Gram tổng quát',
      latex: '$d(M, \\Delta) = \\frac{|\\vec{u}\\wedge\\overrightarrow{AM}|}{|\\vec{u}|}, \\qquad d(\\Delta_1, \\Delta_2) = \\frac{|(\\vec{a}_1, \\vec{a}_2, \\overrightarrow{M_1M_2})|}{|\\vec{a}_1 \\wedge \\vec{a}_2|}$',
      note: 'Trong $\\mathbf{E}^n$ bất kỳ, có thể dùng $d^2(I, \\alpha) = \\frac{\\det G(\\vec{u}_1,\\dots,\\vec{u}_m, \\overrightarrow{SI})}{\\det G(\\vec{u}_1,\\dots,\\vec{u}_m)}$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Tìm hình chiếu vuông góc và khoảng cách từ điểm M đến m-phẳng (P) trong $\\mathbf{E}^4$ (CỰC HOT)',
      recognition: 'Khi đề cho một $2$-phẳng $(P)$ (bằng hệ $2$ phương trình hoặc $3$ điểm) và một điểm $M$ trong $\\mathbf{E}^4$, yêu cầu tính $d(M, P)$ hoặc tìm hình chiếu $M_0$.',
      methodSteps: [
        'Bước 1: Xác định cơ sở của phương bù trực giao $\\vec{Q} = \\vec{P}^\\perp$. Nếu $(P)$ cho bởi 2 phương trình tổng quát, lấy ngay 2 vectơ pháp tuyến $\\vec{n}_1, \\vec{n}_2$ làm cơ sở của $\\vec{Q}$ (nhớ kiểm tra độc lập tuyến tính).',
        'Bước 2: Viết phương trình tham số của phẳng $(Q)$ đi qua $M$ có phương $\\vec{Q}$: $[x] = [x_M] + t_1\\vec{n}_1 + t_2\\vec{n}_2$.',
        'Bước 3: Thế tọa độ tham số của $(Q)$ vào hệ phương trình của $(P)$ để giải tìm $t_1, t_2$, suy ra hình chiếu $M_0 = (P) \\cap (Q)$.',
        'Bước 4: Tính $\\overrightarrow{MM_0}$ và kết luận $d(M, P) = |\\overrightarrow{MM_0}|$.'
      ],
      examRef: 'Đề chính thức ĐHSP 2026 (Bài 2) & SGK tr.101-103'
    },
    {
      title: 'Dạng 2: Tìm đường vuông góc chung và khoảng cách giữa hai phẳng chéo nhau trong $\\mathbf{E}^4$',
      recognition: 'Khi đề cho hai đường thẳng, hoặc đường thẳng và $2$-phẳng trong $\\mathbf{E}^4$, yêu cầu chứng minh chéo nhau hoàn toàn, lập PT đường vuông góc chung và tính khoảng cách.',
      methodSteps: [
        'Bước 1: Kiểm tra hệ các vectơ chỉ phương của $\\vec{\\alpha}$ và $\\vec{\\beta}$ độc lập tuyến tính (suy ra $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$) và hệ giao điểm vô nghiệm ($\\alpha \\cap \\beta = \\varnothing$).',
        'Bước 2: Tham số hóa $I \\in \\alpha$ và $J \\in \\beta$, tính tọa độ $\\overrightarrow{IJ}$ theo các tham số.',
        'Bước 3: Giải hệ $\\overrightarrow{IJ} \\cdot \\vec{u}_i = 0$ và $\\overrightarrow{IJ} \\cdot \\vec{v}_j = 0$ để tìm $I, J$.',
        'Bước 4: Viết phương trình tham số đường thẳng $IJ$ và tính $d(\\alpha, \\beta) = |\\overrightarrow{IJ}|$.'
      ],
      examRef: 'Đề thi thử #1 (Bài 3)'
    }
  ],
  commonTraps: [
    'Lấy nhầm $2$ vectơ pháp tuyến $\\vec{n}_1, \\vec{n}_2$ của hệ phương trình $(P)$ làm vectơ chỉ phương của $(P)$ — thực ra chúng là cơ sở của phương bù trực giao $\\vec{P}^\\perp$!',
    'Không kiểm tra $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$ và $\\alpha \\cap \\beta = \\varnothing$ trước khi kết luận tồn tại duy nhất đường vuông góc chung.',
    'Lạm dụng công thức tích có hướng trong $\\mathbf{E}^4$ để tìm vectơ vuông góc — không có tích có hướng 2 vectơ trong $\\mathbf{E}^4$!'
  ],
  selfChecklist: [
    'Phân biệt rõ "hai phẳng vuông góc" và "hai phẳng bù vuông góc" (và chứng minh được chúng có đúng 1 điểm chung).',
    'Thành thạo phương pháp thế tham số phẳng bù $(Q)$ vào hệ $(P)$ để giải nhanh bài khoảng cách điểm–phẳng trong $\\mathbf{E}^4$.',
    'Chứng minh được định lí tồn tại và duy nhất đường vuông góc chung của hai phẳng chéo nhau hoàn toàn.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.4-1',
      title: 'Tìm hình chiếu vuông góc và khoảng cách điểm – 2-phẳng trong $\\mathbf{E}^4$',
      difficulty: 'Thi cử',
      statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho $2$-phẳng $(P): \\begin{cases} x_1 + x_2 - x_3 + x_4 = 3 \\\\ x_1 - x_2 + x_3 + x_4 = 3 \\end{cases}$ và điểm $M(2, 3, -1, 1)$. Tìm hình chiếu vuông góc $M_0$ của $M$ lên $(P)$ và tính $d(M, P)$.',
      hints: [
        'Hai vectơ $\\vec{n}_1 = (1, 1, -1, 1)$ và $\\vec{n}_2 = (1, -1, 1, 1)$ là cơ sở của $\\vec{P}^\\perp$.',
        'Thế phương trình tham số của $2$-phẳng $(Q)$ qua $M$ có phương $\\vec{P}^\\perp$ vào hệ phương trình của $(P)$.'
      ],
      solution: '<p><strong>Bước 1:</strong> Hai siêu phẳng xác định $(P)$ có vectơ pháp tuyến $\\vec{n}_1 = (1, 1, -1, 1)$ và $\\vec{n}_2 = (1, -1, 1, 1)$. Vì chúng không cùng phương (hơn nữa $\\vec{n}_1\\cdot\\vec{n}_2 = 0$) và đều trực giao với $\\vec{P}$ nên $\\{\\vec{n}_1, \\vec{n}_2\\}$ là một cơ sở của phương bù trực giao $\\vec{Q} = \\vec{P}^\\perp$.</p>' +
        '<p><strong>Bước 2:</strong> Phương trình tham số của $2$-phẳng $(Q)$ đi qua $M(2, 3, -1, 1)$ và bù vuông góc với $(P)$ là:</p>' +
        '$$\\begin{cases} x_1 = 2 + t_1 + t_2 \\\\ x_2 = 3 + t_1 - t_2 \\\\ x_3 = -1 - t_1 + t_2 \\\\ x_4 = 1 + t_1 + t_2 \\end{cases} \\quad (t_1, t_2 \\in \\mathbf{R}).$$' +
        '<p><strong>Bước 3:</strong> Thay vào hệ phương trình của $(P)$ để tìm giao điểm $M_0 = (P) \\cap (Q)$:</p>' +
        '$$\\begin{cases} (2+t_1+t_2) + (3+t_1-t_2) - (-1-t_1+t_2) + (1+t_1+t_2) = 3 \\\\ (2+t_1+t_2) - (3+t_1-t_2) + (-1-t_1+t_2) + (1+t_1+t_2) = 3 \\end{cases} \\iff \\begin{cases} 7 + 4t_1 = 3 \\\\ -1 + 4t_2 = 3 \\end{cases} \\iff \\begin{cases} t_1 = -1 \\\\ t_2 = 1. \\end{cases}$$' +
        '<p><strong>Bước 4:</strong> Thay $t_1 = -1, t_2 = 1$ vào $(Q)$ được hình chiếu $M_0(2, 1, 1, 1)$. Khi đó $\\overrightarrow{MM_0} = (0, -2, 2, 0)$ và:</p>' +
        '$$d(M, P) = |\\overrightarrow{MM_0}| = \\sqrt{0^2 + (-2)^2 + 2^2 + 0^2} = 2\\sqrt{2}.$$'
    },
    {
      id: 'ex-2.4-2',
      title: 'Đường vuông góc chung của hai đường thẳng chéo nhau trong $\\mathbf{E}^4$',
      difficulty: 'Thi cử',
      statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho hai đường thẳng $d_1$ đi qua $A(1,0,1,0)$ có VTCP $\\vec{u} = (1,1,0,1)$ và $d_2$ đi qua $B(1,2,3,1)$ có VTCP $\\vec{v} = (0,1,1,-1)$.<br>a) Chứng minh $d_1$ và $d_2$ chéo nhau hoàn toàn.<br>b) Viết phương trình tham số đường vuông góc chung $\\Delta$ của $d_1, d_2$ và tính $d(d_1, d_2)$.',
      hints: [
        'Chứng minh $\\vec{u}, \\vec{v}$ độc lập tuyến tính và hệ điểm chung $A + s\\vec{u} = B + t\\vec{v}$ vô nghiệm.',
        'Tham số hóa $I \\in d_1, J \\in d_2$ và giải $\\overrightarrow{IJ}\\cdot\\vec{u} = 0,\\ \\overrightarrow{IJ}\\cdot\\vec{v} = 0$.'
      ],
      solution: '<p><strong>a)</strong> Hai vectơ $\\vec{u} = (1,1,0,1)$ và $\\vec{v} = (0,1,1,-1)$ không tỉ lệ nhau nên độc lập tuyến tính, suy ra $\\vec{d}_1 \\cap \\vec{d}_2 = \\{\\vec{0}\\}$.</p>' +
        '<p>Điểm bất kì trên $d_1$ là $I(1+s, s, 1, s)$ ($s \\in \\mathbf{R}$) và trên $d_2$ là $J(1, 2+t, 3+t, 1-t)$ ($t \\in \\mathbf{R}$). Nếu $d_1 \\cap d_2 \\neq \\varnothing$ thì:</p>' +
        '$$\\begin{cases} 1+s = 1 \\\\ s = 2+t \\\\ 1 = 3+t \\\\ s = 1-t. \\end{cases}$$' +
        '<p>Từ PT1 và PT3 suy ra $s = 0, t = -2$, thay vào PT4 được $0 = 3$ (vô lí). Vậy $d_1 \\cap d_2 = \\varnothing$, nên $d_1$ và $d_2$ chéo nhau hoàn toàn.</p>' +
        '<p><strong>b)</strong> Ta có $\\overrightarrow{IJ} = (-s,\\ 2+t-s,\\ 2+t,\\ 1-t-s)$. Điều kiện $\\Delta$ là đường vuông góc chung:</p>' +
        '$$\\begin{cases} \\overrightarrow{IJ}\\cdot\\vec{u} = -s + (2+t-s) + (1-t-s) = 3 - 3s = 0 \\\\ \\overrightarrow{IJ}\\cdot\\vec{v} = (2+t-s) + (2+t) - (1-t-s) = 3 + 3t = 0 \\end{cases} \\iff \\begin{cases} s = 1 \\\\ t = -1. \\end{cases}$$' +
        '<p>Suy ra $I(2, 1, 1, 1)$, $J(1, 1, 2, 2)$ và $\\overrightarrow{IJ} = (-1, 0, 1, 1)$. Phương trình tham số đường vuông góc chung $\\Delta$ là:</p>' +
        '$$\\Delta:\\ \\begin{cases} x_1 = 2 - k \\\\ x_2 = 1 \\\\ x_3 = 1 + k \\\\ x_4 = 1 + k \\end{cases} \\ (k \\in \\mathbf{R}), \\qquad d(d_1, d_2) = |\\overrightarrow{IJ}| = \\sqrt{(-1)^2+0^2+1^2+1^2} = \\sqrt{3}.$$'
    }
  ],
  relatedLab: { id: 'euclid', label: 'Lab 4: Phép dời hình & Phương tích' },
  relatedGame: { id: 'proofs', label: 'Lắp Ráp Chứng Minh' }
};

window.AfinApp.LESSON_REVIEWS['2.5'] = {
  id: '2.5',
  chapter: 2,
  code: '§2.5',
  title: 'Góc trong $\\mathbf{E}^n$',
  examStars: 3,
  examWeight: 'Hay ra thi',
  examTag: 'Có trong Đề thi thử #2 (Bài 3)',
  oneLineSummary: 'Phân biệt chính xác góc giữa hai vectơ (thuộc $[0, \\pi]$, dùng $\\cos$), góc hai đường thẳng/hai siêu phẳng (thuộc $[0, \\frac{\\pi}{2}]$, dùng $|\\cos|$) và góc đường thẳng – siêu phẳng (dùng $\\sin$).',
  focusPoints: [
    'Góc giữa hai vectơ $\\vec{u}, \\vec{v} \\neq \\vec{0}$ nằm trong $[0, \\pi]$: $\\cos\\varphi = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}$ (không có dấu giá trị tuyệt đối).',
    'Góc giữa hai đường thẳng (VTCP $\\vec{a}, \\vec{b}$) nằm trong $[0, \\frac{\\pi}{2}]$: $\\cos\\varphi = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}||\\vec{b}|}$.',
    'Góc giữa hai siêu phẳng (VTPT $\\vec{n}_1, \\vec{n}_2$) được định nghĩa qua hai đường thẳng vuông góc với chúng, nằm trong $[0, \\frac{\\pi}{2}]$: $\\cos\\varphi = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$.',
    'Góc giữa đường thẳng (VTCP $\\vec{u}$) và siêu phẳng (VTPT $\\vec{n}$) là $\\theta = \\frac{\\pi}{2} - \\varphi \\in [0, \\frac{\\pi}{2}]$ nên tính theo $\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$.'
  ],
  coreFormulas: [
    {
      name: 'Góc hai vectơ & Góc hai đường thẳng / hai siêu phẳng',
      latex: '$\\cos(\\widehat{\\vec{u},\\vec{v}}) = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|}, \\qquad \\cos(\\alpha, \\beta) = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$',
      note: 'Nhớ sự khác biệt trị tuyệt đối: vectơ có thể tạo góc tù, đường thẳng/siêu phẳng thì không.'
    },
    {
      name: 'Góc giữa đường thẳng và siêu phẳng',
      latex: '$\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}, \\qquad \\theta \\in \\left[0, \\frac{\\pi}{2}\\right]$',
      note: 'Vì $\\vec{n}$ vuông góc với siêu phẳng nên $\\cos\\varphi$ giữa $\\vec{u}$ và $\\vec{n}$ chính là $\\sin\\theta$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Tính góc giữa đường thẳng và siêu phẳng hoặc hai siêu phẳng trong $\\mathbf{E}^4$',
      recognition: 'Khi đề cho PT siêu phẳng và PT đường thẳng (hoặc hai siêu phẳng) trong mục tiêu trực chuẩn $\\mathbf{E}^n$, yêu cầu tìm góc.',
      methodSteps: [
        'Bước 1: Đọc đúng vectơ chỉ phương $\\vec{u}$ của đường thẳng và vectơ pháp tuyến $\\vec{n}$ của siêu phẳng từ các hệ số $a_1, \\dots, a_n$.',
        'Bước 2: Tính $\\vec{u}\\cdot\\vec{n}$ và độ dài $|\\vec{u}|, |\\vec{n}|$ trong mục tiêu trực chuẩn.',
        'Bước 3: Áp dụng $\\sin\\theta$ (đường thẳng – siêu phẳng) hoặc $\\cos\\varphi$ (cùng loại: 2 đường thẳng hoặc 2 siêu phẳng), rồi kết luận góc trong $[0, \\frac{\\pi}{2}]$.'
      ],
      examRef: 'Đề thi thử #2 (Bài 3a)'
    },
    {
      title: 'Dạng 2: Tìm hình chiếu vuông góc của đường thẳng lên siêu phẳng kết hợp tính góc',
      recognition: 'Khi đề yêu cầu tìm hình chiếu vuông góc $(d\')$ của đường thẳng $(d)$ lên siêu phẳng $(\\alpha)$.',
      methodSteps: [
        'Bước 1: Tìm giao điểm $I = (d) \\cap (\\alpha)$ (nếu không song song).',
        'Bước 2: Chọn một điểm $A \\in (d)$ khác $I$, lập đường thẳng qua $A$ có VTCP $\\vec{n}$ (pháp tuyến của $\\alpha$) để tìm hình chiếu $A\'$ của $A$ lên $(\\alpha)$.',
        'Bước 3: Đường thẳng $(d\')$ đi qua $A\'$ và $I$ (hoặc qua $A\'$ có VTCP $\\vec{u}\' = \\vec{u} - \\frac{\\vec{u}\\cdot\\vec{n}}{\\vec{n}^2}\\vec{n}$).'
      ],
      examRef: 'Đề thi thử #2 (Bài 3b)'
    }
  ],
  commonTraps: [
    'Nhầm công thức $\\cos\\theta$ với $\\sin\\theta$ khi tính góc giữa đường thẳng và siêu phẳng (lỗi mất điểm phổ biến nhất của §2.5!).',
    'Quên dấu giá trị tuyệt đối $|\\vec{n}_1\\cdot\\vec{n}_2|$ khiến ra $\\cos\\varphi < 0$ và kết luận nhầm góc tù cho hai siêu phẳng.'
  ],
  selfChecklist: [
    'Phân biệt ngay lập tức khi nào dùng $\\cos$ không trị tuyệt đối, $\\cos$ có trị tuyệt đối và $\\sin$ có trị tuyệt đối.',
    'Nhớ rằng $\\theta = (\\widehat{d, \\alpha})$ cũng bằng góc giữa $d$ và hình chiếu vuông góc $d\'$ của $d$ lên $\\alpha$.',
    'Tính nhanh giao điểm và hình chiếu vuông góc của một điểm lên siêu phẳng trong $\\mathbf{E}^4$.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.5-1',
      title: 'Góc giữa hai siêu phẳng và góc giữa đường thẳng với siêu phẳng trong $\\mathbf{E}^4$',
      difficulty: 'Thi cử',
      statement: 'Trong không gian $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho hai siêu phẳng $(\\alpha): x_1 + x_2 - x_3 + x_4 - 1 = 0$, $(\\beta): x_1 - x_3 + 3 = 0$ và đường thẳng $d$ đi qua $A(1, 0, 2, -1)$ có vectơ chỉ phương $\\vec{u} = (1, 0, 0, 1)$.<br>a) Tính góc $\\varphi$ giữa $(\\alpha)$ và $(\\beta)$.<br>b) Tính góc $\\theta$ giữa đường thẳng $d$ và siêu phẳng $(\\alpha)$.',
      hints: [
        'Vectơ pháp tuyến của $(\\alpha)$ và $(\\beta)$ lần lượt là $\\vec{n}_1 = (1, 1, -1, 1)$ và $\\vec{n}_2 = (1, 0, -1, 0)$.',
        'Câu a dùng $\\cos\\varphi = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|}$; câu b dùng $\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}_1|}{|\\vec{u}||\\vec{n}_1|}$.'
      ],
      solution: '<p><strong>a)</strong> Siêu phẳng $(\\alpha)$ có vectơ pháp tuyến $\\vec{n}_1 = (1, 1, -1, 1)$ với $|\\vec{n}_1| = \\sqrt{1+1+1+1} = 2$. Siêu phẳng $(\\beta)$ có vectơ pháp tuyến $\\vec{n}_2 = (1, 0, -1, 0)$ với $|\\vec{n}_2| = \\sqrt{1+0+1+0} = \\sqrt{2}$.</p>' +
        '<p>Góc $\\varphi \\in [0, \\frac{\\pi}{2}]$ giữa $(\\alpha)$ và $(\\beta)$ thỏa mãn:</p>' +
        '$$\\cos\\varphi = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|} = \\frac{|1\\cdot 1 + 1\\cdot 0 + (-1)(-1) + 1\\cdot 0|}{2\\sqrt{2}} = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies \\varphi = \\frac{\\pi}{4}\\ (45^\\circ).$$' +
        '<p><strong>b)</strong> Đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (1, 0, 0, 1)$ với $|\\vec{u}| = \\sqrt{2}$. Góc $\\theta \\in [0, \\frac{\\pi}{2}]$ giữa $d$ và $(\\alpha)$ thỏa mãn:</p>' +
        '$$\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}_1|}{|\\vec{u}||\\vec{n}_1|} = \\frac{|1\\cdot 1 + 0\\cdot 1 + 0\\cdot(-1) + 1\\cdot 1|}{\\sqrt{2}\\cdot 2} = \\frac{2}{2\\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\implies \\theta = \\frac{\\pi}{4}\\ (45^\\circ).$$'
    }
  ],
  relatedLab: { id: 'euclid', label: 'Lab 4: Phép dời hình & Phương tích' },
  relatedGame: { id: 'speedrun', label: 'Bác Sĩ Tọa Độ 60s' }
};

window.AfinApp.LESSON_REVIEWS['2.6'] = {
  id: '2.6',
  chapter: 2,
  code: '§2.6',
  title: 'Ánh xạ đẳng cự, Phép dời hình & Phân loại $\\mathbf{E}^2$',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề ĐHSP 2026 (Bài 1) & Đề thi thử #1 (Bài 4)',
  oneLineSummary: 'Ánh xạ đẳng cự là ánh xạ afin có phần tuyến tính trực giao, tương đương hoàn toàn với tính bảo toàn khoảng cách; trong $\\mathbf{E}^2$ có đúng 4 loại phép dời hình.',
  focusPoints: [
    'Định nghĩa: $f: \\mathbf{E} \\to \\mathbf{E}\'$ là ánh xạ đẳng cự nếu $f$ là ánh xạ afin có $\\varphi$ trực giao ($\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$).',
    'Định lí cơ bản 2 chiều (Đề 2026 Bài 1): $f$ là ánh xạ đẳng cự $\\iff d(f(M), f(N)) = d(M, N)\\ (\\forall M, N)$. Ở chiều đảo, KHÔNG được giả sử trước $f$ là ánh xạ afin mà phải chứng minh $\\varphi$ tuyến tính!',
    'Phương trình phép dời hình trong mục tiêu trực chuẩn: $[x\'] = A[x] + [b]$ với $A^* A = I_n$ ($\\det A = +1$ là loại 1/thuận, $\\det A = -1$ là loại 2/nghịch).',
    'Phân loại 4 dạng phép dời hình trong $\\mathbf{E}^2$: (1) Tịnh tiến ($A = I_2$), (2) Quay ($\\det A = 1, A \\neq I_2$, đúng 1 điểm kép), (3) Đối xứng trục ($\\det A = -1$, đường thẳng điểm kép), (4) Đối xứng trượt ($\\det A = -1$, không điểm kép).'
  ],
  coreFormulas: [
    {
      name: 'Phương trình phép dời hình trong mục tiêu trực chuẩn',
      latex: '$[x\'] = A[x] + [b], \\qquad A^* A = I_n, \\quad \\det A = \\pm 1$',
      note: 'Tập hợp các phép dời hình của $\\mathbf{E}^n$ tạo thành nhóm dời $\\mathscr{D}^n \\subset \\mathscr{A}^n$.'
    },
    {
      name: 'Đẳng thức chứng minh chiều đảo đẳng cự',
      latex: '$\\overrightarrow{MN}^2 = \\overrightarrow{IN}^2 + \\overrightarrow{IM}^2 - 2\\overrightarrow{IN}\\cdot\\overrightarrow{IM} \\implies \\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$',
      note: 'Sau đó tính $|\\varphi(\\alpha\\vec{u}+\\beta\\vec{v}) - \\alpha\\varphi(\\vec{u}) - \\beta\\varphi(\\vec{v})|^2 = 0$ để suy ra $\\varphi$ tuyến tính.'
    },
    {
      name: 'Tìm vectơ trượt của phép đối xứng trượt',
      latex: '$f \\circ f = T_{2\\vec{v}} \\implies 2[\\vec{v}] = (A + I_2)[b]$',
      note: 'Áp dụng khi $\\det A = -1$ và phương trình $[x] = A[x] + [b]$ vô nghiệm.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Chứng minh định lí hai chiều đẳng cự $\\iff$ bảo toàn khoảng cách hoặc phương trình $[x\'] = A[x] + [b]$',
      recognition: 'Khi đề hỏi chứng minh ánh xạ bảo toàn khoảng cách là ánh xạ đẳng cự (hoặc chứng minh dạng ma trận trực giao của phép dời hình).',
      methodSteps: [
        'Bước 1: Chiều thuận suy trực tiếp từ $d^2(M\', N\') = \\varphi(\\overrightarrow{MN})^2 = \\overrightarrow{MN}^2 = d^2(M, N)$.',
        'Bước 2: Chiều đảo cố định $I$, đặt $I\'=f(I)$, định nghĩa $\\varphi(\\overrightarrow{IM}) = \\overrightarrow{I\'f(M)}$.',
        'Bước 3: Dùng hiệu bình phương chứng minh $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$.',
        'Bước 4: Tính bình phương mô-đun $|\\varphi(\\alpha\\vec{u}+\\beta\\vec{v}) - \\alpha\\varphi(\\vec{u}) - \\beta\\varphi(\\vec{v})|^2 = 0$ (cực chặt chẽ) để chứng minh $\\varphi$ tuyến tính, từ đó suy ra $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$.'
      ],
      examRef: 'Đề chính thức ĐHSP 2026 (Bài 1) & Đề thi thử #1 (Bài 4a)'
    },
    {
      title: 'Dạng 2: Nhận dạng và phân loại phép dời hình trong $\\mathbf{E}^2$ từ phương trình tọa độ',
      recognition: 'Khi đề cho $[x\'] = A[x] + [b]$ trong $\\mathbf{E}^2$, yêu cầu chứng minh phép dời hình, xác định loại 1/2, điểm kép và bản chất hình học.',
      methodSteps: [
        'Bước 1: Kiểm tra $A^* A = I_2$ và tính $\\det A \\in \\{+1, -1\\}$ để phân loại 1 (thuận) hoặc loại 2 (nghịch).',
        'Bước 2: Giải phương trình điểm kép $[x] = A[x] + [b]$.',
        'Bước 3: Kết luận theo 4 trường hợp: (a) $A = I_2$: tịnh tiến (hay đồng nhất nếu $[b]=0$); (b) $\\det A = 1, A \\neq I_2$: phép quay tâm là điểm kép duy nhất $I$, góc $\\varphi$ từ $A = R(\\varphi)$; (c) $\\det A = -1$ và có đường thẳng điểm kép: đối xứng trục; (d) $\\det A = -1$ và vô nghiệm: đối xứng trượt với $2[\\vec{v}] = (A+I_2)[b]$.'
      ],
      examRef: 'Đề thi thử #1 (Bài 4b) & Bài 2.42 SGK'
    }
  ],
  commonTraps: [
    'Ở chiều đảo định lí Đề 2026 Bài 1: quên chứng minh $\\varphi$ là ánh xạ tuyến tính mà ngộ nhận luôn $f$ là ánh xạ afin — mất 0.5–0.75 điểm!',
    'Thấy $\\det A = -1$ trong $\\mathbf{E}^2$ là kết luận ngay "đối xứng trục" mà không giải hệ điểm kép $[x] = A[x] + [b]$ để loại trừ trường hợp "đối xứng trượt".',
    'Nhầm dấu $\\sin\\varphi$ trong ma trận quay $R(\\varphi) = \\begin{pmatrix} \\cos\\varphi & -\\sin\\varphi \\\\ \\sin\\varphi & \\cos\\varphi \\end{pmatrix}$ dẫn đến xác định ngược góc quay $\\varphi$ thành $-\\varphi$.'
  ],
  selfChecklist: [
    'Viết lại trọn vẹn phép chứng minh Đề 2026 Bài 1 (cả hai chiều, kể cả bước chứng minh $\\varphi$ tuyến tính).',
    'Lập bảng phân biệt 4 dạng phép dời hình trong $\\mathbf{E}^2$ theo $\\det A$ và số điểm kép.',
    'Biết tìm cả trục đối xứng $\\Delta$ lẫn vectơ trượt $\\vec{v}$ khi $f$ là phép đối xứng trượt.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.6-1',
      title: 'Phân biệt đối xứng trục và đối xứng trượt trong $\\mathbf{E}^2$',
      difficulty: 'Thi cử',
      statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét hai phép biến đổi:<br>$$f_1: \\begin{cases} x\'_1 = \\frac{3}{5}x_1 + \\frac{4}{5}x_2 + 1 \\\\ x\'_2 = \\frac{4}{5}x_1 - \\frac{3}{5}x_2 - 2, \\end{cases} \\qquad f_2: \\begin{cases} x\'_1 = \\frac{3}{5}x_1 + \\frac{4}{5}x_2 + 2 \\\\ x\'_2 = \\frac{4}{5}x_1 - \\frac{3}{5}x_2 - 1. \\end{cases}$$ Chứng minh $f_1, f_2$ đều là phép dời hình loại 2, tìm tập điểm kép và xác định bản chất hình học (trục đối xứng, vectơ trượt nếu có) của từng phép biến đổi.',
      hints: [
        'Cả $f_1$ và $f_2$ có chung ma trận $A = \\begin{pmatrix} 3/5 & 4/5 \\\\ 4/5 & -3/5 \\end{pmatrix}$. Tính $A^*A$ và $\\det A$.',
        'Giải hệ $x\'_1 = x_1, x\'_2 = x_2$ cho từng phép biến đổi; với đối xứng trượt, dùng $2[\\vec{v}] = (A+I_2)[b]$ và trục $\\Delta$ thỏa $A[x] + ([b]-[\\vec{v}]) = [x]$.'
      ],
      solution: '<p>Cả $f_1$ và $f_2$ đều có dạng $[x\'] = A[x] + [b]$ với $A = \\begin{pmatrix} 3/5 & 4/5 \\\\ 4/5 & -3/5 \\end{pmatrix}$. Ta có:</p>' +
        '$$A^* A = \\frac{1}{25}\\begin{pmatrix} 3 & 4 \\\\ 4 & -3 \\end{pmatrix}\\begin{pmatrix} 3 & 4 \\\\ 4 & -3 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I_2, \\qquad \\det A = -\\frac{9}{25} - \\frac{16}{25} = -1.$$' +
        '<p>Vậy $f_1$ và $f_2$ đều là các <strong>phép dời hình loại 2</strong> (nghịch).</p>' +
        '<p><strong>1. Khảo sát $f_1$:</strong> Giải phương trình điểm kép $[x] = A[x] + [b_1]$:</p>' +
        '$$\\begin{cases} \\frac{3}{5}x_1 + \\frac{4}{5}x_2 + 1 = x_1 \\\\ \\frac{4}{5}x_1 - \\frac{3}{5}x_2 - 2 = x_2 \\end{cases} \\iff \\begin{cases} 2x_1 - 4x_2 - 5 = 0 \\\\ 4x_1 - 8x_2 - 10 = 0 \\end{cases} \\iff 2x_1 - 4x_2 - 5 = 0.$$' +
        '<p>Tập điểm kép là một đường thẳng $\\Delta_1: 2x_1 - 4x_2 - 5 = 0$. Vậy $f_1$ là <strong>phép đối xứng trục</strong> qua đường thẳng $\\Delta_1$.</p>' +
        '<p><strong>2. Khảo sát $f_2$:</strong> Giải phương trình điểm kép $[x] = A[x] + [b_2]$:</p>' +
        '$$\\begin{cases} 2x_1 - 4x_2 = 10 \\\\ 4x_1 - 8x_2 = 5 \\end{cases} \\quad (\\text{vô nghiệm}).$$' +
        '<p>Vì không có điểm kép nên $f_2$ là <strong>phép đối xứng trượt</strong> $f_2 = T_{\\vec{v}} \\circ S_\\Delta$. Tìm vectơ trượt $\\vec{v}$ từ $f_2 \\circ f_2 = T_{2\\vec{v}}$:</p>' +
        '$$2[\\vec{v}] = (A + I_2)[b_2] = \\begin{pmatrix} 8/5 & 4/5 \\\\ 4/5 & 2/5 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix} = \\begin{pmatrix} 12/5 \\\\ 6/5 \\end{pmatrix} \\implies \\vec{v} = \\left(\\frac{6}{5},\\ \\frac{3}{5}\\right).$$' +
        '<p>Trục đối xứng $\\Delta$ là tập điểm kép của phép đối xứng trục $S_\\Delta = T_{-\\vec{v}} \\circ f_2$, tức $[x] = A[x] + [b_2] - [\\vec{v}]$:</p>' +
        '$$\\begin{cases} -\\frac{2}{5}x_1 + \\frac{4}{5}x_2 + \\frac{4}{5} = 0 \\\\ \\frac{4}{5}x_1 - \\frac{8}{5}x_2 - \\frac{8}{5} = 0 \\end{cases} \\iff x_1 - 2x_2 - 2 = 0.$$' +
        '<p>Vậy $f_2$ là tích giao hoán của phép đối xứng qua trục $\\Delta: x_1 - 2x_2 - 2 = 0$ và phép tịnh tiến theo vectơ $\\vec{v} = \\left(\\frac{6}{5}, \\frac{3}{5}\\right)$ song song với $\\Delta$.</p>'
    }
  ],
  relatedLab: { id: 'euclid', label: 'Lab 4: Phép dời hình & Phương tích' },
  relatedGame: { id: 'proofs', label: 'Lắp Ráp Chứng Minh' }
};

window.AfinApp.LESSON_REVIEWS['2.7'] = {
  id: '2.7',
  chapter: 2,
  code: '§2.7',
  title: 'Hình học Ơclit & Phương pháp hình tương đương afin',
  examStars: 2,
  examWeight: 'Hay ra thi',
  examTag: 'Kỹ thuật chuyển tam giác thường -> tam giác đều để giải bài afin',
  oneLineSummary: 'Do $\\mathscr{D}^n \\subset \\mathscr{A}^n$, mọi tính chất afin đều là tính chất Ơclit; muốn chứng minh một tính chất afin cho hình $H$, ta chọn hình $H\'$ đặc biệt (tam giác đều, hình vuông...) tương đương afin với $H$ để giải bằng phép dời hình.',
  focusPoints: [
    'Hình học Ơclit $n$-chiều nghiên cứu các bất biến của nhóm dời $\\mathscr{D}^n$; hai hình tương đương qua $\\mathscr{D}^n$ gọi là bằng nhau.',
    'Quan hệ bao hàm nhóm $\\mathscr{D}^n \\subset \\mathscr{A}^n$ kéo theo Hình học afin $\\subset$ Hình học Ơclit (ít biến đổi hơn $\\Rightarrow$ nhiều bất biến hơn).',
    'Quy trình 4 bước phương pháp hình tương đương afin: (1) Khẳng định bài toán chỉ chứa bất biến afin; (2) Chọn hình đặc biệt $H\'$ và phép afin $f(H) = H\'$; (3) Chứng minh tính chất cho $H\'$ bằng phép quay, đối xứng, độ dài; (4) Dùng $f^{-1}$ suy ngược về $H$.',
    'Các cặp tương đương afin kinh điển: tam giác $\\sim$ tam giác đều; hình bình hành $\\sim$ hình vuông; tứ diện $\\sim$ tứ diện đều; elip $\\sim$ đường tròn.'
  ],
  coreFormulas: [
    {
      name: 'Quan hệ nhóm & Nguyên tắc truyền tính chất',
      latex: '$\\mathscr{D}^n \\subset \\mathscr{A}^n, \\qquad H \\xrightarrow{f \\in \\mathscr{A}^n} H\' \\text{ (đặc biệt)} \\xrightarrow{\\text{Ơclit}} \\alpha(H\') \\xrightarrow{f^{-1}} \\alpha(H)$',
      note: 'Điều kiện tiên quyết: $\\alpha$ và mọi giả thiết của đề phải là bất biến afin.'
    },
    {
      name: 'Các cặp tương đương afin kinh điển',
      latex: '$\\triangle ABC \\sim_{\\mathscr{A}^2} \\triangle\\text{đều}, \\quad \\text{HBH } ABCD \\sim_{\\mathscr{A}^2} \\text{Hình vuông}, \\quad \\text{Elip} \\sim_{\\mathscr{A}^2} \\text{Đường tròn}$',
      note: 'Trong $\\mathbf{A}^3$: tứ diện bất kỳ $\\sim_{\\mathscr{A}^3}$ tứ diện đều; hình hộp bất kỳ $\\sim_{\\mathscr{A}^3}$ hình lập phương.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Dùng tam giác đều / hình vuông giải bài toán afin phẳng về đồng quy, thẳng hàng, trọng tâm',
      recognition: 'Khi đề cho tam giác hoặc hình bình hành tổng quát với các điểm chia cạnh theo tỉ số cố định và yêu cầu chứng minh tính chất đồng quy, song song, trọng tâm hoặc hình bình hành.',
      methodSteps: [
        'Bước 1: Nêu rõ mọi giả thiết (tam giác, hình bình hành, tỉ số đơn) và kết luận (trọng tâm, thẳng hàng, đồng quy, song song) đều là khái niệm afin.',
        'Bước 2: Chọn hình đặc biệt $H\'$ (tam giác đều $A_1B_1C_1$ hoặc hình vuông $A_1B_1C_1D_1$) và chỉ ra tồn tại phép afin $f$ biến $H$ thành $H\'$.',
        'Bước 3: Chuyển giả thiết sang $H\'$ nhờ bảo toàn tỉ số đơn, sau đó dùng phép quay $120^\\circ$ (tam giác đều) hoặc $90^\\circ$ (hình vuông) quanh tâm $O_1$ để chứng minh nhanh kết luận trên $H\'$.',
        'Bước 4: Tác động $f^{-1}$ để kết luận cho hình $H$ ban đầu.'
      ],
      examRef: 'Ví dụ SGK tr.114-116 & Bài tập 2.47 – 2.55'
    },
    {
      title: 'Dạng 2: Dùng đường tròn hoặc tứ diện đều để giải bài toán elip / hình khối trong $\\mathbf{A}^2$, $\\mathbf{A}^3$',
      recognition: 'Khi đề cho đường elip (hoặc tứ diện, hình hộp) với dây cung song song, tiếp tuyến, trung điểm hoặc trọng tâm và yêu cầu chứng minh tính chất afin.',
      methodSteps: [
        'Bước 1: Kiểm tra mọi giả thiết và kết luận (tiếp xúc, song song, trung điểm, tâm, tỉ số diện tích/thể tích) đều là bất biến afin.',
        'Bước 2: Chuyển elip về đường tròn (hoặc tứ diện về tứ diện đều, hình hộp về hình lập phương) bằng một phép biến đổi afin $f$.',
        'Bước 3: Chứng minh trên đường tròn/tứ diện đều bằng tính đối xứng trục, vuông góc của bán kính với tiếp tuyến, rồi suy ngược qua $f^{-1}$.'
      ],
      examRef: 'Bài tập 2.50 – 2.55 SGK Nguyễn Mộng Hy'
    }
  ],
  commonTraps: [
    'Áp dụng nhầm phương pháp tương đương afin cho bài toán chứa yếu tố Ơclit hoặc đồng dạng (trực tâm, đường cao, phân giác, tâm nội tiếp, góc vuông, tỉ số hai đoạn không song song)!',
    'Với hình bình hành $ABCD$, chỉ khẳng định $f$ biến 3 đỉnh $A, B, C$ thành $A_1, B_1, C_1$ mà quên giải thích vì sao $f(D) = D_1$ (do phép afin bảo toàn vectơ bằng nhau / tính song song nên biến hình bình hành thành hình bình hành).'
  ],
  selfChecklist: [
    'Phân loại chính xác danh sách khái niệm nào là bất biến afin, khái niệm nào không phải.',
    'Giải thích được tại sao tồn tại phép afin biến tam giác bất kỳ thành tam giác đều (dựa vào định lí sự xác định phép afin từ $n+1$ điểm độc lập).',
    'Viết đủ cả 4 bước (không nhảy bước $f^{-1}$) khi trình bày tự luận.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.7-1',
      title: 'Chứng minh tính chất hình bình hành bằng phép biến đổi về hình vuông',
      difficulty: 'Thi cử',
      statement: 'Trong mặt phẳng afin $\\mathbf{A}^2$, cho hình bình hành $ABCD$ có tâm $O$. Trên các cạnh $AB, BC, CD, DA$ lần lượt lấy các điểm $M, N, P, Q$ sao cho $(ABM) = (BCN) = (CDP) = (DAQ) = -k$ (với $k > 0$, tức $\\frac{AM}{MB} = \\frac{BN}{NC} = \\frac{CP}{PD} = \\frac{DQ}{QA} = k$). Bằng phương pháp hình tương đương afin, chứng minh $MNPQ$ là hình bình hành có tâm $O$.',
      hints: [
        'Kiểm tra mọi khái niệm (hình bình hành, tâm $O$ là trung điểm $AC, BD$, tỉ số đơn) đều là bất biến afin.',
        'Đưa $ABCD$ vào $\\mathbf{E}^2$ thành hình vuông $A_1B_1C_1D_1$ tâm $O_1$, rồi dùng phép quay $90^\\circ$ tâm $O_1$.'
      ],
      solution: '<p><strong>Bước 1 (Kiểm tra tính afin):</strong> Khái niệm hình bình hành, tâm đối xứng (giao hai đường chéo) và tỉ số đơn đều là bất biến afin nên bài toán hoàn toàn là bài toán afin.</p>' +
        '<p><strong>Bước 2 (Chuyển sang hình tương đương afin):</strong> Trong $\\mathbf{E}^2$, xét hình vuông $A_1B_1C_1D_1$ có tâm $O_1$. Vì $A, B, C$ và $A_1, B_1, C_1$ đều là các bộ $3$ điểm độc lập, tồn tại phép afin $f$ biến $A, B, C$ lần lượt thành $A_1, B_1, C_1$. Do phép afin bảo toàn tính song song nên $f(D) = D_1$ và tâm $O$ (trung điểm $AC$) biến thành tâm $O_1 = f(O)$.</p>' +
        '<p>Gọi $M_1, N_1, P_1, Q_1$ là ảnh qua $f$ của $M, N, P, Q$. Vì $f$ bảo toàn tỉ số đơn nên $(A_1B_1M_1) = (B_1C_1N_1) = (C_1D_1P_1) = (D_1A_1Q_1) = -k$.</p>' +
        '<p><strong>Bước 3 (Giải trên hình vuông bằng phép dời hình):</strong> Xét phép quay $Q_{O_1, 90^\\circ}$ tâm $O_1$ góc $90^\\circ$ (theo chiều $A_1 \\to B_1 \\to C_1 \\to D_1 \\to A_1$). Vì phép quay bảo toàn tỉ số đơn nên $Q_{O_1, 90^\\circ}$ biến $M_1 \\to N_1 \\to P_1 \\to Q_1 \\to M_1$.</p>' +
        '<p>Do đó $Q_{O_1, 180^\\circ}$ (phép đối xứng tâm $O_1$) biến $M_1 \\leftrightarrow P_1$ và $N_1 \\leftrightarrow Q_1$. Suy ra $O_1$ là trung điểm chung của $M_1P_1$ và $N_1Q_1$, hay $M_1N_1P_1Q_1$ là hình bình hành (thậm chí hình vuông) có tâm $O_1$.</p>' +
        '<p><strong>Bước 4 (Chuyển ngược về $H$):</strong> Tác động $f^{-1}$, vì phép afin bảo toàn trung điểm nên $O = f^{-1}(O_1)$ là trung điểm chung của $MP$ và $NQ$. Vậy $MNPQ$ là hình bình hành có tâm $O$.</p>'
    }
  ],
  relatedLab: { id: 'affine', label: 'Lab 1: Biến đổi Afin A²' },
  relatedGame: { id: 'invariants', label: 'Thợ Săn Bất Biến (60s)' }
};

window.AfinApp.LESSON_REVIEWS['2.8'] = {
  id: '2.8',
  chapter: 2,
  code: '§2.8',
  title: 'Hình học đồng dạng $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$',
  examStars: 2,
  examWeight: 'Hay ra thi',
  examTag: 'Có trong Đề thi thử #2 (Bài 4)',
  oneLineSummary: 'Phép đồng dạng tỉ số $k > 0$ ($d(M\', N\') = k\\,d(M, N)$) tự động là phép biến đổi afin; nhóm đồng dạng $\\mathscr{S}^n$ nằm giữa nhóm dời $\\mathscr{D}^n$ và nhóm afin $\\mathscr{A}^n$.',
  focusPoints: [
    'Ánh xạ tuyến tính đồng dạng: $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = k(\\vec{x}\\cdot\\vec{y})$ ($k > 0$); mọi ánh xạ thỏa mãn hệ thức này tự động tuyến tính.',
    'Phép đồng dạng tỉ số $k > 0$ của $\\mathbf{E}^n$: $d(f(M), f(N)) = k\\,d(M, N)$, luôn là phép biến đổi afin có $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = k^2(\\vec{x}\\cdot\\vec{y})$ (trong mục tiêu trực chuẩn: $B^*B = k^2 I_n$).',
    'Chuỗi bao hàm nhóm $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$ kéo theo Hình học afin $\\subset$ Hình học đồng dạng $\\subset$ Hình học Ơclit.',
    'Bất biến đồng dạng gồm toàn bộ bất biến afin cộng thêm góc, vuông góc, tỉ số hai đoạn thẳng bất kỳ, đường tròn, đường cao, phân giác, tam giác đều, hình vuông (KHÔNG bảo toàn độ dài tuyệt đối, diện tích).'
  ],
  coreFormulas: [
    {
      name: 'Điều kiện ma trận phép đồng dạng tỉ số k > 0',
      latex: '$[x\'] = B[x] + [b], \\qquad B^* B = k^2 I_n \\quad (k > 0)$',
      note: 'Các cột của $B$ đôi một trực giao và có cùng độ dài $k$; nếu $\\det B > 0$ là đồng dạng thuận, $\\det B < 0$ là nghịch.'
    },
    {
      name: 'Chuỗi bao hàm nhóm & hình học',
      latex: '$\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n \\iff \\text{HH Afin} \\subset \\text{HH Đồng dạng} \\subset \\text{HH Ơclit}$',
      note: 'Phép dời hình là phép đồng dạng tỉ số $k = 1$; phép vị tự tỉ số $m \\neq 0$ là phép đồng dạng tỉ số $|m|$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Chứng minh phép đồng dạng là phép biến đổi afin',
      recognition: 'Câu hỏi lý thuyết kinh điển: cho $d(M\', N\') = k\\,d(M, N)$ ($k > 0$), chứng minh $f$ là phép biến đổi afin.',
      methodSteps: [
        'Bước 1: Cố định $O \\in \\mathbf{E}^n$, đặt $O\' = f(O)$ và định nghĩa $\\varphi(\\overrightarrow{OM}) = \\overrightarrow{O\'f(M)}$.',
        'Bước 2: Dùng $d^2(M,N) = d^2(O,M) + d^2(O,N) - 2\\overrightarrow{OM}\\cdot\\overrightarrow{ON}$ (và tương tự cho ảnh) để suy ra $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$.',
        'Bước 3: Khai triển $|\\varphi(\\alpha\\vec{u}+\\beta\\vec{v}) - \\alpha\\varphi(\\vec{u}) - \\beta\\varphi(\\vec{v})|^2 = 0$ để suy ra $\\varphi$ tuyến tính, $\\ker\\varphi = \\{\\vec{0}\\}$ (song ánh) và $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$.'
      ],
      examRef: 'Đề thi thử #2 (Bài 4a)'
    },
    {
      title: 'Dạng 2: Khảo sát & phân tích phép đồng dạng trong $\\mathbf{E}^2$ từ phương trình tọa độ',
      recognition: 'Khi đề cho $[x\'] = B[x] + [b]$ trong $\\mathbf{E}^2$, yêu cầu chứng minh phép đồng dạng, tìm tỉ số $k$, điểm kép và phân tích thành tích vị tự + phép quay (hoặc đối xứng trục).',
      methodSteps: [
        'Bước 1: Tính $B^* B$. Nếu $B^*B = k^2 I_2$ ($k > 0$) thì $f$ là phép đồng dạng tỉ số $k$.',
        'Bước 2: Giải $[x] = B[x] + [b]$ tìm điểm kép $I$ (khi $k \\neq 1$ luôn có duy nhất 1 điểm kép vì $\\det(I - B) \\neq 0$).',
        'Bước 3: Đặt $B = k A$ với $A = \\frac{1}{k}B$ trực giao ($A^*A = I_2$). Nếu $\\det A = +1$ thì $f = H_{I, k} \\circ Q_{I, \\varphi}$; nếu $\\det A = -1$ thì $f = H_{I, k} \\circ S_\\Delta$ với $\\Delta$ qua $I$ nhận vectơ riêng ứng với $\\lambda = 1$ của $A$ làm VTCP.'
      ],
      examRef: 'Đề thi thử #2 (Bài 4b) & Bài 2.62 SGK'
    }
  ],
  commonTraps: [
    'Nhầm giữa hằng số $k$ của định nghĩa vectơ $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = k(\\vec{x}\\cdot\\vec{y})$ và $k^2$ khi $k$ là tỉ số đồng dạng độ dài $d(M\', N\') = k\\,d(M, N)$!',
    'Phân loại nhầm bất biến: tỉ số hai đoạn bất kỳ $\\frac{AB}{CD}$ là bất biến ĐỒNG DẠNG (không phải afin, vì $AB$ và $CD$ không cần song song); còn diện tích $\\triangle ABC$ chỉ là bất biến ƠCLIT (không phải đồng dạng vì tăng lên $k^2$ lần).'
  ],
  selfChecklist: [
    'Thuộc lòng phép chứng minh mọi phép đồng dạng đều là phép biến đổi afin.',
    'Kiểm tra nhanh trong 5 giây một ma trận $2\\times 2$ có phải ma trận của phép đồng dạng hay không.',
    'Phân biệt rạch ròi các bất biến thuộc $\\mathscr{A}^n$, $\\mathscr{S}^n$ và $\\mathscr{D}^n$.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.8-1',
      title: 'Khảo sát và phân tích phép đồng dạng nghịch trong $\\mathbf{E}^2$',
      difficulty: 'Thi cử',
      statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét phép biến đổi $f: \\begin{cases} x\'_1 = -x_1 + \\sqrt{3}x_2 + 2 \\\\ x\'_2 = \\sqrt{3}x_1 + x_2 - 2\\sqrt{3}. \\end{cases}$<br>Chứng minh $f$ là một phép đồng dạng, tìm tỉ số $k$, tìm điểm kép $I$ và biểu diễn $f$ thành tích của một phép vị tự và một phép đối xứng trục.',
      hints: [
        'Tính $B^* B$ với $B = \\begin{pmatrix} -1 & \\sqrt{3} \\\\ \\sqrt{3} & 1 \\end{pmatrix}$ để tìm $k^2 = 4$, và kiểm tra dấu $\\det B$.',
        'Tìm điểm kép $I$, đặt $B = 2A$ rồi tìm VTCP trục đối xứng $\\Delta$ qua $I$ bằng phương trình $A[v] = [v]$.'
      ],
      solution: '<p>Phương trình của $f$ có dạng $[x\'] = B[x] + [b]$ với $B = \\begin{pmatrix} -1 & \\sqrt{3} \\\\ \\sqrt{3} & 1 \\end{pmatrix}$, $[b] = \\begin{pmatrix} 2 \\\\ -2\\sqrt{3} \\end{pmatrix}$. Ta có:</p>' +
        '$$B^* B = \\begin{pmatrix} -1 & \\sqrt{3} \\\\ \\sqrt{3} & 1 \\end{pmatrix} \\begin{pmatrix} -1 & \\sqrt{3} \\\\ \\sqrt{3} & 1 \\end{pmatrix} = \\begin{pmatrix} 4 & 0 \\\\ 0 & 4 \\end{pmatrix} = 2^2 I_2.$$' +
        '<p>Suy ra $d(f(M), f(N)) = 2\\,d(M, N)$ với mọi $M, N$, nên $f$ là <strong>phép đồng dạng nghịch tỉ số $k = 2$</strong> (vì $\\det B = -4 < 0$).</p>' +
        '<p><em>Tìm điểm kép:</em> Giải hệ $f(x_1, x_2) = (x_1, x_2)$:</p>' +
        '$$\\begin{cases} -x_1 + \\sqrt{3}x_2 + 2 = x_1 \\\\ \\sqrt{3}x_1 + x_2 - 2\\sqrt{3} = x_2 \\end{cases} \\iff \\begin{cases} -2x_1 + \\sqrt{3}x_2 = -2 \\\\ \\sqrt{3}x_1 = 2\\sqrt{3} \\end{cases} \\iff \\begin{cases} x_1 = 2 \\\\ x_2 = \\frac{2\\sqrt{3}}{3}. \\end{cases}$$' +
        '<p>Vậy $f$ có điểm kép duy nhất $I\\left(2, \\frac{2\\sqrt{3}}{3}\\right)$. Tách $B = 2A$ với $A = \\begin{pmatrix} -1/2 & \\sqrt{3}/2 \\\\ \\sqrt{3}/2 & 1/2 \\end{pmatrix}$ ($A^*A = I_2, \\det A = -1$).</p>' +
        '<p>Tìm vectơ chỉ phương $\\vec{u} = (v_1, v_2)$ của trục đối xứng $\\Delta$ đi qua $I$ từ $A[v] = [v]$:</p>' +
        '$$-\\frac{1}{2}v_1 + \\frac{\\sqrt{3}}{2}v_2 = v_1 \\iff v_2 = \\sqrt{3}v_1 \\implies \\text{chọn } \\vec{u} = (1, \\sqrt{3}).$$' +
        '<p>Trục đối xứng $\\Delta$ đi qua $I\\left(2, \\frac{2\\sqrt{3}}{3}\\right)$ nhận $(\\sqrt{3}, -1)$ làm VTPT có phương trình:</p>' +
        '$$\\Delta:\\ 3x_1 - \\sqrt{3}x_2 - 4 = 0.$$' +
        '<p>Vậy $f = H_{I, 2} \\circ S_\\Delta = S_\\Delta \\circ H_{I, 2}$ (tích giao hoán của phép vị tự tâm $I$ tỉ số $2$ và phép đối xứng qua đường thẳng $\\Delta$).</p>'
    }
  ],
  relatedLab: { id: 'euclid', label: 'Lab 4: Phép dời hình & Phương tích' },
  relatedGame: { id: 'invariants', label: 'Thợ Săn Bất Biến (60s)' }
};

window.AfinApp.LESSON_REVIEWS['2.9'] = {
  id: '2.9',
  chapter: 2,
  code: '§2.9',
  title: 'Siêu mặt bậc hai trong $\\mathbf{E}^n$: Chéo hóa trực giao & Phương chính',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề thi thử #2 (Bài 5)',
  oneLineSummary: 'Bằng chéo hóa trực giao ma trận $A$ và tịnh tiến trực chuẩn, mọi siêu mặt bậc hai trong $\\mathbf{E}^n$ đưa về 1 trong 3 dạng chính tắc Ơclit; các trục mới chính là các phương chính ($A[c] = \\lambda[c]$).',
  focusPoints: [
    'Ba dạng chính tắc Ơclit: (I) $\\sum_{i=1}^r \\lambda_i X_i^2 = 1$; (II) $\\sum_{i=1}^r \\lambda_i X_i^2 = 0$; (III) $\\sum_{i=1}^r b_i X_i^2 + 2m X_{r+1} = 0$ ($b_i, \\lambda_i, m \\neq 0$).',
    'Hai siêu mặt bậc hai bằng nhau (tương đương Ơclit) $\\iff$ chúng có cùng phương trình chính tắc Ơclit.',
    'Quy trình chuẩn tắc hóa Ơclit: tìm giá trị riêng của ma trận đối xứng $A$, tìm cơ sở trực chuẩn các vectơ riêng để lập ma trận trực giao $B$ ($B^*AB = \\operatorname{diag}(\\lambda_i)$), thay $[x] = B[x\']$, rồi hoàn thành bình phương (tịnh tiến trực chuẩn; nếu cần thì xoay nốt phần bậc nhất như Dạng III).',
    'Phương chính $\\vec{c} \\neq \\vec{0}$ thỏa $A[c] = \\lambda[c]$ (vectơ riêng của $A$). Khi $\\lambda \\neq 0$, siêu phẳng kính $[c]^*(A[x]+[a]) = 0$ vuông góc với $\\vec{c}$ gọi là siêu phẳng kính chính (siêu phẳng đối xứng vuông góc).'
  ],
  coreFormulas: [
    {
      name: 'Chéo hóa trực giao phần bậc hai',
      latex: '$B^* B = I_n, \\qquad B^* A B = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_n), \\qquad [x] = B[x\']$',
      note: 'Các cột của $B$ là cơ sở trực chuẩn gồm các vectơ riêng của $A$; nên chọn $\\det B = +1$ để giữ hướng mục tiêu.'
    },
    {
      name: 'Phương chính & Siêu phẳng kính chính',
      latex: '$A[c] = \\lambda [c] \\ (\\vec{c} \\neq \\vec{0}), \\qquad [c]^*(A[x] + [a]) = 0 \\iff \\lambda [c]^*[x] + [c]^*[a] = 0$',
      note: 'Siêu phẳng kính chính chỉ tồn tại (và vuông góc với $\\vec{c}$) khi $\\lambda \\neq 0$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Đưa đường/mặt bậc hai về dạng chính tắc Ơclit và chỉ rõ mục tiêu trực chuẩn mới',
      recognition: 'Khi đề cho phương trình đường bậc hai trong $\\mathbf{E}^2$ hoặc mặt bậc hai trong $\\mathbf{E}^3$, yêu cầu tìm mục tiêu trực chuẩn mới, viết phương trình chính tắc và gọi tên.',
      methodSteps: [
        'Bước 1: Viết ma trận đối xứng $A$, cột $[a]$ và hằng số $a_0$. Giải $\\det(A - \\lambda I) = 0$ tìm các giá trị riêng $\\lambda_i$.',
        'Bước 2: Tìm vectơ riêng cho mỗi $\\lambda_i$; nếu có giá trị riêng bội thì trực giao hóa (hoặc chọn ngay trực giao) trước khi chuẩn hóa độ dài bằng $1$ để lập ma trận $B$ (kiểm tra $\\det B = +1$).',
        'Bước 3: Đổi tọa độ $[x] = B[x\']$, viết phương trình mới $\\sum \\lambda_i {x\'_i}^2 + 2[a]^*B[x\'] + a_0 = 0$.',
        'Bước 4: Hoàn thành bình phương các biến có $\\lambda_i \\neq 0$ (và nếu còn số hạng bậc nhất của biến có $\\lambda_j = 0$, xoay trực giao không gian con đó để gom thành $2m X_{r+1}$), nêu rõ tọa độ gốc mới $I$ và các vectơ đơn vị mới.'
      ],
      examRef: 'Đề thi thử #2 (Bài 5) & Ví dụ SGK tr.123-126'
    },
    {
      title: 'Dạng 2: Tìm phương chính và siêu phẳng kính chính (trục đối xứng)',
      recognition: 'Khi đề hỏi tìm các phương chính, trục đối xứng (trong $\\mathbf{E}^2$) hoặc mặt phẳng đối xứng vuông góc (trong $\\mathbf{E}^3$).',
      methodSteps: [
        'Bước 1: Giải $A[c] = \\lambda[c]$ để tìm các vectơ riêng $\\vec{c}$ ứng với $\\lambda \\neq 0$.',
        'Bước 2: Viết phương trình siêu phẳng kính chính $[c]^*(A[x] + [a]) = 0$ cho từng phương chính tìm được.'
      ],
      examRef: 'Bài tập 2.63 – 2.66 SGK'
    }
  ],
  commonTraps: [
    'Với giá trị riêng bội (ví dụ $\\lambda = 0$ bội $2$), chọn 2 vectơ riêng độc lập tuyến tính nhưng KHÔNG trực giao với nhau — dẫn đến $B$ không phải ma trận trực giao!',
    'Không kiểm tra lại tích $B^* A B$ sau khi tính toán, dễ sai dấu khi thế $2[a]^* B [x\']$.',
    'Nhầm dạng chuẩn tắc afin ($X_1^2 + X_2^2 + X_3^2 = 1$) với dạng chính tắc Ơclit ($2X_1^2 + 3X_2^2 + 6X_3^2 = 6$ hay $\\frac{X_1^2}{3} + \\frac{X_2^2}{2} + X_3^2 = 1$): trong $\\mathbf{E}^n$ KHÔNG được co giãn trục tọa độ!'
  ],
  selfChecklist: [
    'Thực hiện thành thạo chéo hóa trực giao ma trận đối xứng $2\\times 2$ và $3\\times 3$ (kể cả khi có trị riêng bội).',
    'Biết tìm gốc mới $I$ của mục tiêu chính tắc trong hệ tọa độ ban đầu ($I$ là tâm nếu $\\det A \\neq 0$).',
    'Nhớ cách xử lí trường hợp Dạng (III) khi có nhiều hơn $1$ biến ứng với $\\lambda = 0$ còn bậc nhất.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.9-1',
      title: 'Chính tắc hóa Ơclit, tìm phương chính và trục đối xứng của đường bậc hai trong $\\mathbf{E}^2$',
      difficulty: 'Thi cử',
      statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2\\}$, cho đường bậc hai $(C): 5x_1^2 + 4x_1x_2 + 2x_2^2 - 12x_1 - 12x_2 + 6 = 0$. Hãy tìm mục tiêu trực chuẩn mới để $(C)$ có phương trình chính tắc, gọi tên $(C)$ và viết phương trình các trục đối xứng (đường kính chính) của $(C)$.',
      hints: [
        'Lập $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 2 \\end{pmatrix}$, tính các giá trị riêng $\\lambda_1 = 1, \\lambda_2 = 6$.',
        'Tìm hai vectơ riêng trực chuẩn $\\vec{u}_1, \\vec{u}_2$, lập $B$ với $\\det B = +1$, rồi giải tâm $I$ từ $A[x] + [a] = 0$.'
      ],
      solution: '<p>Ta có $A = \\begin{pmatrix} 5 & 2 \\\\ 2 & 2 \\end{pmatrix}$, $[a] = \\begin{pmatrix} -6 \\\\ -6 \\end{pmatrix}$, $a_0 = 6$.</p>' +
        '<p><strong>Bước 1: Chéo hóa trực giao $A$.</strong> Đa thức đặc trưng:</p>' +
        '$$\\det(A - \\lambda I_2) = (5-\\lambda)(2-\\lambda) - 4 = \\lambda^2 - 7\\lambda + 6 = (\\lambda - 1)(\\lambda - 6) = 0 \\implies \\lambda_1 = 1,\\ \\lambda_2 = 6.$$' +
        '<p>- Với $\\lambda_1 = 1$: $(A - I)[v] = 0 \\iff 4v_1 + 2v_2 = 0$, chọn $\\vec{u}_1 = \\left(\\frac{1}{\\sqrt{5}}, -\\frac{2}{\\sqrt{5}}\\right)$.</p>' +
        '<p>- Với $\\lambda_2 = 6$: $(A - 6I)[v] = 0 \\iff -v_1 + 2v_2 = 0$, chọn $\\vec{u}_2 = \\left(\\frac{2}{\\sqrt{5}}, \\frac{1}{\\sqrt{5}}\\right)$.</p>' +
        '<p>Ma trận trực giao $B = \\begin{pmatrix} 1/\\sqrt{5} & 2/\\sqrt{5} \\\\ -2/\\sqrt{5} & 1/\\sqrt{5} \\end{pmatrix}$ có $\\det B = 1$.</p>' +
        '<p><strong>Bước 2: Phép đổi mục tiêu trực chuẩn.</strong> Thay $[x] = B[x\']$, ta được $B^*AB = \\operatorname{diag}(1, 6)$ và $2[a]^*B[x\'] = 2(-6, -6)B[x\'] = \\frac{12}{\\sqrt{5}}x\'_1 - \\frac{36}{\\sqrt{5}}x\'_2$. Phương trình trở thành:</p>' +
        '$$(x\'_1)^2 + \\frac{12}{\\sqrt{5}}x\'_1 + 6(x\'_2)^2 - \\frac{36}{\\sqrt{5}}x\'_2 + 6 = 0 \\iff \\left(x\'_1 + \\frac{6}{\\sqrt{5}}\\right)^2 + 6\\left(x\'_2 - \\frac{3}{\\sqrt{5}}\\right)^2 = 12.$$' +
        '<p>Thực hiện phép tịnh tiến mục tiêu trực chuẩn $\\begin{cases} X_1 = x\'_1 + \\frac{6}{\\sqrt{5}} \\\\ X_2 = x\'_2 - \\frac{3}{\\sqrt{5}} \\end{cases}$ về tâm $I$ (có tọa độ cũ $[x_I] = B\\begin{pmatrix} -6/\\sqrt{5} \\\\ 3/\\sqrt{5} \\end{pmatrix} = \\begin{pmatrix} 0 \\\\ 3 \\end{pmatrix}$), thu được phương trình chính tắc trong mục tiêu $\\{I; \\vec{u}_1, \\vec{u}_2\\}$:</p>' +
        '$$\\frac{X_1^2}{12} + \\frac{X_2^2}{2} = 1.$$' +
        '<p>Vậy $(C)$ là <strong>đường elip</strong> (bán trục $a = 2\\sqrt{3}, b = \\sqrt{2}$).</p>' +
        '<p><strong>Bước 3: Các trục đối xứng (đường kính chính).</strong> Hai phương chính là $\\vec{u}_1, \\vec{u}_2$ (ứng với $\\lambda_1, \\lambda_2 \\neq 0$), cho hai trục đối xứng $[c]^*(A[x]+[a]) = 0$ (hay $\\vec{u}_i \\cdot \\overrightarrow{IX} = 0$):</p>' +
        '$$d_1:\\ 1(x_1 - 0) - 2(x_2 - 3) = 0 \\iff x_1 - 2x_2 + 6 = 0; \\qquad d_2:\\ 2(x_1 - 0) + 1(x_2 - 3) = 0 \\iff 2x_1 + x_2 - 3 = 0.$$'
    }
  ],
  relatedLab: { id: 'quadrics', label: 'Lab 3: Đường bậc hai & Mặt kẻ 3D' },
  relatedGame: { id: 'speedrun', label: 'Bác Sĩ Tọa Độ 60s' }
};

window.AfinApp.LESSON_REVIEWS['2.10'] = {
  id: '2.10',
  chapter: 2,
  code: '§2.10',
  title: 'Siêu cầu, Phương tích & Siêu phẳng đẳng phương',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề thi thử #1 (Bài 5)',
  oneLineSummary: 'Siêu cầu tổng quát chuẩn hóa có tâm $I(-a_i)$ và bán kính bình phương $R^2 = \\sum a_i^2 - a_0$; phương tích $\\mathscr{P}(M_0)/(S) = f(x^0) = d^2(M_0, I) - r^2$ và siêu phẳng đẳng phương $f_1(x) - f_2(x) = 0$ luôn vuông góc đường nối tâm.',
  focusPoints: [
    'Siêu cầu tổng quát $\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0$ là siêu cầu thực nếu $R^2 = \\sum a_i^2 - a_0 > 0$, siêu cầu điểm nếu $R^2 = 0$, siêu cầu ảo nếu $R^2 < 0$.',
    'Miền trong của siêu cầu $S(I, r)$ là tập lồi; siêu tiếp diện tại $M_0 \\in S(I, r)$ có vectơ pháp tuyến là $\\overrightarrow{IM_0} = (x_1^0+a_1, \\dots, x_n^0+a_n)$.',
    'Phương tích của $M_0(x^0)$ đối với $(S)$: $\\mathscr{P}(M_0)/(S) = f(x^0) = d^2(M_0, I) - r^2 = \\overrightarrow{M_0M_1}\\cdot\\overrightarrow{M_0M_2}$ (với cát tuyến bất kì qua $M_0$ cắt $(S)$ tại $M_1, M_2$).',
    'Hai siêu cầu không đồng tâm $(S_1), (S_2)$ có siêu phẳng đẳng phương $2([a]-[b])^*[x] + a_0 - b_0 = 0$, luôn vuông góc với đường thẳng nối tâm $I_1I_2$.'
  ],
  coreFormulas: [
    {
      name: 'Phương trình siêu cầu chuẩn hóa & bán kính',
      latex: '$f(x) = \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0, \\quad I(-a_1,\\dots,-a_n), \\quad R^2 = \\sum_{i=1}^n a_i^2 - a_0$',
      note: 'Điều kiện bắt buộc: hệ số của $x_i^2$ đều phải bằng $1$.'
    },
    {
      name: 'Phương tích & Định lí cát tuyến',
      latex: '$\\mathscr{P}(M_0)/(S) = f(x_1^0, \\dots, x_n^0) = d^2(M_0, I) - r^2 = \\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2}$',
      note: 'Dương nếu $M_0$ ở ngoài, $=0$ nếu $M_0 \\in (S)$, âm nếu $M_0$ ở trong.'
    },
    {
      name: 'Siêu phẳng đẳng phương của hai siêu cầu không đồng tâm',
      latex: '$2([a] - [b])^*[x] + a_0 - b_0 = 0 \\quad (\\vec{n} = \\overrightarrow{I_2I_1} \\perp I_1I_2)$',
      note: 'Thu được bằng cách trừ hai phương trình siêu cầu đã chuẩn hóa hệ số $x_i^2$ bằng $1$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Chứng minh tính chất siêu phẳng đẳng phương & định lí cát tuyến',
      recognition: 'Câu hỏi lý thuyết kinh điển: chứng minh quỹ tích các điểm có cùng phương tích đối với $(S_1), (S_2)$ là một siêu phẳng vuông góc với đường nối tâm.',
      methodSteps: [
        'Bước 1: Viết phương trình chuẩn hóa $f_1(x) = 0$ và $f_2(x) = 0$, chỉ rõ tâm $I_1(-a_i)$ và $I_2(-b_i)$.',
        'Bước 2: Đặt $\\mathscr{P}(M)/(S_1) = \\mathscr{P}(M)/(S_2) \\iff f_1(x) - f_2(x) = 0 \\iff 2\\sum(a_i-b_i)x_i + a_0 - b_0 = 0$.',
        'Bước 3: Lập luận $I_1 \\neq I_2 \\implies [a]-[b] \\neq [0]$ nên là siêu phẳng, và VTPT $\\vec{n} = \\overrightarrow{I_2I_1}$ nên vuông góc với $I_1I_2$.'
      ],
      examRef: 'Đề thi thử #1 (Bài 5a)'
    },
    {
      title: 'Dạng 2: Tâm, bán kính, phương tích, mặt phẳng đẳng phương & giao tuyến hai mặt cầu',
      recognition: 'Khi đề cho $(S_1), (S_2)$ trong $\\mathbf{E}^3$ (hoặc $\\mathbf{E}^n$), yêu cầu tìm tâm, bán kính, phương tích, PT siêu phẳng đẳng phương và khoảng cách/giao tuyến.',
      methodSteps: [
        'Bước 1: Chuẩn hóa cả hai phương trình để hệ số của $\\sum x_i^2$ bằng $1$.',
        'Bước 2: Xác định tâm $I_1, I_2$, bán kính $R_1, R_2$ và tính $\\mathscr{P}(M_0)/(S_1)$ bằng cách thế $M_0$ vào vế trái đã chuẩn hóa.',
        'Bước 3: Trừ hai phương trình đã chuẩn hóa để lập $(P)$, sau đó tính $d(I_1, P)$ hoặc bán kính đường tròn giao tuyến $r = \\sqrt{R_1^2 - d^2(I_1, P)}$.'
      ],
      examRef: 'Đề thi thử #1 (Bài 5b) & Bài 2.64 – 2.70 SGK'
    }
  ],
  commonTraps: [
    'Lấy hiệu $(S_1) - (S_2) = 0$ hoặc thế $M_0$ tính phương tích khi hệ số của $\\sum x_i^2$ chưa đưa về $1$ (ví dụ $2x_1^2 + 2x_2^2 + 2x_3^2 + \\dots = 0$) — sai hoàn toàn kết quả!',
    'Quên điều kiện $I_1 \\neq I_2$ khi chứng minh $f_1(x) - f_2(x) = 0$ là một siêu phẳng (nếu đồng tâm thì tập hợp có thể rỗng hoặc toàn $\\mathbf{E}^n$).',
    'Nhầm dấu tâm $I(a_1, \\dots, a_n)$ thay vì $I(-a_1, \\dots, -a_n)$ từ dạng $\\sum x_i^2 + 2\\sum a_i x_i + a_0 = 0$.'
  ],
  selfChecklist: [
    'Luôn kiểm tra và chia hết cho hệ số của $x_i^2$ trước mọi phép tính siêu cầu.',
    'Chứng minh trơn tru cả định lí cát tuyến (dùng Viète) và định lí siêu phẳng đẳng phương.',
    'Biết tìm tâm và bán kính đường tròn giao tuyến của hai mặt cầu bằng hình chiếu lên mặt phẳng đẳng phương.'
  ],
  guidedExercises: [
    {
      id: 'ex-2.10-1',
      title: 'Chuẩn hóa siêu cầu, phương tích, mặt phẳng đẳng phương & đường tròn giao tuyến',
      difficulty: 'Thi cử',
      statement: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho hai mặt cầu:<br>$$(S_1): 2x_1^2 + 2x_2^2 + 2x_3^2 - 4x_1 + 8x_2 - 4x_3 - 20 = 0, \\qquad (S_2): x_1^2 + x_2^2 + x_3^2 + 2x_1 - 4x_2 - 2x_3 - 10 = 0.$$ a) Tìm tâm, bán kính của $(S_1), (S_2)$ và xét vị trí tương đối của chúng.<br>b) Tính phương tích của $M_0(3, 0, 2)$ đối với $(S_1)$ và lập phương trình mặt phẳng đẳng phương $(P)$ của $(S_1), (S_2)$.<br>c) Tìm tâm và bán kính đường tròn giao tuyến của $(S_1)$ và $(S_2)$.',
      hints: [
        'Bắt buộc chia phương trình $(S_1)$ cho $2$ trước khi xác định tâm, bán kính, phương tích và mặt phẳng đẳng phương!',
        'Đường tròn giao tuyến nằm trong mặt phẳng đẳng phương $(P)$, có tâm là hình chiếu vuông góc của $I_1$ lên $(P)$.'
      ],
      solution: '<p><strong>a)</strong> Chia hai vế phương trình $(S_1)$ cho $2$ để chuẩn hóa hệ số bậc hai bằng $1$:</p>' +
        '$$(S_1):\\ x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 - 2x_3 - 10 = 0.$$' +
        '<p>Tâm và bán kính của $(S_1)$: $I_1(1, -2, 1)$, $R_1 = \\sqrt{1^2 + (-2)^2 + 1^2 - (-10)} = \\sqrt{16} = 4$.</p>' +
        '<p>Tâm và bán kính của $(S_2)$: $I_2(-1, 2, 1)$, $R_2 = \\sqrt{(-1)^2 + 2^2 + 1^2 - (-10)} = \\sqrt{16} = 4$.</p>' +
        '<p>Khoảng cách hai tâm $I_1I_2 = \\sqrt{(-2)^2 + 4^2 + 0^2} = \\sqrt{20} = 2\\sqrt{5}$. Vì $|R_1 - R_2| = 0 < 2\\sqrt{5} < 8 = R_1 + R_2$ nên hai mặt cầu cắt nhau theo một đường tròn.</p>' +
        '<p><strong>b)</strong> Phương tích của $M_0(3, 0, 2)$ đối với $(S_1)$ (tính trên phương trình đã chuẩn hóa):</p>' +
        '$$\\mathscr{P}(M_0)/(S_1) = 3^2 + 0^2 + 2^2 - 2(3) + 4(0) - 2(2) - 10 = 9 + 4 - 6 - 4 - 10 = -7 < 0$$ ($M_0$ nằm trong $(S_1)$).' +
        '<p>Mặt phẳng đẳng phương $(P)$ của $(S_1)$ và $(S_2)$ thu được bằng cách trừ hai phương trình đã chuẩn hóa:</p>' +
        '$$(-2x_1 + 4x_2 - 2x_3 - 10) - (2x_1 - 4x_2 - 2x_3 - 10) = 0 \\iff -4x_1 + 8x_2 = 0 \\iff x_1 - 2x_2 = 0.$$' +
        '<p><strong>c)</strong> Đường tròn giao tuyến $(C) = (S_1) \\cap (S_2)$ nằm trong $(P)$. Khoảng cách từ $I_1(1, -2, 1)$ đến $(P)$ là:</p>' +
        '$$d(I_1, P) = \\frac{|1 - 2(-2)|}{\\sqrt{1^2 + (-2)^2}} = \\frac{5}{\\sqrt{5}} = \\sqrt{5}.$$' +
        '<p>Bán kính đường tròn giao tuyến là $r = \\sqrt{R_1^2 - d^2(I_1, P)} = \\sqrt{16 - 5} = \\sqrt{11}$. Vì $R_1 = R_2$ nên hình chiếu vuông góc của $I_1$ lên $(P)$ chính là trung điểm $H(0, 0, 1)$ của đoạn $I_1I_2$ (thử lại: $0 - 2(0) = 0 \\in (P)$ và $I_1H = \\sqrt{5}$). Vậy đường tròn giao tuyến có tâm $H(0, 0, 1)$ và bán kính $r = \\sqrt{11}$.</p>'
    }
  ],
  relatedLab: { id: 'euclid', label: 'Lab 4: Phép dời hình & Phương tích' },
  relatedGame: { id: 'flashcards', label: 'Thẻ Ghi Nhớ 3D (SRS)' }
};
