/* =========================================================
   CHƯƠNG I: SƠ ĐỒ HÓA KHÁI NIỆM TRỪU TƯỢNG (§1.1 – §1.8)
   27 sơ đồ tương tác cho 27 chặng tự học vi mô (1.1-u1 .. 1.8-u4)
   Contract: window.AfinApp.CONCEPT_DIAGRAMS[unitId]
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  window.AfinApp.CONCEPT_DIAGRAMS = window.AfinApp.CONCEPT_DIAGRAMS || {};
  const D = window.AfinApp.CONCEPT_DIAGRAMS;

  /* -------------------- §1.1 -------------------- */

  D['1.1-u1'] = {
    kind: 'commute',
    title: 'Cấu trúc Không gian afin $(\\mathbf{A}, f, \\mathbf{V})$ & Hai tiên đề',
    centerLabel: 'Chasles',
    arrows: {
      top: '$f(M, N)$',
      topDir: '→',
      bottom: 'Nối đuôi',
      bottomDir: '↔',
      left: 'Cố định $M$',
      leftDir: '↓',
      right: 'Cộng vectơ',
      rightDir: '↓'
    },
    nodes: [
      {
        badge: 'TẬP ĐIỂM',
        title: 'Không gian điểm $\\mathbf{A}$',
        formula: '$M, N, P \\in \\mathbf{A}$',
        tone: 'gold',
        detail: 'Các phần tử của $\\mathbf{A}$ chỉ là điểm thuần túy: không có phép cộng hai điểm hay nhân điểm với số, nên mọi phép tính đều phải đi qua nền vectơ $\\mathbf{V}$.'
      },
      {
        badge: 'NỀN VECTƠ',
        title: 'Không gian vectơ nền $\\mathbf{V}$',
        formula: '$\\overrightarrow{MN} \\in \\mathbf{V} = \\overline{\\mathbf{A}}$',
        tone: 'cyan',
        detail: 'Ánh xạ $f(M, N) = \\overrightarrow{MN}$ gắn mỗi cặp điểm có thứ tự với một vectơ của nền $\\mathbf{V}$; số chiều của $\\mathbf{A}$ được định nghĩa chính là $\\dim \\mathbf{V} = n$.'
      },
      {
        badge: 'TIÊN ĐỀ (i)',
        title: 'Dựng điểm duy nhất',
        formula: '$\\forall M, \\vec{u}: \\exists! N,\\; \\overrightarrow{MN} = \\vec{u}$',
        tone: 'emerald',
        detail: 'Cố định một điểm gốc $M$, ánh xạ $N \\mapsto \\overrightarrow{MN}$ là song ánh từ $\\mathbf{A}$ lên $\\mathbf{V}$, kéo theo ngay $\\overrightarrow{MN} = \\vec{0} \\iff M \\equiv N$.'
      },
      {
        badge: 'TIÊN ĐỀ (ii)',
        title: 'Chasles & Hình bình hành',
        formula: '$\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$',
        tone: 'violet',
        detail: 'Hệ thức Chasles cho quy tắc chèn gốc $\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$ và hình bình hành $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff \\overrightarrow{AD} = \\overrightarrow{BC}$ (bẫy thi: đừng đảo sai thành $\\overrightarrow{AC} = \\overrightarrow{BD}$!).'
      }
    ]
  };

  D['1.1-u2'] = {
    kind: 'flow',
    title: '3 Cách tương đương kiểm tra Hệ $m+1$ điểm độc lập',
    arrows: ['Chèn gốc $O$', 'So số chiều'],
    nodes: [
      {
        badge: 'CÁCH 1 · GỐC A₀',
        title: 'Xét $m$ vectơ nối từ $A_0$',
        formula: '$\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}$ ĐLTT',
        tone: 'gold',
        detail: 'Định nghĩa trực tiếp: cố định một điểm bất kỳ trong hệ làm gốc $A_0$, rồi kiểm tra $m$ vectơ nối tới các điểm còn lại có độc lập tuyến tính trong nền $\\mathbf{V}$ hay không.'
      },
      {
        badge: 'CÁCH 2 · GỐC O',
        title: 'Tiêu chuẩn điểm gốc bất kỳ $O$',
        formula: '$\\sum \\lambda_i\\overrightarrow{OA_i} = \\vec{0},\\; \\sum \\lambda_i = 0$',
        tone: 'cyan',
        detail: 'Mẹo chứng minh: thay $\\lambda_0 = -\\sum_{i=1}^m \\lambda_i$ để gom về $\\sum_{i=1}^m \\lambda_i\\overrightarrow{A_0A_i} = \\vec{0}$. Bẫy thi: quên kèm điều kiện $\\sum \\lambda_i = 0$ sẽ làm tiêu chuẩn sai hoàn toàn!'
      },
      {
        badge: 'CÁCH 3 · GIỚI HẠN',
        title: 'Số điểm độc lập tối đa $n+1$',
        formula: '$0 \\le k \\le n + 1$ trong $\\mathbf{A}^n$',
        tone: 'rose',
        detail: 'Vì $k$ điểm sinh ra $k - 1$ vectơ nên trong $\\mathbf{A}^n$ hệ độc lập có tối đa $n + 1$ điểm (mọi hệ từ $n + 2$ điểm đều phụ thuộc); nhưng $n + 1$ điểm lấy tùy ý vẫn có thể thẳng hàng!'
      }
    ]
  };

  D['1.1-u3'] = {
    kind: 'flow',
    title: 'Quy trình chứng minh & tính Tiêu chuẩn Định thức cấp $n+1$',
    arrows: ['Khử cột $1$', 'Hạ cấp $n$', 'Kết luận'],
    nodes: [
      {
        badge: 'BƯỚC 1',
        title: 'Lập ma trận ghép cột $1$',
        formula: '$D = \\det[b_{i1}\\;\\dots\\;b_{in}\\;1]$',
        tone: 'gold',
        detail: 'Xếp tọa độ của $n + 1$ điểm $B_0, B_1, \\dots, B_n$ theo từng hàng rồi ghép thêm cột toàn số $1$ ở cuối để tạo định thức vuông cấp $n + 1$.'
      },
      {
        badge: 'BƯỚC 2',
        title: 'Trừ hàng $0$ khỏi hàng dưới',
        formula: '$H_i \\leftarrow H_i - H_0\\; (i = 1..n)$',
        tone: 'cyan',
        detail: 'Phép trừ hàng không đổi giá trị $D$: cột cuối trở thành $(1, 0, \\dots, 0)^T$ và mỗi hàng $i$ chính là tọa độ vectơ $\\overrightarrow{B_0B_i} = (b_{i1}-b_{01}, \\dots, b_{in}-b_{0n})$.'
      },
      {
        badge: 'BƯỚC 3',
        title: 'Khai triển theo cột cuối',
        formula: '$D = (-1)^n \\det[b_{ij} - b_{0j}]$',
        tone: 'violet',
        detail: 'Số $1$ duy nhất nằm ở vị trí $(1, n+1)$ nên dấu khai triển là $(-1)^{1+(n+1)} = (-1)^n$, hạ ngay định thức cấp $n+1$ về định thức cấp $n$ của $n$ vectơ $\\overrightarrow{B_0B_i}$.'
      },
      {
        badge: 'KẾT LUẬN',
        title: 'Độc lập $\\iff$ Định thức khác $0$',
        formula: '$D \\neq 0 \\iff \\{\\overrightarrow{B_0B_i}\\}$ ĐLTT',
        tone: 'emerald',
        detail: 'Mẹo trắc nghiệm siêu tốc: lấy ngay tọa độ $B_i - B_0$ rồi tính định thức cấp $n$ thay vì mở rộng cấp $n+1$ để giảm phép tính và tránh nhầm dấu.'
      }
    ]
  };

  /* -------------------- §1.2 -------------------- */

  D['1.2-u1'] = {
    kind: 'commute',
    title: 'Mục tiêu afin $\\{E_0; E_1, \\dots, E_n\\}$ $\\leftrightarrow$ Tọa độ điểm & vectơ',
    centerLabel: 'Song ánh',
    arrows: {
      top: 'Sinh cơ sở',
      topDir: '↔',
      bottom: 'Chasles',
      bottomDir: '→',
      left: 'Định vị $X$',
      leftDir: '↓',
      right: 'Phân tích',
      rightDir: '↓'
    },
    nodes: [
      {
        badge: 'MỤC TIÊU AFIN',
        title: 'Hệ $n+1$ điểm độc lập',
        formula: '$E_0 \\to (0,\\dots,0),\\; E_i \\to (0,\\dots,1,\\dots,0)$',
        tone: 'gold',
        detail: 'Mục tiêu afin gồm gốc $E_0$ và $n$ đỉnh đơn vị $E_i$ (số $1$ đứng ở tọa độ thứ $i$); trong không gian afin các trục không cần vuông góc hay bằng nhau.'
      },
      {
        badge: 'CƠ SỞ NỀN',
        title: 'Cơ sở vectơ liên kết',
        formula: '$\\vec{e}_i = \\overrightarrow{E_0E_i}\\; (i = 1, \\dots, n)$',
        tone: 'cyan',
        detail: 'Tính độc lập của $n+1$ điểm $E_0, E_1, \\dots, E_n$ đảm bảo đúng $n$ vectơ $\\vec{e}_1, \\dots, \\vec{e}_n$ lập thành một cơ sở của không gian vectơ nền $\\mathbf{V}^n$.'
      },
      {
        badge: 'TỌA ĐỘ ĐIỂM',
        title: 'Điểm $X$ ứng với cột $[x]$',
        formula: '$\\overrightarrow{E_0X} = \\sum_{i=1}^n x_i\\vec{e}_i$',
        tone: 'emerald',
        detail: 'Tọa độ afin của $X$ chính là bộ hệ số khai triển $\\overrightarrow{E_0X}$ theo $\\{\\vec{e}_i\\}$, thường viết dạng ma trận cột $[x] = (x_1, \\dots, x_n)^T$.'
      },
      {
        badge: 'TỌA ĐỘ VECTƠ',
        title: 'Vectơ nối hai điểm $\\overrightarrow{XY}$',
        formula: '$\\overrightarrow{XY} \\leftrightarrow [y] - [x]$',
        tone: 'violet',
        detail: 'Từ $\\overrightarrow{XY} = \\overrightarrow{E_0Y} - \\overrightarrow{E_0X}$, tọa độ vectơ luôn bằng tọa độ điểm ngọn $Y$ trừ tọa độ điểm gốc $X$ (tránh trừ ngược $X - Y$!).'
      }
    ]
  };

  D['1.2-u2'] = {
    kind: 'flow',
    title: 'Đường đi suy ra Công thức Đổi mục tiêu $[x] = C^*[x\'] + [a_0]$',
    arrows: ['Ghi $C$', 'Chuyển vị', 'Đảo chiều'],
    nodes: [
      {
        badge: 'BƯỚC 1 · CHASLES',
        title: 'Tách qua gốc mới $E\'_0$',
        formula: '$\\overrightarrow{E_0X} = \\overrightarrow{E_0E\'_0} + \\overrightarrow{E\'_0X}$',
        tone: 'gold',
        detail: 'Gọi $[a_0]$ là tọa độ cũ của gốc mới $E\'_0$, và khai triển $\\overrightarrow{E\'_0X} = \\sum_{i=1}^n x\'_i\\vec{e}\'_i$ với $\\vec{e}\'_i = \\overrightarrow{E\'_0E\'_i}$.'
      },
      {
        badge: 'BƯỚC 2 · MA TRẬN C',
        title: 'Viết cơ sở mới theo HÀNG',
        formula: '$\\text{Hàng } i \\text{ của } C = \\vec{e}\'_i\\; (c_{ij}=a_{ij}-a_{0j})$',
        tone: 'cyan',
        detail: 'Theo quy ước giáo trình Nguyễn Mộng Hy, ma trận chuyển $C$ đặt tọa độ của vectơ cơ sở mới $\\vec{e}\'_i$ nằm ngang theo <em>hàng thứ $i$</em> (với $\\det C \\neq 0$).'
      },
      {
        badge: 'BƯỚC 3 · CHUYỂN VỊ',
        title: 'Chuyển vị $C^*$ theo CỘT',
        formula: '$x_j = a_{0j} + \\sum_{i=1}^n c_{ij}x\'_i$',
        tone: 'violet',
        detail: 'Vì chỉ số cộng $i$ là chỉ số hàng của $C$, khi gom thành tích ma trận nhân cột $[x\']$ bắt buộc phải chuyển vị thành $C^*$ để mỗi cột của $C^*$ là $\\vec{e}\'_i$.'
      },
      {
        badge: 'BƯỚC 4 · 2 CHIỀU',
        title: 'Công thức thuận & nghịch',
        formula: '$[x] = C^*[x\'] + [a_0]$',
        tone: 'emerald',
        detail: 'Thuận (mới $\\to$ cũ): $[x] = C^*[x\'] + [a_0]$. Nghịch (cũ $\\to$ mới): $[x\'] = (C^*)^{-1}([x] - [a_0])$ — luôn trừ $[a_0]$ trước rồi mới nhân $(C^*)^{-1}$!'
      }
    ]
  };

  D['1.2-u3'] = {
    kind: 'compare',
    title: 'Phá bẫy $C$ (theo HÀNG) vs $C^*$ (theo CỘT) & Phép thử $X = E\'_1$',
    bridge: '$C \\neq C^*$',
    nodes: [
      {
        badge: 'QUY ƯỚC SGK · HÀNG',
        title: 'Ma trận $C$ viết theo HÀNG',
        formula: '$\\text{Hàng } i \\text{ của } C = \\overrightarrow{E\'_0E\'_i}$',
        tone: 'rose',
        detail: 'Giáo trình Nguyễn Mộng Hy quy ước $C$ viết theo hàng để hợp với $\\vec{e}\'_i = \\sum c_{ij}\\vec{e}_j$. Bẫy thi chí mạng: bỏ dấu $*$ viết $[x] = C[x\'] + [a_0]$ sẽ sai sạch ngay khi $C$ không đối xứng!'
      },
      {
        badge: 'CÔNG THỨC CỘT · THỬ 3 GIÂY',
        title: 'Ma trận $C^*$ viết theo CỘT',
        formula: '$[x] = C^*[x\'] + [a_0],\\; \\text{Cột } i = \\vec{e}\'_i$',
        tone: 'emerald',
        detail: 'Nhân $C^*$ với cột $[x\']$ chính là lấy tổ hợp tuyến tính các <em>cột</em> của $C^*$. Phép thử nhanh: thay $X = E\'_1$ tức $[x\'] = (1, 0, \\dots, 0)^T$ phải ra đúng cột $1$ của $C^*$ cộng $[a_0]$ (tọa độ cũ của $E\'_1$)!'
      }
    ]
  };

  /* -------------------- §1.3 -------------------- */

  D['1.3-u1'] = {
    kind: 'commute',
    title: 'Cấu trúc $m$-phẳng $\\alpha = I + \\vec{\\alpha}$ & Sự xác định',
    centerLabel: 'Duy nhất',
    arrows: {
      top: 'Tịnh tiến',
      topDir: '→',
      bottom: 'Tương đương',
      bottomDir: '↔',
      left: 'Gắn phương',
      leftDir: '↓',
      right: 'Sinh cơ sở',
      rightDir: '↓'
    },
    nodes: [
      {
        badge: 'ĐIỂM NEO',
        title: 'Điểm cố định $I \\in \\alpha$',
        formula: '$I \\in \\mathbf{A}^n$',
        tone: 'gold',
        detail: 'Chọn bất kỳ điểm $I\' \\in \\alpha$ thay cho $I$ đều cho cùng một $m$-phẳng vì $\\overrightarrow{II\'} \\in \\vec{\\alpha}$, nên điểm neo không duy nhất nhưng cái phẳng vẫn giữ nguyên.'
      },
      {
        badge: 'PHƯƠNG PHẲNG',
        title: 'Không gian vectơ con $\\vec{\\alpha}$',
        formula: '$\\vec{\\alpha} \\subset \\mathbf{V}^n,\\; \\dim\\vec{\\alpha} = m$',
        tone: 'cyan',
        detail: 'Phương $\\vec{\\alpha}$ là không gian vectơ con duy nhất gắn với $\\alpha$, gồm mọi vectơ $\\overrightarrow{MN}$ ($M, N \\in \\alpha$) và quyết định số chiều $\\dim\\alpha = m$.'
      },
      {
        badge: 'ĐỊNH NGHĨA',
        title: 'Cái $m$-phẳng $\\alpha = I + \\vec{\\alpha}$',
        formula: '$M \\in \\alpha \\iff \\overrightarrow{IM} \\in \\vec{\\alpha}$',
        tone: 'emerald',
        detail: 'Hình dung trực quan: $m$-phẳng là không gian vectơ con $m$-chiều được tịnh tiến đi qua $I$. Đặc biệt, $(n-1)$-phẳng trong $\\mathbf{A}^n$ gọi là siêu phẳng.'
      },
      {
        badge: 'XÁC ĐỊNH',
        title: 'Qua $m+1$ điểm độc lập',
        formula: '$\\alpha = (A_0, A_1, \\dots, A_m)$',
        tone: 'violet',
        detail: 'Qua $m + 1$ điểm độc lập có duy nhất một $m$-phẳng với $I = A_0$ và $\\vec{\\alpha} = \\operatorname{span}(\\overrightarrow{A_0A_1},\\dots,\\overrightarrow{A_0A_m})$. Siêu phẳng trong $\\mathbf{A}^n$ cần đúng $n$ điểm độc lập!'
      }
    ]
  };

  D['1.3-u2'] = {
    kind: 'compare',
    title: 'Phương trình Tham số (hạng $m$) $\\iff$ Phương trình Tổng quát (hạng $n-m$)',
    bridge: '$\\iff$',
    nodes: [
      {
        badge: 'DẠNG THAM SỐ · HẠNG m',
        title: 'Dùng $m$ vectơ chỉ phương',
        formula: '$[x] = [x_0] + \\sum_{k=1}^m t_k[u_k]$',
        tone: 'cyan',
        detail: 'Cần $1$ điểm đi qua và $m$ vectơ chỉ phương độc lập tuyến tính (hạng $m$). Chuyển sang tổng quát bằng cách giải $m$ tham số $t_k$ theo $m$ ẩn rồi thế vào $n - m$ phương trình còn lại.'
      },
      {
        badge: 'DẠNG TỔNG QUÁT · HẠNG n−m',
        title: 'Hệ $n-m$ phương trình độc lập',
        formula: '$A[x] = [b],\\; \\operatorname{rank}(A) = n - m$',
        tone: 'violet',
        detail: 'Mỗi phương trình bậc nhất là một siêu phẳng; giao $n - m$ siêu phẳng độc lập thu gọn đúng còn $m$-phẳng. Bẫy thi: hạng ma trận hệ số bằng $n - m$, KHÔNG phải $m$!'
      }
    ]
  };

  D['1.3-u3'] = {
    kind: 'tree',
    title: 'Cây quyết định Vị trí tương đối & Công thức $\\dim(\\alpha + \\beta)$',
    branchLabels: [
      '$\\alpha \\cap \\beta \\neq \\varnothing$',
      '$\\cap = \\varnothing,\\; r = p$',
      '$\\cap = \\varnothing,\\; r < p$'
    ],
    nodes: [
      {
        badge: 'GỐC · KIỂM TRA GIAO',
        title: 'Xét $\\alpha \\cap \\beta$ ($p \\le q,\\; r = \\dim(\\vec{\\alpha}\\cap\\vec{\\beta})$)',
        formula: '$\\alpha \\cap \\beta \\neq \\varnothing \\iff \\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$',
        tone: 'gold',
        detail: 'Với $A \\in \\alpha, B \\in \\beta$ bất kỳ, trước hết kiểm tra $\\overrightarrow{AB}$ có thuộc tổng hai phương $\\vec{\\alpha} + \\vec{\\beta}$ không — câu trả lời quyết định có cộng $+1$ hay không!'
      },
      {
        badge: 'CẮT NHAU / CHỨA',
        title: 'Không cộng $+1$',
        formula: '$\\dim(\\alpha + \\beta) = p + q - r$',
        tone: 'emerald',
        detail: 'Giao $\\alpha \\cap \\beta$ là một $r$-phẳng (nếu $r = p$ thì $\\alpha \\subset \\beta$; nếu $r = 0$ thì cắt tại đúng $1$ điểm). Công thức trùng khít định lí Grassmann cho không gian vectơ.'
      },
      {
        badge: 'SONG SONG · r = p',
        title: 'Có cộng $+1$ (cùng phương)',
        formula: '$\\dim(\\alpha + \\beta) = p + q - r + 1 = q + 1$',
        tone: 'cyan',
        detail: 'Không có điểm chung nhưng $\\vec{\\alpha} \\subset \\vec{\\beta}$ ($r = p$), ta nói $\\alpha \\parallel \\beta$. Ví dụ hai đường thẳng song song có $\\dim(\\alpha + \\beta) = 1 + 1 - 1 + 1 = 2$.'
      },
      {
        badge: 'CHÉO NHAU · r < p',
        title: 'Có cộng $+1$ (bẫy thi!)',
        formula: '$\\dim(\\alpha + \\beta) = p + q - r + 1$',
        tone: 'rose',
        detail: 'Chéo hoàn toàn khi $r = 0$, chéo không hoàn toàn khi $0 < r < p$ (như hai $2$-phẳng trong $\\mathbf{A}^4$). Số $+1$ sinh ra bởi đúng chiều thêm của $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$!'
      }
    ]
  };

  D['1.3-u4'] = {
    kind: 'tree',
    title: 'Giao Siêu phẳng $\\mathbf{A}^{n-1}$ với $m$-phẳng $\\mathbf{A}^m$ ($m \\ge 1$)',
    branchLabels: [
      '$\\vec{\\alpha} \\subset \\vec{H},\\; A \\in H$',
      '$\\vec{\\alpha} \\subset \\vec{H},\\; A \\notin H$',
      '$\\vec{\\alpha} \\not\\subset \\vec{H}$'
    ],
    nodes: [
      {
        badge: 'GỐC · XÉT PHƯƠNG',
        title: 'Kiểm tra $\\vec{\\alpha} \\subset \\vec{H}$ ($\\dim\\vec{H} = n-1$)',
        formula: '$\\vec{H}: a_1v_1 + \\dots + a_nv_n = 0$',
        tone: 'gold',
        detail: 'Thay các VTCP của $\\alpha$ vào phần thuần nhất của phương trình siêu phẳng $H$. Nhờ $\\dim\\vec{H} = n - 1$ cực đại, siêu phẳng KHÔNG BAO GIỜ chéo nhau với bất kỳ $m$-phẳng nào!'
      },
      {
        badge: 'CÙNG PHƯƠNG · A ∈ H',
        title: 'Nằm trong siêu phẳng',
        formula: '$\\alpha \\subset H$',
        tone: 'emerald',
        detail: 'Mọi VTCP của $\\alpha$ đều thỏa phương $\\vec{H}$ và điểm neo $A \\in \\alpha$ nằm trên $H$, nên toàn bộ $m$-phẳng $\\alpha$ nằm gọn trong $H$.'
      },
      {
        badge: 'CÙNG PHƯƠNG · A ∉ H',
        title: 'Song song với siêu phẳng',
        formula: '$\\alpha \\parallel H,\\; \\alpha \\cap H = \\varnothing$',
        tone: 'cyan',
        detail: 'Mọi VTCP của $\\alpha$ đều thuộc $\\vec{H}$ nhưng điểm neo $A \\notin H$, suy ra $\\alpha$ và $H$ cùng phương mà không có điểm chung.'
      },
      {
        badge: 'KHÔNG CÙNG PHƯƠNG',
        title: 'Cắt theo $(m-1)$-phẳng',
        formula: '$\\dim(\\alpha \\cap H) = m - 1$',
        tone: 'violet',
        detail: 'Chỉ cần một VTCP $\\vec{u} \\notin \\vec{H}$ thì $\\vec{\\alpha} + \\vec{H} = \\mathbf{V}^n$, nên chắc chắn $\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{H}$ (bắt buộc cắt!) và $\\dim(\\vec{\\alpha} \\cap \\vec{H}) = m + (n-1) - n = m - 1$.'
      }
    ]
  };

  /* -------------------- §1.4 -------------------- */

  D['1.4-u1'] = {
    kind: 'tree',
    title: 'Điều kiện tồn tại Tâm tỉ cự theo tổng $\\Sigma = \\sum \\lambda_i$',
    branchLabels: [
      '$\\Sigma \\neq 0$ (tổng quát)',
      '$\\lambda_1 = \\dots = \\lambda_k \\neq 0$',
      '$\\Sigma = 0$'
    ],
    nodes: [
      {
        badge: 'BƯỚC 0 · BẮT BUỘC',
        title: 'Tính tổng trọng số $\\Sigma$',
        formula: '$\\Sigma = \\lambda_1 + \\lambda_2 + \\dots + \\lambda_k$',
        tone: 'gold',
        detail: 'Chèn gốc $O$ tùy ý vào $\\sum \\lambda_i\\overrightarrow{GP_i} = \\vec{0}$ thu được $\\Sigma\\,\\overrightarrow{OG} = \\sum \\lambda_i\\overrightarrow{OP_i}$. Dấu hiệu $\\Sigma \\neq 0$ quyết định có chia được để tìm $G$ hay không.'
      },
      {
        badge: 'DUY NHẤT G',
        title: 'Tâm tỉ cự duy nhất $G$',
        formula: '$X_j = \\frac{\\sum \\lambda_i x_j^{(i)}}{\\Sigma}$',
        tone: 'emerald',
        detail: 'Khi $\\Sigma \\neq 0$, tồn tại duy nhất $G$ (độc lập gốc $O$). Tính đồng nhất: nhân mọi $\\lambda_i$ với $c \\neq 0$ không đổi $G$, nên thường chuẩn hóa về $\\Sigma = 1$.'
      },
      {
        badge: 'ĐẶC BIỆT',
        title: 'Trọng tâm hệ $k$ điểm',
        formula: '$\\overrightarrow{OG} = \\frac{1}{k}\\sum_{i=1}^k \\overrightarrow{OP_i}$',
        tone: 'cyan',
        detail: 'Khi các trọng số bằng nhau (lấy tất cả $\\lambda_i = 1$), tâm tỉ cự trở thành trọng tâm: trung bình cộng tọa độ các đỉnh ($k=2$: trung điểm, $k=3$: trọng tâm tam giác).'
      },
      {
        badge: 'BẪY THI · VÔ NGHIỆM',
        title: 'Vectơ hằng, KHÔNG có tâm tỉ cự!',
        formula: '$\\sum \\lambda_i\\overrightarrow{MP_i} = \\vec{v}_{\\text{hằng}}$',
        tone: 'rose',
        detail: 'Khi $\\Sigma = 0$, hệ KHÔNG tồn tại tâm tỉ cự: biểu thức $\\sum \\lambda_i\\overrightarrow{MP_i}$ là vectơ không đổi độc lập với $M$ (luôn kiểm tra $\\Sigma \\neq 0$ đầu tiên!).'
      }
    ]
  };

  D['1.4-u2'] = {
    kind: 'flow',
    title: 'Quy tắc Kết hợp Tâm tỉ cự (Gom nhóm từng phần)',
    arrows: ['Chèn điểm $H$', 'Giữ nguyên $G$'],
    nodes: [
      {
        badge: 'BƯỚC 1 · NHÓM CON',
        title: 'Gom $(P_1, \\dots, P_k) \\to H$',
        formula: '$\\Lambda = \\sum_{j=1}^k \\lambda_j \\neq 0$',
        tone: 'gold',
        detail: 'Chọn tập con có tổng trọng số $\\Lambda \\neq 0$ và xác định tâm tỉ cự riêng $H$ của nó: $\\sum_{j=1}^k \\lambda_j\\overrightarrow{HP_j} = \\vec{0}$.'
      },
      {
        badge: 'BƯỚC 2 · THAY THẾ',
        title: 'Thay cả nhóm bằng $(H, \\Lambda)$',
        formula: '$\\sum_{j=1}^k \\lambda_j\\overrightarrow{GP_j} = \\Lambda\\overrightarrow{GH}$',
        tone: 'cyan',
        detail: 'Mấu chốt chứng minh: chèn $H$ vào tổng con làm phần đuôi triệt tiêu, nên cả $k$ điểm thu gọn thành đúng một điểm $H$ mang <em>tổng trọng số $\\Lambda$</em>.'
      },
      {
        badge: 'BƯỚC 3 · KẾT QUẢ',
        title: 'Hệ lớn cho cùng tâm $G$',
        formula: '$\\Lambda\\overrightarrow{GH} + \\sum_{i=k+1}^p \\lambda_i\\overrightarrow{GP_i} = \\vec{0}$',
        tone: 'emerald',
        detail: 'Tâm tỉ cự $G$ của hệ $(H, P_{k+1}, \\dots, P_p)$ trùng khít với $G$ ban đầu! Nhớ thêm: tập mọi tâm tỉ cự của $m+1$ điểm độc lập (không chặn dấu $\\lambda_i$) là cả $m$-phẳng.'
      }
    ]
  };

  D['1.4-u3'] = {
    kind: 'compare',
    title: '2 Cách gom nhóm đồng quy $7$ đường trong Tứ diện $ABCD$',
    bridge: 'Cùng tại $G$',
    nodes: [
      {
        badge: 'NHÓM 1 + 3',
        title: 'Đỉnh + Trọng tâm mặt đối',
        formula: '$G = \\text{TTC}\\{(A, 1),\\; (G_A, 3)\\}$',
        tone: 'cyan',
        detail: 'Gom $(B, C, D)$ hệ số $(1, 1, 1)$ thành trọng tâm mặt đối $G_A$ gắn tổng trọng số $3$. Suy ra $G \\in AG_A$ với $\\overrightarrow{GA} + 3\\overrightarrow{GG_A} = \\vec{0}$ (tỉ số $(GAG_A) = -3$), đúng cho cả $4$ đường!'
      },
      {
        badge: 'NHÓM 2 + 2',
        title: 'Hai trung điểm cạnh đối',
        formula: '$G = \\text{TTC}\\{(M_{AB}, 2),\\; (M_{CD}, 2)\\}$',
        tone: 'emerald',
        detail: 'Gom $(A, B)$ thành trung điểm $M_{AB}$ (hệ số $2$) và $(C, D)$ thành trung điểm $M_{CD}$ (hệ số $2$). Suy ra $G$ là trung điểm chung của cả $3$ đoạn nối trung điểm cặp cạnh đối!'
      }
    ]
  };

  /* -------------------- §1.5 -------------------- */

  D['1.5-u1'] = {
    kind: 'compare',
    title: 'Đoạn thẳng $PQ$ vs Đường thẳng $PQ$ & Định nghĩa Tập lồi',
    bridge: 'VS',
    nodes: [
      {
        badge: 'ĐOẠN THẲNG & TẬP LỒI',
        title: 'Đoạn thẳng $PQ$ ($0 \\le \\lambda \\le 1$)',
        formula: '$\\overrightarrow{OM} = \\lambda\\overrightarrow{OP} + (1-\\lambda)\\overrightarrow{OQ},\\; \\lambda \\in [0, 1]$',
        tone: 'emerald',
        detail: 'Tập $X$ lồi khi với mọi $P, Q \\in X$ thì cả đoạn $PQ \\subset X$. Bẫy thi: <em>giao</em> của họ bất kỳ tập lồi luôn lồi, còn <em>hợp</em> hai tập lồi nói chung KHÔNG lồi (ví dụ $\\{P\\} \\cup \\{Q\\}$).'
      },
      {
        badge: 'ĐƯỜNG THẲNG AFIN',
        title: 'Đường thẳng $PQ$ ($\\lambda \\in \\mathbb{R}$)',
        formula: '$\\overrightarrow{OM} = \\lambda\\overrightarrow{OP} + (1-\\lambda)\\overrightarrow{OQ},\\; \\lambda \\in \\mathbb{R}$',
        tone: 'cyan',
        detail: 'Bỏ chặn $0 \\le \\lambda \\le 1$ thì $M$ quét toàn bộ đường thẳng $PQ$: khi $\\lambda < 0$ hoặc $\\lambda > 1$, điểm $M$ nằm ngoài đoạn $PQ$. Mọi $m$-phẳng đều là tập lồi.'
      }
    ]
  };

  D['1.5-u2'] = {
    kind: 'tree',
    title: 'Đọc dấu & Đổi thứ tự Tỉ số đơn $(MPQ)$',
    branchLabels: [
      '$M$ trong đoạn $PQ$',
      '$M$ ngoài đoạn $PQ$',
      'Đổi thứ tự $M, P, Q$'
    ],
    nodes: [
      {
        badge: 'QUY ƯỚC SGK',
        title: 'Điểm đầu $M$ làm gốc hai vectơ',
        formula: '$(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$',
        tone: 'gold',
        detail: 'Quy ước bắt buộc của giáo trình Nguyễn Mộng Hy ($P \\neq Q, M \\neq Q$): chữ cái đứng ĐẦU TIÊN $M$ luôn là điểm gốc chung của cả $\\overrightarrow{MP}$ và $\\overrightarrow{MQ}$.'
      },
      {
        badge: 'TRONG ĐOẠN PQ',
        title: 'Tỉ số âm; Trung điểm $k = -1$',
        formula: '$k < 0 \\; (M \\text{ trung điểm} \\iff k = -1)$',
        tone: 'emerald',
        detail: 'Khi $M$ nằm giữa $P$ và $Q$, hai vectơ $\\overrightarrow{MP}, \\overrightarrow{MQ}$ ngược hướng nên $k < 0$; đặc biệt $M$ là trung điểm $PQ$ khi và chỉ khi $(MPQ) = -1$.'
      },
      {
        badge: 'NGOÀI ĐOẠN PQ',
        title: 'Tỉ số dương ($k \\neq 1$)',
        formula: '$k > 0,\\; k \\neq 1 \\; (M \\equiv P \\iff k = 0)$',
        tone: 'cyan',
        detail: 'Khi $M$ nằm trên phần kéo dài ngoài đoạn $PQ$, hai vectơ cùng hướng nên $k > 0$; không bao giờ đạt $k = 1$ vì $P \\neq Q$.'
      },
      {
        badge: 'HOÁN VỊ NHANH',
        title: '3 Công thức đổi thứ tự',
        formula: '$(MQP)=\\frac{1}{k},\\;(PMQ)=\\frac{k}{k-1},\\;(QPM)=1-k$',
        tone: 'violet',
        detail: 'Mẹo nhớ không nhầm bẫy: đổi hai chữ sau thì nghịch đảo $1/k$; đổi hai chữ đầu thì lấy $k/(k-1)$; đảo ngược cả ba chữ $(QPM)$ thì lấy $1 - k$!'
      }
    ]
  };

  D['1.5-u3'] = {
    kind: 'hierarchy',
    title: 'Phổ hình học Đơn hình $m$-chiều $S(P_0, \\dots, P_m)$',
    relations: ['⊂', '⊂', '⊂'],
    dualCaption: 'Cùng một điều kiện lồi ở mọi cấp $m$: $\\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i\\overrightarrow{OP_i}$ với $\\lambda_i \\ge 0$ và $\\sum_{i=0}^m \\lambda_i = 1$ (bỏ $\\lambda_i \\ge 0 \\Rightarrow$ cả $m$-phẳng!)',
    nodes: [
      {
        badge: '0-ĐƠN HÌNH',
        title: 'Điểm ($1$ đỉnh)',
        formula: '$S(P_0) = \\{P_0\\}$',
        tone: 'gold',
        detail: 'Trường hợp $m = 0$: chỉ gồm một điểm duy nhất ứng với $\\lambda_0 = 1$. Mỗi đỉnh của $m$-đơn hình chính là một $0$-đơn hình (mặt $0$-chiều).'
      },
      {
        badge: '1-ĐƠN HÌNH',
        title: 'Đoạn thẳng ($2$ đỉnh)',
        formula: '$S(P_0, P_1)$',
        tone: 'cyan',
        detail: 'Trường hợp $m = 1$: tập tổ hợp lồi $\\lambda_0\\overrightarrow{OP_0} + \\lambda_1\\overrightarrow{OP_1}$ ($\\lambda_0 + \\lambda_1 = 1, \\lambda_i \\ge 0$), khớp hoàn toàn định nghĩa đoạn thẳng $P_0P_1$.'
      },
      {
        badge: '2-ĐƠN HÌNH',
        title: 'Tam giác ($3$ đỉnh)',
        formula: '$S(P_0, P_1, P_2)$',
        tone: 'emerald',
        detail: 'Trường hợp $m = 2$: gồm cả miền trong và biên tam giác. Bẫy thi: dù $\\lambda_1, \\lambda_2 \\in [0, 1]$, hễ $\\lambda_1 + \\lambda_2 > 1$ thì $\\lambda_0 < 0$ nên điểm đã vượt ra ngoài tam giác!'
      },
      {
        badge: '3-ĐƠN HÌNH',
        title: 'Tứ diện ($4$ đỉnh)',
        formula: '$S(P_0, P_1, P_2, P_3)$',
        tone: 'violet',
        detail: 'Trường hợp $m = 3$: tổng quát lên $m$-đơn hình có $m + 1$ đỉnh độc lập và luôn là tập lồi vì tổ hợp lồi của hai điểm trong đơn hình vẫn giữ $\\sum \\mu_i = 1, \\mu_i \\ge 0$.'
      }
    ]
  };

  D['1.5-u4'] = {
    kind: 'compare',
    title: 'Đơn hình $m$-chiều ($m+1$ đỉnh) vs Hình hộp $m$-chiều ($2^m$ đỉnh)',
    bridge: '$S \\subset H$',
    nodes: [
      {
        badge: 'ĐƠN HÌNH m-CHIỀU',
        title: '$m+1$ đỉnh · Chặn tổng $\\le 1$',
        formula: '$\\sum_{i=0}^m \\lambda_i = 1,\\; \\lambda_i \\ge 0$',
        tone: 'emerald',
        detail: 'Viết theo đỉnh gốc $P_0$: $\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i\\overrightarrow{P_0P_i}$ với $\\lambda_i \\ge 0$ và bị chặn tổng $\\sum_{i=1}^m \\lambda_i \\le 1$. Với $m = 4$ chỉ có $5$ đỉnh.'
      },
      {
        badge: 'HÌNH HỘP m-CHIỀU',
        title: '$2^m$ đỉnh · Tham số độc lập $[0, 1]$',
        formula: '$\\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i\\overrightarrow{P_0P_i},\\; 0 \\le \\lambda_i \\le 1$',
        tone: 'violet',
        detail: 'Từng $\\lambda_i$ chạy độc lập trên $[0, 1]$ (không cần $\\sum \\lambda_i \\le 1$) nên hình hộp lớn hơn đơn hình và có $2^m$ đỉnh ($m=4 \\Rightarrow 16$ đỉnh; cố định $p$ tham số bằng $0$ hoặc $1$ ra mặt bên $(m-p)$-chiều).'
      }
    ]
  };

  /* -------------------- §1.6 -------------------- */

  D['1.6-u1'] = {
    kind: 'commute',
    title: 'Sơ đồ giao hoán Ánh xạ afin $f$ & Ánh xạ tuyến tính liên kết $\\varphi$',
    centerLabel: 'Giao hoán',
    arrows: {
      top: '$f$',
      topDir: '→',
      bottom: '$\\varphi = \\bar{f}$',
      bottomDir: '→',
      left: 'Lấy vectơ',
      leftDir: '↓',
      right: 'Lấy vectơ',
      rightDir: '↓'
    },
    nodes: [
      {
        badge: 'MIỀN ĐIỂM',
        title: 'Cặp điểm $(M, N) \\in \\mathbf{A}$',
        formula: '$M, N \\in \\mathbf{A}$',
        tone: 'gold',
        detail: 'Một phép biến đổi afin trên $\\mathbf{A}^n$ được xác định duy nhất khi biết ảnh của đúng $n + 1$ điểm độc lập (một mục tiêu afin).'
      },
      {
        badge: 'ẢNH ĐIỂM',
        title: 'Cặp ảnh $(M\', N\') \\in \\mathbf{A}\'$',
        formula: '$M\' = f(M),\\; N\' = f(N)$',
        tone: 'emerald',
        detail: 'Khi $f: \\mathbf{A}^n \\to \\mathbf{A}^n$ là song ánh, $f$ trở thành phép biến đổi afin và bảo toàn $m$-phẳng, song song, tỉ số đơn, tâm tỉ cự, đơn hình và hình hộp.'
      },
      {
        badge: 'VECTƠ NỀN',
        title: 'Vectơ $\\overrightarrow{MN} \\in \\mathbf{V}$',
        formula: '$\\overrightarrow{MN} \\in \\mathbf{V} = \\overline{\\mathbf{A}}$',
        tone: 'cyan',
        detail: 'Chuyển cặp điểm về vectơ trong nền $\\mathbf{V}$; phần tịnh tiến hằng số của $f$ tự động triệt tiêu khi lấy hiệu $f(N) - f(M)$.'
      },
      {
        badge: 'LIÊN KẾT TUYẾN TÍNH',
        title: 'Ảnh vectơ qua $\\varphi$',
        formula: '$\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$',
        tone: 'violet',
        detail: 'Ánh xạ tuyến tính liên kết $\\varphi: \\mathbf{V} \\to \\mathbf{V}\'$ là duy nhất; $f$ là phép biến đổi afin khi và chỉ khi $\\varphi$ là song ánh tuyến tính ($\\det B \\neq 0$).'
      }
    ]
  };

  D['1.6-u2'] = {
    kind: 'flow',
    title: 'Từ $\\varphi$ đến Phương trình $[x\'] = B[x] + [b]$ & Đổi mục tiêu',
    arrows: ['Viết cột', 'Đổi mục tiêu', 'Nhân $(C^*)^{-1}$'],
    nodes: [
      {
        badge: 'BƯỚC 1 · ẢNH CƠ SỞ',
        title: 'Đọc $f(E_0)$ và $\\varphi(\\vec{e}_i)$',
        formula: '$f(E_0) \\to [b],\\; \\varphi(\\vec{e}_i) \\to \\text{cột } i \\text{ của } B$',
        tone: 'gold',
        detail: 'Trong mục tiêu $\\{E_0; \\vec{e}_i\\}$, cột $[b]$ là tọa độ ảnh $f(E_0)$, còn cột thứ $i$ của ma trận $B$ là tọa độ vectơ ảnh $\\varphi(\\vec{e}_i)$.'
      },
      {
        badge: 'BƯỚC 2 · PHƯƠNG TRÌNH',
        title: 'Công thức tọa độ afin',
        formula: '$[x\'] = B[x] + [b]$',
        tone: 'cyan',
        detail: 'Tìm ảnh điểm: thay thẳng $[x]$ vào vế phải. Tìm phương trình ảnh của phẳng: luôn rút ngược $[x] = B^{-1}([x\'] - [b])$ rồi thế vào phương trình phẳng cũ!'
      },
      {
        badge: 'BƯỚC 3 · ĐỔI MỤC TIÊU',
        title: 'Thế $[x] = C^*[\\tilde{x}] + [a_0]$',
        formula: '$C^*[\\tilde{x}\'] + [a_0] = B(C^*[\\tilde{x}] + [a_0]) + [b]$',
        tone: 'violet',
        detail: 'Thay công thức đổi mục tiêu của Nguyễn Mộng Hy cho cả $[x]$ và $[x\']$, rồi nhân bên trái hai vế với $(C^*)^{-1}$ để tách hệ số đứng trước $[\\tilde{x}]$.'
      },
      {
        badge: 'BƯỚC 4 · ĐỒNG DẠNG',
        title: 'Ma trận mới $B\'$ đồng dạng $B$',
        formula: '$B\' = (C^*)^{-1} B C^*$',
        tone: 'emerald',
        detail: 'Bẫy thi hay đảo thứ tự: bên trái là $(C^*)^{-1}$, bên phải là $C^*$! Nhờ tính đồng dạng, $\\det B$ và vết $\\operatorname{tr} B$ bất biến khi đổi mục tiêu.'
      }
    ]
  };

  D['1.6-u3'] = {
    kind: 'compare',
    title: 'Phá bẫy: Ánh xạ afin tổng quát vs Phép biến đổi afin',
    bridge: 'VS',
    nodes: [
      {
        badge: 'ÁNH XẠ AFIN · BẪY THI',
        title: 'Ánh xạ afin ($\\det B$ tùy ý)',
        formula: '$[x\'] = B[x] + [b],\\; \\det B \\text{ có thể } = 0$',
        tone: 'rose',
        detail: 'Bao gồm cả các ánh xạ suy biến như <em>phép chiếu song song</em> ($\\det B = 0$, làm bẹp tam giác thành đoạn thẳng) hay ánh xạ hằng — chúng KHÔNG song ánh!'
      },
      {
        badge: 'PHÉP BIẾN ĐỔI AFIN',
        title: 'Phép biến đổi afin (Song ánh)',
        formula: '$[x\'] = B[x] + [b],\\; \\det B \\neq 0$',
        tone: 'emerald',
        detail: 'Bắt buộc là song ánh ($\\det B \\neq 0$, biến $n+1$ điểm độc lập thành $n+1$ điểm độc lập). Kết luận sống còn: phép chiếu song song là ánh xạ afin nhưng KHÔNG phải phép biến đổi afin!'
      }
    ]
  };

  /* -------------------- §1.7 -------------------- */

  D['1.7-u1'] = {
    kind: 'hierarchy',
    title: 'Chương trình Erlangen & Quan hệ Nhóm con $F\' \\subset F$',
    relations: ['⊂', '⊂'],
    dualCaption: 'Chiều NGƯỢC của Hình học: $F\' \\subset F \\implies \\text{HH}(F) \\subset \\text{HH}(F\')$ — Nhóm càng TO thì càng ÍT bất biến! (Mọi tính chất afin đều là tính chất Euclid, chiều ngược lại SAI.)',
    nodes: [
      {
        badge: 'NHÓM NHỎ · F\'',
        title: 'Nhóm Đẳng cự (Euclid)',
        formula: '$\\mathscr{D}^n$ (giữ độ dài, góc)',
        tone: 'emerald',
        detail: 'Nhóm hẹp nhất nên giữ lại <em>nhiều</em> bất biến nhất: độ dài, khoảng cách, góc vuông, đường tròn, tam giác đều, đường cao và trực tâm đều thuộc Hình học Euclid.'
      },
      {
        badge: 'NHÓM TRUNG GIAN',
        title: 'Nhóm Đồng dạng',
        formula: '$\\mathscr{S}^n$ (giữ góc, tỉ lệ)',
        tone: 'cyan',
        detail: 'Thêm phép vị tự làm mất bất biến độ dài, diện tích nhưng vẫn giữ số đo góc, tính vuông góc và khái niệm đường tròn — bớt bất biến hơn nhóm đẳng cự.'
      },
      {
        badge: 'NHÓM LỚN · F',
        title: 'Nhóm Afin $\\mathscr{A}^n$',
        formula: '$\\mathscr{A}^n$ ($\\det B \\neq 0$)',
        tone: 'gold',
        detail: 'Phép trượt và co giãn afin phá vỡ góc vuông lẫn đường tròn (mọi elip đều tương đương afin với đường tròn), chỉ giữ song song, trung điểm, trung tuyến, tỉ số đơn và tâm tỉ cự.'
      }
    ]
  };

  D['1.7-u2'] = {
    kind: 'compare',
    title: 'Đối chiếu Ménélaus (Thẳng hàng) vs Céva (Đồng quy / Song song)',
    bridge: '$+1 \\neq -1$',
    nodes: [
      {
        badge: 'ĐỊNH LÍ MÉNÉLAUS',
        title: 'Ba điểm $P, Q, R$ thẳng hàng',
        formula: '$(PBC)\\cdot(QCA)\\cdot(RAB) = +1$',
        tone: 'gold',
        detail: 'Với $P \\in BC, Q \\in CA, R \\in AB$ (khác đỉnh): tích ba tỉ số đơn vòng quanh tam giác bằng $+1$. Để tích dương, phải có ít nhất $1$ điểm nằm ngoài cạnh (phần kéo dài)!'
      },
      {
        badge: 'ĐỊNH LÍ CÉVA',
        title: '$AA\', BB\', CC\'$ đồng quy / song song',
        formula: '$(A\'BC)\\cdot(B\'CA)\\cdot(C\'AB) = -1$',
        tone: 'cyan',
        detail: 'Vế phải bằng $-1$ và nhớ đủ cả hai trường hợp: đồng quy HOẶC đôi một song song! Mẹo nhớ dấu: $3$ trung điểm đều có tỉ số $-1 \\Rightarrow (-1)^3 = -1$, đúng là $3$ trung tuyến đồng quy (Céva)!'
      }
    ]
  };

  D['1.7-u3'] = {
    kind: 'tree',
    title: 'Phá bẫy Cấu trúc Nhóm các phép biến đổi trong $\\mathbf{A}^n$',
    branchLabels: [
      'Mọi phép afin',
      'Phép tịnh tiến',
      'Chỉ phép vị tự'
    ],
    nodes: [
      {
        badge: 'TIÊN ĐỀ NHÓM',
        title: 'Kiểm tra đóng kín & nghịch đảo',
        formula: '$f, g \\in F \\Rightarrow g \\circ f \\in F,\\; f^{-1} \\in F$',
        tone: 'gold',
        detail: 'Một tập $F \\neq \\varnothing$ các song ánh là nhóm phép biến đổi khi và chỉ khi đóng kín với phép hợp thành và phép lấy nghịch đảo (khi đó tự động chứa phép đồng nhất $\\mathrm{Id}$).'
      },
      {
        badge: 'LẬP THÀNH NHÓM',
        title: 'Nhóm Afin $\\mathscr{A}^n$',
        formula: '$\\det(B_2B_1) = \\det B_2 \\det B_1 \\neq 0$',
        tone: 'emerald',
        detail: 'Hợp thành và nghịch đảo của phép biến đổi afin luôn có định thức khác $0$, nên $\\mathscr{A}^n$ lập thành nhóm mẹ của Hình học afin.'
      },
      {
        badge: 'LẬP THÀNH NHÓM CON',
        title: 'Nhóm Phép tịnh tiến',
        formula: '$T_{\\vec{v}} \\circ T_{\\vec{u}} = T_{\\vec{u}+\\vec{v}},\\; T_{\\vec{u}}^{-1} = T_{-\\vec{u}}$',
        tone: 'cyan',
        detail: 'Tập mọi phép tịnh tiến (gồm cả đồng nhất $T_{\\vec{0}}$) đóng kín hoàn hảo với hợp thành và nghịch đảo, lập thành một nhóm con giao hoán của $\\mathscr{A}^n$.'
      },
      {
        badge: 'BẪY THI · KHÔNG LÀ NHÓM',
        title: 'Tập Phép vị tự KHÔNG lập nhóm!',
        formula: '$k_1 k_2 = 1 \\implies h_2 \\circ h_1 = T_{\\vec{v} \\neq \\vec{0}}$',
        tone: 'rose',
        detail: 'Tích hai phép vị tự khác tâm có $k_1 k_2 = 1$ ra phép tịnh tiến khác đồng nhất (vô tâm nên không phải phép vị tự!). Phải gộp chung cả vị tự lẫn tịnh tiến mới lập thành nhóm.'
      }
    ]
  };

  /* -------------------- §1.8 -------------------- */

  D['1.8-u1'] = {
    kind: 'flow',
    title: 'Đọc nhanh Ma trận siêu mặt bậc hai $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$',
    arrows: ['Chia đôi $x_ix_j$', 'Chia đôi $x_i$', 'Qua phép afin'],
    nodes: [
      {
        badge: 'BƯỚC 1 · DẠNG CHUẨN',
        title: 'Viết dạng ma trận đối xứng',
        formula: '$[x]^* A [x] + 2[a]^*[x] + a_0 = 0$',
        tone: 'gold',
        detail: 'Ma trận $A = [a_{ij}]$ luôn đối xứng ($A^* = A$) với $\\operatorname{rank} A \\ge 1$; mọi tính toán về tâm, điểm kì dị và siêu phẳng kính đều bắt đầu từ cặp $(A, [a])$.'
      },
      {
        badge: 'BƯỚC 2 · LẬP A (BẪY!)',
        title: 'Giữ $a_{ii}$, chia đôi hệ số $x_ix_j$',
        formula: '$a_{ij} = a_{ji} = \\frac{1}{2}\\text{hệ số }(x_ix_j)\\; (i \\neq j)$',
        tone: 'rose',
        detail: 'Bẫy mất điểm số $1$: $[x]^*A[x]$ chứa cả $a_{ij}x_ix_j$ lẫn $a_{ji}x_jx_i = 2a_{ij}x_ix_j$, nên phần tử ngoài đường chéo luôn bằng MỘT NỬA hệ số tích chéo!'
      },
      {
        badge: 'BƯỚC 3 · LẬP [a]',
        title: 'Chia đôi hệ số bậc nhất $x_i$',
        formula: '$a_i = \\frac{1}{2}\\text{hệ số }(x_i),\\; a_0 \\text{ giữ nguyên}$',
        tone: 'cyan',
        detail: 'Vì dạng ma trận đã đặt sẵn thừa số $2$ trước $[a]^*[x]$, mọi thành phần của cột $[a]$ đều phải chia đôi; riêng hệ số tự do $a_0$ giữ nguyên.'
      },
      {
        badge: 'BƯỚC 4 · BIẾN ĐỔI AFIN',
        title: 'Luật tương đẳng qua phép afin',
        formula: '$A\' = B^* A B,\\; \\operatorname{rank} A\' = \\operatorname{rank} A$',
        tone: 'violet',
        detail: 'Qua phép afin $[x] = B[x\'] + [b]$ ($\\det B \\neq 0$), ma trận mới $A\' = B^*AB$ tương đẳng với $A$, bảo toàn hạng $r$ và chỉ số quán tính để phân loại siêu mặt.'
      }
    ]
  };

  D['1.8-u2'] = {
    kind: 'tree',
    title: '4 Khái niệm hình học của Siêu mặt bậc hai từ $A$ và $[a]$',
    branchLabels: [
      'Tâm',
      'Điểm kì dị',
      'Tiệm cận',
      'Siêu phẳng kính'
    ],
    nodes: [
      {
        badge: 'GỐC · SIÊU MẶT (S)',
        title: 'Hai khối $A[x]+[a]$ và $[c]^*A[c]$',
        formula: '$([c]^*A[c])t^2 + 2[c]^*(A[b]+[a])t + f(B) = 0$',
        tone: 'gold',
        detail: 'Toàn bộ 4 khái niệm trụ cột của §8 đều bật ra từ phương trình giao giữa $(S)$ với đường thẳng $[x] = [b] + [c]t$!'
      },
      {
        badge: '1. TÂM',
        title: 'Tâm đối xứng của $(S)$',
        formula: '$A[x] + [a] = 0$',
        tone: 'emerald',
        detail: 'Dời gốc về tâm làm triệt tiêu phần bậc nhất. Nếu $\\det A \\neq 0$, $(S)$ có tâm duy nhất; nếu $\\det A = 0$, hệ vô nghiệm (vô tâm) hoặc ra $(n-r)$-phẳng tâm.'
      },
      {
        badge: '2. KÌ DỊ',
        title: 'Điểm kì dị $\\in (S)$',
        formula: '$A[x] + [a] = 0 \\text{ và } f(x) = 0$',
        tone: 'rose',
        detail: 'Điểm kì dị là tâm nằm ngay trên $(S)$ — dấu hiệu chắc chắn siêu mặt suy biến (như đỉnh mặt nón, giao tuyến của cặp mặt phẳng cắt nhau).'
      },
      {
        badge: '3. TIỆM CẬN',
        title: 'Phương tiệm cận $\\vec{c} \\neq \\vec{0}$',
        formula: '$[c]^* A [c] = 0$',
        tone: 'cyan',
        detail: 'Triệt tiêu hệ số bậc hai của $t$: đường thẳng phương $\\vec{c}$ cắt $(S)$ tối đa $1$ điểm hoặc nằm trọn trên $(S)$. Lưu ý: chỉ phụ thuộc $A$, KHÔNG phụ thuộc $[a]$ hay $a_0$!'
      },
      {
        badge: '4. PHẲNG KÍNH',
        title: 'Siêu phẳng kính liên hợp $\\vec{c}$',
        formula: '$[c]^*(A[x] + [a]) = 0$',
        tone: 'violet',
        detail: 'Khi $[c]^*A[c] \\neq 0$, đây là quỹ tích trung điểm mọi dây cung phương $\\vec{c}$ ($t_1 + t_2 = 0$). Mẹo nhớ: nhân $[c]^*$ vào vế trái hệ tìm tâm — nên luôn đi qua tâm!'
      }
    ]
  };

  D['1.8-u3'] = {
    kind: 'tree',
    title: 'Cây phân loại 3 Dạng chuẩn tắc Afin ($9$ đường $\\mathbf{A}^2$, $17$ mặt $\\mathbf{A}^3$)',
    branchLabels: [
      'Có tâm $\\notin (S)$ · $0 \\le k \\le r$',
      'Có tâm $\\in (S)$ · $0 \\le k \\le r/2$',
      'Vô tâm · $0 \\le k \\le r/2$'
    ],
    nodes: [
      {
        badge: 'GỐC · GIẢI TÌM TÂM',
        title: 'Giải $A[x] + [a] = 0$ & chéo hóa',
        formula: '$r = \\operatorname{rank} A\\; (1 \\le r \\le n)$',
        tone: 'gold',
        detail: 'Hai siêu mặt bậc hai tương đương afin khi và chỉ khi cùng Dạng (I/II/III) và cùng cặp $(r, k)$. Từ 3 khuôn này sinh đúng $9$ đường trong $\\mathbf{A}^2$ và $17$ mặt trong $\\mathbf{A}^3$.'
      },
      {
        badge: 'DẠNG (I) · BẪY k',
        title: 'Vế phải $= 1$ ($0 \\le k \\le r$)',
        formula: '$-\\sum_{i=1}^k x_i^2 + \\sum_{i=k+1}^r x_i^2 = 1$',
        tone: 'rose',
        detail: 'Bẫy thi: $k$ chạy đến $r$ (KHÔNG rút về $r/2$) vì nhân $-1$ đổi vế phải thành $-1$! Nhờ đó tách biệt mặt thực (elip, hypebol, elipxoit, hypeboloit) với mặt ảo ($k = r$).'
      },
      {
        badge: 'DẠNG (II) · SUY BIẾN',
        title: 'Vế phải $= 0$ ($0 \\le k \\le r/2$)',
        formula: '$-\\sum_{i=1}^k x_i^2 + \\sum_{i=k+1}^r x_i^2 = 0$',
        tone: 'violet',
        detail: 'Nhân $-1$ không đổi vế phải $= 0$ nên rút gọn $0 \\le k \\le r/2$. Gồm các siêu mặt suy biến có điểm kì dị: mặt nón, mặt nón ảo, cặp đường/mặt phẳng cắt hoặc trùng nhau.'
      },
      {
        badge: 'DẠNG (III) · VÔ TÂM',
        title: 'Vế phải $= 2x_{r+1}$ ($0 \\le k \\le r/2$)',
        formula: '$-\\sum_{i=1}^k x_i^2 + \\sum_{i=k+1}^r x_i^2 = 2x_{r+1}$',
        tone: 'cyan',
        detail: 'Điều kiện $1 \\le r \\le n-1$; nhân $-1$ chỉ cần đảo hướng $x_{r+1} \\mapsto -x_{r+1}$ nên $0 \\le k \\le r/2$. Gồm parabol ($\\mathbf{A}^2$), paraboloit eliptic/hypebolic và trụ parabolic ($\\mathbf{A}^3$).'
      }
    ]
  };

  D['1.8-u4'] = {
    kind: 'compare',
    title: 'Hai Mặt kẻ bậc hai không suy biến trong $\\mathbf{A}^3$',
    bridge: '2 họ đường sinh',
    nodes: [
      {
        badge: 'DẠNG (I) · CÓ TÂM',
        title: 'Mặt Hypeboloit một tầng',
        formula: '$-x_1^2 + x_2^2 + x_3^2 = 1$',
        tone: 'cyan',
        detail: 'Phân tích $(x_2+x_1)(x_2-x_1) = (1+x_3)(1-x_3)$ cho đúng $2$ họ đường sinh thẳng $(d), (d\')$ cắt nhau tại mỗi điểm trên mặt. Bẫy thi: hypeboloit <em>hai tầng</em> ($-x_1^2-x_2^2+x_3^2=1$) KHÔNG phải mặt kẻ!'
      },
      {
        badge: 'DẠNG (III) · VÔ TÂM',
        title: 'Mặt Paraboloit Hypebolic (Yên ngựa)',
        formula: '$-x_1^2 + x_2^2 = 2x_3$',
        tone: 'violet',
        detail: 'Phân tích $(x_2+x_1)(x_2-x_1) = 2x_3$ sinh $2$ họ đường sinh thẳng $(d): p(x_2+x_1)=qx_3,\\; q(x_2-x_1)=2p$ và $(d\')$. Qua mọi điểm trên cả hai mặt kẻ đều có $2$ đường thẳng nằm trọn trên mặt!'
      }
    ]
  };
})();
