window.AfinApp = window.AfinApp || {};
window.AfinApp.SELF_STUDY_PROOFS = window.AfinApp.SELF_STUDY_PROOFS || {};

/* =========================================================
   CHƯƠNG I: KHÔNG GIAN AFIN VÀ HÌNH HỌC AFIN (§1.1 – §1.8)
   Chứng minh & Cách chứng minh chuẩn mực (27 chặng vi mô)
   ========================================================= */

(function () {
  var p = {
    /* -------------------- §1.1 -------------------- */
    '1.1-u1': {
      title: 'Chứng minh các hệ quả cơ bản từ 2 tiên đề không gian afin',
      theorem: 'Từ hai tiên đề (i) với mọi $A \\in \\mathbf{A}, \\vec{v} \\in \\mathbf{V}$ tồn tại duy nhất $B \\in \\mathbf{A}$ sao cho $\\overrightarrow{AB} = \\vec{v}$, và (ii) hệ thức Chasles $\\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{AC}$, chứng minh: $\\overrightarrow{AA} = \\vec{0}$, $\\overrightarrow{BA} = -\\overrightarrow{AB}$, công thức chèn điểm $\\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM}$ và quy tắc hình bình hành $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff \\overrightarrow{AD} = \\overrightarrow{BC}$.',
      method: '<strong>Kỹ thuật tiên đề hóa dây chuyền:</strong> Tuyệt đối không dùng tọa độ hay trực giác hình học phẳng. Mọi biến đổi phải thực hiện trong không gian vectơ nền $\\mathbf{V}$, dùng kết quả vừa chứng minh làm bàn đạp cho mệnh đề tiếp theo.',
      steps: [
        {
          math: 'Áp dụng tiên đề (ii) cho bộ ba $(A, A, A)$: $\\overrightarrow{AA} + \\overrightarrow{AA} = \\overrightarrow{AA}$.',
          why: 'Cộng vectơ đối $-\\overrightarrow{AA}$ vào hai vế trong không gian vectơ $\\mathbf{V}$ ta rút gọn được $\\overrightarrow{AA} = \\vec{0}$.'
        },
        {
          math: 'Áp dụng tiên đề (ii) cho $(A, B, A)$: $\\overrightarrow{AB} + \\overrightarrow{BA} = \\overrightarrow{AA} = \\vec{0}$.',
          why: 'Dùng kết quả bước 1 và tính duy nhất của vectơ đối trong $\\mathbf{V}$ suy ra $\\overrightarrow{BA} = -\\overrightarrow{AB}$.'
        },
        {
          math: 'Với điểm $O \\in \\mathbf{A}$ bất kỳ, Chasles cho $(O, M, N)$: $\\overrightarrow{OM} + \\overrightarrow{MN} = \\overrightarrow{ON} \\implies \\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM}$.',
          why: 'Chuyển $\\overrightarrow{OM}$ sang vế phải trong $\\mathbf{V}$; đây là công cụ mạnh nhất để đưa mọi điểm về chung một gốc $O$.'
        },
        {
          math: '$\\overrightarrow{AB} = \\overrightarrow{DC} \\iff \\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{OC} - \\overrightarrow{OD} \\iff \\overrightarrow{OD} - \\overrightarrow{OA} = \\overrightarrow{OC} - \\overrightarrow{OB} \\iff \\overrightarrow{AD} = \\overrightarrow{BC}$.',
          why: 'Áp dụng công thức chèn điểm (bước 3) với cùng gốc $O$ ở cả hai vế rồi chuyển vế trong nhóm cộng $\\mathbf{V}$.'
        }
      ],
      examNote: 'Không được viết "cộng hai điểm $A + B$"; mọi phép cộng/trừ bắt buộc đi qua vectơ trong $\\mathbf{V}$. Ngoài ra, từ $\\overrightarrow{AB} = \\vec{0} = \\overrightarrow{AA}$ và tính duy nhất ở tiên đề (i) ta mới suy ra được $B = A$.'
    },

    '1.1-u2': {
      title: 'Chứng minh tiêu chuẩn tâm tỉ cự cho hệ điểm độc lập',
      theorem: 'Hệ $m+1$ điểm $\\{A_0, A_1, \\dots, A_m\\}$ trong $\\mathbf{A}$ là độc lập khi và chỉ khi với một điểm gốc $O \\in \\mathbf{A}$ tùy ý, từ $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ và $\\sum_{i=0}^m \\lambda_i = 0$ suy ra $\\lambda_0 = \\lambda_1 = \\dots = \\lambda_m = 0$.',
      method: '<strong>Kỹ thuật đổi gốc về $A_0$:</strong> Chèn điểm $A_0$ vào từng $\\overrightarrow{OA_i}$ để tách riêng hệ số $\\sum_{i=0}^m \\lambda_i$ đi kèm $\\overrightarrow{OA_0}$. Khi tổng hệ số bằng $0$, gốc $O$ tự động biến mất!',
      steps: [
        {
          math: 'Khai triển $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\sum_{i=0}^m \\lambda_i(\\overrightarrow{OA_0} + \\overrightarrow{A_0A_i}) = \\left(\\sum_{i=0}^m \\lambda_i\\right)\\overrightarrow{OA_0} + \\sum_{i=1}^m \\lambda_i \\overrightarrow{A_0A_i}$.',
          why: 'Sử dụng $\\overrightarrow{A_0A_0} = \\vec{0}$ nên tổng thứ hai chỉ còn chạy từ $i = 1$ đến $m$.'
        },
        {
          math: 'Dưới điều kiện $\\sum_{i=0}^m \\lambda_i = 0$, ta có tương đương: $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\vec{0} \\iff \\sum_{i=1}^m \\lambda_i \\overrightarrow{A_0A_i} = \\vec{0}$.',
          why: 'Vế phải hoàn toàn không chứa $O$, chứng tỏ tiêu chuẩn độc lập với cách chọn điểm gốc $O$.'
        },
        {
          math: '$(\\Rightarrow)$ Nếu $\\{A_0, \\dots, A_m\\}$ độc lập thì $\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$ độc lập tuyến tính. Từ bước 2 suy ra $\\lambda_1 = \\dots = \\lambda_m = 0$.',
          why: 'Cuối cùng thay vào $\\sum_{i=0}^m \\lambda_i = 0$ ta thu được $\\lambda_0 = -\\sum_{i=1}^m \\lambda_i = 0$.'
        },
        {
          math: '$(\\Leftarrow)$ Giả sử $\\sum_{i=1}^m \\lambda_i \\overrightarrow{A_0A_i} = \\vec{0}$. Đặt thêm $\\lambda_0 = -\\sum_{i=1}^m \\lambda_i$ để $\\sum_{i=0}^m \\lambda_i = 0$, thì theo bước 2 có $\\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$.',
          why: 'Áp dụng giả thiết ta được mọi $\\lambda_i = 0$ (đặc biệt $\\lambda_1 = \\dots = \\lambda_m = 0$), vậy hệ vectơ $\\{\\overrightarrow{A_0A_i}\\}_{i=1}^m$ độc lập tuyến tính.'
        }
      ],
      examNote: 'Mấu chốt chiều đảo là phải tự định nghĩa thêm $\\lambda_0 = -\\sum_{i=1}^m \\lambda_i$ để thỏa điều kiện $\\sum \\lambda_i = 0$. Thiếu điều kiện $\\sum \\lambda_i = 0$ thì tiêu chuẩn sai hoàn toàn (ví dụ $O \\equiv A_0$ luôn có $1\\cdot\\overrightarrow{A_0A_0} = \\vec{0}$!).'
    },

    '1.1-u3': {
      title: 'Chứng minh hai tiêu chuẩn định thức cho $n+1$ điểm trong $\\mathbf{A}^n$',
      theorem: 'Trong $\\mathbf{A}^n$, $n+1$ điểm $A_i(a_{i1}, \\dots, a_{in})$ ($i = 0, \\dots, n$) độc lập $\\iff \\det(a_{ij} - a_{0j})_{1 \\le i,j \\le n} \\neq 0 \\iff D = \\det \\begin{pmatrix} a_{01} & \\dots & a_{0n} & 1 \\\\ \\vdots & \\ddots & \\vdots & \\vdots \\\\ a_{n1} & \\dots & a_{nn} & 1 \\end{pmatrix} \\neq 0$.',
      method: '<strong>Kỹ thuật khử hàng hạ cấp định thức:</strong> Chuyển bài toán điểm về tính khả nghịch của ma trận tọa độ $n$ vectơ cấp $n$, rồi lấy hàng đầu tiên $h_0$ trừ vào $n$ hàng sau để biến cột cuối thành $(1, 0, \\dots, 0)^*$.',
      steps: [
        {
          math: 'Hệ $\\{A_0, \\dots, A_n\\}$ độc lập $\\iff$ $n$ vectơ $\\overrightarrow{A_0A_i} = (a_{i1} - a_{01}, \\dots, a_{in} - a_{0n})$ ($i = 1, \\dots, n$) độc lập tuyến tính trong $\\mathbf{V}^n$.',
          why: 'Áp dụng trực tiếp định nghĩa hệ điểm độc lập bằng cách lấy $A_0$ làm gốc.'
        },
        {
          math: 'Đặt ma trận vuông cấp $n$: $M = (a_{ij} - a_{0j})_{1 \\le i,j \\le n}$. Trong $\\mathbf{V}^n$ ($n$ chiều), $n$ hàng của $M$ độc lập tuyến tính $\\iff \\operatorname{rank}(M) = n \\iff \\det M \\neq 0$.',
          why: 'Đây là tiêu chuẩn định thức cấp $n$ (nhanh nhất khi tính tay trong phòng thi).'
        },
        {
          math: 'Trong định thức $D$ cấp $n+1$, thực hiện lần lượt $n$ phép biến đổi sơ cấp $h_i \\leftarrow h_i - h_0$ ($i = 1, \\dots, n$) để không làm đổi giá trị định thức.',
          why: 'Hàng $i$ ($i \\ge 1$) trở thành $(a_{i1} - a_{01}, \\dots, a_{in} - a_{0n},\\; 0)$ — khớp chính xác hàng $i$ của $M$ kèm số $0$ ở cuối.'
        },
        {
          math: 'Khai triển Laplace dọc cột thứ $n+1$: $D = (-1)^{1+(n+1)} \\cdot 1 \\cdot \\det M = (-1)^n \\det M$.',
          why: 'Vì $(-1)^n = \\pm 1 \\neq 0$, ta có $D \\neq 0 \\iff \\det M \\neq 0$, hoàn tất tương đương cả ba mệnh đề.'
        }
      ],
      examNote: 'Dấu $(-1)^n$ chỉ ảnh hưởng giá trị số của định thức (quan trọng nếu tính thể tích có hướng), không ảnh hưởng điều kiện khác $0$. Đừng quên ghép cột toàn số $1$ nếu dùng định thức cấp $n+1$!'
    },

    /* -------------------- §1.2 -------------------- */
    '1.2-u1': {
      title: 'Chứng minh tính xác định tọa độ điểm và vectơ trong mục tiêu afin',
      theorem: 'Với mục tiêu afin $\\{E_0; E_1, \\dots, E_n\\}$ trong $\\mathbf{A}^n$ ($\\vec{e}_i = \\overrightarrow{E_0E_i}$), mỗi điểm $M \\in \\mathbf{A}^n$ ứng với duy nhất bộ $(x_1, \\dots, x_n) \\in \\mathbb{K}^n$ sao cho $\\overrightarrow{E_0M} = \\sum_{i=1}^n x_i \\vec{e}_i$; đặc biệt $E_0(0,\\dots,0)$, $E_i$ có số $1$ ở vị trí $i$, và với $M(x_i), N(y_i)$ thì $\\overrightarrow{MN} = (y_1 - x_1, \\dots, y_n - x_n)$.',
      method: '<strong>Kỹ thuật song ánh hóa:</strong> Nối ghép tiên đề dựng điểm duy nhất (i) với định lí phân tích duy nhất theo cơ sở của không gian vectơ $\\mathbf{V}^n$ để tạo song ánh $\\mathbf{A}^n \\leftrightarrow \\mathbb{K}^n$.',
      steps: [
        {
          math: 'Vì $\\{E_0, E_1, \\dots, E_n\\}$ độc lập nên $n$ vectơ $\\vec{e}_i = \\overrightarrow{E_0E_i}$ ($i = 1, \\dots, n$) độc lập tuyến tính trong không gian $n$-chiều $\\mathbf{V}^n$, do đó lập thành một cơ sở của $\\mathbf{V}^n$.',
          why: 'Trong không gian $n$-chiều, đúng $n$ vectơ độc lập tuyến tính tự động sinh ra toàn bộ không gian.'
        },
        {
          math: 'Mỗi $M \\in \\mathbf{A}^n$ xác định duy nhất $\\overrightarrow{E_0M} \\in \\mathbf{V}^n$, phân tích duy nhất thành $\\sum_{i=1}^n x_i \\vec{e}_i$. Ngược lại, mỗi bộ $(x_i) \\in \\mathbb{K}^n$ cho vectơ $\\vec{v} = \\sum_{i=1}^n x_i \\vec{e}_i$ và theo tiên đề (i) dựng duy nhất $M$ với $\\overrightarrow{E_0M} = \\vec{v}$.',
          why: 'Khẳng định phép gán tọa độ là một song ánh $\\mathbf{A}^n \\xrightarrow{\\sim} \\mathbb{K}^n$.'
        },
        {
          math: 'Vì $\\overrightarrow{E_0E_0} = \\vec{0} = \\sum_{j=1}^n 0\\cdot\\vec{e}_j$ và $\\overrightarrow{E_0E_i} = 1\\cdot\\vec{e}_i + \\sum_{j \\neq i} 0\\cdot\\vec{e}_j$, suy ra $E_0(0,\\dots,0)$ và $E_i(0,\\dots,1,\\dots,0)$.',
          why: 'Tính duy nhất của khai triển cơ sở cho phép đọc trực tiếp tọa độ của $E_0$ và $E_i$.'
        },
        {
          math: 'Với $M(x_i), N(y_i)$, chèn $E_0$: $\\overrightarrow{MN} = \\overrightarrow{E_0N} - \\overrightarrow{E_0M} = \\sum_{i=1}^n y_i\\vec{e}_i - \\sum_{i=1}^n x_i\\vec{e}_i = \\sum_{i=1}^n (y_i - x_i)\\vec{e}_i$.',
          why: 'Từ đó tọa độ vectơ $\\overrightarrow{MN}$ trong cơ sở $\\{\\vec{e}_i\\}$ luôn là tọa độ điểm ngọn trừ điểm gốc.'
        }
      ],
      examNote: 'Khi gặp đề dùng tam giác $\\{A; B, C\\}$ làm mục tiêu afin, chỉ cần viết $\\overrightarrow{AM} = x_1\\overrightarrow{AB} + x_2\\overrightarrow{AC}$ là đọc ngay $M(x_1, x_2)$ mà không cần vẽ trục vuông góc!'
    },

    '1.2-u2': {
      title: 'Chứng minh công thức đổi mục tiêu $[x] = C^*[x\'] + [a_0]$',
      theorem: 'Đổi từ mục tiêu $\\{E_0; E_1, \\dots, E_n\\}$ (cơ sở $\\vec{e}_j$) sang $\\{E\'_0; E\'_1, \\dots, E\'_n\\}$ (gốc $E\'_0$ có cột tọa độ cũ $[a_0]$, cơ sở $\\vec{e}\'_i = \\sum_{j=1}^n c_{ij}\\vec{e}_j$). Lập ma trận $C = (c_{ij})$ theo <em>hàng</em> thì với mọi điểm $X$, ta có $[x] = C^*[x\'] + [a_0]$.',
      method: '<strong>Kỹ thuật đổi thứ tự tổng kép:</strong> Chèn gốc mới $E\'_0$ để đưa về hệ tọa độ mới, bung $\\vec{e}\'_i$ theo $\\vec{e}_j$, đảo thứ tự hai dấu $\\sum$ để khớp định nghĩa nhân ma trận với vectơ cột — dấu chuyển vị $C^*$ sẽ tự động xuất hiện!',
      steps: [
        {
          math: 'Với điểm $X$ có tọa độ cũ $(x_j)$ và mới $(x\'_i)$, chèn gốc $E\'_0$: $\\overrightarrow{E_0X} = \\overrightarrow{E_0E\'_0} + \\overrightarrow{E\'_0X} = \\sum_{j=1}^n a_{0j}\\vec{e}_j + \\sum_{i=1}^n x\'_i\\vec{e}\'_i$.',
          why: 'Tách vị trí của $X$ thành phần tịnh tiến gốc ($[a_0]$) cộng tổ hợp theo cơ sở mới.'
        },
        {
          math: 'Thay $\\vec{e}\'_i = \\sum_{j=1}^n c_{ij}\\vec{e}_j$ (hàng $i$ của $C$ là tọa độ $\\vec{e}\'_i$) rồi đảo thứ tự tổng: $\\overrightarrow{E_0X} = \\sum_{j=1}^n \\left(\\sum_{i=1}^n c_{ij}x\'_i + a_{0j}\\right)\\vec{e}_j$.',
          why: 'Gom mọi hệ số đứng trước cùng một vectơ cơ sở cũ $\\vec{e}_j$.'
        },
        {
          math: 'Đồng nhất hệ số theo cơ sở $\\{\\vec{e}_j\\}$ được $x_j = \\sum_{i=1}^n c_{ij}x\'_i + a_{0j} = \\sum_{i=1}^n (C^*)_{ji} x\'_i + a_{0j}$ với mọi $j = 1, \\dots, n$.',
          why: 'Chỉ số chạy của tổng là $i$ (chỉ số <em>đầu</em> của $c_{ij}$), nhưng phép nhân ma trận – cột đòi hỏi chỉ số chạy nằm ở vị trí <em>sau</em>, tức phải thay $c_{ij} = (C^*)_{ji}$!'
        },
        {
          math: 'Viết gộp $n$ đẳng thức dưới dạng ma trận cột: $[x] = C^*[x\'] + [a_0]$.',
          why: 'Khi đó cột thứ $i$ của $C^*$ chính là tọa độ của $\\vec{e}\'_i$ trong cơ sở cũ.'
        }
      ],
      examNote: 'Mẹo ghi nhớ sống còn theo giáo trình Nguyễn Mộng Hy: kiểm tra nhanh bằng cách thay $[x\'] = (0,\\dots,1,\\dots,0)^*$ (đỉnh $E\'_i$) vào $C^*[x\'] + [a_0]$ phải ra cột $i$ của $C^*$ cộng $[a_0]$, tức đúng tọa độ cũ của $E\'_i$!'
    },

    '1.2-u3': {
      title: 'Chứng minh tính khả nghịch của $C$ và công thức đổi ngược',
      theorem: 'Ma trận chuyển $C$ (và chuyển vị $C^*$) luôn khả nghịch ($\\det C = \\det C^* \\neq 0$), và công thức đổi ngược từ tọa độ cũ sang mới là $[x\'] = (C^*)^{-1}([x] - [a_0])$, ứng với ma trận chuyển ngược $C\' = C^{-1}$ và tọa độ mới của $E_0$ là $[a\'_0] = -(C^*)^{-1}[a_0]$.',
      method: '<strong>Kỹ thuật đối xứng vai trò hai mục tiêu:</strong> Chứng minh $\\det C^* \\neq 0$ từ tính độc lập của $n$ hàng ma trận $C$, rồi giải tường minh $[x\']$ theo $[x]$ và đối chiếu lại với dạng thuận khi đổi ngược vai trò cũ – mới.',
      steps: [
        {
          math: 'Vì $\\{E\'_0; E\'_1, \\dots, E\'_n\\}$ là một mục tiêu afin, $n$ vectơ $\\vec{e}\'_1, \\dots, \\vec{e}\'_n$ độc lập tuyến tính trong $\\mathbf{V}^n$.',
          why: 'Tọa độ của chúng chính là $n$ hàng của $C$, nên $\\operatorname{rank}(C) = n$ và $\\det C \\neq 0$.'
        },
        {
          math: 'Vì định thức không đổi qua phép chuyển vị, $\\det C^* = \\det C \\neq 0$, suy ra $C^*$ khả nghịch và $(C^*)^{-1} = (C^{-1})^*$.',
          why: 'Thật vậy, $C^*(C^{-1})^* = (C^{-1}C)^* = I^* = I$.'
        },
        {
          math: 'Từ $[x] = C^*[x\'] + [a_0]$, trừ $[a_0]$ hai vế rồi nhân bên trái với $(C^*)^{-1}$: $[x\'] = (C^*)^{-1}([x] - [a_0]) = (C^{-1})^*[x] - (C^*)^{-1}[a_0]$.',
          why: 'Lưu ý nhân ma trận không giao hoán nên bắt buộc nhân $(C^*)^{-1}$ vào <em>bên trái</em>.'
        },
        {
          math: 'So sánh với công thức thuận khi đổi từ mục tiêu mới về cũ ($[x\'] = (C\')^*[x] + [a\'_0]$), ta có $C\' = C^{-1}$ và $[a\'_0] = -(C^*)^{-1}[a_0]$.',
          why: 'Kiểm chứng: thay $[x] = [0]$ (tọa độ cũ của $E_0$) cho đúng $[x\'] = [a\'_0]$.'
        }
      ],
      examNote: 'Đề thi hay gài viết ngược thành $[x\'] = C^*[x] + [a_0]$ hoặc quên trừ $[a_0]$ trước khi nhân nghịch đảo $(C^*)^{-1}$. Luôn nhớ: <em>trừ gốc trước, nhân nghịch đảo bên trái sau</em>!'
    },

    /* -------------------- §1.3 -------------------- */
    '1.3-u1': {
      title: 'Chứng minh tính duy nhất của phương và sự xác định $m$-phẳng',
      theorem: 'Với $m$-phẳng $\\alpha = I + \\vec{\\alpha}$ ($\\dim\\vec{\\alpha} = m$): (a) không gian vectơ phương $\\vec{\\alpha}$ là duy nhất, không phụ thuộc điểm chọn $I \\in \\alpha$; (b) qua $m+1$ điểm độc lập $A_0, A_1, \\dots, A_m$ luôn có duy nhất một $m$-phẳng.',
      method: '<strong>Kỹ thuật thay gốc & ép số chiều:</strong> Chứng minh $J + \\vec{\\alpha} = I + \\vec{\\alpha}$ bằng phép trừ vectơ trong $\\vec{\\alpha}$, rồi dùng định lí "hai không gian con cùng số chiều và cái này chứa cái kia thì bằng nhau".',
      steps: [
        {
          math: 'Với mọi $J \\in \\alpha = I + \\vec{\\alpha}$, ta có $\\overrightarrow{IJ} \\in \\vec{\\alpha}$. Khi đó với mọi $M \\in \\mathbf{A}$: $\\overrightarrow{JM} = \\overrightarrow{IM} - \\overrightarrow{IJ} \\in \\vec{\\alpha} \\iff \\overrightarrow{IM} \\in \\vec{\\alpha}$.',
          why: 'Do $\\vec{\\alpha}$ là không gian vectơ con nên cộng hay trừ vectơ $\\overrightarrow{IJ} \\in \\vec{\\alpha}$ không làm thay đổi tính thuộc $\\vec{\\alpha}$; vậy $J + \\vec{\\alpha} = I + \\vec{\\alpha}$.'
        },
        {
          math: 'Duy nhất phương: nếu $I + \\vec{\\alpha} = J + \\vec{\\beta}$ thì $I \\in J + \\vec{\\beta}$, nên theo bước 1 có $I + \\vec{\\alpha} = I + \\vec{\\beta}$. Với mọi $\\vec{v} \\in \\vec{\\alpha}$, dựng $M$ thỏa $\\overrightarrow{IM} = \\vec{v}$ thì $M \\in I + \\vec{\\beta} \\implies \\vec{v} \\in \\vec{\\beta}$; tương tự $\\vec{\\beta} \\subset \\vec{\\alpha}$, nên $\\vec{\\alpha} = \\vec{\\beta}$.',
          why: 'Chứng minh bao hàm hai chiều là cách chuẩn mực nhất để khẳng định phương $\\vec{\\alpha}$ hoàn toàn duy nhất.'
        },
        {
          math: 'Tồn tại qua $A_0, \\dots, A_m$ độc lập: đặt $\\vec{\\alpha} = \\operatorname{span}\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$. Vì hệ điểm độc lập nên $\\dim\\vec{\\alpha} = m$, và $\\alpha = A_0 + \\vec{\\alpha}$ là $m$-phẳng chứa cả $m+1$ điểm.',
          why: 'Mọi $\\overrightarrow{A_0A_i}$ đều thuộc $\\vec{\\alpha}$ (kể cả $\\overrightarrow{A_0A_0} = \\vec{0}$).'
        },
        {
          math: 'Duy nhất: nếu $m$-phẳng $\\beta$ cũng chứa $A_0, \\dots, A_m$ thì theo bước 1, $\\beta = A_0 + \\vec{\\beta}$ và $\\overrightarrow{A_0A_i} \\in \\vec{\\beta}$ ($\\forall i$), kéo theo $\\vec{\\alpha} \\subset \\vec{\\beta}$. Vì $\\dim\\vec{\\alpha} = \\dim\\vec{\\beta} = m$ nên $\\vec{\\alpha} = \\vec{\\beta}$, tức $\\beta = \\alpha$.',
          why: 'Không gian con có số chiều bằng không gian chứa nó thì trùng khít nhau.'
        }
      ],
      examNote: 'Với siêu phẳng ($m = n - 1$) trong $\\mathbf{A}^n$, áp dụng trực tiếp định lí này suy ra cần đúng $n$ điểm độc lập để xác định duy nhất (chứ không phải $n - 1$!).'
    },

    '1.3-u2': {
      title: 'Chứng minh tương đương giữa phương trình tham số và tổng quát',
      theorem: 'Trong $\\mathbf{A}^n$, tập $\\alpha$ là $m$-phẳng $\\iff$ biểu diễn được dưới dạng tham số $[x] = [x_0] + \\sum_{k=1}^m t_k[u_k]$ ($\\{[u_k]\\}$ độc lập) $\\iff$ là tập nghiệm của một hệ tuyến tính tương thích $A[x] = [b]$ với $\\operatorname{rank}(A) = n - m$.',
      method: '<strong>Kỹ thuật đối ngẫu hạng – số chiều:</strong> Chuyển bài toán về hạt nhân $\\ker A$ nhờ định lí $\\operatorname{rank}(A) + \\dim(\\ker A) = n$: xây dựng các hàng của $A$ từ cơ sở nghiệm của hệ thuần nhất $[u_k]^*[a] = 0$.',
      steps: [
        {
          math: 'Chọn $I([x_0]) \\in \\alpha$ và cơ sở $\\{\\vec{u}_1, \\dots, \\vec{u}_m\\}$ của $\\vec{\\alpha}$. Khi đó $X([x]) \\in \\alpha \\iff \\overrightarrow{IX} \\in \\vec{\\alpha} \\iff \\exists t_1, \\dots, t_m \\in \\mathbb{K}: [x] - [x_0] = \\sum_{k=1}^m t_k[u_k]$.',
          why: 'Rút gọn thành phương trình tham số $[x] = [x_0] + \\sum_{k=1}^m t_k[u_k]$ (và ngược lại, $\\{[u_k]\\}$ độc lập sinh ra phương $m$-chiều).'
        },
        {
          math: '$(\\Rightarrow)$ Xét hệ tuyến tính thuần nhất tìm $[a] \\in \\mathbb{K}^n$ sao cho $[u_k]^*[a] = 0$ ($k = 1, \\dots, m$). Vì $m$ hàng $[u_k]^*$ độc lập tuyến tính (hạng $m$), không gian nghiệm có số chiều $n - m$.',
          why: 'Chọn một cơ sở $\\{[a_1], \\dots, [a_{n-m}]\\}$ của không gian nghiệm đó và xếp $[a_1]^*, \\dots, [a_{n-m}]^*$ làm các hàng của ma trận $A$ cỡ $(n-m) \\times n$.'
        },
        {
          math: 'Theo cách xây dựng, $\\operatorname{rank}(A) = n - m$ nên $\\dim(\\ker A) = n - (n - m) = m$, đồng thời $\\vec{\\alpha} \\subset \\ker A \\implies \\ker A = \\vec{\\alpha}$. Đặt $[b] = A[x_0]$ thì $A[x] = [b] \\iff A([x] - [x_0]) = [0] \\iff [x] - [x_0] \\in \\vec{\\alpha} \\iff X \\in \\alpha$.',
          why: 'Hệ $A[x] = [b]$ chắc chắn tương thích vì có sẵn nghiệm riêng $[x_0]$.'
        },
        {
          math: '$(\\Leftarrow)$ Giả sử $A[x] = [b]$ có nghiệm riêng $[x_0]$ và $\\operatorname{rank}(A) = n - m$. Khi đó $A[x] = [b] \\iff [x] - [x_0] \\in \\ker A$, với $\\dim(\\ker A) = n - \\operatorname{rank}(A) = m$.',
          why: 'Vậy tập nghiệm là đúng $m$-phẳng đi qua $I([x_0])$ có phương $\\vec{\\alpha} = \\ker A$.'
        }
      ],
      examNote: 'Nếu đề cho hệ phương trình tổng quát gồm nhiều hơn $n - m$ phương trình nhưng có phương trình phụ thuộc, số chiều $m$ luôn bằng $n - \\operatorname{rank}(A)$ chứ <em>không</em> phải $n - (\\text{số phương trình})$!'
    },

    '1.3-u3': {
      title: 'Chứng minh tiêu chuẩn cắt nhau và công thức $\\dim(\\alpha + \\beta)$',
      theorem: 'Với hai phẳng $\\alpha = A + \\vec{\\alpha}$ và $\\beta = B + \\vec{\\beta}$: (a) $\\alpha \\cap \\beta \\neq \\varnothing \\iff \\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$; (b) Nếu $\\alpha \\cap \\beta \\neq \\varnothing$ thì $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha \\cap \\beta)$; nếu $\\alpha \\cap \\beta = \\varnothing$ thì $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$.',
      method: '<strong>Kỹ thuật Grassmann có điều kiện:</strong> Dựng tường minh phương $\\vec{\\gamma} = \\vec{\\alpha} + \\vec{\\beta} + \\operatorname{span}\\{\\overrightarrow{AB}\\}$ của phẳng tổng $\\alpha + \\beta$, rồi biện luận vectơ $\\overrightarrow{AB}$ có nằm trong $\\vec{\\alpha} + \\vec{\\beta}$ hay không để sinh ra số hạng $+1$.',
      steps: [
        {
          math: 'Tiêu chuẩn giao: $M \\in \\alpha \\cap \\beta \\iff \\overrightarrow{AM} \\in \\vec{\\alpha}$ và $\\overrightarrow{BM} \\in \\vec{\\beta}$. Vì $\\overrightarrow{AB} = \\overrightarrow{AM} - \\overrightarrow{BM}$, nên nếu tồn tại $M$ thì $\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$.',
          why: 'Chiều ngược lại: nếu $\\overrightarrow{AB} = \\vec{u} + \\vec{v}$ ($\\vec{u} \\in \\vec{\\alpha}, \\vec{v} \\in \\vec{\\beta}$), dựng $M$ thỏa $\\overrightarrow{AM} = \\vec{u}$ thì $M \\in \\alpha$ và $\\overrightarrow{BM} = \\overrightarrow{AM} - \\overrightarrow{AB} = -\\vec{v} \\in \\vec{\\beta} \\implies M \\in \\beta$.'
        },
        {
          math: 'Đặt $\\vec{\\gamma} = \\vec{\\alpha} + \\vec{\\beta} + \\operatorname{span}\\{\\overrightarrow{AB}\\}$ và $\\gamma = A + \\vec{\\gamma}$. Mọi $Y \\in \\beta$ có $\\overrightarrow{AY} = \\overrightarrow{AB} + \\overrightarrow{BY} \\in \\vec{\\gamma}$, nên $\\alpha, \\beta \\subset \\gamma$. Ngược lại, bất kỳ phẳng $\\delta$ nào chứa $\\alpha, \\beta$ đều chứa $\\vec{\\alpha}, \\vec{\\beta}$ và $\\overrightarrow{AB}$, suy ra $\\gamma \\subset \\delta$.',
          why: 'Vậy $\\gamma$ chính là phẳng tổng $\\alpha + \\beta$ (phẳng nhỏ nhất chứa cả $\\alpha$ và $\\beta$), nên $\\dim(\\alpha + \\beta) = \\dim\\vec{\\gamma}$.'
        },
        {
          math: 'Khi $\\alpha \\cap \\beta \\neq \\varnothing$: theo bước 1, $\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$ nên $\\vec{\\gamma} = \\vec{\\alpha} + \\vec{\\beta}$. Lấy $M_0 \\in \\alpha \\cap \\beta$ thì $\\alpha \\cap \\beta = M_0 + (\\vec{\\alpha} \\cap \\vec{\\beta})$, nên $\\dim(\\alpha \\cap \\beta) = \\dim(\\vec{\\alpha} \\cap \\vec{\\beta})$. Theo Grassmann: $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha \\cap \\beta)$.',
          why: 'Trường hợp có điểm chung không phát sinh thêm chiều nào, và $\\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) = \\dim(\\alpha \\cap \\beta)$.'
        },
        {
          math: 'Khi $\\alpha \\cap \\beta = \\varnothing$: theo bước 1, $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$ (suy ra $\\overrightarrow{AB} \\neq \\vec{0}$, nên $\\dim\\operatorname{span}\\{\\overrightarrow{AB}\\} = 1$), nên ghép thêm $\\overrightarrow{AB}$ làm số chiều tăng đúng $1$: $\\dim\\vec{\\gamma} = \\dim(\\vec{\\alpha} + \\vec{\\beta}) + 1 = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$.',
          why: 'Đây chính là nguồn gốc hình học của số hạng $+1$ huyền thoại trong mọi bài chéo nhau!'
        }
      ],
      examNote: 'Mỗi khi thấy hai phẳng không cắt nhau ($\\alpha \\cap \\beta = \\varnothing$), khoanh tròn ngay chữ "$+1$". Lưu ý khi $\\alpha \\cap \\beta \\neq \\varnothing$, ta mới có thêm công thức $\\dim(\\alpha \\cap \\beta) = \\dim(\\vec{\\alpha} \\cap \\vec{\\beta})$.'
    },

    '1.3-u4': {
      title: 'Chứng minh định lí vị trí tương đối giữa siêu phẳng và $m$-phẳng',
      theorem: 'Trong $\\mathbf{A}^n$, cho siêu phẳng $H$ ($\\dim\\vec{H} = n - 1$) và một $m$-phẳng $\\alpha$ ($m \\ge 1$). Khi đó chỉ xảy ra một trong ba khả năng: $\\alpha \\subset H$, $\\alpha \\parallel H$, hoặc $\\alpha \\cap H$ là một $(m - 1)$-phẳng (tuyệt đối không thể chéo nhau).',
      method: '<strong>Kỹ thuật ép chiều cực đại:</strong> Biện luận theo $\\vec{\\alpha} \\subset \\vec{H}$ hay $\\vec{\\alpha} \\not\\subset \\vec{H}$. Vì $\\vec{H}$ đã đạt số chiều $n - 1$ (chỉ thua $\\mathbf{V}^n$ đúng $1$ chiều), hễ $\\vec{\\alpha}$ "thò" ra ngoài $\\vec{H}$ là tổng hai phương lập tức tràn đầy toàn bộ $\\mathbf{V}^n$!',
      steps: [
        {
          math: 'Trường hợp 1 ($\\vec{\\alpha} \\subset \\vec{H}$): chọn một điểm $A \\in \\alpha$. Nếu $A \\in H$ thì $H = A + \\vec{H} \\supset A + \\vec{\\alpha} = \\alpha$, tức $\\alpha \\subset H$.',
          why: 'Đổi gốc siêu phẳng về $A$ giúp so sánh trực tiếp hai phương $\\vec{\\alpha}$ và $\\vec{H}$.'
        },
        {
          math: 'Vẫn trong trường hợp 1, nếu $A \\notin H$ thì $\\alpha \\cap H = \\varnothing$ (giả sử có $M \\in \\alpha \\cap H$ thì $\\overrightarrow{MA} \\in \\vec{\\alpha} \\subset \\vec{H} \\implies A \\in M + \\vec{H} = H$, mâu thuẫn), vậy $\\alpha \\parallel H$.',
          why: 'Do $\\vec{\\alpha} \\subset \\vec{H}$ và không có điểm chung nên theo định nghĩa $\\alpha$ song song với $H$.'
        },
        {
          math: 'Trường hợp 2 ($\\vec{\\alpha} \\not\\subset \\vec{H}$): ta có $\\vec{H} \\subsetneq \\vec{\\alpha} + \\vec{H} \\subset \\mathbf{V}^n$. Vì $\\dim\\vec{H} = n - 1$ và $\\dim\\mathbf{V}^n = n$, suy ra $\\dim(\\vec{\\alpha} + \\vec{H}) = n$, tức $\\vec{\\alpha} + \\vec{H} = \\mathbf{V}^n$.',
          why: 'Với mọi $A \\in \\alpha, B \\in H$, luôn có $\\overrightarrow{AB} \\in \\mathbf{V}^n = \\vec{\\alpha} + \\vec{H}$, nên theo tiêu chuẩn giao chắc chắn $\\alpha \\cap H \\neq \\varnothing$!'
        },
        {
          math: 'Số chiều của phẳng giao $\\alpha \\cap H$ bằng $\\dim(\\vec{\\alpha} \\cap \\vec{H}) = \\dim\\vec{\\alpha} + \\dim\\vec{H} - \\dim(\\vec{\\alpha} + \\vec{H}) = m + (n - 1) - n = m - 1$.',
          why: 'Vậy $\\alpha \\cap H$ là đúng một $(m - 1)$-phẳng.'
        }
      ],
      examNote: 'Để kiểm tra nhanh $\\vec{\\alpha} \\subset \\vec{H}$ trong bài trắc nghiệm, chỉ cần thay lần lượt các VTCP của $\\alpha$ vào phương trình thuần nhất của $H$: nếu tất cả bằng $0$ thì song song/chứa; chỉ cần <em>một</em> vectơ cho kết quả $\\neq 0$ là cắt theo $(m - 1)$-phẳng!'
    },

    /* -------------------- §1.4 -------------------- */
    '1.4-u1': {
      title: 'Chứng minh định lí tồn tại, duy nhất và độc lập gốc của tâm tỉ cự',
      theorem: 'Cho hệ điểm có trọng số $\\{(P_i, \\lambda_i)\\}_{i=1}^k$ thỏa mãn $\\Lambda = \\sum_{i=1}^k \\lambda_i \\neq 0$. Tồn tại duy nhất điểm $G \\in \\mathbf{A}$ sao cho $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$; hơn nữa, với mọi gốc $O \\in \\mathbf{A}$ ta có $\\overrightarrow{OG} = \\frac{1}{\\Lambda}\\sum_{i=1}^k \\lambda_i \\overrightarrow{OP_i}$.',
      method: '<strong>Kỹ thuật cô lập điểm ẩn $G$:</strong> Chèn một điểm gốc cố định $O$ tùy ý để chuyển phương trình ẩn $G$ thành công thức tính trực tiếp vectơ $\\overrightarrow{OG}$, rồi khai thác tiên đề (i) và tính không chứa $O$ của phương trình gốc.',
      steps: [
        {
          math: 'Với điểm $O \\in \\mathbf{A}$ và điểm $G \\in \\mathbf{A}$ bất kỳ, chèn $O$: $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\sum_{i=1}^k \\lambda_i(\\overrightarrow{OP_i} - \\overrightarrow{OG}) = \\sum_{i=1}^k \\lambda_i \\overrightarrow{OP_i} - \\Lambda \\overrightarrow{OG}$.',
          why: 'Gom được mọi số hạng chứa $\\overrightarrow{OG}$ lại thành đúng một thừa số $\\Lambda = \\sum_{i=1}^k \\lambda_i$.'
        },
        {
          math: 'Vì $\\Lambda \\neq 0$, ta có phép biến đổi tương đương: $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0} \\iff \\overrightarrow{OG} = \\frac{1}{\\Lambda}\\sum_{i=1}^k \\lambda_i \\overrightarrow{OP_i}$.',
          why: 'Điều kiện $\\Lambda \\neq 0$ là bước sống còn cho phép chia hai vế cho $\\Lambda$.'
        },
        {
          math: 'Cố định một điểm $O$: vế phải là một vectơ hoàn toàn xác định $\\vec{v} \\in \\mathbf{V}$, nên theo tiên đề (i) tồn tại duy nhất điểm $G$ thỏa $\\overrightarrow{OG} = \\vec{v}$.',
          why: 'Do tương đương ở bước 2, điểm $G$ đó cũng là nghiệm tồn tại duy nhất của $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$.'
        },
        {
          math: 'Phương trình $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$ không hề phụ thuộc $O$, nên điểm $G$ xác định bởi $\\overrightarrow{OG}$ không đổi khi ta thay đổi $O$ (chọn $O = E_0$ cho ngay công thức tọa độ $x_j(G) = \\frac{\\sum \\lambda_i x_j(P_i)}{\\Lambda}$).',
          why: 'Mọi trường hợp riêng như trung điểm ($1, 1$) hay trọng tâm ($1, 1, \\dots, 1$) đều là hệ quả tức thì.'
        }
      ],
      examNote: 'Nếu nhân hoặc chia tất cả trọng số $\\lambda_i$ cho cùng một số $c \\neq 0$, phương trình $\\sum (c\\lambda_i)\\overrightarrow{GP_i} = \\vec{0}$ không đổi (tính đồng nhất) nên có thể chuẩn hóa về $\\sum \\lambda_i = 1$ cho gọn!'
    },

    '1.4-u2': {
      title: 'Chứng minh quy tắc kết hợp và tập hợp mọi tâm tỉ cự',
      theorem: '(a) Nếu nhóm con $\\{(P_1, \\lambda_1), \\dots, (P_r, \\lambda_r)\\}$ có $\\Lambda_1 = \\sum_{i=1}^r \\lambda_i \\neq 0$ và tâm tỉ cự $H$, thì tâm tỉ cự $G$ của toàn hệ (khi $\\Lambda = \\sum_{i=1}^k \\lambda_i \\neq 0$) trùng với tâm tỉ cự của hệ rút gọn $\\{(H, \\Lambda_1), (P_{r+1}, \\lambda_{r+1}), \\dots, (P_k, \\lambda_k)\\}$. (b) Tập hợp mọi tâm tỉ cự của $m+1$ điểm độc lập $\\{A_0, \\dots, A_m\\}$ là cả $m$-phẳng đi qua chúng.',
      method: '<strong>Kỹ thuật rút gọn tổng bộ phận:</strong> Viết lại định nghĩa của $H$ theo gốc tùy ý $M$ (công thức $\\sum_{i=1}^r \\lambda_i \\overrightarrow{MP_i} = \\Lambda_1 \\overrightarrow{MH}$), rồi thay $M = G$ để thay thế cả cụm $r$ số hạng bằng duy nhất một số hạng!',
      steps: [
        {
          math: 'Với điểm $M \\in \\mathbf{A}$ bất kỳ, từ định lí tồn tại áp cho nhóm con với gốc $O = M$: $\\overrightarrow{MH} = \\frac{1}{\\Lambda_1}\\sum_{i=1}^r \\lambda_i \\overrightarrow{MP_i} \\implies \\sum_{i=1}^r \\lambda_i \\overrightarrow{MP_i} = \\Lambda_1 \\overrightarrow{MH}$.',
          why: 'Hệ thức này thay toàn bộ nhóm điểm con bằng một điểm $H$ mang đúng <em>tổng trọng số</em> $\\Lambda_1$.'
        },
        {
          math: 'Thay $M = G$ vào tổng của cả hệ: $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\underbrace{\\sum_{i=1}^r \\lambda_i \\overrightarrow{GP_i}}_{\\Lambda_1 \\overrightarrow{GH}} + \\sum_{i=r+1}^k \\lambda_i \\overrightarrow{GP_i} = \\Lambda_1 \\overrightarrow{GH} + \\sum_{i=r+1}^k \\lambda_i \\overrightarrow{GP_i}$.',
          why: 'Tổng các hệ số của hệ rút gọn vẫn bằng $\\Lambda_1 + \\sum_{i=r+1}^k \\lambda_i = \\Lambda \\neq 0$.'
        },
        {
          math: 'Do đó $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0} \\iff \\Lambda_1 \\overrightarrow{GH} + \\sum_{i=r+1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$, chứng tỏ $G$ đúng là tâm tỉ cự của hệ rút gọn.',
          why: 'Hoàn tất chứng minh tính chất kết hợp (và có thể áp dụng lặp lại cho nhiều nhóm con rời nhau).'
        },
        {
          math: 'Với (b), đặt $\\mu_i = \\frac{\\lambda_i}{\\Lambda}$ ($\\sum_{i=0}^m \\mu_i = 1$, các $\\mu_i \\in \\mathbb{R}$ tùy dấu). Chọn gốc $O = A_0$: $\\overrightarrow{A_0G} = \\sum_{i=1}^m \\mu_i \\overrightarrow{A_0A_i}$.',
          why: 'Khi $(\\mu_1, \\dots, \\mu_m)$ chạy khắp $\\mathbb{R}^m$ (tự chọn $\\mu_0 = 1 - \\sum_{i=1}^m \\mu_i$), điểm $G$ quét toàn bộ $m$-phẳng $A_0 + \\operatorname{span}\\{\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}\\}$!'
        }
      ],
      examNote: 'Cẩn thận khi gom nhóm con: bắt buộc phải kiểm tra tổng trọng số riêng của nhóm con $\\Lambda_1 \\neq 0$ thì mới tồn tại $H$ để thay thế! Nhớ rằng khi $\\mu_i$ được phép âm, tập tâm tỉ cự là cả <em>m-phẳng</em>, không phải chỉ $m$-đơn hình.'
    },

    '1.4-u3': {
      title: 'Chứng minh đồng quy 7 đường trong tứ diện và phân tích trường hợp $\\sum \\lambda_i = 0$',
      theorem: 'Trong tứ diện $ABCD$, $4$ đường trọng tuyến nối mỗi đỉnh với trọng tâm mặt đối diện và $3$ đường nối trung điểm các cặp cạnh đối diện đều đồng quy tại trọng tâm $G$. Ngoài ra, khi $\\sum_{i=1}^k \\lambda_i = 0$ thì hệ điểm không có tâm tỉ cự.',
      method: '<strong>Kỹ thuật phân hoạch trọng số bằng quy tắc kết hợp:</strong> Gán cùng trọng số $1$ cho cả $4$ đỉnh $A, B, C, D$, rồi gom nhóm theo kiểu $(1 + 3)$ và $(2 + 2)$ để ép mọi đường đi qua cùng một điểm $G$ duy nhất.',
      steps: [
        {
          math: 'Gọi $G$ là trọng tâm tứ diện, tức tâm tỉ cự duy nhất của hệ $\\{(A,1), (B,1), (C,1), (D,1)\\}$ (vì $\\Lambda = 4 \\neq 0$).',
          why: 'Đặt một điểm gốc chung duy nhất ngay từ đầu là chìa khóa để chứng minh đồng quy mà không cần giải giao điểm!'
        },
        {
          math: 'Phân hoạch $(1 + 3)$: gọi $G_A$ là trọng tâm $\\triangle BCD$, tức tâm tỉ cự của $\\{(B,1), (C,1), (D,1)\\}$ (tổng $3$). Theo quy tắc kết hợp, $G$ là tâm tỉ cự của $\\{(A,1), (G_A,3)\\}$, suy ra $\\overrightarrow{GA} + 3\\overrightarrow{GG_A} = \\vec{0}$.',
          why: 'Vậy $G$ thuộc đường thẳng $AG_A$ (và chia đoạn theo $\\overrightarrow{AG} = \\frac{3}{4}\\overrightarrow{AG_A}$). Tương tự, $G \\in BG_B, CG_C, DG_D$.'
        },
        {
          math: 'Phân hoạch $(2 + 2)$: gọi $M, N$ lần lượt là trung điểm $AB, CD$ (mỗi cặp tổng $2$). Theo quy tắc kết hợp, $G$ là tâm tỉ cự của $\\{(M,2), (N,2)\\}$, tức $\\overrightarrow{GM} + \\overrightarrow{GN} = \\vec{0}$.',
          why: 'Vậy $G$ là trung điểm $MN$, kéo theo $G \\in MN$. Hoàn toàn tương tự cho hai đoạn nối trung điểm còn lại $(AC, BD)$ và $(AD, BC)$.'
        },
        {
          math: 'Phân tích bẫy $\\Lambda = \\sum_{i=1}^k \\lambda_i = 0$: từ bước 1 của bài <strong>1.4-u1</strong>, $\\sum_{i=1}^k \\lambda_i \\overrightarrow{MP_i} = \\sum_{i=1}^k \\lambda_i \\overrightarrow{OP_i} - 0\\cdot\\overrightarrow{OM} = \\vec{v}$ là vectơ không đổi độc lập với $M$.',
          why: 'Nếu $\\vec{v} \\neq \\vec{0}$ thì phương trình vô nghiệm; nếu $\\vec{v} = \\vec{0}$ thì mọi điểm $M \\in \\mathbf{A}$ đều thỏa nên không có điểm duy nhất — cả hai trường hợp đều không tồn tại tâm tỉ cự!'
        }
      ],
      examNote: 'Bài toán chứng minh đồng quy 3 đường bất kỳ (trọng tuyến, cévians, phân giác tỉ lệ...) luôn giải gọn trong 3–4 dòng nếu chọn đúng bộ trọng số $(\\lambda_1, \\lambda_2, \\lambda_3, \\lambda_4)$ khớp tỉ lệ giao điểm trên các cạnh!'
    },

    /* -------------------- §1.5 -------------------- */
    '1.5-u1': {
      title: 'Chứng minh tính lồi của giao họ tập lồi và ảnh afin',
      theorem: 'Trong không gian afin thực $\\mathbf{A}^n$: (a) Giao $C = \\bigcap_{i \\in I} C_i$ của một họ bất kỳ các tập lồi là tập lồi; (b) Nếu $f: \\mathbf{A}^n \\to \\mathbf{A}^m$ là ánh xạ afin và $C \\subset \\mathbf{A}^n$ lồi thì ảnh $f(C)$ cũng là tập lồi.',
      method: '<strong>Kỹ thuật kiểm tra trực tiếp định nghĩa:</strong> Muốn chứng minh một tập $S$ lồi, luôn mở đầu bằng "lấy hai điểm bất kỳ $P, Q \\in S$ và điểm $M$ bất kỳ trên đoạn $PQ$ ($\\overrightarrow{PM} = t\\overrightarrow{PQ}$, $t \\in [0, 1]$)" rồi chỉ ra $M \\in S$.',
      steps: [
        {
          math: 'Chứng minh (a): đặt $C = \\bigcap_{i \\in I} C_i$. Nếu $C = \\varnothing$ thì $C$ lồi hiển nhiên. Nếu $C \\neq \\varnothing$, lấy hai điểm bất kỳ $P, Q \\in C$.',
          why: 'Xét trường hợp rỗng để bảo đảm tính chặt chẽ tuyệt đối.'
        },
        {
          math: 'Với mọi chỉ số $i \\in I$, ta có $P, Q \\in C_i$. Do mỗi $C_i$ đều lồi nên cả đoạn thẳng $PQ \\subset C_i$. Suy ra $PQ \\subset \\bigcap_{i \\in I} C_i = C$.',
          why: 'Mọi điểm của đoạn $PQ$ đồng thời nằm trong tất cả các tập $C_i$, nên thuộc giao $C$.'
        },
        {
          math: 'Chứng minh (b): lấy $P\', Q\' \\in f(C)$ và $M\'$ thuộc đoạn $P\'Q\'$, tức $\\overrightarrow{P\'M\'} = t\\overrightarrow{P\'Q\'}$ với $t \\in [0, 1]$. Vì $P\', Q\' \\in f(C)$, tồn tại $P, Q \\in C$ sao cho $f(P) = P\', f(Q) = Q\'$.',
          why: 'Kéo ngược hai mút $P\', Q\'$ về miền gốc $C$ để tận dụng giả thiết $C$ lồi.'
        },
        {
          math: 'Dựng điểm $M$ thỏa $\\overrightarrow{PM} = t\\overrightarrow{PQ}$ ($t \\in [0, 1]$) thì $M \\in PQ \\subset C$ (vì $C$ lồi). Tác động ánh xạ tuyến tính liên kết $\\varphi$: $\\overrightarrow{P\'f(M)} = \\varphi(\\overrightarrow{PM}) = t\\varphi(\\overrightarrow{PQ}) = t\\overrightarrow{P\'Q\'} = \\overrightarrow{P\'M\'}$.',
          why: 'Theo tiên đề (i), $f(M) = M\'$, suy ra $M\' \\in f(C)$. Vậy $f(C)$ là tập lồi!'
        }
      ],
      examNote: 'Cẩn thận khi thi trắc nghiệm: <em>hợp</em> của hai tập lồi nói chung <strong>không</strong> lồi (phản ví dụ: $\\{P\\} \\cup \\{Q\\}$), và công thức ở bước 4 đúng với <em>mọi</em> ánh xạ afin kể cả suy biến (như phép chiếu song song).'
    },

    '1.5-u2': {
      title: 'Chứng minh tính bất biến mục tiêu và các công thức đổi thứ tự tỉ số đơn',
      theorem: 'Với $3$ điểm thẳng hàng $M, P, Q$ ($M \\neq Q$), định nghĩa $(MPQ) = k \\iff \\overrightarrow{MP} = k\\overrightarrow{MQ}$. Chứng minh: (a) $k$ độc lập với mục tiêu afin và hướng đường thẳng; (b) $(MQP) = \\frac{1}{k}$, $(QPM) = 1 - k$, $(QMP) = \\frac{1}{1 - k}$, $(PMQ) = \\frac{k}{k - 1}$, $(PQM) = \\frac{k - 1}{k}$ (khi các mẫu khác $0$).',
      method: '<strong>Kỹ thuật quy về một vectơ cơ sở $\\overrightarrow{MQ}$:</strong> Từ giả thiết $\\overrightarrow{MP} = k\\overrightarrow{MQ}$, biểu diễn nốt vectơ còn lại $\\overrightarrow{PQ} = \\overrightarrow{MQ} - \\overrightarrow{MP} = (1 - k)\\overrightarrow{MQ}$ rồi lập tỉ số giữa từng cặp vectơ — cả 5 công thức bật ra tức thì!',
      steps: [
        {
          math: 'Độc lập mục tiêu: đẳng thức $\\overrightarrow{MP} = k\\overrightarrow{MQ}$ thuần túy là đẳng thức vectơ nội tại trong $\\mathbf{V}$. Trong mọi mục tiêu afin, $x_j(P) - x_j(M) = k(x_j(Q) - x_j(M))$ nên tỉ số $\\frac{x_j(P) - x_j(M)}{x_j(Q) - x_j(M)} = k$ (với $x_j(Q) \\neq x_j(M)$) không đổi dù đổi gốc, cơ sở hay đảo hướng trục.',
          why: 'Nếu đảo hướng trục, cả tử và mẫu đều nhân $-1$ nên triệt tiêu dấu.'
        },
        {
          math: 'Từ $\\overrightarrow{MP} = k\\overrightarrow{MQ}$: với $k \\neq 0$ (tức $M \\neq P$), chia cho $k$ được $\\overrightarrow{MQ} = \\frac{1}{k}\\overrightarrow{MP} \\implies (MQP) = \\frac{1}{k}$. Đồng thời chèn $M$: $\\overrightarrow{PQ} = \\overrightarrow{MQ} - \\overrightarrow{MP} = (1 - k)\\overrightarrow{MQ}$.',
          why: 'Nhờ quy luật tổng quát $(XYZ) = \\frac{1}{(XZY)}$, ta chỉ cần tính thêm $(QPM)$ và $(PMQ)$.'
        },
        {
          math: 'Tính $(QPM)$: ta có $\\overrightarrow{QP} = -\\overrightarrow{PQ} = (k - 1)\\overrightarrow{MQ}$ và $\\overrightarrow{QM} = -\\overrightarrow{MQ}$, do đó $\\overrightarrow{QP} = (1 - k)\\overrightarrow{QM} \\implies (QPM) = 1 - k$. Đảo hai điểm sau ($k \\neq 1$, tức $P \\neq Q$) thu được $(QMP) = \\frac{1}{1 - k}$.',
          why: 'Hai dấu trừ ở $(k - 1)$ và $(-\\overrightarrow{MQ})$ gộp lại cho đúng $1 - k$.'
        },
        {
          math: 'Tính $(PMQ)$: vì $\\overrightarrow{PM} = -k\\overrightarrow{MQ}$ và $\\overrightarrow{PQ} = (1 - k)\\overrightarrow{MQ}$, khi $k \\neq 1$ ta có $\\overrightarrow{PM} = \\frac{-k}{1 - k}\\overrightarrow{PQ} = \\frac{k}{k - 1}\\overrightarrow{PQ} \\implies (PMQ) = \\frac{k}{k - 1}$. Đảo hai điểm sau ($k \\neq 0$) thu được $(PQM) = \\frac{k - 1}{k}$.',
          why: 'Kiểm chứng nhanh với trung điểm $M$ ($k = -1$): $(QPM) = 2$, $(PMQ) = \\frac{1}{2}$ (rất chuẩn vì $\\overrightarrow{PM} = \\frac{1}{2}\\overrightarrow{PQ}$!).'
        }
      ],
      examNote: 'Không bao giờ học vẹt mù quáng: chỉ cần nhớ <strong>hai công thức gốc</strong> là đảo đuôi $(MQP) = \\frac{1}{k}$ và đảo đầu – cuối $(QPM) = 1 - k$, sau đó phối hợp chúng hoặc đặt thử trên trục số $M=0, Q=1, P=k$ để kiểm tra 100% không nhầm!'
    },

    '1.5-u3': {
      title: 'Chứng minh đặc trưng tọa độ tỉ cự và tính lồi của đơn hình $m$-chiều',
      theorem: 'Với $m+1$ điểm độc lập $P_0, P_1, \\dots, P_m$, đơn hình $m$-chiều $S(P_0, \\dots, P_m)$ gồm đúng các điểm $M$ có biểu diễn duy nhất $\\overrightarrow{OM} = \\sum_{i=0}^m \\mu_i \\overrightarrow{OP_i}$ ($O$ tùy ý) với $\\sum_{i=0}^m \\mu_i = 1$ và $\\mu_i \\ge 0$ ($\\forall i = 0, \\dots, m$), và $S$ là một tập lồi.',
      method: '<strong>Kỹ thuật kiểm tra tổ hợp lồi của hai điểm:</strong> Chứng minh tính duy nhất của bộ $(\\mu_i)$ bằng cách đổi gốc về $P_0$, sau đó lấy $M, N \\in S$ và kiểm chứng các hệ số mới $\\gamma_i = (1 - t)\\mu_i + t\\nu_i$ bảo toàn nguyên vẹn cả hai ràng buộc $\\ge 0$ và $\\sum = 1$.',
      steps: [
        {
          math: 'Dưới điều kiện $\\sum_{i=0}^m \\mu_i = 1$, chèn $P_0$: $\\overrightarrow{OM} = \\sum_{i=0}^m \\mu_i(\\overrightarrow{OP_0} + \\overrightarrow{P_0P_i}) = \\overrightarrow{OP_0} + \\sum_{i=1}^m \\mu_i\\overrightarrow{P_0P_i} \\iff \\overrightarrow{P_0M} = \\sum_{i=1}^m \\mu_i\\overrightarrow{P_0P_i}$.',
          why: 'Biểu diễn hoàn toàn không phụ thuộc vào cách chọn điểm gốc $O$.'
        },
        {
          math: 'Vì $\\{P_0, \\dots, P_m\\}$ độc lập nên $\\{\\overrightarrow{P_0P_1}, \\dots, \\overrightarrow{P_0P_m}\\}$ độc lập tuyến tính; do đó bộ $(\\mu_1, \\dots, \\mu_m)$ và $\\mu_0 = 1 - \\sum_{i=1}^m \\mu_i$ được xác định duy nhất.',
          why: 'Hơn nữa điều kiện $\\mu_i \\ge 0$ ($i = 0, \\dots, m$) tương đương $\\mu_i \\ge 0$ ($i = 1, \\dots, m$) và $\\sum_{i=1}^m \\mu_i \\le 1$.'
        },
        {
          math: 'Lấy $M, N \\in S$ bất kỳ: $\\overrightarrow{OM} = \\sum_{i=0}^m \\mu_i \\overrightarrow{OP_i}$, $\\overrightarrow{ON} = \\sum_{i=0}^m \\nu_i \\overrightarrow{OP_i}$ ($\\mu_i, \\nu_i \\ge 0$; $\\sum \\mu_i = \\sum \\nu_i = 1$). Với điểm $X$ bất kỳ trên đoạn $MN$ ($t \\in [0, 1]$): $\\overrightarrow{OX} = (1-t)\\overrightarrow{OM} + t\\overrightarrow{ON} = \\sum_{i=0}^m \\gamma_i \\overrightarrow{OP_i}$ với $\\gamma_i = (1-t)\\mu_i + t\\nu_i$.',
          why: 'Biểu diễn $X$ lại theo các đỉnh $\\{P_i\\}$ để kiểm tra tiêu chuẩn thuộc $S$.'
        },
        {
          math: 'Kiểm tra hai điều kiện: (i) Do $1-t \\ge 0, t \\ge 0, \\mu_i \\ge 0, \\nu_i \\ge 0$ nên $\\gamma_i \\ge 0$ ($\\forall i$); (ii) $\\sum_{i=0}^m \\gamma_i = (1-t)\\sum_{i=0}^m \\mu_i + t\\sum_{i=0}^m \\nu_i = (1-t) + t = 1$.',
          why: 'Suy ra $X \\in S$ với mọi $t \\in [0, 1]$, chứng tỏ $S$ là tập lồi (thậm chí là tập lồi nhỏ nhất chứa $\\{P_0, \\dots, P_m\\}$).'
        }
      ],
      examNote: 'Khi giải bài kiểm tra điểm $X$ có thuộc đơn hình $S(P_0, \\dots, P_m)$ không, bẫy lớn nhất là chỉ kiểm tra $\\mu_1, \\dots, \\mu_m \\in [0, 1]$ mà quên kiểm tra $\\mu_0 = 1 - \\sum_{i=1}^m \\mu_i \\ge 0$ (tức tổng $\\le 1$) — nếu bỏ điều kiện tổng $\\le 1$ thì điểm đó thuộc <em>hình hộp</em> $H$ chứ chưa chắc thuộc đơn hình $S$!'
    },

    '1.5-u4': {
      title: 'Chứng minh các đường chéo chính của hình hộp $m$-chiều cắt nhau tại trung điểm',
      theorem: 'Hình hộp $m$-chiều $H = \\left\\{M \\in \\mathbf{A}^n : \\overrightarrow{A_0M} = \\sum_{i=1}^m \\lambda_i \\vec{u}_i,\\; 0 \\le \\lambda_i \\le 1\\right\\}$ ($\\vec{u}_i = \\overrightarrow{A_0A_i}$ độc lập tuyến tính) có đúng $2^m$ đỉnh, và toàn bộ $2^{m-1}$ đường chéo chính (nối hai đỉnh đối diện) đều đi qua tâm $I$ xác định bởi $\\overrightarrow{A_0I} = \\frac{1}{2}\\sum_{i=1}^m \\vec{u}_i$ và nhận $I$ làm trung điểm.',
      method: '<strong>Kỹ thuật mã hóa đỉnh nhị phân:</strong> Gán mỗi đỉnh bằng một dãy bit $\\varepsilon \\in \\{0, 1\\}^m$. Hai đỉnh đối diện chính là hai dãy bù nhau $\\varepsilon$ và $\\mathbf{1} - \\varepsilon$ — khi lấy trung điểm, mọi bit $\\varepsilon_i$ tự triệt tiêu hoàn toàn!',
      steps: [
        {
          math: 'Mỗi đỉnh của $H$ tương ứng với một bộ $\\varepsilon = (\\varepsilon_1, \\dots, \\varepsilon_m) \\in \\{0, 1\\}^m$ qua $\\overrightarrow{A_0V_\\varepsilon} = \\sum_{i=1}^m \\varepsilon_i \\vec{u}_i$.',
          why: 'Vì mỗi $\\varepsilon_i$ có $2$ lựa chọn và $\\{\\vec{u}_i\\}$ độc lập tuyến tính (nên các bộ khác nhau sinh ra các đỉnh phân biệt), hình hộp có đúng $2^m$ đỉnh.'
        },
        {
          math: 'Đỉnh đối diện của $V_\\varepsilon$ là đỉnh $V_{\\bar{\\varepsilon}}$ ứng với bộ bù $\\bar{\\varepsilon} = (1 - \\varepsilon_1, \\dots, 1 - \\varepsilon_m) \\in \\{0, 1\\}^m$ (đảo toàn bộ $0 \\leftrightarrow 1$).',
          why: 'Vì $\\bar{\\bar{\\varepsilon}} = \\varepsilon$ và $\\bar{\\varepsilon} \\neq \\varepsilon$ ($m \\ge 1$), $2^m$ đỉnh ghép đôi thành đúng $2^{m-1}$ cặp đỉnh đối diện (tức $2^{m-1}$ đường chéo chính).'
        },
        {
          math: 'Gọi $M_\\varepsilon$ là trung điểm đoạn $V_\\varepsilon V_{\\bar{\\varepsilon}}$: $\\overrightarrow{A_0M_\\varepsilon} = \\frac{1}{2}(\\overrightarrow{A_0V_\\varepsilon} + \\overrightarrow{A_0V_{\\bar{\\varepsilon}}}) = \\frac{1}{2}\\sum_{i=1}^m \\big(\\varepsilon_i + (1 - \\varepsilon_i)\\big)\\vec{u}_i = \\frac{1}{2}\\sum_{i=1}^m \\vec{u}_i$.',
          why: 'Biến số $\\varepsilon_i$ triệt tiêu sạch sẽ ở mọi tọa độ $i = 1, \\dots, m$!'
        },
        {
          math: 'Đặt $I$ thỏa $\\overrightarrow{A_0I} = \\frac{1}{2}\\sum_{i=1}^m \\vec{u}_i$. Khi đó $M_\\varepsilon = I$ với mọi $\\varepsilon \\in \\{0, 1\\}^m$, và mọi hệ số $\\lambda_i = \\frac{1}{2} \\in [0, 1]$ nên $I \\in H$.',
          why: 'Vậy cả $2^{m-1}$ đường chéo chính đều đồng quy tại $I$ và chia đôi lẫn nhau tại $I$.'
        }
      ],
      examNote: 'Đừng nhầm số đỉnh: $m$-đơn hình có $m + 1$ đỉnh (ví dụ $4$-đơn hình: $5$ đỉnh), còn $m$-hộp có $2^m$ đỉnh (ví dụ $4$-hộp: $16$ đỉnh và $8$ đường chéo chính đồng quy tại tâm!).'
    },

    /* -------------------- §1.6 -------------------- */
    '1.6-u1': {
      title: 'Chứng minh tính duy nhất của ánh xạ liên kết và bảo toàn tâm tỉ cự',
      theorem: 'Nếu $f: \\mathbf{A} \\to \\mathbf{A}\'$ là ánh xạ afin (có điểm $O \\in \\mathbf{A}$ và ánh xạ tuyến tính $\\varphi: \\mathbf{V} \\to \\mathbf{V}\'$ thỏa $\\overrightarrow{f(O)f(M)} = \\varphi(\\overrightarrow{OM})$ $\\forall M$), thì: (a) $\\overrightarrow{f(M)f(N)} = \\varphi(\\overrightarrow{MN})$ với mọi $M, N$ và ánh xạ tuyến tính liên kết $\\varphi$ (cũng ký hiệu $\\bar{f}$ hay $\\vec{f}$) là duy nhất; (b) $f$ bảo toàn tâm tỉ cự và tính thẳng hàng.',
      method: '<strong>Kỹ thuật chèn gốc & tác động tuyến tính:</strong> Dùng Chasles tách $\\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM}$ để chứng minh $\\varphi$ không phụ thuộc gốc $O$ và duy nhất, rồi tác động $\\varphi$ thẳng vào phương trình định nghĩa tâm tỉ cự.',
      steps: [
        {
          math: 'Độc lập gốc $O$: với mọi $M, N \\in \\mathbf{A}$, $\\overrightarrow{f(M)f(N)} = \\overrightarrow{f(O)f(N)} - \\overrightarrow{f(O)f(M)} = \\varphi(\\overrightarrow{ON}) - \\varphi(\\overrightarrow{OM}) = \\varphi(\\overrightarrow{ON} - \\overrightarrow{OM}) = \\varphi(\\overrightarrow{MN})$.',
          why: 'Áp dụng công thức chèn điểm cùng tính chất cộng tính của ánh xạ tuyến tính $\\varphi$.'
        },
        {
          math: 'Tính duy nhất của $\\varphi$: giả sử $\\psi: \\mathbf{V} \\to \\mathbf{V}\'$ cũng là ánh xạ tuyến tính thỏa $\\overrightarrow{f(M)f(N)} = \\psi(\\overrightarrow{MN})$. Với mọi $\\vec{v} \\in \\mathbf{V}$, theo tiên đề (i) dựng $N$ sao cho $\\overrightarrow{ON} = \\vec{v}$ thì $\\psi(\\vec{v}) = \\overrightarrow{f(O)f(N)} = \\varphi(\\vec{v})$.',
          why: 'Do đúng với mọi $\\vec{v} \\in \\mathbf{V}$, suy ra $\\psi = \\varphi$ (ánh xạ liên kết hoàn toàn duy nhất).'
        },
        {
          math: 'Bảo toàn tâm tỉ cự: cho $G$ là tâm tỉ cự của $\\{(P_i, \\lambda_i)\\}_{i=1}^k$ ($\\sum \\lambda_i \\neq 0$), tức $\\sum_{i=1}^k \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$. Tác động $\\varphi$ vào hai vế: $\\vec{0} = \\varphi(\\vec{0}) = \\sum_{i=1}^k \\lambda_i \\varphi(\\overrightarrow{GP_i}) = \\sum_{i=1}^k \\lambda_i \\overrightarrow{f(G)f(P_i)}$.',
          why: 'Vì $\\sum_{i=1}^k \\lambda_i \\neq 0$, suy ra $f(G)$ chính là tâm tỉ cự duy nhất của hệ ảnh $\\{(f(P_i), \\lambda_i)\\}_{i=1}^k$.'
        },
        {
          math: 'Bảo toàn thẳng hàng: nếu $M, P, Q$ thẳng hàng (giả sử $\\overrightarrow{MP} = k\\overrightarrow{MQ}$), tác động $\\varphi$ thu được $\\overrightarrow{f(M)f(P)} = k\\overrightarrow{f(M)f(Q)}$.',
          why: 'Hai vectơ $\\overrightarrow{f(M)f(P)}$ và $\\overrightarrow{f(M)f(Q)}$ phụ thuộc tuyến tính, nên $f(M), f(P), f(Q)$ thẳng hàng (kể cả khi $f(M) = f(Q)$!).'
        }
      ],
      examNote: 'Chú ý sự tinh tế giữa bước 4 và tỉ số đơn: mọi ánh xạ afin đều bảo toàn <em>tính thẳng hàng</em> và <em>tâm tỉ cự</em>, nhưng để bảo toàn tỉ số đơn $(f(M)f(P)f(Q)) = (MPQ)$ thì cần thêm điều kiện $f(M) \\neq f(Q)$ (chắc chắn đúng với phép biến đổi afin song ánh!).'
    },

    '1.6-u2': {
      title: 'Chứng minh phương trình $[x\'] = B[x] + [b]$ và luật đồng dạng khi đổi mục tiêu',
      theorem: 'Trong mục tiêu $\\{E_0; E_1, \\dots, E_n\\}$, mọi ánh xạ afin $f: \\mathbf{A}^n \\to \\mathbf{A}^n$ đều có dạng $[x\'] = B[x] + [b]$ ($B$ là ma trận của $\\varphi$ theo <em>cột</em>, $[b]$ là cột tọa độ $f(E_0)$). Khi đổi sang mục tiêu mới với $[x] = C^*[\\tilde{x}] + [a_0]$, ma trận của $f$ trong mục tiêu mới là $B\' = (C^*)^{-1} B C^*$.',
      method: '<strong>Kỹ thuật thế kép vào phương trình tọa độ:</strong> Chèn $f(E_0)$ để suy ra biểu thức $[x\'] = B[x] + [b]$, sau đó thay đồng thời $[x]$ và $[x\']$ bằng công thức đổi mục tiêu rồi nhân trái với $(C^*)^{-1}$.',
      steps: [
        {
          math: 'Chèn $f(E_0)$: $\\overrightarrow{E_0 f(M)} = \\overrightarrow{E_0 f(E_0)} + \\overrightarrow{f(E_0)f(M)} = \\overrightarrow{E_0 f(E_0)} + \\varphi(\\overrightarrow{E_0 M})$.',
          why: 'Tách chuyển động của điểm $f(M)$ thành độ dời gốc $f(E_0)$ cộng phần tuyến tính $\\varphi$.'
        },
        {
          math: 'Đặt $\\varphi(\\vec{e}_j) = \\sum_{i=1}^n b_{ij}\\vec{e}_i$ ($B = (b_{ij})$ có cột $j$ là tọa độ $\\varphi(\\vec{e}_j)$) và $[b]$ là cột tọa độ của $f(E_0)$. Khi đó $\\varphi\\!\\left(\\sum_{j=1}^n x_j\\vec{e}_j\\right) = \\sum_{i=1}^n \\left(\\sum_{j=1}^n b_{ij}x_j\\right)\\vec{e}_i$, suy ra $x\'_i = \\sum_{j=1}^n b_{ij}x_j + b_i$, tức $[x\'] = B[x] + [b]$.',
          why: 'Cột của $B$ chứa ảnh của vectơ cơ sở nên nhân trực tiếp với cột $[x]$ mà không cần chuyển vị $B$!'
        },
        {
          math: 'Khi đổi sang mục tiêu mới ($[x] = C^*[\\tilde{x}] + [a_0]$ và $[x\'] = C^*[\\tilde{x}\'] + [a_0]$), thay cả hai vào $[x\'] = B[x] + [b]$: $C^*[\\tilde{x}\'] + [a_0] = B(C^*[\\tilde{x}] + [a_0]) + [b]$.',
          why: 'Chuyển $[a_0]$ sang vế phải: $C^*[\\tilde{x}\'] = BC^*[\\tilde{x}] + (B - I)[a_0] + [b]$.'
        },
        {
          math: 'Nhân bên trái hai vế với $(C^*)^{-1}$ (tồn tại vì $\\det C \\neq 0$): $[\\tilde{x}\'] = \\underbrace{(C^*)^{-1} B C^*}_{B\'}[\\tilde{x}] + \\underbrace{(C^*)^{-1}\\big((B - I)[a_0] + [b]\\big)}_{[b\']}$.',
          why: 'So sánh với dạng chuẩn $[\\tilde{x}\'] = B\'[\\tilde{x}] + [b\']$ thu được luật đồng dạng $B\' = (C^*)^{-1} B C^*$.'
        }
      ],
      examNote: 'Hệ quả cực đẹp: $\\det B\' = \\det((C^*)^{-1}) \\det B \\det C^* = \\det B$ (và $\\operatorname{tr}(B\') = \\operatorname{tr}(B)$). Nhớ tránh nhầm thứ tự nghịch đảo thành $C^* B (C^*)^{-1}$!'
    },

    '1.6-u3': {
      title: 'Chứng minh xác định duy nhất ánh xạ afin và tính lũy đẳng của phép chiếu song song',
      theorem: '(a) Cho hệ $n+1$ điểm độc lập $\\{E_0, \\dots, E_n\\}$ và $n+1$ điểm tùy ý $\\{E\'_0, \\dots, E\'_n\\}$ trong $\\mathbf{A}^n$, tồn tại duy nhất ánh xạ afin $f$ sao cho $f(E_i) = E\'_i$ ($\\forall i$); $f$ là phép biến đổi afin $\\iff \\{E\'_0, \\dots, E\'_n\\}$ độc lập. (b) Phép chiếu song song $p$ lên $\\alpha$ theo phương $\\vec{W}$ ($\\mathbf{V} = \\vec{\\alpha} \\oplus \\vec{W}$) là ánh xạ afin thỏa $p^2 = p$, nhưng không phải phép biến đổi afin nếu $\\dim\\alpha < n$.',
      method: '<strong>Kỹ thuật định nghĩa qua ánh xạ tuyến tính liên kết:</strong> Đưa tồn tại/duy nhất của $f$ về định lí cơ sở của đại số tuyến tính; với phép chiếu song song, phân tích tổng trực tiếp $\\mathbf{V} = \\vec{\\alpha} \\oplus \\vec{W}$ để nhận diện $\\bar{p}$ chính là phép chiếu tuyến tính $\\pi$.',
      steps: [
        {
          math: 'Tồn tại (a): vì $\\{\\vec{e}_i = \\overrightarrow{E_0E_i}\\}_{i=1}^n$ là cơ sở của $\\mathbf{V}^n$, tồn tại duy nhất ánh xạ tuyến tính $\\varphi: \\mathbf{V}^n \\to \\mathbf{V}^n$ sao cho $\\varphi(\\vec{e}_i) = \\overrightarrow{E\'_0E\'_i}$. Định nghĩa $f(M)$ duy nhất bởi $\\overrightarrow{E\'_0 f(M)} = \\varphi(\\overrightarrow{E_0 M})$.',
          why: 'Thử lại: $\\overrightarrow{E\'_0 f(E_0)} = \\varphi(\\vec{0}) = \\vec{0} \\implies f(E_0) = E\'_0$, và $\\overrightarrow{E\'_0 f(E_i)} = \\varphi(\\vec{e}_i) = \\overrightarrow{E\'_0E\'_i} \\implies f(E_i) = E\'_i$.'
        },
        {
          math: 'Duy nhất & song ánh: mọi ánh xạ afin $g$ có $g(E_i) = E\'_i$ đều thỏa $\\bar{g}(\\vec{e}_i) = \\overrightarrow{E\'_0E\'_i} = \\varphi(\\vec{e}_i) \\implies \\bar{g} = \\varphi \\implies g = f$. Đồng thời $f$ song ánh $\\iff \\varphi$ song ánh $\\iff \\{\\overrightarrow{E\'_0E\'_i}\\}_{i=1}^n$ độc lập tuyến tính $\\iff \\{E\'_0, \\dots, E\'_n\\}$ độc lập.',
          why: 'Trong trường hợp này, $f$ chính là phép biến đổi afin duy nhất chuyển mục tiêu $\\{E_i\\}$ thành $\\{E\'_i\\}$.'
        },
        {
          math: 'Phép chiếu song song (b): cố định $O \\in \\alpha$. Với mọi $M \\in \\mathbf{A}^n$, phân tích duy nhất $\\overrightarrow{OM} = \\vec{u} + \\vec{w}$ ($\\vec{u} \\in \\vec{\\alpha}, \\vec{w} \\in \\vec{W}$). Giao điểm duy nhất $p(M) = (M + \\vec{W}) \\cap \\alpha$ thỏa $\\overrightarrow{Op(M)} = \\vec{u} = \\pi(\\overrightarrow{OM})$.',
          why: 'Do $\\pi: \\vec{u} + \\vec{w} \\mapsto \\vec{u}$ là ánh xạ tuyến tính (phép chiếu tuyến tính lên $\\vec{\\alpha}$ dọc $\\vec{W}$), suy ra $p$ là ánh xạ afin liên kết với $\\pi$.'
        },
        {
          math: 'Tính lũy đẳng & bẫy suy biến: vì $\\overrightarrow{Op(M)} = \\vec{u} \\in \\vec{\\alpha}$ (phần $\\vec{W}$ bằng $\\vec{0}$), áp dụng $\\pi$ lần nữa được $\\pi(\\pi(\\overrightarrow{OM})) = \\pi(\\vec{u}) = \\vec{u} = \\pi(\\overrightarrow{OM})$, tức $p^2 = p$. Khi $\\dim\\alpha < n$, $\\ker\\pi = \\vec{W} \\neq \\{\\vec{0}\\}$ nên $\\det B = 0$.',
          why: 'Vì không song ánh ($\\det B = 0$), phép chiếu song song thực sự <em>không phải</em> là phép biến đổi afin!'
        }
      ],
      examNote: 'Nếu hỏi "phép chiếu song song có phải ánh xạ afin không?" thì trả lời <strong>ĐÚNG</strong>; nếu hỏi "có phải phép biến đổi afin không?" thì trả lời <strong>SAI</strong> (trừ trường hợp tầm thường $\\alpha = \\mathbf{A}^n$, khi đó $p = \\mathrm{id}$).'
    },

    /* -------------------- §1.7 -------------------- */
    '1.7-u1': {
      title: 'Chứng minh cấu trúc nhóm $\\mathscr{A}^n$ và tính bất biến của tỉ số đơn',
      theorem: 'Tập hợp $\\mathscr{A}^n$ (hay $\\mathrm{GA}(\\mathbf{A}^n)$) gồm tất cả các phép biến đổi afin của $\\mathbf{A}^n$ lập thành một nhóm đối với phép hợp thành; mọi $f \\in \\mathscr{A}^n$ đều bảo toàn tỉ số đơn: $(f(M)f(P)f(Q)) = (MPQ)$.',
      method: '<strong>Kỹ thuật kiểm chứng 4 tiên đề nhóm qua $\\varphi$:</strong> Quy từng tiên đề (đóng kín, kết hợp, đơn vị, nghịch đảo) của ánh xạ điểm về tính chất tương ứng của nhóm tuyến tính tổng quát $\\mathrm{GL}(\\mathbf{V}^n)$, rồi khai thác song ánh khi bảo toàn tỉ số đơn.',
      steps: [
        {
          math: 'Đóng kín & kết hợp: với $f, g \\in \\mathscr{A}^n$ (liên kết $\\varphi, \\psi$ song ánh tuyến tính), ta có $\\overrightarrow{(g\\circ f)(M)(g\\circ f)(N)} = \\psi(\\overrightarrow{f(M)f(N)}) = \\psi(\\varphi(\\overrightarrow{MN})) = (\\psi\\circ\\varphi)(\\overrightarrow{MN})$.',
          why: 'Hợp thành hai song ánh tuyến tính vẫn là song ánh tuyến tính, nên $g\\circ f \\in \\mathscr{A}^n$; phép hợp thành ánh xạ luôn kết hợp.'
        },
        {
          math: 'Đơn vị & nghịch đảo: $\\mathrm{id}_{\\mathbf{A}^n}$ liên kết với $\\mathrm{id}_{\\mathbf{V}^n}$ song ánh nên $\\mathrm{id} \\in \\mathscr{A}^n$. Với $f \\in \\mathscr{A}^n$, $f$ có ánh xạ ngược $f^{-1}$; đặt $M\' = f(M), N\' = f(N)$, tác động $\\varphi^{-1}$ vào $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$ được $\\overrightarrow{f^{-1}(M\')f^{-1}(N\')} = \\varphi^{-1}(\\overrightarrow{M\'N\'})$.',
          why: 'Vì $\\varphi^{-1}$ cũng là song ánh tuyến tính, suy ra $f^{-1} \\in \\mathscr{A}^n$. Hoàn tất chứng minh $(\\mathscr{A}^n, \\circ)$ là nhóm!'
        },
        {
          math: 'Bảo toàn tỉ số đơn: cho $M, P, Q$ thẳng hàng ($M \\neq Q$) có $(MPQ) = k$, tức $\\overrightarrow{MP} = k\\overrightarrow{MQ}$. Tác động $\\varphi$ vào hai vế: $\\overrightarrow{f(M)f(P)} = \\varphi(\\overrightarrow{MP}) = k\\varphi(\\overrightarrow{MQ}) = k\\overrightarrow{f(M)f(Q)}$.',
          why: 'Phản ánh trực tiếp tính thuần nhất (bảo toàn nhân vô hướng) của ánh xạ tuyến tính $\\varphi$.'
        },
        {
          math: 'Vì $f \\in \\mathscr{A}^n$ là đơn ánh nên $M \\neq Q \\implies f(M) \\neq f(Q)$, bảo đảm tỉ số đơn $(f(M)f(P)f(Q))$ hoàn toàn xác định và bằng đúng $k = (MPQ)$.',
          why: 'Hệ quả tức thì: $f$ bảo toàn trung điểm ($k = -1$), trọng tâm, $m$-phẳng, song song, $m$-đơn hình và $m$-hộp!'
        }
      ],
      examNote: 'Theo tinh thần Erlangen: nhóm phép biến đổi càng <em>lớn</em> thì số tính chất bất biến càng <em>ít</em>! Phép biến đổi afin không bảo toàn khoảng cách, góc vuông hay đường tròn — mọi elip đều tương đương afin với đường tròn.'
    },

    '1.7-u2': {
      title: 'Chứng minh Định lí Ménélaus và Định lí Céva bằng mục tiêu afin',
      theorem: 'Cho $\\triangle ABC$ và ba điểm $A\' \\in BC$, $B\' \\in CA$, $C\' \\in AB$ (không trùng đỉnh), đặt $p = (A\'BC), q = (B\'CA), r = (C\'AB)$. Khi đó: (1) (Ménélaus) $A\', B\', C\'$ thẳng hàng $\\iff pqr = +1$; (2) (Céva) $AA\', BB\', CC\'$ đồng quy hoặc đôi một song song $\\iff pqr = -1$.',
      method: '<strong>Kỹ thuật chuẩn hóa mục tiêu tam giác $\\{A; B, C\\}$:</strong> Do tỉ số đơn, thẳng hàng và đồng quy đều là bất biến afin, ta chọn luôn $\\{A; B, C\\}$ làm mục tiêu để $A(0,0), B(1,0), C(0,1)$ mà <em>không mất tính tổng quát</em>, rồi tính hai định thức cấp $3$ cực gọn!',
      steps: [
        {
          math: 'Trong mục tiêu $\\{A; B, C\\}$ có $A(0,0), B(1,0), C(0,1)$. Từ $A\'$ khác $B, C$ suy ra $p \\neq 0, 1$; giải $\\overrightarrow{A\'B} = p\\overrightarrow{A\'C} \\iff (1 - x_1, -x_2) = p(-x_1, 1 - x_2)$ được $A\'\\!\\left(\\frac{1}{1-p}, \\frac{-p}{1-p}\\right)$. Tương tự $B\'\\!\\left(0, \\frac{1}{1-q}\\right)$ và $C\'\\!\\left(\\frac{-r}{1-r}, 0\\right)$ ($q, r \\neq 0, 1$).',
          why: 'Kiểm chứng nhanh với trung điểm ($p = q = r = -1$): $A\'(\\frac{1}{2}, \\frac{1}{2}), B\'(0, \\frac{1}{2}), C\'(\\frac{1}{2}, 0)$ — khớp hoàn toàn!'
        },
        {
          math: 'Ménélaus: theo tiêu chuẩn định thức cấp $3$ (§1.1), $A\', B\', C\'$ thẳng hàng $\\iff \\det\\begin{pmatrix} \\frac{1}{1-p} & \\frac{-p}{1-p} & 1 \\\\ 0 & \\frac{1}{1-q} & 1 \\\\ \\frac{-r}{1-r} & 0 & 1 \\end{pmatrix} = 0$. Nhân các hàng lần lượt với $(1-p), (1-q), (1-r) \\neq 0$: $\\det\\begin{pmatrix} 1 & -p & 1-p \\\\ 0 & 1 & 1-q \\\\ -r & 0 & 1-r \\end{pmatrix} = 0$.',
          why: 'Khử mẫu bằng cách nhân từng hàng với các thừa số khác $0$ không làm thay đổi điều kiện định thức bằng $0$.'
        },
        {
          math: 'Lấy cột $3$ trừ tổng hai cột đầu ($c_3 \\leftarrow c_3 - c_1 - c_2$): $\\det\\begin{pmatrix} 1 & -p & 0 \\\\ 0 & 1 & -q \\\\ -r & 0 & 1 \\end{pmatrix} = 1(1) + p(-qr) = 1 - pqr$.',
          why: 'Vậy $A\', B\', C\'$ thẳng hàng $\\iff 1 - pqr = 0 \\iff pqr = +1$.'
        },
        {
          math: 'Céva: lập phương trình $3$ đường thẳng phân biệt $AA\': px_1 + x_2 = 0$; $BB\': x_1 + (1-q)x_2 - 1 = 0$; $CC\': (1-r)x_1 - rx_2 + r = 0$. Ba đường này đồng quy hoặc đôi một song song $\\iff D = \\det\\begin{pmatrix} p & 1 & 0 \\\\ 1 & 1-q & -1 \\\\ 1-r & -r & r \\end{pmatrix} = 0$.',
          why: 'Ba đường đôi một phân biệt (do $A\', B\', C\'$ không trùng đỉnh), nên phụ thuộc tuyến tính của $3$ phương trình tương đương đúng với việc chúng đồng quy hoặc đôi một song song.'
        },
        {
          math: 'Thực hiện phép biến đổi hàng $h_3 \\leftarrow h_3 + rh_2$ được $h_3 = (1,\\; -qr,\\; 0)$. Khai triển Laplace theo cột $3$: $D = (-1)^{2+3}(-1)\\det\\begin{pmatrix} p & 1 \\\\ 1 & -qr \\end{pmatrix} = -pqr - 1 = -(pqr + 1)$.',
          why: 'Do đó $D = 0 \\iff pqr = -1$! (Lưu ý: hệ số của $x_1$ ở hàng $h_3$ mới là $1 \\neq 0$, bảo đảm không suy biến.)'
        }
      ],
      examNote: 'Điểm cộng tuyệt đối khi chứng minh Céva theo lối tọa độ: nhớ nhắc cả hai trường hợp "$AA\', BB\', CC\'$ đồng quy <strong>hoặc đôi một song song</strong>", vì trong $\\mathbf{A}^2$ ba đường song song cũng làm định thức hệ số bằng $0$!'
    },

    '1.7-u3': {
      title: 'Giải thích quy luật dấu $+1$ (Ménélaus) vs $-1$ (Céva) và bẫy đảo kí hiệu',
      theorem: 'Theo đúng quy ước tỉ số đơn $(A\'BC) = \\frac{\\overline{A\'B}}{\\overline{A\'C}}$ của giáo trình Nguyễn Mộng Hy, tích vòng $(A\'BC)(B\'CA)(C\'AB)$ bằng $+1$ trong Ménélaus và $-1$ trong Céva; trong khi kí hiệu THPT $\\frac{\\overline{BA\'}}{\\overline{A\'C}}$ lại cho dấu ngược lại ($-1$ cho Ménélaus, $+1$ cho Céva).',
      method: '<strong>Kỹ thuật đếm tính chẵn lẻ của điểm chia trong:</strong> Phân tích dấu của từng tỉ số đơn dựa trên vị trí trong/ngoài cạnh tam giác, sau đó đối chiếu hệ số $(-1)^3 = -1$ khi đảo thứ tự điểm đầu – giữa.',
      steps: [
        {
          math: 'Với $A\' \\in BC \\setminus \\{B, C\\}$: $(A\'BC) < 0 \\iff \\overrightarrow{A\'B}, \\overrightarrow{A\'C}$ ngược hướng $\\iff A\'$ nằm <em>trong</em> đoạn $BC$; ngược lại $(A\'BC) > 0 \\iff A\'$ nằm <em>ngoài</em> đoạn $BC$.',
          why: 'Tương tự cho $(B\'CA)$ và $(C\'AB)$: dấu của tích ba tỉ số đơn chỉ phụ thuộc vào số lượng điểm chia trong là chẵn hay lẻ!'
        },
        {
          math: 'Trường hợp Ménélaus (đường thẳng $d$ không đi qua đỉnh): $d$ chia mặt phẳng thành $2$ nửa mặt phẳng. Ba đỉnh $A, B, C$ chỉ có hai kiểu phân bố: (i) cả $3$ đỉnh cùng phía ($0$ điểm chia trong $\\implies (+)(+)(+) = +1$), hoặc (ii) $2$ đỉnh một phía và $1$ đỉnh phía kia ($2$ điểm chia trong $\\implies (-)(-)(+) = +1$).',
          why: 'Số điểm chia trong luôn <em>chẵn</em> ($0$ hoặc $2$), nên tích Ménélaus luôn mang dấu $+1$!'
        },
        {
          math: 'Trường hợp Céva (đồng quy tại $I$): nếu $I$ ở miền trong tam giác thì cả $3$ điểm $A\', B\', C\'$ đều chia trong ($3$ dấu âm $\\implies (-)(-)(-) = -1$); nếu $I$ ở miền ngoài (hoặc $3$ đường song song) thì có đúng $1$ điểm chia trong và $2$ điểm chia ngoài ($1$ dấu âm $\\implies (-)(+)(+) = -1$).',
          why: 'Số điểm chia trong luôn <em>lẻ</em> ($1$ hoặc $3$), nên tích Céva luôn mang dấu $-1$!'
        },
        {
          math: 'Đổi sang quy ước THPT: vì $\\frac{\\overline{BA\'}}{\\overline{A\'C}} = -\\frac{\\overline{A\'B}}{\\overline{A\'C}} = -(A\'BC)$, nên $\\frac{\\overline{BA\'}}{\\overline{A\'C}}\\cdot\\frac{\\overline{CB\'}}{\\overline{B\'A}}\\cdot\\frac{\\overline{AC\'}}{\\overline{C\'B}} = (-1)^3 (A\'BC)(B\'CA)(C\'AB)$.',
          why: 'Nhân thừa số $(-1)^3 = -1$ làm lật ngược hoàn toàn dấu vế phải: Ménélaus thành $-1$ và Céva thành $+1$!'
        }
      ],
      examNote: 'Mẹo thử dấu 2 giây trong phòng thi: chọn ngay <em>ba trung điểm</em> $A\', B\', C\'$ (tức $3$ đường trung tuyến đồng quy — Céva!). Theo quy ước $(A\'BC) = -1$, tích $(-1)(-1)(-1) = -1$ $\\Rightarrow$ Céva $= -1$ và Ménélaus $= +1$!'
    },

    /* -------------------- §1.8 -------------------- */
    '1.8-u1': {
      title: 'Chứng minh dạng ma trận đối xứng $\\tilde{X}^* \\tilde{A} \\tilde{X} = 0$ của siêu mặt bậc hai',
      theorem: 'Mọi phương trình bậc hai tổng quát $\\sum_{i,j=1}^n b_{ij}x_ix_j + \\sum_{i=1}^n c_ix_i + a_0 = 0$ trong $\\mathbf{A}^n$ đều viết được duy nhất thành $[x]^* A [x] + 2[a]^*[x] + a_0 = 0$, và thu gọn thành $\\tilde{X}^* \\tilde{A} \\tilde{X} = 0$ với $\\tilde{X} = \\begin{pmatrix} [x] \\\\ 1 \\end{pmatrix}$ và ma trận khối đối xứng cấp $(n+1)$ là $\\tilde{A} = \\begin{pmatrix} A & [a] \\\\ [a]^* & a_0 \\end{pmatrix}$.',
      method: '<strong>Kỹ thuật đối xứng hóa và thuần nhất hóa khối:</strong> Trung bình hóa các cặp hệ số $(b_{ij}, b_{ji})$ để ép $A$ đối xứng, đặt thừa số $2$ trước phần bậc nhất, rồi nhân trực tiếp ma trận khối cỡ $(n+1)\\times(n+1)$.',
      steps: [
        {
          math: 'Đối xứng hóa phần bậc hai: đặt $a_{ij} = \\frac{b_{ij} + b_{ji}}{2}$ ($1 \\le i, j \\le n$). Khi đó $a_{ii} = b_{ii}$, $a_{ij} = a_{ji}$ (tức $A^* = A$), và với mọi $i < j$ có $a_{ij}x_ix_j + a_{ji}x_jx_i = (b_{ij} + b_{ji})x_ix_j = b_{ij}x_ix_j + b_{ji}x_jx_i$.',
          why: 'Nhờ $x_ix_j = x_jx_i$, tổng $\\sum_{i,j=1}^n b_{ij}x_ix_j = \\sum_{i,j=1}^n a_{ij}x_ix_j = [x]^* A [x]$ (nên $a_{ij}$ bằng một nửa hệ số gom của $x_ix_j$!).'
        },
        {
          math: 'Biểu diễn phần bậc nhất: đặt $a_i = \\frac{c_i}{2}$ và lập vectơ cột $[a] = (a_1, \\dots, a_n)^*$. Ta có $\\sum_{i=1}^n c_ix_i = 2\\sum_{i=1}^n a_ix_i = 2[a]^*[x]$, đưa phương trình về $[x]^* A [x] + 2[a]^*[x] + a_0 = 0$.',
          why: 'Số $2$ tách sẵn giúp các đạo hàm riêng và phương trình tâm, tiếp diện, siêu phẳng kính triệt tiêu sạch hệ số $2$!'
        },
        {
          math: 'Đặt $\\tilde{X} = \\begin{pmatrix} [x] \\\\ 1 \\end{pmatrix}$ và $\\tilde{A} = \\begin{pmatrix} A & [a] \\\\ [a]^* & a_0 \\end{pmatrix}$. Nhân ma trận khối: $\\tilde{X}^* \\tilde{A} \\tilde{X} = \\begin{pmatrix} [x]^* & 1 \\end{pmatrix}\\begin{pmatrix} A[x] + [a] \\\\ [a]^*[x] + a_0 \\end{pmatrix} = [x]^*A[x] + [x]^*[a] + [a]^*[x] + a_0$.',
          why: 'Tách rõ phần bậc hai, hai số hạng chéo bậc nhất và hằng số $a_0$.'
        },
        {
          math: 'Vì $[x]^*[a]$ là ma trận cỡ $1 \\times 1$ (một số thực) nên $[x]^*[a] = ([x]^*[a])^* = [a]^*[x]$, suy ra $\\tilde{X}^* \\tilde{A} \\tilde{X} = [x]^* A [x] + 2[a]^*[x] + a_0 = 0$. Đồng thời $\\tilde{A}^* = \\begin{pmatrix} A^* & [a] \\\\ [a]^* & a_0 \\end{pmatrix} = \\tilde{A}$.',
          why: 'Ma trận mở rộng $\\tilde{A}$ hoàn toàn đối xứng cấp $(n+1)$ (thường viết tương đương $\\tilde{X}^T \\tilde{A} \\tilde{X} = 0$ trong tài liệu đại số).'
        }
      ],
      examNote: 'Lưu ý kí hiệu chuyển vị: giáo trình Nguyễn Mộng Hy viết $[x]^*$, $\\tilde{X}^*$ tương đương hoàn toàn với $[x]^T$, $\\tilde{X}^T$ trên trường thực $\\mathbb{R}$. Quy tắc vàng đọc ma trận: giữ nguyên $a_{ii}$, <strong>chia đôi</strong> mọi hệ số chéo $x_ix_j$ ($i \\neq j$) và mọi hệ số bậc nhất $x_i$!'
    },

    '1.8-u2': {
      title: 'Chứng minh đặc trưng tâm, điểm kì dị, phương tiệm cận và siêu phẳng kính',
      theorem: 'Với siêu mặt bậc hai $(S): F([x]) = [x]^* A [x] + 2[a]^*[x] + a_0 = 0$ ($A^* = A$): phương trình xác định tâm $I([x_0])$ là $A[x_0] + [a] = [0]$; điểm kì dị là tâm nằm trên $(S)$ ($F([x_0]) = [a]^*[x_0] + a_0 = 0$); phương tiệm cận thỏa $[c]^* A [c] = 0$; và siêu phẳng kính liên hợp với $\\vec{c}$ (khi $[c]^*A[c] \\neq 0$) là $[c]^*(A[x] + [a]) = 0$.',
      method: '<strong>Kỹ thuật tịnh tiến gốc & xét giao tuyến đường thẳng:</strong> Khai triển $F([x_0] + t[c])$ thành tam thức bậc hai theo $t$ — cả bốn khái niệm trụ cột của §8 (tâm, điểm kì dị, phương tiệm cận, siêu phẳng kính) cùng hiện ra trong một dòng duy nhất!',
      steps: [
        {
          math: 'Với điểm $I([x_0])$ và hướng $\\vec{c}([c]) \\neq \\vec{0}$, thay $[x] = [x_0] + t[c]$ vào $F([x])$ và dùng $A^* = A$ (nên $[x_0]^*A[c] = [c]^*A[x_0]$): $F([x_0] + t[c]) = ([c]^*A[c])t^2 + 2[c]^*(A[x_0] + [a])t + F([x_0])$.',
          why: 'Một phương trình bậc hai theo $t$ kiểm soát toàn bộ vị trí tương đối giữa đường thẳng $d = I + \\operatorname{span}\\{\\vec{c}\\}$ và siêu mặt $(S)$!'
        },
        {
          math: 'Tịnh tiến gốc về $I$ ($[x] = [x_0] + [x\']$, tức $t = 1, [c] = [x\']$): $F([x_0] + [x\']) = [x\']^*A[x\'] + 2(A[x_0] + [a])^*[x\'] + F([x_0])$. Phép đối xứng tâm $[x\'] \\mapsto -[x\']$ giữ nguyên dạng phương trình khi phần bậc nhất triệt tiêu: $A[x_0] + [a] = [0]$.',
          why: 'Đó chính là hệ phương trình xác định tâm $I([x_0])$ (tâm duy nhất $\\iff \\det A \\neq 0$).'
        },
        {
          math: 'Khi $I$ là tâm ($A[x_0] = -[a]$), phương trình tại gốc $I$ rút còn $[x\']^*A[x\'] + F([x_0]) = 0$, và $F([x_0]) = [x_0]^*(A[x_0] + [a]) + [a]^*[x_0] + a_0 = [a]^*[x_0] + a_0$.',
          why: 'Nếu $F([x_0]) = 0$ thì $I \\in (S)$ và phương trình trở thành thuần nhất $[x\']^*A[x\'] = 0$ (chỉ gồm các đường thẳng qua $I$ — nón/cặp phẳng suy biến): $I$ là điểm kì dị!'
        },
        {
          math: 'Trong tam thức ở bước 1: (i) bậc của phương trình hạ xuống $\\le 1$ (đường thẳng không cắt đủ $2$ điểm, kể cả bội/ảo) $\\iff [c]^*A[c] = 0$ (định nghĩa phương tiệm cận); (ii) khi $[c]^*A[c] \\neq 0$, theo Viète $t_1 + t_2 = 0$ ($I$ là trung điểm dây cung) $\\iff [c]^*(A[x_0] + [a]) = 0$.',
          why: 'Vậy quỹ tích trung điểm các dây cung có phương $\\vec{c}$ nằm trên siêu phẳng kính $[c]^*(A[x] + [a]) = 0$ (luôn đi qua mọi tâm của $(S)$!).'
        }
      ],
      examNote: 'Nếu giải hệ tìm tâm mà có $I([x_0])$, mẹo kiểm tra cực nhanh điểm kì dị là thế vào biểu thức rút gọn $[a]^*[x_0] + a_0$ thay vì tính lại toàn bộ $F([x_0])$! Và nhớ siêu phẳng kính suy biến không xác định nếu $A[c] = [0]$.'
    },

    '1.8-u3': {
      title: 'Chứng minh định lí quy về 3 dạng chuẩn tắc afin (Sylvester & Lagrange)',
      theorem: 'Bằng một phép đổi mục tiêu afin thích hợp, mọi siêu mặt bậc hai $(S): [x]^*A[x] + 2[a]^*[x] + a_0 = 0$ trong $\\mathbf{A}^n$ ($r = \\operatorname{rank}(A)$) đều đưa được về đúng một trong $3$ dạng chuẩn tắc: (I) $-\\sum_{i=1}^k y_i^2 + \\sum_{j=k+1}^r y_j^2 = 1$ ($0 \\le k \\le r$); (II) $-\\sum_{i=1}^k y_i^2 + \\sum_{j=k+1}^r y_j^2 = 0$ ($0 \\le k \\le \\frac{r}{2}$); (III) $-\\sum_{i=1}^k y_i^2 + \\sum_{j=k+1}^r y_j^2 = 2y_{r+1}$ ($0 \\le k \\le \\frac{r}{2}, r < n$).',
      method: '<strong>Kỹ thuật rút gọn 3 tầng khả nghịch:</strong> (1) Đưa phần bậc hai về dạng chuẩn tắc $\\sum_{i=1}^r \\varepsilon_i u_i^2$ (Lagrange/Sylvester); (2) Hoàn thành bình phương khử hết bậc nhất của $u_1, \\dots, u_r$; (3) Xử lí tuyến tính phần còn lại và hệ số tự do, cuối cùng chuẩn hóa phạm vi chỉ số $k$.',
      steps: [
        {
          math: 'Tầng 1 (chéo hóa & co giãn): theo định lí đưa dạng toàn phương về dạng chính tắc (thuật toán Lagrange), tồn tại phép đổi cơ sở tuyến tính khả nghịch đưa $[x]^*A[x]$ về $\\sum_{i=1}^r \\varepsilon_i u_i^2$ ($\\varepsilon_i \\in \\{+1, -1\\}$, $r = \\operatorname{rank}(A)$).',
          why: 'Số dấu trừ $k$ và số dấu cộng $r - k$ bất biến qua mọi phép biến đổi afin không suy biến theo luật quán tính Sylvester (đến thứ tự hoặc đổi dấu toàn bộ khi nhân phương trình với $-1$).'
        },
        {
          math: 'Tầng 2 (hoàn thành bình phương): viết lại phương trình là $\\sum_{i=1}^r (\\varepsilon_i u_i^2 + 2d_i u_i) + 2\\sum_{j=r+1}^n d_j u_j + c = 0$. Với $i = 1, \\dots, r$, dùng $\\varepsilon_i^2 = 1$: $\\varepsilon_i u_i^2 + 2d_i u_i = \\varepsilon_i(u_i + \\varepsilon_i d_i)^2 - \\varepsilon_i d_i^2$.',
          why: 'Thực hiện phép tịnh tiến khả nghịch $v_i = u_i + \\varepsilon_i d_i$ ($i \\le r$) và gom hằng số vào $c\'$, ta khử sạch mọi số hạng bậc nhất của $v_1, \\dots, v_r$: $\\sum_{i=1}^r \\varepsilon_i v_i^2 + 2\\sum_{j=r+1}^n d_j u_j + c\' = 0$.'
        },
        {
          math: 'Tầng 3a (nếu tồn tại $d_m \\neq 0$ với $m > r$): giữ nguyên $v_1, \\dots, v_r$ và các $u_j$ ($j \\neq m$), thay $u_m$ bằng $v_{r+1} = -\\sum_{j=r+1}^n d_j u_j - \\frac{c\'}{2}$ (định thức Jacobi $= -d_m \\neq 0$, khả nghịch!). Thu được $\\sum_{i=1}^r \\varepsilon_i v_i^2 = 2v_{r+1}$.',
          why: 'Nếu số dấu âm $> r/2$, nhân hai vế với $-1$ rồi đổi $y_{r+1} = -v_{r+1}$ để ép $0 \\le k \\le \\frac{r}{2}$ — chính là <strong>Dạng (III)</strong> (vô tâm)!'
        },
        {
          math: 'Tầng 3b (nếu mọi $d_j = 0$ với $j > r$): phương trình còn $\\sum_{i=1}^r \\varepsilon_i v_i^2 = -c\'$. Nếu $c\' = 0$, nhân $-1$ nếu cần để ép $0 \\le k \\le \\frac{r}{2}$ $\\implies$ <strong>Dạng (II)</strong> (suy biến). Nếu $c\' \\neq 0$, chia cho $-c\'$ và đặt $y_i = \\frac{v_i}{\\sqrt{|c\'|}}$ $\\implies$ <strong>Dạng (I)</strong> (có tâm $\\notin (S)$).',
          why: 'Ở Dạng (I) không được nhân $-1$ vì vế phải cố định là $+1$, do đó $0 \\le k \\le r$ (phân biệt rõ elip thực $k = 0$ và elip ảo $k = 2$!).'
        }
      ],
      examNote: 'Khi đếm loại đường bậc hai trong $\\mathbf{A}^2$ (đúng $9$ loại) và mặt bậc hai trong $\\mathbf{A}^3$ (đúng $17$ loại), chỉ cần chạy qua mọi bộ $(r, k)$ hợp lệ của $3$ dạng: lưu ý khi $r = n$ thì <em>không</em> thể xảy ra Dạng (III) vì hết biến $y_{r+1}$!'
    },

    '1.8-u4': {
      title: 'Chứng minh paraboloit hypebolic và hypeboloit một tầng là hai mặt kẻ kép',
      theorem: 'Trong $\\mathbf{A}^3$, cả mặt paraboloit hypebolic $(P): x_1^2 - x_2^2 = 2x_3$ lẫn mặt hypeboloit một tầng $(H): x_1^2 + x_2^2 - x_3^2 = 1$ đều chứa đúng hai họ đường sinh thẳng phủ kín mặt: qua mỗi điểm bất kỳ thuộc mặt đi qua đúng một đường thẳng thuộc mỗi họ.',
      method: '<strong>Kỹ thuật tách nhân tử hiệu hai bình phương:</strong> Biến đổi phương trình thành dạng tích $P_1 P_2 = Q_1 Q_2$, rồi lập hai hệ phương trình bậc nhất theo tham số tỉ lệ sao cho hễ nhân chéo (hoặc xét trường hợp suy biến tham số bằng $0$) đều khôi phục nguyên vẹn mặt ban đầu.',
      steps: [
        {
          math: 'Mặt yên ngựa $(P)$: viết lại $(x_1 - x_2)(x_1 + x_2) = 2x_3$. Với mọi $t, s \\in \\mathbb{R}$, xét hai họ: $d_t: \\begin{cases} x_1 - x_2 = 2t \\\\ t(x_1 + x_2) = x_3 \\end{cases}$ và $\\delta_s: \\begin{cases} x_1 + x_2 = 2s \\\\ s(x_1 - x_2) = x_3 \\end{cases}$.',
          why: 'Mỗi hệ có ma trận hệ số cỡ $2 \\times 3$ chứa định thức con cấp $2$ bằng $-1 \\neq 0$ (cột $1, 3$) với mọi $t, s \\in \\mathbb{R}$, nên luôn là một đường thẳng thực sự!'
        },
        {
          math: 'Phủ kín & duy nhất trên $(P)$: mọi điểm của $d_t$ thỏa $x_1^2 - x_2^2 = (2t)(x_1 + x_2) = 2x_3 \\implies d_t \\subset (P)$. Ngược lại, với mọi $M(x_1, x_2, x_3) \\in (P)$, chọn duy nhất $t = \\frac{x_1 - x_2}{2}$ thì $t(x_1 + x_2) = \\frac{x_1^2 - x_2^2}{2} = x_3 \\implies M \\in d_t$. Hoàn toàn tương tự cho $\\delta_s$.',
          why: 'Hai họ khác hẳn nhau vì VTCP của $d_t$ là $(1, 1, 2t)$ còn VTCP của $\\delta_s$ là $(1, -1, 2s)$, không bao giờ tỉ lệ!'
        },
        {
          math: 'Mặt hypeboloit một tầng $(H)$: chuyển vế thành $(x_1 - x_3)(x_1 + x_3) = (1 - x_2)(1 + x_2)$. Với mọi cặp $(u, v) \\neq (0, 0)$ (xét theo tỉ lệ $(u : v)$), lập: $L_{u,v}: \\begin{cases} u(x_1 - x_3) = v(1 - x_2) \\\\ v(x_1 + x_3) = u(1 + x_2) \\end{cases}$ và $L\'_{u,v}: \\begin{cases} u(x_1 - x_3) = v(1 + x_2) \\\\ v(x_1 + x_3) = u(1 - x_2) \\end{cases}$.',
          why: 'Dùng cặp thuần nhất $(u, v) \\neq (0, 0)$ tránh bỏ sót đường sinh khi mẫu số bằng $0$! Định thức con cột $(1, 2)$ của $L_{u,v}$ là $-u^2 - v^2 \\neq 0$ (và của $L\'_{u,v}$ là $u^2 + v^2 \\neq 0$), bảo đảm mọi hệ đều là một đường thẳng.'
        },
        {
          math: 'Kiểm chứng $L_{u,v} \\subset (H)$ và duy nhất: nếu $uv \\neq 0$, nhân hai phương trình rồi chia $uv$ ra đúng $(H)$; nếu $u = 0$ được $x_2 = 1, x_1 + x_3 = 0 \\subset (H)$; nếu $v = 0$ được $x_1 = x_3, x_2 = -1 \\subset (H)$. Qua mỗi $M \\in (H)$: nếu $(1 - x_2, x_1 - x_3) \\neq (0, 0)$ thì $(u : v) = (1 - x_2 : x_1 - x_3)$ duy nhất; nếu cả hai bằng $0$ thì phương trình $2$ ép $(u : v) = (x_1 : 1)$ duy nhất!',
          why: 'Lập luận tương tự cho họ $L\'_{u,v}$: qua mọi điểm của $(H)$ luôn có đúng một đường sinh của mỗi họ.'
        }
      ],
      examNote: 'Khi làm bài viết đường sinh thẳng qua một điểm $M_0$ cho trước trên mặt kẻ, chỉ cần thế tọa độ $M_0$ vào hai họ đã tách nhân tử (dạng thuần nhất $(u, v)$ cho hypeboloit để không sót trường hợp $u = 0$ hay $v = 0$!) — sẽ nhận ngay đúng hai đường thẳng trong 30 giây.'
    }
  };

  Object.keys(p).forEach(function (k) { window.AfinApp.SELF_STUDY_PROOFS[k] = p[k]; });
})();
