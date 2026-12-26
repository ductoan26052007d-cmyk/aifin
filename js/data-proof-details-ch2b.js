window.AfinApp = window.AfinApp || {};
window.AfinApp.SELF_STUDY_PROOFS = window.AfinApp.SELF_STUDY_PROOFS || {};
(function () {
  var d = {
    '2.6-u1': {
      stepDetails: [
        '<p>Cố định điểm gốc $O \\in \\mathbf{E}^n$ và đặt $O\' = f(O)$. Theo tiên đề không gian afin, với mỗi vectơ $\\vec{x} \\in \\overline{\\mathbf{E}^n}$ tồn tại duy nhất điểm $M \\in \\mathbf{E}^n$ sao cho $\\overrightarrow{OM} = \\vec{x}$, nên ánh xạ tập hợp $\\varphi: \\overline{\\mathbf{E}^n} \\to \\overline{\\mathbf{E}^n}$ xác định hoàn toàn tốt bởi $\\varphi(\\vec{x}) = \\overrightarrow{O\'f(M)}$.</p>' +
        '$$\\varphi(\\vec{0}) = \\overrightarrow{O\'f(O)} = \\overrightarrow{O\'O\'} = \\vec{0}, \\qquad |\\varphi(\\vec{x})| = |\\overrightarrow{O\'f(M)}| = d(f(O), f(M)) = d(O, M) = |\\overrightarrow{OM}| = |\\vec{x}|.$$' +
        '<p>Lưu ý ở bước này $\\varphi$ mới chỉ là một ánh xạ tập hợp bảo toàn độ dài vectơ; ta tuyệt đối chưa dùng tính tuyến tính của $\\varphi$.</p>',

        '<p>Lấy $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$ tùy ý và gọi $M, N \\in \\mathbf{E}^n$ là hai điểm duy nhất thỏa $\\overrightarrow{OM} = \\vec{x}$, $\\overrightarrow{ON} = \\vec{y}$. Khi đó $\\overrightarrow{MN} = \\vec{y} - \\vec{x}$ và $\\overrightarrow{f(M)f(N)} = \\overrightarrow{O\'f(N)} - \\overrightarrow{O\'f(M)} = \\varphi(\\vec{y}) - \\varphi(\\vec{x})$.</p>' +
        '$$|\\varphi(\\vec{x}) - \\varphi(\\vec{y})|^2 = d^2(f(M), f(N)) = d^2(M, N) = |\\vec{x} - \\vec{y}|^2.$$' +
        '<p>Khai triển hai vế bằng tính song tuyến tính và đối xứng của tích vô hướng (đồng nhất thức phân cực):</p>' +
        '$$|\\varphi(\\vec{x})|^2 - 2\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) + |\\varphi(\\vec{y})|^2 = |\\vec{x}|^2 - 2\\vec{x}\\cdot\\vec{y} + |\\vec{y}|^2.$$' +
        '<p>Thay $|\\varphi(\\vec{x})|^2 = |\\vec{x}|^2$ và $|\\varphi(\\vec{y})|^2 = |\\vec{y}|^2$ (từ Bước 1), khử hai số hạng bình phương ở hai vế rồi chia cho $-2$, ta thu được $\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = \\vec{x} \\cdot \\vec{y}$ với mọi $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$.</p>',

        '<p>Cố định $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$ và $\\lambda \\in \\mathbf{R}$, đặt $\\vec{w} = \\varphi(\\vec{x} + \\lambda\\vec{y}) - \\varphi(\\vec{x}) - \\lambda\\varphi(\\vec{y})$. Khai triển tường minh $|\\vec{w}|^2 = \\vec{w} \\cdot \\vec{w}$ (gồm $3 \\times 3 = 9$ tích vô hướng, gom cặp đối xứng thành $6$ số hạng):</p>' +
        '$$\\begin{aligned}|\\vec{w}|^2 &= |\\varphi(\\vec{x} + \\lambda\\vec{y})|^2 + |\\varphi(\\vec{x})|^2 + \\lambda^2|\\varphi(\\vec{y})|^2 \\\\ &\\quad - 2\\varphi(\\vec{x} + \\lambda\\vec{y})\\cdot\\varphi(\\vec{x}) - 2\\lambda\\varphi(\\vec{x} + \\lambda\\vec{y})\\cdot\\varphi(\\vec{y}) + 2\\lambda\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}).\\end{aligned}$$' +
        '<p>Vì Bước 2 đã chứng minh $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$ cho <em>mọi</em> cặp vectơ mà không cần tuyến tính, ta thay đồng loạt cả $6$ tích vô hướng ở vế phải:</p>' +
        '$$|\\vec{w}|^2 = |\\vec{x} + \\lambda\\vec{y}|^2 + |\\vec{x}|^2 + \\lambda^2|\\vec{y}|^2 - 2(\\vec{x} + \\lambda\\vec{y})\\cdot\\vec{x} - 2\\lambda(\\vec{x} + \\lambda\\vec{y})\\cdot\\vec{y} + 2\\lambda(\\vec{x}\\cdot\\vec{y}).$$',

        '<p>Nhóm ngược biểu thức thu được ở Bước 3 (hoặc khai triển trực tiếp các tích vô hướng để triệt tiêu từng cặp):</p>' +
        '$$\\begin{aligned}|\\vec{w}|^2 &= \\bigl(|\\vec{x}|^2 + 2\\lambda\\vec{x}\\cdot\\vec{y} + \\lambda^2|\\vec{y}|^2\\bigr) + |\\vec{x}|^2 + \\lambda^2|\\vec{y}|^2 - 2|\\vec{x}|^2 - 4\\lambda\\vec{x}\\cdot\\vec{y} - 2\\lambda^2|\\vec{y}|^2 + 2\\lambda\\vec{x}\\cdot\\vec{y} \\\\ &= \\bigl|(\\vec{x} + \\lambda\\vec{y}) - \\vec{x} - \\lambda\\vec{y}\\bigr|^2 = |\\vec{0}|^2 = 0.\\end{aligned}$$' +
        '<p>Theo tiên đề xác định dương của tích vô hướng Ơclit ($|\\vec{w}|^2 = 0 \\iff \\vec{w} = \\vec{0}$), ta suy ra $\\vec{w} = \\vec{0}$, tức $\\varphi(\\vec{x} + \\lambda\\vec{y}) = \\varphi(\\vec{x}) + \\lambda\\varphi(\\vec{y})$ với mọi $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$ và $\\lambda \\in \\mathbf{R}$. Vậy $\\varphi$ là ánh xạ tuyến tính bảo toàn tích vô hướng.</p>',

        '<p><strong>Chứng minh $\\varphi$ là tự đẳng cấu trực giao:</strong> Nếu $\\vec{x} \\in \\ker\\varphi$ thì $\\varphi(\\vec{x}) = \\vec{0} \\implies |\\vec{x}| = |\\varphi(\\vec{x})| = 0 \\implies \\vec{x} = \\vec{0}$, nên $\\ker\\varphi = \\{\\vec{0}\\}$ ($\\varphi$ đơn ánh). Do $\\dim\\overline{\\mathbf{E}^n} = n < \\infty$, theo định lí hạng–số chiều ta có $\\dim\\operatorname{Im}\\varphi = n - \\dim\\ker\\varphi = n$, suy ra $\\varphi$ toàn ánh, tức là tự đẳng cấu trực giao của $\\overline{\\mathbf{E}^n}$.</p>' +
        '<p><strong>Chứng minh $f$ là phép biến đổi afin song ánh:</strong> Với mọi $M, N \\in \\mathbf{E}^n$, dùng tính tuyến tính của $\\varphi$:</p>' +
        '$$\\overrightarrow{f(M)f(N)} = \\overrightarrow{O\'f(N)} - \\overrightarrow{O\'f(M)} = \\varphi(\\overrightarrow{ON}) - \\varphi(\\overrightarrow{OM}) = \\varphi(\\overrightarrow{ON} - \\overrightarrow{OM}) = \\varphi(\\overrightarrow{MN}).$$' +
        '<p>Do $\\varphi$ song ánh nên $f$ cũng song ánh (với mọi $P\' \\in \\mathbf{E}^n$, tồn tại duy nhất $P$ thỏa $\\overrightarrow{OP} = \\varphi^{-1}(\\overrightarrow{O\'P\'})$, kéo theo $f(P) = P\'$). Vậy $f$ là phép biến đổi afin song ánh có ánh xạ tuyến tính liên kết trực giao.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Cố định một điểm $O \\in \\mathbf{E}^n$ và đặt $O\' = f(O)$. Với mỗi vectơ $\\vec{x} \\in \\overline{\\mathbf{E}^n}$, tồn tại duy nhất điểm $M \\in \\mathbf{E}^n$ sao cho $\\overrightarrow{OM} = \\vec{x}$; ta định nghĩa ánh xạ $\\varphi: \\overline{\\mathbf{E}^n} \\to \\overline{\\mathbf{E}^n}$ bởi $\\varphi(\\vec{x}) = \\overrightarrow{O\'f(M)}$. Hiển nhiên $\\varphi(\\vec{0}) = \\overrightarrow{O\'f(O)} = \\vec{0}$, và từ giả thiết bảo toàn khoảng cách ta có $|\\varphi(\\vec{x})| = d(O\', f(M)) = d(O, M) = |\\vec{x}|$ với mọi $\\vec{x} \\in \\overline{\\mathbf{E}^n}$.</p>' +
        '<p>Với hai vectơ bất kỳ $\\vec{x} = \\overrightarrow{OM}$ và $\\vec{y} = \\overrightarrow{ON}$, ta có $\\overrightarrow{f(M)f(N)} = \\varphi(\\vec{y}) - \\varphi(\\vec{x})$, do đó:</p>' +
        '$$|\\varphi(\\vec{x}) - \\varphi(\\vec{y})|^2 = d^2(f(M), f(N)) = d^2(M, N) = |\\vec{x} - \\vec{y}|^2.$$' +
        '<p>Khai triển hai vế được $|\\varphi(\\vec{x})|^2 - 2\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) + |\\varphi(\\vec{y})|^2 = |\\vec{x}|^2 - 2\\vec{x}\\cdot\\vec{y} + |\\vec{y}|^2$. Vì $|\\varphi(\\vec{x})|^2 = |\\vec{x}|^2$ và $|\\varphi(\\vec{y})|^2 = |\\vec{y}|^2$, khử hai bình phương và chia cho $-2$ cho ta $\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = \\vec{x} \\cdot \\vec{y}$ với mọi $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$.</p>' +
        '<p>Tiếp theo, lấy $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$ và $\\lambda \\in \\mathbf{R}$ tùy ý, đặt $\\vec{w} = \\varphi(\\vec{x} + \\lambda\\vec{y}) - \\varphi(\\vec{x}) - \\lambda\\varphi(\\vec{y})$. Khai triển $|\\vec{w}|^2 = \\vec{w} \\cdot \\vec{w}$ rồi áp dụng đẳng thức bảo toàn tích vô hướng cho từng cặp số hạng:</p>' +
        '$$\\begin{aligned}|\\vec{w}|^2 &= |\\varphi(\\vec{x} + \\lambda\\vec{y})|^2 + |\\varphi(\\vec{x})|^2 + \\lambda^2|\\varphi(\\vec{y})|^2 - 2\\varphi(\\vec{x} + \\lambda\\vec{y})\\cdot\\varphi(\\vec{x}) - 2\\lambda\\varphi(\\vec{x} + \\lambda\\vec{y})\\cdot\\varphi(\\vec{y}) + 2\\lambda\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) \\\\ &= |\\vec{x} + \\lambda\\vec{y}|^2 + |\\vec{x}|^2 + \\lambda^2|\\vec{y}|^2 - 2(\\vec{x} + \\lambda\\vec{y})\\cdot\\vec{x} - 2\\lambda(\\vec{x} + \\lambda\\vec{y})\\cdot\\vec{y} + 2\\lambda(\\vec{x}\\cdot\\vec{y}) \\\\ &= \\bigl|(\\vec{x} + \\lambda\\vec{y}) - \\vec{x} - \\lambda\\vec{y}\\bigr|^2 = |\\vec{0}|^2 = 0.\\end{aligned}$$' +
        '<p>Do tính xác định dương của tích vô hướng, $\\vec{w} = \\vec{0}$, tức $\\varphi(\\vec{x} + \\lambda\\vec{y}) = \\varphi(\\vec{x}) + \\lambda\\varphi(\\vec{y})$. Vậy $\\varphi$ là ánh xạ tuyến tính bảo toàn tích vô hướng. Nếu $\\varphi(\\vec{x}) = \\vec{0}$ thì $|\\vec{x}| = |\\varphi(\\vec{x})| = 0 \\implies \\vec{x} = \\vec{0}$, nên $\\varphi$ đơn ánh; vì $\\dim\\overline{\\mathbf{E}^n} = n < \\infty$, $\\varphi$ là một tự đẳng cấu trực giao của $\\overline{\\mathbf{E}^n}$. Cuối cùng, với mọi $M, N \\in \\mathbf{E}^n$, ta có $\\overrightarrow{f(M)f(N)} = \\varphi(\\overrightarrow{ON}) - \\varphi(\\overrightarrow{OM}) = \\varphi(\\overrightarrow{MN})$, chứng tỏ $f$ là ánh xạ afin liên kết với tự đẳng cấu trực giao $\\varphi$, do đó $f$ là phép biến đổi afin song ánh (phép dời hình). $\\blacksquare$</p>'
    },

    '2.6-u2': {
      stepDetails: [
        '<p>Trong mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$, xét hai điểm bất kỳ $M, N \\in \\mathbf{E}^n$ có cột tọa độ $[x], [y] \\in \\mathbf{R}^n$, đặt $[u] = [y] - [x]$ là cột tọa độ của $\\overrightarrow{MN}$. Khi $M, N$ chạy khắp $\\mathbf{E}^n$, vectơ $[u]$ quét toàn bộ $\\mathbf{R}^n$.</p>' +
        '$$[x\'] = B[x] + [b], \\quad [y\'] = B[y] + [b] \\implies [y\'] - [x\'] = (B[y] + [b]) - (B[x] + [b]) = B([y] - [x]) = B[u].$$' +
        '<p>Cột tịnh tiến $[b]$ triệt tiêu hoàn toàn, chứng tỏ độ dài ảnh $d(M\', N\')$ chỉ phụ thuộc vào ma trận $B$ và vectơ $[u]$.</p>',

        '<p>Vì mục tiêu là trực chuẩn, bình phương độ dài của vectơ có tọa độ $[v]$ bằng $[v]^T[v]$. Do đó:</p>' +
        '$$d^2(M\', N\') = (B[u])^T(B[u]) = [u]^T B^T B [u], \\qquad d^2(M, N) = [u]^T[u] = [u]^T I_n [u].$$' +
        '<p>Vì khoảng cách không âm, $d(M\', N\') = d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$ tương đương với:</p>' +
        '$$[u]^T (B^T B - I_n)[u] = 0 \\qquad (\\forall [u] \\in \\mathbf{R}^n).$$' +
        '<p><strong>Chiều đảo ($\\Leftarrow$):</strong> Nếu $B^T B = I_n$ thì đẳng thức trên nghiệm đúng đồng nhất; hơn nữa $(\\det B)^2 = \\det(B^T B) = 1 \\implies \\det B \\neq 0$, nên $f$ song ánh và là phép dời hình.</p>',

        '<p><strong>Chiều thuận ($\\Rightarrow$):</strong> Đặt $S = B^T B - I_n$. Kiểm tra tính đối xứng: $S^T = (B^T B)^T - I_n^T = B^T(B^T)^T - I_n = B^T B - I_n = S$. Với hai cột $[u], [v] \\in \\mathbf{R}^n$ bất kỳ, khai triển dạng toàn phương tại $[u] + [v]$:</p>' +
        '$$([u] + [v])^T S([u] + [v]) = [u]^T S[u] + [u]^T S[v] + [v]^T S[u] + [v]^T S[v].$$' +
        '<p>Do $[v]^T S[u]$ là ma trận cỡ $1 \\times 1$ nên bằng chính chuyển vị của nó: $[v]^T S[u] = ([v]^T S[u])^T = [u]^T S^T [v] = [u]^T S[v]$. Suy ra đồng nhất thức phân cực:</p>' +
        '$$[u]^T S[v] = \\frac{1}{2}\\Bigl(([u] + [v])^T S([u] + [v]) - [u]^T S[u] - [v]^T S[v]\\Bigr) = \\frac{1}{2}(0 - 0 - 0) = 0.$$',

        '<p>Chọn $[u] = [e_i]$ và $[v] = [e_j]$ (cơ sở chính tắc của $\\mathbf{R}^n$) với mọi $1 \\le i, j \\le n$. Khi đó phần tử hàng $i$, cột $j$ của $S$ là $S_{ij} = [e_i]^T S [e_j] = 0$, nên $S = 0 \\iff B^T B = I_n$.</p>' +
        '<p>Lấy định thức hai vế và áp dụng $\\det(PQ) = \\det P \\det Q$, $\\det(B^T) = \\det B$:</p>' +
        '$$1 = \\det(I_n) = \\det(B^T B) = \\det(B^T)\\det(B) = (\\det B)^2 \\implies \\det B = \\pm 1.$$' +
        '<p>Khi $\\det B = +1$, $f$ bảo toàn định hướng mục tiêu (phép dời hình loại 1 / thuận); khi $\\det B = -1$, $f$ đảo định hướng mục tiêu (phép dời hình loại 2 / nghịch).</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trong mục tiêu trực chuẩn của $\\mathbf{E}^n$, xét hai điểm bất kỳ $M, N$ có cột tọa độ $[x], [y] \\in \\mathbf{R}^n$ và đặt $[u] = [y] - [x]$. Ảnh $M\' = f(M), N\' = f(N)$ có cột tọa độ $[x\'] = B[x] + [b]$, $[y\'] = B[y] + [b]$, suy ra $[y\'] - [x\'] = B([y] - [x]) = B[u]$. Vì mục tiêu là trực chuẩn, ta có:</p>' +
        '$$d^2(M\', N\') = (B[u])^T(B[u]) = [u]^T(B^T B)[u], \\qquad d^2(M, N) = [u]^T I_n [u].$$' +
        '<p>Do đó $f$ bảo toàn khoảng cách khi và chỉ khi $[u]^T(B^T B - I_n)[u] = 0$ với mọi $[u] \\in \\mathbf{R}^n$.</p>' +
        '<p><em>Chiều đảo ($\\Leftarrow$):</em> Nếu $B^T B = I_n$, đẳng thức trên hiển nhiên đúng với mọi $[u] \\in \\mathbf{R}^n$, đồng thời $(\\det B)^2 = \\det(B^T B) = 1 \\neq 0$ nên $f$ là phép biến đổi afin bảo toàn khoảng cách, tức phép dời hình.</p>' +
        '<p><em>Chiều thuận ($\\Rightarrow$):</em> Giả sử $f$ là phép dời hình và đặt $S = B^T B - I_n$. Ta có $S^T = B^T B - I_n = S$, nên với mọi $[u], [v] \\in \\mathbf{R}^n$ thì $[v]^T S [u] = ([v]^T S [u])^T = [u]^T S^T [v] = [u]^T S [v]$. Khai triển $([u] + [v])^T S([u] + [v])$ thu được:</p>' +
        '$$[u]^T S [v] = \\frac{1}{2}\\Bigl(([u] + [v])^T S([u] + [v]) - [u]^T S [u] - [v]^T S [v]\\Bigr) = 0 \\qquad (\\forall [u], [v] \\in \\mathbf{R}^n).$$' +
        '<p>Lần lượt thay $[u] = [e_i]$ và $[v] = [e_j]$ ($1 \\le i, j \\le n$) ta được $S_{ij} = [e_i]^T S [e_j] = 0$, kéo theo $S = 0$, tức $B^T B = I_n$. Lấy định thức hai vế cho $(\\det B)^2 = \\det(B^T)\\det(B) = \\det(I_n) = 1$, suy ra $\\det B = +1$ (dời hình loại 1) hoặc $\\det B = -1$ (dời hình loại 2). $\\blacksquare$</p>'
    },

    '2.6-u3': {
      stepDetails: [
        '<p>Giả sử $\\lambda \\in \\mathbf{C}$ là trị riêng của ma trận trực giao thực $B$ ứng với vectơ riêng $\\vec{v} \\in \\mathbf{C}^2 \\setminus \\{\\vec{0}\\}$ ($B\\vec{v} = \\lambda\\vec{v}$). Ký hiệu $\\vec{v}^H = \\overline{\\vec{v}}^T$; vì $B$ thực nên $B^H = B^T$, từ đó:</p>' +
        '$$|\\lambda|^2 \\|\\vec{v}\\|^2 = \\bar{\\lambda}\\lambda (\\vec{v}^H \\vec{v}) = (\\lambda\\vec{v})^H(\\lambda\\vec{v}) = (B\\vec{v})^H(B\\vec{v}) = \\vec{v}^H (B^T B) \\vec{v} = \\vec{v}^H I_2 \\vec{v} = \\|\\vec{v}\\|^2.$$' +
        '<p>Vì $\\|\\vec{v}\\|^2 > 0$, chia hai vế cho $\\|\\vec{v}\\|^2$ được $|\\lambda|^2 = 1 \\implies |\\lambda| = 1$. Theo định lí Viète áp dụng cho đa thức đặc trưng $\\chi_B(\\lambda) = \\lambda^2 - (\\operatorname{tr} B)\\lambda + \\det B$, tích hai trị riêng là $\\lambda_1 \\lambda_2 = \\det B \\in \\{+1, -1\\}$.</p>',

        '<p><strong>Nhánh 1a ($\\det B = +1$ và $1$ là trị riêng):</strong> Vì $B^T B = I_2$ và $\\det B = +1$, hai cột trực chuẩn thuận hướng của $B$ luôn viết được dưới dạng $B = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ ($\\theta \\in (-\\pi, \\pi]$).</p>' +
        '$$\\lambda_1 = 1 \\implies \\lambda_2 = \\frac{\\det B}{\\lambda_1} = 1 \\implies 2\\cos\\theta = \\operatorname{tr} B = \\lambda_1 + \\lambda_2 = 2 \\implies \\cos\\theta = 1, \\; \\sin\\theta = 0 \\implies B = I_2.$$' +
        '<p>Khi $B = I_2$, biểu thức tọa độ là $[x\'] = [x] + [b]$, chính là <strong>phép tịnh tiến</strong> theo vectơ tọa độ $[b]$ (riêng khi $[b] = [0]$ là phép đồng nhất).</p>',

        '<p><strong>Nhánh 1b ($\\det B = +1$ và $1$ không là trị riêng):</strong> Khi đó $B = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ với $\\theta \\in (-\\pi, \\pi] \\setminus \\{0\\}$, đặt $\\varphi = |\\theta| \\in (0, \\pi]$ thì hai trị riêng là $\\lambda_{1,2} = e^{\\pm i\\varphi} \\neq 1$. Tính định thức ma trận hệ điểm kép:</p>' +
        '$$\\det(I_2 - B) = (1 - \\lambda_1)(1 - \\lambda_2) = (1 - \\cos\\varphi)^2 + \\sin^2\\varphi = 2(1 - \\cos\\varphi) > 0.$$' +
        '<p>Do $\\det(I_2 - B) \\neq 0$, phương trình điểm kép $B[x_I] + [b] = [x_I] \\iff (I_2 - B)[x_I] = [b]$ có <strong>nghiệm duy nhất</strong> $[x_I] = (I_2 - B)^{-1}[b]$ (tâm $I$). Đổi gốc về $I$ bằng $[X] = [x] - [x_I]$ và $[X\'] = [x\'] - [x_I]$:</p>' +
        '$$[X\'] = (B[x] + [b]) - (B[x_I] + [b]) = B([x] - [x_I]) = B[X],$$' +
        '<p>chính là <strong>phép quay</strong> tâm $I$, góc quay $\\theta$ (khi $\\varphi = \\pi$ thì $B = -I_2$, là phép quay $180^\\circ$ hay đối xứng tâm $I$).</p>',

        '<p><strong>Nhánh 2 ($\\det B = -1$):</strong> Nếu $B$ có trị riêng phức không thực $\\lambda_1 \\notin \\mathbf{R}$, do $B$ thực nên trị riêng còn lại là liên hợp $\\lambda_2 = \\bar{\\lambda}_1$, dẫn tới $\\det B = \\lambda_1\\bar{\\lambda}_1 = |\\lambda_1|^2 = +1 \\neq -1$ (vô lí!). Vậy $\\lambda_1, \\lambda_2 \\in \\mathbf{R}$.</p>' +
        '<p>Kết hợp $|\\lambda_k| = 1$ (Bước 1) và $\\lambda_1 \\lambda_2 = -1$, hai trị riêng bắt buộc phân biệt là $\\lambda_1 = +1$ và $\\lambda_2 = -1$. Chọn hai vectơ riêng thực đơn vị $\\vec{u}_1$ ($B\\vec{u}_1 = \\vec{u}_1$) và $\\vec{u}_2$ ($B\\vec{u}_2 = -\\vec{u}_2$); vì $B$ bảo toàn tích vô hướng:</p>' +
        '$$\\vec{u}_1 \\cdot \\vec{u}_2 = (B\\vec{u}_1)\\cdot(B\\vec{u}_2) = \\vec{u}_1\\cdot(-\\vec{u}_2) = -(\\vec{u}_1\\cdot\\vec{u}_2) \\implies \\vec{u}_1 \\cdot \\vec{u}_2 = 0 \\iff \\vec{u}_1 \\perp \\vec{u}_2.$$',

        '<p>Lập ma trận trực giao $Q = [\\vec{u}_1 \\; \\vec{u}_2]$ ($Q^T Q = I_2$), ta có $Q^T B Q = \\operatorname{diag}(1, -1)$. Chuyển sang mục tiêu trực chuẩn $\\{O; \\vec{u}_1, \\vec{u}_2\\}$ qua $[x] = Q[X]$ và đặt $[c] = Q^T[b] = (c_1, c_2)^T$, biểu thức $f$ trở thành:</p>' +
        '$$\\begin{pmatrix} X\' \\\\ Y\' \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}\\begin{pmatrix} X \\\\ Y \\end{pmatrix} + \\begin{pmatrix} c_1 \\\\ c_2 \\end{pmatrix} \\iff \\begin{cases} X\' = X + c_1 \\\\ Y\' = -Y + c_2. \\end{cases}$$' +
        '<p>Dịch gốc dọc trục $\\vec{u}_2$ bằng $Y_1 = Y - \\frac{c_2}{2}$ (suy ra $Y\'_1 = Y\' - \\frac{c_2}{2} = -(Y_1 + \\frac{c_2}{2}) + \\frac{c_2}{2} = -Y_1$), ta được $X\' = X + c_1, \\; Y\'_1 = -Y_1$:</p>' +
        '<ul><li>Nếu $c_1 = 0$: hệ điểm kép là $Y_1 = -Y_1 \\iff Y_1 = 0$ (cả một đường thẳng) $\\implies$ <strong>đối xứng trục</strong>.</li><li>Nếu $c_1 \\neq 0$: phương trình $X = X + c_1$ vô nghiệm (không có điểm kép) $\\implies$ <strong>đối xứng trượt</strong>.</li></ul>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Xét phép dời hình $f: [x\'] = B[x] + [b]$ trong mục tiêu trực chuẩn của $\\mathbf{E}^2$ ($B^T B = I_2$, $\\det B = \\pm 1$). Với mọi trị riêng phức $\\lambda$ và vectơ riêng $\\vec{v} \\in \\mathbf{C}^2 \\setminus \\{\\vec{0}\\}$ của $B$, ta có $|\\lambda|^2\\|\\vec{v}\\|^2 = (B\\vec{v})^H(B\\vec{v}) = \\vec{v}^H(B^T B)\\vec{v} = \\|\\vec{v}\\|^2$, suy ra $|\\lambda| = 1$. Hơn nữa $\\lambda_1 \\lambda_2 = \\det B \\in \\{+1, -1\\}$.</p>' +
        '<p><strong>Trường hợp 1: $\\det B = +1$.</strong> Hai cột trực chuẩn thuận hướng cho phép viết $B = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ ($\\theta \\in (-\\pi, \\pi]$), với trị riêng $\\lambda_{1,2} = e^{\\pm i\\theta}$.</p>' +
        '<ul><li>Nếu $1$ là trị riêng thì $\\lambda_1 = \\lambda_2 = 1$, kéo theo $2\\cos\\theta = \\operatorname{tr} B = 2 \\implies B = I_2$. Khi đó $[x\'] = [x] + [b]$ là <em>phép tịnh tiến</em> (hoặc phép đồng nhất khi $[b] = [0]$).</li><li>Nếu $1$ không là trị riêng ($\\theta \\neq 0$), đặt $\\varphi = |\\theta| \\in (0, \\pi]$ thì $\\det(I_2 - B) = (1 - \\lambda_1)(1 - \\lambda_2) = 2(1 - \\cos\\varphi) > 0$. Hệ $(I_2 - B)[x_I] = [b]$ có nghiệm duy nhất $[x_I]$ (điểm kép duy nhất $I$). Chuyển gốc về $I$ bằng $[X] = [x] - [x_I]$ cho $[X\'] = B[X]$, là <em>phép quay</em> tâm $I$ góc $\\theta$ (riêng $\\varphi = \\pi$ là đối xứng tâm $I$).</li></ul>' +
        '<p><strong>Trường hợp 2: $\\det B = -1$.</strong> Ma trận $B$ không thể có cặp trị riêng phức liên hợp vì $\\lambda\\bar{\\lambda} = |\\lambda|^2 = +1 \\neq -1$. Do đó $B$ có hai trị riêng thực với $|\\lambda_k| = 1$ và $\\lambda_1 \\lambda_2 = -1$, bắt buộc là $\\lambda_1 = +1$ và $\\lambda_2 = -1$. Hai vectơ riêng thực đơn vị tương ứng $\\vec{u}_1, \\vec{u}_2$ thỏa $\\vec{u}_1\\cdot\\vec{u}_2 = (B\\vec{u}_1)\\cdot(B\\vec{u}_2) = -(\\vec{u}_1\\cdot\\vec{u}_2)$, nên $\\vec{u}_1 \\perp \\vec{u}_2$. Trong mục tiêu trực chuẩn $\\{O; \\vec{u}_1, \\vec{u}_2\\}$, biểu thức $f$ có dạng $X\' = X + c_1, \\; Y\' = -Y + c_2$. Đặt $Y_1 = Y - \\frac{c_2}{2}$ ta rút về:</p>' +
        '$$X\' = X + c_1, \\qquad Y\'_1 = -Y_1.$$' +
        '<p>Nếu $c_1 = 0$, tập điểm kép là cả đường thẳng $Y_1 = 0$ nên $f$ là <em>phép đối xứng trục</em>; nếu $c_1 \\neq 0$, phương trình $X = X + c_1$ vô nghiệm nên $f$ không có điểm kép và là <em>phép đối xứng trượt</em>. Bốn loại này đôi một rời nhau và phủ hết mọi phép dời hình trong $\\mathbf{E}^2$. $\\blacksquare$</p>'
    },

    '2.6-u4': {
      stepDetails: [
        '<p>Vì $\\det B = -1$, theo kết quả mục 2.6-u3, ma trận trực giao $B$ có đúng hai trị riêng phân biệt $\\lambda_1 = +1$ và $\\lambda_2 = -1$, ứng với hai vectơ riêng đơn vị trực giao $\\vec{u}_1, \\vec{u}_2$ ($B\\vec{u}_1 = \\vec{u}_1$, $B\\vec{u}_2 = -\\vec{u}_2$, $\\vec{u}_1 \\perp \\vec{u}_2$).</p>' +
        '<p>Đặt $Q = [\\vec{u}_1 \\; \\vec{u}_2]$ ($Q^T Q = I_2$), khi đó $Q^T B Q = \\operatorname{diag}(1, -1)$ và $[c] = Q^T[b] = (c_1, c_2)^T$. Trong mục tiêu trực chuẩn mới $\\{O; \\vec{u}_1, \\vec{u}_2\\}$, ký hiệu tọa độ điểm là $(x, y)$, công thức của $f$ viết gọn thành:</p>' +
        '$$f(x, y) = (x + c_1, \\; -y + c_2).$$',

        '<p>Tìm tập điểm kép của $f$ bằng cách giải phương trình $f(x, y) = (x, y)$:</p>' +
        '$$\\begin{cases} x + c_1 = x \\\\ -y + c_2 = y \\end{cases} \\iff \\begin{cases} c_1 = 0 \\\\ 2y = c_2 \\end{cases} \\iff \\begin{cases} c_1 = 0 \\\\ y = \\frac{c_2}{2}. \\end{cases}$$' +
        '<p>Nếu $c_1 = 0$ thì mọi điểm $(x, \\frac{c_2}{2})$ đều là điểm kép, trái giả thiết $f$ không có điểm kép. Do đó bắt buộc $c_1 \\neq 0$.</p>',

        '<p>Xét đường thẳng $d: y = \\frac{c_2}{2}$ (có VTCP $\\vec{u}_1$). Với mọi $M(x, \\frac{c_2}{2}) \\in d$, ảnh $f(M) = (x + c_1, -\\frac{c_2}{2} + c_2) = (x + c_1, \\frac{c_2}{2}) \\in d$ và ngược lại điểm $(x - c_1, \\frac{c_2}{2}) \\in d$ có ảnh là $(x, \\frac{c_2}{2})$, suy ra $f(d) = d$.</p>' +
        '<p>Phép đối xứng trục $s_d$ biến $M(x, y)$ thành $M_1(x, -y + c_2)$ (vì trung điểm $(x, \\frac{c_2}{2}) \\in d$ và $\\overrightarrow{MM_1} = (0, c_2 - 2y) \\perp \\vec{u}_1$). Đặt vectơ trượt $\\vec{v} = c_1\\vec{u}_1 \\neq \\vec{0}$ (song song $d$), kiểm tra trực tiếp hai phép hợp thành:</p>' +
        '$$\\begin{aligned}(T_{\\vec{v}} \\circ s_d)(x, y) &= T_{\\vec{v}}(x, -y + c_2) = (x + c_1, -y + c_2) = f(x, y), \\\\ (s_d \\circ T_{\\vec{v}})(x, y) &= s_d(x + c_1, y) = (x + c_1, -y + c_2) = f(x, y).\\end{aligned}$$',

        '<p><strong>Chứng minh duy nhất (bước phương):</strong> Giả sử đường thẳng $\\ell$ có VTCP $\\vec{w} \\neq \\vec{0}$ thỏa $f(\\ell) = \\ell$. Chọn hai điểm $P, Q \\in \\ell$ với $\\overrightarrow{PQ} = \\vec{w}$; khi đó $f(P), f(Q) \\in \\ell$, nên vectơ ảnh $\\overrightarrow{f(P)f(Q)} = B\\vec{w}$ cũng là VTCP của $\\ell$.</p>' +
        '$$B\\vec{w} \\parallel \\vec{w} \\iff \\exists \\lambda \\in \\mathbf{R} \\setminus \\{0\\}: \\; B\\vec{w} = \\lambda\\vec{w}.$$' +
        '<p>Vì $B$ chỉ có hai không gian riêng $1$-chiều là $\\mathbf{R}\\vec{u}_1$ (ứng với $\\lambda_1 = +1$) và $\\mathbf{R}\\vec{u}_2$ (ứng với $\\lambda_2 = -1$), nên chỉ có đúng hai khả năng: $\\vec{w} \\parallel \\vec{u}_1$ hoặc $\\vec{w} \\parallel \\vec{u}_2$.</p>',

        '<p>Xét từng khả năng cho đường thẳng $\\ell$ trong mục tiêu $\\{O; \\vec{u}_1, \\vec{u}_2\\}$:</p>' +
        '<ul><li><strong>Nếu $\\vec{w} \\parallel \\vec{u}_2$:</strong> $\\ell$ có phương trình $x = x_0$. Mọi điểm $(x_0, y) \\in \\ell$ qua $f$ biến thành $(x_0 + c_1, -y + c_2)$, nên $f(\\ell)$ là đường thẳng $x = x_0 + c_1$. Do $c_1 \\neq 0$, ta có $x_0 + c_1 \\neq x_0 \\implies f(\\ell) \\neq \\ell$ (loại).</li><li><strong>Nếu $\\vec{w} \\parallel \\vec{u}_1$:</strong> $\\ell$ có phương trình $y = y_0$, nên $f(\\ell)$ có phương trình $y = -y_0 + c_2$. Yêu cầu $f(\\ell) = \\ell \\iff -y_0 + c_2 = y_0 \\iff y_0 = \\frac{c_2}{2}$, tức $\\ell = d$.</li></ul>' +
        '<p>Vậy trục bất biến $d$ là duy nhất. Hơn nữa, nếu $f = T_{\\vec{v}\'} \\circ s_{d\'}$ với $\\vec{v}\' \\parallel d\'$ thì $f(d\') = T_{\\vec{v}\'}(d\') = d\'$, buộc $d\' = d \\implies s_{d\'} = s_d \\implies T_{\\vec{v}\'} = f \\circ s_d^{-1} = T_{\\vec{v}} \\implies \\vec{v}\' = \\vec{v}$ duy nhất.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Vì $\\det B = -1$, theo phân loại ở mục 2.6-u3, ma trận trực giao $B$ có hai trị riêng phân biệt $\\lambda_1 = +1$ và $\\lambda_2 = -1$ với hai vectơ riêng đơn vị trực giao $\\vec{u}_1, \\vec{u}_2$. Trong mục tiêu trực chuẩn $\\{O; \\vec{u}_1, \\vec{u}_2\\}$, biểu thức tọa độ của $f$ có dạng $f(x, y) = (x + c_1, \\; -y + c_2)$. Giải hệ phương trình điểm kép:</p>' +
        '$$\\begin{cases} x + c_1 = x \\\\ -y + c_2 = y \\end{cases} \\iff \\begin{cases} c_1 = 0 \\\\ y = \\frac{c_2}{2}. \\end{cases}$$' +
        '<p>Vì giả thiết $f$ không có điểm kép nên bắt buộc $c_1 \\neq 0$.</p>' +
        '<p><em>Sự tồn tại và phân tích:</em> Xét đường thẳng $d: y = \\frac{c_2}{2}$ (song song $\\vec{u}_1$), phép đối xứng trục $s_d(x, y) = (x, -y + c_2)$ và phép tịnh tiến $T_{\\vec{v}}$ theo vectơ $\\vec{v} = c_1\\vec{u}_1 \\neq \\vec{0}$ song song $d$. Dễ thấy mọi điểm $(x, \\frac{c_2}{2}) \\in d$ có ảnh $(x + c_1, \\frac{c_2}{2}) \\in d$ (và ngược lại) nên $f(d) = d$. Đồng thời với mọi $(x, y) \\in \\mathbf{R}^2$:</p>' +
        '$$(T_{\\vec{v}} \\circ s_d)(x, y) = (x + c_1, -y + c_2) = (s_d \\circ T_{\\vec{v}})(x, y) = f(x, y),$$' +
        '<p>nên $f = T_{\\vec{v}} \\circ s_d = s_d \\circ T_{\\vec{v}}$.</p>' +
        '<p><em>Tính duy nhất:</em> Giả sử $\\ell$ là đường thẳng bất kỳ có VTCP $\\vec{w} \\neq \\vec{0}$ thỏa $f(\\ell) = \\ell$. Khi đó $B\\vec{w} \\parallel \\vec{w}$, nên $\\vec{w}$ là vectơ riêng của $B$, kéo theo $\\vec{w} \\parallel \\vec{u}_1$ hoặc $\\vec{w} \\parallel \\vec{u}_2$. Nếu $\\vec{w} \\parallel \\vec{u}_2$ ($\\ell: x = x_0$) thì $f(\\ell): x = x_0 + c_1 \\neq \\ell$ vì $c_1 \\neq 0$ (loại). Nếu $\\vec{w} \\parallel \\vec{u}_1$ ($\\ell: y = y_0$) thì $f(\\ell): y = -y_0 + c_2$, nên $f(\\ell) = \\ell \\iff -y_0 + c_2 = y_0 \\iff y_0 = \\frac{c_2}{2}$, tức $\\ell = d$ duy nhất. Cuối cùng, nếu $f = T_{\\vec{v}\'} \\circ s_{d\'}$ với $\\vec{v}\' \\parallel d\'$ thì $f(d\') = T_{\\vec{v}\'}(s_{d\'}(d\')) = T_{\\vec{v}\'}(d\') = d\'$, suy ra $d\' = d$, $s_{d\'} = s_d$ và $T_{\\vec{v}\'} = f \\circ s_d^{-1} = T_{\\vec{v}}$, vậy vectơ trượt $\\vec{v}$ cũng duy nhất. $\\blacksquare$</p>'
    },

    '2.7-u1': {
      stepDetails: [
        '<p>Theo định lí ở mục 2.6-u1, mọi ánh xạ bảo toàn khoảng cách $f \\in \\mathscr{D}^n = \\mathrm{Isom}(\\mathbf{E}^n)$ đều tự động là một song ánh afin có ánh xạ tuyến tính liên kết trực giao $\\varphi \\in \\mathrm{O}(\\overline{\\mathbf{E}^n}) \\subset \\mathrm{GL}(\\overline{\\mathbf{E}^n})$.</p>' +
        '<p>Khi quên tích vô hướng để xét cấu trúc không gian afin nền $\\mathbf{A}^n$ của $\\mathbf{E}^n$, ta có ngay bao hàm tập hợp $\\mathscr{D}^n \\subseteq \\mathscr{A}^n = \\mathrm{GA}(\\mathbf{A}^n)$.</p>',

        '<p>Xét ánh xạ đồng nhất $\\mathrm{id}_{\\mathbf{E}^n}: M \\mapsto M$. Với mọi $M, N \\in \\mathbf{E}^n$:</p>' +
        '$$d\\bigl(\\mathrm{id}(M), \\mathrm{id}(N)\\bigr) = d(M, N).$$' +
        '<p>Suy ra $\\mathrm{id} \\in \\mathscr{D}^n$, chứng tỏ $\\mathscr{D}^n$ khác rỗng và chứa phần tử đơn vị của nhóm $\\mathscr{A}^n$.</p>',

        '<p><strong>Tính đóng với phép hợp thành:</strong> Với mọi $f, g \\in \\mathscr{D}^n$ và mọi $M, N \\in \\mathbf{E}^n$:</p>' +
        '$$d\\bigl((g \\circ f)(M), (g \\circ f)(N)\\bigr) = d\\bigl(g(f(M)), g(f(N))\\bigr) = d\\bigl(f(M), f(N)\\bigr) = d(M, N) \\implies g \\circ f \\in \\mathscr{D}^n.$$' +
        '<p><strong>Tính đóng với phép nghịch đảo:</strong> Với $f \\in \\mathscr{D}^n$, do $f$ song ánh nên tồn tại $f^{-1}: \\mathbf{E}^n \\to \\mathbf{E}^n$. Lấy $P, Q \\in \\mathbf{E}^n$ bất kỳ, đặt $M = f^{-1}(P)$, $N = f^{-1}(Q)$ (khi đó $f(M) = P, f(N) = Q$):</p>' +
        '$$d\\bigl(f^{-1}(P), f^{-1}(Q)\\bigr) = d(M, N) = d\\bigl(f(M), f(N)\\bigr) = d(P, Q) \\implies f^{-1} \\in \\mathscr{D}^n.$$' +
        '<p>Theo tiêu chuẩn nhóm con, $\\mathscr{D}^n \\le \\mathscr{A}^n$ (thực sự vì phép vị tự $h_{O,2} \\in \\mathscr{A}^n$ nhân đôi khoảng cách nên $h_{O,2} \\notin \\mathscr{D}^n$).</p>',

        '<p>Với mọi $f \\in \\mathscr{D}^n \\subset \\mathscr{A}^n$ có tự đẳng cấu tuyến tính liên kết $\\varphi$ ($\\overrightarrow{f(X)f(Y)} = \\varphi(\\overrightarrow{XY})$):</p>' +
        '<ul><li><strong>Tỉ số đơn &amp; trung điểm:</strong> Cho $A, B, C$ thẳng hàng ($A \\neq B$) thỏa $\\overrightarrow{AC} = k\\overrightarrow{AB}$. Tác động $\\varphi$ tuyến tính: $\\overrightarrow{f(A)f(C)} = \\varphi(\\overrightarrow{AC}) = k\\varphi(\\overrightarrow{AB}) = k\\overrightarrow{f(A)f(B)}$ (với $f(A) \\neq f(B)$ do $f$ song ánh), nên mọi tỉ số đơn đều bất biến (riêng trung điểm ứng với $k = \\frac{1}{2}$).</li><li><strong>Tính song song:</strong> Hai $p$-phẳng $\\alpha = P + \\vec{\\alpha}$ và $\\beta = Q + \\vec{\\beta}$ song song $\\iff \\vec{\\alpha} = \\vec{\\beta}$ (tổng quát $\\vec{\\alpha} \\subseteq \\vec{\\beta}$). Do ảnh là $f(\\alpha) = f(P) + \\varphi(\\vec{\\alpha})$, $f(\\beta) = f(Q) + \\varphi(\\vec{\\beta})$ và $\\varphi$ song ánh nên $\\vec{\\alpha} \\subseteq \\vec{\\beta} \\iff \\varphi(\\vec{\\alpha}) \\subseteq \\varphi(\\vec{\\beta})$.</li></ul>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Theo mục 2.6-u1, mọi phép dời hình $f \\in \\mathscr{D}^n = \\mathrm{Isom}(\\mathbf{E}^n)$ đều là một song ánh afin của không gian afin nền $\\mathbf{A}^n$, tức $\\mathscr{D}^n \\subseteq \\mathscr{A}^n = \\mathrm{GA}(\\mathbf{A}^n)$. Ta kiểm tra các điều kiện của tiêu chuẩn nhóm con:</p>' +
        '<ul><li>Ánh xạ đồng nhất $\\mathrm{id}$ thỏa $d(\\mathrm{id}(M), \\mathrm{id}(N)) = d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$, nên $\\mathrm{id} \\in \\mathscr{D}^n$.</li><li>Nếu $f, g \\in \\mathscr{D}^n$ thì với mọi $M, N \\in \\mathbf{E}^n$: $d(g(f(M)), g(f(N))) = d(f(M), f(N)) = d(M, N)$, suy ra $g \\circ f \\in \\mathscr{D}^n$.</li><li>Nếu $f \\in \\mathscr{D}^n$, do $f$ song ánh nên có $f^{-1}$. Với mọi $P, Q \\in \\mathbf{E}^n$, đặt $M = f^{-1}(P)$ và $N = f^{-1}(Q)$ ta được $d(f^{-1}(P), f^{-1}(Q)) = d(M, N) = d(f(M), f(N)) = d(P, Q)$, suy ra $f^{-1} \\in \\mathscr{D}^n$.</li></ul>' +
        '<p>Do đó $\\mathscr{D}^n$ là một nhóm con của $\\mathscr{A}^n$ (và là nhóm con thực sự vì phép vị tự $h_{O,2} \\in \\mathscr{A}^n \\setminus \\mathscr{D}^n$). Gọi $\\varphi$ là tự đẳng cấu tuyến tính liên kết với $f \\in \\mathscr{D}^n$:</p>' +
        '$$\\overrightarrow{AC} = k\\overrightarrow{AB} \\iff \\varphi(\\overrightarrow{AC}) = k\\varphi(\\overrightarrow{AB}) \\iff \\overrightarrow{f(A)f(C)} = k\\overrightarrow{f(A)f(B)},$$' +
        '<p>nên $f$ bảo toàn tỉ số đơn và trung điểm ($k = \\frac{1}{2}$). Tương tự, vì $\\varphi$ song ánh nên hai cái phẳng $\\alpha = P + \\vec{\\alpha}$ và $\\beta = Q + \\vec{\\beta}$ thỏa $\\vec{\\alpha} \\subseteq \\vec{\\beta} \\iff \\varphi(\\vec{\\alpha}) \\subseteq \\varphi(\\vec{\\beta})$, chứng tỏ $f$ bảo toàn quan hệ song song. $\\blacksquare$</p>'
    },

    '2.7-u2': {
      stepDetails: [
        '<p><strong>Chiều thuận ($\\Rightarrow$):</strong> Không gian Ơclit $\\mathbf{E}^2$ là không gian afin $\\mathbf{A}^2$ được trang bị thêm tích vô hướng, nên tam giác đều $A_0B_0C_0 \\subset \\mathbf{E}^2$ có $3$ đỉnh không thẳng hàng và là một tam giác hợp lệ của $\\mathbf{A}^2$.</p>' +
        '<p>Vì vậy, nếu định lí $P$ đúng với mọi tam giác trong $\\mathbf{A}^2$ thì hiển nhiên $P$ đúng cho trường hợp riêng $\\triangle A_0B_0C_0$.</p>',

        '<p><strong>Chiều đảo ($\\Leftarrow$) — thiết lập hai mục tiêu afin:</strong> Giả sử $P$ đúng cho tam giác đều $A_0B_0C_0$ và xét một tam giác $ABC$ bất kỳ trong $\\mathbf{A}^2$.</p>' +
        '<p>Vì $A, B, C$ không thẳng hàng, hai vectơ $\\overrightarrow{AB}, \\overrightarrow{AC}$ độc lập tuyến tính trong không gian vectơ $2$-chiều $\\overline{\\mathbf{A}^2}$, do đó $\\mathcal{R} = \\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$ là một mục tiêu afin của $\\mathbf{A}^2$. Hoàn toàn tương tự, $\\mathcal{R}_0 = \\{A_0; \\overrightarrow{A_0B_0}, \\overrightarrow{A_0C_0}\\}$ cũng là một mục tiêu afin của $\\mathbf{A}^2$.</p>',

        '<p>Xây dựng tường minh song ánh afin $f \\in \\mathscr{A}^2$: có duy nhất tự đẳng cấu tuyến tính $\\varphi \\in \\mathrm{GL}(\\overline{\\mathbf{A}^2})$ thỏa $\\varphi(\\overrightarrow{AB}) = \\overrightarrow{A_0B_0}$ và $\\varphi(\\overrightarrow{AC}) = \\overrightarrow{A_0C_0}$. Xác định $f: \\mathbf{A}^2 \\to \\mathbf{A}^2$ bởi:</p>' +
        '$$\\overrightarrow{A_0 f(M)} = \\varphi(\\overrightarrow{AM}) \\qquad \\Bigl(\\text{tức } \\overrightarrow{AM} = x\\overrightarrow{AB} + y\\overrightarrow{AC} \\implies \\overrightarrow{A_0 f(M)} = x\\overrightarrow{A_0B_0} + y\\overrightarrow{A_0C_0}\\Bigr).$$' +
        '<p>Kiểm tra trực tiếp: $f(A) = A_0$ ($x = y = 0$), $f(B) = B_0$ ($x = 1, y = 0$), $f(C) = C_0$ ($x = 0, y = 1$). Do $\\varphi$ là tự đẳng cấu tuyến tính, $f$ là song ánh afin duy nhất chuyển $\\mathcal{R}$ thành $\\mathcal{R}_0$, nên tồn tại nghịch đảo $f^{-1} \\in \\mathscr{A}^2$.</p>',

        '<p>Ký hiệu giả thiết và kết luận của định lí thuần afin $P$ lần lượt là $H$ và $K$. Vì cả $H$ lẫn $K$ đều là bất biến afin (bảo toàn qua mọi phép biến đổi trong nhóm $\\mathscr{A}^2$):</p>' +
        '$$H(\\triangle ABC) \\xrightarrow{\\;f \\in \\mathscr{A}^2\\;} H(\\triangle A_0B_0C_0) \\xrightarrow{\\;\\text{giả sử } P\\;} K(\\triangle A_0B_0C_0) \\xrightarrow{\\;f^{-1} \\in \\mathscr{A}^2\\;} K(\\triangle ABC).$$' +
        '<p>Như vậy $K(\\triangle ABC)$ đúng cho tam giác $ABC$ bất kỳ trong $\\mathbf{A}^2$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> <em>Chiều thuận ($\\Rightarrow$):</em> Vì $\\mathbf{E}^2$ có cấu trúc không gian afin nền là $\\mathbf{A}^2$, tam giác đều $A_0B_0C_0$ là một tam giác của $\\mathbf{A}^2$. Do đó nếu định lí $P$ đúng với mọi tam giác trong $\\mathbf{A}^2$ thì hiển nhiên đúng với $\\triangle A_0B_0C_0$.</p>' +
        '<p><em>Chiều đảo ($\\Leftarrow$):</em> Giả sử $P$ đúng với tam giác đều $A_0B_0C_0$, và xét một tam giác $ABC$ tùy ý trong $\\mathbf{A}^2$. Do ba điểm $A, B, C$ không thẳng hàng, hai vectơ $\\overrightarrow{AB}, \\overrightarrow{AC}$ lập thành một cơ sở của $\\overline{\\mathbf{A}^2}$, nên $\\mathcal{R} = \\{A; \\overrightarrow{AB}, \\overrightarrow{AC}\\}$ là mục tiêu afin của $\\mathbf{A}^2$; tương tự $\\mathcal{R}_0 = \\{A_0; \\overrightarrow{A_0B_0}, \\overrightarrow{A_0C_0}\\}$ cũng là mục tiêu afin. Theo định lí xác định ánh xạ afin qua mục tiêu, tồn tại duy nhất một phép biến đổi afin song ánh $f \\in \\mathscr{A}^2$ thỏa mãn $f(A) = A_0$, $f(B) = B_0$, $f(C) = C_0$ (có nghịch đảo $f^{-1} \\in \\mathscr{A}^2$).</p>' +
        '<p>Gọi $H$ là giả thiết và $K$ là kết luận của định lí $P$. Vì $H$ là bất biến afin và $f \\in \\mathscr{A}^2$, từ $H(\\triangle ABC)$ suy ra $H(\\triangle A_0B_0C_0)$. Theo giả thiết quy nạp trên tam giác đều, ta có $K(\\triangle A_0B_0C_0)$. Tiếp tục tác động phép biến đổi afin nghịch đảo $f^{-1} \\in \\mathscr{A}^2$ — do $K$ cũng là bất biến afin — ta thu được:</p>' +
        '$$K\\bigl(f^{-1}(\\triangle A_0B_0C_0)\\bigr) = K(\\triangle ABC).$$' +
        '<p>Vậy định lí $P$ đúng cho mọi tam giác $ABC$ trong $\\mathbf{A}^2$. $\\blacksquare$</p>'
    },

    '2.7-u3': {
      stepDetails: [
        '<p>Kiểm tra mọi giả thiết và kết luận của ý (1) đều là bất biến afin:</p>' +
        '<ul><li>Tính không thẳng hàng của $A, B, C$ và quan hệ liên thuộc $A\' \\in BC, B\' \\in CA, C\' \\in AB$ được bảo toàn bởi mọi $f \\in \\mathscr{A}^2$.</li><li>Điều kiện tỉ số đơn $(BCA\') = \\frac{4}{3} \\iff \\overrightarrow{BC} = \\frac{4}{3}\\overrightarrow{BA\'}$ (tức $\\overrightarrow{BA\'} = \\frac{3}{4}\\overrightarrow{BC}$, tương tự $\\overrightarrow{CB\'} = \\frac{3}{4}\\overrightarrow{CA}$, $\\overrightarrow{AC\'} = \\frac{3}{4}\\overrightarrow{AB}$) là hệ thức tỉ số vectơ thuần afin.</li><li>Trọng tâm $G$ được đặc trưng duy nhất bởi $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$; qua $f \\in \\mathscr{A}^2$ có phần tuyến tính $\\varphi$, ta có $\\sum \\overrightarrow{f(G)f(A)} = \\varphi(\\vec{0}) = \\vec{0}$, nên $f(G)$ là trọng tâm $\\triangle f(A)f(B)f(C)$.</li></ul>',

        '<p>Theo nguyên lí tương đương afin (mục 2.7-u2), tồn tại song ánh afin $f \\in \\mathscr{A}^2$ biến $\\triangle ABC$ thành tam giác đều $\\triangle A_0B_0C_0 \\subset \\mathbf{E}^2$ (đặt trọng tâm là $G_0 = f(G)$).</p>' +
        '<p>Đặt $A\'_0 = f(A\'), B\'_0 = f(B\'), C\'_0 = f(C\')$ và $G\'_0 = f(G\')$ (trọng tâm $\\triangle A\'_0B\'_0C\'_0$). Vì $f$ bảo toàn tỉ số đơn:</p>' +
        '$$(B_0C_0A\'_0) = (C_0A_0B\'_0) = (A_0B_0C\'_0) = \\frac{4}{3}.$$',

        '<p>Gọi $R = R_{G_0, \\pm 120^\\circ}$ là phép quay quanh trọng tâm $G_0$ góc $120^\\circ$ theo chiều $(A_0 \\to B_0 \\to C_0)$. Vì $\\triangle A_0B_0C_0$ đều nên $G_0A_0 = G_0B_0 = G_0C_0$ và các góc ở tâm đều bằng $120^\\circ$, suy ra $R(A_0) = B_0$, $R(B_0) = C_0$, $R(C_0) = A_0$.</p>' +
        '<p>Vì $R \\in \\mathscr{D}^2 \\subset \\mathscr{A}^2$ bảo toàn tỉ số đơn, ta có $(C_0 A_0 R(A\'_0)) = (R(B_0) R(C_0) R(A\'_0)) = (B_0 C_0 A\'_0) = \\frac{4}{3} = (C_0 A_0 B\'_0)$. Do tỉ số đơn xác định duy nhất điểm trên đường thẳng nên $R(A\'_0) = B\'_0$; tương tự $R(B\'_0) = C\'_0$ và $R(C\'_0) = A\'_0$.</p>' +
        '<p>Suy ra $R$ bảo toàn tập đỉnh $\\{A\'_0, B\'_0, C\'_0\\}$, nên biến trọng tâm $G\'_0$ của tam giác này thành chính trọng tâm của nó: $R(G\'_0) = G\'_0$.</p>',

        '<p>Theo mục 2.6-u3, phép quay $R$ có góc quay $\\varphi = 120^\\circ$ thỏa $\\det(I_2 - B_R) = 2(1 - \\cos 120^\\circ) = 3 > 0$, nên chỉ có <strong>duy nhất một điểm kép</strong> là tâm quay $G_0$.</p>' +
        '<p>Từ $R(G\'_0) = G\'_0$ suy ra ngay $G\'_0 = G_0$. Tác động $f^{-1} \\in \\mathscr{A}^2$ (bảo toàn trọng tâm):</p>' +
        '$$G\' = f^{-1}(G\'_0) = f^{-1}(G_0) = G.$$',

        '<p><strong>Phản ví dụ trực tâm &amp; phân giác:</strong> Xét $\\triangle A_0B_0C_0$ với $A_0(0,0), B_0(1,0), C_0(0,1)$ trong mục tiêu trực chuẩn $\\mathbf{E}^2$. Vì $\\overrightarrow{A_0B_0}\\cdot\\overrightarrow{A_0C_0} = 0$ và $A_0B_0 = A_0C_0 = 1$, tam giác vuông cân tại $A_0$ nên trực tâm là $H_0 = A_0(0,0)$ và chân đường phân giác trong góc $A_0$ là trung điểm $D_0\\bigl(\\frac{1}{2}, \\frac{1}{2}\\bigr)$ của $B_0C_0$.</p>' +
        '<p>Xét phép trượt $f(x, y) = (x + y, y)$, có ma trận $B = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ ($\\det B = 1 \\neq 0$, nên $f \\in \\mathscr{A}^2$). Ảnh các đỉnh là $A(0,0)$, $B(1,0)$, $C(1,1)$:</p>' +
        '<ul><li><strong>Trực tâm bị phá:</strong> $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = (-1, 0)\\cdot(0, 1) = 0$, nên $\\triangle ABC$ vuông tại $B$, kéo theo trực tâm là $H = B(1, 0) \\neq A(0, 0) = f(H_0)$.</li><li><strong>Phân giác bị phá:</strong> $f(D_0) = \\bigl(1, \\frac{1}{2}\\bigr)$ là trung điểm $BC$, nhưng $AB = 1$ và $AC = \\sqrt{2}$ nên chân phân giác $D$ của $\\angle A$ thỏa $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{1}{\\sqrt{2}} \\neq 1 = \\frac{f(D_0)B}{f(D_0)C}$, tức $D \\neq f(D_0)$.</li></ul>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> <em>(1) Bài toán trọng tâm:</em> Mọi giả thiết (tam giác $ABC$, điểm thuộc cạnh, tỉ số đơn $(BCA\') = (CAB\') = (ABC\') = \\frac{4}{3}$) và kết luận (trùng trọng tâm $G\' = G$, đặc trưng bởi $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$) đều là các bất biến afin. Theo mục 2.7-u2, tồn tại phép biến đổi afin $f \\in \\mathscr{A}^2$ đưa $\\triangle ABC$ về tam giác đều $\\triangle A_0B_0C_0$ (trọng tâm $G_0 = f(G)$) và đưa $A\', B\', C\'$ về $A\'_0, B\'_0, C\'_0$ (trọng tâm $G\'_0 = f(G\')$) thỏa $(B_0C_0A\'_0) = (C_0A_0B\'_0) = (A_0B_0C\'_0) = \\frac{4}{3}$.</p>' +
        '<p>Xét phép quay $R$ tâm $G_0$ góc $120^\\circ$ theo chiều $(A_0 \\to B_0 \\to C_0)$; ta có $R(A_0) = B_0$, $R(B_0) = C_0$, $R(C_0) = A_0$. Vì $R \\in \\mathscr{D}^2 \\subset \\mathscr{A}^2$ bảo toàn tỉ số đơn:</p>' +
        '$$(C_0 A_0 R(A\'_0)) = (B_0 C_0 A\'_0) = \\frac{4}{3} = (C_0 A_0 B\'_0) \\implies R(A\'_0) = B\'_0,$$' +
        '<p>và tương tự $R(B\'_0) = C\'_0$, $R(C\'_0) = A\'_0$. Do $R$ hoán vị vòng quanh $3$ đỉnh của $\\triangle A\'_0B\'_0C\'_0$ nên $R$ giữ bất động trọng tâm của nó: $R(G\'_0) = G\'_0$. Mặt khác, phép quay góc $120^\\circ$ chỉ có duy nhất một điểm kép là tâm $G_0$, suy ra $G\'_0 = G_0$. Áp dụng $f^{-1} \\in \\mathscr{A}^2$ thu được $G\' = f^{-1}(G\'_0) = f^{-1}(G_0) = G$.</p>' +
        '<p><em>(2) Phản ví dụ trực tâm và phân giác:</em> Lấy $\\triangle A_0B_0C_0$ với $A_0(0,0), B_0(1,0), C_0(0,1)$ (vuông cân tại $A_0$, trực tâm $H_0 = A_0(0,0)$, chân phân giác trong góc $A_0$ là $D_0(\\frac{1}{2}, \\frac{1}{2})$) và phép trượt afin $f(x, y) = (x + y, y)$ ($\\det = 1 \\neq 0$). Ảnh là $\\triangle ABC$ với $A(0,0), B(1,0), C(1,1)$ vuông tại $B$ (vì $\\overrightarrow{BA}\\cdot\\overrightarrow{BC} = 0$), nên trực tâm là $H = B(1,0) \\neq f(H_0) = A(0,0)$. Đồng thời $f(D_0) = (1, \\frac{1}{2})$ chia $BC$ theo tỉ số $1$, còn chân phân giác trong $D$ của $\\angle A$ chia $BC$ theo tỉ số $\\frac{DB}{DC} = \\frac{AB}{AC} = \\frac{1}{\\sqrt{2}} \\neq 1$, nên $D \\neq f(D_0)$. Vậy phép tương đương afin không bảo toàn trực tâm và đường phân giác. $\\blacksquare$</p>'
    },

    '2.8-u1': {
      stepDetails: [
        '<p>Cố định điểm $O \\in \\mathbf{E}^n$ tùy ý. Do $k > 0$ nên $\\frac{1}{k} > 0$, ta xét phép vị tự $h_{O, k^{-1}}: \\mathbf{E}^n \\to \\mathbf{E}^n$ xác định bởi $\\overrightarrow{O\\,h_{O, k^{-1}}(P)} = \\frac{1}{k}\\overrightarrow{OP}$ với mọi $P \\in \\mathbf{E}^n$.</p>' +
        '<p>Phép vị tự $h_{O, k^{-1}}$ là phép biến đổi afin song ánh (có ánh xạ tuyến tính liên kết là $\\frac{1}{k}\\mathrm{id}_{\\overline{\\mathbf{E}^n}}$ khả nghịch), với nghịch đảo đúng bằng $h_{O, k}$ vì:</p>' +
        '$$\\overrightarrow{O\\,h_{O, k}\\bigl(h_{O, k^{-1}}(P)\\bigr)} = k\\cdot\\frac{1}{k}\\overrightarrow{OP} = \\overrightarrow{OP} \\qquad (\\forall P \\in \\mathbf{E}^n).$$',

        '<p>Xét ánh xạ hợp thành $g = h_{O, k^{-1}} \\circ f: \\mathbf{E}^n \\to \\mathbf{E}^n$. Với hai điểm $M, N \\in \\mathbf{E}^n$ bất kỳ, sử dụng hệ thức Chasles:</p>' +
        '$$\\begin{aligned}\\overrightarrow{g(M)g(N)} &= \\overrightarrow{O\\,g(N)} - \\overrightarrow{O\\,g(M)} = \\overrightarrow{O\\,h_{O, k^{-1}}(f(N))} - \\overrightarrow{O\\,h_{O, k^{-1}}(f(M))} \\\\ &= \\frac{1}{k}\\overrightarrow{O\\,f(N)} - \\frac{1}{k}\\overrightarrow{O\\,f(M)} = \\frac{1}{k}\\bigl(\\overrightarrow{O\\,f(N)} - \\overrightarrow{O\\,f(M)}\\bigr) = \\frac{1}{k}\\overrightarrow{f(M)f(N)}.\\end{aligned}$$',

        '<p>Lấy độ dài Ơclit hai vế (sử dụng $k > 0$ nên $\\bigl|\\frac{1}{k}\\bigr| = \\frac{1}{k}$) và thay giả thiết $d(f(M), f(N)) = k\\,d(M, N)$:</p>' +
        '$$d(g(M), g(N)) = \\bigl|\\overrightarrow{g(M)g(N)}\\bigr| = \\frac{1}{k}\\bigl|\\overrightarrow{f(M)f(N)}\\bigr| = \\frac{1}{k} d(f(M), f(N)) = \\frac{1}{k}\\bigl(k\\,d(M, N)\\bigr) = d(M, N).$$' +
        '<p>Đẳng thức đúng với mọi $M, N \\in \\mathbf{E}^n$, chứng tỏ $g$ là ánh xạ bảo toàn khoảng cách của $\\mathbf{E}^n$.</p>',

        '<p>Theo định lí ở mục 2.6-u1, $g$ tự động là một <strong>phép dời hình</strong> (song ánh afin có tự đẳng cấu tuyến tính liên kết trực giao $\\varphi_0$). Tác động $h_{O, k}$ vào bên trái đẳng thức $g = h_{O, k^{-1}} \\circ f$:</p>' +
        '$$h_{O, k} \\circ g = h_{O, k} \\circ (h_{O, k^{-1}} \\circ f) = (h_{O, k} \\circ h_{O, k^{-1}}) \\circ f = \\mathrm{id} \\circ f = f.$$' +
        '<p>Vì $h_{O, k}$ và $g$ đều là song ánh afin nên $f = h_{O, k} \\circ g$ là phép biến đổi afin song ánh, với ánh xạ tuyến tính liên kết là $\\varphi = (k\\,\\mathrm{id}) \\circ \\varphi_0 = k\\varphi_0$, thỏa mãn $\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = k^2\\bigl(\\varphi_0(\\vec{x})\\cdot\\varphi_0(\\vec{y})\\bigr) = k^2(\\vec{x}\\cdot\\vec{y})$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Cố định một điểm $O \\in \\mathbf{E}^n$ tùy ý và xét phép vị tự $h_{O, k^{-1}}$ tâm $O$, tỉ số $\\frac{1}{k} > 0$, xác định bởi $\\overrightarrow{O\\,h_{O, k^{-1}}(P)} = \\frac{1}{k}\\overrightarrow{OP}$. Đây là một phép biến đổi afin song ánh có nghịch đảo là $h_{O, k}$. Đặt $g = h_{O, k^{-1}} \\circ f: \\mathbf{E}^n \\to \\mathbf{E}^n$. Với mọi $M, N \\in \\mathbf{E}^n$, ta có:</p>' +
        '$$\\overrightarrow{g(M)g(N)} = \\overrightarrow{O\\,g(N)} - \\overrightarrow{O\\,g(M)} = \\frac{1}{k}\\overrightarrow{O\\,f(N)} - \\frac{1}{k}\\overrightarrow{O\\,f(M)} = \\frac{1}{k}\\overrightarrow{f(M)f(N)}.$$' +
        '<p>Suy ra khoảng cách giữa hai ảnh qua $g$ thỏa mãn:</p>' +
        '$$d(g(M), g(N)) = \\frac{1}{k}\\,d(f(M), f(N)) = \\frac{1}{k}\\bigl(k\\,d(M, N)\\bigr) = d(M, N) \\qquad (\\forall M, N \\in \\mathbf{E}^n).$$' +
        '<p>Như vậy $g$ là ánh xạ bảo toàn khoảng cách của $\\mathbf{E}^n$. Áp dụng kết quả mục 2.6-u1, $g$ tự động là một phép dời hình (song ánh afin có ánh xạ tuyến tính liên kết trực giao $\\varphi_0$). Hợp thành hai vế của $g = h_{O, k^{-1}} \\circ f$ bên trái với $h_{O, k}$, ta được:</p>' +
        '$$f = (h_{O, k} \\circ h_{O, k^{-1}}) \\circ f = h_{O, k} \\circ g.$$' +
        '<p>Vì hợp thành của hai phép biến đổi afin song ánh là một phép biến đổi afin song ánh, nên $f$ tự động là phép biến đổi afin song ánh với ánh xạ tuyến tính liên kết $\\varphi = k\\varphi_0$. $\\blacksquare$</p>'
    },

    '2.8-u2': {
      stepDetails: [
        '<p>Kiểm tra các tiên đề nhóm của $\\mathscr{S}^n$ (phép hợp thành có tính kết hợp tự động):</p>' +
        '<ul><li><strong>Phần tử đơn vị:</strong> $\\mathrm{id}$ thỏa $d(\\mathrm{id}(M), \\mathrm{id}(N)) = 1\\cdot d(M, N)$, nên $\\mathrm{id} \\in \\mathscr{S}^n$ ($k = 1 > 0$).</li><li><strong>Đóng với hợp thành:</strong> Nếu $f, g \\in \\mathscr{S}^n$ có tỉ số $k_1, k_2 > 0$ thì $d((g\\circ f)(M), (g\\circ f)(N)) = k_2 d(f(M), f(N)) = (k_2 k_1) d(M, N)$ với $k_2 k_1 > 0$, nên $g \\circ f \\in \\mathscr{S}^n$.</li><li><strong>Nghịch đảo:</strong> Theo mục 2.8-u1, $f \\in \\mathscr{S}^n$ (tỉ số $k_1 > 0$) song ánh nên tồn tại $f^{-1}$. Với $P, Q \\in \\mathbf{E}^n$, đặt $M = f^{-1}(P), N = f^{-1}(Q)$: $d(P, Q) = d(f(M), f(N)) = k_1 d(M, N) \\implies d(f^{-1}(P), f^{-1}(Q)) = \\frac{1}{k_1} d(P, Q)$ ($\\frac{1}{k_1} > 0$), nên $f^{-1} \\in \\mathscr{S}^n$.</li></ul>',

        '<p><strong>Bao hàm thực sự $\\mathscr{D}^n \\subsetneq \\mathscr{S}^n$:</strong> Mọi $f \\in \\mathscr{D}^n$ thỏa $d(f(M), f(N)) = 1\\cdot d(M, N)$ nên $f \\in \\mathscr{S}^n$ (ứng với $k = 1$), do đó $\\mathscr{D}^n \\subseteq \\mathscr{S}^n$ và $\\mathscr{D}^n \\le \\mathscr{S}^n$.</p>' +
        '<p>Xét phép vị tự $h_{O, 2}$ tâm $O \\in \\mathbf{E}^n$, tỉ số $2$: với mọi $M, N \\in \\mathbf{E}^n$, $d(h_{O,2}(M), h_{O,2}(N)) = 2\\,d(M, N)$, nên $h_{O, 2} \\in \\mathscr{S}^n$. Chọn hai điểm phân biệt $M \\neq N$ ($d(M, N) > 0$), ta có $2\\,d(M, N) \\neq d(M, N) \\implies h_{O, 2} \\notin \\mathscr{D}^n$. Vậy $\\mathscr{D}^n \\subsetneq \\mathscr{S}^n$.</p>',

        '<p><strong>Bao hàm thực sự $\\mathscr{S}^n \\subsetneq \\mathscr{A}^n$ ($n \\ge 2$):</strong> Theo mục 2.8-u1, mọi $f \\in \\mathscr{S}^n$ đều là song ánh afin nên $\\mathscr{S}^n \\subseteq \\mathscr{A}^n$ (tức $\\mathscr{S}^n \\le \\mathscr{A}^n$).</p>' +
        '<p>Với $n \\ge 2$, trong mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$, xét phép trượt $s(x_1, x_2, x_3, \\dots, x_n) = (x_1 + x_2, x_2, x_3, \\dots, x_n)$. Ma trận của $s$ là tam giác trên với đường chéo chính toàn $1$ nên $\\det B = 1 \\neq 0 \\implies s \\in \\mathscr{A}^n$. Tuy nhiên ánh xạ tuyến tính liên kết $\\varphi_s$ thỏa:</p>' +
        '$$\\frac{|\\varphi_s(\\vec{e}_1)|}{|\\vec{e}_1|} = \\frac{|\\vec{e}_1|}{1} = 1, \\qquad \\frac{|\\varphi_s(\\vec{e}_2)|}{|\\vec{e}_2|} = \\frac{|\\vec{e}_1 + \\vec{e}_2|}{1} = \\sqrt{2} \\neq 1.$$' +
        '<p>Vì không tồn tại hằng số $k > 0$ chung cho mọi phương nên $s \\notin \\mathscr{S}^n$, suy ra $\\mathscr{S}^n \\subsetneq \\mathscr{A}^n$.</p>',

        '<p><strong>Bảo toàn tỉ số khoảng cách:</strong> Với $f \\in \\mathscr{S}^n$ tỉ số $k > 0$ và $A, B, C, D \\in \\mathbf{E}^n$ ($C \\neq D$, nên $d(C, D) > 0$):</p>' +
        '$$\\frac{d(f(A), f(B))}{d(f(C), f(D))} = \\frac{k\\,d(A, B)}{k\\,d(C, D)} = \\frac{d(A, B)}{d(C, D)}.$$' +
        '<p><strong>Bảo toàn góc:</strong> Từ mục 2.8-u1, phần tuyến tính là $\\varphi = k\\varphi_0$ ($\\varphi_0$ trực giao), nên với hai vectơ khác không $\\vec{u}, \\vec{v}$ ta có $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2(\\vec{u}\\cdot\\vec{v})$, $|\\varphi(\\vec{u})| = k|\\vec{u}|$, $|\\varphi(\\vec{v})| = k|\\vec{v}|$:</p>' +
        '$$\\cos\\bigl(\\widehat{\\varphi(\\vec{u}), \\varphi(\\vec{v})}\\bigr) = \\frac{k^2(\\vec{u}\\cdot\\vec{v})}{(k|\\vec{u}|)(k|\\vec{v}|)} = \\frac{\\vec{u}\\cdot\\vec{v}}{|\\vec{u}||\\vec{v}|} = \\cos\\bigl(\\widehat{\\vec{u}, \\vec{v}}\\bigr).$$' +
        '<p>Vì hàm $\\cos$ đơn ánh trên $[0, \\pi]$, suy ra $\\widehat{\\varphi(\\vec{u}), \\varphi(\\vec{v})} = \\widehat{\\vec{u}, \\vec{v}}$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trước hết ta chứng minh $\\mathscr{S}^n$ là một nhóm con của $\\mathscr{A}^n$: theo mục 2.8-u1 thì $\\mathscr{S}^n \\subseteq \\mathscr{A}^n$, đồng thời $\\mathrm{id} \\in \\mathscr{S}^n$ (tỉ số $k = 1$). Nếu $f, g \\in \\mathscr{S}^n$ có tỉ số lần lượt $k_1, k_2 > 0$ thì với mọi $M, N \\in \\mathbf{E}^n$ ta có $d(g(f(M)), g(f(N))) = (k_2 k_1) d(M, N)$ nên $g \\circ f \\in \\mathscr{S}^n$; mặt khác $f$ song ánh và đặt $M = f^{-1}(P), N = f^{-1}(Q)$ cho $d(f^{-1}(P), f^{-1}(Q)) = \\frac{1}{k_1} d(P, Q)$ nên $f^{-1} \\in \\mathscr{S}^n$. Vậy $\\mathscr{S}^n \\le \\mathscr{A}^n$.</p>' +
        '<p>Mọi phép dời hình là phép đồng dạng tỉ số $k = 1$ nên $\\mathscr{D}^n \\le \\mathscr{S}^n$. Phép vị tự $h_{O, 2}$ thỏa $d(h_{O,2}(M), h_{O,2}(N)) = 2\\,d(M, N)$ nên $h_{O, 2} \\in \\mathscr{S}^n \\setminus \\mathscr{D}^n$, chứng tỏ $\\mathscr{D}^n \\subsetneq \\mathscr{S}^n$. Khi $n \\ge 2$, trong mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$, phép trượt $s(x_1, x_2, \\dots, x_n) = (x_1 + x_2, x_2, \\dots, x_n)$ có $\\det = 1 \\neq 0$ nên $s \\in \\mathscr{A}^n$, nhưng $|\\varphi_s(\\vec{e}_1)| = 1$ còn $|\\varphi_s(\\vec{e}_2)| = |\\vec{e}_1 + \\vec{e}_2| = \\sqrt{2} \\neq 1$, suy ra $s \\notin \\mathscr{S}^n$. Vậy $\\mathscr{D}^n \\subsetneq \\mathscr{S}^n \\subsetneq \\mathscr{A}^n$.</p>' +
        '<p>Cuối cùng, với $f \\in \\mathscr{S}^n$ tỉ số $k > 0$ và phần tuyến tính $\\varphi = k\\varphi_0$ ($\\varphi_0$ trực giao), ta có ngay tính bất biến của tỉ số khoảng cách ($C \\neq D$) và góc giữa hai vectơ khác không $\\vec{u}, \\vec{v}$:</p>' +
        '$$\\frac{d(f(A), f(B))}{d(f(C), f(D))} = \\frac{k\\,d(A, B)}{k\\,d(C, D)} = \\frac{d(A, B)}{d(C, D)}, \\qquad \\cos\\bigl(\\widehat{\\varphi(\\vec{u}), \\varphi(\\vec{v})}\\bigr) = \\frac{k^2(\\vec{u}\\cdot\\vec{v})}{(k|\\vec{u}|)(k|\\vec{v}|)} = \\cos\\bigl(\\widehat{\\vec{u}, \\vec{v}}\\bigr).$$' +
        '<p>Vì góc giữa hai vectơ thuộc $[0, \\pi]$ nơi hàm $\\cos$ đơn ánh, $f$ bảo toàn góc và tỉ số khoảng cách. $\\blacksquare$</p>'
    },

    '2.8-u3': {
      stepDetails: [
        '<p>Xét hai điểm bất kỳ $M, N \\in \\mathbf{E}^n$ có cột tọa độ $[x], [y]$ và đặt $[u] = [y] - [x]$. Hiệu tọa độ hai ảnh là $[y\'] - [x\'] = (B[y] + [b]) - (B[x] + [b]) = B[u]$. Trong mục tiêu trực chuẩn:</p>' +
        '$$d^2(M\', N\') = (B[u])^T(B[u]) = [u]^T (B^T B)[u], \\qquad k^2 d^2(M, N) = k^2 [u]^T[u] = [u]^T (k^2 I_n)[u].$$' +
        '<p>Do $k > 0$ và khoảng cách không âm, $d(M\', N\') = k\\,d(M, N) \\iff d^2(M\', N\') = k^2 d^2(M, N) \\iff [u]^T(B^T B - k^2 I_n)[u] = 0$ với mọi $[u] \\in \\mathbf{R}^n$.</p>',

        '<p>Đặt $S = B^T B - k^2 I_n$, hiển nhiên $S^T = (B^T B)^T - k^2 I_n^T = B^T B - k^2 I_n = S$ (ma trận đối xứng).</p>' +
        '<ul><li><strong>Chiều đảo ($\\Leftarrow$):</strong> Nếu $B^T B = k^2 I_n$ thì $S = 0$ nên $[u]^T S [u] = 0$ đồng nhất (đồng thời $(\\det B)^2 = k^{2n} > 0 \\implies f$ song ánh), vậy $f$ là phép đồng dạng tỉ số $k$.</li><li><strong>Chiều thuận ($\\Rightarrow$):</strong> Áp dụng phân cực cho ma trận đối xứng $S$ (mục 2.6-u2), với mọi $[u], [v] \\in \\mathbf{R}^n$ ta có $[u]^T S [v] = \\frac{1}{2}\\bigl(([u]+[v])^T S([u]+[v]) - [u]^T S[u] - [v]^T S[v]\\bigr) = 0$. Cho $[u] = [e_i], [v] = [e_j]$ được $S_{ij} = 0$ ($\\forall i, j$), tức $B^T B = k^2 I_n$.</li></ul>',

        '<p>Lấy định thức hai vế của phương trình ma trận $B^T B = k^2 I_n$. Sử dụng $\\det(B^T B) = \\det(B^T)\\det(B) = (\\det B)^2$ và tính đa tuyến tính theo $n$ cột $\\det(c I_n) = c^n$:</p>' +
        '$$(\\det B)^2 = \\det(B^T B) = \\det(k^2 I_n) = (k^2)^n = k^{2n}.$$' +
        '<p>Vì $k > 0$, khai căn bậc hai không âm hai vế ta thu được $|\\det B| = k^n$.</p>',

        '<p><strong>Tỉ lệ diện tích ($2$-chiều):</strong> Với hình bình hành dựng trên $\\vec{u}, \\vec{v}$ trong $\\mathbf{E}^2$, vì $[B\\vec{u}, B\\vec{v}] = B[\\vec{u}, \\vec{v}]$ và $|\\det B| = k^2$:</p>' +
        '$$S\' = \\bigl|\\det[B\\vec{u}, B\\vec{v}]\\bigr| = |\\det B|\\,\\bigl|\\det[\\vec{u}, \\vec{v}]\\bigr| = k^2 S.$$' +
        '<p>(Tổng quát trong $\\mathbf{E}^n$, theo mục 2.8-u2 góc $\\theta = \\widehat{\\vec{u}, \\vec{v}}$ được bảo toàn nên $S\' = |\\varphi(\\vec{u})||\\varphi(\\vec{v})|\\sin\\theta\' = (k|\\vec{u}|)(k|\\vec{v}|)\\sin\\theta = k^2 S$.)</p>' +
        '<p><strong>Tỉ lệ thể tích ($3$-chiều):</strong> Với hình hộp dựng trên $\\vec{u}, \\vec{v}, \\vec{w}$ trong $\\mathbf{E}^3$, ta có $[B\\vec{u}, B\\vec{v}, B\\vec{w}] = B[\\vec{u}, \\vec{v}, \\vec{w}]$ và $|\\det B| = k^3$, suy ra:</p>' +
        '$$V\' = \\bigl|\\det[B\\vec{u}, B\\vec{v}, B\\vec{w}]\\bigr| = |\\det B|\\,\\bigl|\\det[\\vec{u}, \\vec{v}, \\vec{w}]\\bigr| = k^3 V.$$'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trong mục tiêu trực chuẩn của $\\mathbf{E}^n$, lấy hai điểm bất kỳ $M, N$ có cột tọa độ $[x], [y]$ và đặt $[u] = [y] - [x]$. Cột tọa độ ảnh thỏa $[y\'] - [x\'] = B[u]$, nên $d^2(M\', N\') = [u]^T(B^T B)[u]$ và $k^2 d^2(M, N) = [u]^T(k^2 I_n)[u]$. Do $k > 0$, $f$ là phép đồng dạng tỉ số $k$ khi và chỉ khi $[u]^T(B^T B - k^2 I_n)[u] = 0$ với mọi $[u] \\in \\mathbf{R}^n$.</p>' +
        '<p>Đặt $S = B^T B - k^2 I_n$; dễ thấy $S^T = S$. Nếu $B^T B = k^2 I_n$ thì hiển nhiên $[u]^T S [u] = 0$ với mọi $[u]$ và $(\\det B)^2 = k^{2n} > 0$, nên $f$ là phép đồng dạng tỉ số $k$. Ngược lại, nếu $[u]^T S [u] = 0$ với mọi $[u] \\in \\mathbf{R}^n$, bằng đồng nhất thức phân cực ta có $[u]^T S [v] = \\frac{1}{2}\\bigl(([u]+[v])^T S([u]+[v]) - [u]^T S[u] - [v]^T S[v]\\bigr) = 0$ với mọi $[u], [v] \\in \\mathbf{R}^n$; chọn $[u] = [e_i], [v] = [e_j]$ suy ra $S_{ij} = 0$ ($\\forall i, j$), tức $B^T B = k^2 I_n$.</p>' +
        '<p>Lấy định thức hai vế đẳng thức $B^T B = k^2 I_n$:</p>' +
        '$$(\\det B)^2 = \\det(B^T)\\det(B) = \\det(k^2 I_n) = (k^2)^n = k^{2n} \\implies |\\det B| = k^n \\quad (k > 0).$$' +
        '<p>Từ đó, với hình bình hành dựng trên $\\vec{u}, \\vec{v}$ trong $\\mathbf{E}^2$ ta có $S\' = |\\det(B[\\vec{u}, \\vec{v}])| = |\\det B|\\,S = k^2 S$ (và trong $\\mathbf{E}^n$ bất kỳ, nhờ bảo toàn góc: $S\' = |\\varphi(\\vec{u})||\\varphi(\\vec{v})|\\sin\\theta = k^2 S$). Tương tự, với hình hộp dựng trên $\\vec{u}, \\vec{v}, \\vec{w}$ trong $\\mathbf{E}^3$, ta được $V\' = |\\det(B[\\vec{u}, \\vec{v}, \\vec{w}])| = |\\det B|\\,V = k^3 V$. $\\blacksquare$</p>'
    },

    '2.9-u1': {
      stepDetails: [
        '<p>Vì $A \\in M_n(\\mathbf{R})$ là ma trận đối xứng thực ($A^T = A$) và $A \\neq 0$, hạng $r = \\operatorname{rank} A$ thỏa $1 \\le r \\le n$. Theo <strong>Định lí phổ</strong> cho ma trận đối xứng thực, tồn tại cơ sở trực chuẩn $\\{\\vec{u}_1, \\dots, \\vec{u}_n\\}$ của $\\mathbf{R}^n$ gồm các vectơ riêng của $A$.</p>' +
        '<p>Sắp xếp các trị riêng khác $0$ lên đầu ($\\lambda_1, \\dots, \\lambda_r \\in \\mathbf{R} \\setminus \\{0\\}$, còn $\\lambda_{r+1} = \\dots = \\lambda_n = 0$), ma trận $P = [\\vec{u}_1 \\; \\cdots \\; \\vec{u}_n]$ thỏa $P^T P = I_n$ (trực giao) và chéo hóa trực giao $A$:</p>' +
        '$$P^T A P = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_r, 0, \\dots, 0).$$',

        '<p>Thực hiện phép đổi mục tiêu trực chuẩn $[x] = P[y]$ (xoay/đối xứng sang cơ sở trực chuẩn $\\{\\vec{u}_1, \\dots, \\vec{u}_n\\}$, giữ nguyên gốc $O$). Thay vào phương trình $[x]^T A [x] + 2[a]^T[x] + a_0 = 0$:</p>' +
        '$$[y]^T (P^T A P)[y] + 2(P^T[a])^T [y] + a_0 = 0.$$' +
        '<p>Đặt $[b] = P^T[a] = (b_1, \\dots, b_n)^T$. Toàn bộ các số hạng chéo $y_i y_j$ ($i \\neq j$) bị triệt tiêu, còn lại:</p>' +
        '$$\\sum_{i=1}^r \\lambda_i y_i^2 + 2\\sum_{i=1}^r b_i y_i + 2\\sum_{j=r+1}^n b_j y_j + a_0 = 0.$$',

        '<p>Với mỗi chỉ số $i \\in \\{1, \\dots, r\\}$, vì $\\lambda_i \\neq 0$, ta hoàn thành bình phương:</p>' +
        '$$\\lambda_i y_i^2 + 2b_i y_i = \\lambda_i\\left(y_i + \\frac{b_i}{\\lambda_i}\\right)^2 - \\frac{b_i^2}{\\lambda_i}.$$' +
        '<p>Đổi gốc bằng phép tịnh tiến (phép đổi mục tiêu trực chuẩn ma trận $I_n$): đặt $z_i = y_i + \\frac{b_i}{\\lambda_i}$ ($1 \\le i \\le r$) và $z_j = y_j$ ($r + 1 \\le j \\le n$). Đặt hằng số $c = a_0 - \\sum_{i=1}^r \\frac{b_i^2}{\\lambda_i}$, phương trình rút gọn thành:</p>' +
        '$$\\sum_{i=1}^r \\lambda_i z_i^2 + 2\\sum_{j=r+1}^n b_j z_j + c = 0.$$',

        '<p><strong>Trường hợp 1 ($b_{r+1} = \\dots = b_n = 0$, kể cả khi $r = n$):</strong> Phương trình còn lại $\\sum_{i=1}^r \\lambda_i z_i^2 + c = 0$. Giữ nguyên tọa độ $X_i = z_i$ ($i = 1, \\dots, n$):</p>' +
        '<ul><li>Nếu $c \\neq 0$: chuyển $c$ sang vế phải rồi chia hai vế cho $-c \\neq 0$, đặt $\\mu_i = -\\frac{\\lambda_i}{c} \\neq 0$, thu được <strong>Dạng (I)</strong>: $\\sum_{i=1}^r \\mu_i X_i^2 = 1$.</li><li>Nếu $c = 0$: thu ngay <strong>Dạng (II)</strong>: $\\sum_{i=1}^r \\lambda_i X_i^2 = 0$.</li></ul>',

        '<p><strong>Trường hợp 2 ($\\vec{b}\' = (b_{r+1}, \\dots, b_n) \\neq \\vec{0}$, nên $r < n$):</strong> Đặt $p = |\\vec{b}\'| = \\sqrt{\\sum_{j=r+1}^n b_j^2} > 0$ và vectơ đơn vị $\\vec{w}_{r+1} = \\frac{1}{p}\\vec{b}\' \\in \\mathbf{R}^{n-r}$. Bổ sung $\\vec{w}_{r+1}$ thành cơ sở trực chuẩn $\\{\\vec{w}_{r+1}, \\dots, \\vec{w}_n\\}$ của $\\mathbf{R}^{n-r}$ để lập ma trận trực giao $Q \\in \\mathrm{O}(n - r)$ có cột đầu là $\\vec{w}_{r+1}$.</p>' +
        '<p>Đổi tọa độ trực giao theo khối $\\operatorname{diag}(I_r, Q)$ (giữ nguyên $z\'_i = z_i$ với $i \\le r$, còn $z_{(r+1..n)} = Q z\'_{(r+1..n)}$): vì $Q^T \\vec{b}\' = (p, 0, \\dots, 0)^T$, phần bậc nhất gom gọn thành $2(\\vec{b}\')^T Q z\'_{(r+1..n)} = 2p z\'_{r+1}$, nên:</p>' +
        '$$\\sum_{i=1}^r \\lambda_i (z\'_i)^2 + 2p z\'_{r+1} + c = 0.$$' +
        '<p>Cuối cùng, tịnh tiến theo trục thứ $(r + 1)$ bằng $X_{r+1} = z\'_{r+1} + \\frac{c}{2p}$ và $X_k = z\'_k$ ($k \\neq r + 1$), ta có $2p z\'_{r+1} + c = 2p X_{r+1}$, thu được <strong>Dạng (III)</strong>: $\\sum_{i=1}^r \\lambda_i X_i^2 + 2p X_{r+1} = 0$ ($p > 0$). Hợp thành tất cả các phép xoay và tịnh tiến ở trên là một phép đổi mục tiêu trực chuẩn.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Vì ma trận $A \\in M_n(\\mathbf{R})$ đối xứng thực và khác $0$, gọi $r = \\operatorname{rank} A$ ($1 \\le r \\le n$). Theo Định lí phổ, tồn tại ma trận trực giao $P$ ($P^T P = I_n$) sao cho $P^T A P = \\operatorname{diag}(\\lambda_1, \\dots, \\lambda_r, 0, \\dots, 0)$ với $\\lambda_1, \\dots, \\lambda_r \\in \\mathbf{R} \\setminus \\{0\\}$. Thực hiện phép đổi mục tiêu trực chuẩn $[x] = P[y]$ và đặt $[b] = P^T[a] = (b_1, \\dots, b_n)^T$, phương trình siêu mặt $(S)$ trở thành:</p>' +
        '$$\\sum_{i=1}^r \\lambda_i y_i^2 + 2\\sum_{i=1}^r b_i y_i + 2\\sum_{j=r+1}^n b_j y_j + a_0 = 0.$$' +
        '<p>Hoàn thành bình phương từng số hạng bậc hai bằng phép tịnh tiến $z_i = y_i + \\frac{b_i}{\\lambda_i}$ ($1 \\le i \\le r$) và $z_j = y_j$ ($j > r$), đồng thời đặt $c = a_0 - \\sum_{i=1}^r \\frac{b_i^2}{\\lambda_i}$, ta thu được:</p>' +
        '$$\\sum_{i=1}^r \\lambda_i z_i^2 + 2\\sum_{j=r+1}^n b_j z_j + c = 0.$$' +
        '<p><strong>Trường hợp 1 ($b_{r+1} = \\dots = b_n = 0$):</strong> Đặt $X_i = z_i$ ($i = 1, \\dots, n$). Nếu $c \\neq 0$, chia hai vế cho $-c$ và đặt $\\mu_i = -\\frac{\\lambda_i}{c} \\neq 0$ ta được <em>Dạng (I)</em>: $\\sum_{i=1}^r \\mu_i X_i^2 = 1$. Nếu $c = 0$ ta có ngay <em>Dạng (II)</em>: $\\sum_{i=1}^r \\lambda_i X_i^2 = 0$.</p>' +
        '<p><strong>Trường hợp 2 ($\\vec{b}\' = (b_{r+1}, \\dots, b_n) \\neq \\vec{0}$, nên $r < n$):</strong> Đặt $p = |\\vec{b}\'| > 0$, mở rộng vectơ đơn vị $\\vec{w}_{r+1} = \\frac{1}{p}\\vec{b}\'$ thành cơ sở trực chuẩn $\\{\\vec{w}_{r+1}, \\dots, \\vec{w}_n\\}$ của $\\mathbf{R}^{n-r}$ để tạo ma trận trực giao $Q = [\\vec{w}_{r+1} \\; \\cdots \\; \\vec{w}_n]$. Thực hiện phép biến đổi trực giao khối $\\operatorname{diag}(I_r, Q)$ giữ nguyên $r$ tọa độ đầu, khi đó $2\\sum_{j=r+1}^n b_j z_j = 2(\\vec{b}\')^T Q z\'_{(r+1..n)} = 2p z\'_{r+1}$, nên phương trình thành $\\sum_{i=1}^r \\lambda_i (z\'_i)^2 + 2p z\'_{r+1} + c = 0$. Cuối cùng, tịnh tiến $X_{r+1} = z\'_{r+1} + \\frac{c}{2p}$ và giữ nguyên $X_k = z\'_k$ ($k \\neq r + 1$) sẽ khử hẳn $c$, thu được <em>Dạng (III)</em>: $\\sum_{i=1}^r \\lambda_i X_i^2 + 2p X_{r+1} = 0$ ($p > 0$). Do mọi bước đều là phép xoay trực giao hoặc tịnh tiến, hợp thành của chúng là một phép đổi mục tiêu trực chuẩn. $\\blacksquare$</p>'
    },

    '2.9-u2': {
      stepDetails: [
        '<p>Theo định nghĩa siêu phẳng kính liên hợp với phương không tiệm cận $\\vec{u}$ ($\\vec{u}^T A \\vec{u} \\neq 0$), điểm $M_0([x_0])$ là trung điểm của dây cung đi qua $M_0$ song song $\\vec{u}$ khi tổng hai nghiệm $t_1 + t_2$ của phương trình giao tuyến $(\\vec{u}^T A \\vec{u})t^2 + 2\\vec{u}^T(A[x_0] + [a])t + f(M_0) = 0$ bằng $0$, tức:</p>' +
        '$$\\Pi_{\\vec{u}}: \\; \\vec{u}^T(A[x] + [a]) = 0 \\iff \\vec{u}^T A [x] + \\vec{u}^T [a] = 0.$$' +
        '<p>Chú ý $\\vec{u}^T A \\vec{u} \\neq 0$ bắt buộc $A\\vec{u} \\neq \\vec{0}$ (nếu $A\\vec{u} = \\vec{0}$ thì $\\vec{u}^T A \\vec{u} = 0$), nên phương trình trên không suy biến và thực sự xác định một siêu phẳng.</p>',

        '<p>Áp dụng tính chất chuyển vị của tích ma trận $(PQ)^T = Q^T P^T$ kết hợp giả thiết $A$ đối xứng ($A^T = A$):</p>' +
        '$$(A\\vec{u})^T = \\vec{u}^T A^T = \\vec{u}^T A \\implies \\vec{u}^T A [x] = (A\\vec{u})^T [x].$$' +
        '<p>Phép chuyển vế chuyển vị này đưa ma trận $A$ từ chỗ nhân vào ẩn $[x]$ sang nhân thẳng vào vectơ đã cho $\\vec{u}$.</p>',

        '<p>Thay đẳng thức ở Bước 2 vào phương trình của $\\Pi_{\\vec{u}}$, ta viết lại dưới dạng tọa độ tường minh:</p>' +
        '$$\\Pi_{\\vec{u}}: \\; (A\\vec{u})^T [x] + \\vec{u}^T [a] = 0 \\iff \\sum_{i=1}^n (A\\vec{u})_i x_i + \\vec{u}^T [a] = 0.$$' +
        '<p>Vì mục tiêu đang xét là mục tiêu trực chuẩn của $\\mathbf{E}^n$, bộ hệ số đứng trước $x_1, \\dots, x_n$ chính là tọa độ của một vectơ pháp tuyến của siêu phẳng $\\Pi_{\\vec{u}}$, tức $\\vec{n} = A\\vec{u} \\neq \\vec{0}$.</p>',

        '<p>Trong $\\mathbf{E}^n$, siêu phẳng $\\Pi_{\\vec{u}}$ vuông góc với phương $\\vec{u} \\neq \\vec{0}$ khi và chỉ khi vectơ pháp tuyến $\\vec{n} = A\\vec{u}$ cùng phương với $\\vec{u}$:</p>' +
        '$$\\Pi_{\\vec{u}} \\perp \\vec{u} \\iff \\exists \\lambda \\in \\mathbf{R}: \\; A\\vec{u} = \\lambda\\vec{u}.$$' +
        '<p>Mặt khác, khi $A\\vec{u} = \\lambda\\vec{u}$, ta tính được $\\vec{u}^T A \\vec{u} = \\vec{u}^T(\\lambda\\vec{u}) = \\lambda|\\vec{u}|^2$. Vì $|\\vec{u}|^2 > 0$, điều kiện phương không tiệm cận $\\vec{u}^T A \\vec{u} \\neq 0$ tương đương đúng với $\\lambda \\neq 0$ (và ngược lại, mọi vectơ riêng $\\vec{u} \\neq \\vec{0}$ ứng với $\\lambda \\neq 0$ tự động là phương không tiệm cận có $\\vec{n} = \\lambda\\vec{u} \\parallel \\vec{u}$).</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trong mục tiêu trực chuẩn của $\\mathbf{E}^n$, siêu phẳng kính $\\Pi_{\\vec{u}}$ liên hợp với phương không tiệm cận $\\vec{u}$ ($\\vec{u}^T A \\vec{u} \\neq 0$) có phương trình $\\vec{u}^T(A[x] + [a]) = 0$, hay:</p>' +
        '$$\\vec{u}^T A [x] + \\vec{u}^T [a] = 0.$$' +
        '<p>Vì $\\vec{u}^T A \\vec{u} \\neq 0$ nên $A\\vec{u} \\neq \\vec{0}$. Hơn nữa do $A$ là ma trận đối xứng ($A^T = A$), ta có $(A\\vec{u})^T = \\vec{u}^T A^T = \\vec{u}^T A$, nên phương trình của $\\Pi_{\\vec{u}}$ viết lại được thành:</p>' +
        '$$(A\\vec{u})^T [x] + \\vec{u}^T [a] = 0.$$' +
        '<p>Trong mục tiêu trực chuẩn, siêu phẳng có phương trình $\\vec{n}^T[x] + d = 0$ nhận $\\vec{n}$ làm vectơ pháp tuyến; do đó $\\Pi_{\\vec{u}}$ có vectơ pháp tuyến là $\\vec{n} = A\\vec{u} \\neq \\vec{0}$. Khi đó:</p>' +
        '$$\\Pi_{\\vec{u}} \\perp \\vec{u} \\iff \\vec{n} \\parallel \\vec{u} \\iff \\exists \\lambda \\in \\mathbf{R}: \\; A\\vec{u} = \\lambda\\vec{u}.$$' +
        '<p>Nhân trái hai vế đẳng thức $A\\vec{u} = \\lambda\\vec{u}$ với $\\vec{u}^T$ ta được $\\vec{u}^T A \\vec{u} = \\lambda|\\vec{u}|^2$. Do $|\\vec{u}|^2 > 0$, điều kiện $\\vec{u}^T A \\vec{u} \\neq 0$ tương đương với $\\lambda \\neq 0$. Ngược lại, nếu $A\\vec{u} = \\lambda\\vec{u}$ với $\\vec{u} \\neq \\vec{0}$ và $\\lambda \\neq 0$ thì $\\vec{u}^T A \\vec{u} = \\lambda|\\vec{u}|^2 \\neq 0$ nên $\\vec{u}$ là phương không tiệm cận và $\\Pi_{\\vec{u}}$ có pháp tuyến $\\lambda\\vec{u} \\parallel \\vec{u}$, tức $\\Pi_{\\vec{u}} \\perp \\vec{u}$. $\\blacksquare$</p>'
    },

    '2.9-u3': {
      stepDetails: [
        '<p>Trong cơ sở trực chuẩn, tích vô hướng của hai vectơ cột thực $\\vec{u}, \\vec{v} \\in \\mathbf{R}^n$ là $\\vec{u}\\cdot\\vec{v} = \\vec{u}^T\\vec{v}$. Xét số thực $\\vec{u}^T A \\vec{v}$ và tính bằng cách kết hợp hai thừa số bên phải, rồi thay giả thiết $A\\vec{v} = \\lambda_2\\vec{v}$:</p>' +
        '$$\\vec{u}^T A \\vec{v} = \\vec{u}^T (A\\vec{v}) = \\vec{u}^T(\\lambda_2\\vec{v}) = \\lambda_2(\\vec{u}^T\\vec{v}) = \\lambda_2(\\vec{u}\\cdot\\vec{v}).$$',

        '<p>Tính lại chính số thực $\\vec{u}^T A \\vec{v}$ bằng cách dùng tính đối xứng $A = A^T$, đồng nhất thức $(A\\vec{u})^T = \\vec{u}^T A^T$ và giả thiết $A\\vec{u} = \\lambda_1\\vec{u}$:</p>' +
        '$$\\vec{u}^T A \\vec{v} = \\vec{u}^T A^T \\vec{v} = (A\\vec{u})^T \\vec{v} = (\\lambda_1\\vec{u})^T \\vec{v} = \\lambda_1(\\vec{u}^T\\vec{v}) = \\lambda_1(\\vec{u}\\cdot\\vec{v}).$$',

        '<p>So sánh hai biểu thức cùng bằng $\\vec{u}^T A \\vec{v}$ vừa nhận được ở Bước 1 và Bước 2, sau đó chuyển vế và đặt nhân tử chung:</p>' +
        '$$\\lambda_1(\\vec{u}\\cdot\\vec{v}) = \\lambda_2(\\vec{u}\\cdot\\vec{v}) \\iff (\\lambda_1 - \\lambda_2)(\\vec{u}\\cdot\\vec{v}) = 0.$$',

        '<p>Vì giả thiết hai trị riêng phân biệt ($\\lambda_1 \\neq \\lambda_2$), ta có $\\lambda_1 - \\lambda_2 \\neq 0$. Chia hai vế của đẳng thức thực ở Bước 3 cho số khác $0$ là $(\\lambda_1 - \\lambda_2)$:</p>' +
        '$$\\vec{u}\\cdot\\vec{v} = 0 \\iff \\vec{u} \\perp \\vec{v}.$$'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Xét đại lượng vô hướng $\\vec{u}^T A \\vec{v} \\in \\mathbf{R}$ và tính nó theo hai cách kết hợp khác nhau. Trước hết, nhóm bên phải và thay $A\\vec{v} = \\lambda_2\\vec{v}$:</p>' +
        '$$\\vec{u}^T A \\vec{v} = \\vec{u}^T (A\\vec{v}) = \\vec{u}^T(\\lambda_2\\vec{v}) = \\lambda_2(\\vec{u}^T\\vec{v}) = \\lambda_2(\\vec{u}\\cdot\\vec{v}).$$' +
        '<p>Mặt khác, sử dụng giả thiết $A$ đối xứng ($A = A^T$) để chuyển $A$ sang bên trái và thay $A\\vec{u} = \\lambda_1\\vec{u}$:</p>' +
        '$$\\vec{u}^T A \\vec{v} = \\vec{u}^T A^T \\vec{v} = (A\\vec{u})^T\\vec{v} = (\\lambda_1\\vec{u})^T\\vec{v} = \\lambda_1(\\vec{u}^T\\vec{v}) = \\lambda_1(\\vec{u}\\cdot\\vec{v}).$$' +
        '<p>Cân bằng hai kết quả và chuyển vế ta thu được $(\\lambda_1 - \\lambda_2)(\\vec{u}\\cdot\\vec{v}) = 0$. Vì $\\lambda_1 \\neq \\lambda_2$ nên $\\lambda_1 - \\lambda_2 \\neq 0$; chia hai vế cho $(\\lambda_1 - \\lambda_2)$ suy ra $\\vec{u}\\cdot\\vec{v} = 0$, tức $\\vec{u} \\perp \\vec{v}$. $\\blacksquare$</p>'
    },

    '2.10-u1': {
      stepDetails: [
        '<p>Do $M_0 \\in (S)$ và siêu cầu thực có $R > 0$, ta có $|\\overrightarrow{IM_0}|^2 = R^2 > 0$, đặc biệt $\\overrightarrow{IM_0} \\neq \\vec{0}$.</p>' +
        '<p>Xét một đường thẳng bất kỳ $\\Delta$ đi qua $M_0$ với VTCP $\\vec{u} \\neq \\vec{0}$. Mọi điểm trên $\\Delta$ viết dưới dạng tham số $M(t) = M_0 + t\\vec{u}$ ($t \\in \\mathbf{R}$), tức $\\overrightarrow{M_0 M(t)} = t\\vec{u}$, trong đó điểm $M_0$ ứng với tham số $t = 0$.</p>',

        '<p>Áp dụng hệ thức Chasles $\\overrightarrow{IM(t)} = \\overrightarrow{IM_0} + \\overrightarrow{M_0 M(t)} = \\overrightarrow{IM_0} + t\\vec{u}$. Thay vào phương trình $(S): |\\overrightarrow{IM}|^2 = R^2$ và khai triển bình phương vô hướng:</p>' +
        '$$M(t) \\in \\Delta \\cap (S) \\iff |\\overrightarrow{IM_0} + t\\vec{u}|^2 = R^2 \\iff |\\overrightarrow{IM_0}|^2 + 2t(\\overrightarrow{IM_0}\\cdot\\vec{u}) + t^2|\\vec{u}|^2 = R^2.$$',

        '<p>Thay $|\\overrightarrow{IM_0}|^2 = R^2$ (vì $M_0 \\in (S)$), triệt tiêu $R^2$ ở hai vế rồi đặt nhân tử chung $t$:</p>' +
        '$$|\\vec{u}|^2 t^2 + 2(\\overrightarrow{IM_0}\\cdot\\vec{u})t = 0 \\iff t\\bigl(|\\vec{u}|^2 t + 2\\overrightarrow{IM_0}\\cdot\\vec{u}\\bigr) = 0.$$' +
        '<p>Vì $\\vec{u} \\neq \\vec{0}$ nên $|\\vec{u}|^2 > 0$, phương trình bậc hai này có đúng hai nghiệm là $t_1 = 0$ (tại $M_0$) và $t_2 = -\\frac{2\\overrightarrow{IM_0}\\cdot\\vec{u}}{|\\vec{u}|^2}$.</p>',

        '<p>Theo định nghĩa, $\\Delta$ là tiếp tuyến của $(S)$ tại $M_0$ khi và chỉ khi $t = 0$ là nghiệm bội hai của phương trình giao điểm, tức:</p>' +
        '$$t_2 = 0 \\iff -\\frac{2\\overrightarrow{IM_0}\\cdot\\vec{u}}{|\\vec{u}|^2} = 0 \\iff \\overrightarrow{IM_0}\\cdot\\vec{u} = 0.$$' +
        '<p>Với mọi điểm $M \\in \\mathbf{E}^n$: nếu $M = M_0$ thì $\\overrightarrow{IM_0}\\cdot\\overrightarrow{M_0M} = 0$ hiển nhiên; nếu $M \\neq M_0$ thì $M$ thuộc một tiếp tuyến qua $M_0$ khi và chỉ khi $\\vec{u} = \\overrightarrow{M_0M}$ thỏa $\\overrightarrow{IM_0}\\cdot\\overrightarrow{M_0M} = 0$. Do $\\overrightarrow{IM_0} \\neq \\vec{0}$, tập hợp mọi tiếp tuyến tại $M_0$ lập thành siêu phẳng duy nhất $\\overrightarrow{IM_0}\\cdot\\overrightarrow{M_0M} = 0$ (vuông góc bán kính $IM_0$).</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Vì $M_0 \\in (S)$ và $R > 0$, ta có $|\\overrightarrow{IM_0}|^2 = R^2 > 0$, suy ra $\\overrightarrow{IM_0} \\neq \\vec{0}$. Xét đường thẳng bất kỳ $\\Delta$ qua $M_0$ có VTCP $\\vec{u} \\neq \\vec{0}$, tham số hóa bởi $M(t) = M_0 + t\\vec{u}$ ($t \\in \\mathbf{R}$). Khi đó $\\overrightarrow{IM(t)} = \\overrightarrow{IM_0} + t\\vec{u}$, nên điều kiện $M(t) \\in \\Delta \\cap (S)$ là:</p>' +
        '$$|\\overrightarrow{IM_0} + t\\vec{u}|^2 = R^2 \\iff |\\overrightarrow{IM_0}|^2 + 2t(\\overrightarrow{IM_0}\\cdot\\vec{u}) + t^2|\\vec{u}|^2 = R^2.$$' +
        '<p>Khử $|\\overrightarrow{IM_0}|^2 = R^2$ ở hai vế và đặt $t$ làm nhân tử chung ta được:</p>' +
        '$$t\\bigl(|\\vec{u}|^2 t + 2\\overrightarrow{IM_0}\\cdot\\vec{u}\\bigr) = 0.$$' +
        '<p>Do $|\\vec{u}|^2 > 0$, phương trình có hai nghiệm $t_1 = 0$ và $t_2 = -\\frac{2\\overrightarrow{IM_0}\\cdot\\vec{u}}{|\\vec{u}|^2}$. Đường thẳng $\\Delta$ tiếp xúc với $(S)$ tại $M_0$ khi và chỉ khi $t = 0$ là nghiệm kép, tức $t_2 = 0 \\iff \\overrightarrow{IM_0}\\cdot\\vec{u} = 0$. Do đó một điểm $M \\in \\mathbf{E}^n$ nằm trên một tiếp tuyến của $(S)$ tại $M_0$ (bao gồm chính $M_0$) khi và chỉ khi $\\overrightarrow{IM_0}\\cdot\\overrightarrow{M_0M} = 0$. Vì $\\overrightarrow{IM_0} \\neq \\vec{0}$, đây là phương trình của siêu tiếp diện duy nhất tại $M_0$, vuông góc với bán kính $IM_0$. $\\blacksquare$</p>'
    },

    '2.10-u2': {
      stepDetails: [
        '<p>Cho đường thẳng $\\Delta$ qua $M_0$ cắt siêu cầu $(S)$. Từ một VTCP bất kỳ $\\vec{v} \\neq \\vec{0}$ của $\\Delta$, chuẩn hóa thành VTCP <strong>đơn vị</strong> $\\vec{u} = \\frac{\\vec{v}}{|\\vec{v}|}$ ($|\\vec{u}| = 1$). Mọi điểm trên $\\Delta$ viết duy nhất dưới dạng $M(t) = M_0 + t\\vec{u}$ ($t \\in \\mathbf{R}$), tức $\\overrightarrow{M_0 M(t)} = t\\vec{u}$.</p>',

        '<p>Sử dụng $\\overrightarrow{IM(t)} = \\overrightarrow{IM_0} + t\\vec{u}$, thay vào phương trình $(S): |\\overrightarrow{IM}|^2 = R^2$ và khai triển:</p>' +
        '$$|\\overrightarrow{IM_0} + t\\vec{u}|^2 = R^2 \\iff |\\vec{u}|^2 t^2 + 2(\\overrightarrow{IM_0}\\cdot\\vec{u})t + \\bigl(|\\overrightarrow{IM_0}|^2 - R^2\\bigr) = 0.$$' +
        '<p>Vì $|\\vec{u}|^2 = 1$ và $|\\overrightarrow{IM_0}|^2 = d^2(M_0, I)$, ta thu được phương trình bậc hai chuẩn tắc (hệ số cao nhất bằng $1$):</p>' +
        '$$t^2 + 2(\\overrightarrow{IM_0}\\cdot\\vec{u})t + \\bigl(d^2(M_0, I) - R^2\\bigr) = 0.$$',

        '<p>Do $\\Delta$ cắt $(S)$ tại hai điểm $M_1 = M_0 + t_1\\vec{u}$ và $M_2 = M_0 + t_2\\vec{u}$, biệt thức thu gọn thỏa $\\Delta\' = (\\overrightarrow{IM_0}\\cdot\\vec{u})^2 - \\bigl(d^2(M_0, I) - R^2\\bigr) \\ge 0$.</p>' +
        '<p>Khi đó $t_1, t_2 \\in \\mathbf{R}$ chính là hai nghiệm thực của phương trình bậc hai ở Bước 2 (kể cả bội hai $t_1 = t_2$ khi $\\Delta\' = 0$, tức trường hợp tiếp xúc $M_1 \\equiv M_2$).</p>',

        '<p>Áp dụng định lí Viète về tích hai nghiệm của tam thức $t^2 + 2(\\overrightarrow{IM_0}\\cdot\\vec{u})t + \\bigl(d^2(M_0, I) - R^2\\bigr) = 0$, ta có $t_1 t_2 = d^2(M_0, I) - R^2$. Tính tích vô hướng $\\overrightarrow{M_0M_1}\\cdot\\overrightarrow{M_0M_2}$:</p>' +
        '$$\\overrightarrow{M_0M_1}\\cdot\\overrightarrow{M_0M_2} = (t_1\\vec{u})\\cdot(t_2\\vec{u}) = t_1 t_2 |\\vec{u}|^2 = t_1 t_2 \\cdot 1 = d^2(M_0, I) - R^2.$$' +
        '<p>Vế phải hoàn toàn không chứa $\\vec{u}$, chứng tỏ tích $\\overrightarrow{M_0M_1}\\cdot\\overrightarrow{M_0M_2}$ không phụ thuộc vào phương của cát tuyến $\\Delta$ và bằng đúng phương tích $\\mathscr{P}(M_0/(S)) = d^2(M_0, I) - R^2$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Chọn một VTCP đơn vị $\\vec{u}$ ($|\\vec{u}| = 1$) cho đường thẳng $\\Delta$ qua $M_0$ và tham số hóa $\\Delta$ bởi $M(t) = M_0 + t\\vec{u}$ ($t \\in \\mathbf{R}$). Khi đó $\\overrightarrow{IM(t)} = \\overrightarrow{IM_0} + t\\vec{u}$, nên giao điểm $M(t) \\in \\Delta \\cap (S)$ được xác định bởi:</p>' +
        '$$|\\overrightarrow{IM_0} + t\\vec{u}|^2 = R^2 \\iff |\\vec{u}|^2 t^2 + 2(\\overrightarrow{IM_0}\\cdot\\vec{u})t + \\bigl(|\\overrightarrow{IM_0}|^2 - R^2\\bigr) = 0.$$' +
        '<p>Thay $|\\vec{u}|^2 = 1$ và $|\\overrightarrow{IM_0}|^2 = d^2(M_0, I)$, phương trình rút gọn thành:</p>' +
        '$$t^2 + 2(\\overrightarrow{IM_0}\\cdot\\vec{u})t + \\bigl(d^2(M_0, I) - R^2\\bigr) = 0.$$' +
        '<p>Vì $\\Delta$ cắt $(S)$ tại $M_1 = M_0 + t_1\\vec{u}$ và $M_2 = M_0 + t_2\\vec{u}$ (kể cả tiếp xúc $M_1 \\equiv M_2$), hai số thực $t_1, t_2$ là hai nghiệm của phương trình bậc hai trên. Theo định lí Viète, tích hai nghiệm là $t_1 t_2 = d^2(M_0, I) - R^2$. Suy ra:</p>' +
        '$$\\overrightarrow{M_0M_1}\\cdot\\overrightarrow{M_0M_2} = (t_1\\vec{u})\\cdot(t_2\\vec{u}) = t_1 t_2 |\\vec{u}|^2 = t_1 t_2 = d^2(M_0, I) - R^2.$$' +
        '<p>Biểu thức vế phải chỉ phụ thuộc vào $M_0$ và siêu cầu $(S)$, hoàn toàn độc lập với phương $\\vec{u}$ của cát tuyến $\\Delta$. $\\blacksquare$</p>'
    },

    '2.10-u3': {
      stepDetails: [
        '<p>Trong một mục tiêu trực chuẩn của $\\mathbf{E}^n$, đưa phương trình hai siêu cầu tổng quát về <strong>dạng chuẩn hóa</strong> (hệ số của $\\sum_{i=1}^n x_i^2$ bằng $1$):</p>' +
        '$$(S_1): \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0, \\qquad (S_2): \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n b_i x_i + b_0 = 0.$$' +
        '<p>Hoàn thành bình phương cho $\\sum_{i=1}^n (x_i + a_i)^2 - \\bigl(\\sum_{i=1}^n a_i^2 - a_0\\bigr) = 0$, nên tâm của $(S_1), (S_2)$ là $I_1(-a_1, \\dots, -a_n)$, $I_2(-b_1, \\dots, -b_n)$ và với mọi $M(x_1, \\dots, x_n)$ ta có $\\mathscr{P}(M/(S_1)) = \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0$, $\\mathscr{P}(M/(S_2)) = \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n b_i x_i + b_0$.</p>',

        '<p>Theo định nghĩa tập đẳng phương $\\mathscr{H}$, điểm $M(x_1, \\dots, x_n) \\in \\mathscr{H}$ khi và chỉ khi:</p>' +
        '$$\\mathscr{P}(M/(S_1)) = \\mathscr{P}(M/(S_2)) \\iff \\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0\\right) - \\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n b_i x_i + b_0\\right) = 0.$$' +
        '<p>Nhờ cả hai phương trình đều có hệ số dẫn đầu bằng $1$, hai tổng bậc hai $\\sum_{i=1}^n x_i^2$ triệt tiêu lẫn nhau hoàn toàn.</p>',

        '<p>Gom các hệ số tương ứng của từng ẩn $x_i$ và hằng số tự do ở hiệu trên, ta thu được phương trình bậc nhất đối với $x_1, \\dots, x_n$:</p>' +
        '$$2\\sum_{i=1}^n (a_i - b_i) x_i + (a_0 - b_0) = 0.$$',

        '<p>Tính tọa độ vectơ nối hai tâm $\\overrightarrow{I_1I_2}$ từ $I_1(-a_1, \\dots, -a_n)$ và $I_2(-b_1, \\dots, -b_n)$:</p>' +
        '$$\\overrightarrow{I_1I_2} = \\bigl((-b_1) - (-a_1), \\dots, (-b_n) - (-a_n)\\bigr) = (a_1 - b_1, \\dots, a_n - b_n).$$' +
        '<p>Vì $(S_1)$ và $(S_2)$ không đồng tâm ($I_1 \\neq I_2$), nên $\\overrightarrow{I_1I_2} \\neq \\vec{0}$, kéo theo bộ hệ số bậc nhất $\\vec{n} = 2(a_1 - b_1, \\dots, a_n - b_n) = 2\\overrightarrow{I_1I_2} \\neq \\vec{0}$. Vậy phương trình ở Bước 3 xác định một siêu phẳng $\\mathscr{H}$ trong $\\mathbf{E}^n$ có vectơ pháp tuyến $\\vec{n} = 2\\overrightarrow{I_1I_2} \\parallel \\overrightarrow{I_1I_2}$, suy ra $\\mathscr{H} \\perp I_1I_2$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trong một mục tiêu trực chuẩn của $\\mathbf{E}^n$, viết hai siêu cầu tổng quát $(S_1), (S_2)$ ở dạng chuẩn hóa (hệ số bậc hai bằng $1$):</p>' +
        '$$(S_1): \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0, \\qquad (S_2): \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n b_i x_i + b_0 = 0.$$' +
        '<p>Khi đó hai siêu cầu có tâm lần lượt là $I_1(-a_1, \\dots, -a_n)$, $I_2(-b_1, \\dots, -b_n)$, và phương tích của điểm $M(x_1, \\dots, x_n)$ đối với $(S_1), (S_2)$ bằng đúng vế trái chuẩn hóa của mỗi phương trình. Do đó điều kiện $M \\in \\mathscr{H}$ tương đương với:</p>' +
        '$$\\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0\\right) - \\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n b_i x_i + b_0\\right) = 0 \\iff 2\\sum_{i=1}^n (a_i - b_i) x_i + (a_0 - b_0) = 0.$$' +
        '<p>Mặt khác, tọa độ vectơ nối hai tâm là $\\overrightarrow{I_1I_2} = (a_1 - b_1, \\dots, a_n - b_n)$. Vì hai siêu cầu không đồng tâm ($I_1 \\neq I_2$) nên $\\overrightarrow{I_1I_2} \\neq \\vec{0}$, suy ra bộ hệ số tuyến tính $\\vec{n} = 2(a_1 - b_1, \\dots, a_n - b_n) = 2\\overrightarrow{I_1I_2} \\neq \\vec{0}$. Vậy $\\mathscr{H}$ là một siêu phẳng trong $\\mathbf{E}^n$ nhận $\\vec{n} = 2\\overrightarrow{I_1I_2}$ làm vectơ pháp tuyến, tức $\\mathscr{H} \\perp I_1I_2$. $\\blacksquare$</p>'
    },

    '2.10-u4': {
      stepDetails: [
        '<p>Vì $a \\neq 0$, ta đặt $a$ làm thừa số chung cho toàn bộ đa thức bậc hai $f(x)$ và ký hiệu $a_i = \\frac{\\alpha_i}{a}$ ($i = 1, \\dots, n$), $a_0 = \\frac{\\alpha_0}{a}$:</p>' +
        '$$f(x) = a\\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n \\frac{\\alpha_i}{a} x_i + \\frac{\\alpha_0}{a}\\right) = a\\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0\\right).$$' +
        '<p>Vì $a \\neq 0$, tập nghiệm $f(x) = 0$ trùng hoàn toàn với phương trình chuẩn hóa $\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0$.</p>',

        '<p>Áp dụng hằng đẳng thức $x_i^2 + 2a_i x_i = (x_i + a_i)^2 - a_i^2$ cho từng chỉ số $i = 1, \\dots, n$ rồi cộng vế theo vế bên trong dấu ngoặc:</p>' +
        '$$\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = \\sum_{i=1}^n (x_i + a_i)^2 - \\left(\\sum_{i=1}^n a_i^2 - a_0\\right).$$' +
        '<p>Từ đây đọc chính xác tâm siêu cầu $I(-a_1, \\dots, -a_n) = \\left(-\\frac{\\alpha_1}{a}, \\dots, -\\frac{\\alpha_n}{a}\\right)$ và bình phương bán kính tổng quát $R^2 = \\sum_{i=1}^n a_i^2 - a_0$.</p>',

        '<p>Thay tọa độ điểm $M_0(x_1^0, \\dots, x_n^0)$ vào biểu thức $f(x)$ đã biến đổi ở Bước 1 và Bước 2. Trong mục tiêu trực chuẩn, $\\sum_{i=1}^n (x_i^0 + a_i)^2 = \\sum_{i=1}^n \\bigl(x_i^0 - (-a_i)\\bigr)^2 = d^2(M_0, I)$, nên:</p>' +
        '$$f(M_0) = a\\left(\\sum_{i=1}^n (x_i^0 + a_i)^2 - R^2\\right) = a\\,\\bigl(d^2(M_0, I) - R^2\\bigr) = a\\,\\mathscr{P}(M_0/(S)).$$',

        '<p>Chia cả hai vế của đẳng thức ở Bước 3 cho $a \\neq 0$ thu được công thức đúng:</p>' +
        '$$\\mathscr{P}(M_0/(S)) = \\frac{f(M_0)}{a}.$$' +
        '<p>Hai hậu quả sai lệch nghiêm trọng nếu không chia hệ số bậc hai cho $a$:</p>' +
        '<ul><li><strong>Sai độ lớn và đảo dấu khi $a < 0$:</strong> Giá trị $f(M_0)$ bị nhân thêm $a$; đặc biệt khi $a < 0$ thì $f(M_0)$ trái dấu hoàn toàn với $\\mathscr{P}(M_0/(S))$, làm đảo ngược kết luận điểm nằm trong/ngoài siêu cầu!</li><li><strong>Sai phương trình siêu phẳng đẳng phương:</strong> Nếu trừ trực tiếp $f_1(x) - f_2(x) = 0$ khi $a_1 \\neq a_2$, hệ số bậc hai còn lại $(a_1 - a_2)\\sum_{i=1}^n x_i^2 \\neq 0$ cho ra một siêu cầu khác thay vì siêu phẳng đẳng phương $\\mathscr{H}: \\frac{f_1(x)}{a_1} - \\frac{f_2(x)}{a_2} = 0$.</li></ul>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Vì $a \\neq 0$, ta đặt $a$ làm thừa số chung ra ngoài toàn bộ vế trái $f(x)$ và ký hiệu $a_i = \\frac{\\alpha_i}{a}$ ($i = 1, \\dots, n$), $a_0 = \\frac{\\alpha_0}{a}$:</p>' +
        '$$f(x) = a\\left(\\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0\\right).$$' +
        '<p>Hoàn thành bình phương bên trong dấu ngoặc bằng $x_i^2 + 2a_i x_i = (x_i + a_i)^2 - a_i^2$ cho ta:</p>' +
        '$$f(x) = a\\left[\\sum_{i=1}^n (x_i + a_i)^2 - \\left(\\sum_{i=1}^n a_i^2 - a_0\\right)\\right].$$' +
        '<p>Do $a \\neq 0$, phương trình $f(x) = 0$ xác định siêu cầu $(S)$ có tâm $I(-a_1, \\dots, -a_n) = \\left(-\\frac{\\alpha_1}{a}, \\dots, -\\frac{\\alpha_n}{a}\\right)$ và bình phương bán kính tổng quát $R^2 = \\sum_{i=1}^n a_i^2 - a_0$. Thay tọa độ điểm $M_0(x_1^0, \\dots, x_n^0)$ vào $f(x)$ và dùng công thức khoảng cách trong mục tiêu trực chuẩn $\\sum_{i=1}^n (x_i^0 + a_i)^2 = d^2(M_0, I)$, ta được:</p>' +
        '$$f(M_0) = a\\,\\bigl(d^2(M_0, I) - R^2\\bigr) = a\\,\\mathscr{P}(M_0/(S)).$$' +
        '<p>Chia hai vế cho $a \\neq 0$ suy ra $\\mathscr{P}(M_0/(S)) = \\frac{f(M_0)}{a}$. Từ đây thấy rõ: nếu không chia cho $a$ trước, giá trị $f(M_0)$ bị nhân sai $a$ lần (thậm chí ngược dấu trong/ngoài khi $a < 0$), và khi tìm siêu phẳng đẳng phương của hai siêu cầu có $a_1 \\neq a_2$, hiệu $f_1(x) - f_2(x) = (a_1 - a_2)\\sum_{i=1}^n x_i^2 + \\dots = 0$ không khử được bậc hai mà tạo thành một siêu cầu khác. $\\blacksquare$</p>'
    }
  };
  var store = window.AfinApp.SELF_STUDY_PROOFS;
  Object.keys(d).forEach(function (k) {
    var pf = store[k];
    if (!pf) return;
    var item = d[k];
    if (Array.isArray(item.stepDetails) && Array.isArray(pf.steps)) {
      for (var i = 0; i < pf.steps.length && i < item.stepDetails.length; i++) {
        if (item.stepDetails[i]) pf.steps[i].detail = item.stepDetails[i];
      }
    }
    if (item.fullProof) pf.fullProof = item.fullProof;
  });
})();
