window.AfinApp = window.AfinApp || {};
window.AfinApp.LESSON_REVIEWS = window.AfinApp.LESSON_REVIEWS || {};

/* =========================================================
   CHƯƠNG I: KHÔNG GIAN AFIN VÀ HÌNH HỌC AFIN (§1.1 - §1.8)
   Dữ liệu tổng hợp & ôn luyện chuyên sâu bám sát
   Giáo trình Nguyễn Mộng Hy & đề thi ĐHSP TP.HCM
   ========================================================= */

window.AfinApp.LESSON_REVIEWS['1.1'] = {
  id: '1.1',
  chapter: 1,
  code: '§1.1',
  title: 'Không gian afin & Hệ điểm độc lập',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề ĐHSP 2026 (Bài 5)',
  oneLineSummary: 'Nắm vững hệ hai tiên đề xây dựng không gian afin và các tiêu chuẩn tương đương để kiểm tra tính độc lập của hệ $m+1$ điểm.',
  focusPoints: [
    'Không gian afin $(\\mathbf{A}, f, \\mathbf{V})$ được xác định bởi 2 tiên đề: dựng điểm duy nhất từ vectơ cho trước và hệ thức Chasles $\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$.',
    'Từ hai tiên đề suy ra mọi tính chất sơ cấp: $\\overrightarrow{MM} = \\vec{0}$, $\\overrightarrow{MN} = -\\overrightarrow{NM}$, $\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$ và quy tắc hình bình hành.',
    'Hệ $m+1$ điểm $A_0, A_1, \\dots, A_m$ độc lập $\\iff$ $m$ vectơ $\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}$ độc lập tuyến tính (vai trò $A_0$ bình đẳng với mọi $A_i$).',
    'Trong $\\mathbf{A}^n$, số điểm tối đa của một hệ điểm độc lập là $n+1$; mọi hệ có từ $n+2$ điểm trở lên đều phụ thuộc.',
    'Hai tiêu chuẩn mạnh để chứng minh độc lập: tiêu chuẩn điểm gốc $O$ tùy ý (tổng hệ số $= 0$) và tiêu chuẩn định thức cấp $n+1$ khác $0$.'
  ],
  coreFormulas: [
    {
      name: 'Hệ thức Chasles & Hiệu hai vectơ',
      latex: '$\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}, \\qquad \\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$',
      note: 'Đúng với mọi điểm $M, N, P, A, B, O \\in \\mathbf{A}$; lưu ý hiệu vectơ lấy điểm sau trừ điểm đầu.'
    },
    {
      name: 'Tiêu chuẩn điểm gốc bất kỳ (Bài 1.1)',
      latex: '$\\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OA_i} = \\vec{0} \\;\\text{ và }\\; \\sum_{i=0}^{m} \\lambda_i = 0 \\implies \\lambda_0 = \\lambda_1 = \\dots = \\lambda_m = 0$',
      note: 'Tương đương với tính độc lập của $A_0, A_1, \\dots, A_m$ với mọi điểm $O \\in \\mathbf{A}$ tùy ý.'
    },
    {
      name: 'Tiêu chuẩn định thức cho $n+1$ điểm trong $\\mathbf{A}^n$',
      latex: '$\\det \\begin{pmatrix} b_{01} & b_{02} & \\dots & b_{0n} & 1 \\\\ b_{11} & b_{12} & \\dots & b_{1n} & 1 \\\\ \\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\ b_{n1} & b_{n2} & \\dots & b_{nn} & 1 \\end{pmatrix} \\neq 0$',
      note: 'Ghép thêm cột toàn số $1$ vào cuối tọa độ $n+1$ điểm $B_0, B_1, \\dots, B_n$; khai triển bằng $(-1)^n \\det[b_{ij}-b_{0j}]_{1\\le i,j\\le n}$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Chứng minh các tiêu chuẩn của hệ điểm độc lập',
      recognition: 'Khi đề yêu cầu chứng minh tiêu chuẩn điểm gốc $O$ tùy ý hoặc chứng minh định thức cấp $n+1$ bổ sung cột $1$ khác $0$.',
      methodSteps: [
        'Bước 1: Nêu định nghĩa hệ $m+1$ điểm độc lập quy về tính độc lập tuyến tính của $m$ vectơ $\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}$.',
        'Bước 2: Nếu dùng gốc $O$ tùy ý, thế $\\lambda_0 = -\\sum_{i=1}^m \\lambda_i$ để đưa $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i}$ về $\\sum_{i=1}^m \\lambda_i \\overrightarrow{A_0A_i}$.',
        'Bước 3: Nếu chứng minh tiêu chuẩn định thức, lấy hàng $1$ trừ vào các hàng $2, \\dots, n+1$ rồi khai triển Laplace theo cột cuối cùng.'
      ],
      examRef: 'Bài 5 — Đề chính thức ĐHSP TP.HCM 2026'
    },
    {
      title: 'Dạng 2: Kiểm tra tính độc lập của hệ điểm hoặc biện luận theo tham số',
      recognition: 'Khi đề cho tọa độ $k$ điểm (thường là $n+1$ điểm) trong $\\mathbf{A}^n$ và hỏi hệ có độc lập không hoặc tìm tham số $m$ để độc lập.',
      methodSteps: [
        'Bước 1: Chọn điểm đầu $A_0$ làm gốc, tính tọa độ các vectơ $\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_k}$.',
        'Bước 2: Nếu có $n+1$ điểm trong $\\mathbf{A}^n$, tính định thức vuông cấp $n$ của $n$ vectơ (hoặc định thức cấp $n+1$ có cột $1$).',
        'Bước 3: Kết luận hệ độc lập khi và chỉ khi định thức khác $0$ (hoặc hạng ma trận tọa độ vectơ bằng số vectơ).'
      ],
      examRef: 'Bài 1.43 Giáo trình Nguyễn Mộng Hy'
    },
    {
      title: 'Dạng 3: Chứng minh hệ điểm mới dựng từ hệ độc lập vẫn độc lập',
      recognition: 'Khi đề cho $A_0, \\dots, A_m$ độc lập và dựng các điểm $B_i$ (trung điểm, chia đoạn theo tỉ lệ) rồi bắt chứng minh $B_i$ độc lập.',
      methodSteps: [
        'Bước 1: Biểu diễn các vectơ xuất phát từ một điểm (ví dụ $\\overrightarrow{A_0B_i}$ hoặc $\\overrightarrow{B_0B_i}$) theo cơ sở $\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$.',
        'Bước 2: Lập ma trận chuyển tọa độ từ hệ vectơ cũ sang hệ vectơ mới.',
        'Bước 3: Chứng minh định thức ma trận này khác $0$ (hoặc dùng giả thiết tổ hợp tuyến tính bằng $\\vec{0}$ suy ra các hệ số bằng $0$).'
      ],
      examRef: 'Dạng chứng minh lý thuyết nâng cao'
    }
  ],
  commonTraps: [
    'Nhầm giữa số chiều $n$ và số điểm tối đa của hệ độc lập: trong $\\mathbf{A}^n$ có tối đa $n+1$ điểm độc lập (tạo ra $n$ vectơ), không phải $n$ điểm.',
    'Khi dùng tiêu chuẩn điểm gốc $O$ tùy ý, quên viết điều kiện $\\sum_{i=0}^m \\lambda_i = 0$ sẽ dẫn đến sai bản chất (vì nếu $\\sum \\lambda_i \\neq 0$ thì có tâm tỉ cự).',
    'Khi biến đổi định thức cấp $n+1$ (lấy hàng $i$ trừ hàng $0$), quên nhân dấu $(-1)^n$ lúc khai triển theo cột $n+1$; tuy kết quả $\\neq 0$ không đổi nhưng bài tự luận sẽ bị trừ điểm trình bày.'
  ],
  selfChecklist: [
    'Tôi phát biểu được chính xác hai tiên đề không gian afin và suy ra 5 tính chất sơ cấp?',
    'Tôi chứng minh trôi chảy tiêu chuẩn định thức cấp $n+1$ khác $0$ (Bài 5 Đề 2026) không cần nhìn tài liệu?',
    'Tôi giải thích được tại sao có thể chọn bất kỳ điểm $A_i$ nào làm gốc khi xét tính độc lập của hệ điểm?',
    'Tôi tính nhanh được hạng hoặc định thức để kiểm tra 4 điểm trong $\\mathbf{A}^3$ có đồng phẳng hay độc lập?'
  ],
  guidedExercises: [
    {
      id: 'ex-1.1-1',
      title: 'Biện luận tham số để 4 điểm độc lập trong $\\mathbf{A}^3$',
      difficulty: 'Cơ bản',
      statement: '<p>Trong không gian afin $\\mathbf{A}^3$ với mục tiêu cho trước, cho bốn điểm $A_0(1, 1, 2)$, $A_1(2, 0, 1)$, $A_2(1, 3, 0)$ và $A_3(0, 2, m)$. Tìm tất cả các giá trị thực của tham số $m$ để hệ bốn điểm $A_0, A_1, A_2, A_3$ độc lập.</p>',
      hints: [
        'Chọn $A_0$ làm gốc và tính tọa độ ba vectơ $\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3}$ (hoặc lập trực tiếp định thức cấp $4$ có cột cuối bằng $1$).',
        'Thực hiện phép biến đổi hàng để đưa ma trận về dạng bậc thang cho dễ tính định thức.'
      ],
      solution: '<p>Theo định nghĩa, hệ bốn điểm $A_0, A_1, A_2, A_3$ trong $\\mathbf{A}^3$ độc lập khi và chỉ khi ba vectơ $\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\overrightarrow{A_0A_3}$ độc lập tuyến tính.</p>' +
        '<p>Ta tính tọa độ của ba vectơ xuất phát từ $A_0$:</p>' +
        '$$\\overrightarrow{A_0A_1} = (1, -1, -1), \\qquad \\overrightarrow{A_0A_2} = (0, 2, -2), \\qquad \\overrightarrow{A_0A_3} = (-1, 1, m - 2).$$' +
        '<p>Xét định thức lập từ tọa độ ba vectơ trên:</p>' +
        '$$\\Delta = \\begin{vmatrix} 1 & -1 & -1 \\\\ 0 & 2 & -2 \\\\ -1 & 1 & m - 2 \\end{vmatrix}.$$' +
        '<p>Cộng hàng $1$ vào hàng $3$ (không làm đổi giá trị định thức):</p>' +
        '$$\\Delta = \\begin{vmatrix} 1 & -1 & -1 \\\\ 0 & 2 & -2 \\\\ 0 & 0 & m - 3 \\end{vmatrix} = 1 \\cdot 2 \\cdot (m - 3) = 2(m - 3).$$' +
        '<p>Ba vectơ độc lập tuyến tính $\\iff \\Delta \\neq 0 \\iff 2(m - 3) \\neq 0 \\iff m \\neq 3$. Vậy hệ bốn điểm đã cho độc lập khi và chỉ khi $m \\neq 3$.</p>'
    },
    {
      id: 'ex-1.1-2',
      title: 'Kiểm tra tính độc lập của hệ điểm dựng từ trung điểm',
      difficulty: 'Thi cử',
      statement: '<p>Trong không gian afin $\\mathbf{A}^3$, cho hệ bốn điểm độc lập $A_0, A_1, A_2, A_3$. Gọi $M_1, M_2, M_3$ lần lượt là trung điểm của các đoạn thẳng $A_0A_1$, $A_1A_2$ và $A_2A_3$. Chứng minh rằng hệ bốn điểm $A_0, M_1, M_2, M_3$ cũng là một hệ điểm độc lập trong $\\mathbf{A}^3$.</p>',
      hints: [
        'Hệ $A_0, M_1, M_2, M_3$ độc lập $\\iff$ ba vectơ $\\overrightarrow{A_0M_1}, \\overrightarrow{A_0M_2}, \\overrightarrow{A_0M_3}$ độc lập tuyến tính.',
        'Biểu diễn ba vectơ này theo cơ sở $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ với $\\vec{u}_i = \\overrightarrow{A_0A_i}$ rồi tính định thức ma trận chuyển (hoặc khử hệ số từ tổ hợp tuyến tính bằng $\\vec{0}$).'
      ],
      solution: '<p>Đặt $\\vec{u}_1 = \\overrightarrow{A_0A_1}$, $\\vec{u}_2 = \\overrightarrow{A_0A_2}$, $\\vec{u}_3 = \\overrightarrow{A_0A_3}$. Vì $A_0, A_1, A_2, A_3$ độc lập nên $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ là một hệ vectơ độc lập tuyến tính.</p>' +
        '<p>Theo định nghĩa trung điểm, ta biểu diễn $\\overrightarrow{A_0M_1}, \\overrightarrow{A_0M_2}, \\overrightarrow{A_0M_3}$ theo $\\vec{u}_1, \\vec{u}_2, \\vec{u}_3$:</p>' +
        '$$\\overrightarrow{A_0M_1} = \\frac{1}{2}\\overrightarrow{A_0A_1} = \\frac{1}{2}\\vec{u}_1,$$' +
        '$$\\overrightarrow{A_0M_2} = \\frac{1}{2}(\\overrightarrow{A_0A_1} + \\overrightarrow{A_0A_2}) = \\frac{1}{2}\\vec{u}_1 + \\frac{1}{2}\\vec{u}_2,$$' +
        '$$\\overrightarrow{A_0M_3} = \\frac{1}{2}(\\overrightarrow{A_0A_2} + \\overrightarrow{A_0A_3}) = \\frac{1}{2}\\vec{u}_2 + \\frac{1}{2}\\vec{u}_3.$$' +
        '<p>Ma trận tọa độ của bộ ba vectơ $\\{\\overrightarrow{A_0M_1}, \\overrightarrow{A_0M_2}, \\overrightarrow{A_0M_3}\\}$ đối với hệ độc lập tuyến tính $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ là ma trận tam giác dưới:</p>' +
        '$$M = \\begin{pmatrix} 1/2 & 0 & 0 \\\\ 1/2 & 1/2 & 0 \\\\ 0 & 1/2 & 1/2 \\end{pmatrix} \\implies \\det M = \\frac{1}{2} \\cdot \\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{8} \\neq 0.$$' +
        '<p>Suy ra ba vectơ $\\overrightarrow{A_0M_1}, \\overrightarrow{A_0M_2}, \\overrightarrow{A_0M_3}$ độc lập tuyến tính. Vậy bốn điểm $A_0, M_1, M_2, M_3$ lập thành một hệ điểm độc lập trong $\\mathbf{A}^3$.</p>'
    }
  ],
  relatedLab: { id: 'affine', label: 'Lab 1: Biến đổi Afin A²' },
  relatedGame: { id: 'proofs', label: 'Xếp chứng minh định lí' }
};

window.AfinApp.LESSON_REVIEWS['1.2'] = {
  id: '1.2',
  chapter: 1,
  code: '§1.2',
  title: 'Tọa độ afin & Đổi mục tiêu afin',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Thường gặp ở câu 2đ (Đề thử #1 - Bài 1)',
  oneLineSummary: 'Phân biệt chính xác quy ước ma trận chuyển $C$ (theo hàng) và $C^*$ (chuyển vị) trong công thức đổi mục tiêu $[x] = C^*[x\'] + [a_0]$.',
  focusPoints: [
    'Mục tiêu afin $\\{E_0; E_1, \\dots, E_n\\}$ gồm $n+1$ điểm độc lập; gốc $E_0$ có tọa độ $(0,\\dots,0)$ và cơ sở nền là $\\{\\vec{e}_i = \\overrightarrow{E_0E_i}\\}_{i=1}^n$.',
    'Tọa độ của điểm $X$ là bộ hệ số phân tích $\\overrightarrow{E_0X} = \\sum_{i=1}^n x_i\\vec{e}_i$; tọa độ của vectơ $\\overrightarrow{XY}$ là $(y_1-x_1, \\dots, y_n-x_n)$.',
    'Theo giáo trình Nguyễn Mộng Hy, ma trận chuyển $C$ viết tọa độ các vectơ cơ sở mới $\\vec{e}\'_i = \\overrightarrow{E\'_0E\'_i}$ theo HÀNG ($c_{ij} = a_{ij} - a_{0j}$).',
    'Do $C$ viết theo hàng nên ma trận chuyển vị $C^*$ đặt tọa độ $\\vec{e}\'_i$ theo CỘT, dẫn tới công thức đổi mục tiêu thuận $[x] = C^*[x\'] + [a_0]$.',
    'Công thức đổi tọa độ vectơ không chứa $[a_0]$: $[\\vec{u}] = C^*[\\vec{u}\']$.'
  ],
  coreFormulas: [
    {
      name: 'Ma trận chuyển $C$ (theo hàng) & Chuyển vị $C^*$',
      latex: '$C = \\bigl[a_{ij} - a_{0j}\\bigr]_{1 \\le i,j \\le n}, \\qquad C^* = C^T = \\begin{bmatrix} | & & | \\\\ [\\vec{e}\'_1] & \\dots & [\\vec{e}\'_n] \\\\ | & & | \\end{bmatrix}$',
      note: 'Hàng $i$ của $C$ (tức cột $i$ của $C^*$) là tọa độ vectơ cơ sở mới $\\overrightarrow{E\'_0E\'_i}$ trong cơ sở cũ.'
    },
    {
      name: 'Công thức đổi tọa độ điểm (thuận & nghịch)',
      latex: '$[x] = C^*[x\'] + [a_0] \\quad \\Longleftrightarrow \\quad [x\'] = (C^*)^{-1}([x] - [a_0])$',
      note: '$[a_0] = (a_{01}, \\dots, a_{0n})^T$ là tọa độ gốc mới $E\'_0$ đối với mục tiêu cũ.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Lập công thức đổi mục tiêu từ tọa độ các đỉnh mới',
      recognition: 'Khi đề cho tọa độ của gốc mới $E\'_0$ và các đỉnh $E\'_1, \\dots, E\'_n$ (hoặc cho các điểm hình học như trọng tâm, hình bình hành, tứ diện) trong mục tiêu cũ.',
      methodSteps: [
        'Bước 1: Xác định tọa độ của $E\'_0, E\'_1, \\dots, E\'_n$ trong mục tiêu cũ.',
        'Bước 2: Tính các vectơ cơ sở mới $\\vec{e}\'_i = \\overrightarrow{E\'_0E\'_i} = (a_{i1}-a_{01}, \\dots, a_{in}-a_{0n})$.',
        'Bước 3: Xếp các $\\vec{e}\'_i$ thành các cột của $C^*$ (tức các hàng của $C$) và viết $[x] = C^*[x\'] + [a_0]$.',
        'Bước 4: Nghịch đảo ma trận $C^*$ để rút ra công thức ngược $[x\'] = (C^*)^{-1}([x] - [a_0])$ khi cần tìm tọa độ mới.'
      ],
      examRef: 'Bài 1a — Đề thi thử chuẩn cấu trúc #1'
    },
    {
      title: 'Dạng 2: Chuyển phương trình đường, mặt hoặc tìm ảnh/tọa độ qua đổi mục tiêu',
      recognition: 'Khi đề cho tọa độ một điểm $M$ hoặc phương trình đường thẳng/siêu phẳng trong mục tiêu cũ và hỏi biểu thức trong mục tiêu mới (hoặc ngược lại).',
      methodSteps: [
        'Bước 1: Thay $[x] = C^*[x\'] + [a_0]$ trực tiếp vào phương trình cũ để thu được phương trình mới theo $[x\']$.',
        'Bước 2: Để tìm tọa độ mới của một điểm $M$, thay $[x_M]$ vào công thức nghịch $[x\'] = (C^*)^{-1}([x_M] - [a_0])$.',
        'Bước 3: Thử lại nhanh bằng cách thay $[x\'] = (1,0,\\dots,0)^T$ vào công thức thuận xem có ra đúng $E\'_1$ không.'
      ],
      examRef: 'Bài 1.5, 1.8 Giáo trình Nguyễn Mộng Hy'
    }
  ],
  commonTraps: [
    'Lỗi kinh điển nhất: quên chuyển vị $C$ thành $C^*$ (tức lấy nguyên ma trận viết theo hàng nhân vào cột $[x\']$), dẫn đến sai toàn bộ kết quả khi $C$ không đối xứng!',
    'Tính nhầm vectơ cơ sở mới $\\vec{e}\'_i = \\overrightarrow{E\'_0E\'_i}$ thành $\\overrightarrow{E_0E\'_i}$ (quên trừ đi tọa độ gốc mới $a_0$).',
    'Đảo nhầm chiều thuận và chiều nghịch giữa $[x]$ và $[x\']$: luôn nhớ $[x]$ (cũ) biểu diễn theo $[x\']$ (mới) qua $C^*[x\'] + [a_0]$.'
  ],
  selfChecklist: [
    'Tôi giải thích được bản chất tại sao công thức đổi mục tiêu lại là $[x] = C^*[x\'] + [a_0]$ chứ không phải $C[x\'] + [a_0]$?',
    'Tôi tự tin tính $(C^*)^{-1}$ nhanh và chính xác cho ma trận cấp $2$ và cấp $3$?',
    'Tôi biết cách kiểm tra chéo kết quả đổi mục tiêu bằng cách thay $E\'_0, E\'_1, \\dots, E\'_n$?',
    'Tôi xác định đúng tọa độ các đỉnh của tam giác, hình bình hành, tứ diện khi chọn mục tiêu gắn liền với hình?'
  ],
  guidedExercises: [
    {
      id: 'ex-1.2-1',
      title: 'Lập công thức đổi mục tiêu thuận, nghịch trong $\\mathbf{A}^2$',
      difficulty: 'Thi cử',
      statement: '<p>Trong mặt phẳng afin $\\mathbf{A}^2$ với mục tiêu cũ $\\{E_0; E_1, E_2\\}$, cho mục tiêu mới $\\{E\'_0; E\'_1, E\'_2\\}$ có tọa độ trong mục tiêu cũ là $E\'_0(1, 2)$, $E\'_1(3, 1)$ và $E\'_2(2, 5)$.</p><p><strong>a)</strong> Lập công thức đổi tọa độ thuận và nghịch giữa hai mục tiêu.</p><p><strong>b)</strong> Tìm tọa độ mới của điểm $M(4, 3)$ và tọa độ cũ của điểm $N$ biết $N$ có tọa độ mới là $(2, -1)$.</p>',
      hints: [
        'Tính $\\vec{e}\'_1 = \\overrightarrow{E\'_0E\'_1}$ và $\\vec{e}\'_2 = \\overrightarrow{E\'_0E\'_2}$.',
        'Xếp tọa độ $\\vec{e}\'_1, \\vec{e}\'_2$ theo hàng để viết $C$, rồi chuyển vị thành $C^*$ để lập $[x] = C^*[x\'] + [a_0]$.'
      ],
      solution: '<p><strong>a)</strong> Tọa độ các vectơ cơ sở mới đối với cơ sở cũ $\\{\\overrightarrow{E_0E_1}, \\overrightarrow{E_0E_2}\\}$ là:</p>' +
        '$$\\vec{e}\'_1 = \\overrightarrow{E\'_0E\'_1} = (3 - 1,\\ 1 - 2) = (2, -1), \\qquad \\vec{e}\'_2 = \\overrightarrow{E\'_0E\'_2} = (2 - 1,\\ 5 - 2) = (1, 3).$$' +
        '<p>Ma trận chuyển $C$ (theo hàng) và ma trận chuyển vị $C^*$ (theo cột) là:</p>' +
        '$$C = \\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix} \\implies C^* = \\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\end{pmatrix}, \\qquad \\det C^* = 2\\cdot 3 - 1\\cdot(-1) = 7 \\neq 0.$$' +
        '<p>Công thức đổi tọa độ thuận $[x] = C^*[x\'] + [a_0]$ là:</p>' +
        '$$\\begin{cases} x_1 = 2x\'_1 + x\'_2 + 1 \\\\ x_2 = -x\'_1 + 3x\'_2 + 2. \\end{cases}$$' +
        '<p>Nghịch đảo ma trận $(C^*)^{-1} = \\frac{1}{7}\\begin{pmatrix} 3 & -1 \\\\ 1 & 2 \\end{pmatrix}$, suy ra công thức đổi tọa độ nghịch:</p>' +
        '$$\\begin{pmatrix} x\'_1 \\\\ x\'_2 \\end{pmatrix} = \\frac{1}{7}\\begin{pmatrix} 3 & -1 \\\\ 1 & 2 \\end{pmatrix}\\begin{pmatrix} x_1 - 1 \\\\ x_2 - 2 \\end{pmatrix} \\iff \\begin{cases} x\'_1 = \\frac{3x_1 - x_2 - 1}{7} \\\\ x\'_2 = \\frac{x_1 + 2x_2 - 5}{7}. \\end{cases}$$' +
        '<p><strong>b)</strong> Thay $M(x_1, x_2) = (4, 3)$ vào công thức nghịch:</p>' +
        '$$x\'_1 = \\frac{3(4) - 3 - 1}{7} = \\frac{8}{7}, \\qquad x\'_2 = \\frac{4 + 2(3) - 5}{7} = \\frac{5}{7} \\implies M\'\\left(\\frac{8}{7}, \\frac{5}{7}\\right).$$' +
        '<p>Thay $N\'(x\'_1, x\'_2) = (2, -1)$ vào công thức thuận:</p>' +
        '$$x_1 = 2(2) + (-1) + 1 = 4, \\qquad x_2 = -(2) + 3(-1) + 2 = -3 \\implies N(4, -3).$$'
    },
    {
      id: 'ex-1.2-2',
      title: 'Đổi mục tiêu gắn với hình lăng trụ/tứ diện trong $\\mathbf{A}^3$',
      difficulty: 'Cơ bản',
      statement: '<p>Trong $\\mathbf{A}^3$, cho hình bình hành $ABCD$ và điểm $S$ nằm ngoài mặt phẳng $(ABCD)$. Lập công thức đổi mục tiêu từ mục tiêu cũ $\\{A; B, D, S\\}$ sang mục tiêu mới $\\{C; A, B, S\\}$, rồi tìm tọa độ mới của trọng tâm $G$ của tứ diện $SABC$.</p>',
      hints: [
        'Trong mục tiêu $\\{A; B, D, S\\}$, viết tọa độ $A, B, D, S$ và suy ra $C(1, 1, 0)$ từ $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$.',
        'Tính tọa độ $G = \\frac{S + A + B + C}{4}$ rồi dùng công thức nghịch (hoặc kiểm tra lại bằng $\\overrightarrow{CG}$).'
      ],
      solution: '<p>Đối với mục tiêu cũ $\\{A; B, D, S\\}$: $A(0,0,0)$, $B(1,0,0)$, $D(0,1,0)$, $S(0,0,1)$ và vì $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$ nên $C(1, 1, 0)$.</p>' +
        '<p>Các vectơ cơ sở mới theo cơ sở cũ là $\\overrightarrow{CA} = (-1, -1, 0)$, $\\overrightarrow{CB} = (0, -1, 0)$, $\\overrightarrow{CS} = (-1, -1, 1)$. Suy ra:</p>' +
        '$$C = \\begin{pmatrix} -1 & -1 & 0 \\\\ 0 & -1 & 0 \\\\ -1 & -1 & 1 \\end{pmatrix} \\implies C^* = \\begin{pmatrix} -1 & 0 & -1 \\\\ -1 & -1 & -1 \\\\ 0 & 0 & 1 \\end{pmatrix}, \\qquad [a_0] = \\begin{pmatrix} 1 \\\\ 1 \\\\ 0 \\end{pmatrix}.$$' +
        '<p>Công thức thuận $[x] = C^*[x\'] + [a_0]$:</p>' +
        '$$\\begin{cases} x_1 = -x\'_1 - x\'_3 + 1 \\\\ x_2 = -x\'_1 - x\'_2 - x\'_3 + 1 \\\\ x_3 = x\'_3 \\end{cases} \\iff \\begin{cases} x\'_1 = 1 - x_1 - x_3 \\\\ x\'_2 = x_1 - x_2 \\\\ x\'_3 = x_3. \\end{cases}$$' +
        '<p>Trọng tâm $G$ của tứ diện $SABC$ có tọa độ trong mục tiêu cũ là $G = \\left(\\frac{0+0+1+1}{4}, \\frac{0+0+0+1}{4}, \\frac{1+0+0+0}{4}\\right) = \\left(\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{4}\\right)$.</p>' +
        '<p>Thay vào công thức nghịch ta được $x\'_1 = 1 - \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$, $x\'_2 = \\frac{1}{2} - \\frac{1}{4} = \\frac{1}{4}$, $x\'_3 = \\frac{1}{4}$. Vậy $G$ có tọa độ mới là $\\left(\\frac{1}{4}, \\frac{1}{4}, \\frac{1}{4}\\right)$.</p>'
    }
  ],
  relatedLab: { id: 'affine', label: 'Lab 1: Biến đổi Afin A²' },
  relatedGame: { id: 'speedrun', label: 'Speedrun: Giải nhanh đổi mục tiêu' }
};

window.AfinApp.LESSON_REVIEWS['1.3'] = {
  id: '1.3',
  chapter: 1,
  code: '§1.3',
  title: 'Các phẳng, Phương trình & Vị trí tương đối',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề ĐHSP 2026 (Bài 3a) & Đề thử #2 (Bài 1)',
  oneLineSummary: 'Thành thạo chuyển đổi giữa phương trình tham số và tổng quát của $m$-phẳng, xét đủ 6 trường hợp vị trí tương đối và chứng minh công thức số chiều $\\dim(\\alpha + \\beta)$.',
  focusPoints: [
    'Cái phẳng $m$-chiều qua $I$ có phương $\\vec{\\alpha}$ ($\\dim\\vec{\\alpha}=m$) là $\\alpha = \\{M \\in \\mathbf{A} \\mid \\overrightarrow{IM} \\in \\vec{\\alpha}\\}$; siêu phẳng ứng với $m = n-1$.',
    'Qua $m+1$ điểm độc lập có duy nhất một $m$-phẳng; PT tham số dùng $m$ tham số (hạng $m$), PT tổng quát gồm $n-m$ PT tuyến tính độc lập (hạng $n-m$).',
    'Tiêu chuẩn cắt nhau: $\\alpha \\cap \\beta \\neq \\varnothing \\iff \\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$ với $A \\in \\alpha, B \\in \\beta$ tùy ý.',
    'Vị trí tương đối của $A^p, A^q$ ($p \\le q$) phụ thuộc vào $\\alpha \\cap \\beta$ (rỗng hay khác rỗng) và $r = \\dim(\\vec{\\alpha} \\cap \\vec{\\beta})$ (lớn hơn $0$ hay bằng $0$).',
    'Công thức $\\dim(\\alpha + \\beta)$: khi $\\alpha \\cap \\beta = \\varnothing$, phải CỘNG THÊM $1$ vào $\\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta})$.'
  ],
  coreFormulas: [
    {
      name: 'Phương trình tham số $m$-phẳng qua $A_0$',
      latex: '$x_i = a_{0i} + \\sum_{j=1}^{m} t_j b_{ji} \\quad (i = 1, \\dots, n), \\qquad \\operatorname{rank}[b_{ji}]_{m \\times n} = m$',
      note: 'Với $\\vec{u}_j = (b_{j1}, \\dots, b_{jn})$ là cơ sở của phương $\\vec{\\alpha}$; khi $m=0$ thì $x_i = a_{0i}$.'
    },
    {
      name: 'Phương trình tổng quát $m$-phẳng trong $\\mathbf{A}^n$',
      latex: '$\\sum_{j=1}^{n} c_{ij} x_j + c_i = 0 \\quad (i = 1, \\dots, n - m), \\qquad \\operatorname{rank}[c_{ij}]_{(n-m) \\times n} = n - m$',
      note: 'Thể hiện $m$-phẳng là giao của $n - m$ siêu phẳng độc lập.'
    },
    {
      name: 'Tiêu chuẩn cắt nhau & Công thức số chiều $\\dim(\\alpha + \\beta)$',
      latex: '$\\dim(\\alpha + \\beta) = \\begin{cases} \\dim\\alpha + \\dim\\beta - \\dim(\\alpha \\cap \\beta), & \\text{nếu } \\alpha \\cap \\beta \\neq \\varnothing \\\\ \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1, & \\text{nếu } \\alpha \\cap \\beta = \\varnothing \\end{cases}$',
      note: 'Điều kiện cắt nhau: $\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$ với $A \\in \\alpha, B \\in \\beta$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Lập PT tham số và PT tổng quát của $m$-phẳng trong $\\mathbf{A}^n$ ($n=4, 5$)',
      recognition: 'Khi đề cho $m+1$ điểm độc lập (hoặc 1 điểm và $m$ vectơ chỉ phương) và yêu cầu viết PT tham số / PT tổng quát.',
      methodSteps: [
        'Bước 1: Chọn điểm gốc $A_0$ và lập $m$ vectơ $\\vec{u}_j = \\overrightarrow{A_0A_j}$, viết ngay PT tham số $n$ dòng với $m$ tham số $t_1, \\dots, t_m$.',
        'Bước 2: Chọn $m$ phương trình độc lập để giải $t_1, \\dots, t_m$ theo $m$ tọa độ (ví dụ $x_1, \\dots, x_m$).',
        'Bước 3: Thế $t_1, \\dots, t_m$ vào $n - m$ phương trình còn lại để thu được hệ $n - m$ phương trình tổng quát (kiểm tra hạng bằng $n-m$).'
      ],
      examRef: 'Bài 3a — Đề chính thức ĐHSP TP.HCM 2026'
    },
    {
      title: 'Dạng 2: Xét vị trí tương đối hai phẳng và tính $\\dim(\\alpha + \\beta)$',
      recognition: 'Khi đề cho hai phẳng $\\alpha, \\beta$ (dạng tham số hoặc tổng quát) trong $\\mathbf{A}^4, \\mathbf{A}^5$ và hỏi vị trí tương đối, giao điểm, số chiều phẳng tổng.',
      methodSteps: [
        'Bước 1: Giải hệ giao $\\alpha \\cap \\beta$ để biết $\\alpha \\cap \\beta$ là rỗng hay một $r$-phẳng.',
        'Bước 2: Giải hệ thuần nhất (hoặc kiểm tra sự độc lập của các cơ sở phương) để tìm $r = \\dim(\\vec{\\alpha} \\cap \\vec{\\beta})$.',
        'Bước 3: Đối chiếu bảng vị trí tương đối (cắt, chứa, song song, chéo nhau không hoàn toàn nếu $r>0$ và $\\alpha\\cap\\beta=\\varnothing$, chéo nhau hoàn toàn nếu $r=0$ và $\\alpha\\cap\\beta=\\varnothing$) và áp dụng công thức $\\dim(\\alpha + \\beta)$.'
      ],
      examRef: 'Bài 1b — Đề thi thử chuẩn cấu trúc #2'
    },
    {
      title: 'Dạng 3: Chứng minh công thức $\\dim(\\alpha + \\beta)$ hoặc tiêu chuẩn cắt nhau',
      recognition: 'Khi đề hỏi chứng minh lý thuyết cho trường hợp $\\alpha \\cap \\beta \\neq \\varnothing$ hoặc $\\alpha \\cap \\beta = \\varnothing$.',
      methodSteps: [
        'Bước 1: Nếu $\\alpha \\cap \\beta = \\varnothing$, lấy $A \\in \\alpha, B \\in \\beta$ và chứng minh phản chứng $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$.',
        'Bước 2: Dựng phẳng $\\gamma$ qua $A$ có phương $(\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\operatorname{span}(\\overrightarrow{AB})$ và chứng minh $\\gamma = \\alpha + \\beta$ (nhỏ nhất chứa $\\alpha, \\beta$).',
        'Bước 3: Dùng định lí Grassmann cho không gian vectơ để suy ra $\\dim(\\alpha + \\beta)$.'
      ],
      examRef: 'Bài 1a — Đề thi thử chuẩn cấu trúc #2'
    }
  ],
  commonTraps: [
    'Quên cộng $+1$ trong công thức $\\dim(\\alpha + \\beta)$ khi $\\alpha \\cap \\beta = \\varnothing$ (nhầm sang công thức Grassmann thông thường của không gian vectơ).',
    'Nhầm lẫn giữa "chéo nhau hoàn toàn" ($\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$) và "chéo nhau không hoàn toàn" ($\\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) > 0$ nhưng $< \\min(p,q)$ và $\\alpha \\cap \\beta = \\varnothing$) trong $\\mathbf{A}^4$ trở lên.',
    'Viết thiếu số phương trình tổng quát hoặc viết thừa phương trình phụ thuộc tuyến tính (số phương trình độc lập của $m$-phẳng trong $\\mathbf{A}^n$ phải đúng bằng $n - m$).'
  ],
  selfChecklist: [
    'Tôi chuyển đổi thành thạo từ PT tham số sang PT tổng quát của một $m$-phẳng trong $\\mathbf{A}^4, \\mathbf{A}^5$?',
    'Tôi nhớ đủ 6 tình huống trong bảng vị trí tương đối giữa $A^p$ và $A^q$ ($p \\le q$)?',
    'Tôi chứng minh được công thức $\\dim(\\alpha + \\beta)$ ở cả hai trường hợp $\\alpha \\cap \\beta \\neq \\varnothing$ và $\\alpha \\cap \\beta = \\varnothing$?',
    'Tôi phân biệt được hai đường thẳng/mặt phẳng song song với chéo nhau không hoàn toàn trong $\\mathbf{A}^4$?'
  ],
  guidedExercises: [
    {
      id: 'ex-1.3-1',
      title: 'Lập PT tham số và PT tổng quát của $2$-phẳng trong $\\mathbf{A}^4$',
      difficulty: 'Cơ bản',
      statement: '<p>Trong $\\mathbf{A}^4$ với mục tiêu afin đã chọn, cho ba điểm $A(1, 0, 2, -1)$, $B(2, 1, 3, 0)$ và $C(0, 1, 4, -2)$. Chứng minh $A, B, C$ xác định một mặt phẳng $(P)$, sau đó viết phương trình tham số và phương trình tổng quát của $(P)$.</p>',
      hints: [
        'Tính $\\vec{u}_1 = \\overrightarrow{AB}$ và $\\vec{u}_2 = \\overrightarrow{AC}$, kiểm tra chúng không cùng phương.',
        'Từ PT tham số, giải $t_1, t_2$ theo $x_1, x_2$ rồi thế vào hai phương trình của $x_3, x_4$.'
      ],
      solution: '<p>Ta có $\\vec{u}_1 = \\overrightarrow{AB} = (1, 1, 1, 1)$ và $\\vec{u}_2 = \\overrightarrow{AC} = (-1, 1, 2, -1)$. Vì $\\begin{vmatrix} 1 & 1 \\\\ -1 & 1 \\end{vmatrix} = 2 \\neq 0$, hai vectơ $\\vec{u}_1, \\vec{u}_2$ độc lập tuyến tính nên $A, B, C$ độc lập và xác định duy nhất một $2$-phẳng $(P)$.</p>' +
        '<p><strong>1. Phương trình tham số của $(P)$</strong> (từ $\\overrightarrow{AX} = t_1\\vec{u}_1 + t_2\\vec{u}_2$):</p>' +
        '$$\\begin{cases} x_1 = 1 + t_1 - t_2 & (1) \\\\ x_2 = t_1 + t_2 & (2) \\\\ x_3 = 2 + t_1 + 2t_2 & (3) \\\\ x_4 = -1 + t_1 - t_2 & (4) \\end{cases} \\quad (t_1, t_2 \\in \\mathbb{R}).$$' +
        '<p><strong>2. Phương trình tổng quát của $(P)$:</strong> Từ $(1)$ và $(2)$ ta giải được:</p>' +
        '$$t_1 - t_2 = x_1 - 1, \\qquad t_1 = \\frac{x_1 + x_2 - 1}{2}, \\qquad t_2 = \\frac{x_2 - x_1 + 1}{2}.$$' +
        '<p>Thế vào $(3)$: $x_3 = 2 + \\frac{x_1 + x_2 - 1}{2} + (x_2 - x_1 + 1) \\iff x_1 - 3x_2 + 2x_3 - 5 = 0$.</p>' +
        '<p>Thế $t_1 - t_2 = x_1 - 1$ vào $(4)$: $x_4 = -1 + (x_1 - 1) \\iff x_1 - x_4 - 2 = 0$.</p>' +
        '<p>Vậy phương trình tổng quát của $(P)$ là hệ $4 - 2 = 2$ phương trình độc lập:</p>' +
        '$$(P): \\begin{cases} x_1 - 3x_2 + 2x_3 - 5 = 0 \\\\ x_1 - x_4 - 2 = 0. \\end{cases}$$'
    },
    {
      id: 'ex-1.3-2',
      title: 'Vị trí tương đối của đường thẳng và $2$-phẳng trong $\\mathbf{A}^4$',
      difficulty: 'Thi cử',
      statement: '<p>Trong $\\mathbf{A}^4$, xét vị trí tương đối của đường thẳng $(d): \\begin{cases} x_1 = 1 + t \\\\ x_2 = 2 - t \\\\ x_3 = t \\\\ x_4 = 1 + 2t \\end{cases}$ và mặt phẳng $(P): \\begin{cases} x_1 + x_2 - x_3 + x_4 = 4 \\\\ 2x_1 - x_2 + x_3 = 0. \\end{cases}$ Tìm giao $(d) \\cap (P)$ (nếu có) và tính $\\dim(d + P)$.</p>',
      hints: [
        'Thế tọa độ tham số của $(d)$ vào cả hai phương trình của $(P)$ để xét $(d) \\cap (P)$.',
        'Kiểm tra xem VTCP của $(d)$ có thuộc $\\vec{P}$ hay không rồi áp dụng công thức $\\dim(d + P)$.'
      ],
      solution: '<p>Phương trình của $(P)$ có hạng $2$ nên $\\dim P = 4 - 2 = 2$. Đường thẳng $(d)$ có $\\dim d = 1$ với vectơ chỉ phương $\\vec{u} = (1, -1, 1, 2)$.</p>' +
        '<p>Xét giao điểm $(d) \\cap (P)$ bằng cách thay $(d)$ vào hệ của $(P)$:</p>' +
        '$$\\begin{cases} (1 + t) + (2 - t) - t + (1 + 2t) = 4 \\\\ 2(1 + t) - (2 - t) + t = 0 \\end{cases} \\iff \\begin{cases} 4 + t = 4 \\\\ 4t = 0 \\end{cases} \\iff t = 0.$$' +
        '<p>Hệ có nghiệm duy nhất $t = 0$, suy ra $(d)$ và $(P)$ <strong>cắt nhau tại một điểm duy nhất</strong> $I(1, 2, 0, 1)$.</p>' +
        '<p>(Kiểm tra phương: thay $\\vec{u} = (1,-1,1,2)$ vào PT thuần nhất thứ nhất của $\\vec{P}$ được $1 - 1 - 1 + 2 = 1 \\neq 0$, nên $\\vec{d} \\cap \\vec{P} = \\{\\vec{0}\\}$.)</p>' +
        '<p>Vì $d \\cap P = \\{I\\}$ là $0$-phẳng nên $\\dim(d \\cap P) = 0$. Áp dụng công thức số chiều:</p>' +
        '$$\\dim(d + P) = \\dim d + \\dim P - \\dim(d \\cap P) = 1 + 2 - 0 = 3.$$'
    }
  ],
  relatedLab: null,
  relatedGame: { id: 'proofs', label: 'Xếp chứng minh định lí' }
};

window.AfinApp.LESSON_REVIEWS['1.4'] = {
  id: '1.4',
  chapter: 1,
  code: '§1.4',
  title: 'Tâm tỉ cự & Trọng tâm',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Thường gặp ở câu 2đ (Đề thử #1 - Bài 1b)',
  oneLineSummary: 'Làm chủ định lí tồn tại duy nhất tâm tỉ cự khi $\\sum \\lambda_i \\neq 0$, quy tắc kết hợp tâm tỉ cự để chứng minh thẳng hàng và đồng quy.',
  focusPoints: [
    'Nếu $\\sum_{i=1}^k \\lambda_i \\neq 0$, tồn tại duy nhất điểm $G$ (tâm tỉ cự) sao cho $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$.',
    'Với $O$ tùy ý, $\\overrightarrow{OG} = \\frac{1}{\\sum \\lambda_i} \\sum_{i=1}^k \\lambda_i \\overrightarrow{OP_i}$; nếu $\\sum \\lambda_i = 0$ thì $\\sum \\lambda_i \\overrightarrow{MP_i}$ là vectơ không đổi (không phụ thuộc $M$).',
    'Tính đồng nhất: nhân bộ hệ số với $c \\neq 0$ không đổi $G$; khi $\\lambda_1 = \\dots = \\lambda_k = 1$, $G$ là trọng tâm (với $k=2$ là trung điểm).',
    'Quy tắc kết hợp: thay tập con $(P_1, \\dots, P_m)$ có $\\Lambda = \\sum_{j=1}^m \\lambda_j \\neq 0$ bởi tâm tỉ cự $H$ của tập con đó gắn với hệ số $\\Lambda$.',
    'Tập hợp mọi tâm tỉ cự của $m+1$ điểm độc lập $P_0, \\dots, P_m$ (khi $\\sum_{i=0}^m \\lambda_i = 1$) chính là $m$-phẳng qua các điểm đó.'
  ],
  coreFormulas: [
    {
      name: 'Định nghĩa & Công thức điểm gốc tùy ý',
      latex: '$\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0} \\iff \\overrightarrow{OG} = \\frac{1}{\\sum_{i=1}^k \\lambda_i} \\sum_{i=1}^k \\lambda_i \\overrightarrow{OP_i} \\quad \\left(\\sum_{i=1}^k \\lambda_i \\neq 0\\right)$',
      note: 'Là công cụ cốt lõi để chèn điểm gốc $O$ và sử dụng quy tắc kết hợp.'
    },
    {
      name: 'Tọa độ afin của tâm tỉ cự',
      latex: '$X_j = \\frac{\\sum_{i=1}^k \\lambda_i x_j^{(i)}}{\\sum_{i=1}^k \\lambda_i} \\quad (j = 1, 2, \\dots, n)$',
      note: 'Cho phép tính nhanh tọa độ trọng tâm, điểm chia đoạn theo tỉ số cho trước.'
    },
    {
      name: 'Đặc trưng $m$-phẳng qua tọa độ tỉ cự',
      latex: '$M \\in (P_0 P_1 \\dots P_m) \\iff \\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OP_i} \\;\\text{ với }\\; \\sum_{i=0}^m \\lambda_i = 1$',
      note: 'Ở đây $P_0, \\dots, P_m$ là $m+1$ điểm độc lập và bộ $(\\lambda_0, \\dots, \\lambda_m)$ là duy nhất.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Tính tọa độ tâm tỉ cự hoặc tìm điểm chưa biết từ hệ thức tâm tỉ cự',
      recognition: 'Khi đề cho tọa độ các điểm và bộ hệ số $\\lambda_i$ (hoặc cho $G$ là trọng tâm/tâm tỉ cự và tìm đỉnh còn lại).',
      methodSteps: [
        'Bước 1: Kiểm tra $\\Lambda = \\sum \\lambda_i \\neq 0$.',
        'Bước 2: Áp dụng công thức tọa độ $X_j = \\frac{\\sum \\lambda_i x_j^{(i)}}{\\Lambda}$.',
        'Bước 3: Nếu ẩn là một điểm $P_k$ với hệ số $\\lambda_k \\neq 0$, rút $\\lambda_k \\overrightarrow{OP_k} = \\Lambda\\overrightarrow{OG} - \\sum_{i \\neq k} \\lambda_i \\overrightarrow{OP_i}$.'
      ],
      examRef: 'Bài tập cơ bản Chương I'
    },
    {
      title: 'Dạng 2: Dùng quy tắc kết hợp chứng minh thẳng hàng, đồng quy & tính tỉ số đơn',
      recognition: 'Khi đề cho tứ giác, hình bình hành, tứ diện với các điểm chia cạnh theo tỉ lệ hoặc trọng tâm mặt và yêu cầu chứng minh đồng quy, thẳng hàng, tính tỉ số.',
      methodSteps: [
        'Bước 1: Chọn một điểm $G$ thích hợp làm tâm tỉ cự của hệ các đỉnh với bộ hệ số $(\\lambda_1, \\dots, \\lambda_k)$ phù hợp giả thiết chia đoạn.',
        'Bước 2: Áp dụng tính chất kết hợp nhóm các đỉnh theo từng cách khác nhau để biểu diễn $G$ là tâm tỉ cự của các điểm trung gian.',
        'Bước 3: Kết luận các đường thẳng nối các cặp điểm trung gian đồng quy tại $G$, và từ $\\alpha\\overrightarrow{GA} + \\beta\\overrightarrow{GA\'} = \\vec{0}$ suy ngay ra tỉ số đơn $(GAA\') = -\\frac{\\beta}{\\alpha}$.'
      ],
      examRef: 'Bài 1b — Đề thi thử chuẩn cấu trúc #1'
    }
  ],
  commonTraps: [
    'Quên kiểm tra điều kiện $\\sum \\lambda_i \\neq 0$ trước khi kết luận tồn tại tâm tỉ cự hoặc viết phép chia.',
    'Nhầm dấu khi chuyển từ tỉ số đơn $(A\'BC) = k$ sang hệ số tâm tỉ cự: $\\overrightarrow{A\'B} = k\\overrightarrow{A\'C} \\iff \\overrightarrow{A\'B} - k\\overrightarrow{A\'C} = \\vec{0}$, tức $A\'$ gắn với $(B: 1,\\ C: -k)$ (lưu ý nếu $k < 0$ thì cả hai hệ số cùng dấu dương!).',
    'Khi nhóm tập con trong quy tắc kết hợp mà tổng hệ số của tập con $\\Lambda = 0$, không thể gộp tập con đó thành một tâm tỉ cự trung gian.'
  ],
  selfChecklist: [
    'Tôi chứng minh được định lí tồn tại duy nhất tâm tỉ cự và tính chất kết hợp tâm tỉ cự?',
    'Tôi chuyển đổi nhanh giữa đẳng thức vectơ $\\alpha\\overrightarrow{MA} + \\beta\\overrightarrow{MB} = \\vec{0}$ và tỉ số đơn $(MAB)$?',
    'Tôi biết cách chọn bộ hệ số cho các đỉnh tam giác/tứ diện để chứng minh 3 đường đồng quy hoặc 4 đường đồng quy?',
    'Tôi giải thích được ý nghĩa của $\\sum \\lambda_i \\overrightarrow{MP_i}$ khi $\\sum \\lambda_i = 0$?'
  ],
  guidedExercises: [
    {
      id: 'ex-1.4-1',
      title: 'Tính tọa độ tâm tỉ cự và tìm điểm ngược',
      difficulty: 'Cơ bản',
      statement: '<p>Trong $\\mathbf{A}^3$ với mục tiêu cho trước, cho bốn điểm $A(1, 2, 0)$, $B(-1, 4, 2)$, $C(3, 0, -2)$ và $D(5, -2, 4)$.</p><p><strong>a)</strong> Tìm tọa độ tâm tỉ cự $G$ của hệ $(A, B, C, D)$ gắn với bộ hệ số $(2, 1, -1, 2)$.</p><p><strong>b)</strong> Tìm tọa độ điểm $E$ sao cho $D$ là tâm tỉ cự của hệ $(A, B, E)$ gắn với bộ hệ số $(1, 2, 1)$.</p>',
      hints: [
        'Câu a): Kiểm tra tổng hệ số $2 + 1 - 1 + 2 = 4 \\neq 0$ rồi tính từng tọa độ của $G$.',
        'Câu b): Viết $\\overrightarrow{OD} = \\frac{1}{4}(\\overrightarrow{OA} + 2\\overrightarrow{OB} + \\overrightarrow{OE})$ rồi rút tọa độ $E$.'
      ],
      solution: '<p><strong>a)</strong> Tổng các hệ số là $\\Lambda = 2 + 1 + (-1) + 2 = 4 \\neq 0$, nên tồn tại duy nhất tâm tỉ cự $G(x_1, x_2, x_3)$ với:</p>' +
        '$$x_1 = \\frac{2(1) + 1(-1) - 1(3) + 2(5)}{4} = \\frac{8}{4} = 2,$$' +
        '$$x_2 = \\frac{2(2) + 1(4) - 1(0) + 2(-2)}{4} = \\frac{4}{4} = 1,$$' +
        '$$x_3 = \\frac{2(0) + 1(2) - 1(-2) + 2(4)}{4} = \\frac{12}{4} = 3.$$' +
        '<p>Vậy tâm tỉ cự cần tìm là $G(2, 1, 3)$.</p>' +
        '<p><strong>b)</strong> Vì $D$ là tâm tỉ cự của $(A, B, E)$ gắn với $(1, 2, 1)$ (tổng hệ số $1 + 2 + 1 = 4 \\neq 0$), ta có:</p>' +
        '$$4\\overrightarrow{OD} = \\overrightarrow{OA} + 2\\overrightarrow{OB} + \\overrightarrow{OE} \\iff \\overrightarrow{OE} = 4\\overrightarrow{OD} - \\overrightarrow{OA} - 2\\overrightarrow{OB}.$$' +
        '<p>Tính theo từng tọa độ:</p>' +
        '$$x_E = 4(5) - 1 - 2(-1) = 21, \\qquad y_E = 4(-2) - 2 - 2(4) = -18, \\qquad z_E = 4(4) - 0 - 2(2) = 12.$$' +
        '<p>Vậy $E(21, -18, 12)$.</p>'
    },
    {
      id: 'ex-1.4-2',
      title: 'Dùng quy tắc kết hợp tâm tỉ cự chứng minh đồng quy và tính tỉ số đơn',
      difficulty: 'Thi cử',
      statement: '<p>Trong mặt phẳng afin $\\mathbf{A}^2$, cho tam giác $ABC$. Lấy điểm $A\'$ trên đường thẳng $BC$ thỏa $\\overrightarrow{A\'B} = -2\\overrightarrow{A\'C}$ và điểm $B\'$ trên đường thẳng $CA$ thỏa $\\overrightarrow{B\'C} = -3\\overrightarrow{B\'A}$. Gọi $I$ là giao điểm của $AA\'$ và $BB\'$, và $C\'$ là giao điểm của $CI$ với $AB$. Bằng phương pháp tâm tỉ cự, hãy tính các tỉ số đơn $(IAA\')$, $(IBB\')$ và $(C\'AB)$.</p>',
      hints: [
        'Từ $\\overrightarrow{A\'B} + 2\\overrightarrow{A\'C} = \\vec{0}$ và $3\\overrightarrow{B\'A} + \\overrightarrow{B\'C} = \\vec{0}$, chọn bộ hệ số $(A: 6,\\ B: 1,\\ C: 2)$ để đồng bộ trọng số của $C$ là $2$ và của $B$ là $1$.',
        'Áp dụng quy tắc kết hợp cho tâm tỉ cự $K$ của $(A, B, C)$ gắn với $(6, 1, 2)$ để chứng minh $K \\equiv I$.'
      ],
      solution: '<p>Từ giả thiết ta có:</p>' +
        '$$\\overrightarrow{A\'B} + 2\\overrightarrow{A\'C} = \\vec{0}, \\qquad 3\\overrightarrow{B\'A} + \\overrightarrow{B\'C} = \\vec{0} \\iff 6\\overrightarrow{B\'A} + 2\\overrightarrow{B\'C} = \\vec{0}.$$' +
        '<p>Do đó $A\'$ là tâm tỉ cự của $(B, C)$ với bộ hệ số $(1, 2)$, còn $B\'$ là tâm tỉ cự của $(A, C)$ với bộ hệ số $(6, 2)$.</p>' +
        '<p>Xét tâm tỉ cự $K$ của hệ ba điểm $(A, B, C)$ gắn với bộ hệ số $(6, 1, 2)$ (tổng hệ số $6 + 1 + 2 = 9 \\neq 0$).</p>' +
        '<p>Áp dụng tính chất kết hợp tâm tỉ cự theo ba cách:</p>' +
        '<ul><li><strong>Nhóm $(B, C) \\to A\'(3)$:</strong> $K$ là tâm tỉ cự của $(A, A\')$ với hệ số $(6, 3)$, suy ra $6\\overrightarrow{KA} + 3\\overrightarrow{KA\'} = \\vec{0} \\implies K \\in AA\'$ và $\\overrightarrow{KA} = -\\frac{1}{2}\\overrightarrow{KA\'}$.</li>' +
        '<li><strong>Nhóm $(A, C) \\to B\'(8)$:</strong> $K$ là tâm tỉ cự của $(B, B\')$ với hệ số $(1, 8)$, suy ra $\\overrightarrow{KB} + 8\\overrightarrow{KB\'} = \\vec{0} \\implies K \\in BB\'$ và $\\overrightarrow{KB} = -8\\overrightarrow{KB\'}$.</li></ul>' +
        '<p>Vì $AA\'$ và $BB\'$ cắt nhau tại $I$ duy nhất, suy ra $K \\equiv I$. Từ hai đẳng thức trên ta thu được:</p>' +
        '$$(IAA\') = -\\frac{1}{2}, \\qquad (IBB\') = -8.$$' +
        '<p><strong>Nhóm $(A, B)$:</strong> Gọi $C_1$ là tâm tỉ cự của $(A, B)$ với hệ số $(6, 1)$ (tổng $7 \\neq 0$), khi đó $6\\overrightarrow{C_1A} + \\overrightarrow{C_1B} = \\vec{0}$ nên $C_1 \\in AB$. Đồng thời $I$ là tâm tỉ cự của $(C_1, C)$ với hệ số $(7, 2)$, nên $I \\in CC_1$. Vì $C\' = CI \\cap AB$ nên $C\' \\equiv C_1$. Từ $6\\overrightarrow{C\'A} + \\overrightarrow{C\'B} = \\vec{0} \\iff \\overrightarrow{C\'A} = -\\frac{1}{6}\\overrightarrow{C\'B}$, ta kết luận:</p>' +
        '$$(C\'AB) = -\\frac{1}{6}.$$'
    }
  ],
  relatedLab: { id: 'barycenter', label: 'Lab 2: Tâm tỉ cự & Đơn hình' },
  relatedGame: { id: 'speedrun', label: 'Speedrun: Tính nhanh tâm tỉ cự' }
};

window.AfinApp.LESSON_REVIEWS['1.5'] = {
  id: '1.5',
  chapter: 1,
  code: '§1.5',
  title: 'Tập lồi, Tỉ số đơn, Đơn hình & Hình hộp m-chiều',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề ĐHSP 2026 (Bài 3b)',
  oneLineSummary: 'Phân biệt chính xác thứ tự điểm trong tỉ số đơn $(MPQ)$ và thành thạo phép chứng minh đơn hình, hình hộp $m$-chiều là tập lồi.',
  focusPoints: [
    'Đoạn thẳng $PQ$ ($P \\neq Q$): $\\overrightarrow{OM} = \\lambda\\overrightarrow{OP} + (1-\\lambda)\\overrightarrow{OQ}$ với $0 \\le \\lambda \\le 1$. Tập $X$ lồi nếu $\\forall P, Q \\in X \\Rightarrow PQ \\subset X$.',
    'Tỉ số đơn $(MPQ) = k$ của 3 điểm thẳng hàng ($P \\neq Q, M \\neq Q$) xác định bởi $\\overrightarrow{MP} = k\\overrightarrow{MQ}$ ($k \\in \\mathbb{R}\\setminus\\{1\\}$); trung điểm có $(MPQ) = -1$.',
    'Ba công thức đổi thứ tự điểm: $(MQP) = \\frac{1}{(MPQ)}$, $(PMQ) = \\frac{(MPQ)}{(MPQ)-1}$, $(QPM) = 1 - (MPQ)$.',
    'Đơn hình $m$-chiều $S(P_0,\\dots,P_m)$: $\\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i\\overrightarrow{OP_i}$ với $\\sum_{i=0}^m \\lambda_i = 1$ và $\\lambda_i \\ge 0$ (là tập lồi).',
    'Hình hộp $m$-chiều $H(P_0,\\dots,P_m)$: $\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i\\overrightarrow{P_0P_i}$ với $0 \\le \\lambda_i \\le 1$; có $2^m$ đỉnh và cũng là tập lồi.'
  ],
  coreFormulas: [
    {
      name: 'Tỉ số đơn & Quy tắc đổi thứ tự điểm',
      latex: '$(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}; \\quad (MQP) = \\frac{1}{k}, \\; (PMQ) = \\frac{k}{k-1}, \\; (QPM) = 1 - k$',
      note: 'Quy ước điểm trùng: $(MMQ) = 0$, $(MPM) = \\infty$, $(MPP) = 1$.'
    },
    {
      name: 'Biểu diễn đơn hình $m$-chiều $S(P_0, \\dots, P_m)$',
      latex: '$\\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OP_i}, \\qquad \\sum_{i=0}^m \\lambda_i = 1 \\;\\text{ và }\\; \\lambda_i \\ge 0 \\;(\\forall i = 0,\\dots,m)$',
      note: '$0$-đơn hình: điểm; $1$-đơn hình: đoạn thẳng; $2$-đơn hình: tam giác; $3$-đơn hình: tứ diện.'
    },
    {
      name: 'Biểu diễn hình hộp $m$-chiều $H(P_0, \\dots, P_m)$',
      latex: '$\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{P_0P_i}, \\qquad 0 \\le \\lambda_i \\le 1 \\;(\\forall i = 1,\\dots,m)$',
      note: 'Có $2^m$ đỉnh ứng với $\\lambda_i \\in \\{0, 1\\}$; trung tâm hình hộp ứng với $\\lambda_1 = \\dots = \\lambda_m = \\frac{1}{2}$.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Chứng minh đơn hình $m$-chiều (hoặc hình hộp $m$-chiều) là tập lồi',
      recognition: 'Khi đề yêu cầu chứng minh một đơn hình $m$-chiều, hình hộp $m$-chiều, hoặc giao các tập lồi là tập lồi.',
      methodSteps: [
        'Bước 1: Nhắc lại định nghĩa tập cần xét ($S$ hoặc $H$).',
        'Bước 2: Lấy hai điểm $M, N$ bất kỳ thuộc tập đó với hai bộ hệ số $\\lambda_i$ và $\\mu_i$.',
        'Bước 3: Lấy $X$ bất kỳ trên đoạn $MN$: $\\overrightarrow{OX} = t\\overrightarrow{OM} + (1-t)\\overrightarrow{ON}$ ($0 \\le t \\le 1$) và đặt $\\gamma_i = t\\lambda_i + (1-t)\\mu_i$.',
        'Bước 4: Kiểm tra đầy đủ điều kiện của $\\gamma_i$ (không âm và tổng bằng $1$ cho đơn hình; hoặc thuộc $[0, 1]$ cho hình hộp) để kết luận $X$ thuộc tập.'
      ],
      examRef: 'Bài 3b — Đề chính thức ĐHSP TP.HCM 2026'
    },
    {
      title: 'Dạng 2: Tính tỉ số đơn khi đổi thứ tự 3 điểm hoặc qua tọa độ',
      recognition: 'Khi đề cho một tỉ số đơn $(ABC) = k$ (hoặc hệ thức vectơ) và hỏi các hoán vị còn lại $(ACB), (BAC), (CBA), \\dots$',
      methodSteps: [
        'Bước 1: Đọc kỹ điểm đầu tiên $M$ trong $(MPQ)$ để viết đúng $\\overrightarrow{MP} = k\\overrightarrow{MQ}$.',
        'Bước 2: Sử dụng 3 công thức đổi thứ tự: đảo 2 điểm cuối $\\to \\frac{1}{k}$; đảo 2 điểm đầu $\\to \\frac{k}{k-1}$; đảo điểm đầu và cuối $\\to 1 - k$.',
        'Bước 3: Kiểm tra lại nhanh bằng cách gán tọa độ 1 chiều đơn giản trên trục số $\\mathbb{R}$.'
      ],
      examRef: 'Bài 1.24 — Giáo trình Nguyễn Mộng Hy'
    }
  ],
  commonTraps: [
    'Nhầm thứ tự điểm trong ký hiệu $(MPQ)$: trong giáo trình Nguyễn Mộng Hy, điểm đứng ĐẦU $M$ là gốc chung của cả hai vectơ $\\overrightarrow{MP} = k\\overrightarrow{MQ}$ (khác với một số tài liệu ký hiệu $(PQM) = \\frac{\\overline{MP}}{\\overline{MQ}}$).',
    'Nhầm dấu của điểm nằm trong đoạn thẳng $PQ$: nếu $M$ nằm GIỮA $P$ và $Q$ thì $\\overrightarrow{MP}, \\overrightarrow{MQ}$ ngược hướng, nên $(MPQ) < 0$ (chứ không phải $> 0$!).',
    'Khi chứng minh $m$-đơn hình là tập lồi, quên kiểm tra cả hai điều kiện $\\gamma_i \\ge 0$ VÀ $\\sum \\gamma_i = 1$ sẽ mất nửa số điểm phần này.'
  ],
  selfChecklist: [
    'Tôi nhớ chính xác ký hiệu $(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$ và biết khi nào $k < 0$, $0 < k < 1$, $k > 1$?',
    'Tôi tự suy ra được 3 công thức đổi thứ tự $(MQP), (PMQ), (QPM)$ mà không sợ học vẹt nhầm?',
    'Tôi trình bày trọn vẹn 4 bước chứng minh $m$-đơn hình là tập lồi (Bài 3b Đề 2026)?',
    'Tôi phân biệt được điều kiện hệ số giữa $m$-đơn hình ($\\sum \\lambda_i = 1, \\lambda_i \\ge 0$) và $m$-hộp ($0 \\le \\lambda_i \\le 1$, gốc là $P_0$)?'
  ],
  guidedExercises: [
    {
      id: 'ex-1.5-1',
      title: 'Tính cả 5 hoán vị còn lại của tỉ số đơn',
      difficulty: 'Cơ bản',
      statement: '<p>Cho ba điểm phân biệt thẳng hàng $A, B, C$ thỏa mãn $(ABC) = -\\frac{2}{3}$. Hãy tính tất cả các tỉ số đơn còn lại của bộ ba điểm này: $(ACB)$, $(BAC)$, $(BCA)$, $(CBA)$ và $(CAB)$.</p>',
      hints: [
        'Đặt $k = (ABC) = -\\frac{2}{3}$. Áp dụng trực tiếp các công thức đảo hai điểm cuối, hai điểm đầu, và hai điểm đầu-cuối.',
        'Kiểm tra lại bằng mô hình trục số: đặt $A = 0, B = 2, C = -3$ thỏa $\\overrightarrow{AB} = -\\frac{2}{3}\\overrightarrow{AC}$.'
      ],
      solution: '<p>Đặt $k = (ABC) = -\\frac{2}{3}$, tức là $\\overrightarrow{AB} = -\\frac{2}{3}\\overrightarrow{AC}$.</p>' +
        '<ul><li><strong>Tính $(ACB)$:</strong> Đảo hai điểm cuối của $(ABC)$: $$(ACB) = \\frac{1}{k} = -\\frac{3}{2}.$$</li>' +
        '<li><strong>Tính $(BAC)$:</strong> Đảo hai điểm đầu của $(ABC)$: $$(BAC) = \\frac{k}{k - 1} = \\frac{-2/3}{-2/3 - 1} = \\frac{2}{5}.$$</li>' +
        '<li><strong>Tính $(BCA)$:</strong> Đảo hai điểm cuối của $(BAC)$: $$(BCA) = \\frac{1}{(BAC)} = \\frac{5}{2}.$$</li>' +
        '<li><strong>Tính $(CBA)$:</strong> Đảo điểm đầu và điểm cuối của $(ABC)$: $$(CBA) = 1 - k = 1 - \\left(-\\frac{2}{3}\\right) = \\frac{5}{3}.$$</li>' +
        '<li><strong>Tính $(CAB)$:</strong> Đảo hai điểm cuối của $(CBA)$: $$(CAB) = \\frac{1}{(CBA)} = \\frac{3}{5}.$$</li></ul>'
    },
    {
      id: 'ex-1.5-2',
      title: 'Tính lồi và trọng tâm các đỉnh của hình hộp $m$-chiều',
      difficulty: 'Thi cử',
      statement: '<p>Trong $\\mathbf{A}^n$, cho $m+1$ điểm độc lập $P_0, P_1, \\dots, P_m$ ($1 \\le m \\le n$) và hình hộp $m$-chiều $H = H(P_0, P_1, \\dots, P_m)$.</p><p><strong>a)</strong> Chứng minh rằng $H$ là một tập lồi.</p><p><strong>b)</strong> Chứng minh rằng trọng tâm của tập hợp $2^m$ đỉnh của hình hộp $H$ chính là điểm $I$ xác định bởi $\\overrightarrow{P_0I} = \\frac{1}{2}\\sum_{i=1}^m \\overrightarrow{P_0P_i}$.</p>',
      hints: [
        'Câu a): Dùng định nghĩa $\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i\\overrightarrow{P_0P_i}$ ($0 \\le \\lambda_i \\le 1$) và chứng minh $0 \\le t\\lambda_i + (1-t)\\mu_i \\le 1$.',
        'Câu b): Mỗi đỉnh ứng với một bộ $(\\epsilon_1, \\dots, \\epsilon_m) \\in \\{0, 1\\}^m$; đếm xem trong $2^m$ đỉnh có bao nhiêu đỉnh có $\\epsilon_i = 1$.'
      ],
      solution: '<p><strong>a)</strong> Theo định nghĩa, $M \\in H \\iff \\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{P_0P_i}$ với $0 \\le \\lambda_i \\le 1$ ($\\forall i = 1,\\dots,m$).</p>' +
        '<p>Lấy hai điểm $M, N \\in H$ bất kỳ, ta có $\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i\\overrightarrow{P_0P_i}$ và $\\overrightarrow{P_0N} = \\sum_{i=1}^m \\mu_i\\overrightarrow{P_0P_i}$ với $0 \\le \\lambda_i, \\mu_i \\le 1$.</p>' +
        '<p>Xét điểm $X$ bất kỳ thuộc đoạn thẳng $MN$: $\\overrightarrow{P_0X} = t\\overrightarrow{P_0M} + (1-t)\\overrightarrow{P_0N}$ với $0 \\le t \\le 1$. Suy ra:</p>' +
        '$$\\overrightarrow{P_0X} = \\sum_{i=1}^m \\bigl[t\\lambda_i + (1-t)\\mu_i\\bigr]\\overrightarrow{P_0P_i}.$$' +
        '<p>Đặt $\\gamma_i = t\\lambda_i + (1-t)\\mu_i$. Vì $t \\ge 0, 1-t \\ge 0$ và $0 \\le \\lambda_i, \\mu_i \\le 1$ nên:</p>' +
        '$$0 = t\\cdot 0 + (1-t)\\cdot 0 \\le \\gamma_i \\le t\\cdot 1 + (1-t)\\cdot 1 = 1 \\quad (\\forall i = 1, \\dots, m).$$' +
        '<p>Do đó $X \\in H$, chứng tỏ $H$ là một tập lồi.</p>' +
        '<p><strong>b)</strong> $2^m$ đỉnh $V_\\epsilon$ của hình hộp $H$ ứng với $2^m$ bộ hệ số $\\epsilon = (\\epsilon_1, \\dots, \\epsilon_m) \\in \\{0, 1\\}^m$, với $\\overrightarrow{P_0V_\\epsilon} = \\sum_{i=1}^m \\epsilon_i \\overrightarrow{P_0P_i}$.</p>' +
        '<p>Gọi $G$ là trọng tâm của $2^m$ đỉnh này. Chọn gốc $P_0$, ta có:</p>' +
        '$$\\overrightarrow{P_0G} = \\frac{1}{2^m} \\sum_{\\epsilon \\in \\{0,1\\}^m} \\overrightarrow{P_0V_\\epsilon} = \\frac{1}{2^m} \\sum_{i=1}^m \\left(\\sum_{\\epsilon \\in \\{0,1\\}^m} \\epsilon_i\\right) \\overrightarrow{P_0P_i}.$$' +
        '<p>Với mỗi chỉ số $i$ cố định, khi $m-1$ thành phần còn lại chạy trên $\\{0,1\\}^{m-1}$, có đúng $2^{m-1}$ bộ có $\\epsilon_i = 1$ và $2^{m-1}$ bộ có $\\epsilon_i = 0$, nên $\\sum_{\\epsilon} \\epsilon_i = 2^{m-1}$. Vậy:</p>' +
        '$$\\overrightarrow{P_0G} = \\sum_{i=1}^m \\frac{2^{m-1}}{2^m}\\overrightarrow{P_0P_i} = \\frac{1}{2}\\sum_{i=1}^m \\overrightarrow{P_0P_i} = \\overrightarrow{P_0I} \\implies G \\equiv I.$$'
    }
  ],
  relatedLab: { id: 'barycenter', label: 'Lab 2: Tâm tỉ cự & Đơn hình' },
  relatedGame: { id: 'proofs', label: 'Xếp chứng minh định lí' }
};

window.AfinApp.LESSON_REVIEWS['1.6'] = {
  id: '1.6',
  chapter: 1,
  code: '§1.6',
  title: 'Ánh xạ afin & Phép biến đổi afin',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề ĐHSP 2026 (Bài 4)',
  oneLineSummary: 'Phân biệt ánh xạ afin với phép biến đổi afin ($\\det B \\neq 0$), định lí xác định duy nhất qua $n+1$ điểm độc lập và cách lập phương trình $[x\'] = B[x] + [b]$.',
  focusPoints: [
    'Ánh xạ $f: \\mathbf{A} \\to \\mathbf{A}\'$ là ánh xạ afin nếu có ánh xạ tuyến tính $\\varphi: \\mathbf{V} \\to \\mathbf{V}\'$ (duy nhất) sao cho $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$.',
    'Phép biến đổi afin là song ánh afin trên $\\mathbf{A}$; nó tương đương với $\\varphi$ là tự đẳng cấu tuyến tính ($\\det B \\neq 0$).',
    'Định lí xác định: cho $n+1$ điểm độc lập $M_0, \\dots, M_n$ và $n+1$ ảnh tùy ý $M\'_0, \\dots, M\'_n$, có duy nhất ánh xạ afin $f$ biến $M_i \\mapsto M\'_i$; $f$ là phép biến đổi afin $\\iff \\{M\'_0, \\dots, M\'_n\\}$ cũng độc lập.',
    'Phép biến đổi afin bảo toàn $m$-phẳng, quan hệ song song/cắt nhau/chéo nhau, tỉ số đơn $(P\'Q\'R\') = (PQR)$, tâm tỉ cự, đơn hình và hình hộp.',
    'Phương trình tọa độ: $[x\'] = B[x] + [b]$ với $B = C^*$, $\\det B \\neq 0$; khi đổi mục tiêu bởi ma trận $C$ thì ma trận mới là $B\' = (C^*)^{-1} B C^*$.'
  ],
  coreFormulas: [
    {
      name: 'Điều kiện ánh xạ afin & Phương trình tọa độ',
      latex: '$\\overrightarrow{f(M)f(N)} = \\varphi(\\overrightarrow{MN}), \\qquad [x\'] = B[x] + [b] \\;\\;(\\det B \\neq 0 \\text{ nếu là phép afin})$',
      note: 'Ma trận $B = C^*$ có các cột là tọa độ ảnh $\\varphi(\\vec{e}_j)$ của các vectơ cơ sở nền.'
    },
    {
      name: 'Biến đổi ma trận $B$ khi đổi mục tiêu afin',
      latex: '$B\' = (C^*)^{-1} B C^*$',
      note: 'Hai ma trận biểu diễn cùng một phép biến đổi tuyến tính $\\varphi$ ở hai mục tiêu là hai ma trận đồng dạng.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Kiểm tra sự tồn tại và lập phương trình phép biến đổi afin qua $n+1$ cặp điểm',
      recognition: 'Khi đề cho $n+1$ điểm $A_i$ và $n+1$ ảnh $A\'_i$ trong $\\mathbf{A}^n$, hỏi có tồn tại phép biến đổi afin hay không và/hoặc tìm phương trình của nó.',
      methodSteps: [
        'Bước 1: Kiểm tra tính độc lập của hệ $\\{A_0, \\dots, A_n\\}$ và hệ $\\{A\'_0, \\dots, A\'_n\\}$ (dùng định thức khác $0$).',
        'Bước 2: Áp dụng định lí xác định phép biến đổi afin để kết luận tồn tại duy nhất (nếu cả hai độc lập) hoặc không tồn tại phép biến đổi afin (nếu một hệ độc lập, hệ kia phụ thuộc).',
        'Bước 3: Đặt $x\'_i = \\sum_{j=1}^n b_{ij}x_j + b_i$ và thay tọa độ $n+1$ cặp điểm để giải hệ tìm $B$ và $[b]$ (hoặc dùng $[x\'] = C^*[x]$ khi quy về mục tiêu).'
      ],
      examRef: 'Bài 4 — Đề chính thức ĐHSP TP.HCM 2026'
    },
    {
      title: 'Dạng 2: Tìm ảnh của phẳng, tìm điểm bất động (điểm kép) & đổi mục tiêu cho phép afin',
      recognition: 'Khi đề cho phương trình $[x\'] = B[x] + [b]$ và yêu cầu tìm điểm kép, đường thẳng bất biến, ảnh của đường/mặt, hoặc viết biểu thức mới trong mục tiêu khác.',
      methodSteps: [
        'Bước 1: Điểm kép là nghiệm của $B[x] + [b] = [x] \\iff (B - I_n)[x] = -[b]$.',
        'Bước 2: Để tìm ảnh của phẳng $(P)$, rút $[x] = B^{-1}([x\'] - [b])$ và thế vào phương trình của $(P)$.',
        'Bước 3: Để đổi mục tiêu cho phần tuyến tính, tính $B\' = (C^*)^{-1} B C^*$ (và thay $[x] = C^*[\\tilde{x}] + [a_0]$, $[x\'] = C^*[\\tilde{x}\'] + [a_0]$ để có luôn $[b\']$).'
      ],
      examRef: 'Bài tập phép biến đổi afin Chương I'
    }
  ],
  commonTraps: [
    'Nhầm "ánh xạ afin" với "phép biến đổi afin": nếu hệ ảnh $M\'_0, \\dots, M\'_n$ không độc lập (thẳng hàng trong $\\mathbf{A}^2$) thì vẫn có ánh xạ afin duy nhất biến $M_i \\mapsto M\'_i$ (nếu $M_i$ độc lập), nhưng KHÔNG phải phép biến đổi afin ($\\det B = 0$).',
    'Phép chiếu song song lên một phẳng $\\alpha$ theo phương $\\vec{m}$ là ánh xạ afin (vì $\\varphi$ là phép chiếu vectơ tuyến tính), nhưng KHÔNG phải phép biến đổi afin.',
    'Khi tìm ảnh của đường thẳng $ax_1 + bx_2 + c = 0$ qua $[x\'] = B[x] + [b]$, sinh viên hay thế nhầm công thức thuận thay vì phải giải ngược $[x] = B^{-1}([x\'] - [b])$.'
  ],
  selfChecklist: [
    'Tôi giải thích được sự khác biệt giữa ánh xạ afin và phép biến đổi afin qua $\\det B$ và tính độc lập của hệ ảnh?',
    'Tôi làm trọn vẹn bài toán xác định phép biến đổi afin qua 3 cặp điểm trong $\\mathbf{A}^2$ (Bài 4 Đề 2026)?',
    'Tôi chứng minh được phép biến đổi afin bảo toàn tỉ số đơn $(P\'Q\'R\') = (PQR)$ và biến đơn hình thành đơn hình?',
    'Tôi biết tìm điểm kép và ảnh của một đường thẳng/mặt phẳng qua phép biến đổi afin $[x\'] = B[x] + [b]$?'
  ],
  guidedExercises: [
    {
      id: 'ex-1.6-1',
      title: 'Lập PT phép biến đổi afin, tìm điểm kép và ảnh của đường thẳng',
      difficulty: 'Thi cử',
      statement: '<p>Trong $\\mathbf{A}^2$ với mục tiêu đã chọn, cho ba điểm $A(1, 0)$, $B(0, 1)$, $C(2, 2)$ và ba điểm $A\'(3, -1)$, $B\'(0, -1)$, $C\'(3, 2)$.</p><p><strong>a)</strong> Chứng minh tồn tại duy nhất phép biến đổi afin $f$ biến $A \\mapsto A\'$, $B \\mapsto B\'$, $C \\mapsto C\'$ và viết phương trình của $f$.</p><p><strong>b)</strong> Tìm điểm kép (điểm bất động) của $f$ và viết phương trình ảnh $d\' = f(d)$ của đường thẳng $d: x_1 + 2x_2 - 1 = 0$.</p>',
      hints: [
        'Câu a): Kiểm tra $\\{A, B, C\\}$ và $\\{A\', B\', C\'\\}$ độc lập bằng định thức hai vectơ $\\overrightarrow{AB}, \\overrightarrow{AC}$ và $\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}$.',
        'Câu b): Giải $f(X) = X$ để tìm điểm kép; giải ngược $x_1, x_2$ theo $x\'_1, x\'_2$ rồi thế vào phương trình của $d$.'
      ],
      solution: '<p><strong>a)</strong> Xét hệ $\\{A, B, C\\}$: $\\overrightarrow{AB} = (-1, 1)$, $\\overrightarrow{AC} = (1, 2) \\implies \\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\begin{vmatrix} -1 & 1 \\\\ 1 & 2 \\end{vmatrix} = -3 \\neq 0$, nên $\\{A, B, C\\}$ độc lập.</p>' +
        '<p>Xét hệ $\\{A\', B\', C\'\\}$: $\\overrightarrow{A\'B\'} = (-3, 0)$, $\\overrightarrow{A\'C\'} = (0, 3) \\implies \\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}) = -9 \\neq 0$, nên $\\{A\', B\', C\'\\}$ cũng độc lập.</p>' +
        '<p>Theo định lí về sự xác định của phép biến đổi afin, tồn tại duy nhất phép biến đổi afin $f$ biến $A \\mapsto A\', B \\mapsto B\', C \\mapsto C\'$.</p>' +
        '<p>Đặt phương trình của $f$: $\\begin{cases} x\'_1 = a_1 x_1 + a_2 x_2 + c_1 \\\\ x\'_2 = b_1 x_1 + b_2 x_2 + c_2. \\end{cases}$ Thay tọa độ ba cặp điểm:</p>' +
        '$$\\begin{cases} a_1 + c_1 = 3 \\\\ a_2 + c_1 = 0 \\\\ 2a_1 + 2a_2 + c_1 = 3 \\end{cases} \\implies \\begin{cases} a_1 = 2 \\\\ a_2 = -1 \\\\ c_1 = 1, \\end{cases} \\qquad \\begin{cases} b_1 + c_2 = -1 \\\\ b_2 + c_2 = -1 \\\\ 2b_1 + 2b_2 + c_2 = 2 \\end{cases} \\implies \\begin{cases} b_1 = 1 \\\\ b_2 = 1 \\\\ c_2 = -2. \\end{cases}$$' +
        '<p>Vậy phương trình của $f$ là $\\begin{cases} x\'_1 = 2x_1 - x_2 + 1 \\\\ x\'_2 = x_1 + x_2 - 2. \\end{cases}$</p>' +
        '<p><strong>b)</strong> Điểm kép $I(x_1, x_2)$ thỏa mãn $f(I) = I$:</p>' +
        '$$\\begin{cases} 2x_1 - x_2 + 1 = x_1 \\\\ x_1 + x_2 - 2 = x_2 \\end{cases} \\iff \\begin{cases} x_1 - x_2 = -1 \\\\ x_1 = 2 \\end{cases} \\iff \\begin{cases} x_1 = 2 \\\\ x_2 = 3. \\end{cases}$$' +
        '<p>Vậy $f$ có điểm kép duy nhất $I(2, 3)$.</p>' +
        '<p>Giải ngược hệ phương trình của $f$ theo $x\'_1, x\'_2$:</p>' +
        '$$\\begin{cases} 2x_1 - x_2 = x\'_1 - 1 \\\\ x_1 + x_2 = x\'_2 + 2 \\end{cases} \\implies \\begin{cases} x_1 = \\frac{x\'_1 + x\'_2 + 1}{3} \\\\ x_2 = \\frac{-x\'_1 + 2x\'_2 + 5}{3}. \\end{cases}$$' +
        '<p>Thế vào phương trình $d: x_1 + 2x_2 - 1 = 0$:</p>' +
        '$$\\frac{x\'_1 + x\'_2 + 1}{3} + 2\\cdot\\frac{-x\'_1 + 2x\'_2 + 5}{3} - 1 = 0 \\iff -x\'_1 + 5x\'_2 + 8 = 0.$$' +
        '<p>Vậy đường thẳng ảnh $d\' = f(d)$ có phương trình $x_1 - 5x_2 - 8 = 0$.</p>'
    },
    {
      id: 'ex-1.6-2',
      title: 'Tìm ma trận phép biến đổi afin khi đổi mục tiêu',
      difficulty: 'Cơ bản',
      statement: '<p>Trong $\\mathbf{A}^2$ với mục tiêu $\\mathcal{R} = \\{E_0; E_1, E_2\\}$, phép biến đổi afin $f$ có phương trình $\\begin{cases} x\'_1 = x_1 + 2x_2 - 1 \\\\ x\'_2 = 3x_1 - x_2 + 2. \\end{cases}$ Xét mục tiêu mới $\\mathcal{R}\'$ có gốc $E\'_0(1, 1)$ và cơ sở nền $\\vec{e}\'_1 = (1, 1)$, $\\vec{e}\'_2 = (1, -1)$. Hãy tính ma trận $B\'$ của $f$ đối với mục tiêu $\\mathcal{R}\'$.</p>',
      hints: [
        'Lập ma trận $B$ của $f$ trong $\\mathcal{R}$ và ma trận chuyển vị $C^*$ (cột là $\\vec{e}\'_1, \\vec{e}\'_2$).',
        'Áp dụng công thức $B\' = (C^*)^{-1} B C^*$ và kiểm tra vết $\\operatorname{tr}(B\') = \\operatorname{tr}(B)$, $\\det B\' = \\det B$.'
      ],
      solution: '<p>Trong mục tiêu $\\mathcal{R}$, ma trận của phép biến đổi tuyến tính liên kết với $f$ là $B = \\begin{pmatrix} 1 & 2 \\\\ 3 & -1 \\end{pmatrix}$.</p>' +
        '<p>Ma trận chuyển từ cơ sở cũ sang cơ sở mới (viết theo hàng) là $C = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$, suy ra $C^* = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$ và nghịch đảo là:</p>' +
        '$$(C^*)^{-1} = -\\frac{1}{2}\\begin{pmatrix} -1 & -1 \\\\ -1 & 1 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}.$$' +
        '<p>Áp dụng công thức đổi mục tiêu $B\' = (C^*)^{-1} B C^*$:</p>' +
        '$$B C^* = \\begin{pmatrix} 1 & 2 \\\\ 3 & -1 \\end{pmatrix}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix} = \\begin{pmatrix} 3 & -1 \\\\ 2 & 4 \\end{pmatrix},$$' +
        '$$B\' = \\frac{1}{2}\\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}\\begin{pmatrix} 3 & -1 \\\\ 2 & 4 \\end{pmatrix} = \\frac{1}{2}\\begin{pmatrix} 5 & 3 \\\\ 1 & -5 \\end{pmatrix} = \\begin{pmatrix} 5/2 & 3/2 \\\\ 1/2 & -5/2 \\end{pmatrix}.$$' +
        '<p>(Kiểm tra: $\\operatorname{tr}(B\') = \\frac{5}{2} - \\frac{5}{2} = 0 = \\operatorname{tr}(B)$ và $\\det B\' = -\\frac{25}{4} - \\frac{3}{4} = -7 = \\det B$.)</p>'
    }
  ],
  relatedLab: { id: 'affine', label: 'Lab 1: Biến đổi Afin A²' },
  relatedGame: { id: 'flashcards', label: 'Flashcards: Định nghĩa & Công thức' }
};

window.AfinApp.LESSON_REVIEWS['1.7'] = {
  id: '1.7',
  chapter: 1,
  code: '§1.7',
  title: 'Nhóm afin $\\mathscr{A}^n$, Bất biến afin, Ménélaus & Céva',
  examStars: 2,
  examWeight: 'Hay ra thi',
  examTag: 'Có trong Đề thi thử #2 (Bài 2 - Céva)',
  oneLineSummary: 'Hiểu quan điểm nhóm Erlangen để phân loại bất biến afin và vận dụng thành thạo phép chứng minh Ménélaus, Céva trong $\\mathbf{A}^n$.',
  focusPoints: [
    'Hình học của nhóm $F$ là tập hợp các tính chất bất biến dưới $F$; nếu $F\' \\subset F$ (nhóm con) thì mọi bất biến của $F$ đều là bất biến của $F\'$.',
    'Tập mọi phép biến đổi afin lập thành nhóm afin $\\mathscr{A}^n$; hình học của $\\mathscr{A}^n$ là hình học afin.',
    'Bất biến afin: thẳng hàng, song song, tỉ số đơn, tâm tỉ cự, trọng tâm, trung tuyến, hình bình hành, hình thang, đơn hình, elip/hypebol/parabol (riêng lẻ).',
    'Không là bất biến afin: độ dài, diện tích, thể tích, góc, vuông góc, đường tròn, mặt cầu, tam giác đều/cân, hình vuông/thoi, đường cao/phân giác/trung trực.',
    'Định lí Ménélaus (thẳng hàng): tích 3 tỉ số đơn bằng $+1$; Định lí Céva (đồng quy hoặc đôi một song song): tích 3 tỉ số đơn bằng $-1$.'
  ],
  coreFormulas: [
    {
      name: 'Định lí Ménélaus (Bài 1.51)',
      latex: '$P \\in BC,\\ Q \\in CA,\\ R \\in AB \\text{ thẳng hàng} \\iff (PBC) \\cdot (QCA) \\cdot (RAB) = 1$',
      note: 'Các điểm $P, Q, R$ không trùng với các đỉnh $A, B, C$ và đi theo vòng tròn $A \\to B \\to C \\to A$.'
    },
    {
      name: 'Định lí Céva (Bài 1.52)',
      latex: '$AA\',\\ BB\',\\ CC\' \\text{ đồng quy hoặc đôi một song song} \\iff (A\'BC) \\cdot (B\'CA) \\cdot (C\'AB) = -1$',
      note: 'Với $A\' \\in BC,\\ B\' \\in CA,\\ C\' \\in AB$ (không trùng các đỉnh của tam giác).'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Chứng minh định lí Ménélaus hoặc Céva bằng mục tiêu afin $\\{A; B, C\\}$',
      recognition: 'Khi đề yêu cầu phát biểu và chứng minh định lí Ménélaus hoặc Céva trong mặt phẳng afin $\\mathbf{A}^2$ (hoặc $\\mathbf{A}^n$).',
      methodSteps: [
        'Bước 1: Chọn mục tiêu afin $\\{A; B, C\\}$ (tức $A(0,0), B(1,0), C(0,1)$) trong mặt phẳng $(ABC)$.',
        'Bước 2: Đặt $\\alpha, \\beta, \\gamma$ là 3 tỉ số đơn rồi suy ra tọa độ của $P, Q, R$ (hoặc $A\', B\', C\'$): $P\\bigl(\\frac{1}{1-\\alpha}, \\frac{-\\alpha}{1-\\alpha}\\bigr)$, $Q\\bigl(0, \\frac{1}{1-\\beta}\\bigr)$, $R\\bigl(\\frac{-\\gamma}{1-\\gamma}, 0\\bigr)$.',
        'Bước 3: Với Ménélaus, xét định thức cấp $3$ ghép cột $1$ bằng $0$; với Céva, viết PT $AA\', BB\', CC\'$ và xét cả 2 trường hợp: cắt nhau (đồng quy) và song song ($D = 0$).'
      ],
      examRef: 'Bài 2 — Đề thi thử chuẩn cấu trúc #2'
    },
    {
      title: 'Dạng 2: Phân biệt khái niệm thuộc Hình học afin vs Hình học Ơclit / Nhận biết nhóm biến đổi',
      recognition: 'Khi đề hỏi tính chất nào là bất biến afin hoặc kiểm tra một tập hợp phép biến đổi (tịnh tiến, vị tự, phép chiếu...) có lập thành nhóm hay không.',
      methodSteps: [
        'Bước 1: Để kiểm tra tính chất có thuộc hình học afin hay không, thử tác động một phép kéo dãn không đẳng hướng (ví dụ $x\'_1 = 2x_1, x\'_2 = x_2$) xem tính chất còn đúng không.',
        'Bước 2: Để kiểm tra nhóm biến đổi, kiểm tra 2 tiên đề: tính đóng dưới phép hợp thành $g \\circ f$ và tồn tại nghịch đảo $f^{-1}$.'
      ],
      examRef: 'Câu hỏi nhận biết & lý thuyết nền'
    }
  ],
  commonTraps: [
    'Nhầm dấu giữa Ménélaus ($+1$) và Céva ($-1$): hãy nhớ nếu $A\', B\', C\'$ nằm BÊN TRONG 3 cạnh thì cả 3 tỉ số đơn đều âm, nên tích 3 số âm bằng $-1$ (Céva đồng quy); muốn thẳng hàng (Ménélaus $= +1$) phải có $1$ hoặc $3$ điểm nằm ngoài đoạn thẳng!',
    'Khi chứng minh định lí Céva, bỏ quên trường hợp $AA\', BB\', CC\'$ ĐÔI MỘT SONG SONG (chỉ xét đồng quy nên bị trừ điểm khi giải trường hợp định thức chính bằng $0$).',
    'Tưởng nhầm "tập hợp tất cả các phép vị tự" lập thành một nhóm: thực tế tích hai phép vị tự khác tâm có $k_1 k_2 = 1$ là một PHÉP TỊNH TIẾN (không phải phép vị tự!).'
  ],
  selfChecklist: [
    'Tôi giải thích được tại sao đường tròn và elip tương đương afin với nhau trong $\\mathbf{A}^2$, còn hình thoi và hình vuông không phải khái niệm afin?',
    'Tôi viết trôi chảy phép chứng minh định lí Ménélaus và định lí Céva (đủ cả trường hợp song song)?',
    'Tôi chứng minh được tập các phép tịnh tiến lập thành nhóm, còn tập các phép vị tự thì không?',
    'Tôi nhớ đúng thứ tự vòng tròn các điểm trong công thức $(PBC)(QCA)(RAB) = 1$?'
  ],
  guidedExercises: [
    {
      id: 'ex-1.7-1',
      title: 'Kết hợp Céva và Ménélaus tính tỉ số đơn trên tam giác',
      difficulty: 'Thi cử',
      statement: '<p>Trong $\\mathbf{A}^2$, cho tam giác $ABC$. Các điểm $A\' \\in BC$, $B\' \\in CA$, $C\' \\in AB$ (không trùng các đỉnh) thỏa mãn $(A\'BC) = -2$, $(B\'CA) = -\\frac{1}{3}$ và ba đường thẳng $AA\', BB\', CC\'$ đồng quy. Tính $(C\'AB)$, sau đó gọi $P$ là giao điểm của đường thẳng $B\'C\'$ và $BC$, hãy tính $(PBC)$.</p>',
      hints: [
        'Áp dụng định lí Céva để tìm $(C\'AB)$.',
        'Kiểm tra $(B\'CA)(C\'AB) \\neq 1$ để khẳng định $B\'C\'$ cắt $BC$, rồi áp dụng định lí Ménélaus cho bộ ba điểm thẳng hàng $P, B\', C\'$.'
      ],
      solution: '<p>Vì $A\' \\in BC, B\' \\in CA, C\' \\in AB$ (khác các đỉnh) và $AA\', BB\', CC\'$ đồng quy nên theo định lí Céva ta có:</p>' +
        '$$(A\'BC) \\cdot (B\'CA) \\cdot (C\'AB) = -1 \\implies (-2)\\left(-\\frac{1}{3}\\right)(C\'AB) = -1 \\implies \\frac{2}{3}(C\'AB) = -1 \\implies (C\'AB) = -\\frac{3}{2}.$$' +
        '<p>Vì $(B\'CA)(C\'AB) = \\left(-\\frac{1}{3}\\right)\\left(-\\frac{3}{2}\\right) = \\frac{1}{2} \\neq 1$, đường thẳng $B\'C\'$ không song song với $BC$ nên cắt $BC$ tại $P$ (khác $B, C$).</p>' +
        '<p>Ba điểm $P \\in BC, B\' \\in CA, C\' \\in AB$ thẳng hàng, áp dụng định lí Ménélaus cho tam giác $ABC$ ta được:</p>' +
        '$$(PBC) \\cdot (B\'CA) \\cdot (C\'AB) = 1 \\implies (PBC) \\cdot \\left(-\\frac{1}{3}\\right)\\left(-\\frac{3}{2}\\right) = 1 \\implies \\frac{1}{2}(PBC) = 1 \\implies (PBC) = 2.$$'
    },
    {
      id: 'ex-1.7-2',
      title: 'Bất biến afin & Kiểm tra cấu trúc nhóm biến đổi',
      difficulty: 'Cơ bản',
      statement: '<p><strong>a)</strong> Giải thích vì sao tính chất <em>"hai đường trung tuyến của tam giác cắt nhau tại điểm chia mỗi đường theo tỉ số $-2$"</em> thuộc hình học afin, còn tính chất <em>"hai đường chéo hình thoi vuông góc nhau"</em> không thuộc hình học afin.</p><p><strong>b)</strong> Chứng minh rằng tập hợp tất cả các phép vị tự trong $\\mathbf{A}^n$ không lập thành một nhóm các phép biến đổi.</p>',
      hints: [
        'Câu a): Dùng sự bảo toàn tỉ số đơn/trung điểm qua phép biến đổi afin; lấy phản ví dụ một phép afin biến hình thoi thành hình bình hành có hai đường chéo không vuông góc.',
        'Câu b): Xét tích của hai phép vị tự khác tâm $I_1 \\neq I_2$ với tỉ số $k$ và $1/k$ ($k \\neq 1$).'
      ],
      solution: '<p><strong>a)</strong> Phép biến đổi afin bảo toàn quan hệ thuộc, thẳng hàng và tỉ số đơn. Do trung điểm cạnh có tỉ số đơn bằng $-1$ và trọng tâm $G$ chia trung tuyến theo tỉ số đơn $-2$, nên ảnh của trung điểm là trung điểm của ảnh và ảnh của trọng tâm chia trung tuyến ảnh theo tỉ số $-2$. Do đó tính chất đầu bất biến qua nhóm $\\mathscr{A}^n$ nên thuộc hình học afin.</p>' +
        '<p>Ngược lại, xét trong $\\mathbf{A}^2$ hình thoi $ABCD$ có $A(1,0), B(0,1), C(-1,0), D(0,-1)$ (hai đường chéo vuông góc). Tác động phép biến đổi afin $f: x\'_1 = x_1 + x_2,\\ x\'_2 = x_2$ ($\\det B = 1 \\neq 0$), ảnh là hình bình hành $A\'(1,0), B\'(1,1), C\'(-1,0), D\'(-1,-1)$ có $\\overrightarrow{A\'C\'} = (-2,0)$ và $\\overrightarrow{B\'D\'} = (-2,-2)$ không vuông góc (và cũng không là hình thoi). Vậy khái niệm hình thoi và tính vuông góc không thuộc hình học afin.</p>' +
        '<p><strong>b)</strong> Lấy hai điểm phân biệt $I_1 \\neq I_2$ trong $\\mathbf{A}^n$ và xét hai phép vị tự $h_1 = H(I_1, 2)$ và $h_2 = H(I_2, \\frac{1}{2})$. Với mọi $M \\in \\mathbf{A}^n$, đặt $M_1 = h_1(M)$ và $M\' = h_2(M_1)$, ta có $\\overrightarrow{I_1M_1} = 2\\overrightarrow{I_1M}$ và $\\overrightarrow{I_2M\'} = \\frac{1}{2}\\overrightarrow{I_2M_1}$. Suy ra:</p>' +
        '$$\\overrightarrow{MM\'} = \\overrightarrow{MI_1} + \\overrightarrow{I_1I_2} + \\overrightarrow{I_2M\'} = \\overrightarrow{MI_1} + \\overrightarrow{I_1I_2} + \\frac{1}{2}(\\overrightarrow{I_2I_1} + 2\\overrightarrow{I_1M}) = \\frac{1}{2}\\overrightarrow{I_1I_2} \\neq \\vec{0}.$$' +
        '<p>Do đó tích $h_2 \\circ h_1$ là phép tịnh tiến theo vectơ $\\frac{1}{2}\\overrightarrow{I_1I_2} \\neq \\vec{0}$ (không có điểm kép, nên không phải phép vị tự). Tập các phép vị tự không đóng với phép hợp thành nên không lập thành nhóm.</p>'
    }
  ],
  relatedLab: { id: 'affine', label: 'Lab 1: Biến đổi Afin A²' },
  relatedGame: { id: 'invariants', label: 'Bất biến Blitz: Afin vs Ơclit' }
};

window.AfinApp.LESSON_REVIEWS['1.8'] = {
  id: '1.8',
  chapter: 1,
  code: '§1.8',
  title: 'Siêu mặt bậc hai trong không gian afin $\\mathbf{A}^n$',
  examStars: 3,
  examWeight: 'Rất hay ra thi',
  examTag: 'Có trong Đề thi thử #1 (Bài 2)',
  oneLineSummary: 'Nắm trọn bộ công thức ma trận cho tâm, điểm kì dị, siêu phẳng kính, phương tiệm cận, 3 dạng chuẩn tắc afin, bảng 9 đường / 17 mặt và viết đường sinh thẳng của hai mặt kẻ.',
  focusPoints: [
    'Phương trình ma trận: $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$ ($A$ đối xứng, $\\operatorname{rank} A \\ge 1$); khi lập $A$ và $[a]$ nhớ CHIA ĐÔI hệ số $x_ix_j$ ($i \\neq j$) và $x_i$.',
    'Tâm thỏa $A[x] + [a] = 0$ (duy nhất khi $\\det A \\neq 0$); điểm kì dị là tâm thuộc $(S)$; phương tiệm cận $\\vec{c} \\neq \\vec{0}$ thỏa $[c]^*A[c] = 0$.',
    'Siêu phẳng kính liên hợp với phương không tiệm cận $\\vec{c}$ ($[c]^*A[c] \\neq 0$) là $[c]^*(A[x] + [a]) = 0$, chứa trung điểm các dây cung phương $\\vec{c}$.',
    'Mọi siêu mặt bậc hai đưa về 3 dạng chuẩn tắc afin: Dạng I (vế phải $=1$, $0\\le k\\le r$), Dạng II (vế phải $=0$, $0\\le k\\le r/2$), Dạng III (vế phải $=2x_{r+1}$, $0\\le k\\le r/2$).',
    'Phân loại đầy đủ: $9$ loại đường bậc hai trong $\\mathbf{A}^2$, $17$ loại mặt bậc hai trong $\\mathbf{A}^3$; hai mặt kẻ không suy biến là hypeboloit $1$ tầng và paraboloit hypebolic.'
  ],
  coreFormulas: [
    {
      name: 'Tâm, Điểm kì dị & Siêu phẳng kính',
      latex: '$A[x] + [a] = 0 \\;(\\text{tâm}), \\qquad [c]^*A[c] = 0 \\;(\\text{tiệm cận}), \\qquad [c]^*(A[x]+[a]) = 0 \\;(\\text{siêu phẳng kính})$',
      note: 'Siêu phẳng kính luôn đi qua tâm (nếu $(S)$ có tâm) và chỉ xác định khi $[c]^*A[c] \\neq 0$.'
    },
    {
      name: '3 dạng chuẩn tắc afin trong $\\mathbf{A}^n$',
      latex: '$-x_1^2 - \\dots - x_k^2 + x_{k+1}^2 + \\dots + x_r^2 = \\begin{cases} 1 & \\text{(Dạng I, } 0 \\le k \\le r\\text{)} \\\\ 0 & \\text{(Dạng II, } 0 \\le k \\le r/2\\text{)} \\\\ 2x_{r+1} & \\text{(Dạng III, } 0 \\le k \\le r/2\\text{)} \\end{cases}$',
      note: 'Hai siêu mặt bậc hai tương đương afin $\\iff$ cùng dạng (I, II hoặc III) và cùng cặp bất biến $(r, k)$.'
    },
    {
      name: 'Hai họ đường sinh của hypeboloit 1 tầng ($-x_1^2 + x_2^2 + x_3^2 = 1$)',
      latex: '$(d): \\begin{cases} p(x_2+x_1)=q(1+x_3) \\\\ q(x_2-x_1)=p(1-x_3) \\end{cases}, \\qquad (d\'): \\begin{cases} p\'(x_2+x_1)=q\'(1-x_3) \\\\ q\'(x_2-x_1)=p\'(1+x_3) \\end{cases}$',
      note: 'Với $(p,q) \\neq (0,0)$ và $(p\',q\') \\neq (0,0)$; chú ý có thể hoán đổi vai trò $x_1, x_2, x_3$ tùy phương trình.'
    },
    {
      name: 'Hai họ đường sinh của paraboloit hypebolic ($-x_1^2 + x_2^2 = 2x_3$)',
      latex: '$(d): \\begin{cases} p(x_2+x_1)=q x_3 \\\\ q(x_2-x_1)=2p \\end{cases}, \\qquad (d\'): \\begin{cases} p\'(x_2+x_1)=2q\' \\\\ q\'(x_2-x_1)=p\' x_3 \\end{cases}$',
      note: 'Qua mỗi điểm trên mặt kẻ có đúng $2$ đường sinh thuộc hai họ khác nhau.'
    }
  ],
  problemTypes: [
    {
      title: 'Dạng 1: Tìm tâm, điểm kì dị, phương tiệm cận & siêu phẳng kính',
      recognition: 'Khi đề cho phương trình bậc hai đầy đủ của đường/mặt $(S)$ và hỏi tâm, tâm đối xứng, điểm kì dị hoặc mặt phẳng kính liên hợp với vectơ $\\vec{c}$.',
      methodSteps: [
        'Bước 1: Lập ma trận đối xứng $A$ và cột $[a]$ (chia đôi hệ số chéo $x_ix_j$ và hệ số bậc nhất $x_i$).',
        'Bước 2: Giải hệ $A[x] + [a] = 0$ để tìm tâm; kiểm tra tâm có thuộc $(S)$ không để kết luận điểm kì dị.',
        'Bước 3: Kiểm tra $[c]^*A[c] \\neq 0$ rồi viết ngay $[c]^*(A[x] + [a]) = 0$ cho siêu phẳng kính.'
      ],
      examRef: 'Ví dụ SGK tr.58 & Đề thử #1 - Bài 2a'
    },
    {
      title: 'Dạng 2: Đưa siêu mặt bậc hai về dạng chuẩn tắc afin & phân loại',
      recognition: 'Khi đề yêu cầu tìm phép biến đổi afin đưa $(S)$ về dạng chuẩn tắc và gọi tên đường/mặt bậc hai.',
      methodSteps: [
        'Bước 1: Dùng phương pháp Lagrange tách bình phương (nhóm các biến chứa $x_1$, rồi $x_2$, ...) để viết $f(x)$ thành tổng/hiệu bình phương các biểu thức tuyến tính.',
        'Bước 2: Đặt biến mới $X_i$ tương ứng (bổ sung biến phụ nếu hạng $r < n$ sao cho $\\det \\neq 0$), chia hằng số vế phải (nếu khác $0$) hoặc đặt $2X_{r+1}$ cho phần bậc nhất dư.',
        'Bước 3: Đối chiếu 3 dạng chuẩn tắc và bảng $9$ đường / $17$ mặt để gọi tên chính xác.'
      ],
      examRef: 'Bài 2a — Đề thi thử chuẩn cấu trúc #1'
    },
    {
      title: 'Dạng 3: Viết phương trình đường sinh thẳng của mặt kẻ bậc hai',
      recognition: 'Khi đề cho mặt hypeboloit $1$ tầng hoặc paraboloit hypebolic và yêu cầu viết 2 họ đường sinh hoặc 2 đường sinh đi qua điểm $M_0 \\in (S)$.',
      methodSteps: [
        'Bước 1: Chuyển vế đưa phương trình về dạng tích hai nhân tử bậc nhất ở mỗi vế: $U \\cdot V = W \\cdot Z$.',
        'Bước 2: Chia thành 2 họ $(d): \\{pU = qW,\\ qV = pZ\\}$ và $(d\'): \\{p\'U = q\'Z,\\ q\'V = p\'W\\}$.',
        'Bước 3: Thay tọa độ $M_0$ vào từng họ để chọn cặp $(p, q) \\neq (0, 0)$ và $(p\', q\') \\neq (0, 0)$, rút gọn ra 2 đường sinh qua $M_0$.'
      ],
      examRef: 'Bài 2b — Đề thi thử chuẩn cấu trúc #1'
    }
  ],
  commonTraps: [
    'Lỗi mất điểm phổ biến nhất: QUÊN CHIA ĐÔI hệ số các số hạng hỗn hợp $x_ix_j$ ($i \\neq j$) khi lập $A$ và hệ số bậc nhất $x_i$ khi lập $[a]$.',
    'Ở Dạng chuẩn tắc (I), quên mất rằng không được đổi dấu vế phải từ $-1$ thành $+1$, nên $k$ chạy từ $0$ đến $r$ (tạo ra cả elip ảo, elipxoit ảo); còn ở Dạng (II) và (III) chỉ lấy $0 \\le k \\le r/2$.',
    'Khi tìm đường sinh qua $M_0$, thay $M_0$ vào một nhân tử bằng $0$ rồi chia hai vế cho $0$ thay vì giải hệ tuyến tính theo $(p, q)$ — luôn viết dạng $pU = qW$ để tránh chia cho $0$!'
  ],
  selfChecklist: [
    'Tôi lập chuẩn xác ma trận $A$, cột $[a]$ của bất kỳ phương trình bậc hai nào trong $\\mathbf{A}^2, \\mathbf{A}^3$?',
    'Tôi nhớ đủ tên gọi của $9$ đường bậc hai ($\\mathbf{A}^2$) và $17$ mặt bậc hai ($\\mathbf{A}^3$), phân biệt được mặt ảo và mặt suy biến?',
    'Tôi tách bình phương Lagrange nhanh và kiểm tra được ma trận đổi biến có $\\det \\neq 0$?',
    'Tôi viết thành thạo 2 họ đường sinh thẳng cho cả hypeboloit 1 tầng và paraboloit hypebolic?'
  ],
  guidedExercises: [
    {
      id: 'ex-1.8-1',
      title: 'Tâm, mặt phẳng kính & dạng chuẩn tắc afin trong $\\mathbf{A}^3$',
      difficulty: 'Thi cử',
      statement: '<p>Trong $\\mathbf{A}^3$ với mục tiêu afin đã chọn, cho mặt bậc hai $(S)$ có phương trình: $$x_1^2 + 2x_2^2 - x_3^2 + 2x_1x_2 - 4x_1 - 6x_2 + 2x_3 + 3 = 0.$$</p><p><strong>a)</strong> Tìm tâm của $(S)$, kiểm tra điểm kì dị và viết phương trình mặt phẳng kính liên hợp với phương $\\vec{c} = (1, 1, 1)$.</p><p><strong>b)</strong> Đưa $(S)$ về dạng chuẩn tắc afin và gọi tên mặt bậc hai $(S)$.</p>',
      hints: [
        'Câu a): Lập $A$ và $[a]$ (chia đôi hệ số $2x_1x_2$ và $-4x_1, -6x_2, 2x_3$). Kiểm tra $[c]^*A[c] \\neq 0$ trước khi viết mặt phẳng kính.',
        'Câu b): Nhóm $(x_1 + x_2 - 2)^2$ trước để triệt tiêu toàn bộ $x_1$ và $x_1x_2$.'
      ],
      solution: '<p><strong>a)</strong> Phương trình $(S)$ có dạng $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$ với:</p>' +
        '$$A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 2 & 0 \\\\ 0 & 0 & -1 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} -2 \\\\ -3 \\\\ 1 \\end{pmatrix}, \\qquad a_0 = 3.$$' +
        '<p>Vì $\\det A = -1(2 - 1) = -1 \\neq 0$, $(S)$ có tâm duy nhất $I$ là nghiệm của $A[x] + [a] = 0$:</p>' +
        '$$\\begin{cases} x_1 + x_2 - 2 = 0 \\\\ x_1 + 2x_2 - 3 = 0 \\\\ -x_3 + 1 = 0 \\end{cases} \\iff \\begin{cases} x_1 = 1 \\\\ x_2 = 1 \\\\ x_3 = 1. \\end{cases}$$' +
        '<p>Vậy tâm của $(S)$ là $I(1, 1, 1)$. Thay $I$ vào vế trái phương trình $(S)$: $1 + 2 - 1 + 2 - 4 - 6 + 2 + 3 = -1 \\neq 0$, suy ra $I \\notin (S)$ nên $(S)$ <strong>không có điểm kì dị</strong>.</p>' +
        '<p>Kiểm tra $\\vec{c} = (1, 1, 1)$: $[c]^*A[c] = 1^2 + 2(1)^2 - 1^2 + 2(1)(1) = 4 \\neq 0$, nên $\\vec{c}$ không phải phương tiệm cận. Mặt phẳng kính liên hợp với $\\vec{c}$ là $[c]^*(A[x] + [a]) = 0$:</p>' +
        '$$1(x_1 + x_2 - 2) + 1(x_1 + 2x_2 - 3) + 1(-x_3 + 1) = 0 \\iff 2x_1 + 3x_2 - x_3 - 4 = 0.$$' +
        '<p><strong>b)</strong> Nhóm các bình phương từ phương trình của $(S)$:</p>' +
        '$$(x_1^2 + 2x_1x_2 + x_2^2 - 4x_1 - 4x_2 + 4) + (x_2^2 - 2x_2 + 1) - (x_3^2 - 2x_3 + 1) - 1 = 0$$' +
        '$$\\iff (x_1 + x_2 - 2)^2 + (x_2 - 1)^2 - (x_3 - 1)^2 = 1.$$' +
        '<p>Thực hiện phép đổi mục tiêu afin $\\begin{cases} X_1 = x_3 - 1 \\\\ X_2 = x_1 + x_2 - 2 \\\\ X_3 = x_2 - 1 \\end{cases}$ (định thức ma trận chuyển bằng $1 \\neq 0$), ta được phương trình chuẩn tắc afin:</p>' +
        '$$-X_1^2 + X_2^2 + X_3^2 = 1.$$' +
        '<p>Vậy $(S)$ là <strong>mặt hypeboloit một tầng</strong>.</p>'
    },
    {
      id: 'ex-1.8-2',
      title: 'Tìm hai đường sinh thẳng qua một điểm trên paraboloit hypebolic',
      difficulty: 'Cơ bản',
      statement: '<p>Trong $\\mathbf{A}^3$, cho mặt paraboloit hypebolic $(S): -x_1^2 + x_2^2 = 2x_3$ và điểm $M_0(1, 3, 4)$.</p><p><strong>a)</strong> Kiểm tra $M_0 \\in (S)$ và viết phương trình hai họ đường sinh thẳng của $(S)$.</p><p><strong>b)</strong> Tìm phương trình hai đường sinh thẳng của $(S)$ đi qua $M_0$.</p>',
      hints: [
        'Câu a): Phân tích vế trái thành $(x_2 + x_1)(x_2 - x_1) = 2x_3$.',
        'Câu b): Thay tọa độ $M_0(1, 3, 4)$ vào mỗi họ để tìm tỉ lệ $(p, q)$ và $(p\', q\')$.'
      ],
      solution: '<p><strong>a)</strong> Thay $M_0(1, 3, 4)$ vào phương trình $(S)$: $-1^2 + 3^2 = 8 = 2 \\cdot 4$, suy ra $M_0 \\in (S)$.</p>' +
        '<p>Viết lại $(S)$ dưới dạng $(x_2 + x_1)(x_2 - x_1) = 2x_3$. Hai họ đường sinh thẳng của $(S)$ (với $(p,q) \\neq (0,0)$ và $(p\',q\') \\neq (0,0)$) là:</p>' +
        '$$(d): \\begin{cases} p(x_2 + x_1) = q x_3 \\\\ q(x_2 - x_1) = 2p, \\end{cases} \\qquad (d\'): \\begin{cases} p\'(x_2 + x_1) = 2q\' \\\\ q\'(x_2 - x_1) = p\' x_3. \\end{cases}$$' +
        '<p><strong>b)</strong> Thay $M_0(1, 3, 4)$ vào họ $(d)$: $\\begin{cases} 4p = 4q \\\\ 2q = 2p \\end{cases} \\implies p = q$. Chọn $(p, q) = (1, 1)$ ta được đường sinh thứ nhất:</p>' +
        '$$d_0: \\begin{cases} x_1 + x_2 - x_3 = 0 \\\\ -x_1 + x_2 - 2 = 0. \\end{cases}$$' +
        '<p>Thay $M_0(1, 3, 4)$ vào họ $(d\')$: $\\begin{cases} 4p\' = 2q\' \\\\ 2q\' = 4p\' \\end{cases} \\implies q\' = 2p\'$. Chọn $(p\', q\') = (1, 2)$ ta được đường sinh thứ hai:</p>' +
        '$$d\'_0: \\begin{cases} x_1 + x_2 - 4 = 0 \\\\ -2x_1 + 2x_2 - x_3 = 0. \\end{cases}$$'
    }
  ],
  relatedLab: { id: 'quadrics', label: 'Lab 3: Đường bậc hai & Mặt kẻ 3D' },
  relatedGame: { id: 'flashcards', label: 'Flashcards: Nhận diện 9 đường & 17 mặt' }
};
