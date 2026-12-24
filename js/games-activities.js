(function () {
  'use strict';

  var ROOT_NS = (window.AfinApp = window.AfinApp || {});

  var STORAGE_KEYS = {
    BLITZ_HIGH: 'afin_blitz_highscore',
    PROOFS_DONE: 'afin_proofs_done',
    SPEEDRUN_HIGH: 'afin_speedrun_highscore',
    FLASHCARDS_SRS: 'afin_flashcards_srs',
    TRANSFORM_DONE: 'afin_transform_done'
  };

  /* =========================================================
     1. DATA BANKS
     ========================================================= */

  var BLITZ_ITEMS = [
    {
      id: 'inv_midpoint',
      title: 'Trung điểm $I$ của đoạn thẳng $AB$',
      subtitle: '$\\overrightarrow{IA} + \\overrightarrow{IB} = \\vec{0}$',
      group: 'afin',
      explain: 'Phép biến đổi afin bảo toàn tâm tỉ cự nên bảo toàn trung điểm đoạn thẳng.'
    },
    {
      id: 'inv_median',
      title: 'Đường trung tuyến và trọng tâm $G$ của tam giác',
      subtitle: '$\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\vec{0}$',
      group: 'afin',
      explain: 'Trọng tâm có bộ hệ số tỉ cự $(1,1,1)$ bất biến dưới mọi phép biến đổi afin.'
    },
    {
      id: 'inv_simple_ratio',
      title: 'Tỉ số đơn $(ABC)$ của 3 điểm thẳng hàng',
      subtitle: '$\\overrightarrow{AC} = k\\,\\overrightarrow{BC}$ ($k \\in \\mathbb{R}$)',
      group: 'afin',
      explain: 'Định lí cơ bản Chương I: mọi phép afin đều bảo toàn tính thẳng hàng và tỉ số đơn.'
    },
    {
      id: 'inv_parallel',
      title: 'Cặp đường thẳng song song ($d_1 \\parallel d_2$)',
      subtitle: 'Hai cái phẳng có phương trùng nhau hoặc bao hàm nhau',
      group: 'afin',
      explain: 'Ánh xạ tuyến tính liên kết $f_{\\vec{u}}$ là song ánh nên bảo toàn phương và tính song song.'
    },
    {
      id: 'inv_simplex',
      title: 'Đơn hình $m$-chiều và tính lồi của tập hợp',
      subtitle: '$S = \\{\\sum \\lambda_i A_i \\mid \\lambda_i \\ge 0,\\; \\sum \\lambda_i = 1\\}$',
      group: 'afin',
      explain: 'Tổ hợp lồi được bảo toàn nguyên vẹn qua ánh xạ afin.'
    },
    {
      id: 'inv_parallelogram',
      title: 'Hình bình hành ($\\overrightarrow{AB} = \\overrightarrow{DC}$)',
      subtitle: 'Tứ giác có hai cặp cạnh đối song song',
      group: 'afin',
      explain: 'Hình bình hành chỉ dùng đẳng thức vectơ và tính song song nên thuộc Hình học Afin $\\mathcal{A}^n$.'
    },
    {
      id: 'inv_quadric_center',
      title: 'Tâm đối xứng của siêu mặt bậc hai ($A[x] + [a] = 0$)',
      subtitle: 'Điểm $I$ sao cho $M \\in (S) \\Rightarrow M\' \\in (S)$',
      group: 'afin',
      explain: 'Phép biến đổi afin bảo toàn bậc của phương trình siêu mặt và phép đối xứng tâm.'
    },
    {
      id: 'inv_asymptotic_dir',
      title: 'Phương tiệm cận của siêu mặt bậc hai',
      subtitle: 'Phương vectơ $\\vec{u} \\neq \\vec{0}$ thỏa $A[u] = 0$',
      group: 'afin',
      explain: 'Phương tiệm cận chỉ phụ thuộc dạng toàn phương liên kết $A[u]$ khi đổi mục tiêu afin.'
    },
    {
      id: 'inv_conjugate_diameter',
      title: 'Siêu phẳng kính và đường kính liên hợp',
      subtitle: 'Quỹ tích trung điểm dây cung song song phương $\\vec{u}$',
      group: 'afin',
      explain: 'Liên hợp dựa trên trung điểm dây cung và phương song song, hoàn toàn là bất biến afin.'
    },
    {
      id: 'inv_translation',
      title: 'Phép tịnh tiến $T_{\\vec{v}}$ ($\\overrightarrow{MM\'} = \\vec{v}$)',
      subtitle: 'Phép afin có phần tuyến tính là $\\mathrm{id}_V$',
      group: 'afin',
      explain: 'Phép tịnh tiến định nghĩa thuần túy trên không gian afin, không cần tích vô hướng.'
    },
    {
      id: 'inv_angle',
      title: 'Số đo góc $\\theta$ giữa hai đường thẳng / hai siêu phẳng',
      subtitle: '$\\cos\\theta = \\frac{|\\langle u, v \\rangle|}{\\|u\\|\\|v\\|}$',
      group: 'similarity',
      explain: 'Phép afin làm biến dạng góc, nhưng phép đồng dạng bảo toàn tỉ số tích vô hướng nên giữ nguyên góc.'
    },
    {
      id: 'inv_length_ratio',
      title: 'Tỉ số độ dài $\\frac{AB}{CD}$ của hai đoạn thẳng bất kỳ',
      subtitle: 'Hai đoạn không nhất thiết cùng phương',
      group: 'similarity',
      explain: 'Phép đồng dạng tỉ số $k$ nhân cả $AB$ và $CD$ với $|k|$ nên tỉ số $\\frac{AB}{CD}$ bất biến.'
    },
    {
      id: 'inv_circle',
      title: 'Đường tròn trong $\\mathbb{E}^2$ và mặt cầu trong $\\mathbb{E}^n$',
      subtitle: 'Tập hợp điểm cách tâm $I$ một đoạn bằng nhau',
      group: 'similarity',
      explain: 'Phép đồng dạng biến đường tròn thành đường tròn (chỉ đổi bán kính), còn phép afin biến thành elip.'
    },
    {
      id: 'inv_equilateral',
      title: 'Tam giác đều ($AB = BC = CA$)',
      subtitle: 'Các góc bằng $60^\\circ$ và tỉ số 3 cạnh bằng $1$',
      group: 'similarity',
      explain: 'Tam giác đều bất biến dưới nhóm đồng dạng $\\mathcal{S}^n$, không bất biến dưới phép afin tổng quát.'
    },
    {
      id: 'inv_square',
      title: 'Hình vuông (4 cạnh bằng nhau, có góc vuông)',
      subtitle: 'Hình chữ nhật có hai cạnh kề bằng nhau',
      group: 'similarity',
      explain: 'Phép đồng dạng giữ nguyên góc vuông và tỉ số cạnh $1:1$; phép afin biến hình vuông thành hình bình hành.'
    },
    {
      id: 'inv_orthogonal',
      title: 'Quan hệ vuông góc ($d_1 \\perp d_2$)',
      subtitle: '$\\langle \\vec{u}, \\vec{v} \\rangle = 0$',
      group: 'similarity',
      explain: 'Vì $\\langle f(\\vec{u}), f(\\vec{v}) \\rangle = k^2\\langle \\vec{u}, \\vec{v} \\rangle$, tính trực giao bất biến qua đồng dạng.'
    },
    {
      id: 'inv_orthocenter',
      title: 'Trực tâm $H$ và đường thẳng Ơle của tam giác',
      subtitle: 'Giao điểm 3 đường cao trong $\\mathbb{E}^2$',
      group: 'similarity',
      explain: 'Đường cao dùng quan hệ vuông góc nên trực tâm $H$ thuộc Hình học Đồng dạng (khác trọng tâm $G$ afin).'
    },
    {
      id: 'inv_common_perp_line',
      title: 'Đường thẳng vuông góc chung của 2 đường thẳng chéo nhau',
      subtitle: 'Đường thẳng cắt và vuông góc với cả $d_1, d_2$',
      group: 'similarity',
      explain: 'Quan hệ cắt nhau (afin) kết hợp vuông góc (đồng dạng) giúp đường vuông góc chung bất biến đồng dạng.'
    },
    {
      id: 'inv_segment_length',
      title: 'Độ dài đoạn thẳng $AB = \\|\\overrightarrow{AB}\\|$',
      subtitle: 'Khoảng cách tuyệt đối giữa hai điểm',
      group: 'euclid',
      explain: 'Phép đồng dạng tỉ số $k \\neq \\pm 1$ nhân độ dài với $|k|$; chỉ phép dời hình Ơclit ($|k|=1$) mới bảo toàn.'
    },
    {
      id: 'inv_power_point',
      title: 'Phương tích của điểm $M$ đối với mặt cầu $\\mathcal{P}_{M/(S)} = IM^2 - R^2$',
      subtitle: 'Đại lượng có thứ nguyên bình phương độ dài',
      group: 'euclid',
      explain: 'Dưới phép đồng dạng tỉ số $k$, phương tích nhân với $k^2$; chỉ bất biến trong Hình học Ơclit $\\mathcal{D}^n$.'
    },
    {
      id: 'inv_skew_distance',
      title: 'Khoảng cách $d(d_1, d_2)$ giữa hai đường thẳng chéo nhau',
      subtitle: 'Độ dài đoạn vuông góc chung',
      group: 'euclid',
      explain: 'Giá trị khoảng cách phụ thuộc đơn vị độ dài tuyệt đối, chỉ bất biến dưới phép đẳng cự Ơclit.'
    },
    {
      id: 'inv_point_plane_dist',
      title: 'Khoảng cách $d(M, (P))$ từ điểm đến siêu phẳng',
      subtitle: '$d(M, P) = \\frac{|\\langle n, M \\rangle + c|}{\\|n\\|}$',
      group: 'euclid',
      explain: 'Khoảng cách tuyệt đối chỉ bảo toàn qua phép dời hình Ơclit (co giãn đồng dạng sẽ nhân với $|k|$).'
    },
    {
      id: 'inv_area_volume',
      title: 'Diện tích tam giác và thể tích đơn hình trong $\\mathbb{E}^n$',
      subtitle: '$V_m = \\frac{1}{m!}\\sqrt{\\Gamma(\\overrightarrow{A_0 A_1},\\dots,\\overrightarrow{A_0 A_m})}$',
      group: 'euclid',
      explain: 'Phép đồng dạng tỉ số $k$ làm thể tích $m$-chiều nhân $|k|^m$; chỉ nhóm đẳng cự Ơclit bảo toàn thể tích.'
    },
    {
      id: 'inv_radius',
      title: 'Bán kính $R$ và chu vi $2\\pi R$ của đường tròn',
      subtitle: 'Các đại lượng đo kích thước tuyệt đối',
      group: 'euclid',
      explain: 'Đồng dạng biến bán kính $R \\mapsto |k|R$; bán kính $R$ cố định chỉ là bất biến của phép dời hình Ơclit.'
    }
  ];

  var PROOF_THEOREMS = [
    {
      id: 'proof_simplex_convex',
      title: 'Đơn hình $m$-chiều là tập lồi',
      badge: 'Bài 3b Đề 2026',
      statement: 'Cho đơn hình $m$-chiều $S = [A_0, A_1, \\dots, A_m]$ trong $\\mathcal{A}^n$ (với hệ đỉnh độc lập afin). Chứng minh $S$ là một tập lồi.',
      steps: [
        'Lấy hai điểm bất kỳ $X, Y \\in S$. Theo định nghĩa đơn hình, tồn tại các số $\\alpha_i \\ge 0$ và $\\beta_i \\ge 0$ ($i=0,\\dots,m$) thỏa $\\sum_{i=0}^m \\alpha_i = 1$ và $\\sum_{i=0}^m \\beta_i = 1$.',
        'Khi đó $X = \\sum_{i=0}^m \\alpha_i A_i$ và $Y = \\sum_{i=0}^m \\beta_i A_i$ theo biểu diễn tâm tỉ cự.',
        'Xét điểm $Z$ bất kỳ nằm trên đoạn thẳng $[X, Y]$, tồn tại $t \\in [0, 1]$ sao cho $Z = (1 - t)X + tY$.',
        'Đặt $\\gamma_i = (1 - t)\\alpha_i + t\\beta_i$. Vì $1 - t \\ge 0,\\; t \\ge 0$ và $\\alpha_i, \\beta_i \\ge 0$ nên $\\gamma_i \\ge 0$ với mọi $i = 0, \\dots, m$.',
        'Ta có $\\sum_{i=0}^m \\gamma_i = (1-t)\\sum_{i=0}^m \\alpha_i + t\\sum_{i=0}^m \\beta_i = (1-t) + t = 1$, suy ra $Z = \\sum_{i=0}^m \\gamma_i A_i \\in S$. Vậy $S$ là tập lồi.'
      ],
      distractors: [
        {
          text: 'Vì $A_0, \\dots, A_m$ độc lập afin nên mọi điểm thuộc cái phẳng $\\langle A_0, \\dots, A_m \\rangle$ đều nằm trong $S$, suy ra $S$ lồi.',
          reason: 'Sai logic: Tập các điểm của cái phẳng cho phép hệ số $\\alpha_i$ âm, còn đơn hình bắt buộc $\\alpha_i \\ge 0$.'
        },
        {
          text: 'Với mọi $t \\in \\mathbb{R}$, đặt $Z = (1-t)X + tY$ thì các hệ số $\\gamma_i = (1-t)\\alpha_i + t\\beta_i$ luôn không âm.',
          reason: 'Sai logic: Định nghĩa tập lồi chỉ xét đoạn $[X,Y]$ với $t \\in [0, 1]$; nếu $t \\notin [0,1]$ thì $\\gamma_i$ có thể âm.'
        }
      ]
    },
    {
      id: 'proof_distance_isometry',
      title: 'Ánh xạ bảo toàn khoảng cách là ánh xạ đẳng cự',
      badge: 'Bài 1b Đề 2026',
      statement: 'Cho ánh xạ $f: \\mathcal{E}^n \\to \\mathcal{E}^n$ thỏa $d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in \\mathcal{E}^n$. Chứng minh $f$ là ánh xạ đẳng cự (ánh xạ afin trực giao).',
      steps: [
        'Chọn điểm gốc $O \\in \\mathcal{E}^n$ và đặt $O\' = f(O)$. Xét ánh xạ $\\varphi: \\overrightarrow{\\mathcal{E}^n} \\to \\overrightarrow{\\mathcal{E}^n}$ xác định bởi $\\varphi(\\overrightarrow{OX}) = \\overrightarrow{O\'f(X)}$.',
        'Do $f$ bảo toàn khoảng cách nên với $\\vec{x} = \\overrightarrow{OX},\\; \\vec{y} = \\overrightarrow{OY}$ ta có $\\|\\varphi(\\vec{x})\\| = \\|\\vec{x}\\|$ và $\\|\\varphi(\\vec{x}) - \\varphi(\\vec{y})\\| = \\|\\vec{x} - \\vec{y}\\|$.',
        'Áp dụng công thức phân cực $\\langle \\vec{u}, \\vec{v} \\rangle = \\frac{1}{2}(\\|\\vec{u}\\|^2 + \\|\\vec{v}\\|^2 - \\|\\vec{u} - \\vec{v}\\|^2)$, suy ra $\\langle \\varphi(\\vec{x}), \\varphi(\\vec{y}) \\rangle = \\langle \\vec{x}, \\vec{y} \\rangle$.',
        'Với mọi $\\alpha, \\beta \\in \\mathbb{R}$, khai triển $\\|\\varphi(\\alpha\\vec{x} + \\beta\\vec{y}) - \\alpha\\varphi(\\vec{x}) - \\beta\\varphi(\\vec{y})\\|^2$ bằng tích vô hướng vừa bảo toàn, thu được kết quả bằng $0$.',
        'Suy ra $\\varphi$ là ánh xạ tuyến tính bảo toàn tích vô hướng (trực giao), do đó $f$ là phép biến đổi afin đẳng cự.'
      ],
      distractors: [
        {
          text: 'Từ giả thiết $d(f(M), f(N)) = d(M, N)$, suy ra ngay $\\varphi(\\vec{x} + \\vec{y}) = \\varphi(\\vec{x}) + \\varphi(\\vec{y})$ theo bất đẳng thức tam giác.',
          reason: 'Sai logic: Bất đẳng thức tam giác chỉ cho dấu $\\le$, chưa đủ để chứng minh cộng tính của $\\varphi$.'
        },
        {
          text: 'Vì $f$ bảo toàn khoảng cách nên $f$ mặc nhiên là ánh xạ tuyến tính trên $\\mathcal{E}^n$ không cần chọn gốc $O$.',
          reason: 'Sai logic: Không gian Ơclit $\\mathcal{E}^n$ là không gian điểm chứ không phải không gian vectơ; ánh xạ đẳng cự là ánh xạ afin.'
        }
      ]
    },
    {
      id: 'proof_det_independence',
      title: 'Tiêu chuẩn định thức $n+1$ điểm độc lập',
      badge: 'Bài 5 Đề 2026',
      statement: 'Trong $\\mathcal{A}^n$ với mục tiêu afin, cho $n+1$ điểm $A_i(x_{i1}, \\dots, x_{in})$ ($i=0,\\dots,n$). Chứng minh hệ $\{A_0, \\dots, A_n\}$ độc lập afin $\\iff \\det M \\neq 0$.',
      steps: [
        'Theo định nghĩa, hệ $\{A_0, A_1, \\dots, A_n\}$ độc lập afin $\\iff$ hệ $n$ vectơ $\{\\overrightarrow{A_0 A_1}, \\dots, \\overrightarrow{A_0 A_n}\}$ độc lập tuyến tính trong $V^n$.',
        'Vectơ $\\overrightarrow{A_0 A_k}$ có tọa độ $(x_{k1}-x_{01}, \\dots, x_{kn}-x_{0n})^T$, nên hệ độc lập tuyến tính $\\iff \\det(\\overrightarrow{A_0 A_1}, \\dots, \\overrightarrow{A_0 A_n}) \\neq 0$.',
        'Xét định thức cấp $n+1$ $D = \\det M$ có cột thứ $i$ ($i=0,\\dots,n$) là $(1, x_{i1}, \\dots, x_{in})^T$.',
        'Lấy từng cột $k \\ge 1$ trừ đi cột $0$ (định thức không đổi) rồi khai triển Laplace theo hàng $1$ chỉ còn số $1$ ở vị trí $(1,1)$, ta được $D = \\det(\\overrightarrow{A_0 A_1}, \\dots, \\overrightarrow{A_0 A_n})$. Vậy độc lập $\\iff D \\neq 0$.'
      ],
      distractors: [
        {
          text: 'Hệ $n+1$ điểm độc lập afin khi và chỉ khi $n+1$ vectơ vị trí $\\overrightarrow{OA_0}, \\dots, \\overrightarrow{OA_n}$ độc lập tuyến tính trong $V^n$.',
          reason: 'Sai logic: Không gian $V^n$ chỉ có số chiều $n$, mọi hệ gồm $n+1$ vectơ trong $V^n$ đều phụ thuộc tuyến tính!'
        },
        {
          text: 'Thay hàng đầu toàn số $1$ của ma trận $M$ bằng toàn số $0$ thì giá trị $\\det M$ vẫn không đổi.',
          reason: 'Sai logic: Một ma trận có cả một hàng bằng $0$ thì định thức luôn bằng $0$.'
        }
      ]
    },
    {
      id: 'proof_quadric_center',
      title: 'Công thức tìm tâm siêu mặt bậc hai $A[x]+[a]=0$',
      badge: 'Trọng tâm Ch.I',
      statement: 'Cho siêu mặt bậc hai $(S): X^T A X + 2B^T X + c = 0$ ($A^T = A$). Chứng minh $I(x_0)$ là tâm đối xứng của $(S) \\iff A x_0 + B = 0$.',
      steps: [
        'Thực hiện phép tịnh tiến mục tiêu về gốc mới $I(x_0)$ theo công thức đổi tọa độ $X = X\' + x_0$.',
        'Thay vào phương trình $(S)$: $(X\' + x_0)^T A (X\' + x_0) + 2B^T (X\' + x_0) + c = 0$.',
        'Khai triển và dùng tính đối xứng $A^T = A$ ($x_0^T A X\' = X\'^T A x_0$), ta được $X\'^T A X\' + 2(Ax_0 + B)^T X\' + (x_0^T Ax_0 + 2B^T x_0 + c) = 0$.',
        'Điểm $I$ là tâm đối xứng $\\iff$ với mọi $X\' \\in (S)$ thì $-X\' \\in (S)$, điều này xảy ra $\\iff$ phần bậc nhất triệt tiêu đồng nhất, tức $A x_0 + B = 0$.'
      ],
      distractors: [
        {
          text: 'Điểm $I(x_0)$ là tâm đối xứng khi và chỉ khi hệ số tự do $x_0^T A x_0 + 2B^T x_0 + c = 0$.',
          reason: 'Sai logic: Điều kiện đó chỉ nói $I$ nằm trên siêu mặt $(S)$, không phải tâm đối xứng.'
        },
        {
          text: 'Để tồn tại tâm đối xứng của $(S)$ thì ma trận $A$ bắt buộc phải có $\\det A = 0$.',
          reason: 'Sai logic: Khi $\\det A \\neq 0$, phương trình $Ax_0 + B = 0$ có nghiệm duy nhất $x_0 = -A^{-1}B$ (tâm duy nhất).'
        }
      ]
    },
    {
      id: 'proof_grassmann_flats',
      title: 'Công thức số chiều tổng và giao hai phẳng cắt nhau',
      badge: 'Định lí cơ bản',
      statement: 'Cho hai cái phẳng $\\alpha = P + U$ và $\\beta = Q + W$ trong $\\mathcal{A}^n$ với $\\alpha \\cap \\beta \\neq \\emptyset$. Chứng minh $\\dim(\\alpha + \\beta) + \\dim(\\alpha \\cap \\beta) = \\dim\\alpha + \\dim\\beta$.',
      steps: [
        'Do $\\alpha \\cap \\beta \\neq \\emptyset$, chọn được một điểm chung $M \\in \\alpha \\cap \\beta$. Khi đó ta viết lại $\\alpha = M + U$ và $\\beta = M + W$.',
        'Giao của hai cái phẳng là $\\alpha \\cap \\beta = M + (U \\cap W)$, nên $\\dim(\\alpha \\cap \\beta) = \\dim(U \\cap W)$.',
        'Vì $\\alpha$ và $\\beta$ đi qua cùng điểm $M$, cái phẳng nhỏ nhất chứa cả $\\alpha$ và $\\beta$ là $\\alpha + \\beta = M + (U + W)$, nên $\\dim(\\alpha + \\beta) = \\dim(U + W)$.',
        'Áp dụng công thức Grassmann cho hai không gian vectơ con $U, W \\subset V^n$: $\\dim(U + W) + \\dim(U \\cap W) = \\dim U + \\dim W$, suy ra điều phải chứng minh.'
      ],
      distractors: [
        {
          text: 'Phương của cái phẳng tổng $\\alpha + \\beta$ luôn là $U + W$ kể cả trong trường hợp $\\alpha \\cap \\beta = \\emptyset$.',
          reason: 'Sai logic: Nếu $\\alpha \\cap \\beta = \\emptyset$, phương của $\\alpha + \\beta$ là $U + W + \\langle \\overrightarrow{PQ} \\rangle$, số chiều tăng thêm $1$.'
        },
        {
          text: 'Vì $\\alpha \\cap \\beta \\neq \\emptyset$ nên $\\dim(\\alpha \\cap \\beta)$ luôn bằng $0$.',
          reason: 'Sai logic: Hai cái phẳng cắt nhau có thể giao theo một cái phẳng có số chiều dương (ví dụ 2 mặt phẳng trong $\\mathcal{A}^3$ cắt nhau theo đường thẳng).'
        }
      ]
    },
    {
      id: 'proof_radical_hyperplane',
      title: 'Quỹ tích điểm có cùng phương tích (Siêu phẳng đẳng phương)',
      badge: 'Trọng tâm Ch.II',
      statement: 'Cho hai mặt cầu không đồng tâm $(S_1)(I_1, R_1)$ và $(S_2)(I_2, R_2)$ trong $\\mathcal{E}^n$. Chứng minh quỹ tích các điểm $M$ thỏa $\\mathcal{P}_{M/(S_1)} = \\mathcal{P}_{M/(S_2)}$ là một siêu phẳng vuông góc với $I_1 I_2$.',
      steps: [
        'Theo định nghĩa, phương tích của $M$ đối với mặt cầu $(S_k)$ là $\\mathcal{P}_{M/(S_k)} = \\|\\overrightarrow{I_k M}\\|^2 - R_k^2$ ($k = 1, 2$).',
        'Gọi $H$ là trung điểm đoạn $I_1 I_2$. Ta có $\\overrightarrow{I_1 M} = \\overrightarrow{HM} + \\overrightarrow{HI_2}$ và $\\overrightarrow{I_2 M} = \\overrightarrow{HM} - \\overrightarrow{HI_2}$ (do $\\overrightarrow{I_1 H} = \\overrightarrow{HI_2}$).',
        'Hiệu hai phương tích là $\\mathcal{P}_{M/(S_1)} - \\mathcal{P}_{M/(S_2)} = 4\\langle \\overrightarrow{HM}, \\overrightarrow{HI_2} \\rangle - (R_1^2 - R_2^2) = 2\\langle \\overrightarrow{HM}, \\overrightarrow{I_1 I_2} \\rangle - (R_1^2 - R_2^2)$.',
        'Phương trình $\\mathcal{P}_{M/(S_1)} = \\mathcal{P}_{M/(S_2)}$ trở thành $\\langle \\overrightarrow{HM}, \\overrightarrow{I_1 I_2} \\rangle = \\frac{R_1^2 - R_2^2}{2}$. Vì $I_1 \\neq I_2$ nên $\\overrightarrow{I_1 I_2} \\neq \\vec{0}$, đây là phương trình siêu phẳng nhận $\\overrightarrow{I_1 I_2}$ làm vectơ pháp tuyến.'
      ],
      distractors: [
        {
          text: 'Hiệu $\\|\\overrightarrow{I_1 M}\\|^2 - \\|\\overrightarrow{I_2 M}\\|^2$ luôn bằng $0$ nên siêu phẳng đẳng phương luôn đi qua trung điểm $H$ bất kể $R_1, R_2$.',
          reason: 'Sai logic: Quỹ tích chỉ đi qua trung điểm $H$ khi $R_1 = R_2$.'
        },
        {
          text: 'Ngay cả khi $(S_1)$ và $(S_2)$ đồng tâm ($I_1 \\equiv I_2$) với $R_1 \\neq R_2$, quỹ tích vẫn là một siêu phẳng.',
          reason: 'Sai logic: Khi $I_1 \\equiv I_2$ và $R_1 \\neq R_2$ thì $\\overrightarrow{I_1 I_2} = \\vec{0}$, phương trình vô nghiệm (tập rỗng).'
        }
      ]
    }
  ];

  var FALLBACK_FLASHCARDS = [
    {
      id: 'fb_fc_1',
      chapter: 1,
      tag: 'Chương I: Không gian Afin',
      front: 'Điều kiện cần và đủ để $m+1$ điểm $A_0, A_1, \\dots, A_m$ độc lập afin?',
      back: 'Hệ $m$ vectơ $\\overrightarrow{A_0 A_1}, \\overrightarrow{A_0 A_2}, \\dots, \\overrightarrow{A_0 A_m}$ <strong>độc lập tuyến tính</strong> trong không gian vectơ liên kết $V$.'
    },
    {
      id: 'fb_fc_2',
      chapter: 1,
      tag: 'Chương I: Tâm tỉ cự',
      front: 'Công thức xác định tâm tỉ cự $G$ của họ điểm trọng số $\\{(A_i, \\alpha_i)\\}_{i=1}^m$ ($\\sum \\alpha_i \\neq 0$)?',
      back: '$\\sum_{i=1}^m \\alpha_i \\overrightarrow{GA_i} = \\vec{0} \\iff \\overrightarrow{OG} = \\frac{\\sum_{i=1}^m \\alpha_i \\overrightarrow{OA_i}}{\\sum_{i=1}^m \\alpha_i}$ với mọi điểm gốc $O$.'
    },
    {
      id: 'fb_fc_3',
      chapter: 1,
      tag: 'Chương I: Tỉ số đơn',
      front: 'Định nghĩa tỉ số đơn $(ABC)$ của 3 điểm thẳng hàng ($B \\neq C$)?',
      back: 'Là số thực $k$ duy nhất sao cho $\\overrightarrow{AC} = k\\,\\overrightarrow{BC}$ (hoặc quy ước $\\overrightarrow{CA} = k\\,\\overrightarrow{CB}$ tùy giáo trình; theo Nguyễn Mộng Hy: $(ABC) = k$ với $\\overrightarrow{AC} = k\\overrightarrow{BC}$ hoặc $\\frac{\\overline{CA}}{\\overline{CB}}$).'
    },
    {
      id: 'fb_fc_4',
      chapter: 1,
      tag: 'Chương I: Vị trí tương đối',
      front: 'Công thức số chiều tổng và giao hai cái phẳng $\\alpha, \\beta$ trong $\\mathcal{A}^n$ khi $\\alpha \\cap \\beta = \\emptyset$?',
      back: '$\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(U \\cap W) + 1$ (do phương của $\\alpha + \\beta$ là $U + W + \\langle \\overrightarrow{PQ} \\rangle$).'
    },
    {
      id: 'fb_fc_5',
      chapter: 1,
      tag: 'Chương I: Ánh xạ Afin',
      front: 'Điều kiện để điểm $M(x)$ là điểm bất động (điểm kép) của phép afin $X\' = A X + B$?',
      back: '$(A - I_n)X + B = 0$. Phép afin là đối hợp khi $f \\circ f = \\mathrm{id}$, tức $A^2 = I_n$ và $(A + I_n)B = 0$.'
    },
    {
      id: 'fb_fc_6',
      chapter: 1,
      tag: 'Chương I: Đơn hình',
      front: 'Định nghĩa đơn hình $m$-chiều $[A_0, A_1, \\dots, A_m]$?',
      back: 'Tập các điểm $M = \\sum_{i=0}^m \\lambda_i A_i$ với $\\lambda_i \\ge 0$ và $\\sum_{i=0}^m \\lambda_i = 1$. Đơn hình $m$-chiều có $C_{m+1}^{k+1}$ mặt $k$-chiều.'
    },
    {
      id: 'fb_fc_7',
      chapter: 1,
      tag: 'Chương I: Siêu mặt bậc 2',
      front: 'Hệ phương trình tìm tâm của siêu mặt bậc hai $(S): X^T A X + 2B^T X + c = 0$?',
      back: '$A X + B = 0$ (hay viết theo chỉ số $A[x] + [a] = 0$). Nếu $\\det A \\neq 0$, siêu mặt có tâm duy nhất.'
    },
    {
      id: 'fb_fc_8',
      chapter: 1,
      tag: 'Chương I: Siêu mặt bậc 2',
      front: 'Phương trình siêu phẳng kính liên hợp với phương vectơ $\\vec{u} \\neq \\vec{0}$ của $(S)$?',
      back: '$\\vec{u}^T (A X + B) = 0$ (tức $A(u, x) + a(u) = 0$). Nếu $\\vec{u}$ là phương chính thì siêu phẳng kính vuông góc với $\\vec{u}$ (mặt phẳng đối xứng).'
    },
    {
      id: 'fb_fc_9',
      chapter: 2,
      tag: 'Chương II: Không gian Ơclit',
      front: 'Công thức góc giữa hai siêu phẳng $\\langle n_1, X \\rangle + c_1 = 0$ và $\\langle n_2, X \\rangle + c_2 = 0$ trong $\\mathcal{E}^n$?',
      back: '$\\cos\\theta = \\frac{|\\langle \\vec{n}_1, \\vec{n}_2 \\rangle|}{\\|\\vec{n}_1\\|\\cdot\\|\\vec{n}_2\\|}$ với $0 \\le \\theta \\le \\frac{\\pi}{2}$.'
    },
    {
      id: 'fb_fc_10',
      chapter: 2,
      tag: 'Chương II: Khoảng cách',
      front: 'Khoảng cách từ điểm $M_0$ đến cái phẳng $\\alpha = P + U$ trong $\\mathcal{E}^n$?',
      back: '$d(M_0, \\alpha) = \\|\\overrightarrow{M_0 H}\\| = \\frac{\\|\\overrightarrow{PM_0}_{U^\\perp}\\|}{1}$, hoặc dùng định thức Gram: $d(M_0, \\alpha) = \\sqrt{\\frac{\\Gamma(\\vec{u}_1,\\dots,\\vec{u}_k, \\overrightarrow{PM_0})}{\\Gamma(\\vec{u}_1,\\dots,\\vec{u}_k)}}$.'
    },
    {
      id: 'fb_fc_11',
      chapter: 2,
      tag: 'Chương II: Thể tích',
      front: 'Công thức thể tích $m$-chiều của đơn hình $[A_0, A_1, \\dots, A_m]$ trong $\\mathcal{E}^n$?',
      back: '$V_m = \\frac{1}{m!}\\sqrt{\\Gamma(\\overrightarrow{A_0 A_1}, \\dots, \\overrightarrow{A_0 A_m})}$. Đặc biệt trong $\\mathcal{E}^n$ với $m=n$: $V_n = \\frac{1}{n!}|\\det(\\overrightarrow{A_0 A_1}, \\dots, \\overrightarrow{A_0 A_n})|$ (trong mục tiêu trực chuẩn).'
    },
    {
      id: 'fb_fc_12',
      chapter: 2,
      tag: 'Chương II: Phép dời hình',
      front: 'Phân loại phép dời hình (đẳng cự) $f$ trong $\\mathcal{E}^n$ theo định thức ma trận trực giao $A$?',
      back: '$A^T A = I_n \\Rightarrow \\det A = \\pm 1$.<br>• $\\det A = +1$: Phép dời hình <strong>loại 1 (thuận)</strong>.<br>• $\\det A = -1$: Phép dời hình <strong>loại 2 (nghịch)</strong>.'
    },
    {
      id: 'fb_fc_13',
      chapter: 2,
      tag: 'Chương II: Phép đồng dạng',
      front: 'Định nghĩa phép đồng dạng tỉ số $k > 0$ trong $\\mathcal{E}^n$?',
      back: 'Song ánh $f: \\mathcal{E}^n \\to \\mathcal{E}^n$ thỏa $d(f(M), f(N)) = k\\,d(M, N)\\;\\forall M, N$. Mọi phép đồng dạng đều phân tích được thành hợp thành của một phép vị tự và một phép dời hình.'
    },
    {
      id: 'fb_fc_14',
      chapter: 2,
      tag: 'Chương II: Mặt cầu',
      front: 'Phương trình tiếp diện của mặt cầu $(S)$ tâm $I$, bán kính $R$ tại tiếp điểm $M_0 \\in (S)$?',
      back: '$\\langle \\overrightarrow{IM_0}, \\overrightarrow{M_0 M} \\rangle = 0$ hay $\\langle \\overrightarrow{IM_0}, \\overrightarrow{IM} \\rangle = R^2$.'
    },
    {
      id: 'fb_fc_15',
      chapter: 2,
      tag: 'Chương II: Phương tích',
      front: 'Phương tích của điểm $M$ đối với mặt cầu $(S)(I, R)$ và ý nghĩa dấu?',
      back: '$\\mathcal{P}_{M/(S)} = IM^2 - R^2 = \\langle \\overrightarrow{MA}, \\overrightarrow{MB} \\rangle$.<br>• $>0$: $M$ ngoài $(S)$<br>• $=0$: $M \\in (S)$<br>• $<0$: $M$ trong $(S)$.'
    },
    {
      id: 'fb_fc_16',
      chapter: 2,
      tag: 'Chương II: Chùm mặt cầu',
      front: 'Điều kiện hai mặt cầu $(S_1)(I_1, R_1)$ và $(S_2)(I_2, R_2)$ trực giao nhau?',
      back: '$I_1 I_2^2 = R_1^2 + R_2^2 \\iff \\mathcal{P}_{I_1/(S_2)} = R_1^2 \\iff \\mathcal{P}_{I_2/(S_1)} = R_2^2$.'
    }
  ];

  /* =========================================================
     2. UTILITIES & SAFE APP BRIDGE
     ========================================================= */

  function renderMath(el) {
    if (!el) return;
    if (window.AfinApp && typeof window.AfinApp.renderMath === 'function') {
      window.AfinApp.renderMath(el);
    } else if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false }
          ],
          throwOnError: false
        });
      } catch (e) { /* ignore */ }
    }
  }

  function addXP(pts, msg) {
    if (window.AfinApp && typeof window.AfinApp.addXP === 'function') {
      window.AfinApp.addXP(pts, msg);
    }
  }

  function unlockBadge(badgeId) {
    if (window.AfinApp && typeof window.AfinApp.unlockBadge === 'function') {
      window.AfinApp.unlockBadge(badgeId);
    }
  }

  function lsGet(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function lsSet(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (e) { /* ignore quota errors */ }
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function randInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function pickOne(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
      var t = b;
      b = a % b;
      a = t;
    }
    return a || 1;
  }

  function fmtFrac(num, den) {
    if (den < 0) {
      num = -num;
      den = -den;
    }
    if (num === 0) return '0';
    var g = gcd(num, den);
    num = num / g;
    den = den / g;
    if (den === 1) return String(num);
    if (num < 0) return '-\\frac{' + Math.abs(num) + '}{' + den + '}';
    return '\\frac{' + num + '}{' + den + '}';
  }

  function fmtTuple(arr) {
    return '(' + arr.join(', ') + ')';
  }

  function fmtLinTerm(coef, varName, isFirst) {
    if (coef === 0) return '';
    var absC = Math.abs(coef);
    var sign = coef > 0 ? (isFirst ? '' : ' + ') : (isFirst ? '-' : ' - ');
    var coeffStr = absC === 1 ? '' : String(absC);
    return sign + coeffStr + varName;
  }

  function fmtHyperplaneEq(normal, c, vars) {
    var parts = [];
    for (var i = 0; i < normal.length; i++) {
      if (normal[i] !== 0) {
        parts.push(fmtLinTerm(normal[i], vars[i], parts.length === 0));
      }
    }
    if (c > 0) parts.push(' + ' + c);
    else if (c < 0) parts.push(' - ' + Math.abs(c));
    return parts.join('') + ' = 0';
  }

  /* =========================================================
     3. SCOPED STYLES
     ========================================================= */

  function ensureStyles() {
    if (document.getElementById('afin-games-styles')) return;
    var style = document.createElement('style');
    style.id = 'afin-games-styles';
    style.textContent = [
      '.games-head { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: flex-end; gap: 12px; margin-bottom: 18px; }',
      '.games-head h2 { margin: 0 0 4px; font-family: var(--font-display); font-size: 1.45rem; }',
      '.games-head p { margin: 0; color: var(--text-muted); font-size: 0.9rem; }',
      '.hud-timer-urgent { color: var(--rose) !important; animation: afinPulse 0.8s infinite; }',
      '@keyframes afinPulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.55; } }',
      '.blitz-card { background: linear-gradient(145deg, var(--bg-secondary), var(--bg-input)); border: 1px solid var(--cyan-border); border-radius: var(--radius-xl); padding: 28px 22px; text-align: center; box-shadow: var(--shadow-sm); }',
      '.blitz-card-title { font-size: 1.25rem; font-weight: 700; margin: 10px 0 8px; }',
      '.blitz-card-sub { color: var(--text-secondary); font-size: 0.95rem; margin: 0; }',
      '.bucket-afin { border-color: var(--cyan-border); }',
      '.bucket-afin:hover { background: var(--cyan-soft); border-color: var(--cyan); }',
      '.bucket-sim { border-color: var(--violet-border); }',
      '.bucket-sim:hover { background: var(--violet-soft); border-color: var(--violet); }',
      '.bucket-euc { border-color: var(--amber-border); }',
      '.bucket-euc:hover { background: var(--amber-soft); border-color: var(--amber); }',
      '.game-feedback { margin-top: 16px; padding: 14px 16px; border-radius: var(--radius-lg); border: 1px solid var(--border-subtle); font-size: 0.9rem; }',
      '.game-feedback.ok { background: var(--emerald-soft); border-color: var(--emerald-border); }',
      '.game-feedback.bad { background: var(--rose-soft); border-color: var(--rose-border); }',
      '.proof-selector { display: grid; grid-template-columns: repeat(auto-fill, minmax(235px, 1fr)); gap: 10px; margin-bottom: 18px; }',
      '.proof-thm-btn { text-align: left; padding: 12px 14px; border-radius: var(--radius-md); border: 1px solid var(--border-subtle); background: var(--bg-input); cursor: pointer; transition: all 0.15s ease; }',
      '.proof-thm-btn:hover { border-color: var(--cyan-border); }',
      '.proof-thm-btn.active { border-color: var(--cyan); background: var(--cyan-soft); }',
      '.proof-thm-btn.done { border-color: var(--emerald-border); }',
      '.proof-statement { padding: 16px 18px; border-radius: var(--radius-lg); background: var(--bg-input); border-left: 4px solid var(--violet); margin-bottom: 18px; font-size: 0.95rem; }',
      '.proof-col-box { background: var(--bg-input); border: 1px solid var(--border-subtle); border-radius: var(--radius-lg); padding: 16px; min-height: 280px; }',
      '.proof-col-box h4 { margin: 0 0 12px; font-size: 0.92rem; display: flex; justify-content: space-between; align-items: center; }',
      '.proof-chosen-row { display: flex; align-items: flex-start; gap: 10px; padding: 11px 12px; border-radius: var(--radius-md); border: 1px solid var(--cyan-border); background: var(--bg-card); margin-bottom: 8px; font-size: 0.88rem; }',
      '.proof-chosen-row.ok { border-color: var(--emerald); background: var(--emerald-soft); }',
      '.proof-chosen-row.bad { border-color: var(--rose); background: var(--rose-soft); }',
      '.proof-step-num { width: 24px; height: 24px; border-radius: 7px; background: var(--cyan-soft); color: var(--cyan); font-family: var(--font-mono); font-weight: 700; font-size: 0.78rem; display: inline-flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px; }',
      '.proof-step-actions { display: flex; flex-direction: column; gap: 4px; flex-shrink: 0; }',
      '.proof-mini-btn { border: 1px solid var(--border-subtle); background: var(--bg-input); border-radius: 6px; padding: 2px 7px; font-size: 0.74rem; cursor: pointer; }',
      '.proof-mini-btn:hover { border-color: var(--cyan); }',
      '.speedrun-options-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 18px; }',
      '.speedrun-options-grid .option-btn { margin-bottom: 0; align-items: center; }',
      '.summary-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(140px, 1fr)); gap: 12px; margin: 18px 0; }',
      '.summary-stat-box { background: var(--bg-input); border: 1px solid var(--border-subtle); border-radius: var(--radius-md); padding: 14px; text-align: center; }',
      '.summary-stat-box span { display: block; font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase; }',
      '.summary-stat-box strong { font-family: var(--font-mono); font-size: 1.35rem; color: var(--cyan); }',
      '.review-list { display: grid; gap: 8px; max-height: 260px; overflow-y: auto; margin-top: 12px; }',
      '.review-item { padding: 10px 14px; border-radius: var(--radius-md); background: var(--bg-input); border: 1px solid var(--border-subtle); font-size: 0.86rem; }',
      '.fc-toolbar { display: flex; flex-wrap: wrap; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 14px; }',
      '.fc-filter-group { display: flex; flex-wrap: wrap; gap: 8px; }',
      '.fc-stats-bar { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; padding: 10px 14px; border-radius: var(--radius-md); background: var(--bg-input); border: 1px solid var(--border-subtle); margin-bottom: 16px; font-size: 0.82rem; }',
      '.fc-face-scroll { overflow-y: auto; justify-content: flex-start; }',
      '.fc-inner { margin: auto 0; width: 100%; }',
      '.fc-srs-actions { display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-top: 16px; }',
      '.fc-nav-row { display: flex; justify-content: center; align-items: center; gap: 14px; margin-top: 12px; }',
      '.kbd-chip { font-family: var(--font-mono); font-size: 0.72rem; padding: 2px 6px; border-radius: 5px; border: 1px solid var(--border-strong); background: var(--bg-card); color: var(--text-muted); }',
      '@media (max-width: 680px) { .speedrun-options-grid { grid-template-columns: 1fr; } }'
    ].join('\n');
    document.head.appendChild(style);
  }

  /* =========================================================
     4. CONTROLLER STATE
     ========================================================= */

  var state = {
    container: null,
    activeGame: 'invariants',
    timers: {
      blitz: null,
      speedrun: null,
      speedrunNext: null
    },
    keyHandler: null,
    blitz: null,
    proofs: null,
    speedrun: null,
    flashcards: null,
    transform: null
  };

  function clearGameTimers() {
    if (state.timers.blitz) {
      clearInterval(state.timers.blitz);
      state.timers.blitz = null;
    }
    if (state.timers.speedrun) {
      clearInterval(state.timers.speedrun);
      state.timers.speedrun = null;
    }
    if (state.timers.speedrunNext) {
      clearTimeout(state.timers.speedrunNext);
      state.timers.speedrunNext = null;
    }
    if (state.timers.transformRaf) {
      cancelAnimationFrame(state.timers.transformRaf);
      state.timers.transformRaf = null;
    }
  }

  function detachKeyHandler() {
    if (state.keyHandler) {
      document.removeEventListener('keydown', state.keyHandler);
      state.keyHandler = null;
    }
  }

  function attachKeyHandler(fn) {
    detachKeyHandler();
    state.keyHandler = function (e) {
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      fn(e);
    };
    document.addEventListener('keydown', state.keyHandler);
  }

  function getStageEl() {
    return state.container ? state.container.querySelector('#games-stage') : null;
  }

  /* =========================================================
     5. GAME 1: INVARIANT BLITZ (THỢ SĂN BẤT BIẾN)
     ========================================================= */

  function initBlitzState() {
    state.blitz = {
      phase: 'ready',
      timeLeft: 60,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correct: 0,
      total: 0,
      queue: shuffle(BLITZ_ITEMS),
      qIndex: 0,
      lastFeedback: null,
      mistakes: [],
      highScore: Number(lsGet(STORAGE_KEYS.BLITZ_HIGH, 0)) || 0,
      isNewRecord: false
    };
  }

  function startBlitz() {
    clearGameTimers();
    initBlitzState();
    state.blitz.phase = 'playing';
    renderBlitz();

    state.timers.blitz = setInterval(function () {
      if (!state.blitz || state.blitz.phase !== 'playing') return;
      state.blitz.timeLeft -= 1;
      if (state.blitz.timeLeft <= 0) {
        state.blitz.timeLeft = 0;
        finishBlitz();
      } else {
        var tEl = state.container && state.container.querySelector('#blitz-timer');
        if (tEl) {
          tEl.textContent = state.blitz.timeLeft + 's';
          if (state.blitz.timeLeft <= 10) tEl.classList.add('hud-timer-urgent');
        }
      }
    }, 1000);
  }

  function getBlitzMultiplier(streak) {
    if (streak >= 6) return 3;
    if (streak >= 3) return 2;
    return 1;
  }

  function answerBlitz(chosenGroup) {
    var b = state.blitz;
    if (!b || b.phase !== 'playing') return;
    var item = b.queue[b.qIndex];
    if (!item) return;

    var isCorrect = item.group === chosenGroup;
    b.total += 1;

    var groupNames = {
      afin: 'Hình học Afin ($\\mathcal{A}^n$)',
      similarity: 'Hình học Đồng dạng ($\\mathcal{S}^n$)',
      euclid: 'Hình học Ơclit ($\\mathcal{D}^n$)'
    };

    if (isCorrect) {
      b.correct += 1;
      b.streak += 1;
      if (b.streak > b.bestStreak) b.bestStreak = b.streak;
      var mult = getBlitzMultiplier(b.streak);
      var pts = 10 * mult;
      b.score += pts;
      b.lastFeedback = {
        ok: true,
        text: 'Chính xác! (+' + pts + ' điểm, combo x' + mult + ') — <strong>' + item.title + '</strong>: ' + item.explain
      };
    } else {
      b.streak = 0;
      b.mistakes.push({
        title: item.title,
        chosen: groupNames[chosenGroup],
        correct: groupNames[item.group],
        explain: item.explain
      });
      b.lastFeedback = {
        ok: false,
        text: 'Chưa đúng! <strong>' + item.title + '</strong> thuộc <strong>' + groupNames[item.group] + '</strong>. ' + item.explain
      };
    }

    b.qIndex += 1;
    if (b.qIndex >= b.queue.length) {
      b.queue = shuffle(BLITZ_ITEMS);
      b.qIndex = 0;
      b.score += 30;
    }

    renderBlitz();
  }

  function finishBlitz() {
    clearGameTimers();
    var b = state.blitz;
    if (!b || b.phase === 'summary') return;
    b.phase = 'summary';

    if (b.score > b.highScore) {
      b.highScore = b.score;
      b.isNewRecord = true;
      lsSet(STORAGE_KEYS.BLITZ_HIGH, b.highScore);
    }

    var xpEarned = Math.min(120, Math.max(10, Math.round(b.score / 4)));
    if (b.total > 0) {
      addXP(xpEarned, 'Hoàn thành Thợ Săn Bất Biến (+' + xpEarned + ' XP)');
    }
    var acc = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
    if (b.score >= 100 || (b.correct >= 10 && acc >= 75)) {
      unlockBadge('invariant_hunter');
    }

    renderBlitz();
  }

  function renderBlitz() {
    var stage = getStageEl();
    if (!stage) return;
    if (!state.blitz) initBlitzState();
    var b = state.blitz;

    attachKeyHandler(function (e) {
      if (!state.blitz || state.blitz.phase !== 'playing') return;
      if (e.key === '1') answerBlitz('afin');
      else if (e.key === '2') answerBlitz('similarity');
      else if (e.key === '3') answerBlitz('euclid');
    });

    if (b.phase === 'ready') {
      stage.innerHTML = [
        '<div class="game-arena">',
        '  <div class="game-hud">',
        '    <div class="hud-stat"><span>Thời gian</span><strong>60s</strong></div>',
        '    <div class="hud-stat"><span>Ngân hàng mục</span><strong>' + BLITZ_ITEMS.length + ' khái niệm</strong></div>',
        '    <div class="hud-stat"><span>Kỷ lục cá nhân</span><strong style="color:var(--amber)">' + b.highScore + ' đ</strong></div>',
        '  </div>',
        '  <div class="blitz-card">',
        '    <span class="tag tag-cyan">Chương trình Erlangen — Felix Klein</span>',
        '    <h3 class="blitz-card-title">Thợ Săn Bất Biến (60 Giây)</h3>',
        '    <p class="blitz-card-sub">Phân loại nhanh từng khái niệm hình học vào đúng không gian hẹp nhất mà nó xuất hiện lần đầu làm bất biến: <strong>Afin ($\\mathcal{A}^n$)</strong>, <strong>Đồng dạng ($\\mathcal{S}^n$)</strong> hay <strong>Ơclit ($\\mathcal{D}^n$)</strong>.</p>',
        '    <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:10px;margin:18px 0 22px;font-size:0.84rem;color:var(--text-secondary)">',
        '      <span class="tag tag-cyan">Afin: song song, tỉ số đơn, trung điểm, tâm bậc 2</span>',
        '      <span class="tag tag-violet">Đồng dạng: góc, vuông góc, tỉ số đoạn, đường tròn</span>',
        '      <span class="tag tag-amber">Ơclit: độ dài tuyệt đối, bán kính, phương tích, thể tích</span>',
        '    </div>',
        '    <button class="btn btn-primary" id="blitz-start-btn">Bắt đầu Săn Bất Biến (60s)</button>',
        '  </div>',
        '</div>'
      ].join('');
      stage.querySelector('#blitz-start-btn').addEventListener('click', startBlitz);
      renderMath(stage);
      return;
    }

    if (b.phase === 'summary') {
      var acc = b.total > 0 ? Math.round((b.correct / b.total) * 100) : 0;
      var mistakesHtml = '';
      if (b.mistakes.length > 0) {
        mistakesHtml = '<h4 style="margin:18px 0 6px;">Các khái niệm cần lưu ý (' + b.mistakes.length + '):</h4><div class="review-list">' +
          b.mistakes.map(function (m) {
            return '<div class="review-item"><strong>' + m.title + '</strong> — Bạn chọn: <span style="color:var(--rose)">' + m.chosen + '</span> | Đúng: <span style="color:var(--emerald)">' + m.correct + '</span><br><small style="color:var(--text-muted)">' + m.explain + '</small></div>';
          }).join('') +
          '</div>';
      } else if (b.total > 0) {
        mistakesHtml = '<div class="game-feedback ok">Tuyệt vời! Bạn không mắc lỗi sai nào trong suốt hiệp đấu!</div>';
      }

      stage.innerHTML = [
        '<div class="game-arena">',
        '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">',
        '    <h3 style="margin:0;font-family:var(--font-display);">Tổng kết Thợ Săn Bất Biến</h3>',
        b.isNewRecord ? '<span class="tag tag-amber">Kỷ lục mới!</span>' : '',
        '  </div>',
        '  <div class="summary-grid">',
        '    <div class="summary-stat-box"><span>Tổng điểm</span><strong>' + b.score + '</strong></div>',
        '    <div class="summary-stat-box"><span>Đúng / Tổng</span><strong>' + b.correct + '/' + b.total + '</strong></div>',
        '    <div class="summary-stat-box"><span>Độ chính xác</span><strong>' + acc + '%</strong></div>',
        '    <div class="summary-stat-box"><span>Combo tối đa</span><strong>' + b.bestStreak + '</strong></div>',
        '    <div class="summary-stat-box"><span>Kỷ lục</span><strong style="color:var(--amber)">' + b.highScore + '</strong></div>',
        '  </div>',
        mistakesHtml,
        '  <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap;">',
        '    <button class="btn btn-primary" id="blitz-replay-btn">Chơi lại 60s</button>',
        '    <button class="btn btn-ghost" id="blitz-back-btn">Về màn hình giới thiệu</button>',
        '  </div>',
        '</div>'
      ].join('');

      stage.querySelector('#blitz-replay-btn').addEventListener('click', startBlitz);
      stage.querySelector('#blitz-back-btn').addEventListener('click', function () {
        initBlitzState();
        renderBlitz();
      });
      renderMath(stage);
      return;
    }

    var item = b.queue[b.qIndex];
    var mult = getBlitzMultiplier(b.streak);
    var fbHtml = b.lastFeedback
      ? '<div class="game-feedback ' + (b.lastFeedback.ok ? 'ok' : 'bad') + '">' + b.lastFeedback.text + '</div>'
      : '';

    stage.innerHTML = [
      '<div class="game-arena">',
      '  <div class="game-hud">',
      '    <div class="hud-stat"><span>Thời gian</span><strong id="blitz-timer" class="' + (b.timeLeft <= 10 ? 'hud-timer-urgent' : '') + '">' + b.timeLeft + 's</strong></div>',
      '    <div class="hud-stat"><span>Điểm số</span><strong style="color:var(--cyan)">' + b.score + '</strong></div>',
      '    <div class="hud-stat"><span>Combo</span><strong style="color:var(--amber)">x' + mult + ' (' + b.streak + ')</strong></div>',
      '    <div class="hud-stat"><span>Đã trả lời</span><strong>' + b.total + ' (' + b.correct + ' đúng)</strong></div>',
      '    <button class="btn btn-sm btn-ghost" id="blitz-stop-btn">Kết thúc sớm</button>',
      '  </div>',
      '  <div class="blitz-card">',
      '    <span class="tag tag-cyan">Phân loại bất biến</span>',
      '    <div class="blitz-card-title">' + item.title + '</div>',
      '    <p class="blitz-card-sub">' + item.subtitle + '</p>',
      '  </div>',
      '  <div class="blitz-buckets">',
      '    <button class="bucket-btn bucket-afin" data-group="afin">',
      '      <strong>Hình học Afin ($\\mathcal{A}^n$)</strong>',
      '      <small>Bất biến mọi phép afin &nbsp;<span class="kbd-chip">1</span></small>',
      '    </button>',
      '    <button class="bucket-btn bucket-sim" data-group="similarity">',
      '      <strong>Đồng dạng ($\\mathcal{S}^n$)</strong>',
      '      <small>Góc, vuông góc, tỉ số &nbsp;<span class="kbd-chip">2</span></small>',
      '    </button>',
      '    <button class="bucket-btn bucket-euc" data-group="euclid">',
      '      <strong>Hình học Ơclit ($\\mathcal{D}^n$)</strong>',
      '      <small>Độ dài, phương tích, thể tích &nbsp;<span class="kbd-chip">3</span></small>',
      '    </button>',
      '  </div>',
      fbHtml,
      '</div>'
    ].join('');

    var bucketBtns = stage.querySelectorAll('.bucket-btn');
    for (var i = 0; i < bucketBtns.length; i++) {
      bucketBtns[i].addEventListener('click', function () {
        answerBlitz(this.getAttribute('data-group'));
      });
    }
    stage.querySelector('#blitz-stop-btn').addEventListener('click', finishBlitz);
    renderMath(stage);
  }

  /* =========================================================
     6. GAME 2: PROOF BUILDER (LẮP RÁP CHỨNG MINH)
     ========================================================= */

  function initProofsState() {
    var doneList = lsGet(STORAGE_KEYS.PROOFS_DONE, []);
    if (!Array.isArray(doneList)) doneList = [];
    state.proofs = {
      selectedIdx: 0,
      doneIds: doneList,
      pool: [],
      chosen: [],
      checkResult: null
    };
    loadProofTheorem(0);
  }

  function loadProofTheorem(idx) {
    var p = state.proofs;
    p.selectedIdx = idx;
    var thm = PROOF_THEOREMS[idx];
    var pieces = [];
    for (var i = 0; i < thm.steps.length; i++) {
      pieces.push({
        uid: 's_' + i,
        order: i,
        text: thm.steps[i],
        isDistractor: false,
        reason: ''
      });
    }
    for (var j = 0; j < thm.distractors.length; j++) {
      pieces.push({
        uid: 'd_' + j,
        order: -1,
        text: thm.distractors[j].text,
        isDistractor: true,
        reason: thm.distractors[j].reason
      });
    }
    p.pool = shuffle(pieces);
    p.chosen = [];
    p.checkResult = null;
  }

  function pickProofPiece(uid) {
    var p = state.proofs;
    for (var i = 0; i < p.pool.length; i++) {
      if (p.pool[i].uid === uid) {
        var piece = p.pool.splice(i, 1)[0];
        p.chosen.push(piece);
        p.checkResult = null;
        renderProofs();
        return;
      }
    }
  }

  function removeProofPiece(idx) {
    var p = state.proofs;
    if (idx < 0 || idx >= p.chosen.length) return;
    var piece = p.chosen.splice(idx, 1)[0];
    p.pool.push(piece);
    p.checkResult = null;
    renderProofs();
  }

  function moveProofPiece(idx, delta) {
    var p = state.proofs;
    var next = idx + delta;
    if (next < 0 || next >= p.chosen.length) return;
    var tmp = p.chosen[idx];
    p.chosen[idx] = p.chosen[next];
    p.chosen[next] = tmp;
    p.checkResult = null;
    renderProofs();
  }

  function checkProof() {
    var p = state.proofs;
    var thm = PROOF_THEOREMS[p.selectedIdx];
    var requiredLen = thm.steps.length;

    var rowStatuses = [];
    var hasDistractor = false;
    var distractorNotes = [];
    var allOrdered = p.chosen.length === requiredLen;

    for (var i = 0; i < p.chosen.length; i++) {
      var item = p.chosen[i];
      if (item.isDistractor) {
        hasDistractor = true;
        allOrdered = false;
        rowStatuses.push('bad');
        distractorNotes.push(item.reason);
      } else if (item.order === i) {
        rowStatuses.push('ok');
      } else {
        allOrdered = false;
        rowStatuses.push('bad');
      }
    }

    if (allOrdered && !hasDistractor) {
      var isFirstTime = p.doneIds.indexOf(thm.id) === -1;
      if (isFirstTime) {
        p.doneIds.push(thm.id);
        lsSet(STORAGE_KEYS.PROOFS_DONE, p.doneIds);
        addXP(40, 'Chứng minh thành công: ' + thm.title + ' (+40 XP)');
        if (p.doneIds.length === PROOF_THEOREMS.length) {
          addXP(100, 'Hoàn tất trọn bộ 6 định lí Lắp Ráp Chứng Minh (+100 XP)');
        }
      } else {
        addXP(10, 'Ôn lại chứng minh: ' + thm.title + ' (+10 XP)');
      }
      unlockBadge('proof_master');

      p.checkResult = {
        ok: true,
        rowStatuses: rowStatuses,
        message: 'Chính xác tuyệt đối! Bạn đã sắp xếp đúng cả ' + requiredLen + ' bước suy luận và loại bỏ toàn bộ bước gây nhiễu.' +
          (isFirstTime ? ' (+40 XP & mở khóa huy hiệu Proof Master!)' : '')
      };
    } else {
      var hints = [];
      if (hasDistractor) {
        hints.push('Bạn đã chọn nhầm mảnh gây nhiễu sai logic: ' + distractorNotes.join(' | '));
      }
      if (p.chosen.length < requiredLen) {
        hints.push('Bài chứng minh cần đúng ' + requiredLen + ' bước chuẩn (hiện mới có ' + p.chosen.length + ' mảnh).');
      } else if (p.chosen.length > requiredLen) {
        hints.push('Số mảnh vượt quá ' + requiredLen + ' bước chuẩn — hãy loại bỏ mảnh gây nhiễu.');
      } else if (!hasDistractor) {
        hints.push('Đủ số mảnh chuẩn nhưng thứ tự logic chưa khớp ở các bước tô đỏ.');
      }
      p.checkResult = {
        ok: false,
        rowStatuses: rowStatuses,
        message: hints.join(' ')
      };
    }

    renderProofs();
  }

  function renderProofs() {
    var stage = getStageEl();
    if (!stage) return;
    detachKeyHandler();
    if (!state.proofs) initProofsState();

    var p = state.proofs;
    var thm = PROOF_THEOREMS[p.selectedIdx];

    var selectorHtml = PROOF_THEOREMS.map(function (t, idx) {
      var isDone = p.doneIds.indexOf(t.id) !== -1;
      var cls = 'proof-thm-btn' + (idx === p.selectedIdx ? ' active' : '') + (isDone ? ' done' : '');
      return '<button class="' + cls + '" data-proof-idx="' + idx + '">' +
        '<div style="display:flex;justify-content:space-between;gap:6px;align-items:center;margin-bottom:4px;">' +
        '  <span class="tag ' + (isDone ? 'tag-emerald' : 'tag-violet') + '">' + (isDone ? 'Đã xong' : t.badge) + '</span>' +
        '</div>' +
        '<strong style="font-size:0.88rem;display:block;">' + (idx + 1) + '. ' + t.title + '</strong>' +
        '</button>';
    }).join('');

    var poolHtml = p.pool.length > 0
      ? p.pool.map(function (piece) {
          return '<button class="proof-step-chip" data-pick-uid="' + piece.uid + '">+ ' + piece.text + '</button>';
        }).join('')
      : '<p style="color:var(--text-muted);font-size:0.86rem;">Kho mảnh ghép đã được chọn hết.</p>';

    var chosenHtml = p.chosen.length > 0
      ? p.chosen.map(function (piece, idx) {
          var statusCls = '';
          if (p.checkResult && p.checkResult.rowStatuses[idx]) {
            statusCls = ' ' + p.checkResult.rowStatuses[idx];
          }
          return '<div class="proof-chosen-row' + statusCls + '">' +
            '  <span class="proof-step-num">' + (idx + 1) + '</span>' +
            '  <div style="flex:1;">' + piece.text + '</div>' +
            '  <div class="proof-step-actions">' +
            '    <button class="proof-mini-btn" data-move="' + idx + ':-1" title="Lên">&uarr;</button>' +
            '    <button class="proof-mini-btn" data-move="' + idx + ':1" title="Xuống">&darr;</button>' +
            '    <button class="proof-mini-btn" data-remove="' + idx + '" title="Bỏ ra">&times;</button>' +
            '  </div>' +
            '</div>';
        }).join('')
      : '<p style="color:var(--text-muted);font-size:0.86rem;">Bấm vào các mảnh ghép bên trái theo đúng trình tự suy luận để lắp ráp bài chứng minh.</p>';

    var resultHtml = p.checkResult
      ? '<div class="game-feedback ' + (p.checkResult.ok ? 'ok' : 'bad') + '">' + p.checkResult.message + '</div>'
      : '';

    stage.innerHTML = [
      '<div class="game-arena">',
      '  <div class="game-hud">',
      '    <div class="hud-stat"><span>Tiến độ chứng minh</span><strong style="color:var(--emerald)">' + p.doneIds.length + ' / ' + PROOF_THEOREMS.length + '</strong></div>',
      '    <div class="hud-stat"><span>Định lí đang chọn</span><strong>#' + (p.selectedIdx + 1) + ' (' + thm.steps.length + ' bước chuẩn)</strong></div>',
      '    <span class="tag tag-amber">Có bước gây nhiễu sai logic — hãy cẩn thận!</span>',
      '  </div>',
      '  <div class="proof-selector">' + selectorHtml + '</div>',
      '  <div class="proof-statement"><strong>Đề bài:</strong> ' + thm.statement + '</div>',
      '  <div class="proof-columns">',
      '    <div class="proof-col-box">',
      '      <h4><span>Kho mảnh ghép (đã xáo trộn)</span><span class="tag">' + p.pool.length + ' mảnh</span></h4>',
      poolHtml,
      '    </div>',
      '    <div class="proof-col-box">',
      '      <h4><span>Bài chứng minh của bạn</span><span class="tag tag-cyan">' + p.chosen.length + ' / ' + thm.steps.length + ' bước</span></h4>',
      chosenHtml,
      '    </div>',
      '  </div>',
      '  <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:16px;">',
      '    <button class="btn btn-emerald" id="proof-check-btn"' + (p.chosen.length === 0 ? ' disabled' : '') + '>Kiểm tra chứng minh</button>',
      '    <button class="btn btn-ghost" id="proof-reset-btn">Xóa &amp; xáo trộn lại</button>',
      '  </div>',
      resultHtml,
      '</div>'
    ].join('');

    var thmBtns = stage.querySelectorAll('[data-proof-idx]');
    for (var i = 0; i < thmBtns.length; i++) {
      thmBtns[i].addEventListener('click', function () {
        loadProofTheorem(Number(this.getAttribute('data-proof-idx')));
        renderProofs();
      });
    }

    var pickBtns = stage.querySelectorAll('[data-pick-uid]');
    for (var j = 0; j < pickBtns.length; j++) {
      pickBtns[j].addEventListener('click', function () {
        pickProofPiece(this.getAttribute('data-pick-uid'));
      });
    }

    var moveBtns = stage.querySelectorAll('[data-move]');
    for (var k = 0; k < moveBtns.length; k++) {
      moveBtns[k].addEventListener('click', function () {
        var parts = this.getAttribute('data-move').split(':');
        moveProofPiece(Number(parts[0]), Number(parts[1]));
      });
    }

    var remBtns = stage.querySelectorAll('[data-remove]');
    for (var r = 0; r < remBtns.length; r++) {
      remBtns[r].addEventListener('click', function () {
        removeProofPiece(Number(this.getAttribute('data-remove')));
      });
    }

    stage.querySelector('#proof-check-btn').addEventListener('click', checkProof);
    stage.querySelector('#proof-reset-btn').addEventListener('click', function () {
      loadProofTheorem(p.selectedIdx);
      renderProofs();
    });

    renderMath(stage);
  }

  /* =========================================================
     7. GAME 3: SPEEDRUN 60s (BÁC SĨ TỌA ĐỘ 60s)
     ========================================================= */

  function makeUniqueOptions(correctLatex, candidates) {
    var set = [correctLatex];
    for (var i = 0; i < candidates.length && set.length < 4; i++) {
      if (set.indexOf(candidates[i]) === -1) {
        set.push(candidates[i]);
      }
    }
    var salt = 1;
    while (set.length < 4) {
      var fallback = '$' + (salt * 7 + 3) + '$';
      if (set.indexOf(fallback) === -1) set.push(fallback);
      salt += 1;
    }
    var indexed = set.map(function (txt, idx) {
      return { text: txt, isCorrect: idx === 0 };
    });
    return shuffle(indexed);
  }

  function genVectorOrCenter() {
    var subtype = randInt(1, 3);
    if (subtype === 1) {
      var ax = randInt(-5, 5), ay = randInt(-5, 5), az = randInt(-4, 4);
      var bx = randInt(-5, 5), by = randInt(-5, 5), bz = randInt(-4, 4);
      if (ax === bx && ay === by && az === bz) bx += 2;
      var dx = bx - ax, dy = by - ay, dz = bz - az;
      var ans = '$' + fmtTuple([dx, dy, dz]) + '$';
      var cands = [
        '$' + fmtTuple([-dx, -dy, -dz]) + '$',
        '$' + fmtTuple([ax + bx, ay + by, az + bz]) + '$',
        '$' + fmtTuple([dx, -dy, dz]) + '$',
        '$' + fmtTuple([dx + 1, dy, dz - 1]) + '$'
      ];
      return {
        tag: 'Vectơ chỉ phương',
        prompt: 'Trong $\\mathcal{A}^3$, cho $A' + fmtTuple([ax, ay, az]) + '$ và $B' + fmtTuple([bx, by, bz]) + '$. Tọa độ $\\overrightarrow{AB}$ là:',
        options: makeUniqueOptions(ans, cands),
        explain: '$\\overrightarrow{AB} = B - A = ' + fmtTuple([dx, dy, dz]) + '$.'
      };
    }

    if (subtype === 2) {
      var ix = randInt(-4, 4), iy = randInt(-4, 4), iz = randInt(-3, 3);
      var vx = randInt(-4, 4), vy = randInt(-4, 4), vz = randInt(-3, 3);
      var pA = [ix - vx, iy - vy, iz - vz];
      var pB = [ix + vx, iy + vy, iz + vz];
      var ansM = '$' + fmtTuple([ix, iy, iz]) + '$';
      var candsM = [
        '$' + fmtTuple([2 * ix, 2 * iy, 2 * iz]) + '$',
        '$' + fmtTuple([vx, vy, vz]) + '$',
        '$' + fmtTuple([ix + 1, iy, iz - 1]) + '$',
        '$' + fmtTuple([-ix, -iy, -iz]) + '$'
      ];
      return {
        tag: 'Trung điểm',
        prompt: 'Trong $\\mathcal{A}^3$, tìm tọa độ trung điểm $I$ của đoạn $AB$ với $A' + fmtTuple(pA) + '$ và $B' + fmtTuple(pB) + '$:',
        options: makeUniqueOptions(ansM, candsM),
        explain: '$I = \\frac{A + B}{2} = ' + fmtTuple([ix, iy, iz]) + '$.'
      };
    }

    var gx = randInt(-3, 3), gy = randInt(-3, 3);
    var a1 = randInt(-5, 5), a2 = randInt(-5, 5);
    var b1 = randInt(-5, 5), b2 = randInt(-5, 5);
    var c1 = 3 * gx - a1 - b1;
    var c2 = 3 * gy - a2 - b2;
    var ansG = '$' + fmtTuple([gx, gy]) + '$';
    var candsG = [
      '$' + fmtTuple([gx + 1, gy]) + '$',
      '$' + fmtTuple([gx, gy - 1]) + '$',
      '$' + fmtTuple([3 * gx, 3 * gy]) + '$',
      '$' + fmtTuple([-gx, -gy]) + '$'
    ];
    return {
      tag: 'Trọng tâm $\\triangle ABC$',
      prompt: 'Trong $\\mathcal{A}^2$, tìm trọng tâm $G$ của tam giác $A' + fmtTuple([a1, a2]) + ',\\; B' + fmtTuple([b1, b2]) + ',\\; C' + fmtTuple([c1, c2]) + '$:',
      options: makeUniqueOptions(ansG, candsG),
      explain: '$G = \\frac{A + B + C}{3} = ' + fmtTuple([gx, gy]) + '$.'
    };
  }

  function genAffineDependence() {
    var x1 = randInt(-2, 3), y1 = randInt(-2, 3);
    var u1 = randInt(-3, 3), u2 = randInt(-3, 3);
    if (u1 === 0 && u2 === 0) u1 = 2;
    var x2 = x1 + u1, y2 = y1 + u2;
    var makeCollinear = Math.random() < 0.42;
    var v1, v2;
    if (makeCollinear) {
      var k = pickOne([-2, -1, 2, 3]);
      v1 = k * u1;
      v2 = k * u2;
    } else {
      v1 = randInt(-3, 3);
      v2 = randInt(-3, 3);
      if (u1 * v2 - u2 * v1 === 0) v2 += 1;
      if (u1 * v2 - u2 * v1 === 0) v1 += 1;
    }
    var x3 = x1 + v1, y3 = y1 + v2;
    var detVal = u1 * v2 - u2 * v1;

    var ansText = detVal === 0
      ? '$D = 0$, phụ thuộc afin (thẳng hàng)'
      : '$D = ' + detVal + ' \\neq 0$, độc lập afin';

    var cands = [
      '$D = ' + (-detVal === 0 ? 2 : -detVal) + ' \\neq 0$, độc lập afin',
      '$D = ' + (detVal === 0 ? 1 : 0) + '$, phụ thuộc afin (thẳng hàng)',
      '$D = ' + detVal + '$, phụ thuộc afin',
      '$D = ' + (detVal + 2) + ' \\neq 0$, độc lập afin'
    ];
    if (detVal !== 0) {
      cands.unshift('$D = ' + detVal + '$, phụ thuộc afin (thẳng hàng)');
      cands.unshift('$D = 0$, phụ thuộc afin (thẳng hàng)');
    } else {
      cands.unshift('$D = 0$, độc lập afin');
    }

    return {
      tag: 'Độc lập Afin',
      prompt: 'Trong $\\mathcal{A}^2$, tính $D = \\det(\\overrightarrow{AB}, \\overrightarrow{AC})$ và kết luận về 3 điểm $A' + fmtTuple([x1, y1]) + ',\\; B' + fmtTuple([x2, y2]) + ',\\; C' + fmtTuple([x3, y3]) + '$:',
      options: makeUniqueOptions(ansText, cands),
      explain: '$\\overrightarrow{AB}=' + fmtTuple([u1, u2]) + ',\\; \\overrightarrow{AC}=' + fmtTuple([v1, v2]) + ' \\Rightarrow D = (' + u1 + ')(' + v2 + ') - (' + u2 + ')(' + v1 + ') = ' + detVal + '$.'
    };
  }

  function genPointHyperplaneDist() {
    var configs = [
      { space: '\\mathcal{E}^2', vars: ['x', 'y'], n: [3, 4], norm: 5 },
      { space: '\\mathcal{E}^2', vars: ['x', 'y'], n: [5, -12], norm: 13 },
      { space: '\\mathcal{E}^3', vars: ['x', 'y', 'z'], n: [1, 2, 2], norm: 3 },
      { space: '\\mathcal{E}^3', vars: ['x', 'y', 'z'], n: [2, -1, 2], norm: 3 },
      { space: '\\mathcal{E}^3', vars: ['x', 'y', 'z'], n: [2, 3, -6], norm: 7 },
      { space: '\\mathcal{E}^4', vars: ['x_1', 'x_2', 'x_3', 'x_4'], n: [1, 1, 1, 1], norm: 2 },
      { space: '\\mathcal{E}^4', vars: ['x_1', 'x_2', 'x_3', 'x_4'], n: [1, 2, 2, 4], norm: 5 }
    ];
    var cfg = pickOne(configs);
    var pt = [];
    var dot = 0;
    for (var i = 0; i < cfg.n.length; i++) {
      var val = randInt(-3, 3);
      pt.push(val);
      dot += cfg.n[i] * val;
    }

    var cleanInt = Math.random() < 0.72;
    var numer = cleanInt ? randInt(1, 4) * cfg.norm : randInt(1, cfg.norm * 2 - 1);
    if (numer === 0) numer = cfg.norm;
    var sign = Math.random() < 0.5 ? 1 : -1;
    var c = sign * numer - dot;

    var ans = '$' + fmtFrac(numer, cfg.norm) + '$';
    var cands = [
      '$' + numer + '$',
      '$' + fmtFrac(numer + cfg.norm, cfg.norm) + '$',
      '$' + fmtFrac(Math.max(1, numer - 1), cfg.norm) + '$',
      '$' + fmtFrac(numer, cfg.norm + 1) + '$'
    ];

    var eq = fmtHyperplaneEq(cfg.n, c, cfg.vars);
    return {
      tag: 'Khoảng cách trong $' + cfg.space + '$',
      prompt: 'Tính khoảng cách từ $M' + fmtTuple(pt) + '$ đến siêu phẳng $(P):\\; ' + eq + '$ trong $' + cfg.space + '$:',
      options: makeUniqueOptions(ans, cands),
      explain: '$\\|\\vec{n}\\| = ' + cfg.norm + '$, thay $M$ vào vế trái được $|' + (sign * numer) + '| = ' + numer + ' \\Rightarrow d = ' + fmtFrac(numer, cfg.norm) + '$.'
    };
  }

  function genIsometryType() {
    var bank = [
      {
        mat: '\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}',
        ans: 'Phép dời hình loại 1 (thuận, $\\det = 1$)',
        explain: 'Ma trận trực giao (góc quay $90^\\circ$) và $\\det = 0 - (-1) = +1$.'
      },
      {
        mat: '\\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}',
        ans: 'Phép dời hình loại 2 (nghịch, $\\det = -1$)',
        explain: 'Ma trận trực giao (đối xứng qua $y=x$) và $\\det = 0 - 1 = -1$.'
      },
      {
        mat: '\\begin{pmatrix} -1 & 0 \\\\ 0 & -1 \\end{pmatrix}',
        ans: 'Phép dời hình loại 1 (thuận, $\\det = 1$)',
        explain: 'Các cột trực chuẩn và $\\det = (-1)(-1) = +1$ (phép quay $180^\\circ$).'
      },
      {
        mat: '\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}',
        ans: 'Phép dời hình loại 2 (nghịch, $\\det = -1$)',
        explain: 'Ma trận trực giao (đối xứng qua trục $Ox$) và $\\det = -1$.'
      },
      {
        mat: '\\frac{1}{5}\\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix}',
        ans: 'Phép dời hình loại 1 (thuận, $\\det = 1$)',
        explain: 'Các cột có độ dài $1$, trực giao, và $\\det = \\frac{9+16}{25} = +1$.'
      },
      {
        mat: '\\frac{1}{5}\\begin{pmatrix} 3 & 4 \\\\ 4 & -3 \\end{pmatrix}',
        ans: 'Phép dời hình loại 2 (nghịch, $\\det = -1$)',
        explain: 'Các cột trực chuẩn và $\\det = \\frac{-9-16}{25} = -1$.'
      },
      {
        mat: '\\frac{1}{13}\\begin{pmatrix} 5 & -12 \\\\ 12 & 5 \\end{pmatrix}',
        ans: 'Phép dời hình loại 1 (thuận, $\\det = 1$)',
        explain: 'Các cột trực chuẩn ($5^2+12^2=13^2$) và $\\det = +1$.'
      },
      {
        mat: '\\begin{pmatrix} 2 & 0 \\\\ 0 & \\frac{1}{2} \\end{pmatrix}',
        ans: 'Không phải phép dời hình (không trực giao)',
        explain: 'Dù $\\det = 1$ nhưng $A^T A \\neq I_2$ nên không bảo toàn khoảng cách.'
      },
      {
        mat: '\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}',
        ans: 'Không phải phép dời hình (đồng dạng $k=2$)',
        explain: '$\\det = 4 \\neq \\pm 1$, đây là phép vị tự tỉ số $2$, không phải phép dời hình.'
      }
    ];

    var item = pickOne(bank);
    var allChoices = [
      'Phép dời hình loại 1 (thuận, $\\det = 1$)',
      'Phép dời hình loại 2 (nghịch, $\\det = -1$)',
      'Không phải phép dời hình (không trực giao)',
      'Không phải phép dời hình (đồng dạng $k=2$)',
      'Phép afin suy biến ($\\det = 0$)'
    ];

    return {
      tag: 'Phân loại phép dời hình',
      prompt: 'Trong $\\mathcal{E}^2$ với mục tiêu trực chuẩn, phép biến đổi có ma trận $A = ' + item.mat + '$ là:',
      options: makeUniqueOptions(item.ans, allChoices),
      explain: item.explain
    };
  }

  function genPowerOfPoint() {
    var useCenterForm = Math.random() < 0.55;
    if (useCenterForm) {
      var ix = randInt(-3, 3), iy = randInt(-3, 3);
      var mx = randInt(-4, 4), my = randInt(-4, 4);
      var r = randInt(2, 6);
      var d2 = (mx - ix) * (mx - ix) + (my - iy) * (my - iy);
      var pVal = d2 - r * r;
      var ans = '$' + pVal + '$';
      var cands = [
        '$' + (d2 + r * r) + '$',
        '$' + (r * r - d2) + '$',
        '$' + (pVal + 2) + '$',
        '$' + (pVal - r) + '$'
      ];
      return {
        tag: 'Phương tích (tâm & bán kính)',
        prompt: 'Trong $\\mathcal{E}^2$, cho đường tròn $(C)$ tâm $I' + fmtTuple([ix, iy]) + '$, bán kính $R = ' + r + '$. Phương tích của $M' + fmtTuple([mx, my]) + '$ đối với $(C)$ là:',
        options: makeUniqueOptions(ans, cands),
        explain: '$\\mathcal{P}_{M/(C)} = IM^2 - R^2 = ' + d2 + ' - ' + (r * r) + ' = ' + pVal + '$.'
      };
    }

    var p = randInt(-3, 3), q = randInt(-3, 3);
    var c = randInt(-8, 6);
    if (p * p + q * q - c <= 0) c = p * p + q * q - 4;
    var x0 = randInt(-3, 3), y0 = randInt(-3, 3);
    var val = x0 * x0 + y0 * y0 + 2 * p * x0 + 2 * q * y0 + c;
    var cTerm = c === 0 ? '' : (c > 0 ? ' + ' + c : ' - ' + Math.abs(c));
    var eq = 'x^2 + y^2' + fmtLinTerm(2 * p, 'x', false) + fmtLinTerm(2 * q, 'y', false) + cTerm + ' = 0';
    var ans2 = '$' + val + '$';
    var cands2 = [
      '$' + (-val) + '$',
      '$' + (val + 4) + '$',
      '$' + (val - 2) + '$',
      '$' + Math.abs(val + 1) + '$'
    ];
    return {
      tag: 'Phương tích (dạng tổng quát)',
      prompt: 'Tính phương tích của $M' + fmtTuple([x0, y0]) + '$ đối với $(C):\\; ' + eq + '$:',
      options: makeUniqueOptions(ans2, cands2),
      explain: 'Thay tọa độ $M$ vào vế trái: $(' + x0 + ')^2 + (' + y0 + ')^2 + (' + (2 * p) + ')(' + x0 + ') + (' + (2 * q) + ')(' + y0 + ') + (' + c + ') = ' + val + '$.'
    };
  }

  function generateSpeedrunQuestion() {
    var gens = [
      genVectorOrCenter,
      genAffineDependence,
      genPointHyperplaneDist,
      genIsometryType,
      genPowerOfPoint
    ];
    return pickOne(gens)();
  }

  function initSpeedrunState() {
    state.speedrun = {
      phase: 'ready',
      timeLeft: 60,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correct: 0,
      total: 0,
      currentQ: null,
      locked: false,
      chosenIdx: -1,
      feedback: null,
      history: [],
      highScore: Number(lsGet(STORAGE_KEYS.SPEEDRUN_HIGH, 0)) || 0,
      isNewRecord: false
    };
  }

  function startSpeedrun() {
    clearGameTimers();
    initSpeedrunState();
    state.speedrun.phase = 'playing';
    state.speedrun.currentQ = generateSpeedrunQuestion();
    renderSpeedrun();

    state.timers.speedrun = setInterval(function () {
      if (!state.speedrun || state.speedrun.phase !== 'playing') return;
      state.speedrun.timeLeft -= 1;
      if (state.speedrun.timeLeft <= 0) {
        state.speedrun.timeLeft = 0;
        finishSpeedrun();
      } else {
        var tEl = state.container && state.container.querySelector('#speedrun-timer');
        if (tEl) {
          tEl.textContent = state.speedrun.timeLeft + 's';
          if (state.speedrun.timeLeft <= 10) tEl.classList.add('hud-timer-urgent');
        }
      }
    }, 1000);
  }

  function advanceSpeedrunQuestion() {
    if (state.timers.speedrunNext) {
      clearTimeout(state.timers.speedrunNext);
      state.timers.speedrunNext = null;
    }
    var s = state.speedrun;
    if (!s || s.phase !== 'playing') return;
    s.locked = false;
    s.chosenIdx = -1;
    s.feedback = null;
    s.currentQ = generateSpeedrunQuestion();
    renderSpeedrun();
  }

  function answerSpeedrun(optIdx) {
    var s = state.speedrun;
    if (!s || s.phase !== 'playing' || s.locked) return;
    var q = s.currentQ;
    if (!q || !q.options[optIdx]) return;

    s.locked = true;
    s.chosenIdx = optIdx;
    s.total += 1;
    var chosen = q.options[optIdx];
    var correctOpt = null;
    for (var i = 0; i < q.options.length; i++) {
      if (q.options[i].isCorrect) correctOpt = q.options[i];
    }

    if (chosen.isCorrect) {
      s.correct += 1;
      s.streak += 1;
      if (s.streak > s.bestStreak) s.bestStreak = s.streak;
      var mult = getBlitzMultiplier(s.streak);
      var pts = 15 * mult;
      s.score += pts;
      s.feedback = {
        ok: true,
        text: 'Chuẩn xác! +' + pts + ' điểm (streak x' + mult + '). ' + q.explain
      };
      s.history.push({ prompt: q.prompt, ok: true, correct: correctOpt.text });
      renderSpeedrun();
      state.timers.speedrunNext = setTimeout(advanceSpeedrunQuestion, 550);
    } else {
      s.streak = 0;
      s.feedback = {
        ok: false,
        text: 'Sai rồi! Đáp án đúng: <strong>' + correctOpt.text + '</strong>. ' + q.explain
      };
      s.history.push({ prompt: q.prompt, ok: false, chosen: chosen.text, correct: correctOpt.text });
      renderSpeedrun();
      state.timers.speedrunNext = setTimeout(advanceSpeedrunQuestion, 1750);
    }
  }

  function finishSpeedrun() {
    clearGameTimers();
    var s = state.speedrun;
    if (!s || s.phase === 'summary') return;
    s.phase = 'summary';

    if (s.score > s.highScore) {
      s.highScore = s.score;
      s.isNewRecord = true;
      lsSet(STORAGE_KEYS.SPEEDRUN_HIGH, s.highScore);
    }

    var xpEarned = Math.min(130, Math.max(10, Math.round(s.score / 3)));
    if (s.total > 0) {
      addXP(xpEarned, 'Hoàn thành Bác Sĩ Tọa Độ 60s (+' + xpEarned + ' XP)');
    }
    if (s.correct >= 5 || s.score >= 75) {
      unlockBadge('coord_doctor');
    }

    renderSpeedrun();
  }

  function renderSpeedrun() {
    var stage = getStageEl();
    if (!stage) return;
    if (!state.speedrun) initSpeedrunState();
    var s = state.speedrun;

    attachKeyHandler(function (e) {
      if (!state.speedrun || state.speedrun.phase !== 'playing') return;
      if (!state.speedrun.locked) {
        if (e.key === '1') answerSpeedrun(0);
        else if (e.key === '2') answerSpeedrun(1);
        else if (e.key === '3') answerSpeedrun(2);
        else if (e.key === '4') answerSpeedrun(3);
      } else if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        advanceSpeedrunQuestion();
      }
    });

    if (s.phase === 'ready') {
      stage.innerHTML = [
        '<div class="game-arena">',
        '  <div class="game-hud">',
        '    <div class="hud-stat"><span>Thời gian</span><strong>60s</strong></div>',
        '    <div class="hud-stat"><span>Dạng toán sinh vô hạn</span><strong>5 chủ đề</strong></div>',
        '    <div class="hud-stat"><span>Kỷ lục cá nhân</span><strong style="color:var(--amber)">' + s.highScore + ' đ</strong></div>',
        '  </div>',
        '  <div class="blitz-card">',
        '    <span class="tag tag-amber">Bộ sinh bài toán số đẹp ngẫu nhiên</span>',
        '    <h3 class="blitz-card-title">Bác Sĩ Tọa Độ 60s</h3>',
        '    <p class="blitz-card-sub">Tính nhanh không giới hạn các bài toán tọa độ với số nguyên &amp; phân số đẹp: vectơ/trọng tâm, định thức độc lập afin, khoảng cách điểm-siêu phẳng, phân loại ma trận dời hình và phương tích.</p>',
        '    <div style="margin-top:20px;">',
        '      <button class="btn btn-amber" id="speedrun-start-btn">Bắt đầu Speedrun 60s</button>',
        '    </div>',
        '  </div>',
        '</div>'
      ].join('');
      stage.querySelector('#speedrun-start-btn').addEventListener('click', startSpeedrun);
      renderMath(stage);
      return;
    }

    if (s.phase === 'summary') {
      var acc = s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0;
      var histHtml = s.history.length > 0
        ? '<h4 style="margin:18px 0 6px;">Nhật ký hiệp đấu (' + s.history.length + ' câu):</h4><div class="review-list">' +
          s.history.map(function (h, i) {
            return '<div class="review-item"><strong>Câu ' + (i + 1) + ':</strong> ' + h.prompt + '<br>' +
              (h.ok
                ? '<span style="color:var(--emerald)">Đúng: ' + h.correct + '</span>'
                : '<span style="color:var(--rose)">Bạn chọn: ' + h.chosen + '</span> | <span style="color:var(--emerald)">Đúng: ' + h.correct + '</span>') +
              '</div>';
          }).join('') +
          '</div>'
        : '<p style="color:var(--text-muted);">Chưa có câu nào được trả lời trong hiệp này.</p>';

      stage.innerHTML = [
        '<div class="game-arena">',
        '  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;">',
        '    <h3 style="margin:0;font-family:var(--font-display);">Bảng Tổng Kết Bác Sĩ Tọa Độ</h3>',
        s.isNewRecord ? '<span class="tag tag-amber">Kỷ lục mới!</span>' : '',
        '  </div>',
        '  <div class="summary-grid">',
        '    <div class="summary-stat-box"><span>Điểm số</span><strong>' + s.score + '</strong></div>',
        '    <div class="summary-stat-box"><span>Số câu đúng</span><strong>' + s.correct + '/' + s.total + '</strong></div>',
        '    <div class="summary-stat-box"><span>Chính xác</span><strong>' + acc + '%</strong></div>',
        '    <div class="summary-stat-box"><span>Streak cao nhất</span><strong>' + s.bestStreak + '</strong></div>',
        '    <div class="summary-stat-box"><span>Kỷ lục</span><strong style="color:var(--amber)">' + s.highScore + '</strong></div>',
        '  </div>',
        histHtml,
        '  <div style="display:flex;gap:10px;margin-top:20px;flex-wrap:wrap;">',
        '    <button class="btn btn-amber" id="speedrun-replay-btn">Thử sức lại 60s</button>',
        '    <button class="btn btn-ghost" id="speedrun-back-btn">Quay lại màn hình chờ</button>',
        '  </div>',
        '</div>'
      ].join('');

      stage.querySelector('#speedrun-replay-btn').addEventListener('click', startSpeedrun);
      stage.querySelector('#speedrun-back-btn').addEventListener('click', function () {
        initSpeedrunState();
        renderSpeedrun();
      });
      renderMath(stage);
      return;
    }

    var q = s.currentQ;
    var mult = getBlitzMultiplier(s.streak);
    var letters = ['1', '2', '3', '4'];

    var optsHtml = q.options.map(function (opt, idx) {
      var cls = 'option-btn';
      if (s.locked) {
        if (opt.isCorrect) cls += ' correct';
        else if (idx === s.chosenIdx) cls += ' wrong';
      }
      return '<button class="' + cls + '" data-opt-idx="' + idx + '"' + (s.locked ? ' disabled' : '') + '>' +
        '  <span class="option-letter">' + letters[idx] + '</span>' +
        '  <span>' + opt.text + '</span>' +
        '</button>';
    }).join('');

    var fbHtml = s.feedback
      ? '<div class="game-feedback ' + (s.feedback.ok ? 'ok' : 'bad') + '" style="display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;">' +
        '  <div>' + s.feedback.text + '</div>' +
        '  <button class="btn btn-sm btn-ghost" id="speedrun-next-now">Câu tiếp &rarr;</button>' +
        '</div>'
      : '';

    stage.innerHTML = [
      '<div class="game-arena">',
      '  <div class="game-hud">',
      '    <div class="hud-stat"><span>Thời gian</span><strong id="speedrun-timer" class="' + (s.timeLeft <= 10 ? 'hud-timer-urgent' : '') + '">' + s.timeLeft + 's</strong></div>',
      '    <div class="hud-stat"><span>Điểm số</span><strong style="color:var(--cyan)">' + s.score + '</strong></div>',
      '    <div class="hud-stat"><span>Streak</span><strong style="color:var(--amber)">x' + mult + ' (' + s.streak + ')</strong></div>',
      '    <div class="hud-stat"><span>Đúng</span><strong>' + s.correct + '/' + s.total + '</strong></div>',
      '    <button class="btn btn-sm btn-ghost" id="speedrun-stop-btn">Kết thúc</button>',
      '  </div>',
      '  <div class="blitz-card" style="text-align:left;">',
      '    <span class="tag tag-amber">' + q.tag + '</span>',
      '    <div style="font-size:1.05rem;font-weight:600;margin-top:12px;">' + q.prompt + '</div>',
      '    <div class="speedrun-options-grid">' + optsHtml + '</div>',
      '  </div>',
      fbHtml,
      '</div>'
    ].join('');

    var optBtns = stage.querySelectorAll('[data-opt-idx]');
    for (var i = 0; i < optBtns.length; i++) {
      optBtns[i].addEventListener('click', function () {
        answerSpeedrun(Number(this.getAttribute('data-opt-idx')));
      });
    }
    var nextNow = stage.querySelector('#speedrun-next-now');
    if (nextNow) nextNow.addEventListener('click', advanceSpeedrunQuestion);
    stage.querySelector('#speedrun-stop-btn').addEventListener('click', finishSpeedrun);
    renderMath(stage);
  }

  /* =========================================================
     8. GAME 4: 3D FLASHCARDS (LEITNER SRS)
     ========================================================= */

  function getSourceFlashcards() {
    var rawList = (window.AfinApp && Array.isArray(window.AfinApp.FLASHCARDS) && window.AfinApp.FLASHCARDS.length > 0)
      ? window.AfinApp.FLASHCARDS
      : FALLBACK_FLASHCARDS;

    return rawList.map(function (raw, idx) {
      var chRaw = raw.chapter !== undefined ? raw.chapter : raw.ch;
      var chNum = 1;
      if (chRaw === 2 || chRaw === '2' || chRaw === 'ch2' || String(chRaw).indexOf('II') !== -1) {
        chNum = 2;
      }
      return {
        id: String(raw.id || ('fc_' + idx)),
        chapter: chNum,
        tag: raw.tag || raw.topic || raw.category || (chNum === 1 ? 'Chương I: Afin' : 'Chương II: Ơclit'),
        front: raw.front || raw.question || raw.q || raw.title || 'Câu hỏi #' + (idx + 1),
        back: raw.back || raw.answer || raw.a || raw.content || ''
      };
    });
  }

  function getSrsPriority(statusObj) {
    if (!statusObj) return 2;
    if (statusObj.status === 'unknown') return 0;
    if (statusObj.status === 'vague') return 1;
    if (statusObj.status === 'mastered') return 3;
    return 2;
  }

  function buildFlashcardDeck() {
    var f = state.flashcards;
    var allCards = getSourceFlashcards();
    var filtered = allCards.filter(function (c) {
      if (f.filter === 'ch1') return c.chapter === 1;
      if (f.filter === 'ch2') return c.chapter === 2;
      if (f.filter === 'unmastered') {
        var st = f.srsMap[c.id];
        return !st || st.status !== 'mastered';
      }
      return true;
    });

    filtered.sort(function (a, b) {
      var sa = f.srsMap[a.id];
      var sb = f.srsMap[b.id];
      var pa = getSrsPriority(sa);
      var pb = getSrsPriority(sb);
      if (pa !== pb) return pa - pb;
      var ta = sa ? sa.updatedAt : 0;
      var tb = sb ? sb.updatedAt : 0;
      return ta - tb;
    });

    f.deck = filtered;
    if (f.index >= f.deck.length) f.index = 0;
  }

  function initFlashcardsState() {
    var saved = lsGet(STORAGE_KEYS.FLASHCARDS_SRS, {});
    if (!saved || typeof saved !== 'object') saved = {};
    state.flashcards = {
      filter: 'all',
      srsMap: saved,
      deck: [],
      index: 0,
      flipped: false
    };
    buildFlashcardDeck();
  }

  function flipFlashcard() {
    var f = state.flashcards;
    if (!f || f.deck.length === 0) return;
    f.flipped = !f.flipped;
    var cardEl = state.container && state.container.querySelector('#fc-card-3d');
    if (cardEl) {
      cardEl.classList.toggle('flipped', f.flipped);
    }
  }

  function rateFlashcard(status) {
    var f = state.flashcards;
    if (!f || f.deck.length === 0) return;
    var card = f.deck[f.index];
    var prev = f.srsMap[card.id];
    var prevStatus = prev ? prev.status : null;

    var box = status === 'unknown' ? 1 : (status === 'vague' ? 2 : 3);
    f.srsMap[card.id] = {
      box: box,
      status: status,
      updatedAt: Date.now()
    };
    lsSet(STORAGE_KEYS.FLASHCARDS_SRS, f.srsMap);

    if (status === 'mastered' && prevStatus !== 'mastered') {
      addXP(12, 'Thuộc thẻ ghi nhớ: ' + card.tag + ' (+12 XP)');
    } else if (status === 'vague' && !prevStatus) {
      addXP(5, 'Ôn tập thẻ ghi nhớ (+5 XP)');
    }

    var allCards = getSourceFlashcards();
    var masteredCount = 0;
    for (var i = 0; i < allCards.length; i++) {
      var st = f.srsMap[allCards[i].id];
      if (st && st.status === 'mastered') masteredCount += 1;
    }
    if (masteredCount >= Math.min(8, allCards.length)) {
      unlockBadge('flashcard_scholar');
    }

    f.flipped = false;
    if (f.filter === 'unmastered' && status === 'mastered') {
      buildFlashcardDeck();
    } else {
      f.index = (f.index + 1) % f.deck.length;
    }
    renderFlashcards();
  }

  function stepFlashcard(delta) {
    var f = state.flashcards;
    if (!f || f.deck.length === 0) return;
    f.flipped = false;
    f.index = (f.index + delta + f.deck.length) % f.deck.length;
    renderFlashcards();
  }

  function renderFlashcards() {
    var stage = getStageEl();
    if (!stage) return;
    if (!state.flashcards) initFlashcardsState();

    var f = state.flashcards;
    var allCards = getSourceFlashcards();
    var counts = { unknown: 0, vague: 0, mastered: 0, fresh: 0 };
    for (var i = 0; i < allCards.length; i++) {
      var st = f.srsMap[allCards[i].id];
      if (!st) counts.fresh += 1;
      else if (st.status === 'unknown') counts.unknown += 1;
      else if (st.status === 'vague') counts.vague += 1;
      else if (st.status === 'mastered') counts.mastered += 1;
    }

    attachKeyHandler(function (e) {
      if (state.activeGame !== 'flashcards') return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        flipFlashcard();
      } else if (e.key === 'ArrowRight') {
        stepFlashcard(1);
      } else if (e.key === 'ArrowLeft') {
        stepFlashcard(-1);
      } else if (e.key === '1') {
        rateFlashcard('unknown');
      } else if (e.key === '2') {
        rateFlashcard('vague');
      } else if (e.key === '3') {
        rateFlashcard('mastered');
      }
    });

    var filterBtns = [
      { id: 'all', label: 'Tất cả (' + allCards.length + ')' },
      { id: 'ch1', label: 'Chương I' },
      { id: 'ch2', label: 'Chương II' },
      { id: 'unmastered', label: 'Thẻ chưa thuộc (' + (allCards.length - counts.mastered) + ')' }
    ].map(function (btn) {
      return '<button class="btn btn-sm ' + (f.filter === btn.id ? 'btn-primary' : 'btn-ghost') + '" data-fc-filter="' + btn.id + '">' + btn.label + '</button>';
    }).join('');

    var cardZoneHtml = '';
    if (f.deck.length === 0) {
      cardZoneHtml = [
        '<div class="blitz-card" style="margin-top:16px;">',
        '  <span class="tag tag-emerald">Hoàn hảo!</span>',
        '  <h3 class="blitz-card-title">Bạn đã thuộc tất cả thẻ trong bộ lọc này!</h3>',
        '  <p class="blitz-card-sub">Chuyển sang bộ lọc "Tất cả" để ôn lại theo chu kỳ hoặc đặt lại tiến độ nếu muốn.</p>',
        '  <div style="margin-top:16px;">',
        '    <button class="btn btn-primary" id="fc-show-all-btn">Xem tất cả thẻ</button>',
        '  </div>',
        '</div>'
      ].join('');
    } else {
      var card = f.deck[f.index];
      var cardState = f.srsMap[card.id];
      var statusBadge = '<span class="tag">Thẻ mới</span>';
      if (cardState) {
        if (cardState.status === 'unknown') statusBadge = '<span class="tag tag-rose">Chưa nhớ (Box 1)</span>';
        else if (cardState.status === 'vague') statusBadge = '<span class="tag tag-amber">Mơ hồ (Box 2)</span>';
        else if (cardState.status === 'mastered') statusBadge = '<span class="tag tag-emerald">Đã thuộc (Box 3)</span>';
      }

      cardZoneHtml = [
        '<div class="flashcard-scene">',
        '  <div class="flashcard-3d' + (f.flipped ? ' flipped' : '') + '" id="fc-card-3d" role="button" tabindex="0" aria-label="Lật thẻ ghi nhớ">',
        '    <div class="flashcard-face fc-face-scroll">',
        '      <div class="fc-inner">',
        '        <div style="display:flex;justify-content:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;">',
        '          <span class="tag ' + (card.chapter === 1 ? 'tag-cyan' : 'tag-amber') + '">' + card.tag + '</span>',
        statusBadge,
        '        </div>',
        '        <div style="font-size:1.15rem;font-weight:700;line-height:1.5;">' + card.front + '</div>',
        '        <p style="margin:18px 0 0;font-size:0.8rem;color:var(--text-muted);">Nhấp vào thẻ hoặc nhấn <span class="kbd-chip">Space</span> / <span class="kbd-chip">Enter</span> để lật</p>',
        '      </div>',
        '    </div>',
        '    <div class="flashcard-face flashcard-back fc-face-scroll">',
        '      <div class="fc-inner">',
        '        <span class="tag tag-emerald" style="margin-bottom:12px;">Đáp án &amp; Công thức chuẩn</span>',
        '        <div style="font-size:1.02rem;line-height:1.6;">' + card.back + '</div>',
        '      </div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="fc-srs-actions">',
        '  <button class="btn btn-sm" style="border-color:var(--rose-border);background:var(--rose-soft);color:var(--rose);" data-fc-rate="unknown">Chưa nhớ <span class="kbd-chip">1</span></button>',
        '  <button class="btn btn-sm" style="border-color:var(--amber-border);background:var(--amber-soft);color:var(--amber);" data-fc-rate="vague">Mơ hồ <span class="kbd-chip">2</span></button>',
        '  <button class="btn btn-sm" style="border-color:var(--emerald-border);background:var(--emerald-soft);color:var(--emerald);" data-fc-rate="mastered">Đã thuộc <span class="kbd-chip">3</span></button>',
        '</div>',
        '<div class="fc-nav-row">',
        '  <button class="btn btn-sm btn-ghost" id="fc-prev-btn">&larr; Trước</button>',
        '  <span style="font-family:var(--font-mono);font-size:0.86rem;color:var(--text-secondary);">Thẻ ' + (f.index + 1) + ' / ' + f.deck.length + '</span>',
        '  <button class="btn btn-sm btn-ghost" id="fc-next-btn">Sau &rarr;</button>',
        '</div>'
      ].join('');
    }

    stage.innerHTML = [
      '<div class="game-arena">',
      '  <div class="fc-toolbar">',
      '    <div class="fc-filter-group">' + filterBtns + '</div>',
      '    <div style="display:flex;gap:8px;">',
      '      <button class="btn btn-sm btn-ghost" id="fc-resort-btn">Sắp ưu tiên SRS</button>',
      '      <button class="btn btn-sm btn-ghost" id="fc-reset-srs-btn">Đặt lại SRS</button>',
      '    </div>',
      '  </div>',
      '  <div class="fc-stats-bar">',
      '    <span class="tag tag-rose">Chưa nhớ: ' + counts.unknown + '</span>',
      '    <span class="tag tag-amber">Mơ hồ: ' + counts.vague + '</span>',
      '    <span class="tag tag-emerald">Đã thuộc: ' + counts.mastered + '/' + allCards.length + '</span>',
      '    <span class="tag">Mới: ' + counts.fresh + '</span>',
      '    <span style="margin-left:auto;color:var(--text-muted);">Leitner tự động đẩy thẻ "Chưa nhớ" lên đầu hàng đợi</span>',
      '  </div>',
      cardZoneHtml,
      '</div>'
    ].join('');

    var fBtns = stage.querySelectorAll('[data-fc-filter]');
    for (var j = 0; j < fBtns.length; j++) {
      fBtns[j].addEventListener('click', function () {
        f.filter = this.getAttribute('data-fc-filter');
        f.index = 0;
        f.flipped = false;
        buildFlashcardDeck();
        renderFlashcards();
      });
    }

    stage.querySelector('#fc-resort-btn').addEventListener('click', function () {
      f.index = 0;
      f.flipped = false;
      buildFlashcardDeck();
      renderFlashcards();
    });

    stage.querySelector('#fc-reset-srs-btn').addEventListener('click', function () {
      f.srsMap = {};
      lsSet(STORAGE_KEYS.FLASHCARDS_SRS, {});
      f.index = 0;
      f.flipped = false;
      buildFlashcardDeck();
      renderFlashcards();
    });

    var cardEl = stage.querySelector('#fc-card-3d');
    if (cardEl) cardEl.addEventListener('click', flipFlashcard);

    var rateBtns = stage.querySelectorAll('[data-fc-rate]');
    for (var k = 0; k < rateBtns.length; k++) {
      rateBtns[k].addEventListener('click', function () {
        rateFlashcard(this.getAttribute('data-fc-rate'));
      });
    }

    var prevBtn = stage.querySelector('#fc-prev-btn');
    if (prevBtn) prevBtn.addEventListener('click', function () { stepFlashcard(-1); });

    var nextBtn = stage.querySelector('#fc-next-btn');
    if (nextBtn) nextBtn.addEventListener('click', function () { stepFlashcard(1); });

    var showAllBtn = stage.querySelector('#fc-show-all-btn');
    if (showAllBtn) {
      showAllBtn.addEventListener('click', function () {
        f.filter = 'all';
        f.index = 0;
        f.flipped = false;
        buildFlashcardDeck();
        renderFlashcards();
      });
    }

    renderMath(stage);
  }

  /* =========================================================
     8B. GAME 5: TRANSFORM CRAFT (XƯỞNG BIẾN HÌNH TỌA ĐỘ)
     ========================================================= */

  var TF_BASE_PTS = [[0, 0], [2, 0], [0, 1]];

  var TF_OPS = {
    rot90:  { id: 'rot90',  label: 'Quay +90°',     tag: 'D²', A: [[0, -1], [1, 0]],  b: [0, 0] },
    rotM90: { id: 'rotM90', label: 'Quay −90°',     tag: 'D²', A: [[0, 1], [-1, 0]],  b: [0, 0] },
    refX:   { id: 'refX',   label: 'Đối xứng Ox',   tag: 'D²', A: [[1, 0], [0, -1]],  b: [0, 0] },
    refY:   { id: 'refY',   label: 'Đối xứng Oy',   tag: 'D²', A: [[-1, 0], [0, 1]],  b: [0, 0] },
    tx2:    { id: 'tx2',    label: 'Tịnh tiến (+2,0)', tag: 'D²', A: [[1, 0], [0, 1]], b: [2, 0] },
    txM2:   { id: 'txM2',   label: 'Tịnh tiến (−2,0)', tag: 'D²', A: [[1, 0], [0, 1]], b: [-2, 0] },
    ty2:    { id: 'ty2',    label: 'Tịnh tiến (0,+2)', tag: 'D²', A: [[1, 0], [0, 1]], b: [0, 2] },
    scale2: { id: 'scale2', label: 'Vị tự k = 2',   tag: 'S²', A: [[2, 0], [0, 2]],   b: [0, 0] },
    shearX: { id: 'shearX', label: 'Trượt Afin (x+y)', tag: 'A²', A: [[1, 1], [0, 1]], b: [0, 0] }
  };

  var TF_OP_ORDER = ['rot90', 'rotM90', 'refX', 'refY', 'tx2', 'txM2', 'ty2', 'scale2', 'shearX'];

  var TF_LEVELS = [
    { id: 'tf1', title: 'Màn 1 · Phép quay thuận +90°',     par: 1, solution: ['rot90'],                   hint: 'Phép quay quanh gốc O một góc +90° bảo toàn khoảng cách và hướng.' },
    { id: 'tf2', title: 'Màn 2 · Phản xạ Ox & Tịnh tiến',   par: 2, solution: ['refX', 'tx2'],             hint: 'Thử đối xứng qua trục Ox trước rồi tịnh tiến sang phải 2 đơn vị.' },
    { id: 'tf3', title: 'Màn 3 · Vị tự tâm O (k = 2)',      par: 1, solution: ['scale2'],                  hint: 'Phép đồng dạng phóng đại mọi tọa độ gấp đôi.' },
    { id: 'tf4', title: 'Màn 4 · Phép trượt Afin (Shear)',  par: 2, solution: ['shearX', 'ty2'],           hint: 'Trượt Afin (x\' = x + y) làm nghiêng góc nhưng giữ det = 1, rồi tịnh tiến lên trên.' },
    { id: 'tf5', title: 'Màn 5 · Quay nửa vòng 180°',       par: 2, solution: ['rot90', 'rot90'],          hint: 'Hai lần quay +90° hoặc hợp thành Đối xứng Ox và Đối xứng Oy!' },
    { id: 'tf6', title: 'Màn 6 · Đồng dạng ngược hướng',    par: 2, solution: ['refY', 'scale2'],          hint: 'Kết hợp phản xạ qua trục Oy (det = −1) và vị tự k = 2.' },
    { id: 'tf7', title: 'Màn 7 · Hợp thành không giao hoán',par: 3, solution: ['rot90', 'shearX', 'tx2'],  hint: 'Thứ tự tác động rất quan trọng: Quay +90° → Trượt Afin → Tịnh tiến (+2, 0).' },
    { id: 'tf8', title: 'Màn 8 · Trùm cuối Afin',           par: 3, solution: ['shearX', 'refX', 'ty2'],   hint: 'Trượt Afin trước, sau đó Đối xứng Ox rồi Tịnh tiến (0, +2).' }
  ];

  function tfCompose(cur, op) {
    // New map = op o cur: A' = op.A * cur.A, b' = op.A * cur.b + op.b
    var A = [
      [op.A[0][0] * cur.A[0][0] + op.A[0][1] * cur.A[1][0], op.A[0][0] * cur.A[0][1] + op.A[0][1] * cur.A[1][1]],
      [op.A[1][0] * cur.A[0][0] + op.A[1][1] * cur.A[1][0], op.A[1][0] * cur.A[0][1] + op.A[1][1] * cur.A[1][1]]
    ];
    var b = [
      op.A[0][0] * cur.b[0] + op.A[0][1] * cur.b[1] + op.b[0],
      op.A[1][0] * cur.b[0] + op.A[1][1] * cur.b[1] + op.b[1]
    ];
    return { A: A, b: b };
  }

  function tfEvalOps(opIds) {
    var mat = { A: [[1, 0], [0, 1]], b: [0, 0] };
    for (var i = 0; i < opIds.length; i++) {
      var op = TF_OPS[opIds[i]];
      if (op) mat = tfCompose(mat, op);
    }
    return mat;
  }

  function tfApplyPts(mat, pts) {
    return pts.map(function (p) {
      return [
        mat.A[0][0] * p[0] + mat.A[0][1] * p[1] + mat.b[0],
        mat.A[1][0] * p[0] + mat.A[1][1] * p[1] + mat.b[1]
      ];
    });
  }

  function tfPointsMatch(ptsA, ptsB) {
    if (ptsA.length !== ptsB.length) return false;
    var used = [];
    for (var i = 0; i < ptsA.length; i++) {
      var found = -1;
      for (var j = 0; j < ptsB.length; j++) {
        if (used.indexOf(j) !== -1) continue;
        if (Math.abs(ptsA[i][0] - ptsB[j][0]) < 1e-4 && Math.abs(ptsA[i][1] - ptsB[j][1]) < 1e-4) {
          found = j;
          break;
        }
      }
      if (found === -1) return false;
      used.push(found);
    }
    return true;
  }

  function tfClassify(mat) {
    var a = mat.A[0][0], c = mat.A[0][1], d = mat.A[1][0], e = mat.A[1][1];
    var det = a * e - c * d;
    // Check A^T A = k^2 I
    var c1 = a * a + d * d;
    var c2 = c * c + e * e;
    var dot = a * c + d * e;
    if (Math.abs(dot) < 1e-4 && Math.abs(c1 - c2) < 1e-4) {
      if (Math.abs(c1 - 1) < 1e-4) {
        return { cls: 'Phép dời hình D²', tag: 'tag-emerald', det: det };
      }
      return { cls: 'Phép đồng dạng S²', tag: 'tag-cyan', det: det };
    }
    return { cls: 'Biến đổi Afin A²', tag: 'tag-amber', det: det };
  }

  function initTransformState() {
    var doneList = lsGet(STORAGE_KEYS.TRANSFORM_DONE, []);
    if (!Array.isArray(doneList)) doneList = [];
    state.transform = {
      levelIdx: 0,
      ops: [],
      doneIds: doneList,
      showHint: false,
      solvedNow: false,
      animFrom: TF_BASE_PTS.slice(),
      animTo: TF_BASE_PTS.slice(),
      animStart: 0
    };
  }

  function drawTransformCanvas(canvas, curPts, targetPts, isSolved) {
    if (!canvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var rect = canvas.getBoundingClientRect();
    var w = Math.max(300, Math.round(rect.width || 520));
    var h = Math.max(260, Math.round(rect.height || 360));
    if (canvas.width !== w * dpr || canvas.height !== h * dpr) {
      canvas.width = w * dpr;
      canvas.height = h * dpr;
    }
    var ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(dpr, dpr);

    var theme = document.documentElement.getAttribute('data-theme') || 'noel';
    var isLight = theme === 'snow';

    ctx.fillStyle = isLight ? '#eef6f3' : '#091814';
    ctx.fillRect(0, 0, w, h);

    var cx = w / 2;
    var cy = h / 2;
    var unit = Math.min(w, h) / 11;

    function toScr(pt) {
      return [cx + pt[0] * unit, cy - pt[1] * unit];
    }

    // Coordinate grid [-5..5]
    ctx.lineWidth = 1;
    for (var g = -6; g <= 6; g++) {
      var gx = cx + g * unit;
      var gy = cy - g * unit;
      ctx.strokeStyle = g === 0
        ? (isLight ? 'rgba(45,36,24,0.34)' : 'rgba(244,240,232,0.28)')
        : (isLight ? 'rgba(45,36,24,0.07)' : 'rgba(244,240,232,0.06)');
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    // Axis ticks & labels
    ctx.fillStyle = isLight ? '#7a6f62' : '#847c70';
    ctx.font = '600 10px "JetBrains Mono", monospace';
    ctx.fillText('O', cx - 13, cy + 13);
    ctx.fillText('x', w - 16, cy - 6);
    ctx.fillText('y', cx + 8, 14);
    for (var t = -4; t <= 4; t++) {
      if (t === 0 || t % 2 !== 0) continue;
      ctx.fillText(String(t), cx + t * unit - 4, cy + 13);
      ctx.fillText(String(t), cx + 6, cy - t * unit + 3);
    }

    // Base ghost outline
    var baseScr = TF_BASE_PTS.map(toScr);
    ctx.beginPath();
    ctx.moveTo(baseScr[0][0], baseScr[0][1]);
    ctx.lineTo(baseScr[1][0], baseScr[1][1]);
    ctx.lineTo(baseScr[2][0], baseScr[2][1]);
    ctx.closePath();
    ctx.strokeStyle = isLight ? 'rgba(45,36,24,0.2)' : 'rgba(244,240,232,0.16)';
    ctx.setLineDash([3, 3]);
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.setLineDash([]);

    // Target silhouette (glowing dashed emerald/cyan)
    var tgtScr = targetPts.map(toScr);
    ctx.beginPath();
    ctx.moveTo(tgtScr[0][0], tgtScr[0][1]);
    ctx.lineTo(tgtScr[1][0], tgtScr[1][1]);
    ctx.lineTo(tgtScr[2][0], tgtScr[2][1]);
    ctx.closePath();
    ctx.fillStyle = isSolved
      ? (isMc ? 'rgba(94,199,73,0.26)' : 'rgba(96,184,146,0.25)')
      : (isMc ? 'rgba(77,217,232,0.12)' : 'rgba(94,181,166,0.13)');
    ctx.fill();
    ctx.strokeStyle = isSolved ? (isMc ? '#5ec749' : '#60b892') : (isMc ? '#4dd9e8' : '#5eb5a6');
    ctx.lineWidth = 2.2;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Current player polygon
    var curScr = curPts.map(toScr);
    ctx.beginPath();
    ctx.moveTo(curScr[0][0], curScr[0][1]);
    ctx.lineTo(curScr[1][0], curScr[1][1]);
    ctx.lineTo(curScr[2][0], curScr[2][1]);
    ctx.closePath();
    ctx.fillStyle = isSolved
      ? (isMc ? 'rgba(94,199,73,0.42)' : 'rgba(96,184,146,0.38)')
      : (isMc ? 'rgba(245,197,66,0.34)' : 'rgba(214,173,106,0.28)');
    ctx.fill();
    ctx.strokeStyle = isSolved ? (isMc ? '#79f063' : '#60b892') : (isMc ? '#f5c542' : '#d6ad6a');
    ctx.lineWidth = 2.4;
    ctx.stroke();

    // Vertices A, B, C
    var vNames = ['A', 'B', 'C'];
    curScr.forEach(function (pt, idx) {
      ctx.beginPath();
      ctx.arc(pt[0], pt[1], 4.2, 0, Math.PI * 2);
      ctx.fillStyle = isSolved ? '#60b892' : (isMc ? '#f5c542' : '#d6ad6a');
      ctx.fill();
      ctx.fillStyle = isLight ? '#1c1915' : '#f4f0e8';
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.fillText(vNames[idx], pt[0] + 7, pt[1] - 6);
    });

    ctx.restore();
  }

  function animateTransformCanvas(canvas, fromPts, toPts, targetPts, isSolved) {
    if (state.timers.transformRaf) {
      cancelAnimationFrame(state.timers.transformRaf);
      state.timers.transformRaf = null;
    }
    var dur = 360;
    var t0 = performance.now();
    function tick(now) {
      var p = Math.min(1, (now - t0) / dur);
      var ease = 1 - Math.pow(1 - p, 3);
      var interp = fromPts.map(function (pt, i) {
        return [
          pt[0] + (toPts[i][0] - pt[0]) * ease,
          pt[1] + (toPts[i][1] - pt[1]) * ease
        ];
      });
      drawTransformCanvas(canvas, interp, targetPts, isSolved && p >= 0.95);
      if (p < 1) {
        state.timers.transformRaf = requestAnimationFrame(tick);
      } else {
        state.timers.transformRaf = null;
      }
    }
    state.timers.transformRaf = requestAnimationFrame(tick);
  }

  function renderTransformGame() {
    if (!state.transform) initTransformState();
    var tf = state.transform;
    var stage = getStageEl();
    if (!stage) return;

    var lvl = TF_LEVELS[tf.levelIdx] || TF_LEVELS[0];
    var targetMat = tfEvalOps(lvl.solution);
    var targetPts = tfApplyPts(targetMat, TF_BASE_PTS);
    var curMat = tfEvalOps(tf.ops);
    var curPts = tfApplyPts(curMat, TF_BASE_PTS);
    var info = tfClassify(curMat);
    var isSolved = tfPointsMatch(curPts, targetPts);

    var levelPills = TF_LEVELS.map(function (lv, idx) {
      var done = tf.doneIds.indexOf(lv.id) !== -1;
      var cls = 'tf-lvl-pill' + (idx === tf.levelIdx ? ' active' : '') + (done ? ' done' : '');
      return '<button class="' + cls + '" data-tf-lvl="' + idx + '">' + (idx + 1) + '</button>';
    }).join('');

    var chainHtml = tf.ops.length
      ? tf.ops.map(function (opId, idx) {
          return '<span class="tf-chain-chip">' + (idx + 1) + '. ' + TF_OPS[opId].label + '</span>';
        }).join('<span style="color:var(--text-muted)">→</span>')
      : '<span style="color:var(--text-muted);font-size:0.82rem">Chọn các phép biến hình bên phải để ghép khớp hình đích nét đứt</span>';

    var opsHtml = TF_OP_ORDER.map(function (opId) {
      var op = TF_OPS[opId];
      var disabled = tf.ops.length >= 4 || isSolved;
      return [
        '<button class="tf-op-btn" data-tf-op="' + opId + '" ' + (disabled ? 'disabled' : '') + '>',
        '  <span>' + op.label + '</span>',
        '  <span class="tf-op-tag">' + op.tag + '</span>',
        '</button>'
      ].join('');
    }).join('');

    var detStr = Math.round(info.det * 100) / 100;
    var matLatex = '$A = \\begin{pmatrix}' + curMat.A[0][0] + ' & ' + curMat.A[0][1] + ' \\\\ ' + curMat.A[1][0] + ' & ' + curMat.A[1][1] + '\\end{pmatrix},\\; b = \\begin{pmatrix}' + curMat.b[0] + ' \\\\ ' + curMat.b[1] + '\\end{pmatrix}$';

    stage.innerHTML = [
      '<div class="game-arena">',
      '  <div class="tf-top-bar">',
      '    <div>',
      '      <strong style="font-size:1rem">' + lvl.title + '</strong>',
      '      <span class="tag" style="margin-left:8px">Mục tiêu: ' + lvl.par + ' bước</span>',
      '      <span class="tag tag-emerald" style="margin-left:6px">' + tf.doneIds.length + '/' + TF_LEVELS.length + ' màn</span>',
      '    </div>',
      '    <div class="tf-lvl-row">' + levelPills + '</div>',
      '  </div>',
      '  <div class="tf-workspace">',
      '    <div class="tf-canvas-col">',
      '      <canvas id="tf-game-canvas" class="tf-game-canvas"></canvas>',
      '      <div class="tf-chain-bar">',
      '        <div class="tf-chain-items">' + chainHtml + '</div>',
      '        <div style="display:flex;gap:6px">',
      '          <button class="btn btn-sm btn-ghost" id="tf-undo-btn" ' + (!tf.ops.length ? 'disabled' : '') + '>Hoàn tác</button>',
      '          <button class="btn btn-sm btn-ghost" id="tf-reset-btn" ' + (!tf.ops.length ? 'disabled' : '') + '>Làm lại</button>',
      '        </div>',
      '      </div>',
      '    </div>',
      '    <div class="tf-ctrl-col">',
      '      <div class="tf-matrix-card">',
      '        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">',
      '          <span class="tag ' + info.tag + '">' + info.cls + '</span>',
      '          <span style="font-family:var(--font-mono);font-size:0.78rem;color:var(--gold)">det A = ' + detStr + '</span>',
      '        </div>',
      '        <div class="tf-mat-math">' + matLatex + '</div>',
      '      </div>',
      '      <div class="tf-ops-grid">' + opsHtml + '</div>',
      isSolved
        ? '<div class="game-feedback ok" style="margin-top:10px"><strong>Khớp hoàn hảo!</strong> Bạn hoàn thành trong ' + tf.ops.length + ' bước. ' +
          (tf.levelIdx < TF_LEVELS.length - 1
            ? '<button class="btn btn-sm btn-primary" id="tf-next-lvl-btn" style="margin-left:10px">Màn tiếp theo →</button>'
            : '<span class="tag tag-emerald" style="margin-left:8px">Đã phá đảo toàn bộ 8 màn!</span>') +
          '</div>'
        : '<div style="display:flex;justify-content:space-between;align-items:center;margin-top:10px">' +
          '  <button class="btn btn-sm btn-ghost" id="tf-hint-btn">' + (tf.showHint ? 'Ẩn gợi ý' : 'Xem gợi ý') + '</button>' +
          '  <span style="font-size:0.76rem;color:var(--text-muted)">Tối đa 4 bước ghép</span>' +
          '</div>' +
          (tf.showHint ? '<div class="readout-box" style="margin-top:8px;font-size:0.82rem">' + lvl.hint + '</div>' : ''),
      '    </div>',
      '  </div>',
      '</div>'
    ].join('');

    var cvs = stage.querySelector('#tf-game-canvas');
    animateTransformCanvas(cvs, tf.animFrom || curPts, curPts, targetPts, isSolved);
    tf.animFrom = curPts;

    stage.querySelectorAll('[data-tf-lvl]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        tf.levelIdx = Number(btn.getAttribute('data-tf-lvl'));
        tf.ops = [];
        tf.showHint = false;
        tf.animFrom = TF_BASE_PTS.slice();
        if (window.AfinApp && window.AfinApp.SoundFX) window.AfinApp.SoundFX.play('click');
        renderTransformGame();
      });
    });

    stage.querySelectorAll('[data-tf-op]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (tf.ops.length >= 4) return;
        var prevPts = tfApplyPts(tfEvalOps(tf.ops), TF_BASE_PTS);
        tf.animFrom = prevPts;
        tf.ops.push(btn.getAttribute('data-tf-op'));
        var newPts = tfApplyPts(tfEvalOps(tf.ops), TF_BASE_PTS);
        var nowSolved = tfPointsMatch(newPts, targetPts);
        if (nowSolved) {
          if (tf.doneIds.indexOf(lvl.id) === -1) {
            tf.doneIds.push(lvl.id);
            lsSet(STORAGE_KEYS.TRANSFORM_DONE, tf.doneIds);
            addXP(25, 'Hoàn thành ' + lvl.title);
            if (tf.doneIds.length >= 3) unlockBadge('transform_architect');
          } else if (window.AfinApp && window.AfinApp.SoundFX) {
            window.AfinApp.SoundFX.play('correct');
          }
        } else if (window.AfinApp && window.AfinApp.SoundFX) {
          window.AfinApp.SoundFX.play('pop');
        }
        renderTransformGame();
      });
    });

    var undoBtn = stage.querySelector('#tf-undo-btn');
    if (undoBtn) {
      undoBtn.addEventListener('click', function () {
        if (!tf.ops.length) return;
        tf.animFrom = tfApplyPts(tfEvalOps(tf.ops), TF_BASE_PTS);
        tf.ops.pop();
        renderTransformGame();
      });
    }

    var resetBtn = stage.querySelector('#tf-reset-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', function () {
        tf.animFrom = tfApplyPts(tfEvalOps(tf.ops), TF_BASE_PTS);
        tf.ops = [];
        renderTransformGame();
      });
    }

    var hintBtn = stage.querySelector('#tf-hint-btn');
    if (hintBtn) {
      hintBtn.addEventListener('click', function () {
        tf.showHint = !tf.showHint;
        renderTransformGame();
      });
    }

    var nextBtn = stage.querySelector('#tf-next-lvl-btn');
    if (nextBtn) {
      nextBtn.addEventListener('click', function () {
        tf.levelIdx = Math.min(TF_LEVELS.length - 1, tf.levelIdx + 1);
        tf.ops = [];
        tf.showHint = false;
        tf.animFrom = TF_BASE_PTS.slice();
        renderTransformGame();
      });
    }

    renderMath(stage);
  }

  /* =========================================================
     9. SHELL & MOUNT / UNMOUNT LIFECYCLE
     ========================================================= */

  var GAME_TABS = [
    { id: 'invariants', label: '1. Thợ Săn Bất Biến' },
    { id: 'proofs', label: '2. Lắp Ráp Chứng Minh' },
    { id: 'speedrun', label: '3. Bác Sĩ Tọa Độ' },
    { id: 'flashcards', label: '4. Thẻ Ghi Nhớ 3D' },
    { id: 'transform', label: '5. Xưởng Biến Hình' }
  ];

  function switchGame(gameId) {
    clearGameTimers();
    detachKeyHandler();

    var valid = false;
    for (var i = 0; i < GAME_TABS.length; i++) {
      if (GAME_TABS[i].id === gameId) valid = true;
    }
    state.activeGame = valid ? gameId : 'invariants';

    if (state.container) {
      var tabs = state.container.querySelectorAll('[data-game-tab]');
      for (var j = 0; j < tabs.length; j++) {
        tabs[j].classList.toggle('active', tabs[j].getAttribute('data-game-tab') === state.activeGame);
      }
    }

    if (state.activeGame === 'invariants') renderBlitz();
    else if (state.activeGame === 'proofs') renderProofs();
    else if (state.activeGame === 'speedrun') renderSpeedrun();
    else if (state.activeGame === 'flashcards') renderFlashcards();
    else if (state.activeGame === 'transform') renderTransformGame();
  }

  function mount(containerEl, initialGameId) {
    unmount();
    if (!containerEl) return;
    ensureStyles();
    state.container = containerEl;

    var tabsHtml = GAME_TABS.map(function (t) {
      return '<button class="subtab-btn" data-game-tab="' + t.id + '">' + t.label + '</button>';
    }).join('');

    containerEl.innerHTML = [
      '<section class="games-hub">',
      '  <div class="subtab-bar">' + tabsHtml + '</div>',
      '  <div id="games-stage"></div>',
      '</section>'
    ].join('');

    var tabBtns = containerEl.querySelectorAll('[data-game-tab]');
    for (var i = 0; i < tabBtns.length; i++) {
      tabBtns[i].addEventListener('click', function () {
        switchGame(this.getAttribute('data-game-tab'));
      });
    }

    switchGame(initialGameId || 'invariants');
  }

  function unmount() {
    clearGameTimers();
    detachKeyHandler();
    if (state.container) {
      state.container.innerHTML = '';
      state.container = null;
    }
  }

  ROOT_NS.Games = {
    mount: mount,
    unmount: unmount
  };
})();
