window.AfinApp = window.AfinApp || {};

window.AfinApp.CHAPTER1 = {
  id: 'ch1',
  title: 'Chương I: Không gian Afin và Hình học Afin',
  subtitle: 'Tiên đề afin, mục tiêu, phẳng, tâm tỉ cự, tập lồi, phép biến đổi afin & siêu mặt bậc hai',
  color: 'cyan',
  sections: [
    {
      id: '1.1',
      code: '§1',
      title: 'Không gian afin & Hệ điểm độc lập',
      summary: 'Hệ tiên đề xây dựng không gian afin n-chiều, các tính chất vectơ cơ bản, định nghĩa hệ điểm độc lập và tiêu chuẩn định thức cấp n+1.',
      keyTakeaways: [
        'Không gian afin (A, f, V) gắn mỗi cặp điểm (M, N) với vectơ MN thuộc V thỏa mãn 2 tiên đề (dựng điểm duy nhất và hệ thức Chasles).',
        'Trong không gian afin $n$-chiều $\\mathbf{A}^n$, số điểm tối đa của một hệ điểm độc lập là $n + 1$.',
        '$n + 1$ điểm trong $\\mathbf{A}^n$ độc lập khi và chỉ khi định thức ma trận tọa độ bổ sung cột $1$ ở cuối khác $0$.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Định nghĩa Không gian afin',
          content: '<p>Cho tập hợp $\\mathbf{A} \\neq \\varnothing$ (các phần tử gọi là <em>điểm</em>), $\\mathbf{V}$ là một không gian vectơ trên trường $\\mathbf{K}$ (thường là $\\mathbf{R}$ hoặc $\\mathbf{C}$) và ánh xạ $f: \\mathbf{A} \\times \\mathbf{A} \\rightarrow \\mathbf{V}$ ký hiệu $f(M, N) = \\overrightarrow{MN}$.</p><p>Bộ ba $(\\mathbf{A}, f, \\mathbf{V})$ được gọi là một <strong>không gian afin</strong> liên kết với không gian vectơ $\\mathbf{V}$ (ký hiệu $\\overline{\\mathbf{A}} = \\mathbf{V}$, gọi là <em>nền</em> của $\\mathbf{A}$) nếu thỏa mãn hai tiên đề:</p><ul><li><strong>Tiên đề (i):</strong> $\\forall M \\in \\mathbf{A}, \\forall \\vec{u} \\in \\mathbf{V}$, có <em>duy nhất</em> điểm $N \\in \\mathbf{A}$ sao cho $\\overrightarrow{MN} = \\vec{u}$.</li><li><strong>Tiên đề (ii) (Hệ thức Chasles):</strong> $\\forall M, N, P \\in \\mathbf{A}$, ta luôn có $\\overrightarrow{MN} + \\overrightarrow{NP} = \\overrightarrow{MP}$.</li></ul><p>Nếu $\\dim \\mathbf{V} = n$ thì $\\mathbf{A}$ gọi là không gian afin $n$-chiều, ký hiệu $\\dim \\mathbf{A} = n$ hay $\\mathbf{A}^n$.</p>'
        },
        {
          type: 'theorem',
          title: 'Các tính chất sơ cấp của không gian afin',
          content: '<p>Từ hai tiên đề trên, với mọi điểm $M, N, A, B, C, D, O \\in \\mathbf{A}$, ta có các đồng nhất thức:</p><ul><li>a) $\\overrightarrow{MM} = \\vec{0}$;</li><li>b) $\\overrightarrow{MN} = \\vec{0} \\iff M \\equiv N$;</li><li>c) $\\overrightarrow{MN} = -\\overrightarrow{NM}$;</li><li>d) $\\overrightarrow{AB} = \\overrightarrow{CD} \\iff \\overrightarrow{AC} = \\overrightarrow{BD}$ (quy tắc hình bình hành);</li><li>e) $\\overrightarrow{AB} = \\overrightarrow{OB} - \\overrightarrow{OA}$.</li></ul>',
          proof: '<p>a) Theo tiên đề (ii): $\\overrightarrow{MM} + \\overrightarrow{MN} = \\overrightarrow{MN} \\Rightarrow \\overrightarrow{MM} = \\vec{0}$.</p><p>b) Nếu $\\overrightarrow{MN} = \\vec{0}$ và đã có $\\overrightarrow{MM} = \\vec{0}$, theo tính duy nhất ở tiên đề (i) suy ra $N \\equiv M$.</p><p>c) $\\overrightarrow{MN} + \\overrightarrow{NM} = \\overrightarrow{MM} = \\vec{0} \\Rightarrow \\overrightarrow{MN} = -\\overrightarrow{NM}$.</p><p>d) $\\overrightarrow{AB} = \\overrightarrow{CD} \\iff \\overrightarrow{AB} + \\overrightarrow{BC} = \\overrightarrow{BC} + \\overrightarrow{CD} \\iff \\overrightarrow{AC} = \\overrightarrow{BD}$.</p><p>e) Theo tiên đề (ii) và c): $\\overrightarrow{AB} = \\overrightarrow{AO} + \\overrightarrow{OB} = \\overrightarrow{OB} - \\overrightarrow{OA}$.</p>'
        },
        {
          type: 'definition',
          title: 'Hệ điểm độc lập trong không gian afin',
          content: '<p>Hệ $m + 1$ điểm $A_0, A_1, \\dots, A_m$ ($m \\ge 1$) của không gian afin $\\mathbf{A}$ gọi là <strong>độc lập</strong> nếu $m$ vectơ $\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\dots, \\overrightarrow{A_0A_m}$ của nền $\\overline{\\mathbf{A}}$ là hệ vectơ <em>độc lập tuyến tính</em>. Hệ chỉ gồm một điểm $A_0$ ($m = 0$) luôn được xem là độc lập.</p><p><strong>Chú ý:</strong> Vai trò của $A_0$ không đặc biệt; có thể thay gốc bởi bất kỳ điểm $A_i$ nào trong hệ mà tính độc lập không đổi.</p>'
        },
        {
          type: 'theorem',
          title: 'Số chiều tối đa & Tiêu chuẩn tâm tỉ cự của hệ điểm độc lập',
          content: '<p><strong>1. Định lí về số lượng điểm độc lập:</strong> Trong $\\mathbf{A}^n$ luôn tồn tại các hệ $k$ điểm độc lập với $0 \\le k \\le n + 1$; mọi hệ gồm nhiều hơn $n + 1$ điểm đều không độc lập.</p><p><strong>2. Tiêu chuẩn điểm gốc bất kỳ (Bài 1.1):</strong> Hệ $m+1$ điểm $A_0, A_1, \\dots, A_m$ độc lập khi và chỉ khi với mọi điểm $O$ bất kỳ, từ hệ thức</p>$$\\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OA_i} = \\vec{0} \\quad \\text{và} \\quad \\sum_{i=0}^{m} \\lambda_i = 0$$<p>suy ra $\\lambda_0 = \\lambda_1 = \\dots = \\lambda_m = 0$.</p>',
          proof: '<p>Với phần (1), chọn điểm $A_0 \\in \\mathbf{A}^n$ và cơ sở $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ của $\\mathbf{V}^n$, dựng $A_i$ sao cho $\\overrightarrow{A_0A_i} = \\vec{e}_i$ ($i=1,\\dots,n$) ta được $n+1$ điểm độc lập. Nếu có $p > n+1$ điểm $B_1, \\dots, B_p$ thì $p-1 > n = \\dim \\mathbf{V}^n$ vectơ $\\overrightarrow{B_1B_2}, \\dots, \\overrightarrow{B_1B_p}$ tất yếu phụ thuộc tuyến tính.</p><p>Với phần (2), thay $\\lambda_0 = -\\sum_{i=1}^{m} \\lambda_i$ vào $\\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$, ta thu được $\\sum_{i=1}^{m} \\lambda_i (\\overrightarrow{OA_i} - \\overrightarrow{OA_0}) = \\sum_{i=1}^{m} \\lambda_i \\overrightarrow{A_0A_i} = \\vec{0}$. Tính độc lập tuyến tính của $\\{\\overrightarrow{A_0A_i}\\}_{i=1}^m$ tương đương với $\\lambda_1 = \\dots = \\lambda_m = 0$ (và do đó $\\lambda_0 = 0$).</p>'
        },
        {
          type: 'formula',
          title: 'Tiêu chuẩn định thức cho $n + 1$ điểm độc lập trong $\\mathbf{A}^n$',
          content: '<p>Trong $\\mathbf{A}^n$ với một mục tiêu afin cho trước, xét $n+1$ điểm $B_i = (b_{i1}, b_{i2}, \\dots, b_{in})$ với $i = 0, 1, \\dots, n$. Hệ $n+1$ điểm này độc lập khi và chỉ khi:</p>$$\\det \\begin{pmatrix} b_{01} & b_{02} & \\dots & b_{0n} & 1 \\\\ b_{11} & b_{12} & \\dots & b_{1n} & 1 \\\\ \\vdots & \\vdots & \\ddots & \\vdots & \\vdots \\\\ b_{n1} & b_{n2} & \\dots & b_{nn} & 1 \\end{pmatrix} \\neq 0$$',
          proof: '<p>Lấy hàng 0 trừ khỏi các hàng $1, 2, \\dots, n$ (không làm đổi giá trị định thức), ta được định thức khối có cột cuối là $(1, 0, \\dots, 0)^T$. Khai triển theo cột cuối cùng cho thấy định thức ban đầu bằng $\\pm \\det[b_{ij} - b_{0j}]_{1 \\le i,j \\le n}$. Ma trận $[b_{ij} - b_{0j}]$ chính là ma trận tọa độ của $n$ vectơ $\\overrightarrow{B_0B_1}, \\dots, \\overrightarrow{B_0B_n}$, nên định thức khác $0$ khi và chỉ khi $n$ vectơ này độc lập tuyến tính.</p>'
        },
        {
          type: 'example',
          title: 'Ví dụ: Kiểm tra tính độc lập của $4$ điểm trong $\\mathbf{A}^3$',
          content: '<p>Trong $\\mathbf{A}^3$, xét 4 điểm $A_0(1,1,1)$, $A_1(2,0,0)$, $A_2(1,0,0)$, $A_3(1,1,0)$ (Bài 1.43a). Chứng minh hệ 4 điểm này độc lập.</p>',
          steps: [
            'Lập định thức cấp $4 \\times 4$ bằng cách ghép thêm cột $1$ vào cuối tọa độ mỗi điểm: $D = \\det \\begin{pmatrix} 1 & 1 & 1 & 1 \\\\ 2 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 1 \\\\ 1 & 1 & 0 & 1 \\end{pmatrix}$.',
            'Hoặc tính trực tiếp các vectơ xuất phát từ $A_0$: $\\overrightarrow{A_0A_1} = (1, -1, -1)$, $\\overrightarrow{A_0A_2} = (0, -1, -1)$, $\\overrightarrow{A_0A_3} = (0, 0, -1)$.',
            'Tính định thức: $\\det \\begin{pmatrix} 1 & -1 & -1 \\\\ 0 & -1 & -1 \\\\ 0 & 0 & -1 \\end{pmatrix} = 1 \\cdot (-1) \\cdot (-1) = 1 \\neq 0$.',
            'Kết luận: Vì định thức khác $0$, ba vectơ độc lập tuyến tính nên 4 điểm $A_0, A_1, A_2, A_3$ độc lập trong $\\mathbf{A}^3$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi thường gặp ở §1',
          content: '<p><strong>1. Nhầm giữa số điểm và số chiều:</strong> Một hệ độc lập tối đa trong $\\mathbf{A}^n$ có <strong>$n+1$ điểm</strong> (tạo nên $n$ vectơ), không phải $n$ điểm!</p><p><strong>2. Quên điều kiện $\\sum \\lambda_i = 0$:</strong> Khi dùng tiêu chuẩn tâm tỉ cự kiểm tra độc lập bằng điểm gốc tùy ý $O$, bắt buộc phải kèm điều kiện tổng hệ số bằng $0$.</p>'
        }
      ]
    },
    {
      id: '1.2',
      code: '§2',
      title: 'Tọa độ afin & Đổi mục tiêu afin',
      summary: 'Định nghĩa mục tiêu afin, tọa độ afin của điểm và vectơ, đặc biệt là ma trận chuyển $C$ (viết theo hàng) và công thức đổi mục tiêu $[x] = C^*[x\'] + [a_0]$.',
      keyTakeaways: [
        'Mục tiêu afin $\\{E_0; E_1, \\dots, E_n\\}$ gồm $n+1$ điểm độc lập, xác định cơ sở nền $\\vec{e}_i = \\overrightarrow{E_0E_i}$.',
        'Theo giáo trình Nguyễn Mộng Hy, ma trận chuyển $C$ có các HÀNG là tọa độ của cơ sở mới $\\vec{e}\'_i$ theo cơ sở cũ $\\vec{e}_i$, nên $c_{ij} = a_{ij} - a_{0j}$.',
        'Công thức đổi tọa độ điểm: $[x] = C^*[x\'] + [a_0]$, trong đó $C^*$ là ma trận chuyển vị của $C$.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Mục tiêu afin và Tọa độ afin',
          content: '<p>Trong $\\mathbf{A}^n$ liên kết với $\\mathbf{V}^n$, một tập hợp có thứ tự gồm $n+1$ điểm độc lập $\\{E_0; E_1, \\dots, E_n\\}$ được gọi là một <strong>mục tiêu afin</strong>. Điểm $E_0$ là <em>gốc</em>, các điểm $E_i$ ($i=1,\\dots,n$) là các <em>đỉnh</em>, và cơ sở $\\{\\vec{e}_i = \\overrightarrow{E_0E_i}\\}_{i=1}^n$ là <em>cơ sở nền</em> (còn ký hiệu mục tiêu là $\\{O; \\vec{e}_i\\}$).</p><p>Với mỗi điểm $X \\in \\mathbf{A}^n$, bộ số thực $(x_1, \\dots, x_n)$ duy nhất thỏa mãn:</p>$$\\overrightarrow{E_0X} = x_1\\overrightarrow{E_0E_1} + x_2\\overrightarrow{E_0E_2} + \\dots + x_n\\overrightarrow{E_0E_n}$$<p>được gọi là <strong>tọa độ afin</strong> của $X$ đối với mục tiêu đã chọn. Khi đó: $E_0 = (0,\\dots,0)$, $E_i = (0,\\dots,1,\\dots,0)$ ($1$ ở vị trí thứ $i$), và nếu $X=(x_i), Y=(y_i)$ thì $\\overrightarrow{XY} = (y_1-x_1, \\dots, y_n-x_n)$.</p>'
        },
        {
          type: 'formula',
          title: 'Công thức đổi mục tiêu afin $[x] = C^*[x\'] + [a_0]$',
          content: '<p>Cho hai mục tiêu afin $\\{E_0; E_i\\}$ và $\\{E\'_0; E\'_i\\}$ ($i=1,\\dots,n$). Giả sử đối với mục tiêu cũ $\\{E_0; E_i\\}$, các điểm của mục tiêu mới có tọa độ:</p>$$E\'_i = (a_{i1}, a_{i2}, \\dots, a_{in}) \\quad (i = 0, 1, \\dots, n)$$<p><strong>Ma trận chuyển $C$</strong> từ cơ sở $\\{\\overrightarrow{E_0E_i}\\}$ sang cơ sở $\\{\\overrightarrow{E\'_0E\'_i}\\}$ (theo quy ước của giáo trình Nguyễn Mộng Hy, viết tọa độ của $\\vec{e}\'_i = \\overrightarrow{E\'_0E\'_i}$ theo <em>hàng thứ $i$</em>) là:</p>$$C = \\begin{pmatrix} a_{11} - a_{01} & a_{12} - a_{02} & \\dots & a_{1n} - a_{0n} \\\\ a_{21} - a_{01} & a_{22} - a_{02} & \\dots & a_{2n} - a_{0n} \\\\ \\vdots & \\vdots & \\ddots & \\vdots \\\\ a_{n1} - a_{01} & a_{n2} - a_{02} & \\dots & a_{nn} - a_{0n} \\end{pmatrix}, \\quad \\det C \\neq 0$$<p>Khi đó tọa độ $[x]$ (cũ) và $[x\']$ (mới) của cùng một điểm $X$ liên hệ bởi:</p>$$[x] = C^*[x\'] + [a_0] \\quad \\Longleftrightarrow \\quad [x\'] = (C^*)^{-1}[x] - (C^*)^{-1}[a_0]$$<p>trong đó <strong>$C^*$ là ma trận chuyển vị của $C$</strong> (ký hiệu $C^T$ trong một số tài liệu khác) và $[a_0] = (a_{01}, \\dots, a_{0n})^T$ là ma trận cột tọa độ của gốc mới $E\'_0$ đối với mục tiêu cũ.</p>',
          proof: '<p>Ta có hệ thức Chasles $\\overrightarrow{E_0X} = \\overrightarrow{E_0E\'_0} + \\overrightarrow{E\'_0X}$. Gọi $[\\bar{x}]$ là cột tọa độ của vectơ $\\overrightarrow{E\'_0X}$ đối với cơ sở cũ $\\{\\vec{e}_i\\}$, ta được $[x] = [a_0] + [\\bar{x}]$.</p><p>Mặt khác, $\\overrightarrow{E\'_0X} = \\sum_{i=1}^n x\'_i \\vec{e}\'_i = \\sum_{i=1}^n x\'_i \\left(\\sum_{j=1}^n c_{ij} \\vec{e}_j\\right) = \\sum_{j=1}^n \\left(\\sum_{i=1}^n c_{ij} x\'_i\\right) \\vec{e}_j$. So sánh hệ số theo $\\vec{e}_j$ ta thấy $\\bar{x}_j = \\sum_{i=1}^n (C^*)_{ji} x\'_i$, tức là $[\\bar{x}] = C^*[x\']$. Vì $C$ viết các vectơ cơ sở mới theo hàng, nên chuyển vị $C^*$ đặt các vectơ cơ sở mới theo cột để nhân được với cột $[x\']$. Suy ra $[x] = C^*[x\'] + [a_0]$.</p>'
        },
        {
          type: 'example',
          title: 'Ví dụ: Đổi mục tiêu trong tam giác (Bài 1.5)',
          content: '<p>Trong $\\mathbf{A}^2$, cho tam giác $ABC$ có trọng tâm $G$. Lập công thức đổi mục tiêu từ mục tiêu cũ $\\{A; B, C\\}$ sang mục tiêu mới $\\{G; B, C\\}$, rồi tìm tọa độ mới của trung điểm $M$ của cạnh $BC$.</p>',
          steps: [
            'Đối với mục tiêu cũ $\\{A; B, C\\}$ (gốc $A$, $\\vec{e}_1 = \\overrightarrow{AB}, \\vec{e}_2 = \\overrightarrow{AC}$): ta có $A=(0,0)$, $B=(1,0)$, $C=(0,1)$, và trọng tâm $G = \\left(\\frac{1}{3}, \\frac{1}{3}\\right)$.',
            'Tính các vectơ cơ sở mới: $\\vec{e}\'_1 = \\overrightarrow{GB} = (1 - \\frac{1}{3}, 0 - \\frac{1}{3}) = \\left(\\frac{2}{3}, -\\frac{1}{3}\\right)$ và $\\vec{e}\'_2 = \\overrightarrow{GC} = \\left(-\\frac{1}{3}, \\frac{2}{3}\\right)$.',
            'Lập ma trận chuyển $C$ (theo hàng) và chuyển vị $C^*$ (theo cột): $C = \\begin{pmatrix} 2/3 & -1/3 \\\\ -1/3 & 2/3 \\end{pmatrix} \\Rightarrow C^* = \\begin{pmatrix} 2/3 & -1/3 \\\\ -1/3 & 2/3 \\end{pmatrix}$ (ở đây $C$ đối xứng nên $C^* = C$).',
            'Công thức thuận: $\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} = \\begin{pmatrix} 2/3 & -1/3 \\\\ -1/3 & 2/3 \\end{pmatrix} \\begin{pmatrix} x\'_1 \\\\ x\'_2 \\end{pmatrix} + \\begin{pmatrix} 1/3 \\\\ 1/3 \\end{pmatrix}$.',
            'Nghịch đảo $(C^*)^{-1} = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$, suy ra $\\begin{cases} x\'_1 = 2x_1 + x_2 - 1 \\\\ x\'_2 = x_1 + 2x_2 - 1 \\end{cases}$.',
            'Trung điểm $M$ của $BC$ có tọa độ cũ $(1/2, 1/2)$. Thay vào công thức nghịch: $x\'_1 = 2(\\frac{1}{2}) + \\frac{1}{2} - 1 = \\frac{1}{2}$, $x\'_2 = \\frac{1}{2} + 2(\\frac{1}{2}) - 1 = \\frac{1}{2}$. Vậy $M$ có tọa độ mới $\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$ (kiểm tra: $\\overrightarrow{GM} = \\frac{1}{2}(\\overrightarrow{GB} + \\overrightarrow{GC})$).'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi: C và C* trong giáo trình Nguyễn Mộng Hy',
          content: '<p>Rất nhiều sinh viên học Đại số tuyến tính quen viết tọa độ cơ sở mới theo <em>cột</em> (khi đó $[x] = P[x\']$). Trong sách <strong>Nguyễn Mộng Hy</strong>, $C$ được định nghĩa là ma trận viết cơ sở mới theo <em>hàng</em>, do đó trong công thức đổi mục tiêu bắt buộc có dấu chuyển vị $C^*$: $[x] = C^*[x\'] + [a_0]$. Khi đi thi, hãy kiểm tra nhanh bằng cách thay $X = E\'_1$ ($[x\'] = (1,0,\\dots,0)^T$): $[x]$ phải bằng $[a_0] + (\\text{cột 1 của } C^*) = [a_1]$!</p>'
        }
      ]
    },
    {
      id: '1.3',
      code: '§3',
      title: 'Các phẳng, Phương trình & Vị trí tương đối',
      summary: 'Định nghĩa m-phẳng, phương trình tham số và tổng quát, bảng vị trí tương đối, tiêu chuẩn cắt nhau và công thức số chiều dim(alpha + beta).',
      keyTakeaways: [
        'm-phẳng qua I có phương alpha_vec là tập {M in A | IM in alpha_vec}; siêu phẳng là (n-1)-phẳng.',
        'Trong $\\mathbf{A}^n$, mỗi $m$-phẳng có phương trình tham số $m$ tham số (hạng $m$) và phương trình tổng quát gồm $n - m$ phương trình tuyến tính độc lập (hạng $n - m$).',
        'Công thức số chiều: dim(alpha + beta) = dim(alpha) + dim(beta) - dim(alpha cap beta) nếu cắt nhau; bằng dim(alpha) + dim(beta) - dim(vec(alpha) cap vec(beta)) + 1 nếu không cắt nhau.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Cái phẳng m-chiều (m-phẳng)',
          content: '<p>Cho $I \\in \\mathbf{A}$ và $\\vec{\\alpha}$ là không gian vectơ con $m$-chiều của nền $\\overline{\\mathbf{A}}$. Tập hợp:</p>$$\\alpha = \\{M \\in \\mathbf{A} \\mid \\overrightarrow{IM} \\in \\vec{\\alpha}\\}$$<p>gọi là <strong>cái phẳng afin $m$-chiều</strong> (viết tắt <em>$m$-phẳng</em>) đi qua $I$ và có <em>phương</em> là $\\vec{\\alpha}$. Điểm $I$ có thể thay bằng bất kỳ điểm $K \\in \\alpha$ nào.</p><ul><li>$0$-phẳng là <strong>điểm</strong>; $1$-phẳng là <strong>đường thẳng</strong>; $2$-phẳng là <strong>mặt phẳng</strong>; $(n-1)$-phẳng trong $\\mathbf{A}^n$ là <strong>siêu phẳng</strong>.</li></ul>'
        },
        {
          type: 'theorem',
          title: 'Cấu trúc afin và sự xác định của m-phẳng',
          content: '<p><strong>1.</strong> Nếu $\\alpha$ là $m$-phẳng có phương $\\vec{\\alpha}$ thì $\\alpha$ là một không gian afin $m$-chiều liên kết với $\\vec{\\alpha}$.</p><p><strong>2.</strong> Qua $m+1$ điểm độc lập $A_0, A_1, \\dots, A_m$ ($m \\ge 0$) có một và chỉ một $m$-phẳng. Hệ quả: $m+1$ điểm độc lập khi và chỉ khi chúng không cùng thuộc một $(m-1)$-phẳng ($m \\ge 1$).</p>'
        },
        {
          type: 'formula',
          title: 'Phương trình tham số & Phương trình tổng quát của m-phẳng',
          content: '<p><strong>1. Phương trình tham số:</strong> Cho $m$-phẳng đi qua $A_0(a_{01}, \\dots, a_{0n})$ và có phương sinh bởi $m$ vectơ độc lập $\\vec{u}_j = (b_{j1}, \\dots, b_{jn})$ ($j=1,\\dots,m$). Điểm $X(x_1,\\dots,x_n)$ thuộc phẳng khi và chỉ khi:</p>$$x_i = a_{0i} + \\sum_{j=1}^{m} t_j b_{ji}, \\quad i = 1, 2, \\dots, n$$<p>với ma trận hệ số $B = [b_{ji}]_{m \\times n}$ có <strong>hạng bằng $m$</strong>.</p><p><strong>2. Phương trình tổng quát:</strong> Khử $m$ tham số $t_1, \\dots, t_m$ từ hệ trên, ta được hệ $n-m$ phương trình tuyến tính:</p>$$\\sum_{j=1}^{n} c_{ij} x_j + c_i = 0, \\quad i = 1, 2, \\dots, n - m$$<p>với ma trận hệ số $[c_{ij}]$ có <strong>hạng bằng $n - m$</strong>. Ngược lại, mọi hệ tuyến tính có hạng $n - m$ đều biểu thị một $m$-phẳng xác định (như là giao của $n-m$ siêu phẳng độc lập).</p><p><em>Đặc biệt:</em> Một siêu phẳng ($m = n-1$) có phương trình dạng $a_1x_1 + \\dots + a_nx_n + b = 0$ với ít nhất một $a_i \\neq 0$.</p>'
        },
        {
          type: 'table',
          title: 'Bảng phân loại vị trí tương đối của hai phẳng $A^p$ và $A^q$ ($p \\le q$)',
          content: '<p>Xét $p$-phẳng $A^p$ (phương $V^p$) và $q$-phẳng $A^q$ (phương $V^q$) với $p \\le q$. Đặt $V^r = V^p \\cap V^q$ ($r = \\dim(V^p \\cap V^q)$).</p>',
          headers: ['Giao điểm $A^p \\cap A^q$', 'Trường hợp $V^p \\cap V^q = V^r$ ($r > 0$)', 'Trường hợp $V^p \\cap V^q = \\{\\vec{0}\\}$ ($r = 0$)'],
          rows: [
            ['$A^p \\cap A^q \\neq \\varnothing$', '• Nếu $r < p \\le q$: $A^p \\cap A^q$ là một $r$-phẳng có phương $V^r$.<br>• Nếu $r = p \\le q$ ($V^p \\subset V^q$): $A^p \\subset A^q$.', '$A^p$ và $A^q$ cắt nhau tại <strong>một điểm duy nhất</strong>.'],
            ['$A^p \\cap A^q = \\varnothing$', '• Nếu $r = p < q$: $A^p \\parallel A^q$ ($A^p$ song song $A^q$).<br>• Nếu $r = p = q$: $A^p \\parallel A^q$ (song song với nhau).<br>• Nếu $r < p$: $A^p, A^q$ <strong>chéo nhau không hoàn toàn</strong>.', '$A^p$ và $A^q$ <strong>chéo nhau hoàn toàn</strong>.']
          ]
        },
        {
          type: 'theorem',
          title: 'Tiêu chuẩn cắt nhau, Giao siêu phẳng & Công thức số chiều dim(alpha + beta)',
          content: '<p><strong>1. Giao của hai phẳng:</strong> $\\alpha \\cap \\beta$ hoặc là $\\varnothing$, hoặc là một phẳng có phương $\\vec{\\alpha} \\cap \\vec{\\beta}$.</p><p><strong>2. Tiêu chuẩn cắt nhau:</strong> Hai phẳng $\\alpha$ và $\\beta$ cắt nhau khi và chỉ khi với điểm $A \\in \\alpha$ và $B \\in \\beta$ (bất kỳ), ta có $\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$.</p><p><strong>3. Công thức số chiều của phẳng tổng $\\alpha + \\beta$ (giao mọi phẳng chứa $\\alpha$ và $\\beta$):</strong></p><ul><li>a) Nếu $\\alpha \\cap \\beta \\neq \\varnothing$: $$\\dim(\\alpha + \\beta) = \\dim \\alpha + \\dim \\beta - \\dim(\\alpha \\cap \\beta)$$</li><li>b) Nếu $\\alpha \\cap \\beta = \\varnothing$: $$\\dim(\\alpha + \\beta) = \\dim \\alpha + \\dim \\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$$</li></ul><p><strong>4. Định lí về siêu phẳng:</strong> Một siêu phẳng $A^{n-1}$ và một $m$-phẳng $A^m$ ($1 \\le m \\le n-1$) thì hoặc $A^m$ cùng phương với $A^{n-1}$ (nằm trong hoặc song song), hoặc cắt $A^{n-1}$ theo một $(m-1)$-phẳng.</p>',
          proof: '<p><strong>Chứng minh tiêu chuẩn cắt nhau:</strong> Nếu $M \\in \\alpha \\cap \\beta$ thì $\\overrightarrow{AB} = \\overrightarrow{AM} + \\overrightarrow{MB} \\in \\vec{\\alpha} + \\vec{\\beta}$. Ngược lại, nếu $\\overrightarrow{AB} = \\vec{u} + \\vec{v}$ ($\\vec{u} \\in \\vec{\\alpha}, \\vec{v} \\in \\vec{\\beta}$), lấy $M \\in \\alpha$ sao cho $\\overrightarrow{AM} = \\vec{u}$ và $N \\in \\beta$ sao cho $\\overrightarrow{BN} = -\\vec{v}$. Khi đó $\\overrightarrow{AN} = \\overrightarrow{AB} + \\overrightarrow{BN} = (\\vec{u}+\\vec{v}) - \\vec{v} = \\vec{u} = \\overrightarrow{AM}$, nên $M \\equiv N \\in \\alpha \\cap \\beta$.</p><p><strong>Chứng minh công thức $\\dim(\\alpha + \\beta)$:</strong></p><ul><li><em>Khi $\\alpha \\cap \\beta \\neq \\varnothing$:</em> Lấy $I \\in \\alpha \\cap \\beta$, phẳng $\\gamma$ qua $I$ có phương $\\vec{\\alpha} + \\vec{\\beta}$ chính là phẳng nhỏ nhất chứa $\\alpha, \\beta$, nên $\\gamma = \\alpha + \\beta$. Áp dụng định lí Grassmann cho không gian vectơ: $\\dim(\\alpha+\\beta) = \\dim(\\vec{\\alpha}+\\vec{\\beta}) = \\dim\\vec{\\alpha} + \\dim\\vec{\\beta} - \\dim(\\vec{\\alpha}\\cap\\vec{\\beta}) = \\dim\\alpha + \\dim\\beta - \\dim(\\alpha\\cap\\beta)$.</li><li><em>Khi $\\alpha \\cap \\beta = \\varnothing$:</em> Chọn $A \\in \\alpha, B \\in \\beta$, khi đó $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$. Đặt $\\vec{\\delta} = \\text{span}(\\overrightarrow{AB})$ ($\\dim\\vec{\\delta} = 1$). Phẳng $\\gamma$ qua $A$ có phương $(\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\vec{\\delta}$ chứa cả $\\alpha, \\beta$ và mọi phẳng chứa $\\alpha, \\beta$ đều chứa $\\gamma$, vậy $\\gamma = \\alpha + \\beta$. Suy ra $\\dim(\\alpha+\\beta) = \\dim(\\vec{\\alpha}+\\vec{\\beta}) + 1 = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha}\\cap\\vec{\\beta}) + 1$.</li></ul>'
        },
        {
          type: 'example',
          title: 'Ví dụ: Lập PT tổng quát của $2$-phẳng trong $\\mathbf{A}^5$ (SGK tr.18) & Xét vị trí tương đối',
          content: '<p>Trong $\\mathbf{A}^5$, cho mặt phẳng $\\alpha$ đi qua $M_0(2,0,1,0,-1)$ có phương sinh bởi $\\vec{a} = (1,1,2,1,1)$ và $\\vec{b} = (1,2,1,-2,3)$. Lập PT tham số và PT tổng quát của $\\alpha$.</p>',
          steps: [
            'PT tham số từ $\\overrightarrow{M_0M} = t_1\\vec{a} + t_2\\vec{b}$: $\\begin{cases} x_1 = 2 + t_1 + t_2 \\quad (1) \\\\ x_2 = t_1 + 2t_2 \\quad (2) \\\\ x_3 = 1 + 2t_1 + t_2 \\quad (3) \\\\ x_4 = t_1 - 2t_2 \\quad (4) \\\\ x_5 = -1 + t_1 + 3t_2 \\quad (5) \\end{cases}$.',
            'Từ (1) và (2) giải ra hai tham số theo $x_1, x_2$: $t_1 = 2x_1 - x_2 - 4$, $t_2 = x_2 - x_1 + 2$.',
            'Thế $t_1, t_2$ vào (3), (4), (5) và rút gọn thu được hệ PT tổng quát gồm $5 - 2 = 3$ phương trình độc lập: $\\begin{cases} 3x_1 - x_2 - x_3 - 5 = 0 \\\\ 4x_1 - 3x_2 - x_4 - 8 = 0 \\\\ x_1 - 2x_2 + x_5 - 1 = 0 \\end{cases}$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi về vị trí tương đối & số chiều',
          content: '<p><strong>1.</strong> Đừng quên số $+1$ trong $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha}\\cap\\vec{\\beta}) + 1$ khi hai phẳng <strong>không cắt nhau</strong>. Chẳng hạn, 2 đường thẳng chéo nhau trong $\\mathbf{A}^3$ có $\\dim(\\alpha+\\beta) = 1 + 1 - 0 + 1 = 3$; còn 2 đường thẳng song song có $\\dim(\\alpha+\\beta) = 1 + 1 - 1 + 1 = 2$.</p><p><strong>2.</strong> Trong $\\mathbf{A}^4$, hai $2$-phẳng có thể cắt nhau tại đúng $1$ điểm, hoặc chéo nhau hoàn toàn, hoặc chéo nhau không hoàn toàn ($\\dim(\\vec{\\alpha}\\cap\\vec{\\beta})=1, \\alpha\\cap\\beta=\\varnothing$, khi đó $\\dim(\\alpha+\\beta)=4$).</p>'
        }
      ]
    },
    {
      id: '1.4',
      code: '§4',
      title: 'Tâm tỉ cự & Trọng tâm',
      summary: 'Định lí tồn tại duy nhất tâm tỉ cự, công thức tâm tỉ cự và trọng tâm, tính chất kết hợp, và mô tả phẳng qua tọa độ tỉ cự.',
      keyTakeaways: [
        'Nếu tổng các hệ số $\\lambda_1 + \\dots + \\lambda_k \\neq 0$ thì tồn tại duy nhất tâm tỉ cự $G$ thỏa mãn $\\sum \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$.',
        'Trọng tâm ứng với trường hợp các hệ số bằng nhau (có thể lấy tất cả bằng $1$): $\\overrightarrow{OG} = \\frac{1}{k} \\sum \\overrightarrow{OP_i}$.',
        '$m$-phẳng đi qua $m+1$ điểm độc lập $P_0, \\dots, P_m$ chính là tập hợp các tâm tỉ cự của hệ điểm đó (tức $\\overrightarrow{OM} = \\sum \\lambda_i \\overrightarrow{OP_i}$ với $\\sum \\lambda_i = 1$).'
      ],
      blocks: [
        {
          type: 'theorem',
          title: 'Định lí tồn tại duy nhất Tâm tỉ cự',
          content: '<p>Cho hệ $k$ điểm $P_1, P_2, \\dots, P_k$ của $\\mathbf{A}$ và $k$ số $\\lambda_1, \\dots, \\lambda_k \\in \\mathbf{K}$ sao cho $\\sum_{i=1}^k \\lambda_i \\neq 0$. Khi đó tồn tại <strong>một và chỉ một</strong> điểm $G \\in \\mathbf{A}$ sao cho:</p>$$\\sum_{i=1}^{k} \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$$<p>Với mọi điểm $O \\in \\mathbf{A}$ tùy ý, điểm $G$ được xác định bởi:</p>$$\\overrightarrow{OG} = \\frac{1}{\\sum_{i=1}^{k} \\lambda_i} \\sum_{i=1}^{k} \\lambda_i \\overrightarrow{OP_i}$$',
          proof: '<p>Với $O \\in \\mathbf{A}$ tùy ý, dùng $\\overrightarrow{GP_i} = \\overrightarrow{OP_i} - \\overrightarrow{OG}$, ta có:</p>$$\\sum_{i=1}^{k} \\lambda_i \\overrightarrow{GP_i} = \\vec{0} \\iff \\sum_{i=1}^{k} \\lambda_i (\\overrightarrow{OP_i} - \\overrightarrow{OG}) = \\vec{0} \\iff \\left(\\sum_{i=1}^{k} \\lambda_i\\right) \\overrightarrow{OG} = \\sum_{i=1}^{k} \\lambda_i \\overrightarrow{OP_i}$$<p>Vì $\\sum_{i=1}^k \\lambda_i \\neq 0$, phép chia xác định một vectơ duy nhất ở vế phải, do đó theo tiên đề (i) xác định một điểm $G$ duy nhất (không phụ thuộc vào cách chọn $O$).</p>'
        },
        {
          type: 'definition',
          title: 'Tâm tỉ cự, Trọng tâm và Tọa độ tâm tỉ cự',
          content: '<p>Điểm $G$ ở trên gọi là <strong>tâm tỉ cự</strong> của hệ điểm $P_i$ gắn với họ hệ số $\\lambda_i$.</p><ul><li><strong>Tính đồng nhất:</strong> Thay $(\\lambda_1, \\dots, \\lambda_k)$ bởi $(c\\lambda_1, \\dots, c\\lambda_k)$ ($c \\neq 0$) thì tâm tỉ cự $G$ không đổi.</li><li><strong>Trọng tâm:</strong> Khi $\\lambda_1 = \\lambda_2 = \\dots = \\lambda_k \\neq 0$ (chọn $\\lambda_i = 1$), $G$ gọi là <strong>trọng tâm</strong> của hệ $k$ điểm, xác định bởi $\\overrightarrow{OG} = \\frac{1}{k}\\sum_{i=1}^k \\overrightarrow{OP_i}$. Khi $k=2$, trọng tâm chính là <em>trung điểm</em> của cặp $(P_1, P_2)$.</li><li><strong>Tọa độ trong mục tiêu afin:</strong> Nếu $P_i = (x_1^{(i)}, \\dots, x_n^{(i)})$ thì tọa độ $(X_1, \\dots, X_n)$ của $G$ là: $$X_j = \\frac{\\sum_{i=1}^{k} \\lambda_i x_j^{(i)}}{\\sum_{i=1}^{k} \\lambda_i} \\quad (j = 1, \\dots, n)$$</li></ul>'
        },
        {
          type: 'theorem',
          title: 'Tập hợp các tâm tỉ cự & Quy tắc kết hợp tâm tỉ cự',
          content: '<p><strong>1. Định lí về phẳng nhỏ nhất:</strong> Tập hợp tất cả các tâm tỉ cự của hệ điểm $P_0, P_1, \\dots, P_k$ (với mọi họ hệ số có tổng khác $0$) chính là cái phẳng có số chiều bé nhất chứa các điểm đó.</p><p><strong>2. Đặc trưng $m$-phẳng qua $m+1$ điểm độc lập:</strong> $M$ thuộc $m$-phẳng $\\alpha = (P_0, P_1, \\dots, P_m)$ khi và chỉ khi với $O$ tùy ý:</p>$$\\overrightarrow{OM} = \\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OP_i} \\quad \\text{với} \\quad \\sum_{i=0}^{m} \\lambda_i = 1$$<p><strong>3. Tính chất kết hợp (Bài 1.30):</strong> Nếu $G$ là tâm tỉ cự của $(P_1,\\dots,P_p)$ gắn với $(\\lambda_1,\\dots,\\lambda_p)$ và $H$ là tâm tỉ cự của tập con $(P_1,\\dots,P_k)$ ($k < p$, $\\Lambda = \\sum_{j=1}^k \\lambda_j \\neq 0$), thì $G$ cũng là tâm tỉ cự của hệ $(H, P_{k+1}, \\dots, P_p)$ gắn với các hệ số $(\\Lambda, \\lambda_{k+1}, \\dots, \\lambda_p)$.</p>',
          proof: '<p>Chứng minh (2): $M \\in \\alpha \\iff \\overrightarrow{P_0M} = \\sum_{i=1}^m \\lambda_i \\overrightarrow{P_0P_i} \\iff \\overrightarrow{OM} - \\overrightarrow{OP_0} = \\sum_{i=1}^m \\lambda_i (\\overrightarrow{OP_i} - \\overrightarrow{OP_0}) \\iff \\overrightarrow{OM} = \\left(1 - \\sum_{i=1}^m \\lambda_i\\right)\\overrightarrow{OP_0} + \\sum_{i=1}^m \\lambda_i \\overrightarrow{OP_i}$. Đặt $\\lambda_0 = 1 - \\sum_{i=1}^m \\lambda_i$ ta được $\\sum_{i=0}^m \\lambda_i = 1$.</p><p>Chứng minh (3): Từ $\\sum_{j=1}^k \\lambda_j \\overrightarrow{GP_j} = \\sum_{j=1}^k \\lambda_j (\\overrightarrow{GH} + \\overrightarrow{HP_j}) = \\Lambda \\overrightarrow{GH} + \\vec{0}$, thay vào đẳng thức của $G$ cho $\\Lambda \\overrightarrow{GH} + \\sum_{i=k+1}^p \\lambda_i \\overrightarrow{GP_i} = \\vec{0}$.</p>'
        },
        {
          type: 'example',
          title: 'Ví dụ: Chứng minh tính đồng quy của các đường nối trọng tâm hai mặt đối diện trong tứ diện',
          content: '<p>Cho tứ diện $ABCD$ trong $\\mathbf{A}^3$. Gọi $G_A, G_B, G_C, G_D$ lần lượt là trọng tâm các mặt đối diện với $A, B, C, D$ và $M_{AB}, M_{CD}$ là trung điểm $AB, CD$. Chứng minh 4 đường $AG_A, BG_B, CG_C, DG_D$ và 3 đường nối trung điểm các cặp cạnh đối diện đồng quy tại trọng tâm $G$ của tứ diện.</p>',
          steps: [
            'Gọi $G$ là trọng tâm tứ diện $ABCD$, tức là tâm tỉ cự của $(A, B, C, D)$ với bộ hệ số $(1, 1, 1, 1)$.',
            'Nhóm $(B, C, D)$ có trọng tâm là $G_A$ với tổng hệ số $1 + 1 + 1 = 3$. Theo tính chất kết hợp, $G$ là tâm tỉ cự của $(A, G_A)$ gắn với $(1, 3)$, suy ra $\\overrightarrow{GA} + 3\\overrightarrow{GG_A} = \\vec{0}$, tức $G \\in AG_A$ và $(GAG_A) = -3$.',
            'Tương tự $G$ thuộc $BG_B, CG_C, DG_D$.',
            'Nhóm cặp $(A,B)$ thành trung điểm $M_{AB}$ (hệ số $2$) và $(C,D)$ thành $M_{CD}$ (hệ số $2$), suy ra $G$ là trung điểm của $M_{AB}M_{CD}$. Vậy 7 đường trên đồng quy tại $G$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi về tâm tỉ cự',
          content: '<p>Luôn kiểm tra điều kiện <strong>$\\sum \\lambda_i \\neq 0$</strong> trước khi viết công thức tâm tỉ cự! Nếu $\\sum \\lambda_i = 0$ thì biểu thức $\\sum \\lambda_i \\overrightarrow{MP_i}$ là một <em>vectơ không đổi</em> (không phụ thuộc $M$), và khi đó hệ điểm không có tâm tỉ cự.</p>'
        }
      ]
    },
    {
      id: '1.5',
      code: '§5',
      title: 'Tập lồi, Tỉ số đơn, Đơn hình & Hình hộp m-chiều',
      summary: 'Đoạn thẳng và tập lồi trong không gian afin thực; tỉ số đơn (MPQ) của 3 điểm thẳng hàng; đơn hình m-chiều, hình hộp m-chiều và chứng minh tính lồi.',
      keyTakeaways: [
        'Tỉ số đơn (MPQ) = k nghĩa là vectơ MP = k * vectơ MQ (P != Q, M != Q); trung điểm có (MPQ) = -1.',
        'Đơn hình $m$-chiều $S(P_0, \\dots, P_m)$: $\\overrightarrow{OM} = \\sum t_i \\overrightarrow{OP_i}$ với $\\sum t_i = 1$ và $t_i \\ge 0$.',
        'Hình hộp $m$-chiều $H(P_0, \\dots, P_m)$: $\\overrightarrow{P_0M} = \\sum \\lambda_i \\overrightarrow{P_0P_i}$ với $0 \\le \\lambda_i \\le 1$ (có $2^m$ đỉnh). Cả đơn hình và hình hộp đều là tập lồi.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Đoạn thẳng & Tập lồi trong không gian afin thực',
          content: '<p>Cho hai điểm phân biệt $P, Q \\in \\mathbf{A}$ (trên $\\mathbf{R}$). Tập hợp các điểm $M$ sao cho với một điểm $O$ tùy ý:</p>$$\\overrightarrow{OM} = \\lambda \\overrightarrow{OP} + (1 - \\lambda)\\overrightarrow{OQ}, \\quad 0 \\le \\lambda \\le 1$$<p>được gọi là <strong>đoạn thẳng $PQ$</strong> ($P, Q$ là hai <em>mút</em>). Khi $0 < \\lambda < 1$, ta nói $M$ nằm <em>giữa</em> $P$ và $Q$.</p><p>Tập $X \\subset \\mathbf{A}$ được gọi là <strong>tập lồi</strong> nếu với mọi $P, Q \\in X$, đoạn thẳng $PQ$ nằm hoàn toàn trong $X$.</p><p><em>Ví dụ:</em> Mọi $m$-phẳng là tập lồi; giao của một họ bất kỳ các tập lồi là một tập lồi.</p>'
        },
        {
          type: 'formula',
          title: 'Tỉ số đơn (MPQ) của hệ ba điểm thẳng hàng',
          content: '<p>Cho hai điểm phân biệt $P, Q$ và điểm $M$ thuộc đường thẳng $PQ$ với $M \\neq Q$. Có duy nhất số thực $k \\in \\mathbf{R} \\setminus \\{1\\}$ sao cho:</p>$$\\overrightarrow{MP} = k \\overrightarrow{MQ}$$<p>Số $k$ gọi là <strong>tỉ số đơn</strong> của ba điểm $M, P, Q$ lấy theo thứ tự đó, ký hiệu $k = (MPQ)$. Trung điểm $M$ của $PQ$ có $(MPQ) = -1$.</p><p><strong>Các công thức đổi thứ tự điểm:</strong></p>$$(MPQ) = \\frac{1}{(MQP)}, \\qquad (PMQ) = \\frac{(MPQ)}{(MPQ) - 1}, \\qquad (QPM) = 1 - (MPQ)$$<p><strong>Quy ước khi có hai điểm trùng nhau:</strong> $(MMQ) = 0$, $(MPM) = \\infty$, $(MPP) = 1$.</p>',
          proof: '<p>Từ $\\overrightarrow{MP} = k\\overrightarrow{MQ}$ suy ra $\\overrightarrow{MQ} = \\frac{1}{k}\\overrightarrow{MP}$, nên $(MQP) = \\frac{1}{k}$. Mặt khác, $\\overrightarrow{PM} = -\\overrightarrow{MP}$ và $\\overrightarrow{PQ} = \\overrightarrow{PM} + \\overrightarrow{MQ} = (-1 + \\frac{1}{k})\\overrightarrow{MP} = \\frac{k-1}{k}\\overrightarrow{PM}$, suy ra $\\overrightarrow{PM} = \\frac{k}{k-1}\\overrightarrow{PQ}$, tức $(PMQ) = \\frac{k}{k-1}$. Đảo hai điểm cuối của $(PMQ)$ cho $(PQM) = \\frac{k-1}{k} = 1 - \\frac{1}{k}$, hoặc thay $P \\leftrightarrow Q$ trong công thức đầu cho $(QPM) = 1 - (MPQ)$.</p>'
        },
        {
          type: 'definition',
          title: 'Đơn hình m-chiều (m-đơn hình)',
          content: '<p>Cho $m+1$ điểm độc lập $P_0, P_1, \\dots, P_m$ trong $\\mathbf{A}^n$ ($0 \\le m \\le n$). Tập hợp các điểm $M \\in \\mathbf{A}^n$ sao cho với $O$ tùy ý:</p>$$\\overrightarrow{OM} = \\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OP_i} \\quad \\text{với} \\quad \\sum_{i=0}^{m} \\lambda_i = 1 \\text{ và } \\lambda_i \\ge 0 \\; (\\forall i = 0, \\dots, m)$$<p>được gọi là <strong>đơn hình $m$-chiều</strong>, ký hiệu $S(P_0, P_1, \\dots, P_m)$. Các điểm $P_i$ là các <em>đỉnh</em> (ứng với $\\lambda_i = 1$, các $\\lambda_j = 0$).</p><p><em>Hình ảnh cụ thể:</em> $0$-đơn hình là 1 điểm; $1$-đơn hình là đoạn thẳng; $2$-đơn hình là tam giác; $3$-đơn hình là tứ diện.</p>'
        },
        {
          type: 'theorem',
          title: 'Định lí: Đơn hình m-chiều là một tập lồi',
          content: '<p>Mọi đơn hình $m$-chiều $S(P_0, P_1, \\dots, P_m)$ trong $\\mathbf{A}^n$ đều là một tập lồi.</p>',
          proof: '<p>Lấy hai điểm bất kỳ $M, N \\in S(P_0, \\dots, P_m)$. Theo định nghĩa, với điểm $O$ cố định:</p>$$\\overrightarrow{OM} = \\sum_{i=0}^{m} \\lambda_i \\overrightarrow{OP_i} \\quad \\left(\\sum_{i=0}^{m}\\lambda_i = 1, \\; \\lambda_i \\ge 0\\right), \\qquad \\overrightarrow{ON} = \\sum_{i=0}^{m} \\mu_i \\overrightarrow{OP_i} \\quad \\left(\\sum_{i=0}^{m}\\mu_i = 1, \\; \\mu_i \\ge 0\\right)$$<p>Xét điểm $X$ bất kỳ thuộc đoạn thẳng $MN$: $\\overrightarrow{OX} = t\\overrightarrow{OM} + (1 - t)\\overrightarrow{ON}$ với $0 \\le t \\le 1$. Thay vào ta được:</p>$$\\overrightarrow{OX} = \\sum_{i=0}^{m} \\bigl[t\\lambda_i + (1 - t)\\mu_i\\bigr] \\overrightarrow{OP_i}$$<p>Đặt $\\gamma_i = t\\lambda_i + (1-t)\\mu_i$. Ta có:</p><ul><li>$\\gamma_i \\ge 0$ vì $t \\ge 0, 1-t \\ge 0, \\lambda_i \\ge 0, \\mu_i \\ge 0$;</li><li>$\\sum_{i=0}^{m} \\gamma_i = t\\sum_{i=0}^{m}\\lambda_i + (1-t)\\sum_{i=0}^{m}\\mu_i = t\\cdot 1 + (1-t)\\cdot 1 = 1$.</li></ul><p>Suy ra $X \\in S(P_0, \\dots, P_m)$, tức cả đoạn $MN$ nằm trong đơn hình. Vậy đơn hình $m$-chiều là tập lồi.</p>'
        },
        {
          type: 'definition',
          title: 'Hình hộp m-chiều (m-hộp)',
          content: '<p>Cho $m+1$ điểm độc lập $P_0, P_1, \\dots, P_m$ của $\\mathbf{A}^n$. Tập hợp các điểm $M \\in \\mathbf{A}^n$ thỏa mãn:</p>$$\\overrightarrow{P_0M} = \\sum_{i=1}^{m} \\lambda_i \\overrightarrow{P_0P_i} \\quad \\text{với} \\quad 0 \\le \\lambda_i \\le 1 \\; (\\forall i = 1, \\dots, m)$$<p>được gọi là <strong>hình hộp $m$-chiều</strong>, ký hiệu $H(P_0, P_1, \\dots, P_m)$. Các điểm $P_i$ là đỉnh ($0$-hộp: điểm; $1$-hộp: đoạn thẳng; $2$-hộp: hình bình hành; $3$-hộp: hình hộp).</p><p><strong>Tính chất:</strong></p><ul><li>Một $m$-hộp có tất cả $2^m$ đỉnh (ứng với các bộ $(\\lambda_1,\\dots,\\lambda_m) \\in \\{0, 1\\}^m$), và mọi đỉnh đều có thể đóng vai trò điểm gốc.</li><li>Cho $p$ tham số bằng $0$ (hoặc $1$) ta thu được một <em>mặt bên $(m-p)$-chiều</em>; mặt bên $1$-chiều là <em>cạnh</em>.</li><li><strong>Định lí:</strong> Hình hộp $m$-chiều là một <strong>tập lồi</strong>.</li></ul>',
          proof: '<p>Nếu $M, N \\in H(P_0, \\dots, P_m)$ với hệ số $\\lambda_i, \\mu_i \\in [0, 1]$, thì $X \\in MN$ có $\\overrightarrow{P_0X} = t\\overrightarrow{P_0M} + (1-t)\\overrightarrow{P_0N} = \\sum_{i=1}^m [t\\lambda_i + (1-t)\\mu_i]\\overrightarrow{P_0P_i}$ ($0 \\le t \\le 1$). Vì $0 \\le \\lambda_i \\le 1$ và $0 \\le \\mu_i \\le 1$ nên $0 \\le t\\lambda_i + (1-t)\\mu_i \\le t\\cdot 1 + (1-t)\\cdot 1 = 1$. Do đó $X \\in H$.</p>'
        },
        {
          type: 'example',
          title: 'Ví dụ: Tính tỉ số đơn theo thứ tự điểm',
          content: '<p>Cho ba điểm thẳng hàng $A, B, C$ thỏa mãn $\\overrightarrow{AB} = \\frac{3}{4}\\overrightarrow{AC}$. Tính $(BCA)$, $(ABC)$, $(BAC)$ và $(CBA)$.</p>',
          steps: [
            'Từ $\\overrightarrow{AB} = \\frac{3}{4}\\overrightarrow{AC}$, theo đúng định nghĩa $\\overrightarrow{MP} = k\\overrightarrow{MQ}$ thì $(ABC) = \\frac{3}{4}$.',
            'Áp dụng công thức đổi thứ tự: $(BAC) = \\frac{(ABC)}{(ABC)-1} = \\frac{3/4}{3/4 - 1} = -3$.',
            '$(CBA) = 1 - (ABC) = 1 - \\frac{3}{4} = \\frac{1}{4}$.',
            'Để tính $(BCA)$: từ $(ABC) = \\frac{3}{4}$ ta có $\\overrightarrow{BC} = \\overrightarrow{AC} - \\overrightarrow{AB} = \\frac{1}{4}\\overrightarrow{AC}$ và $\\overrightarrow{BA} = -\\frac{3}{4}\\overrightarrow{AC}$, nên $\\overrightarrow{BC} = -\\frac{1}{3}\\overrightarrow{BA}$, suy ra $(BCA) = -\\frac{1}{3}$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi: Đọc đúng thứ tự điểm của tỉ số đơn (MPQ)',
          content: '<p>Trong ký hiệu $(MPQ)$ của Nguyễn Mộng Hy, <strong>điểm đầu tiên $M$ luôn là điểm gốc của cả hai vectơ</strong>: $\\overrightarrow{MP} = (MPQ)\\overrightarrow{MQ}$! Đừng nhầm với $(PMQ)$ hay với định nghĩa $\\frac{\\overline{PM}}{\\overline{MQ}}$ ở sách khác.</p>'
        }
      ]
    },
    {
      id: '1.6',
      code: '§6',
      title: 'Ánh xạ afin & Phép biến đổi afin',
      summary: 'Định nghĩa ánh xạ afin và ánh xạ tuyến tính liên kết, phép biến đổi afin, bảo toàn tỉ số đơn, đơn hình, hình hộp và phương trình [x\'] = B[x] + [b].',
      keyTakeaways: [
        'Ánh xạ $f: \\mathbf{A} \\to \\mathbf{A}\'$ là ánh xạ afin nếu tồn tại ánh xạ tuyến tính $\\varphi: \\mathbf{V} \\to \\mathbf{V}\'$ sao cho $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$.',
        'Phép biến đổi afin $f: \\mathbf{A} \\to \\mathbf{A}$ là song ánh afin; nó biến $m$-phẳng thành $m$-phẳng, đơn hình thành đơn hình, $m$-hộp thành $m$-hộp, và bảo toàn tỉ số đơn.',
        'Đối với một mục tiêu afin, phương trình của phép biến đổi afin là [x\'] = B[x] + [b] với det(B) != 0 (trong đó B = C*).'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Ánh xạ afin, Đẳng cấu afin và Phép biến đổi afin',
          content: '<p>Cho hai không gian afin $\\mathbf{A}, \\mathbf{A}\'$ trên cùng trường $\\mathbf{K}$ lần lượt liên kết với $\\mathbf{V}, \\mathbf{V}\'$. Ánh xạ $f: \\mathbf{A} \\rightarrow \\mathbf{A}\'$ là <strong>ánh xạ afin</strong> nếu tồn tại ánh xạ tuyến tính $\\varphi: \\mathbf{V} \\rightarrow \\mathbf{V}\'$ (gọi là <em>ánh xạ tuyến tính liên kết</em> với $f$, ký hiệu $\\bar{f}$) sao cho $\\forall M, N \\in \\mathbf{A}$ với $M\' = f(M), N\' = f(N)$:</p>$$\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$$<p>Nếu $f$ là song ánh thì gọi là <strong>phép đẳng cấu afin</strong>. Khi $\\mathbf{A}\' = \\mathbf{A}$, phép đẳng cấu afin $f: \\mathbf{A} \\rightarrow \\mathbf{A}$ gọi là <strong>phép biến đổi afin</strong> (gọi tắt <em>phép afin</em>), và $\\varphi: \\overline{\\mathbf{A}} \\rightarrow \\overline{\\mathbf{A}}$ là phép biến đổi tuyến tính.</p><p><em>Ví dụ cơ bản:</em> <strong>Phép tịnh tiến</strong> $t_{\\vec{v}}$ ($\\overrightarrow{MM\'} = \\vec{v}$) là phép afin có $\\varphi = \\mathrm{Id}_{\\mathbf{V}}$.</p>'
        },
        {
          type: 'theorem',
          title: 'Các tính chất cơ bản của ánh xạ afin và phép biến đổi afin',
          content: '<ul><li><strong>Duy nhất của $\\varphi$:</strong> Mỗi ánh xạ afin $f$ có duy nhất một ánh xạ tuyến tính liên kết $\\varphi$.</li><li><strong>Xác định bởi $(I, I\', \\varphi)$:</strong> Với mọi $\\varphi: \\mathbf{V} \\to \\mathbf{V}\'$ và $I \\in \\mathbf{A}, I\' \\in \\mathbf{A}\'$, có duy nhất ánh xạ afin $f$ thỏa $f(I) = I\'$ và liên kết với $\\varphi$.</li><li><strong>Xác định bởi $n+1$ điểm độc lập:</strong> Trong $\\mathbf{A}^n$, cho $n+1$ điểm độc lập $M_0,\\dots,M_n$ và $n+1$ điểm tùy ý $M\'_0,\\dots,M\'_n \\in \\mathbf{A}\'$; có duy nhất ánh xạ afin $f: \\mathbf{A}^n \\to \\mathbf{A}\'$ sao cho $f(M_i) = M\'_i$. Nếu $M\'_0,\\dots,M\'_n$ cũng độc lập trong $\\mathbf{A}^n$ thì $f$ là phép biến đổi afin duy nhất.</li><li><strong>Cấu trúc nhóm:</strong> Tích $g \\circ f$ của hai phép afin có ánh xạ liên kết $\\psi \\circ \\varphi$; nghịch đảo $f^{-1}$ có ánh xạ liên kết $\\varphi^{-1}$.</li><li><strong>Bảo toàn phẳng, tỉ số đơn, đơn hình, hình hộp:</strong> Phép biến đổi afin biến $m$-phẳng thành $m$-phẳng, bảo toàn tỉ số đơn $(P\'Q\'R\') = (PQR)$, biến $m$-đơn hình thành $m$-đơn hình và $m$-hộp thành $m$-hộp.</li></ul>',
          proof: '<p><strong>Bảo toàn tỉ số đơn:</strong> Nếu $\\overrightarrow{PQ} = \\lambda \\overrightarrow{PR}$ thì $\\overrightarrow{P\'Q\'} = \\varphi(\\overrightarrow{PQ}) = \\varphi(\\lambda \\overrightarrow{PR}) = \\lambda \\varphi(\\overrightarrow{PR}) = \\lambda \\overrightarrow{P\'R\'}$, nên $(P\'Q\'R\') = (PQR) = \\lambda$.</p><p><strong>Ảnh của đơn hình:</strong> Với $[x\'] = B[x] + [b]$ và $[x] = \\sum_{i=0}^m t_i[a_i]$ ($t_i \\ge 0, \\sum t_i = 1$), ta có $[x\'] = B(\\sum_{i=0}^m t_i[a_i]) + (\\sum_{i=0}^m t_i)[b] = \\sum_{i=0}^m t_i(B[a_i] + [b]) = \\sum_{i=0}^m t_i [a\'_i]$, chứng tỏ $f(S(A_0,\\dots,A_m)) = S(A\'_0,\\dots,A\'_m)$.</p>'
        },
        {
          type: 'formula',
          title: 'Phương trình của phép biến đổi afin [x\'] = B[x] + [b]',
          content: '<p>Trong $\\mathbf{A}^n$ với mục tiêu $\\{E_0; E_i\\}$, phép biến đổi afin $f$ biến $\\{E_0; E_i\\}$ thành $\\{E\'_0; E\'_i\\}$ (với $E\'_0 = (b_1,\\dots,b_n)^T = [b]$ và $C$ là ma trận chuyển từ mục tiêu cũ sang mới). Khi đó điểm $X$ có tọa độ $[x]$ biến thành $X\' = f(X)$ có tọa độ $[x\']$ theo phương trình:</p>$$[x\'] = B[x] + [b], \\qquad \\text{với } B = C^* \\text{ và } \\det B \\neq 0$$<p>Viết tường minh theo tọa độ:</p>$$x\'_i = \\sum_{j=1}^{n} b_{ij} x_j + b_i \\quad (i = 1, 2, \\dots, n)$$<p><strong>Đổi mục tiêu cho phương trình phép afin:</strong> Nếu đối với mục tiêu khác $\\{E\'_0; E\'_i\\}$ (ma trận chuyển là $C$), $f$ có phương trình $[x\'] = B\'[x] + [b\']$ thì:</p>$$B\' = (C^*)^{-1} B C^*$$',
          proof: '<p>Vì $\\overrightarrow{E\'_0X\'} = \\varphi(\\overrightarrow{E_0X}) = \\varphi(\\sum_{i=1}^n x_i \\overrightarrow{E_0E_i}) = \\sum_{i=1}^n x_i \\overrightarrow{E\'_0E\'_i}$, nên điểm $X\'$ có tọa độ đối với mục tiêu mới $\\{E\'_0; E\'_i\\}$ chính bằng $[x]$. Theo công thức đổi mục tiêu ở §2 (đảo vai trò $X\'$ đối với hai mục tiêu), tọa độ $[x\']$ của $X\'$ đối với mục tiêu cũ là $[x\'] = C^*[x] + [b]$.</p>'
        },
        {
          type: 'example',
          title: 'Ví dụ: Lập phương trình phép biến đổi afin trong $\\mathbf{A}^2$ (SGK tr.39)',
          content: '<p>Trong $\\mathbf{A}^2$, lập phương trình phép biến đổi afin $f$ biến $A(1,0) \\to A\'(2,3)$, $B(0,2) \\to B\'(-1,4)$, $C(-3,0) \\to C\'(-2,-1)$.</p>',
          steps: [
            'Đặt phương trình tổng quát: $\\begin{cases} x\'_1 = a_1 x_1 + a_2 x_2 + c_1 \\\\ x\'_2 = b_1 x_1 + b_2 x_2 + c_2 \\end{cases}$.',
            'Thay $A(1,0) \\to A\'(2,3)$: $a_1 + c_1 = 2$ và $b_1 + c_2 = 3$.',
            'Thay $B(0,2) \\to B\'(-1,4)$: $2a_2 + c_1 = -1$ và $2b_2 + c_2 = 4$.',
            'Thay $C(-3,0) \\to C\'(-2,-1)$: $-3a_1 + c_1 = -2$ và $-3b_1 + c_2 = -1$.',
            'Giải hệ 6 phương trình 6 ẩn: từ $A, C$ suy ra $4a_1 = 4 \\Rightarrow a_1 = 1, c_1 = 1, a_2 = -1$; và $4b_1 = 4 \\Rightarrow b_1 = 1, c_2 = 2, b_2 = 1$.',
            'Vậy $f$ có phương trình $\\begin{pmatrix} x\'_1 \\\\ x\'_2 \\end{pmatrix} = \\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}\\begin{pmatrix} x_1 \\\\ x_2 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$, với $\\det B = 2 \\neq 0$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi: Phép chiếu song song có phải phép biến đổi afin không?',
          content: '<p>Phép chiếu song song lên một phẳng $\\alpha$ theo phương $\\vec{m}$ là một <strong>ánh xạ afin</strong>, nhưng <strong>không phải phép biến đổi afin</strong> vì nó không phải song ánh ($\\det B = 0$). Đề thi rất hay hỏi câu bẫy về sự khác biệt giữa "ánh xạ afin" và "phép biến đổi afin".</p>'
        }
      ]
    },
    {
      id: '1.7',
      code: '§7',
      title: 'Nhóm afin $\\mathscr{A}^n$, Bất biến afin, Ménélaus & Céva',
      summary: 'Quan điểm nhóm trong hình học (Erlangen), nhóm afin $\\mathscr{A}^n$, bảng phân biệt các bất biến afin và chứng minh hai định lí kinh điển Ménélaus & Céva.',
      keyTakeaways: [
        'Hình học afin nghiên cứu các tính chất bất biến qua nhóm các phép biến đổi afin $\\mathscr{A}^n$.',
        'Nếu nhóm F\' là nhóm con của F thì mọi bất biến của F đều là bất biến của F\' (hình học của F là bộ phận của hình học của F\').',
        'Định lí Ménélaus (thẳng hàng): (PBC)(QCA)(RAB) = 1; Định lí Céva (đồng quy/song song): (A\'BC)(B\'CA)(C\'AB) = -1.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Nhóm các phép biến đổi, Tương đương afin & Hình học afin',
          content: '<p>Một tập hợp $F \\neq \\varnothing$ gồm các song ánh của tập $M$ gọi là <strong>nhóm các phép biến đổi</strong> nếu: (1) $f, g \\in F \\Rightarrow g \\circ f \\in F$; (2) $f \\in F \\Rightarrow f^{-1} \\in F$ (khi đó $e = \\mathrm{Id}_M \\in F$). Hai hình $H_1, H_2$ gọi là <em>tương đương đối với $F$</em> ($H_1 \\stackrel{(F)}{\\sim} H_2$) nếu $\\exists f \\in F: f(H_1) = H_2$.</p><p>Môn học nghiên cứu các tính chất bất biến dưới tác động của nhóm $F$ gọi là <strong>hình học của nhóm $F$</strong>. Nếu $F\' \\subset F$ (nhóm con) thì mọi bất biến của $F$ cũng là bất biến của $F\'$, do đó hình học của $F$ là một bộ phận của hình học của $F\'$.</p><p>Tập hợp tất cả các phép biến đổi afin của $\\mathbf{A}^n$ lập thành <strong>nhóm afin $\\mathscr{A}^n$</strong>. Hình học của nhóm $\\mathscr{A}^n$ gọi là <strong>hình học afin $n$-chiều</strong>.</p>'
        },
        {
          type: 'table',
          title: 'Phân loại khái niệm: Bất biến afin vs Không phải bất biến afin',
          content: '<p>Trong kỳ thi, dạng câu hỏi nhận biết mệnh đề nào thuộc hình học afin rất phổ biến:</p>',
          headers: ['Thuộc Hình học afin (Bất biến afin)', 'KHÔNG thuộc Hình học afin'],
          rows: [
            ['• Tính độc lập của hệ điểm, số chiều $m$-phẳng<br>• Quan hệ song song, cắt nhau, chéo nhau<br>• Tỉ số đơn $(PQR)$ của 3 điểm thẳng hàng<br>• Tâm tỉ cự, trọng tâm, trung điểm, đường trung tuyến<br>• Hình bình hành, hình thang, đơn hình $m$-chiều, hình hộp $m$-chiều<br>• Đường elip, hypebol, parabol (riêng lẻ từng loại trong $\\mathbf{A}^2$)', '• Độ dài đoạn thẳng, khoảng cách, diện tích, thể tích<br>• Số đo góc, tính vuông góc hai đường/mặt phẳng<br>• Đường tròn, mặt cầu (trong $\\mathbf{A}^n$ đường tròn tương đương afin với elip)<br>• Tam giác đều, tam giác cân, hình vuông, hình thoi, hình lập phương<br>• Đường cao, đường phân giác, đường trung trực']
          ]
        },
        {
          type: 'theorem',
          title: 'Định lí Ménélaus trong không gian afin $\\mathbf{A}^n$ (Bài 1.51)',
          content: '<p>Cho tam giác $ABC$ và ba điểm $P, Q, R$ lần lượt nằm trên các đường thẳng $BC, CA, AB$ (không trùng với các đỉnh). Điều kiện cần và đủ để ba điểm $P, Q, R$ <strong>thẳng hàng</strong> là:</p>$$(PBC) \\cdot (QCA) \\cdot (RAB) = 1$$',
          proof: '<p>Đặt $(PBC) = \\alpha$, $(QCA) = \\beta$, $(RAB) = \\gamma$ ($\\alpha,\\beta,\\gamma \\neq 1$). Từ $\\overrightarrow{PB} = \\alpha\\overrightarrow{PC} \\Rightarrow \\overrightarrow{AB} - \\overrightarrow{AP} = \\alpha(\\overrightarrow{AC} - \\overrightarrow{AP}) \\Rightarrow \\overrightarrow{AP} = \\frac{1}{1-\\alpha}\\overrightarrow{AB} - \\frac{\\alpha}{1-\\alpha}\\overrightarrow{AC}$. Tương tự, $\\overrightarrow{QC} = \\beta\\overrightarrow{QA} \\Rightarrow \\overrightarrow{AQ} = \\frac{1}{1-\\beta}\\overrightarrow{AC}$ và $\\overrightarrow{RA} = \\gamma\\overrightarrow{RB} \\Rightarrow \\overrightarrow{AR} = \\frac{-\\gamma}{1-\\gamma}\\overrightarrow{AB}$.</p><p>Xét trong mục tiêu afin $\\{A; B, C\\}$ của mặt phẳng $(ABC)$: $P = \\left(\\frac{1}{1-\\alpha}, \\frac{-\\alpha}{1-\\alpha}\\right)$, $Q = \\left(0, \\frac{1}{1-\\beta}\\right)$, $R = \\left(\\frac{-\\gamma}{1-\\gamma}, 0\\right)$. Ba điểm $P, Q, R$ thẳng hàng khi và chỉ khi:</p>$$\\det \\begin{pmatrix} \\frac{1}{1-\\alpha} & \\frac{-\\alpha}{1-\\alpha} & 1 \\\\ 0 & \\frac{1}{1-\\beta} & 1 \\\\ \\frac{-\\gamma}{1-\\gamma} & 0 & 1 \\end{pmatrix} = 0$$<p>Nhân các hàng lần lượt với $(1-\\alpha), (1-\\beta), (1-\\gamma) \\neq 0$, điều kiện tương đương với:</p>$$\\det \\begin{pmatrix} 1 & -\\alpha & 1-\\alpha \\\\ 0 & 1 & 1-\\beta \\\\ -\\gamma & 0 & 1-\\gamma \\end{pmatrix} = (1-\\gamma) + \\alpha\\gamma(1-\\beta) + \\gamma(1-\\alpha) = 1 - \\alpha\\beta\\gamma = 0$$<p>Vậy ba điểm $P, Q, R$ thẳng hàng $\\iff (PBC)\\cdot(QCA)\\cdot(RAB) = 1$.</p>'
        },
        {
          type: 'theorem',
          title: 'Định lí Céva trong không gian afin $\\mathbf{A}^n$ (Bài 1.52)',
          content: '<p>Cho tam giác $ABC$ và các điểm $A\', B\', C\'$ lần lượt nằm trên các đường thẳng $BC, CA, AB$ (không trùng với các đỉnh). Điều kiện cần và đủ để ba đường thẳng $AA\', BB\', CC\'$ <strong>đồng quy hoặc đôi một song song</strong> là:</p>$$(A\'BC) \\cdot (B\'CA) \\cdot (C\'AB) = -1$$',
          proof: '<p>Đặt $(A\'BC) = \\alpha$, $(B\'CA) = \\beta$, $(C\'AB) = \\gamma$. Trong mục tiêu afin $\\{A; B, C\\}$ của mặt phẳng $(ABC)$, ta có $A\'\\left(\\frac{1}{1-\\alpha}, \\frac{-\\alpha}{1-\\alpha}\\right)$, $B\'\\left(0, \\frac{1}{1-\\beta}\\right)$, $C\'\\left(\\frac{-\\gamma}{1-\\gamma}, 0\\right)$, nên phương trình ba đường thẳng là:</p><ul><li>$AA\': \\; \\alpha x_1 + x_2 = 0$;</li><li>$BB\': \\; x_1 + (1-\\beta)x_2 - 1 = 0$;</li><li>$CC\': \\; (1-\\gamma)x_1 - \\gamma x_2 + \\gamma = 0$.</li></ul><p>Nếu $AA\', BB\', CC\'$ đồng quy hoặc đôi một song song thì định thức hệ số mở rộng bằng $0$:</p>$$\\det \\begin{pmatrix} \\alpha & 1 & 0 \\\\ 1 & 1-\\beta & -1 \\\\ 1-\\gamma & -\\gamma & \\gamma \\end{pmatrix} = \\alpha\\bigl[(1-\\beta)\\gamma - \\gamma\\bigr] - \\bigl[\\gamma + (1-\\gamma)\\bigr] = -\\alpha\\beta\\gamma - 1 = 0 \\iff \\alpha\\beta\\gamma = -1$$<p>Ngược lại, khi $\\alpha\\beta\\gamma = -1$: nếu $AA\'$ và $BB\'$ cắt nhau tại $O$ thì $\\det = 0$ kéo theo $O \\in CC\'$ (đồng quy); nếu $AA\' \\parallel BB\'$ thì $\\alpha(1-\\beta) = 1$, suy ra $\\beta = \\frac{\\alpha-1}{\\alpha}$ và $\\gamma = \\frac{-1}{\\alpha\\beta} = \\frac{1}{1-\\alpha}$, từ đó $CC\'$ cũng song song với $AA\'$ và $BB\'$.</p>'
        },
        {
          type: 'tip',
          title: 'Bẫy thi: Dấu của Ménélaus vs Céva & Tập phép vị tự',
          content: '<p><strong>1. Nhớ nhanh dấu:</strong> Ménélaus (thẳng hàng) $= +1$; Céva (đồng quy) $= -1$. Nếu dùng cho 3 điểm nằm <em>trên 3 cạnh</em> (bên trong các đoạn thẳng), tỉ số đơn $(A\'BC) < 0$, nên tích 3 số âm là <strong>$-1$</strong> (Céva). Muốn thẳng hàng (Ménélaus $= +1$), phải có ít nhất 1 điểm nằm <em>ngoài đoạn thẳng</em> (phần kéo dài)!</p><p><strong>2. Tập hợp các phép vị tự KHÔNG lập thành một nhóm</strong>, vì tích hai phép vị tự khác tâm có tỉ số $k_1, k_2$ thỏa mãn $k_1 k_2 = 1$ sẽ là một phép tịnh tiến (không phải phép vị tự)!</p>'
        }
      ]
    },
    {
      id: '1.8',
      code: '§8',
      title: 'Siêu mặt bậc hai trong không gian afin $\\mathbf{A}^n$',
      summary: 'Phương trình ma trận, giao với đường thẳng, tâm, điểm kì dị, phương tiệm cận, siêu phẳng kính, $3$ dạng chuẩn tắc, $9$ đường bậc hai ($\\mathbf{A}^2$), $17$ mặt bậc hai ($\\mathbf{A}^3$) và hai mặt kẻ đặc biệt.',
      keyTakeaways: [
        'Dạng ma trận của siêu mặt bậc hai $(S)$: $[x]^* A [x] + 2[a]^* [x] + a_0 = 0$ ($A$ đối xứng, $\\operatorname{rank} A \\ge 1$).',
        'Tâm thỏa mãn A[x] + [a] = 0 (tồn tại duy nhất khi det A != 0); điểm kì dị là tâm thuộc (S); phương tiệm cận [c]*A[c] = 0; siêu phẳng kính liên hợp với c là [c]*(A[x] + [a]) = 0.',
        'Mọi siêu mặt bậc hai quy về $3$ dạng chuẩn tắc afin: Dạng I (vế phải $= 1$), Dạng II (vế phải $= 0$), Dạng III (vế phải $= 2x_{r+1}$). Phân loại: $9$ đường bậc hai trong $\\mathbf{A}^2$ và $17$ mặt bậc hai trong $\\mathbf{A}^3$.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Định nghĩa & Dạng ma trận của Siêu mặt bậc hai',
          content: '<p>Trong $\\mathbf{A}^n$ thực với mục tiêu afin cho trước, <strong>siêu mặt bậc hai $(S)$</strong> là tập hợp các điểm $X(x_1,\\dots,x_n)$ thỏa mãn:</p>$$f(x_1, \\dots, x_n) = \\sum_{i,j=1}^{n} a_{ij} x_i x_j + 2\\sum_{i=1}^{n} a_i x_i + a_0 = 0$$<p>trong đó $a_{ij} = a_{ji}$ không đồng thời bằng $0$. Đặt $A = [a_{ij}]$ ($A^* = A$, $\\operatorname{rank} A \\ge 1$), $[x] = (x_1,\\dots,x_n)^T$, $[a] = (a_1,\\dots,a_n)^T$, phương trình viết dưới dạng ma trận:</p>$$[x]^* A [x] + 2[a]^* [x] + a_0 = 0$$<p><em>Định lí bảo toàn:</em> Qua phép biến đổi afin $[x] = B[x\'] + [b]$ ($\\det B \\neq 0$), ảnh $(S\')$ là một siêu mặt bậc hai với ma trận $A\' = B^*AB$, $[a\'] = B^*(A[b] + [a])$, $a\'_0 = [b]^*A[b] + 2[a]^*[b] + a_0$.</p>'
        },
        {
          type: 'formula',
          title: 'Tâm, Điểm kì dị, Phương tiệm cận & Siêu phẳng kính',
          content: '<p><strong>1. Giao với đường thẳng $[x] = [b] + [c]t$:</strong> $([c]^*A[c])t^2 + 2Pt + Q = 0$ với $P = [b]^*A[c] + [a]^*[c]$ và $Q = f(B)$.</p><p><strong>2. Tâm của $(S)$:</strong> Là điểm $O$ sao cho khi dời gốc mục tiêu về $O$, phần bậc nhất triệt tiêu ($[x]^*A[x] + a\'_0 = 0$). Tọa độ tâm là nghiệm của hệ:</p>$$A[x] + [a] = 0$$<ul><li>Nếu $\\det A \\neq 0$: $(S)$ có <strong>tâm duy nhất</strong> (và nếu $(S)\\neq\\varnothing$ thì đó là tâm đối xứng).</li><li>Nếu $\\det A = 0$: hệ vô nghiệm hoặc vô số nghiệm (lập thành một $(n-r)$-phẳng), khi đó $(S)$ gọi là <strong>vô tâm</strong>.</li></ul><p><strong>3. Điểm kì dị:</strong> Điểm $I$ thuộc $(S)$ và đồng thời là tâm của $(S)$, tức là nghiệm của hệ $\\begin{cases} [x]^*A[x] + 2[a]^*[x] + a_0 = 0 \\\\ A[x] + [a] = 0 \\end{cases}$.</p><p><strong>4. Phương tiệm cận:</strong> Vectơ $\\vec{c} \\neq \\vec{0}$ thỏa mãn:</p>$$[c]^* A [c] = \\sum_{i,j=1}^{n} a_{ij} c_i c_j = 0$$<p>Đường thẳng đi qua tâm theo phương tiệm cận và không cắt $(S)$ gọi là <em>đường tiệm cận</em>.</p><p><strong>5. Siêu phẳng kính liên hợp với phương $\\vec{c}$:</strong> Khi $[c]^*A[c] \\neq 0$, tập hợp trung điểm mọi dây cung $M_1M_2$ của $(S)$ có phương $\\vec{c}$ nằm trên siêu phẳng (luôn đi qua tâm nếu $(S)$ có tâm):</p>$$[c]^*(A[x] + [a]) = 0$$',
          proof: '<p><strong>Chứng minh công thức tâm:</strong> Tịnh tiến mục tiêu $[x] = [x\'] + [x^0]$ cho $[x\']^*A[x\'] + 2(A[x^0] + [a])^*[x\'] + a\'_0 = 0$. Phần bậc nhất triệt tiêu $\\iff A[x^0] + [a] = 0$.</p><p><strong>Chứng minh siêu phẳng kính:</strong> Gọi $I = (b_1,\\dots,b_n)$ là trung điểm dây $M_1M_2$ phương $\\vec{c}$. Đường thẳng $M_1M_2$: $[x] = [b] + [c]t$ cắt $(S)$ tại $t_1, t_2$. $I$ là trung điểm $\\iff t_1 + t_2 = 0 \\iff P = 0 \\iff [c]^*(A[b] + [a]) = 0$.</p>'
        },
        {
          type: 'theorem',
          title: '3 dạng chuẩn tắc afin & Định lí phân loại afin',
          content: '<p>Bằng cách chọn mục tiêu afin thích hợp (chéo hóa dạng toàn phương và tịnh tiến/đổi biến tuyến tính), mọi siêu mặt bậc hai $(S)$ trong $\\mathbf{A}^n$ đều đưa được về một trong ba <strong>dạng chuẩn tắc</strong> sau:</p><ul><li><strong>Dạng (I):</strong> $-x_1^2 - \\dots - x_k^2 + x_{k+1}^2 + \\dots + x_r^2 = 1$ &nbsp; ($1 \\le r \\le n$, $0 \\le k \\le r$) — có tâm và tâm $\\notin (S)$.</li><li><strong>Dạng (II):</strong> $-x_1^2 - \\dots - x_k^2 + x_{k+1}^2 + \\dots + x_r^2 = 0$ &nbsp; ($1 \\le r \\le n$, $0 \\le k \\le \\frac{r}{2}$) — mọi tâm đều $\\in (S)$ (suy biến).</li><li><strong>Dạng (III):</strong> $-x_1^2 - \\dots - x_k^2 + x_{k+1}^2 + \\dots + x_r^2 = 2x_{r+1}$ &nbsp; ($1 \\le r \\le n-1$, $0 \\le k \\le \\frac{r}{2}$) — vô tâm.</li></ul><p><strong>Định lí phân loại afin:</strong> Hai siêu mặt bậc hai tương đương afin với nhau khi và chỉ khi chúng có <em>cùng loại</em> (cùng dạng I, II hoặc III và cùng cặp $(r, k)$ — vì $r$ là hạng và $k$ liên quan chỉ số quán tính bất biến của dạng toàn phương).</p>'
        },
        {
          type: 'table',
          title: 'Phân loại $9$ đường bậc hai trong $\\mathbf{A}^2$',
          content: '<p>Trong $\\mathbf{A}^2$ ($n = 2$), từ 3 dạng chuẩn tắc ta có đúng <strong>9 loại</strong> đường bậc hai:</p>',
          headers: ['STT', 'Phương trình chuẩn tắc', 'Tên gọi đường bậc hai'],
          rows: [
            ['1', '$x_1^2 + x_2^2 = 1$', 'Đường elip'],
            ['2', '$-x_1^2 + x_2^2 = 1$', 'Đường hypebol'],
            ['3', '$-x_1^2 - x_2^2 = 1$', 'Đường elip ảo'],
            ['4', '$x_1^2 + x_2^2 = 0$', 'Cặp đường thẳng ảo cắt nhau'],
            ['5', '$-x_1^2 + x_2^2 = 0$', 'Cặp đường thẳng cắt nhau'],
            ['6', '$x_1^2 = 2x_2$', 'Đường parabol'],
            ['7', '$x_1^2 = 1$', 'Cặp đường thẳng song song'],
            ['8', '$-x_1^2 = 1$', 'Cặp đường thẳng ảo song song'],
            ['9', '$x_1^2 = 0$', 'Cặp đường thẳng trùng nhau']
          ]
        },
        {
          type: 'table',
          title: 'Phân loại $17$ mặt bậc hai trong $\\mathbf{A}^3$',
          content: '<p>Trong $\\mathbf{A}^3$ ($n = 3$), từ 3 dạng chuẩn tắc ta có đúng <strong>17 loại</strong> mặt bậc hai:</p>',
          headers: ['STT', 'Phương trình chuẩn tắc', 'Tên gọi mặt bậc hai'],
          rows: [
            ['1', '$x_1^2 + x_2^2 + x_3^2 = 1$', 'Mặt elipxoit'],
            ['2', '$-x_1^2 + x_2^2 + x_3^2 = 1$', 'Mặt hypeboloit một tầng (mặt kẻ)'],
            ['3', '$-x_1^2 - x_2^2 + x_3^2 = 1$', 'Mặt hypeboloit hai tầng'],
            ['4', '$-x_1^2 - x_2^2 - x_3^2 = 1$', 'Mặt elipxoit ảo'],
            ['5', '$x_1^2 + x_2^2 + x_3^2 = 0$', 'Mặt nón ảo'],
            ['6', '$-x_1^2 + x_2^2 + x_3^2 = 0$', 'Mặt nón'],
            ['7', '$x_1^2 + x_2^2 - 2x_3 = 0$', 'Mặt paraboloit eliptic'],
            ['8', '$-x_1^2 + x_2^2 - 2x_3 = 0$', 'Mặt paraboloit hypebolic / yên ngựa (mặt kẻ)'],
            ['9', '$x_1^2 + x_2^2 = 1$', 'Mặt trụ eliptic'],
            ['10', '$-x_1^2 + x_2^2 = 1$', 'Mặt trụ hypebolic'],
            ['11', '$-x_1^2 - x_2^2 = 1$', 'Mặt trụ eliptic ảo'],
            ['12', '$x_1^2 + x_2^2 = 0$', 'Cặp mặt phẳng ảo cắt nhau'],
            ['13', '$-x_1^2 + x_2^2 = 0$', 'Cặp mặt phẳng cắt nhau'],
            ['14', '$x_1^2 - 2x_2 = 0$', 'Mặt trụ parabolic'],
            ['15', '$x_1^2 = 1$', 'Cặp mặt phẳng song song'],
            ['16', '$-x_1^2 = 1$', 'Cặp mặt phẳng ảo song song'],
            ['17', '$x_1^2 = 0$', 'Cặp mặt phẳng trùng nhau']
          ]
        },
        {
          type: 'formula',
          title: 'Hai mặt kẻ bậc hai đặc biệt trong $\\mathbf{A}^3$ & Đường sinh thẳng',
          content: '<p>Một mặt bậc hai gọi là <strong>mặt kẻ</strong> nếu qua mọi điểm của nó đều có ít nhất một đường thẳng nằm hoàn toàn trên mặt (gọi là <em>đường sinh thẳng</em>). Ngoài mặt nón, mặt trụ và cặp mặt phẳng, có hai mặt kẻ không suy biến nổi tiếng:</p><p><strong>1. Mặt hypeboloit một tầng</strong> $-x_1^2 + x_2^2 + x_3^2 = 1 \\iff (x_2+x_1)(x_2-x_1) = (1+x_3)(1-x_3)$ có 2 họ đường sinh thẳng:</p>$$(d): \\begin{cases} p(x_2 + x_1) = q(1 + x_3) \\\\ q(x_2 - x_1) = p(1 - x_3) \\end{cases}, \\qquad (d\'): \\begin{cases} p\'(x_2 + x_1) = q\'(1 - x_3) \\\\ q\'(x_2 - x_1) = p\'(1 + x_3) \\end{cases}$$<p><strong>2. Mặt paraboloit hypebolic (mặt yên ngựa)</strong> $-x_1^2 + x_2^2 = 2x_3 \\iff (x_2+x_1)(x_2-x_1) = 2x_3$ có 2 họ đường sinh thẳng:</p>$$(d): \\begin{cases} p(x_2 + x_1) = q x_3 \\\\ q(x_2 - x_1) = 2p \\end{cases}, \\qquad (d\'): \\begin{cases} p\'(x_2 + x_1) = 2q\' \\\\ q\'(x_2 - x_1) = p\' x_3 \\end{cases}$$<p>với $(p, q) \\neq (0, 0)$ và $(p\', q\') \\neq (0, 0)$.</p>'
        },
        {
          type: 'example',
          title: 'Ví dụ tổng hợp: Tâm, Siêu phẳng kính (SGK tr.58) & Đường sinh mặt kẻ (SGK tr.67-68)',
          content: '<p><strong>Phần A:</strong> Trong $\\mathbf{A}^3$ cho mặt $(S): x^2 - 2y^2 + z^2 + 4xy - 8xz - 4yz - 14x - 4y + 14z + 16 = 0$. Tìm tâm và mặt phẳng kính liên hợp với $\\vec{c} = (1, 2, 3)$.</p><p><strong>Phần B:</strong> Lập phương trình hai đường sinh thẳng của mặt $-x_1^2 + x_2^2 + x_3^2 = 1$ đi qua $M_0(1, -1, 1)$.</p>',
          steps: [
            '<strong>Phần A — Lập ma trận:</strong> $A = \\begin{pmatrix} 1 & 2 & -4 \\\\ 2 & -2 & -2 \\\\ -4 & -2 & 1 \\end{pmatrix}$, $[a] = \\begin{pmatrix} -7 \\\\ -2 \\\\ 7 \\end{pmatrix}$ (lưu ý chia đôi các hệ số bậc nhất và hệ số chữ nhật!).',
            '<strong>Tìm tâm:</strong> Giải $A[x] + [a] = 0 \\iff \\begin{cases} x + 2y - 4z - 7 = 0 \\\\ 2x - 2y - 2z - 2 = 0 \\\\ -4x - 2y + z + 7 = 0 \\end{cases} \\iff O(1, 1, -1)$.',
            '<strong>Mặt phẳng kính:</strong> $[c]^*(A[x] + [a]) = 0 \\iff 1(x+2y-4z-7) + 2(2x-2y-2z-2) + 3(-4x-2y+z+7) = 0 \\iff 7x + 8y + 5z - 10 = 0$. Thay $O(1,1,-1)$ vào thấy thỏa mãn $7 + 8 - 5 - 10 = 0$.',
            '<strong>Phần B — Đường sinh qua $M_0(1,-1,1)$:</strong> Thay vào họ $(d)$: $\\begin{cases} p(-1+1) = q(1+1) \\\\ q(-1-1) = p(1-1) \\end{cases} \\Rightarrow q = 0$, chọn $(p,q) = (1,0) \\Rightarrow d_0: \\begin{cases} x_1 + x_2 = 0 \\\\ 1 - x_3 = 0 \\end{cases}$.',
            'Thay $M_0$ vào họ $(d\')$: $\\begin{cases} p\'(-1+1) = q\'(1-1) \\\\ q\'(-1-1) = p\'(1+1) \\end{cases} \\Rightarrow -2q\' = 2p\'$, chọn $(p\',q\') = (1,-1) \\Rightarrow d\'_0: \\begin{cases} x_1 + x_2 - x_3 + 1 = 0 \\\\ x_1 - x_2 - x_3 - 1 = 0 \\end{cases}$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi cực hay gặp ở §8',
          content: '<p><strong>1. Quên chia đôi hệ số khi lập $A$ và $[a]$:</strong> Trong $f(x) = \\sum a_{ij}x_ix_j + 2\\sum a_i x_i + a_0$, phần tử ngoài đường chéo $a_{ij}$ ($i \\neq j$) bằng <strong>một nửa</strong> hệ số của $x_i x_j$, và $a_i$ bằng <strong>một nửa</strong> hệ số của $x_i$!</p><p><strong>2. Phạm vi của $k$ trong 3 dạng chuẩn tắc:</strong> Dạng (I) có $0 \\le k \\le r$ (vì nhân $-1$ vào hai vế sẽ đổi dấu $1$ thành $-1$ nên không đổi được sang dạng $+1$!), còn Dạng (II) và (III) chỉ lấy $0 \\le k \\le r/2$ (vì nhân $-1$ ở Dạng II không đổi vế phải $=0$, ở Dạng III chỉ việc đổi hướng $x_{r+1} \\mapsto -x_{r+1}$).</p>'
        }
      ]
    }
  ]
};
