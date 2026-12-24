/* =========================================================
   Ngân hàng 3 đề thi tự luận 90 phút (5 bài x 2 điểm = 10 điểm)
   - Đề 1: Nguyên văn Đề chính thức ĐHSP TP.HCM năm 2026
   - Đề 2 & Đề 3: Đề thi thử chuẩn cấu trúc (có hints, rubric, solution)
   ========================================================= */

window.AfinApp = window.AfinApp || {};

window.AfinApp.EXAMS = [
  // =========================================================
  // ĐỀ 1: ĐỀ CHÍNH THỨC ĐHSP TP.HCM 2026
  // =========================================================
  {
    id: 'exam-2026',
    title: 'Đề chính thức ĐHSP TP.HCM — Đợt thi năm 2026',
    badge: 'Đề thi thật 2026',
    durationMinutes: 90,
    source: 'Trường ĐHSP TP.HCM — Khoa Toán - Tin (Đợt thi năm 2026)',
    description: 'Nguyên văn đề thi kết thúc học phần Hình học Affine và Euclid (90 phút, 5 bài tự luận × 2 điểm). Bao phủ ánh xạ đẳng cự, khoảng cách trong $\\mathbb{E}^4$, $m$-phẳng và $m$-đơn hình, sự xác định phép biến đổi afin và tiêu chuẩn định thức hệ điểm độc lập.',
    problems: [
      {
        number: 1,
        points: 2,
        chapter: 2,
        topic: '§2.6 Ánh xạ đẳng cự trong không gian Ơclit',
        statement: '<p><strong>a)</strong> Cho ánh xạ $f : E \\to E\'$ giữa các không gian Euclid $E$ và $E\'$ là ánh xạ đẳng cự. Nếu với mọi cặp điểm $M, N$ trong $E$, ta có $M\' = f(M), N\' = f(N)$. Chứng minh rằng $$d(M\', N\') = d(M, N).$$</p><p><strong>b)</strong> Ngược lại, nếu mọi ánh xạ $f : E \\to E\'$ giữa các không gian Euclid có tính chất bảo toàn khoảng cách giữa hai điểm bất kì tức là $d(f(M), f(N)) = d(M, N)$ thì $f$ là ánh xạ đẳng cự.</p>',
        hints: [
          'Câu a): Dùng định nghĩa ánh xạ đẳng cự ($f$ là ánh xạ afin có ánh xạ tuyến tính liên kết $\\varphi$ là ánh xạ tuyến tính trực giao) và công thức $d(M,N) = |\\overrightarrow{MN}| = \\sqrt{\\overrightarrow{MN}^2}$.',
          'Câu b): Chọn một điểm $I \\in E$, đặt $I\' = f(I)$ và định nghĩa $\\varphi: \\vec{E} \\to \\vec{E\'}$ bởi $\\varphi(\\overrightarrow{IM}) = \\overrightarrow{I\'f(M)}$.',
          'Áp dụng công thức hiệu bình phương $\\overrightarrow{MN}^2 = (\\overrightarrow{IN} - \\overrightarrow{IM})^2$ để chứng minh $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$, sau đó chứng minh $\\varphi$ là ánh xạ tuyến tính bằng cách tính $|\\varphi(\\alpha\\vec{u}+\\beta\\vec{v}) - \\alpha\\varphi(\\vec{u}) - \\beta\\varphi(\\vec{v})|^2$.'
        ],
        rubric: [
          { step: 'Câu a): Nêu đúng định nghĩa ánh xạ đẳng cự ($f$ afin, $\\varphi$ trực giao) và biến đổi $d^2(M\',N\') = \\varphi(\\overrightarrow{MN})^2 = \\overrightarrow{MN}^2 = d^2(M,N)$', pts: 0.75 },
          { step: 'Câu b): Dựng ánh xạ $\\varphi(\\overrightarrow{IM}) = \\overrightarrow{I\'M\'}$ và chứng minh $\\varphi$ bảo toàn tích vô hướng $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$', pts: 0.5 },
          { step: 'Câu b): Chứng minh chặt chẽ $\\varphi$ là ánh xạ tuyến tính (tính cộng tính và thuần nhất)', pts: 0.5 },
          { step: 'Câu b): Suy ra $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$, kết luận $f$ là ánh xạ afin có $\\varphi$ trực giao nên $f$ đẳng cự', pts: 0.25 }
        ],
        solution: '<p><strong>a)</strong> Vì $f : E \\to E\'$ là ánh xạ đẳng cự nên $f$ là ánh xạ afin có ánh xạ tuyến tính liên kết $\\varphi : \\vec{E} \\to \\vec{E\'}$ là một ánh xạ tuyến tính trực giao, tức là với mọi $\\vec{u}, \\vec{v} \\in \\vec{E}$ ta có $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$.</p>' +
          '<p>Với mọi $M, N \\in E$ và $M\' = f(M), N\' = f(N)$, ta có $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$. Do đó:</p>' +
          '$$d^2(M\', N\') = |\\overrightarrow{M\'N\'}|^2 = \\varphi(\\overrightarrow{MN}) \\cdot \\varphi(\\overrightarrow{MN}) = \\overrightarrow{MN} \\cdot \\overrightarrow{MN} = |\\overrightarrow{MN}|^2 = d^2(M, N).$$' +
          '<p>Vì khoảng cách không âm nên $d(M\', N\') = d(M, N)$.</p>' +
          '<p><strong>b)</strong> Giả sử $f : E \\to E\'$ thỏa $d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in E$.</p>' +
          '<p>Lấy cố định một điểm $I \\in E$ và đặt $I\' = f(I) \\in E\'$. Xét ánh xạ $\\varphi : \\vec{E} \\to \\vec{E\'}$ xác định như sau: với mỗi $\\vec{u} \\in \\vec{E}$, lấy điểm $M \\in E$ duy nhất sao cho $\\overrightarrow{IM} = \\vec{u}$, rồi đặt $\\varphi(\\vec{u}) = \\overrightarrow{I\'M\'}$ với $M\' = f(M)$.</p>' +
          '<p><em>Bước 1: Chứng minh $\\varphi$ bảo toàn tích vô hướng.</em> Với mọi $\\vec{u}, \\vec{v} \\in \\vec{E}$, gọi $M, N \\in E$ thỏa $\\overrightarrow{IM} = \\vec{u}, \\overrightarrow{IN} = \\vec{v}$ và $M\' = f(M), N\' = f(N)$. Ta có:</p>' +
          '$$d^2(M, N) = (\\overrightarrow{IN} - \\overrightarrow{IM})^2 = |\\overrightarrow{IN}|^2 + |\\overrightarrow{IM}|^2 - 2\\overrightarrow{IM}\\cdot\\overrightarrow{IN} = d^2(I, N) + d^2(I, M) - 2\\vec{u}\\cdot\\vec{v}.$$' +
          '<p>Tương tự trong $E\'$:</p>' +
          '$$d^2(M\', N\') = d^2(I\', N\') + d^2(I\', M\') - 2\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}).$$' +
          '<p>Vì $f$ bảo toàn khoảng cách nên $d(M\',N\')=d(M,N)$, $d(I\',M\')=d(I,M)$, $d(I\',N\')=d(I,N)$. Suy ra $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$ với mọi $\\vec{u}, \\vec{v} \\in \\vec{E}$.</p>' +
          '<p><em>Bước 2: Chứng minh $\\varphi$ là ánh xạ tuyến tính.</em> Với mọi $\\vec{u}, \\vec{v} \\in \\vec{E}$ và $\\alpha, \\beta \\in \\mathbb{R}$, đặt $\\vec{w} = \\varphi(\\alpha\\vec{u} + \\beta\\vec{v}) - \\alpha\\varphi(\\vec{u}) - \\beta\\varphi(\\vec{v})$. Sử dụng tính bảo toàn tích vô hướng ở Bước 1, ta khai triển:</p>' +
          '$$|\\vec{w}|^2 = |\\varphi(\\alpha\\vec{u}+\\beta\\vec{v})|^2 + \\alpha^2|\\varphi(\\vec{u})|^2 + \\beta^2|\\varphi(\\vec{v})|^2 - 2\\alpha\\,\\varphi(\\alpha\\vec{u}+\\beta\\vec{v})\\cdot\\varphi(\\vec{u}) - 2\\beta\\,\\varphi(\\alpha\\vec{u}+\\beta\\vec{v})\\cdot\\varphi(\\vec{v}) + 2\\alpha\\beta\\,\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v})$$' +
          '$$= |\\alpha\\vec{u}+\\beta\\vec{v}|^2 + \\alpha^2|\\vec{u}|^2 + \\beta^2|\\vec{v}|^2 - 2\\alpha(\\alpha\\vec{u}+\\beta\\vec{v})\\cdot\\vec{u} - 2\\beta(\\alpha\\vec{u}+\\beta\\vec{v})\\cdot\\vec{v} + 2\\alpha\\beta\\,\\vec{u}\\cdot\\vec{v} = |(\\alpha\\vec{u}+\\beta\\vec{v}) - \\alpha\\vec{u} - \\beta\\vec{v}|^2 = 0.$$' +
          '<p>Do tích vô hướng xác định dương nên $\\vec{w} = \\vec{0}$, tức $\\varphi(\\alpha\\vec{u}+\\beta\\vec{v}) = \\alpha\\varphi(\\vec{u}) + \\beta\\varphi(\\vec{v})$. Vậy $\\varphi$ là ánh xạ tuyến tính trực giao.</p>' +
          '<p><em>Bước 3: Kết luận.</em> Với mọi $M, N \\in E$, ta có $\\varphi(\\overrightarrow{MN}) = \\varphi(\\overrightarrow{IN} - \\overrightarrow{IM}) = \\varphi(\\overrightarrow{IN}) - \\varphi(\\overrightarrow{IM}) = \\overrightarrow{I\'N\'} - \\overrightarrow{I\'M\'} = \\overrightarrow{M\'N\'}$. Vậy $f$ là ánh xạ afin có ánh xạ tuyến tính liên kết $\\varphi$ trực giao, suy ra $f$ là ánh xạ đẳng cự.</p>'
      },
      {
        number: 2,
        points: 2,
        chapter: 2,
        topic: '§2.4 Khoảng cách từ điểm đến phẳng trong $\\mathbb{E}^4$',
        statement: '<p>Trong không gian $\\mathbb{E}^4$ với mục tiêu trực chuẩn cho trước, cho phẳng $(P)$ có phương trình là $$\\begin{cases} x_1 + x_2 + x_3 - x_4 = -1 \\\\ 2x_1 + x_2 - 2x_3 + x_4 = -2. \\end{cases}$$ Hãy tìm khoảng cách từ điểm $M(2, -1, 3, 1)$ đến phẳng $(P)$.</p>',
        hints: [
          'Hai vectơ $\\vec{n}_1 = (1, 1, 1, -1)$ và $\\vec{n}_2 = (2, 1, -2, 1)$ độc lập tuyến tính và trực giao với phương $\\vec{P}$, do đó lập thành một cơ sở của phương bù trực giao $\\vec{P}^\\perp$.',
          'Lập phẳng $(Q)$ đi qua $M(2,-1,3,1)$ và bù vuông góc với $(P)$: mọi điểm $X \\in (Q)$ thỏa $\\overrightarrow{MX} = t_1\\vec{n}_1 + t_2\\vec{n}_2$.',
          'Tìm giao điểm duy nhất $M_0 = (P) \\cap (Q)$ (hình chiếu vuông góc của $M$ lên $(P)$) rồi tính $d(M, P) = |\\overrightarrow{MM_0}|$.'
        ],
        rubric: [
          { step: 'Xác định đúng hai vectơ cơ sở $\\vec{n}_1 = (1,1,1,-1)$ và $\\vec{n}_2 = (2,1,-2,1)$ của phương bù trực giao $\\vec{Q} = \\vec{P}^\\perp$', pts: 0.5 },
          { step: 'Viết phương trình (tham số hoặc tổng quát) của phẳng $(Q)$ qua $M$ và bù vuông góc với $(P)$', pts: 0.5 },
          { step: 'Giải hệ tìm đúng hình chiếu vuông góc $M_0(1, -2, 2, 2)$', pts: 0.5 },
          { step: 'Tính đúng $\\overrightarrow{MM_0} = (-1, -1, -1, 1)$ và kết luận $d(M, P) = 2$', pts: 0.5 }
        ],
        solution: '<p>Phẳng $(P)$ được cho bởi hệ phương trình hạng $2$ trong $\\mathbb{E}^4$, nên $\\dim(P) = 4 - 2 = 2$. Hai vectơ pháp tuyến của hai siêu phẳng xác định $(P)$ là $\\vec{n}_1 = (1, 1, 1, -1)$ và $\\vec{n}_2 = (2, 1, -2, 1)$.</p>' +
          '<p>Với mọi $A, X \\in (P)$, ta có $\\vec{n}_1 \\cdot \\overrightarrow{AX} = 0$ và $\\vec{n}_2 \\cdot \\overrightarrow{AX} = 0$, hơn nữa $\\vec{n}_1, \\vec{n}_2$ không cùng phương (vì $\\frac{1}{2} \\neq \\frac{1}{1}$). Do đó $\\{\\vec{n}_1, \\vec{n}_2\\}$ là một cơ sở của không gian bù trực giao $\\vec{Q} = \\vec{P}^\\perp$.</p>' +
          '<p>Gọi $(Q)$ là 2-phẳng đi qua $M(2, -1, 3, 1)$ và bù vuông góc với $(P)$. Điểm $X(x_1, x_2, x_3, x_4) \\in (Q)$ khi và chỉ khi $\\overrightarrow{MX} = t_1 \\vec{n}_1 + t_2 \\vec{n}_2$, tức là phương trình tham số của $(Q)$:</p>' +
          '$$\\begin{cases} x_1 = 2 + t_1 + 2t_2 \\\\ x_2 = -1 + t_1 + t_2 \\\\ x_3 = 3 + t_1 - 2t_2 \\\\ x_4 = 1 - t_1 + t_2. \\end{cases}$$' +
          '<p>Hình chiếu vuông góc $M_0$ của $M$ lên $(P)$ là giao điểm duy nhất của $(P)$ và $(Q)$. Thay tọa độ tham số của $(Q)$ vào hệ phương trình của $(P)$:</p>' +
          '$$\\begin{cases} (2+t_1+2t_2) + (-1+t_1+t_2) + (3+t_1-2t_2) - (1-t_1+t_2) = -1 \\\\ 2(2+t_1+2t_2) + (-1+t_1+t_2) - 2(3+t_1-2t_2) + (1-t_1+t_2) = -2 \\end{cases}$$' +
          '$$\\iff \\begin{cases} 3 + 4t_1 = -1 \\\\ -2 + 10t_2 = -2 \\end{cases} \\iff \\begin{cases} t_1 = -1 \\\\ t_2 = 0. \\end{cases}$$' +
          '<p>Thay $t_1 = -1, t_2 = 0$ vào phương trình của $(Q)$, ta được tọa độ hình chiếu $M_0(1, -2, 2, 2)$.</p>' +
          '<p>Suy ra $\\overrightarrow{MM_0} = (1-2, -2-(-1), 2-3, 2-1) = (-1, -1, -1, 1)$.</p>' +
          '<p>Vậy khoảng cách từ $M$ đến phẳng $(P)$ là:</p>' +
          '$$d(M, P) = |\\overrightarrow{MM_0}| = \\sqrt{(-1)^2 + (-1)^2 + (-1)^2 + 1^2} = \\sqrt{4} = 2.$$'
      },
      {
        number: 3,
        points: 2,
        chapter: 1,
        topic: '§1.3 & §1.5 Phương trình tham số $m$-phẳng & Tính lồi của $m$-đơn hình',
        statement: '<p>Trong không gian affine $n$ chiều $\\mathbb{A}^n$, cho $m+1$ điểm độc lập $A_0, A_1, \\dots, A_m$ với $0 \\le m \\le n$. Giả sử với một mục tiêu cho trước các điểm $A_i$ có tọa độ là $A_i(a_{i1}, a_{i2}, \\dots, a_{in})$ với $i = 0, 1, \\dots, m$.</p><p><strong>a)</strong> Viết phương trình tham số $m$-phẳng $\\mathbb{A}^m$ đi qua các điểm $A_i$ đó.</p><p><strong>b)</strong> Chứng minh rằng $m$ đơn hình xác định từ $m+1$ điểm độc lập như trên là một tập lồi.</p>',
        hints: [
          'Câu a): Phương của $\\mathbb{A}^m$ nhận $m$ vectơ $\\overrightarrow{A_0A_1}, \\dots, \\overrightarrow{A_0A_m}$ làm cơ sở (trường hợp $m=0$, $0$-phẳng chỉ gồm điểm $A_0$). Với $X \\in \\mathbb{A}^m$, biểu diễn $\\overrightarrow{A_0X} = \\sum_{k=1}^m t_k \\overrightarrow{A_0A_k}$ theo tọa độ.',
          'Câu b): Nhắc lại định nghĩa $m$-đơn hình $S(A_0,\\dots,A_m)$: $\\overrightarrow{OX} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i}$ với $\\sum_{i=0}^m \\lambda_i = 1$ và $\\lambda_i \\ge 0$.',
          'Lấy hai điểm $M, N \\in S(A_0,\\dots,A_m)$ và một điểm $X$ bất kì trên đoạn thẳng $MN$: $\\overrightarrow{OX} = t\\overrightarrow{OM} + (1-t)\\overrightarrow{ON}$ ($0 \\le t \\le 1$), rồi kiểm tra tổng hệ số và tính không âm của các hệ số mới.'
        ],
        rubric: [
          { step: 'Câu a): Nêu cơ sở của phương $\\vec{\\mathbb{A}}^m$ và điều kiện $\\overrightarrow{A_0X} = \\sum_{k=1}^m t_k \\overrightarrow{A_0A_k}$ ($t_k \\in \\mathbb{R}$)', pts: 0.5 },
          { step: 'Câu a): Viết chính xác hệ $n$ phương trình tham số $x_j = a_{0j} + \\sum_{k=1}^m t_k(a_{kj} - a_{0j})$ ($j=1,\\dots,n$) và nêu trường hợp $m=0$', pts: 0.5 },
          { step: 'Câu b): Phát biểu đúng biểu diễn điểm $M, N$ thuộc $m$-đơn hình và điểm $X$ thuộc đoạn $MN$', pts: 0.5 },
          { step: 'Câu b): Chứng minh được các hệ số mới $\\gamma_i = t\\lambda_i + (1-t)\\mu_i$ thỏa $\\gamma_i \\ge 0$ và $\\sum_{i=0}^m \\gamma_i = 1$, kết luận $X \\in S$', pts: 0.5 }
        ],
        solution: '<p><strong>a)</strong> Khi $m = 0$, $0$-phẳng qua điểm $A_0$ chính là tập hợp $\\{A_0\\}$ có phương trình $x_j = a_{0j}$ với $j = 1, 2, \\dots, n$ (không có tham số).</p>' +
          '<p>Với $1 \\le m \\le n$, vì $m+1$ điểm $A_0, A_1, \\dots, A_m$ độc lập nên $m$ vectơ $\\overrightarrow{A_0A_1}, \\overrightarrow{A_0A_2}, \\dots, \\overrightarrow{A_0A_m}$ độc lập tuyến tính và lập thành một cơ sở của phương $\\mathbb{V}^m$ của $m$-phẳng $\\mathbb{A}^m$ đi qua các điểm đã cho.</p>' +
          '<p>Điểm $X(x_1, x_2, \\dots, x_n) \\in \\mathbb{A}^m$ khi và chỉ khi $\\overrightarrow{A_0X} \\in \\mathbb{V}^m$, nghĩa là tồn tại các số thực $t_1, t_2, \\dots, t_m \\in \\mathbb{R}$ sao cho:</p>' +
          '$$\\overrightarrow{A_0X} = t_1\\overrightarrow{A_0A_1} + t_2\\overrightarrow{A_0A_2} + \\dots + t_m\\overrightarrow{A_0A_m}.$$' +
          '<p>Chuyển sang tọa độ đối với mục tiêu đã chọn, vì $\\overrightarrow{A_0A_k} = (a_{k1}-a_{01}, \\dots, a_{kn}-a_{0n})$, ta thu được phương trình tham số của $\\mathbb{A}^m$ là:</p>' +
          '$$x_j = a_{0j} + t_1(a_{1j} - a_{0j}) + t_2(a_{2j} - a_{0j}) + \\dots + t_m(a_{mj} - a_{0j}), \\quad j = 1, 2, \\dots, n$$ (với $t_1, \\dots, t_m \\in \\mathbb{R}$).' +
          '<p><strong>b)</strong> Chọn một điểm $O \\in \\mathbb{A}^n$ tùy ý. Đặt $t_0 = 1 - \\sum_{k=1}^m t_k$, $m$-đơn hình $S(A_0, A_1, \\dots, A_m)$ là tập hợp các điểm $P \\in \\mathbb{A}^n$ thỏa mãn:</p>' +
          '$$\\overrightarrow{OP} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i} \\quad \\text{với } \\sum_{i=0}^m \\lambda_i = 1 \\text{ và } \\lambda_i \\ge 0\\ (\\forall i = 0, \\dots, m).$$' +
          '<p>Lấy hai điểm $M, N$ bất kì thuộc $S(A_0, A_1, \\dots, A_m)$. Khi đó tồn tại các bộ số $(\\lambda_0, \\dots, \\lambda_m)$ và $(\\mu_0, \\dots, \\mu_m)$ sao cho:</p>' +
          '$$\\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OA_i}\\ (\\lambda_i \\ge 0,\\ \\sum_{i=0}^m \\lambda_i = 1), \\qquad \\overrightarrow{ON} = \\sum_{i=0}^m \\mu_i \\overrightarrow{OA_i}\\ (\\mu_i \\ge 0,\\ \\sum_{i=0}^m \\mu_i = 1).$$' +
          '<p>Xét điểm $X$ bất kì thuộc đoạn thẳng $MN$. Khi đó tồn tại $t \\in [0, 1]$ sao cho $\\overrightarrow{OX} = t\\overrightarrow{OM} + (1 - t)\\overrightarrow{ON}$. Thay các biểu diễn trên vào, ta được:</p>' +
          '$$\\overrightarrow{OX} = \\sum_{i=0}^m \\left[t\\lambda_i + (1-t)\\mu_i\\right]\\overrightarrow{OA_i}.$$' +
          '<p>Đặt $\\gamma_i = t\\lambda_i + (1-t)\\mu_i$ với $i = 0, \\dots, m$. Ta có:</p>' +
          '<p>1) Vì $t \\ge 0$, $1 - t \\ge 0$, $\\lambda_i \\ge 0$ và $\\mu_i \\ge 0$ nên $\\gamma_i \\ge 0$ với mọi $i = 0, \\dots, m$.</p>' +
          '<p>2) Tổng $\\sum_{i=0}^m \\gamma_i = t\\sum_{i=0}^m \\lambda_i + (1-t)\\sum_{i=0}^m \\mu_i = t\\cdot 1 + (1-t)\\cdot 1 = 1$.</p>' +
          '<p>Do đó $X \\in S(A_0, A_1, \\dots, A_m)$, tức toàn bộ đoạn thẳng $MN$ nằm trong $S(A_0, \\dots, A_m)$. Vậy $m$-đơn hình đã cho là một tập lồi.</p>'
      },
      {
        number: 4,
        points: 2,
        chapter: 1,
        topic: '§1.6 Sự xác định phép biến đổi affine',
        statement: '<p>Trong mặt phẳng affine $\\mathbb{A}^2$, đối với mục tiêu đã chọn, cho các điểm $A(1,0)$, $B(0,2)$, $C(-3,0)$, $A\'(2,3)$, $B\'(-1,4)$ và $C\'(-2,-1)$. Có tồn tại hay không phép biến đổi affine biến $A$ thành $A\'$, biến $B$ thành $B\'$, biến $C$ thành $C\'$? Giải thích.</p>',
        hints: [
          'Nhắc lại định lí: Trong $\\mathbb{A}^n$, cho hai hệ $n+1$ điểm độc lập, có duy nhất một phép biến đổi afin biến hệ điểm này thành hệ điểm kia.',
          'Kiểm tra tính độc lập (không thẳng hàng) của bộ ba điểm $\\{A, B, C\\}$ và bộ ba điểm $\\{A\', B\', C\'\\}$ bằng cách tính định thức của hai vectơ $\\overrightarrow{AB}, \\overrightarrow{AC}$ và $\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}$.',
          'Có thể tìm tường minh phương trình phép biến đổi afin $[x\'] = B[x] + [c]$ để khẳng định chắc chắn hơn.'
        ],
        rubric: [
          { step: 'Tính tọa độ $\\overrightarrow{AB}, \\overrightarrow{AC}$ và chứng minh $\\{A, B, C\\}$ độc lập ($\\det = 8 \\neq 0$)', pts: 0.75 },
          { step: 'Tính tọa độ $\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}$ và chứng minh $\\{A\', B\', C\'\\}$ độc lập ($\\det = 16 \\neq 0$)', pts: 0.75 },
          { step: 'Áp dụng định lí về sự xác định phép biến đổi afin (hoặc tìm tường minh phương trình $x\'_1 = x_1 - x_2 + 1,\\ x\'_2 = x_1 + x_2 + 2$), kết luận TỒN TẠI DUY NHẤT', pts: 0.5 }
        ],
        solution: '<p>Để kiểm tra sự tồn tại phép biến đổi affine $f : \\mathbb{A}^2 \\to \\mathbb{A}^2$ thỏa $f(A)=A\', f(B)=B\', f(C)=C\'$, ta kiểm tra tính độc lập của hai bộ ba điểm $\\{A, B, C\\}$ và $\\{A\', B\', C\'\\}$.</p>' +
          '<p>1) Xét bộ ba $\\{A, B, C\\}$: ta có $\\overrightarrow{AB} = (-1, 2)$ và $\\overrightarrow{AC} = (-4, 0)$. Định thức của hai vectơ này là:</p>' +
          '$$\\det(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\begin{vmatrix} -1 & 2 \\\\ -4 & 0 \\end{vmatrix} = (-1)\\cdot 0 - 2\\cdot(-4) = 8 \\neq 0.$$' +
          '<p>Suy ra $\\overrightarrow{AB}, \\overrightarrow{AC}$ độc lập tuyến tính, nên $\\{A, B, C\\}$ là hệ $3$ điểm độc lập trong $\\mathbb{A}^2$.</p>' +
          '<p>2) Xét bộ ba $\\{A\', B\', C\'\\}$: ta có $\\overrightarrow{A\'B\'} = (-1-2, 4-3) = (-3, 1)$ và $\\overrightarrow{A\'C\'} = (-2-2, -1-3) = (-4, -4)$. Định thức là:</p>' +
          '$$\\det(\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}) = \\begin{vmatrix} -3 & 1 \\\\ -4 & -4 \\end{vmatrix} = (-3)(-4) - 1(-4) = 12 + 4 = 16 \\neq 0.$$' +
          '<p>Suy ra $\\overrightarrow{A\'B\'}, \\overrightarrow{A\'C\'}$ độc lập tuyến tính, nên $\\{A\', B\', C\'\\}$ cũng là hệ $3$ điểm độc lập trong $\\mathbb{A}^2$.</p>' +
          '<p>Theo định lí về sự xác định của phép biến đổi affine, vì $\\{A, B, C\\}$ và $\\{A\', B\', C\'\\}$ đều là các hệ gồm $2+1=3$ điểm độc lập của $\\mathbb{A}^2$, nên <strong>TỒN TẠI DUY NHẤT</strong> một phép biến đổi affine $f : \\mathbb{A}^2 \\to \\mathbb{A}^2$ biến $A \\mapsto A\', B \\mapsto B\', C \\mapsto C\'$.</p>' +
          '<p><em>Tìm tường minh phương trình của $f$:</em> Đặt $\\begin{cases} x\'_1 = a_1 x_1 + a_2 x_2 + c_1 \\\\ x\'_2 = b_1 x_1 + b_2 x_2 + c_2 \\end{cases}$. Thay tọa độ ba cặp điểm ta được:</p>' +
          '$$\\begin{cases} a_1 + c_1 = 2 \\\\ 2a_2 + c_1 = -1 \\\\ -3a_1 + c_1 = -2 \\end{cases} \\implies \\begin{cases} a_1 = 1 \\\\ a_2 = -1 \\\\ c_1 = 1, \\end{cases} \\qquad \\begin{cases} b_1 + c_2 = 3 \\\\ 2b_2 + c_2 = 4 \\\\ -3b_1 + c_2 = -1 \\end{cases} \\implies \\begin{cases} b_1 = 1 \\\\ b_2 = 1 \\\\ c_2 = 2. \\end{cases}$$' +
          '<p>Vậy phương trình của phép biến đổi affine duy nhất đó là $\\begin{cases} x\'_1 = x_1 - x_2 + 1 \\\\ x\'_2 = x_1 + x_2 + 2 \\end{cases}$ (có ma trận $B = \\begin{pmatrix} 1 & -1 \\\\ 1 & 1 \\end{pmatrix}$ với $\\det B = 2 \\neq 0$).</p>'
      },
      {
        number: 5,
        points: 2,
        chapter: 1,
        topic: '§1.1 & §1.2 Tiêu chuẩn định thức cho $n+1$ điểm độc lập',
        statement: '<p>Trong $\\mathbb{A}^n$ với mục tiêu cho trước, cho $n+1$ điểm $B_0, B_1, \\dots, B_n$ với $B_i(b_{i1}, b_{i2}, \\dots, b_{in})$ với $i = 0, 1, \\dots, n$. Chứng minh rằng hệ $n+1$ điểm $B_0, B_1, \\dots, B_n$ độc lập khi và chỉ khi $$\\begin{vmatrix} b_{01} & \\dots & b_{0n} & 1 \\\\ b_{11} & \\dots & b_{1n} & 1 \\\\ \\dots & \\dots & \\dots & \\dots \\\\ b_{n1} & \\dots & b_{nn} & 1 \\end{vmatrix} \\neq 0.$$</p>',
        hints: [
          'Nhắc lại định nghĩa: $B_0, B_1, \\dots, B_n$ độc lập $\\iff$ $n$ vectơ $\\overrightarrow{B_0B_1}, \\dots, \\overrightarrow{B_0B_n}$ độc lập tuyến tính trong $\\mathbb{V}^n$.',
          'Tính tọa độ của $\\overrightarrow{B_0B_i} = (b_{i1}-b_{01}, \\dots, b_{in}-b_{0n})$ và viết điều kiện độc lập tuyến tính dưới dạng định thức cấp $n$ khác $0$.',
          'Trong định thức cấp $n+1$ ở đề bài, lấy các hàng $2, 3, \\dots, n+1$ (ứng với $B_1, \\dots, B_n$) trừ đi hàng $1$ (ứng với $B_0$) rồi khai triển theo cột cuối.'
        ],
        rubric: [
          { step: 'Nêu đúng điều kiện $B_0,\\dots,B_n$ độc lập $\\iff \\{\\overrightarrow{B_0B_1}, \\dots, \\overrightarrow{B_0B_n}\\}$ độc lập tuyến tính', pts: 0.5 },
          { step: 'Viết tọa độ $\\overrightarrow{B_0B_i}$ và chuyển về điều kiện định thức cấp $n$: $\\Delta_n = \\det[(b_{ij}-b_{0j})]_{i,j=1}^n \\neq 0$', pts: 0.5 },
          { step: 'Biến đổi sơ cấp trên định thức cấp $n+1$ (trừ hàng đầu cho các hàng còn lại) và khai triển theo cột cuối ra $(-1)^n \\Delta_n$', pts: 0.75 },
          { step: 'Kết luận điều kiện tương đương cần chứng minh', pts: 0.25 }
        ],
        solution: '<p>Theo định nghĩa hệ điểm độc lập trong không gian affine $\\mathbb{A}^n$, hệ $n+1$ điểm $B_0, B_1, \\dots, B_n$ độc lập khi và chỉ khi hệ $n$ vectơ $\\overrightarrow{B_0B_1}, \\overrightarrow{B_0B_2}, \\dots, \\overrightarrow{B_0B_n}$ độc lập tuyến tính trong không gian vectơ liên kết $\\mathbb{V}^n$.</p>' +
          '<p>Đối với mục tiêu affine đã chọn, mỗi vectơ $\\overrightarrow{B_0B_i}$ ($i = 1, 2, \\dots, n$) có tọa độ đối với cơ sở nền của $\\mathbb{V}^n$ là:</p>' +
          '$$\\overrightarrow{B_0B_i} = (b_{i1} - b_{01},\\ b_{i2} - b_{02},\\ \\dots,\\ b_{in} - b_{0n}).$$' +
          '<p>Do đó, $n$ vectơ này độc lập tuyến tính khi và chỉ khi định thức cấp $n$ lập từ tọa độ của chúng khác $0$:</p>' +
          '$$\\Delta_n = \\begin{vmatrix} b_{11}-b_{01} & b_{12}-b_{02} & \\dots & b_{1n}-b_{0n} \\\\ b_{21}-b_{01} & b_{22}-b_{02} & \\dots & b_{2n}-b_{0n} \\\\ \\dots & \\dots & \\dots & \\dots \\\\ b_{n1}-b_{01} & b_{n2}-b_{02} & \\dots & b_{nn}-b_{0n} \\end{vmatrix} \\neq 0.$$' +
          '<p>Bây giờ xét định thức cấp $n+1$ của đề bài:</p>' +
          '$$D = \\begin{vmatrix} b_{01} & \\dots & b_{0n} & 1 \\\\ b_{11} & \\dots & b_{1n} & 1 \\\\ \\dots & \\dots & \\dots & \\dots \\\\ b_{n1} & \\dots & b_{nn} & 1 \\end{vmatrix}.$$' +
          '<p>Thực hiện phép biến đổi sơ cấp theo hàng (không làm đổi giá trị định thức): lần lượt lấy hàng thứ $2, 3, \\dots, n+1$ trừ đi hàng thứ $1$ (hàng ứng với $B_0$), ta được:</p>' +
          '$$D = \\begin{vmatrix} b_{01} & \\dots & b_{0n} & 1 \\\\ b_{11}-b_{01} & \\dots & b_{1n}-b_{0n} & 0 \\\\ \\dots & \\dots & \\dots & \\dots \\\\ b_{n1}-b_{01} & \\dots & b_{nn}-b_{0n} & 0 \\end{vmatrix}.$$' +
          '<p>Khai triển định thức này theo cột cuối cùng (cột $n+1$), phần tử duy nhất khác $0$ nằm ở hàng $1$, cột $n+1$ có giá trị bằng $1$ và phần bù đại số là $(-1)^{1+(n+1)}\\Delta_n = (-1)^n \\Delta_n$. Vậy:</p>' +
          '$$D = (-1)^n \\Delta_n.$$' +
          '<p>Suy ra $D \\neq 0 \\iff \\Delta_n \\neq 0 \\iff$ hệ $n+1$ điểm $B_0, B_1, \\dots, B_n$ độc lập. (Điều phải chứng minh.)</p>'
      }
    ]
  },

  // =========================================================
  // ĐỀ 2: ĐỀ THI THỬ CHUẨN CẤU TRÚC #1
  // =========================================================
  {
    id: 'exam-mock-1',
    title: 'Đề thi thử chuẩn cấu trúc #1 — Đổi mục tiêu, Mặt kẻ & Đường vuông góc chung',
    badge: 'Đề luyện tập 1',
    durationMinutes: 90,
    source: 'Bộ đề chuẩn hóa theo Giáo trình Nguyễn Mộng Hy & cấu trúc ĐHSP TP.HCM',
    description: 'Đề thi thử 90 phút gồm 5 bài × 2 điểm: đổi mục tiêu afin & tâm tỉ cự, phân loại và tìm đường sinh thẳng mặt bậc hai, đường vuông góc chung trong $\\mathbb{E}^4$, chứng minh & khảo sát phép dời hình, siêu phẳng đẳng phương trong $\\mathbb{E}^n$.',
    problems: [
      {
        number: 1,
        points: 2,
        chapter: 1,
        topic: '§1.2 & §1.4 Đổi mục tiêu affine & Tâm tỉ cự',
        statement: '<p>Trong mặt phẳng affine $\\mathbb{A}^2$, cho hình bình hành $ABCD$ và điểm $G$ là trọng tâm của tam giác $BCD$.</p><p><strong>a)</strong> Tìm công thức đổi mục tiêu affine từ mục tiêu cũ $\\{A; B, D\\}$ sang mục tiêu mới $\\{G; C, B\\}$.</p><p><strong>b)</strong> Biết điểm $M$ có tọa độ $(2, -1)$ đối với mục tiêu $\\{A; B, D\\}$, hãy tìm tọa độ của $M$ đối với mục tiêu $\\{G; C, B\\}$. Bằng phương pháp tâm tỉ cự, chứng minh ba điểm $A, G, C$ thẳng hàng và tính tỉ số đơn $(GAC)$.</p>',
        hints: [
          'Trong mục tiêu $\\{A; B, D\\}$: $A(0,0), B(1,0), D(0,1), C(1,1)$. Tính tọa độ $G = \\frac{B+C+D}{3}$.',
          'Tính tọa độ các vectơ cơ sở mới $\\overrightarrow{GC}, \\overrightarrow{GB}$ để lập ma trận chuyển $C$ (cột của $C^*$ là tọa độ $\\overrightarrow{GC}, \\overrightarrow{GB}$), rồi áp dụng $[x] = C^*[x\'] + [a_0]$.',
          'Ở câu b), dùng tính chất kết hợp tâm tỉ cự cho $3\\overrightarrow{PG} = \\overrightarrow{PB} + \\overrightarrow{PC} + \\overrightarrow{PD}$ với $\\overrightarrow{PB} + \\overrightarrow{PD} = \\overrightarrow{PA} + \\overrightarrow{PC}$.'
        ],
        rubric: [
          { step: 'Xác định tọa độ $A, B, C, D$ và trọng tâm $G(\\frac{2}{3}, \\frac{2}{3})$ trong mục tiêu $\\{A; B, D\\}$', pts: 0.5 },
          { step: 'Lập đúng ma trận chuyển $C$ (và $C^*$) và viết công thức đổi mục tiêu $[x] = C^*[x\'] + [g]$ và ngược lại', pts: 0.75 },
          { step: 'Tính đúng tọa độ mới của $M$ là $(1, 3)$', pts: 0.25 },
          { step: 'Dùng tâm tỉ cự chứng minh $3\\overrightarrow{PG} = \\overrightarrow{PA} + 2\\overrightarrow{PC}$ (tức $\\overrightarrow{GA} = -2\\overrightarrow{GC}$) và tính $(GAC) = -2$', pts: 0.5 }
        ],
        solution: '<p><strong>a)</strong> Trong mục tiêu affine $\\{A; B, D\\}$, ta có $A(0,0)$, $B(1,0)$, $D(0,1)$ và vì $\\overrightarrow{AC} = \\overrightarrow{AB} + \\overrightarrow{AD}$ nên $C(1,1)$.</p>' +
          '<p>Trọng tâm $G$ của tam giác $BCD$ có tọa độ: $G = \\left(\\frac{1+1+0}{3}, \\frac{0+1+1}{3}\\right) = \\left(\\frac{2}{3}, \\frac{2}{3}\\right)$.</p>' +
          '<p>Cơ sở nền của mục tiêu mới $\\{G; C, B\\}$ gồm hai vectơ có tọa độ đối với cơ sở cũ $\\{\\overrightarrow{AB}, \\overrightarrow{AD}\\}$ là:</p>' +
          '$$\\overrightarrow{GC} = \\left(1 - \\frac{2}{3},\\ 1 - \\frac{2}{3}\\right) = \\left(\\frac{1}{3},\\ \\frac{1}{3}\\right), \\qquad \\overrightarrow{GB} = \\left(1 - \\frac{2}{3},\\ 0 - \\frac{2}{3}\\right) = \\left(\\frac{1}{3},\\ -\\frac{2}{3}\\right).$$' +
          '<p>Ma trận chuyển $C$ từ cơ sở cũ sang cơ sở mới có các hàng là $\\overrightarrow{GC}, \\overrightarrow{GB}$, suy ra $C^* = \\begin{pmatrix} 1/3 & 1/3 \\\\ 1/3 & -2/3 \\end{pmatrix}$.</p>' +
          '<p>Áp dụng công thức $[x] = C^*[x\'] + [a_0]$, ta có công thức đổi mục tiêu từ $\\{A; B, D\\}$ sang $\\{G; C, B\\}$:</p>' +
          '$$\\begin{cases} x_1 = \\frac{1}{3}x\'_1 + \\frac{1}{3}x\'_2 + \\frac{2}{3} \\\\ x_2 = \\frac{1}{3}x\'_1 - \\frac{2}{3}x\'_2 + \\frac{2}{3} \\end{cases} \\iff \\begin{cases} x\'_1 = 2x_1 + x_2 - 2 \\\\ x\'_2 = x_1 - x_2. \\end{cases}$$' +
          '<p><strong>b)</strong> Thay $M(x_1, x_2) = (2, -1)$ vào công thức trên: $x\'_1 = 2(2) + (-1) - 2 = 1$ và $x\'_2 = 2 - (-1) = 3$. Vậy tọa độ của $M$ đối với mục tiêu $\\{G; C, B\\}$ là $(1, 3)$.</p>' +
          '<p><em>Chứng minh thẳng hàng bằng tâm tỉ cự:</em> Vì $G$ là trọng tâm $\\triangle BCD$ nên với mọi điểm $P \\in \\mathbb{A}^2$:</p>' +
          '$$\\overrightarrow{PB} + \\overrightarrow{PC} + \\overrightarrow{PD} = 3\\overrightarrow{PG}.$$' +
          '<p>Mặt khác, $ABCD$ là hình bình hành nên $\\overrightarrow{PB} + \\overrightarrow{PD} = \\overrightarrow{PA} + \\overrightarrow{PC}$ (vì $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff \\overrightarrow{PB}-\\overrightarrow{PA} = \\overrightarrow{PC}-\\overrightarrow{PD}$). Suy ra:</p>' +
          '$$\\overrightarrow{PA} + 2\\overrightarrow{PC} = 3\\overrightarrow{PG}.$$' +
          '<p>Chọn $P \\equiv G$, ta được $\\overrightarrow{GA} + 2\\overrightarrow{GC} = \\vec{0} \\iff \\overrightarrow{GA} = -2\\overrightarrow{GC}$. Do đó ba điểm $A, G, C$ thẳng hàng và tỉ số đơn $(GAC) = -2$.</p>'
      },
      {
        number: 2,
        points: 2,
        chapter: 1,
        topic: '§1.8 Tâm, Phân loại affine & Đường sinh mặt kẻ bậc hai',
        statement: '<p>Trong không gian affine $\\mathbb{A}^3$ với mục tiêu đã chọn, cho mặt bậc hai $(S)$ có phương trình: $$x_1^2 + 2x_2^2 - x_3^2 + 2x_1x_2 - 2x_1 - 4x_2 + 2x_3 = 0.$$</p><p><strong>a)</strong> Tìm tâm của $(S)$ và đưa phương trình $(S)$ về dạng chuẩn tắc affine để phân loại $(S)$.</p><p><strong>b)</strong> Viết phương trình hai họ đường sinh thẳng của $(S)$ và tìm phương trình hai đường sinh thẳng của $(S)$ đi qua điểm $M_0(0, 2, 2)$.</p>',
        hints: [
          'Câu a): Lập ma trận đối xứng $A$ và cột $[a]$, giải $A[x] + [a] = 0$ để tìm tâm $I$. Hoặc tách bình phương trực tiếp: $(x_1+x_2-1)^2 + (x_2-1)^2 - (x_3-1)^2 = 1$.',
          'Câu b): Kiểm tra $M_0(0,2,2) \\in (S)$. Từ $(x_1+x_2-1)^2 - (x_3-1)^2 = 1 - (x_2-1)^2$, phân tích thành tích hai thừa số bậc nhất ở mỗi vế để lập hai họ đường sinh $(d)$ và $(d\')$.'
        ],
        rubric: [
          { step: 'Giải đúng hệ $A[x]+[a]=0$ tìm tâm $I(0, 1, 1)$', pts: 0.5 },
          { step: 'Đổi mục tiêu về dạng chuẩn tắc $X_1^2 + X_2^2 - X_3^2 = 1$ (hoặc $-X_3^2+X_1^2+X_2^2=1$) và gọi đúng tên: mặt hypeboloit một tầng', pts: 0.5 },
          { step: 'Phân tích $(x_1+x_2+x_3-2)(x_1+x_2-x_3) = (2-x_2)x_2$ và viết đúng 2 họ đường sinh $(d), (d\')$', pts: 0.5 },
          { step: 'Thay $M_0(0,2,2)$ tìm đúng hai đường sinh: $d_0: \\{x_2=2,\\ x_1-x_3+2=0\\}$ và $d\'_0: \\{x_1+x_3-2=0,\\ x_1+2x_2-x_3-2=0\\}$', pts: 0.5 }
        ],
        solution: '<p><strong>a)</strong> Viết phương trình của $(S)$ dưới dạng $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$ với:</p>' +
          '$$A = \\begin{pmatrix} 1 & 1 & 0 \\\\ 1 & 2 & 0 \\\\ 0 & 0 & -1 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} -1 \\\\ -2 \\\\ 1 \\end{pmatrix}, \\qquad a_0 = 0.$$' +
          '<p>Vì $\\det A = -1(2 - 1) = -1 \\neq 0$ nên $(S)$ có tâm duy nhất $I$ là nghiệm của $A[x] + [a] = 0$:</p>' +
          '$$\\begin{cases} x_1 + x_2 - 1 = 0 \\\\ x_1 + 2x_2 - 2 = 0 \\\\ -x_3 + 1 = 0 \\end{cases} \\iff \\begin{cases} x_1 = 0 \\\\ x_2 = 1 \\\\ x_3 = 1. \\end{cases}$$' +
          '<p>Vậy tâm của $(S)$ là $I(0, 1, 1)$. Nhóm các bình phương trong phương trình $(S)$, ta có:</p>' +
          '$$(x_1^2 + 2x_1x_2 + x_2^2 - 2x_1 - 2x_2 + 1) + (x_2^2 - 2x_2 + 1) - (x_3^2 - 2x_3 + 1) = 1$$' +
          '$$\\iff (x_1 + x_2 - 1)^2 + (x_2 - 1)^2 - (x_3 - 1)^2 = 1.$$' +
          '<p>Đặt phép đổi mục tiêu affine $\\begin{cases} X_1 = x_1 + x_2 - 1 \\\\ X_2 = x_2 - 1 \\\\ X_3 = x_3 - 1 \\end{cases}$ (định thức ma trận chuyển khác $0$), phương trình chuẩn tắc affine của $(S)$ là:</p>' +
          '$$-X_3^2 + X_1^2 + X_2^2 = 1.$$' +
          '<p>Vậy $(S)$ là <strong>mặt hypeboloit một tầng</strong>.</p>' +
          '<p><strong>b)</strong> Kiểm tra $M_0(0, 2, 2)$: $0 + 2(4) - 4 + 0 - 0 - 8 + 4 = 0$, nên $M_0 \\in (S)$.</p>' +
          '<p>Viết lại phương trình $(S)$ ở dạng tích:</p>' +
          '$$(x_1 + x_2 - 1)^2 - (x_3 - 1)^2 = 1 - (x_2 - 1)^2 \\iff (x_1 + x_2 + x_3 - 2)(x_1 + x_2 - x_3) = (2 - x_2)x_2.$$' +
          '<p>Hai họ đường sinh thẳng của $(S)$ là (với $(p,q) \\neq (0,0)$ và $(p\',q\') \\neq (0,0)$):</p>' +
          '$$d:\\ \\begin{cases} p(x_1+x_2+x_3-2) = q(2-x_2) \\\\ q(x_1+x_2-x_3) = p x_2, \\end{cases} \\qquad d\':\\ \\begin{cases} p\'(x_1+x_2+x_3-2) = q\' x_2 \\\\ q\'(x_1+x_2-x_3) = p\'(2-x_2). \\end{cases}$$' +
          '<p>Thay tọa độ $M_0(0, 2, 2)$ vào họ $d$: $\\begin{cases} 2p = 0\\cdot q \\\\ 0\\cdot q = 2p \\end{cases} \\implies p = 0$, chọn $(p, q) = (0, 1)$. Ta được đường sinh thứ nhất:</p>' +
          '$$d_0:\\ \\begin{cases} x_2 = 2 \\\\ x_1 + x_2 - x_3 = 0 \\end{cases} \\iff \\begin{cases} x_2 = 2 \\\\ x_1 - x_3 + 2 = 0. \\end{cases}$$' +
          '<p>Thay tọa độ $M_0(0, 2, 2)$ vào họ $d\'$: $\\begin{cases} 2p\' = 2q\' \\\\ 0 = 0 \\end{cases} \\implies$ chọn $(p\', q\') = (1, 1)$. Ta được đường sinh thứ hai:</p>' +
          '$$d\'_0:\\ \\begin{cases} x_1 + x_2 + x_3 - 2 = x_2 \\\\ x_1 + x_2 - x_3 = 2 - x_2 \\end{cases} \\iff \\begin{cases} x_1 + x_3 - 2 = 0 \\\\ x_1 + 2x_2 - x_3 - 2 = 0. \\end{cases}$$'
      },
      {
        number: 3,
        points: 2,
        chapter: 2,
        topic: '§2.4 Đường vuông góc chung & Khoảng cách hai phẳng chéo nhau trong $\\mathbb{E}^4$',
        statement: '<p>Trong không gian Euclid $\\mathbb{E}^4$ với mục tiêu trực chuẩn cho trước, cho mặt phẳng $(P)$ đi qua ba điểm $A_0(1,1,1,1)$, $A_1(2,1,1,2)$, $A_2(1,2,2,1)$ và đường thẳng $(d)$ đi qua $B_0(3,1,1,-1)$ có vectơ chỉ phương $\\vec{v} = (1,1,-1,-1)$.</p><p><strong>a)</strong> Chứng minh $(P)$ và $(d)$ chéo nhau hoàn toàn.</p><p><strong>b)</strong> Viết phương trình tham số đường vuông góc chung $\\Delta$ của $(P)$ và $(d)$, từ đó tính khoảng cách $d(P, d)$.</p>',
        hints: [
          'Câu a): Tính $\\vec{u}_1 = \\overrightarrow{A_0A_1} = (1,0,0,1)$ và $\\vec{u}_2 = \\overrightarrow{A_0A_2} = (0,1,1,0)$. Chứng minh $\\{\\vec{u}_1, \\vec{u}_2, \\vec{v}\\}$ độc lập tuyến tính (suy ra $\\vec{P} \\cap \\vec{d} = \\{\\vec{0}\\}$) và $(P) \\cap (d) = \\emptyset$.',
          'Câu b): Gọi $I \\in P$ ($\\overrightarrow{A_0I} = s\\vec{u}_1 + t\\vec{u}_2$) và $J \\in d$ ($\\overrightarrow{B_0J} = u\\vec{v}$). Giải hệ điều kiện trực giao $\\overrightarrow{IJ}\\cdot\\vec{u}_1 = 0$, $\\overrightarrow{IJ}\\cdot\\vec{u}_2 = 0$, $\\overrightarrow{IJ}\\cdot\\vec{v} = 0$.',
          'Kiểm tra kết quả: $s = 0, t = 0, u = -1$, được $I(1,1,1,1)$, $J(2,0,2,0)$ và $d(P, d) = |\\overrightarrow{IJ}| = 2$.'
        ],
        rubric: [
          { step: 'Chứng minh $\\{\\vec{u}_1, \\vec{u}_2, \\vec{v}\\}$ độc lập tuyến tính, suy ra $\\vec{P} \\cap \\vec{d} = \\{\\vec{0}\\}$', pts: 0.5 },
          { step: 'Chứng minh $(P) \\cap (d) = \\emptyset$ và kết luận $(P), (d)$ chéo nhau hoàn toàn', pts: 0.5 },
          { step: 'Thiết lập và giải đúng hệ trực giao tìm $I(1,1,1,1) \\in P$ và $J(2,0,2,0) \\in d$', pts: 0.5 },
          { step: 'Viết phương trình tham số đường vuông góc chung $\\Delta$ qua $I, J$ và tính đúng $d(P, d) = 2$', pts: 0.5 }
        ],
        solution: '<p><strong>a)</strong> Phương $\\vec{P}$ của mặt phẳng $(P)$ được sinh bởi hai vectơ $\\vec{u}_1 = \\overrightarrow{A_0A_1} = (1, 0, 0, 1)$ và $\\vec{u}_2 = \\overrightarrow{A_0A_2} = (0, 1, 1, 0)$ (độc lập tuyến tính). Phương $\\vec{d}$ được sinh bởi $\\vec{v} = (1, 1, -1, -1)$.</p>' +
          '<p>Xét định thức con cấp $3$ của ma trận gồm $3$ hàng $\\vec{u}_1, \\vec{u}_2, \\vec{v}$ trên $3$ cột đầu:</p>' +
          '$$\\begin{vmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 1 & -1 \\end{vmatrix} = 1(-1 - 1) = -2 \\neq 0.$$' +
          '<p>Vậy $\\vec{u}_1, \\vec{u}_2, \\vec{v}$ độc lập tuyến tính, suy ra $\\vec{P} \\cap \\vec{d} = \\{\\vec{0}\\}$.</p>' +
          '<p>Phương trình tham số của $(P)$ là $(1+s,\\ 1+t,\\ 1+t,\\ 1+s)$ ($s, t \\in \\mathbb{R}$) và của $(d)$ là $(3+u,\\ 1+u,\\ 1-u,\\ -1-u)$ ($u \\in \\mathbb{R}$). Giả sử tồn tại giao điểm chung:</p>' +
          '$$\\begin{cases} 1+s = 3+u \\\\ 1+t = 1+u \\\\ 1+t = 1-u \\\\ 1+s = -1-u. \\end{cases}$$' +
          '<p>Từ hai phương trình giữa suy ra $u = -u \\implies u = 0$, nhưng khi đó phương trình thứ nhất cho $1+s=3$ còn phương trình thứ tư cho $1+s=-1$ (vô lí). Vậy $(P) \\cap (d) = \\emptyset$.</p>' +
          '<p>Do $(P) \\cap (d) = \\emptyset$ và $\\vec{P} \\cap \\vec{d} = \\{\\vec{0}\\}$, mặt phẳng $(P)$ và đường thẳng $(d)$ chéo nhau hoàn toàn.</p>' +
          '<p><strong>b)</strong> Gọi $I(1+s, 1+t, 1+t, 1+s) \\in (P)$ và $J(3+u, 1+u, 1-u, -1-u) \\in (d)$ là hai chân đường vuông góc chung $\\Delta$ của $(P)$ và $(d)$. Ta có:</p>' +
          '$$\\overrightarrow{IJ} = (2+u-s,\\ u-t,\\ -u-t,\\ -2-u-s).$$' +
          '<p>Điều kiện $\\overrightarrow{IJ} \\perp \\vec{P}$ và $\\overrightarrow{IJ} \\perp \\vec{d}$ tương đương với hệ:</p>' +
          '$$\\begin{cases} \\overrightarrow{IJ}\\cdot\\vec{u}_1 = (2+u-s) + (-2-u-s) = -2s = 0 \\\\ \\overrightarrow{IJ}\\cdot\\vec{u}_2 = (u-t) + (-u-t) = -2t = 0 \\\\ \\overrightarrow{IJ}\\cdot\\vec{v} = (2+u-s) + (u-t) - (-u-t) - (-2-u-s) = 4 + 4u = 0 \\end{cases} \\iff \\begin{cases} s = 0 \\\\ t = 0 \\\\ u = -1. \\end{cases}$$' +
          '<p>Suy ra $I(1, 1, 1, 1)$ và $J(2, 0, 2, 0)$, với $\\overrightarrow{IJ} = (1, -1, 1, -1)$.</p>' +
          '<p>Phương trình tham số đường vuông góc chung $\\Delta$ đi qua $I$ nhận $\\overrightarrow{IJ}$ làm vectơ chỉ phương là:</p>' +
          '$$\\Delta:\\ \\begin{cases} x_1 = 1 + k \\\\ x_2 = 1 - k \\\\ x_3 = 1 + k \\\\ x_4 = 1 - k \\end{cases} \\quad (k \\in \\mathbb{R}).$$' +
          '<p>Khoảng cách giữa $(P)$ và $(d)$ là:</p>' +
          '$$d(P, d) = d(I, J) = |\\overrightarrow{IJ}| = \\sqrt{1^2 + (-1)^2 + 1^2 + (-1)^2} = 2.$$'
      },
      {
        number: 4,
        points: 2,
        chapter: 2,
        topic: '§2.6 Phương trình & Phân loại phép dời hình',
        statement: '<p><strong>a)</strong> Phát biểu và chứng minh định lí về dạng phương trình của phép dời hình trong không gian Euclid $\\mathbb{E}^n$ đối với một mục tiêu trực chuẩn cho trước.</p><p><strong>b)</strong> Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, cho phép biến đổi $f$ có phương trình: $$\\begin{cases} x\'_1 = \\frac{1}{2}x_1 - \\frac{\\sqrt{3}}{2}x_2 + 1 \\\\ x\'_2 = \\frac{\\sqrt{3}}{2}x_1 + \\frac{1}{2}x_2 + \\sqrt{3}. \\end{cases}$$ Chứng minh $f$ là một phép dời hình loại 1, tìm điểm kép và xác định bản chất hình học của $f$.</p>',
        hints: [
          'Câu a): Phương trình phép biến đổi afin là $[x\'] = A[x] + [b]$, trong đó $A$ là ma trận của $\\varphi$ đối với cơ sở trực chuẩn. Chứng minh $\\varphi$ trực giao $\\iff A^*A = I_n$.',
          'Câu b): Kiểm tra $A^*A = I_2$ và $\\det A = 1$.',
          'Giải hệ $x\'_1 = x_1, x\'_2 = x_2$ để tìm điểm kép $I(-1, \\sqrt{3})$, suy ra $f$ là phép quay tâm $I$ góc $\\varphi = \\frac{\\pi}{3}$.'
        ],
        rubric: [
          { step: 'Câu a): Phát biểu đúng định lí: $f$ là phép dời hình $\\iff [x\'] = A[x] + [b]$ với $A$ trực giao ($A^*A = I_n$)', pts: 0.5 },
          { step: 'Câu a): Chứng minh chiều thuận và đảo dựa trên $\\varphi(\\vec{e}_i)\\cdot\\varphi(\\vec{e}_j) = \\delta_{ij}$', pts: 0.5 },
          { step: 'Câu b): Kiểm tra $A^*A = I_2$ và $\\det A = 1$, kết luận phép dời hình loại 1', pts: 0.5 },
          { step: 'Câu b): Tìm đúng điểm kép $I(-1, \\sqrt{3})$ và kết luận phép quay tâm $I$, góc quay $\\frac{\\pi}{3}$', pts: 0.5 }
        ],
        solution: '<p><strong>a) Định lí:</strong> Trong $\\mathbb{E}^n$ đối với một mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ cho trước, phép biến đổi $f : \\mathbb{E}^n \\to \\mathbb{E}^n$ là một phép dời hình khi và chỉ khi phương trình của $f$ có dạng $[x\'] = A[x] + [b]$, trong đó $A$ là ma trận vuông cấp $n$ trực giao (tức $A^* A = I_n$).</p>' +
          '<p><em>Chứng minh:</em> Mọi phép dời hình đều là phép biến đổi afin nên có phương trình $[x\'] = A[x] + [b]$ ($\\det A \\neq 0$), trong đó $A$ là ma trận của phép biến đổi tuyến tính liên kết $\\varphi$ đối với cơ sở trực chuẩn $\\{\\vec{e}_i\\}$ (cột thứ $j$ của $A$ là tọa độ $\\varphi(\\vec{e}_j)$).</p>' +
          '<p>Vì $\\{\\vec{e}_i\\}$ là cơ sở trực chuẩn nên $\\varphi$ là phép biến đổi tuyến tính trực giao $\\iff \\varphi(\\vec{e}_i)\\cdot\\varphi(\\vec{e}_j) = \\vec{e}_i\\cdot\\vec{e}_j = \\delta_{ij}$ với mọi $i,j \\iff$ cột $i$ và cột $j$ của $A$ trực chuẩn với nhau $\\iff A^* A = I_n$, tức $A$ là ma trận trực giao.</p>' +
          '<p><strong>b)</strong> Phương trình của $f$ viết dưới dạng $[x\'] = A[x] + [b]$ với $A = \\begin{pmatrix} 1/2 & -\\sqrt{3}/2 \\\\ \\sqrt{3}/2 & 1/2 \\end{pmatrix}$ và $[b] = \\begin{pmatrix} 1 \\\\ \\sqrt{3} \\end{pmatrix}$.</p>' +
          '<p>Ta có:</p>' +
          '$$A^* A = \\begin{pmatrix} 1/2 & \\sqrt{3}/2 \\\\ -\\sqrt{3}/2 & 1/2 \\end{pmatrix} \\begin{pmatrix} 1/2 & -\\sqrt{3}/2 \\\\ \\sqrt{3}/2 & 1/2 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I_2, \\qquad \\det A = \\frac{1}{4} + \\frac{3}{4} = 1.$$' +
          '<p>Vậy $f$ là một phép dời hình loại 1 (phép dời hình thuận) trong $\\mathbb{E}^2$.</p>' +
          '<p><em>Tìm điểm kép:</em> Điểm $I(x_1, x_2)$ là điểm kép khi và chỉ khi:</p>' +
          '$$\\begin{cases} \\frac{1}{2}x_1 - \\frac{\\sqrt{3}}{2}x_2 + 1 = x_1 \\\\ \\frac{\\sqrt{3}}{2}x_1 + \\frac{1}{2}x_2 + \\sqrt{3} = x_2 \\end{cases} \\iff \\begin{cases} x_1 + \\sqrt{3}x_2 = 2 \\\\ -\\sqrt{3}x_1 + x_2 = 2\\sqrt{3} \\end{cases} \\iff \\begin{cases} x_1 = -1 \\\\ x_2 = \\sqrt{3}. \\end{cases}$$' +
          '<p>Vậy $f$ có điểm kép duy nhất $I(-1, \\sqrt{3})$. Nhận thấy $A = \\begin{pmatrix} \\cos\\frac{\\pi}{3} & -\\sin\\frac{\\pi}{3} \\\\ \\sin\\frac{\\pi}{3} & \\cos\\frac{\\pi}{3} \\end{pmatrix}$, nên về bản chất hình học, $f$ là <strong>phép quay tâm $I(-1, \\sqrt{3})$ với góc quay $\\varphi = \\frac{\\pi}{3}$</strong> (theo chiều dương của mục tiêu trực chuẩn).</p>'
      },
      {
        number: 5,
        points: 2,
        chapter: 2,
        topic: '§2.10 Phương tích & Siêu phẳng đẳng phương',
        statement: '<p>Trong không gian Euclid $\\mathbb{E}^n$ ($n \\ge 2$) với mục tiêu trực chuẩn cho trước, xét hai siêu cầu không đồng tâm $(S_1)$ và $(S_2)$.</p><p><strong>a)</strong> Chứng minh rằng tập hợp tất cả các điểm $M \\in \\mathbb{E}^n$ có cùng phương tích đối với $(S_1)$ và $(S_2)$ là một siêu phẳng (gọi là siêu phẳng đẳng phương) và siêu phẳng này vuông góc với đường thẳng nối hai tâm.</p><p><strong>b)</strong> Áp dụng trong $\\mathbb{E}^3$: Cho $(S_1): x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 - 6x_3 + 5 = 0$ và $(S_2): x_1^2 + x_2^2 + x_3^2 + 2x_1 - 2x_3 - 7 = 0$. Viết phương trình mặt phẳng đẳng phương $(P)$ của $(S_1)$ và $(S_2)$, sau đó tính khoảng cách từ tâm $I_1$ của $(S_1)$ đến $(P)$.</p>',
        hints: [
          'Câu a): Viết $f_1(x) = [x]^*[x] + 2[a]^*[x] + a_0 = 0$ và $f_2(x) = [x]^*[x] + 2[b]^*[x] + b_0 = 0$. Điểm $M$ có cùng phương tích $\\iff f_1(x) = f_2(x)$.',
          'Để ý tâm $I_1(-a_1,\\dots,-a_n)$, $I_2(-b_1,\\dots,-b_n)$, suy ra vectơ pháp tuyến của siêu phẳng đẳng phương chính là $\\overrightarrow{I_2I_1}$ (hoặc $\\overrightarrow{I_1I_2}$).',
          'Câu b): Trừ hai phương trình ra $(P): x_1 - x_2 + x_3 - 3 = 0$, tâm $I_1(1, -2, 3)$, tính $d(I_1, P) = \\sqrt{3}$.'
        ],
        rubric: [
          { step: 'Câu a): Thiết lập phương trình $f_1(x) - f_2(x) = 2([a]-[b])^*[x] + a_0 - b_0 = 0$', pts: 0.5 },
          { step: 'Câu a): Giải thích $I_1 \\neq I_2 \\implies [a]-[b] \\neq [0]$ nên là siêu phẳng, và VTPT $\\vec{n} = \\overrightarrow{I_2I_1}$ vuông góc với đường nối tâm', pts: 0.5 },
          { step: 'Câu b): Tìm đúng phương trình mặt phẳng đẳng phương $(P): x_1 - x_2 + x_3 - 3 = 0$', pts: 0.5 },
          { step: 'Câu b): Tìm đúng tâm $I_1(1, -2, 3)$ và tính đúng $d(I_1, P) = \\sqrt{3}$', pts: 0.5 }
        ],
        solution: '<p><strong>a)</strong> Đối với mục tiêu trực chuẩn đã chọn, hai siêu cầu $(S_1)$ và $(S_2)$ có phương trình:</p>' +
          '$$f_1(x) = \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n a_i x_i + a_0 = 0, \\qquad f_2(x) = \\sum_{i=1}^n x_i^2 + 2\\sum_{i=1}^n b_i x_i + b_0 = 0.$$' +
          '<p>Tâm của $(S_1)$ và $(S_2)$ lần lượt là $I_1(-a_1, \\dots, -a_n)$ và $I_2(-b_1, \\dots, -b_n)$.</p>' +
          '<p>Điểm $M(x_1, \\dots, x_n)$ có cùng phương tích đối với $(S_1)$ và $(S_2)$ khi và chỉ khi $\\mathscr{P}(M)/(S_1) = \\mathscr{P}(M)/(S_2)$, tức $f_1(x) = f_2(x)$, hay:</p>' +
          '$$2\\sum_{i=1}^n (a_i - b_i)x_i + (a_0 - b_0) = 0.$$' +
          '<p>Vì $(S_1)$ và $(S_2)$ không đồng tâm nên $I_1 \\neq I_2$, suy ra các hệ số $a_i - b_i$ không đồng thời bằng $0$. Do đó phương trình trên xác định một siêu phẳng $(P)$ trong $\\mathbb{E}^n$ (siêu phẳng đẳng phương).</p>' +
          '<p>Vectơ pháp tuyến của $(P)$ là $\\vec{n} = (a_1 - b_1, \\dots, a_n - b_n) = \\overrightarrow{I_2I_1}$ cùng phương với đường thẳng nối hai tâm $I_1I_2$, nên siêu phẳng đẳng phương $(P)$ vuông góc với đường thẳng $I_1I_2$.</p>' +
          '<p><strong>b)</strong> Phương trình mặt phẳng đẳng phương $(P)$ của $(S_1)$ và $(S_2)$ thu được bằng cách trừ từng vế hai phương trình:</p>' +
          '$$(-2x_1 + 4x_2 - 6x_3 + 5) - (2x_1 - 2x_3 - 7) = 0 \\iff -4x_1 + 4x_2 - 4x_3 + 12 = 0 \\iff x_1 - x_2 + x_3 - 3 = 0.$$' +
          '<p>Tâm của mặt cầu $(S_1)$ là $I_1(1, -2, 3)$ (có bán kính $R_1 = \\sqrt{1+4+9-5} = 3$). Khoảng cách từ $I_1$ đến mặt phẳng $(P)$ là:</p>' +
          '$$d(I_1, P) = \\frac{|1 - (-2) + 3 - 3|}{\\sqrt{1^2 + (-1)^2 + 1^2}} = \\frac{3}{\\sqrt{3}} = \\sqrt{3}.$$'
      }
    ]
  },

  // =========================================================
  // ĐỀ 3: ĐỀ THI THỬ CHUẨN CẤU TRÚC #2
  // =========================================================
  {
    id: 'exam-mock-2',
    title: 'Đề thi thử chuẩn cấu trúc #2 — Định lý Céva, Góc, Đồng dạng & Chính tắc Ơclit',
    badge: 'Đề luyện tập 2',
    durationMinutes: 90,
    source: 'Bộ đề chuẩn hóa theo Giáo trình Nguyễn Mộng Hy & cấu trúc ĐHSP TP.HCM',
    description: 'Đề thi thử 90 phút gồm 5 bài × 2 điểm: định lý số chiều tổng-giao & vị trí tương đối trong $\\mathbb{A}^4$, chứng minh định lý Céva, góc & hình chiếu trong $\\mathbb{E}^4$, khảo sát phép đồng dạng và đưa mặt bậc hai về dạng chính tắc Ơclit.',
    problems: [
      {
        number: 1,
        points: 2,
        chapter: 1,
        topic: '§1.3 Vị trí tương đối & Định lý số chiều tổng-giao',
        statement: '<p><strong>a)</strong> Trong không gian affine $\\mathbb{A}^n$, phát biểu và chứng minh định lí về số chiều của tổng $\\alpha + \\beta$ của hai phẳng $\\alpha$ và $\\beta$ trong trường hợp $\\alpha \\cap \\beta = \\emptyset$.</p><p><strong>b)</strong> Trong $\\mathbb{A}^4$ với mục tiêu đã chọn, xét vị trí tương đối của hai mặt phẳng $(P)$ và $(Q)$ và tính $\\dim(P+Q)$, biết: $$(P): \\begin{cases} x_1 + x_2 - x_3 + x_4 = 2 \\\\ 2x_1 - x_2 + x_3 - x_4 = 1, \\end{cases} \\qquad (Q): \\begin{cases} x_1 + x_2 - x_3 + x_4 = 5 \\\\ x_1 + 2x_2 + x_3 = 1. \\end{cases}$$</p>',
        hints: [
          'Câu a): Khi $\\alpha \\cap \\beta = \\emptyset$, lấy $A \\in \\alpha, B \\in \\beta$ thì $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$. Chứng minh phẳng $\\gamma$ qua $A$ có phương $(\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\text{span}(\\overrightarrow{AB})$ chính là $\\alpha + \\beta$.',
          'Câu b): So sánh phương trình thứ nhất của $(P)$ và $(Q)$ để suy ra ngay $(P) \\cap (Q) = \\emptyset$.',
          'Tìm giao của hai phương $\\vec{P} \\cap \\vec{Q}$ bằng cách giải hệ thuần nhất gồm cả $4$ phương trình để tính $r = \\dim(\\vec{P} \\cap \\vec{Q}) = 1$.'
        ],
        rubric: [
          { step: 'Câu a): Phát biểu đúng $\\dim(\\alpha+\\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha}\\cap\\vec{\\beta}) + 1$ khi $\\alpha \\cap \\beta = \\emptyset$', pts: 0.25 },
          { step: 'Câu a): Chứng minh $\\overrightarrow{AB} \\notin \\vec{\\alpha}+\\vec{\\beta}$ và dựng $\\gamma$ là phẳng bé nhất chứa $\\alpha, \\beta$ để suy ra công thức số chiều', pts: 0.75 },
          { step: 'Câu b): Chỉ ra $(P) \\cap (Q) = \\emptyset$ và tìm đúng $\\dim(\\vec{P} \\cap \\vec{Q}) = 1$ (cơ sở $(0, 1, -2, -3)$)', pts: 0.5 },
          { step: 'Câu b): Kết luận $(P), (Q)$ chéo nhau không hoàn toàn và $\\dim(P+Q) = 2 + 2 - 1 + 1 = 4$', pts: 0.5 }
        ],
        solution: '<p><strong>a) Định lí:</strong> Trong $\\mathbb{A}^n$, cho hai phẳng $\\alpha, \\beta$ lần lượt có phương $\\vec{\\alpha}, \\vec{\\beta}$. Nếu $\\alpha \\cap \\beta = \\emptyset$ thì $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$.</p>' +
          '<p><em>Chứng minh:</em> Vì $\\alpha \\cap \\beta = \\emptyset$, lấy $A \\in \\alpha$ và $B \\in \\beta$ bất kì thì $\\overrightarrow{AB} \\notin \\vec{\\alpha} + \\vec{\\beta}$ (nếu trái lại $\\overrightarrow{AB} = \\vec{u} + \\vec{v}$ với $\\vec{u} \\in \\vec{\\alpha}, \\vec{v} \\in \\vec{\\beta}$ thì điểm $M$ thỏa $\\overrightarrow{AM} = \\vec{u}$ thuộc cả $\\alpha$ và $\\beta$, vô lí). Gọi $\\vec{\\delta} = \\text{span}(\\overrightarrow{AB})$ ($\\dim\\vec{\\delta} = 1$).</p>' +
          '<p>Xét phẳng $\\gamma$ đi qua $A$ có phương $\\vec{\\gamma} = (\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\vec{\\delta}$. Ta thấy $\\alpha \\subset \\gamma$ (vì $A \\in \\gamma, \\vec{\\alpha} \\subset \\vec{\\gamma}$) và $\\beta \\subset \\gamma$ (vì $B \\in \\gamma$ do $\\overrightarrow{AB} \\in \\vec{\\delta} \\subset \\vec{\\gamma}$ và $\\vec{\\beta} \\subset \\vec{\\gamma}$). Mọi phẳng $\\gamma\'$ chứa $\\alpha$ và $\\beta$ đều chứa $A, B$ và có phương chứa $\\vec{\\alpha}, \\vec{\\beta}, \\overrightarrow{AB}$, suy ra $\\gamma \\subset \\gamma\'$. Do đó $\\gamma = \\alpha + \\beta$.</p>' +
          '<p>Áp dụng công thức Grassmann cho không gian vectơ:</p>' +
          '$$\\dim(\\alpha + \\beta) = \\dim\\vec{\\gamma} = \\dim(\\vec{\\alpha} + \\vec{\\beta}) + \\dim\\vec{\\delta} = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1.$$' +
          '<p><strong>b)</strong> Cả hai hệ phương trình của $(P)$ và $(Q)$ đều có hạng $2$, nên $\\dim P = \\dim Q = 4 - 2 = 2$ (hai $2$-phẳng).</p>' +
          '<p>Nhận thấy phương trình đầu của $(P)$ là $x_1+x_2-x_3+x_4 = 2$ còn của $(Q)$ là $x_1+x_2-x_3+x_4 = 5$, mâu thuẫn nhau nên $(P) \\cap (Q) = \\emptyset$.</p>' +
          '<p>Tìm giao hai phương $\\vec{P} \\cap \\vec{Q}$: vectơ $\\vec{x} = (x_1, x_2, x_3, x_4) \\in \\vec{P} \\cap \\vec{Q}$ thỏa hệ thuần nhất:</p>' +
          '$$\\begin{cases} x_1 + x_2 - x_3 + x_4 = 0 \\\\ 2x_1 - x_2 + x_3 - x_4 = 0 \\\\ x_1 + 2x_2 + x_3 = 0. \\end{cases}$$' +
          '<p>Cộng hai phương trình đầu được $3x_1 = 0 \\implies x_1 = 0$. Thay vào phương trình thứ ba được $x_3 = -2x_2$. Thay vào phương trình đầu được $x_4 = x_3 - x_2 = -3x_2$. Vậy:</p>' +
          '$$\\vec{P} \\cap \\vec{Q} = \\text{span}\\{(0, 1, -2, -3)\\} \\implies r = \\dim(\\vec{P} \\cap \\vec{Q}) = 1.$$' +
          '<p>Vì $(P) \\cap (Q) = \\emptyset$ và $0 < r = 1 < p = q = 2$, hai mặt phẳng $(P)$ và $(Q)$ <strong>chéo nhau không hoàn toàn</strong>. Số chiều của phẳng tổng là:</p>' +
          '$$\\dim(P + Q) = 2 + 2 - 1 + 1 = 4 \\quad (\\text{tức } P + Q = \\mathbb{A}^4).$$'
      },
      {
        number: 2,
        points: 2,
        chapter: 1,
        topic: '§1.5 Định lí Céva trong mặt phẳng affine',
        statement: '<p>Trong mặt phẳng affine $\\mathbb{A}^2$, cho tam giác $ABC$ và các điểm $A\', B\', C\'$ lần lượt nằm trên các đường thẳng $BC, CA, AB$ (không trùng với các đỉnh $A, B, C$). Chứng minh rằng điều kiện cần và đủ để ba đường thẳng $AA\', BB\', CC\'$ đồng quy hoặc đôi một song song là: $$(A\'BC) \\cdot (B\'CA) \\cdot (C\'AB) = -1.$$</p>',
        hints: [
          'Chọn mục tiêu affine $\\{A; B, C\\}$ (tức $A(0,0), B(1,0), C(0,1)$).',
          'Đặt $a = (A\'BC), b = (B\'CA), c = (C\'AB)$. Từ $\\overrightarrow{A\'B} = a\\overrightarrow{A\'C}$, tìm tọa độ của $A\'( \\frac{1}{1-a}, \\frac{-a}{1-a} )$, tương tự cho $B\'(0, \\frac{1}{1-b})$ và $C\'(\\frac{-c}{1-c}, 0)$ (hoặc viết trực tiếp dưới dạng tâm tỉ cự).',
          'Viết phương trình tổng quát của ba đường thẳng $AA\', BB\', CC\'$ trong mục tiêu $\\{A; B, C\\}$ và xét điều kiện định thức của hệ 3 phương trình bằng $0$.'
        ],
        rubric: [
          { step: 'Chọn mục tiêu afin $\\{A; B, C\\}$ và biểu diễn đúng tọa độ của $A\', B\', C\'$ theo $a=(A\'BC), b=(B\'CA), c=(C\'AB)$', pts: 0.75 },
          { step: 'Lập đúng phương trình của ba đường thẳng $AA\', BB\', CC\'$', pts: 0.5 },
          { step: 'Chứng minh điều kiện đồng quy hoặc đôi một song song $\\iff$ định thức hệ số (hoặc hệ số mở rộng) dẫn đến $abc = -1$', pts: 0.75 }
        ],
        solution: '<p>Trong $\\mathbb{A}^2$, vì $A, B, C$ không thẳng hàng nên $\\{A; B, C\\}$ lập thành một mục tiêu affine. Đối với mục tiêu này: $A(0, 0)$, $B(1, 0)$, $C(0, 1)$.</p>' +
          '<p>Đặt $a = (A\'BC),\\ b = (B\'CA),\\ c = (C\'AB)$. Vì $A\', B\', C\'$ khác các đỉnh của tam giác nên $a, b, c \\notin \\{0, 1\\}$.</p>' +
          '<p>Từ định nghĩa tỉ số đơn $\\overrightarrow{A\'B} = a\\overrightarrow{A\'C}$, với điểm gốc $A$ ta có $\\overrightarrow{AB} - \\overrightarrow{AA\'} = a(\\overrightarrow{AC} - \\overrightarrow{AA\'}) \\implies \\overrightarrow{AA\'} = \\frac{1}{1-a}\\overrightarrow{AB} - \\frac{a}{1-a}\\overrightarrow{AC}$. Tương tự cho $B\'$ và $C\'$, ta có tọa độ của ba điểm là:</p>' +
          '$$A\'\\left(\\frac{1}{1-a},\\ \\frac{-a}{1-a}\\right), \\qquad B\'\\left(0,\\ \\frac{1}{1-b}\\right), \\qquad C\'\\left(\\frac{-c}{1-c},\\ 0\\right).$$' +
          '<p>Phương trình các đường thẳng $AA\', BB\', CC\'$ lần lượt là:</p>' +
          '<p>- Đường thẳng $AA\'$ đi qua $A(0,0)$ và $A\'$: $ax_1 + x_2 = 0$.</p>' +
          '<p>- Đường thẳng $BB\'$ đi qua $B(1,0)$ và $B\'(0, \\frac{1}{1-b})$: $x_1 + (1-b)x_2 = 1$.</p>' +
          '<p>- Đường thẳng $CC\'$ đi qua $C(0,1)$ và $C\'(\\frac{-c}{1-c}, 0)$: $(1-c)x_1 - cx_2 = -c$.</p>' +
          '<p>Xét hệ phương trình tìm giao điểm của $AA\'$ và $BB\'$: $\\begin{cases} ax_1 + x_2 = 0 \\\\ x_1 + (1-b)x_2 = 1. \\end{cases}$</p>' +
          '<p>Định thức chính của hệ là $D = a(1-b) - 1 = a - ab - 1$. Mặt khác, hướng của $CC\'$ là $(c, 1-c)$ và của $AA\'$ là $(1, -a)$, của $BB\'$ là $(1-b, -1)$.</p>' +
          '<p><strong>Trường hợp 1 ($D \\neq 0$):</strong> $AA\'$ cắt $BB\'$ tại $M\\left(\\frac{1}{1 - a + ab},\\ \\frac{-a}{1 - a + ab}\\right)$ (do $x_2 = -ax_1$ thay vào $x_1 + (1-b)x_2 = 1$ cho $x_1(1 - a + ab) = 1$). Ba đường thẳng đồng quy $\\iff M \\in CC\'$:</p>' +
          '$$(1-c)\\cdot\\frac{1}{1-a+ab} - c\\cdot\\frac{-a}{1-a+ab} = -c \\iff (1-c) + ac = -c(1 - a + ab)$$' +
          '$$\\iff 1 - c + ac = -c + ac - abc \\iff abc = -1.$$' +
          '<p><strong>Trường hợp 2 ($D = 0$, tức $1 - a + ab = 0$):</strong> Khi đó $AA\' \\parallel BB\'$ (chúng phân biệt vì $A(0,0) \\notin BB\'$). Đường thẳng $CC\'$ song song với $AA\'$ khi và chỉ khi hai vectơ chỉ phương $(1, -a)$ và $(c, 1-c)$ cùng phương, tức là $1 - c + ac = 0$. Kết hợp $1 - a + ab = 0 \\iff a(1-b) = 1$ và $c(a-1) = -1$: thay $a-1 = ab$ vào được $abc = -1$! Ngược lại nếu $abc = -1$ và $1 - a + ab = 0$, thì $a - 1 = ab \\implies c(a-1) = abc = -1 \\implies 1 - c + ac = 0$, nên $CC\' \\parallel AA\' \\parallel BB\'$.</p>' +
          '<p>Vậy ba đường thẳng $AA\', BB\', CC\'$ đồng quy hoặc đôi một song song khi và chỉ khi $(A\'BC)\\cdot(B\'CA)\\cdot(C\'AB) = -1$.</p>'
      },
      {
        number: 3,
        points: 2,
        chapter: 2,
        topic: '§2.4 & §2.5 Góc & Hình chiếu đường thẳng lên siêu phẳng trong $\\mathbb{E}^4$',
        statement: '<p>Trong không gian Euclid $\\mathbb{E}^4$ với mục tiêu trực chuẩn, cho siêu phẳng $(\\alpha): x_1 + x_2 - x_3 + x_4 - 2 = 0$ và đường thẳng $(d)$ đi qua điểm $A(1, 0, 2, -1)$ có vectơ chỉ phương $\\vec{u} = (1, 1, 1, 1)$.</p><p><strong>a)</strong> Tính góc $\\theta$ giữa đường thẳng $(d)$ và siêu phẳng $(\\alpha)$, và tìm tọa độ giao điểm $I$ của $(d)$ và $(\\alpha)$.</p><p><strong>b)</strong> Viết phương trình tham số hình chiếu vuông góc $(d\')$ của đường thẳng $(d)$ lên siêu phẳng $(\\alpha)$.</p>',
        hints: [
          'Câu a): Vectơ pháp tuyến của $(\\alpha)$ là $\\vec{n} = (1, 1, -1, 1)$. Dùng $\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$.',
          'Thay phương trình tham số $X(1+t, t, 2+t, -1+t)$ của $(d)$ vào $(\\alpha)$ để tìm $I(3, 2, 4, 1)$.',
          'Câu b): Tìm hình chiếu vuông góc $A\'$ của $A$ lên $(\\alpha)$ theo đường thẳng qua $A$ có VTCP $\\vec{n}$, được $A\'(2, 1, 1, 0)$. Đường thẳng $(d\')$ đi qua $A\'$ và $I$.'
        ],
        rubric: [
          { step: 'Tính đúng $\\vec{u}\\cdot\\vec{n} = 2$, $|\\vec{u}| = |\\vec{n}| = 2$, suy ra $\\sin\\theta = \\frac{1}{2}$ và $\\theta = \\frac{\\pi}{6}$', pts: 0.6 },
          { step: 'Tìm đúng giao điểm $I = (d) \\cap (\\alpha)$ là $I(3, 2, 4, 1)$', pts: 0.4 },
          { step: 'Tìm đúng hình chiếu vuông góc $A\'$ của $A$ lên $(\\alpha)$ là $A\'(2, 1, 1, 0)$', pts: 0.6 },
          { step: 'Viết đúng phương trình tham số của $(d\')$ qua $A\'$ và $I$ với VTCP $\\overrightarrow{A\'I} = (1, 1, 3, 1)$', pts: 0.4 }
        ],
        solution: '<p><strong>a)</strong> Siêu phẳng $(\\alpha)$ có vectơ pháp tuyến $\\vec{n} = (1, 1, -1, 1)$, độ dài $|\\vec{n}| = \\sqrt{1+1+1+1} = 2$.</p>' +
          '<p>Đường thẳng $(d)$ có vectơ chỉ phương $\\vec{u} = (1, 1, 1, 1)$, độ dài $|\\vec{u}| = \\sqrt{1+1+1+1} = 2$.</p>' +
          '<p>Góc $\\theta \\in [0, \\frac{\\pi}{2}]$ giữa đường thẳng $(d)$ và siêu phẳng $(\\alpha)$ thỏa mãn:</p>' +
          '$$\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|} = \\frac{|1\\cdot 1 + 1\\cdot 1 + 1\\cdot(-1) + 1\\cdot 1|}{2 \\cdot 2} = \\frac{2}{4} = \\frac{1}{2} \\implies \\theta = \\frac{\\pi}{6}\\ (30^\\circ).$$' +
          '<p>Phương trình tham số của $(d)$ là $\\begin{cases} x_1 = 1 + t \\\\ x_2 = t \\\\ x_3 = 2 + t \\\\ x_4 = -1 + t \\end{cases}$ ($t \\in \\mathbb{R}$). Thay vào phương trình của $(\\alpha)$:</p>' +
          '$$(1+t) + t - (2+t) + (-1+t) - 2 = 0 \\iff 2t - 4 = 0 \\iff t = 2.$$' +
          '<p>Suy ra tọa độ giao điểm là $I(3, 2, 4, 1)$.</p>' +
          '<p><strong>b)</strong> Gọi $A\'$ là hình chiếu vuông góc của $A(1, 0, 2, -1)$ lên $(\\alpha)$. Đường thẳng $AA\'$ đi qua $A$ và có vectơ chỉ phương $\\vec{n} = (1, 1, -1, 1)$ nên $A\'(1+s, s, 2-s, -1+s)$.</p>' +
          '<p>Vì $A\' \\in (\\alpha)$ nên:</p>' +
          '$$(1+s) + s - (2-s) + (-1+s) - 2 = 0 \\iff 4s - 4 = 0 \\iff s = 1.$$' +
          '<p>Vậy $A\'(2, 1, 1, 0)$. Hình chiếu vuông góc $(d\')$ của $(d)$ lên $(\\alpha)$ là đường thẳng đi qua $A\'$ và $I$ (vì $I \\in (\\alpha)$ nên hình chiếu của $I$ là chính $I$). Ta có $\\overrightarrow{A\'I} = (3-2, 2-1, 4-1, 1-0) = (1, 1, 3, 1)$.</p>' +
          '<p>Phương trình tham số của $(d\')$ là:</p>' +
          '$$(d\'):\\ \\begin{cases} x_1 = 2 + k \\\\ x_2 = 1 + k \\\\ x_3 = 1 + 3k \\\\ x_4 = k \\end{cases} \\quad (k \\in \\mathbb{R}).$$'
      },
      {
        number: 4,
        points: 2,
        chapter: 2,
        topic: '§2.8 Phép đồng dạng & Phân tích phép đồng dạng',
        statement: '<p><strong>a)</strong> Phát biểu định nghĩa phép đồng dạng tỉ số $k > 0$ của không gian Euclid $\\mathbb{E}^n$ và chứng minh rằng mọi phép đồng dạng đều là phép biến đổi affine.</p><p><strong>b)</strong> Trong $\\mathbb{E}^2$ với mục tiêu trực chuẩn, cho phép biến đổi $f$ có phương trình: $$\\begin{cases} x\'_1 = 3x_1 - 4x_2 + 2 \\\\ x\'_2 = 4x_1 + 3x_2 - 1. \\end{cases}$$ Chứng minh $f$ là phép đồng dạng, tìm tỉ số đồng dạng $k$, tìm điểm kép của $f$ và biểu diễn $f$ thành tích của một phép vị tự và một phép quay.</p>',
        hints: [
          'Câu a): Tham khảo phép chứng minh §2.8.2b trong giáo trình: lấy $O \\in \\mathbb{E}^n, O\'=f(O)$, định nghĩa $\\varphi(\\overrightarrow{OM}) = \\overrightarrow{O\'f(M)}$ và chứng minh $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2 \\vec{u}\\cdot\\vec{v}$, từ đó chứng minh $\\varphi$ tuyến tính.',
          'Câu b): Tính $B^* B$ với $B = \\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix}$ để suy ra $k = 5$.',
          'Giải hệ $f(x_1, x_2) = (x_1, x_2)$ tìm điểm kép $I(0, \\frac{1}{2})$, và phân tích $B = 5 \\cdot \\begin{pmatrix} 3/5 & -4/5 \\\\ 4/5 & 3/5 \\end{pmatrix}$.'
        ],
        rubric: [
          { step: 'Câu a): Định nghĩa đúng phép đồng dạng ($f$ là phép biến đổi và $d(M\',N\') = k\\,d(M,N)$ với $k>0$)', pts: 0.25 },
          { step: 'Câu a): Chứng minh được $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2\\,\\vec{u}\\cdot\\vec{v}$, suy ra $\\varphi$ tuyến tính (nên là tự đẳng cấu tuyến tính) và $f$ là phép biến đổi afin', pts: 0.75 },
          { step: 'Câu b): Chứng minh $B^*B = 25I_2$, kết luận $f$ là phép đồng dạng tỉ số $k = 5$', pts: 0.5 },
          { step: 'Câu b): Tìm đúng điểm kép $I(0, \\frac{1}{2})$ và biểu diễn $f = H_{I,5} \\circ Q_{I,\\varphi}$ với $\\cos\\varphi = \\frac{3}{5}, \\sin\\varphi = \\frac{4}{5}$', pts: 0.5 }
        ],
        solution: '<p><strong>a) Định nghĩa:</strong> Phép biến đổi (song ánh) $f : \\mathbb{E}^n \\to \\mathbb{E}^n$ được gọi là phép đồng dạng tỉ số $k > 0$ nếu với mọi cặp điểm $M, N \\in \\mathbb{E}^n$ và $M\'=f(M), N\'=f(N)$ ta luôn có $d(M\', N\') = k\\,d(M, N)$.</p>' +
          '<p><em>Chứng minh $f$ là phép biến đổi affine:</em> Chọn cố định điểm $O \\in \\mathbb{E}^n$, đặt $O\' = f(O)$. Xác định ánh xạ $\\varphi : \\vec{\\mathbb{E}}^n \\to \\vec{\\mathbb{E}}^n$ bằng cách: với mỗi $\\vec{u} \\in \\vec{\\mathbb{E}}^n$, lấy $M \\in \\mathbb{E}^n$ sao cho $\\overrightarrow{OM} = \\vec{u}$ và đặt $\\varphi(\\vec{u}) = \\overrightarrow{O\'f(M)}$.</p>' +
          '<p>Tương tự phép chứng minh định lí đảo của ánh xạ đẳng cự, với mọi $M, N \\in \\mathbb{E}^n$ ($\\overrightarrow{OM}=\\vec{u}, \\overrightarrow{ON}=\\vec{v}$):</p>' +
          '$$d^2(M\', N\') = d^2(O\', M\') + d^2(O\', N\') - 2\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}), \\qquad d^2(M, N) = d^2(O, M) + d^2(O, N) - 2\\vec{u}\\cdot\\vec{v}.$$' +
          '<p>Vì $d^2(M\',N\') = k^2 d^2(M,N)$, $d^2(O\',M\') = k^2 d^2(O,M)$, $d^2(O\',N\') = k^2 d^2(O,N)$, suy ra $\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = k^2 (\\vec{u}\\cdot\\vec{v})$.</p>' +
          '<p>Khi đó với mọi $\\vec{u}, \\vec{v}$ và $\\alpha, \\beta \\in \\mathbb{R}$, khai triển bình phương mô-đun $|\\varphi(\\alpha\\vec{u}+\\beta\\vec{v}) - \\alpha\\varphi(\\vec{u}) - \\beta\\varphi(\\vec{v})|^2 = k^2|(\\alpha\\vec{u}+\\beta\\vec{v}) - \\alpha\\vec{u} - \\beta\\vec{v}|^2 = 0$, suy ra $\\varphi$ là ánh xạ tuyến tính. Hơn nữa $\\ker\\varphi = \\{\\vec{0}\\}$ (vì $|\\varphi(\\vec{u})| = k|\\vec{u}|$) nên $\\varphi$ là phép biến đổi tuyến tính, và $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$. Vậy $f$ là phép biến đổi affine.</p>' +
          '<p><strong>b)</strong> Phương trình của $f$ có dạng $[x\'] = B[x] + [b]$ với $B = \\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix}$, $[b] = \\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix}$. Ta có:</p>' +
          '$$B^* B = \\begin{pmatrix} 3 & 4 \\\\ -4 & 3 \\end{pmatrix} \\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix} = \\begin{pmatrix} 25 & 0 \\\\ 0 & 25 \\end{pmatrix} = 5^2 I_2.$$' +
          '<p>Suy ra $|\\varphi(\\vec{u})| = 5|\\vec{u}|$ với mọi $\\vec{u}$, tức $d(f(M), f(N)) = 5\\,d(M, N)$. Vậy $f$ là phép đồng dạng tỉ số $k = 5$ (thuận, vì $\\det B = 25 > 0$).</p>' +
          '<p><em>Tìm điểm kép:</em> Giải hệ $\\begin{cases} 3x_1 - 4x_2 + 2 = x_1 \\\\ 4x_1 + 3x_2 - 1 = x_2 \\end{cases} \\iff \\begin{cases} x_1 - 2x_2 = -1 \\\\ 4x_1 + 2x_2 = 1 \\end{cases} \\iff \\begin{cases} x_1 = 0 \\\\ x_2 = \\frac{1}{2}. \\end{cases}$</p>' +
          '<p>Điểm kép duy nhất là $I\\left(0, \\frac{1}{2}\\right)$. Đặt $B = 5 R_\\varphi$ với $R_\\varphi = \\begin{pmatrix} 3/5 & -4/5 \\\\ 4/5 & 3/5 \\end{pmatrix}$ là ma trận phép quay góc $\\varphi$ thỏa $\\cos\\varphi = \\frac{3}{5},\\ \\sin\\varphi = \\frac{4}{5}$. Vậy $f = H_{I, 5} \\circ Q_{I, \\varphi}$ (tích giao hoán của phép vị tự tâm $I$ tỉ số $5$ và phép quay tâm $I$ góc $\\varphi = \\arccos\\frac{3}{5}$).</p>'
      },
      {
        number: 5,
        points: 2,
        chapter: 2,
        topic: '§2.9 Dạng chính tắc siêu mặt bậc hai trong $\\mathbb{E}^3$',
        statement: '<p>Trong không gian Euclid $\\mathbb{E}^3$ với mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$, cho mặt bậc hai $(S)$ có phương trình: $$3x_1^2 + 3x_2^2 + 5x_3^2 + 2x_1x_2 + 2x_1x_3 + 2x_2x_3 - 10x_1 - 10x_2 - 14x_3 + 11 = 0.$$ Hãy tìm một mục tiêu trực chuẩn mới sao cho đối với mục tiêu đó $(S)$ có phương trình chính tắc, viết phương trình chính tắc ấy và gọi tên mặt bậc hai $(S)$.</p>',
        hints: [
          'Viết ma trận đối xứng $A = \\begin{pmatrix} 3 & 1 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 1 & 5 \\end{pmatrix}$ và $[a] = (-5, -5, -7)^T$.',
          'Tính đa thức đặc trưng $\\det(A - \\lambda I) = 0$ để tìm ba giá trị riêng $\\lambda_1 = 2, \\lambda_2 = 3, \\lambda_3 = 6$ (kiểm tra bằng thử vectơ $(1,-1,0), (1,1,-1), (1,1,2)$!).',
          'Chuẩn hóa ba vectơ riêng trực giao từng đôi để lập ma trận trực giao $B$, rồi tịnh tiến mục tiêu về tâm $I(1, 1, 1)$ để thu được $2X_1^2 + 3X_2^2 + 6X_3^2 = 6$.'
        ],
        rubric: [
          { step: 'Lập đúng ma trận $A$, $[a]$ và tính đúng các giá trị riêng $\\lambda_1 = 2,\\ \\lambda_2 = 3,\\ \\lambda_3 = 6$', pts: 0.6 },
          { step: 'Tìm và chuẩn hóa đúng cơ sở trực chuẩn các vectơ riêng $\\{\\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$, lập phép biến đổi tọa độ trực chuẩn $[x] = B[x\']$', pts: 0.6 },
          { step: 'Thay vào phương trình $(S)$ hoặc tìm tâm $I(1,1,1)$ rồi thực hiện phép tịnh tiến mục tiêu trực chuẩn để khử số hạng bậc nhất', pts: 0.4 },
          { step: 'Viết đúng dạng chính tắc $2X_1^2 + 3X_2^2 + 6X_3^2 = 6$ (hay $\\frac{X_1^2}{3} + \\frac{X_2^2}{2} + X_3^2 = 1$) và kết luận $(S)$ là mặt elipxoit', pts: 0.4 }
        ],
        solution: '<p>Ma trận của dạng toàn phương và cột bậc nhất của $(S)$ đối với mục tiêu trực chuẩn ban đầu là:</p>' +
          '$$A = \\begin{pmatrix} 3 & 1 & 1 \\\\ 1 & 3 & 1 \\\\ 1 & 1 & 5 \\end{pmatrix}, \\qquad [a] = \\begin{pmatrix} -5 \\\\ -5 \\\\ -7 \\end{pmatrix}, \\qquad a_0 = 11.$$' +
          '<p><strong>Bước 1: Tìm giá trị riêng và cơ sở trực chuẩn các vectơ riêng của $A$.</strong></p>' +
          '<p>Đa thức đặc trưng:</p>' +
          '$$\\det(A - \\lambda I_3) = \\begin{vmatrix} 3-\\lambda & 1 & 1 \\\\ 1 & 3-\\lambda & 1 \\\\ 1 & 1 & 5-\\lambda \\end{vmatrix} = (2-\\lambda)\\big[(4-\\lambda)(5-\\lambda) - 2\\big] = (2-\\lambda)(\\lambda^2 - 9\\lambda + 18) = -(\\lambda - 2)(\\lambda - 3)(\\lambda - 6).$$' +
          '<p>(Chi tiết: trừ cột $2$ cho cột $1$ thấy ngay $\\lambda = 2$ là nghiệm; phân tích phần còn lại được $\\lambda^2 - 9\\lambda + 18 = (\\lambda-3)(\\lambda-6)$). Vậy $A$ có ba giá trị riêng phân biệt $\\lambda_1 = 2, \\lambda_2 = 3, \\lambda_3 = 6$.</p>' +
          '<p>- Với $\\lambda_1 = 2$: giải $(A - 2I)[v] = 0$ được vectơ riêng $\\vec{v}_1 = (1, -1, 0) \\implies \\vec{u}_1 = \\left(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}, 0\\right)$.</p>' +
          '<p>- Với $\\lambda_2 = 3$: giải $(A - 3I)[v] = 0$ được vectơ riêng $\\vec{v}_2 = (1, 1, -1) \\implies \\vec{u}_2 = \\left(\\frac{1}{\\sqrt{3}}, \\frac{1}{\\sqrt{3}}, -\\frac{1}{\\sqrt{3}}\\right)$.</p>' +
          '<p>- Với $\\lambda_3 = 6$: giải $(A - 6I)[v] = 0$ được vectơ riêng $\\vec{v}_3 = (1, 1, 2) \\implies \\vec{u}_3 = \\left(\\frac{1}{\\sqrt{6}}, \\frac{1}{\\sqrt{6}}, \\frac{2}{\\sqrt{6}}\\right)$.</p>' +
          '<p>Vì ứng với các giá trị riêng phân biệt của ma trận đối xứng $A$, ba vectơ $\\vec{u}_1, \\vec{u}_2, \\vec{u}_3$ trực chuẩn từng đôi một. Ma trận trực giao chuyển cơ sở là:</p>' +
          '$$B = \\begin{pmatrix} \\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{6}} \\\\ -\\frac{1}{\\sqrt{2}} & \\frac{1}{\\sqrt{3}} & \\frac{1}{\\sqrt{6}} \\\\ 0 & -\\frac{1}{\\sqrt{3}} & \\frac{2}{\\sqrt{6}} \\end{pmatrix}.$$' +
          '<p><strong>Bước 2: Phép đổi mục tiêu trực chuẩn.</strong></p>' +
          '<p>Thực hiện phép biến đổi tọa độ trực chuẩn $[x] = B[x\']$ (ứng với mục tiêu $\\{O; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$), ta có $B^* A B = \\mathrm{diag}(2, 3, 6)$ và phần bậc nhất trở thành:</p>' +
          '$$2[a]^*B[x\'] = 2\\begin{pmatrix} -5 & -5 & -7 \\end{pmatrix}B[x\'] = 2\\left(0\\cdot x\'_1 - \\frac{3}{\\sqrt{3}}x\'_2 - \\frac{24}{\\sqrt{6}}x\'_3\\right) = -2\\sqrt{3}x\'_2 - 8\\sqrt{6}x\'_3.$$' +
          '<p>Phương trình $(S)$ đối với $\\{O; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$ là:</p>' +
          '$$2x_1^{\'2} + 3x_2^{\'2} + 6x_3^{\'2} - 2\\sqrt{3}x\'_2 - 8\\sqrt{6}x\'_3 + 11 = 0.$$' +
          '<p>Nhóm bình phương: $2x_1^{\'2} + 3\\left(x\'_2 - \\frac{1}{\\sqrt{3}}\\right)^2 + 6\\left(x\'_3 - \\frac{4}{\\sqrt{6}}\\right)^2 = 1 + 16 - 11 = 6$.</p>' +
          '<p>Dùng phép tịnh tiến mục tiêu trực chuẩn $\\begin{cases} X_1 = x\'_1 \\\\ X_2 = x\'_2 - \\frac{1}{\\sqrt{3}} \\\\ X_3 = x\'_3 - \\frac{4}{\\sqrt{6}} \\end{cases}$ (gốc mới chính là tâm $I(1, 1, 1)$ của $(S)$ vì $B\\left(0, \\frac{1}{\\sqrt{3}}, \\frac{4}{\\sqrt{6}}\\right)^T = (1, 1, 1)^T$), ta thu được phương trình chính tắc của $(S)$ trong mục tiêu trực chuẩn $\\{I; \\vec{u}_1, \\vec{u}_2, \\vec{u}_3\\}$:</p>' +
          '$$2X_1^2 + 3X_2^2 + 6X_3^2 = 6 \\quad \\text{hay} \\quad \\frac{X_1^2}{3} + \\frac{X_2^2}{2} + \\frac{X_3^2}{1} = 1.$$' +
          '<p>Vậy $(S)$ là <strong>mặt elipxoit</strong>.</p>'
      }
    ]
  }
];
