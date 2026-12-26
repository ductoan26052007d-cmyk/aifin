window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};
(function () {
  var extra = {
    /* =========================================================
       §2.1 — Tích vô hướng, Tích có hướng & Tích hỗn hợp
       ========================================================= */
    '2.1': [
      {
        id: 'more-2.1-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Tính chất kết hợp của phép nhân có hướng trong $\\mathbf{V}_E^3$',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Trong không gian vectơ Ơclit $\\mathbf{V}_E^3$, phép nhân có hướng có tính kết hợp, tức là với mọi $\\vec{a}, \\vec{b}, \\vec{c} \\in \\mathbf{V}_E^3$, ta luôn có $(\\vec{a} \\wedge \\vec{b}) \\wedge \\vec{c} = \\vec{a} \\wedge (\\vec{b} \\wedge \\vec{c})$.',
        isTrue: false,
        hints: [
          'Thử kiểm tra với các vectơ cơ sở trực chuẩn $\\vec{e}_1, \\vec{e}_2$ sao cho $\\vec{a} = \\vec{b} = \\vec{e}_1$ và $\\vec{c} = \\vec{e}_2$.',
          'Nhắc lại công thức tích kép có hướng: $(\\vec{a}\\wedge\\vec{b})\\wedge\\vec{c} = (\\vec{a}\\cdot\\vec{c})\\vec{b} - (\\vec{b}\\cdot\\vec{c})\\vec{a}$.'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Phép nhân có hướng trong $\\mathbf{V}_E^3$ <em>không</em> có tính kết hợp.</p>' +
          '<p><strong>Phản ví dụ:</strong> Lấy $(\\vec{e}_1, \\vec{e}_2, \\vec{e}_3)$ là cơ sở trực chuẩn thuận. Chọn $\\vec{a} = \\vec{e}_1$, $\\vec{b} = \\vec{e}_1$, $\\vec{c} = \\vec{e}_2$. Khi đó:</p>' +
          '<ul><li>$(\\vec{e}_1 \\wedge \\vec{e}_1) \\wedge \\vec{e}_2 = \\vec{0} \\wedge \\vec{e}_2 = \\vec{0}$.</li>' +
          '<li>$\\vec{e}_1 \\wedge (\\vec{e}_1 \\wedge \\vec{e}_2) = \\vec{e}_1 \\wedge \\vec{e}_3 = -\\vec{e}_2 \\neq \\vec{0}$.</li></ul>'
      },
      {
        id: 'more-2.1-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Côsin góc giữa hai thanh xà vòm đá trong $\\mathbf{V}_E^3$',
        source: 'Điền khuyết nhanh',
        statement: 'Trong $\\mathbf{V}_E^3$ với cơ sở trực chuẩn, hai thanh xà của một vòm đá Cổ Thành được biểu diễn bởi $\\vec{u} = (2, -1, 2)$ và $\\vec{v} = (0, 3, 4)$. Giá trị $\\cos(\\widehat{\\vec{u}, \\vec{v}})$ bằng [ ___ ].',
        quickCheck: {
          placeholder: 'VD: 1/3',
          accept: ['1/3'],
          displayAnswer: '$\\frac{1}{3}$'
        },
        hints: [
          'Sử dụng định nghĩa $\\cos(\\widehat{\\vec{u}, \\vec{v}}) = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}|\\,|\\vec{v}|}$.',
          'Tính riêng $\\vec{u}\\cdot\\vec{v}$, $|\\vec{u}|$ và $|\\vec{v}|$ trong cơ sở trực chuẩn.'
        ],
        solution: '<p>Trong cơ sở trực chuẩn của $\\mathbf{V}_E^3$, ta có:</p>' +
          '<p>$\\vec{u} \\cdot \\vec{v} = 2\\cdot 0 + (-1)\\cdot 3 + 2\\cdot 4 = 5$.</p>' +
          '<p>$|\\vec{u}| = \\sqrt{2^2 + (-1)^2 + 2^2} = \\sqrt{9} = 3$, &nbsp; $|\\vec{v}| = \\sqrt{0^2 + 3^2 + 4^2} = \\sqrt{25} = 5$.</p>' +
          '<p>Do đó $\\cos(\\widehat{\\vec{u}, \\vec{v}}) = \\frac{5}{3 \\cdot 5} = \\frac{1}{3}$.</p>'
      },
      {
        id: 'more-2.1-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Điều kiện đồng phẳng của ba thanh dầm cổng thành',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{V}_E^3$ với cơ sở trực chuẩn thuận, cho ba vectơ chỉ phương của ba thanh dầm cổng thành là $\\vec{a} = (1, 1, 0)$, $\\vec{b} = (0, 1, 2)$ và $\\vec{c} = (2, 1, m)$. Giá trị nào của $m$ làm cho ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ đồng phẳng?',
        options: ['$m = 2$', '$m = -2$', '$m = 4$', '$m = -4$'],
        answerIndex: 1,
        hints: [
          'Ba vectơ đồng phẳng (phụ thuộc tuyến tính) khi và chỉ khi tích hỗn hợp $(\\vec{a}, \\vec{b}, \\vec{c}) = 0$.',
          'Tính định thức cấp $3$ lập bởi tọa độ của $\\vec{a}, \\vec{b}, \\vec{c}$.'
        ],
        solution: '<p>Ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ đồng phẳng khi và chỉ khi $(\\vec{a}, \\vec{b}, \\vec{c}) = 0$:</p>' +
          '$$\\begin{vmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 2 \\\\ 2 & 1 & m \\end{vmatrix} = 1\\cdot(m - 2) - 1\\cdot(0 - 4) + 0 = m + 2 = 0 \\iff m = -2.$$' +
          '<p>Kiểm tra lại: với $m = -2$, ta có $\\vec{c} = 2\\vec{a} - \\vec{b}$. Vậy chọn <strong>$m = -2$</strong>.</p>'
      },
      {
        id: 'more-2.1-4',
        format: 'calc',
        level: 'advanced',
        title: 'Thể tích mái chóp tứ diện trên tháp canh Cổ Thành',
        source: 'Thực chiến Cổ Thành',
        statement: 'Trên đỉnh tháp canh Cổ Thành trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), phần mái chóp có dạng tứ diện $SABC$ với tọa độ các đỉnh là $A(1, 0, 1)$, $B(3, 2, 1)$, $C(1, 4, 3)$ và $S(2, 1, 4)$. Hãy tính thể tích $V_{SABC}$ của khối chóp này.',
        quickCheck: {
          placeholder: 'VD: 4',
          accept: ['4'],
          displayAnswer: '$4$'
        },
        hints: [
          'Tính ba vectơ cạnh xuất phát từ $A$: $\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AS}$.',
          'Thể tích tứ diện bằng $V_{SABC} = \\frac{1}{6}\\left|(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AS})\\right|$.'
        ],
        solution: '<p>Ta tính các vectơ cạnh xuất phát từ đỉnh $A$:</p>' +
          '<p>$\\overrightarrow{AB} = (2, 2, 0)$, &nbsp; $\\overrightarrow{AC} = (0, 4, 2)$, &nbsp; $\\overrightarrow{AS} = (1, 1, 3)$.</p>' +
          '<p>Tích có hướng $\\overrightarrow{AB} \\wedge \\overrightarrow{AC} = (2\\cdot 2 - 0\\cdot 4,\\ 0\\cdot 0 - 2\\cdot 2,\\ 2\\cdot 4 - 2\\cdot 0) = (4, -4, 8)$.</p>' +
          '<p>Suy ra tích hỗn hợp:</p>' +
          '$$(\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AS}) = (\\overrightarrow{AB} \\wedge \\overrightarrow{AC}) \\cdot \\overrightarrow{AS} = 4\\cdot 1 + (-4)\\cdot 1 + 8\\cdot 3 = 24.$$' +
          '<p>Vậy thể tích mái chóp là $V_{SABC} = \\frac{1}{6}|24| = 4$.</p>'
      }
    ],

    /* =========================================================
       §2.2 — Không gian Ơclit E^n
       ========================================================= */
    '2.2': [
      {
        id: 'more-2.2-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Tính duy nhất của cấu trúc Ơclit trên không gian afin $\\mathbf{A}^n$',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Trên một không gian afin $\\mathbf{A}^n$ ($n \\ge 1$) cho trước, chỉ tồn tại duy nhất một tích vô hướng trên $\\overrightarrow{\\mathbf{A}^n}$ để biến $\\mathbf{A}^n$ thành không gian Ơclit $\\mathbf{E}^n$.',
        isTrue: false,
        hints: [
          'Để xác định một tích vô hướng trên $\\overrightarrow{\\mathbf{A}^n}$, ta có thể chọn một cơ sở tùy ý làm cơ sở trực chuẩn.',
          'Nếu thay đổi cơ sở được chọn làm cơ sở trực chuẩn (ví dụ kéo giãn các vectơ cơ sở), tích vô hướng có thay đổi không?'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Trên một không gian afin $\\mathbf{A}^n$ hữu hạn chiều, có <strong>vô số</strong> cách trang bị tích vô hướng để biến $\\mathbf{A}^n$ thành không gian Ơclit $\\mathbf{E}^n$.</p>' +
          '<p>Chẳng hạn với mỗi cơ sở tùy ý $(\\vec{e}_1, \\dots, \\vec{e}_n)$ của $\\overrightarrow{\\mathbf{A}^n}$, công thức $\\vec{x}\\cdot\\vec{y} = \\sum_{i=1}^n x_i y_i$ đều định nghĩa một tích vô hướng hợp lệ; và chỉ cần thay tỉ lệ độ dài của $\\vec{e}_1$ ta đã thu được một tích vô hướng khác.</p>'
      },
      {
        id: 'more-2.2-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Đẳng thức hình bình hành trên khung cửa thành cổ',
        source: 'Điền khuyết nhanh',
        statement: 'Khung cửa thành cổ là một hình bình hành $ABCD$ trong không gian Ơclit $\\mathbf{E}^n$ có hai cạnh $AB = 5$, $AD = 7$ và đường chéo $AC = 10$. Theo đẳng thức hình bình hành, độ dài đường chéo $BD$ có dạng $\\sqrt{k}$ với $k =$ [ ___ ].',
        quickCheck: {
          placeholder: 'Nhập số nguyên k, VD: 48',
          accept: ['48'],
          displayAnswer: '$48$ ($BD = \\sqrt{48} = 4\\sqrt{3}$)'
        },
        hints: [
          'Nhớ lại đẳng thức hình bình hành cho $\\vec{u} = \\overrightarrow{AB}$ và $\\vec{v} = \\overrightarrow{AD}$: $|\\vec{u}+\\vec{v}|^2 + |\\vec{u}-\\vec{v}|^2 = 2(|\\vec{u}|^2 + |\\vec{v}|^2)$.',
          'Thay $AC = |\\vec{u}+\\vec{v}| = 10$ và $BD = |\\vec{u}-\\vec{v}|$.'
        ],
        solution: '<p>Đặt $\\vec{u} = \\overrightarrow{AB}$ và $\\vec{v} = \\overrightarrow{AD}$. Khi đó $\\overrightarrow{AC} = \\vec{u} + \\vec{v}$ và $\\overrightarrow{DB} = \\vec{u} - \\vec{v}$.</p>' +
          '<p>Áp dụng đẳng thức hình bình hành:</p>' +
          '$$AC^2 + BD^2 = 2(AB^2 + AD^2) \\implies 10^2 + BD^2 = 2(5^2 + 7^2) = 2(25 + 49) = 148.$$' +
          '<p>Suy ra $BD^2 = 148 - 100 = 48$, tức là $BD = \\sqrt{48}$ và $k = 48$.</p>'
      },
      {
        id: 'more-2.2-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Điều kiện hai đường chéo tứ giác vuông góc trong $\\mathbf{E}^n$',
        source: 'Vận dụng nhanh',
        statement: 'Trong không gian Ơclit $\\mathbf{E}^n$, xét tứ giác $ABCD$ (không nhất thiết phẳng) có hai đường chéo $AC$ và $BD$ vuông góc với nhau ($\\overrightarrow{AC} \\cdot \\overrightarrow{BD} = 0$). Đẳng thức nào sau đây luôn đúng?',
        options: [
          '$AB^2 + BC^2 = CD^2 + DA^2$',
          '$AB^2 + CD^2 = BC^2 + DA^2$',
          '$AB^2 + AC^2 = BD^2 + CD^2$',
          '$AB \\cdot CD = BC \\cdot DA$'
        ],
        answerIndex: 1,
        hints: [
          'Biểu diễn $AB^2 - BC^2 + CD^2 - DA^2$ theo các vectơ $\\overrightarrow{AB}, \\overrightarrow{BC}, \\overrightarrow{CD}, \\overrightarrow{DA}$.',
          'Nhóm $(\\overrightarrow{AB} - \\overrightarrow{BC})\\cdot(\\overrightarrow{AB} + \\overrightarrow{BC}) = (\\overrightarrow{AB} - \\overrightarrow{BC})\\cdot\\overrightarrow{AC}$ và dùng $\\overrightarrow{CD} + \\overrightarrow{DA} = -\\overrightarrow{AC}$.'
        ],
        solution: '<p>Ta viết $\\vec{a} = \\overrightarrow{AB},\\ \\vec{b} = \\overrightarrow{BC},\\ \\vec{c} = \\overrightarrow{CD},\\ \\vec{d} = \\overrightarrow{DA}$, với $\\vec{a} + \\vec{b} + \\vec{c} + \\vec{d} = \\vec{0}$ và $\\overrightarrow{AC} = \\vec{a} + \\vec{b} = -(\\vec{c} + \\vec{d})$.</p>' +
          '<p>Khi đó:</p>' +
          '$$(AB^2 - BC^2) + (CD^2 - DA^2) = (\\vec{a} - \\vec{b})\\cdot(\\vec{a} + \\vec{b}) + (\\vec{c} - \\vec{d})\\cdot(\\vec{c} + \\vec{d})$$' +
          '$$= (\\vec{a} - \\vec{b} - \\vec{c} + \\vec{d})\\cdot\\overrightarrow{AC} = \\big((\\vec{a} + \\vec{d}) - (\\vec{b} + \\vec{c})\\big)\\cdot\\overrightarrow{AC} = -2\\,\\overrightarrow{BD}\\cdot\\overrightarrow{AC}.$$' +
          '<p>Vì $\\overrightarrow{AC}\\cdot\\overrightarrow{BD} = 0$, ta thu được $AB^2 + CD^2 = BC^2 + DA^2$. Chọn đáp án B.</p>'
      },
      {
        id: 'more-2.2-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tổng bình phương khoảng cách từ điểm canh tới ba trụ đá',
        source: 'Thực chiến Cổ Thành',
        statement: 'Trên quảng trường Cổ Thành nằm trong $\\mathbf{E}^n$, ba trụ đá $A, B, C$ tạo thành một tam giác cân tại $A$ với $AB = AC = 13$ và $BC = 10$. Gọi $G$ là trọng tâm tam giác $ABC$. Một người lính gác đứng tại vị trí $M \\in \\mathbf{E}^n$ cách trọng tâm $G$ một khoảng $MG = 2$. Hãy tính tổng bình phương khoảng cách $S = MA^2 + MB^2 + MC^2$.',
        quickCheck: {
          placeholder: 'VD: 158',
          accept: ['158'],
          displayAnswer: '$158$'
        },
        hints: [
          'Chèn điểm $G$ vào $\\overrightarrow{MA}, \\overrightarrow{MB}, \\overrightarrow{MC}$ và sử dụng $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$.',
          'Chứng minh được $GA^2 + GB^2 + GC^2 = \\frac{1}{3}(AB^2 + BC^2 + CA^2)$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{MA}^2 + \\overrightarrow{MB}^2 + \\overrightarrow{MC}^2 = (\\overrightarrow{MG}+\\overrightarrow{GA})^2 + (\\overrightarrow{MG}+\\overrightarrow{GB})^2 + (\\overrightarrow{MG}+\\overrightarrow{GC})^2$.</p>' +
          '<p>Vì $\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC} = \\vec{0}$, các số hạng chéo triệt tiêu, còn lại:</p>' +
          '$$S = 3MG^2 + (GA^2 + GB^2 + GC^2).$$' +
          '<p>Mặt khác, từ $(\\overrightarrow{GA}+\\overrightarrow{GB}+\\overrightarrow{GC})^2 = 0$, khai triển $AB^2 + BC^2 + CA^2$ cho ta đẳng thức quen thuộc:</p>' +
          '$$GA^2 + GB^2 + GC^2 = \\frac{1}{3}(AB^2 + BC^2 + CA^2) = \\frac{1}{3}(13^2 + 10^2 + 13^2) = \\frac{438}{3} = 146.$$' +
          '<p>Với $MG = 2$, ta được $S = 3\\cdot 2^2 + 146 = 12 + 146 = 158$.</p>'
      }
    ],

    /* =========================================================
       §2.3 — Mục tiêu trực chuẩn & Khoảng cách d(M, N)
       ========================================================= */
    '2.3': [
      {
        id: 'more-2.3-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Ma trận chuyển cơ sở giữa hai mục tiêu trực chuẩn',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Trong không gian Ơclit $\\mathbf{E}^n$, nếu $\\mathcal{R} = (O; \\vec{e}_1, \\dots, \\vec{e}_n)$ và $\\mathcal{R}\' = (O\'; \\vec{e}\'_1, \\dots, \\vec{e}\'_n)$ đều là các mục tiêu trực chuẩn thì ma trận chuyển cơ sở $P$ từ $(\\vec{e}_1, \\dots, \\vec{e}_n)$ sang $(\\vec{e}\'_1, \\dots, \\vec{e}\'_n)$ luôn là ma trận trực giao (tức $P^T P = I_n$).',
        isTrue: true,
        hints: [
          'Cột thứ $j$ của ma trận chuyển cơ sở $P$ chính là tọa độ của $\\vec{e}\'_j$ đối với cơ sở trực chuẩn $(\\vec{e}_1, \\dots, \\vec{e}_n)$.',
          'Tính phần tử $(P^T P)_{ij}$ thông qua tích vô hướng $\\vec{e}\'_i \\cdot \\vec{e}\'_j$.'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Vì $(\\vec{e}_1, \\dots, \\vec{e}_n)$ là cơ sở trực chuẩn nên tích vô hướng của hai vectơ bất kì bằng tích vô hướng bộ tọa độ của chúng.</p>' +
          '<p>Phần tử ở hàng $i$, cột $j$ của $P^T P$ bằng tích vô hướng giữa cột $i$ và cột $j$ của $P$, tức là $\\vec{e}\'_i \\cdot \\vec{e}\'_j = \\delta_{ij}$ (vì $(\\vec{e}\'_1, \\dots, \\vec{e}\'_n)$ cũng trực chuẩn). Vậy $P^T P = I_n$, tức $P$ là ma trận trực giao.</p>'
      },
      {
        id: 'more-2.3-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Khoảng cách giữa hai đèn hiệu trên tường thành $\\mathbf{E}^4$',
        source: 'Điền khuyết nhanh',
        statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, hai đèn hiệu trên tường thành cổ đặt tại $A(1, -2, 3, -1)$ và $B(3, -1, 1, 3)$. Khoảng cách $d(A, B)$ giữa hai đèn hiệu bằng [ ___ ].',
        quickCheck: {
          placeholder: 'VD: 5',
          accept: ['5'],
          displayAnswer: '$5$'
        },
        hints: [
          'Tính vectơ $\\overrightarrow{AB} = (b_1 - a_1, b_2 - a_2, b_3 - a_3, b_4 - a_4)$.',
          'Trong mục tiêu trực chuẩn, $d(A, B) = \\sqrt{\\sum_{i=1}^4 (b_i - a_i)^2}$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{AB} = (3 - 1,\\ -1 - (-2),\\ 1 - 3,\\ 3 - (-1)) = (2, 1, -2, 4)$.</p>' +
          '<p>Vì mục tiêu đang xét là mục tiêu trực chuẩn nên:</p>' +
          '$$d(A, B) = \\sqrt{2^2 + 1^2 + (-2)^2 + 4^2} = \\sqrt{4 + 1 + 4 + 16} = \\sqrt{25} = 5.$$'
      },
      {
        id: 'more-2.3-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tính độ dài trong mục tiêu afin không trực chuẩn (Ma trận Gram)',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{E}^2$ đối với mục tiêu afin $\\mathcal{R} = (O; \\vec{e}_1, \\vec{e}_2)$ có $|\\vec{e}_1| = 2$, $|\\vec{e}_2| = 3$ và $\\cos(\\widehat{\\vec{e}_1, \\vec{e}_2}) = \\frac{1}{2}$. Hai điểm $M(1, 2)$ và $N(3, 1)$ có tọa độ đối với $\\mathcal{R}$. Độ dài đoạn $MN$ bằng bao nhiêu?',
        options: ['$\\sqrt{5}$', '$\\sqrt{13}$', '$5$', '$\\sqrt{37}$'],
        answerIndex: 1,
        hints: [
          'Tuyệt đối KHÔNG dùng $\\sqrt{(3-1)^2 + (1-2)^2}$ vì $\\mathcal{R}$ không phải mục tiêu trực chuẩn!',
          'Viết $\\overrightarrow{MN} = 2\\vec{e}_1 - \\vec{e}_2$ và tính $MN^2 = (2\\vec{e}_1 - \\vec{e}_2)^2 = 4|\\vec{e}_1|^2 - 4(\\vec{e}_1\\cdot\\vec{e}_2) + |\\vec{e}_2|^2$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{MN} = (3 - 1)\\vec{e}_1 + (1 - 2)\\vec{e}_2 = 2\\vec{e}_1 - \\vec{e}_2$.</p>' +
          '<p>Từ giả thiết: $\\vec{e}_1^2 = 4$, $\\vec{e}_2^2 = 9$ và $\\vec{e}_1 \\cdot \\vec{e}_2 = |\\vec{e}_1|\\,|\\vec{e}_2|\\cos(\\widehat{\\vec{e}_1, \\vec{e}_2}) = 2\\cdot 3\\cdot \\frac{1}{2} = 3$.</p>' +
          '<p>Do đó:</p>' +
          '$$MN^2 = (2\\vec{e}_1 - \\vec{e}_2)^2 = 4\\vec{e}_1^2 - 4(\\vec{e}_1\\cdot\\vec{e}_2) + \\vec{e}_2^2 = 4\\cdot 4 - 4\\cdot 3 + 9 = 13 \\implies MN = \\sqrt{13}.$$' +
          '<p>Chọn đáp án B (chú ý $\\sqrt{5}$ là bẫy quên ma trận Gram).</p>'
      },
      {
        id: 'more-2.3-4',
        format: 'calc',
        level: 'advanced',
        title: 'Xoay la bàn cổ: Đổi tọa độ sang mục tiêu trực chuẩn mới',
        source: 'Thực chiến Cổ Thành',
        statement: 'Một la bàn cổ đặt tại tâm $O$ trong $\\mathbf{E}^2$ sử dụng mục tiêu trực chuẩn $\\mathcal{R} = (O; \\vec{e}_1, \\vec{e}_2)$. Để căn chỉnh cổng thành, người ta đổi sang mục tiêu trực chuẩn mới $\\mathcal{R}\' = (O\'; \\vec{e}\'_1, \\vec{e}\'_2)$ với $O\'(2, -1)$, $\\vec{e}\'_1 = \\left(\\frac{3}{5}, \\frac{4}{5}\\right)$ và $\\vec{e}\'_2 = \\left(-\\frac{4}{5}, \\frac{3}{5}\\right)$. Nếu trụ cổng $P$ có tọa độ trong $\\mathcal{R}$ là $(5, 3)$, hãy tìm tọa độ $(x\'_1, x\'_2)$ của $P$ trong $\\mathcal{R}\'$ và nhập tổng $x\'_1 + x\'_2$.',
        quickCheck: {
          placeholder: 'VD: 5',
          accept: ['5'],
          displayAnswer: '$5$ (tọa độ trong $\\mathcal{R}\'$ là $(5, 0)$)'
        },
        hints: [
          'Tính vectơ $\\overrightarrow{O\'P}$ trong mục tiêu $\\mathcal{R}$.',
          'Vì $(\\vec{e}\'_1, \\vec{e}\'_2)$ là cơ sở trực chuẩn nên $x\'_1 = \\overrightarrow{O\'P} \\cdot \\vec{e}\'_1$ và $x\'_2 = \\overrightarrow{O\'P} \\cdot \\vec{e}\'_2$.'
        ],
        solution: '<p>Trong mục tiêu $\\mathcal{R}$, ta có $\\overrightarrow{O\'P} = (5 - 2,\\ 3 - (-1)) = (3, 4)$.</p>' +
          '<p>Kiểm tra nhanh thấy $|\\vec{e}\'_1| = |\\vec{e}\'_2| = 1$ và $\\vec{e}\'_1 \\cdot \\vec{e}\'_2 = 0$, nên $(\\vec{e}\'_1, \\vec{e}\'_2)$ thực sự là cơ sở trực chuẩn.</p>' +
          '<p>Vì $\\overrightarrow{O\'P} = x\'_1\\vec{e}\'_1 + x\'_2\\vec{e}\'_2$, nhân vô hướng hai vế lần lượt với $\\vec{e}\'_1$ và $\\vec{e}\'_2$ (hoặc dùng công thức $[x\'] = P^T([x] - [x_{O\'}])$):</p>' +
          '$$x\'_1 = \\overrightarrow{O\'P}\\cdot\\vec{e}\'_1 = 3\\cdot\\frac{3}{5} + 4\\cdot\\frac{4}{5} = \\frac{25}{5} = 5,$$' +
          '$$x\'_2 = \\overrightarrow{O\'P}\\cdot\\vec{e}\'_2 = 3\\cdot\\left(-\\frac{4}{5}\\right) + 4\\cdot\\frac{3}{5} = 0.$$' +
          '<p>Vậy tọa độ của $P$ trong $\\mathcal{R}\'$ là $(5, 0)$ và tổng $x\'_1 + x\'_2 = 5 + 0 = 5$.</p>'
      }
    ],

    /* =========================================================
       §2.4 — Các phẳng trong E^n, Bù vuông góc & Khoảng cách
       ========================================================= */
    '2.4': [
      {
        id: 'more-2.4-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Giao của hai 2-phẳng hoàn toàn vuông góc trong $\\mathbf{E}^4$',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Trong không gian Ơclit $\\mathbf{E}^4$, hai $2$-phẳng $(P)$ và $(Q)$ hoàn toàn vuông góc với nhau (tức mọi vectơ thuộc $\\vec{P}$ đều vuông góc với mọi vectơ thuộc $\\vec{Q}$) luôn cắt nhau tại một điểm duy nhất.',
        isTrue: true,
        hints: [
          'Nếu $\\vec{P} \\perp \\vec{Q}$ thì $\\vec{P} \\cap \\vec{Q} = \\{\\vec{0}\\}$.',
          'So sánh $\\dim(\\vec{P} + \\vec{Q})$ với $\\dim\\mathbf{V}_E^4 = 4$.'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Với mọi $\\vec{u} \\in \\vec{P} \\cap \\vec{Q}$, vì $\\vec{P} \\perp \\vec{Q}$ nên $\\vec{u} \\cdot \\vec{u} = 0 \\implies \\vec{u} = \\vec{0}$, suy ra $\\vec{P} \\cap \\vec{Q} = \\{\\vec{0}\\}$.</p>' +
          '<p>Do đó $\\dim(\\vec{P} + \\vec{Q}) = \\dim\\vec{P} + \\dim\\vec{Q} - \\dim(\\vec{P}\\cap\\vec{Q}) = 2 + 2 - 0 = 4$, tức $\\vec{P} \\oplus \\vec{Q} = \\mathbf{V}_E^4$.</p>' +
          '<p>Lấy $A \\in P, B \\in Q$, phân tích duy nhất $\\overrightarrow{AB} = \\vec{u} + \\vec{v}$ ($\\vec{u}\\in\\vec{P}, \\vec{v}\\in\\vec{Q}$) sẽ xác định duy nhất giao điểm $I$ thỏa mãn $\\overrightarrow{AI} = \\vec{u}$ và $\\overrightarrow{BI} = -\\vec{v}$.</p>'
      },
      {
        id: 'more-2.4-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Khoảng cách từ điểm quan sát đến siêu phẳng cổng thành trong $\\mathbf{E}^4$',
        source: 'Điền khuyết nhanh',
        statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, bức tường cổng thành nằm trên siêu phẳng $(H): x_1 + 2x_2 - 2x_3 + 4x_4 - 3 = 0$. Khoảng cách từ điểm quan sát $M(2, 1, -1, 3)$ đến siêu phẳng $(H)$ bằng [ ___ ].',
        quickCheck: {
          placeholder: 'VD: 3',
          accept: ['3'],
          displayAnswer: '$3$'
        },
        hints: [
          'Áp dụng công thức khoảng cách từ điểm $M(x_1^0, x_2^0, x_3^0, x_4^0)$ đến siêu phẳng $\\sum_{i=1}^4 A_i x_i + B = 0$ trong mục tiêu trực chuẩn.',
          'Tính $|x_1^0 + 2x_2^0 - 2x_3^0 + 4x_4^0 - 3|$ rồi chia cho $\\sqrt{1^2 + 2^2 + (-2)^2 + 4^2}$.'
        ],
        solution: '<p>Trong mục tiêu trực chuẩn của $\\mathbf{E}^4$, khoảng cách từ $M(2, 1, -1, 3)$ đến $(H)$ là:</p>' +
          '$$d(M, H) = \\frac{|1\\cdot 2 + 2\\cdot 1 - 2\\cdot(-1) + 4\\cdot 3 - 3|}{\\sqrt{1^2 + 2^2 + (-2)^2 + 4^2}} = \\frac{|2 + 2 + 2 + 12 - 3|}{\\sqrt{1 + 4 + 4 + 16}} = \\frac{15}{5} = 3.$$'
      },
      {
        id: 'more-2.4-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Lập phương trình phẳng bù vuông góc trong $\\mathbf{E}^4$',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{E}^4$ (mục tiêu trực chuẩn), cho $2$-phẳng $(P)$ đi qua $A(1, 0, -1, 2)$ có cặp vectơ chỉ phương $\\vec{u}_1 = (1, 1, 0, 1)$ và $\\vec{u}_2 = (0, 1, 1, -1)$. Phương trình tổng quát của phẳng $(Q)$ đi qua $M(2, 1, 0, 1)$ và bù vuông góc với $(P)$ (tức $\\vec{Q} = \\vec{P}^\\perp$) là:',
        options: [
          '$\\begin{cases} x_1 + x_2 + x_4 - 4 = 0 \\\\ x_2 + x_3 - x_4 = 0 \\end{cases}$',
          '$\\begin{cases} x_1 + x_2 + x_4 - 2 = 0 \\\\ x_2 + x_3 - x_4 + 2 = 0 \\end{cases}$',
          '$\\begin{cases} x_1 - x_2 + x_3 = 0 \\\\ x_2 + x_3 + x_4 - 2 = 0 \\end{cases}$',
          '$\\begin{cases} x_1 + x_2 - x_3 - 3 = 0 \\\\ x_1 + x_4 - 3 = 0 \\end{cases}$'
        ],
        answerIndex: 0,
        hints: [
          'Điểm $X(x_1, x_2, x_3, x_4) \\in (Q) \\iff \\overrightarrow{MX} \\in \\vec{P}^\\perp$.',
          'Điều này tương đương với $\\overrightarrow{MX} \\cdot \\vec{u}_1 = 0$ và $\\overrightarrow{MX} \\cdot \\vec{u}_2 = 0$.'
        ],
        solution: '<p>Phẳng $(Q)$ qua $M(2, 1, 0, 1)$ có không gian chỉ phương $\\vec{Q} = \\vec{P}^\\perp$ gồm các điểm $X(x_1, x_2, x_3, x_4)$ sao cho $\\overrightarrow{MX} = (x_1 - 2, x_2 - 1, x_3, x_4 - 1)$ vuông góc với cả $\\vec{u}_1$ và $\\vec{u}_2$:</p>' +
          '$$\\begin{cases} \\overrightarrow{MX} \\cdot \\vec{u}_1 = 1(x_1 - 2) + 1(x_2 - 1) + 0\\cdot x_3 + 1(x_4 - 1) = 0 \\\\ \\overrightarrow{MX} \\cdot \\vec{u}_2 = 0(x_1 - 2) + 1(x_2 - 1) + 1\\cdot x_3 - 1(x_4 - 1) = 0 \\end{cases}$$' +
          '<p>Rút gọn ta thu được hệ phương trình:</p>' +
          '$$\\begin{cases} x_1 + x_2 + x_4 - 4 = 0 \\\\ x_2 + x_3 - x_4 = 0. \\end{cases}$$' +
          '<p>Vậy chọn đáp án A.</p>'
      },
      {
        id: 'more-2.4-4',
        format: 'calc',
        level: 'advanced',
        title: 'Khoảng cách giữa hai cầu vòm chéo nhau trong $\\mathbf{E}^4$',
        source: 'Thực chiến Cổ Thành',
        statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, hai thanh giằng của cầu tháp Cổ Thành nằm trên hai đường thẳng chéo nhau: $d_1$ đi qua $A(3, 2, 1, 1)$ có VTCP $\\vec{u}_1 = (1, 1, 0, 0)$ và $d_2$ đi qua $B(0, 1, -1, -3)$ có VTCP $\\vec{u}_2 = (0, 0, 1, 1)$. Tính khoảng cách $d(d_1, d_2)$ giữa hai đường thẳng này.',
        quickCheck: {
          placeholder: 'VD: 2',
          accept: ['2'],
          displayAnswer: '$2$'
        },
        hints: [
          'Tham số hóa hai điểm $M \\in d_1$ (theo $t$) và $N \\in d_2$ (theo $s$).',
          'Đường vuông góc chung $MN$ thỏa mãn $\\overrightarrow{MN} \\cdot \\vec{u}_1 = 0$ và $\\overrightarrow{MN} \\cdot \\vec{u}_2 = 0$. Khi đó $d(d_1, d_2) = |\\overrightarrow{MN}|$.'
        ],
        solution: '<p>Lấy $M(3 + t,\\ 2 + t,\\ 1,\\ 1) \\in d_1$ và $N(0,\\ 1,\\ -1 + s,\\ -3 + s) \\in d_2$. Khi đó:</p>' +
          '<p>$\\overrightarrow{MN} = (-3 - t,\\ -1 - t,\\ -2 + s,\\ -4 + s)$.</p>' +
          '<p>Điều kiện để $MN$ là đoạn vuông góc chung của $d_1$ và $d_2$ là:</p>' +
          '$$\\begin{cases} \\overrightarrow{MN}\\cdot\\vec{u}_1 = (-3 - t) + (-1 - t) = -4 - 2t = 0 \\\\ \\overrightarrow{MN}\\cdot\\vec{u}_2 = (-2 + s) + (-4 + s) = -6 + 2s = 0 \\end{cases} \\iff \\begin{cases} t = -2 \\\\ s = 3. \\end{cases}$$' +
          '<p>Thay $t = -2, s = 3$ ta được chân đường vuông góc chung $M(1, 0, 1, 1)$ và $N(0, 1, 2, 0)$, với $\\overrightarrow{MN} = (-1, 1, 1, -1)$.</p>' +
          '<p>Vậy khoảng cách giữa hai đường thẳng chéo nhau là $d(d_1, d_2) = |\\overrightarrow{MN}| = \\sqrt{(-1)^2 + 1^2 + 1^2 + (-1)^2} = \\sqrt{4} = 2$.</p>'
      }
    ],

    /* =========================================================
       §2.5 — Góc trong E^n
       ========================================================= */
    '2.5': [
      {
        id: 'more-2.5-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bẫy sin và cosin khi tính góc giữa đường thẳng và siêu phẳng',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Trong $\\mathbf{E}^n$, góc $\\varphi \\in [0^\\circ, 90^\\circ]$ giữa đường thẳng $d$ (có VTCP $\\vec{u}$) và siêu phẳng $(H)$ (có VTPT $\\vec{n}$) được xác định bởi công thức $\\cos\\varphi = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}$.',
        isTrue: false,
        hints: [
          'Vẽ phác vectơ pháp tuyến $\\vec{n}$ vuông góc với siêu phẳng $(H)$: góc $\\varphi$ giữa $d$ và $(H)$ phụ nhau với góc giữa $d$ và $\\vec{n}$.',
          'Nhắc lại công thức $\\sin\\varphi$ hay $\\cos\\varphi$?'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Đây là bẫy nhầm lẫn kinh điển nhất của mục Góc trong $\\mathbf{E}^n$!</p>' +
          '<p>Vì $\\vec{n}$ vuông góc với siêu phẳng $(H)$, góc giữa đường thẳng $d$ và siêu phẳng $(H)$ là góc phụ với góc giữa $\\vec{u}$ và $\\vec{n}$. Do đó công thức đúng phải là:</p>' +
          '$$\\sin\\varphi = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}.$$'
      },
      {
        id: 'more-2.5-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Góc giữa hai đường thẳng chiếu sáng trên vòm cổ thành $\\mathbf{E}^4$',
        source: 'Điền khuyết nhanh',
        statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, hai tia sáng trên vòm cổ thành đi dọc theo hai đường thẳng có VTCP lần lượt là $\\vec{u} = (1, 1, 0, 0)$ và $\\vec{v} = (1, 0, 1, 0)$. Góc giữa hai đường thẳng đó bằng [ ___ ] độ.',
        quickCheck: {
          placeholder: 'Nhập số đo độ, VD: 60',
          accept: ['60', '60°', '60do', 'pi/3'],
          displayAnswer: '$60^\\circ$'
        },
        hints: [
          'Áp dụng công thức $\\cos\\varphi = \\frac{|\\vec{u} \\cdot \\vec{v}|}{|\\vec{u}|\\,|\\vec{v}|}$ với $0^\\circ \\le \\varphi \\le 90^\\circ$.',
          'Tính $|\\vec{u}| = \\sqrt{2}$, $|\\vec{v}| = \\sqrt{2}$ và $\\vec{u}\\cdot\\vec{v} = 1$.'
        ],
        solution: '<p>Góc $\\varphi$ giữa hai đường thẳng thỏa mãn $0^\\circ \\le \\varphi \\le 90^\\circ$ và:</p>' +
          '$$\\cos\\varphi = \\frac{|\\vec{u} \\cdot \\vec{v}|}{|\\vec{u}|\\,|\\vec{v}|} = \\frac{|1\\cdot 1 + 1\\cdot 0 + 0\\cdot 1 + 0\\cdot 0|}{\\sqrt{1^2+1^2}\\cdot\\sqrt{1^2+1^2}} = \\frac{1}{\\sqrt{2}\\cdot\\sqrt{2}} = \\frac{1}{2}.$$' +
          '<p>Suy ra $\\varphi = 60^\\circ$.</p>'
      },
      {
        id: 'more-2.5-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Góc giữa hai siêu phẳng trong $\\mathbf{E}^4$',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, tính góc giữa hai siêu phẳng $(H_1): x_1 + x_2 + x_3 + x_4 - 1 = 0$ và $(H_2): x_1 - x_2 + x_3 + x_4 + 5 = 0$.',
        options: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        answerIndex: 2,
        hints: [
          'Góc giữa hai siêu phẳng bằng góc giữa hai đường thẳng pháp tuyến của chúng.',
          'Đọc hai VTPT $\\vec{n}_1 = (1, 1, 1, 1)$ và $\\vec{n}_2 = (1, -1, 1, 1)$ rồi tính $\\cos\\varphi = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}$.'
        ],
        solution: '<p>Hai siêu phẳng lần lượt có các vectơ pháp tuyến là $\\vec{n}_1 = (1, 1, 1, 1)$ và $\\vec{n}_2 = (1, -1, 1, 1)$.</p>' +
          '<p>Ta có $|\\vec{n}_1| = \\sqrt{4} = 2$, $|\\vec{n}_2| = \\sqrt{4} = 2$, và $\\vec{n}_1\\cdot\\vec{n}_2 = 1 - 1 + 1 + 1 = 2$.</p>' +
          '<p>Do đó:</p>' +
          '$$\\cos\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|} = \\frac{2}{2 \\cdot 2} = \\frac{1}{2} \\implies \\varphi = 60^\\circ.$$' +
          '<p>Chọn đáp án C.</p>'
      },
      {
        id: 'more-2.5-4',
        format: 'calc',
        level: 'advanced',
        title: 'Góc giữa thanh dầm cầu tháp và 2-phẳng sàn cổng trong $\\mathbf{E}^4$',
        source: 'Thực chiến Cổ Thành',
        statement: 'Trong $\\mathbf{E}^4$ (mục tiêu trực chuẩn), một thanh dầm cầu tháp nằm trên đường thẳng $d$ có VTCP $\\vec{u} = (1, 1, 1, -1)$ và mặt sàn cổng thành là $2$-phẳng $(P)$ đi qua $O$ có cặp VTCP trực giao $\\vec{v}_1 = (1, 1, 1, 1)$, $\\vec{v}_2 = (1, -1, 1, -1)$. Tính góc $\\varphi$ (theo đơn vị độ) giữa đường thẳng $d$ và $2$-phẳng $(P)$.',
        quickCheck: {
          placeholder: 'Nhập số đo độ, VD: 45',
          accept: ['45', '45°', '45do', 'pi/4'],
          displayAnswer: '$45^\\circ$'
        },
        hints: [
          'Góc $\\varphi$ giữa đường thẳng $d$ và $2$-phẳng $(P)$ chính là góc giữa $\\vec{u}$ và hình chiếu vuông góc $\\vec{u}\' = \\operatorname{pr}_{\\vec{P}}(\\vec{u})$ của nó lên $\\vec{P}$.',
          'Vì $\\vec{v}_1 \\cdot \\vec{v}_2 = 0$, ta có $\\vec{u}\' = \\frac{\\vec{u}\\cdot\\vec{v}_1}{|\\vec{v}_1|^2}\\vec{v}_1 + \\frac{\\vec{u}\\cdot\\vec{v}_2}{|\\vec{v}_2|^2}\\vec{v}_2$, rồi $\\cos\\varphi = \\frac{|\\vec{u}\'|}{|\\vec{u}|}$.'
        ],
        solution: '<p>Kiểm tra thấy $\\vec{v}_1 \\cdot \\vec{v}_2 = 1 - 1 + 1 - 1 = 0$ và $|\\vec{v}_1|^2 = |\\vec{v}_2|^2 = 4$, nên $(\\vec{v}_1, \\vec{v}_2)$ là cơ sở trực giao của $\\vec{P}$.</p>' +
          '<p>Hình chiếu vuông góc $\\vec{u}\'$ của $\\vec{u} = (1, 1, 1, -1)$ lên $\\vec{P}$ là:</p>' +
          '$$\\vec{u}\' = \\frac{\\vec{u}\\cdot\\vec{v}_1}{|\\vec{v}_1|^2}\\vec{v}_1 + \\frac{\\vec{u}\\cdot\\vec{v}_2}{|\\vec{v}_2|^2}\\vec{v}_2 = \\frac{2}{4}(1, 1, 1, 1) + \\frac{2}{4}(1, -1, 1, -1) = (1, 0, 1, 0).$$' +
          '<p>Ta có $|\\vec{u}\'| = \\sqrt{1^2 + 0^2 + 1^2 + 0^2} = \\sqrt{2}$ và $|\\vec{u}| = \\sqrt{1^2 + 1^2 + 1^2 + (-1)^2} = 2$.</p>' +
          '<p>Vậy $\\cos\\varphi = \\frac{|\\vec{u}\'|}{|\\vec{u}|} = \\frac{\\sqrt{2}}{2} \\implies \\varphi = 45^\\circ$.</p>'
      }
    ],

    /* =========================================================
       §2.6 — Ánh xạ đẳng cự, Phép dời hình & Phân loại E^2
       ========================================================= */
    '2.6': [
      {
        id: 'more-2.6-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Định lí hai chiều: Bảo toàn khoảng cách suy ra phép dời hình',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Mọi ánh xạ $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ bảo toàn khoảng cách (tức $d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$) đều tự động là một song ánh afin và là một phép biến đổi đẳng cự (phép dời hình).',
        isTrue: true,
        hints: [
          'Nhắc lại định lí đặc trưng ánh xạ đẳng cự (đã từng là câu 1 trong đề thi ĐHSP TP.HCM 2026).',
          'Từ bảo toàn khoảng cách, chứng minh $f$ bảo toàn tích vô hướng qua quy tắc hình bình hành, suy ra $\\vec{f}$ tuyến tính trực giao.'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Đây là định lí hai chiều kinh điển của hình học Ơclit:</p>' +
          '<p>Nếu $d(f(M), f(N)) = d(M, N)$ với mọi $M, N$, chọn gốc $O$, đặt $O\' = f(O)$ và $\\vec{f}(\\overrightarrow{OM}) = \\overrightarrow{O\'f(M)}$. Dùng hệ thức $2\\vec{u}\\cdot\\vec{v} = |\\vec{u}|^2 + |\\vec{v}|^2 - |\\vec{u}-\\vec{v}|^2$ suy ra $\\vec{f}$ bảo toàn tích vô hướng.</p>' +
          '<p>Từ bảo toàn tích vô hướng dẫn tới $\\vec{f}$ bảo toàn tuyến tính, là song ánh trực giao, nên $f$ là phép biến đổi afin đẳng cự (phép dời hình).</p>'
      },
      {
        id: 'more-2.6-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Phân loại phép dời hình qua định thức ma trận trực giao',
        source: 'Điền khuyết nhanh',
        statement: 'Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), một phép dời hình có ma trận trực giao liên kết là $A = \\begin{pmatrix} \\frac{1}{2} & -\\frac{\\sqrt{3}}{2} \\\\ \\frac{\\sqrt{3}}{2} & \\frac{1}{2} \\end{pmatrix}$. Giá trị định thức $\\det A$ bằng [ ___ ], cho biết đây là phép dời hình loại $1$.',
        quickCheck: {
          placeholder: 'VD: 1',
          accept: ['1', '+1'],
          displayAnswer: '$1$'
        },
        hints: [
          'Tính định thức cấp $2$: $\\det\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc$.',
          'Phép dời hình loại $1$ có $\\det A = +1$, còn loại $2$ có $\\det A = -1$.'
        ],
        solution: '<p>Ta có $\\det A = \\frac{1}{2}\\cdot\\frac{1}{2} - \\left(-\\frac{\\sqrt{3}}{2}\\right)\\cdot\\frac{\\sqrt{3}}{2} = \\frac{1}{4} + \\frac{3}{4} = 1$.</p>' +
          '<p>Vì $\\det A = +1$, phép dời hình bảo toàn hướng (loại $1$), cụ thể là phép quay góc $60^\\circ$.</p>'
      },
      {
        id: 'more-2.6-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Nhận dạng phép quay, tìm tâm và góc quay trong $\\mathbf{E}^2$',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, cho phép dời hình $f$ có biểu thức tọa độ $\\begin{cases} x\'_1 = -x_2 + 3 \\\\ x\'_2 = x_1 - 1. \\end{cases}$ Kết luận nào sau đây về $f$ là đúng?',
        options: [
          'Phép quay tâm $I(2, 1)$, góc quay $\\theta = 90^\\circ$',
          'Phép quay tâm $I(1, 2)$, góc quay $\\theta = 90^\\circ$',
          'Phép quay tâm $I(2, 1)$, góc quay $\\theta = -90^\\circ$',
          'Phép đối xứng trục có vectơ pháp tuyến $(1, 1)$'
        ],
        answerIndex: 0,
        hints: [
          'Đọc ma trận $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, so sánh với $\\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$.',
          'Giải hệ điểm bất động $f(I) = I$ để tìm tâm quay $I$.'
        ],
        solution: '<p>Ma trận của $\\vec{f}$ là $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, có $\\det A = 1$ nên $f$ là phép quay với $\\cos\\theta = 0, \\sin\\theta = 1 \\implies \\theta = 90^\\circ$.</p>' +
          '<p>Tìm tâm quay $I(x_1, x_2)$ từ phương trình $f(I) = I$:</p>' +
          '$$\\begin{cases} x_1 = -x_2 + 3 \\\\ x_2 = x_1 - 1 \\end{cases} \\iff \\begin{cases} x_1 + x_2 = 3 \\\\ x_1 - x_2 = 1 \\end{cases} \\iff \\begin{cases} x_1 = 2 \\\\ x_2 = 1. \\end{cases}$$' +
          '<p>Vậy $f$ là phép quay tâm $I(2, 1)$, góc quay $90^\\circ$. Chọn đáp án A.</p>'
      },
      {
        id: 'more-2.6-4',
        format: 'calc',
        level: 'advanced',
        title: 'Độ dài vectơ trượt của phép đối xứng trượt trên gạch Cổ Thành',
        source: 'Thực chiến Cổ Thành',
        statement: 'Hoa văn lặp trên hành lang Cổ Thành trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn) được tạo bởi phép đối xứng trượt $f = t_{\\vec{v}} \\circ s_{\\Delta}$ ($\\vec{v} \\parallel \\Delta$) có phương trình: $$\\begin{cases} x\'_1 = -\\frac{7}{25}x_1 + \\frac{24}{25}x_2 - 1 \\\\ x\'_2 = \\frac{24}{25}x_1 + \\frac{7}{25}x_2 + 7. \\end{cases}$$ Tính độ dài $|\\vec{v}|$ của vectơ tịnh tiến trượt.',
        quickCheck: {
          placeholder: 'VD: 5',
          accept: ['5'],
          displayAnswer: '$5$'
        },
        hints: [
          'Nhận xét tính chất cực nhanh: với $f = t_{\\vec{v}} \\circ s_{\\Delta}$ ($\\vec{v} \\parallel \\Delta$), ta có $f \\circ f = t_{2\\vec{v}}$, tức là $\\overrightarrow{Of(f(O))} = 2\\vec{v}$!',
          'Hoặc tìm vectơ đơn vị $\\vec{e}$ chỉ phương trục $\\Delta$ từ $A\\vec{e} = \\vec{e}$, khi đó $|\\vec{v}| = |\\overrightarrow{Of(O)} \\cdot \\vec{e}|$.'
        ],
        solution: '<p><strong>Cách 1 (dùng $f^2 = t_{2\\vec{v}}$):</strong> Vì $s_{\\Delta}^2 = \\operatorname{id}$ và $\\vec{v} \\parallel \\Delta$ nên $t_{\\vec{v}}$ giao hoán với $s_{\\Delta}$, suy ra $f \\circ f = t_{\\vec{v}} \\circ s_{\\Delta} \\circ t_{\\vec{v}} \\circ s_{\\Delta} = t_{2\\vec{v}}$.</p>' +
          '<p>Chọn gốc $O(0, 0)$: ta có $f(O) = (-1, 7)$, và:</p>' +
          '$$f(f(O)) = \\left(-\\frac{7}{25}(-1) + \\frac{24}{25}(7) - 1,\\ \\frac{24}{25}(-1) + \\frac{7}{25}(7) + 7\\right) = \\left(\\frac{175}{25} - 1,\\ \\frac{25}{25} + 7\\right) = (6, 8).$$' +
          '<p>Do đó $2\\vec{v} = \\overrightarrow{Of(f(O))} = (6, 8) \\implies \\vec{v} = (3, 4)$.</p>' +
          '<p><strong>Cách 2 (chiếu lên trục $\\Delta$):</strong> Giải $(A - I)\\vec{u} = \\vec{0}$ cho hướng trục $\\Delta$ là $\\vec{e} = \\left(\\frac{3}{5}, \\frac{4}{5}\\right)$, nên $|\\vec{v}| = |(-1, 7)\\cdot\\left(\\frac{3}{5}, \\frac{4}{5}\\right)| = \\frac{25}{5} = 5$.</p>' +
          '<p>Vậy $|\\vec{v}| = \\sqrt{3^2 + 4^2} = 5$.</p>'
      }
    ],

    /* =========================================================
       §2.7 — Hình học Ơclit & Phương pháp hình tương đương afin
       ========================================================= */
    '2.7': [
      {
        id: 'more-2.7-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bẫy vuông góc khi dùng phương pháp tương đương afin',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Khi dùng phép biến đổi afin để đưa một elip $(E)$ về đường tròn $(C)$, tính chất "hai dây nối một điểm trên đường tròn tới hai đầu một đường kính thì vuông góc với nhau" cũng suy ra "hai dây nối một điểm trên elip tới hai đầu một đường kính của elip thì vuông góc với nhau".',
        isTrue: false,
        hints: [
          'Phép biến đổi afin bảo toàn những đại lượng và quan hệ nào? Nó có bảo toàn góc vuông không?',
          'Hai dây vuông góc của đường tròn có phương liên hợp nhau; ảnh afin của chúng trên elip là hai dây có phương như thế nào?'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Phép biến đổi afin <strong>không bảo toàn góc và tính vuông góc</strong>!</p>' +
          '<p>Khi biến đường tròn về elip, hai đường kính vuông góc của đường tròn chỉ trở thành cặp <em>đường kính liên hợp</em> của elip (tiếp tuyến tại đầu mút đường kính này song song với đường kính kia), chứ không còn vuông góc nữa. Đây là bẫy chết người khi lạm dụng phương pháp hình tương đương afin.</p>'
      },
      {
        id: 'more-2.7-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Diện tích tam giác nội tiếp elip có trọng tâm tại tâm vòm cổng',
        source: 'Điền khuyết nhanh',
        statement: 'Cổng vòm elip $(E): \\frac{x^2}{16} + \\frac{y^2}{4} = 1$ trong $\\mathbf{E}^2$ chứa một tam giác $ABC$ nội tiếp sao cho trọng tâm tam giác $ABC$ trùng với tâm $O(0, 0)$ của $(E)$. Bằng phương pháp hình tương đương afin, diện tích tam giác $ABC$ bằng [ ___ ].',
        quickCheck: {
          placeholder: 'VD: 6sqrt(3)',
          accept: ['6sqrt(3)', '6can(3)', 'sqrt(108)'],
          displayAnswer: '$6\\sqrt{3}$'
        },
        hints: [
          'Xét phép co giãn afin $f(x, y) = (x/4, y/2)$ biến $(E)$ thành đường tròn đơn vị $x\'^2 + y\'^2 = 1$.',
          'Tam giác $A\'B\'C\'$ nội tiếp đường tròn đơn vị có trọng tâm tại tâm $O\'$ bắt buộc là tam giác đều; sau đó nhân với tỉ số diện tích $|\\det f^{-1}| = ab = 4\\cdot 2$.'
        ],
        solution: '<p>Phép biến đổi afin $f: x\' = \\frac{x}{4},\\ y\' = \\frac{y}{2}$ biến elip $(E)$ thành đường tròn đơn vị $(C): x\'^2 + y\'^2 = 1$.</p>' +
          '<p>Vì phép afin bảo toàn trọng tâm nên $\\triangle A\'B\'C\'$ nội tiếp $(C)$ và có trọng tâm tại tâm $O\'(0, 0)$, suy ra $\\triangle A\'B\'C\'$ là tam giác đều nội tiếp đường tròn bán kính $R = 1$.</p>' +
          '<p>Diện tích $\\triangle A\'B\'C\'$ là $S\' = \\frac{3\\sqrt{3}}{4}R^2 = \\frac{3\\sqrt{3}}{4}$. Vì tỉ số diện tích của phép biến đổi ngược $f^{-1}(x\', y\') = (4x\', 2y\')$ là $4\\cdot 2 = 8$, ta có:</p>' +
          '$$S_{\\triangle ABC} = 8\\cdot\\frac{3\\sqrt{3}}{4} = 6\\sqrt{3}.$$'
      },
      {
        id: 'more-2.7-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tỉ số diện tích tam giác chia cạnh theo tỉ lệ 1/4',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{E}^2$, cho tam giác $ABC$. Lấy ba điểm $M, N, P$ lần lượt trên các cạnh $BC, CA, AB$ sao cho $\\frac{BM}{BC} = \\frac{CN}{CA} = \\frac{AP}{AB} = \\frac{1}{4}$. Tỉ số diện tích $\\frac{S_{\\triangle MNP}}{S_{\\triangle ABC}}$ bằng bao nhiêu?',
        options: ['$\\frac{5}{16}$', '$\\frac{7}{16}$', '$\\frac{9}{16}$', '$\\frac{3}{8}$'],
        answerIndex: 1,
        hints: [
          'Tỉ số diện tích hai tam giác là một bất biến afin, nên ta có thể chọn mục tiêu afin đặc biệt $A(0,0), B(1,0), C(0,1)$ hoặc tính tổng diện tích $3$ tam giác góc.',
          'Tính $S_{\\triangle APN} / S_{\\triangle ABC} = \\frac{AP}{AB}\\cdot\\frac{AN}{AC} = \\frac{1}{4}\\cdot\\frac{3}{4}$.'
        ],
        solution: '<p>Dùng tọa độ afin $A(0,0), B(1,0), C(0,1)$ (hoặc tính trực tiếp tỉ số các tam giác góc chung đỉnh):</p>' +
          '<p>Ta có $\\frac{S_{\\triangle APN}}{S_{\\triangle ABC}} = \\frac{AP}{AB}\\cdot\\frac{AN}{AC} = \\frac{1}{4}\\cdot\\frac{3}{4} = \\frac{3}{16}$.</p>' +
          '<p>Tương tự, $\\frac{S_{\\triangle PBM}}{S_{\\triangle ABC}} = \\frac{S_{\\triangle MCN}}{S_{\\triangle ABC}} = \\frac{3}{4}\\cdot\\frac{1}{4} = \\frac{3}{16}$.</p>' +
          '<p>Do đó:</p>' +
          '$$\\frac{S_{\\triangle MNP}}{S_{\\triangle ABC}} = 1 - 3\\cdot\\frac{3}{16} = 1 - \\frac{9}{16} = \\frac{7}{16}.$$' +
          '<p>Chọn đáp án B.</p>'
      },
      {
        id: 'more-2.7-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tứ giác nội tiếp có diện tích lớn nhất trong cổng elip cổ',
        source: 'Thực chiến Cổ Thành',
        statement: 'Một khung cửa kính Cổ Thành hình elip $(E): \\frac{x^2}{25} + \\frac{y^2}{16} = 1$ trong $\\mathbf{E}^2$. Người ta muốn ghép một khung tứ giác lồi $ABCD$ nội tiếp elip $(E)$ có diện tích lớn nhất. Hãy tính diện tích lớn nhất đó.',
        quickCheck: {
          placeholder: 'VD: 40',
          accept: ['40'],
          displayAnswer: '$40$'
        },
        hints: [
          'Dùng phép biến đổi afin $x\' = x/5, y\' = y/4$ đưa elip $(E)$ về đường tròn đơn vị $x\'^2 + y\'^2 = 1$.',
          'Trong đường tròn bán kính $R = 1$, tứ giác nội tiếp có diện tích lớn nhất là hình vuông ($S\'_{\\max} = 2$). Sau đó nhân với tỉ số diện tích $ab = 5\\cdot 4$.'
        ],
        solution: '<p>Phép biến đổi afin $f: x\' = \\frac{x}{5},\\ y\' = \\frac{y}{4}$ là song ánh biến elip $(E)$ thành đường tròn đơn vị $(C): x\'^2 + y\'^2 = 1$, và nhân diện tích mọi hình với hệ số $\\frac{1}{5\\cdot 4} = \\frac{1}{20}$.</p>' +
          '<p>Với mọi tứ giác lồi $A\'B\'C\'D\'$ nội tiếp đường tròn đơn vị $(C)$, ta có:</p>' +
          '$$S_{A\'B\'C\'D\'} = \\frac{1}{2} A\'C\' \\cdot B\'D\' \\sin(\\widehat{A\'C\', B\'D\'}) \\le \\frac{1}{2} \\cdot 2 \\cdot 2 \\cdot 1 = 2.$$' +
          '<p>Dấu bằng đạt được khi $A\'B\'C\'D\'$ là hình vuông nội tiếp $(C)$, suy ra $S\'_{\\max} = 2$.</p>' +
          '<p>Quay về elip $(E)$, diện tích lớn nhất của tứ giác $ABCD$ là $S_{\\max} = 20 \\cdot 2 = 40$.</p>'
      }
    ],

    /* =========================================================
       §2.8 — Hình học đồng dạng D^n ⊂ S^n ⊂ A^n
       ========================================================= */
    '2.8': [
      {
        id: 'more-2.8-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Định thức của phép biến đổi tuyến tính đồng dạng tỉ số k',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Trong không gian vectơ Ơclit $\\mathbf{V}_E^n$, nếu ánh xạ tuyến tính $\\varphi: \\mathbf{V}_E^n \\to \\mathbf{V}_E^n$ là một phép biến đổi đồng dạng tỉ số $k > 0$, thì định thức ma trận của $\\varphi$ trong mọi cơ sở trực chuẩn luôn bằng $k^n$ hoặc $-k^n$.',
        isTrue: true,
        hints: [
          'Mọi phép biến đổi tuyến tính đồng dạng tỉ số $k > 0$ đều phân tích được thành $\\varphi = k \\cdot \\psi$ với $\\psi$ là phép biến đổi trực giao.',
          'Tính $\\det(k\\psi) = k^n \\det(\\psi)$ và nhớ $\\det(\\psi) = \\pm 1$.'
        ],
        solution: '<p><strong>Mệnh đề ĐÚNG.</strong> Xét ánh xạ $\\psi = \\frac{1}{k}\\varphi$. Với mọi $\\vec{u} \\in \\mathbf{V}_E^n$, $|\\psi(\\vec{u})| = \\frac{1}{k}|\\varphi(\\vec{u})| = \\frac{1}{k}(k|\\vec{u}|) = |\\vec{u}|$, nên $\\psi$ là một phép biến đổi trực giao.</p>' +
          '<p>Trong cơ sở trực chuẩn bất kì, ma trận của $\\psi$ trực giao nên $\\det\\psi = \\pm 1$. Do đó $\\det\\varphi = \\det(k\\psi) = k^n \\det\\psi = \\pm k^n$.</p>'
      },
      {
        id: 'more-2.8-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tỉ số đồng dạng của bản vẽ thu phóng Cổ Thành trong $\\mathbf{E}^3$',
        source: 'Điền khuyết nhanh',
        statement: 'Một mô hình Cổ Thành trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn) được biến đổi bởi phép đồng dạng $f$ có phương trình: $x\'_1 = 2x_1 - 2x_2 + x_3 + 1$, $x\'_2 = x_1 + 2x_2 + 2x_3 - 3$, $x\'_3 = 2x_1 + x_2 - 2x_3 + 5$. Tỉ số đồng dạng $k$ của $f$ bằng [ ___ ].',
        quickCheck: {
          placeholder: 'VD: 3',
          accept: ['3'],
          displayAnswer: '$3$'
        },
        hints: [
          'Lập ma trận $A$ của phần tuyến tính $\\vec{f}$ và kiểm tra $A^T A = k^2 I_3$.',
          'Độ dài mỗi vectơ cột của $A$ chính bằng $k$ (chú ý KHÔNG phải $k^2$!).'
        ],
        solution: '<p>Ma trận của ánh xạ tuyến tính liên kết $\\vec{f}$ trong cơ sở trực chuẩn là $A = \\begin{pmatrix} 2 & -2 & 1 \\\\ 1 & 2 & 2 \\\\ 2 & 1 & -2 \\end{pmatrix}$.</p>' +
          '<p>Các cột của $A$ đôi một trực giao và có cùng độ dài bình phương $2^2 + 1^2 + 2^2 = 9$, tức $A^T A = 9 I_3$.</p>' +
          '<p>Suy ra $k^2 = 9 \\implies k = 3$ (cẩn thận bẫy nhầm $k = 9$).</p>'
      },
      {
        id: 'more-2.8-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tìm tỉ số và điểm bất động của phép đồng dạng trong $\\mathbf{E}^2$',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét phép biến đổi đồng dạng $f$ có phương trình $\\begin{cases} x\'_1 = 2x_1 - 2x_2 + 3 \\\\ x\'_2 = 2x_1 + 2x_2 - 4. \\end{cases}$ Tỉ số đồng dạng $k$ và tâm đồng dạng (điểm bất động) $I$ của $f$ là:',
        options: [
          '$k = 2\\sqrt{2}$, tâm $I(1, 2)$',
          '$k = 8$, tâm $I(1, 2)$',
          '$k = 2\\sqrt{2}$, tâm $I(-1, 2)$',
          '$k = 4$, tâm $I(2, 1)$'
        ],
        answerIndex: 0,
        hints: [
          'Tính độ dài cột của ma trận $A = \\begin{pmatrix} 2 & -2 \\\\ 2 & 2 \\end{pmatrix}$ để tìm $k$.',
          'Giải hệ $f(I) = I$ tức $\\begin{cases} x_1 = 2x_1 - 2x_2 + 3 \\\\ x_2 = 2x_1 + 2x_2 - 4 \\end{cases}$ để tìm tọa độ tâm $I$.'
        ],
        solution: '<p>Ma trận phần tuyến tính là $A = \\begin{pmatrix} 2 & -2 \\\\ 2 & 2 \\end{pmatrix}$, có hai cột vuông góc và cùng độ dài $k = \\sqrt{2^2 + 2^2} = 2\\sqrt{2}$.</p>' +
          '<p>Điểm bất động $I(x_1, x_2)$ thỏa mãn $f(I) = I$:</p>' +
          '$$\\begin{cases} 2x_1 - 2x_2 + 3 = x_1 \\\\ 2x_1 + 2x_2 - 4 = x_2 \\end{cases} \\iff \\begin{cases} x_1 - 2x_2 = -3 \\\\ 2x_1 + x_2 = 4 \\end{cases} \\iff \\begin{cases} x_1 = 1 \\\\ x_2 = 2. \\end{cases}$$' +
          '<p>Vậy $k = 2\\sqrt{2}$ và tâm $I(1, 2)$. Chọn đáp án A.</p>'
      },
      {
        id: 'more-2.8-4',
        format: 'calc',
        level: 'advanced',
        title: 'Lập phương trình phép đồng dạng từ ảnh tam giác trên tường thành',
        source: 'Thực chiến Cổ Thành',
        statement: 'Trên bản đồ tường thành trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), phép đồng dạng $f$ biến ba đỉnh $O(0, 0)$, $A(1, 0)$, $B(0, 1)$ lần lượt thành $O\'(1, 2)$, $A\'(4, 6)$, $B\'(-3, 5)$. Xác định ảnh $C\'(x\'_1, x\'_2)$ của điểm $C(2, 3)$ qua $f$ và nhập tổng $x\'_1 + x\'_2$.',
        quickCheck: {
          placeholder: 'VD: 14',
          accept: ['14'],
          displayAnswer: '$14$ ($C\'(-5, 19)$)'
        },
        hints: [
          'Ánh xạ tuyến tính liên kết $\\vec{f}$ biến $\\vec{e}_1 = \\overrightarrow{OA} \\mapsto \\overrightarrow{O\'A\'}$ và $\\vec{e}_2 = \\overrightarrow{OB} \\mapsto \\overrightarrow{O\'B\'}$.',
          'Từ đó viết phương trình tọa độ của $f$: $[x\'] = A[x] + [x_{O\'}]$ rồi thay tọa độ $C(2, 3)$.'
        ],
        solution: '<p>Ta có $\\vec{f}(\\vec{e}_1) = \\overrightarrow{O\'A\'} = (4 - 1,\\ 6 - 2) = (3, 4)$ và $\\vec{f}(\\vec{e}_2) = \\overrightarrow{O\'B\'} = (-3 - 1,\\ 5 - 2) = (-4, 3)$.</p>' +
          '<p>(Kiểm tra nhanh thấy $\\overrightarrow{O\'A\'}\\cdot\\overrightarrow{O\'B\'} = 0$ và $|\\overrightarrow{O\'A\'}| = |\\overrightarrow{O\'B\'}| = 5$, khẳng định $f$ là phép đồng dạng tỉ số $k = 5$.)</p>' +
          '<p>Phương trình tọa độ của $f$ là:</p>' +
          '$$\\begin{cases} x\'_1 = 3x_1 - 4x_2 + 1 \\\\ x\'_2 = 4x_1 + 3x_2 + 2. \\end{cases}$$' +
          '<p>Với $C(2, 3)$, ta được $x\'_1 = 3\\cdot 2 - 4\\cdot 3 + 1 = -5$ và $x\'_2 = 4\\cdot 2 + 3\\cdot 3 + 2 = 19$.</p>' +
          '<p>Vậy $C\'(-5, 19)$ và tổng $x\'_1 + x\'_2 = -5 + 19 = 14$.</p>'
      }
    ],

    /* =========================================================
       §2.9 — Siêu mặt bậc hai trong E^n: Chéo hóa trực giao & Phương chính
       ========================================================= */
    '2.9': [
      {
        id: 'more-2.9-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bẫy giá trị riêng bội khi chéo hóa trực giao mặt bậc hai',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Khi chéo hóa trực giao một mặt bậc hai trong $\\mathbf{E}^3$, nếu giá trị riêng $\\lambda_0$ có bội $2$, chỉ cần chọn hai vectơ riêng $\\vec{a}_1, \\vec{a}_2$ độc lập tuyến tính bất kì ứng với $\\lambda_0$ rồi chuẩn hóa độ dài của chúng (chia cho $|\\vec{a}_1|, |\\vec{a}_2|$) thì ma trận chuyển cơ sở $B$ lập được luôn là ma trận trực giao.',
        isTrue: false,
        hints: [
          'Các vectơ riêng ứng với các giá trị riêng <em>khác nhau</em> của ma trận đối xứng thì tự động trực giao.',
          'Nhưng hai vectơ riêng ứng với <em>cùng một giá trị riêng bội</em> có tự động vuông góc với nhau không?'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Các vectơ riêng ứng với cùng một giá trị riêng bội $2$ chỉ tạo thành một không gian con riêng $2$ chiều, chúng <em>không tự động vuông góc với nhau</em>.</p>' +
          '<p>Để ma trận $B$ là trực giao, ta bắt buộc phải chọn $\\vec{a}_2 \\perp \\vec{a}_1$ (hoặc trực giao hóa Gram–Schmidt) <strong>trước khi</strong> chuẩn hóa độ dài thành cơ sở trực chuẩn.</p>'
      },
      {
        id: 'more-2.9-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Giá trị riêng của ma trận phần bậc hai đường elip',
        source: 'Điền khuyết nhanh',
        statement: 'Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), vòm elip $(C): 5x_1^2 + 6x_1x_2 + 5x_2^2 - 8 = 0$ có ma trận phần bậc hai là $A = \\begin{pmatrix} 5 & 3 \\\\ 3 & 5 \\end{pmatrix}$. Hai giá trị riêng của $A$ là $\\lambda_1 = 2$ và $\\lambda_2 =$ [ ___ ].',
        quickCheck: {
          placeholder: 'VD: 8',
          accept: ['8'],
          displayAnswer: '$8$'
        },
        hints: [
          'Giải phương trình đặc trưng $\\det(A - \\lambda I) = (5 - \\lambda)^2 - 9 = 0$.',
          'Hoặc dùng tính chất tổng các giá trị riêng bằng vết $\\operatorname{tr}(A) = 5 + 5$.'
        ],
        solution: '<p>Phương trình đặc trưng của $A$ là:</p>' +
          '$$\\det(A - \\lambda I) = (5 - \\lambda)^2 - 3^2 = (2 - \\lambda)(8 - \\lambda) = 0 \\implies \\lambda_1 = 2,\\ \\lambda_2 = 8.$$' +
          '<p>(Kiểm tra nhanh bằng vết: $\\lambda_1 + \\lambda_2 = 2 + 8 = 10 = 5 + 5$.)</p>'
      },
      {
        id: 'more-2.9-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tìm mặt phẳng kính chính của mặt bậc hai trong $\\mathbf{E}^3$',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho mặt bậc hai $(S): 2x_1^2 + 2x_2^2 + 2x_3^2 + 2x_1x_2 + 2x_1x_3 + 2x_2x_3 - 4x_1 - 8x_2 - 4x_3 + 1 = 0$. Biết $\\vec{c} = (1, 1, 1)$ là một phương chính của $(S)$. Phương trình mặt phẳng kính chính (mặt phẳng đối xứng vuông góc) liên hợp với phương chính $\\vec{c}$ là:',
        options: [
          '$x_1 + x_2 + x_3 - 2 = 0$',
          '$x_1 + x_2 + x_3 + 2 = 0$',
          '$x_1 + 2x_2 + x_3 - 4 = 0$',
          '$2x_1 + 2x_2 + 2x_3 - 1 = 0$'
        ],
        answerIndex: 0,
        hints: [
          'Viết $(S)$ dưới dạng $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$ để đọc $A$ và $[a] = (-2, -4, -2)^T$.',
          'Mặt phẳng kính liên hợp với phương $\\vec{c}$ có phương trình $[c]^*(A[x] + [a]) = 0$.'
        ],
        solution: '<p>Ta có $A = \\begin{pmatrix} 2 & 1 & 1 \\\\ 1 & 2 & 1 \\\\ 1 & 1 & 2 \\end{pmatrix}$ và $[a] = \\begin{pmatrix} -2 \\\\ -4 \\\\ -2 \\end{pmatrix}$.</p>' +
          '<p>Với $\\vec{c} = (1, 1, 1)$, ta thấy $A[c] = (4, 4, 4)^T = 4[c]$ nên $\\vec{c}$ là phương chính ứng với $\\lambda = 4 \\neq 0$.</p>' +
          '<p>Mặt phẳng kính chính liên hợp với $\\vec{c}$ có phương trình $[c]^*(A[x] + [a]) = \\lambda [c]^*[x] + [c]^*[a] = 0$:</p>' +
          '$$4(x_1 + x_2 + x_3) + (1\\cdot(-2) + 1\\cdot(-4) + 1\\cdot(-2)) = 0 \\iff 4(x_1 + x_2 + x_3) - 8 = 0 \\iff x_1 + x_2 + x_3 - 2 = 0.$$' +
          '<p>Vậy chọn đáp án A.</p>'
      },
      {
        id: 'more-2.9-4',
        format: 'calc',
        level: 'advanced',
        title: 'Chéo hóa trực giao cổng vòm elip Cổ Thành và tính tổng bán trục',
        source: 'Thực chiến Cổ Thành',
        statement: 'Mặt cắt của một cổng vòm đá Cổ Thành trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn) là đường bậc hai $(E): 5x_1^2 + 6x_1x_2 + 5x_2^2 - 16x_1 - 16x_2 - 16 = 0$. Hãy đưa $(E)$ về dạng chính tắc Ơclit $\\frac{X_1^2}{a^2} + \\frac{X_2^2}{b^2} = 1$ ($a > b > 0$) và tính tổng độ dài hai bán trục $a + b$.',
        quickCheck: {
          placeholder: 'VD: 6',
          accept: ['6'],
          displayAnswer: '$6$ ($a = 4, b = 2$)'
        },
        hints: [
          'Tìm tâm $I$ bằng hệ $A[x] + [a] = 0$ rồi tịnh tiến gốc về $I$ (khi đó hằng số mới là $a\'_0 = [a]^*[x_I] + a_0$).',
          'Chéo hóa trực giao $A = \\begin{pmatrix} 5 & 3 \\\\ 3 & 5 \\end{pmatrix}$ để thu được $\\lambda_1 X_1^2 + \\lambda_2 X_2^2 + a\'_0 = 0$.'
        ],
        solution: '<p>Ta có $A = \\begin{pmatrix} 5 & 3 \\\\ 3 & 5 \\end{pmatrix}$, $[a] = \\begin{pmatrix} -8 \\\\ -8 \\end{pmatrix}$, $a_0 = -16$.</p>' +
          '<p><strong>Bước 1 (Tịnh tiến về tâm):</strong> Giải $A[x] + [a] = 0 \\iff \\begin{cases} 5x_1 + 3x_2 = 8 \\\\ 3x_1 + 5x_2 = 8 \\end{cases} \\implies$ tâm $I(1, 1)$.</p>' +
          '<p>Hằng số tự do sau tịnh tiến là $a\'_0 = [a]^*[x_I] + a_0 = (-8)\\cdot 1 + (-8)\\cdot 1 - 16 = -32$.</p>' +
          '<p><strong>Bước 2 (Chéo hóa trực giao):</strong> Các giá trị riêng của $A$ là $\\lambda_1 = 2$ (vectơ riêng chuẩn hóa $\\left(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}\\right)$) và $\\lambda_2 = 8$ (vectơ riêng chuẩn hóa $\\left(\\frac{1}{\\sqrt{2}}, \\frac{1}{\\sqrt{2}}\\right)$).</p>' +
          '<p>Do đó trong mục tiêu trực chuẩn mới, phương trình chính tắc của $(E)$ là:</p>' +
          '$$2X_1^2 + 8X_2^2 - 32 = 0 \\iff \\frac{X_1^2}{16} + \\frac{X_2^2}{4} = 1.$$' +
          '<p>Suy ra hai bán trục là $a = 4, b = 2$ và tổng $a + b = 4 + 2 = 6$.</p>'
      }
    ],

    /* =========================================================
       §2.10 — Siêu cầu, Phương tích & Siêu phẳng đẳng phương
       ========================================================= */
    '2.10': [
      {
        id: 'more-2.10-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Điều kiện tồn tại siêu phẳng đẳng phương của hai siêu cầu',
        source: 'Đúng / Sai bẫy thi',
        statement: 'Xét mệnh đề sau: Trong $\\mathbf{E}^n$ ($n \\ge 2$) với mục tiêu trực chuẩn, hai siêu cầu bất kì (kể cả trường hợp hai siêu cầu đồng tâm nhưng có bán kính khác nhau) đều tồn tại duy nhất một siêu phẳng đẳng phương.',
        isTrue: false,
        hints: [
          'Viết hiệu phương trình chuẩn hóa của hai siêu cầu $(S_1) - (S_2) = 0$.',
          'Nếu hai siêu cầu đồng tâm ($I_1 \\equiv I_2$) và $R_1 \\neq R_2$, hiệu hai phương trình có còn chứa ẩn $x_i$ không?'
        ],
        solution: '<p><strong>Mệnh đề SAI.</strong> Giả sử hai siêu cầu đồng tâm $I$ với $R_1 \\neq R_2$: $(S_1): |\\overrightarrow{IM}|^2 - R_1^2 = 0$ và $(S_2): |\\overrightarrow{IM}|^2 - R_2^2 = 0$.</p>' +
          '<p>Khi lấy hiệu hai phương trình chuẩn hóa, phần bậc hai và phần bậc nhất đều triệt tiêu, chỉ còn $R_2^2 - R_1^2 = 0$ (vô nghiệm!). Vì vậy <strong>hai siêu cầu đồng tâm khác bán kính không có siêu phẳng đẳng phương</strong> (điều kiện cần và đủ để tồn tại siêu phẳng đẳng phương là hai tâm phân biệt).</p>'
      },
      {
        id: 'more-2.10-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tính phương tích của một điểm đối với siêu cầu trong $\\mathbf{E}^4$',
        source: 'Điền khuyết nhanh',
        statement: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho siêu cầu $(S): x_1^2 + x_2^2 + x_3^2 + x_4^2 - 2x_1 + 4x_2 - 6x_3 + 2x_4 - 10 = 0$. Phương tích $\\mathcal{P}_{M_0/(S)}$ của điểm $M_0(3, -1, 2, 0)$ đối với siêu cầu $(S)$ bằng [ ___ ].',
        quickCheck: {
          placeholder: 'VD: -18',
          accept: ['-18'],
          displayAnswer: '$-18$'
        },
        hints: [
          'Vì hệ số của $\\sum x_i^2$ trong phương trình $(S)$ đã bằng $1$, phương tích chính là giá trị vế trái khi thay tọa độ $M_0$ vào.',
          'Kiểm tra lại bằng công thức $\\mathcal{P}_{M_0/(S)} = d^2(M_0, I) - R^2$ với tâm $I(1, -2, 3, -1)$.'
        ],
        solution: '<p>Vì phương trình $(S)$ đã ở dạng chuẩn hóa (hệ số $x_1^2+x_2^2+x_3^2+x_4^2$ bằng $1$), thay tọa độ $M_0(3, -1, 2, 0)$ vào vế trái ta được:</p>' +
          '$$\\mathcal{P}_{M_0/(S)} = 3^2 + (-1)^2 + 2^2 + 0^2 - 2(3) + 4(-1) - 6(2) + 2(0) - 10 = 9 + 1 + 4 - 6 - 4 - 12 - 10 = -18.$$' +
          '<p>Kiểm tra: tâm $I(1, -2, 3, -1)$, $R^2 = 1+4+9+1+10 = 25$, $d^2(M_0, I) = 2^2+1^2+(-1)^2+1^2 = 7 \\implies 7 - 25 = -18$ (khớp).</p>'
      },
      {
        id: 'more-2.10-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Bẫy chuẩn hóa khi tìm mặt phẳng đẳng phương hai mặt cầu',
        source: 'Vận dụng nhanh',
        statement: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho hai mặt cầu $(S_1): x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 - 6x_3 + 5 = 0$ và $(S_2): 2x_1^2 + 2x_2^2 + 2x_3^2 + 4x_1 - 4x_2 + 8x_3 - 6 = 0$. Phương trình mặt phẳng đẳng phương của $(S_1)$ và $(S_2)$ là:',
        options: [
          '$2x_1 - 3x_2 + 5x_3 - 4 = 0$',
          '$2x_1 - 3x_2 + 5x_3 + 4 = 0$',
          '$3x_1 - 4x_2 + 7x_3 - 5 = 0$',
          '$x_1 - 2x_2 + 3x_3 - 2 = 0$'
        ],
        answerIndex: 0,
        hints: [
          'Bắt buộc phải chia hai vế phương trình $(S_2)$ cho $2$ để đưa về dạng chuẩn hóa (hệ số $x_1^2+x_2^2+x_3^2$ bằng $1$) trước khi trừ!',
          'Lấy phương trình chuẩn hóa của $(S_2)$ trừ đi phương trình $(S_1)$ rồi rút gọn cho $2$.'
        ],
        solution: '<p>Chuẩn hóa phương trình $(S_2)$ bằng cách chia cả hai vế cho $2$:</p>' +
          '$$(S_2): x_1^2 + x_2^2 + x_3^2 + 2x_1 - 2x_2 + 4x_3 - 3 = 0.$$' +
          '<p>Lấy $(S_2) - (S_1) = 0$ để khử các bình phương, ta thu được phương trình mặt phẳng đẳng phương:</p>' +
          '$$(2 - (-2))x_1 + (-2 - 4)x_2 + (4 - (-6))x_3 + (-3 - 5) = 0 \\iff 4x_1 - 6x_2 + 10x_3 - 8 = 0 \\iff 2x_1 - 3x_2 + 5x_3 - 4 = 0.$$' +
          '<p>Chọn đáp án A.</p>'
      },
      {
        id: 'more-2.10-4',
        format: 'calc',
        level: 'advanced',
        title: 'Bán kính đường tròn giao tuyến hai vòm cầu Cổ Thành',
        source: 'Thực chiến Cổ Thành',
        statement: 'Trên quảng trường Cổ Thành trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), hai vòm cầu đá cắt nhau là $(S_1): (x_1 - 1)^2 + x_2^2 + (x_3 + 2)^2 = 169$ và $(S_2): x_1^2 + x_2^2 + x_3^2 - 10x_1 - 12x_2 - 20x_3 - 64 = 0$. Hãy tính bán kính $r$ của đường tròn giao tuyến $(C) = (S_1) \\cap (S_2)$.',
        quickCheck: {
          placeholder: 'VD: 12',
          accept: ['12'],
          displayAnswer: '$12$'
        },
        hints: [
          'Khai triển $(S_1)$, trừ cho $(S_2)$ để tìm phương trình mặt phẳng đẳng phương $(P)$ chứa đường tròn giao tuyến $(C)$.',
          'Tính khoảng cách $d = d(I_1, P)$ từ tâm $I_1(1, 0, -2)$ của $(S_1)$ đến $(P)$, rồi áp dụng Pytago $r = \\sqrt{R_1^2 - d^2}$.'
        ],
        solution: '<p>Từ $(S_1)$ ta có tâm $I_1(1, 0, -2)$, bán kính $R_1 = 13$, và dạng khai triển:</p>' +
          '$$(S_1): x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_3 - 164 = 0.$$' +
          '<p>Lấy $(S_1) - (S_2) = 0$ cho phương trình mặt phẳng đẳng phương $(P)$ chứa đường tròn giao tuyến:</p>' +
          '$$(-2 + 10)x_1 + 12x_2 + (4 + 20)x_3 + (-164 + 64) = 0 \\iff 8x_1 + 12x_2 + 24x_3 - 100 = 0 \\iff 2x_1 + 3x_2 + 6x_3 - 25 = 0.$$' +
          '<p>Khoảng cách từ tâm $I_1(1, 0, -2)$ đến mặt phẳng $(P)$ là:</p>' +
          '$$d = d(I_1, P) = \\frac{|2\\cdot 1 + 3\\cdot 0 + 6\\cdot(-2) - 25|}{\\sqrt{2^2 + 3^2 + 6^2}} = \\frac{|-35|}{7} = 5.$$' +
          '<p>Do $d = 5 < R_1 = 13$, hai mặt cầu cắt nhau theo đường tròn có bán kính:</p>' +
          '$$r = \\sqrt{R_1^2 - d^2} = \\sqrt{13^2 - 5^2} = \\sqrt{169 - 25} = 12.$$'
      }
    ]
  };

  for (var k in extra) {
    if (Object.prototype.hasOwnProperty.call(extra, k)) {
      window.AfinApp.LESSON_EXERCISES[k] = (window.AfinApp.LESSON_EXERCISES[k] || []).concat(extra[k]);
    }
  }
})();
