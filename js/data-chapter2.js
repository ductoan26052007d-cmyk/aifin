window.AfinApp = window.AfinApp || {};

window.AfinApp.CHAPTER2 = {
  id: 'ch2',
  title: 'Chương II: Không gian Ơclit và Hình học Ơclit',
  subtitle: 'Tích vô hướng, mục tiêu trực chuẩn, bù vuông góc, phép dời hình, đồng dạng, siêu mặt bậc hai & siêu cầu',
  color: 'amber',
  sections: [
    {
      id: '2.1',
      code: '§1',
      title: 'Tích vô hướng, Tích có hướng & Tích hỗn hợp',
      summary: 'Hệ tiên đề tích vô hướng tạo nên không gian vectơ Ơclit $\\mathbf{V}_E^n$, mô-đun và góc; định nghĩa và tính chất tích có hướng, tích hỗn hợp trong $\\mathbf{V}_E^3$.',
      keyTakeaways: [
        'Tích vô hướng trên $\\mathbf{V}$ (trên $\\mathbf{R}$) thỏa mãn $4$ tiên đề: giao hoán, phân phối, thuần nhất, xác định dương.',
        'Trong $\\mathbf{V}_E^3$, tích có hướng $\\vec{a} \\wedge \\vec{b}$ có độ dài bằng diện tích hình bình hành dựng trên $\\vec{a}, \\vec{b}$ và tạo thành tam diện thuận $(\\vec{a}, \\vec{b}, \\vec{a} \\wedge \\vec{b})$.',
        'Tích hỗn hợp $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c}$ có trị tuyệt đối bằng thể tích hình hộp; ba vectơ đồng phẳng khi và chỉ khi $(\\vec{a}, \\vec{b}, \\vec{c}) = 0$.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Tích vô hướng & Không gian vectơ Ơclit',
          content: '<p>Cho $\\mathbf{V}$ là không gian vectơ trên trường số thực $\\mathbf{R}$. Ánh xạ $f: \\mathbf{V} \\times \\mathbf{V} \\rightarrow \\mathbf{R}$, ký hiệu $f(\\vec{a}, \\vec{b}) = \\vec{a} \\cdot \\vec{b}$ (hay $\\vec{a}\\vec{b}$), được gọi là <strong>tích vô hướng</strong> nếu thỏa mãn 4 tiên đề:</p><ul><li>1) $\\vec{a} \\cdot \\vec{b} = \\vec{b} \\cdot \\vec{a}$ (giao hoán);</li><li>2) $\\vec{a} \\cdot (\\vec{b} + \\vec{c}) = \\vec{a} \\cdot \\vec{b} + \\vec{a} \\cdot \\vec{c}$ (phân phối);</li><li>3) $(\\lambda \\vec{a}) \\cdot \\vec{b} = \\lambda (\\vec{a} \\cdot \\vec{b})$ với $\\forall \\lambda \\in \\mathbf{R}$;</li><li>4) $\\vec{a} \\cdot \\vec{a} \\ge 0$, dấu "$=$" xảy ra khi và chỉ khi $\\vec{a} = \\vec{0}$ (xác định dương).</li></ul><p>Không gian vectơ thực $\\mathbf{V}$ được trang bị tích vô hướng trở thành <strong>không gian vectơ Ơclit</strong>; nếu $\\dim \\mathbf{V} = n$ ta ký hiệu $\\mathbf{V}_E^n$ hoặc $\\overline{\\mathbf{E}^n}$.</p>'
        },
        {
          type: 'formula',
          title: 'Độ dài (mô-đun), Góc & Tính trực giao',
          content: '<p>Từ tích vô hướng ta định nghĩa:</p><ul><li><strong>Độ dài vectơ:</strong> $|\\vec{a}| = \\sqrt{\\vec{a}^2} = \\sqrt{\\vec{a} \\cdot \\vec{a}}$;</li><li><strong>Bất đẳng thức Cauchy-Schwarz:</strong> $|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|$;</li><li><strong>Cosin góc giữa hai vectơ khác $\\vec{0}$:</strong> $\\vec{a} \\cdot \\vec{b} = |\\vec{a}| |\\vec{b}| \\cos(\\widehat{\\vec{a}, \\vec{b}})$;</li><li><strong>Điều kiện trực giao (vuông góc):</strong> $\\vec{a} \\perp \\vec{b} \\iff \\vec{a} \\cdot \\vec{b} = 0$.</li></ul>'
        },
        {
          type: 'definition',
          title: 'Tích có hướng & Tích hỗn hợp trong $\\mathbf{V}_E^3$',
          content: '<p><strong>1. Tích có hướng</strong> của hai vectơ $\\vec{a}, \\vec{b} \\in \\mathbf{V}_E^3$, ký hiệu $\\vec{c} = \\vec{a} \\wedge \\vec{b}$ (hoặc $\\vec{a} \\times \\vec{b}$), là vectơ thỏa mãn:</p><ul><li>(i) $\\vec{c} \\perp \\vec{a}$ và $\\vec{c} \\perp \\vec{b}$;</li><li>(ii) $|\\vec{c}| = |\\vec{a}| |\\vec{b}| \\sin(\\widehat{\\vec{a}, \\vec{b}}) = S_{\\text{hbh}}(\\vec{a}, \\vec{b})$;</li><li>(iii) Bộ $(\\vec{a}, \\vec{b}, \\vec{c})$ lập thành một <em>tam diện thuận</em> (theo quy tắc vặn nút chai từ $\\vec{a}$ sang $\\vec{b}$).</li></ul><p><em>Tính chất:</em> $\\vec{a} \\wedge \\vec{b} = -\\vec{b} \\wedge \\vec{a}$ (phản giao hoán); $(p\\vec{a}) \\wedge \\vec{b} = p(\\vec{a} \\wedge \\vec{b})$; tính phân phối với phép cộng; và đẳng thức Lagrange $(\\vec{a} \\wedge \\vec{b})^2 + (\\vec{a} \\cdot \\vec{b})^2 = \\vec{a}^2 \\vec{b}^2$.</p><p><strong>2. Tích hỗn hợp</strong> của ba vectơ $\\vec{a}, \\vec{b}, \\vec{c} \\in \\mathbf{V}_E^3$ là số thực:</p>$$(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c}$$<p><strong>Ý nghĩa hình học:</strong> $|(\\vec{a}, \\vec{b}, \\vec{c})| = V$ (thể tích hình hộp dựng trên $\\vec{a}, \\vec{b}, \\vec{c}$); số này dương nếu $(\\vec{a}, \\vec{b}, \\vec{c})$ là tam diện thuận, âm nếu là tam diện nghịch.</p><p><strong>Hệ quả:</strong> Ba vectơ $\\vec{a}, \\vec{b}, \\vec{c}$ đồng phẳng (phụ thuộc tuyến tính) $\\iff (\\vec{a}, \\vec{b}, \\vec{c}) = 0$. Hoán vị vòng quanh không đổi dấu: $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{b}, \\vec{c}, \\vec{a}) = (\\vec{c}, \\vec{a}, \\vec{b})$.</p>',
          proof: '<p>Đặt $\\vec{g} = \\vec{a} \\wedge \\vec{b}$ với $|\\vec{g}| = S$ (diện tích đáy). Gọi $\\varphi = (\\widehat{\\vec{g}, \\vec{c}})$ thì $(\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c} = |\\vec{g}| |\\vec{c}| \\cos\\varphi$. Khi $(\\vec{a}, \\vec{b}, \\vec{c})$ thuận, $\\varphi < \\frac{\\pi}{2}$ nên chiều cao $h = |\\vec{c}|\\cos\\varphi > 0 \\Rightarrow (\\vec{a},\\vec{b},\\vec{c}) = S \\cdot h = V$. Khi nghịch, $\\varphi > \\frac{\\pi}{2}$ nên $h = -|\\vec{c}|\\cos\\varphi \\Rightarrow (\\vec{a},\\vec{b},\\vec{c}) = -V$.</p>'
        },
        {
          type: 'tip',
          title: 'Bẫy thi về các phép nhân vectơ',
          content: '<p><strong>1.</strong> Tích có hướng $\\vec{a} \\wedge \\vec{b}$ và tích hỗn hợp $(\\vec{a}, \\vec{b}, \\vec{c})$ như định nghĩa trên <strong>chỉ tồn tại trong không gian 3 chiều $\\mathbf{V}_E^3$</strong>, không dùng trực tiếp cho $\\mathbf{V}_E^4$ hay $\\mathbf{V}_E^n$!</p><p><strong>2.</strong> Từ $\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c}$ ($\\vec{c} \\neq \\vec{0}$) <strong>không suy ra được $\\vec{a} = \\vec{b}$</strong> (Bài 2.9), mà chỉ suy ra $(\\vec{a} - \\vec{b}) \\wedge \\vec{c} = \\vec{0}$, tức $\\vec{a} - \\vec{b}$ cùng phương $\\vec{c}$.</p>'
        }
      ]
    },
    {
      id: '2.2',
      code: '§2',
      title: 'Không gian Ơclit $\\mathbf{E}^n$',
      summary: 'Định nghĩa không gian Ơclit $n$-chiều $\\mathbf{E}^n$ từ không gian afin liên kết với không gian vectơ Ơclit $\\mathbf{V}_E^n$, các mô hình tiêu chuẩn và không gian con cảm sinh.',
      keyTakeaways: [
        'Không gian Ơclit $\\mathbf{E}^n$ là một không gian afin thực $n$-chiều liên kết với không gian vectơ Ơclit $n$-chiều $\\mathbf{V}_E^n$.',
        'Mọi khái niệm và tính chất afin đều đúng trong $\\mathbf{E}^n$, đồng thời có thêm độ dài, khoảng cách, góc và sự vuông góc.',
        'Mỗi $m$-phẳng $\\alpha$ của $\\mathbf{E}^n$ cũng là một không gian Ơclit $m$-chiều với tích vô hướng cảm sinh.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Định nghĩa Không gian Ơclit $\\mathbf{E}^n$',
          content: '<p><strong>Không gian Ơclit</strong> là một không gian afin thực $\\mathbf{E}$ liên kết với một không gian vectơ Ơclit hữu hạn chiều $\\mathbf{V}_E$ (còn ký hiệu $\\overline{\\mathbf{E}}$). Khi $\\dim \\mathbf{V}_E = n$, ta gọi đó là <strong>không gian Ơclit $n$-chiều</strong>, ký hiệu $\\mathbf{E}^n$.</p>'
        },
        {
          type: 'example',
          title: 'Các mô hình và tính chất thừa kế của $\\mathbf{E}^n$',
          content: '<ul><li><strong>Mô hình phổ thông $\\mathbf{E}^2, \\mathbf{E}^3$:</strong> Mặt phẳng và không gian Ơclit thông thường với tích vô hướng $\\vec{a} \\cdot \\vec{b} = |\\vec{a}||\\vec{b}|\\cos(\\widehat{\\vec{a}, \\vec{b}})$.</li><li><strong>Mô hình số học $\\mathbf{R}^n$:</strong> Không gian afin $\\mathbf{R}^n$ với tích vô hướng chính tắc $\\vec{a} \\cdot \\vec{b} = \\sum_{i=1}^n a_i b_i$ là một không gian Ơclit $\\mathbf{E}^n$.</li><li><strong>Phẳng con của $\\mathbf{E}^n$:</strong> Mọi $m$-phẳng $\\alpha$ của $\\mathbf{E}^n$ (phương $\\vec{\\alpha}$) đều trở thành một không gian Ơclit $m$-chiều liên kết với $\\vec{\\alpha}_E$ nhờ tích vô hướng cảm sinh từ $\\overline{\\mathbf{E}^n}$.</li></ul>'
        },
        {
          type: 'tip',
          title: 'Bẫy thi: Phân biệt giả thiết $\\mathbf{A}^n$ và $\\mathbf{E}^n$',
          content: '<p>Vì $\\mathbf{E}^n$ trước hết là một không gian afin thực, mọi định lí đã chứng minh trong Chương I (tâm tỉ cự, tỉ số đơn, Ménélaus, Céva, giao hai phẳng) đều dùng được trong $\\mathbf{E}^n$. Ngược lại, trong $\\mathbf{A}^n$ thuần túy thì <strong>không có</strong> khái niệm độ dài, góc hay vuông góc.</p>'
        }
      ]
    },
    {
      id: '2.3',
      code: '§3',
      title: 'Mục tiêu trực chuẩn & Khoảng cách d(M, N)',
      summary: 'Mục tiêu trực chuẩn (hệ tọa độ Đề-các vuông góc), ma trận chuyển trực giao, định nghĩa và công thức tọa độ của khoảng cách d(M, N), tích vô hướng, có hướng, hỗn hợp.',
      keyTakeaways: [
        'Mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ thỏa mãn $\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$.',
        'Ma trận chuyển $C$ giữa hai mục tiêu trực chuẩn là ma trận trực giao ($C^*C = I$, $C^{-1} = C^*$, $\\det C = \\pm 1$).',
        'Trong mục tiêu trực chuẩn: $d(M, N) = \\sqrt{\\sum (y_i - x_i)^2}$, $\\vec{a} \\cdot \\vec{b} = \\sum a_i b_i$.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Mục tiêu trực chuẩn & Đổi mục tiêu trực chuẩn',
          content: '<p>Mục tiêu afin $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ của $\\mathbf{E}^n$ gọi là <strong>mục tiêu trực chuẩn</strong> (hay <em>hệ tọa độ Đề-các vuông góc</em>) nếu $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ là cơ sở trực chuẩn của $\\overline{\\mathbf{E}^n}$, nghĩa là:</p>$$\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij} = \\begin{cases} 0 & \\text{khi } i \\neq j \\\\ 1 & \\text{khi } i = j \\end{cases} \\quad (i, j = 1, \\dots, n)$$<p>Tọa độ của điểm đối với mục tiêu trực chuẩn gọi là <em>tọa độ trực chuẩn</em>.</p><p><strong>Đổi mục tiêu trực chuẩn:</strong> Cho hai mục tiêu trực chuẩn $\\{O; \\vec{e}_i\\}$ và $\\{O\'; \\vec{e}\'_i\\}$. Ma trận chuyển $C$ từ $\\{\\vec{e}_i\\}$ sang $\\{\\vec{e}\'_i\\}$ là một <strong>ma trận trực giao</strong> ($C^* C = C C^* = I$, tức $C^{-1} = C^*$ và $\\det C = \\pm 1$), và công thức đổi tọa độ vẫn là:</p>$$[x] = C^* [x\'] + [a_0]$$',
          proof: '<p>Vì hàng $i$ của $C$ là tọa độ $\\vec{e}\'_i$ trong cơ sở trực chuẩn $\\{\\vec{e}_j\\}$, tích vô hướng $\\vec{e}\'_i \\cdot \\vec{e}\'_k = \\sum_{j=1}^n c_{ij}c_{kj} = (C C^*)_{ik}$. Mặt khác $\\vec{e}\'_i \\cdot \\vec{e}\'_k = \\delta_{ik}$, suy ra $C C^* = I$, tức $C$ là ma trận trực giao.</p>'
        },
        {
          type: 'formula',
          title: 'Khoảng cách d(M, N) & Biểu thức tọa độ các phép toán',
          content: '<p><strong>1. Khoảng cách giữa hai điểm $M, N \\in \\mathbf{E}^n$:</strong></p>$$d(M, N) = |\\overrightarrow{MN}| = \\sqrt{\\overrightarrow{MN}^2}$$<p>Thỏa mãn các tiên đề mêtric: (a) $d(M,N)=d(N,M)$; (b) $d(M,N) \\ge 0$ và $d(M,N)=0 \\iff M \\equiv N$; (c) Bất đẳng thức tam giác $d(M,N)+d(N,P) \\ge d(M,P)$; (d) $N$ thuộc đoạn $MP \\iff d(M,N)+d(N,P)=d(M,P)$.</p><p><strong>2. Biểu thức trong mục tiêu trực chuẩn:</strong> Với $M=(x_1,\\dots,x_n)$, $N=(y_1,\\dots,y_n)$ và $\\vec{a}=(a_1,\\dots,a_n), \\vec{b}=(b_1,\\dots,b_n)$:</p><ul><li>$d(M, N) = \\sqrt{\\sum_{i=1}^{n} (y_i - x_i)^2}$</li><li>$\\vec{a} \\cdot \\vec{b} = \\sum_{i=1}^{n} a_i b_i$, &nbsp; $|\\vec{a}| = \\sqrt{\\sum_{i=1}^{n} a_i^2}$, &nbsp; $\\cos(\\vec{a}, \\vec{b}) = \\frac{\\sum_{i=1}^n a_i b_i}{\\sqrt{\\sum a_i^2}\\sqrt{\\sum b_i^2}}$</li><li>Trong $\\mathbf{V}_E^3$: $\\vec{a} \\wedge \\vec{b} = \\left( \\begin{vmatrix} a_2 & a_3 \\\\ b_2 & b_3 \\end{vmatrix}, \\begin{vmatrix} a_3 & a_1 \\\\ b_3 & b_1 \\end{vmatrix}, \\begin{vmatrix} a_1 & a_2 \\\\ b_1 & b_2 \\end{vmatrix} \\right)$ và $(\\vec{a}, \\vec{b}, \\vec{c}) = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix} = \\pm V$</li></ul>'
        },
        {
          type: 'example',
          title: 'Ví dụ: Ma trận Gram khi cơ sở KHÔNG trực chuẩn (Bài 2.1)',
          content: '<p>Trong $\\mathbf{V}_E^n$, nếu hệ $\\{\\vec{a}_1, \\dots, \\vec{a}_n\\}$ chỉ là một cơ sở bất kỳ (không trực chuẩn), ma trận $G = [\\vec{a}_i \\cdot \\vec{a}_j]_{n\\times n}$ gọi là <strong>ma trận Gram</strong>. Chứng minh $\\{\\vec{a}_1, \\dots, \\vec{a}_n\\}$ độc lập tuyến tính $\\iff \\det G > 0$.</p>',
          steps: [
            'Xét một cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ và gọi $A$ là ma trận chuyển (theo hàng) từ $\\{\\vec{e}_j\\}$ sang $\\{\\vec{a}_i\\}$, tức $\\vec{a}_i = \\sum_{j=1}^n a_{ij}\\vec{e}_j$.',
            'Vì $\\vec{e}_j$ trực chuẩn nên $\\vec{a}_i \\cdot \\vec{a}_k = \\sum_{j=1}^n a_{ij} a_{kj} = (AA^*)_{ik}$, do đó $G = A A^*$.',
            'Suy ra $\\det G = \\det(A) \\det(A^*) = (\\det A)^2 \\ge 0$.',
            'Hệ $\\{\\vec{a}_i\\}$ độc lập tuyến tính $\\iff \\det A \\neq 0 \\iff (\\det A)^2 > 0 \\iff \\det G > 0$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi: Dùng nhầm công thức khoảng cách khi mục tiêu không trực chuẩn!',
          content: '<p>Công thức $d(M,N) = \\sqrt{\\sum (y_i - x_i)^2}$ và $\\vec{a}\\cdot\\vec{b} = \\sum a_i b_i$ <strong>CHỈ ĐÚNG</strong> trong <strong>mục tiêu trực chuẩn</strong>! Nếu đề bài cho tọa độ trong một mục tiêu afin tổng quát có $\\vec{e}_i \\cdot \\vec{e}_j = g_{ij}$, phải tính $\\vec{u}\\cdot\\vec{v} = [u]^* G [v]$.</p>'
        }
      ]
    },
    {
      id: '2.4',
      code: '§4',
      title: 'Các phẳng trong $\\mathbf{E}^n$, Bù vuông góc & Khoảng cách',
      summary: 'Quan hệ vuông góc và bù vuông góc giữa hai phẳng, đường vuông góc chung của hai phẳng chéo nhau, công thức khoảng cách điểm–siêu phẳng và ví dụ giải chi tiết trong $\\mathbf{E}^4$.',
      keyTakeaways: [
        '$\\alpha \\perp \\beta$ khi $\\vec{\\alpha}$ trực giao $\\vec{\\beta}$; chúng bù vuông góc khi $\\vec{\\alpha} \\oplus \\vec{\\beta} = \\overline{\\mathbf{E}^n}$ (tức vuông góc và $\\dim\\alpha + \\dim\\beta = n$).',
        'Hai phẳng vuông góc có không quá 1 điểm chung; hai phẳng bù vuông góc có ĐÚNG 1 điểm chung duy nhất.',
        'Hai phẳng chéo nhau hoàn toàn có một đường vuông góc chung duy nhất; d(alpha, beta) = d(I, J).'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Hai phẳng vuông góc & Bù vuông góc trong $\\mathbf{E}^n$',
          content: '<p>Trong $\\mathbf{E}^n$ cho phẳng $\\alpha$ (phương $\\vec{\\alpha}$) và phẳng $\\beta$ (phương $\\vec{\\beta}$):</p><ul><li>$\\alpha$ và $\\beta$ gọi là <strong>vuông góc với nhau</strong> ($\\alpha \\perp \\beta$) nếu $\\vec{\\alpha} \\perp \\vec{\\beta}$ (mọi vectơ thuộc $\\vec{\\alpha}$ đều trực giao mọi vectơ thuộc $\\vec{\\beta}$).</li><li>$\\alpha$ và $\\beta$ gọi là <strong>bù vuông góc với nhau</strong> nếu $\\vec{\\alpha}$ và $\\vec{\\beta}$ bù trực giao trong $\\overline{\\mathbf{E}^n}$, nghĩa là $\\vec{\\alpha} \\perp \\vec{\\beta}$ và $\\vec{\\alpha} \\oplus \\vec{\\beta} = \\overline{\\mathbf{E}^n}$ (tương đương $\\dim \\alpha + \\dim \\beta = n$).</li></ul><p><em>Lưu ý quan trọng:</em> Khái niệm "hai mặt phẳng vuông góc" ở phổ thông trong $\\mathbf{E}^3$ (có $\\dim\\alpha + \\dim\\beta = 4 > 3$) không phải là vuông góc hoàn toàn ở đây!</p>'
        },
        {
          type: 'theorem',
          title: 'Giao của phẳng vuông góc & Phẳng bù vuông góc',
          content: '<ul><li><strong>Định lí 1:</strong> Hai phẳng vuông góc với nhau có <em>không quá một</em> điểm chung. Hai phẳng bù vuông góc có <strong>một điểm chung duy nhất</strong> (và tổng của chúng là $\\mathbf{E}^n$).</li><li><strong>Hệ quả:</strong> Qua một điểm $A \\in \\mathbf{E}^n$ có <strong>một và chỉ một</strong> phẳng bù vuông góc với phẳng $\\beta$ cho trước.</li><li><strong>Định lí 2 (Khoảng cách điểm - phẳng):</strong> Hình chiếu vuông góc $A\'$ của $A$ lên $\\beta$ (là giao điểm duy nhất của $\\beta$ với phẳng qua $A$ bù vuông góc với $\\beta$) là điểm gần $A$ nhất trên $\\beta$: $d(A, A\') \\le d(A, M)$ ($\\forall M \\in \\beta$). Vậy $d(A, \\beta) = d(A, A\')$.</li></ul>',
          proof: '<p><strong>Chứng minh ĐL 1:</strong> Nếu $\\alpha \\perp \\beta$ và $M, N \\in \\alpha \\cap \\beta$ thì $\\overrightarrow{MN} \\in \\vec{\\alpha} \\cap \\vec{\\beta} \\Rightarrow \\overrightarrow{MN} \\cdot \\overrightarrow{MN} = 0 \\Rightarrow M \\equiv N$. Nếu $\\alpha, \\beta$ bù vuông góc mà $\\alpha \\cap \\beta = \\varnothing$ thì $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - 0 + 1 = n + 1$ (vô lí trong $\\mathbf{E}^n$). Vậy $\\alpha \\cap \\beta$ có đúng 1 điểm.</p><p><strong>Chứng minh ĐL 2:</strong> Với $M \\in \\beta$, vì $\\overrightarrow{AA\'} \\in \\vec{\\alpha} \\perp \\vec{\\beta}$ và $\\overrightarrow{A\'M} \\in \\vec{\\beta}$ nên $\\overrightarrow{AA\'} \\perp \\overrightarrow{A\'M}$. Theo Pitago: $d^2(A, M) = |\\overrightarrow{AA\'} + \\overrightarrow{A\'M}|^2 = d^2(A, A\') + d^2(A\', M) \\ge d^2(A, A\')$.</p>'
        },
        {
          type: 'theorem',
          title: 'Đường vuông góc chung của hai phẳng chéo nhau',
          content: '<p><strong>Khoảng cách giữa hai phẳng:</strong> $d(\\alpha, \\beta) = \\inf\\{d(M, N) \\mid M \\in \\alpha, N \\in \\beta\\}$.</p><p><strong>Đường vuông góc chung:</strong> Đường thẳng $\\Delta$ gọi là đường vuông góc chung của $\\alpha, \\beta$ nếu $\\Delta \\perp \\alpha$, $\\Delta \\perp \\beta$ và $\\Delta$ cắt cả $\\alpha$ (tại $I$) lẫn $\\beta$ (tại $J$). Khi đó $d(\\alpha, \\beta) = d(I, J)$.</p><p><strong>Định lí tồn tại và duy nhất:</strong> Nếu hai phẳng $\\alpha$ và $\\beta$ <em>chéo nhau hoàn toàn</em> ($\\alpha \\cap \\beta = \\varnothing$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$), thì chúng có <strong>một đường vuông góc chung duy nhất</strong>.</p>',
          proof: '<p>Đặt $\\vec{\\gamma} = (\\vec{\\alpha} + \\vec{\\beta})^\\perp$ trong $\\overline{\\mathbf{E}^n}$. Khi đó $\\overline{\\mathbf{E}^n} = \\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\vec{\\gamma}$. Lấy $P \\in \\alpha, Q \\in \\beta$, phân tích duy nhất $\\overrightarrow{PQ} = \\vec{x} + \\vec{y} + \\vec{v}$ với $\\vec{x} \\in \\vec{\\alpha}, \\vec{y} \\in \\vec{\\beta}, \\vec{v} \\in \\vec{\\gamma}$.</p><p>Chọn $I \\in \\alpha$ sao cho $\\overrightarrow{PI} = \\vec{x}$ và $J \\in \\beta$ sao cho $\\overrightarrow{JQ} = \\vec{y}$. Khi đó $\\overrightarrow{IJ} = \\overrightarrow{IP} + \\overrightarrow{PQ} + \\overrightarrow{QJ} = -\\vec{x} + (\\vec{x} + \\vec{y} + \\vec{v}) - \\vec{y} = \\vec{v} \\in \\vec{\\gamma}$. Vì $\\alpha \\cap \\beta = \\varnothing$ nên $I \\neq J$, và $\\vec{v} \\perp \\vec{\\alpha}, \\vec{v} \\perp \\vec{\\beta}$ nên đường thẳng $IJ$ là đường vuông góc chung.</p><p>Nếu có đường vuông góc chung $\\Delta\'$ khác cắt $\\alpha, \\beta$ tại $I\', J\'$ thì $d(\\alpha,\\beta) = |\\overrightarrow{IJ}| = |\\overrightarrow{I\'J\'}|$. Do $\\overrightarrow{IJ} = \\overrightarrow{I\'J\'} + (\\overrightarrow{II\'} + \\overrightarrow{J\'J})$ và $\\overrightarrow{I\'J\'} \\perp (\\overrightarrow{II\'} + \\overrightarrow{J\'J})$, suy ra $\\overrightarrow{II\'} + \\overrightarrow{J\'J} = \\vec{0} \\Rightarrow \\overrightarrow{II\'} = \\overrightarrow{JJ\'} \\in \\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$, vậy $I \\equiv I\', J \\equiv J\'$.</p>'
        },
        {
          type: 'formula',
          title: 'Khoảng cách từ điểm đến siêu phẳng & khoảng cách trong $\\mathbf{E}^3$',
          content: '<p><strong>1. Khoảng cách từ điểm $I(x_1^0, \\dots, x_n^0)$ đến siêu phẳng $\\alpha: \\sum_{i=1}^n a_i x_i + a_0 = 0$</strong> (trong mục tiêu trực chuẩn, vectơ pháp tuyến $\\vec{n} = (a_1, \\dots, a_n) \\neq \\vec{0}$):</p>$$d(I, \\alpha) = \\frac{\\left| \\sum_{i=1}^{n} a_i x_i^0 + a_0 \\right|}{\\sqrt{\\sum_{i=1}^{n} a_i^2}}$$<p><strong>2. Hai công thức nhanh trong $\\mathbf{E}^3$:</strong></p><ul><li>Khoảng cách từ $M$ đến đường thẳng $\\Delta$ (qua $A$, chỉ phương $\\vec{u}$): $d(M, \\Delta) = \\frac{|\\vec{u} \\wedge \\overrightarrow{AM}|}{|\\vec{u}|}$.</li><li>Khoảng cách giữa hai đường thẳng chéo nhau $\\Delta_1(M_1, \\vec{a}_1)$ và $\\Delta_2(M_2, \\vec{a}_2)$: $d(\\Delta_1, \\Delta_2) = \\frac{|(\\vec{a}_1, \\vec{a}_2, \\overrightarrow{M_1M_2})|}{|\\vec{a}_1 \\wedge \\vec{a}_2|}$.</li></ul>'
        },
        {
          type: 'example',
          title: 'Ví dụ kinh điển trong $\\mathbf{E}^4$: Khoảng cách điểm $M$ đến $2$-phẳng $\\alpha$ (SGK tr.101–103)',
          content: '<p>Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho $2$-phẳng $\\alpha: \\begin{cases} x_1 + x_2 + x_3 - x_4 + 1 = 0 \\\\ 2x_1 + x_2 - 2x_3 + x_4 + 2 = 0 \\end{cases}$ và điểm $M(2, -1, 3, 1)$. Tính $d(M, \\alpha)$.</p>',
          steps: [
            'Từ PT tổng quát của $\\alpha$, mọi điểm $P, X \\in \\alpha$ đều thỏa mãn $\\vec{n}_1 \\cdot \\overrightarrow{PX} = 0$ và $\\vec{n}_2 \\cdot \\overrightarrow{PX} = 0$ với $\\vec{n}_1 = (1, 1, 1, -1)$, $\\vec{n}_2 = (2, 1, -2, 1)$.',
            'Vì $\\vec{n}_1, \\vec{n}_2$ độc lập tuyến tính và đều trực giao với $\\vec{\\alpha}$, mà $\\dim\\alpha = 2$, nên $\\{\\vec{n}_1, \\vec{n}_2\\}$ là một cơ sở của không gian bù trực giao $\\vec{\\beta} = \\vec{\\alpha}^\\perp$.',
            'Lập PT tham số của $2$-phẳng $\\beta$ đi qua $M(2,-1,3,1)$ và bù vuông góc với $\\alpha$: $\\begin{cases} x_1 = 2 + t_1 + 2t_2 \\\\ x_2 = -1 + t_1 + t_2 \\\\ x_3 = 3 + t_1 - 2t_2 \\\\ x_4 = 1 - t_1 + t_2 \\end{cases}$.',
            'Khử $t_1 = -x_1 + 2x_2 + 4$, $t_2 = x_1 - x_2 - 3$ thay vào hai phương trình sau được PT tổng quát của $\\beta$: $\\begin{cases} -3x_1 + 4x_2 - x_3 + 13 = 0 \\\\ 2x_1 - 3x_2 - x_4 - 6 = 0 \\end{cases}$.',
            'Tìm hình chiếu vuông góc $M_0 = \\alpha \\cap \\beta$ bằng cách giải hệ $4$ phương trình $4$ ẩn gồm PT của $\\alpha$ và $\\beta$, ta được $M_0 = (1, -2, 2, 2)$.',
            'Vậy $\\overrightarrow{MM_0} = (-1, -1, -1, 1) \\Rightarrow d(M, \\alpha) = |\\overrightarrow{MM_0}| = \\sqrt{1 + 1 + 1 + 1} = 2$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi ở $\\mathbf{E}^4$ và công thức Gram tổng quát',
          content: '<p><strong>1.</strong> Trong $\\mathbf{E}^4$, hai $2$-phẳng $\\alpha, \\beta$ có thể bù vuông góc và cắt nhau tại <strong>đúng 1 điểm</strong> (điều không bao giờ có trong $\\mathbf{E}^3$), đồng thời đường thẳng và $2$-phẳng có thể <em>chéo nhau hoàn toàn</em>!</p><p><strong>2. Công thức định thức Gram (Bài 2.38):</strong> Nếu không muốn lập phẳng bù $\\beta$, có thể tính trực tiếp khoảng cách từ $I$ đến $m$-phẳng $\\alpha$ (qua $S$, cơ sở $\\vec{u}_1,\\dots,\\vec{u}_m$) bằng: $d^2(I, \\alpha) = \\frac{\\det G(\\vec{u}_1,\\dots,\\vec{u}_m, \\overrightarrow{SI})}{\\det G(\\vec{u}_1,\\dots,\\vec{u}_m)}$.</p>'
        }
      ]
    },
    {
      id: '2.5',
      code: '§5',
      title: 'Góc trong $\\mathbf{E}^n$',
      summary: 'Định nghĩa và công thức tính góc giữa hai vectơ, góc giữa hai đường thẳng, góc giữa hai siêu phẳng và góc giữa đường thẳng và siêu phẳng trong $\\mathbf{E}^n$.',
      keyTakeaways: [
        'Góc giữa hai vectơ thuộc [0, pi]: cos(phi) = (u . v) / (|u| |v|).',
        'Góc giữa hai đường thẳng hoặc hai siêu phẳng thuộc [0, pi/2]: cos(phi) = |u . v| / (|u| |v|) (hoặc dùng pháp tuyến).',
        'Góc theta giữa đường thẳng (chỉ phương u) và siêu phẳng (pháp tuyến n) thuộc [0, pi/2]: sin(theta) = |u . n| / (|u| |n|).'
      ],
      blocks: [
        {
          type: 'formula',
          title: 'Hệ thống công thức tính Góc trong $\\mathbf{E}^n$',
          content: '<p><strong>1. Góc giữa hai vectơ $\\vec{u}, \\vec{v} \\neq \\vec{0}$:</strong> là số $\\varphi \\in [0, \\pi]$ thỏa mãn:</p>$$\\cos\\varphi = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| |\\vec{v}|}$$<p><em>Hệ quả:</em> Định lí hàm số côsin cho $\\triangle ABC$ bất kỳ: $BC^2 = AB^2 + AC^2 - 2AB\\cdot AC \\cos\\widehat{A}$.</p><p><strong>2. Góc giữa hai đường thẳng $\\Delta, \\Delta\'$</strong> (vectơ chỉ phương $\\vec{a}, \\vec{b}$): là $\\varphi \\in [0, \\frac{\\pi}{2}]$ thỏa mãn:</p>$$\\cos\\varphi = \\frac{|\\vec{a} \\cdot \\vec{b}|}{|\\vec{a}| |\\vec{b}|}$$<p><strong>3. Góc giữa hai siêu phẳng $\\alpha, \\beta$</strong> (vectơ pháp tuyến $\\vec{n}_1, \\vec{n}_2$): được định nghĩa là góc giữa hai đường thẳng $a \\perp \\alpha$ và $b \\perp \\beta$, nên $\\varphi \\in [0, \\frac{\\pi}{2}]$ thỏa mãn:</p>$$\\cos\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| |\\vec{n}_2|}$$<p><strong>4. Góc giữa đường thẳng $a$ và siêu phẳng $\\beta$</strong> (chỉ phương $\\vec{u}$ của $a$, pháp tuyến $\\vec{n}$ của $\\beta$): nếu $\\varphi$ là góc giữa $a$ và đường thẳng $a\' \\perp \\beta$ thì góc giữa $a$ và $\\beta$ là $\\theta = \\frac{\\pi}{2} - \\varphi \\in [0, \\frac{\\pi}{2}]$, do đó:</p>$$\\sin\\theta = \\sin\\left(\\frac{\\pi}{2} - \\varphi\\right) = \\cos\\varphi = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| |\\vec{n}|}, \\qquad \\cos\\theta = \\sqrt{1 - \\frac{(\\vec{u}\\cdot\\vec{n})^2}{\\vec{u}^2\\vec{n}^2}}$$'
        },
        {
          type: 'example',
          title: 'Ví dụ: Tính góc trong $\\mathbf{E}^4$',
          content: '<p>Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, cho đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (1, 1, 0, 0)$ và siêu phẳng $\\beta: x_1 + x_2 + x_3 + x_4 - 5 = 0$. Tính góc $\\theta$ giữa $d$ và $\\beta$.</p>',
          steps: [
            'Siêu phẳng $\\beta$ có vectơ pháp tuyến $\\vec{n} = (1, 1, 1, 1)$.',
            'Tính $\\vec{u} \\cdot \\vec{n} = 1\\cdot 1 + 1\\cdot 1 + 0\\cdot 1 + 0\\cdot 1 = 2$.',
            'Tính $|\\vec{u}| = \\sqrt{1^2 + 1^2} = \\sqrt{2}$ và $|\\vec{n}| = \\sqrt{1^2 + 1^2 + 1^2 + 1^2} = 2$.',
            'Áp dụng công thức $\\sin\\theta = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| |\\vec{n}|} = \\frac{2}{\\sqrt{2} \\cdot 2} = \\frac{1}{\\sqrt{2}}$. Vì $\\theta \\in [0, \\frac{\\pi}{2}]$, suy ra $\\theta = \\frac{\\pi}{4}$ ($45^\\circ$).'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi về Góc trong $\\mathbf{E}^n$',
          content: '<p><strong>1. Nhầm $\\sin$ và $\\cos$:</strong> Góc giữa 2 đường thẳng hoặc 2 siêu phẳng dùng <strong>$\\cos\\varphi$</strong>; còn góc giữa đường thẳng và siêu phẳng dùng <strong>$\\sin\\theta$</strong>!</p><p><strong>2. Quên dấu giá trị tuyệt đối $|\\vec{u}\\cdot\\vec{v}|$:</strong> Góc giữa hai vectơ nằm trong $[0, \\pi]$ (không lấy trị tuyệt đối), nhưng góc giữa đường thẳng/siêu phẳng bắt buộc nằm trong $[0, \\frac{\\pi}{2}]$ nên <strong>phải có dấu giá trị tuyệt đối</strong> ở tử số.</p>'
        }
      ]
    },
    {
      id: '2.6',
      code: '§6',
      title: 'Ánh xạ đẳng cự, Phép dời hình & Phân loại $\\mathbf{E}^2$',
      summary: 'Định nghĩa ánh xạ đẳng cự, chứng minh định lí hai chiều đẳng cự $\\iff$ bảo toàn khoảng cách, phương trình phép dời hình $[x\'] = A[x] + [b]$ ($A$ trực giao) và phân loại $4$ dạng phép dời hình trong $\\mathbf{E}^2$.',
      keyTakeaways: [
        'Ánh xạ đẳng cự là ánh xạ afin có ánh xạ tuyến tính liên kết là ánh xạ trực giao.',
        'Định lí cơ bản: $f: \\mathbf{E} \\to \\mathbf{E}\'$ là ánh xạ đẳng cự khi và chỉ khi $f$ bảo toàn khoảng cách giữa hai điểm bất kỳ $d(f(M), f(N)) = d(M, N)$.',
        'Trong mục tiêu trực chuẩn, phép dời hình có PT $[x\'] = A[x] + [b]$ với $A$ trực giao ($\\det A = +1$ là loại $1$/thuận, $\\det A = -1$ là loại $2$/nghịch). Trong $\\mathbf{E}^2$ có đúng $4$ loại phép dời hình.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Ánh xạ đẳng cự & Phép biến đổi đẳng cự (Phép dời hình)',
          content: '<p>Cho hai không gian Ơclit $\\mathbf{E}, \\mathbf{E}\'$. Ánh xạ $f: \\mathbf{E} \\rightarrow \\mathbf{E}\'$ gọi là <strong>ánh xạ đẳng cự</strong> nếu $f$ là ánh xạ afin mà ánh xạ tuyến tính liên kết $\\varphi: \\overline{\\mathbf{E}} \\rightarrow \\overline{\\mathbf{E}\'}$ là một <em>ánh xạ tuyến tính trực giao</em> (tức $\\varphi(\\vec{u}) \\cdot \\varphi(\\vec{v}) = \\vec{u} \\cdot \\vec{v}, \\; \\forall \\vec{u}, \\vec{v} \\in \\overline{\\mathbf{E}}$).</p><p>Khi $\\mathbf{E}\' = \\mathbf{E}$ (hữu hạn chiều), mọi ánh xạ đẳng cự đều là đơn ánh nên là song ánh; nó được gọi là <strong>phép biến đổi đẳng cự</strong> hay <strong>phép dời hình</strong> của $\\mathbf{E}$. Tập các phép dời hình của $\\mathbf{E}^n$ lập thành <strong>nhóm dời $\\mathscr{D}^n$</strong> (nhóm con của $\\mathscr{A}^n$).</p>'
        },
        {
          type: 'theorem',
          title: 'Định lí hai chiều: Ánh xạ đẳng cự $\\iff$ Bảo toàn khoảng cách',
          content: '<p>Ánh xạ $f: \\mathbf{E} \\rightarrow \\mathbf{E}\'$ giữa các không gian Ơclit là một <strong>ánh xạ đẳng cự khi và chỉ khi $f$ bảo toàn khoảng cách</strong> giữa hai điểm bất kỳ, tức là:</p>$$d(f(M), f(N)) = d(M, N) \\qquad \\forall M, N \\in \\mathbf{E}$$',
          proof: '<p><strong>Chiều thuận ($\\Rightarrow$):</strong> Nếu $f$ là ánh xạ đẳng cự liên kết với $\\varphi$ trực giao, thì $d^2(M\', N\') = |\\overrightarrow{M\'N\'}|^2 = |\\varphi(\\overrightarrow{MN})|^2 = \\varphi(\\overrightarrow{MN})\\cdot\\varphi(\\overrightarrow{MN}) = \\overrightarrow{MN}\\cdot\\overrightarrow{MN} = d^2(M, N)$.</p><p><strong>Chiều đảo ($\\Leftarrow$):</strong> Giả sử $d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in \\mathbf{E}$ (chú ý chưa giả thiết $f$ là ánh xạ afin!). Chọn điểm cố định $I \\in \\mathbf{E}$, đặt $I\' = f(I)$. Định nghĩa $\\varphi: \\overline{\\mathbf{E}} \\rightarrow \\overline{\\mathbf{E}\'}$ bởi: với mỗi $\\vec{u} \\in \\overline{\\mathbf{E}}$, lấy $M \\in \\mathbf{E}$ sao cho $\\overrightarrow{IM} = \\vec{u}$ và đặt $\\varphi(\\vec{u}) = \\overrightarrow{I\'M\'}$ ($M\' = f(M)$).</p><p>Với mọi $\\vec{u} = \\overrightarrow{IM}, \\vec{v} = \\overrightarrow{IN}$, do $f$ bảo toàn khoảng cách nên $\\overrightarrow{MN}^2 = \\overrightarrow{M\'N\'}^2$, tức $(\\overrightarrow{IN} - \\overrightarrow{IM})^2 = (\\overrightarrow{I\'N\'} - \\overrightarrow{I\'M\'})^2$, khai triển:</p>$$\\overrightarrow{IN}^2 + \\overrightarrow{IM}^2 - 2\\overrightarrow{IN}\\cdot\\overrightarrow{IM} = \\overrightarrow{I\'N\'}^2 + \\overrightarrow{I\'M\'}^2 - 2\\overrightarrow{I\'N\'}\\cdot\\overrightarrow{I\'M\'}$$<p>Vì $d(I,N) = d(I\',N\')$ và $d(I,M) = d(I\',M\')$, ta rút gọn được $\\overrightarrow{IN}\\cdot\\overrightarrow{IM} = \\overrightarrow{I\'N\'}\\cdot\\overrightarrow{I\'M\'}$, tức là:</p>$$\\varphi(\\vec{u}) \\cdot \\varphi(\\vec{v}) = \\vec{u} \\cdot \\vec{v} \\qquad \\forall \\vec{u}, \\vec{v} \\in \\overline{\\mathbf{E}}$$<p>Vì $\\varphi$ bảo toàn tích vô hướng của mọi cặp vectơ trên toàn $\\overline{\\mathbf{E}}$ nên $\\varphi$ tự động là một ánh xạ tuyến tính trực giao! (Thật vậy, lấy cơ sở trực chuẩn $\\{\\vec{e}_i\\}$ của $\\overline{\\mathbf{E}}$ thì $\\{\\varphi(\\vec{e}_i)\\}$ là hệ trực chuẩn của $\\overline{\\mathbf{E}\'}$, và với $\\vec{x} = \\sum x_i \\vec{e}_i$ ta có $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{e}_i) = \\vec{x}\\cdot\\vec{e}_i = x_i$). Và với mọi $M, N$, $\\overrightarrow{M\'N\'} = \\overrightarrow{I\'N\'} - \\overrightarrow{I\'M\'} = \\varphi(\\vec{v}) - \\varphi(\\vec{u}) = \\varphi(\\vec{v} - \\vec{u}) = \\varphi(\\overrightarrow{MN})$. Vậy $f$ là ánh xạ đẳng cự.</p>'
        },
        {
          type: 'formula',
          title: 'Phương trình phép dời hình & Phép dời hình loại 1, loại 2',
          content: '<p>Trong $\\mathbf{E}^n$ đối với mục tiêu trực chuẩn cho trước, phép biến đổi $f$ là phép dời hình khi và chỉ khi có phương trình:</p>$$[x\'] = A[x] + [b] \\qquad \\text{với } A \\text{ là ma trận trực giao } (A^*A = I)$$<p>Vì $A$ trực giao nên $\\det A = \\pm 1$:</p><ul><li><strong>$\\det A = +1$:</strong> $f$ gọi là <strong>phép dời hình loại 1</strong> (hay <em>phép dời hình thuận</em>).</li><li><strong>$\\det A = -1$:</strong> $f$ gọi là <strong>phép dời hình loại 2</strong> (hay <em>phép dời hình nghịch</em>).</li></ul>'
        },
        {
          type: 'table',
          title: 'Phân loại $4$ dạng phép dời hình trong $\\mathbf{E}^2$ (SGK tr.110–112)',
          content: '<p>Bằng cách chọn mục tiêu trực chuẩn thích hợp, ma trận $A$ của phép dời hình trong $\\mathbf{E}^2$ đưa về một trong ba dạng chuẩn: $I_2$, $R(\\varphi) = \\begin{pmatrix}\\cos\\varphi & -\\sin\\varphi\\\\ \\sin\\varphi & \\cos\\varphi\\end{pmatrix}$ ($0<\\varphi\\le\\pi$), hoặc $\\begin{pmatrix}1 & 0\\\\ 0 & -1\\end{pmatrix}$. Từ đó có đúng <strong>4 dạng hình học</strong>:</p>',
          headers: ['Loại & Tên phép dời hình', 'Dạng chuẩn tắc phương trình', 'Đặc điểm hình học & Điểm kép'],
          rows: [
            ['<strong>1. Phép tịnh tiến</strong> (Loại 1, $\\det A = 1$)', '$\\begin{cases} x\'_1 = x_1 + b_1 \\\\ x\'_2 = x_2 + b_2 \\end{cases}$', 'Tịnh tiến theo $\\vec{b}=(b_1,b_2)$. Nếu $\\vec{b} \\neq \\vec{0}$: không có điểm kép.'],
            ['<strong>2. Phép quay</strong> (Loại 1, $\\det A = 1, 0<\\varphi\\le\\pi$)', '$\\begin{cases} x\'_1 = x_1\\cos\\varphi - x_2\\sin\\varphi + b_1 \\\\ x\'_2 = x_1\\sin\\varphi + x_2\\cos\\varphi + b_2 \\end{cases}$', 'Luôn có <strong>1 điểm kép duy nhất</strong> $I$ (vì $\\det(I-A) = 2(1-\\cos\\varphi) \\neq 0$). Về gốc $I$: phép quay tâm $I$, góc $\\varphi$ (tích tịnh tiến + quay).'],
            ['<strong>3. Phép đối xứng trục</strong> (Loại 2, $\\det A = -1$, $b_1 = 0$)', '$\\begin{cases} x\'_1 = x_1 \\\\ x\'_2 = -x_2 + b_2 \\end{cases}$', 'Tập điểm kép là <strong>đường thẳng</strong> trục đối xứng $x_2 = \\frac{b_2}{2}$.'],
            ['<strong>4. Phép đối xứng trượt</strong> (Loại 2, $\\det A = -1$, $b_1 \\neq 0$)', '$\\begin{cases} x\'_1 = x_1 + b_1 \\\\ x\'_2 = -x_2 + b_2 \\end{cases}$ ($b_1 \\neq 0$)', '<strong>Không có điểm kép!</strong> Là tích của đối xứng qua đường thẳng $x_2 = \\frac{b_2}{2}$ và tịnh tiến theo $\\vec{v}=(b_1, 0)$ song song trục.']
          ]
        },
        {
          type: 'example',
          title: 'Ví dụ: Nhận dạng phép dời hình trong $\\mathbf{E}^2$ (Bài 2.42)',
          content: '<p>Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, xét tính chất của phép biến đổi $f: \\begin{cases} x\'_1 = \\frac{\\sqrt{2}}{2}x_1 - \\frac{\\sqrt{2}}{2}x_2 + 1 \\\\ x\'_2 = \\frac{\\sqrt{2}}{2}x_1 + \\frac{\\sqrt{2}}{2}x_2 \\end{cases}$.</p>',
          steps: [
            'Ma trận $A = \\begin{pmatrix} \\sqrt{2}/2 & -\\sqrt{2}/2 \\\\ \\sqrt{2}/2 & \\sqrt{2}/2 \\end{pmatrix}$ thỏa $A^*A = I$ và $\\det A = \\frac{1}{2} + \\frac{1}{2} = 1$, nên $f$ là phép dời hình loại 1 (phép quay góc $\\varphi = \\frac{\\pi}{4}$).',
            'Tìm tâm quay (điểm kép): giải $\\begin{cases} x_1 = \\frac{\\sqrt{2}}{2}(x_1 - x_2) + 1 \\\\ x_2 = \\frac{\\sqrt{2}}{2}(x_1 + x_2) \\end{cases}$.',
            'Từ PT2: $(1 - \\frac{\\sqrt{2}}{2})x_2 = \\frac{\\sqrt{2}}{2}x_1 \\Rightarrow x_1 = (\\sqrt{2}-1)x_2$. Thế vào PT1 được $x_2 = \\frac{\\sqrt{2}}{2}$, $x_1 = 1 - \\frac{\\sqrt{2}}{2}$.',
            'Kết luận: $f$ là phép quay quanh tâm $I\\left(1 - \\frac{\\sqrt{2}}{2}, \\frac{\\sqrt{2}}{2}\\right)$ một góc $\\varphi = \\frac{\\pi}{4}$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi: Phân biệt Đối xứng trục và Đối xứng trượt',
          content: '<p>Nếu gặp phép dời hình loại 2 ($\\det A = -1$) trong $\\mathbf{E}^2$, nhiều bạn vội kết luận ngay là "phép đối xứng trục". Hãy giải phương trình điểm kép $[x] = A[x] + [b]$: nếu có cả một đường thẳng điểm kép thì là <strong>đối xứng trục</strong>; nếu <strong>vô nghiệm</strong> (tức có thành phần tịnh tiến dọc theo phương trục đối xứng $b_1 \\neq 0$) thì đó là <strong>phép đối xứng trượt</strong>!</p>'
        }
      ]
    },
    {
      id: '2.7',
      code: '§7',
      title: 'Hình học Ơclit & Phương pháp hình tương đương afin',
      summary: 'Hình học Ơclit $n$-chiều là hình học của nhóm dời $\\mathscr{D}^n$; mối quan hệ $\\mathscr{D}^n \\subset \\mathscr{A}^n$; kỹ thuật dùng hình đặc biệt (tam giác đều, hình vuông) để giải bài toán afin.',
      keyTakeaways: [
        'Hình học Ơclit nghiên cứu các bất biến của nhóm dời $\\mathscr{D}^n$; hai hình tương đương qua $\\mathscr{D}^n$ gọi là bằng nhau.',
        'Vì $\\mathscr{D}^n \\subset \\mathscr{A}^n$ nên Hình học afin là một bộ phận của Hình học Ơclit (mọi bất biến afin đều là bất biến Ơclit).',
        'Phương pháp hình tương đương afin: muốn chứng minh tính chất afin alpha cho hình H, ta chọn hình H\' đặc biệt (tam giác đều, hình vuông...) tương đương afin với H để giải bằng công cụ Ơclit.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Hình học Ơclit & Quan hệ với Hình học afin',
          content: '<p>Hình học của nhóm các phép dời hình $\\mathscr{D}^n$ trên $\\mathbf{E}^n$ gọi là <strong>hình học Ơclit $n$-chiều</strong>. Hai hình tương đương đối với $\\mathscr{D}^n$ gọi là <strong>bằng nhau</strong>.</p><p>Vì mọi phép dời hình đều là phép biến đổi afin nên $\\mathscr{D}^n \\subset \\mathscr{A}^n$. Do đó <strong>hình học afin là một bộ phận của hình học Ơclit</strong>: mọi tính chất afin đều là tính chất Ơclit, nhưng hình học Ơclit phong phú hơn (có thêm vuông góc, độ dài, góc, diện tích, thể tích...).</p>'
        },
        {
          type: 'theorem',
          title: 'Phương pháp dùng hình tương đương afin để giải bài toán afin',
          content: '<p><strong>Nguyên tắc phương pháp:</strong> Giả sử cần chứng minh hình $H$ có tính chất $\\alpha$, trong đó <strong>$\\alpha$ là một tính chất (bất biến) afin</strong>. Thay vì chứng minh trực tiếp trên hình tổng quát $H$, ta chọn một hình $H\'$ <em>đặc biệt</em> thuộc cùng lớp tương đương afin với $H$ (tức có phép afin $f$ sao cho $f(H) = H\'$), chứng minh $H\'$ có tính chất $\\alpha$ bằng các công cụ mạnh của hình học Ơclit (phép quay, đối xứng, vuông góc, độ dài), rồi suy ngược qua $f^{-1}$ rằng $H$ cũng có tính chất $\\alpha$.</p><p><em>Các cặp tương đương afin kinh điển thường dùng:</em></p><ul><li>Tam giác $ABC$ bất kỳ $\\sim_{\\text{afin}}$ Tam giác đều $A_1B_1C_1$ (hoặc tam giác vuông cân).</li><li>Hình bình hành $ABCD$ bất kỳ $\\sim_{\\text{afin}}$ Hình vuông $A_1B_1C_1D_1$.</li><li>Tứ diện $ABCD$ bất kỳ $\\sim_{\\text{afin}}$ Tứ diện đều $A_1B_1C_1D_1$.</li><li>Đường elip bất kỳ $\\sim_{\\text{afin}}$ Đường tròn.</li></ul>'
        },
        {
          type: 'example',
          title: 'Ví dụ kinh điển: Bài toán trọng tâm tam giác (SGK tr.114-116)',
          content: '<p>Cho tam giác $ABC$. Trên các đường thẳng $BC, CA, AB$ lấy $A\', B\', C\'$ sao cho $(BCA\') = (CAB\') = (ABC\') = \\frac{4}{3}$. Chứng minh hai tam giác $ABC$ và $A\'B\'C\'$ có cùng trọng tâm.</p>',
          steps: [
            '<strong>Bước 1 (Kiểm tra tính afin):</strong> Khái niệm tam giác, tỉ số đơn và trọng tâm đều là các khái niệm bất biến afin, nên bài toán hoàn toàn là bài toán afin.',
            '<strong>Bước 2 (Chuyển sang hình tương đương afin đặc biệt):</strong> Chọn tam giác đều $A_1B_1C_1$ trong $\\mathbf{E}^2$. Vì 3 điểm không thẳng hàng xác định một phép afin duy nhất, tồn tại phép afin $f$ biến $A, B, C$ thành $A_1, B_1, C_1$.',
            'Gọi $A\'_1 = f(A\'), B\'_1 = f(B\'), C\'_1 = f(C\')$ và $G\' = f(G)$ ($G$ là trọng tâm $\\triangle ABC$). Vì phép afin bảo toàn tỉ số đơn và trọng tâm, ta có $(B_1C_1A\'_1) = (C_1A_1B\'_1) = (A_1B_1C\'_1) = \\frac{4}{3}$ và $G\'$ là trọng tâm $\\triangle A_1B_1C_1$.',
            '<strong>Bước 3 (Giải trên $\\triangle$ đều bằng phép dời hình):</strong> Xét phép quay $Q$ góc $120^\\circ$ quanh $G\'$: $Q$ biến $A_1 \\to B_1 \\to C_1 \\to A_1$, do đó $Q$ biến $A\'_1 \\to B\'_1 \\to C\'_1 \\to A\'_1$ (bảo toàn tỉ số đơn). Vì phép quay giữ bất biến trọng tâm của $\\triangle A\'_1B\'_1C\'_1$ mà phép quay $120^\\circ$ có <em>duy nhất điểm kép là $G\'$</em>, nên trọng tâm của $\\triangle A\'_1B\'_1C\'_1$ chính là $G\'$.',
            '<strong>Bước 4 (Chuyển ngược về $H$):</strong> Tác động $f^{-1}$ suy ra $G = f^{-1}(G\')$ cũng là trọng tâm của $\\triangle A\'B\'C\'$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi chết người khi dùng phương pháp tương đương afin',
          content: '<p><strong>TUYỆT ĐỐI KHÔNG</strong> dùng phép tương đương afin cho bài toán chứa yếu tố không phải afin (ví dụ: đường cao, trực tâm, phân giác, tâm đường tròn nội/ngoại tiếp, góc vuông, tỉ số hai đoạn không cùng nằm trên 1 đường thẳng hoặc không song song)! Trước khi chuyển tam giác thường thành tam giác đều, phải ghi rõ: <em>"Vì tất cả giả thiết và kết luận của bài toán chỉ liên quan đến các khái niệm afin..."</em>.</p>'
        }
      ]
    },
    {
      id: '2.8',
      code: '§8',
      title: 'Hình học đồng dạng $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$',
      summary: 'Ánh xạ tuyến tính đồng dạng, phép đồng dạng tỉ số $k$, chứng minh phép đồng dạng là phép afin, nhóm đồng dạng $\\mathscr{S}^n$ và chuỗi bao hàm $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$.',
      keyTakeaways: [
        'Ánh xạ tuyến tính đồng dạng $\\varphi$: $\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = k\\,(\\vec{x} \\cdot \\vec{y})$ (với $k > 0$ nếu $\\dim \\mathbf{E} > 0$).',
        'Phép đồng dạng $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ tỉ số $k > 0$ thỏa $d(M\', N\') = k\\,d(M, N)$ luôn là một phép biến đổi afin.',
        'Chuỗi nhóm: $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$, kéo theo Hình học afin $\\subset$ Hình học đồng dạng $\\subset$ Hình học Ơclit.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Ánh xạ tuyến tính đồng dạng & Phép đồng dạng',
          content: '<p><strong>1. Ánh xạ tuyến tính đồng dạng:</strong> Ánh xạ tuyến tính $\\varphi: \\overline{\\mathbf{E}} \\to \\overline{\\mathbf{E}\'}$ gọi là ánh xạ tuyến tính đồng dạng nếu tồn tại $k \\neq 0$ (thực tế $k > 0$ khi $\\dim\\overline{\\mathbf{E}} > 0$) sao cho:</p>$$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = k \\, (\\vec{x} \\cdot \\vec{y}) \\qquad \\forall \\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}}$$<p><em>Định lí:</em> Mọi ánh xạ $\\varphi: \\overline{\\mathbf{E}} \\to \\overline{\\mathbf{E}}$ thỏa mãn đẳng thức trên tự động là phép biến đổi tuyến tính đồng dạng (biến cơ sở trực chuẩn thành cơ sở trực giao các vectơ có độ dài $\\sqrt{k}$).</p><p><strong>2. Phép đồng dạng:</strong> Phép biến đổi $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ gọi là <strong>phép đồng dạng</strong> tỉ số $k > 0$ nếu với mọi $M, N \\in \\mathbf{E}^n$ ($M\'=f(M), N\'=f(N)$):</p>$$d(M\', N\') = k \\, d(M, N)$$<p><em>Trường hợp riêng:</em> Khi $k = 1$, phép đồng dạng là phép dời hình; phép vị tự tỉ số $m \\neq 0$ là phép đồng dạng tỉ số $|m|$.</p>'
        },
        {
          type: 'theorem',
          title: 'Định lí: Mọi phép đồng dạng đều là phép biến đổi afin & Nhóm đồng dạng $\\mathscr{S}^n$',
          content: '<p><strong>1.</strong> Mọi phép đồng dạng $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ tỉ số $k > 0$ đều là một <strong>phép biến đổi afin</strong>, với phép biến đổi tuyến tính liên kết $\\varphi$ thỏa mãn $|\\varphi(\\vec{x})| = k|\\vec{x}|$ (hay $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = k^2 \\vec{x}\\cdot\\vec{y}$, tức ma trận $B^*B = k^2 I$ trong mục tiêu trực chuẩn).</p><p><strong>2.</strong> Tập hợp các phép đồng dạng của $\\mathbf{E}^n$ lập thành <strong>nhóm đồng dạng $\\mathscr{S}^n$</strong>. Ta có chuỗi bao hàm nhóm:</p>$$\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$$<p>Do đó: <strong>Hình học afin $\\subset$ Hình học đồng dạng $\\subset$ Hình học Ơclit</strong>.</p>',
          proof: '<p>Cố định $O \\in \\mathbf{E}^n$, đặt $O\' = f(O)$ và $\\varphi(\\vec{x}) = \\overrightarrow{O\'M\'}$ với $\\overrightarrow{OM} = \\vec{x}, M\' = f(M)$. Dùng $d^2(M,N) = d^2(O,N) + d^2(O,M) - 2\\overrightarrow{ON}\\cdot\\overrightarrow{OM}$ và tương tự cho $M\', N\'$, kết hợp $d(M\',N\') = k\\,d(M,N)$, ta suy ra $\\overrightarrow{O\'M\'}\\cdot\\overrightarrow{O\'N\'} = k^2 \\overrightarrow{OM}\\cdot\\overrightarrow{ON}$, tức $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = k^2 \\vec{x}\\cdot\\vec{y}$. Theo định lí ở mục 1, $\\varphi$ là phép biến đổi tuyến tính và $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$, vậy $f$ là phép afin.</p><p>Tính nhóm của $\\mathscr{S}^n$: nếu $f, g$ có tỉ số $k_1, k_2$ thì $g \\circ f$ có tỉ số $k_2 k_1$ và $f^{-1}$ có tỉ số $\\frac{1}{k_1}$.</p>'
        },
        {
          type: 'table',
          title: 'So sánh 3 cấp độ Hình học: Afin vs Đồng dạng vs Ơclit',
          content: '<p>Phân biệt rành mạch bất biến của ba nhóm $\\mathscr{A}^n$, $\\mathscr{S}^n$, $\\mathscr{D}^n$ (rất hay ra trong câu hỏi lý thuyết & trắc nghiệm):</p>',
          headers: ['Hình học Afin ($\\mathscr{A}^n$)', 'Hình học Đồng dạng ($\\mathscr{S}^n$)', 'Hình học Ơclit ($\\mathscr{D}^n$)'],
          rows: [
            ['Độc lập điểm, $m$-phẳng, song song, cắt, chéo, tỉ số đơn $(PQR)$, tâm tỉ cự, trọng tâm, trung tuyến, hình bình hành, elip/parabol/hypebol', 'Tất cả bất biến afin + <strong>số đo góc</strong>, tính vuông góc, <strong>tỉ số độ dài hai đoạn thẳng</strong>, tam giác đều, hình vuông, đường tròn, đường cao, phân giác, trung trực, định lí Pitago', 'Tất cả bất biến đồng dạng + <strong>độ dài đoạn thẳng</strong>, khoảng cách $d(M,N)$, chu vi, diện tích, thể tích, đường tròn bán kính $R$ xác định']
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi: Hằng số $k$ và $k^2$ & Kiểm tra phép đồng dạng từ phương trình',
          content: '<p><strong>1.</strong> Để nhận biết nhanh phương trình $[x\'] = B[x] + [b]$ trong mục tiêu trực chuẩn của $\\mathbf{E}^2$ có phải là phép đồng dạng hay không: kiểm tra các cột của $B$ có <strong>đôi một trực giao</strong> và <strong>cùng độ dài $k > 0$</strong> không (tức $B^*B = k^2 I$). Ví dụ $\\begin{cases} x\'_1 = 8x_1 - x_2 + 1 \\\\ x\'_2 = x_1 + 8x_2 \\end{cases}$ (Bài 2.62) có cột $(8,1)$ và $(-1,8)$ trực giao, độ dài $\\sqrt{65}$ $\\Rightarrow$ phép đồng dạng tỉ số $k = \\sqrt{65}$!</p>'
        }
      ]
    },
    {
      id: '2.9',
      code: '§9',
      title: 'Siêu mặt bậc hai trong $\\mathbf{E}^n$: Chéo hóa trực giao & Phương chính',
      summary: 'Đưa siêu mặt bậc hai về $3$ dạng chính tắc Ơclit bằng chéo hóa trực giao và biến đổi mục tiêu trực chuẩn; định nghĩa phương chính, siêu phẳng kính chính và ví dụ chi tiết trong $\\mathbf{E}^3$.',
      keyTakeaways: [
        'Bằng phép đổi mục tiêu trực chuẩn (chéo hóa trực giao $A$ bằng $B$ trực giao: $B^*AB = \\operatorname{diag}$, rồi tịnh tiến/quay phần bậc nhất), mọi siêu mặt bậc hai trong $\\mathbf{E}^n$ đưa về $1$ trong $3$ dạng chính tắc Ơclit.',
        'Hai siêu mặt bậc hai bằng nhau (tương đương Ơclit) khi và chỉ khi có cùng phương trình chính tắc.',
        'Vectơ c != 0 là phương chính của (S) khi và chỉ khi A[c] = lambda[c] (vectơ riêng của A); siêu phẳng kính liên hợp với phương chính là siêu phẳng đối xứng vuông góc.'
      ],
      blocks: [
        {
          type: 'theorem',
          title: '$3$ dạng chính tắc Ơclit của Siêu mặt bậc hai trong $\\mathbf{E}^n$',
          content: '<p>Đối với mọi siêu mặt bậc hai $(S)$ trong $\\mathbf{E}^n$: $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$, luôn tìm được một <strong>mục tiêu trực chuẩn</strong> sao cho phương trình của $(S)$ có một trong ba <strong>dạng chính tắc Ơclit</strong>:</p><ul><li><strong>Dạng (I):</strong> $\\sum_{i=1}^{r} \\lambda_i X_i^2 = 1$ &nbsp; ($1 \\le r \\le n$, $\\lambda_i \\neq 0$)</li><li><strong>Dạng (II):</strong> $\\sum_{i=1}^{r} \\lambda_i X_i^2 = 0$ &nbsp; ($1 \\le r \\le n$, $\\lambda_i \\neq 0$)</li><li><strong>Dạng (III):</strong> $\\sum_{i=1}^{r} b_i X_i^2 + 2m X_{r+1} = 0$ &nbsp; ($1 \\le r < n$, $b_i \\neq 0, m \\neq 0$)</li></ul><p><strong>Hệ quả:</strong> Hai siêu mặt bậc hai trong $\\mathbf{E}^n$ <em>bằng nhau</em> khi và chỉ khi chúng có phương trình chính tắc giống nhau (tức các giá trị riêng khác $0$ và hệ số $m$ trùng khớp sau chuẩn hóa).</p>',
          proof: '<p><strong>Bước 1 (Chéo hóa trực giao phần bậc hai):</strong> Vì $A$ đối xứng thực, tồn tại ma trận trực giao $B$ ($B^*B = I$) sao cho $B^*AB = \\operatorname{diag}(b_1, \\dots, b_r, 0, \\dots, 0)$ với $b_i \\neq 0$. Phép đổi trực chuẩn $[x] = B[x\']$ khử hết các số hạng chữ nhật $x\'_i x\'_j$: $\\sum_{i=1}^r b_i {x\'_i}^2 + 2\\sum_{i=1}^n c_i x\'_i + d = 0$.</p><p><strong>Bước 2 (Tịnh tiến trực chuẩn):</strong> Đặt $x\'\'_i = x\'_i + \\frac{c_i}{b_i}$ ($i=1,\\dots,r$) và $x\'\'_j = x\'_j$ ($j>r$), thu được $\\sum_{i=1}^r b_i {x\'\'_i}^2 + 2\\sum_{j=r+1}^n c_j x\'\'_j + d\' = 0$.</p><p><strong>Bước 3 (Phân loại 3 dạng):</strong> Nếu $c_{r+1} = \\dots = c_n = 0$: khi $d\' \\neq 0$ chia cho $-d\'$ ra Dạng (I); khi $d\' = 0$ ra Dạng (II). Nếu có $c_j \\neq 0$ ($j > r$), tịnh tiến biến $x\'\'_{r+1}$ để khử $d\'$, đặt $m = \\sqrt{\\sum_{j=r+1}^n c_j^2}$ và xoay trực giao không gian con $(x\'\'_{r+1}, \\dots, x\'\'_n)$ với trục mới $X_{r+1} = \\sum_{j=r+1}^n \\frac{c_j}{m} x\'\'_j$ để đưa về Dạng (III).</p>'
        },
        {
          type: 'definition',
          title: 'Phương chính & Siêu phẳng kính chính',
          content: '<p>Cho $(S): [x]^*A[x] + 2[a]^*[x] + a_0 = 0$ trong mục tiêu trực chuẩn. Vectơ $\\vec{c} = (c_1,\\dots,c_n) \\neq \\vec{0}$ gọi là <strong>phương chính</strong> của $(S)$ nếu tồn tại $\\lambda \\in \\mathbf{R}$ sao cho:</p>$$A[c] = \\lambda [c]$$<p>tức $\\vec{c}$ là <em>vectơ riêng</em> của ma trận đối xứng $A$.</p><p><strong>Các tính chất quan trọng:</strong></p><ul><li>Phương chính $\\vec{c}$ không phải là phương tiệm cận $\\iff \\lambda \\neq 0$ (vì $[c]^*A[c] = \\lambda [c]^*[c]$).</li><li>Khi $\\lambda \\neq 0$, siêu phẳng kính liên hợp với phương chính $\\vec{c}$ có phương trình $[c]^*(A[x] + [a]) = 0 \\iff \\lambda [c]^*[x] + [c]^*[a] = 0$, nên nó <strong>vuông góc với phương chính $\\vec{c}$</strong> và gọi là <strong>siêu phẳng kính chính</strong> (chính là siêu phẳng đối xứng trực giao của $(S)$).</li><li>Khi $(S)$ ở dạng $\\sum_{i=1}^n b_i x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0$ thì các vectơ cơ sở $\\vec{e}_1, \\dots, \\vec{e}_n$ đều là các phương chính.</li></ul>'
        },
        {
          type: 'example',
          title: 'Ví dụ giải chi tiết: Chéo hóa trực giao mặt bậc hai trong $\\mathbf{E}^3$ (SGK tr.123–126)',
          content: '<p>Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, đưa mặt $(S): x_1^2 + x_2^2 + 4x_3^2 + 2x_1x_2 + 4x_1x_3 + 4x_2x_3 - 6x_3 + 1 = 0$ về dạng chính tắc Ơclit và gọi tên.</p>',
          steps: [
            'Lập ma trận bậc hai: $A = \\begin{pmatrix} 1 & 1 & 2 \\\\ 1 & 1 & 2 \\\\ 2 & 2 & 4 \\end{pmatrix}$. Đa thức đặc trưng $\\det(A - \\lambda I) = -\\lambda^2(\\lambda - 6) = 0 \\Rightarrow$ giá trị riêng $\\lambda_1 = \\lambda_2 = 0$, $\\lambda_3 = 6$.',
            'Tìm cơ sở trực chuẩn các vectơ riêng: ứng với $\\lambda = 0$ ($x_1 + x_2 + 2x_3 = 0$), chọn $\\vec{a}_1 = (1, -1, 0)$ và chọn $\\vec{a}_2 \\perp \\vec{a}_1$ (thỏa $x_1 - x_2 = 0$), lấy $\\vec{a}_2 = (1, 1, -1)$. Ứng với $\\lambda_3 = 6$, giải $(A - 6I)[x] = 0$ lấy $\\vec{a}_3 = (1, 1, 2)$.',
            'Chuẩn hóa thành cơ sở trực chuẩn $\\vec{u}_1 = \\left(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}, 0\\right)$, $\\vec{u}_2 = \\left(\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, -\\frac{1}{\\sqrt{3}}\\right)$, $\\vec{u}_3 = \\left(\\frac{1}{\\sqrt{6}}, \\frac{1}{\\sqrt{6}}, \\frac{2}{\\sqrt{6}}\\right)$ và lập ma trận trực giao $B = [\\vec{u}_1 \\mid \\vec{u}_2 \\mid \\vec{u}_3]$ (lưu ý $\\det B = +1$).',
            'Đổi tọa độ $[x] = B[x\']$: phần bậc hai thành $B^*AB = \\operatorname{diag}(0, 0, 6)$, còn $x_3 = -\\frac{x\'_2}{\\sqrt{3}} + \\frac{2x\'_3}{\\sqrt{6}}$. Phương trình trở thành: $6{x\'_3}^2 + \\frac{6}{\\sqrt{3}}x\'_2 - \\frac{12}{\\sqrt{6}}x\'_3 + 1 = 0$.',
            'Hoàn thành bình phương theo $x\'_3$: $6\\left(x\'_3 - \\frac{1}{\\sqrt{6}}\\right)^2 + 2\\sqrt{3}\\,x\'_2 = 0$. Tịnh tiến trực chuẩn $\\begin{cases} X_1 = x\'_1 \\\\ X_2 = x\'_2 \\\\ X_3 = x\'_3 - \\frac{1}{\\sqrt{6}} \\end{cases}$, thu được dạng chính tắc: $\\sqrt{3}\\,X_3^2 + X_2 = 0$. Vậy $(S)$ là <strong>mặt trụ parabolic</strong>.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi khi chéo hóa trực giao',
          content: '<p><strong>1.</strong> Với giá trị riêng bội (như $\\lambda = 0$ bội 2 ở ví dụ trên), hai vectơ riêng $\\vec{a}_1, \\vec{a}_2$ <strong>bắt buộc phải trực giao với nhau</strong> trước khi chuẩn hóa!</p><p><strong>2.</strong> Để phép đổi $[x] = B[x\']$ là một phép dời hình thuận (giữ hướng mục tiêu), có thể đổi dấu 1 vectơ riêng nếu cần để đạt $\\det B = +1$. Và luôn kiểm tra $B^*AB$ có đúng bằng $\\operatorname{diag}(\\lambda_1, \\lambda_2, \\lambda_3)$ không để tránh sai số tính toán!</p>'
        }
      ]
    },
    {
      id: '2.10',
      code: '§10',
      title: 'Siêu cầu, Phương tích & Siêu phẳng đẳng phương',
      summary: 'Siêu cầu thực và siêu cầu tổng quát, miền trong/ngoài, siêu tiếp diện, phương tích P(M)/(S) qua định lí cát tuyến và siêu phẳng đẳng phương của hai siêu cầu.',
      keyTakeaways: [
        'Siêu cầu tổng quát $\\sum x_i^2 + 2\\sum a_i x_i + a_0 = 0$ có tâm $I(-a_1, \\dots, -a_n)$ và là siêu cầu thực / điểm / ảo tùy theo dấu của $\\sum a_i^2 - a_0$.',
        'Phương tích của $M_0$ đối với $(S)$: $\\mathscr{P}(M_0)/(S) = f(x^0) = d^2(M_0, I) - r^2 = \\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2}$ (tích vô hướng trên cát tuyến).',
        'Siêu phẳng đẳng phương của hai siêu cầu không đồng tâm $(S_1), (S_2)$ có PT $2([a]-[b])^*[x] + a_0 - b_0 = 0$ và luôn vuông góc với đường thẳng nối tâm $I_1I_2$.'
      ],
      blocks: [
        {
          type: 'definition',
          title: 'Siêu cầu thực, Siêu cầu tổng quát & Miền trong/ngoài',
          content: '<p>Trong $\\mathbf{E}^n$, <strong>siêu cầu thực</strong> tâm $I(a_1,\\dots,a_n)$, bán kính $r > 0$ là $S(I, r) = \\{M \\in \\mathbf{E}^n \\mid d(I, M) = r\\}$, có phương trình trực chuẩn:</p>$$\\sum_{i=1}^{n} (x_i - a_i)^2 = r^2 \\iff \\sum_{i=1}^{n} x_i^2 - 2\\sum_{i=1}^{n} a_i x_i + \\sum_{i=1}^{n} a_i^2 - r^2 = 0$$<p><strong>Siêu cầu tổng quát:</strong> là siêu mặt bậc hai có dạng $\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0 \\iff \\sum_{i=1}^n (x_i + a_i)^2 = \\sum_{i=1}^n a_i^2 - a_0$. Đặt $R^2 = \\sum_{i=1}^n a_i^2 - a_0$:</p><ul><li>$R^2 > 0$: <strong>siêu cầu thực</strong> tâm $I(-a_1,\\dots,-a_n)$, bán kính $r = \\sqrt{R^2}$;</li><li>$R^2 = 0$: <strong>siêu cầu điểm</strong> (chỉ gồm duy nhất điểm $I$);</li><li>$R^2 < 0$: <strong>siêu cầu ảo</strong> (tập rỗng trong $\\mathbf{E}^n$).</li></ul><p><strong>Miền trong & Siêu tiếp diện:</strong> Miền trong $d(I, T) < r$ là một <em>tập lồi</em>; đoạn nối điểm miền trong và miền ngoài cắt $S(I, r)$ tại đúng 1 điểm. Tại $M_0(x_i^0) \\in S(I, r)$, <em>siêu tiếp diện</em> là siêu phẳng qua $M_0$ có vectơ pháp tuyến $\\overrightarrow{IM_0} = (x_1^0 + a_1, \\dots, x_n^0 + a_n)$.</p>'
        },
        {
          type: 'theorem',
          title: 'Phương tích $\\mathscr{P}(M_0)/(S)$ & Định lí cát tuyến',
          content: '<p>Cho siêu cầu $(S): f(x_1,\\dots,x_n) = \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0$ và điểm $M_0(x_1^0, \\dots, x_n^0) \\in \\mathbf{E}^n$. Giá trị:</p>$$\\mathscr{P}(M_0)/(S) = f(x_1^0, \\dots, x_n^0) = \\sum_{i=1}^{n} (x_i^0)^2 + 2\\sum_{i=1}^{n} a_i x_i^0 + a_0 = d^2(M_0, I) - r^2$$<p>được gọi là <strong>phương tích</strong> của điểm $M_0$ đối với siêu cầu $(S)$.</p><p><strong>Định lí:</strong> Nếu đường thẳng $\\Delta$ đi qua $M_0$ cắt siêu cầu $(S)$ tại hai điểm $M_1, M_2$ thì:</p>$$\\mathscr{P}(M_0)/(S) = \\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2}$$<p><em>Hệ quả dấu của phương tích:</em> $\\mathscr{P}(M_0)/(S) > 0$ khi $M_0$ ở miền ngoài; $= 0$ khi $M_0 \\in (S)$; $< 0$ khi $M_0$ ở miền trong.</p>',
          proof: '<p>Gọi $\\vec{u} = (u_1,\\dots,u_n) \\neq \\vec{0}$ là vectơ chỉ phương của $\\Delta$: $[x] = [x^0] + \\lambda [u]$. Giao điểm $M_1, M_2$ ứng với hai nghiệm $\\lambda_1, \\lambda_2$ của phương trình bậc hai:</p>$$([u]^*[u])\\lambda^2 + 2([u]^*[x^0] + [a]^*[u])\\lambda + f(x_1^0, \\dots, x_n^0) = 0$$<p>Theo định lí Viète: $\\lambda_1 \\lambda_2 = \\frac{f(x_1^0,\\dots,x_n^0)}{[u]^*[u]}$. Mặt khác $\\overrightarrow{M_0M_1} = \\lambda_1\\vec{u}$ và $\\overrightarrow{M_0M_2} = \\lambda_2\\vec{u}$, suy ra:</p>$$\\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2} = \\lambda_1 \\lambda_2 \\vec{u}^2 = \\lambda_1 \\lambda_2 ([u]^*[u]) = f(x_1^0, \\dots, x_n^0) = \\mathscr{P}(M_0)/(S)$$'
        },
        {
          type: 'theorem',
          title: 'Siêu phẳng đẳng phương của hai siêu cầu',
          content: '<p>Cho hai siêu cầu $(S_1)$ và $(S_2)$ có tâm không trùng nhau ($I_1 \\neq I_2$):</p>$$(S_1): [x]^*[x] + 2[a]^*[x] + a_0 = 0, \\qquad (S_2): [x]^*[x] + 2[b]^*[x] + b_0 = 0$$<p>Tập hợp các điểm $M \\in \\mathbf{E}^n$ có <strong>cùng phương tích</strong> đối với $(S_1)$ và $(S_2)$ ($\\mathscr{P}(M)/(S_1) = \\mathscr{P}(M)/(S_2)$) là một <strong>siêu phẳng</strong> gọi là <strong>siêu phẳng đẳng phương</strong> của $(S_1)$ và $(S_2)$, có phương trình:</p>$$2([a] - [b])^*[x] + a_0 - b_0 = 0$$<p>Siêu phẳng đẳng phương luôn <strong>vuông góc với đường thẳng nối tâm $I_1 I_2$</strong>.</p>',
          proof: '<p>Điều kiện $\\mathscr{P}(M)/(S_1) = \\mathscr{P}(M)/(S_2) \\iff [x]^*[x] + 2[a]^*[x] + a_0 = [x]^*[x] + 2[b]^*[x] + b_0 \\iff 2([a] - [b])^*[x] + a_0 - b_0 = 0$. Vì $I_1 = (-a_1,\\dots,-a_n) \\neq I_2 = (-b_1,\\dots,-b_n)$ nên $[a] - [b] \\neq 0$, đây là phương trình của một siêu phẳng có vectơ pháp tuyến $\\vec{n} = (a_1 - b_1, \\dots, a_n - b_n) = \\overrightarrow{I_1I_2}$ (ngược dấu $\\overrightarrow{I_2I_1}$), do đó nó vuông góc với đường thẳng $I_1I_2$.</p>'
        },
        {
          type: 'example',
          title: 'Ví dụ: Tìm tâm, bán kính, phương tích & siêu phẳng đẳng phương trong $\\mathbf{E}^3$',
          content: '<p>Trong $\\mathbf{E}^3$ cho $(S_1): x_1^2 + x_2^2 + x_3^2 - 12x_1 + 4x_2 - 6x_3 = 0$ (Bài 2.64a) và $(S_2): 2x_1^2 + 2x_2^2 + 2x_3^2 - 12x_3 - 14 = 0$. Tìm tâm, bán kính của $(S_1), (S_2)$, tính $\\mathscr{P}(M_0)/(S_1)$ với $M_0(1, 0, 1)$, và lập PT mặt phẳng đẳng phương của $(S_1), (S_2)$.</p>',
          steps: [
            'Với $(S_1)$: $a_1 = -6, a_2 = 2, a_3 = -3, a_0 = 0 \\Rightarrow$ tâm $I_1(6, -2, 3)$, bán kính $r_1 = \\sqrt{36 + 4 + 9 - 0} = 7$.',
            'Với $(S_2)$: chia hai vế cho $2$ để chuẩn hóa hệ số bậc hai bằng $1$: $x_1^2 + x_2^2 + x_3^2 - 6x_3 - 7 = 0$ (Bài 2.64b). Suy ra $b_1 = 0, b_2 = 0, b_3 = -3, b_0 = -7 \\Rightarrow$ tâm $I_2(0, 0, 3)$, bán kính $r_2 = \\sqrt{0 + 0 + 9 - (-7)} = 4$.',
            'Phương tích của $M_0(1, 0, 1)$ đối với $(S_1)$: $\\mathscr{P}(M_0)/(S_1) = 1^2 + 0^2 + 1^2 - 12(1) + 4(0) - 6(1) = -16 < 0$ ($M_0$ nằm trong $(S_1)$).',
            'Mặt phẳng đẳng phương của $(S_1)$ và $(S_2)$: lấy hiệu hai phương trình <em>đã chuẩn hóa</em> $(S_1) - (S_2) = 0 \\iff -12x_1 + 4x_2 + 7 = 0$. Vectơ pháp tuyến $\\vec{n} = (-12, 4, 0) = -2\\overrightarrow{I_2I_1}$ vuông góc với $I_1I_2$.'
          ]
        },
        {
          type: 'tip',
          title: 'Bẫy thi cực nguy hiểm về Siêu phẳng đẳng phương & Phương tích',
          content: '<p>Khi tính phương tích $\\mathscr{P}(M_0)/(S)$ hoặc trừ hai phương trình để tìm siêu phẳng đẳng phương, hệ số của $\\sum_{i=1}^n x_i^2$ trong phương trình siêu cầu <strong>BẮT BUỘC phải bằng $1$</strong>! Nếu đề cho $2x_1^2 + 2x_2^2 + 2x_3^2 + \\dots = 0$, phải chia cả phương trình cho $2$ trước khi thế tọa độ $M_0$ hay lấy hiệu $(S_1) - (S_2)$!</p>'
        }
      ]
    }
  ]
};
