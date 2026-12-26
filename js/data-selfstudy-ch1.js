window.AfinApp = window.AfinApp || {};
window.AfinApp.SELF_STUDY = window.AfinApp.SELF_STUDY || {};

/* =========================================================
   CHƯƠNG I: KHÔNG GIAN AFIN VÀ HÌNH HỌC AFIN (§1.1 – §1.8)
   Dữ liệu lộ trình Tự học Tương tác (27 chặng vi mô)
   ========================================================= */

window.AfinApp.SELF_STUDY['1.1'] = {
  goal: 'Nắm vững hệ tiên đề không gian afin, quy tắc Chasles, số điểm độc lập tối đa và tiêu chuẩn định thức cấp n+1 để giải nhanh trắc nghiệm §1.',
  estMinutes: 6,
  units: [
    {
      id: '1.1-u1',
      title: 'Không gian afin & Hệ thức Chasles',
      coachGuide: 'Hãy hình dung không gian afin $\\mathbf{A}$ là tập các <em>điểm</em> đặt trên nền không gian vectơ $\\mathbf{V}$ thông qua hai tiên đề duy nhất: dựng điểm duy nhất và nối đuôi Chasles. Trong trắc nghiệm, bạn rất hay gặp câu kiểm tra tương đương giữa các đẳng thức vectơ như quy tắc hình bình hành và phép chèn điểm $O$.',
      blockIndices: [0, 1],
      visualId: 'vis-1.1-u1',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Dựng điểm bằng quy tắc hình bình hành & Chasles',
        prompt: 'Trong $\\mathbf{A}^2$, cho $A(1, -2)$, $B(4, 1)$, $C(0, 3)$. Tìm tọa độ điểm $D$ duy nhất sao cho $\\overrightarrow{AB} = \\overrightarrow{DC}$ và kiểm chứng quy tắc hình bình hành cùng hệ thức Chasles.',
        steps: [
          {
            math: 'Tính $\\overrightarrow{AB} = (4 - 1,\\; 1 - (-2)) = (3, 3)$ và $\\overrightarrow{DC} = (-x_D,\\; 3 - y_D)$.',
            why: 'Biểu diễn các vectơ theo tọa độ để quy về giải phương trình đơn giản.'
          },
          {
            math: 'Từ $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff \\begin{cases} -x_D = 3 \\\\ 3 - y_D = 3 \\end{cases} \\iff D(-3, 0)$.',
            why: 'Theo tiên đề (i), từ $C$ luôn dựng được duy nhất điểm $D$ sao cho $\\overrightarrow{CD} = -\\overrightarrow{AB}$.'
          },
          {
            math: 'Kiểm chứng: $\\overrightarrow{AD} = (-4, 2) = \\overrightarrow{BC}$ (quy tắc hình bình hành) và $\\overrightarrow{AB} + \\overrightarrow{BC} = (3, 3) + (-4, 2) = (-1, 5) = \\overrightarrow{AC}$ (Chasles).',
            why: 'Khi đi thi trắc nghiệm, kiểm tra chéo $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff \\overrightarrow{AD} = \\overrightarrow{BC}$ giúp tránh đảo sai thứ tự đỉnh.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Cho bốn điểm $A, B, C, D$ trong không gian afin $\\mathbf{A}$. Đẳng thức nào sau đây tương đương với $\\overrightarrow{AB} = \\overrightarrow{DC}$?',
        options: [
          '$\\overrightarrow{AC} = \\overrightarrow{BD}$',
          '$\\overrightarrow{AD} = \\overrightarrow{BC}$',
          '$\\overrightarrow{AD} = \\overrightarrow{CB}$',
          '$\\overrightarrow{AB} + \\overrightarrow{DC} = \\vec{0}$'
        ],
        answerIndex: 1,
        hint: 'Chèn một điểm gốc $O$ tùy ý vào hai vế bằng công thức $\\overrightarrow{XY} = \\overrightarrow{OY} - \\overrightarrow{OX}$, rồi chuyển vế gom $A, D$ về một bên.',
        explain: 'Ta có $\\overrightarrow{AB} = \\overrightarrow{DC} \\iff \\overrightarrow{OB} - \\overrightarrow{OA} = \\overrightarrow{OC} - \\overrightarrow{OD} \\iff \\overrightarrow{OD} - \\overrightarrow{OA} = \\overrightarrow{OC} - \\overrightarrow{OB} \\iff \\overrightarrow{AD} = \\overrightarrow{BC}$. Bẫy phổ biến là chọn nhầm $\\overrightarrow{AC} = \\overrightarrow{BD}$ (vốn ứng với $\\overrightarrow{AB} = \\overrightarrow{CD}$).'
      }
    },
    {
      id: '1.1-u2',
      title: 'Hệ điểm độc lập & Tiêu chuẩn tâm tỉ cự',
      coachGuide: 'Muốn kiểm tra $m+1$ điểm có độc lập hay không, chỉ cần cố định một điểm làm gốc rồi xét $m$ vectơ nối tới các điểm còn lại có độc lập tuyến tính hay không. Đề trắc nghiệm cực kỳ thích gài bẫy số điểm tối đa trong $\\mathbf{A}^n$ là $n+1$ (không phải $n$) và điều kiện đi kèm $\\sum \\lambda_i = 0$.',
      blockIndices: [2, 3],
      visualId: 'vis-1.1',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Dùng tiêu chuẩn tâm tỉ cự phát hiện 3 điểm phụ thuộc',
        prompt: 'Trong $\\mathbf{A}^2$, xét $3$ điểm $A_0(0, 0)$, $A_1(2, 1)$, $A_2(4, 2)$ với điểm gốc $O(0, 0)$. Áp dụng tiêu chuẩn điểm gốc bất kỳ để chứng tỏ hệ $3$ điểm này không độc lập.',
        steps: [
          {
            math: 'Ta có $\\overrightarrow{OA_0} = (0, 0)$, $\\overrightarrow{OA_1} = (2, 1)$, $\\overrightarrow{OA_2} = (4, 2)$, nhận thấy $\\overrightarrow{OA_2} = 2\\overrightarrow{OA_1}$.',
            why: 'Tìm một liên hệ tuyến tính giữa các vectơ xuất phát từ gốc $O$.'
          },
          {
            math: 'Chuyển vế và bổ sung $\\overrightarrow{OA_0}$ sao cho tổng hệ số bằng $0$: $1\\cdot\\overrightarrow{OA_0} - 2\\cdot\\overrightarrow{OA_1} + 1\\cdot\\overrightarrow{OA_2} = \\vec{0}$.',
            why: 'Tiêu chuẩn tâm tỉ cự đòi hỏi đồng thời $\\sum \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ và $\\sum \\lambda_i = 0$.'
          },
          {
            math: 'Bộ hệ số $(\\lambda_0, \\lambda_1, \\lambda_2) = (1, -2, 1)$ có tổng $1 - 2 + 1 = 0$ nhưng không đồng thời bằng $0$, suy ra $A_0, A_1, A_2$ phụ thuộc (thẳng hàng).',
            why: 'Chỉ cần chỉ ra một bộ hệ số khác $(0, 0, 0)$ có tổng bằng $0$ là kết luận ngay hệ không độc lập.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Trong không gian afin $4$-chiều $\\mathbf{A}^4$, một hệ gồm $5$ điểm bất kỳ luôn là hệ điểm độc lập.',
        isTrue: false,
        hint: 'Con số $5 = n + 1$ là số lượng tối đa của một hệ độc lập trong $\\mathbf{A}^4$, nhưng $5$ điểm tùy ý có thể cùng nằm trên một đường thẳng không?',
        explain: 'Mệnh đề <strong>SAI</strong>. Trong $\\mathbf{A}^4$ luôn <em>tồn tại</em> hệ $5$ điểm độc lập (và mọi hệ từ $6$ điểm trở lên đều phụ thuộc), nhưng $5$ điểm lấy bất kỳ hoàn toàn có thể thẳng hàng hoặc đồng phẳng nên không chắc độc lập.'
      }
    },
    {
      id: '1.1-u3',
      title: 'Tiêu chuẩn định thức & Bẫy thi §1',
      coachGuide: 'Với đúng $n+1$ điểm trong $\\mathbf{A}^n$, bạn có hai cách kiểm tra độc lập siêu tốc: trừ lấy $n$ vectơ rồi tính định thức cấp $n$, hoặc ghép thêm cột toàn số $1$ ở cuối rồi tính định thức cấp $n+1$. Hãy chốt lại hai bẫy kinh điển ở khối Lưu ý cuối bài trước khi làm quiz.',
      blockIndices: [4, 5, 6],
      visualId: 'vis-1.1-u3',
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{A}^2$, với giá trị nào của $m$ thì ba điểm $A(1, 2)$, $B(3, 4)$, $C(5, m)$ <strong>không</strong> độc lập?',
        options: [
          '$m = 4$',
          '$m = 5$',
          '$m = 6$',
          '$m = 8$'
        ],
        answerIndex: 2,
        hint: 'Tính nhanh hai vectơ $\\overrightarrow{AB}$, $\\overrightarrow{AC}$ rồi cho định thức cấp $2$ của chúng bằng $0$.',
        explain: 'Ta có $\\overrightarrow{AB} = (2, 2)$ và $\\overrightarrow{AC} = (4, m - 2)$. Ba điểm không độc lập khi và chỉ khi $\\det \\begin{pmatrix} 2 & 2 \\\\ 4 & m - 2 \\end{pmatrix} = 2(m - 2) - 8 = 2m - 12 = 0 \\iff m = 6$.'
      }
    }
  ],
  quizTip: '• <strong>Nhớ công thức số điểm:</strong> Trong $\\mathbf{A}^n$, hệ độc lập tối đa có đúng <strong>$n+1$ điểm</strong> (sinh ra $n$ vectơ độc lập tuyến tính).<br>• <strong>Tiêu chuẩn tâm tỉ cự:</strong> Phải luôn có đủ <em>hai</em> điều kiện $\\sum \\lambda_i \\overrightarrow{OA_i} = \\vec{0}$ và <strong>$\\sum \\lambda_i = 0$</strong>.<br>• <strong>Mẹo tính định thức:</strong> Lấy tọa độ điểm $A_0$ trừ vào $n$ điểm còn lại để hạ từ định thức cấp $n+1$ xuống cấp $n$ cho đỡ nhầm dấu.'
};

window.AfinApp.SELF_STUDY['1.2'] = {
  goal: 'Thành thạo cách lập ma trận chuyển C (viết theo hàng), chuyển vị C* và áp dụng chuẩn xác công thức đổi mục tiêu $[x] = C^*[x\'] + [a_0]$.',
  estMinutes: 6,
  units: [
    {
      id: '1.2-u1',
      title: 'Mục tiêu afin & Tọa độ điểm, vectơ',
      coachGuide: 'Một mục tiêu afin $\\{E_0; E_1, \\dots, E_n\\}$ gồm đúng $n+1$ điểm độc lập: $E_0$ làm gốc $(0,\\dots,0)$ và mỗi đỉnh $E_i$ đứng vị trí số $1$ ở tọa độ thứ $i$. Khi gặp bài cho tam giác hoặc tứ diện làm mục tiêu, hãy viết ngay vectơ $\\overrightarrow{E_0X}$ theo các vectơ cạnh $\\overrightarrow{E_0E_i}$ để đọc thẳng tọa độ.',
      blockIndices: [0],
      visualId: 'vis-1.2-u1',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Đọc tọa độ điểm và vectơ trong mục tiêu tam giác',
        prompt: 'Trong $\\mathbf{A}^2$, xét mục tiêu afin $\\{A; B, C\\}$ (gốc $A$, cơ sở $\\vec{e}_1 = \\overrightarrow{AB}$, $\\vec{e}_2 = \\overrightarrow{AC}$). Tìm tọa độ trung điểm $M$ của $BC$, điểm $N$ thỏa mãn $\\overrightarrow{AN} = 2\\overrightarrow{AB} - 3\\overrightarrow{AC}$, và vectơ $\\overrightarrow{MN}$.',
        steps: [
          {
            math: 'Vì $M$ là trung điểm $BC$ nên $\\overrightarrow{AM} = \\frac{1}{2}\\overrightarrow{AB} + \\frac{1}{2}\\overrightarrow{AC} \\Rightarrow M\\left(\\frac{1}{2}, \\frac{1}{2}\\right)$.',
            why: 'Hệ số phân tích $\\overrightarrow{AM}$ theo $\\vec{e}_1, \\vec{e}_2$ chính là tọa độ afin của $M$.'
          },
          {
            math: 'Từ $\\overrightarrow{AN} = 2\\vec{e}_1 - 3\\vec{e}_2$ suy ra ngay $N(2, -3)$.',
            why: 'Đọc trực tiếp cặp hệ số đứng trước $\\vec{e}_1$ và $\\vec{e}_2$.'
          },
          {
            math: '$\\overrightarrow{MN} = \\left(2 - \\frac{1}{2},\\; -3 - \\frac{1}{2}\\right) = \\left(\\frac{3}{2}, -\\frac{7}{2}\\right)$.',
            why: 'Luôn lấy tọa độ điểm ngọn $N$ trừ tọa độ điểm gốc $M$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong mục tiêu afin $\\{E_0; E_1, E_2, E_3\\}$ của $\\mathbf{A}^3$, tọa độ của điểm $E_2$ và vectơ $\\overrightarrow{E_1E_3}$ lần lượt là:',
        options: [
          '$E_2(0, 1, 0)$ và $\\overrightarrow{E_1E_3} = (-1, 0, 1)$',
          '$E_2(0, 1, 0)$ và $\\overrightarrow{E_1E_3} = (1, 0, -1)$',
          '$E_2(1, 1, 0)$ và $\\overrightarrow{E_1E_3} = (-1, 0, 1)$',
          '$E_2(0, 0, 1)$ và $\\overrightarrow{E_1E_3} = (1, 0, 1)$'
        ],
        answerIndex: 0,
        hint: 'Đỉnh $E_i$ có số $1$ ở vị trí thứ $i$ và các vị trí khác bằng $0$; nhớ công thức $\\overrightarrow{E_1E_3} = E_3 - E_1$.',
        explain: 'Trong mục tiêu $\\{E_0; E_1, E_2, E_3\\}$ ta có $E_1(1, 0, 0)$, $E_2(0, 1, 0)$, $E_3(0, 0, 1)$, do đó $\\overrightarrow{E_1E_3} = (0 - 1, 0 - 0, 1 - 0) = (-1, 0, 1)$.'
      }
    },
    {
      id: '1.2-u2',
      title: 'Ma trận chuyển C và Công thức [x] = C*[x\'] + [a₀]',
      coachGuide: 'Điểm quan trọng nhất của cả bài là quy ước trong giáo trình Nguyễn Mộng Hy: ma trận chuyển $C$ viết tọa độ các vectơ cơ sở mới $\\vec{e}\'_i$ theo <em>hàng</em>, nên khi lập công thức cột $[x] = C^*[x\'] + [a_0]$ bắt buộc phải lấy chuyển vị $C^*$ (khi đó các cột của $C^*$ chính là $\\vec{e}\'_i$). Trượt thanh kéo bên dưới để thấy trực quan tọa độ cũ và mới của cùng một điểm $X$.',
      blockIndices: [1],
      visualId: 'vis-1.2',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Phân biệt rõ C và C* khi C không đối xứng',
        prompt: 'Trong $\\mathbf{A}^2$, mục tiêu mới $\\{E\'_0; E\'_1, E\'_2\\}$ có tọa độ cũ $E\'_0(1, 2)$, $E\'_1(3, 1)$, $E\'_2(2, 5)$. Lập ma trận $C$, $C^*$ và tìm tọa độ cũ của điểm $X$ có tọa độ mới $[x\'] = (2, -1)^T$.',
        steps: [
          {
            math: 'Tính hai vectơ cơ sở mới: $\\vec{e}\'_1 = \\overrightarrow{E\'_0E\'_1} = (2, -1)$ và $\\vec{e}\'_2 = \\overrightarrow{E\'_0E\'_2} = (1, 3)$.',
            why: 'Mỗi vectơ cơ sở mới bằng tọa độ đỉnh $E\'_i$ trừ gốc mới $E\'_0$.'
          },
          {
            math: 'Viết theo hàng được $C = \\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$ ($\\det C = 7 \\neq 0$), suy ra chuyển vị $C^* = \\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\end{pmatrix}$.',
            why: 'Ma trận $C$ ở đây không đối xứng nên bước chuyển vị $C \\mapsto C^*$ quyết định hoàn toàn kết quả đúng hay sai.'
          },
          {
            math: '$[x] = C^*[x\'] + [a_0] = \\begin{pmatrix} 2 & 1 \\\\ -1 & 3 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ -1 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ -5 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ -3 \\end{pmatrix}$. Vậy $X(4, -3)$.',
            why: 'Thử lại bằng vectơ: $E\'_0 + 2\\vec{e}\'_1 - \\vec{e}\'_2 = (1,2) + (4,-2) - (1,3) = (4, -3)$, khớp tuyệt đối!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{A}^2$, mục tiêu mới có gốc $E\'_0(1, 0)$ và các vectơ cơ sở $\\vec{e}\'_1 = (1, 2)$, $\\vec{e}\'_2 = (3, 1)$. Theo quy ước giáo trình Nguyễn Mộng Hy, ma trận $C^*$ trong công thức $[x] = C^*[x\'] + [a_0]$ là:',
        options: [
          '$\\begin{pmatrix} 1 & 2 \\\\ 3 & 1 \\end{pmatrix}$',
          '$\\begin{pmatrix} 1 & 3 \\\\ 2 & 1 \\end{pmatrix}$',
          '$\\begin{pmatrix} 2 & 2 \\\\ 4 & 1 \\end{pmatrix}$',
          '$\\begin{pmatrix} 1 & 1 \\\\ 2 & 3 \\end{pmatrix}$'
        ],
        answerIndex: 1,
        hint: 'Hàng của $C$ là tọa độ các vectơ $\\vec{e}\'_i$, còn cột của $C^*$ là tọa độ các vectơ $\\vec{e}\'_i$.',
        explain: 'Ma trận chuyển $C$ (viết theo hàng) là $\\begin{pmatrix} 1 & 2 \\\\ 3 & 1 \\end{pmatrix}$, do đó $C^* = \\begin{pmatrix} 1 & 3 \\\\ 2 & 1 \\end{pmatrix}$ (cột 1 là $\\vec{e}\'_1$, cột 2 là $\\vec{e}\'_2$).'
      }
    },
    {
      id: '1.2-u3',
      title: 'Thực hành đổi mục tiêu & Tránh bẫy C vs C*',
      coachGuide: 'Ở dạng bài đổi mục tiêu thuận và nghịch, hãy nhớ kiểm tra nhanh bằng cách thử một đỉnh $E\'_1$ ($[x\'] = (1, 0,\\dots,0)^T$) vào công thức vừa lập: nếu thu đúng tọa độ cũ của $E\'_1$ thì ma trận $C^*$ của bạn chắc chắn không bị lộn ngược.',
      blockIndices: [2, 3],
      visualId: 'vis-1.2-u3',
      check: {
        type: 'tf',
        question: 'Trong công thức đổi mục tiêu $[x] = C^*[x\'] + [a_0]$ của giáo trình Nguyễn Mộng Hy, khi $C$ không đối xứng ta vẫn có thể bỏ dấu chuyển vị viết thành $[x] = C[x\'] + [a_0]$.',
        isTrue: false,
        hint: 'Nhân ma trận với vectơ cột $[x\']$ sẽ lấy tổ hợp tuyến tính các <em>cột</em> của ma trận đó; các cột của $C$ có phải là $\\vec{e}\'_i$ không?',
        explain: 'Mệnh đề <strong>SAI</strong>. Vì $C$ chứa tọa độ của $\\vec{e}\'_i$ theo <em>hàng</em>, nên khi $C$ không đối xứng ($C^* \\neq C$) thì bỏ dấu chuyển vị sẽ cho kết quả sai hoàn toàn.'
      }
    }
  ],
  quizTip: '• <strong>Thuộc lòng cặp đôi:</strong> Hàng của $C$ là $\\vec{e}\'_i = \\overrightarrow{E\'_0E\'_i}$; Cột của $C^*$ là $\\vec{e}\'_i$.<br>• <strong>Hai chiều công thức:</strong> Thuận $[x] = C^*[x\'] + [a_0]$ (từ mới ra cũ); Nghịch $[x\'] = (C^*)^{-1}([x] - [a_0])$ (từ cũ ra mới).<br>• <strong>Mẹo thử 3 giây:</strong> Thay $[x\'] = (0,\\dots,0)^T$ phải ra $[a_0]$; thay $[x\'] = (1,0,\\dots,0)^T$ phải ra tọa độ cũ của $E\'_1$!'
};

window.AfinApp.SELF_STUDY['1.3'] = {
  goal: 'Xác định được m-phẳng, chuyển đổi mượt giữa phương trình tham số và tổng quát, đồng thời phân loại chính xác vị trí tương đối và tính dim(alpha + beta).',
  estMinutes: 7,
  units: [
    {
      id: '1.3-u1',
      title: 'Định nghĩa m-phẳng & Sự xác định',
      coachGuide: 'Một $m$-phẳng chẳng qua là không gian vectơ con $m$-chiều $\\vec{\\alpha}$ (gọi là <em>phương</em>) được tịnh tiến đi qua một điểm $I$ cố định. Trong $\\mathbf{A}^n$, hãy nhớ cặp đặc biệt hay thi: siêu phẳng có số chiều $n-1$ và cần đúng $n$ điểm độc lập để xác định duy nhất.',
      blockIndices: [0, 1],
      visualId: 'vis-1.3-u1',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Kiểm tra điểm thuộc 2-phẳng trong A⁴',
        prompt: 'Trong $\\mathbf{A}^4$, xét $3$ điểm $A_0(1, 0, 0, 1)$, $A_1(2, 1, 0, 1)$, $A_2(1, 0, 1, 2)$. Chứng minh chúng xác định duy nhất một $2$-phẳng $\\alpha$ và kiểm tra điểm $K(3, 2, -1, 0)$ có thuộc $\\alpha$ không.',
        steps: [
          {
            math: 'Tính $\\vec{u}_1 = \\overrightarrow{A_0A_1} = (1, 1, 0, 0)$ và $\\vec{u}_2 = \\overrightarrow{A_0A_2} = (0, 0, 1, 1)$.',
            why: 'Dùng $A_0$ làm gốc để tìm hai vectơ sinh phương của phẳng.'
          },
          {
            math: 'Hai vectơ $\\vec{u}_1, \\vec{u}_2$ không tỉ lệ nên độc lập tuyến tính $\\Rightarrow A_0, A_1, A_2$ độc lập và xác định duy nhất $2$-phẳng $\\alpha$ qua $A_0$ có phương $\\vec{\\alpha} = \\operatorname{span}(\\vec{u}_1, \\vec{u}_2)$.',
            why: 'Qua $m+1$ điểm độc lập luôn có duy nhất một $m$-phẳng.'
          },
          {
            math: 'Ta có $\\overrightarrow{A_0K} = (2, 2, -1, -1) = 2(1, 1, 0, 0) - 1(0, 0, 1, 1) = 2\\vec{u}_1 - \\vec{u}_2 \\in \\vec{\\alpha} \\Rightarrow K \\in \\alpha$.',
            why: 'Theo định nghĩa, $K \\in \\alpha \\iff \\overrightarrow{A_0K} \\in \\vec{\\alpha}$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong không gian afin $\\mathbf{A}^5$, một siêu phẳng có số chiều bằng bao nhiêu và cần đúng bao nhiêu điểm độc lập để xác định duy nhất nó?',
        options: [
          'Số chiều $4$, cần $4$ điểm độc lập',
          'Số chiều $4$, cần $5$ điểm độc lập',
          'Số chiều $5$, cần $5$ điểm độc lập',
          'Số chiều $3$, cần $4$ điểm độc lập'
        ],
        answerIndex: 1,
        hint: 'Siêu phẳng trong $\\mathbf{A}^n$ là $(n-1)$-phẳng, còn một $m$-phẳng được xác định duy nhất bởi $m+1$ điểm độc lập.',
        explain: 'Trong $\\mathbf{A}^5$, siêu phẳng là $(5-1)$-phẳng (số chiều $m = 4$), nên cần đúng $m + 1 = 5$ điểm độc lập để xác định duy nhất.'
      }
    },
    {
      id: '1.3-u2',
      title: 'Phương trình tham số & Tổng quát của m-phẳng',
      coachGuide: 'Hãy ghi nhớ quy tắc bù số chiều cực dễ thuộc trong $\\mathbf{A}^n$: một $m$-phẳng có <strong>$m$ tham số</strong> độc lập (hạng $m$), và khử hết $m$ tham số sẽ còn đúng <strong>$n - m$ phương trình</strong> tuyến tính độc lập (hạng $n - m$). Xem từng bước ở Ví dụ trong $\\mathbf{A}^5$ để thuần thục kỹ thuật khử tham số.',
      blockIndices: [2, 5],
      visualId: 'vis-1.3-u2',
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{A}^6$, một hệ phương trình tuyến tính có nghiệm với ma trận hệ số có hạng bằng $4$ xác định một cái phẳng có số chiều $m$ bằng:',
        options: [
          '$m = 4$',
          '$m = 3$',
          '$m = 2$',
          '$m = 1$'
        ],
        answerIndex: 2,
        hint: 'Hạng của hệ phương trình tổng quát trong $\\mathbf{A}^n$ bằng $n - m$, chứ không phải $m$!',
        explain: 'Hệ phương trình tổng quát của $m$-phẳng trong $\\mathbf{A}^n$ có hạng bằng $n - m$. Với $n = 6$ và $n - m = 4$, suy ra $m = 6 - 4 = 2$.'
      }
    },
    {
      id: '1.3-u3',
      title: 'Vị trí tương đối & Công thức số chiều dim(α + β)',
      coachGuide: 'Để phân loại vị trí tương đối giữa $\\alpha$ và $\\beta$, luôn kiểm tra hai câu hỏi theo thứ tự: (1) có cắt nhau không ($\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$)? và (2) giao hai phương $r = \\dim(\\vec{\\alpha} \\cap \\vec{\\beta})$ bằng mấy? Bấm 4 chế độ ở hình minh họa bên dưới để nhớ chết công thức cộng $+1$ khi $\\alpha \\cap \\beta = \\varnothing$.',
      blockIndices: [3, 4],
      visualId: 'vis-1.3',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Hai 2-phẳng chéo nhau không hoàn toàn trong A⁴',
        prompt: 'Trong $\\mathbf{A}^4$, xét $2$-phẳng $\\alpha$ qua $A(0,0,0,0)$ có phương $\\vec{\\alpha} = \\operatorname{span}\\{\\vec{e}_1, \\vec{e}_2\\}$ và $2$-phẳng $\\beta$ qua $B(0,0,0,1)$ có phương $\\vec{\\beta} = \\operatorname{span}\\{\\vec{e}_2, \\vec{e}_3\\}$. Xác định vị trí tương đối và tính $\\dim(\\alpha + \\beta)$.',
        steps: [
          {
            math: 'Tổng hai phương $\\vec{\\alpha} + \\vec{\\beta} = \\operatorname{span}\\{\\vec{e}_1, \\vec{e}_2, \\vec{e}_3\\}$ gồm các vectơ có tọa độ thứ $4$ bằng $0$.',
            why: 'Dùng tiêu chuẩn cắt nhau $\\overrightarrow{AB} \\in \\vec{\\alpha} + \\vec{\\beta}$ để kiểm tra nhanh giao điểm.'
          },
          {
            math: 'Vì $\\overrightarrow{AB} = (0, 0, 0, 1) \\notin \\vec{\\alpha} + \\vec{\\beta}$ nên $\\alpha \\cap \\beta = \\varnothing$. Hơn nữa $\\vec{\\alpha} \\cap \\vec{\\beta} = \\operatorname{span}\\{\\vec{e}_2\\}$ có $r = 1$ ($0 < 1 < 2$).',
            why: 'Không cắt nhau và $0 < r < p$ chính là định nghĩa hai phẳng chéo nhau không hoàn toàn.'
          },
          {
            math: 'Do $\\alpha \\cap \\beta = \\varnothing$, áp dụng công thức có $+1$: $\\dim(\\alpha + \\beta) = 2 + 2 - 1 + 1 = 4$.',
            why: 'Nếu quên $+1$ sẽ tính nhầm ra $3$, trong khi phẳng nhỏ nhất chứa cả $\\alpha$ và $\\beta$ là toàn bộ $\\mathbf{A}^4$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{A}^5$, hai $2$-phẳng $\\alpha$ và $\\beta$ không có điểm chung ($\\alpha \\cap \\beta = \\varnothing$) và có $\\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) = 1$. Khi đó $\\dim(\\alpha + \\beta)$ bằng:',
        options: [
          '$3$',
          '$4$',
          '$5$',
          '$2$'
        ],
        answerIndex: 1,
        hint: 'Vì $\\alpha \\cap \\beta = \\varnothing$, hãy dùng đúng công thức $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha} \\cap \\vec{\\beta}) + 1$.',
        explain: 'Do hai phẳng không cắt nhau, ta có $\\dim(\\alpha + \\beta) = 2 + 2 - 1 + 1 = 4$. Đáp án $3$ là bẫy cho ai quên cộng $+1$.'
      }
    },
    {
      id: '1.3-u4',
      title: 'Siêu phẳng giao phẳng & Bẫy thi §3',
      coachGuide: 'Một kết quả siêu đẹp rất hay xuất hiện trong đề thi: siêu phẳng $H$ ($n-1$ chiều) không bao giờ chéo nhau với bất kỳ $m$-phẳng nào ($m \\ge 1$) — chúng chỉ có thể cùng phương hoặc cắt nhau theo một $(m-1)$-phẳng. Hãy xem ví dụ kiểm tra nhanh dưới đây và rà kỹ các bẫy số chiều.',
      blockIndices: [6],
      visualId: 'vis-1.3-u4',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Kiểm tra nhanh 2-phẳng cắt siêu phẳng trong A⁴',
        prompt: 'Trong $\\mathbf{A}^4$, cho siêu phẳng $H: x_1 + x_2 - x_3 + 2x_4 - 3 = 0$ và $2$-phẳng $\\alpha$ qua $A(1, 0, 0, 1)$ có phương sinh bởi $\\vec{u}_1 = (1, -1, 0, 0)$ và $\\vec{u}_2 = (0, 1, 0, 1)$. Xét vị trí tương đối giữa $\\alpha$ và $H$.',
        steps: [
          {
            math: 'Phương $\\vec{H}$ gồm các vectơ $(v_1, v_2, v_3, v_4)$ thỏa mãn $v_1 + v_2 - v_3 + 2v_4 = 0$.',
            why: 'Phương của siêu phẳng thu được bằng cách bỏ hệ số tự do $-3$ trong phương trình tổng quát.'
          },
          {
            math: 'Thử $\\vec{u}_1$: $1 + (-1) - 0 + 2(0) = 0 \\Rightarrow \\vec{u}_1 \\in \\vec{H}$. Thử $\\vec{u}_2$: $0 + 1 - 0 + 2(1) = 3 \\neq 0 \\Rightarrow \\vec{u}_2 \\notin \\vec{H}$.',
            why: 'Chỉ cần một vectơ chỉ phương của $\\alpha$ không thuộc $\\vec{H}$ là đủ kết luận $\\vec{\\alpha} \\not\\subset \\vec{H}$.'
          },
          {
            math: 'Theo định lí về siêu phẳng, $\\alpha$ cắt $H$ theo một $(2 - 1) = 1$-phẳng (đường thẳng). Cụ thể, vì $A(1,0,0,1) \\in H$ nên giao là đường thẳng qua $A$ có VTCP $\\vec{u}_1 = (1, -1, 0, 0)$.',
            why: 'Không cần giải cả hệ phương trình phức tạp mà vẫn biết ngay số chiều giao là $m - 1 = 1$.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Trong $\\mathbf{A}^4$, một mặt phẳng ($2$-phẳng) và một siêu phẳng ($3$-phẳng) có thể ở vị trí chéo nhau.',
        isTrue: false,
        hint: 'Nếu phương của $2$-phẳng không nằm trong phương của siêu phẳng $3$-chiều, thì tổng hai phương có số chiều bằng mấy?',
        explain: 'Mệnh đề <strong>SAI</strong>. Nếu $\\vec{\\alpha} \\subset \\vec{H}$ thì $\\alpha$ nằm trong hoặc song song $H$; còn nếu $\\vec{\\alpha} \\not\\subset \\vec{H}$ thì $\\vec{\\alpha} + \\vec{H} = \\mathbf{V}^4$ chứa mọi vectơ $\\overrightarrow{AB}$, nên chắc chắn cắt nhau theo một $1$-phẳng!'
      }
    }
  ],
  quizTip: '• <strong>Quy tắc bù:</strong> Trong $\\mathbf{A}^n$, $m$-phẳng $\\leftrightarrow$ $m$ tham số (hạng $m$) $\\leftrightarrow$ $n - m$ PT tổng quát (hạng $n - m$).<br>• <strong>Số $+1$ vàng:</strong> Chỉ cộng $+1$ trong $\\dim(\\alpha + \\beta) = \\dim\\alpha + \\dim\\beta - \\dim(\\vec{\\alpha}\\cap\\vec{\\beta}) + 1$ khi <strong>$\\alpha \\cap \\beta = \\varnothing$</strong>.<br>• <strong>Siêu phẳng không biết chéo nhau:</strong> $A^m$ và $A^{n-1}$ ($m \\ge 1$) hoặc cùng phương, hoặc cắt nhau theo $(m-1)$-phẳng.'
};

window.AfinApp.SELF_STUDY['1.4'] = {
  goal: 'Tính nhanh tọa độ tâm tỉ cự, vận dụng quy tắc kết hợp để chứng minh đồng quy – thẳng hàng và nhận diện bẫy tổng hệ số bằng 0.',
  estMinutes: 5,
  units: [
    {
      id: '1.4-u1',
      title: 'Định lí tồn tại, Trọng tâm & Tọa độ tâm tỉ cự',
      coachGuide: 'Tâm tỉ cự $G$ giống hệt "khối tâm" vật lí của hệ các chất điểm có khối lượng $\\lambda_i$: miễn tổng $\\sum \\lambda_i \\neq 0$ thì luôn tìm được duy nhất $G$ bằng công thức trung bình có trọng số. Hãy kéo các thanh trượt trọng số bên dưới và thử đưa tổng về $0$ để thấy trực quan hiện tượng không tồn tại tâm tỉ cự.',
      blockIndices: [0, 1],
      visualId: 'vis-1.4',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Tính tọa độ tâm tỉ cự trong A³',
        prompt: 'Trong $\\mathbf{A}^3$, cho $P_1(1, 2, -1)$, $P_2(3, 0, 5)$, $P_3(-1, 4, 2)$ gắn với các hệ số $\\lambda_1 = 2$, $\\lambda_2 = 1$, $\\lambda_3 = -1$. Kiểm tra sự tồn tại và tính tọa độ tâm tỉ cự $G$.',
        steps: [
          {
            math: 'Kiểm tra tổng hệ số: $\\Lambda = \\lambda_1 + \\lambda_2 + \\lambda_3 = 2 + 1 + (-1) = 2 \\neq 0$.',
            why: 'Bước đầu tiên bắt buộc để khẳng định tồn tại duy nhất điểm $G$ và được phép chia cho $\\Lambda$.'
          },
          {
            math: 'Tính từng tọa độ: $X_1 = \\frac{2(1) + 1(3) - 1(-1)}{2} = 3$; $X_2 = \\frac{2(2) + 1(0) - 1(4)}{2} = 0$; $X_3 = \\frac{2(-1) + 1(5) - 1(2)}{2} = \\frac{1}{2}$.',
            why: 'Mỗi tọa độ của $G$ là trung bình có trọng số của các tọa độ tương ứng.'
          },
          {
            math: 'Kết luận: $G\\left(3,\\; 0,\\; \\frac{1}{2}\\right)$. Kiểm chứng: $2\\overrightarrow{GP_1} + \\overrightarrow{GP_2} - \\overrightarrow{GP_3} = (-4,4,-3) + (0,0,\\frac{9}{2}) + (4,-4,-\\frac{3}{2}) = \\vec{0}$.',
            why: 'Có thể kiểm tra nhẩm một tọa độ cuối cùng để chắc chắn không nhầm dấu ở hệ số âm.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{A}^2$, cho $A(2, 1)$ và $B(5, -2)$. Tọa độ tâm tỉ cự $G$ của hệ $(A, B)$ gắn với bộ hệ số $(2, 1)$ là:',
        options: [
          '$G(3, 0)$',
          '$G(4, -1)$',
          '$G\\left(\\frac{7}{2}, -\\frac{1}{2}\\right)$',
          '$G(9, 0)$'
        ],
        answerIndex: 0,
        hint: 'Nhân tọa độ $A$ với $2$, tọa độ $B$ với $1$, cộng lại rồi chia cho tổng $2 + 1 = 3$.',
        explain: 'Ta có $x_G = \\frac{2\\cdot 2 + 1\\cdot 5}{2 + 1} = \\frac{9}{3} = 3$ và $y_G = \\frac{2\\cdot 1 + 1\\cdot(-2)}{2 + 1} = 0$, nên $G(3, 0)$. Lưu ý $G$ nằm gần điểm $A$ hơn vì $A$ có trọng số lớn hơn!'
      }
    },
    {
      id: '1.4-u2',
      title: 'Tập hợp tâm tỉ cự & Quy tắc kết hợp',
      coachGuide: 'Quy tắc kết hợp là "vũ khí tối thượng" của hình học afin: bạn có thể gom một nhóm điểm con thành tâm tỉ cự $H$ của riêng chúng rồi gán cho $H$ <em>tổng trọng số</em> của nhóm đó. Ngoài ra, nhớ rằng tập mọi tâm tỉ cự của $m+1$ điểm độc lập là cả $m$-phẳng (vì hệ số được phép âm!).',
      blockIndices: [2],
      visualId: 'vis-1.4-u2',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Gom nhóm bằng quy tắc kết hợp trên tam giác',
        prompt: 'Cho tam giác $ABC$. Gọi $G$ là tâm tỉ cự của $(A, B, C)$ gắn với $(2, 3, 1)$, và $D$ là điểm thỏa mãn $3\\overrightarrow{DB} + \\overrightarrow{DC} = \\vec{0}$. Tìm hệ thức liên hệ giữa $G, A, D$.',
        steps: [
          {
            math: 'Từ $3\\overrightarrow{DB} + 1\\overrightarrow{DC} = \\vec{0}$ (tổng hệ số $3 + 1 = 4 \\neq 0$), suy ra $D$ là tâm tỉ cự của $(B, C)$ với hệ số $(3, 1)$.',
            why: 'Nhận diện tâm tỉ cự của tập con $(B, C)$ khớp đúng hệ số $(3, 1)$ trong đề.'
          },
          {
            math: 'Áp dụng tính chất kết hợp: thay cặp $(B, C)$ bằng $D$ gắn trọng số $3 + 1 = 4$, nên $G$ là tâm tỉ cự của $(A, D)$ với hệ số $(2, 4)$.',
            why: 'Điểm thay thế $D$ mang đúng tổng trọng số của các điểm bị gộp.'
          },
          {
            math: 'Chia cả hai hệ số cho $2$ (tính đồng nhất), $G$ là tâm tỉ cự của $(A, D)$ gắn với $(1, 2)$, tức $\\overrightarrow{GA} + 2\\overrightarrow{GD} = \\vec{0}$ (hay $\\overrightarrow{AG} = \\frac{2}{3}\\overrightarrow{AD}$).',
            why: 'Từ đó suy ra ngay $G$ thẳng hàng với $A, D$ và biết chính xác vị trí chia đoạn $AD$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{A}^3$, tập hợp tất cả các tâm tỉ cự của $3$ điểm độc lập $A, B, C$ (khi các hệ số thực $(\\lambda_1, \\lambda_2, \\lambda_3)$ thay đổi tùy ý sao cho $\\lambda_1 + \\lambda_2 + \\lambda_3 \\neq 0$) là hình nào?',
        options: [
          'Toàn bộ mặt phẳng $(ABC)$',
          'Chỉ miền tam giác $ABC$ (kể cả biên)',
          'Ba cạnh của tam giác $ABC$',
          'Toàn bộ không gian $\\mathbf{A}^3$'
        ],
        answerIndex: 0,
        hint: 'Các hệ số $\\lambda_i$ ở đây có bị ràng buộc phải không âm ($\\lambda_i \\ge 0$) hay không?',
        explain: 'Khi không ràng buộc dấu $\\lambda_i \\ge 0$, tập hợp tất cả tâm tỉ cự của $m+1$ điểm độc lập chính là toàn bộ $m$-phẳng chứa chúng — ở đây là cả mặt phẳng $(ABC)$ (chỉ khi thêm $\\lambda_i \\ge 0$ mới thu được tam giác $ABC$).'
      }
    },
    {
      id: '1.4-u3',
      title: 'Ứng dụng đồng quy tứ diện & Bẫy tổng hệ số bằng 0',
      coachGuide: 'Ví dụ đồng quy $7$ đường trong tứ diện cho thấy sức mạnh kinh ngạc của tính chất kết hợp: chỉ cần nhóm $(1,1,1,1)$ thành $(1,3)$ hoặc $(2,2)$ là xong bài trong 3 dòng! Đừng quên chốt bẫy thi kinh điển khi $\\sum \\lambda_i = 0$ ở khối cuối cùng.',
      blockIndices: [3, 4],
      visualId: 'vis-1.4-u3',
      check: {
        type: 'tf',
        question: 'Với $3$ điểm phân biệt $A, B, C$ gắn với bộ hệ số $(2, -5, 3)$, luôn tồn tại duy nhất một điểm $G$ là tâm tỉ cự của hệ điểm đó.',
        isTrue: false,
        hint: 'Hãy tính nhanh tổng các hệ số $2 + (-5) + 3$.',
        explain: 'Mệnh đề <strong>SAI</strong>. Vì $2 + (-5) + 3 = 0$, hệ điểm này <em>không có tâm tỉ cự</em>; biểu thức $2\\overrightarrow{MA} - 5\\overrightarrow{MB} + 3\\overrightarrow{MC} = -5\\overrightarrow{AB} + 3\\overrightarrow{AC}$ là một vectơ không đổi độc lập với $M$.'
      }
    }
  ],
  quizTip: '• <strong>Kiểm tra $\\sum \\lambda_i \\neq 0$ đầu tiên:</strong> Nếu tổng bằng $0$ thì không có tâm tỉ cự và $\\sum \\lambda_i \\overrightarrow{MP_i}$ là vectơ không đổi.<br>• <strong>Tính đồng nhất:</strong> Nhân/chia tất cả $\\lambda_i$ cho cùng số $c \\neq 0$ không đổi tâm tỉ cự $G$ (thường chuẩn hóa về $\\sum \\lambda_i = 1$).<br>• <strong>Phân biệt phẳng vs đơn hình:</strong> Chỉ có $\\sum \\lambda_i = 1$ ra cả $m$-phẳng; thêm $\\lambda_i \\ge 0$ mới thu gọn thành $m$-đơn hình.'
};

window.AfinApp.SELF_STUDY['1.5'] = {
  goal: 'Phân biệt chính xác đoạn thẳng, tập lồi, tỉ số đơn (MPQ) theo đúng thứ tự điểm, đơn hình m-chiều và hình hộp m-chiều (2^m đỉnh).',
  estMinutes: 7,
  units: [
    {
      id: '1.5-u1',
      title: 'Đoạn thẳng & Tập lồi trong không gian afin thực',
      coachGuide: 'Tập lồi có định nghĩa cực trực quan: lấy hai điểm bất kỳ trong tập thì cả đoạn nối chúng không được "thò" ra ngoài. Trong trắc nghiệm, nhớ nhanh quy luật: <em>giao</em> của họ bất kỳ tập lồi luôn lồi, còn <em>hợp</em> của hai tập lồi nói chung không lồi.',
      blockIndices: [0],
      visualId: 'vis-1.5-u1',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Kiểm tra điểm nằm trên đoạn thẳng PQ',
        prompt: 'Trong $\\mathbf{A}^2$, cho $P(1, 4)$ và $Q(5, -4)$. Kiểm tra hai điểm $M(2, 2)$ và $N(6, -6)$ có thuộc đoạn thẳng $PQ$ hay không.',
        steps: [
          {
            math: 'Điểm $X$ thuộc đoạn $PQ \\iff \\overrightarrow{OX} = \\lambda\\overrightarrow{OP} + (1 - \\lambda)\\overrightarrow{OQ} = (5 - 4\\lambda,\\; -4 + 8\\lambda)$ với $0 \\le \\lambda \\le 1$.',
            why: 'Biểu diễn đoạn thẳng bằng tổ hợp lồi của hai mút $P, Q$.'
          },
          {
            math: 'Với $M(2, 2)$: giải $5 - 4\\lambda = 2 \\Rightarrow \\lambda = \\frac{3}{4}$. Thay vào tung độ: $-4 + 8\\cdot\\frac{3}{4} = 2$ (đúng) và $\\frac{3}{4} \\in [0, 1] \\Rightarrow M \\in$ đoạn $PQ$.',
            why: 'Cả hai tọa độ cho cùng một giá trị $\\lambda$ nằm trong $[0, 1]$ nên $M$ nằm giữa $P$ và $Q$.'
          },
          {
            math: 'Với $N(6, -6)$: giải $5 - 4\\lambda = 6 \\Rightarrow \\lambda = -\\frac{1}{4}$ (tung độ khớp $-6$), nhưng $\\lambda = -\\frac{1}{4} < 0 \\Rightarrow N$ thuộc đường thẳng $PQ$ nhưng <strong>không thuộc đoạn thẳng $PQ$</strong>.',
            why: 'Chỉ cần $\\lambda < 0$ hoặc $\\lambda > 1$ là điểm nằm ngoài đoạn $PQ$.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Hợp của hai tập lồi bất kỳ trong không gian afin thực $\\mathbf{A}^n$ luôn là một tập lồi.',
        isTrue: false,
        hint: 'Xét hai tập lồi đơn giản nhất là hai điểm phân biệt $\\{P\\}$ và $\\{Q\\}$ — hợp của chúng có chứa đoạn thẳng $PQ$ không?',
        explain: 'Mệnh đề <strong>SAI</strong>. <em>Giao</em> của một họ bất kỳ các tập lồi luôn là tập lồi, nhưng <em>hợp</em> của hai tập lồi nói chung không phải tập lồi (ví dụ $\\{P\\} \\cup \\{Q\\}$ không chứa trung điểm của $PQ$).'
      }
    },
    {
      id: '1.5-u2',
      title: 'Tỉ số đơn (MPQ) & Công thức đổi thứ tự',
      coachGuide: 'Trong giáo trình Nguyễn Mộng Hy, ký hiệu $(MPQ) = k$ có nghĩa <strong>điểm đầu tiên $M$ là gốc của cả hai vectơ</strong>: $\\overrightarrow{MP} = k\\overrightarrow{MQ}$. Hãy trượt điểm $M$ ở hình minh họa dưới đây để khắc sâu: $M$ trong đoạn $PQ$ thì $(MPQ) < 0$ (trung điểm bằng $-1$), $M$ ngoài đoạn thì $(MPQ) > 0$.',
      blockIndices: [1, 5],
      visualId: 'vis-1.5',
      check: {
        type: 'mcq',
        question: 'Cho $3$ điểm thẳng hàng $M, P, Q$ thỏa mãn $(MPQ) = -2$. Khi đó giá trị của $(QPM)$ và $(PMQ)$ lần lượt là:',
        options: [
          '$(QPM) = 3$ và $(PMQ) = \\frac{2}{3}$',
          '$(QPM) = -3$ và $(PMQ) = -\\frac{2}{3}$',
          '$(QPM) = 3$ và $(PMQ) = -\\frac{1}{2}$',
          '$(QPM) = -1$ và $(PMQ) = \\frac{2}{3}$'
        ],
        answerIndex: 0,
        hint: 'Áp dụng trực tiếp hai công thức đổi thứ tự: $(QPM) = 1 - (MPQ)$ và $(PMQ) = \\frac{(MPQ)}{(MPQ) - 1}$.',
        explain: 'Ta có $(QPM) = 1 - (-2) = 3$ và $(PMQ) = \\frac{-2}{-2 - 1} = \\frac{2}{3}$. Lưu ý $(MQP) = \\frac{1}{-2} = -\\frac{1}{2}$ chứ không phải $(PMQ)$.'
      }
    },
    {
      id: '1.5-u3',
      title: 'Đơn hình m-chiều & Tính lồi của đơn hình',
      coachGuide: 'Đơn hình $m$-chiều $S(P_0, \\dots, P_m)$ chính là tổng quát hóa của đoạn thẳng ($m=1$), tam giác ($m=2$) và tứ diện ($m=3$): nó chỉ lấy các tâm tỉ cự có tổng trọng số bằng $1$ và <em>mọi trọng số đều không âm</em>. Chính hai điều kiện $\\sum \\lambda_i = 1, \\lambda_i \\ge 0$ khiến chứng minh tính lồi của đơn hình ngắn gọn chỉ vài dòng.',
      blockIndices: [2, 3],
      visualId: 'vis-1.5-u3',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Kiểm tra điểm nằm trong 2-đơn hình (tam giác)',
        prompt: 'Trong $\\mathbf{A}^2$, cho $2$-đơn hình $S(P_0, P_1, P_2)$ với $P_0(0, 0)$, $P_1(4, 0)$, $P_2(0, 4)$. Kiểm tra điểm $M(1, 2)$ và $N(3, 2)$ có thuộc $S(P_0, P_1, P_2)$ không.',
        steps: [
          {
            math: 'Với $O \\equiv P_0(0, 0)$, mọi điểm $X(x_1, x_2)$ có biểu diễn $\\overrightarrow{OX} = \\lambda_0(0,0) + \\lambda_1(4,0) + \\lambda_2(0,4) \\Rightarrow \\lambda_1 = \\frac{x_1}{4},\\; \\lambda_2 = \\frac{x_2}{4},\\; \\lambda_0 = 1 - \\lambda_1 - \\lambda_2$.',
            why: 'Tìm bộ tọa độ tỉ cự $(\\lambda_0, \\lambda_1, \\lambda_2)$ có tổng bằng $1$.'
          },
          {
            math: 'Với $M(1, 2)$: $\\lambda_1 = \\frac{1}{4}$, $\\lambda_2 = \\frac{1}{2}$, $\\lambda_0 = 1 - \\frac{1}{4} - \\frac{1}{2} = \\frac{1}{4}$. Cả ba hệ số đều $\\ge 0 \\Rightarrow M \\in S(P_0, P_1, P_2)$.',
            why: 'Đủ cả hai điều kiện $\\sum \\lambda_i = 1$ và $\\lambda_i \\ge 0$ nên $M$ nằm trong tam giác.'
          },
          {
            math: 'Với $N(3, 2)$: $\\lambda_1 = \\frac{3}{4}$, $\\lambda_2 = \\frac{1}{2}$, nhưng $\\lambda_0 = 1 - \\frac{3}{4} - \\frac{1}{2} = -\\frac{1}{4} < 0 \\Rightarrow N \\notin S(P_0, P_1, P_2)$.',
            why: 'Dù $\\lambda_1, \\lambda_2 \\in [0, 1]$, chỉ cần $\\lambda_1 + \\lambda_2 > 1$ thì $\\lambda_0 < 0$ nên điểm đã vượt ra ngoài đơn hình!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{A}^n$, điều kiện đặc trưng để điểm $M$ thuộc đơn hình $m$-chiều $S(P_0, P_1, \\dots, P_m)$ (với gốc $O$ tùy ý) là $\\overrightarrow{OM} = \\sum_{i=0}^m \\lambda_i \\overrightarrow{OP_i}$ thỏa mãn:',
        options: [
          '$\\sum_{i=0}^m \\lambda_i = 1$ (không cần điều kiện dấu)',
          '$\\sum_{i=0}^m \\lambda_i = 1$ và $\\lambda_i \\ge 0$ với mọi $i = 0, \\dots, m$',
          '$0 \\le \\lambda_i \\le 1$ với mọi $i = 0, \\dots, m$ (không cần điều kiện tổng)',
          '$\\sum_{i=0}^m \\lambda_i \\neq 0$ và $\\lambda_i > 0$ với mọi $i = 0, \\dots, m$'
        ],
        answerIndex: 1,
        hint: 'Nếu bỏ điều kiện dấu sẽ thành cả $m$-phẳng; nếu dùng $\\lambda_i > 0$ sẽ bỏ mất các đỉnh và biên của đơn hình!',
        explain: 'Đơn hình $m$-chiều gồm tất cả các tổ hợp lồi của $m+1$ điểm độc lập: $\\sum_{i=0}^m \\lambda_i = 1$ và $\\lambda_i \\ge 0$ ($\\forall i = 0,\\dots,m$).'
      }
    },
    {
      id: '1.5-u4',
      title: 'Hình hộp m-chiều & Bẫy thứ tự tỉ số đơn',
      coachGuide: 'Khác với đơn hình bị chặn tổng $\\sum_{i=1}^m \\lambda_i \\le 1$, hình hộp $m$-chiều $H(P_0, \\dots, P_m)$ cho từng hệ số $\\lambda_1, \\dots, \\lambda_m$ chạy độc lập trên $[0, 1]$, nhờ vậy có tới $2^m$ đỉnh (trong khi $m$-đơn hình chỉ có $m+1$ đỉnh). So sánh ngay điểm $N(3, 2)$ ở ví dụ dưới đây để thấy rõ sự khác biệt!',
      blockIndices: [4, 6],
      visualId: 'vis-1.5-u4',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: So sánh hình hộp 2-chiều với đơn hình 2-chiều',
        prompt: 'Với cùng $3$ điểm $P_0(0,0)$, $P_1(4,0)$, $P_2(0,4)$ ở chặng trước, kiểm tra điểm $N(3, 2)$ (không thuộc tam giác $S$) có thuộc hình hộp $2$-chiều $H(P_0, P_1, P_2)$ không và liệt kê đủ $2^2$ đỉnh của $H$.',
        steps: [
          {
            math: 'Biểu diễn theo gốc $P_0$: $\\overrightarrow{P_0N} = (3, 2) = \\frac{3}{4}(4, 0) + \\frac{1}{2}(0, 4) = \\frac{3}{4}\\overrightarrow{P_0P_1} + \\frac{1}{2}\\overrightarrow{P_0P_2}$.',
            why: 'Định nghĩa hình hộp viết theo vectơ xuất phát từ đỉnh gốc $P_0$ với $m$ hệ số $\\lambda_1, \\dots, \\lambda_m$.'
          },
          {
            math: 'Vì $\\lambda_1 = \\frac{3}{4} \\in [0, 1]$ và $\\lambda_2 = \\frac{1}{2} \\in [0, 1]$ (không cần $\\lambda_1 + \\lambda_2 \\le 1$), nên $N \\in H(P_0, P_1, P_2)$.',
            why: 'Mọi $m$-đơn hình luôn nằm gọn trong $m$-hộp tương ứng, nhưng hình hộp lớn hơn!'
          },
          {
            math: 'Cho $(\\lambda_1, \\lambda_2) \\in \\{0, 1\\}^2$ thu được đủ $2^2 = 4$ đỉnh của hình bình hành: $P_0(0,0)$, $P_1(4,0)$, $P_2(0,4)$ và $P_3(4,4)$.',
            why: 'Mỗi tham số có $2$ lựa chọn $0$ hoặc $1$, suy ra $m$-hộp có đúng $2^m$ đỉnh.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Một hình hộp $4$-chiều $H(P_0, P_1, P_2, P_3, P_4)$ trong $\\mathbf{A}^4$ có tất cả bao nhiêu đỉnh, và khi cố định $2$ tham số bằng $0$ ta thu được mặt bên mấy chiều?',
        options: [
          '$8$ đỉnh; mặt bên $2$-chiều',
          '$16$ đỉnh; mặt bên $2$-chiều',
          '$16$ đỉnh; mặt bên $3$-chiều',
          '$5$ đỉnh; mặt bên $2$-chiều'
        ],
        answerIndex: 1,
        hint: 'Số đỉnh của $m$-hộp là $2^m$; cố định $p$ tham số bằng $0$ (hoặc $1$) cho mặt bên $(m - p)$-chiều.',
        explain: 'Với $m = 4$, hình hộp có $2^4 = 16$ đỉnh (đừng nhầm với $m+1 = 5$ đỉnh của $4$-đơn hình!). Cố định $p = 2$ tham số cho mặt bên có số chiều $4 - 2 = 2$.'
      }
    }
  ],
  quizTip: '• <strong>Đọc chuẩn $(MPQ)$:</strong> Chữ cái <em>đầu tiên</em> $M$ luôn là gốc của hai vectơ: $\\overrightarrow{MP} = (MPQ)\\overrightarrow{MQ}$. Trung điểm $\\iff (MPQ) = -1$.<br>• <strong>Đổi thứ tự tốc độ:</strong> $(MQP) = \\frac{1}{k}$, $(PMQ) = \\frac{k}{k-1}$, $(QPM) = 1 - k$ với $k = (MPQ)$.<br>• <strong>Đơn hình vs Hình hộp:</strong> $m$-đơn hình có $m+1$ đỉnh ($\\sum_{i=0}^m \\lambda_i = 1, \\lambda_i \\ge 0$); $m$-hộp có $2^m$ đỉnh ($0 \\le \\lambda_i \\le 1, i=1..m$); cả hai đều là tập lồi.'
};

window.AfinApp.SELF_STUDY['1.6'] = {
  goal: 'Phân biệt ánh xạ afin với phép biến đổi afin (det B != 0), lập nhanh phương trình [x\'] = B[x] + [b] và biết cách đổi mục tiêu cho B.',
  estMinutes: 6,
  units: [
    {
      id: '1.6-u1',
      title: 'Ánh xạ afin, Ánh xạ liên kết & Phép biến đổi afin',
      coachGuide: 'Mỗi ánh xạ afin $f$ là "phiên bản trên điểm" của duy nhất một ánh xạ tuyến tính $\\varphi = \\bar{f}$ trên nền vectơ ($\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$). Để $f: \\mathbf{A}^n \\to \\mathbf{A}^n$ nâng cấp thành <em>phép biến đổi afin</em>, nó bắt buộc phải là song ánh (tương đương $\\varphi$ khả nghịch), khi đó bảo toàn phẳng, tỉ số đơn, đơn hình và hình hộp.',
      blockIndices: [0, 1],
      visualId: 'vis-1.6-u1',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Tìm ánh xạ tuyến tính liên kết và xét tính song ánh',
        prompt: 'Trong $\\mathbf{A}^2$, xét ánh xạ $f(x_1, x_2) = (2x_1 - x_2 + 3,\\; x_1 + x_2 - 1)$. Tìm ánh xạ tuyến tính liên kết $\\varphi$ và chứng tỏ $f$ là một phép biến đổi afin.',
        steps: [
          {
            math: 'Lấy $M(x_1, x_2), N(y_1, y_2)$ với $\\overrightarrow{MN} = (u_1, u_2) = (y_1 - x_1,\\; y_2 - x_2)$.',
            why: 'Bắt đầu từ định nghĩa $\\overrightarrow{M\'N\'} = \\varphi(\\overrightarrow{MN})$.'
          },
          {
            math: 'Tính $\\overrightarrow{M\'N\'} = f(N) - f(M) = (2u_1 - u_2,\\; u_1 + u_2)$, nên $\\varphi(u_1, u_2) = (2u_1 - u_2,\\; u_1 + u_2)$ có ma trận $B = \\begin{pmatrix} 2 & -1 \\\\ 1 & 1 \\end{pmatrix}$.',
            why: 'Hằng số tịnh tiến $(3, -1)$ tự động triệt tiêu khi lấy hiệu hai ảnh.'
          },
          {
            math: 'Vì $\\det B = 2\\cdot 1 - (-1)\\cdot 1 = 3 \\neq 0$ nên $\\varphi$ là song ánh tuyến tính, suy ra $f$ là một phép biến đổi afin của $\\mathbf{A}^2$.',
            why: 'Kiểm tra $\\det B \\neq 0$ là cách nhanh nhất để phân biệt phép biến đổi afin với ánh xạ afin suy biến.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{A}^3$, để xác định duy nhất một phép biến đổi afin $f: \\mathbf{A}^3 \\to \\mathbf{A}^3$, ta cần biết ảnh của bao nhiêu điểm độc lập (với điều kiện các ảnh đó cũng độc lập)?',
        options: [
          '$3$ điểm độc lập',
          '$4$ điểm độc lập',
          '$2$ điểm phân biệt',
          '$6$ điểm bất kỳ'
        ],
        answerIndex: 1,
        hint: 'Phép biến đổi afin trong $\\mathbf{A}^n$ được xác định duy nhất khi biết ảnh của một mục tiêu afin (gồm mấy điểm?).',
        explain: 'Trong $\\mathbf{A}^n$, một phép biến đổi afin được xác định duy nhất bởi ảnh của $n + 1$ điểm độc lập (sao cho $n + 1$ ảnh cũng độc lập). Với $n = 3$, cần đúng $4$ điểm độc lập.'
      }
    },
    {
      id: '1.6-u2',
      title: 'Phương trình [x\'] = B[x] + [b] & Đổi mục tiêu',
      coachGuide: 'Trong một mục tiêu cố định, mọi phép biến đổi afin đều có dạng $[x\'] = B[x] + [b]$ với $B = C^*$ và $\\det B \\neq 0$. Hãy bấm thử 4 phép biến đổi ở hình trực quan bên dưới — đặc biệt chú ý phép chiếu song song làm bẹp tam giác thành đoạn thẳng vì $\\det B = 0$!',
      blockIndices: [2],
      visualId: 'vis-1.6',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Tìm ảnh của điểm và đường thẳng qua phép afin',
        prompt: 'Trong $\\mathbf{A}^2$, cho phép biến đổi afin $f: [x\'] = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}[x] + \\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}$. Tìm ảnh $M\'$ của $M(1, -2)$ và phương trình ảnh $d\'$ của đường thẳng $d: x_1 - x_2 = 0$.',
        steps: [
          {
            math: 'Ảnh của $M(1, -2)$: $[x\'] = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}\\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix} + \\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ -4 \\end{pmatrix} \\Rightarrow M\'(-1, -4)$.',
            why: 'Thay trực tiếp tọa độ điểm gốc vào công thức $[x\'] = B[x] + [b]$.'
          },
          {
            math: 'Rút ngược $[x]$ theo $[x\']$: từ $x\'_2 = 3x_2 + 2 \\Rightarrow x_2 = \\frac{x\'_2 - 2}{3}$; từ $x\'_1 = 2x_1 + x_2 - 1 \\Rightarrow x_1 = \\frac{3x\'_1 - x\'_2 + 5}{6}$.',
            why: 'Để tìm phương trình ảnh của một phẳng, luôn giải ngược $x_i$ theo $x\'_i$ rồi thế vào phương trình cũ.'
          },
          {
            math: 'Thế vào $x_1 - x_2 = 0$: $\\frac{3x\'_1 - x\'_2 + 5}{6} - \\frac{2x\'_2 - 4}{6} = 0 \\iff 3x\'_1 - 3x\'_2 + 9 = 0 \\iff x\'_1 - x\'_2 + 3 = 0$.',
            why: 'Thử nhanh: $(0,0) \\in d \\mapsto (-1, 2)$ thỏa mãn $-1 - 2 + 3 = 0$, hoàn toàn chuẩn xác!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Nếu đối với mục tiêu cũ, phép biến đổi afin $f$ có ma trận $B$, và ta đổi sang mục tiêu mới với ma trận chuyển $C$ (theo quy ước Nguyễn Mộng Hy), thì ma trận $B\'$ của $f$ trong mục tiêu mới bằng:',
        options: [
          '$B\' = C^* B (C^*)^{-1}$',
          '$B\' = (C^*)^{-1} B C^*$',
          '$B\' = C^{-1} B C$',
          '$B\' = B + C^*$'
        ],
        answerIndex: 1,
        hint: 'Thay $[x] = C^*[\\tilde{x}] + [a_0]$ và $[x\'] = C^*[\\tilde{x}\'] + [a_0]$ vào $[x\'] = B[x] + [b]$, rồi nhân bên trái hai vế với $(C^*)^{-1}$.',
        explain: 'Từ $C^*[\\tilde{x}\'] + [a_0] = B(C^*[\\tilde{x}] + [a_0]) + [b]$, nhân bên trái với $(C^*)^{-1}$ ta được hệ số đứng trước $[\\tilde{x}]$ là $B\' = (C^*)^{-1} B C^*$.'
      }
    },
    {
      id: '1.6-u3',
      title: 'Lập phương trình phép afin & Bẫy phép chiếu song song',
      coachGuide: 'Khi đề cho $n+1$ cặp điểm $A_i \\mapsto A\'_i$ và yêu cầu lập phương trình phép afin, chỉ cần đặt $[x\'] = B[x] + [b]$ rồi thay từng cặp để giải hệ tuyến tính (như ví dụ SGK dưới đây). Luôn cảnh giác câu bẫy phân biệt "ánh xạ afin" và "phép biến đổi afin" ở phép chiếu song song!',
      blockIndices: [3, 4],
      visualId: 'vis-1.6-u3',
      check: {
        type: 'tf',
        question: 'Trong $\\mathbf{A}^3$, phép chiếu song song lên mặt phẳng $x_3 = 0$ theo phương trục $Ox_3$ (cho bởi $x\'_1 = x_1, x\'_2 = x_2, x\'_3 = 0$) là một phép biến đổi afin.',
        isTrue: false,
        hint: 'Phép biến đổi afin bắt buộc phải là song ánh ($\\det B \\neq 0$). Phép chiếu này có $\\det B$ bằng bao nhiêu?',
        explain: 'Mệnh đề <strong>SAI</strong>. Phép chiếu song song là một <em>ánh xạ afin</em>, nhưng <strong>không phải phép biến đổi afin</strong> vì ma trận $B = \\operatorname{diag}(1, 1, 0)$ có $\\det B = 0$ (không song ánh).'
      }
    }
  ],
  quizTip: '• <strong>Phân biệt sống còn:</strong> Ánh xạ afin chỉ cần $f(x) = Bx + b$; còn <em>phép biến đổi afin</em> bắt buộc thêm <strong>$\\det B \\neq 0$</strong> (phép chiếu song song bị loại!).<br>• <strong>Tất cả đều bảo toàn:</strong> Phép afin giữ nguyên $m$-phẳng, quan hệ song song, tỉ số đơn $(P\'Q\'R\') = (PQR)$, tâm tỉ cự, $m$-đơn hình và $m$-hộp.<br>• <strong>Nhớ công thức đồng dạng:</strong> Đổi mục tiêu cho ma trận phép afin là $B\' = (C^*)^{-1} B C^*$.'
};

window.AfinApp.SELF_STUDY['1.7'] = {
  goal: 'Nhận biết tức thì khái niệm nào là bất biến afin, phân biệt chuẩn dấu Ménélaus (+1) và Céva (-1), và nắm bẫy cấu trúc nhóm phép vị tự.',
  estMinutes: 6,
  units: [
    {
      id: '1.7-u1',
      title: 'Nhóm phép biến đổi & Bảng bất biến afin',
      coachGuide: 'Theo chương trình Erlangen, Hình học afin nghiên cứu đúng những tính chất <em>bất biến</em> qua nhóm $\\mathscr{A}^n$. Mẹo lọc nhanh cực dễ: cứ thứ gì dùng đến thước đo độ dài, ê-ke góc vuông hay compa vẽ đường tròn thì <strong>loại khỏi hình học afin</strong> ngay lập tức!',
      blockIndices: [0, 1],
      visualId: 'vis-1.7-u1',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Phân loại 4 tính chất của tam giác trong A²',
        prompt: 'Xét $4$ tính chất của tam giác $ABC$: (1) $M$ là trung điểm $BC$; (2) $AH \\perp BC$; (3) đường tròn ngoại tiếp $\\triangle ABC$; (4) ba đường trung tuyến đồng quy tại trọng tâm $G$. Tính chất nào thuộc Hình học afin?',
        steps: [
          {
            math: '(1) Trung điểm ứng với $(MBC) = -1$ và (4) trọng tâm $G$ là tâm tỉ cự gắn với $(1, 1, 1)$ đều được bảo toàn qua mọi phép afin $\\Rightarrow$ <strong>thuộc Hình học afin</strong>.',
            why: 'Tỉ số đơn và tâm tỉ cự là các bất biến afin kinh điển.'
          },
          {
            math: '(2) Quan hệ vuông góc $AH \\perp BC$ phụ thuộc số đo góc; phép trượt afin $(x\'_1, x\'_2) = (x_1 + x_2, x_2)$ phá vỡ góc $90^\\circ$ $\\Rightarrow$ <strong>không phải bất biến afin</strong>.',
            why: 'Trong không gian afin không có tích vô hướng nên không định nghĩa được góc hay vuông góc.'
          },
          {
            math: '(3) Phép co giãn afin $(x\'_1, x\'_2) = (2x_1, x_2)$ biến đường tròn $x_1^2 + x_2^2 = 1$ thành elip $\\frac{x_1\'^2}{4} + x_2\'^2 = 1$ $\\Rightarrow$ đường tròn <strong>không thuộc Hình học afin</strong> (mọi elip đều tương đương afin với đường tròn).',
            why: 'Trong Hình học afin chỉ phân biệt được <em>loại elip</em>, không phân biệt được đường tròn với elip!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Khái niệm nào sau đây <strong>thuộc</strong> Hình học afin (bất biến qua nhóm các phép biến đổi afin $\\mathscr{A}^n$)?',
        options: [
          'Đường cao, đường trung trực và trực tâm tam giác',
          'Hình vuông, hình thoi và tam giác đều',
          'Hình bình hành, trung điểm và đường trung tuyến',
          'Đường tròn, độ dài đoạn thẳng và góc giữa hai đường thẳng'
        ],
        answerIndex: 2,
        hint: 'Loại ngay mọi phương án nhắc tới góc vuông, độ dài bằng nhau hoặc đường tròn.',
        explain: 'Hình bình hành (quan hệ song song), trung điểm (tỉ số đơn $-1$) và đường trung tuyến (nối đỉnh với trung điểm) đều bất biến qua mọi phép biến đổi afin.'
      }
    },
    {
      id: '1.7-u2',
      title: 'Định lí Ménélaus & Định lí Céva',
      coachGuide: 'Ménélaus và Céva là hai định lí trắc nghiệm tính toán rất hay ra: cả hai đều dùng tích ba tỉ số đơn vòng quanh tam giác $A \\to B \\to C \\to A$, chỉ khác đúng vế phải ($+1$ cho thẳng hàng, $-1$ cho đồng quy/song song). Bấm đổi hai chế độ ở hình minh họa bên dưới để thấy ngay lý do hình học của dấu $+1$ và $-1$!',
      blockIndices: [2, 3],
      visualId: 'vis-1.7',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Tìm điểm đồng quy bằng Định lí Céva',
        prompt: 'Cho tam giác $ABC$. Lấy $C\' \\in AB$ sao cho $\\overrightarrow{C\'A} = -2\\overrightarrow{C\'B}$ và $B\' \\in CA$ sao cho $\\overrightarrow{B\'C} = -\\frac{1}{3}\\overrightarrow{B\'A}$. Tìm tỉ số đơn $(A\'BC)$ để $AA\', BB\', CC\'$ đồng quy.',
        steps: [
          {
            math: 'Đọc đúng tỉ số đơn từ giả thiết: $(C\'AB) = -2$ và $(B\'CA) = -\\frac{1}{3}$.',
            why: 'Kiểm tra chữ cái đầu tiên trong mỗi tỉ số đơn phải là điểm chia cạnh: $A\'$ trên $BC$, $B\'$ trên $CA$, $C\'$ trên $AB$.'
          },
          {
            math: 'Theo định lí Céva: $(A\'BC) \\cdot (B\'CA) \\cdot (C\'AB) = -1 \\iff (A\'BC) \\cdot \\left(-\\frac{1}{3}\\right) \\cdot (-2) = -1$.',
            why: 'Đồng quy (hoặc đôi một song song) ứng với vế phải bằng $-1$.'
          },
          {
            math: 'Giải ra $\\frac{2}{3}(A\'BC) = -1 \\iff (A\'BC) = -\\frac{3}{2}$, tức $\\overrightarrow{A\'B} = -\\frac{3}{2}\\overrightarrow{A\'C}$ ($A\'$ nằm trong cạnh $BC$).',
            why: 'Kiểm tra lại dấu: ba điểm nằm trong $3$ cạnh cho $3$ tỉ số âm, tích $\\left(-\\frac{3}{2}\\right)\\left(-\\frac{1}{3}\\right)(-2) = -1$ hoàn toàn khớp!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Cho tam giác $ABC$ và ba điểm $P \\in BC, Q \\in CA, R \\in AB$ (không trùng các đỉnh) biết $(PBC) = 2$ và $(QCA) = -\\frac{1}{4}$. Để ba điểm $P, Q, R$ <strong>thẳng hàng</strong> thì $(RAB)$ phải bằng:',
        options: [
          '$-2$',
          '$2$',
          '$-\\frac{1}{2}$',
          '$\\frac{1}{2}$'
        ],
        answerIndex: 0,
        hint: 'Ba điểm thẳng hàng dùng Định lí Ménélaus: $(PBC) \\cdot (QCA) \\cdot (RAB) = +1$.',
        explain: 'Theo Định lí Ménélaus, $2 \\cdot \\left(-\\frac{1}{4}\\right) \\cdot (RAB) = 1 \\iff -\\frac{1}{2}(RAB) = 1 \\iff (RAB) = -2$.'
      }
    },
    {
      id: '1.7-u3',
      title: 'Bẫy dấu Ménélaus–Céva & Cấu trúc nhóm phép biến đổi',
      coachGuide: 'Ngoài bẫy đảo dấu $+1$ và $-1$, đề lý thuyết rất thích hỏi cấu trúc nhóm của các tập phép biến đổi quen thuộc: tập các phép tịnh tiến là một nhóm, nhưng tập các <em>phép vị tự</em> thì <strong>không phải là nhóm</strong>! Xem ngay phản ví dụ số cụ thể bên dưới để nhớ suốt đời.',
      blockIndices: [4],
      visualId: 'vis-1.7-u3',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Tích hai phép vị tự ra phép tịnh tiến',
        prompt: 'Trong $\\mathbf{A}^2$, xét phép vị tự $h_1$ tâm $O(0, 0)$ tỉ số $k_1 = 2$ và phép vị tự $h_2$ tâm $I(1, 0)$ tỉ số $k_2 = \\frac{1}{2}$. Tính hợp thành $f = h_2 \\circ h_1$ và giải thích vì sao tập phép vị tự không là nhóm.',
        steps: [
          {
            math: 'Biểu thức tọa độ: $h_1(x_1, x_2) = (2x_1, 2x_2)$ và $h_2(y_1, y_2) = \\left(1 + \\frac{y_1 - 1}{2},\\; \\frac{y_2}{2}\\right) = \\left(\\frac{y_1 + 1}{2},\\; \\frac{y_2}{2}\\right)$.',
            why: 'Áp dụng công thức phép vị tự tâm $I$ tỉ số $k$: $\\overrightarrow{IM\'} = k\\overrightarrow{IM}$.'
          },
          {
            math: 'Tính hợp thành: $(h_2 \\circ h_1)(x_1, x_2) = \\left(\\frac{2x_1 + 1}{2},\\; \\frac{2x_2}{2}\\right) = \\left(x_1 + \\frac{1}{2},\\; x_2\\right)$.',
            why: 'Vì $k_1 k_2 = 2 \\cdot \\frac{1}{2} = 1$, hệ số nhân trước $x_1, x_2$ triệt tiêu đúng về $1$.'
          },
          {
            math: '$h_2 \\circ h_1$ là phép tịnh tiến theo vectơ $\\vec{v} = \\left(\\frac{1}{2}, 0\\right) \\neq \\vec{0}$ (không có tâm bất động nên không phải phép vị tự) $\\Rightarrow$ tập các phép vị tự không đóng kín với phép hợp thành, nên không lập thành nhóm.',
            why: 'Phải hợp chung cả phép vị tự và phép tịnh tiến thì mới tạo thành nhóm vị tự – tịnh tiến.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Tập hợp tất cả các phép vị tự trong $\\mathbf{A}^n$ lập thành một nhóm con của nhóm afin $\\mathscr{A}^n$.',
        isTrue: false,
        hint: 'Kiểm tra tiên đề đóng kín của nhóm: hợp thành của hai phép vị tự khác tâm có tỉ số $k_1, k_2$ thỏa $k_1 k_2 = 1$ là phép gì?',
        explain: 'Mệnh đề <strong>SAI</strong>. Khi $k_1 k_2 = 1$ và hai tâm khác nhau, tích $h_2 \\circ h_1$ là một phép tịnh tiến khác đồng nhất (không phải phép vị tự), nên tập các phép vị tự không lập thành nhóm.'
      }
    }
  ],
  quizTip: '• <strong>Thần chú phân biệt nhóm con:</strong> Nếu $F\' \\subset F$ thì Hình học của $F$ là bộ phận của Hình học của $F\'$ (nhóm càng to $\\Rightarrow$ càng ít bất biến!).<br>• <strong>Dấu Ménélaus vs Céva:</strong> Thẳng hàng (Ménélaus) $= +1$; Đồng quy hoặc song song (Céva) $= -1$ (nhớ: 3 trung điểm đều có tỉ số $-1 \\Rightarrow (-1)^3 = -1$ là Céva!).<br>• <strong>Bẫy nhóm vị tự:</strong> Tập các phép vị tự đứng riêng <em>không phải nhóm</em>; phải gộp thêm phép tịnh tiến.'
};

window.AfinApp.SELF_STUDY['1.8'] = {
  goal: 'Lập đúng ma trận siêu mặt bậc hai (nhớ chia đôi!), tính tâm, điểm kì dị, siêu phẳng kính, phân loại đủ 9 đường (A²) và 17 mặt (A³) cùng 2 mặt kẻ.',
  estMinutes: 8,
  units: [
    {
      id: '1.8-u1',
      title: 'Phương trình ma trận của siêu mặt bậc hai',
      coachGuide: 'Mọi bài toán về siêu mặt bậc hai đều bắt đầu từ việc đọc ma trận đối xứng $A$ và cột $[a]$ trong $[x]^* A [x] + 2[a]^*[x] + a_0 = 0$. Nguyên tắc sống còn giúp không bao giờ mất điểm oan: các hệ số chéo $a_{ii}$ giữ nguyên, còn mọi hệ số <em>tích chéo $x_ix_j$ ($i \\neq j$)</em> và hệ số <em>bậc nhất $x_i$</em> đều phải <strong>chia đôi</strong>!',
      blockIndices: [0],
      visualId: 'vis-1.8-u1',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Chuyển phương trình bậc hai sang dạng ma trận',
        prompt: 'Trong $\\mathbf{A}^2$, viết đường bậc hai $(S): 3x_1^2 - 4x_1x_2 + 2x_2^2 + 6x_1 - 10x_2 + 5 = 0$ dưới dạng $[x]^* A [x] + 2[a]^*[x] + a_0 = 0$ và tính $\\det A$.',
        steps: [
          {
            math: 'Lập ma trận đối xứng $A$: $a_{11} = 3$, $a_{22} = 2$, và $a_{12} = a_{21} = \\frac{-4}{2} = -2 \\Rightarrow A = \\begin{pmatrix} 3 & -2 \\\\ -2 & 2 \\end{pmatrix}$.',
            why: 'Vì $[x]^* A [x]$ chứa cả $a_{12}x_1x_2$ và $a_{21}x_2x_1 = 2a_{12}x_1x_2$, nên $a_{12}$ bằng một nửa hệ số của $x_1x_2$.'
          },
          {
            math: 'Lập cột $[a]$: $a_1 = \\frac{6}{2} = 3$, $a_2 = \\frac{-10}{2} = -5 \\Rightarrow [a] = \\begin{pmatrix} 3 \\\\ -5 \\end{pmatrix}$, và $a_0 = 5$.',
            why: 'Trong công thức đã đặt sẵn số $2$ trước $[a]^*[x]$, nên phải chia đôi các hệ số bậc nhất.'
          },
          {
            math: 'Tính $\\det A = 3\\cdot 2 - (-2)^2 = 2 \\neq 0$, suy ra đường bậc hai $(S)$ chắc chắn có tâm duy nhất.',
            why: 'Dấu hiệu $\\det A \\neq 0$ cho phép kết luận ngay loại có tâm duy nhất trước cả khi giải hệ.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Với đường bậc hai $(S): x_1^2 + 6x_1x_2 - 2x_2^2 - 8x_1 + 4x_2 - 1 = 0$, ma trận $A$ và cột $[a]$ trong dạng $[x]^* A [x] + 2[a]^*[x] + a_0 = 0$ là:',
        options: [
          '$A = \\begin{pmatrix} 1 & 6 \\\\ 6 & -2 \\end{pmatrix},\\; [a] = \\begin{pmatrix} -8 \\\\ 4 \\end{pmatrix}$',
          '$A = \\begin{pmatrix} 1 & 3 \\\\ 3 & -2 \\end{pmatrix},\\; [a] = \\begin{pmatrix} -4 \\\\ 2 \\end{pmatrix}$',
          '$A = \\begin{pmatrix} 1 & 3 \\\\ 3 & -2 \\end{pmatrix},\\; [a] = \\begin{pmatrix} -8 \\\\ 4 \\end{pmatrix}$',
          '$A = \\begin{pmatrix} 1 & 6 \\\\ 0 & -2 \\end{pmatrix},\\; [a] = \\begin{pmatrix} -4 \\\\ 2 \\end{pmatrix}$'
        ],
        answerIndex: 1,
        hint: 'Giữ nguyên $a_{11}, a_{22}$, nhưng chia đôi hệ số của $x_1x_2$, $x_1$ và $x_2$!',
        explain: 'Ta có $a_{11} = 1, a_{22} = -2$, $a_{12} = a_{21} = \\frac{6}{2} = 3$, và $a_1 = \\frac{-8}{2} = -4$, $a_2 = \\frac{4}{2} = 2$.'
      }
    },
    {
      id: '1.8-u2',
      title: 'Tâm, Điểm kì dị, Phương tiệm cận & Siêu phẳng kính',
      coachGuide: 'Bốn công thức trụ cột của §8 đều xoay quanh đúng hai khối nhỏ: $A[x] + [a]$ và $[c]^* A [c]$. Nhớ cực nhanh: <strong>Tâm</strong> là $A[x] + [a] = 0$; <strong>Điểm kì dị</strong> là tâm nằm luôn trên $(S)$; <strong>Phương tiệm cận</strong> là $[c]^* A [c] = 0$; và <strong>Siêu phẳng kính</strong> chỉ việc nhân $[c]^*$ vào vế trái của hệ tìm tâm!',
      blockIndices: [1],
      visualId: 'vis-1.8-u2',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Tìm tâm, kiểm tra điểm kì dị và lập đường kính',
        prompt: 'Trong $\\mathbf{A}^2$, xét $(S): x_1^2 - x_2^2 - 4x_1 + 2x_2 + 3 = 0$. Tìm tâm, kiểm tra tâm có phải điểm kì dị không và lập phương trình đường kính liên hợp với phương $\\vec{c} = (2, 1)$.',
        steps: [
          {
            math: 'Ta có $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$, $[a] = \\begin{pmatrix} -2 \\\\ 1 \\end{pmatrix}$. Hệ tìm tâm $A[x] + [a] = 0 \\iff \\begin{cases} x_1 - 2 = 0 \\\\ -x_2 + 1 = 0 \\end{cases} \\iff O(2, 1)$.',
            why: 'Vì $\\det A = -1 \\neq 0$, đường bậc hai có tâm duy nhất $O(2, 1)$.'
          },
          {
            math: 'Thay $O(2, 1)$ vào phương trình $(S)$: $2^2 - 1^2 - 4(2) + 2(1) + 3 = 0 \\Rightarrow O \\in (S)$, nên $O(2, 1)$ là <strong>điểm kì dị</strong>.',
            why: 'Khi tâm thuộc chính $(S)$, siêu mặt bị suy biến (ở đây $(x_1-2)^2 - (x_2-1)^2 = 0$ là hai đường thẳng cắt nhau tại $O$).'
          },
          {
            math: 'Kiểm tra $[c]^* A [c] = 2^2 - 1^2 = 3 \\neq 0$ (không tiệm cận). Đường kính liên hợp với $\\vec{c}$: $[c]^*(A[x] + [a]) = 0 \\iff 2(x_1 - 2) + 1(-x_2 + 1) = 0 \\iff 2x_1 - x_2 - 3 = 0$.',
            why: 'Mọi siêu phẳng kính đều luôn đi qua tâm $O(2, 1)$ (thử: $2\\cdot 2 - 1 - 3 = 0$, đúng!).'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Đường bậc hai $(S): x_1^2 - 4x_2^2 + 2x_1 - 3 = 0$ trong $\\mathbf{A}^2$ có phương tiệm cận là các vectơ $\\vec{c} = (c_1, c_2) \\neq \\vec{0}$ thỏa mãn:',
        options: [
          '$c_1^2 - 4c_2^2 = 0$ (tức $c_1 = \\pm 2c_2$)',
          '$c_1^2 + 4c_2^2 = 0$',
          '$c_1^2 - 4c_2^2 + 2c_1 = 0$',
          '$c_1 - 4c_2 = 0$'
        ],
        answerIndex: 0,
        hint: 'Phương tiệm cận chỉ phụ thuộc phần bậc hai $[c]^* A [c] = 0$, không phụ thuộc phần bậc nhất hay hệ số tự do!',
        explain: 'Với $A = \\operatorname{diag}(1, -4)$, điều kiện phương tiệm cận là $[c]^* A [c] = c_1^2 - 4c_2^2 = 0 \\iff c_1 = \\pm 2c_2$.'
      }
    },
    {
      id: '1.8-u3',
      title: '3 dạng chuẩn tắc & Phân loại trong A², A³',
      coachGuide: 'Mọi siêu mặt bậc hai đều rơi vào đúng 3 khuôn: Dạng (I) vế phải $= 1$ (có tâm $\\notin (S)$), Dạng (II) vế phải $= 0$ (suy biến, tâm $\\in (S)$), Dạng (III) vế phải $= 2x_{r+1}$ (vô tâm). Bấm 4 nút minh họa dưới đây rồi rà lại bảng 9 đường ($\\mathbf{A}^2$) và 17 mặt ($\\mathbf{A}^3$) để nhận mặt gọi tên trong 2 giây.',
      blockIndices: [2, 3, 4],
      visualId: 'vis-1.8',
      workedExample: {
        title: 'Ví dụ minh họa trực quan: Đưa về dạng chuẩn tắc afin và gọi tên',
        prompt: 'Trong $\\mathbf{A}^2$, đưa đường bậc hai $(S): x_1^2 + 4x_1 + 2x_2 - 1 = 0$ về dạng chuẩn tắc afin và xác định tên loại đường bậc hai.',
        steps: [
          {
            math: 'Hoàn thành bình phương theo $x_1$: $(x_1 + 2)^2 - 4 + 2x_2 - 1 = 0 \\iff (x_1 + 2)^2 = 2\\left(-x_2 + \\frac{5}{2}\\right)$.',
            why: 'Phương pháp Lagrange gom gọn toàn bộ biến bậc hai về tổng/hiệu bình phương.'
          },
          {
            math: 'Đổi mục tiêu afin: $\\begin{cases} x\'_1 = x_1 + 2 \\\\ x\'_2 = -x_2 + \\frac{5}{2} \\end{cases}$ (định thức ma trận hệ số bằng $-1 \\neq 0$, là phép đổi mục tiêu hợp lệ).',
            why: 'Luôn kiểm tra phép đổi biến có khả nghịch (tạo mục tiêu afin mới) hay không.'
          },
          {
            math: 'Phương trình chuẩn tắc trở thành $x_1\'^2 = 2x\'_2$ — thuộc <strong>Dạng (III)</strong> ($r = 1, k = 0$), tức là <strong>đường parabol</strong> (vô tâm).',
            why: 'Tra bảng 9 đường bậc hai trong $\\mathbf{A}^2$: STT 6 là đường parabol.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong phân loại $17$ mặt bậc hai của $\\mathbf{A}^3$, phương trình chuẩn tắc $-x_1^2 + x_2^2 - 2x_3 = 0$ biểu diễn mặt nào sau đây?',
        options: [
          'Mặt hypeboloit một tầng',
          'Mặt paraboloit eliptic',
          'Mặt paraboloit hypebolic (mặt yên ngựa)',
          'Mặt trụ hypebolic'
        ],
        answerIndex: 2,
        hint: 'Vế bậc nhất có $-2x_3$ (Dạng III — paraboloit), còn hai số hạng bậc hai $x_1^2, x_2^2$ trái dấu nhau!',
        explain: 'Phương trình $-x_1^2 + x_2^2 = 2x_3$ thuộc Dạng (III) với $r = 2, k = 1$ (hai bình phương trái dấu), biểu diễn <strong>mặt paraboloit hypebolic</strong> (mặt yên ngựa).'
      }
    },
    {
      id: '1.8-u4',
      title: 'Hai mặt kẻ đặc biệt, Đường sinh thẳng & Bẫy thi §8',
      coachGuide: 'Trong $17$ mặt bậc hai ở $\\mathbf{A}^3$, có hai mặt không suy biến cực kỳ nổi tiếng là <strong>mặt kẻ</strong> (chứa $2$ họ đường sinh thẳng): hypeboloit một tầng và paraboloit hypebolic (mặt yên ngựa). Đọc kỹ kỹ thuật phân tích hằng đẳng thức lập đường sinh ở Ví dụ tổng hợp và chốt bẫy phạm vi $k$ trước khi làm quiz!',
      blockIndices: [5, 6, 7],
      visualId: 'vis-1.8-u4',
      check: {
        type: 'tf',
        question: 'Trong $3$ dạng chuẩn tắc afin của siêu mặt bậc hai, chỉ số $k$ ở <strong>Dạng (I)</strong> cũng chỉ lấy trong phạm vi $0 \\le k \\le \\frac{r}{2}$ giống như Dạng (II) và Dạng (III).',
        isTrue: false,
        hint: 'Thử nhân $-1$ vào hai vế phương trình elip thực $x_1^2 + x_2^2 = 1$: vế phải biến thành mấy, có còn bằng $+1$ không?',
        explain: 'Mệnh đề <strong>SAI</strong>. Ở Dạng (I) (vế phải $= 1$), nhân $-1$ vào hai vế đổi vế phải thành $-1$ nên không gom dấu được; vì vậy <strong>$0 \\le k \\le r$</strong> (nhờ đó mới tách biệt elip thực $k=0$ và elip ảo $k=2$). Chỉ Dạng (II) và (III) mới rút về $0 \\le k \\le \\frac{r}{2}$.'
      }
    }
  ],
  quizTip: '• <strong>Thần chú chia đôi:</strong> Đọc $A$ và $[a]$ từ phương trình khai triển, <em>luôn chia đôi</em> hệ số $x_ix_j$ ($i \\neq j$) và hệ số bậc nhất $x_i$.<br>• <strong>Số loại phải thuộc lòng:</strong> $\\mathbf{A}^2$ có đúng <strong>9</strong> đường bậc hai; $\\mathbf{A}^3$ có đúng <strong>17</strong> mặt bậc hai; $2$ mặt kẻ không suy biến là <strong>hypeboloit một tầng</strong> và <strong>paraboloit hypebolic</strong>.<br>• <strong>Phạm vi của $k$:</strong> Dạng (I) là $0 \\le k \\le r$; Dạng (II) và (III) là $0 \\le k \\le \\frac{r}{2}$.'
};
