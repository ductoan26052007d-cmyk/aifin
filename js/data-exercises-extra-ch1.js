window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_EXERCISES = window.AfinApp.LESSON_EXERCISES || {};

/* =========================================================
   CHƯƠNG I: BỔ SUNG THÊM 32 BÀI TẬP ĐA DẠNG (§1.1 - §1.8)
   4 bài/mục × 8 mục: truefalse, fillblank, mcq_mini, calc
   ========================================================= */

(function () {
  var extra = {
    '1.1': [
      {
        id: 'x2-1.1-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Độc lập theo từng hệ con $(m-1)$ điểm có suy ra độc lập cả hệ?',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét khẳng định sau trong không gian afin $\\mathbf{A}^n$: <em>"Cho hệ gồm $m$ điểm ($m \\ge 3$). Nếu mọi hệ con gồm $m - 1$ điểm lấy từ hệ đã cho đều độc lập thì cả hệ $m$ điểm đó chắc chắn độc lập."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Thử kiểm tra với trường hợp đơn giản nhất là $m = 3$ điểm trong $\\mathbf{A}^2$.',
          'Chiều ngược lại (hệ độc lập thì mọi hệ con đều độc lập) mới luôn đúng.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Lấy $m = 3$ điểm phân biệt thẳng hàng trên một đường thẳng trong $\\mathbf{A}^2$, chẳng hạn $A(0,0)$, $B(1,0)$, $C(2,0)$. Khi đó cả ba hệ con $2$ điểm $\\{A, B\\}$, $\\{B, C\\}$, $\\{C, A\\}$ đều độc lập (mỗi cặp là hai điểm phân biệt), nhưng hệ $3$ điểm $\\{A, B, C\\}$ lại phụ thuộc vì $\\overrightarrow{AC} = 2\\overrightarrow{AB}$. (Chỉ có chiều ngược lại là luôn đúng: mọi hệ con khác rỗng của một hệ điểm độc lập đều độc lập.)</p>'
      },
      {
        id: 'x2-1.1-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tìm đỉnh thứ tư của hình bình hành trong $\\mathbf{A}^3$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong không gian afin $\\mathbf{A}^3$ (gắn mục tiêu afin), cho ba điểm $A(1, -2, 3)$, $B(4, 1, 0)$ và $C(-1, 2, 5)$. Điểm $D$ để tứ giác $ABCD$ là hình bình hành (tức $\\overrightarrow{AB} = \\overrightarrow{DC}$) có tọa độ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (-4,-1,8)',
          accept: ['(-4,-1,8)', '-4,-1,8'],
          displayAnswer: '$(-4, -1, 8)$'
        },
        hints: [
          'Tính $\\overrightarrow{AB} = B - A$.',
          'Từ $\\overrightarrow{DC} = \\overrightarrow{AB}$, suy ra $D = C - \\overrightarrow{AB}$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{AB} = (4 - 1, \\; 1 - (-2), \\; 0 - 3) = (3, 3, -3)$.</p><p>Do tứ giác $ABCD$ là hình bình hành nên $\\overrightarrow{DC} = \\overrightarrow{AB}$, suy ra:</p>$$D = C - \\overrightarrow{AB} = (-1 - 3, \\; 2 - 3, \\; 5 - (-3)) = (-4, -1, 8).$$<p>Kiểm tra: $\\overrightarrow{AD} = (-5, 1, 5) = \\overrightarrow{BC}$.</p>'
      },
      {
        id: 'x2-1.1-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Đẳng thức vectơ luôn đúng trong mọi không gian afin',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong không gian afin $\\mathbf{A}^n$ bất kì, với bốn điểm tùy ý $A, B, C, D$ và một điểm gốc $O$, đẳng thức nào sau đây <strong>luôn đúng</strong>?</p>',
        options: [
          '$\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{CA}$',
          '$\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{AC} + \\overrightarrow{BD}$',
          '$\\overrightarrow{AB} + \\overrightarrow{CD} = \\overrightarrow{AD} + \\overrightarrow{CB}$',
          '$\\overrightarrow{OA} + \\overrightarrow{OB} = \\overrightarrow{OC} + \\overrightarrow{OD} \\implies A \\equiv C \\text{ và } B \\equiv D$'
        ],
        answerIndex: 2,
        hints: [
          'Dùng hệ thức Chasles chèn điểm $D$ vào $\\overrightarrow{AB}$ và điểm $B$ vào $\\overrightarrow{CD}$.'
        ],
        solution: '<p><strong>Đáp án đúng: C.</strong></p><p>Theo hệ thức Chasles:</p>$$\\overrightarrow{AB} + \\overrightarrow{CD} = (\\overrightarrow{AD} + \\overrightarrow{DB}) + (\\overrightarrow{CB} + \\overrightarrow{BD}) = \\overrightarrow{AD} + \\overrightarrow{CB} + (\\overrightarrow{DB} + \\overrightarrow{BD}) = \\overrightarrow{AD} + \\overrightarrow{CB}.$$<p>Các đáp án khác đều sai: (A) phải là $\\overrightarrow{AC}$; (B) tương đương $\\overrightarrow{CB} = \\overrightarrow{BC} \\iff B \\equiv C$; (D) chỉ tương đương $\\overrightarrow{CA} = \\overrightarrow{BD}$ (tức $ADBC$ là hình bình hành).</p>'
      },
      {
        id: 'x2-1.1-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm tham số để bốn điểm phụ thuộc afin trong $\\mathbf{A}^3$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^3$, xét bốn điểm $A_0(1, 0, 2)$, $A_1(2, 1, 1)$, $A_2(0, 2, 3)$ và $A_3(2, 4, k)$. Dùng tiêu chuẩn định thức bổ sung cột $1$, tìm giá trị của $k$ để hệ bốn điểm $\\{A_0, A_1, A_2, A_3\\}$ phụ thuộc afin.</p>',
        quickCheck: {
          placeholder: 'VD: 1',
          accept: ['1', 'k=1'],
          displayAnswer: '$k = 1$'
        },
        hints: [
          'Lập định thức cấp $4$ gồm bốn hàng $(x_i, y_i, z_i, 1)$.',
          'Lấy hàng $1$ trừ vào các hàng $2, 3, 4$, khai triển theo cột $4$ rồi giải phương trình bằng $0$.'
        ],
        solution: '<p>Hệ bốn điểm phụ thuộc afin khi và chỉ khi:</p>$$\\Delta = \\det \\begin{pmatrix} 1 & 0 & 2 & 1 \\\\ 2 & 1 & 1 & 1 \\\\ 0 & 2 & 3 & 1 \\\\ 2 & 4 & k & 1 \\end{pmatrix} = 0.$$<p>Trừ hàng $1$ lần lượt vào các hàng $2, 3, 4$ rồi khai triển theo cột cuối:</p>$$\\Delta = (-1)^{1+4} \\det \\begin{pmatrix} 1 & 1 & -1 \\\\ -1 & 2 & 1 \\\\ 1 & 4 & k - 2 \\end{pmatrix}.$$<p>Tính định thức cấp $3$:</p>$$\\det = 1(2k - 4 - 4) - 1(-k + 2 - 1) + (-1)(-4 - 2) = (2k - 8) + (k - 1) + 6 = 3k - 3.$$<p>Do đó $\\Delta = -(3k - 3) = 0 \\iff k = 1$. (Kiểm tra: khi $k = 1$, $\\overrightarrow{A_0A_3} = (1, 4, -1) = 2\\overrightarrow{A_0A_1} + \\overrightarrow{A_0A_2}$.) </p>'
      }
    ],

    '1.2': [
      {
        id: 'x2-1.2-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Biến đổi tọa độ vectơ tự do khi đổi mục tiêu afin',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét khẳng định sau: <em>"Khi đổi từ mục tiêu afin $\\mathscr{R} = \\{O; \\vec{e}_i\\}$ sang $\\mathscr{R}\' = \\{O\'; \\vec{e}\'_i\\}$ trong $\\mathbf{A}^n$ (với $C$ là ma trận chuyển cơ sở viết theo hàng và $O\'$ có tọa độ cột $[a_0]$), tọa độ cột $[u]$ của một vectơ tự do $\\vec{u}$ biến đổi theo công thức $[u] = C^*[u\']$, hoàn toàn không phụ thuộc vào $[a_0]$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: true,
        hints: [
          'Với vectơ $\\vec{u} = \\overrightarrow{PQ}$, hãy lấy hiệu $[x_Q] - [x_P]$ theo công thức đổi tọa độ điểm $[x] = C^*[x\'] + [a_0]$.'
        ],
        solution: '<p><strong>Đáp án: Đúng.</strong></p><p>Với mọi vectơ $\\vec{u} = \\overrightarrow{PQ}$, ta có $[x_P] = C^*[x\'_P] + [a_0]$ và $[x_Q] = C^*[x\'_Q] + [a_0]$. Lấy hiệu hai đẳng thức thì phần $[a_0]$ triệt tiêu:</p>$$[u] = [x_Q] - [x_P] = C^*([x\'_Q] - [x\'_P]) = C^*[u\'].$$<p>Nói cách khác, tọa độ vectơ tự do chỉ phụ thuộc vào phép đổi cơ sở của không gian vectơ nền $\\vec{\\mathbf{A}}^n$, không phụ thuộc vào vị trí điểm gốc $O\'$.</p>'
      },
      {
        id: 'x2-1.2-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Chuyển tọa độ điểm từ mục tiêu mới về mục tiêu cũ',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^2$, công thức đổi tọa độ từ mục tiêu $\\mathscr{R}$ sang mục tiêu $\\mathscr{R}\'$ là $\\begin{cases} x_1 = x\'_1 + 2x\'_2 - 1 \\\\ x_2 = -x\'_1 + x\'_2 + 3. \\end{cases}$ Biết điểm $M$ có tọa độ $(2, -1)$ trong $\\mathscr{R}\'$, tọa độ của $M$ trong mục tiêu $\\mathscr{R}$ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (-1,0)',
          accept: ['(-1,0)', '-1,0'],
          displayAnswer: '$(-1, 0)$'
        },
        hints: [
          'Thay trực tiếp $x\'_1 = 2$ và $x\'_2 = -1$ vào hệ công thức đổi mục tiêu.'
        ],
        solution: '<p>Thay $x\'_1 = 2$, $x\'_2 = -1$ vào công thức đổi mục tiêu:</p>$$\\begin{cases} x_1 = 2 + 2(-1) - 1 = -1 \\\\ x_2 = -2 + (-1) + 3 = 0. \\end{cases}$$<p>Vậy tọa độ của $M$ trong mục tiêu $\\mathscr{R}$ là $(-1, 0)$.</p>'
      },
      {
        id: 'x2-1.2-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Phương trình đường thẳng sau khi đổi mục tiêu trong $\\mathbf{A}^2$',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^2$, cho mục tiêu $\\mathscr{R} = \\{O; \\vec{e}_1, \\vec{e}_2\\}$ và mục tiêu mới $\\mathscr{R}\' = \\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$ thỏa mãn $\\vec{e}\'_1 = 2\\vec{e}_1 - \\vec{e}_2$, $\\vec{e}\'_2 = \\vec{e}_1 + 3\\vec{e}_2$ và $O\'(1, -2)$ trong $\\mathscr{R}$. Phương trình đường thẳng $d: x_1 - x_2 + 1 = 0$ trong mục tiêu $\\mathscr{R}\'$ là:</p>',
        options: [
          '$3x\'_1 - 2x\'_2 + 4 = 0$',
          '$x\'_1 + 4x\'_2 + 4 = 0$',
          '$3x\'_1 - 2x\'_2 - 2 = 0$',
          '$2x\'_1 - 3x\'_2 + 4 = 0$'
        ],
        answerIndex: 0,
        hints: [
          'Theo quy ước hàng, ma trận chuyển là $C = \\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$, nên công thức đổi tọa độ là $[x] = C^*[x\'] + [a_0]$.',
          'Viết $x_1 = 2x\'_1 + x\'_2 + 1$ và $x_2 = -x\'_1 + 3x\'_2 - 2$ rồi thế vào phương trình $d$.'
        ],
        solution: '<p><strong>Đáp án đúng: A.</strong></p><p>Với ma trận chuyển cơ sở viết theo hàng $C = \\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$, ta có $C^* = \\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\end{pmatrix}$ và $[a_0] = \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}$. Công thức đổi mục tiêu $[x] = C^*[x\'] + [a_0]$ là:</p>$$\\begin{cases} x_1 = 2x\'_1 + x\'_2 + 1 \\\\ x_2 = -x\'_1 + 3x\'_2 - 2. \\end{cases}$$<p>Thế vào phương trình $x_1 - x_2 + 1 = 0$:</p>$$(2x\'_1 + x\'_2 + 1) - (-x\'_1 + 3x\'_2 - 2) + 1 = 0 \\iff 3x\'_1 - 2x\'_2 + 4 = 0.$$'
      },
      {
        id: 'x2-1.2-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm tọa độ điểm trong mục tiêu gắn với tứ diện ở $\\mathbf{A}^3$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^3$ với mục tiêu $\\mathscr{R}$, cho bốn điểm độc lập $A_0(1, 1, 0)$, $A_1(2, 1, 1)$, $A_2(1, 3, 0)$, $A_3(0, 2, 2)$. Xét mục tiêu mới $\\mathscr{R}\' = \\{A_0; \\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3}\\}$. Tìm tọa độ của điểm $P(2, 0, 4)$ trong mục tiêu $\\mathscr{R}\'$.</p>',
        quickCheck: {
          placeholder: 'VD: (2,-1,1)',
          accept: ['(2,-1,1)', '2,-1,1'],
          displayAnswer: '$(2, -1, 1)$'
        },
        hints: [
          'Tính các vectơ cơ sở mới $\\vec{e}\'_i = \\overrightarrow{A_0A_i}$ và $\\overrightarrow{A_0P}$.',
          'Giải hệ phương trình tuyến tính $x\'_1\\vec{e}\'_1 + x\'_2\\vec{e}\'_2 + x\'_3\\vec{e}\'_3 = \\overrightarrow{A_0P}$.'
        ],
        solution: '<p>Ta có các vectơ cơ sở mới $\\vec{e}\'_1 = \\overrightarrow{A_0A_1} = (1, 0, 1)$, $\\vec{e}\'_2 = \\overrightarrow{A_0A_2} = (0, 2, 0)$, $\\vec{e}\'_3 = \\overrightarrow{A_0A_3} = (-1, 1, 2)$, và $\\overrightarrow{A_0P} = (1, -1, 4)$.</p><p>Theo định nghĩa tọa độ trong $\\mathscr{R}\'$, ta giải hệ $\\overrightarrow{A_0P} = x\'_1\\vec{e}\'_1 + x\'_2\\vec{e}\'_2 + x\'_3\\vec{e}\'_3$:</p>$$\\begin{cases} x\'_1 - x\'_3 = 1 \\\\ 2x\'_2 + x\'_3 = -1 \\\\ x\'_1 + 2x\'_3 = 4. \\end{cases}$$<p>Lấy phương trình (3) trừ phương trình (1) thu được $3x\'_3 = 3 \\implies x\'_3 = 1$. Thế ngược lại có $x\'_1 = 2$ và $2x\'_2 = -2 \\implies x\'_2 = -1$.</p><p>Vậy tọa độ của $P$ trong $\\mathscr{R}\'$ là $(2, -1, 1)$.</p>'
      }
    ],

    '1.3': [
      {
        id: 'x2-1.3-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Hai đường thẳng không cắt nhau trong $\\mathbf{A}^3$ có luôn chéo nhau?',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét khẳng định sau: <em>"Trong không gian afin $\\mathbf{A}^3$, hai đường thẳng phân biệt $d_1, d_2$ không có điểm chung thì nhất thiết phải chéo nhau."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Nhớ lại đủ $3$ vị trí tương đối có thể xảy ra của hai đường thẳng phân biệt trong $\\mathbf{A}^3$.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Trong $\\mathbf{A}^3$, hai đường thẳng phân biệt không có điểm chung ($d_1 \\cap d_2 = \\varnothing$) có hai khả năng: chúng có thể <strong>song song chặt</strong> (nếu $\\vec{d}_1 = \\vec{d}_2$, tức $\\dim(\\vec{d}_1 \\cap \\vec{d}_2) = 1$, cùng nằm trong một $2$-phẳng), hoặc <strong>chéo nhau</strong> (nếu $\\vec{d}_1 \\cap \\vec{d}_2 = \\{\\vec{0}\\}$, không cùng nằm trong một $2$-phẳng).</p>'
      },
      {
        id: 'x2-1.3-2',
        format: 'fillblank',
        level: 'intermediate',
        title: 'Số chiều phẳng tổng của hai phẳng không giao nhau trong $\\mathbf{A}^7$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^7$, cho $2$-phẳng $\\alpha$ và $3$-phẳng $\\beta$ thỏa mãn $\\alpha \\cap \\beta = \\varnothing$ và $\\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) = 1$. Số chiều của phẳng tổng $\\alpha + \\beta$ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: 5',
          accept: ['5'],
          displayAnswer: '$5$'
        },
        hints: [
          'Áp dụng công thức $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$ khi $\\alpha \\cap \\beta = \\varnothing$.'
        ],
        solution: '<p>Vì $\\alpha \\cap \\beta = \\varnothing$, áp dụng công thức số chiều phẳng tổng:</p>$$\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1 = 2 + 3 - 1 + 1 = 5.$$<p>(Đừng quên số hạng $+1$ khi hai phẳng không có điểm chung.)</p>'
      },
      {
        id: 'x2-1.3-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Vị trí tương đối giữa $2$-phẳng và siêu phẳng trong $\\mathbf{A}^4$',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^4$, cho siêu phẳng $H: x_1 + 2x_2 - x_3 + x_4 - 3 = 0$ và $2$-phẳng $\\alpha$ đi qua $M_0(1, 0, 1, 2)$ có phương sinh bởi $\\vec{u} = (1, -1, 0, 1)$ và $\\vec{v} = (0, 1, 2, 0)$. Vị trí tương đối của $\\alpha$ và $H$ là:</p>',
        options: [
          '$\\alpha$ nằm hoàn toàn trong $H$ ($\\alpha \\subset H$)',
          '$\\alpha$ song song chặt với $H$ ($\\alpha \\parallel H, \\; \\alpha \\cap H = \\varnothing$)',
          '$\\alpha$ cắt $H$ theo một đường thẳng',
          '$\\alpha$ cắt $H$ tại đúng một điểm'
        ],
        answerIndex: 1,
        hints: [
          'Kiểm tra xem $\\vec{u}$ và $\\vec{v}$ có thuộc phương $\\vec{H}: x_1 + 2x_2 - x_3 + x_4 = 0$ hay không.',
          'Nếu $\\vec{\\alpha} \\subset \\vec{H}$, kiểm tra tiếp xem điểm $M_0$ có thuộc $H$ không.'
        ],
        solution: '<p><strong>Đáp án đúng: B.</strong></p><p>Thay tọa độ $\\vec{u}$ và $\\vec{v}$ vào phương trình phương $\\vec{H}: x_1 + 2x_2 - x_3 + x_4 = 0$:</p><ul><li>Với $\\vec{u}(1, -1, 0, 1)$: $1 + 2(-1) - 0 + 1 = 0 \\implies \\vec{u} \\in \\vec{H}$.</li><li>Với $\\vec{v}(0, 1, 2, 0)$: $0 + 2(1) - 2 + 0 = 0 \\implies \\vec{v} \\in \\vec{H}$.</li></ul><p>Suy ra $\\vec{\\alpha} \\subset \\vec{H}$ (hai phẳng cùng phương). Tuy nhiên thay $M_0(1, 0, 1, 2)$ vào phương trình $H$ được $1 + 0 - 1 + 2 - 3 = -1 \\neq 0$, nên $M_0 \\notin H$. Do đó $\\alpha$ song song chặt với $H$.</p>'
      },
      {
        id: 'x2-1.3-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm giao điểm của đường thẳng và siêu phẳng trong $\\mathbf{A}^4$',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^4$, cho đường thẳng $d$ đi qua $A(1, 2, 0, -1)$ có vectơ chỉ phương $\\vec{u} = (2, -1, 1, 3)$ và siêu phẳng $H: x_1 - x_2 + 2x_3 + x_4 - 14 = 0$. Tìm tọa độ giao điểm $I = d \\cap H$.</p>',
        quickCheck: {
          placeholder: 'VD: (5,0,2,5)',
          accept: ['(5,0,2,5)', '5,0,2,5'],
          displayAnswer: '$(5, 0, 2, 5)$'
        },
        hints: [
          'Viết phương trình tham số của đường thẳng $d$ theo tham số $t$.',
          'Thế vào phương trình $H$ để tìm $t$, sau đó tính tọa độ $I$.'
        ],
        solution: '<p>Phương trình tham số của đường thẳng $d$ là:</p>$$\\begin{cases} x_1 = 1 + 2t \\\\ x_2 = 2 - t \\\\ x_3 = t \\\\ x_4 = -1 + 3t. \\end{cases}$$<p>Thế vào phương trình siêu phẳng $H$:</p>$$(1 + 2t) - (2 - t) + 2t + (-1 + 3t) - 14 = 0 \\iff 8t - 16 = 0 \\iff t = 2.$$<p>Thay $t = 2$ trở lại phương trình $d$, ta thu được giao điểm $I(5, 0, 2, 5)$.</p><p>Kiểm tra: $5 - 0 + 2(2) + 5 - 14 = 0$.</p>'
      }
    ],

    '1.4': [
      {
        id: 'x2-1.4-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Điều kiện cần và đủ để tồn tại duy nhất tâm tỉ cự',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét khẳng định sau: <em>"Trong không gian afin $\\mathbf{A}^n$, một hệ điểm gắn hệ số $\\{(A_i, \\lambda_i)\\}_{i=1}^k$ (với $\\lambda_i \\in \\mathbb{R}$, có thể âm hoặc bằng $0$) có tâm tỉ cự duy nhất khi và chỉ khi $\\sum_{i=1}^k \\lambda_i \\neq 0$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: true,
        hints: [
          'Đặt $s = \\sum_{i=1}^k \\lambda_i$ và chèn điểm gốc $O$ vào hệ thức $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GA_i} = \\vec{0}$.'
        ],
        solution: '<p><strong>Đáp án: Đúng.</strong></p><p>Chèn điểm gốc cố định $O$, hệ thức định nghĩa tâm tỉ cự trở thành:</p>$$\\sum_{i=1}^k \\lambda_i (\\overrightarrow{OA_i} - \\overrightarrow{OG}) = \\vec{0} \\iff \\left(\\sum_{i=1}^k \\lambda_i\\right) \\overrightarrow{OG} = \\sum_{i=1}^k \\lambda_i \\overrightarrow{OA_i}.$$<p>Khi $\\sum_{i=1}^k \\lambda_i \\neq 0$, phương trình xác định duy nhất vectơ $\\overrightarrow{OG}$, tức tồn tại duy nhất điểm $G$ bất kể dấu của từng hệ số $\\lambda_i$. Nếu $\\sum \\lambda_i = 0$ thì hệ thức không còn phụ thuộc vào $G$ (tâm tỉ cự không tồn tại).</p>'
      },
      {
        id: 'x2-1.4-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tính tọa độ tâm tỉ cự của hệ $3$ điểm gắn hệ số trong $\\mathbf{A}^3$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^3$, cho ba điểm $A(1, 0, 2)$, $B(2, 2, -2)$ và $C(0, 2, 2)$. Tâm tỉ cự $G$ của hệ $\\{(A, 2), (B, -1), (C, 3)\\}$ có tọa độ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (0,1,3)',
          accept: ['(0,1,3)', '0,1,3'],
          displayAnswer: '$(0, 1, 3)$'
        },
        hints: [
          'Tổng hệ số là $2 + (-1) + 3 = 4$.',
          'Dùng công thức $G = \\frac{2A - B + 3C}{4}$ cho từng tọa độ.'
        ],
        solution: '<p>Tổng các hệ số là $\\sum \\lambda_i = 2 - 1 + 3 = 4 \\neq 0$. Tọa độ tâm tỉ cự $G$ là:</p>$$\\begin{aligned} x_1 &= \\frac{2(1) - 2 + 3(0)}{4} = 0, \\\\ x_2 &= \\frac{2(0) - 2 + 3(2)}{4} = 1, \\\\ x_3 &= \\frac{2(2) - (-2) + 3(2)}{4} = 3. \\end{aligned}$$<p>Vậy $G(0, 1, 3)$.</p>'
      },
      {
        id: 'x2-1.4-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Áp dụng quy tắc kết hợp tâm tỉ cự cho hệ $4$ điểm',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^3$, gọi $G$ là tâm tỉ cự của hệ $\\{(A, 1), (B, 2), (C, 3), (D, 4)\\}$. Đặt $M$ là tâm tỉ cự của $\\{(A, 1), (B, 2)\\}$ và $N$ là tâm tỉ cự của $\\{(C, 3), (D, 4)\\}$. Hệ thức nào dưới đây là <strong>đúng</strong>?</p>',
        options: [
          '$7\\overrightarrow{GM} + 3\\overrightarrow{GN} = \\vec{0}$',
          '$3\\overrightarrow{GM} - 7\\overrightarrow{GN} = \\vec{0}$',
          '$\\overrightarrow{MG} = \\frac{3}{10}\\overrightarrow{MN}$',
          '$3\\overrightarrow{GM} + 7\\overrightarrow{GN} = \\vec{0}$'
        ],
        answerIndex: 3,
        hints: [
          'Nhóm $\\{(A, 1), (B, 2)\\}$ được thay bởi $(M, 1 + 2)$ và $\\{(C, 3), (D, 4)\\}$ được thay bởi $(N, 3 + 4)$.'
        ],
        solution: '<p><strong>Đáp án đúng: D.</strong></p><p>Theo quy tắc kết hợp tâm tỉ cự, ta thay nhóm $\\{(A, 1), (B, 2)\\}$ bởi $(M, 3)$ và nhóm $\\{(C, 3), (D, 4)\\}$ bởi $(N, 7)$. Do đó $G$ là tâm tỉ cự của hệ $\\{(M, 3), (N, 7)\\}$, nghĩa là:</p>$$3\\overrightarrow{GM} + 7\\overrightarrow{GN} = \\vec{0}.$$<p>(Từ đây suy ra $\\overrightarrow{MG} = \\frac{7}{10}\\overrightarrow{MN}$, nên phương án C sai.)</p>'
      },
      {
        id: 'x2-1.4-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm hệ số để tâm tỉ cự thuộc một siêu phẳng cho trước',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^3$, cho bốn điểm $A(0, 1, 2)$, $B(2, -1, 0)$, $C(2, 3, -2)$ và $D(4, 1, 1)$. Tìm tham số $m$ ($m \\neq -2$) sao cho tâm tỉ cự $G$ của hệ $\\{(A, 2), (B, -1), (C, 1), (D, m)\\}$ nằm trên siêu phẳng $H: x_1 + x_2 + x_3 = 5$.</p>',
        quickCheck: {
          placeholder: 'VD: 2',
          accept: ['2', 'm=2'],
          displayAnswer: '$m = 2$'
        },
        hints: [
          'Tính tọa độ $G$ theo tham số $m$ với tổng hệ số là $2 - 1 + 1 + m = 2 + m$.',
          'Thay $G$ vào phương trình $x_1 + x_2 + x_3 = 5$ và giải tìm $m$.'
        ],
        solution: '<p>Tổng các hệ số là $2 - 1 + 1 + m = 2 + m \\neq 0$. Ta có:</p>$$2A - B + C + mD = (0 + 4m, \\; 6 + m, \\; 2 + m).$$<p>Do đó tọa độ tâm tỉ cự $G$ là $\\left(\\frac{4m}{2+m}, \\; \\frac{6+m}{2+m}, \\; \\frac{2+m}{2+m}\\right)$. Điều kiện $G \\in H$ tương đương:</p>$$\\frac{4m + (6 + m) + (2 + m)}{2 + m} = 5 \\iff 6m + 8 = 10 + 5m \\iff m = 2.$$<p>Kiểm tra với $m = 2$: $G = (2, 2, 1)$, có $2 + 2 + 1 = 5$.</p>'
      }
    ],

    '1.5': [
      {
        id: 'x2-1.5-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Tính lồi của hình hộp $m$-chiều trong không gian afin thực',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét khẳng định sau: <em>"Trong không gian afin thực $\\mathbf{A}^n$, mọi hình hộp $m$-chiều ($m$-hộp) sinh bởi $m + 1$ điểm độc lập $A_0, A_1, \\dots, A_m$ (gồm các điểm $X = A_0 + \\sum_{i=1}^m t_i \\overrightarrow{A_0A_i}$ với $0 \\le t_i \\le 1$) đều là một tập lồi."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: true,
        hints: [
          'Lấy hai điểm $X, Y$ bất kì trong $m$-hộp và xét điểm $Z = (1 - \\lambda)X + \\lambda Y$ với $\\lambda \\in [0, 1]$.'
        ],
        solution: '<p><strong>Đáp án: Đúng.</strong></p><p>Lấy hai điểm bất kì $X = A_0 + \\sum_{i=1}^m t_i \\overrightarrow{A_0A_i}$ và $Y = A_0 + \\sum_{i=1}^m s_i \\overrightarrow{A_0A_i}$ với $t_i, s_i \\in [0, 1]$. Với mọi $\\lambda \\in [0, 1]$, điểm $Z = (1 - \\lambda)X + \\lambda Y$ có biểu diễn:</p>$$Z = A_0 + \\sum_{i=1}^m \\bigl[(1 - \\lambda)t_i + \\lambda s_i\\bigr] \\overrightarrow{A_0A_i}.$$<p>Vì mỗi tọa độ $r_i = (1 - \\lambda)t_i + \\lambda s_i$ đều thỏa mãn $0 \\le r_i \\le 1$, nên $Z$ thuộc $m$-hộp. Vậy mọi $m$-hộp là tập lồi.</p>'
      },
      {
        id: 'x2-1.5-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tính tỉ số đơn $(ABC)$ từ tọa độ ba điểm thẳng hàng',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^2$ thực, cho ba điểm thẳng hàng $A(2, -1)$, $B(5, 5)$ và $C(0, -5)$. Theo quy ước $(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$, giá trị của tỉ số đơn $(ABC)$ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: -3/2',
          accept: ['-3/2', '-1.5'],
          displayAnswer: '$-\\frac{3}{2}$'
        },
        hints: [
          'Tính $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$, sau đó tìm $k$ sao cho $\\overrightarrow{AB} = k\\overrightarrow{AC}$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{AB} = (3, 6)$ và $\\overrightarrow{AC} = (-2, -4)$.</p><p>Từ định nghĩa $\\overrightarrow{AB} = k\\overrightarrow{AC}$, so sánh từng tọa độ ta được $k = \\frac{3}{-2} = \\frac{6}{-4} = -\\frac{3}{2}$. Vậy $(ABC) = -\\frac{3}{2}$. (Dấu âm cho thấy $A$ nằm trong đoạn $BC$.)</p>'
      },
      {
        id: 'x2-1.5-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Đếm số cạnh và số mặt tam giác của đơn hình $4$-chiều',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Một $4$-đơn hình (đơn hình $4$-chiều) trong không gian afin thực $\\mathbf{A}^n$ ($n \\ge 4$) có số $1$-mặt (cạnh) và số $2$-mặt (tam giác) lần lượt là:</p>',
        options: [
          '$6$ và $4$',
          '$8$ và $12$',
          '$10$ và $10$',
          '$10$ và $6$'
        ],
        answerIndex: 2,
        hints: [
          'Một $m$-đơn hình có $m + 1$ đỉnh; mỗi $k$-mặt tương ứng một tập con gồm $k + 1$ đỉnh.'
        ],
        solution: '<p><strong>Đáp án đúng: C.</strong></p><p>Một $4$-đơn hình có $4 + 1 = 5$ đỉnh. Mỗi $k$-mặt được xác định duy nhất bởi $k + 1$ đỉnh bất kì trong $5$ đỉnh đó:</p><ul><li>Số $1$-mặt (cạnh): $C_5^2 = 10$.</li><li>Số $2$-mặt (tam giác): $C_5^3 = 10$.</li></ul>'
      },
      {
        id: 'x2-1.5-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm tọa độ trọng tâm-tỉ-cự của điểm bên trong $3$-đơn hình',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^3$ thực, xét $3$-đơn hình (tứ diện) có các đỉnh $A_0(1, 1, 1)$, $A_1(3, 1, 2)$, $A_2(2, 3, 1)$, $A_3(1, 2, 4)$ và điểm $M(2, 2, 2)$. Biểu diễn $M = \\lambda_0 A_0 + \\lambda_1 A_1 + \\lambda_2 A_2 + \\lambda_3 A_3$ với $\\lambda_0 + \\lambda_1 + \\lambda_2 + \\lambda_3 = 1$. Tìm giá trị chính xác của $\\lambda_0$.</p>',
        quickCheck: {
          placeholder: 'VD: 1/13',
          accept: ['1/13'],
          displayAnswer: '$\\frac{1}{13}$'
        },
        hints: [
          'Biểu diễn $\\overrightarrow{A_0M} = \\lambda_1\\overrightarrow{A_0A_1} + \\lambda_2\\overrightarrow{A_0A_2} + \\lambda_3\\overrightarrow{A_0A_3}$.',
          'Giải hệ $3$ ẩn tìm $\\lambda_1, \\lambda_2, \\lambda_3$, rồi tính $\\lambda_0 = 1 - (\\lambda_1 + \\lambda_2 + \\lambda_3)$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{A_0A_1} = (2, 0, 1)$, $\\overrightarrow{A_0A_2} = (1, 2, 0)$, $\\overrightarrow{A_0A_3} = (0, 1, 3)$ và $\\overrightarrow{A_0M} = (1, 1, 1)$. Giải hệ $\\overrightarrow{A_0M} = \\lambda_1\\overrightarrow{A_0A_1} + \\lambda_2\\overrightarrow{A_0A_2} + \\lambda_3\\overrightarrow{A_0A_3}$:</p>$$\\begin{cases} 2\\lambda_1 + \\lambda_2 = 1 \\\\ 2\\lambda_2 + \\lambda_3 = 1 \\\\ \\lambda_1 + 3\\lambda_3 = 1. \\end{cases}$$<p>Từ (1): $\\lambda_2 = 1 - 2\\lambda_1$; từ (2): $\\lambda_3 = 1 - 2\\lambda_2 = 4\\lambda_1 - 1$. Thế vào (3):</p>$$\\lambda_1 + 3(4\\lambda_1 - 1) = 1 \\iff 13\\lambda_1 = 4 \\iff \\lambda_1 = \\frac{4}{13}.$$<p>Suy ra $\\lambda_2 = \\frac{5}{13}$ và $\\lambda_3 = \\frac{3}{13}$. Vậy:</p>$$\\lambda_0 = 1 - \\frac{4 + 5 + 3}{13} = \\frac{1}{13}.$$<p>(Vì cả bốn $\\lambda_i > 0$, điểm $M$ nằm thực sự bên trong tứ diện $A_0A_1A_2A_3$.)</p>'
      }
    ],

    '1.6': [
      {
        id: 'x2-1.6-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Ánh xạ afin tổng quát có luôn bảo toàn tính độc lập của hệ điểm?',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét khẳng định sau: <em>"Mọi ánh xạ afin $f: \\mathbf{A}^n \\to \\mathbf{A}^n$ đều biến một hệ điểm độc lập thành một hệ điểm độc lập."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Nghĩ đến một ánh xạ afin không đơn ánh, chẳng hạn ánh xạ hằng hoặc phép chiếu song song xuống một đường thẳng.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Chỉ các ánh xạ afin <em>đơn ánh</em> (đặc biệt là phép biến đổi afin/tự đẳng cấu afin) mới bảo toàn tính độc lập của hệ điểm. Một ánh xạ afin suy biến, ví dụ ánh xạ hằng $f(X) = O$ hoặc phép chiếu song song $f(x_1, x_2) = (x_1, 0)$ trên $\\mathbf{A}^2$, sẽ biến ba điểm độc lập $(0,0), (1,0), (0,1)$ thành ba điểm thẳng hàng $(0,0), (1,0), (0,0)$ (phụ thuộc afin).</p>'
      },
      {
        id: 'x2-1.6-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tính ảnh của một điểm qua phép biến đổi afin trong $\\mathbf{A}^2$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^2$, phép biến đổi afin $f$ có biểu thức tọa độ $\\begin{cases} x\'_1 = 2x_1 - x_2 + 3 \\\\ x\'_2 = x_1 + 3x_2 - 1. \\end{cases}$ Tọa độ ảnh $f(M)$ của điểm $M(-1, 2)$ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (-1,4)',
          accept: ['(-1,4)', '-1,4'],
          displayAnswer: '$(-1, 4)$'
        },
        hints: [
          'Thay trực tiếp $x_1 = -1$ và $x_2 = 2$ vào biểu thức của $f$.'
        ],
        solution: '<p>Thay $x_1 = -1$, $x_2 = 2$ vào phương trình của $f$:</p>$$\\begin{cases} x\'_1 = 2(-1) - 2 + 3 = -1 \\\\ x\'_2 = -1 + 3(2) - 1 = 4. \\end{cases}$$<p>Vậy $f(M) = (-1, 4)$.</p>'
      },
      {
        id: 'x2-1.6-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Số điểm bất động của một phép biến đổi afin trong $\\mathbf{A}^2$',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^2$, cho phép biến đổi afin $f: [x\'] = B[x] + [b]$ với $B = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$ và $[b] = \\begin{pmatrix} -1 \\\\ 1 \\end{pmatrix}$. Số điểm bất động của $f$ là:</p>',
        options: [
          'Không có điểm bất động ($0$)',
          'Có đúng $1$ điểm bất động',
          'Có đúng $2$ điểm bất động',
          'Có vô số điểm bất động (lập thành một đường thẳng)'
        ],
        answerIndex: 0,
        hints: [
          'Điểm bất động thỏa mãn $B[x] + [b] = [x] \\iff (B - I)[x] = -[b]$.'
        ],
        solution: '<p><strong>Đáp án đúng: A.</strong></p><p>Phương trình tìm điểm bất động $f(X) = X$ là $(B - I)[x] = -[b]$, tức:</p>$$\\begin{pmatrix} 1 & 1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix} \\iff \\begin{cases} x_1 + x_2 = 1 \\\\ x_1 + x_2 = -1. \\end{cases}$$<p>Hệ vô nghiệm nên phép biến đổi afin $f$ không có điểm bất động nào.</p>'
      },
      {
        id: 'x2-1.6-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm điểm bất động duy nhất từ ảnh của ba điểm độc lập',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^2$, cho $f$ là phép biến đổi afin duy nhất biến $A(0, 0) \\mapsto A\'(1, 2)$, $B(1, 0) \\mapsto B\'(3, 1)$ và $C(0, 2) \\mapsto C\'(1, 6)$. Tìm tọa độ điểm bất động duy nhất của $f$.</p>',
        quickCheck: {
          placeholder: 'VD: (-1,-3)',
          accept: ['(-1,-3)', '-1,-3'],
          displayAnswer: '$(-1, -3)$'
        },
        hints: [
          'Lập phương trình $[x\'] = B[x] + [b]$ từ ba cặp điểm tương ứng.',
          'Giải hệ $f(x_1, x_2) = (x_1, x_2)$ để tìm điểm bất động.'
        ],
        solution: '<p>Vì $f(0, 0) = (1, 2)$ nên $[b] = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$. Tiếp theo:</p><ul><li>$f(1, 0) = (3, 1) \\implies \\vec{f}(\\vec{e}_1) = (3 - 1, \\; 1 - 2) = (2, -1)$.</li><li>$f(0, 2) = (1, 6) \\implies 2\\vec{f}(\\vec{e}_2) = (1 - 1, \\; 6 - 2) = (0, 4) \\implies \\vec{f}(\\vec{e}_2) = (0, 2)$.</li></ul><p>Do đó biểu thức của $f$ là $\\begin{cases} x\'_1 = 2x_1 + 1 \\\\ x\'_2 = -x_1 + 2x_2 + 2. \\end{cases}$ Điều kiện điểm bất động $f(X) = X$:</p>$$\\begin{cases} 2x_1 + 1 = x_1 \\\\ -x_1 + 2x_2 + 2 = x_2 \\end{cases} \\iff \\begin{cases} x_1 = -1 \\\\ x_2 = -3. \\end{cases}$$<p>Vậy điểm bất động duy nhất của $f$ là $(-1, -3)$.</p>'
      }
    ],

    '1.7': [
      {
        id: 'x2-1.7-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Tập các phép vị tự có lập thành nhóm con của nhóm afin?',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét khẳng định sau: <em>"Trong nhóm afin $\\mathrm{GA}(\\mathbf{A}^n)$, tập hợp tất cả các phép vị tự (khác phép đồng nhất) lập thành một nhóm con của $\\mathrm{GA}(\\mathbf{A}^n)$."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Nhóm con bắt buộc phải chứa phần tử đơn vị và phải đóng với phép hợp thành.',
          'Xét hợp thành của hai phép vị tự có tâm phân biệt và tỉ số $k_1, k_2$ sao cho $k_1 k_2 = 1$.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Thứ nhất, tập hợp này không chứa phép đồng nhất (phần tử đơn vị của $\\mathrm{GA}(\\mathbf{A}^n)$). Thứ hai, ngay cả khi bổ sung phép đồng nhất, tập các phép vị tự vẫn không đóng với phép hợp thành: hợp thành của hai phép vị tự tâm phân biệt $H(I_1, k)$ và $H(I_2, 1/k)$ ($k \\neq 1$) là một <em>phép tịnh tiến</em> khác đồng nhất, không phải phép vị tự. Chỉ khi gộp cả phép tịnh tiến và phép vị tự mới thu được một nhóm con.</p>'
      },
      {
        id: 'x2-1.7-2',
        format: 'fillblank',
        level: 'basic',
        title: 'Tính ảnh của một điểm qua phép vị tự trong $\\mathbf{A}^2$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^2$, xét phép vị tự $H(I, -2)$ tâm $I(1, -2)$ tỉ số $k = -2$. Tọa độ ảnh $M\' = H(I, -2)(M)$ của điểm $M(3, 1)$ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (-3,-8)',
          accept: ['(-3,-8)', '-3,-8'],
          displayAnswer: '$(-3, -8)$'
        },
        hints: [
          'Áp dụng định nghĩa phép vị tự: $\\overrightarrow{IM\'} = -2\\overrightarrow{IM}$.'
        ],
        solution: '<p>Ta có $\\overrightarrow{IM} = (3 - 1, \\; 1 - (-2)) = (2, 3)$. Do $\\overrightarrow{IM\'} = -2\\overrightarrow{IM} = (-4, -6)$, suy ra:</p>$$M\' = I + (-4, -6) = (1 - 4, \\; -2 - 6) = (-3, -8).$$'
      },
      {
        id: 'x2-1.7-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Nhận diện nhóm khái niệm hoàn toàn là bất biến afin',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Nhóm khái niệm nào dưới đây gồm <strong>toàn bộ</strong> các bất biến afin (được bảo toàn qua mọi phép biến đổi afin)?</p>',
        options: [
          'Tính thẳng hàng, tính song song, góc giữa hai đường thẳng',
          'Tính thẳng hàng, tính song song, trung điểm đoạn thẳng, tỉ số đơn',
          'Trung điểm đoạn thẳng, tỉ số đơn, khoảng cách giữa hai điểm',
          'Tính song song, tâm tỉ cự, đường tròn ngoại tiếp tam giác'
        ],
        answerIndex: 1,
        hints: [
          'Loại các phương án có chứa đại lượng mét (khoảng cách, góc, đường tròn).'
        ],
        solution: '<p><strong>Đáp án đúng: B.</strong></p><p>Phép biến đổi afin bảo toàn tính thẳng hàng, tính song song, trung điểm (trường hợp riêng của tâm tỉ cự) và tỉ số đơn của ba điểm thẳng hàng. Góc giữa hai đường thẳng, khoảng cách hai điểm và đường tròn đều là bất biến Euclid (không phải bất biến afin).</p>'
      },
      {
        id: 'x2-1.7-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tính tỉ số đơn thứ ba bằng định lí Céva',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong mặt phẳng afin $\\mathbf{A}^2$, cho tam giác $ABC$ và ba điểm $M \\in BC$, $N \\in CA$, $P \\in AB$ (khác các đỉnh). Biết $(MBC) = -2$ và $(NCA) = -\\frac{3}{2}$. Áp dụng định lí Céva, tính giá trị chính xác của tỉ số đơn $(PAB)$ để ba đường thẳng $AM, BN, CP$ đồng quy.</p>',
        quickCheck: {
          placeholder: 'VD: -1/3',
          accept: ['-1/3'],
          displayAnswer: '$-\\frac{1}{3}$'
        },
        hints: [
          'Nhớ đúng dấu của định lí Céva theo quy ước $(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$: $(MBC)(NCA)(PAB) = -1$.'
        ],
        solution: '<p>Theo định lí Céva (với quy ước tỉ số đơn $(MPQ) = \\frac{\\overline{MP}}{\\overline{MQ}}$), ba đường thẳng $AM, BN, CP$ đồng quy khi và chỉ khi:</p>$$(MBC) \\cdot (NCA) \\cdot (PAB) = -1.$$<p>Thay $(MBC) = -2$ và $(NCA) = -\\frac{3}{2}$:</p>$$(-2) \\cdot \\left(-\\frac{3}{2}\\right) \\cdot (PAB) = -1 \\iff 3(PAB) = -1 \\iff (PAB) = -\\frac{1}{3}.$$<p>(Kiểm tra dấu với ba trung điểm: $(-1)(-1)(-1) = -1$, đúng! Giá trị $(PAB) = -\\frac{1}{3} < 0$ khẳng định $P$ nằm trong đoạn $AB$.)</p>'
      }
    ],

    '1.8': [
      {
        id: 'x2-1.8-1',
        format: 'truefalse',
        level: 'basic',
        title: 'Phân biệt mặt hyperboloit một tầng và mặt nón bậc hai',
        source: 'Đúng / Sai · Tự luyện',
        statement: '<p>Xét khẳng định sau: <em>"Trong không gian afin $\\mathbf{A}^3$, phương trình chuẩn tắc $x_1^2 + x_2^2 - x_3^2 = 1$ biểu diễn một mặt nón bậc hai."</em></p><p>Khẳng định trên Đúng hay Sai?</p>',
        isTrue: false,
        hints: [
          'Kiểm tra xem tâm $O(0, 0, 0)$ có nằm trên mặt bậc hai đó hay không.'
        ],
        solution: '<p><strong>Đáp án: Sai.</strong></p><p>Phương trình $x_1^2 + x_2^2 - x_3^2 = 1$ thuộc dạng chuẩn tắc (I) ($r = 3, k = 1$, tâm $O$ không thuộc mặt) và biểu diễn một <strong>mặt hyperboloit một tầng</strong>. Mặt nón bậc hai phải có dạng chuẩn tắc (II): $x_1^2 + x_2^2 - x_3^2 = 0$ (có điểm kì dị là đỉnh $O(0, 0, 0)$).</p>'
      },
      {
        id: 'x2-1.8-2',
        format: 'fillblank',
        level: 'intermediate',
        title: 'Tìm tâm đối xứng của đường bậc hai trong $\\mathbf{A}^2$',
        source: 'Điền khuyết · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^2$, xét đường bậc hai $(C): x_1^2 + 4x_1x_2 + x_2^2 - 6x_1 - 6x_2 + 5 = 0$. Tọa độ tâm duy nhất của $(C)$ là [ ___ ].</p>',
        quickCheck: {
          placeholder: 'VD: (1,1)',
          accept: ['(1,1)', '1,1'],
          displayAnswer: '$(1, 1)$'
        },
        hints: [
          'Xác định ma trận đối xứng $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ và $[a] = \\begin{pmatrix} -3 \\\\ -3 \\end{pmatrix}$.',
          'Giải hệ phương trình tìm tâm $A[x] + [a] = 0$.'
        ],
        solution: '<p>Phương trình $(C)$ có ma trận phần bậc hai $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$ ($\\det A = -3 \\neq 0$) và vectơ hệ số bậc nhất $[a] = \\begin{pmatrix} -3 \\\\ -3 \\end{pmatrix}$. Hệ phương trình tìm tâm $A[x] + [a] = 0$ là:</p>$$\\begin{cases} x_1 + 2x_2 = 3 \\\\ 2x_1 + x_2 = 3 \\end{cases} \\iff \\begin{cases} x_1 = 1 \\\\ x_2 = 1. \\end{cases}$$<p>Vậy $(C)$ có tâm duy nhất $I(1, 1)$.</p>'
      },
      {
        id: 'x2-1.8-3',
        format: 'mcq_mini',
        level: 'intermediate',
        title: 'Nhận diện đường sinh thẳng trên mặt paraboloit hypebolic',
        source: 'Trắc nghiệm · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^3$, đường thẳng nào dưới đây là một <strong>đường sinh thẳng</strong> nằm hoàn toàn trên mặt paraboloit hypebolic $(S): x_1^2 - x_2^2 = 2x_3$?</p>',
        options: [
          '$\\begin{cases} x_1 - x_2 = 2 \\\\ x_1 + x_2 = 2x_3 \\end{cases}$',
          '$\\begin{cases} x_1 + x_2 = 1 \\\\ x_1 - x_2 = x_3 \\end{cases}$',
          '$\\begin{cases} x_1 - x_2 = 1 \\\\ x_1 + x_2 = -2x_3 \\end{cases}$',
          '$\\begin{cases} x_1 - x_2 = 2 \\\\ x_1 + x_2 = x_3 \\end{cases}$'
        ],
        answerIndex: 3,
        hints: [
          'Phân tích vế trái thành $(x_1 - x_2)(x_1 + x_2) = 2x_3$ rồi nhân hai phương trình của từng đường thẳng.'
        ],
        solution: '<p><strong>Đáp án đúng: D.</strong></p><p>Với đường thẳng $\\begin{cases} x_1 - x_2 = 2 \\\\ x_1 + x_2 = x_3, \\end{cases}$ nhân vế theo vế hai phương trình ta thu được $(x_1 - x_2)(x_1 + x_2) = 2x_3 \\iff x_1^2 - x_2^2 = 2x_3$, nên mọi điểm của đường thẳng đều thuộc $(S)$.</p><p>Các phương án còn lại khi nhân hai vế lần lượt cho $x_1^2 - x_2^2 = 4x_3$, $x_1^2 - x_2^2 = x_3$ và $x_1^2 - x_2^2 = -2x_3$ nên không nằm hoàn toàn trên $(S)$.</p>'
      },
      {
        id: 'x2-1.8-4',
        format: 'calc',
        level: 'advanced',
        title: 'Tìm tham số để mặt bậc hai trong $\\mathbf{A}^3$ có điểm kì dị',
        source: 'Tính toán · Tự luyện',
        statement: '<p>Trong $\\mathbf{A}^3$, xét mặt bậc hai $(S): x_1^2 + 2x_2^2 - x_3^2 + 2x_1x_2 + 2x_2x_3 - 2x_2 + 6x_3 + m = 0$. Tìm giá trị tham số $m$ để $(S)$ có điểm kì dị (tức là tâm của $(S)$ nằm trên $(S)$).</p>',
        quickCheck: {
          placeholder: 'VD: -7',
          accept: ['-7', 'm=-7'],
          displayAnswer: '$m = -7$'
        },
        hints: [
          'Giải hệ $A[x] + [a] = 0$ để tìm tọa độ tâm duy nhất $I(x_1, x_2, x_3)$.',
          'Thay tọa độ $I$ vào phương trình $f(x_1, x_2, x_3) = 0$ (hoặc dùng công thức $[a]^*[x_0] + m = 0$).'
        ],
        solution: '<p>Ma trận đối xứng của phần bậc hai và vectơ hệ số bậc nhất là:</p>$$A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 2 & 1 \\\\ 0 & 1 & -1 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} 0 \\\\ -1 \\\\ 3 \\end{pmatrix}.$$<p>Ta có $\\det A = -2 \\neq 0$, nên $(S)$ có tâm duy nhất $I$ thỏa mãn $A[x] + [a] = 0$:</p>$$\\begin{cases} x_1 + x_2 = 0 \\\\ x_1 + 2x_2 + x_3 = 1 \\\\ x_2 - x_3 = -3. \\end{cases}$$<p>Từ (1): $x_1 = -x_2$; từ (3): $x_3 = x_2 + 3$. Thế vào (2): $-x_2 + 2x_2 + (x_2 + 3) = 1 \\implies 2x_2 = -2 \\implies x_2 = -1$. Do đó $I(1, -1, 2)$.</p><p>Mặt bậc hai có điểm kì dị khi và chỉ khi $I \\in (S)$:</p>$$[a]^*[x_0] + m = 0 \\iff 0(1) + (-1)(-1) + 3(2) + m = 0 \\iff 7 + m = 0 \\iff m = -7.$$<p>(Kiểm tra trực tiếp: $f(1, -1, 2) = 1 + 2 - 4 - 2 - 4 + 2 + 12 - 7 = 0$.)</p>'
      }
    ]
  };

  for (var k in extra) {
    if (Object.prototype.hasOwnProperty.call(extra, k)) {
      window.AfinApp.LESSON_EXERCISES[k] = (window.AfinApp.LESSON_EXERCISES[k] || []).concat(extra[k]);
    }
  }
})();
