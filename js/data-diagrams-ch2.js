/* =========================================================
   Chapter II — Interactive Concept Schematics (33 Micro-Units)
   Populates window.AfinApp.CONCEPT_DIAGRAMS['2.1-u1' .. '2.10-u4']
   Supported kinds: flow | commute | tree | hierarchy | compare
   ========================================================= */
(function () {
  'use strict';

  window.AfinApp = window.AfinApp || {};
  window.AfinApp.CONCEPT_DIAGRAMS = window.AfinApp.CONCEPT_DIAGRAMS || {};

  Object.assign(window.AfinApp.CONCEPT_DIAGRAMS, {
    /* ==================== §2.1 ==================== */
    '2.1-u1': {
      kind: 'flow',
      title: 'Tháp suy diễn của Tích vô hướng trong $\\mathbf{V}_E^n$',
      arrows: ['$|\\vec{a}|=\\sqrt{\\vec{a}^2}$', 'BĐT cơ bản', '$\\cos\\varphi$'],
      nodes: [
        {
          badge: 'NỀN TẢNG',
          title: '4 Tiên đề Tích vô hướng',
          formula: '$\\vec{a}\\cdot\\vec{b} \\in \\mathbf{R},\\; \\vec{a}^2 > 0$',
          tone: 'gold',
          detail: 'Tích vô hướng là dạng song tuyến tính đối xứng, xác định dương trên không gian vectơ thực: giao hoán, phân phối, thuần nhất và $\\vec{a}^2 > 0$ với mọi $\\vec{a} \\neq \\vec{0}$.'
        },
        {
          badge: 'ĐỘ DÀI',
          title: 'Độ dài & Chuẩn hóa vectơ',
          formula: '$|\\vec{a}| = \\sqrt{\\vec{a}\\cdot\\vec{a}}$',
          tone: 'cyan',
          detail: 'Tiên đề xác định dương cho phép rút căn để định nghĩa độ dài $|\\vec{a}|$. Trong tính toán nhanh, luôn nhớ quy tắc vàng $\\vec{a}^2 = |\\vec{a}|^2$ để khai triển bình phương.'
        },
        {
          badge: 'CHỐT CHẶN',
          title: 'BĐT Cauchy–Schwarz',
          formula: '$|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|$',
          tone: 'violet',
          detail: 'Suy ra từ tam thức $(\\vec{a} + t\\vec{b})^2 \\ge 0$ mọi $t \\in \\mathbf{R}$ nên $\\Delta\' \\le 0$. Đây là mắt xích đảm bảo $\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|} \\in [-1, 1]$ để định nghĩa được góc!'
        },
        {
          badge: 'HÌNH HỌC',
          title: 'Góc & Quan hệ Trực giao',
          formula: '$\\vec{a} \\perp \\vec{b} \\iff \\vec{a}\\cdot\\vec{b} = 0$',
          tone: 'emerald',
          detail: 'Góc $(\\widehat{\\vec{a},\\vec{b}}) \\in [0, \\pi]$ thỏa $\\cos\\varphi = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|}$. Tích dương $\\Rightarrow$ góc nhọn, tích âm $\\Rightarrow$ góc tù, và bằng $0 \\iff$ trực giao ($|\\vec{a}\\pm\\vec{b}|^2 = |\\vec{a}|^2 + |\\vec{b}|^2$).'
        }
      ]
    },

    '2.1-u2': {
      kind: 'compare',
      title: 'Tích có hướng vs Tích hỗn hợp (chỉ trong $\\mathbf{V}_E^3$)',
      bridge: 'VS',
      nodes: [
        {
          badge: 'KẾT QUẢ LÀ VECTƠ',
          title: 'Tích có hướng $\\vec{a} \\wedge \\vec{b}$',
          formula: '$\\vec{a}\\wedge\\vec{b} \\perp \\vec{a},\\vec{b};\\; |\\vec{a}\\wedge\\vec{b}| = S_{\\text{hbh}}$',
          tone: 'cyan',
          detail: 'Trả về vectơ vuông góc cả $\\vec{a}, \\vec{b}$ theo tam diện thuận, có độ dài bằng diện tích hình bình hành $|\\vec{a}||\\vec{b}|\\sin\\varphi$. Tính phản giao hoán: $\\vec{b}\\wedge\\vec{a} = -(\\vec{a}\\wedge\\vec{b})$ và $= \\vec{0} \\iff$ cùng phương.'
        },
        {
          badge: 'KẾT QUẢ LÀ SỐ THỰC',
          title: 'Tích hỗn hợp $(\\vec{a}, \\vec{b}, \\vec{c})$',
          formula: '$(\\vec{a}\\wedge\\vec{b})\\cdot\\vec{c} = \\pm V_{\\text{hộp}}$',
          tone: 'gold',
          detail: 'Trả về số thực: $+V_{\\text{hộp}}$ (tam diện thuận), $-V_{\\text{hộp}}$ (tam diện nghịch), và $= 0 \\iff$ ba vectơ đồng phẳng. Hoán vị vòng quanh giữ nguyên dấu, đổi chỗ 1 cặp vectơ thì đổi dấu!'
        }
      ]
    },

    '2.1-u3': {
      kind: 'compare',
      title: 'Phá 2 bẫy kinh điển về Phép nhân vectơ',
      bridge: 'BẪY',
      nodes: [
        {
          badge: 'BẪY SỐ CHIỀU',
          title: '$\\mathbf{V}_E^3$ khác hẳn $\\mathbf{V}_E^n$ ($n \\neq 3$)',
          formula: '$\\vec{a}\\wedge\\vec{b}$ chỉ tồn tại ở $n = 3$',
          tone: 'rose',
          detail: 'Tích vô hướng dùng được ở mọi chiều $n \\ge 1$, nhưng tích có hướng và tích hỗn hợp chỉ định nghĩa trong $\\mathbf{V}_E^3$. Đề sang $\\mathbf{V}_E^4$ là tuyệt đối không viết $\\vec{a}\\wedge\\vec{b}$!'
        },
        {
          badge: 'BẪY GIẢN ƯỚC',
          title: 'Cấm rút gọn $\\vec{c}$ ở hai vế',
          formula: '$\\vec{a}\\wedge\\vec{c} = \\vec{b}\\wedge\\vec{c} \\nRightarrow \\vec{a} = \\vec{b}$',
          tone: 'gold',
          detail: 'Chuyển vế được $(\\vec{a}-\\vec{b})\\wedge\\vec{c} = \\vec{0}$, chỉ suy ra $\\vec{a}-\\vec{b} = t\\vec{c}$ (cùng phương $\\vec{c}$). Muốn kết luận $\\vec{a}=\\vec{b}$ cần thêm điều kiện $\\vec{a}\\cdot\\vec{c} = \\vec{b}\\cdot\\vec{c}$!'
        }
      ]
    },

    /* ==================== §2.2 ==================== */
    '2.2-u1': {
      kind: 'commute',
      title: 'Kiến trúc Không gian Ơclit $\\mathbf{E}^n$',
      centerLabel: '$\\mathbf{E}^n = (\\mathbf{A}^n,\\; \\mathbf{V}_E^n)$',
      arrows: {
        top: 'nền $\\overline{\\mathbf{A}^n}$',
        topDir: '→',
        right: '+ tích vô hướng',
        rightDir: '↓',
        left: 'thêm mêtric',
        leftDir: '↓',
        bottom: 'nền $\\overline{\\mathbf{E}^n}$',
        bottomDir: '→'
      },
      nodes: [
        {
          badge: 'NỀN AFIN',
          title: 'Không gian Afin thực $\\mathbf{A}^n$',
          formula: 'Trên trường $\\mathbf{R}$ (không phải $\\mathbf{C}$)',
          tone: 'gold',
          detail: 'Định nghĩa bắt buộc $\\mathbf{A}^n$ là không gian afin thực hữu hạn chiều: cung cấp điểm, $m$-phẳng, quan hệ song song, tâm tỉ cự và tỉ số đơn.'
        },
        {
          badge: 'VECTƠ NỀN',
          title: 'Không gian vectơ thực $\\mathbf{V}^n$',
          formula: '$\\overline{\\mathbf{A}^n} = \\mathbf{V}^n,\\; \\dim = n$',
          tone: 'cyan',
          detail: 'Ở tầng afin, mỗi cặp điểm gắn với vectơ $\\overrightarrow{MN} \\in \\mathbf{V}^n$ nhưng chưa có thước đo độ dài hay góc.'
        },
        {
          badge: 'KHÔNG GIAN ƠCLIT',
          title: 'Không gian Ơclit $\\mathbf{E}^n$',
          formula: 'Kế thừa $\\mathbf{A}^n$ + $d(M,N) = |\\overrightarrow{MN}|$',
          tone: 'emerald',
          detail: 'Kế thừa toàn bộ định lí Chương I (Ménélaus, Céva, tâm tỉ cự) và bổ sung đầy đủ mêtric khoảng cách, góc, vuông góc và siêu cầu.'
        },
        {
          badge: 'THƯỚC ĐO',
          title: 'Không gian vectơ Ơclit $\\mathbf{V}_E^n$',
          formula: '$\\overline{\\mathbf{E}^n} = (\\mathbf{V}^n,\\; \\vec{a}\\cdot\\vec{b})$',
          tone: 'violet',
          detail: 'Trang bị tích vô hướng xác định dương biến $\\mathbf{V}^n$ thành $\\mathbf{V}_E^n$. Trên cùng một $\\mathbf{A}^n$ có thể lắp nhiều tích vô hướng khác nhau để tạo các $\\mathbf{E}^n$ khác nhau!'
        }
      ]
    },

    '2.2-u2': {
      kind: 'hierarchy',
      title: 'Mô hình chuẩn & Cấu trúc Ơclit cảm sinh',
      relations: ['↔', '⊃'],
      dualCaption: 'Thu hẹp tích vô hướng của $\\overline{\\mathbf{E}^n}$ xuống $\\vec{\\alpha}$ tự động biến mọi $m$-phẳng $\\alpha$ (kể cả không qua $O$) thành một $\\mathbf{E}^m$!',
      nodes: [
        {
          badge: 'TRỰC QUAN',
          title: 'Phổ thông $\\mathbf{E}^2, \\mathbf{E}^3$',
          formula: 'Mặt phẳng & Không gian $3$D',
          tone: 'gold',
          detail: 'Mô hình hình học sơ cấp quen thuộc làm điểm tựa trực quan cho khoảng cách, góc và vuông góc khi tổng quát hóa lên $n$ chiều.'
        },
        {
          badge: 'CHÍNH TẮC',
          title: 'Mô hình số học $\\mathbf{R}^n$',
          formula: '$\\vec{a}\\cdot\\vec{b} = \\sum_{i=1}^n a_i b_i$',
          tone: 'cyan',
          detail: 'Không gian afin $\\mathbf{R}^n$ gắn tích vô hướng chính tắc là mô hình chuẩn: mọi không gian Ơclit $n$-chiều đều đẳng cấu với mô hình này.'
        },
        {
          badge: 'CẢM SINH CON',
          title: 'Mọi $m$-phẳng con $\\alpha \\subset \\mathbf{E}^n$',
          formula: '$(\\alpha,\\; \\vec{\\alpha}_E) \\cong \\mathbf{E}^m$',
          tone: 'emerald',
          detail: 'Mọi $m$-phẳng $\\alpha$ trong $\\mathbf{E}^n$ đều là một $\\mathbf{E}^m$ không phụ thuộc việc có đi qua gốc $O$ hay không. Bẫy thi: số chiều là $m$, không phải $n - m$!'
        }
      ]
    },

    '2.2-u3': {
      kind: 'compare',
      title: 'Đối chiếu nhanh giả thiết $\\mathbf{A}^n$ vs $\\mathbf{E}^n$',
      bridge: '⊂',
      nodes: [
        {
          badge: 'THUẦN AFIN ($\\mathbf{A}^n$)',
          title: 'Chỉ có song song & tâm tỉ cự',
          formula: 'Trung điểm, trọng tâm $G$, $(ABC)$, song song',
          tone: 'gold',
          detail: 'Dùng thoải mái: trung tuyến, trọng tâm, hình bình hành, tỉ số đơn $(ABC)$, Ménélaus, Céva. Tuyệt đối không có độ dài, góc, Pitago, trực tâm hay đường tròn!'
        },
        {
          badge: 'ƠCLIT ($\\mathbf{E}^n$)',
          title: 'Kế thừa $\\mathbf{A}^n$ + Đủ công cụ mêtric',
          formula: 'Độ dài, góc, vuông góc, mặt cầu $S(I,r)$',
          tone: 'emerald',
          detail: 'Mọi tính chất của $\\mathbf{A}^n$ đều đúng trong $\\mathbf{E}^n$, cộng thêm toàn bộ kho vũ khí mêtric: Pitago, đường cao, trực tâm, đường trung trực và siêu cầu.'
        }
      ]
    },

    /* ==================== §2.3 ==================== */
    '2.3-u1': {
      kind: 'commute',
      title: 'Đổi Mục tiêu Trực chuẩn qua Ma trận Trực giao $C$',
      centerLabel: '$C^*C=I,\\; \\det C = \\pm 1$',
      arrows: {
        top: 'ma trận $C$',
        topDir: '↔',
        left: 'tọa độ',
        leftDir: '↓',
        right: 'tọa độ',
        rightDir: '↓',
        bottom: '$[x]=C^*[x\']+[a_0]$',
        bottomDir: '↔'
      },
      nodes: [
        {
          badge: 'MỤC TIÊU CŨ',
          title: 'Mục tiêu trực chuẩn cũ',
          formula: '$\\{O; \\vec{e}_i\\},\\; \\vec{e}_i\\cdot\\vec{e}_j = \\delta_{ij}$',
          tone: 'gold',
          detail: 'Cơ sở gồm $n$ vectơ đơn vị đôi một vuông góc. Mọi phép đo tọa độ đều đạt dạng gọn nhất không có số hạng chéo.'
        },
        {
          badge: 'MỤC TIÊU MỚI',
          title: 'Mục tiêu trực chuẩn mới',
          formula: '$\\{O\'; \\vec{e}\'_i\\},\\; C^{-1} = C^*$',
          tone: 'cyan',
          detail: 'Theo quy ước SGK, hàng thứ $i$ của $C$ là tọa độ $\\vec{e}\'_i$ theo $\\{\\vec{e}_j\\}$. Cơ sở mới trực chuẩn $\\iff C C^* = C^* C = I$.'
        },
        {
          badge: 'TỌA ĐỘ CŨ',
          title: 'Công thức xuôi theo $[x\']$',
          formula: '$[x] = C^*[x\'] + [a_0]$',
          tone: 'emerald',
          detail: 'Vì hàng của $C$ là tọa độ $\\vec{e}\'_i$, biểu thức cột bắt buộc dùng chuyển vị $C^*$, cộng thêm cột tọa độ $[a_0]$ của $O\'$ trong mục tiêu cũ.'
        },
        {
          badge: 'TỌA ĐỘ MỚI',
          title: 'Công thức ngược theo $[x]$',
          formula: '$[x\'] = C([x] - [a_0])$',
          tone: 'violet',
          detail: 'Nhờ $(C^*)^{-1} = C$, đảo công thức không cần tìm ma trận nghịch đảo! Bẫy thi: $\\det C = \\pm 1$ (có thể bằng $-1$ nếu đổi hướng mục tiêu, không phải luôn $+1$).'
        }
      ]
    },

    '2.3-u2': {
      kind: 'flow',
      title: '4 Tiên đề Mêtric & Bộ công thức Tọa độ Trực chuẩn',
      arrows: ['4 tiên đề', 'mục tiêu TC', 'chỉ $\\mathbf{E}^3$'],
      nodes: [
        {
          badge: 'ĐỊNH NGHĨA',
          title: 'Khoảng cách $d(M, N)$',
          formula: '$d(M, N) = |\\overrightarrow{MN}|$',
          tone: 'gold',
          detail: 'Định nghĩa trực tiếp từ độ dài vectơ nối hai điểm, biến $\\mathbf{E}^n$ thành một không gian mêtric.'
        },
        {
          badge: '4 TIÊN ĐỀ MÊTRIC',
          title: 'Không âm, Đối xứng, Tam giác',
          formula: '$d(M,P) \\le d(M,N) + d(N,P)$',
          tone: 'cyan',
          detail: '(1) $d \\ge 0$; (2) $d = 0 \\iff M \\equiv N$; (3) $d(M,N) = d(N,M)$; (4) BĐT tam giác — dấu "$=$" xảy ra $\\iff N$ thuộc đoạn thẳng $MP$!'
        },
        {
          badge: 'TỌA ĐỘ $\\mathbf{E}^n$',
          title: 'Khoảng cách, TVH & Côsin góc',
          formula: '$d=\\sqrt{\\sum(y_i-x_i)^2},\\; \\vec{a}\\cdot\\vec{b}=\\sum a_ib_i$',
          tone: 'emerald',
          detail: 'Chỉ khi mục tiêu trực chuẩn mới được viết $d(M,N)$, tích vô hướng $\\sum a_ib_i$ và $\\cos\\varphi = \\frac{\\sum a_ib_i}{|\\vec{a}||\\vec{b}|}$ ở dạng tổng trực tiếp.'
        },
        {
          badge: 'ĐẶC SẢN $\\mathbf{E}^3$',
          title: 'Tích có hướng & Tích hỗn hợp',
          formula: '$\\vec{a}\\wedge\\vec{b},\\; (\\vec{a},\\vec{b},\\vec{c}) = \\det[\\vec{a},\\vec{b},\\vec{c}]$',
          tone: 'violet',
          detail: 'Trong mục tiêu trực chuẩn thuận của $\\mathbf{E}^3$, $\\vec{a}\\wedge\\vec{b}$ tính bằng $3$ định thức cấp $2$ và $(\\vec{a},\\vec{b},\\vec{c})$ bằng định thức cấp $3$ của ba vectơ.'
        }
      ]
    },

    '2.3-u3': {
      kind: 'compare',
      title: 'Mục tiêu Trực chuẩn vs Mục tiêu Afin tổng quát',
      bridge: 'VS',
      nodes: [
        {
          badge: 'TRỰC CHUẨN ($G = I$)',
          title: 'Dùng tổng tích trực tiếp',
          formula: '$\\vec{u}\\cdot\\vec{v} = \\sum_{i=1}^n u_i v_i$',
          tone: 'emerald',
          detail: 'Vì $\\vec{e}_i\\cdot\\vec{e}_j = \\delta_{ij}$ nên ma trận Gram là $G = I_n$, độ dài rút gọn đẹp về $\\sqrt{\\sum u_i^2}$.'
        },
        {
          badge: 'TỔNG QUÁT ($G = AA^*$)',
          title: 'Bắt buộc dùng Ma trận Gram $G$',
          formula: '$\\vec{u}\\cdot\\vec{v} = [u]^* G [v],\\; \\det G > 0$',
          tone: 'rose',
          detail: 'Với $G = [\\vec{e}_i\\cdot\\vec{e}_j] = AA^*$, nếu quên nhân $G$ sẽ dính ngay đáp án bẫy (như chọn $\\sqrt{5}$ thay vì $\\sqrt{7}$ khi góc $60^\\circ$)! Hệ vectơ ĐLTT $\\iff \\det G > 0$.'
        }
      ]
    },

    /* ==================== §2.4 ==================== */
    '2.4-u1': {
      kind: 'compare',
      title: 'Hai phẳng Vuông góc vs Bù vuông góc trong $\\mathbf{E}^n$',
      bridge: 'VS',
      nodes: [
        {
          badge: 'VUÔNG GÓC ($\\alpha \\perp \\beta$)',
          title: 'Trực giao phương, tối đa 1 điểm chung',
          formula: '$\\vec{\\alpha} \\perp \\vec{\\beta} \\Rightarrow |\\alpha \\cap \\beta| \\le 1$',
          tone: 'cyan',
          detail: 'Mọi vectơ của $\\vec{\\alpha}$ phải trực giao mọi vectơ của $\\vec{\\beta}$ (nên có thể chéo nhau không cắt!). Chú ý: trong $\\mathbf{E}^3$, hai mặt phẳng tạo góc $90^\\circ$ KHÔNG vuông góc theo nghĩa này!'
        },
        {
          badge: 'BÙ VUÔNG GÓC',
          title: 'Đủ chiều, cắt tại ĐÚNG 1 điểm $A\'$',
          formula: '$\\vec{\\alpha} \\oplus \\vec{\\beta} = \\overline{\\mathbf{E}^n} \\Rightarrow \\alpha \\cap \\beta = \\{A\'\\}$',
          tone: 'emerald',
          detail: 'Cần thêm $\\dim\\alpha + \\dim\\beta = n$. Qua $A$ luôn tồn tại duy nhất phẳng bù vuông góc với $\\beta$, giao điểm duy nhất $A\'$ là hình chiếu vuông góc và $d(A,A\')$ ngắn nhất (Pitago).'
        }
      ]
    },

    '2.4-u2': {
      kind: 'flow',
      title: 'Ý tưởng Chứng minh Đường vuông góc chung',
      arrows: ['phân tách $\\overrightarrow{PQ}$', 'dựng $I, J$', 'kết luận'],
      nodes: [
        {
          badge: 'BƯỚC 1 · CHÉO HOÀN TOÀN',
          title: 'Phân tích trực giao $\\overline{\\mathbf{E}^n}$',
          formula: '$\\overline{\\mathbf{E}^n} = \\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\vec{\\gamma}$',
          tone: 'gold',
          detail: 'Nhờ chéo nhau hoàn toàn ($\\alpha\\cap\\beta=\\varnothing$ và $\\vec{\\alpha}\\cap\\vec{\\beta}=\\{\\vec{0}\\}$), đặt $\\vec{\\gamma}=(\\vec{\\alpha}+\\vec{\\beta})^\\perp$ ta phân hoạch được toàn không gian thành tổng trực tiếp.'
        },
        {
          badge: 'BƯỚC 2 · DUY NHẤT',
          title: 'Phân tách vectơ nối $\\overrightarrow{PQ}$',
          formula: '$\\overrightarrow{PQ} = \\vec{x} + \\vec{y} + \\vec{v}$',
          tone: 'cyan',
          detail: 'Lấy tùy ý $P \\in \\alpha, Q \\in \\beta$: tồn tại duy nhất $\\vec{x} \\in \\vec{\\alpha},\\; \\vec{y} \\in \\vec{\\beta},\\; \\vec{v} \\in \\vec{\\gamma}$ (và $\\vec{v} \\neq \\vec{0}$ vì $\\alpha \\cap \\beta = \\varnothing$).'
        },
        {
          badge: 'BƯỚC 3 · DỰNG CHÂN',
          title: 'Xác định hai chân $I \\in \\alpha, J \\in \\beta$',
          formula: '$\\overrightarrow{PI} = \\vec{x},\\; \\overrightarrow{QJ} = -\\vec{y}$',
          tone: 'violet',
          detail: 'Dịch $P$ theo $\\vec{x}$ được $I \\in \\alpha$ và dịch $Q$ theo $-\\vec{y}$ được $J \\in \\beta$, khi đó $\\overrightarrow{IJ} = -\\vec{x} + \\overrightarrow{PQ} - \\vec{y} = \\vec{v}$.'
        },
        {
          badge: 'BƯỚC 4 · ĐỘC NHẤT',
          title: 'Đoạn vuông góc chung $IJ$',
          formula: '$\\overrightarrow{IJ} = \\vec{v} \\perp \\alpha, \\beta;\\; d = |\\vec{v}|$',
          tone: 'emerald',
          detail: 'Đường thẳng $IJ$ là đường vuông góc chung duy nhất! Bẫy thi: nếu thiếu $\\vec{\\alpha}\\cap\\vec{\\beta}=\\{\\vec{0}\\}$ (như hai phẳng song song) thì có vô số đường vuông góc chung.'
        }
      ]
    },

    '2.4-u3': {
      kind: 'tree',
      title: 'Chọn đúng Công thức Khoảng cách trong $\\mathbf{E}^n$',
      branchLabels: ['Mọi $\\mathbf{E}^n$', 'Chỉ $\\mathbf{E}^3$', 'Chỉ $\\mathbf{E}^3$'],
      nodes: [
        {
          badge: 'ĐIỀU KIỆN TIÊN QUYẾT',
          title: 'Khoảng cách trong mục tiêu trực chuẩn',
          formula: 'Xác định đúng loại phẳng & số chiều $n$',
          tone: 'gold',
          detail: 'Mọi công thức tọa độ dưới đây đều đòi hỏi mục tiêu trực chuẩn. Hãy phân biệt đúng siêu phẳng ($1$ PT) với đường thẳng hay $m$-phẳng tổng quát!'
        },
        {
          badge: 'ĐIỂM – SIÊU PHẲNG',
          title: 'Siêu phẳng $\\alpha$ ($1$ phương trình)',
          formula: '$d(I,\\alpha) = \\frac{|\\vec{a}\\cdot x^0 + a_0|}{|\\vec{n}|}$',
          tone: 'emerald',
          detail: 'Công thức $d = \\frac{|\\sum a_i x_i^0 + a_0|}{\\sqrt{\\sum a_i^2}}$ đúng cho mọi chiều $n \\ge 2$, nhưng CHỈ áp dụng khi $\\alpha$ là siêu phẳng ($\\dim = n - 1$).'
        },
        {
          badge: 'ĐIỂM – ĐƯỜNG ($\\mathbf{E}^3$)',
          title: 'Đường thẳng $d(A, \\vec{u})$ trong $\\mathbf{E}^3$',
          formula: '$d(M, d) = \\frac{|\\vec{u} \\wedge \\overrightarrow{AM}|}{|\\vec{u}|}$',
          tone: 'cyan',
          detail: 'Bản chất là diện tích hình bình hành chia cạnh đáy. Vì dùng tích có hướng nên chỉ áp dụng trong $\\mathbf{E}^3$!'
        },
        {
          badge: '2 ĐƯỜNG CHÉO ($\\mathbf{E}^3$)',
          title: 'Hai đường chéo nhau trong $\\mathbf{E}^3$',
          formula: '$d = \\frac{|(\\vec{a}_1, \\vec{a}_2, \\overrightarrow{M_1M_2})|}{|\\vec{a}_1 \\wedge \\vec{a}_2|}$',
          tone: 'violet',
          detail: 'Thể tích hình hộp chia diện tích đáy ra độ dài đoạn vuông góc chung. Nếu mẫu bằng $0$ (hai đường song song) thì chuyển sang công thức điểm – đường!'
        }
      ]
    },

    '2.4-u4': {
      kind: 'flow',
      title: 'Chiến thuật tính $d(M, 2\\text{-phẳng }\\alpha)$ trong $\\mathbf{E}^4$',
      arrows: ['lập $\\beta$ qua $M$', 'giao $\\alpha \\cap \\beta$', 'đo $MM_0$'],
      nodes: [
        {
          badge: 'BƯỚC 1 · ĐỌC PHÁP',
          title: 'Đọc $\\vec{n}_1, \\vec{n}_2$ làm cơ sở $\\vec{\\beta}$',
          formula: '$\\vec{\\beta} = \\vec{\\alpha}^\\perp = \\operatorname{span}\\{\\vec{n}_1, \\vec{n}_2\\}$',
          tone: 'gold',
          detail: 'Trong $\\mathbf{E}^4$, $2$-phẳng $\\alpha$ cho bởi $2$ phương trình tuyến tính. Hai vectơ hệ số $\\vec{n}_1, \\vec{n}_2$ tự động trực giao $\\vec{\\alpha}$, lập ngay cơ sở không gian bù $\\vec{\\beta}$!'
        },
        {
          badge: 'BƯỚC 2 · LẬP BÙ',
          title: 'Lập $2$-phẳng bù $\\beta$ qua $M$',
          formula: '$\\overrightarrow{MX} = t_1\\vec{n}_1 + t_2\\vec{n}_2$',
          tone: 'cyan',
          detail: 'Vì $\\dim\\alpha + \\dim\\beta = 2 + 2 = 4$, phẳng $\\beta$ bù vuông góc với $\\alpha$ và cắt $\\alpha$ tại đúng $1$ điểm duy nhất (hiện tượng chỉ có từ $\\mathbf{E}^4$ trở lên!).'
        },
        {
          badge: 'BƯỚC 3 · GIẢI HỆ',
          title: 'Tìm hình chiếu $M_0 = \\alpha \\cap \\beta$',
          formula: 'Giải hệ $4$ PT (hoặc $2$ ẩn $t_1, t_2$)',
          tone: 'violet',
          detail: 'Thế phương trình tham số của $\\beta$ vào $2$ phương trình của $\\alpha$ để tìm nhanh $t_1, t_2$, suy ra ngay tọa độ hình chiếu vuông góc $M_0$.'
        },
        {
          badge: 'BƯỚC 4 · KHOẢNG CÁCH',
          title: 'Tính $|\\overrightarrow{MM_0}|$ hoặc tỷ số Gram',
          formula: '$d = |\\overrightarrow{MM_0}| = \\sqrt{\\frac{\\det G(\\vec{u},\\vec{v},\\overrightarrow{AM})}{\\det G(\\vec{u},\\vec{v})}}$',
          tone: 'emerald',
          detail: 'Cách lập phẳng bù cho luôn tọa độ $M_0$; cách tỷ số định thức Gram cực nhanh khi đề cho sẵn điểm $A \\in \\alpha$ và cặp vectơ chỉ phương $\\vec{u}, \\vec{v}$.'
        }
      ]
    },

    /* ==================== §2.5 ==================== */
    '2.5-u1': {
      kind: 'compare',
      title: 'Góc 2 Vectơ vs Góc 2 Đường thẳng',
      bridge: '≠',
      nodes: [
        {
          badge: 'KHÔNG TRỊ TUYỆT ĐỐI',
          title: 'Góc giữa 2 Vectơ $(\\widehat{\\vec{a}, \\vec{b}})$',
          formula: '$\\cos\\varphi = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|},\\; \\varphi \\in [0, \\pi]$',
          tone: 'cyan',
          detail: 'Vectơ có hướng xác định nên góc giữa hai vectơ có thể tù (khi $\\vec{a}\\cdot\\vec{b} < 0$). Tuyệt đối không đặt dấu trị tuyệt đối!'
        },
        {
          badge: 'CÓ TRỊ TUYỆT ĐỐI',
          title: 'Góc giữa 2 Đường thẳng $(\\widehat{\\Delta, \\Delta\'})$',
          formula: '$\\cos\\varphi = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}||\\vec{b}|},\\; \\varphi \\in [0, \\frac{\\pi}{2}]$',
          tone: 'emerald',
          detail: 'Đổi $\\vec{b}$ thành $-\\vec{b}$ không làm đổi đường thẳng $\\Delta\'$, nên bắt buộc lấy $|\\vec{a}\\cdot\\vec{b}|$ để góc luôn nhọn hoặc vuông!'
        }
      ]
    },

    '2.5-u2': {
      kind: 'flow',
      title: 'Vì sao Góc Đường thẳng – Siêu phẳng dùng $\\sin\\theta$?',
      arrows: ['phụ nhau', '$\\sin\\theta = \\cos\\varphi$'],
      nodes: [
        {
          badge: 'GÓC PHÁP TUYẾN',
          title: 'Góc $\\varphi$ giữa $\\vec{u}$ và $\\vec{n}$',
          formula: '$\\varphi = \\angle(\\vec{u}, \\vec{n}),\\; \\cos\\varphi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$',
          tone: 'gold',
          detail: 'Đường thẳng $d$ gắn với chỉ phương $\\vec{u}$, còn siêu phẳng $\\beta$ lại cho pháp tuyến $\\vec{n} \\perp \\beta$, nên góc trực tiếp tính được là góc với đường pháp tuyến.'
        },
        {
          badge: 'PHỤ NHAU $90^\\circ$',
          title: 'Quan hệ phụ $\\theta + \\varphi = \\frac{\\pi}{2}$',
          formula: '$\\theta = \\frac{\\pi}{2} - \\varphi$',
          tone: 'cyan',
          detail: 'Do pháp tuyến $\\vec{n}$ vuông góc với siêu phẳng $\\beta$, góc $\\theta$ giữa $d$ với hình chiếu $d\'$ trên $\\beta$ luôn phụ với góc $\\varphi$ giữa $d$ và $\\vec{n}$.'
        },
        {
          badge: 'CHỐT SIN',
          title: 'Công thức $\\sin\\theta$ chống bẫy $\\cos$',
          formula: '$\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|},\\; \\theta \\in [0, \\frac{\\pi}{2}]$',
          tone: 'emerald',
          detail: 'Dùng nhầm $\\cos$ sẽ ra ngay đáp án bẫy là góc phụ $90^\\circ - \\theta$ (ví dụ $60^\\circ$ thay vì $30^\\circ$). Nhớ mẹo: đối tượng khác loại $\\Rightarrow$ dùng $\\sin$!'
        }
      ]
    },

    '2.5-u3': {
      kind: 'compare',
      title: 'Bảng tra nhanh 4 loại Góc trong $\\mathbf{E}^n$',
      nodes: [
        {
          badge: '2 VECTƠ',
          title: 'Dùng $\\cos$, không $|\\cdot|$',
          formula: '$\\cos\\varphi = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}||\\vec{b}|},\\; \\varphi \\in [0, \\pi]$',
          tone: 'gold',
          detail: 'Trường hợp duy nhất cho phép góc tù (côsin âm). Luôn giữ nguyên dấu của $\\vec{a}\\cdot\\vec{b}$.'
        },
        {
          badge: '2 ĐƯỜNG THẲNG',
          title: 'Cùng loại: $\\cos$ có $|\\cdot|$',
          formula: '$\\cos\\varphi = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}||\\vec{b}|},\\; \\varphi \\in [0, \\frac{\\pi}{2}]$',
          tone: 'cyan',
          detail: 'Áp dụng như nhau cho cả hai đường thẳng cắt nhau và hai đường thẳng chéo nhau trong $\\mathbf{E}^n$.'
        },
        {
          badge: '2 SIÊU PHẲNG',
          title: 'Cùng loại: $\\cos$ pháp tuyến',
          formula: '$\\cos\\varphi = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1||\\vec{n}_2|},\\; \\varphi \\in [0, \\frac{\\pi}{2}]$',
          tone: 'emerald',
          detail: 'Hai siêu phẳng là cùng loại nên dùng $\\cos$ (KHÔNG dùng $\\sin$!). Hệ số tự do không làm thay đổi góc.'
        },
        {
          badge: 'ĐƯỜNG – SIÊU PHẲNG',
          title: 'Khác loại: DUY NHẤT dùng $\\sin$!',
          formula: '$\\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|},\\; \\theta \\in [0, \\frac{\\pi}{2}]$',
          tone: 'rose',
          detail: 'Chỉ cặp chỉ phương $\\vec{u}$ với pháp tuyến $\\vec{n}$ mới dùng $\\sin\\theta$. Đường song song siêu phẳng khi $\\vec{u}\\cdot\\vec{n} = 0$.'
        }
      ]
    },

    /* ==================== §2.6 ==================== */
    '2.6-u1': {
      kind: 'commute',
      title: 'Chứng minh 2 chiều: Đẳng cự $\\iff$ Bảo toàn khoảng cách',
      centerLabel: 'Định lí 2 chiều ($\\iff$)',
      arrows: {
        top: 'Thuận ($\\Rightarrow$)',
        topDir: '→',
        right: 'Khai triển $MN^2$',
        rightDir: '↓',
        bottom: 'Tự tuyến tính hóa',
        bottomDir: '←',
        left: '$f \\in \\mathscr{D}^n$',
        leftDir: '↑'
      },
      nodes: [
        {
          badge: 'ĐỊNH NGHĨA',
          title: 'Ánh xạ đẳng cự $f$',
          formula: '$f$ afin & $\\varphi$ trực giao',
          tone: 'gold',
          detail: 'Chiều thuận cực nhanh: nếu $\\varphi$ trực giao thì $|\\overrightarrow{M\'N\'}| = |\\varphi(\\overrightarrow{MN})| = |\\overrightarrow{MN}|$, suy ra $d\' = d$.'
        },
        {
          badge: 'GIẢ THIẾT TỐI THIỂU',
          title: 'Bảo toàn khoảng cách',
          formula: '$d(f(M), f(N)) = d(M, N)$',
          tone: 'cyan',
          detail: 'Bẫy Đúng/Sai kinh điển: KHÔNG cần giả thiết trước $f$ là ánh xạ afin — chỉ cần bảo toàn khoảng cách mọi cặp điểm đã tự kéo theo toàn bộ cấu trúc!'
        },
        {
          badge: 'KẾT LUẬN ĐẢO',
          title: '$\\varphi$ tự tuyến tính & Song ánh',
          formula: '$\\varphi$ trực giao $\\Rightarrow f \\in \\mathscr{D}^n \\subset \\mathscr{A}^n$',
          tone: 'emerald',
          detail: 'Tính bình phương $(\\varphi(\\vec{u}+\\vec{v})-\\varphi(\\vec{u})-\\varphi(\\vec{v}))^2 = 0$ chứng tỏ $\\varphi$ tự động là phép biến đổi tuyến tính trực giao, nên $f$ là phép dời hình!'
        },
        {
          badge: 'CẦU NỐI',
          title: 'Bảo toàn tích vô hướng',
          formula: '$\\varphi(\\vec{u})\\cdot\\varphi(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$',
          tone: 'violet',
          detail: 'Cố định $O \\mapsto O\'$, khai triển $d^2(M,N) = |\\vec{v}-\\vec{u}|^2 = |\\vec{u}|^2+|\\vec{v}|^2-2\\vec{u}\\cdot\\vec{v}$ rút ra ngay $\\varphi$ bảo toàn tích vô hướng.'
        }
      ]
    },

    '2.6-u2': {
      kind: 'tree',
      title: 'Phân loại Phép dời hình $[x\'] = A[x] + [b]$ theo $\\det A$',
      branchLabels: ['$\\det A = +1$', '$\\det A = -1$'],
      nodes: [
        {
          badge: 'ĐIỀU KIỆN TRỰC GIAO',
          title: 'Phương trình Phép dời hình',
          formula: '$A^*A = I \\implies \\det A = \\pm 1$',
          tone: 'gold',
          detail: 'Trong mục tiêu trực chuẩn, điều kiện cần và đủ để là phép dời hình là $A$ trực giao ($A^*A = I$). Bẫy thi: chỉ có $\\det A = +1$ mà thiếu $A^*A = I$ thì KHÔNG phải phép dời hình!'
        },
        {
          badge: 'LOẠI 1 · THUẬN',
          title: 'Phép dời hình giữ hướng',
          formula: '$A^*A = I$ và $\\det A = +1$',
          tone: 'emerald',
          detail: 'Bảo toàn hướng không gian (tam diện thuận sang tam diện thuận). Trong $\\mathbf{E}^2$, loại 1 chỉ gồm Phép tịnh tiến và Phép quay.'
        },
        {
          badge: 'LOẠI 2 · NGHỊCH',
          title: 'Phép dời hình đổi hướng',
          formula: '$A^*A = I$ và $\\det A = -1$',
          tone: 'rose',
          detail: 'Đảo ngược hướng (như soi gương). Trong $\\mathbf{E}^2$, loại 2 chỉ gồm Phép đối xứng trục và Phép đối xứng trượt.'
        }
      ]
    },

    '2.6-u3': {
      kind: 'tree',
      title: 'Cây phân loại 4 Phép dời hình trong $\\mathbf{E}^2$',
      branchLabels: ['$+1,\\; A = I$', '$+1,\\; A \\neq I$', '$-1$, có đường kép', '$-1$, vô nghiệm'],
      nodes: [
        {
          badge: '2 CHÌA KHÓA',
          title: 'Xét $\\det A$ & Tập điểm kép',
          formula: '$(I - A)[x] = [b]$',
          tone: 'gold',
          detail: 'Trong $\\mathbf{E}^2$ chỉ có đúng 4 dạng phép dời hình: chỉ cần xét dấu $\\det A$ và giải phương trình điểm kép là tách rạch ròi 100%!'
        },
        {
          badge: 'TỊNH TIẾN',
          title: 'Phép tịnh tiến ($\\vec{b} \\neq \\vec{0}$)',
          formula: '$\\det A = +1$, không điểm kép',
          tone: 'cyan',
          detail: 'Ứng với $A = I_2$: mọi điểm dịch theo cùng vectơ $\\vec{b}$ (nếu $\\vec{b} = \\vec{0}$ là phép đồng nhất, mọi điểm đều kép).'
        },
        {
          badge: 'PHÉP QUAY',
          title: 'Phép quay tâm $I$, góc $\\varphi$',
          formula: '$\\det A = +1$, ĐÚNG 1 điểm kép',
          tone: 'emerald',
          detail: 'Khi $0 < \\varphi \\le \\pi$, định thức $\\det(I - A) = 2(1 - \\cos\\varphi) \\neq 0$ nên hệ điểm kép luôn có nghiệm duy nhất chính là tâm quay $I$!'
        },
        {
          badge: 'ĐỐI XỨNG TRỤC',
          title: 'Đối xứng qua trục $d$',
          formula: '$\\det A = -1$, 1 đường điểm kép',
          tone: 'violet',
          detail: 'Hệ $(I - A)[x] = [b]$ có vô số nghiệm tạo thành một đường thẳng — đường thẳng đó chính là trục đối xứng $d$!'
        },
        {
          badge: 'ĐỐI XỨNG TRƯỢT',
          title: 'Đối xứng trượt dọc trục $d$',
          formula: '$\\det A = -1$, KHÔNG điểm kép!',
          tone: 'rose',
          detail: 'Bẫy thi kinh điển: $\\det A = -1$ nhưng hệ điểm kép VÔ NGHIỆM thì chắc chắn là đối xứng trượt (đối xứng trục kết hợp tịnh tiến song song trục)!'
        }
      ]
    },

    '2.6-u4': {
      kind: 'flow',
      title: 'Quy trình 3 bước Nhận dạng Phép dời hình trong $\\mathbf{E}^2$',
      arrows: ['giải điểm kép', 'chốt yếu tố'],
      nodes: [
        {
          badge: 'BƯỚC 1 · MA TRẬN A',
          title: 'Kiểm tra $A^*A = I$ & tính $\\det A$',
          formula: '$|\\vec{c}_1|=|\\vec{c}_2|=1,\\; \\vec{c}_1\\cdot\\vec{c}_2=0$',
          tone: 'gold',
          detail: 'Đừng quên kiểm tra $A$ trực giao trước! Sau đó dùng $\\det A = +1$ (Tịnh tiến/Quay) hay $\\det A = -1$ (Đối xứng trục/Trượt) để thu hẹp còn 2 nhánh.'
        },
        {
          badge: 'BƯỚC 2 · ĐIỂM KÉP',
          title: 'Giải hệ điểm kép $(I - A)[x] = [b]$',
          formula: 'Đặt $x\'_1 = x_1,\\; x\'_2 = x_2$',
          tone: 'cyan',
          detail: 'Tuyệt đối không đoán vội đối xứng trục khi chưa giải bước này! Số nghiệm ($0$, $1$, hay $1$ đường thẳng) quyết định dứt điểm tên phép biến đổi.'
        },
        {
          badge: 'BƯỚC 3 · CHỐT TÊN',
          title: 'Đọc Tâm quay / Trục đối xứng',
          formula: '$\\cos\\varphi = \\frac{1}{2}\\operatorname{tr}(A)$ hoặc $T_{\\vec{v}} \\circ \\text{Đ}_d$',
          tone: 'emerald',
          detail: 'Phép quay: nghiệm duy nhất là tâm $I$, góc $\\varphi$ đọc từ cột 1 của $A$. Đối xứng trục: tập nghiệm là trục $d$. Đối xứng trượt: tách thành đối xứng trục + tịnh tiến song song trục.'
        }
      ]
    },

    /* ==================== §2.7 ==================== */
    '2.7-u1': {
      kind: 'hierarchy',
      title: 'Quan hệ $\\mathscr{D}^n \\subset \\mathscr{A}^n \\implies \\text{HH Afin} \\subset \\text{HH Ơclit}$',
      relations: ['⊂'],
      dualCaption: 'Chiều bao hàm Hình học NGƯỢC với chiều bao hàm Nhóm: nhóm nhỏ hơn giữ được NHIỀU bất biến hơn!',
      nodes: [
        {
          badge: 'NHÓM NHỎ · HÌNH HỌC GIÀU',
          title: 'Nhóm Dời hình $\\mathscr{D}^n$ (HH Ơclit)',
          formula: '$\\mathscr{D}^n \\subset \\mathscr{A}^n$',
          tone: 'emerald',
          detail: 'Vì phép dời hình chặt hơn phép afin nên bảo toàn trọn vẹn bất biến afin CỘNG THÊM khoảng cách, góc, diện tích và tính vuông góc — Hình học Ơclit phong phú hơn!'
        },
        {
          badge: 'NHÓM LỚN · HÌNH HỌC LÕI',
          title: 'Nhóm Afin $\\mathscr{A}^n$ (HH Afin)',
          formula: '$\\text{HH Afin} \\subset \\text{HH Ơclit}$',
          tone: 'gold',
          detail: 'Hai hình bằng nhau (qua $\\mathscr{D}^n$) chắc chắn tương đương afin (qua $\\mathscr{A}^n$), nhưng chiều ngược lại sai (mọi tam giác đều tương đương afin nhưng không bằng nhau!).'
        }
      ]
    },

    '2.7-u2': {
      kind: 'commute',
      title: 'Sơ đồ 4 bước Phương pháp Hình tương đương Afin',
      centerLabel: 'Bất biến Afin',
      arrows: {
        top: '$f \\in \\mathscr{A}^n$',
        topDir: '→',
        right: 'Công cụ Ơclit',
        rightDir: '↓',
        bottom: 'Trả về $f^{-1}$',
        bottomDir: '←',
        left: 'Cần chứng minh',
        leftDir: '↓'
      },
      nodes: [
        {
          badge: 'BƯỚC 1 · HÌNH THƯỜNG',
          title: 'Hình tổng quát $H$',
          formula: '$\\triangle$ thường / HBH / Elip',
          tone: 'gold',
          detail: 'Kiểm tra chắc chắn 100% giả thiết và kết luận $\\alpha(H)$ đều là khái niệm thuần afin trước khi chuyển hình!'
        },
        {
          badge: 'BƯỚC 2 · ĐẶC BIỆT HÓA',
          title: 'Hình đẹp $H\' = f(H)$',
          formula: '$\\triangle$ đều / Hình vuông / Đường tròn',
          tone: 'cyan',
          detail: 'Chọn phép afin $f \\in \\mathscr{A}^n$ đưa $H$ về hình đối xứng chuẩn: $\\triangle \\sim \\triangle$ đều, hình bình hành $\\sim$ hình vuông, tứ diện $\\sim$ tứ diện đều, elip $\\sim$ đường tròn.'
        },
        {
          badge: 'BƯỚC 4 · SUY NGƯỢC',
          title: 'Kết luận $\\alpha(H)$ đúng',
          formula: '$\\alpha(H\') \\xrightarrow{f^{-1}} \\alpha(H)$',
          tone: 'emerald',
          detail: 'Tác động phép nghịch đảo $f^{-1} \\in \\mathscr{A}^n$: do $\\alpha$ là bất biến afin nên tính chất đúng trên $H\'$ tự động đúng trên hình tổng quát $H$!'
        },
        {
          badge: 'BƯỚC 3 · ĐÒN ƠCLIT',
          title: 'Chứng minh $\\alpha(H\')$ cực gọn',
          formula: 'Dùng quay $120^\\circ$, đối xứng, tâm $O$',
          tone: 'violet',
          detail: 'Trên hình đặc biệt $H\'$ trong $\\mathbf{E}^n$, ta được tự do dùng phép quay, đối xứng trục, độ dài để chứng minh $\\alpha(H\')$ trong vài dòng!'
        }
      ]
    },

    '2.7-u3': {
      kind: 'compare',
      title: 'Bộ lọc trước khi dùng Hình tương đương Afin',
      bridge: 'VS',
      nodes: [
        {
          badge: 'HỢP LỆ (BẤT BIẾN AFIN)',
          title: 'An toàn để chuyển hình đặc biệt',
          formula: 'Trọng tâm $G$, trung tuyến, $(ABC)$, song song',
          tone: 'emerald',
          detail: 'Thẳng hàng, đồng quy, trung điểm, trọng tâm, tỉ số đơn $(ABC)$, song song, tỉ số diện tích, tâm đối xứng: toàn bộ bất biến qua $\\mathscr{A}^n$ nên dùng được 100%!'
        },
        {
          badge: 'CẤM DÙNG (TÍNH CHẤT ƠCLIT)',
          title: 'Tuyệt đối cấm chuyển hình afin!',
          formula: 'Đường cao, trực tâm, phân giác, $\\perp$, ngoại tiếp',
          tone: 'rose',
          detail: 'Chỉ cần dính MỘT yếu tố vuông góc, góc hay độ dài không song song (đường cao, trực tâm $H$, phân giác, trung trực, đường tròn ngoại tiếp) là phép afin làm hỏng giả thiết ngay!'
        }
      ]
    },

    /* ==================== §2.8 ==================== */
    '2.8-u1': {
      kind: 'flow',
      title: 'Chứng minh mọi Phép đồng dạng tỉ số $k$ là Phép Afin',
      arrows: ['khai triển cosin', 'tự tuyến tính', 'mục tiêu TC'],
      nodes: [
        {
          badge: 'GIẢ THIẾT',
          title: 'Nhân mọi khoảng cách lên $k$ lần',
          formula: '$d(M\', N\') = k\\,d(M, N)\\; (k > 0)$',
          tone: 'gold',
          detail: 'Không cần giả thiết trước $f$ là ánh xạ afin: chỉ cần tỉ số khoảng cách mọi cặp điểm luôn bằng hằng số dương $k$.'
        },
        {
          badge: 'KHAI TRIỂN',
          title: 'Tích vô hướng nhân $k^2$ lần',
          formula: '$\\varphi(\\vec{x})\\cdot\\varphi(\\vec{y}) = k^2(\\vec{x}\\cdot\\vec{y})$',
          tone: 'cyan',
          detail: 'Khai triển $d^2(M\',N\') = k^2 d^2(M,N)$ chứng tỏ tích vô hướng nhân $k^2$ (KHÔNG phải $k$!). Nhờ rút gọn $k^2$, góc được bảo toàn nguyên vẹn.'
        },
        {
          badge: 'TỰ TUYẾN TÍNH',
          title: 'Tự động là Song ánh Afin',
          formula: '$f \\in \\mathscr{S}^n \\subset \\mathscr{A}^n,\\; \\det B = \\pm k^n$',
          tone: 'violet',
          detail: 'Tương tự phép dời hình, $\\varphi$ tự động là phép biến đổi tuyến tính khả nghịch; phép hợp thành có tỉ số $k_2k_1$, phép nghịch đảo có tỉ số $1/k$ nên $\\mathscr{S}^n$ là nhóm!'
        },
        {
          badge: 'PHƯƠNG TRÌNH',
          title: 'Ma trận Đồng dạng trực chuẩn',
          formula: '$[x\'] = B[x] + [b],\\; B^*B = k^2 I$',
          tone: 'emerald',
          detail: 'Mọi phép đồng dạng đều viết được dưới dạng tích một phép vị tự tỉ số $k$ với một phép dời hình (do $B = kA$ với $A$ trực giao).'
        }
      ]
    },

    '2.8-u2': {
      kind: 'hierarchy',
      title: 'Tháp Erlangen 3 Tầng: $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$',
      relations: ['⊂', '⊂'],
      dualCaption: 'ĐỐI NGẪU NGƯỢC CHIỀU: $\\text{HH Afin} \\;\\subset\\; \\text{HH Đồng dạng} \\;\\subset\\; \\text{HH Ơclit}$ (nhóm nhỏ hơn $\\Rightarrow$ nhiều bất biến hơn!)',
      nodes: [
        {
          badge: 'TẦNG 1 · ƠCLIT',
          title: 'Nhóm Dời hình $\\mathscr{D}^n$ ($k = 1$)',
          formula: 'Độ dài, diện tích, bán kính $R$ cố định',
          tone: 'emerald',
          detail: 'Bảo toàn các con số kích thước tuyệt đối (đoạn dài $5$, diện tích $4\\pi$, hai hình bằng nhau). Phép đồng dạng $k \\neq 1$ sẽ phá vỡ các con số này!'
        },
        {
          badge: 'TẦNG 2 · ĐỒNG DẠNG',
          title: 'Nhóm Đồng dạng $\\mathscr{S}^n$ ($k > 0$)',
          formula: 'Góc, $\\perp$, tỉ số độ dài, đường tròn',
          tone: 'cyan',
          detail: 'Giữ nguyên hình dáng (tam giác vuông cân, tam giác đều, góc $90^\\circ$, đường tròn, tỉ số cạnh) mà không cố định kích thước tuyệt đối.'
        },
        {
          badge: 'TẦNG 3 · AFIN',
          title: 'Nhóm Afin $\\mathscr{A}^n$ ($\\det A \\neq 0$)',
          formula: 'Song song, $(ABC)$, trọng tâm, elip',
          tone: 'gold',
          detail: 'Lớp bất biến lõi bền vững nhất: mọi tính chất của Hình học afin đều tự động bất biến trong cả Hình học đồng dạng và Hình học Ơclit!'
        }
      ]
    },

    '2.8-u3': {
      kind: 'flow',
      title: 'Mẹo 3 bước kiểm tra Ma trận Đồng dạng $B$ trong $\\mathbf{E}^2$',
      arrows: ['check vuông góc', 'check độ dài $k$'],
      nodes: [
        {
          badge: 'BƯỚC 1 · LẤY CỘT',
          title: 'Tách 2 vectơ cột của $B$',
          formula: '$B = [\\vec{c}_1 \\;\\; \\vec{c}_2]$ từ $[x\']=B[x]+[b]$',
          tone: 'gold',
          detail: 'Trong mục tiêu trực chuẩn, vectơ $[b]$ tùy ý không ảnh hưởng; chỉ cần kiểm tra hai vectơ cột $\\vec{c}_1, \\vec{c}_2$ của ma trận $B$.'
        },
        {
          badge: 'BƯỚC 2 · TRỰC GIAO',
          title: 'Kiểm tra hai cột vuông góc',
          formula: '$\\vec{c}_1 \\cdot \\vec{c}_2 = 0$',
          tone: 'cyan',
          detail: 'Đảm bảo các phần tử ngoài đường chéo của $B^*B$ bằng $0$. Nếu $\\vec{c}_1 \\cdot \\vec{c}_2 \\neq 0$ thì loại ngay!'
        },
        {
          badge: 'BƯỚC 3 · BẪY $k$ VS $k^2$',
          title: 'Cùng độ dài $k$ ($B^*B = k^2I$)',
          formula: '$|\\vec{c}_1| = |\\vec{c}_2| = k = \\sqrt{k^2} > 0$',
          tone: 'rose',
          detail: 'Hai cột trực giao nhưng khác độ dài (như $\\operatorname{diag}(2, 3)$) thì KHÔNG đồng dạng! Và khi $B^*B = 25I$, nhớ lấy căn ra $k = 5$, đừng chọn nhầm $25$!'
        }
      ]
    },

    /* ==================== §2.9 ==================== */
    '2.9-u1': {
      kind: 'tree',
      title: '3 Dạng Chính tắc Ơclit của Siêu mặt bậc hai',
      branchLabels: ['Dạng (I) · Có tâm $\\neq 0$', 'Dạng (II) · Có tâm $= 0$', 'Dạng (III) · Không tâm'],
      nodes: [
        {
          badge: 'ĐỔI MỤC TIÊU TRỰC CHUẨN',
          title: 'Phân loại Ơclit giữ nguyên $\\lambda_i$',
          formula: 'Không co giãn trục $\\Rightarrow$ giữ bán trục',
          tone: 'gold',
          detail: 'Khác Chương I (hệ số rút hết về $\\pm 1$), phép đổi trực chuẩn bảo toàn kích thước nên hai siêu mặt chỉ bằng nhau khi bộ hệ số chính tắc Ơclit trùng nhau sau chuẩn hóa!'
        },
        {
          badge: 'DẠNG (I)',
          title: 'Siêu mặt có tâm (vế phải $= 1$)',
          formula: '$\\sum_{i=1}^r \\lambda_i X_i^2 = 1$',
          tone: 'emerald',
          detail: 'Gồm elipxoit, hypeboloit, mặt trụ eliptic/hypebolic (và hình ảo nếu mọi $\\lambda_i < 0$). Giá trị số của $\\lambda_i$ chốt chính xác độ dài các bán trục $1/\\sqrt{|\\lambda_i|}$!'
        },
        {
          badge: 'DẠNG (II)',
          title: 'Mặt nón & Cặp siêu phẳng cắt',
          formula: '$\\sum_{i=1}^r \\lambda_i X_i^2 = 0$',
          tone: 'cyan',
          detail: 'Siêu mặt đi qua tâm đối xứng (vế phải $= 0$): nón bậc hai thực/ảo, cặp siêu phẳng cắt nhau hay siêu phẳng kép.'
        },
        {
          badge: 'DẠNG (III)',
          title: 'Paraboloid & Trụ Parabolic',
          formula: '$\\sum_{i=1}^r b_i X_i^2 + 2m X_{r+1} = 0$',
          tone: 'violet',
          detail: 'Siêu mặt không có tâm đối xứng ($r < n,\\; m \\neq 0$). Khi so sánh hai mặt bằng nhau, chuẩn hóa về cùng $m > 0$ rồi đối chiếu bộ hệ số $b_i$.'
        }
      ]
    },

    '2.9-u2': {
      kind: 'flow',
      title: 'Chuỗi liên kết: Phương chính $\\to$ Siêu phẳng kính chính',
      arrows: ['đk $\\lambda \\neq 0$', 'thay $A[c]=\\lambda[c]$', 'vuông góc'],
      nodes: [
        {
          badge: 'PHƯƠNG CHÍNH',
          title: 'Vectơ riêng của ma trận $A$',
          formula: '$A[c] = \\lambda[c],\\; [c] \\neq [0]$',
          tone: 'gold',
          detail: 'Phương chính chính là phương của vectơ riêng của ma trận đối xứng $A$ (nhớ chia đôi hệ số $2a_{ij}x_ix_j$ khi lập ma trận $A$!).'
        },
        {
          badge: 'KHÔNG TIỆM CẬN',
          title: 'Điều kiện $\\lambda \\neq 0$',
          formula: '$[c]^*A[c] = \\lambda|\\vec{c}|^2 \\neq 0$',
          tone: 'cyan',
          detail: 'Phương chính $\\vec{c}$ không phải phương tiệm cận khi và chỉ khi $\\lambda \\neq 0$, đảm bảo siêu phẳng kính liên hợp xác định đúng nghĩa.'
        },
        {
          badge: 'PT KÍNH CHÍNH',
          title: 'Rút gọn phương trình kính',
          formula: '$\\lambda[c]^*[x] + [c]^*[a] = 0$',
          tone: 'violet',
          detail: 'Thay $A[c] = \\lambda[c]$ và tính đối xứng $A^* = A$ vào $[c]^*(A[x]+[a]) = 0$, ta thấy ngay vectơ pháp tuyến của siêu phẳng kính là $\\lambda\\vec{c}$!'
        },
        {
          badge: 'ĐỐI XỨNG TRỰC GIAO',
          title: 'Siêu phẳng đối xứng trực giao',
          formula: 'Siêu phẳng kính $\\perp \\vec{c}$',
          tone: 'emerald',
          detail: 'Pháp tuyến $\\lambda\\vec{c}$ cùng phương $\\vec{c}$ nên siêu phẳng kính chính vuông góc với dây cung phương $\\vec{c}$ — chính là siêu phẳng đối xứng trực giao của siêu mặt!'
        }
      ]
    },

    '2.9-u3': {
      kind: 'flow',
      title: 'Lưu đồ 4 bước Chéo hóa trực giao trong $\\mathbf{E}^3$',
      arrows: ['GTR & VTR', 'xoay $[x]=B[x\']$', 'tịnh tiến'],
      nodes: [
        {
          badge: 'BƯỚC 1 · LẬP A',
          title: 'Lập ma trận đối xứng $A$',
          formula: '$a_{ij} = \\frac{1}{2}$ hệ số $x_ix_j$',
          tone: 'gold',
          detail: 'Đưa phương trình về $[x]^*A[x] + 2[a]^*[x] + a_0 = 0$. Luôn kiểm tra kỹ đã chia đôi các hệ số chéo $x_1x_2, x_2x_3, x_3x_1$ chưa!'
        },
        {
          badge: 'BƯỚC 2 · MA TRẬN B',
          title: 'Tìm GTR & Trực chuẩn hóa VTR',
          formula: '$B^*B = I,\\; \\det B = +1$',
          tone: 'rose',
          detail: 'BẪY SỐ 1 §2.9: Với giá trị riêng BỘI (như $\\lambda = 0$ bội 2), hai VTR cùng không gian riêng KHÔNG tự vuông góc — bắt buộc trực giao hóa trước khi chuẩn hóa thành cột của $B$!'
        },
        {
          badge: 'BƯỚC 3 · KHỬ CHÉO',
          title: 'Xoay trục $[x] = B[x\']$',
          formula: '$\\sum \\lambda_i {x\'_i}^2 + 2[a\']^*[x\'] + a_0 = 0$',
          tone: 'cyan',
          detail: 'Phép xoay khử sạch mọi số hạng chữ nhật $x_ix_j$ (do $B^*AB = \\operatorname{diag}(\\lambda_1,\\lambda_2,\\lambda_3)$); đừng quên cập nhật phần bậc nhất $[a\'] = B^*[a]$!'
        },
        {
          badge: 'BƯỚC 4 · CHÍNH TẮC',
          title: 'Hoàn thành bình phương & Tịnh tiến',
          formula: 'Ra Dạng (I), (II) hoặc (III)',
          tone: 'emerald',
          detail: 'Nhóm bình phương cho các biến có $\\lambda_i \\neq 0$, tịnh tiến gốc về tâm/đỉnh mới để ra ngay phương trình chính tắc Ơclit và gọi tên mặt.'
        }
      ]
    },

    /* ==================== §2.10 ==================== */
    '2.10-u1': {
      kind: 'tree',
      title: 'Phân loại Siêu cầu tổng quát theo $R^2 = \\sum a_i^2 - a_0$',
      branchLabels: ['$R^2 > 0$', '$R^2 = 0$', '$R^2 < 0$'],
      nodes: [
        {
          badge: 'PT CHUẨN HÓA',
          title: 'Tính $R^2 = \\sum a_i^2 - a_0$',
          formula: '$\\sum x_i^2 + 2\\sum a_i x_i + a_0 = 0,\\; I(-a_i)$',
          tone: 'gold',
          detail: 'Sau khi chuẩn hóa hệ số bậc hai về $1$, đọc tâm $I(-a_1, \\dots, -a_n)$ bằng cách chia hệ số bậc nhất cho $-2$, rồi xét dấu của $R^2$.'
        },
        {
          badge: 'SIÊU CẦU THỰC',
          title: 'Bán kính $r = \\sqrt{R^2}$ & Tiếp diện',
          formula: 'Siêu tiếp diện $\\perp \\overrightarrow{IM_0}$',
          tone: 'emerald',
          detail: 'Siêu cầu thực tâm $I$, bán kính $r = \\sqrt{R^2}$. Siêu tiếp diện tại $M_0 \\in (S)$ có vectơ pháp tuyến chính là $\\overrightarrow{IM_0}$: $\\sum(x_i^0 + a_i)(x_i - x_i^0) = 0$.'
        },
        {
          badge: 'SIÊU CẦU ĐIỂM',
          title: 'Suy biến về duy nhất tâm $I$',
          formula: '$\\sum (x_i + a_i)^2 = 0 \\iff M \\equiv I$',
          tone: 'cyan',
          detail: 'Bán kính $r = 0$: tập nghiệm thực trong $\\mathbf{E}^n$ chỉ gồm đúng một điểm duy nhất là tâm $I$.'
        },
        {
          badge: 'SIÊU CẦU ẢO',
          title: 'Tập rỗng $\\varnothing$ trong $\\mathbf{E}^n$',
          formula: '$\\sum (x_i + a_i)^2 = R^2 < 0$',
          tone: 'rose',
          detail: 'Tổng bình phương không thể âm trên $\\mathbf{R}$ nên vô nghiệm thực. Đề thi rất thích gài $a_0$ đủ lớn để bẫy người không kiểm tra dấu $R^2$!'
        }
      ]
    },

    '2.10-u2': {
      kind: 'tree',
      title: '3 Công thức & Dấu của Phương tích $\\mathscr{P}(M_0)/(S)$',
      branchLabels: ['$\\mathscr{P} > 0$', '$\\mathscr{P} = 0$', '$\\mathscr{P} < 0$'],
      nodes: [
        {
          badge: '3 CÁCH TÍNH ĐỒNG NHẤT',
          title: 'Phương tích $\\mathscr{P}(M_0)/(S)$',
          formula: '$f(x^0) = d^2(M_0,I) - r^2 = \\overrightarrow{M_0M_1}\\cdot\\overrightarrow{M_0M_2}$',
          tone: 'gold',
          detail: 'Thế $M_0$ vào PT chuẩn hóa $f(x)$ nhanh nhất! Theo Định lí cát tuyến, $\\overrightarrow{M_0M_1}\\cdot\\overrightarrow{M_0M_2}$ là hằng số không phụ thuộc phương đường thẳng qua $M_0$.'
        },
        {
          badge: 'MIỀN NGOÀI',
          title: '$M_0$ nằm ở miền ngoài $(S)$',
          formula: '$d(M_0, I) > r,\\; \\mathscr{P} = M_0T^2 > 0$',
          tone: 'emerald',
          detail: 'Hai vectơ $\\overrightarrow{M_0M_1}, \\overrightarrow{M_0M_2}$ cùng chiều nên $\\mathscr{P} = M_0M_1 \\cdot M_0M_2 > 0$, đúng bằng bình phương độ dài tiếp tuyến $M_0T$!'
        },
        {
          badge: 'TRÊN SIÊU CẦU',
          title: '$M_0$ nằm ngay trên $(S)$',
          formula: '$d(M_0, I) = r \\iff M_0 \\in (S)$',
          tone: 'cyan',
          detail: 'Phương tích bằng $0$ đặc trưng chính xác cho các điểm thuộc siêu cầu $(S)$.'
        },
        {
          badge: 'MIỀN TRONG',
          title: '$M_0$ nằm ở miền trong $(S)$',
          formula: '$d(M_0, I) < r,\\; \\mathscr{P} = -M_0M_1\\cdot M_0M_2 < 0$',
          tone: 'rose',
          detail: 'Hai vectơ $\\overrightarrow{M_0M_1}, \\overrightarrow{M_0M_2}$ ngược chiều nên tích vô hướng luôn ÂM và đạt cực tiểu $-r^2$ tại tâm $I$!'
        }
      ]
    },

    '2.10-u3': {
      kind: 'flow',
      title: 'Suy ra Siêu phẳng đẳng phương của $(S_1), (S_2)$ ($I_1 \\neq I_2$)',
      arrows: ['đặt $\\mathscr{P}_1 = \\mathscr{P}_2$', 'trừ khử $\\sum x_i^2$', 'pháp tuyến'],
      nodes: [
        {
          badge: 'BƯỚC 1 · CHUẨN HÓA',
          title: 'Đưa hệ số $x_i^2$ cả hai về $1$',
          formula: '$f_1(x) = \\sum x_i^2 + 2[a]^*[x] + a_0$',
          tone: 'gold',
          detail: 'Bắt buộc chuẩn hóa hệ số bậc hai của cả $(S_1)$ và $(S_2)$ về đúng $1$, với điều kiện không đồng tâm $I_1 \\neq I_2$ (tức $[a] \\neq [b]$).'
        },
        {
          badge: 'BƯỚC 2 · ĐẲNG PHƯƠNG',
          title: 'Đặt $\\mathscr{P}(M)/(S_1) = \\mathscr{P}(M)/(S_2)$',
          formula: '$f_1(x) = f_2(x)$',
          tone: 'cyan',
          detail: 'Mọi điểm $M$ có cùng phương tích đối với hai siêu cầu thỏa mãn phương trình cân bằng hai vế trái chuẩn hóa.'
        },
        {
          badge: 'BƯỚC 3 · TRỪ KHỬ',
          title: 'Trừ khử toàn bộ cụm $\\sum x_i^2$',
          formula: '$2([a] - [b])^*[x] + a_0 - b_0 = 0$',
          tone: 'violet',
          detail: 'Cụm bậc hai $\\sum x_i^2$ triệt tiêu sạch, để lại đúng một phương trình bậc nhất (siêu phẳng) do $[a] - [b] \\neq [0]$.'
        },
        {
          badge: 'BƯỚC 4 · VUÔNG GÓC',
          title: 'Luôn vuông góc đường nối tâm',
          formula: '$\\vec{n} = 2([a]-[b]) \\parallel \\overrightarrow{I_1I_2} \\Rightarrow \\perp I_1I_2$',
          tone: 'emerald',
          detail: 'Vì $I_1 = -[a],\\; I_2 = -[b]$ nên $\\overrightarrow{I_1I_2} = [a] - [b]$ chính là pháp tuyến! Khi hai siêu cầu cắt nhau, siêu phẳng đẳng phương chứa trọn giao tuyến.'
        }
      ]
    },

    '2.10-u4': {
      kind: 'compare',
      title: 'Bẫy chết người: Hệ số $\\sum x_i^2$ bằng $c \\neq 1$',
      bridge: 'VS',
      nodes: [
        {
          badge: 'CÁCH SAI · DÍNH BẪY',
          title: 'Thế thẳng / Trừ thẳng khi $c \\neq 1$',
          formula: '$c\\sum x_i^2 + \\dots \\Rightarrow$ SAI gấp $c$ lần!',
          tone: 'rose',
          detail: 'Với $2\\sum x_i^2 - 4x_1 + 8x_2 - 10 = 0$: thế thẳng $O(0,0,0)$ ra $-10$ (sai gấp $2$ lần!), còn trừ thẳng $(S_1) - (S_2)$ sẽ không triệt tiêu hết bậc hai!'
        },
        {
          badge: 'CÁCH ĐÚNG · CHUẨN HÓA',
          title: 'Chia 2 vế cho $c$ trước mọi bước',
          formula: '$\\sum x_i^2 + 2\\sum a_i x_i + a_0 = 0\\; (c = 1)$',
          tone: 'emerald',
          detail: 'Luôn chia cả phương trình cho $c$ để hệ số bậc hai bằng đúng $1$ trước khi đọc tâm $I$, tính $R^2$, tính phương tích ($-5$ mới đúng!) hay trừ lập siêu phẳng đẳng phương!'
        }
      ]
    }
  });
})();
