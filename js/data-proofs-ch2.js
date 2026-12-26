window.AfinApp = window.AfinApp || {};
window.AfinApp.SELF_STUDY_PROOFS = window.AfinApp.SELF_STUDY_PROOFS || {};
(function () {
  var p = {
    '2.1-u1': {
      title: 'Chứng minh bất đẳng thức Cauchy–Schwarz & Tam giác',
      theorem: 'Với mọi $\\vec{a}, \\vec{b} \\in \\mathbf{V}_E^n$: $|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|$ và $|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$.',
      method: '<strong>Kỹ thuật tam thức bậc hai không âm:</strong> Từ tiên đề xác định dương $(\\vec{a} + t\\vec{b})^2 \\ge 0$ với mọi $t \\in \\mathbf{R}$, xét biệt thức $\\Delta\' \\le 0$; sau đó bình phương hai vế để suy ra bất đẳng thức tam giác.',
      steps: [
        {
          math: 'Nếu $\\vec{b} = \\vec{0}$ thì $|\\vec{a} \\cdot \\vec{0}| = 0 = |\\vec{a}| |\\vec{0}|$ (bất đẳng thức đúng tầm thường). Giả sử $\\vec{b} \\neq \\vec{0}$ (nên $|\\vec{b}|^2 > 0$).',
          why: 'Tách riêng trường hợp $\\vec{b} = \\vec{0}$ để đảm bảo biểu thức bậc hai theo $t$ thực sự có hệ số bậc hai dương.'
        },
        {
          math: 'Xét $f(t) = (\\vec{a} + t\\vec{b})^2 = |\\vec{b}|^2 t^2 + 2(\\vec{a} \\cdot \\vec{b})t + |\\vec{a}|^2 \\ge 0 \\quad (\\forall t \\in \\mathbf{R})$.',
          why: 'Dùng tiên đề xác định dương cùng tính song tuyến tính đối xứng của tích vô hướng.'
        },
        {
          math: 'Do $f(t) \\ge 0$ với mọi $t$ và $|\\vec{b}|^2 > 0$, biệt thức thu gọn phải thỏa $\\Delta\' = (\\vec{a} \\cdot \\vec{b})^2 - |\\vec{a}|^2 |\\vec{b}|^2 \\le 0 \\implies |\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|$.',
          why: 'Nếu $\\Delta\' > 0$ thì tam thức có 2 nghiệm phân biệt nên đổi dấu sang âm giữa hai nghiệm — mâu thuẫn với $f(t) \\ge 0$.'
        },
        {
          math: 'Dấu "$=$" xảy ra $\\iff \\Delta\' = 0 \\iff \\exists t_0 \\in \\mathbf{R}$ để $(\\vec{a} + t_0\\vec{b})^2 = 0 \\iff \\vec{a} + t_0\\vec{b} = \\vec{0}$, tức $\\vec{a}, \\vec{b}$ phụ thuộc tuyến tính.',
          why: 'Nghiệm kép $t_0 = -\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}$ làm vectơ $\\vec{a} + t_0\\vec{b}$ có độ dài bằng $0$.'
        },
        {
          math: '$|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2\\vec{a}\\cdot\\vec{b} + |\\vec{b}|^2 \\le |\\vec{a}|^2 + 2|\\vec{a}||\\vec{b}| + |\\vec{b}|^2 = (|\\vec{a}| + |\\vec{b}|)^2 \\implies |\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$.',
          why: 'Áp dụng $\\vec{a}\\cdot\\vec{b} \\le |\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}||\\vec{b}|$ rồi khai căn hai vế không âm.'
        }
      ],
      examNote: 'Nhiều bài thi hỏi điều kiện dấu "$=$": ở Cauchy–Schwarz chỉ cần $\\vec{a}, \\vec{b}$ <strong>cùng phương</strong> (cùng hoặc ngược chiều), còn ở bất đẳng thức tam giác $|\\vec{a}+\\vec{b}| = |\\vec{a}| + |\\vec{b}|$ bắt buộc $\\vec{a}\\cdot\\vec{b} = |\\vec{a}||\\vec{b}|$ (tức <strong>cùng chiều</strong> hoặc một vectơ bằng $\\vec{0}$).'
    },

    '2.1-u2': {
      title: 'Chứng minh đồng nhất thức Lagrange & tính phản đối xứng của tích hỗn hợp',
      theorem: 'Trong $\\mathbf{V}_E^3$: (1) $|\\vec{a} \\wedge \\vec{b}|^2 = |\\vec{a}|^2 |\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2$; (2) $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c}$ đổi dấu khi hoán vị hai vectơ và bất biến qua hoán vị vòng quanh.',
      method: '<strong>Kỹ thuật tọa độ trực chuẩn thuận & định thức cấp 3:</strong> Biểu diễn hai phép nhân trong một cơ sở trực chuẩn thuận $\\{\\vec{i}, \\vec{j}, \\vec{k}\\}$, khai triển đại số cho Lagrange và dùng tính chất đổi dấu hàng của định thức cho tích hỗn hợp.',
      steps: [
        {
          math: 'Trong cơ sở trực chuẩn thuận, đặt $\\vec{a} = (a_1, a_2, a_3)$, $\\vec{b} = (b_1, b_2, b_3)$. Khi đó $\\vec{a} \\wedge \\vec{b} = (a_2b_3 - a_3b_2,\\; a_3b_1 - a_1b_3,\\; a_1b_2 - a_2b_1)$.',
          why: 'Công thức tọa độ trong cơ sở trực chuẩn thuận giúp kiểm chứng đại số hoàn toàn không phụ thuộc việc vẽ hình hay chia góc nhọn/tù.'
        },
        {
          math: 'Khai triển $|\\vec{a} \\wedge \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2$: ba số hạng chéo $-2a_2b_3a_3b_2 - 2a_3b_1a_1b_3 - 2a_1b_2a_2b_1$ triệt tiêu hoàn toàn với $+2a_2a_3b_2b_3 + 2a_3a_1b_3b_1 + 2a_1a_2b_1b_2$.',
          why: 'Các bình phương còn lại ghép gọn thành $\\sum_{i=1}^3 a_i^2 \\sum_{j=1}^3 b_j^2 = (a_1^2 + a_2^2 + a_3^2)(b_1^2 + b_2^2 + b_3^2)$.'
        },
        {
          math: 'Suy ra $|\\vec{a} \\wedge \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 = |\\vec{a}|^2 |\\vec{b}|^2 \\iff |\\vec{a} \\wedge \\vec{b}|^2 = |\\vec{a}|^2 |\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2$.',
          why: 'Về mặt hình học, đây cũng chính là $|\\vec{a}|^2|\\vec{b}|^2\\sin^2\\varphi = |\\vec{a}|^2|\\vec{b}|^2(1 - \\cos^2\\varphi)$.'
        },
        {
          math: 'Với $\\vec{c} = (c_1, c_2, c_3)$, khai triển theo dòng 3 cho thấy $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c} = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}$.',
          why: 'Đưa tích hỗn hợp về định thức cấp 3 để kế thừa toàn bộ tính chất của định thức.'
        },
        {
          math: 'Đổi chỗ 2 vectơ bất kỳ là đổi chỗ 2 dòng định thức nên đổi dấu: $(\\vec{b}, \\vec{a}, \\vec{c}) = -(\\vec{a}, \\vec{b}, \\vec{c})$. Hoán vị vòng quanh gồm 2 lần đổi chỗ nên dấu là $(-1)^2 = +1$: $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{b}, \\vec{c}, \\vec{a}) = (\\vec{c}, \\vec{a}, \\vec{b})$.',
          why: 'Quy tắc này suy ra trực tiếp cả tính chất $(\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c} = \\vec{a} \\cdot (\\vec{b} \\wedge \\vec{c})$ và điều kiện đồng phẳng $\\det = 0$.'
        }
      ],
      examNote: 'Nếu đề cho $\\vec{a} \\wedge \\vec{b}$ tính từ định nghĩa hình học ($|\\vec{a}||\\vec{b}|\\sin\\varphi$), có thể chứng minh Lagrange nhanh hơn bằng $1 - \\cos^2\\varphi = \\sin^2\\varphi$; còn khi thi tự luận phần tích hỗn hợp, luôn viết biểu thức định thức để chứng minh dấu nhanh và chặt chẽ nhất.'
    },

    '2.1-u3': {
      title: 'Chứng minh điều kiện bằng nhau của hai tích có hướng & vì sao không giản ước được',
      theorem: 'Trong $\\mathbf{V}_E^3$, với $\\vec{c} \\neq \\vec{0}$: $\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c} \\iff \\vec{a} - \\vec{b} \\parallel \\vec{c}$ (tồn tại $t \\in \\mathbf{R}$ để $\\vec{a} = \\vec{b} + t\\vec{c}$). Muốn suy ra $\\vec{a} = \\vec{b}$ cần thêm $\\vec{a} \\cdot \\vec{c} = \\vec{b} \\cdot \\vec{c}$.',
      method: '<strong>Kỹ thuật chuyển vế & đồng nhất thức Lagrange:</strong> Đưa về hiệu $\\vec{d} = \\vec{a} - \\vec{b}$, biến phương trình vectơ thành điều kiện vô hướng $|\\vec{d} \\wedge \\vec{c}|^2 = 0$, rồi đối chiếu với dấu "$=$" của Cauchy–Schwarz.',
      steps: [
        {
          math: 'Đặt $\\vec{d} = \\vec{a} - \\vec{b}$. Nhờ tính phân phối của tích có hướng: $\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c} \\iff (\\vec{a} - \\vec{b}) \\wedge \\vec{c} = \\vec{0} \\iff \\vec{d} \\wedge \\vec{c} = \\vec{0}$.',
          why: 'Chuyển đẳng thức giữa hai vế về bài toán tìm nhân tử (hạt nhân) của phép toán $\\vec{d} \\mapsto \\vec{d} \\wedge \\vec{c}$.'
        },
        {
          math: 'Dùng đồng nhất thức Lagrange: $\\vec{d} \\wedge \\vec{c} = \\vec{0} \\iff |\\vec{d} \\wedge \\vec{c}|^2 = 0 \\iff |\\vec{d}|^2 |\\vec{c}|^2 - (\\vec{d} \\cdot \\vec{c})^2 = 0 \\iff |\\vec{d} \\cdot \\vec{c}| = |\\vec{d}| |\\vec{c}|$.',
          why: 'Vì độ dài chỉ bằng $0$ khi vectơ bằng $\\vec{0}$, ta quy về đúng điều kiện dấu "$=$" của bất đẳng thức Cauchy–Schwarz.'
        },
        {
          math: 'Do $\\vec{c} \\neq \\vec{0}$, dấu "$=$" Cauchy–Schwarz xảy ra $\\iff \\exists t \\in \\mathbf{R}$ sao cho $\\vec{d} = t\\vec{c}$, tức $\\vec{a} - \\vec{b} \\parallel \\vec{c}$ (tương đương $\\vec{a} = \\vec{b} + t\\vec{c}$).',
          why: 'Vì $t \\in \\mathbf{R}$ tùy ý khác $0$ vẫn cho $\\vec{a} \\neq \\vec{b}$, phép "giản ước $\\vec{c}$" hoàn toàn thất bại!'
        },
        {
          math: 'Nếu có thêm $\\vec{a} \\cdot \\vec{c} = \\vec{b} \\cdot \\vec{c}$ thì $\\vec{d} \\cdot \\vec{c} = 0$. Thay vào Lagrange: $|\\vec{d}|^2 |\\vec{c}|^2 = |\\vec{d} \\wedge \\vec{c}|^2 + (\\vec{d} \\cdot \\vec{c})^2 = 0$. Vì $|\\vec{c}|^2 > 0$ nên $|\\vec{d}| = 0 \\implies \\vec{a} = \\vec{b}$.',
          why: 'Thành phần $\\vec{d} \\wedge \\vec{c} = \\vec{0}$ triệt tiêu phần vuông góc với $\\vec{c}$, còn $\\vec{d} \\cdot \\vec{c} = 0$ triệt tiêu phần song song với $\\vec{c}$.'
        }
      ],
      examNote: 'Cặp công thức vàng $\\begin{cases} \\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c} \\\\ \\vec{a} \\cdot \\vec{c} = \\vec{b} \\cdot \\vec{c} \\end{cases}$ ($\\vec{c} \\neq \\vec{0}$) $\\implies \\vec{a} = \\vec{b}$ thường xuất hiện trong các câu hỏi Đúng/Sai; thiếu bất kỳ 1 trong 2 phương trình đều có vô số phản ví dụ!'
    },

    '2.2-u1': {
      title: 'Chứng minh tích vô hướng cảm sinh mêtric chuẩn trên $\\mathbf{E}^n$',
      theorem: 'Nếu $\\mathbf{E}^n$ là không gian afin thực liên kết với $\\mathbf{V}_E^n$ (có dạng song tuyến tính đối xứng xác định dương $\\langle \\cdot, \\cdot \\rangle$), thì $d(M, N) = |\\overrightarrow{MN}| = \\sqrt{\\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle}$ thỏa mãn cả 3 tiên đề mêtric.',
      method: '<strong>Kỹ thuật kiểm chứng trực tiếp 3 tiên đề mêtric:</strong> Kết nối các tiên đề không gian afin (tác động tự do, hệ thức Chasles) với các tiên đề tích vô hướng (xác định dương, song tuyến tính đối xứng, bất đẳng thức tam giác).',
      steps: [
        {
          math: '<strong>(1) Xác định dương:</strong> Do $\\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle \\ge 0$ nên $d(M, N) \\in [0, +\\infty)$ xác định. Hơn nữa $d(M, N) = 0 \\iff \\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle = 0 \\iff \\overrightarrow{MN} = \\vec{0} \\iff M = N$.',
          why: 'Chiều "$\\implies$" bắt buộc cần tiên đề xác định dương của tích vô hướng; bước cuối dùng tiên đề duy nhất của điểm trong không gian afin.'
        },
        {
          math: '<strong>(2) Đối xứng:</strong> Vì $\\overrightarrow{NM} = -\\overrightarrow{MN}$, dùng tính song tuyến tính: $d(N, M) = \\sqrt{\\langle -\\overrightarrow{MN}, -\\overrightarrow{MN} \\rangle} = \\sqrt{(-1)^2 \\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle} = d(M, N)$.',
          why: 'Đảo thứ tự hai điểm chỉ đổi dấu vectơ, và $(-1)^2 = 1$ giữ nguyên giá trị dưới dấu căn.'
        },
        {
          math: '<strong>(3) Bất đẳng thức tam giác:</strong> Với mọi $M, N, P \\in \\mathbf{E}^n$, áp dụng hệ thức Chasles $\\overrightarrow{MP} = \\overrightarrow{MN} + \\overrightarrow{NP}$ và bất đẳng thức tam giác vectơ (mục 2.1-u1).',
          why: 'Chuyển bài toán hình học 3 điểm thành phép cộng 2 vectơ để dùng lại kết quả Cauchy–Schwarz.'
        },
        {
          math: 'Ta được $d(M, P) = |\\overrightarrow{MN} + \\overrightarrow{NP}| \\le |\\overrightarrow{MN}| + |\\overrightarrow{NP}| = d(M, N) + d(N, P)$.',
          why: 'Đủ cả 3 tiên đề nên $(\\mathbf{E}^n, d)$ là một không gian mêtric thực thụ (gọi là mêtric Ơclit).'
        }
      ],
      examNote: 'Giải thích nhanh vì sao SGK cấm trường $\\mathbf{C}$ và cấm bỏ tính xác định dương: nếu dạng song tuyến tính trên $\\mathbf{R}$ không xác định dương (ví dụ $x_1^2 - x_2^2$), căn bậc hai có thể không thực hoặc $d(M, N) = 0$ dù $M \\neq N$ (vi phạm tiên đề 1).'
    },

    '2.2-u2': {
      title: 'Chứng minh mọi $m$-phẳng trong $\\mathbf{E}^n$ đều là không gian Ơclit $\\mathbf{E}^m$',
      theorem: 'Với mọi $m$-phẳng $\\alpha$ trong $\\mathbf{E}^n$ ($0 \\le m \\le n$), phép thu hẹp tích vô hướng của $\\overline{\\mathbf{E}^n}$ xuống không gian vectơ phương $\\vec{\\alpha}$ là một tích vô hướng trên $\\vec{\\alpha}$, biến $\\alpha$ thành không gian Ơclit $\\mathbf{E}^m$.',
      method: '<strong>Kỹ thuật kiểm tra tiên đề trên phép thu hẹp:</strong> Dựa vào tính chất "đóng" của không gian vectơ con $\\vec{\\alpha}$ và tính phổ quát ($\\forall$) của cả 4 tiên đề tích vô hướng.',
      steps: [
        {
          math: 'Theo Chương I, $m$-phẳng $\\alpha = A + \\vec{\\alpha}$ là một không gian afin thực $m$-chiều có không gian vectơ liên kết là không gian con $\\vec{\\alpha} \\subseteq \\overline{\\mathbf{E}^n}$ ($\\dim \\vec{\\alpha} = m$).',
          why: 'Cấu trúc afin đã sẵn có trên $\\alpha$ bất kể điểm mốc $A$ có trùng gốc $O$ hay không.'
        },
        {
          math: 'Định nghĩa phép thu hẹp $g = \\langle \\cdot, \\cdot \\rangle|_{\\vec{\\alpha} \\times \\vec{\\alpha}} : \\vec{\\alpha} \\times \\vec{\\alpha} \\to \\mathbf{R}$ bởi $g(\\vec{u}, \\vec{v}) = \\vec{u} \\cdot \\vec{v}$ với mọi $\\vec{u}, \\vec{v} \\in \\vec{\\alpha}$.',
          why: 'Tích vô hướng cảm sinh giữ nguyên quy tắc tính của không gian mẹ $\\overline{\\mathbf{E}^n}$.'
        },
        {
          math: 'Vì $\\vec{\\alpha}$ là không gian vectơ con nên $\\vec{u}, \\vec{v} \\in \\vec{\\alpha}, \\lambda \\in \\mathbf{R} \\implies \\vec{u} + \\vec{v}, \\lambda\\vec{u} \\in \\vec{\\alpha}$. Ba tiên đề giao hoán, phân phối, thuần nhất đúng trên mọi cặp vectơ của $\\overline{\\mathbf{E}^n}$ nên tự động đúng trên tập con $\\vec{\\alpha}$.',
          why: 'Các đẳng thức dạng "$\\forall$" luôn được bảo toàn khi thu hẹp miền xác định xuống một cấu trúc con.'
        },
        {
          math: '<strong>Xác định dương:</strong> Với mọi $\\vec{u} \\in \\vec{\\alpha} \\subseteq \\overline{\\mathbf{E}^n}$, ta có $g(\\vec{u}, \\vec{u}) = \\vec{u} \\cdot \\vec{u} \\ge 0$; và $g(\\vec{u}, \\vec{u}) = 0 \\iff \\vec{u} = \\vec{0}$ (vectơ không của $\\vec{\\alpha}$ trùng với vectơ không của $\\overline{\\mathbf{E}^n}$).',
          why: 'Do đó $(\\vec{\\alpha}, g)$ là không gian vectơ Ơclit $\\mathbf{V}_E^m$, kéo theo $\\alpha$ là một $\\mathbf{E}^m$ với khoảng cách cảm sinh trùng đúng khoảng cách trong $\\mathbf{E}^n$.'
        }
      ],
      examNote: 'Lưu ý phân biệt với dạng song tuyến tính <em>bất định</em> (như không gian Minkowski): khi đó phép thu hẹp xuống không gian con có thể mất tính không suy biến! Riêng tích vô hướng Ơclit <strong>xác định dương</strong> thì không bao giờ suy biến khi thu hẹp.'
    },

    '2.2-u3': {
      title: 'Chứng minh độ dài và trực giao KHÔNG phải bất biến afin (bằng phép trượt)',
      theorem: 'Phép trượt afin $f(x, y) = (x + y, y)$ thuộc $\\mathscr{A}^2$ nhưng làm biến đổi cả độ dài đoạn thẳng lẫn quan hệ vuông góc; do đó độ dài và trực giao không tồn tại nội tại trong $\\mathbf{A}^n$.',
      method: '<strong>Kỹ thuật phản ví dụ trực tiếp:</strong> Xây dựng một song ánh afin cụ thể ($\\det S \\neq 0$), rồi tính ảnh của hai vectơ đơn vị trực giao $\\vec{e}_1 = (1, 0)$ và $\\vec{e}_2 = (0, 1)$.',
      steps: [
        {
          math: 'Xét ánh xạ $f: \\mathbf{R}^2 \\to \\mathbf{R}^2$, $f(x, y) = (x + y, y)$, viết dạng ma trận $[x\'] = S[x]$ với $S = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$.',
          why: 'Đây là phép trượt ngang (shear): giữ nguyên mọi điểm trên trục $Ox$ và trượt các đường ngang $y = c$ theo tỷ lệ $c$.'
        },
        {
          math: 'Vì $f$ là ánh xạ tuyến tính (nên là ánh xạ afin với $[b] = [0]$) và $\\det S = 1 \\cdot 1 - 1 \\cdot 0 = 1 \\neq 0$, suy ra $f$ là một phép biến đổi afin song ánh ($f \\in \\mathscr{A}^2$).',
          why: 'Kiểm tra $\\det S \\neq 0$ là bắt buộc để đảm bảo $f$ có nghịch đảo $f^{-1}(x\', y\') = (x\' - y\', y\')$.'
        },
        {
          math: '<strong>Phá vỡ độ dài:</strong> Xét $O(0, 0)$ và $B(0, 1)$ có $OB = |\\vec{e}_2| = 1$. Ảnh của chúng là $O\'(0, 0)$ và $B\'(1, 1)$ có $O\'B\' = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\neq 1 = OB$.',
          why: 'Một song ánh afin làm thay đổi độ dài chứng tỏ độ dài không phải bất biến afin.'
        },
        {
          math: '<strong>Phá vỡ trực giao:</strong> Xét $\\vec{e}_1 = (1, 0)$ và $\\vec{e}_2 = (0, 1)$ có $\\vec{e}_1 \\cdot \\vec{e}_2 = 0$ (vuông góc). Qua ánh xạ tuyến tính liên kết $\\varphi(x, y) = (x + y, y)$: $\\varphi(\\vec{e}_1) = (1, 0)$, $\\varphi(\\vec{e}_2) = (1, 1) \\implies \\varphi(\\vec{e}_1) \\cdot \\varphi(\\vec{e}_2) = 1 \\neq 0$.',
          why: 'Góc $90^\\circ$ bị biến thành $45^\\circ$ ($\\cos = \\frac{1}{\\sqrt{2}}$), nên tính vuông góc và số đo góc không phải bất biến afin.'
        }
      ],
      examNote: 'Phép trượt $S$ còn có $\\det S = 1$ nên bảo toàn cả <em>diện tích</em> (hình vuông đơn vị thành hình bình hành diện tích $1$), rất hữu ích để bác bỏ câu bẫy "$\\det A = 1$ thì là phép dời hình"!'
    },

    '2.3-u1': {
      title: 'Chứng minh ma trận chuyển giữa hai cơ sở trực chuẩn là ma trận trực giao',
      theorem: 'Nếu $C$ là ma trận chuyển giữa hai cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ và $\\{\\vec{e}\'_1, \\dots, \\vec{e}\'_n\\}$ của $\\mathbf{V}_E^n$, thì $CC^T = I_n$ (tức $C^{-1} = C^T$) và $\\det C = \\pm 1$.',
      method: '<strong>Kỹ thuật đồng nhất tích vô hướng với tích ma trận:</strong> Viết $\\vec{e}\'_i$ theo $\\vec{e}_j$ (quy ước theo hàng của SGK), tính $\\vec{e}\'_i \\cdot \\vec{e}\'_k$ bằng ký hiệu Kronecker $\\delta_{jl}$ và nhận diện đúng công thức phần tử của $CC^T$.',
      steps: [
        {
          math: 'Theo quy ước SGK, lập $C = (c_{ij})_{n \\times n}$ với hàng $i$ là tọa độ $\\vec{e}\'_i$ trong $\\{\\vec{e}_j\\}$: $\\vec{e}\'_i = \\sum_{j=1}^n c_{ij} \\vec{e}_j$ ($i = 1, \\dots, n$).',
          why: 'Xác định rõ quy ước hàng hay cột ngay đầu bài để không bao giờ viết nhầm $CC^T$ hay $C^TC$ (dù cả hai đều bằng $I_n$!).'
        },
        {
          math: 'Vì hai cơ sở đều trực chuẩn nên $\\vec{e}_j \\cdot \\vec{e}_l = \\delta_{jl}$ và $\\vec{e}\'_i \\cdot \\vec{e}\'_k = \\delta_{ik}$ (bằng $1$ nếu trùng chỉ số, $0$ nếu khác chỉ số).',
          why: 'Tận dụng ký hiệu Kronecker $\\delta$ để rút gọn tổng kép chỉ trong một dòng.'
        },
        {
          math: 'Tính $\\delta_{ik} = \\vec{e}\'_i \\cdot \\vec{e}\'_k = \\sum_{j=1}^n \\sum_{l=1}^n c_{ij} c_{kl} (\\vec{e}_j \\cdot \\vec{e}_l) = \\sum_{j=1}^n \\sum_{l=1}^n c_{ij} c_{kl} \\delta_{jl} = \\sum_{j=1}^n c_{ij} c_{kj} = (CC^T)_{ik}$.',
          why: 'Nhận ra $(C^T)_{jk} = c_{kj}$, nên $\\sum_{j=1}^n c_{ij} (C^T)_{jk}$ chính là phần tử dòng $i$, cột $k$ của $CC^T$.'
        },
        {
          math: 'Vì $(CC^T)_{ik} = \\delta_{ik} = (I_n)_{ik}$ với mọi $i, k$, suy ra $CC^T = I_n$ (tức $C^{-1} = C^T$, kéo theo $C^TC = I_n$). Lấy định thức hai vế: $(\\det C)^2 = \\det(C)\\det(C^T) = \\det(I_n) = 1 \\implies \\det C = \\pm 1$.',
          why: 'Dấu $\\det C = +1$ ứng với đổi mục tiêu cùng hướng, $\\det C = -1$ ứng với đổi hướng mục tiêu.'
        }
      ],
      examNote: 'Lưu ý ký hiệu: SGK hay viết chuyển vị là $C^*$ thay cho $C^T$ ($CC^* = I_n$). Dù dùng quy ước cột $P = C^T$ thì vẫn có $P^TP = PP^T = I_n$ và $\\det P = \\pm 1$.'
    },

    '2.3-u2': {
      title: 'Chứng minh công thức khoảng cách tọa độ trong mục tiêu trực chuẩn',
      theorem: 'Trong mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ của $\\mathbf{E}^n$, với $M(x_1, \\dots, x_n)$ và $N(y_1, \\dots, y_n)$ ta có $d(M, N) = \\sqrt{\\sum_{i=1}^n (y_i - x_i)^2}$.',
      method: '<strong>Kỹ thuật khai triển song tuyến tính theo cơ sở trực chuẩn:</strong> Viết $\\overrightarrow{MN}$ qua hiệu tọa độ, bình phương độ dài bằng tích vô hướng và khử toàn bộ số hạng chéo bằng $\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$.',
      steps: [
        {
          math: 'Theo định nghĩa tọa độ, $\\overrightarrow{OM} = \\sum_{i=1}^n x_i \\vec{e}_i$ và $\\overrightarrow{ON} = \\sum_{i=1}^n y_i \\vec{e}_i$. Áp dụng Chasles: $\\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM} = \\sum_{i=1}^n (y_i - x_i)\\vec{e}_i$.',
          why: 'Chuyển khoảng cách hai điểm về độ dài một vectơ duy nhất để dùng tích vô hướng.'
        },
        {
          math: '$d^2(M, N) = \\overrightarrow{MN} \\cdot \\overrightarrow{MN} = \\left(\\sum_{i=1}^n (y_i - x_i)\\vec{e}_i\\right) \\cdot \\left(\\sum_{j=1}^n (y_j - x_j)\\vec{e}_j\\right) = \\sum_{i=1}^n \\sum_{j=1}^n (y_i - x_i)(y_j - x_j)(\\vec{e}_i \\cdot \\vec{e}_j)$.',
          why: 'Khai triển bằng tiên đề phân phối và thuần nhất; tách riêng hai biến chỉ số $i, j$ để không bỏ sót các số hạng chéo!'
        },
        {
          math: 'Do mục tiêu trực chuẩn nên $\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$: mọi số hạng $i \\neq j$ đều bằng $0$, còn với $i = j$ hệ số bằng $1$. Suy ra $d^2(M, N) = \\sum_{i=1}^n (y_i - x_i)^2$.',
          why: 'Đây chính là định lí Pitago tổng quát lên $n$ chiều trong mục tiêu trực chuẩn.'
        },
        {
          math: 'Vì $d(M, N) \\ge 0$ và $\\sum_{i=1}^n (y_i - x_i)^2 \\ge 0$, lấy căn bậc hai hai vế được $d(M, N) = \\sqrt{\\sum_{i=1}^n (y_i - x_i)^2}$.',
          why: 'Giá trị này không phụ thuộc mục tiêu trực chuẩn đã chọn vì đổi mục tiêu trực chuẩn là phép nhân ma trận trực giao $C$ bảo toàn tổng bình phương.'
        }
      ],
      examNote: 'Mỗi khi tính $d(M, N)$ trong bài thi, kiểm tra câu dẫn "mục tiêu trực chuẩn": nếu đề chỉ nói "mục tiêu afin" thì các số hạng $\\vec{e}_i \\cdot \\vec{e}_j$ ($i \\neq j$) KHÔNG bằng $0$ và phải chuyển sang công thức ma trận Gram (mục 2.3-u3)!'
    },

    '2.3-u3': {
      title: 'Chứng minh công thức tích vô hướng & khoảng cách qua ma trận Gram',
      theorem: 'Trong mục tiêu afin bất kỳ $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ có ma trận Gram $G = (g_{ij})$ với $g_{ij} = \\vec{e}_i \\cdot \\vec{e}_j$, thì $\\vec{x} \\cdot \\vec{y} = [x]^T G [y]$ và $d^2(M, N) = [MN]^T G [MN]$.',
      method: '<strong>Kỹ thuật ma trận hóa tổng kép song tuyến tính:</strong> Giữ nguyên các thừa số $g_{ij} = \\vec{e}_i \\cdot \\vec{e}_j$ thay vì ép thành $\\delta_{ij}$, rồi viết tổng kép dưới dạng tích hàng–ma trận–cột.',
      steps: [
        {
          math: 'Viết $\\vec{x} = \\sum_{i=1}^n x_i \\vec{e}_i$ và $\\vec{y} = \\sum_{j=1}^n y_j \\vec{e}_j$ với các vectơ tọa độ cột $[x] = (x_1, \\dots, x_n)^T$, $[y] = (y_1, \\dots, y_n)^T$.',
          why: 'Tách biệt rõ tọa độ đại số $[x], [y] \\in \\mathbf{R}^n$ với vectơ hình học $\\vec{x}, \\vec{y} \\in \\mathbf{V}_E^n$.'
        },
        {
          math: 'Khai triển song tuyến tính: $\\vec{x} \\cdot \\vec{y} = \\sum_{i=1}^n \\sum_{j=1}^n x_i y_j (\\vec{e}_i \\cdot \\vec{e}_j) = \\sum_{i=1}^n x_i \\left(\\sum_{j=1}^n g_{ij} y_j\\right)$.',
          why: 'Trong cơ sở tổng quát, $g_{ij}$ không còn là $\\delta_{ij}$ mà lập thành ma trận Gram $G$ đối xứng ($g_{ij} = g_{ji}$).'
        },
        {
          math: 'Nhận diện $(G[y])_i = \\sum_{j=1}^n g_{ij} y_j$, nên tổng ngoài cùng chính là tích ma trận cỡ $(1 \\times n)(n \\times 1)$: $\\vec{x} \\cdot \\vec{y} = [x]^T (G[y]) = [x]^T G [y]$.',
          why: 'Lưu ý: $G$ là ma trận đối xứng xác định dương (vì $[x]^T G [x] = |\\vec{x}|^2 > 0$ với mọi $[x] \\neq [0]$), do đó $\\det G > 0$.'
        },
        {
          math: 'Thay $\\vec{x} = \\vec{y} = \\overrightarrow{MN}$ với cột tọa độ $[MN] = [y_N] - [x_M]$: $d^2(M, N) = \\overrightarrow{MN} \\cdot \\overrightarrow{MN} = [MN]^T G [MN]$.',
          why: 'Khi mục tiêu trở về trực chuẩn, $G = I_n$ và công thức thu về $[MN]^T[MN] = \\sum (y_i - x_i)^2$.'
        }
      ],
      examNote: 'Chứng minh nhanh tính chất $\\det G > 0$ hay hỏi trắc nghiệm: nếu $A$ là ma trận chuyển từ cơ sở trực chuẩn sang $\\{\\vec{e}_i\\}$ (theo hàng), ta có $G = AA^T \\implies \\det G = (\\det A)^2 > 0$ khi và chỉ khi $\\{\\vec{e}_i\\}$ độc lập tuyến tính.'
    },

    '2.4-u1': {
      title: 'Chứng minh phân tích trực giao $\\mathbf{V}_E^n = \\vec{\\alpha} \\oplus \\vec{\\alpha}^\\perp$ &amp; tính cực tiểu của hình chiếu vuông góc',
      theorem: 'Với mọi không gian vectơ con $\\vec{\\alpha} \\subseteq \\mathbf{V}_E^n$: (1) $\\mathbf{V}_E^n = \\vec{\\alpha} \\oplus \\vec{\\alpha}^\\perp$ và $\\dim\\vec{\\alpha}^\\perp = n - \\dim\\vec{\\alpha}$; (2) Hình chiếu vuông góc $H$ của $A$ lên phẳng $\\alpha = A_0 + \\vec{\\alpha}$ thỏa $d(A, H) \\le d(A, M)$ với mọi $M \\in \\alpha$.',
      method: '<strong>Kỹ thuật cơ sở trực chuẩn (Gram–Schmidt) + định lí Pitago:</strong> Trừ đi các thành phần chiếu lên cơ sở trực chuẩn của $\\vec{\\alpha}$ để chứng minh phân tích tổng trực tiếp, sau đó áp Pitago cho tam giác vuông $AHM$.',
      steps: [
        {
          math: '<strong>Chứng minh giao tầm thường:</strong> Lấy $\\vec{u} \\in \\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp$. Khi đó $\\vec{u}$ vuông góc với chính nó: $\\vec{u} \\cdot \\vec{u} = 0 \\implies \\vec{u} = \\vec{0}$. Vậy $\\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp = \\{\\vec{0}\\}$.',
          why: 'Chìa khóa nằm ở tiên đề xác định dương; lưu ý điều này thất bại trong không gian giả-Ơclit!'
        },
        {
          math: '<strong>Chứng minh sinh toàn không gian:</strong> Nếu $m = \\dim\\vec{\\alpha} = 0$ thì $\\vec{\\alpha}^\\perp = \\mathbf{V}_E^n$ (xong). Với $m \\ge 1$, chọn một cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_m\\}$ của $\\vec{\\alpha}$ (luôn tồn tại nhờ Gram–Schmidt). Với $\\vec{v} \\in \\mathbf{V}_E^n$ bất kỳ, đặt $\\vec{v}_1 = \\sum_{i=1}^m (\\vec{v} \\cdot \\vec{e}_i)\\vec{e}_i \\in \\vec{\\alpha}$ và $\\vec{v}_2 = \\vec{v} - \\vec{v}_1$.',
          why: 'Công thức $\\vec{v}_1$ chính là hình chiếu trực giao của $\\vec{v}$ xuống $\\vec{\\alpha}$; phần dư $\\vec{v}_2$ sẽ tự động vuông góc với $\\vec{\\alpha}$.'
        },
        {
          math: 'Với mỗi $j = 1, \\dots, m$: $\\vec{v}_2 \\cdot \\vec{e}_j = \\vec{v} \\cdot \\vec{e}_j - \\sum_{i=1}^m (\\vec{v} \\cdot \\vec{e}_i)(\\vec{e}_i \\cdot \\vec{e}_j) = \\vec{v} \\cdot \\vec{e}_j - \\vec{v} \\cdot \\vec{e}_j = 0$. Do $\\{\\vec{e}_j\\}$ sinh $\\vec{\\alpha}$, suy ra $\\vec{v}_2 \\in \\vec{\\alpha}^\\perp$. Vậy $\\mathbf{V}_E^n = \\vec{\\alpha} \\oplus \\vec{\\alpha}^\\perp$ và $\\dim\\vec{\\alpha}^\\perp = n - \\dim\\vec{\\alpha}$.',
          why: 'Từ $\\vec{v}_2 \\perp \\vec{e}_j$ mọi $j$ suy ra $\\vec{v}_2 \\perp \\vec{u}$ với mọi tổ hợp tuyến tính $\\vec{u} \\in \\vec{\\alpha}$ nhờ tính phân phối.'
        },
        {
          math: '<strong>Cực tiểu khoảng cách:</strong> Phân tích duy nhất $\\overrightarrow{AA_0} = \\vec{w}_1 + \\vec{w}_2$ ($\\vec{w}_1 \\in \\vec{\\alpha}, \\vec{w}_2 \\in \\vec{\\alpha}^\\perp$), đặt $H = A_0 - \\vec{w}_1 \\in \\alpha$. Khi đó $\\overrightarrow{AH} = \\overrightarrow{AA_0} + \\overrightarrow{A_0H} = \\vec{w}_2 \\in \\vec{\\alpha}^\\perp$.',
          why: 'Điểm $H$ chính là giao điểm duy nhất của $\\alpha$ với phẳng qua $A$ bù vuông góc với $\\alpha$.'
        },
        {
          math: 'Với mọi $M \\in \\alpha$, ta có $\\overrightarrow{HM} \\in \\vec{\\alpha} \\perp \\overrightarrow{AH}$, nên theo Pitago: $d^2(A, M) = |\\overrightarrow{AH} + \\overrightarrow{HM}|^2 = d^2(A, H) + d^2(H, M) \\ge d^2(A, H)$ (dấu "$=$" $\\iff M = H$).',
          why: 'Đường xiên luôn dài hơn hoặc bằng đường vuông góc nên $d(A, \\alpha) = \\min_{M \\in \\alpha} d(A, M) = d(A, H)$.'
        }
      ],
      examNote: 'Đề hay bẫy ở phân biệt: <em>vuông góc</em> chỉ cần $\\vec{\\alpha} \\perp \\vec{\\beta}$ (không quá 1 điểm chung, có thể chéo nhau); <em>bù vuông góc</em> cần thêm $\\dim\\alpha + \\dim\\beta = n$ (tức $\\vec{\\beta} = \\vec{\\alpha}^\\perp$), khi đó luôn cắt nhau tại đúng 1 điểm duy nhất.'
    },

    '2.4-u2': {
      title: 'Chứng minh tồn tại và duy nhất đường vuông góc chung của hai phẳng chéo nhau hoàn toàn',
      theorem: 'Nếu hai phẳng $\\alpha = M_1 + \\vec{\\alpha}$ và $\\beta = M_2 + \\vec{\\beta}$ trong $\\mathbf{E}^n$ chéo nhau hoàn toàn ($\\alpha \\cap \\beta = \\varnothing$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$), thì tồn tại duy nhất một đường thẳng $\\Delta = IJ$ ($I \\in \\alpha, J \\in \\beta$) vuông góc với cả $\\alpha$ lẫn $\\beta$; hơn nữa $d(\\alpha, \\beta) = d(I, J)$.',
      method: '<strong>Kỹ thuật phân tích tổng trực tiếp 3 không gian:</strong> Đặt $\\vec{\\gamma} = (\\vec{\\alpha} + \\vec{\\beta})^\\perp$, tách $\\overrightarrow{M_1M_2} \\in \\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\vec{\\gamma}$; sự tồn tại và duy nhất của $I, J$ ăn khớp đúng với sự tồn tại và duy nhất của bộ 3 thành phần!',
      steps: [
        {
          math: 'Đặt $\\vec{\\gamma} = (\\vec{\\alpha} + \\vec{\\beta})^\\perp$. Theo mục 2.4-u1 và giả thiết $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$, ta có tổng trực tiếp: $\\mathbf{V}_E^n = (\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\vec{\\gamma} = \\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\vec{\\gamma}$.',
          why: 'Điều kiện $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$ bảo đảm tổng $\\vec{\\alpha} + \\vec{\\beta}$ là tổng trực tiếp (phân tích duy nhất).'
        },
        {
          math: 'Phân tích duy nhất vectơ nối hai điểm gốc: $\\overrightarrow{M_1M_2} = \\vec{u} + \\vec{v} + \\vec{w}$, với $\\vec{u} \\in \\vec{\\alpha}$, $\\vec{v} \\in \\vec{\\beta}$, $\\vec{w} \\in \\vec{\\gamma}$. Do $\\alpha \\cap \\beta = \\varnothing$ nên $\\overrightarrow{M_1M_2} \\notin \\vec{\\alpha} + \\vec{\\beta}$, kéo theo $\\vec{w} \\neq \\vec{0}$.',
          why: 'Chính $\\vec{w} \\neq \\vec{0}$ đảm bảo hai chân $I, J$ phân biệt nhau, xác định được một đường thẳng thực sự!'
        },
        {
          math: '<strong>Tồn tại:</strong> Chọn $I \\in \\alpha$ với $\\overrightarrow{M_1I} = \\vec{u}$ và $J \\in \\beta$ với $\\overrightarrow{M_2J} = -\\vec{v}$. Khi đó $\\overrightarrow{IJ} = \\overrightarrow{IM_1} + \\overrightarrow{M_1M_2} + \\overrightarrow{M_2J} = -\\vec{u} + (\\vec{u} + \\vec{v} + \\vec{w}) - \\vec{v} = \\vec{w} \\in \\vec{\\gamma} \\setminus \\{\\vec{0}\\}$.',
          why: 'Vì $\\vec{w} \\in (\\vec{\\alpha} + \\vec{\\beta})^\\perp$ nên đường thẳng $IJ$ vừa cắt $\\alpha, \\beta$ vừa vuông góc với cả hai phẳng!'
        },
        {
          math: '<strong>Duy nhất:</strong> Giả sử $I\' \\in \\alpha, J\' \\in \\beta$ cũng thỏa $\\overrightarrow{I\'J\'} = \\vec{w}\' \\in \\vec{\\gamma}$. Ta có $\\overrightarrow{M_1M_2} = \\overrightarrow{M_1I\'} + (-\\overrightarrow{J\'M_2}) + \\vec{w}\'$ với ba thành phần lần lượt thuộc $\\vec{\\alpha}, \\vec{\\beta}, \\vec{\\gamma}$. Theo tính duy nhất của tổng trực tiếp: $\\overrightarrow{M_1I\'} = \\vec{u}$, $\\overrightarrow{M_2J\'} = -\\vec{v}$, suy ra $I\' = I, J\' = J$.',
          why: 'Phép gán $I, J$ là song ánh với phép phân tích $\\overrightarrow{M_1M_2}$, không thể có cặp điểm thứ hai!'
        },
        {
          math: '<strong>Khoảng cách nhỏ nhất:</strong> Với mọi $M \\in \\alpha, N \\in \\beta$, viết $\\overrightarrow{MN} = \\overrightarrow{IJ} + (\\overrightarrow{MI} + \\overrightarrow{JN})$. Do $\\overrightarrow{MI} + \\overrightarrow{JN} \\in \\vec{\\alpha} + \\vec{\\beta} \\perp \\overrightarrow{IJ}$, Pitago cho $d^2(M, N) = d^2(I, J) + |\\overrightarrow{MI} + \\overrightarrow{JN}|^2 \\ge d^2(I, J)$.',
          why: 'Dấu "$=$" xảy ra khi $M = I, N = J$, chứng tỏ $d(\\alpha, \\beta) = d(I, J)$.'
        }
      ],
      examNote: 'Nếu đề bỏ điều kiện $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$ (ví dụ hai đường thẳng song song), phép tách $\\vec{u} + \\vec{v}$ KHÔNG duy nhất (có thể cộng thêm $\\vec{t}$ vào $\\vec{u}$ và trừ $\\vec{t}$ khỏi $\\vec{v}$ với $\\vec{t} \\in \\vec{\\alpha} \\cap \\vec{\\beta}$), nên sinh ra <strong>vô số</strong> đường vuông góc chung!'
    },

    '2.4-u3': {
      title: 'Chứng minh công thức khoảng cách từ một điểm đến siêu phẳng',
      theorem: 'Trong mục tiêu trực chuẩn của $\\mathbf{E}^n$, cho điểm $M(x_1, \\dots, x_n)$ và siêu phẳng $H: \\sum_{i=1}^n a_i y_i + b = 0$ ($\\vec{n} = (a_1, \\dots, a_n) \\neq \\vec{0}$). Khi đó $d(M, H) = \\frac{|\\sum_{i=1}^n a_i x_i + b|}{\\sqrt{\\sum_{i=1}^n a_i^2}}$.',
      method: '<strong>Kỹ thuật hình chiếu vuông góc theo pháp tuyến:</strong> Biểu diễn $M = H_0 + t\\vec{n}$ với $H_0 \\in H$, giải ra tham số $t$ bằng cách thế tọa độ $H_0$ vào phương trình $H$, rồi tính $|t\\vec{n}|$.',
      steps: [
        {
          math: 'Không gian phương của $H$ là $\\vec{H} = \\{\\vec{v} \\in \\mathbf{V}_E^n : \\vec{n} \\cdot \\vec{v} = 0\\} = (\\operatorname{span}\\{\\vec{n}\\})^\\perp$, do đó bù vuông góc của $\\vec{H}$ chính là đường thẳng $\\operatorname{span}\\{\\vec{n}\\}$ với $\\vec{n} = (a_1, \\dots, a_n) \\neq \\vec{0}$.',
          why: 'Điều kiện mục tiêu trực chuẩn là bắt buộc để $\\sum a_i v_i$ trùng đúng tích vô hướng $\\vec{n} \\cdot \\vec{v}$.'
        },
        {
          math: 'Gọi $H_0(y_1, \\dots, y_n)$ là hình chiếu vuông góc của $M$ lên $H$. Khi đó $H_0 \\in H$ và $\\overrightarrow{H_0 M} = t\\vec{n}$ với $t \\in \\mathbf{R}$ duy nhất, tức $M = H_0 + t\\vec{n}$ hay $y_i = x_i - t a_i$ ($i = 1, \\dots, n$).',
          why: 'Dùng vectơ pháp tuyến đưa bài toán tìm hình chiếu trong $\\mathbf{E}^n$ về đúng 1 ẩn số $t$ duy nhất!'
        },
        {
          math: 'Vì $H_0 \\in H$, thế $y_i = x_i - t a_i$ vào phương trình $H$: $\\sum_{i=1}^n a_i(x_i - t a_i) + b = 0 \\iff \\left(\\sum_{i=1}^n a_i x_i + b\\right) - t\\sum_{i=1}^n a_i^2 = 0$.',
          why: 'Nhận diện $\\sum_{i=1}^n a_i^2 = |\\vec{n}|^2 > 0$ (do $\\vec{n} \\neq \\vec{0}$).'
        },
        {
          math: 'Giải ra $t = \\frac{\\sum_{i=1}^n a_i x_i + b}{|\\vec{n}|^2}$. Theo mục 2.4-u1: $d(M, H) = d(M, H_0) = |t\\vec{n}| = |t|\\,|\\vec{n}| = \\frac{|\\sum_{i=1}^n a_i x_i + b|}{|\\vec{n}|^2} \\cdot |\\vec{n}| = \\frac{|\\sum_{i=1}^n a_i x_i + b|}{\\sqrt{\\sum_{i=1}^n a_i^2}}$.',
          why: 'Cẩn thận giữ dấu giá trị tuyệt đối $|t|$ vì $t$ âm hay dương tùy $M$ nằm ở nửa không gian nào so với $H$.'
        }
      ],
      examNote: 'Riêng trong $\\mathbf{E}^3$, công thức thu gọn về $\\frac{|a_1x_1 + a_2x_2 + a_3x_3 + b|}{\\sqrt{a_1^2 + a_2^2 + a_3^2}}$. Tuyệt đối KHÔNG dùng công thức này cho đường thẳng trong $\\mathbf{E}^3$ hay $2$-phẳng trong $\\mathbf{E}^4$ (vì chúng không phải siêu phẳng, phải lập bù vuông góc hoặc dùng định thức Gram ở mục 2.4-u4).'
    },

    '2.4-u4': {
      title: 'Chứng minh công thức khoảng cách điểm – m-phẳng bằng định thức Gram',
      theorem: 'Trong $\\mathbf{E}^n$, cho $m$-phẳng $\\alpha = A + \\vec{\\alpha}$ có cơ sở chỉ phương $\\{\\vec{u}_1, \\dots, \\vec{u}_m\\}$ và điểm $M \\in \\mathbf{E}^n$. Khi đó $d(M, \\alpha) = \\sqrt{\\frac{\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM})}{\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m)}}$.',
      method: '<strong>Kỹ thuật khử trực giao trên ma trận Gram:</strong> Tách $\\overrightarrow{AM} = \\overrightarrow{AH} + \\overrightarrow{HM}$, rồi dùng phép biến đổi sơ cấp theo hàng và cột để đưa ma trận Gram cấp $m+1$ về dạng khối đường chéo không đổi định thức.',
      steps: [
        {
          math: 'Vì $\\{\\vec{u}_1, \\dots, \\vec{u}_m\\}$ độc lập tuyến tính nên định thức Gram $\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) = \\det[\\vec{u}_i \\cdot \\vec{u}_j]_{m \\times m} > 0$ (mẫu số khác $0$).',
          why: 'Điều kiện $\\Gamma > 0$ đảm bảo phép chia và khai căn sau cùng hoàn toàn xác định.'
        },
        {
          math: 'Gọi $H$ là hình chiếu vuông góc của $M$ lên $\\alpha$. Khi đó $\\overrightarrow{AH} \\in \\vec{\\alpha}$ nên tồn tại duy nhất $c_1, \\dots, c_m \\in \\mathbf{R}$ sao cho $\\overrightarrow{AH} = \\sum_{k=1}^m c_k \\vec{u}_k$, và $\\overrightarrow{HM} = \\overrightarrow{AM} - \\sum_{k=1}^m c_k \\vec{u}_k \\perp \\vec{u}_i$ ($\\forall i = 1, \\dots, m$).',
          why: 'Viết $\\overrightarrow{HM}$ dưới dạng tổ hợp của cột/hàng cuối trừ đi các cột/hàng trước chính là mấu chốt cho phép biến đổi sơ cấp.'
        },
        {
          math: 'Trong ma trận Gram $G\' = G(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM})$: (1) lấy hàng $(m+1)$ trừ đi $\\sum_{k=1}^m c_k \\cdot (\\text{hàng } k)$; (2) lấy cột $(m+1)$ trừ đi $\\sum_{k=1}^m c_k \\cdot (\\text{cột } k)$. Hai phép biến đổi này đều giữ nguyên $\\det G\'$.',
          why: 'Nhờ tính tuyến tính của tích vô hướng ở mỗi biến, trừ tổ hợp hàng/cột chính xác tương đương thay vectơ $\\overrightarrow{AM}$ bằng $\\overrightarrow{AM} - \\sum c_k \\vec{u}_k = \\overrightarrow{HM}$!'
        },
        {
          math: 'Ma trận mới có phần tử $(i, m+1) = \\vec{u}_i \\cdot \\overrightarrow{HM} = 0$, $(m+1, j) = \\overrightarrow{HM} \\cdot \\vec{u}_j = 0$, và góc $(m+1, m+1) = \\overrightarrow{HM} \\cdot \\overrightarrow{HM} = |\\overrightarrow{HM}|^2$, tức là ma trận khối $\\begin{pmatrix} G(\\vec{u}_1, \\dots, \\vec{u}_m) & \\mathbf{0} \\\\ \\mathbf{0}^T & |\\overrightarrow{HM}|^2 \\end{pmatrix}$.',
          why: 'Mọi phần tử chéo giữa $\\vec{\\alpha}$ và $\\overrightarrow{HM}$ đều bằng $0$ do $\\overrightarrow{HM} \\perp \\vec{\\alpha}$.'
        },
        {
          math: 'Lấy định thức ma trận khối: $\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM}) = \\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) \\cdot |\\overrightarrow{HM}|^2$. Chia cho $\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) > 0$ và khai căn: $d(M, \\alpha) = |\\overrightarrow{HM}| = \\sqrt{\\frac{\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM})}{\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m)}}$.',
          why: 'Ý nghĩa hình học rất đẹp: tỉ số thể tích khối hộp $(m+1)$ chiều chia diện tích đáy $m$ chiều chính là chiều cao $d(M, \\alpha)$!'
        }
      ],
      examNote: 'Công thức này đặc biệt lợi hại trong $\\mathbf{E}^4$ khi tính $d(M, 2\\text{-phẳng})$ (không cần giải hệ tìm hình chiếu $H$!). Với $m=2$, chỉ cần tính một định thức cấp 3 và một định thức cấp 2; nếu $M \\in \\alpha$ thì $\\Gamma$ tử số tự động bằng $0$.'
    },

    '2.5-u1': {
      title: 'Chứng minh tính xác định tốt của góc giữa 2 vectơ & góc giữa 2 đường thẳng',
      theorem: '(1) Với $\\vec{a}, \\vec{b} \\neq \\vec{0}$, tồn tại duy nhất $\\varphi \\in [0, \\pi]$ thỏa $\\cos\\varphi = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|}$. (2) Góc giữa hai đường thẳng $\\Delta_1, \\Delta_2$ có VTCP $\\vec{a}, \\vec{b}$ phải lấy $\\cos\\theta = \\frac{|\\vec{a} \\cdot \\vec{b}|}{|\\vec{a}| |\\vec{b}|} \\in [0, 1]$ để không phụ thuộc cách chọn VTCP.',
      method: '<strong>Kỹ thuật kiểm tra tính đơn trị & bất biến dưới đổi đại diện:</strong> Dùng Cauchy–Schwarz để chặn tỉ số trong $[-1, 1]$ kết hợp tính song ánh của $\\cos$ trên $[0, \\pi]$; sau đó thay $(\\vec{a}, \\vec{b})$ bằng $(\\lambda\\vec{a}, \\mu\\vec{b})$ để thấy vì sao xuất hiện dấu trị tuyệt đối.',
      steps: [
        {
          math: 'Do $\\vec{a}, \\vec{b} \\neq \\vec{0}$ nên $|\\vec{a}| |\\vec{b}| > 0$. Theo bất đẳng thức Cauchy–Schwarz (mục 2.1-u1), $|\\vec{a} \\cdot \\vec{b}| \\le |\\vec{a}| |\\vec{b}|$, suy ra $-1 \\le \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|} \\le 1$.',
          why: 'Nếu không có chặn này, biểu thức $\\arccos$ có thể không tồn tại thực.'
        },
        {
          math: 'Hàm $\\cos: [0, \\pi] \\to [-1, 1]$ là song ánh (liên tục và nghịch biến chặt), nên tồn tại <strong>duy nhất</strong> góc $\\varphi \\in [0, \\pi]$ thỏa $\\cos\\varphi = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|}$.',
          why: 'Chính sự duy nhất này chứng tỏ góc $(\\widehat{\\vec{a}, \\vec{b}})$ được định nghĩa chặt chẽ trong mọi $\\mathbf{V}_E^n$ mà không cần hình vẽ.'
        },
        {
          math: 'Với hai đường thẳng $\\Delta_1, \\Delta_2$, VTCP không định hướng: thay $\\vec{a}, \\vec{b}$ bằng $\\lambda\\vec{a}, \\mu\\vec{b}$ ($\\lambda, \\mu \\in \\mathbf{R} \\setminus \\{0\\}$) vẫn giữ nguyên $\\Delta_1, \\Delta_2$, nhưng $\\frac{(\\lambda\\vec{a}) \\cdot (\\mu\\vec{b})}{|\\lambda\\vec{a}| |\\mu\\vec{b}|} = \\frac{\\lambda\\mu}{|\\lambda\\mu|} \\cdot \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|} = \\pm \\cos\\varphi$.',
          why: 'Nếu $\\lambda\\mu < 0$, góc đổi từ $\\varphi$ sang góc bù $\\pi - \\varphi$ — tức công thức không trị tuyệt đối bị phụ thuộc đại diện!'
        },
        {
          math: 'Lấy trị tuyệt đối: $\\left|\\frac{(\\lambda\\vec{a}) \\cdot (\\mu\\vec{b})}{|\\lambda\\vec{a}| |\\mu\\vec{b}|}\\right| = \\frac{|\\vec{a} \\cdot \\vec{b}|}{|\\vec{a}| |\\vec{b}|} \\in [0, 1]$, khử sạch hệ số $\\operatorname{sgn}(\\lambda\\mu) = \\pm 1$. Do $\\cos: [0, \\frac{\\pi}{2}] \\to [0, 1]$ là song ánh, tồn tại duy nhất $\\theta = \\min(\\varphi, \\pi - \\varphi) \\in [0, \\frac{\\pi}{2}]$.',
          why: 'Vì vậy góc giữa hai đường thẳng luôn xác định duy nhất và nằm trong $[0, \\frac{\\pi}{2}]$.'
        }
      ],
      examNote: 'Nhớ kiểm tra 2 miền góc khác hẳn nhau: góc hai vectơ $\\in [0, \\pi]$ (KHÔNG lấy trị tuyệt đối), góc hai đường thẳng $\\in [0, \\frac{\\pi}{2}]$ (BẮT BUỘC lấy trị tuyệt đối).'
    },

    '2.5-u2': {
      title: 'Chứng minh công thức sin cho góc giữa đường thẳng và siêu phẳng',
      theorem: 'Trong $\\mathbf{E}^n$, góc $\\varphi \\in [0, \\frac{\\pi}{2}]$ giữa đường thẳng $d$ (chỉ phương $\\vec{u} \\neq \\vec{0}$) và siêu phẳng $H$ (pháp tuyến $\\vec{n} \\neq \\vec{0}$) thỏa $\\sin\\varphi = \\cos\\left(\\frac{\\pi}{2} - \\varphi\\right) = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| |\\vec{n}|}$.',
      method: '<strong>Kỹ thuật phân tích trực giao vectơ chỉ phương:</strong> Tách $\\vec{u} = \\vec{u}_H + \\vec{u}_n$ theo $\\mathbf{V}_E^n = \\vec{H} \\oplus \\operatorname{span}\\{\\vec{n}\\}$, rồi dùng Pitago để chuyển từ $\\cos\\varphi = \\frac{|\\vec{u}_H|}{|\\vec{u}|}$ sang $\\sin\\varphi = \\frac{|\\vec{u}_n|}{|\\vec{u}|}$.',
      steps: [
        {
          math: 'Vì $\\vec{H} = (\\operatorname{span}\\{\\vec{n}\\})^\\perp$, theo mục 2.4-u1 ta tách duy nhất $\\vec{u} = \\vec{u}_H + \\vec{u}_n$ với $\\vec{u}_H \\in \\vec{H}$ và $\\vec{u}_n = \\frac{\\vec{u} \\cdot \\vec{n}}{|\\vec{n}|^2} \\vec{n} \\parallel \\vec{n}$.',
          why: 'Chính $\\vec{u}_H$ là vectơ chỉ phương của hình chiếu vuông góc $d\'$ của $d$ lên $H$.'
        },
        {
          math: 'Nếu $\\vec{u}_H = \\vec{0}$ (tức $\\vec{u} \\parallel \\vec{n}$, $d \\perp H$) thì theo định nghĩa $\\varphi = \\frac{\\pi}{2}$ và $|\\vec{u} \\cdot \\vec{n}| = |\\vec{u}||\\vec{n}|$, nên $\\sin\\varphi = 1 = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| |\\vec{n}|}$ đúng.',
          why: 'Xử lý riêng trường hợp $d \\perp H$ vì lúc này hình chiếu $d\'$ suy biến thành một điểm.'
        },
        {
          math: 'Nếu $\\vec{u}_H \\neq \\vec{0}$, góc $\\varphi = (\\widehat{d, d\'}) \\in [0, \\frac{\\pi}{2}]$ thỏa $\\cos\\varphi = \\frac{|\\vec{u} \\cdot \\vec{u}_H|}{|\\vec{u}| |\\vec{u}_H|} = \\frac{|(\\vec{u}_H + \\vec{u}_n) \\cdot \\vec{u}_H|}{|\\vec{u}| |\\vec{u}_H|} = \\frac{|\\vec{u}_H|}{|\\vec{u}|}$ (vì $\\vec{u}_n \\cdot \\vec{u}_H = 0$).',
          why: 'Thấy rõ $\\vec{u}_H$ chính là cạnh kề góc $\\varphi$ trong tam giác vuông cạnh huyền $|\\vec{u}|$.'
        },
        {
          math: 'Theo Pitago, $|\\vec{u}|^2 = |\\vec{u}_H|^2 + |\\vec{u}_n|^2$. Vì $\\varphi \\in [0, \\frac{\\pi}{2}]$ nên $\\sin\\varphi \\ge 0$: $\\sin\\varphi = \\sqrt{1 - \\cos^2\\varphi} = \\frac{|\\vec{u}_n|}{|\\vec{u}|} = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}| |\\vec{n}|}$.',
          why: 'Cách nhìn trực quan: đặt $\\psi = (\\widehat{d, \\Delta_n})$ là góc với đường pháp tuyến $\\Delta_n$, ta có $\\varphi + \\psi = \\frac{\\pi}{2}$ nên $\\sin\\varphi = \\cos\\psi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$.'
        }
      ],
      examNote: 'Trắc nghiệm luôn đặt cả đáp án $\\varphi$ lẫn $\\frac{\\pi}{2} - \\varphi$ để bẫy dùng nhầm $\\cos$ thay $\\sin$ (ví dụ ra $\\frac{1}{2}$ thì chọn $30^\\circ$ mới đúng, $60^\\circ$ là bẫy!).'
    },

    '2.5-u3': {
      title: 'Chứng minh góc giữa hai siêu phẳng bằng góc giữa hai pháp tuyến',
      theorem: 'Trong $\\mathbf{E}^n$, góc $\\varphi \\in [0, \\frac{\\pi}{2}]$ giữa hai siêu phẳng $H_1, H_2$ có vectơ pháp tuyến $\\vec{n}_1, \\vec{n}_2 \\neq \\vec{0}$ thỏa $\\cos\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| |\\vec{n}_2|}$.',
      method: '<strong>Kỹ thuật cắt bằng mặt phẳng trực giao $\\Pi = \\operatorname{span}\\{\\vec{n}_1, \\vec{n}_2\\}$:</strong> Quy bài toán $n$ chiều về một $2$-phẳng Ơclit $\\Pi$ vuông góc với giao tuyến $H_1 \\cap H_2$, rồi dùng phép quay $90^\\circ$ bảo toàn góc bên trong $\\Pi$.',
      steps: [
        {
          math: 'Nếu $H_1 \\parallel H_2$ (hoặc trùng nhau) thì $\\vec{n}_1 \\parallel \\vec{n}_2$, góc hai siêu phẳng là $0$ và $\\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| |\\vec{n}_2|} = 1 = \\cos 0$ (đúng). Xét trường hợp $H_1, H_2$ cắt nhau ($\\vec{n}_1, \\vec{n}_2$ độc lập tuyến tính).',
          why: 'Tách riêng trường hợp song song để bảo đảm $\\operatorname{span}\\{\\vec{n}_1, \\vec{n}_2\\}$ thực sự có số chiều bằng $2$.'
        },
        {
          math: 'Giao tuyến $L = H_1 \\cap H_2$ là một $(n-2)$-phẳng có phương $\\vec{L} = \\vec{H}_1 \\cap \\vec{H}_2 = \\{\\vec{v} : \\vec{v} \\perp \\vec{n}_1,\\; \\vec{v} \\perp \\vec{n}_2\\} = (\\operatorname{span}\\{\\vec{n}_1, \\vec{n}_2\\})^\\perp$.',
          why: 'Do đó bù vuông góc của $\\vec{L}$ chính là mặt phẳng $2$ chiều $\\vec{\\Pi} = \\operatorname{span}\\{\\vec{n}_1, \\vec{n}_2\\}$.'
        },
        {
          math: 'Lấy điểm $P \\in L$ và xét $2$-phẳng $\\Pi = P + \\vec{\\Pi}$ vuông góc với $L$. Khi đó $d_1 = H_1 \\cap \\Pi$ và $d_2 = H_2 \\cap \\Pi$ là hai đường thẳng nằm trong $\\Pi$ thỏa $d_1 \\perp \\vec{n}_1$ và $d_2 \\perp \\vec{n}_2$. Theo định nghĩa, $\\angle(H_1, H_2) = \\angle(d_1, d_2)$.',
          why: 'Vì $\\Pi$ là một không gian Ơclit $2$ chiều $\\mathbf{E}^2$ (mục 2.2-u2), ta dùng được trực tiếp hình học phẳng trong $\\Pi$!'
        },
        {
          math: 'Trong $\\mathbf{E}^2$ ($\\Pi$), phép quay $R_{P, \\pi/2}$ biến đường thẳng qua $P$ song song $\\vec{n}_1$ vào $d_1$ (vì cùng vuông góc với nhau tại $P$ trong $\\Pi$), và tương tự biến đường thẳng song song $\\vec{n}_2$ vào $d_2$. Do phép quay bảo toàn góc: $\\angle(H_1, H_2) = \\angle(d_1, d_2) = \\angle(\\Delta_{\\vec{n}_1}, \\Delta_{\\vec{n}_2})$, suy ra $\\cos\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| |\\vec{n}_2|}$.',
          why: 'Cả hai cặp cạnh đều quay đúng một góc $90^\\circ$ nên góc nhọn giữa hai đường thẳng hoàn toàn không đổi!'
        }
      ],
      examNote: 'Mẹo tổng hợp §2.5 chống nhầm sin/cos: <strong>cùng loại</strong> (đường–đường, hoặc siêu phẳng–siêu phẳng) $\\implies \\cos$; <strong>khác loại</strong> (đường–siêu phẳng) $\\implies \\sin$. Tất cả đều có trị tuyệt đối trên tử và cho góc $\\in [0, \\frac{\\pi}{2}]$.'
    },

    '2.6-u1': {
      title: 'Chứng minh ánh xạ bảo toàn khoảng cách tự động là phép biến đổi afin',
      theorem: 'Mọi ánh xạ $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ thỏa $d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$ đều tự động là một phép biến đổi afin (đẳng cự / phép dời hình) có ánh xạ tuyến tính liên kết trực giao.',
      method: '<strong>Kỹ thuật đồng nhất thức phân cực & tính độ dài hiệu bằng 0:</strong> Dời gốc về $O$ để có ánh xạ vectơ $\\varphi$ giữ nguyên gốc $\\vec{0}$; chứng minh $\\varphi$ bảo toàn tích vô hướng, sau đó chứng minh $|\\varphi(\\vec{x} + \\lambda\\vec{y}) - \\varphi(\\vec{x}) - \\lambda\\varphi(\\vec{y})|^2 = 0$ để suy ra tuyến tính!',
      steps: [
        {
          math: 'Cố định $O \\in \\mathbf{E}^n$, đặt $O\' = f(O)$. Xác định $\\varphi: \\overline{\\mathbf{E}^n} \\to \\overline{\\mathbf{E}^n}$ bởi $\\varphi(\\vec{x}) = \\overrightarrow{O\'f(M)}$ với $M$ duy nhất sao cho $\\overrightarrow{OM} = \\vec{x}$ (nên $\\varphi(\\vec{0}) = \\vec{0}$). Do bảo toàn khoảng cách: $|\\varphi(\\vec{x})| = d(O\', f(M)) = d(O, M) = |\\vec{x}|$.',
          why: 'Chú ý ta CHƯA hề giả thiết $\\varphi$ tuyến tính — chỉ định nghĩa tập hợp từ $f$!'
        },
        {
          math: '<strong>Bảo toàn tích vô hướng (phân cực):</strong> Với $\\vec{x} = \\overrightarrow{OM}, \\vec{y} = \\overrightarrow{ON}$, vì $|\\varphi(\\vec{x}) - \\varphi(\\vec{y})|^2 = d^2(f(M), f(N)) = d^2(M, N) = |\\vec{x} - \\vec{y}|^2$, khai triển hai vế: $|\\varphi(\\vec{x})|^2 + |\\varphi(\\vec{y})|^2 - 2\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = |\\vec{x}|^2 + |\\vec{y}|^2 - 2\\vec{x}\\cdot\\vec{y}$. Khử hai bình phương bằng nhau ta được $\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = \\vec{x} \\cdot \\vec{y}$.',
          why: 'Tích vô hướng được tái tạo duy nhất từ khoảng cách thông qua định lí hàm số côsin (đồng nhất thức phân cực).'
        },
        {
          math: '<strong>Tự động tuyến tính:</strong> Với mọi $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$ và $\\lambda \\in \\mathbf{R}$, đặt $\\vec{w} = \\varphi(\\vec{x} + \\lambda\\vec{y}) - \\varphi(\\vec{x}) - \\lambda\\varphi(\\vec{y})$. Khai triển $|\\vec{w}|^2 = \\vec{w} \\cdot \\vec{w}$ thành 9 tích vô hướng rồi thay mọi $\\varphi(\\vec{u}) \\cdot \\varphi(\\vec{v}) = \\vec{u} \\cdot \\vec{v}$!',
          why: 'Mọi phép thay đều hợp lệ mà không cần $\\varphi$ tuyến tính vì đẳng thức $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$ đã đúng với mọi cặp vectơ.'
        },
        {
          math: 'Toàn bộ biểu thức thu gọn thành $|(\\vec{x} + \\lambda\\vec{y}) - \\vec{x} - \\lambda\\vec{y}|^2 = |\\vec{0}|^2 = 0$. Nhờ tiên đề xác định dương: $\\vec{w} = \\vec{0}$, tức $\\varphi(\\vec{x} + \\lambda\\vec{y}) = \\varphi(\\vec{x}) + \\lambda\\varphi(\\vec{y})$ ($\\varphi$ tuyến tính!).',
          why: 'Kỹ thuật "chứng minh $|\\vec{w}|^2 = 0$ để ép bằng $\\vec{0}$" là một trong những chứng minh đẹp nhất Đại số tuyến tính & Hình học Ơclit!'
        },
        {
          math: '<strong>Song ánh & afin:</strong> Nếu $\\varphi(\\vec{x}) = \\vec{0}$ thì $|\\vec{x}| = |\\varphi(\\vec{x})| = 0 \\implies \\vec{x} = \\vec{0}$ ($\\varphi$ đơn ánh). Do $\\dim\\overline{\\mathbf{E}^n} = n < \\infty$, $\\varphi$ là tự đẳng cấu trực giao. Hơn nữa $\\overrightarrow{f(M)f(N)} = \\varphi(\\overrightarrow{ON}) - \\varphi(\\overrightarrow{OM}) = \\varphi(\\overrightarrow{MN})$, nên $f$ là phép biến đổi afin song ánh!',
          why: 'Tác động từ không gian hữu hạn chiều biến đơn ánh thành song ánh mà không cần thêm giả thiết toàn ánh cho $f$.'
        }
      ],
      examNote: 'Nếu không gian vô hạn chiều, định lí cần thêm giả thiết $f$ toàn ánh (định lí Mazur–Ulam). Trong $\\mathbf{E}^n$ hữu hạn chiều, chỉ cần $d(f(M), f(N)) = d(M, N)$ là TỰ ĐỘNG có cả tính tuyến tính lẫn tính song ánh!'
    },

    '2.6-u2': {
      title: 'Chứng minh điều kiện ma trận $B^T B = I_n$ cho phép dời hình loại $1$ &amp; loại $2$',
      theorem: 'Trong mục tiêu trực chuẩn của $\\mathbf{E}^n$, ánh xạ afin $f: [x\'] = B[x] + [b]$ là phép dời hình $\\iff B^T B = I_n$; khi đó $\\det B = +1$ (loại 1 / thuận) hoặc $\\det B = -1$ (loại 2 / nghịch).',
      method: '<strong>Kỹ thuật dạng toàn phương đối xứng & phân cực:</strong> Biểu diễn $d^2(M\', N\') = d^2(M, N)$ thành $[u]^T(B^TB - I_n)[u] = 0$ với mọi $[u] \\in \\mathbf{R}^n$, rồi dùng tính đối xứng của $B^TB - I_n$ để ép toàn bộ ma trận bằng $0$.',
      steps: [
        {
          math: 'Với hai điểm bất kỳ $M, N$ có cột tọa độ $[x], [y]$, đặt $[u] = [y] - [x]$. Ảnh có tọa độ $[x\'] = B[x] + [b]$ và $[y\'] = B[y] + [b]$, nên $[y\'] - [x\'] = B([y] - [x]) = B[u]$.',
          why: 'Vectơ tịnh tiến $[b]$ triệt tiêu hoàn toàn khi lấy hiệu tọa độ, nên tính dời hình chỉ phụ thuộc ma trận $B$.'
        },
        {
          math: 'Trong mục tiêu trực chuẩn: $d^2(M\', N\') = (B[u])^T(B[u]) = [u]^T (B^T B) [u]$ và $d^2(M, N) = [u]^T I_n [u]$. Do đó $f$ là phép dời hình $\\iff [u]^T (B^T B - I_n)[u] = 0 \\quad (\\forall [u] \\in \\mathbf{R}^n)$.',
          why: 'Nếu $B^TB = I_n$, hiển nhiên đẳng thức đúng và $(\\det B)^2 = 1 \\implies \\det B \\neq 0$ đảm bảo $f$ song ánh.'
        },
        {
          math: '<strong>Chiều thuận:</strong> Đặt $S = B^TB - I_n$, chú ý $S$ đối xứng ($S^T = S$). Dùng phân cực với mọi $[u], [v] \\in \\mathbf{R}^n$: $[u]^T S [v] = \\frac{1}{2}\\bigl(([u]+[v])^T S([u]+[v]) - [u]^T S[u] - [v]^T S[v]\\bigr) = 0$.',
          why: 'Không được suy ngay "$[u]^T S [u] = 0 \\implies S = 0$" nếu thiếu giả thiết $S$ đối xứng (phản ví dụ: ma trận phản đối xứng luôn có $[u]^T A [u] = 0$!).'
        },
        {
          math: 'Cho $[u] = [e_i], [v] = [e_j]$ (cơ sở chính tắc) được $S_{ij} = 0$ với mọi $i, j$, tức $S = 0 \\iff B^T B = I_n$. Lấy định thức hai vế: $(\\det B)^2 = \\det(B^T)\\det(B) = \\det(I_n) = 1 \\implies \\det B = \\pm 1$.',
          why: '$\\det B = +1$ bảo toàn định hướng mục tiêu (dời hình loại 1 / thuận); $\\det B = -1$ đảo hướng mục tiêu (dời hình loại 2 / nghịch).'
        }
      ],
      examNote: 'Cẩn thận bẫy thi: điều kiện $\\det B = +1$ MỘT MÌNH chưa đủ là phép dời hình (phép trượt $(x+y, y)$ cũng có $\\det = +1$). Phải kiểm tra $B^T B = I_n$ (các cột của $B$ dài bằng $1$ và đôi một vuông góc) trước rồi mới xét dấu $\\det B$!'
    },

    '2.6-u3': {
      title: 'Phân loại $4$ dạng phép dời hình trong $\\mathbf{E}^2$ bằng trị riêng của ma trận trực giao $B$',
      theorem: 'Mọi phép dời hình $f: [x\'] = B[x] + [b]$ trong $\\mathbf{E}^2$ ($B^TB = I_2$) thuộc đúng 1 trong 4 dạng: tịnh tiến ($\\det B = +1, B = I_2$), quay ($\\det B = +1, B \\neq I_2$), đối xứng trục ($\\det B = -1$, có điểm kép), hoặc đối xứng trượt ($\\det B = -1$, vô điểm kép).',
      method: '<strong>Kỹ thuật phân tích phổ của ma trận trực giao $2 \\times 2$:</strong> Mọi trị riêng phức $\\lambda$ của $B$ đều có môđun $|\\lambda| = 1$ và tích $\\lambda_1 \\lambda_2 = \\det B \\in \\{+1, -1\\}$; chia hai nhánh theo dấu $\\det B$ và số điểm kép.',
      steps: [
        {
          math: 'Nếu $B\\vec{v} = \\lambda\\vec{v}$ ($\\vec{v} \\in \\mathbf{C}^2 \\setminus \\{\\vec{0}\\}$), thì $|\\lambda|^2 \\|\\vec{v}\\|^2 = (B\\vec{v})^H (B\\vec{v}) = \\vec{v}^H (B^TB) \\vec{v} = \\|\\vec{v}\\|^2 \\implies |\\lambda| = 1$. Hơn nữa $\\lambda_1 \\lambda_2 = \\det B = \\pm 1$.',
          why: 'Các trị riêng thực chỉ có thể là $+1$ hoặc $-1$; các trị riêng phức không thực phải đi thành cặp liên hợp $e^{\\pm i\\varphi}$ ($0 < \\varphi < \\pi$).'
        },
        {
          math: '<strong>Nhánh 1 ($\\det B = +1$):</strong> Nếu $B$ có trị riêng $1$, thì trị riêng kia cũng là $1$ (bội 2), kéo theo $B = I_2$ ($B$ trực giao nên chéo hóa được trên $\\mathbf{C}$). Khi đó $[x\'] = [x] + [b]$ là <strong>phép tịnh tiến</strong> (bao gồm phép đồng nhất khi $[b] = [0]$).',
          why: 'Một ma trận trực giao cấp 2 có trị riêng kép $1$ bắt buộc bằng ma trận đơn vị $I_2$, không thể có khối Jordan không tầm thường.'
        },
        {
          math: 'Nếu $\\det B = +1$ và $1$ KHÔNG là trị riêng (tức $\\lambda = e^{\\pm i\\varphi}$ với $0 < \\varphi \\le \\pi$, $B = \\begin{pmatrix} \\cos\\varphi & -\\sin\\varphi \\\\ \\sin\\varphi & \\cos\\varphi \\end{pmatrix}$), thì $\\det(I_2 - B) = (1 - \\lambda_1)(1 - \\lambda_2) = 2(1 - \\cos\\varphi) > 0$. Hệ $(I_2 - B)[x] = [b]$ có <strong>duy nhất 1 điểm kép $I$</strong>; dời gốc về $I$ cho $[X\'] = B[X]$: <strong>phép quay</strong> tâm $I$ góc $\\varphi$ (nếu $\\varphi = \\pi$: quay $180^\\circ$ / đối xứng tâm).',
          why: 'Mấu chốt phân biệt quay với tịnh tiến là $\\det(I_2 - B) \\neq 0$ đảm bảo tồn tại duy nhất tâm quay $I$.'
        },
        {
          math: '<strong>Nhánh 2 ($\\det B = -1$):</strong> Cặp trị riêng không thể là liên hợp phức (vì $\\lambda\\bar{\\lambda} = |\\lambda|^2 = +1 \\neq -1$), nên bắt buộc là hai trị riêng thực phân biệt $\\lambda_1 = +1$ và $\\lambda_2 = -1$!',
          why: 'Vì $\\lambda_1 \\neq \\lambda_2$ và $B$ trực giao, hai vectơ riêng đơn vị $\\vec{u}_1, \\vec{u}_2$ tự động vuông góc nhau.'
        },
        {
          math: 'Đổi sang mục tiêu trực chuẩn $\\{O; \\vec{u}_1, \\vec{u}_2\\}$, $f$ có dạng $X\' = X + c_1,\\; Y\' = -Y + c_2$. Đặt $Y_1 = Y - \\frac{c_2}{2}$: $X\' = X + c_1,\\; Y\'_1 = -Y_1$. Nếu $c_1 = 0$: tập điểm kép là cả đường thẳng $Y_1 = 0$ (<strong>đối xứng trục</strong>). Nếu $c_1 \\neq 0$: vô nghiệm điểm kép (<strong>đối xứng trượt</strong>).',
          why: 'Chỉ 2 thông số ($\\det B$ và số điểm kép) phân loại trọn vẹn 100% mọi phép dời hình trong $\\mathbf{E}^2$!'
        }
      ],
      examNote: 'Lưu ý nhỏ trong các đề thi: phép đối xứng tâm $I$ trong $\\mathbf{E}^2$ chính là phép quay tâm $I$ góc $180^\\circ$ ($B = -I_2$, $\\det B = +1$, loại 1), đừng nhầm nó sang loại 2 như đối xứng trục!'
    },

    '2.6-u4': {
      title: 'Chứng minh tồn tại và duy nhất trục bất biến của phép đối xứng trượt trong $\\mathbf{E}^2$',
      theorem: 'Nếu phép dời hình $f: [x\'] = B[x] + [b]$ trong $\\mathbf{E}^2$ có $\\det B = -1$ và không có điểm kép, thì tồn tại duy nhất một đường thẳng $d$ thỏa $f(d) = d$, đồng thời $f = T_{\\vec{v}} \\circ s_d = s_d \\circ T_{\\vec{v}}$ với vectơ trượt $\\vec{v} \\neq \\vec{0}$ song song $d$ xác định duy nhất.',
      method: '<strong>Kỹ thuật dạng chuẩn tắc theo cơ sở riêng & kiểm tra mọi phương bất biến:</strong> Đưa $f$ về dạng $(X + c_1, -Y_1)$ với $c_1 \\neq 0$, chứng minh trục $Y_1 = 0$ bất biến, rồi dùng hai phương riêng của $B$ để loại sạch mọi đường thẳng khác.',
      steps: [
        {
          math: 'Theo mục 2.6-u3, vì $\\det B = -1$, $B$ có hai trị riêng phân biệt $\\lambda_1 = +1$ (vectơ riêng đơn vị $\\vec{u}_1$) và $\\lambda_2 = -1$ (vectơ riêng đơn vị $\\vec{u}_2 \\perp \\vec{u}_1$). Trong mục tiêu trực chuẩn $\\{O; \\vec{u}_1, \\vec{u}_2\\}$, $f(x, y) = (x + c_1,\\; -y + c_2)$.',
          why: 'Chưa cần biết trục $d$ ở đâu, cơ sở riêng của $B$ lập tức tách chuyển động thành hai tọa độ độc lập.'
        },
        {
          math: 'Hệ phương trình điểm kép: $\\begin{cases} x = x + c_1 \\\\ y = -y + c_2 \\end{cases} \\iff \\begin{cases} c_1 = 0 \\\\ y = c_2/2 \\end{cases}$. Do giả thiết $f$ không có điểm kép nên bắt buộc $c_1 \\neq 0$.',
          why: 'Cơ sở để chứng minh $f$ thực sự trượt và loại khả năng đường thẳng đứng bất biến ở bước 4.'
        },
        {
          math: '<strong>Tồn tại & phân tích:</strong> Xét đường thẳng $d: y = \\frac{c_2}{2}$ (song song $\\vec{u}_1$). Với $M(x, \\frac{c_2}{2}) \\in d$, ta có $f(M) = (x + c_1, \\frac{c_2}{2}) \\in d \\implies f(d) = d$. Đặt $s_d(x, y) = (x, -y + c_2)$ và $\\vec{v} = c_1\\vec{u}_1 \\neq \\vec{0}$, ta kiểm tra trực tiếp $f = T_{\\vec{v}} \\circ s_d = s_d \\circ T_{\\vec{v}}$.',
          why: 'Với mọi $M(x, y)$, trung điểm của $M$ và $f(M)$ có tung độ $\\frac{y + (-y + c_2)}{2} = \\frac{c_2}{2}$, tức LUÔN nằm trên trục $d$!'
        },
        {
          math: '<strong>Duy nhất:</strong> Giả sử đường thẳng $\\ell$ có VTCP $\\vec{w} \\neq \\vec{0}$ thỏa $f(\\ell) = \\ell$. Khi đó $B\\vec{w} \\parallel \\vec{w}$, nên $\\vec{w}$ là vectơ riêng của $B$: chỉ có thể $\\vec{w} \\parallel \\vec{u}_1$ hoặc $\\vec{w} \\parallel \\vec{u}_2$.',
          why: 'Bước này quét hết mọi phương đường thẳng trên mặt phẳng mà không bỏ sót trường hợp nào.'
        },
        {
          math: 'Nếu $\\vec{w} \\parallel \\vec{u}_2$ ($\\ell: x = x_0$) thì $f(\\ell): x = x_0 + c_1 \\neq \\ell$ (vì $c_1 \\neq 0$, loại). Nếu $\\vec{w} \\parallel \\vec{u}_1$ ($\\ell: y = y_0$) thì $f(\\ell): y = -y_0 + c_2$; yêu cầu $f(\\ell) = \\ell \\iff -y_0 + c_2 = y_0 \\iff y_0 = \\frac{c_2}{2}$, tức $\\ell = d$!',
          why: 'Do $d$ duy nhất nên $s_d$ duy nhất, kéo theo $T_{\\vec{v}} = f \\circ s_d^{-1}$ (tức vectơ trượt $\\vec{v}$) cũng duy nhất.'
        }
      ],
      examNote: 'Mẹo giải nhanh trắc nghiệm tìm trục & vectơ trượt trong 5 giây: (1) Lấy $O(0, 0)$ tính $O_1 = f(O)$ và $O_2 = f(O_1)$, khi đó vectơ trượt là $\\vec{v} = \\frac{1}{2}\\overrightarrow{OO_2}$ (vì $f^2 = T_{2\\vec{v}}$!); (2) Trục $d$ đi qua trung điểm $M_0$ của $OO_1$ và có VTCP là $\\vec{v}$!'
    },

    '2.7-u1': {
      title: 'Chứng minh $\\mathrm{Isom}(\\mathbf{E}^n)$ là nhóm con của $\\mathrm{GA}(\\mathbf{A}^n)$ &amp; tự động kế thừa bất biến afin',
      theorem: 'Nhóm các phép dời hình $\\mathscr{D}^n = \\mathrm{Isom}(\\mathbf{E}^n)$ là một nhóm con của nhóm afin $\\mathscr{A}^n = \\mathrm{GA}(\\mathbf{A}^n)$; do đó mọi phép dời hình tự động bảo toàn trung điểm, tỉ số đơn và tính song song.',
      method: '<strong>Kỹ thuật tiêu chuẩn nhóm con & nguyên lí Erlangen:</strong> Dựa vào kết quả mục 2.6-u1 ($\\mathscr{D}^n \\subseteq \\mathscr{A}^n$), kiểm tra tính đóng với $\\mathrm{id}$, phép hợp thành, phép nghịch đảo; rồi suy ra kế thừa bất biến.',
      steps: [
        {
          math: 'Theo mục 2.6-u1, mỗi phép dời hình $f \\in \\mathrm{Isom}(\\mathbf{E}^n)$ đều là một phép biến đổi afin song ánh, tức $\\mathrm{Isom}(\\mathbf{E}^n) \\subseteq \\mathrm{GA}(\\mathbf{A}^n)$ về mặt tập hợp.',
          why: 'Đây là điều kiện tiên quyết để xét quan hệ nhóm con.'
        },
        {
          math: '<strong>Khác rỗng:</strong> Ánh xạ đồng nhất $\\mathrm{id}$ thỏa $d(\\mathrm{id}(M), \\mathrm{id}(N)) = d(M, N)$, nên $\\mathrm{id} \\in \\mathrm{Isom}(\\mathbf{E}^n)$.',
          why: 'Chứng tỏ tập con chứa phần tử đơn vị của $\\mathrm{GA}(\\mathbf{A}^n)$.'
        },
        {
          math: '<strong>Đóng với hợp thành & nghịch đảo:</strong> Với $f, g \\in \\mathrm{Isom}(\\mathbf{E}^n)$: $d(g(f(M)), g(f(N))) = d(f(M), f(N)) = d(M, N) \\implies g \\circ f \\in \\mathrm{Isom}(\\mathbf{E}^n)$. Với $P, Q \\in \\mathbf{E}^n$, đặt $M = f^{-1}(P), N = f^{-1}(Q)$: $d(f^{-1}(P), f^{-1}(Q)) = d(M, N) = d(f(M), f(N)) = d(P, Q) \\implies f^{-1} \\in \\mathrm{Isom}(\\mathbf{E}^n)$.',
          why: 'Thỏa trọn bộ tiêu chuẩn nhóm con, vậy $\\mathrm{Isom}(\\mathbf{E}^n) \\le \\mathrm{GA}(\\mathbf{A}^n)$ (hơn nữa là nhóm con thực sự vì vị tự $h_{O,2} \\in \\mathscr{A}^n \\setminus \\mathscr{D}^n$).'
        },
        {
          math: '<strong>Kế thừa bất biến afin:</strong> Vì mọi $f \\in \\mathscr{D}^n$ đều thuộc $\\mathscr{A}^n$ (có tự đẳng cấu tuyến tính $\\varphi$ với $\\overrightarrow{f(A)f(B)} = \\varphi(\\overrightarrow{AB})$): (i) $\\overrightarrow{AC} = k\\overrightarrow{AB} \\iff \\overrightarrow{f(A)f(C)} = k\\overrightarrow{f(A)f(B)}$ (bảo toàn tỉ số đơn $(ABC)$ và trung điểm $k = \\frac{1}{2}$); (ii) $\\varphi(\\vec{\\alpha}) = \\varphi(\\vec{\\beta}) \\iff \\vec{\\alpha} = \\vec{\\beta}$ (bảo toàn song song).',
          why: 'Do $\\mathscr{D}^n \\subset \\mathscr{A}^n$, mọi định lí đúng trong toàn $\\mathscr{A}^n$ mặc nhiên đúng trong $\\mathscr{D}^n$ — tức Hình học afin $\\subset$ Hình học Ơclit!'
        }
      ],
      examNote: 'Đề lý thuyết rất thích đảo ngược chiều bao hàm: nhớ quy luật <strong>nhóm càng nhỏ $\\implies$ hình học càng lớn</strong> ($\\mathscr{D}^n \\subset \\mathscr{A}^n \\implies$ Hình học afin $\\subset$ Hình học Ơclit).'
    },

    '2.7-u2': {
      title: 'Chứng minh nguyên lí phương pháp hình tương đương afin trên tam giác',
      theorem: 'Một định lí thuần afin $P$ (giả thiết và kết luận đều là bất biến afin) đúng với mọi tam giác $ABC$ trong $\\mathbf{A}^2$ khi và chỉ khi nó đúng với một tam giác đều $A_0B_0C_0$ trong $\\mathbf{E}^2$.',
      method: '<strong>Kỹ thuật song ánh afin chuyển mục tiêu:</strong> Dùng định lí xác định duy nhất phép afin giữa hai mục tiêu 3 điểm để đưa $\\triangle ABC$ bất kỳ về $\\triangle A_0B_0C_0$, khai thác tính bất biến hai chiều của $f$ và $f^{-1}$.',
      steps: [
        {
          math: '<strong>Chiều ($\\Rightarrow$):</strong> Hiển nhiên, vì $\\triangle A_0B_0C_0 \\subset \\mathbf{E}^2$ là một tam giác hợp lệ của không gian afin $\\mathbf{A}^2$; nếu $P$ đúng với mọi tam giác thì đúng với $\\triangle A_0B_0C_0$.',
          why: 'Mọi không gian Ơclit $\\mathbf{E}^2$ trước hết là một không gian afin $\\mathbf{A}^2$.'
        },
        {
          math: '<strong>Chiều ($\\Leftarrow$):</strong> Giả sử $P$ đúng cho tam giác đều $A_0B_0C_0$. Xét tam giác $ABC$ bất kỳ trong $\\mathbf{A}^2$. Hai bộ 3 điểm không thẳng hàng $\\{A, B, C\\}$ và $\\{A_0, B_0, C_0\\}$ lập thành hai mục tiêu afin $\\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$ và $\\{A_0; \\overrightarrow{A_0B_0}, \\overrightarrow{A_0C_0}\\}$.',
          why: 'Điều kiện không suy biến của tam giác chính là điều kiện độc lập afin của 3 đỉnh!'
        },
        {
          math: 'Theo định lí cơ bản của ánh xạ afin (Chương I), tồn tại <strong>duy nhất một song ánh afin</strong> $f \\in \\mathscr{A}^2$ thỏa $f(A) = A_0$, $f(B) = B_0$, $f(C) = C_0$ (công thức: $f$ giữ nguyên tọa độ afin $(x, y)$ khi đổi từ mục tiêu đầu sang mục tiêu sau).',
          why: 'Đảm bảo $f$ có nghịch đảo $f^{-1} \\in \\mathscr{A}^2$ để có thể kéo kết luận ngược lại tam giác gốc.'
        },
        {
          math: 'Do giả thiết của $P$ là bất biến afin, hình ảnh qua $f$ thỏa giả thiết trên $\\triangle A_0B_0C_0$. Theo giả sử, kết luận của $P$ đúng cho hình ảnh. Tác động $f^{-1} \\in \\mathscr{A}^2$ (cũng bảo toàn kết luận afin!), suy ra kết luận của $P$ đúng cho $\\triangle ABC$.',
          why: 'Sơ đồ truyền tính chất: $\\text{Giả thiết}(\\triangle ABC) \\xrightarrow{f} \\text{Giả thiết}(\\triangle A_0B_0C_0) \\xrightarrow{P} \\text{Kết luận}(\\triangle A_0B_0C_0) \\xrightarrow{f^{-1}} \\text{Kết luận}(\\triangle ABC)$.'
        }
      ],
      examNote: 'Nguyên lí này chỉ áp dụng được khi có <em>đủ</em> 2 chiều bảo toàn afin: nếu một tính chất afin của giả thiết hoặc kết luận bị lẫn từ khóa Ơclit (như độ dài, góc vuông, phân giác, trực tâm), mũi tên $\\xrightarrow{f}$ hoặc $\\xrightarrow{f^{-1}}$ lập tức bị đứt!'
    },

    '2.7-u3': {
      title: 'Chứng minh ví dụ trọng tâm SGK bằng tương đương afin & phản ví dụ trực tâm/phân giác',
      theorem: '(1) Cho $\\triangle ABC$; trên $BC, CA, AB$ lấy $A\', B\', C\'$ sao cho $(BCA\') = (CAB\') = (ABC\') = \\frac{4}{3}$. Khi đó $\\triangle ABC$ và $\\triangle A\'B\'C\'$ có cùng trọng tâm. (2) Phép tương đương afin thất bại với trực tâm và đường phân giác.',
      method: '<strong>Kỹ thuật xoay $120^\\circ$ trên tam giác đều + phản ví dụ phép trượt:</strong> Đưa $\\triangle ABC$ về tam giác đều để tận dụng điểm bất động duy nhất của phép quay $120^\\circ$; sau đó dùng phép trượt $f(x, y) = (x + y, y)$ phá trực tâm và phân giác.',
      steps: [
        {
          math: '<strong>Kiểm tra tính afin:</strong> Các giả thiết (tam giác, điểm thuộc cạnh, tỉ số đơn bằng $\\frac{4}{3}$) và kết luận (trùng trọng tâm $G = \\frac{1}{3}(A + B + C)$) đều là 100% bất biến afin.',
          why: 'Bước sàng lọc bắt buộc trước khi dùng mục 2.7-u2.'
        },
        {
          math: 'Theo mục 2.7-u2, tồn tại $f \\in \\mathscr{A}^2$ đưa $\\triangle ABC$ về tam giác đều $\\triangle A_0B_0C_0$ (trọng tâm $G_0$), đưa $A\', B\', C\'$ về $A\'_0, B\'_0, C\'_0$ vẫn thỏa $(B_0C_0A\'_0) = (C_0A_0B\'_0) = (A_0B_0C\'_0) = \\frac{4}{3}$.',
          why: 'Trên tam giác đều, ta mở khóa được công cụ mạnh của Hình học Ơclit là phép quay!'
        },
        {
          math: 'Xét phép quay $R = R_{G_0, 120^\\circ}$ (một phép dời hình nên bảo toàn tỉ số đơn): $R$ hoán vị vòng quanh $(A_0, B_0, C_0) \\mapsto (B_0, C_0, A_0)$, nên đưa $(B_0, C_0) \\mapsto (C_0, A_0)$. Vì tỉ số đơn bằng $\\frac{4}{3}$ xác định duy nhất điểm chia, suy ra $R(A\'_0) = B\'_0$, $R(B\'_0) = C\'_0$, $R(C\'_0) = A\'_0$.',
          why: 'Do $R$ biến tập đỉnh $\\{A\'_0, B\'_0, C\'_0\\}$ thành chính nó nên $R$ cũng giữ nguyên trọng tâm $G\'_0$ của tam giác này: $R(G\'_0) = G\'_0$.'
        },
        {
          math: 'Vì phép quay góc $120^\\circ \\neq 0^\\circ$ chỉ có <strong>duy nhất 1 điểm kép</strong> là tâm quay $G_0$, suy ra $G\'_0 = G_0$. Tác động $f^{-1} \\in \\mathscr{A}^2$ (bảo toàn trọng tâm): $G\' = f^{-1}(G\'_0) = f^{-1}(G_0) = G$ (đpcm!).',
          why: 'Chẳng cần tính một tọa độ nào — lời giải Ơclit trên tam giác đều ngắn gấp 5 lần cách cộng vectơ!'
        },
        {
          math: '<strong>Phản ví dụ trực tâm & phân giác:</strong> Lấy $\\triangle A_0B_0C_0$ với $A_0(0,0), B_0(1,0), C_0(0,1)$ (vuông cân tại $A_0$, trực tâm $H_0 = A_0$, chân phân giác trong góc $A_0$ là trung điểm $D_0(\\frac{1}{2}, \\frac{1}{2})$). Qua phép trượt afin $f(x, y) = (x + y, y)$: được $A(0,0), B(1,0), C(1,1)$ vuông tại $B$ ($\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 0$) nên trực tâm thật là $H = B(1,0) \\neq A(0,0) = f(H_0)$; còn $f(D_0) = (1, \\frac{1}{2})$ là trung điểm $BC$, nhưng chân phân giác $D$ thỏa $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{1}{\\sqrt{2}} \\neq 1 \\implies D \\neq f(D_0)$.',
          why: 'Cả trực tâm lẫn đường phân giác đều phụ thuộc góc/độ dài nên phép afin phá vỡ hoàn toàn.'
        }
      ],
      examNote: 'Danh sách đỏ cấm dùng hình tương đương afin: <em>đường cao, trực tâm, đường phân giác, đường trung trực, tâm đường tròn nội/ngoại tiếp, tam giác vuông/cân/đều, góc $60^\\circ$</em>. Chỉ cần 1 từ khóa lọt vào đề là phải quay lại giải Ơclit trực tiếp!'
    },

    '2.8-u1': {
      title: 'Chứng minh phép đồng dạng phân tích được thành f = h_{O,k} ∘ g nên là phép afin',
      theorem: 'Mọi ánh xạ $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ thỏa $d(f(M), f(N)) = k\\,d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$ ($k > 0$ cố định) đều phân tích được thành $f = h_{O, k} \\circ g$ ($g$ là phép dời hình), do đó $f$ tự động là một phép biến đổi afin song ánh.',
      method: '<strong>Kỹ thuật khử tỉ số bằng phép vị tự:</strong> Tác động thêm phép vị tự $h_{O, k^{-1}}$ để chia mọi khoảng cách cho $k$, đưa bài toán về đúng định lí đẳng cự đã chứng minh ở mục 2.6-u1!',
      steps: [
        {
          math: 'Cố định một điểm $O \\in \\mathbf{E}^n$ bất kỳ và xét phép vị tự $h_{O, k^{-1}}$ tâm $O$, tỉ số $\\frac{1}{k} > 0$, xác định bởi $\\overrightarrow{O h_{O, k^{-1}}(P)} = \\frac{1}{k} \\overrightarrow{OP}$ ($\\forall P \\in \\mathbf{E}^n$).',
          why: 'Chú ý $h_{O, k^{-1}}$ hiển nhiên là một song ánh afin (phép biến đổi tuyến tính liên kết là $\\frac{1}{k}\\mathrm{id}$) có nghịch đảo là $h_{O, k}$.'
        },
        {
          math: 'Xét ánh xạ hợp thành $g = h_{O, k^{-1}} \\circ f : \\mathbf{E}^n \\to \\mathbf{E}^n$. Với hai điểm bất kỳ $M, N \\in \\mathbf{E}^n$, ta có $\\overrightarrow{g(M)g(N)} = \\frac{1}{k}\\overrightarrow{f(M)f(N)}$.',
          why: 'Phép vị tự tâm $O$ nhân đều mọi vectơ nối hai điểm bất kỳ với hệ số $\\frac{1}{k}$, không phụ thuộc vị trí $f(O)$.'
        },
        {
          math: 'Tính khoảng cách: $d(g(M), g(N)) = \\frac{1}{k} d(f(M), f(N)) = \\frac{1}{k} \\cdot k\\,d(M, N) = d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$.',
          why: 'Thừa số $k$ triệt tiêu hoàn toàn: $g$ chính là một ánh xạ bảo toàn khoảng cách!'
        },
        {
          math: 'Theo mục 2.6-u1, $g$ tự động là một <strong>phép dời hình</strong> (song ánh afin có ánh xạ tuyến tính liên kết trực giao $\\varphi_0$). Tác động $h_{O, k}$ vào bên trái hai vế của $g = h_{O, k^{-1}} \\circ f$ thu được: $f = h_{O, k} \\circ g$.',
          why: 'Vì hợp thành của hai song ánh afin ($h_{O, k}$ và $g$) là song ánh afin, $f$ tự động là phép biến đổi afin với ánh xạ tuyến tính liên kết $\\varphi = k\\varphi_0$ (nên $\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = k^2(\\vec{x} \\cdot \\vec{y})$).'
        }
      ],
      examNote: 'Hỏi nhanh bẫy thi: "$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y})$ nhân với $k$ hay $k^2$?" — Vì $\\varphi = k\\varphi_0$ nên độ dài $|\\varphi(\\vec{x})| = k|\\vec{x}|$ (nhân $k$), còn tích vô hướng nhân $k^2$: $\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = k^2(\\vec{x} \\cdot \\vec{y})$!'
    },

    '2.8-u2': {
      title: 'Chứng minh chuỗi nhóm con thực sự $\\mathscr{D}^n \\subsetneq \\mathscr{S}^n \\subsetneq \\mathscr{A}^n$ &amp; bất biến góc, tỉ số khoảng cách',
      theorem: 'Với $n \\ge 2$, ta có chuỗi bao hàm nhóm con thực sự $\\mathscr{D}^n \\subsetneq \\mathscr{S}^n \\subsetneq \\mathscr{A}^n$; mọi phép đồng dạng $f \\in \\mathscr{S}^n$ bảo toàn góc và tỉ số khoảng cách.',
      method: '<strong>Kỹ thuật kiểm tra cấu trúc nhóm + phản ví dụ phân tầng:</strong> Dùng vị tự $h_{O, 2}$ để tách $\\mathscr{D}^n \\subsetneq \\mathscr{S}^n$ và phép trượt để tách $\\mathscr{S}^n \\subsetneq \\mathscr{A}^n$; rút gọn $k$ và $k^2$ để chứng minh bất biến.',
      steps: [
        {
          math: '<strong>Tính nhóm của $\\mathscr{S}^n$:</strong> $\\mathrm{id} \\in \\mathscr{S}^n$ ($k = 1$). Nếu $f, g \\in \\mathscr{S}^n$ có tỉ số $k_1, k_2 > 0$, thì $d(g(f(M)), g(f(N))) = k_2 d(f(M), f(N)) = (k_2 k_1) d(M, N)$ ($k_2 k_1 > 0$), và $f$ song ánh (mục 2.8-u1) nên $d(f^{-1}(P), f^{-1}(Q)) = \\frac{1}{k_1} d(P, Q)$ ($\\frac{1}{k_1} > 0$).',
          why: 'Chứng tỏ $\\mathscr{S}^n$ là một nhóm phép biến đổi thực thụ.'
        },
        {
          math: '<strong>Bao hàm $\\mathscr{D}^n \\subsetneq \\mathscr{S}^n$:</strong> Mọi $f \\in \\mathscr{D}^n$ là phép đồng dạng tỉ số $k = 1$ nên $\\mathscr{D}^n \\subseteq \\mathscr{S}^n$. Phép vị tự $h_{O, 2}$ có $d(h_{O,2}(M), h_{O,2}(N)) = 2\\,d(M, N) \\neq d(M, N)$ (khi $M \\neq N$), nên $h_{O, 2} \\in \\mathscr{S}^n \\setminus \\mathscr{D}^n$.',
          why: 'Một ví dụ cụ thể đủ khẳng định bao hàm là thực sự (với mọi $n \\ge 1$).'
        },
        {
          math: '<strong>Bao hàm $\\mathscr{S}^n \\subsetneq \\mathscr{A}^n$ ($n \\ge 2$):</strong> Theo mục 2.8-u1, $\\mathscr{S}^n \\subseteq \\mathscr{A}^n$. Phép trượt $s(x_1, x_2, \\dots, x_n) = (x_1 + x_2, x_2, \\dots, x_n)$ có $\\det = 1 \\neq 0$ (nên $s \\in \\mathscr{A}^n$), nhưng $|s(\\vec{e}_1)| / |\\vec{e}_1| = 1$ còn $|s(\\vec{e}_2)| / |\\vec{e}_2| = \\sqrt{2} \\neq 1$, nên $s \\notin \\mathscr{S}^n$.',
          why: 'Phép đồng dạng phải giãn đều theo MỌI phương; phép trượt giãn lệch theo các phương nên bị loại khỏi $\\mathscr{S}^n$ (riêng $n = 1$ thì $\\mathscr{S}^1 = \\mathscr{A}^1$!).'
        },
        {
          math: '<strong>Bất biến tỉ số khoảng cách & góc:</strong> Với $f \\in \\mathscr{S}^n$ (tỉ số $k > 0$, phần tuyến tính $\\varphi = k\\varphi_0$): $\\frac{d(f(A), f(B))}{d(f(C), f(D))} = \\frac{k\\,d(A, B)}{k\\,d(C, D)} = \\frac{d(A, B)}{d(C, D)}$ ($C \\neq D$); và với $\\vec{u}, \\vec{v} \\neq \\vec{0}$: $\\cos(\\widehat{\\varphi(\\vec{u}), \\varphi(\\vec{v})}) = \\frac{k^2(\\vec{u} \\cdot \\vec{v})}{(k|\\vec{u}|)(k|\\vec{v}|)} = \\frac{\\vec{u} \\cdot \\vec{v}}{|\\vec{u}| |\\vec{v}|} = \\cos(\\widehat{\\vec{u}, \\vec{v}})$.',
          why: 'Hệ số $k$ triệt tiêu trong tỉ số độ dài, còn $k^2$ triệt tiêu trong côsin góc (kéo theo bảo toàn tính vuông góc, tam giác đều, đường tròn).'
        }
      ],
      examNote: 'Chú ý trường hợp biên lý thuyết: với $n = 1$, mọi song ánh afin $x\' = ax + b$ ($a \\neq 0$) đều là phép đồng dạng tỉ số $k = |a|$, nên $\\mathscr{S}^1 = \\mathscr{A}^1$; chỉ từ $n \\ge 2$ mới có $\\mathscr{S}^n \\subsetneq \\mathscr{A}^n$!'
    },

    '2.8-u3': {
      title: 'Chứng minh dấu hiệu $B^T B = k^2 I_n$ &amp; tỉ lệ diện tích $k^2$, thể tích $k^3$',
      theorem: 'Trong mục tiêu trực chuẩn của $\\mathbf{E}^n$, phép biến đổi $f: [x\'] = B[x] + [b]$ là phép đồng dạng tỉ số $k > 0$ $\\iff B^T B = k^2 I_n$. Khi đó $|\\det B| = k^n$, diện tích ($2$-chiều) nhân $k^2$ và thể tích ($3$-chiều) nhân $k^3$.',
      method: '<strong>Kỹ thuật phân cực với $k^2 I_n$ & định thức ma trận ảnh:</strong> Chuyển điều kiện khoảng cách về $[u]^T(B^TB - k^2 I_n)[u] = 0$, lấy định thức suy ra $|\\det B| = k^n$ và áp công thức diện tích/thể tích.',
      steps: [
        {
          math: 'Với $[u] = [y] - [x]$, $d^2(M\', N\') = k^2 d^2(M, N) \\iff (B[u])^T(B[u]) = k^2 [u]^T[u] \\iff [u]^T(B^T B - k^2 I_n)[u] = 0$ với mọi $[u] \\in \\mathbf{R}^n$.',
          why: 'Giống mục 2.6-u2 nhưng thay $I_n$ bằng $k^2 I_n$; lưu ý vectơ $[b]$ lại tự triệt tiêu.'
        },
        {
          math: 'Vì $B^T B - k^2 I_n$ là ma trận đối xứng, áp dụng phân cực (mục 2.6-u2) suy ra $f$ là phép đồng dạng tỉ số $k > 0 \\iff B^T B = k^2 I_n$.',
          why: 'Đọc trực tiếp trên các cột $\\vec{c}_1, \\dots, \\vec{c}_n$ của $B$: $\\vec{c}_i \\cdot \\vec{c}_j = k^2 \\delta_{ij}$, tức các cột <strong>đôi một trực giao VÀ cùng độ dài $k$</strong>.'
        },
        {
          math: 'Lấy định thức hai vế: $\\det(B^T B) = (\\det B)^2 = \\det(k^2 I_n) = (k^2)^n = k^{2n}$. Vì $k > 0$, khai căn bậc hai được $|\\det B| = k^n$.',
          why: 'Cẩn thận nhớ quy tắc $\\det(c I_n) = c^n$ (mũ $n$ theo số chiều không gian!).'
        },
        {
          math: '<strong>Diện tích & thể tích:</strong> Với hình bình hành dựng trên $\\vec{u}, \\vec{v}$ trong $\\mathbf{E}^2$: $S\' = |\\det[B\\vec{u}, B\\vec{v}]| = |\\det B|\\,|\\det[\\vec{u}, \\vec{v}]| = k^2 S$ (tổng quát trong $\\mathbf{E}^n$: $S\' = |\\varphi(\\vec{u})||\\varphi(\\vec{v})|\\sin\\theta\' = k^2 |\\vec{u}||\\vec{v}|\\sin\\theta = k^2 S$). Tương tự, thể tích hình hộp trong $\\mathbf{E}^3$: $V\' = |\\det B|\\,V = k^3 V$.',
          why: 'Quy luật chung theo số chiều: đại lượng $p$-chiều luôn được nhân lên $k^p$ lần!'
        }
      ],
      examNote: 'Hai bẫy phổ biến nhất: (1) Thấy $B^TB = 25I_2$ lại chọn $k = 25$ (quên lấy căn $k = \\sqrt{25} = 5$!); (2) Trong $\\mathbf{E}^3$, biết $|\\det B| = 8$ thì tỉ số đồng dạng là $k = \\sqrt[3]{8} = 2$ và diện tích chỉ nhân $k^2 = 4$, không phải $8$!'
    },

    '2.9-u1': {
      title: 'Chứng minh 3 dạng chính tắc Ơclit của siêu mặt bậc hai bằng định lí phổ',
      theorem: 'Mọi siêu mặt bậc hai $(S): [x]^T A [x] + 2[a]^T[x] + a_0 = 0$ ($A = A^T \\neq 0$) trong $\\mathbf{E}^n$ đều đưa được qua phép đổi mục tiêu trực chuẩn về đúng một trong 3 dạng: (I) $\\sum_{i=1}^r \\mu_i X_i^2 = 1$; (II) $\\sum_{i=1}^r \\lambda_i X_i^2 = 0$; (III) $\\sum_{i=1}^r \\lambda_i X_i^2 + 2p X_{r+1} = 0$ ($p > 0$).',
      method: '<strong>Kỹ thuật định lí phổ cho ma trận đối xứng thực + hoàn thành bình phương:</strong> Xoay mục tiêu bằng ma trận trực giao $P$ để triệt tiêu toàn bộ số hạng chéo $x_i x_j$, rồi tịnh tiến trục để khử số hạng bậc nhất mà tuyệt đối KHÔNG co giãn trục.',
      steps: [
        {
          math: 'Vì $A \\in M_n(\\mathbf{R})$ đối xứng thực ($A^T = A$), theo <strong>Định lí phổ</strong> tồn tại cơ sở trực chuẩn gồm các vectơ riêng của $A$, lập thành ma trận trực giao $P$ ($P^TP = I_n$) sao cho $P^T A P = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_r, 0, \\dots, 0)$, với $\\lambda_1, \\dots, \\lambda_r \\in \\mathbf{R} \\setminus \\{0\\}$ ($r = \\operatorname{rank} A$).',
          why: 'Trong khi Chương I dùng phép biến đổi afin tùy ý để ép $\\lambda_i = \\pm 1$, Chương II bắt buộc dùng ma trận trực giao $P$ nên độ lớn $|\\lambda_i|$ được giữ nguyên!'
        },
        {
          math: 'Đổi mục tiêu trực chuẩn $[x] = P[y]$ (dời hình): phương trình mất hết số hạng chữ nhật $y_i y_j$, trở thành $\\sum_{i=1}^r \\lambda_i y_i^2 + 2\\sum_{i=1}^r b_i y_i + 2\\sum_{j=r+1}^n b_j y_j + a_0 = 0$, với $[b] = P^T[a]$.',
          why: 'Lưu ý: phải đổi đồng thời cả phần bậc nhất $[a]$ sang $[b] = P^T[a]$, không được giữ nguyên $[a]$ cũ!'
        },
        {
          math: 'Với mỗi $i = 1, \\dots, r$ (do $\\lambda_i \\neq 0$), hoàn thành bình phương bằng phép tịnh tiến $z_i = y_i + \\frac{b_i}{\\lambda_i}$ và $z_j = y_j$ ($j > r$): $\\sum_{i=1}^r \\lambda_i z_i^2 + 2\\sum_{j=r+1}^n b_j z_j + c = 0$, với $c = a_0 - \\sum_{i=1}^r \\frac{b_i^2}{\\lambda_i}$.',
          why: 'Phép tịnh tiến cũng là phép đổi mục tiêu trực chuẩn (ma trận $I_n$), giữ nguyên các giá trị riêng $\\lambda_i$.'
        },
        {
          math: '<strong>Trường hợp 1 ($b_{r+1} = \\dots = b_n = 0$):</strong> Nếu $c \\neq 0$, chia cả phương trình cho $-c$ và đặt $\\mu_i = -\\lambda_i/c \\neq 0$ được <strong>Dạng (I)</strong>: $\\sum_{i=1}^r \\mu_i X_i^2 = 1$. Nếu $c = 0$, ta có ngay <strong>Dạng (II)</strong>: $\\sum_{i=1}^r \\lambda_i X_i^2 = 0$.',
          why: 'Cả hai dạng này đều nhận gốc mới làm tâm đối xứng.'
        },
        {
          math: '<strong>Trường hợp 2 ($\\vec{b}\' = (b_{r+1}, \\dots, b_n) \\neq \\vec{0}$):</strong> Trong không gian $(n - r)$ chiều cuối, xoay trực giao sao cho trục $z\'_{r+1}$ cùng phương $\\vec{b}\'$ để $2\\sum_{j=r+1}^n b_j z_j = 2p z\'_{r+1}$ với $p = |\\vec{b}\'| > 0$; cuối cùng tịnh tiến $X_{r+1} = z\'_{r+1} + \\frac{c}{2p}$ khử $c$, được <strong>Dạng (III)</strong>: $\\sum_{i=1}^r \\lambda_i X_i^2 + 2p X_{r+1} = 0$.',
          why: 'Phép xoay trong $(n - r)$ tọa độ cuối không ảnh hưởng $r$ số hạng $\\lambda_i X_i^2$ đầu vì khối ma trận tương ứng là $0$.'
        }
      ],
      examNote: 'Chính vì không được co giãn trục, <strong>hệ quả phân loại</strong> cho thấy hai elip $x_1^2/9 + x_2^2/4 = 1$ và $x_1^2/9 + x_2^2/1 = 1$ tuy tương đương afin nhưng <em>không bằng nhau</em> trong $\\mathbf{E}^2$!'
    },

    '2.9-u2': {
      title: 'Chứng minh siêu phẳng kính vuông góc với phương liên hợp ⇔ A u = λ u (vectơ riêng)',
      theorem: 'Xét siêu mặt bậc hai $[x]^T A [x] + 2[a]^T[x] + a_0 = 0$ ($A = A^T$) và một phương không tiệm cận $\\vec{u} \\neq \\vec{0}$ ($\\vec{u}^T A \\vec{u} \\neq 0$). Siêu phẳng kính $\\Pi_{\\vec{u}}$ liên hợp với $\\vec{u}$ vuông góc với $\\vec{u}$ khi và chỉ khi $A\\vec{u} = \\lambda\\vec{u}$ (với $\\lambda \\neq 0$, tức $\\vec{u}$ là vectơ riêng của $A$ ứng với trị riêng khác $0$).',
      method: '<strong>Kỹ thuật đọc pháp tuyến từ tính đối xứng $A = A^T$:</strong> Đẩy ma trận $A$ sang tác động trực tiếp lên $\\vec{u}$ trong phương trình siêu phẳng kính $\\vec{u}^T(A[x] + [a]) = 0$ để lộ diện vectơ pháp tuyến $A\\vec{u}$.',
      steps: [
        {
          math: 'Theo định nghĩa (Chương I), siêu phẳng kính liên hợp với phương không tiệm cận $\\vec{u}$ ($\\vec{u}^T A \\vec{u} \\neq 0$) có phương trình: $\\Pi_{\\vec{u}}: \\vec{u}^T(A[x] + [a]) = 0 \\iff \\vec{u}^T A [x] + \\vec{u}^T [a] = 0$.',
          why: 'Điều kiện $\\vec{u}^T A \\vec{u} \\neq 0$ đảm bảo $A\\vec{u} \\neq \\vec{0}$, nên phương trình này thực sự xác định một siêu phẳng.'
        },
        {
          math: 'Vì $A$ là ma trận đối xứng thực ($A^T = A$), ta biến đổi số hạng bậc nhất: $\\vec{u}^T A [x] = \\vec{u}^T A^T [x] = (A\\vec{u})^T [x]$.',
          why: 'Bước dùng $A = A^T$ này chuyển phép nhân từ biến $[x]$ sang hằng số $\\vec{u}$ để đọc thẳng tọa độ pháp tuyến!'
        },
        {
          math: 'Vậy $\\Pi_{\\vec{u}}: (A\\vec{u})^T [x] + \\vec{u}^T [a] = 0$ có vectơ pháp tuyến (trong mục tiêu trực chuẩn) là $\\vec{n} = A\\vec{u} \\neq \\vec{0}$.',
          why: 'Mục tiêu trực chuẩn cho phép đọc trực tiếp hệ số trước $[x]$ thành tọa độ vectơ pháp tuyến.'
        },
        {
          math: 'Do đó: $\\Pi_{\\vec{u}} \\perp \\vec{u} \\iff$ phương $\\vec{u}$ cùng phương với pháp tuyến $\\vec{n} = A\\vec{u} \\iff \\exists \\lambda \\in \\mathbf{R}$ sao cho $A\\vec{u} = \\lambda\\vec{u}$. Hơn nữa $\\lambda |\\vec{u}|^2 = \\vec{u}^T A \\vec{u} \\neq 0 \\iff \\lambda \\neq 0$.',
          why: 'Chiều ngược lại cũng tự động thỏa: nếu $A\\vec{u} = \\lambda\\vec{u}$ ($\\lambda \\neq 0, \\vec{u} \\neq \\vec{0}$) thì $\\vec{u}^T A \\vec{u} = \\lambda|\\vec{u}|^2 \\neq 0$ (nên $\\vec{u}$ là phương không tiệm cận) và $\\vec{n} = \\lambda\\vec{u} \\parallel \\vec{u}$!'
        }
      ],
      examNote: 'Ý nghĩa hình học tuyệt vời: siêu phẳng kính chính chính là các <strong>trục/mặt phẳng đối xứng vuông góc</strong> của siêu mặt bậc hai! Và tìm phương chính thực chất chỉ là giải phương trình trị riêng–vectơ riêng $A\\vec{u} = \\lambda\\vec{u}$ (loại $\\lambda = 0$ nếu hỏi phương chính không tiệm cận).'
    },

    '2.9-u3': {
      title: 'Chứng minh vectơ riêng ứng với trị riêng phân biệt của ma trận đối xứng thì trực giao',
      theorem: 'Nếu $A \\in M_n(\\mathbf{R})$ đối xứng ($A^T = A$) và $A\\vec{u} = \\lambda_1\\vec{u}$, $A\\vec{v} = \\lambda_2\\vec{v}$ với $\\lambda_1 \\neq \\lambda_2$, thì $\\vec{u} \\cdot \\vec{v} = 0$ ($\\vec{u} \\perp \\vec{v}$).',
      method: '<strong>Kỹ thuật tính kép một vô hướng $\\vec{u}^T A \\vec{v}$:</strong> Tính biểu thức $\\vec{u}^T A \\vec{v}$ theo hai hướng kết hợp (phải trước và trái trước nhờ $A = A^T$), trừ vế để thu $(\\lambda_1 - \\lambda_2)(\\vec{u}\\cdot\\vec{v}) = 0$.',
      steps: [
        {
          math: '<strong>Tính theo hướng 1 (nhóm bên phải):</strong> $\\vec{u}^T A \\vec{v} = \\vec{u}^T (A\\vec{v}) = \\vec{u}^T (\\lambda_2 \\vec{v}) = \\lambda_2 (\\vec{u}^T \\vec{v}) = \\lambda_2 (\\vec{u} \\cdot \\vec{v})$.',
          why: 'Thay trực tiếp giả thiết $A\\vec{v} = \\lambda_2 \\vec{v}$ và đưa vô hướng $\\lambda_2$ ra ngoài.'
        },
        {
          math: '<strong>Tính theo hướng 2 (dùng $A = A^T$, nhóm bên trái):</strong> $\\vec{u}^T A \\vec{v} = \\vec{u}^T A^T \\vec{v} = (A\\vec{u})^T \\vec{v} = (\\lambda_1 \\vec{u})^T \\vec{v} = \\lambda_1 (\\vec{u}^T \\vec{v}) = \\lambda_1 (\\vec{u} \\cdot \\vec{v})$.',
          why: 'Tính chất đối xứng $A = A^T$ cho phép chuyển $A$ sang bên trái để áp giả thiết $A\\vec{u} = \\lambda_1 \\vec{u}$.'
        },
        {
          math: 'Cân bằng hai kết quả và chuyển vế: $\\lambda_1 (\\vec{u} \\cdot \\vec{v}) = \\lambda_2 (\\vec{u} \\cdot \\vec{v}) \\iff (\\lambda_1 - \\lambda_2)(\\vec{u} \\cdot \\vec{v}) = 0$.',
          why: 'Biểu thức đại số cực gọn chỉ gồm 1 tích hai số thực bằng $0$.'
        },
        {
          math: 'Vì $\\lambda_1 \\neq \\lambda_2$ nên $\\lambda_1 - \\lambda_2 \\neq 0$; chia cả hai vế cho $(\\lambda_1 - \\lambda_2)$ suy ra $\\vec{u} \\cdot \\vec{v} = 0$, tức $\\vec{u} \\perp \\vec{v}$.',
          why: 'Trong $\\mathbf{E}^3$, nếu $A$ có 3 trị riêng phân biệt thì chỉ cần chuẩn hóa độ dài 3 vectơ riêng là lập ngay được ma trận trực giao $P$!'
        }
      ],
      examNote: '<strong>Bẫy chết người khi có trị riêng bội:</strong> nếu $\\lambda_1 = \\lambda_2$ (ví dụ $\\lambda = 0$ bội $2$ trong mặt trụ parabolic), hệ thức $(\\lambda_1 - \\lambda_2)(\\vec{u}\\cdot\\vec{v}) = 0$ trở thành $0 = 0$ — hai vectơ riêng chọn tùy ý <em>không hề</em> tự động vuông góc! Bắt buộc trực giao hóa $\\vec{w}_2 = \\vec{v}_2 - \\frac{\\vec{v}_2 \\cdot \\vec{v}_1}{|\\vec{v}_1|^2}\\vec{v}_1$ trước khi chuẩn hóa!'
    },

    '2.10-u1': {
      title: 'Chứng minh phương trình siêu tiếp diện tại $M_0 \\in (S)$',
      theorem: 'Với siêu cầu thực $(S): |\\overrightarrow{IM}|^2 = R^2$ ($R > 0$) trong $\\mathbf{E}^n$ và điểm $M_0 \\in (S)$, siêu tiếp diện của $(S)$ tại $M_0$ có phương trình $\\overrightarrow{IM_0} \\cdot \\overrightarrow{M_0M} = 0$ (tức vuông góc với bán kính $IM_0$).',
      method: '<strong>Kỹ thuật nghiệm kép của giao tuyến đường thẳng – siêu cầu:</strong> Tham số hóa mọi đường thẳng qua $M_0$ dưới dạng $M(t) = M_0 + t\\vec{u}$, xét phương trình bậc 2 theo $t$ và ép $t = 0$ là nghiệm bội hai.',
      steps: [
        {
          math: 'Vì $M_0 \\in (S)$ nên $|\\overrightarrow{IM_0}|^2 = R^2 > 0$, đặc biệt $\\overrightarrow{IM_0} \\neq \\vec{0}$. Xét đường thẳng bất kỳ $\\Delta$ qua $M_0$ có VTCP $\\vec{u} \\neq \\vec{0}$: $M(t) = M_0 + t\\vec{u}$ ($t \\in \\mathbf{R}$).',
          why: 'Một đường thẳng được gọi là tiếp tuyến của $(S)$ tại $M_0$ khi $M_0$ ($t = 0$) là giao điểm bội hai.'
        },
        {
          math: 'Điều kiện $M(t) \\in (S)$: $|\\overrightarrow{IM_0} + t\\vec{u}|^2 = R^2 \\iff |\\overrightarrow{IM_0}|^2 + 2t(\\overrightarrow{IM_0} \\cdot \\vec{u}) + t^2 |\\vec{u}|^2 = R^2$.',
          why: 'Tách $\\overrightarrow{IM(t)} = \\overrightarrow{IM_0} + \\overrightarrow{M_0M(t)} = \\overrightarrow{IM_0} + t\\vec{u}$ để dùng $|\\overrightarrow{IM_0}|^2 = R^2$.'
        },
        {
          math: 'Triệt tiêu $R^2$ ở hai vế và đặt nhân tử chung $t$: $t\\bigl(|\\vec{u}|^2 t + 2\\overrightarrow{IM_0} \\cdot \\vec{u}\\bigr) = 0$. Hai nghiệm là $t_1 = 0$ và $t_2 = -\\frac{2\\overrightarrow{IM_0} \\cdot \\vec{u}}{|\\vec{u}|^2}$ (vì $|\\vec{u}|^2 > 0$).',
          why: 'Thể hiện rõ: bất kỳ đường thẳng qua $M_0$ nào cũng có 1 nghiệm $t_1 = 0$ tại $M_0$, nghiệm thứ 2 là $t_2$.'
        },
        {
          math: '$\\Delta$ tiếp xúc $(S)$ tại $M_0 \\iff t_2 = 0 \\iff \\overrightarrow{IM_0} \\cdot \\vec{u} = 0$. Do đó tập hợp mọi điểm $M$ nằm trên các tiếp tuyến qua $M_0$ (kể cả $M_0$) chính là siêu phẳng: $\\overrightarrow{IM_0} \\cdot \\overrightarrow{M_0M} = 0$.',
          why: 'Vì $\\overrightarrow{IM_0} \\neq \\vec{0}$, phương trình này xác định đúng một siêu phẳng duy nhất vuông góc bán kính $IM_0$.'
        }
      ],
      examNote: 'Dạng tọa độ "tách đôi" cực nhanh khi $(S): \\sum x_i^2 + 2\\sum a_i x_i + a_0 = 0$: thay $x_i^2 \\to x_i^0 x_i$ và $2x_i \\to x_i + x_i^0$ được $\\sum x_i^0 x_i + \\sum a_i(x_i + x_i^0) + a_0 = 0$ (kiểm tra khớp hoàn toàn với $\\sum (x_i^0 + a_i)(x_i - x_i^0) = 0$ nhờ $M_0 \\in (S)$!).'
    },

    '2.10-u2': {
      title: 'Chứng minh định lí cát tuyến về phương tích bằng định lí Viète',
      theorem: 'Cho siêu cầu thực $(S): |\\overrightarrow{IM}|^2 = R^2$ ($R > 0$) và điểm $M_0 \\in \\mathbf{E}^n$. Mọi đường thẳng $\\Delta$ qua $M_0$ cắt $(S)$ tại $M_1, M_2$ (kể cả tiếp xúc $M_1 \\equiv M_2$) đều thỏa $\\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2} = d^2(M_0, I) - R^2$, không phụ thuộc phương của $\\Delta$.',
      method: '<strong>Kỹ thuật tham số hóa theo vectơ đơn vị + định lí Viète:</strong> Chọn VTCP đơn vị $|\\vec{u}| = 1$ để phương trình giao điểm trở thành tam thức bậc hai hệ số đầu bằng $1$, rồi đọc tích nghiệm $t_1 t_2$ bằng hệ số tự do!',
      steps: [
        {
          math: 'Chọn VTCP <strong>đơn vị</strong> $\\vec{u}$ ($|\\vec{u}| = 1$) cho đường thẳng $\\Delta$ qua $M_0$. Mọi điểm trên $\\Delta$ viết dạng $M(t) = M_0 + t\\vec{u}$ ($t \\in \\mathbf{R}$).',
          why: 'Chọn $|\\vec{u}| = 1$ là mẹo vàng giúp hệ số trước $t^2$ bằng $1$ và $\\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2} = t_1 t_2 |\\vec{u}|^2 = t_1 t_2$.'
        },
        {
          math: 'Giao điểm $M(t) \\in \\Delta \\cap (S)$ thỏa: $|\\overrightarrow{IM_0} + t\\vec{u}|^2 = R^2 \\iff |\\vec{u}|^2 t^2 + 2(\\overrightarrow{IM_0} \\cdot \\vec{u})t + (|\\overrightarrow{IM_0}|^2 - R^2) = 0$.',
          why: 'Thay $|\\vec{u}| = 1$ và $|\\overrightarrow{IM_0}|^2 = d^2(M_0, I)$ thu được $t^2 + 2(\\overrightarrow{IM_0} \\cdot \\vec{u})t + \\bigl(d^2(M_0, I) - R^2\\bigr) = 0$.'
        },
        {
          math: 'Khi $\\Delta$ cắt $(S)$ tại $M_1 = M_0 + t_1\\vec{u}$ và $M_2 = M_0 + t_2\\vec{u}$ (biệt thức $\\Delta\' \\ge 0$), $t_1, t_2$ là hai nghiệm thực của phương trình bậc 2 trên (cho phép $t_1 = t_2$ khi tiếp xúc).',
          why: 'Chú ý khi $M_0 \\in (S)$ thì hệ số tự do bằng $0$ nên một nghiệm bằng $0$ và tích bằng $0$; khi $M_0$ trong cầu thì hệ số tự do âm nên $\\Delta\' > 0$ luôn có 2 nghiệm trái dấu!'
        },
        {
          math: 'Theo định lí Viète về tích hai nghiệm: $\\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2} = (t_1\\vec{u}) \\cdot (t_2\\vec{u}) = t_1 t_2 |\\vec{u}|^2 = t_1 t_2 = d^2(M_0, I) - R^2$.',
          why: 'Vectơ chỉ phương $\\vec{u}$ hoàn toàn biến mất khỏi vế phải! Do đó giá trị $\\mathscr{P}(M_0)/(S) = d^2(M_0, I) - R^2$ là hằng số không phụ thuộc vào cát tuyến đã chọn.'
        }
      ],
      examNote: 'Hệ quả dấu cực hữu ích: $\\mathscr{P}(M_0)/(S) > 0$ ($M_0$ ngoài, $M_0T^2 = \\mathscr{P}$ với tiếp tuyến $M_0T$), $= 0$ ($M_0$ trên mặt cầu), $< 0$ ($M_0$ trong cầu, $\\overrightarrow{M_0M_1}, \\overrightarrow{M_0M_2}$ ngược chiều nên phải cẩn thận dấu âm!).'
    },

    '2.10-u3': {
      title: 'Chứng minh siêu phẳng đẳng phương vuông góc với đường nối hai tâm $I_1I_2$',
      theorem: 'Cho hai siêu cầu tổng quát không đồng tâm $(S_1), (S_2)$ có tâm $I_1 \\neq I_2$ trong $\\mathbf{E}^n$. Tập hợp $\\mathscr{H} = \\{M \\in \\mathbf{E}^n : \\mathscr{P}(M/(S_1)) = \\mathscr{P}(M/(S_2))\\}$ là một siêu phẳng vuông góc với đường thẳng $I_1 I_2$.',
      method: '<strong>Kỹ thuật khử đồng loạt số hạng bậc hai $\\sum x_i^2$:</strong> Viết cả hai phương trình ở dạng chuẩn hóa (hệ số bậc hai bằng $1$), trừ vế để thu phương trình tuyến tính và đối chiếu vectơ pháp tuyến với $\\overrightarrow{I_1I_2}$.',
      steps: [
        {
          math: 'Trong mục tiêu trực chuẩn, viết hai siêu cầu ở dạng <strong>chuẩn hóa</strong> (hệ số bậc hai bằng $1$): $(S_1): \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0$ và $(S_2): \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n b_i x_i + b_0 = 0$.',
          why: 'Khi đó $I_1(-a_1, \\dots, -a_n)$, $I_2(-b_1, \\dots, -b_n)$ và phương tích của $M(x)$ lần lượt bằng chính vế trái của $(S_1)$ và $(S_2)$ (kể cả siêu cầu điểm hay ảo!).'
        },
        {
          math: 'Điều kiện $M \\in \\mathscr{H} \\iff \\mathscr{P}(M/(S_1)) = \\mathscr{P}(M/(S_2)) \\iff \\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0\\right) - \\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n b_i x_i + b_0\\right) = 0$.',
          why: 'Bắt buộc cả hai hệ số bậc hai cùng bằng $1$ thì $\\sum x_i^2$ mới triệt tiêu trọn vẹn!'
        },
        {
          math: 'Rút gọn được phương trình bậc nhất: $2\\sum_{i=1}^n (a_i - b_i) x_i + (a_0 - b_0) = 0$.',
          why: 'Mọi số hạng bậc hai đã biến mất; chỉ cần kiểm tra hệ số bậc nhất không đồng thời bằng $0$.'
        },
        {
          math: 'Tính $\\overrightarrow{I_1I_2} = (-b_1 - (-a_1), \\dots, -b_n - (-a_n)) = (a_1 - b_1, \\dots, a_n - b_n)$. Vì $(S_1), (S_2)$ không đồng tâm ($I_1 \\neq I_2$), suy ra $\\vec{n} = 2(a_1 - b_1, \\dots, a_n - b_n) = 2\\overrightarrow{I_1I_2} \\neq \\vec{0}$.',
          why: 'Do $\\vec{n} \\neq \\vec{0}$, $\\mathscr{H}$ thực sự là một siêu phẳng và có vectơ pháp tuyến $2\\overrightarrow{I_1I_2}$ cùng phương $\\overrightarrow{I_1I_2}$, tức $\\mathscr{H} \\perp I_1I_2$!'
        }
      ],
      examNote: 'Trường hợp biên hay hỏi Đúng/Sai: nếu hai siêu cầu <em>đồng tâm</em> ($I_1 = I_2$), thì $\\vec{n} = \\vec{0}$: tập đẳng phương là $\\varnothing$ (nếu $R_1^2 \\neq R_2^2$) hoặc toàn bộ $\\mathbf{E}^n$ (nếu trùng nhau $R_1^2 = R_2^2$), không phải siêu phẳng!'
    },

    '2.10-u4': {
      title: 'Chứng minh vai trò bắt buộc của việc chia hệ số bậc hai a ≠ 1 khi tính phương tích',
      theorem: 'Nếu phương trình siêu cầu chưa chuẩn hóa có dạng $f(x) = a\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n \\alpha_i x_i + \\alpha_0 = 0$ ($a \\neq 0$), thì với mọi điểm $M_0$: $f(M_0) = a\\,\\bigl(d^2(M_0, I) - R^2\\bigr) = a\\,\\mathscr{P}(M_0/(S))$, nên $\\mathscr{P}(M_0/(S)) = \\frac{f(M_0)}{a}$.',
      method: '<strong>Kỹ thuật đặt thừa số chung $a$ & hoàn thành bình phương:</strong> Tách hệ số dẫn đầu $a$ ra khỏi toàn bộ đa thức trước khi gom nhóm thành tổng bình phương $d^2(M_0, I) - R^2$, để nhìn thấy hệ số phóng đại $a$ một cách tường minh.',
      steps: [
        {
          math: 'Vì $a \\neq 0$, đặt thừa số chung $a$ ra ngoài: $f(x) = a\\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0\\right)$, trong đó $a_i = \\frac{\\alpha_i}{a}$ và $a_0 = \\frac{\\alpha_0}{a}$.',
          why: 'Nếu không chia cho $a$, tâm $I$ và hằng số tự do đều bị lệch đi $a$ lần!'
        },
        {
          math: 'Hoàn thành bình phương bên trong dấu ngoặc: $\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = \\sum_{i=1}^n (x_i + a_i)^2 - \\left(\\sum_{i=1}^n a_i^2 - a_0\\right)$.',
          why: 'Đọc đúng tâm $I(-a_1, \\dots, -a_n) = \\left(-\\frac{\\alpha_1}{a}, \\dots, -\\frac{\\alpha_n}{a}\\right)$ và $R^2 = \\sum_{i=1}^n a_i^2 - a_0$.'
        },
        {
          math: 'Thay tọa độ $M_0(x_1^0, \\dots, x_n^0)$ vào biểu thức gốc: $f(M_0) = a\\left(\\sum_{i=1}^n (x_i^0 + a_i)^2 - R^2\\right) = a\\,\\bigl(d^2(M_0, I) - R^2\\bigr) = a\\,\\mathscr{P}(M_0/(S))$.',
          why: 'So sánh với định nghĩa chuẩn $\\mathscr{P}(M_0/(S)) = d^2(M_0, I) - R^2$: vế trái chưa chuẩn hóa bị nhân thêm đúng hệ số $a$!'
        },
        {
          math: 'Chia hai vế cho $a \\neq 0$: $\\mathscr{P}(M_0/(S)) = \\frac{f(M_0)}{a}$. Hệ quả kép: nếu $a < 0$ thì $f(M_0)$ còn bị <strong>ngược dấu</strong> trong/ngoài; nếu trừ $f_1(x) - f_2(x) = 0$ khi $a_1 \\neq a_2$, hệ số $(a_1 - a_2)\\sum x_i^2 \\neq 0$ sẽ cho ra một siêu cầu mới chứ không phải siêu phẳng đẳng phương!',
          why: 'Quy tắc thép trước mọi bài siêu cầu: luôn kiểm tra và chia cả phương trình cho hệ số của $x_1^2$ để đưa về đúng $1$!'
        }
      ],
      examNote: 'Mẹo phòng thi: chỉ cần nhìn thấy phương trình mở đầu bằng $2x_1^2$, $3x_1^2$ hay $-x_1^2$, hãy khoanh tròn hệ số $a$ và chia ngay lập tức trước khi làm bất kỳ câu hỏi nào (tìm tâm, bán kính, phương tích hay mặt phẳng đẳng phương)!'
    }
  };
  Object.keys(p).forEach(function (k) { window.AfinApp.SELF_STUDY_PROOFS[k] = p[k]; });
})();
