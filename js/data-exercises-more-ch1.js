window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};

/* =========================================================
   CHƯƠNG I: BỔ SUNG 32 BÀI TẬP ĐA DẠNG MỚI (§1.1 - §1.8)
   4 bài/mục × 8 mục: truefalse, fillblank, mcq_mini, calc
   ========================================================= */

(function () {
  var extra = {
    '1.1': [
      {
        id: 'more-1.1-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bẫy số lượng điểm độc lập khi không có $3$ điểm thẳng hàng',
        source: 'Đúng / Sai bẫy thi',
        statement: '<p>Xét khẳng định sau: <em>"Trong không gian afin $\\mathbf{A}^3$, mọi hệ gồm $4$ điểm phân biệt đôi một và không có $3$ điểm nào thẳng hàng thì chắc chắn là một hệ điểm độc lập."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Điều kiện không có $3$ điểm thẳng hàng chỉ đảm bảo mọi tập con $3$ điểm độc lập.',
          'Thử xét $4$ đỉnh của một hình vuông nằm trong mặt phẳng $x_3 = 0$ của $\\mathbf{A}^3$.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Trong $\\mathbf{A}^3$, bốn điểm $A(0,0,0)$, $B(1,0,0)$, $C(1,1,0)$, $D(0,1,0)$ phân biệt đôi một và không có $3$ điểm nào thẳng hàng, nhưng chúng cùng nằm trong $2$-phẳng $x_3 = 0$ (đồng phẳng). Khi đó $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$ nên hệ $\\{\\overrightarrow{AB}, \\overrightarrow{AC}, \\overrightarrow{AD}\\}$ phụ thuộc tuyến tính, tức $4$ điểm này phụ thuộc.</p>'
      },
      {
        id: 'more-1.1-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Xác định tọa độ Đài Quan Sát trên Bản Đồ Cổ $\\mathbf{A}^3$',
        source: 'Điền khuyết nhanh',
        statement: '<p>Trên bản đồ quy hoạch Thành phố cổ trong $\\mathbf{A}^3$, hai tháp canh đặt tại $P(2, -1, 4)$ và $Q(5, 3, -2)$. Một đài quan sát $R$ thỏa mãn $\\overrightarrow{PR} + 2\\overrightarrow{QP} = \\vec{0}$ có tọa độ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (8,7,-8)',
          accept: ['(8,7,-8)', '8,7,-8'],
          displayAnswer: '$(8, 7, -8)$'
        },
        hints: [
          'Từ $\\overrightarrow{PR} + 2\\overrightarrow{QP} = \\vec{0}$, rút ra $\\overrightarrow{PR} = -2\\overrightarrow{QP} = 2\\overrightarrow{PQ}$.',
          'Tính $\\overrightarrow{PQ} = Q - P$ rồi cộng $2\\overrightarrow{PQ}$ vào tọa độ $P$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{PQ} = (5 - 2, \\; 3 - (-1), \\; -2 - 4) = (3, 4, -6)$.</p><p>Từ $\\overrightarrow{PR} + 2\\overrightarrow{QP} = \\vec{0} \\iff \\overrightarrow{PR} = 2\\overrightarrow{PQ} = (6, 8, -12)$, suy ra:</p>$$R = P + \\overrightarrow{PR} = (2 + 6, \\; -1 + 8, \\; 4 - 12) = (8, 7, -8).$$'
      },
      {
        id: 'more-1.1-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Nhận diện hệ thức vectơ suy ra hệ điểm phụ thuộc',
        source: 'Vận dụng nhanh',
        statement: '<p>Cho $4$ điểm $A_0, A_1, A_2, A_3$ trong $\\mathbf{A}^3$ và điểm $O$ bất kỳ. Hệ thức nào dưới đây <strong>chứng tỏ chắc chắn</strong> $4$ điểm $A_0, A_1, A_2, A_3$ phụ thuộc?</p>',
        options: [
          '$\\overrightarrow{OA_0} + \\overrightarrow{OA_1} + \\overrightarrow{OA_2} + \\overrightarrow{OA_3} = \\vec{0}$',
          '$2\\overrightarrow{OA_0} - 3\\overrightarrow{OA_1} + 5\\overrightarrow{OA_2} - 4\\overrightarrow{OA_3} = \\vec{0}$',
          '$\\overrightarrow{OA_0} + \\overrightarrow{OA_1} + \\overrightarrow{OA_2} = \\overrightarrow{OA_3}$',
          '$\\overrightarrow{A_0A_1} + \\overrightarrow{A_0A_2} + \\overrightarrow{A_0A_3} = \\overrightarrow{OA_0}$'
        ],
        answerIndex: 1,
        hints: [
          'Nhớ lại tiêu chuẩn điểm gốc tùy ý: $\\sum_{i=0}^3 \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ chỉ kéo theo tính phụ thuộc khi $\\sum_{i=0}^3 \\lambda_i = 0$ và các $\\lambda_i$ không đồng thời bằng $0$.'
        ],
        solution: '<p><strong>Đáp án đúng: B.</strong></p><p>Trong đẳng thức $2\\overrightarrow{OA_0} - 3\\overrightarrow{OA_1} + 5\\overrightarrow{OA_2} - 4\\overrightarrow{OA_3} = \\vec{0}$, tổng các hệ số là $2 - 3 + 5 - 4 = 0$ (và các hệ số đều khác $0$). Chèn điểm gốc $A_0$, ta được:</p>$$-3\\overrightarrow{A_0A_1} + 5\\overrightarrow{A_0A_2} - 4\\overrightarrow{A_0A_3} = \\vec{0},$$<p>chứng tỏ $\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3}$ phụ thuộc tuyến tính, nên $4$ điểm $A_0, A_1, A_2, A_3$ phụ thuộc. Các hệ thức còn lại đều có tổng hệ số khác $0$ hoặc phụ thuộc vào cách chọn $O$.</p>'
      },
      {
        id: 'more-1.1-4',
        format: 'calc',
        level: 'advanced',
        title: 'Kiểm tra đồng phẳng $4$ trụ đá Tháp Thiên Văn Cổ',
        source: 'Thực chiến Cổ Thành',
        statement: '<p>Trong không gian afin $\\mathbf{A}^3$, bốn trụ đá của Tháp Thiên Văn Cổ có tọa độ $B_0(1, 1, 2)$, $B_1(2, 0, 3)$, $B_2(0, 3, 1)$, $B_3(2, 1, k)$. Dùng tiêu chuẩn định thức bổ sung cột $1$, tìm giá trị $k$ để $4$ trụ đá cùng nằm trên một mặt phẳng (phụ thuộc afin).</p>',
        quickCheck: {
          placeholder: 'VD: 3',
          accept: ['3', 'k=3'],
          displayAnswer: '$k = 3$'
        },
        hints: [
          'Lập định thức $\\Delta$ cấp $4$ gồm $4$ hàng $(x_i, y_i, z_i, 1)$.',
          'Lấy hàng $1$ trừ vào các hàng $2, 3, 4$ rồi khai triển theo cột $4$ để giải $\\Delta = 0$.'
        ],
        solution: '<p>Theo tiêu chuẩn định thức bổ sung cột $1$, bốn điểm đồng phẳng (phụ thuộc) khi và chỉ khi:</p>$$\\Delta = \\det \\begin{pmatrix} 1 & 1 & 2 & 1 \\\\ 2 & 0 & 3 & 1 \\\\ 0 & 3 & 1 & 1 \\\\ 2 & 1 & k & 1 \\end{pmatrix} = 0.$$<p>Lấy hàng $1$ trừ lần lượt vào các hàng $2, 3, 4$ rồi khai triển theo cột cuối:</p>$$\\Delta = (-1)^{1+4} \\det \\begin{pmatrix} 1 & -1 & 1 \\\\ -1 & 2 & -1 \\\\ 1 & 0 & k - 2 \\end{pmatrix} = -\\bigl[1(2k - 4) + 1(-k + 2 + 1) + 1(-2)\\bigr] = -(k - 3).$$<p>Do đó $\\Delta = 0 \\iff 3 - k = 0 \\iff k = 3$. (Khi $k = 3$, $\\overrightarrow{B_0B_3} = (1, 0, 1) = 2\\overrightarrow{B_0B_1} + \\overrightarrow{B_0B_2}$.)</p>'
      }
    ],

    '1.2': [
      {
        id: 'more-1.2-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bẫy chuyển vị $C$ và $C^*$ trong công thức đổi mục tiêu',
        source: 'Đúng / Sai bẫy thi',
        statement: '<p>Theo quy ước của giáo trình Nguyễn Mộng Hy, ma trận chuyển $C$ từ cơ sở $\\{\\vec{e}_i\\}$ sang $\\{\\vec{e}\'_i\\}$ được lập bằng cách viết tọa độ các vectơ cơ sở mới $\\vec{e}\'_i$ theo <em>hàng</em>. Xét khẳng định:</p><p><em>"Công thức đổi tọa độ điểm từ mục tiêu $\\{O; \\vec{e}_i\\}$ sang $\\{O\'; \\vec{e}\'_i\\}$ (với gốc mới $O\'$ có tọa độ cột $[a_0]$) là $[x] = C[x\'] + [a_0]$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Thử thay điểm $E\'_1$ (có $[x\'] = (1, 0, \\dots, 0)^T$) vào công thức xem thu được cột $1$ hay hàng $1$ của $C$.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Vì ma trận $C$ viết tọa độ các vectơ cơ sở mới $\\vec{e}\'_i$ theo <em>hàng</em>, nên khi viết vectơ $\\overrightarrow{O\'X} = \\sum_{i=1}^n x\'_i \\vec{e}\'_i$ theo tọa độ cũ bằng phép nhân với cột $[x\']$, ta phải lấy chuyển vị $C^*$ (xếp các $\\vec{e}\'_i$ theo cột). Công thức đúng là $[x] = C^*[x\'] + [a_0]$.</p>'
      },
      {
        id: 'more-1.2-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Đọc nhanh tọa độ gốc mới trên Bản Đồ Cổ $\\mathbf{A}^2$',
        source: 'Điền khuyết nhanh',
        statement: '<p>Trên bản đồ Thành cổ trong $\\mathbf{A}^2$, công thức đổi từ mục tiêu cũ $\\mathscr{R}$ sang mục tiêu mới $\\mathscr{R}\'$ là $\\begin{cases} x_1 = 2x\'_1 - x\'_2 + 5 \\\\ x_2 = x\'_1 + 3x\'_2 - 2. \\end{cases}$ Tọa độ của gốc mới $O\'$ trong mục tiêu cũ $\\mathscr{R}$ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (5,-2)',
          accept: ['(5,-2)', '5,-2'],
          displayAnswer: '$O\'(5, -2)$'
        },
        hints: [
          'Trong mục tiêu mới $\\mathscr{R}\'$, gốc $O\'$ có tọa độ $(x\'_1, x\'_2) = (0, 0)$.'
        ],
        solution: '<p>Trong mục tiêu mới $\\mathscr{R}\'$, điểm gốc $O\'$ có tọa độ $(x\'_1, x\'_2) = (0, 0)$. Thay vào công thức đổi mục tiêu thu được $x_1 = 5$, $x_2 = -2$. Vậy $O\'(5, -2)$ trong $\\mathscr{R}$.</p>'
      },
      {
        id: 'more-1.2-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tìm tọa độ gốc cũ $O$ trong mục tiêu mới $\\mathscr{R}\'$',
        source: 'Vận dụng nhanh',
        statement: '<p>Trong $\\mathbf{A}^2$, cho phép đổi mục tiêu từ $\\mathscr{R} = \\{O; \\vec{e}_1, \\vec{e}_2\\}$ sang $\\mathscr{R}\' = \\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$ bởi công thức $\\begin{cases} x_1 = x\'_1 + 2x\'_2 + 4 \\\\ x_2 = 3x\'_1 + 5x\'_2 + 7. \\end{cases}$ Tọa độ của gốc cũ $O$ trong mục tiêu mới $\\mathscr{R}\'$ là:</p>',
        options: [
          '$(4, 7)$',
          '$(-4, -7)$',
          '$(6, -5)$',
          '$(-6, 5)$'
        ],
        answerIndex: 2,
        hints: [
          'Gốc cũ $O$ có tọa độ trong $\\mathscr{R}$ là $(x_1, x_2) = (0, 0)$.',
          'Thay $x_1 = 0, x_2 = 0$ vào công thức để giải hệ tìm $(x\'_1, x\'_2)$.'
        ],
        solution: '<p><strong>Đáp án đúng: C.</strong></p><p>Thay tọa độ $(x_1, x_2) = (0, 0)$ của gốc cũ $O$ vào công thức đổi mục tiêu:</p>$$\\begin{cases} x\'_1 + 2x\'_2 + 4 = 0 \\\\ 3x\'_1 + 5x\'_2 + 7 = 0 \\end{cases} \\iff \\begin{cases} 3x\'_1 + 6x\'_2 = -12 \\\\ 3x\'_1 + 5x\'_2 = -7 \\end{cases} \\iff \\begin{cases} x\'_2 = -5 \\\\ x\'_1 = 6. \\end{cases}$$<p>Vậy gốc cũ $O$ có tọa độ $(6, -5)$ trong mục tiêu mới $\\mathscr{R}\'$.</p>'
      },
      {
        id: 'more-1.2-4',
        format: 'calc',
        level: 'advanced',
        title: 'Định vị đá khóa vòm trong hệ quy chiếu Cổng Thành $\\mathbf{A}^2$',
        source: 'Thực chiến Cổ Thành',
        statement: '<p>Trong mặt phẳng bản đồ $\\mathbf{A}^2$ (mục tiêu $\\mathscr{R}$), cổng thành hình bình hành $ABCD$ có $A(1, 2)$, $B(3, 5)$, $D(0, 4)$. Các kiến trúc sư cổ thiết lập mục tiêu mới gắn với cổng thành là $\\mathscr{R}\' = \\{A; \\overrightarrow{AB}, \\overrightarrow{AD}\\}$. Một viên đá khóa vòm $K$ có tọa độ trong $\\mathscr{R}$ là $(4, 10)$. Biết tọa độ của $K$ trong $\\mathscr{R}\'$ là $(x\'_1, x\'_2)$, hãy tính tổng $x\'_1 + x\'_2$.</p>',
        quickCheck: {
          placeholder: 'VD: 3',
          accept: ['3'],
          displayAnswer: '$x\'_1 + x\'_2 = 3$ (vì $K(2, 1)$ trong $\\mathscr{R}\'$)'
        },
        hints: [
          'Tính $\\vec{e}\'_1 = \\overrightarrow{AB} = (2, 3)$, $\\vec{e}\'_2 = \\overrightarrow{AD} = (-1, 2)$ và $\\overrightarrow{AK} = (3, 8)$.',
          'Giải hệ $x\'_1\\vec{e}\'_1 + x\'_2\\vec{e}\'_2 = \\overrightarrow{AK}$ tìm $x\'_1, x\'_2$.'
        ],
        solution: '<p><strong>Bước 1:</strong> Tính các vectơ cơ sở mới và vectơ $\\overrightarrow{AK}$:</p>$$\\vec{e}\'_1 = \\overrightarrow{AB} = (2, 3), \\qquad \\vec{e}\'_2 = \\overrightarrow{AD} = (-1, 2), \\qquad \\overrightarrow{AK} = (4 - 1, \\; 10 - 2) = (3, 8).$$<p><strong>Bước 2:</strong> Giải phương trình $\\overrightarrow{AK} = x\'_1\\vec{e}\'_1 + x\'_2\\vec{e}\'_2$:</p>$$\\begin{cases} 2x\'_1 - x\'_2 = 3 \\\\ 3x\'_1 + 2x\'_2 = 8 \\end{cases} \\iff \\begin{cases} x\'_2 = 2x\'_1 - 3 \\\\ 3x\'_1 + 2(2x\'_1 - 3) = 8 \\end{cases} \\iff \\begin{cases} 7x\'_1 = 14 \\implies x\'_1 = 2 \\\\ x\'_2 = 1. \\end{cases}$$<p>Vậy $K(2, 1)$ trong $\\mathscr{R}\'$, suy ra $x\'_1 + x\'_2 = 2 + 1 = 3$.</p>'
      }
    ],

    '1.3': [
      {
        id: 'more-1.3-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Hai $2$-phẳng có phương bù nhau trong $\\mathbf{A}^4$ luôn cắt nhau',
        source: 'Đúng / Sai bẫy thi',
        statement: '<p>Xét khẳng định sau: <em>"Trong không gian afin $\\mathbf{A}^4$, nếu hai $2$-phẳng $\\alpha$ và $\\beta$ có các không gian vectơ chỉ phương thỏa mãn $\\overline{\\alpha} \\cap \\overline{\\beta} = \\{\\vec{0}\\}$, thì $\\alpha$ và $\\beta$ chắc chắn cắt nhau tại một điểm duy nhất (không thể chéo nhau)."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: true,
        hints: [
          'Áp dụng công thức Grassmann cho hai không gian con $2$-chiều $\\overline{\\alpha}, \\overline{\\beta}$ trong $\\mathbf{V}^4$.',
          'Nhớ tiêu chuẩn cắt nhau: $\\alpha \\cap \\beta \\neq \\varnothing \\iff \\overrightarrow{AB} \\in \\overline{\\alpha} + \\overline{\\beta}$ ($A \\in \\alpha, B \\in \\beta$).'
        ],
        solution: '<p><strong>Đáp án: Đúng.</strong></p><p>Vì $\\dim \\overline{\\alpha} = \\dim \\overline{\\beta} = 2$ và $\\overline{\\alpha} \\cap \\overline{\\beta} = \\{\\vec{0}\\}$, theo công thức Grassmann:</p>$$\\dim(\\overline{\\alpha} + \\overline{\\beta}) = 2 + 2 - 0 = 4 = \\dim \\mathbf{V}^4 \\implies \\overline{\\alpha} + \\overline{\\beta} = \\mathbf{V}^4.$$<p>Với $A \\in \\alpha$ và $B \\in \\beta$ tùy ý, vectơ $\\overrightarrow{AB}$ đương nhiên thuộc $\\mathbf{V}^4 = \\overline{\\alpha} + \\overline{\\beta}$, nên $\\alpha \\cap \\beta \\neq \\varnothing$. Hơn nữa $\\dim(\\alpha \\cap \\beta) = \\dim(\\overline{\\alpha} \\cap \\overline{\\beta}) = 0$, tức hai $2$-phẳng cắt nhau tại đúng một điểm duy nhất.</p>'
      },
      {
        id: 'more-1.3-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Số chiều giao của hai tường thành siêu phẳng trong $\\mathbf{A}^5$',
        source: 'Điền khuyết nhanh',
        statement: '<p>Trên bản đồ nhiều chiều của Kinh Thành Cổ trong $\\mathbf{A}^5$, hai tường thành là hai siêu phẳng phân biệt $(H_1)$ và $(H_2)$ cắt nhau. Số chiều của phẳng giao $(H_1) \\cap (H_2)$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: 3',
          accept: ['3'],
          displayAnswer: '$3$'
        },
        hints: [
          'Mỗi siêu phẳng trong $\\mathbf{A}^5$ có số chiều bằng $5 - 1 = 4$.',
          'Vì $(H_1) \\neq (H_2)$ và $(H_1) \\cap (H_2) \\neq \\varnothing$ nên $\\dim(H_1 + H_2) = 5$.'
        ],
        solution: '<p>Mỗi siêu phẳng trong $\\mathbf{A}^5$ có số chiều bằng $4$. Vì hai siêu phẳng $(H_1), (H_2)$ phân biệt và cắt nhau nên phẳng tổng $(H_1) + (H_2)$ chứa chặt $(H_1)$, suy ra $\\dim(H_1 + H_2) = 5$. Theo công thức số chiều:</p>$$\\dim(H_1 \\cap H_2) = \\dim H_1 + \\dim H_2 - \\dim(H_1 + H_2) = 4 + 4 - 5 = 3.$$'
      },
      {
        id: 'more-1.3-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tìm tham số để đường thẳng song song chặt với siêu phẳng trong $\\mathbf{A}^4$',
        source: 'Vận dụng nhanh',
        statement: '<p>Trong $\\mathbf{A}^4$, cho đường thẳng $d$ đi qua $M(1, 0, -1, 2)$ có vectơ chỉ phương $\\vec{u} = (2, m, -1, 3)$ và siêu phẳng $(H): x_1 + 2x_2 - 3x_3 + x_4 - 5 = 0$. Với giá trị nào của $m$ thì $d$ <strong>song song chặt</strong> với $(H)$ (tức $\\vec{u} \\in \\overline{H}$ và $d \\cap H = \\varnothing$)?</p>',
        options: [
          '$m = 4$',
          '$m = -4$',
          '$m = -2$',
          'Không tồn tại $m$ vì $M \\in (H)$'
        ],
        answerIndex: 1,
        hints: [
          'Kiểm tra xem $M(1, 0, -1, 2)$ có thuộc $(H)$ hay không.',
          'Điều kiện $\\vec{u} \\in \\overline{H}$ là $1(2) + 2(m) - 3(-1) + 1(3) = 0$.'
        ],
        solution: '<p><strong>Đáp án đúng: B.</strong></p><p>Thay $M(1, 0, -1, 2)$ vào vế trái của $(H)$: $1 + 2(0) - 3(-1) + 2 - 5 = 1 \\neq 0$, nên $M \\notin (H)$.</p><p>Đường thẳng $d$ song song với $(H)$ khi và chỉ khi $\\vec{u} = (2, m, -1, 3)$ thuộc không gian chỉ phương $\\overline{H}: x_1 + 2x_2 - 3x_3 + x_4 = 0$, tức là:</p>$$2 + 2m + 3 + 3 = 0 \\iff 2m + 8 = 0 \\iff m = -4.$$'
      },
      {
        id: 'more-1.3-4',
        format: 'calc',
        level: 'advanced',
        title: 'Giao điểm tia sáng Tháp Thiên Văn với Mái Phẳng trong $\\mathbf{A}^4$',
        source: 'Thực chiến Cổ Thành',
        statement: '<p>Trong không gian mô phỏng $\\mathbf{A}^4$ của Tháp Thiên Văn Cổ, tia sáng truyền theo đường thẳng $d$ đi qua hai điểm $A(1, 2, 0, -1)$ và $B(2, 1, 2, 1)$, chiếu tới mặt phẳng ($2$-phẳng) mái vòm $(P)$ cho bởi hệ:</p>$$\\begin{cases} x_1 + 2x_2 - x_3 + x_4 = 2 \\\\ 2x_1 + x_2 + x_3 - x_4 = 7. \\end{cases}$$<p>Biết $d$ cắt $(P)$ tại điểm duy nhất $I(x_1, x_2, x_3, x_4)$. Tính tổng các tọa độ $S = x_1 + x_2 + x_3 + x_4$ của giao điểm $I$.</p>',
        quickCheck: {
          placeholder: 'VD: 10',
          accept: ['10', 'S=10'],
          displayAnswer: '$S = 10$ (giao điểm $I(3, 0, 4, 3)$)'
        },
        hints: [
          'Lập phương trình tham số của $d$ qua $A$ với vectơ chỉ phương $\\overrightarrow{AB} = (1, -1, 2, 2)$.',
          'Thế tọa độ theo $t$ vào hệ phương trình của $(P)$ để giải tìm $t$, từ đó suy ra $I$.'
        ],
        solution: '<p><strong>Bước 1:</strong> Tính $\\overrightarrow{AB} = (1, -1, 2, 2)$, phương trình tham số của $d$ là:</p>$$\\begin{cases} x_1 = 1 + t \\\\ x_2 = 2 - t \\\\ x_3 = 2t \\\\ x_4 = -1 + 2t. \\end{cases}$$<p><strong>Bước 2:</strong> Thế vào hệ phương trình của $(P)$:</p>$$\\begin{cases} (1 + t) + 2(2 - t) - 2t + (-1 + 2t) = 2 \\\\ 2(1 + t) + (2 - t) + 2t - (-1 + 2t) = 7 \\end{cases} \\iff \\begin{cases} 4 - t = 2 \\\\ 5 + t = 7 \\end{cases} \\iff t = 2.$$<p><strong>Bước 3:</strong> Thay $t = 2$ vào phương trình của $d$ ta được giao điểm duy nhất $I(3, 0, 4, 3)$. Tổng các tọa độ là $S = 3 + 0 + 4 + 3 = 10$.</p>'
      }
    ],

    '1.4': [
      {
        id: 'more-1.4-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Ánh xạ afin tổng quát có bảo toàn tâm tỉ cự không?',
        source: 'Đúng / Sai bẫy thi',
        statement: '<p>Xét khẳng định sau: <em>"Mọi ánh xạ afin $f: \\mathbf{A}^n \\to \\mathbf{A}\'^k$ (kể cả khi $f$ không phải là song ánh) đều bảo toàn tâm tỉ cự: nếu $G$ là tâm tỉ cự của hệ $\\{(A_i, \\alpha_i)\\}_{i=0}^m$ ($\\sum_{i=0}^m \\alpha_i \\neq 0$) thì $f(G)$ là tâm tỉ cự của hệ $\\{(f(A_i), \\alpha_i)\\}_{i=0}^m$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: true,
        hints: [
          'Tác động ánh xạ tuyến tính liên kết $\\varphi$ của $f$ vào hai vế của đẳng thức $\\sum_{i=0}^m \\alpha_i \\overrightarrow{GA_i} = \\vec{0}$.'
        ],
        solution: '<p><strong>Đáp án: Đúng.</strong></p><p>Gọi $\\varphi: \\mathbf{V}^n \\to \\mathbf{V}\'^k$ là ánh xạ tuyến tính liên kết với $f$. Từ $\\sum_{i=0}^m \\alpha_i \\overrightarrow{GA_i} = \\vec{0}$, tác động $\\varphi$ vào hai vế và dùng tính tuyến tính:</p>$$\\vec{0} = \\varphi\\left(\\sum_{i=0}^{m} \\alpha_i \\overrightarrow{GA_i}\\right) = \\sum_{i=0}^{m} \\alpha_i \\varphi(\\overrightarrow{GA_i}) = \\sum_{i=0}^{m} \\alpha_i \\overrightarrow{f(G)f(A_i)}.$$<p>Vì $\\sum_{i=0}^m \\alpha_i \\neq 0$ nên $f(G)$ chính là tâm tỉ cự của hệ $\\{(f(A_i), \\alpha_i)\\}_{i=0}^m$. Tính chất này đúng với mọi ánh xạ afin, không đòi hỏi tính song ánh.</p>'
      },
      {
        id: 'more-1.4-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tính bất biến của tâm tỉ cự khi nhân tỉ lệ bộ hệ số',
        source: 'Điền khuyết nhanh',
        statement: '<p>Trong $\\mathbf{A}^3$, $G$ là tâm tỉ cự của hệ $\\{(A, -4), (B, 6), (C, 2)\\}$. Nếu ta biểu diễn $G$ dưới dạng tâm tỉ cự của hệ $\\{(A, 2), (B, k), (C, -1)\\}$ thì giá trị của $k$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: -3',
          accept: ['-3', 'k=-3'],
          displayAnswer: '$k = -3$'
        },
        hints: [
          'Tâm tỉ cự không thay đổi nếu ta nhân đồng thời tất cả các hệ số với cùng một hằng số $c \\neq 0$.',
          'So sánh hệ số của $A$ (từ $-4$ thành $2$) và của $C$ (từ $2$ thành $-1$) để tìm $c$.'
        ],
        solution: '<p>Nhân đồng thời bộ hệ số $(-4, 6, 2)$ với $c = -\\frac{1}{2} \\neq 0$ ta thu được bộ hệ số mới $(2, -3, -1)$ có tổng bằng $-2 \\neq 0$, cho cùng tâm tỉ cự $G$. Vậy $k = -3$.</p>'
      },
      {
        id: 'more-1.4-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Quy tắc kết hợp tâm tỉ cự với trọng tâm mặt tứ diện',
        source: 'Vận dụng nhanh',
        statement: '<p>Cho tứ diện $ABCD$ trong $\\mathbf{A}^3$. Gọi $G_1$ là trọng tâm tam giác $BCD$, và $G$ là trọng tâm của tứ diện $ABCD$. Dùng quy tắc kết hợp tâm tỉ cự, khẳng định nào sau đây đúng?</p>',
        options: [
          '$\\overrightarrow{GA} + 3\\overrightarrow{GG_1} = \\vec{0}$',
          '$\\overrightarrow{GA} + 2\\overrightarrow{GG_1} = \\vec{0}$',
          '$3\\overrightarrow{GA} + \\overrightarrow{GG_1} = \\vec{0}$',
          '$\\overrightarrow{GA} - 3\\overrightarrow{GG_1} = \\vec{0}$'
        ],
        answerIndex: 0,
        hints: [
          'Trọng tâm $G$ là tâm tỉ cự của $\\{(A, 1), (B, 1), (C, 1), (D, 1)\\}$.',
          'Gộp $(B, 1), (C, 1), (D, 1)$ thành $(G_1, 3)$.'
        ],
        solution: '<p><strong>Đáp án đúng: A.</strong></p><p>Vì $G_1$ là trọng tâm $\\triangle BCD$ nên $G_1$ là tâm tỉ cự của $\\{(B, 1), (C, 1), (D, 1)\\}$ (tổng hệ số bằng $3$). Theo quy tắc kết hợp tâm tỉ cự, $G$ là tâm tỉ cự của $\\{(A, 1), (G_1, 3)\\}$, tức là:</p>$$1\\cdot\\overrightarrow{GA} + 3\\cdot\\overrightarrow{GG_1} = \\vec{0} \\iff \\overrightarrow{GA} + 3\\overrightarrow{GG_1} = \\vec{0}.$$'
      },
      {
        id: 'more-1.4-4',
        format: 'calc',
        level: 'advanced',
        title: 'Điểm cân bằng khối lượng của Vòm Cổng Tứ Diện Cổ',
        source: 'Thực chiến Cổ Thành',
        statement: '<p>Kiến trúc sư thiết kế vòm trần hình tứ diện $ABCD$ trong $\\mathbf{A}^3$ với $A(0, 0, 2)$, $B(2, 2, -2)$, $C(0, 4, 2)$, $D(3, 1, 4)$. Tại các đỉnh gắn các khối đá có trọng số: $(A, 2)$, $(B, 1)$, $(C, 3)$, $(D, m)$ (với $m \\neq -6$). Biết điểm cân bằng (tâm tỉ cự $G$) của hệ nằm trên mặt phẳng $x_3 = 2$. Tìm giá trị của $m$.</p>',
        quickCheck: {
          placeholder: 'VD: 2',
          accept: ['2', 'm=2'],
          displayAnswer: '$m = 2$ (tâm tỉ cự $G(1, 2, 2)$)'
        },
        hints: [
          'Áp dụng công thức tọa độ thứ $3$ của tâm tỉ cự: $x_3(G) = \\frac{2x_3(A) + 1x_3(B) + 3x_3(C) + mx_3(D)}{2 + 1 + 3 + m}$.',
          'Giải phương trình $x_3(G) = 2$.'
        ],
        solution: '<p>Tổng các hệ số là $S = 2 + 1 + 3 + m = 6 + m \\neq 0$. Tọa độ thứ $3$ của tâm tỉ cự $G$ là:</p>$$x_3(G) = \\frac{2(2) + 1(-2) + 3(2) + m(4)}{6 + m} = \\frac{8 + 4m}{6 + m}.$$<p>Theo giả thiết $x_3(G) = 2$, ta có:</p>$$\\frac{8 + 4m}{6 + m} = 2 \\iff 8 + 4m = 12 + 2m \\iff 2m = 4 \\iff m = 2.$$<p><em>(Kiểm tra: với $m = 2$, tổng hệ số bằng $8$ và $G(1, 2, 2)$ thực sự nằm trên mặt phẳng $x_3 = 2$.)</em></p>'
      }
    ],

    '1.5': [
      {
        id: 'more-1.5-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bẫy dấu của tỉ số đơn $(MPQ)$ khi $M$ nằm ngoài đoạn $PQ$',
        source: 'Đúng / Sai bẫy thi',
        statement: '<p>Xét khẳng định sau: <em>"Cho ba điểm phân biệt $M, P, Q$ thẳng hàng. Nếu điểm $M$ nằm bên ngoài đoạn thẳng $PQ$ thì tỉ số đơn $(MPQ) < 0$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Nhắc lại định nghĩa: $(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$.',
          'Xét hướng của hai vectơ $\\overrightarrow{MP}$ và $\\overrightarrow{MQ}$ khi $M$ nằm ngoài đoạn $PQ$.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Theo định nghĩa, $(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$. Khi $M$ nằm <em>bên ngoài</em> đoạn thẳng $PQ$, hai vectơ $\\overrightarrow{MP}$ và $\\overrightarrow{MQ}$ <strong>cùng hướng</strong> nên $(MPQ) > 0$ (và $(MPQ) \\neq 1$). Chỉ khi $M$ nằm <em>bên trong</em> đoạn thẳng $PQ$ thì $\\overrightarrow{MP}, \\overrightarrow{MQ}$ mới ngược hướng và cho $(MPQ) < 0$.</p>'
      },
      {
        id: 'more-1.5-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Đếm số đỉnh của hình hộp $5$-chiều',
        source: 'Điền khuyết nhanh',
        statement: '<p>Trong không gian afin $\\mathbf{A}^6$, xét hình hộp $5$-chiều $H(P_0, P_1, P_2, P_3, P_4, P_5)$. Tổng số đỉnh (tức các mặt bên $0$-chiều) của hình hộp này là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: 32',
          accept: ['32'],
          displayAnswer: '$32$ đỉnh ($2^5$)'
        },
        hints: [
          'Mỗi đỉnh của $m$-hộp ứng với một bộ tham số $(\\varepsilon_1, \\dots, \\varepsilon_m) \\in \\{0, 1\\}^m$.'
        ],
        solution: '<p>Hình hộp $m$-chiều có $2^m$ đỉnh (ứng với $2^m$ cách chọn các tham số $\\lambda_i \\in \\{0, 1\\}$). Với $m = 5$, số đỉnh là $2^5 = 32$.</p>'
      },
      {
        id: 'more-1.5-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Tính chất đóng của tập lồi qua các phép toán tập hợp',
        source: 'Vận dụng nhanh',
        statement: '<p>Trong không gian afin $\\mathbf{A}^n$, cho hai tập lồi $K_1$ và $K_2$ đều khác rỗng. Khẳng định nào sau đây <strong>luôn đúng</strong>?</p>',
        options: [
          'Hợp $K_1 \\cup K_2$ luôn là một tập lồi.',
          'Giao $K_1 \\cap K_2$ luôn là một tập lồi (quy ước $\\varnothing$ là tập lồi).',
          'Hiệu $K_1 \\setminus K_2$ luôn là một tập lồi.',
          'Mọi mặt bên $k$-chiều của một $m$-đơn hình không phải là tập lồi.'
        ],
        answerIndex: 1,
        hints: [
          'Nếu $X, Y \\in K_1 \\cap K_2$ thì đoạn thẳng $XY$ có đồng thời nằm trong $K_1$ và $K_2$ không?'
        ],
        solution: '<p><strong>Đáp án đúng: B.</strong></p><p>Nếu $K_1 \\cap K_2 = \\varnothing$ thì theo quy ước đó là tập lồi. Nếu $X, Y \\in K_1 \\cap K_2$, vì $K_1$ và $K_2$ đều lồi nên đoạn thẳng $XY \\subset K_1$ và $XY \\subset K_2$, suy ra $XY \\subset K_1 \\cap K_2$. Ngược lại, hợp hoặc hiệu của hai tập lồi nói chung không lồi (ví dụ hợp hai đoạn thẳng rời nhau hoặc hình tròn khoét lỗ tròn bên trong).</p>'
      },
      {
        id: 'more-1.5-4',
        format: 'calc',
        level: 'advanced',
        title: 'Định vị tháp canh trong Tứ Diện Phòng Thủ ($3$-đơn hình)',
        source: 'Thực chiến Cổ Thành',
        statement: '<p>Trên bản đồ $\\mathbf{A}^3$ của Thành Cổ, vùng phòng thủ là $3$-đơn hình $S(A_0, A_1, A_2, A_3)$ với $A_0(0, 0, 0)$, $A_1(6, 0, 0)$, $A_2(0, 6, 0)$, $A_3(0, 0, 6)$. Một tháp canh đặt tại điểm $M(1, 2, c)$. Tìm giá trị lớn nhất của $c$ sao cho tháp canh $M$ thuộc $3$-đơn hình $S(A_0, A_1, A_2, A_3)$.</p>',
        quickCheck: {
          placeholder: 'VD: 3',
          accept: ['3', 'c=3'],
          displayAnswer: '$c_{\\max} = 3$'
        },
        hints: [
          'Viết $M = \\lambda_0 A_0 + \\lambda_1 A_1 + \\lambda_2 A_2 + \\lambda_3 A_3$ với $\\lambda_i \\ge 0$ và $\\sum_{i=0}^3 \\lambda_i = 1$.',
          'Tính trực tiếp $\\lambda_1, \\lambda_2, \\lambda_3$ theo $c$, rồi dùng điều kiện $\\lambda_0 \\ge 0$.'
        ],
        solution: '<p>Điểm $M(1, 2, c) \\in S(A_0, A_1, A_2, A_3)$ khi và chỉ khi tồn tại $\\lambda_0, \\lambda_1, \\lambda_2, \\lambda_3 \\ge 0$ có tổng bằng $1$ sao cho:</p>$$(1, 2, c) = \\lambda_0(0,0,0) + \\lambda_1(6,0,0) + \\lambda_2(0,6,0) + \\lambda_3(0,0,6) \\implies \\lambda_1 = \\frac{1}{6}, \\; \\lambda_2 = \\frac{1}{3}, \\; \\lambda_3 = \\frac{c}{6}.$$<p>Từ $\\sum_{i=0}^3 \\lambda_i = 1$ suy ra $\\lambda_0 = 1 - \\frac{1}{6} - \\frac{2}{6} - \\frac{c}{6} = \\frac{3 - c}{6}$.</p><p>Điều kiện $\\lambda_i \\ge 0$ tương đương với $\\frac{c}{6} \\ge 0$ và $\\frac{3 - c}{6} \\ge 0$, tức $0 \\le c \\le 3$. Vậy giá trị lớn nhất của $c$ là $3$.</p>'
      }
    ],

    '1.6': [
      {
        id: 'more-1.6-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bẫy điều kiện $3$ điểm ảnh trong phép biến đổi afin ở $\\mathbf{A}^2$',
        source: 'Đúng / Sai bẫy thi',
        statement: '<p>Xét khẳng định sau: <em>"Trong $\\mathbf{A}^2$, cho $3$ điểm không thẳng hàng $A, B, C$ và $3$ điểm $A\'(1, 2), B\'(3, 4), C\'(5, 6)$. Tồn tại ít nhất một phép biến đổi afin $f: \\mathbf{A}^2 \\to \\mathbf{A}^2$ biến $A \\mapsto A\', B \\mapsto B\', C \\mapsto C\'$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Kiểm tra xem $A\', B\', C\'$ có độc lập (không thẳng hàng) hay không.',
          'Một phép biến đổi afin (song ánh) có thể biến $3$ điểm không thẳng hàng thành $3$ điểm thẳng hàng được không?'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Ta có $\\overrightarrow{A\'B\'} = (2, 2)$ và $\\overrightarrow{A\'C\'} = (4, 4) = 2\\overrightarrow{A\'B\'}$, nên ba điểm $A\', B\', C\'$ <strong>thẳng hàng</strong> (phụ thuộc). Mặc dù tồn tại duy nhất một <em>ánh xạ afin</em> biến $A \\mapsto A\', B \\mapsto B\', C \\mapsto C\'$, ánh xạ đó bị suy biến (hạng bằng $1 < 2$, không là song ánh) nên <em>không phải phép biến đổi afin</em>.</p>'
      },
      {
        id: 'more-1.6-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tìm tạo ảnh qua phép biến đổi afin trên Bản Đồ Cổ',
        source: 'Điền khuyết nhanh',
        statement: '<p>Trên bản đồ $\\mathbf{A}^2$, phép biến đổi afin $f$ biến mỗi điểm $M(x_1, x_2)$ thành $M\'(x\'_1, x\'_2)$ theo công thức $\\begin{cases} x\'_1 = 2x_1 - x_2 + 1 \\\\ x\'_2 = x_1 - x_2 + 3. \\end{cases}$ Điểm gốc $M$ có ảnh là $M\'(4, 5)$ có tọa độ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (1,-1)',
          accept: ['(1,-1)', '1,-1'],
          displayAnswer: '$M(1, -1)$'
        },
        hints: [
          'Thay $x\'_1 = 4, x\'_2 = 5$ vào phương trình của $f$ rồi giải hệ tìm $(x_1, x_2)$.'
        ],
        solution: '<p>Thay $(x\'_1, x\'_2) = (4, 5)$ vào hệ phương trình của $f$:</p>$$\\begin{cases} 2x_1 - x_2 + 1 = 4 \\\\ x_1 - x_2 + 3 = 5 \\end{cases} \\iff \\begin{cases} 2x_1 - x_2 = 3 \\\\ x_1 - x_2 = 2. \\end{cases}$$<p>Trừ hai phương trình theo vế được $x_1 = 1$, suy ra $x_2 = -1$. Vậy $M(1, -1)$.</p>'
      },
      {
        id: 'more-1.6-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Ma trận liên kết của hợp thành hai phép biến đổi afin',
        source: 'Vận dụng nhanh',
        statement: '<p>Trong $\\mathbf{A}^2$, cho hai phép biến đổi afin $f$ và $g$ lần lượt có ma trận tuyến tính liên kết là $B_f = \\begin{pmatrix} 1 & 2 \\\\ 0 & -1 \\end{pmatrix}$ và $B_g = \\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$ (theo phương trình cột $[x\'] = B[x] + [b]$). Ma trận tuyến tính liên kết của phép hợp thành $g \\circ f$ là:</p>',
        options: [
          '$\\begin{pmatrix} 4 & 5 \\\\ -1 & -3 \\end{pmatrix}$',
          '$\\begin{pmatrix} 2 & 5 \\\\ 1 & -1 \\end{pmatrix}$',
          '$\\begin{pmatrix} 3 & 1 \\\\ 1 & 2 \\end{pmatrix}$',
          '$\\begin{pmatrix} 2 & -1 \\\\ 5 & -1 \\end{pmatrix}$'
        ],
        answerIndex: 1,
        hints: [
          'Ánh xạ tuyến tính liên kết của $g \\circ f$ là $\\psi \\circ \\varphi$, ứng với tích ma trận $B_g B_f$ (chú ý thứ tự từ phải sang trái).'
        ],
        solution: '<p><strong>Đáp án đúng: B.</strong></p><p>Với $(g \\circ f)(M) = g(f(M))$, phương trình cột cho $[x\'\'] = B_g(B_f[x] + [b_f]) + [b_g] = (B_g B_f)[x] + (B_g[b_f] + [b_g])$. Ta tính:</p>$$B_g B_f = \\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}\\begin{pmatrix} 1 & 2 \\\\ 0 & -1 \\end{pmatrix} = \\begin{pmatrix} 2 & 5 \\\\ 1 & -1 \\end{pmatrix}.$$'
      },
      {
        id: 'more-1.6-4',
        format: 'calc',
        level: 'advanced',
        title: 'Phục chế Quảng Trường trên Bản Đồ Bị Biến Dạng Afin',
        source: 'Thực chiến Cổ Thành',
        statement: '<p>Một bản đồ cổ bị kéo dãn và trượt nghiêng theo phép biến đổi afin $f: \\mathbf{A}^2 \\to \\mathbf{A}^2$ có phương trình:</p>$$\\begin{cases} x\'_1 = 3x_1 + x_2 - 2 \\\\ x\'_2 = x_1 + 2x_2 + 1. \\end{cases}$$<p>Trên bản đồ gốc, quảng trường là tam giác $ABC$ có giá trị $\\frac{1}{2}|\\det(\\overrightarrow{AB}, \\overrightarrow{AC})| = 4$. Gọi $A\' = f(A), B\' = f(B), C\' = f(C)$ là ảnh trên bản đồ mới. Tính giá trị $\\frac{1}{2}|\\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'})|$.</p>',
        quickCheck: {
          placeholder: 'VD: 20',
          accept: ['20'],
          displayAnswer: '$20$'
        },
        hints: [
          'Viết ma trận $B$ của $f$, khi đó $\\overrightarrow{A\'B\'} = B\\overrightarrow{AB}$ và $\\overrightarrow{A\'C\'} = B\\overrightarrow{AC}$.',
          'Áp dụng công thức $\\det(B\\vec{u}, B\\vec{v}) = (\\det B)\\cdot\\det(\\vec{u}, \\vec{v})$.'
        ],
        solution: '<p><strong>Bước 1:</strong> Ma trận tuyến tính liên kết của $f$ là $B = \\begin{pmatrix} 3 & 1 \\\\ 1 & 2 \\end{pmatrix}$, có định thức $\\det B = 3\\cdot 2 - 1\\cdot 1 = 5$.</p><p><strong>Bước 2:</strong> Vì $\\overrightarrow{A\'B\'} = B\\overrightarrow{AB}$ và $\\overrightarrow{A\'C\'} = B\\overrightarrow{AC}$ (xếp theo cột), ta có:</p>$$\\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}) = \\det B \\cdot \\det(\\overrightarrow{AB}, \\overrightarrow{AC}).$$<p>Do đó:</p>$$\\frac{1}{2}|\\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'})| = |\\det B| \\cdot \\frac{1}{2}|\\det(\\overrightarrow{AB}, \\overrightarrow{AC})| = 5 \\cdot 4 = 20.$$'
      }
    ],

    '1.7': [
      {
        id: 'more-1.7-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Bẫy bất biến afin: Hình bình hành vs Hình thoi',
        source: 'Đúng / Sai bẫy thi',
        statement: '<p>Xét khẳng định sau: <em>"Trong mặt phẳng afin $\\mathbf{A}^2$, tính chất \'tứ giác là hình bình hành\' và tính chất \'tứ giác là hình thoi\' đều là các bất biến của nhóm afin $\\mathscr{A}^2$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Kiểm tra định nghĩa hình bình hành ($\\overrightarrow{AB} = \\overrightarrow{DC}$) và hình thoi ($AB = BC$) xem có dùng đến độ dài hay không.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Tính chất <em>hình bình hành</em> ($\\overrightarrow{AB} = \\overrightarrow{DC}$) là bất biến afin vì chỉ liên quan đến sự bằng nhau của hai vectơ (và tính song song). Tuy nhiên, <em>hình thoi</em> đòi hỏi $AB = BC$ (bằng nhau về độ dài trên hai phương không song song); phép biến đổi afin có thể co dãn theo hai trục với hệ số khác nhau nên biến hình thoi thành hình bình hành thường. Vì vậy hình thoi không phải bất biến afin.</p>'
      },
      {
        id: 'more-1.7-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Vectơ tịnh tiến sinh bởi hợp thành hai phép vị tự',
        source: 'Điền khuyết nhanh',
        statement: '<p>Trong $\\mathbf{A}^2$, xét phép vị tự $h_1$ tâm $I_1(0, 0)$ tỉ số $k_1 = 3$ và phép vị tự $h_2$ tâm $I_2(3, 0)$ tỉ số $k_2 = \\frac{1}{3}$. Hợp thành $f = h_2 \\circ h_1$ là một phép tịnh tiến theo vectơ $\\vec{u} =$ [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (2,0)',
          accept: ['(2,0)', '2,0'],
          displayAnswer: '$\\vec{u} = (2, 0)$'
        },
        hints: [
          'Tính tọa độ ảnh $f(x_1, x_2) = h_2(h_1(x_1, x_2))$ hoặc thử tác động $f$ lên điểm $I_1(0, 0)$.'
        ],
        solution: '<p>Ta có $h_1(x_1, x_2) = (3x_1, 3x_2)$ và $h_2(y_1, y_2) = \\left(3 + \\frac{1}{3}(y_1 - 3), \\; \\frac{1}{3}y_2\\right) = \\left(\\frac{1}{3}y_1 + 2, \\; \\frac{1}{3}y_2\\right)$.</p><p>Do đó $(h_2 \\circ h_1)(x_1, x_2) = (x_1 + 2, \\; x_2)$, là phép tịnh tiến theo vectơ $\\vec{u} = (2, 0)$.</p>'
      },
      {
        id: 'more-1.7-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Phân biệt thẳng hàng và đồng quy qua tích tỉ số đơn',
        source: 'Vận dụng nhanh',
        statement: '<p>Cho tam giác $ABC$. Trên các đường thẳng $BC, CA, AB$ lần lượt lấy các điểm $M, N, P$ (không trùng các đỉnh) thỏa mãn $\\overrightarrow{MB} = 3\\overrightarrow{MC}$, $\\overrightarrow{NC} = -\\frac{1}{2}\\overrightarrow{NA}$ và $\\overrightarrow{PA} = -\\frac{2}{3}\\overrightarrow{PB}$. Kết luận nào sau đây đúng?</p>',
        options: [
          'Ba điểm $M, N, P$ thẳng hàng.',
          'Ba đường thẳng $AM, BN, CP$ đồng quy.',
          'Cả ba điểm $M, N, P$ đều nằm trong các đoạn thẳng $BC, CA, AB$.',
          'Ba điểm $M, N, P$ lập thành một tam giác không suy biến.'
        ],
        answerIndex: 0,
        hints: [
          'Đọc ba tỉ số đơn $(MBC), (NCA), (PAB)$ rồi tính tích của chúng.'
        ],
        solution: '<p><strong>Đáp án đúng: A.</strong></p><p>Từ giả thiết ta có $(MBC) = 3$, $(NCA) = -\\frac{1}{2}$ và $(PAB) = -\\frac{2}{3}$. Tính tích:</p>$$(MBC)\\cdot(NCA)\\cdot(PAB) = 3 \\cdot \\left(-\\frac{1}{2}\\right) \\cdot \\left(-\\frac{2}{3}\\right) = +1.$$<p>Theo định lí Ménélaus, ba điểm $M, N, P$ thẳng hàng (và không đồng quy theo Céva vì tích bằng $+1 \\neq -1$; đồng thời $M$ nằm ngoài đoạn $BC$ vì $(MBC) = 3 > 0$).</p>'
      },
      {
        id: 'more-1.7-4',
        format: 'calc',
        level: 'advanced',
        title: 'Định vị Chốt Gác Thành Cổ bằng Céva & Ménélaus',
        source: 'Thực chiến Cổ Thành',
        statement: '<p>Sơ đồ Thành Cổ có dạng tam giác $ABC$. Ba con đường từ ba đỉnh qua các điểm $A\' \\in BC$, $B\' \\in CA$, $C\' \\in AB$ (không trùng đỉnh) đồng quy tại Quảng Trường Trung Tâm $O$, biết $(A\'BC) = -2$ và $(B\'CA) = -4$. Đường thẳng nối hai trạm $A\'B\'$ cắt đường thẳng $AB$ tại chốt gác $K$. Tính tỉ số đơn $(KAB)$.</p>',
        quickCheck: {
          placeholder: 'VD: 1/8',
          accept: ['1/8', '0.125'],
          displayAnswer: '$(KAB) = \\frac{1}{8}$'
        },
        hints: [
          'Dùng định lí Céva cho $AA\', BB\', CC\'$ đồng quy để tìm $(C\'AB)$ (tuy nhiên để tính $(KAB)$ có thể dùng trực tiếp Ménélaus cho $A\', B\', K$!).',
          'Áp dụng định lí Ménélaus cho ba điểm thẳng hàng $A\' \\in BC$, $B\' \\in CA$, $K \\in AB$.'
        ],
        solution: '<p>Vì ba điểm $A\' \\in BC$, $B\' \\in CA$, $K \\in AB$ thẳng hàng (và không trùng các đỉnh, do $(-2)(-4) = 8 \\neq 1$ nên $A\'B\'$ không song song $AB$), áp dụng định lí Ménélaus cho tam giác $ABC$ ta có:</p>$$(A\'BC)\\cdot(B\'CA)\\cdot(KAB) = 1.$$<p>Thay $(A\'BC) = -2$ và $(B\'CA) = -4$ vào hệ thức trên:</p>$$(-2)\\cdot(-4)\\cdot(KAB) = 1 \\iff 8\\,(KAB) = 1 \\iff (KAB) = \\frac{1}{8}.$$<p><em>(Chú thích: Từ Céva ta cũng suy ra thêm $(C\'AB) = -\\frac{1}{8} = -(KAB)$, tức $C\'$ và $K$ chia điều hòa đoạn $AB$.)</em></p>'
      }
    ],

    '1.8': [
      {
        id: 'more-1.8-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Điều kiện tồn tại tâm duy nhất và điểm kì dị của siêu mặt bậc hai',
        source: 'Đúng / Sai bẫy thi',
        statement: '<p>Xét khẳng định sau: <em>"Trong $\\mathbf{A}^n$, nếu siêu mặt bậc hai $(S): [x]^*A[x] + 2[a]^*[x] + a_0 = 0$ có $\\det A \\neq 0$, thì $(S)$ có tâm duy nhất $I$; hơn nữa $I$ là điểm kì dị của $(S)$ khi và chỉ khi $I \\in (S)$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: true,
        hints: [
          'Hệ phương trình xác định tâm là $A[x] + [a] = 0$.',
          'Nhắc lại định nghĩa điểm kì dị: điểm vừa là tâm vừa thuộc $(S)$.'
        ],
        solution: '<p><strong>Đáp án: Đúng.</strong></p><p>Tọa độ tâm của $(S)$ là nghiệm của hệ tuyến tính $A[x] + [a] = 0$. Vì $\\det A \\neq 0$, hệ Cramer này có nghiệm duy nhất $[x_I] = -A^{-1}[a]$, nên $(S)$ có tâm duy nhất $I$. Theo định nghĩa, một điểm là <em>điểm kì dị</em> của $(S)$ khi và chỉ khi nó đồng thời là tâm của $(S)$ và nằm trên $(S)$. Do tâm duy nhất là $I$, điều này tương đương với $I \\in (S)$.</p>'
      },
      {
        id: 'more-1.8-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tìm tham số để vectơ là phương tiệm cận trong $\\mathbf{A}^3$',
        source: 'Điền khuyết nhanh',
        statement: '<p>Trong $\\mathbf{A}^3$, xét mặt bậc hai $(S): x_1^2 - 2x_2^2 + 3x_3^2 + 2x_1 x_2 - 4x_1 + 6 = 0$. Vectơ $\\vec{c} = (1, 2, k)$ là một phương tiệm cận của $(S)$ khi giá trị của $k^2$ bằng [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: 1',
          accept: ['1'],
          displayAnswer: '$k^2 = 1$ (tức $k = \\pm 1$)'
        },
        hints: [
          'Phương $\\vec{c} \\neq \\vec{0}$ là phương tiệm cận khi $[c]^* A [c] = 0$, tức chỉ cần thay $(c_1, c_2, c_3) = (1, 2, k)$ vào phần bậc hai thuần nhất của $(S)$.'
        ],
        solution: '<p>Phương $\\vec{c} = (1, 2, k) \\neq \\vec{0}$ là phương tiệm cận của $(S)$ khi và chỉ khi $[c]^* A [c] = 0$:</p>$$1^2 - 2(2^2) + 3k^2 + 2(1)(2) = 0 \\iff 1 - 8 + 3k^2 + 4 = 0 \\iff 3k^2 = 3 \\iff k^2 = 1.$$'
      },
      {
        id: 'more-1.8-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Phân loại đường bậc hai trong $\\mathbf{A}^2$ bằng biến đổi Lagrange',
        source: 'Vận dụng nhanh',
        statement: '<p>Trong $\\mathbf{A}^2$, xét đường bậc hai $(C)$ có phương trình: $x_1^2 + 2x_1 x_2 - 3x_2^2 - 4x_1 + 4x_2 + 3 = 0$. Trong bảng phân loại $9$ đường bậc hai ở $\\mathbf{A}^2$, $(C)$ là:</p>',
        options: [
          'Đường elip',
          'Đường hypebol',
          'Cặp đường thẳng cắt nhau',
          'Đường parabol'
        ],
        answerIndex: 1,
        hints: [
          'Gom bình phương theo $x_1$: $(x_1 + x_2)^2 - 4x_2^2 - 4(x_1 + x_2) + 8x_2 + 3 = 0$.',
          'Tiếp tục gom bình phương cho $(x_1 + x_2 - 2)$ và $(x_2 - 1)$.'
        ],
        solution: '<p><strong>Đáp án đúng: B.</strong></p><p>Áp dụng phép biến đổi Lagrange:</p>$$(x_1 + x_2)^2 - 4x_2^2 - 4(x_1 + x_2) + 8x_2 + 3 = 0$$<p>$$\\iff (x_1 + x_2 - 2)^2 - 4 - 4(x_2 - 1)^2 + 4 + 3 = 0 \\iff -\\frac{(x_1 + x_2 - 2)^2}{3} + \\frac{4(x_2 - 1)^2}{3} = 1.$$<p>Đặt $x\'_1 = \\frac{x_1 + x_2 - 2}{\\sqrt{3}}$ và $x\'_2 = \\frac{2(x_2 - 1)}{\\sqrt{3}}$, ta được dạng chuẩn tắc $-x\'_1{}^2 + x\'_2{}^2 = 1$. Đây là một <strong>đường hypebol</strong>.</p>'
      },
      {
        id: 'more-1.8-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm tâm đối xứng của Vòm Đá Elipxoit tại Đài Thiên Văn Cổ',
        source: 'Thực chiến Cổ Thành',
        statement: '<p>Mái vòm của Đài Thiên Văn Cổ trong $\\mathbf{A}^3$ được mô tả bởi mặt bậc hai $(S)$ có phương trình:</p>$$x_1^2 + 2x_2^2 + 3x_3^2 + 2x_1 x_2 - 2x_2 x_3 - 6x_1 - 6x_2 - 4x_3 + 7 = 0.$$<p>Biết $(S)$ có tâm đối xứng duy nhất $I(x_1, x_2, x_3)$. Tính tổng các tọa độ $x_1 + x_2 + x_3$ của tâm $I$.</p>',
        quickCheck: {
          placeholder: 'VD: 4',
          accept: ['4'],
          displayAnswer: '$x_1 + x_2 + x_3 = 4$ (tâm $I(2, 1, 1)$)'
        },
        hints: [
          'Lập ma trận đối xứng $A$ và vectơ $[a]$ (nhớ chia đôi hệ số bậc nhất và hệ số tích chéo $x_i x_j$).',
          'Giải hệ $A[x] + [a] = 0$ để tìm $I(x_1, x_2, x_3)$.'
        ],
        solution: '<p><strong>Bước 1:</strong> Xác định $A$ và $[a]$ của $(S)$:</p>$$A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 2 & -1 \\\\ 0 & -1 & 3 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} -3 \\\\ -3 \\\\ -2 \\end{pmatrix}.$$<p>Kiểm tra $\\det A = 1(6 - 1) - 1(3 - 0) = 2 \\neq 0$, nên có tâm duy nhất.</p><p><strong>Bước 2:</strong> Giải hệ $A[x] + [a] = 0$:</p>$$\\begin{cases} x_1 + x_2 = 3 \\\\ x_1 + 2x_2 - x_3 = 3 \\\\ -x_2 + 3x_3 = 2. \\end{cases}$$<p>Lấy phương trình (2) trừ (1) được $x_2 - x_3 = 0 \\implies x_2 = x_3$. Thay vào (3) được $2x_3 = 2 \\implies x_3 = 1$, suy ra $x_2 = 1$ và $x_1 = 2$.</p><p>Vậy tâm của $(S)$ là $I(2, 1, 1)$ và tổng các tọa độ là $2 + 1 + 1 = 4$.</p>'
      }
    ]
  };

  for (var k in extra) {
    if (Object.prototype.hasOwnProperty.call(extra, k)) {
      window.AfinApp.LESSON_EXERCISES[k] = (window.AfinApp.LESSON_EXERCISES[k] || []).concat(extra[k]);
    }
  }
})();
