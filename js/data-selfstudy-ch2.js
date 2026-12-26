window.AfinApp = window.AfinApp || {};
window.AfinApp.SELF_STUDY = window.AfinApp.SELF_STUDY || {};

window.AfinApp.SELF_STUDY['2.1'] = {
  goal: 'Làm chủ 4 tiên đề tích vô hướng, công thức độ dài – góc – trực giao và thành thạo tích có hướng, tích hỗn hợp trong $\\mathbf{V}_E^3$ để tránh bẫy thi.',
  estMinutes: 6,
  units: [
    {
      id: '2.1-u1',
      title: 'Tích vô hướng, Độ dài & Trực giao',
      coachGuide: 'Tích vô hướng chính là "chiếc thước đo" biến không gian vectơ thực thành không gian vectơ Ơclit $\\mathbf{V}_E^n$. Hãy kéo thanh trượt góc $\\varphi$ bên dưới để ghi nhớ tức thì: góc nhọn $\\Rightarrow \\vec{a}\\cdot\\vec{b} > 0$, góc tù $\\Rightarrow \\vec{a}\\cdot\\vec{b} < 0$, và vuông góc $\\iff \\vec{a}\\cdot\\vec{b} = 0$.',
      blockIndices: [0, 1],
      visualId: 'vis-2.1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Tính góc và tìm tham số để hai vectơ trực giao',
        prompt: 'Trong $\\mathbf{V}_E^n$, biết $|\\vec{a}| = 3$, $|\\vec{b}| = 4$ và $\\vec{a} \\cdot \\vec{b} = -6$. Tính góc $(\\widehat{\\vec{a}, \\vec{b}})$ và tìm $m \\in \\mathbf{R}$ để $\\vec{u} = \\vec{a} + m\\vec{b}$ trực giao với $\\vec{a}$.',
        steps: [
          {
            math: '$\\cos(\\widehat{\\vec{a}, \\vec{b}}) = \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}| |\\vec{b}|} = \\frac{-6}{3 \\cdot 4} = -\\frac{1}{2} \\Rightarrow (\\widehat{\\vec{a}, \\vec{b}}) = \\frac{2\\pi}{3}$ ($120^\\circ$).',
            why: 'Góc giữa hai vectơ nằm trong $[0, \\pi]$ nên dấu âm của tích vô hướng cho biết góc tù.'
          },
          {
            math: 'Điều kiện trực giao: $\\vec{u} \\perp \\vec{a} \\iff (\\vec{a} + m\\vec{b}) \\cdot \\vec{a} = 0 \\iff \\vec{a}^2 + m(\\vec{b} \\cdot \\vec{a}) = 0$.',
            why: 'Khai triển bằng 3 tiên đề phân phối, thuần nhất và giao hoán của tích vô hướng.'
          },
          {
            math: 'Thay $\\vec{a}^2 = |\\vec{a}|^2 = 9$ và $\\vec{b} \\cdot \\vec{a} = -6$: $9 - 6m = 0 \\iff m = \\frac{3}{2}$.',
            why: 'Nhớ luôn đổi $\\vec{a}^2 = |\\vec{a}|^2$; đây là dạng tính nhanh cực hay gặp trong trắc nghiệm.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{V}_E^n$, biết $|\\vec{a}| = 2$, $|\\vec{b}| = 5$ và $\\vec{a} \\perp \\vec{b}$. Độ dài $|\\vec{a} - \\vec{b}|$ bằng bao nhiêu?',
        options: ['$3$', '$\\sqrt{21}$', '$\\sqrt{29}$', '$7$'],
        answerIndex: 2,
        hint: 'Bình phương độ dài lên: $|\\vec{a} - \\vec{b}|^2 = (\\vec{a} - \\vec{b}) \\cdot (\\vec{a} - \\vec{b})$ rồi thay $\\vec{a} \\cdot \\vec{b} = 0$.',
        explain: 'Ta có $|\\vec{a} - \\vec{b}|^2 = \\vec{a}^2 - 2\\vec{a}\\cdot\\vec{b} + \\vec{b}^2 = 4 - 0 + 25 = 29 \\Rightarrow |\\vec{a} - \\vec{b}| = \\sqrt{29}$ (chú ý $|\\vec{a} - \\vec{b}| = |\\vec{a} + \\vec{b}|$ khi trực giao!).'
      }
    },
    {
      id: '2.1-u2',
      title: 'Tích có hướng & Tích hỗn hợp trong $\\mathbf{V}_E^3$',
      coachGuide: 'Nhớ cặp hình ảnh kinh điển trong $\\mathbf{V}_E^3$: độ dài tích có hướng $|\\vec{a} \\wedge \\vec{b}|$ là <strong>diện tích</strong> hình bình hành, còn trị tuyệt đối tích hỗn hợp $|(\\vec{a}, \\vec{b}, \\vec{c})|$ là <strong>thể tích</strong> hình hộp. Đề thi rất thích kiểm tra quy tắc đổi dấu khi hoán vị hai vectơ!',
      blockIndices: [2],
      visualId: 'vis-2.1-u2',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Diện tích, thể tích và dấu của tích hỗn hợp',
        prompt: 'Trong $\\mathbf{V}_E^3$, cho $|\\vec{a}| = 2$, $|\\vec{b}| = 3$, $(\\widehat{\\vec{a}, \\vec{b}}) = 30^\\circ$ và $\\vec{c}$ vuông góc với cả $\\vec{a}, \\vec{b}$ có $|\\vec{c}| = 5$, sao cho $(\\vec{a}, \\vec{b}, \\vec{c})$ lập thành tam diện nghịch. Tính $|\\vec{a} \\wedge \\vec{b}|$ và $(\\vec{a}, \\vec{b}, \\vec{c})$.',
        steps: [
          {
            math: '$|\\vec{a} \\wedge \\vec{b}| = |\\vec{a}| |\\vec{b}| \\sin 30^\\circ = 2 \\cdot 3 \\cdot \\frac{1}{2} = 3$.',
            why: 'Đây chính là diện tích đáy $S$ của hình bình hành dựng trên $\\vec{a}$ và $\\vec{b}$.'
          },
          {
            math: 'Vì $\\vec{c} \\perp \\vec{a}$ và $\\vec{c} \\perp \\vec{b}$ nên chiều cao hình hộp là $h = |\\vec{c}| = 5 \\Rightarrow V = S \\cdot h = 3 \\cdot 5 = 15$.',
            why: 'Vectơ $\\vec{c}$ cùng phương với $\\vec{g} = \\vec{a} \\wedge \\vec{b}$ nên góc giữa chúng là $0^\\circ$ hoặc $180^\\circ$.'
          },
          {
            math: 'Do $(\\vec{a}, \\vec{b}, \\vec{c})$ là tam diện nghịch nên $(\\vec{a}, \\vec{b}, \\vec{c}) = -V = -15$.',
            why: 'Tam diện thuận cho tích hỗn hợp dương ($+V$), tam diện nghịch cho dấu âm ($-V$).'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{V}_E^3$, nếu tích hỗn hợp $(\\vec{a}, \\vec{b}, \\vec{c}) = 6$ thì giá trị của $(\\vec{b}, \\vec{a}, \\vec{c})$ bằng bao nhiêu?',
        options: ['$6$', '$-6$', '$0$', '$\\frac{1}{6}$'],
        answerIndex: 1,
        hint: 'Đổi chỗ hai vectơ $\\vec{a}$ và $\\vec{b}$ là phép đổi chỗ 1 cặp (không phải hoán vị vòng quanh), nhớ tính phản giao hoán $\\vec{b} \\wedge \\vec{a} = -\\vec{a} \\wedge \\vec{b}$.',
        explain: 'Vì $\\vec{b} \\wedge \\vec{a} = -(\\vec{a} \\wedge \\vec{b})$ nên $(\\vec{b}, \\vec{a}, \\vec{c}) = (\\vec{b} \\wedge \\vec{a}) \\cdot \\vec{c} = -(\\vec{a}, \\vec{b}, \\vec{c}) = -6$. Chỉ hoán vị vòng quanh $(\\vec{b}, \\vec{c}, \\vec{a})$ mới giữ nguyên dấu!'
      }
    },
    {
      id: '2.1-u3',
      title: 'Bẫy thi về các phép nhân vectơ',
      coachGuide: 'Hai bẫy trắc nghiệm "chết người" của bài §2.1 là: đem tích có hướng áp sang $\\mathbf{V}_E^4$ và tự ý "giản ước" $\\vec{c}$ ở hai vế tích có hướng. Hãy xem phản ví dụ bên dưới để không bao giờ mắc lỗi giản ước này.',
      blockIndices: [3],
      visualId: 'vis-2.1-u3',
      workedExample: {
        title: 'Ví dụ phản chứng: Vì sao không thể giản ước trong tích có hướng?',
        prompt: 'Trong $\\mathbf{V}_E^3$ (cơ sở trực chuẩn), cho $\\vec{c} = (1, 0, 0) \\neq \\vec{0}$. Chỉ ra hai vectơ $\\vec{a} \\neq \\vec{b}$ sao cho $\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c}$ và nêu điều kiện đúng của $\\vec{a} - \\vec{b}$.',
        steps: [
          {
            math: '$\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c} \\iff (\\vec{a} - \\vec{b}) \\wedge \\vec{c} = \\vec{0}$.',
            why: 'Chuyển vế và dùng tính phân phối của tích có hướng.'
          },
          {
            math: 'Vì $\\vec{c} \\neq \\vec{0}$, điều kiện trên tương đương $\\vec{a} - \\vec{b} = t\\vec{c}$ ($t \\in \\mathbf{R}$), tức $\\vec{a} = \\vec{b} + t\\vec{c}$.',
            why: 'Hai vectơ có tích có hướng bằng $\\vec{0}$ khi và chỉ khi chúng phụ thuộc tuyến tính (cùng phương).'
          },
          {
            math: 'Chọn $\\vec{b} = (0, 1, 0)$ và $\\vec{a} = (2, 1, 0) = \\vec{b} + 2\\vec{c} \\neq \\vec{b}$: ta đều có $\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c} = (0, 0, -1)$.',
            why: 'Thành phần song song với $\\vec{c}$ bị "triệt tiêu" khi nhân có hướng với $\\vec{c}$!'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Trong $\\mathbf{V}_E^3$, với $\\vec{c} \\neq \\vec{0}$, từ đẳng thức $\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c}$ ta luôn suy ra được $\\vec{a} = \\vec{b}$.',
        isTrue: false,
        hint: 'Chuyển vế về $(\\vec{a} - \\vec{b}) \\wedge \\vec{c} = \\vec{0}$: khi nào tích có hướng của hai vectơ bằng $\\vec{0}$?',
        explain: 'Mệnh đề SAI! Ta chỉ suy ra $(\\vec{a} - \\vec{b})$ cùng phương với $\\vec{c}$ (chưa chắc bằng $\\vec{0}$). Muốn kết luận $\\vec{a} = \\vec{b}$ cần thêm điều kiện như $\\vec{a} \\cdot \\vec{c} = \\vec{b} \\cdot \\vec{c}$.'
      }
    }
  ],
  quizTip: 'Nhớ 3 chìa khóa §2.1: (1) Trực giao $\\iff \\vec{a} \\cdot \\vec{b} = 0$, đồng phẳng trong $\\mathbf{V}_E^3 \\iff (\\vec{a}, \\vec{b}, \\vec{c}) = 0$; (2) Hoán vị vòng quanh giữ nguyên dấu $(\\vec{a}, \\vec{b}, \\vec{c})$, đổi chỗ 2 vectơ thì đổi dấu; (3) Tích có hướng/hỗn hợp chỉ dùng trong $\\mathbf{V}_E^3$ và KHÔNG được giản ước hai vế!'
};

window.AfinApp.SELF_STUDY['2.2'] = {
  goal: 'Hiểu đúng bản chất không gian Ơclit $\\mathbf{E}^n$ = không gian afin thực + tích vô hướng, nắm cấu trúc Ơclit cảm sinh trên m-phẳng và phân biệt dứt khoát $\\mathbf{A}^n$ với $\\mathbf{E}^n$.',
  estMinutes: 5,
  units: [
    {
      id: '2.2-u1',
      title: 'Định nghĩa Không gian Ơclit $\\mathbf{E}^n$',
      coachGuide: 'Định nghĩa $\\mathbf{E}^n$ cực gọn nhưng chứa 2 từ khóa bắt buộc: phải là không gian afin <strong>thực</strong> (trên $\\mathbf{R}$) và có không gian vectơ liên kết là không gian vectơ Ơclit $\\mathbf{V}_E^n$ hữu hạn chiều. Đề trắc nghiệm lý thuyết rất hay gài bẫy trường số phức $\\mathbf{C}$ hoặc bỏ điều kiện xác định dương.',
      blockIndices: [0],
      visualId: 'vis-2.2-u1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Trang bị tích vô hướng khác chính tắc trên $\\mathbf{R}^2$',
        prompt: 'Trên không gian vectơ $\\mathbf{R}^2$, xét $f(\\vec{a}, \\vec{b}) = 2a_1b_1 + 3a_2b_2$. Chứng minh $(\\mathbf{R}^2, f)$ tạo nên một không gian Ơclit $\\mathbf{E}^2$ và tính độ dài $\\vec{u} = (1, 1)$ theo tích vô hướng này.',
        steps: [
          {
            math: '$f(\\vec{a}, \\vec{b}) = 2a_1b_1 + 3a_2b_2 = f(\\vec{b}, \\vec{a})$, đồng thời dễ kiểm tra tính phân phối và thuần nhất theo $\\lambda \\in \\mathbf{R}$.',
            why: 'Thỏa mãn 3 tiên đề đầu tiên của tích vô hướng thực.'
          },
          {
            math: '$f(\\vec{a}, \\vec{a}) = 2a_1^2 + 3a_2^2 \\ge 0$, và dấu "$=$" xảy ra $\\iff a_1 = a_2 = 0 \\iff \\vec{a} = \\vec{0}$.',
            why: 'Thỏa mãn tiên đề xác định dương nên $(\\mathbf{R}^2, f)$ là $\\mathbf{V}_E^2$, kéo theo không gian afin $\\mathbf{R}^2$ trở thành một $\\mathbf{E}^2$.'
          },
          {
            math: 'Độ dài $\\vec{u} = (1, 1)$ là $|\\vec{u}| = \\sqrt{f(\\vec{u}, \\vec{u})} = \\sqrt{2 \\cdot 1^2 + 3 \\cdot 1^2} = \\sqrt{5}$.',
            why: 'Một không gian afin có thể trang bị nhiều tích vô hướng khác nhau để tạo nên các không gian Ơclit khác nhau!'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Theo định nghĩa SGK, một không gian afin trên trường số phức $\\mathbf{C}$ liên kết với một không gian vectơ hữu hạn chiều cũng là một không gian Ơclit $\\mathbf{E}^n$.',
        isTrue: false,
        hint: 'Hãy kiểm tra lại trường vô hướng của không gian vectơ Ơclit $\\mathbf{V}_E^n$ trong định nghĩa.',
        explain: 'Mệnh đề SAI! Không gian Ơclit $\\mathbf{E}^n$ bắt buộc là không gian afin <strong>thực</strong> (trên trường $\\mathbf{R}$) liên kết với không gian vectơ Ơclit hữu hạn chiều $\\mathbf{V}_E^n$.'
      }
    },
    {
      id: '2.2-u2',
      title: 'Các mô hình chuẩn & Phẳng con cảm sinh',
      coachGuide: 'Điểm thú vị nhất của mục này là tính "thừa kế": cắt lấy bất kỳ một $m$-phẳng $\\alpha$ nào trong $\\mathbf{E}^n$ (kể cả không đi qua gốc $O$), tích vô hướng của $\\overline{\\mathbf{E}^n}$ thu hẹp xuống $\\vec{\\alpha}$ tự động biến $\\alpha$ thành một không gian Ơclit $\\mathbf{E}^m$ thực thụ.',
      blockIndices: [1],
      visualId: 'vis-2.2-u2',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Không gian Ơclit con trên 2-phẳng trong $\\mathbf{E}^4$',
        prompt: 'Trong mô hình số học $\\mathbf{E}^4$ ($\\mathbf{R}^4$ với tích vô hướng chính tắc), xét $2$-phẳng $\\alpha$ qua $A(1, 0, 0, 0)$ có phương sinh bởi $\\vec{u} = (1, 1, 0, 0)$ và $\\vec{v} = (0, 0, 1, 1)$. Hỏi $\\alpha$ là không gian Ơclit mấy chiều và góc giữa $\\vec{u}, \\vec{v}$ trong $\\alpha$ bằng bao nhiêu?',
        steps: [
          {
            math: 'Hai vectơ $\\vec{u}, \\vec{v}$ độc lập tuyến tính nên $\\dim \\vec{\\alpha} = 2$. Với tích vô hướng cảm sinh, $\\alpha$ là một không gian Ơclit $2$-chiều ($\\mathbf{E}^2$).',
            why: 'Mọi $m$-phẳng trong $\\mathbf{E}^n$ đều là một $\\mathbf{E}^m$, bất kể có đi qua gốc tọa độ hay không.'
          },
          {
            math: 'Tính tích vô hướng cảm sinh: $\\vec{u} \\cdot \\vec{v} = 1 \\cdot 0 + 1 \\cdot 0 + 0 \\cdot 1 + 0 \\cdot 1 = 0$.',
            why: 'Tích vô hướng cảm sinh trên $\\vec{\\alpha}$ lấy đúng công thức tích vô hướng của $\\overline{\\mathbf{E}^4}$.'
          },
          {
            math: 'Vậy $\\vec{u} \\perp \\vec{v}$, tức góc giữa $\\vec{u}$ và $\\vec{v}$ trong không gian Ơclit con $\\alpha$ bằng $90^\\circ$ ($\\frac{\\pi}{2}$).',
            why: 'Nhờ cấu trúc cảm sinh, ta đo được góc và độ dài ngay bên trong từng $m$-phẳng con.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong không gian Ơclit $\\mathbf{E}^5$, xét một $3$-phẳng $\\alpha$ bất kỳ. Khẳng định nào sau đây ĐÚNG?',
        options: [
          '$\\alpha$ chỉ là một không gian afin $3$-chiều, không có cấu trúc Ơclit.',
          '$\\alpha$ là một không gian Ơclit $3$-chiều với tích vô hướng cảm sinh từ $\\overline{\\mathbf{E}^5}$.',
          '$\\alpha$ là một không gian Ơclit $2$-chiều vì $5 - 3 = 2$.',
          '$\\alpha$ chỉ trở thành không gian Ơclit khi $\\alpha$ đi qua gốc tọa độ $O$.'
        ],
        answerIndex: 1,
        hint: 'Số chiều của phẳng con $\\alpha$ chính là số chiều của không gian Ơclit cảm sinh trên nó, không phụ thuộc vị trí của $\\alpha$.',
        explain: 'Mọi $m$-phẳng $\\alpha$ trong $\\mathbf{E}^n$ đều là một không gian Ơclit $m$-chiều liên kết với không gian vectơ Ơclit $\\vec{\\alpha}_E$ (không cần đi qua $O$).'
      }
    },
    {
      id: '2.2-u3',
      title: 'Phân biệt rành mạch $\\mathbf{A}^n$ và $\\mathbf{E}^n$',
      coachGuide: 'Hãy bấm nút chuyển đổi ở khung minh họa bên dưới để thấy rõ "phép màu" khi bật tích vô hướng: hình bình hành trở thành hình vuông, elip phân biệt được với đường tròn. Trong trắc nghiệm, luôn đọc kỹ đề cho $\\mathbf{A}^n$ hay $\\mathbf{E}^n$ để lọc ngay các khái niệm hợp lệ!',
      blockIndices: [2],
      visualId: 'vis-2.2',
      workedExample: {
        title: 'Ví dụ phân loại nhanh: Khái niệm nào sống được trong $\\mathbf{A}^2$, khái niệm nào cần $\\mathbf{E}^2$?',
        prompt: 'Cho 4 khái niệm: (1) Trọng tâm $G$ của $\\triangle ABC$; (2) Tỉ số đơn $(ABC)$ của 3 điểm thẳng hàng; (3) Trực tâm $H$ của $\\triangle ABC$; (4) Đường trung trực đoạn $AB$. Phân loại chúng vào $\\mathbf{A}^2$ và $\\mathbf{E}^2$.',
        steps: [
          {
            math: '(1) Trọng tâm $G = \\frac{1}{3}A + \\frac{1}{3}B + \\frac{1}{3}C$ và (2) tỉ số đơn $(ABC)$ chỉ dùng phép tổ hợp điểm/vectơ $\\Rightarrow$ tồn tại trong <strong>cả $\\mathbf{A}^2$ và $\\mathbf{E}^2$</strong>.',
            why: 'Mọi khái niệm afin đều được thừa kế nguyên vẹn sang $\\mathbf{E}^n$.'
          },
          {
            math: '(3) Trực tâm $H$ (giao 3 đường cao) và (4) đường trung trực đều cần quan hệ vuông góc ($\\vec{a}\\cdot\\vec{b}=0$) $\\Rightarrow$ <strong>chỉ tồn tại trong $\\mathbf{E}^2$</strong>.',
            why: 'Không gian $\\mathbf{A}^2$ thuần túy không có khái niệm góc hay vuông góc.'
          },
          {
            math: 'Kết luận mẹo thi: $\\mathbf{E}^n$ dùng được toàn bộ định lí Chương I (Ménélaus, Céva, tâm tỉ cự), nhưng $\\mathbf{A}^n$ cấm dùng độ dài, góc, Pitago!',
            why: 'Nhớ chiều kế thừa một chiều: tính chất của $\\mathbf{A}^n \\subset$ tính chất của $\\mathbf{E}^n$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Tính chất nào sau đây có nghĩa và đúng trong <strong>mọi</strong> không gian afin thực $\\mathbf{A}^n$ (chưa trang bị tích vô hướng)?',
        options: [
          'Định lí Pitago trong tam giác vuông $ABC$: $BC^2 = AB^2 + AC^2$.',
          'Qua điểm $A$ có duy nhất một phẳng bù vuông góc với phẳng $\\beta$.',
          'Ba đường trung tuyến của một tam giác đồng quy tại trọng tâm $G$.',
          'Đường tròn là tập hợp các điểm cách đều tâm $I$ một khoảng $R$.'
        ],
        answerIndex: 2,
        hint: 'Loại ngay các đáp án có nhắc tới "vuông", "góc", "khoảng cách", "độ dài".',
        explain: 'Trung điểm, trung tuyến và trọng tâm là các khái niệm thuần afin (chỉ dùng tâm tỉ cự và tỉ số đơn), nên đúng trong mọi $\\mathbf{A}^n$. Ba đáp án còn lại đòi hỏi tích vô hướng của $\\mathbf{E}^n$.'
      }
    }
  ],
  quizTip: 'Ghi nhớ 3 điểm chốt §2.2: (1) $\\mathbf{E}^n$ là không gian afin <strong>thực</strong> + không gian vectơ Ơclit $\\mathbf{V}_E^n$; (2) Mọi $m$-phẳng trong $\\mathbf{E}^n$ tự động là một $\\mathbf{E}^m$; (3) $\\mathbf{E}^n$ kế thừa mọi định lí afin của Chương I, còn $\\mathbf{A}^n$ hoàn toàn không có độ dài, góc hay vuông góc!'
};

window.AfinApp.SELF_STUDY['2.3'] = {
  goal: 'Thành thạo mục tiêu trực chuẩn, tính chất ma trận chuyển trực giao C, công thức tọa độ khoảng cách d(M,N) và biết dùng ma trận Gram khi mục tiêu không trực chuẩn.',
  estMinutes: 6,
  units: [
    {
      id: '2.3-u1',
      title: 'Mục tiêu trực chuẩn & Ma trận trực giao',
      coachGuide: 'Mục tiêu trực chuẩn có các vectơ cơ sở dài bằng $1$ và đôi một vuông góc ($\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$). Khi chuyển giữa hai mục tiêu trực chuẩn, ma trận chuyển $C$ luôn là ma trận trực giao: $C^{-1} = C^*$ và $\\det C = \\pm 1$ — đây là câu hỏi lý thuyết xuất hiện gần như mọi đề thi!',
      blockIndices: [0],
      visualId: 'vis-2.3-u1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Kiểm tra mục tiêu trực chuẩn & Đổi tọa độ',
        prompt: 'Trong $\\mathbf{E}^2$, cho mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\vec{e}_2\\}$ và mục tiêu mới $\\{O\'; \\vec{e}\'_1, \\vec{e}\'_2\\}$ với $O\'(1, 2)$, $\\vec{e}\'_1 = (\\frac{3}{5}, \\frac{4}{5})$, $\\vec{e}\'_2 = (-\\frac{4}{5}, \\frac{3}{5})$. Kiểm tra tính trực chuẩn và tìm tọa độ cũ của $M$ có tọa độ mới $(5, 0)$.',
        steps: [
          {
            math: 'Lập ma trận chuyển (theo hàng) $C = \\begin{pmatrix} 3/5 & 4/5 \\\\ -4/5 & 3/5 \\end{pmatrix}$. Tính $C C^* = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I_2$.',
            why: 'Vì $C$ trực giao ($CC^* = I_2$) nên $\\{\\vec{e}\'_1, \\vec{e}\'_2\\}$ là cơ sở trực chuẩn.'
          },
          {
            math: 'Công thức đổi tọa độ: $[x] = C^* [x\'] + [a_0]$ với $C^* = \\begin{pmatrix} 3/5 & -4/5 \\\\ 4/5 & 3/5 \\end{pmatrix}$ và $[a_0] = \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix}$.',
            why: 'Ghi nhớ quy ước SGK: hàng của $C$ là tọa độ $\\vec{e}\'_i$, nên trong công thức cột $[x]$ phải dùng chuyển vị $C^*$.'
          },
          {
            math: 'Thay $[x\'] = \\begin{pmatrix} 5 \\\\ 0 \\end{pmatrix}$: $[x] = \\begin{pmatrix} 3/5 & -4/5 \\\\ 4/5 & 3/5 \\end{pmatrix}\\begin{pmatrix} 5 \\\\ 0 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} + \\begin{pmatrix} 1 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 6 \\end{pmatrix}$.',
            why: 'Kiểm tra nhanh bằng hình học: $\\overrightarrow{OM} = \\overrightarrow{OO\'} + 5\\vec{e}\'_1 = (1, 2) + (3, 4) = (4, 6)$, khớp hoàn toàn!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Nếu $C$ là ma trận chuyển giữa hai mục tiêu trực chuẩn trong $\\mathbf{E}^n$, tính chất nào sau đây <strong>LUÔN ĐÚNG</strong>?',
        options: [
          '$C^{-1} = C^*$ và $\\det C = \\pm 1$',
          '$C^2 = I$ và $\\det C = 1$',
          '$C$ luôn là ma trận đối xứng ($C^* = C$)',
          '$\\det C$ luôn dương ($\\det C = +1$)'
        ],
        answerIndex: 0,
        hint: 'Từ $C C^* = I$, hãy rút ra $C^{-1}$ và lấy định thức hai vế.',
        explain: 'Ma trận chuyển giữa hai mục tiêu trực chuẩn là ma trận trực giao: $C C^* = I \\Rightarrow C^{-1} = C^*$ và $(\\det C)^2 = 1 \\Rightarrow \\det C = \\pm 1$ (có thể bằng $-1$ nếu đổi hướng mục tiêu).'
      }
    },
    {
      id: '2.3-u2',
      title: 'Khoảng cách d(M, N) & Biểu thức tọa độ',
      coachGuide: 'Trong mục tiêu trực chuẩn, mọi công thức quen thuộc thời phổ thông (khoảng cách, tích vô hướng, có hướng, hỗn hợp) đều giữ nguyên dạng đẹp nhất. Hãy trượt góc giữa $\\vec{e}_1, \\vec{e}_2$ ở hình minh họa để thấy chỉ tại đúng $90^\\circ$ thì công thức $\\sqrt{x^2 + y^2}$ mới trùng khớp khoảng cách thật!',
      blockIndices: [1],
      visualId: 'vis-2.3',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Tính khoảng cách & Kiểm tra điểm nằm trên đoạn thẳng',
        prompt: 'Trong $\\mathbf{E}^3$ với mục tiêu trực chuẩn, cho $M(1, 2, -1)$, $N(3, 0, 1)$, $P(2, 1, 0)$. Tính $d(M, N)$ và dùng tiên đề mêtric kiểm tra $P$ có thuộc đoạn thẳng $MN$ không.',
        steps: [
          {
            math: '$d(M, N) = \\sqrt{(3 - 1)^2 + (0 - 2)^2 + (1 - (-1))^2} = \\sqrt{4 + 4 + 4} = 2\\sqrt{3}$.',
            why: 'Áp dụng trực tiếp công thức tọa độ $d(M, N) = \\sqrt{\\sum (y_i - x_i)^2}$ vì mục tiêu đã trực chuẩn.'
          },
          {
            math: '$d(M, P) = \\sqrt{(2 - 1)^2 + (1 - 2)^2 + (0 + 1)^2} = \\sqrt{3}$, và $d(P, N) = \\sqrt{(3 - 2)^2 + (0 - 1)^2 + (1 - 0)^2} = \\sqrt{3}$.',
            why: 'Tính hai khoảng cách thành phần để đối chiếu với bất đẳng thức tam giác.'
          },
          {
            math: 'Vì $d(M, P) + d(P, N) = \\sqrt{3} + \\sqrt{3} = 2\\sqrt{3} = d(M, N)$ nên $P$ thuộc đoạn thẳng $MN$ (chính là trung điểm $MN$).',
            why: 'Dấu "$=$" trong bất đẳng thức tam giác xảy ra khi và chỉ khi $P$ nằm trên đoạn $MN$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, khoảng cách giữa hai điểm $M(1, -2, 3, 0)$ và $N(2, 0, 1, 2)$ bằng bao nhiêu?',
        options: ['$\\sqrt{11}$', '$\\sqrt{13}$', '$\\sqrt{15}$', '$4$'],
        answerIndex: 1,
        hint: 'Tính hiệu từng cặp tọa độ $(y_i - x_i)$, bình phương rồi cộng lại dưới dấu căn.',
        explain: 'Ta có $\\overrightarrow{MN} = (1, 2, -2, 2)$, suy ra $d(M, N) = \\sqrt{1^2 + 2^2 + (-2)^2 + 2^2} = \\sqrt{1 + 4 + 4 + 4} = \\sqrt{13}$.'
      }
    },
    {
      id: '2.3-u3',
      title: 'Ma trận Gram & Bẫy không trực chuẩn',
      coachGuide: 'Khi cơ sở không trực chuẩn, ma trận Gram $G = [\\vec{e}_i \\cdot \\vec{e}_j]$ đóng vai trò "bộ chỉnh méo" để tính tích vô hướng $\\vec{u}\\cdot\\vec{v} = [u]^* G [v]$. Nhớ dấu hiệu nhận biết cực đẹp: hệ vectơ độc lập tuyến tính $\\iff \\det G > 0$.',
      blockIndices: [2, 3],
      visualId: 'vis-2.3-u3',
      workedExample: {
        title: 'Ví dụ tính toán: Tính độ dài bằng ma trận Gram khi mục tiêu KHÔNG trực chuẩn',
        prompt: 'Trong $\\mathbf{E}^2$, xét mục tiêu afin $\\{O; \\vec{e}_1, \\vec{e}_2\\}$ có $|\\vec{e}_1| = |\\vec{e}_2| = 1$ và $(\\widehat{\\vec{e}_1, \\vec{e}_2}) = 60^\\circ$. Tính độ dài vectơ $\\vec{u}$ có tọa độ $(2, 1)$ trong mục tiêu này.',
        steps: [
          {
            math: 'Lập ma trận Gram: $g_{11} = g_{22} = 1$, $g_{12} = g_{21} = 1 \\cdot 1 \\cdot \\cos 60^\\circ = \\frac{1}{2} \\Rightarrow G = \\begin{pmatrix} 1 & 1/2 \\\\ 1/2 & 1 \\end{pmatrix}$.',
            why: 'Vì góc là $60^\\circ \\neq 90^\\circ$ nên mục tiêu không trực chuẩn, tuyệt đối không dùng $\\sqrt{2^2 + 1^2}$!'
          },
          {
            math: 'Tính $\\vec{u}^2 = [u]^* G [u] = \\begin{pmatrix} 2 & 1 \\end{pmatrix}\\begin{pmatrix} 1 & 1/2 \\\\ 1/2 & 1 \\end{pmatrix}\\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} = 1 \\cdot 2^2 + 2 \\cdot \\frac{1}{2} \\cdot 2 \\cdot 1 + 1 \\cdot 1^2 = 7$.',
            why: 'Mở rộng tường minh: $(2\\vec{e}_1 + \\vec{e}_2)^2 = 4\\vec{e}_1^2 + 4\\vec{e}_1\\cdot\\vec{e}_2 + \\vec{e}_2^2 = 4 + 2 + 1 = 7$.'
          },
          {
            math: 'Suy ra $|\\vec{u}| = \\sqrt{7}$ (khác hẳn đáp án bẫy $\\sqrt{5}$).',
            why: 'Trong trắc nghiệm, đáp án $\\sqrt{5}$ luôn được đặt sẵn để bẫy người quên kiểm tra tính trực chuẩn!'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Trong $\\mathbf{V}_E^n$, hệ $n$ vectơ $\\{\\vec{a}_1, \\dots, \\vec{a}_n\\}$ độc lập tuyến tính khi và chỉ khi định thức ma trận Gram $G = [\\vec{a}_i \\cdot \\vec{a}_j]$ thỏa mãn $\\det G > 0$.',
        isTrue: true,
        hint: 'Nhớ phân tích $G = A A^*$ với $A$ là ma trận chuyển từ một cơ sở trực chuẩn sang $\\{\\vec{a}_i\\}$.',
        explain: 'Mệnh đề ĐÚNG! Vì $G = A A^*$ nên $\\det G = (\\det A)^2 \\ge 0$; hệ $\\{\\vec{a}_i\\}$ độc lập tuyến tính $\\iff \\det A \\neq 0 \\iff \\det G > 0$.'
      }
    }
  ],
  quizTip: 'Chốt nhanh §2.3 trước khi làm đề: (1) Đổi mục tiêu trực chuẩn $\\Rightarrow C$ trực giao ($C^{-1}=C^*, \\det C = \\pm 1$); (2) Công thức $\\sqrt{\\sum (y_i-x_i)^2}$ và $\\sum a_i b_i$ CHỈ đúng khi mục tiêu trực chuẩn; (3) Mục tiêu không trực chuẩn phải dùng ma trận Gram $[u]^* G [v]$, và hệ độc lập tuyến tính $\\iff \\det G > 0$.'
};

window.AfinApp.SELF_STUDY['2.4'] = {
  goal: 'Phân biệt chính xác vuông góc với bù vuông góc trong $\\mathbf{E}^n$, nắm định lí đường vuông góc chung, thành thạo tính khoảng cách điểm – siêu phẳng và giải bài toán khoảng cách trong $\\mathbf{E}^4$.',
  estMinutes: 8,
  units: [
    {
      id: '2.4-u1',
      title: 'Vuông góc, Bù vuông góc & Hình chiếu',
      coachGuide: 'Khác với phổ thông, trong $\\mathbf{E}^n$ hai phẳng vuông góc đòi hỏi <strong>mọi</strong> vectơ của phẳng này đều trực giao mọi vectơ của phẳng kia; nếu thêm $\\dim\\alpha + \\dim\\beta = n$ thì chúng <strong>bù vuông góc</strong> và luôn cắt nhau tại đúng 1 điểm. Trượt điểm $M$ trên hình minh họa để cảm nhận vì sao hình chiếu vuông góc $A\'$ luôn là điểm gần $A$ nhất!',
      blockIndices: [0, 1],
      visualId: 'vis-2.4',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Lập phẳng bù vuông góc & tìm hình chiếu A\'',
        prompt: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho mặt phẳng $\\beta: x_1 + 2x_2 - 2x_3 + 9 = 0$ và điểm $A(2, 1, 2)$. Tìm phẳng $\\alpha$ qua $A$ bù vuông góc với $\\beta$, hình chiếu $A\'$ và $d(A, \\beta)$.',
        steps: [
          {
            math: 'Vì $\\dim\\beta = 2$ nên phẳng bù vuông góc $\\alpha$ có $\\dim\\alpha = 3 - 2 = 1$ (đường thẳng), vectơ chỉ phương chính là pháp tuyến $\\vec{n} = (1, 2, -2)$ của $\\beta$.',
            why: 'Điều kiện bù vuông góc: $\\vec{\\alpha} = \\vec{\\beta}^\\perp$ và $\\dim\\alpha + \\dim\\beta = 3$.'
          },
          {
            math: 'PT tham số của $\\alpha$ qua $A(2, 1, 2)$: $x_1 = 2 + t,\\; x_2 = 1 + 2t,\\; x_3 = 2 - 2t$. Thay vào $\\beta$: $(2 + t) + 2(1 + 2t) - 2(2 - 2t) + 9 = 0 \\iff 9t + 9 = 0 \\iff t = -1$.',
            why: 'Giao điểm duy nhất $A\' = \\alpha \\cap \\beta$ chính là hình chiếu vuông góc của $A$ lên $\\beta$.'
          },
          {
            math: 'Với $t = -1$ ta được $A\'(1, -1, 4)$, suy ra $\\overrightarrow{AA\'} = (-1, -2, 2)$ và $d(A, \\beta) = d(A, A\') = \\sqrt{1 + 4 + 4} = 3$.',
            why: 'Theo Định lí 2 (Pitago), $d(A, A\')$ là khoảng cách nhỏ nhất từ $A$ đến mọi điểm trên $\\beta$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^4$, cho một đường thẳng $\\alpha$ ($\\dim\\alpha = 1$). Phẳng $\\beta$ bù vuông góc với $\\alpha$ có số chiều và số điểm chung với $\\alpha$ là bao nhiêu?',
        options: [
          '$\\dim\\beta = 3$, có đúng $1$ điểm chung duy nhất',
          '$\\dim\\beta = 3$, có thể song song không có điểm chung',
          '$\\dim\\beta = 2$, có đúng $1$ điểm chung duy nhất',
          '$\\dim\\beta = 1$, có không quá $1$ điểm chung'
        ],
        answerIndex: 0,
        hint: 'Nhớ 2 tính chất vàng của cặp bù vuông góc: $\\dim\\alpha + \\dim\\beta = n$ và giao của chúng không bao giờ rỗng.',
        explain: 'Trong $\\mathbf{E}^4$, phẳng bù vuông góc với đường thẳng ($\\dim = 1$) phải là siêu phẳng ($\\dim\\beta = 4 - 1 = 3$), và theo Định lí 1 hai phẳng bù vuông góc luôn có đúng $1$ điểm chung duy nhất.'
      }
    },
    {
      id: '2.4-u2',
      title: 'Đường vuông góc chung hai phẳng chéo nhau',
      coachGuide: 'Điều kiện để hai phẳng có <strong>duy nhất</strong> một đường vuông góc chung rất chặt: chúng phải <strong>chéo nhau hoàn toàn</strong> (vừa không có điểm chung $\\alpha \\cap \\beta = \\varnothing$, vừa không có phương chung $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$). Nếu chỉ thiếu điều kiện thứ hai (ví dụ song song), sẽ có vô số đường vuông góc chung!',
      blockIndices: [2],
      visualId: 'vis-2.4-u2',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Phân tích vectơ tìm đường vuông góc chung',
        prompt: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), xét $\\Delta_1$ qua $M_1(0, 0, 0)$, chỉ phương $\\vec{a}_1 = (1, 0, 0)$ và $\\Delta_2$ qua $M_2(0, 0, 3)$, chỉ phương $\\vec{a}_2 = (0, 1, 0)$. Kiểm tra tính chéo nhau hoàn toàn và tìm đường vuông góc chung.',
        steps: [
          {
            math: '$\\vec{a}_1, \\vec{a}_2$ độc lập tuyến tính $\\Rightarrow \\vec{\\Delta}_1 \\cap \\vec{\\Delta}_2 = \\{\\vec{0}\\}$; hơn nữa $x_3 = 0$ trên $\\Delta_1$ còn $x_3 = 3$ trên $\\Delta_2 \\Rightarrow \\Delta_1 \\cap \\Delta_2 = \\varnothing$.',
            why: 'Thỏa mãn đủ hai điều kiện của "chéo nhau hoàn toàn" nên tồn tại duy nhất đường vuông góc chung.'
          },
          {
            math: 'Bù trực giao $\\vec{\\gamma} = (\\vec{\\Delta}_1 + \\vec{\\Delta}_2)^\\perp = \\operatorname{span}\\{(0, 0, 1)\\}$. Phân tích $\\overrightarrow{M_1M_2} = (0, 0, 3) = \\vec{0} + \\vec{0} + (0, 0, 3)$.',
            why: 'Dùng đúng phép phân tích trực giao $\\overline{\\mathbf{E}^3} = \\vec{\\Delta}_1 \\oplus \\vec{\\Delta}_2 \\oplus \\vec{\\gamma}$ trong chứng minh Định lí.'
          },
          {
            math: 'Hai giao điểm là $I(0, 0, 0) \\in \\Delta_1$ và $J(0, 0, 3) \\in \\Delta_2$; đường vuông góc chung là trục $Ox_3$ và $d(\\Delta_1, \\Delta_2) = d(I, J) = 3$.',
            why: 'Khoảng cách giữa hai phẳng chéo nhau hoàn toàn luôn bằng độ dài đoạn vuông góc chung $IJ$.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Trong $\\mathbf{E}^n$, hai phẳng bất kỳ không có điểm chung ($\\alpha \\cap \\beta = \\varnothing$) thì luôn có <strong>duy nhất</strong> một đường vuông góc chung.',
        isTrue: false,
        hint: 'Thử nghĩ đến hai đường thẳng song song trong $\\mathbf{E}^2$ hoặc hai mặt phẳng song song trong $\\mathbf{E}^3$: chúng có bao nhiêu đường vuông góc chung?',
        explain: 'Mệnh đề SAI! Nếu $\\alpha \\cap \\beta = \\varnothing$ nhưng $\\vec{\\alpha} \\cap \\vec{\\beta} \\neq \\{\\vec{0}\\}$ (như hai phẳng song song) thì có <strong>vô số</strong> đường vuông góc chung. Cần điều kiện chéo nhau hoàn toàn ($\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$) mới có tính duy nhất.'
      }
    },
    {
      id: '2.4-u3',
      title: 'Công thức khoảng cách điểm – siêu phẳng & $\\mathbf{E}^3$',
      coachGuide: 'Công thức $d(I, \\alpha) = \\frac{|\\sum a_i x_i^0 + a_0|}{\\sqrt{\\sum a_i^2}}$ tổng quát hóa hoàn hảo công thức điểm – mặt phẳng ở phổ thông sang mọi chiều $n$, nhưng nhớ 2 điều kiện: $\\alpha$ phải là <strong>siêu phẳng</strong> ($1$ phương trình) và mục tiêu phải <strong>trực chuẩn</strong>.',
      blockIndices: [3],
      visualId: 'vis-2.4-u3',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Khoảng cách từ điểm đến siêu phẳng trong $\\mathbf{E}^4$',
        prompt: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, tính khoảng cách từ điểm $I(1, -1, 2, 0)$ đến siêu phẳng $\\alpha: 2x_1 - x_2 + 2x_3 - 4x_4 + 3 = 0$.',
        steps: [
          {
            math: 'Vectơ pháp tuyến của $\\alpha$ là $\\vec{n} = (2, -1, 2, -4)$, có độ dài $|\\vec{n}| = \\sqrt{2^2 + (-1)^2 + 2^2 + (-4)^2} = \\sqrt{25} = 5$.',
            why: 'Mẫu số trong công thức khoảng cách chính là độ dài vectơ pháp tuyến của siêu phẳng.'
          },
          {
            math: 'Thế tọa độ $I(1, -1, 2, 0)$ vào vế trái của $\\alpha$: $|2(1) - (-1) + 2(2) - 4(0) + 3| = |2 + 1 + 4 + 3| = 10$.',
            why: 'Đừng quên chuyển toàn bộ phương trình về một vế bằng $0$ và giữ dấu trị tuyệt đối!'
          },
          {
            math: 'Vậy $d(I, \\alpha) = \\frac{10}{5} = 2$.',
            why: 'Áp dụng tương tự trong $\\mathbf{E}^n$ bất kỳ khi đối tượng là siêu phẳng.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), khoảng cách từ điểm $M(1, 0, 2)$ đến mặt phẳng $\\alpha: 2x_1 - 2x_2 + x_3 + 5 = 0$ bằng bao nhiêu?',
        options: ['$1$', '$2$', '$3$', '$\\frac{5}{3}$'],
        answerIndex: 2,
        hint: 'Tính tử số $|2x_1 - 2x_2 + x_3 + 5|$ tại $M$ và chia cho $|\\vec{n}| = \\sqrt{2^2 + (-2)^2 + 1^2}$.',
        explain: 'Ta có $d(M, \\alpha) = \\frac{|2(1) - 2(0) + 1(2) + 5|}{\\sqrt{4 + 4 + 1}} = \\frac{9}{3} = 3$.'
      }
    },
    {
      id: '2.4-u4',
      title: 'Chiến thuật trong $\\mathbf{E}^4$ & Định thức Gram',
      coachGuide: 'Khi tính khoảng cách từ điểm đến $2$-phẳng trong $\\mathbf{E}^4$ (không phải siêu phẳng!), ta không dùng được công thức $1$ phương trình mà phải lập phẳng bù vuông góc $\\beta$ đi qua điểm đó (hoặc dùng công thức định thức Gram). Hãy bấm từng bước ví dụ SGK kinh điển bên dưới để thuộc nằm lòng quy trình 6 bước này!',
      blockIndices: [4, 5],
      visualId: 'vis-2.4-u4',
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^4$, cặp phẳng nào sau đây có thể <strong>bù vuông góc</strong> với nhau và cắt nhau tại đúng $1$ điểm duy nhất?',
        options: [
          'Hai đường thẳng vuông góc với nhau',
          'Hai $2$-phẳng có hai không gian phương trực giao với nhau',
          'Hai siêu phẳng có hai vectơ pháp tuyến vuông góc',
          'Một $2$-phẳng và một đường thẳng vuông góc với nhau'
        ],
        answerIndex: 1,
        hint: 'Kiểm tra tổng số chiều $\\dim\\alpha + \\dim\\beta$ phải đúng bằng $n = 4$!',
        explain: 'Chỉ cặp hai $2$-phẳng trực giao có tổng số chiều $2 + 2 = 4 = n$ nên chúng bù vuông góc và cắt nhau tại đúng $1$ điểm duy nhất (điều không bao giờ xảy ra trong $\\mathbf{E}^3$!).'
      }
    }
  ],
  quizTip: 'Ghi nhớ 3 bẫy vàng §2.4: (1) Vuông góc chỉ cần $\\vec{\\alpha} \\perp \\vec{\\beta}$ (không quá 1 điểm chung), còn <strong>bù vuông góc</strong> cần thêm $\\dim\\alpha + \\dim\\beta = n$ (đúng 1 điểm chung); (2) Duy nhất đường vuông góc chung cần <strong>chéo nhau hoàn toàn</strong> ($\\alpha \\cap \\beta = \\varnothing$ và $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$); (3) Ở $\\mathbf{E}^4$, tính $d(M, 2\\text{-phẳng})$ bằng cách lập $2$-phẳng bù vuông góc hoặc dùng công thức Gram.'
};

window.AfinApp.SELF_STUDY['2.5'] = {
  goal: 'Phân biệt rạch ròi 4 công thức tính góc trong $\\mathbf{E}^n$ (miền giá trị, dấu trị tuyệt đối và sin vs cos) để giải nhanh trắc nghiệm trong $\\mathbf{E}^3$ và $\\mathbf{E}^4$ không bao giờ nhầm.',
  estMinutes: 5,
  units: [
    {
      id: '2.5-u1',
      title: 'Góc giữa 2 vectơ & Góc giữa 2 đường thẳng',
      coachGuide: 'Điểm khác biệt sống còn giữa góc của 2 <strong>vectơ</strong> và góc của 2 <strong>đường thẳng</strong> nằm đúng ở cặp dấu gạch đứng $|\\vec{a}\\cdot\\vec{b}|$: hai vectơ có thể tạo góc tù trong $[0, \\pi]$ (không lấy trị tuyệt đối), còn hai đường thẳng luôn lấy góc nhọn/vuông trong $[0, \\frac{\\pi}{2}]$ nên <strong>bắt buộc có trị tuyệt đối</strong>!',
      blockIndices: [0],
      visualId: 'vis-2.5-u1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Khác biệt giữa góc 2 vectơ và góc 2 đường thẳng',
        prompt: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho hai đường thẳng $\\Delta, \\Delta\'$ có vectơ chỉ phương $\\vec{a} = (1, 1, 0)$ và $\\vec{b} = (-1, 0, 1)$. Tính góc $(\\widehat{\\vec{a}, \\vec{b}})$ và góc $(\\widehat{\\Delta, \\Delta\'})$.',
        steps: [
          {
            math: 'Tính $\\vec{a} \\cdot \\vec{b} = 1(-1) + 1(0) + 0(1) = -1$, $|\\vec{a}| = \\sqrt{2}$, $|\\vec{b}| = \\sqrt{2}$.',
            why: 'Cả hai công thức đều dùng chung tích vô hướng và tích hai độ dài.'
          },
          {
            math: 'Góc hai <strong>vectơ</strong> (không trị tuyệt đối): $\\cos(\\widehat{\\vec{a}, \\vec{b}}) = \\frac{-1}{\\sqrt{2} \\cdot \\sqrt{2}} = -\\frac{1}{2} \\Rightarrow (\\widehat{\\vec{a}, \\vec{b}}) = \\frac{2\\pi}{3}$ ($120^\\circ$).',
            why: 'Góc giữa hai vectơ thuộc $[0, \\pi]$ nên giữ nguyên dấu âm.'
          },
          {
            math: 'Góc hai <strong>đường thẳng</strong> (có trị tuyệt đối): $\\cos(\\widehat{\\Delta, \\Delta\'}) = \\frac{|-1|}{\\sqrt{2} \\cdot \\sqrt{2}} = \\frac{1}{2} \\Rightarrow (\\widehat{\\Delta, \\Delta\'}) = \\frac{\\pi}{3}$ ($60^\\circ$).',
            why: 'Nếu đổi $\\vec{b}$ thành $-\\vec{b}$ thì đường thẳng $\\Delta\'$ không đổi, nên phải lấy trị tuyệt đối để góc luôn nằm trong $[0, \\frac{\\pi}{2}]$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^4$ (mục tiêu trực chuẩn), hai đường thẳng $\\Delta_1, \\Delta_2$ có vectơ chỉ phương $\\vec{a} = (1, 0, -1, 0)$ và $\\vec{b} = (0, 1, 1, 0)$. Góc giữa $\\Delta_1$ và $\\Delta_2$ bằng:',
        options: ['$\\frac{\\pi}{6}$ ($30^\\circ$)', '$\\frac{\\pi}{3}$ ($60^\\circ$)', '$\\frac{2\\pi}{3}$ ($120^\\circ$)', '$\\frac{\\pi}{2}$ ($90^\\circ$)'],
        answerIndex: 1,
        hint: 'Tính $\\cos\\varphi = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}||\\vec{b}|}$ và chú ý góc hai đường thẳng không bao giờ là góc tù!',
        explain: 'Ta có $\\vec{a}\\cdot\\vec{b} = -1$, $|\\vec{a}| = |\\vec{b}| = \\sqrt{2}$, nên $\\cos\\varphi = \\frac{|-1|}{2} = \\frac{1}{2} \\Rightarrow \\varphi = \\frac{\\pi}{3}$ ($60^\\circ$). Đáp án $120^\\circ$ là bẫy quên lấy trị tuyệt đối!'
      }
    },
    {
      id: '2.5-u2',
      title: 'Góc đường thẳng – siêu phẳng (Tại sao dùng SIN?)',
      coachGuide: 'Đường thẳng $d$ đi kèm chỉ phương $\\vec{u}$, còn siêu phẳng $\\beta$ đi kèm pháp tuyến $\\vec{n}$ (vuông góc với $\\beta$). Hãy kéo thanh trượt $\\theta$ bên dưới để nhìn tận mắt $\\theta + \\varphi = 90^\\circ \\Rightarrow \\sin\\theta = \\cos\\varphi = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|}$, từ đó hết hẳn chuyện nhầm sin với cos!',
      blockIndices: [1],
      visualId: 'vis-2.5',
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho đường thẳng $d$ có vectơ chỉ phương $\\vec{u} = (1, 0, 0)$ và mặt phẳng $\\beta: x_1 + \\sqrt{3}x_2 - 2 = 0$. Góc $\\theta$ giữa $d$ và $\\beta$ bằng:',
        options: ['$30^\\circ$ ($\\frac{\\pi}{6}$)', '$45^\\circ$ ($\\frac{\\pi}{4}$)', '$60^\\circ$ ($\\frac{\\pi}{3}$)', '$90^\\circ$ ($\\frac{\\pi}{2}$)'],
        answerIndex: 0,
        hint: 'Đọc pháp tuyến $\\vec{n} = (1, \\sqrt{3}, 0)$ và nhớ công thức đường thẳng – siêu phẳng dùng $\\sin\\theta$, không phải $\\cos\\theta$!',
        explain: 'Ta có $\\vec{n} = (1, \\sqrt{3}, 0)$, $|\\vec{n}| = 2$, $|\\vec{u}| = 1$, suy ra $\\sin\\theta = \\frac{|1|}{1 \\cdot 2} = \\frac{1}{2} \\Rightarrow \\theta = 30^\\circ$ ($\\frac{\\pi}{6}$). Dùng nhầm $\\cos$ sẽ chọn sai $60^\\circ$!'
      }
    },
    {
      id: '2.5-u3',
      title: 'Góc hai siêu phẳng & Tổng hợp bẫy sin/cos',
      coachGuide: 'Mẹo nhớ bất bại cho mọi câu trắc nghiệm góc: hai đối tượng <strong>cùng loại</strong> (đường thẳng – đường thẳng, hoặc siêu phẳng – siêu phẳng) đều dùng <strong>$\\cos$</strong>; hai đối tượng <strong>khác loại</strong> (đường thẳng – siêu phẳng) thì đổi sang <strong>$\\sin$</strong>. Xem ngay ví dụ góc hai siêu phẳng trong $\\mathbf{E}^4$ bên dưới!',
      blockIndices: [2],
      visualId: 'vis-2.5-u3',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Góc giữa hai siêu phẳng trong $\\mathbf{E}^4$',
        prompt: 'Trong $\\mathbf{E}^4$ với mục tiêu trực chuẩn, tính góc $\\varphi$ giữa hai siêu phẳng $\\alpha: x_1 + x_2 + x_3 + x_4 = 0$ và $\\beta: x_1 + x_2 - x_3 + x_4 - 7 = 0$.',
        steps: [
          {
            math: 'Đọc hai vectơ pháp tuyến: $\\vec{n}_1 = (1, 1, 1, 1)$ và $\\vec{n}_2 = (1, 1, -1, 1)$.',
            why: 'Hằng số tự do $-7$ chỉ dịch chuyển siêu phẳng song song, không làm thay đổi góc.'
          },
          {
            math: 'Tính $\\vec{n}_1 \\cdot \\vec{n}_2 = 1 + 1 - 1 + 1 = 2$, $|\\vec{n}_1| = \\sqrt{4} = 2$, $|\\vec{n}_2| = \\sqrt{4} = 2$.',
            why: 'Mục tiêu đã trực chuẩn nên tính tích vô hướng theo tổng tích tọa độ tương ứng.'
          },
          {
            math: 'Áp dụng công thức <strong>côsin</strong>: $\\cos\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| |\\vec{n}_2|} = \\frac{2}{2 \\cdot 2} = \\frac{1}{2} \\Rightarrow \\varphi = \\frac{\\pi}{3}$ ($60^\\circ$).',
            why: 'Hai siêu phẳng là hai đối tượng cùng loại nên dùng $\\cos\\varphi$, và $\\varphi \\in [0, \\frac{\\pi}{2}]$.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Trong $\\mathbf{E}^n$, góc $\\varphi$ giữa hai siêu phẳng có vectơ pháp tuyến $\\vec{n}_1, \\vec{n}_2$ được tính bằng công thức $\\sin\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| |\\vec{n}_2|}$.',
        isTrue: false,
        hint: 'Hai siêu phẳng là hai đối tượng cùng loại hay khác loại? Góc giữa hai đường thẳng vuông góc với chúng dùng $\\sin$ hay $\\cos$?',
        explain: 'Mệnh đề SAI! Góc giữa hai siêu phẳng được định nghĩa là góc giữa hai pháp tuyến nên dùng <strong>$\\cos\\varphi = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1| |\\vec{n}_2|}$</strong>. Chỉ góc giữa đường thẳng và siêu phẳng mới dùng $\\sin$.'
      }
    }
  ],
  quizTip: 'Bùa hộ mệnh §2.5: (1) Cùng loại (2 đường thẳng / 2 siêu phẳng) $\\Rightarrow \\cos\\varphi = \\frac{|\\vec{u}\\cdot\\vec{v}|}{|\\vec{u}||\\vec{v}|} \\in [0, \\frac{\\pi}{2}]$; (2) Khác loại (đường thẳng & siêu phẳng) $\\Rightarrow \\sin\\theta = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}||\\vec{n}|} \\in [0, \\frac{\\pi}{2}]$; (3) Riêng 2 vectơ thì KHÔNG lấy trị tuyệt đối và góc thuộc $[0, \\pi]$.'
};

window.AfinApp.SELF_STUDY['2.6'] = {
  goal: 'Nắm chắc định lí hai chiều đẳng cự $\\iff$ bảo toàn khoảng cách, nhận diện nhanh phép dời hình loại 1/2 từ ma trận A và phân biệt chuẩn xác cả 4 dạng phép dời hình trong $\\mathbf{E}^2$.',
  estMinutes: 8,
  units: [
    {
      id: '2.6-u1',
      title: 'Ánh xạ đẳng cự & Định lí bảo toàn khoảng cách',
      coachGuide: 'Điều kỳ diệu của Định lí hai chiều là bạn <strong>không cần</strong> giả thiết trước $f$ là ánh xạ afin: chỉ cần $f$ bảo toàn khoảng cách mọi cặp điểm $d(f(M), f(N)) = d(M, N)$, tính tuyến tính trực giao của $\\varphi$ sẽ tự động xuất hiện! Đây là câu hỏi Đúng/Sai rất hay ra trong đề lý thuyết.',
      blockIndices: [0, 1],
      visualId: 'vis-2.6-u1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Kiểm tra ánh xạ bảo toàn khoảng cách trong $\\mathbf{E}^2$',
        prompt: 'Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), xét ánh xạ $f(x_1, x_2) = (x_2 + 3,\\; -x_1 + 1)$. Chứng minh $f$ bảo toàn khoảng cách và xác định ánh xạ trực giao liên kết $\\varphi$.',
        steps: [
          {
            math: 'Lấy hai điểm bất kỳ $M(x_1, x_2)$, $N(y_1, y_2)$ có ảnh $M\'(x_2 + 3, -x_1 + 1)$ và $N\'(y_2 + 3, -y_1 + 1)$.',
            why: 'Kiểm tra trực tiếp điều kiện $d(M\', N\') = d(M, N)$ cho cặp điểm tổng quát.'
          },
          {
            math: '$d^2(M\', N\') = (y_2 - x_2)^2 + (-y_1 + x_1)^2 = (y_1 - x_1)^2 + (y_2 - x_2)^2 = d^2(M, N)$.',
            why: 'Hằng số tịnh tiến $(3, 1)$ tự triệt tiêu khi trừ tọa độ, còn phần tuyến tính bảo toàn tổng bình phương.'
          },
          {
            math: 'Theo Định lí hai chiều, $f$ là một phép dời hình trong $\\mathscr{D}^2$ với ánh xạ trực giao liên kết $\\varphi(u_1, u_2) = (u_2, -u_1)$.',
            why: 'Mọi ánh xạ đẳng cự từ $\\mathbf{E}^n$ vào chính nó đều là song ánh (phép dời hình).'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Một ánh xạ bất kỳ $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ thỏa mãn $d(f(M), f(N)) = d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$ thì <strong>tự động</strong> là một phép biến đổi afin (không cần giả thiết trước $f$ là ánh xạ afin).',
        isTrue: true,
        hint: 'Nhớ chiều đảo ($\\Leftarrow$) của Định lí cơ bản: bảo toàn khoảng cách $\\Rightarrow$ bảo toàn tích vô hướng $\\Rightarrow \\varphi$ tự động tuyến tính!',
        explain: 'Mệnh đề ĐÚNG! Từ bảo toàn khoảng cách suy ra $\\varphi(\\vec{u}) \\cdot \\varphi(\\vec{v}) = \\vec{u} \\cdot \\vec{v}$ trên toàn $\\overline{\\mathbf{E}^n}$, do đó $\\varphi$ tự động là phép biến đổi tuyến tính trực giao và $f$ là phép dời hình (thuộc $\\mathscr{D}^n \\subset \\mathscr{A}^n$).'
      }
    },
    {
      id: '2.6-u2',
      title: 'Phương trình phép dời hình loại 1 & loại 2',
      coachGuide: 'Trong mục tiêu trực chuẩn, muốn kiểm tra $[x\'] = A[x] + [b]$ có phải phép dời hình không, chỉ cần kiểm tra $A$ có trực giao ($A^*A = I$) hay không. Sau đó tính $\\det A$: bằng $+1$ là <strong>loại 1 (thuận)</strong>, bằng $-1$ là <strong>loại 2 (nghịch)</strong>.',
      blockIndices: [2],
      visualId: 'vis-2.6-u2',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Nhận biết phép dời hình & phân loại theo det A',
        prompt: 'Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), xét $f: \\begin{cases} x\'_1 = \\frac{3}{5}x_1 + \\frac{4}{5}x_2 - 2 \\\\ x\'_2 = \\frac{4}{5}x_1 - \\frac{3}{5}x_2 + 1 \\end{cases}$. Hỏi $f$ có phải là phép dời hình không? Nếu có, thuộc loại 1 hay loại 2?',
        steps: [
          {
            math: 'Lập ma trận $A = \\begin{pmatrix} 3/5 & 4/5 \\\\ 4/5 & -3/5 \\end{pmatrix}$. Hai vectơ cột có độ dài $\\sqrt{\\frac{9}{25} + \\frac{16}{25}} = 1$ và tích vô hướng $\\frac{12}{25} - \\frac{12}{25} = 0$.',
            why: 'Mẹo nhanh kiểm tra $A^*A = I$: các cột của $A$ phải có độ dài bằng $1$ và đôi một trực giao.'
          },
          {
            math: 'Do $A^*A = I_2$ nên $A$ trực giao, suy ra $f$ là một phép dời hình.',
            why: 'Vectơ $[b] = (-2, 1)^*$ tùy ý không ảnh hưởng đến tính đẳng cự.'
          },
          {
            math: 'Tính $\\det A = \\left(\\frac{3}{5}\\right)\\left(-\\frac{3}{5}\\right) - \\left(\\frac{4}{5}\\right)^2 = -\\frac{9}{25} - \\frac{16}{25} = -1 \\Rightarrow f$ là <strong>phép dời hình loại 2</strong> (nghịch).',
            why: '$\\det A = +1$ giữ hướng (loại 1), còn $\\det A = -1$ đổi hướng (loại 2).'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^n$ với mục tiêu trực chuẩn, phép biến đổi $[x\'] = A[x] + [b]$ là <strong>phép dời hình loại 1 (thuận)</strong> khi và chỉ khi:',
        options: [
          '$A^*A = I$ và $\\det A = +1$',
          '$A^*A = I$ và $\\det A = -1$',
          '$\\det A = +1$ (không cần điều kiện $A^*A = I$)',
          '$A = I$ và $[b] \\neq [0]$'
        ],
        answerIndex: 0,
        hint: 'Phép dời hình trước hết đòi hỏi $A$ là ma trận trực giao; sau đó mới xét dấu của $\\det A$.',
        explain: 'Phải có ĐỒNG THỜI $A^*A = I$ (để là phép dời hình) và $\\det A = +1$ (để là loại 1/thuận). Nếu chỉ có $\\det A = +1$ thì có thể là phép trượt/co giãn afin bảo toàn diện tích nhưng không bảo toàn độ dài!'
      }
    },
    {
      id: '2.6-u3',
      title: 'Phân loại 4 dạng phép dời hình trong $\\mathbf{E}^2$',
      coachGuide: 'Trong $\\mathbf{E}^2$ chỉ có đúng <strong>4 dạng</strong> phép dời hình, phân biệt cực nhanh bằng 2 bước: (1) dấu $\\det A$ và (2) số điểm kép! Hãy bấm lần lượt 4 nút ở mô phỏng bên dưới để quan sát hướng đỉnh $A \\to B \\to C$ và số điểm kép của từng dạng.',
      blockIndices: [3],
      visualId: 'vis-2.6',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Phân biệt Đối xứng trục và Đối xứng trượt bằng điểm kép',
        prompt: 'Trong $\\mathbf{E}^2$, so sánh $f_1: \\begin{cases} x\'_1 = x_1 \\\\ x\'_2 = -x_2 + 4 \\end{cases}$ và $f_2: \\begin{cases} x\'_1 = x_1 + 3 \\\\ x\'_2 = -x_2 + 4 \\end{cases}$ bằng cách giải phương trình điểm kép.',
        steps: [
          {
            math: 'Cả hai đều có ma trận $A = \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$ với $\\det A = -1$ (loại 2).',
            why: 'Với $\\det A = -1$ trong $\\mathbf{E}^2$, chỉ có 2 khả năng: đối xứng trục hoặc đối xứng trượt.'
          },
          {
            math: 'Điểm kép của $f_1$: $\\begin{cases} x_1 = x_1 \\\\ x_2 = -x_2 + 4 \\end{cases} \\iff x_2 = 2$ ($x_1$ tùy ý) $\\Rightarrow f_1$ là <strong>phép đối xứng trục</strong> qua đường thẳng $x_2 = 2$.',
            why: 'Tập điểm kép là cả một đường thẳng chính là dấu hiệu duy nhất của đối xứng trục.'
          },
          {
            math: 'Điểm kép của $f_2$: $\\begin{cases} x_1 = x_1 + 3 \\\\ x_2 = -x_2 + 4 \\end{cases}$ vô nghiệm ($0 = 3$) $\\Rightarrow f_2$ là <strong>phép đối xứng trượt</strong> (trục $x_2 = 2$, vectơ trượt $(3, 0)$).',
            why: 'Không có điểm kép ở loại 2 chắc chắn là đối xứng trượt!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^2$, dạng phép dời hình nào luôn có <strong>đúng một điểm kép duy nhất</strong>?',
        options: [
          'Phép tịnh tiến theo vectơ $\\vec{b} \\neq \\vec{0}$',
          'Phép quay với góc quay $0 < \\varphi \\le \\pi$',
          'Phép đối xứng trục',
          'Phép đối xứng trượt'
        ],
        answerIndex: 1,
        hint: 'Xét định thức $\\det(I - A)$ của phương trình điểm kép $(I - A)[x] = [b]$.',
        explain: 'Với phép quay góc $0 < \\varphi \\le \\pi$, ta có $\\det(I - A) = 2(1 - \\cos\\varphi) \\neq 0$, nên hệ tìm điểm kép luôn có đúng $1$ nghiệm duy nhất chính là tâm quay $I$.'
      }
    },
    {
      id: '2.6-u4',
      title: 'Nhận dạng phép dời hình & Bẫy đối xứng trượt',
      coachGuide: 'Hãy xem từng bước bài toán nhận dạng phép quay có tâm $I \\neq O$ trong SGK bên dưới — đừng quên bước giải $[x] = A[x] + [b]$! Với loại 2 ($\\det A = -1$), tuyệt đối không kết luận vội là đối xứng trục trước khi thử giải điểm kép.',
      blockIndices: [4, 5],
      visualId: 'vis-2.6-u4',
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), phép dời hình $\\begin{cases} x\'_1 = -x_1 + 2 \\\\ x\'_2 = x_2 + 5 \\end{cases}$ thuộc dạng nào sau đây?',
        options: [
          'Phép đối xứng trục qua đường thẳng $x_1 = 1$',
          'Phép quay tâm $(1, 5)$ một góc $180^\\circ$',
          'Phép đối xứng trượt (trục $x_1 = 1$, vectơ tịnh tiến $(0, 5)$)',
          'Phép tịnh tiến theo vectơ $(2, 5)$'
        ],
        answerIndex: 2,
        hint: 'Tính $\\det A$ rồi đặt $x\'_1 = x_1,\\; x\'_2 = x_2$ để xem hệ điểm kép có nghiệm không.',
        explain: 'Ta có $A = \\operatorname{diag}(-1, 1)$ nên $\\det A = -1$ (loại 2). Hệ điểm kép $\\begin{cases} x_1 = -x_1 + 2 \\\\ x_2 = x_2 + 5 \\end{cases}$ vô nghiệm (do $0 = 5$), suy ra đây là <strong>phép đối xứng trượt</strong> qua trục $x_1 = 1$ kết hợp tịnh tiến theo $(0, 5)$!'
      }
    }
  ],
  quizTip: 'Sơ đồ 2 giây nhận dạng phép dời hình trong $\\mathbf{E}^2$: Kiểm tra $A^*A = I$ trước! Sau đó: (1) $\\det A = +1$: nếu $A = I$ là Tịnh tiến, nếu $A \\neq I$ là Phép quay (giải $[x] = A[x] + [b]$ ra tâm quay); (2) $\\det A = -1$: giải điểm kép — có đường thẳng điểm kép là Đối xứng trục, vô nghiệm là Đối xứng trượt!'
};

window.AfinApp.SELF_STUDY['2.7'] = {
  goal: 'Hiểu đúng quan hệ ngược giữa bao hàm nhóm ($\\mathscr{D}^n \\subset \\mathscr{A}^n$) và bao hàm hình học, đồng thời biết áp dụng và kiểm tra điều kiện an toàn của phương pháp hình tương đương afin.',
  estMinutes: 6,
  units: [
    {
      id: '2.7-u1',
      title: 'Hình học Ơclit & Quan hệ với Hình học afin',
      coachGuide: 'Đây là nguyên lí Chương trình Erlangen cực kỳ quan trọng: nhóm biến đổi càng <strong>nhỏ</strong> thì càng giữ được <strong>nhiều</strong> bất biến (hình học càng phong phú). Do $\\mathscr{D}^n \\subset \\mathscr{A}^n$ nên <strong>Hình học afin là một bộ phận của Hình học Ơclit</strong> — cẩn thận kẻo đảo ngược chiều trong câu hỏi trắc nghiệm!',
      blockIndices: [0],
      visualId: 'vis-2.7-u1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Tương đương afin vs Bằng nhau (tương đương Ơclit)',
        prompt: 'Trong $\\mathbf{E}^2$, xét tam giác $ABC$ vuông cân có cạnh góc vuông bằng $1$ và tam giác $A\'B\'C\'$ đều có cạnh bằng $2$. Chúng có tương đương afin không? Có bằng nhau không?',
        steps: [
          {
            math: 'Xét nhóm $\\mathscr{A}^2$: vì $A, B, C$ và $A\', B\', C\'$ đều là bộ 3 điểm độc lập, tồn tại phép afin $f \\in \\mathscr{A}^2$ biến $A, B, C \\mapsto A\', B\', C\'$. Vậy chúng <strong>tương đương afin</strong>.',
            why: 'Mọi cặp tam giác trong $\\mathbf{A}^2$ đều tương đương afin với nhau.'
          },
          {
            math: 'Xét nhóm $\\mathscr{D}^2$: phép dời hình phải bảo toàn độ dài và góc, nhưng $AB = 1 \\neq 2 = A\'B\'$ và $\\widehat{A} = 90^\\circ \\neq 60^\\circ$.',
            why: 'Độ dài và góc là các bất biến của $\\mathscr{D}^2$ (bất biến Ơclit).'
          },
          {
            math: 'Kết luận: Hai tam giác <strong>không bằng nhau</strong> (không tương đương Ơclit). Hai hình bằng nhau thì chắc chắn tương đương afin, nhưng chiều ngược lại thì sai.',
            why: 'Vì $\\mathscr{D}^2 \\subset \\mathscr{A}^2$, lớp tương đương afin rộng hơn lớp các hình bằng nhau.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Vì $\\mathscr{D}^n \\subset \\mathscr{A}^n$ nên Hình học Ơclit là một bộ phận của Hình học afin (mọi bất biến Ơclit đều là bất biến afin).',
        isTrue: false,
        hint: 'Độ dài đoạn thẳng là bất biến Ơclit — nó có bất biến qua mọi phép biến đổi afin không?',
        explain: 'Mệnh đề SAI! Chiều bao hàm hình học <strong>ngược</strong> với chiều bao hàm nhóm: $\\mathscr{D}^n \\subset \\mathscr{A}^n$ kéo theo <strong>Hình học afin $\\subset$ Hình học Ơclit</strong> (mọi bất biến afin đều là bất biến Ơclit, còn độ dài hay góc chỉ có trong hình học Ơclit).'
      }
    },
    {
      id: '2.7-u2',
      title: 'Phương pháp hình tương đương afin',
      coachGuide: 'Ý tưởng "đi đường tắt" thiên tài: thay vì vật lộn trên tam giác thường hay hình bình hành méo, ta dùng phép afin biến nó về tam giác đều, hình vuông hoặc đường tròn để tận dụng phép quay/đối xứng của hình học Ơclit! Kéo thanh trượt bên dưới để thấy trọng tâm $G$ và 3 trung tuyến giữ nguyên vị trí tương đối khi biến hình.',
      blockIndices: [1],
      visualId: 'vis-2.7',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Chứng minh tính chất đường chéo hình bình hành',
        prompt: 'Dùng phương pháp hình tương đương afin, chứng minh trong mọi hình bình hành $ABCD$, hai đường chéo $AC$ và $BD$ cắt nhau tại trung điểm $I$ của mỗi đường.',
        steps: [
          {
            math: 'Kiểm tra tính afin: "hình bình hành" (cặp cạnh song song), "giao điểm" và "trung điểm" (tỉ số đơn $-1$) đều là các khái niệm thuần afin.',
            why: 'Bước kiểm tra bắt buộc! Chỉ khi toàn bộ giả thiết và kết luận là bất biến afin mới được phép chuyển hình.'
          },
          {
            math: 'Chọn hình vuông $A_1B_1C_1D_1 \\subset \\mathbf{E}^2$. Tồn tại phép afin $f$ biến $A, B, D \\mapsto A_1, B_1, D_1$; do bảo toàn song song nên $f(C) = C_1$, tức $f(ABCD) = A_1B_1C_1D_1$.',
            why: 'Mọi hình bình hành đều tương đương afin với hình vuông.'
          },
          {
            math: 'Trong hình vuông $A_1B_1C_1D_1$, hai đường chéo cắt nhau tại tâm $I_1$ (trung điểm mỗi đường). Tác động $f^{-1}$ suy ra $I = f^{-1}(I_1)$ là trung điểm của cả $AC$ và $BD$.',
            why: 'Phép nghịch đảo $f^{-1} \\in \\mathscr{A}^2$ bảo toàn nguyên vẹn giao điểm và trung điểm!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Để chứng minh một tính chất <strong>afin</strong> của một đường elip $(E)$ bất kỳ bằng phương pháp hình tương đương afin, ta có thể đưa $(E)$ về hình đặc biệt nào sau đây trong $\\mathbf{E}^2$?',
        options: ['Đường tròn đơn vị', 'Đường parabol', 'Đường hypebol', 'Cặp đường thẳng cắt nhau'],
        answerIndex: 0,
        hint: 'Trong phân loại afin đường bậc hai ở Chương I, đường tròn có phương trình chuẩn tắc $x_1^2 + x_2^2 = 1$ thuộc cùng lớp với đường nào?',
        explain: 'Mọi elip đều có dạng chuẩn tắc afin $x_1^2 + x_2^2 = 1$, nên mọi elip đều tương đương afin với đường tròn! Parabol, hypebol và 2 đường cắt nhau thuộc các lớp afin khác.'
      }
    },
    {
      id: '2.7-u3',
      title: 'Ví dụ trọng tâm SGK & Bẫy chọn nhầm tính chất',
      coachGuide: 'Hãy xem từng bước lời giải tuyệt đẹp bằng phép quay $120^\\circ$ của SGK bên dưới, rồi đọc kỹ hộp bẫy thi: chỉ cần đề bài lọt vào MỘT từ khóa Ơclit (đường cao, trực tâm, phân giác, góc vuông, đường tròn ngoại tiếp) là tuyệt đối <strong>cấm</strong> dùng phương pháp tương đương afin!',
      blockIndices: [2, 3],
      visualId: 'vis-2.7-u3',
      check: {
        type: 'mcq',
        question: 'Bài toán nào sau đây <strong>KHÔNG ĐƯỢC PHÉP</strong> dùng phương pháp đưa tam giác thường thành tam giác đều để chứng minh?',
        options: [
          'Chứng minh ba đường trung tuyến của $\\triangle ABC$ đồng quy tại trọng tâm $G$.',
          'Chứng minh $\\triangle ABC$ và $\\triangle A\'B\'C\'$ (với $(BCA\') = (CAB\') = (ABC\') = \\frac{4}{3}$) có cùng trọng tâm.',
          'Chứng minh ba đường cao của $\\triangle ABC$ đồng quy tại trực tâm $H$.',
          'Chứng minh vectơ nối trung điểm $M$ của $AB$ và $N$ của $AC$ thỏa mãn $\\overrightarrow{MN} = \\frac{1}{2}\\overrightarrow{BC}$.'
        ],
        answerIndex: 2,
        hint: 'Tìm bài toán có chứa yếu tố vuông góc hoặc độ dài không song song!',
        explain: '"Đường cao" và "trực tâm" gắn với quan hệ vuông góc — đây không phải bất biến afin, nên phép afin không biến đường cao của tam giác thường thành đường cao của tam giác đều!'
      }
    }
  ],
  quizTip: 'Chốt gọn §2.7: (1) $\\mathscr{D}^n \\subset \\mathscr{A}^n \\implies$ Hình học afin $\\subset$ Hình học Ơclit; (2) Bốn cặp tương đương afin kinh điển: $\\triangle \\sim \\triangle$ đều, hình bình hành $\\sim$ hình vuông, tứ diện $\\sim$ tứ diện đều, elip $\\sim$ đường tròn; (3) Chỉ dùng hình tương đương afin khi 100% giả thiết & kết luận là tính chất afin (CẤM dùng cho trực tâm, phân giác, góc vuông!).'
};

window.AfinApp.SELF_STUDY['2.8'] = {
  goal: 'Nắm vững phép đồng dạng tỉ số k, phân biệt rành mạch 3 cấp độ bất biến của chuỗi $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$ và biết kiểm tra nhanh phương trình đồng dạng mà không nhầm k với $k^2$.',
  estMinutes: 6,
  units: [
    {
      id: '2.8-u1',
      title: 'Phép đồng dạng tỉ số k & Tính afin của $\\mathscr{S}^n$',
      coachGuide: 'Cũng giống phép dời hình, chỉ cần $d(M\', N\') = k\\,d(M, N)$ ($k > 0$) thì $f$ <strong>tự động</strong> là phép biến đổi afin! Điểm dễ mất điểm nhất trong trắc nghiệm là phân biệt bậc: độ dài nhân $k$ ($|\\varphi(\\vec{x})| = k|\\vec{x}|$), còn tích vô hướng và ma trận $B^*B$ nhân <strong>$k^2$</strong>!',
      blockIndices: [0, 1],
      visualId: 'vis-2.8-u1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Tính tỉ số phép hợp thành và phép nghịch đảo trong $\\mathscr{S}^n$',
        prompt: 'Cho hai phép đồng dạng $f, g \\in \\mathscr{S}^2$ có tỉ số lần lượt là $k_1 = 3$ và $k_2 = \\frac{1}{2}$, và đoạn thẳng $AB$ có độ dài $4$. Tính độ dài ảnh của $AB$ qua $g \\circ f$ và qua $f^{-1}$.',
        steps: [
          {
            math: 'Phép hợp thành $g \\circ f$ là phép đồng dạng có tỉ số $k = k_2 \\cdot k_1 = \\frac{1}{2} \\cdot 3 = \\frac{3}{2}$.',
            why: 'Khi tác động liên tiếp hai phép đồng dạng, tỉ số đồng dạng nhân với nhau.'
          },
          {
            math: 'Độ dài ảnh của $AB$ qua $g \\circ f$ là $d((g \\circ f)(A), (g \\circ f)(B)) = \\frac{3}{2} \\cdot 4 = 6$.',
            why: 'Mọi khoảng cách đều được nhân đúng bằng tỉ số đồng dạng.'
          },
          {
            math: 'Phép nghịch đảo $f^{-1}$ có tỉ số $\\frac{1}{k_1} = \\frac{1}{3}$, nên độ dài ảnh của $AB$ qua $f^{-1}$ là $\\frac{1}{3} \\cdot 4 = \\frac{4}{3}$.',
            why: 'Đó là lí do $\\mathscr{S}^n$ đóng dưới phép hợp thành và nghịch đảo, lập thành một nhóm!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Cho phép đồng dạng $f: \\mathbf{E}^n \\to \\mathbf{E}^n$ có tỉ số $k = 3$ ($d(M\', N\') = 3\\,d(M, N)$). Nếu $\\varphi$ là ánh xạ tuyến tính liên kết của $f$, thì với mọi $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$ ta có:',
        options: [
          '$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = 3\\,(\\vec{x} \\cdot \\vec{y})$',
          '$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = 9\\,(\\vec{x} \\cdot \\vec{y})$',
          '$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = \\sqrt{3}\\,(\\vec{x} \\cdot \\vec{y})$',
          '$\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = \\vec{x} \\cdot \\vec{y}$'
        ],
        answerIndex: 1,
        hint: 'Độ dài $|\\varphi(\\vec{x})| = 3|\\vec{x}|$, suy ra bình phương $\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{x}) = ?$',
        explain: 'Vì độ dài nhân $k = 3$ nên tích vô hướng nhân $k^2 = 9$: $\\varphi(\\vec{x}) \\cdot \\varphi(\\vec{y}) = 9\\,(\\vec{x} \\cdot \\vec{y})$ (tương ứng $B^*B = 9I$). Đừng nhầm với $3$!'
      }
    },
    {
      id: '2.8-u2',
      title: 'Chuỗi $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n$ & 3 cấp độ bất biến',
      coachGuide: 'Hãy bấm lần lượt 3 nút $D^2, S^2, A^2$ ở mô phỏng bên dưới để thấy số phận của một hình vuông qua 3 tầng hình học. Mẹo lọc câu hỏi trắc nghiệm: nếu chỉ cần <strong>góc</strong>, <strong>vuông góc</strong>, hoặc <strong>tỉ số độ dài</strong> thì thuộc Hình học đồng dạng; nếu chốt con số <strong>độ dài/diện tích/bán kính cụ thể</strong> thì thuộc Hình học Ơclit!',
      blockIndices: [2],
      visualId: 'vis-2.8',
      workedExample: {
        title: 'Ví dụ phân loại nhanh: Xếp đúng cấp độ bất biến rộng nhất (Afin / Đồng dạng / Ơclit)',
        prompt: 'Xếp 3 tính chất sau vào cấp độ hình học rộng nhất mà nó bất biến: (a) "$ABCD$ là hình bình hành"; (b) "$\\triangle ABC$ vuông cân"; (c) "Đường tròn có diện tích $4\\pi$".',
        steps: [
          {
            math: '(a) Hình bình hành chỉ cần các cặp cạnh song song $\\Rightarrow$ bất biến của <strong>Hình học afin ($\\mathscr{A}^2$)</strong>.',
            why: 'Vì $\\mathscr{D}^2 \\subset \\mathscr{S}^2 \\subset \\mathscr{A}^2$, tính chất này cũng bất biến ở đồng dạng và Ơclit, nhưng cấp rộng nhất là Afin.'
          },
          {
            math: '(b) Tam giác vuông cân cần góc $90^\\circ$ và tỉ số hai cạnh góc vuông bằng $1$ (không cố định độ dài) $\\Rightarrow$ bất biến của <strong>Hình học đồng dạng ($\\mathscr{S}^2$)</strong>.',
            why: 'Phép afin làm méo góc $90^\\circ$, còn phép đồng dạng phóng to/thu nhỏ vẫn giữ nguyên tam giác vuông cân.'
          },
          {
            math: '(c) Diện tích bằng $4\\pi$ cố định bán kính $R = 2$ $\\Rightarrow$ chỉ bất biến trong <strong>Hình học Ơclit ($\\mathscr{D}^2$)</strong>.',
            why: 'Phép đồng dạng tỉ số $k \\neq 1$ nhân diện tích lên $k^2$ lần, phá vỡ giá trị $4\\pi$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Tính chất nào sau đây là bất biến của <strong>Hình học đồng dạng ($\\mathscr{S}^2$)</strong> nhưng <strong>KHÔNG</strong> phải bất biến của Hình học afin ($\\mathscr{A}^2$)?',
        options: [
          'Ba điểm thẳng hàng và tỉ số đơn $(ABC)$',
          'Diện tích của một tam giác bằng $10$',
          'Tính vuông góc giữa hai đường thẳng và số đo góc',
          'Tâm đối xứng của một hình bình hành'
        ],
        answerIndex: 2,
        hint: 'Loại đáp án quá yếu (afin đã bảo toàn rồi) và đáp án quá mạnh (chỉ phép dời hình $k = 1$ mới giữ được).',
        explain: 'Phép đồng dạng bảo toàn góc và tính vuông góc (nhờ $\\cos\\varphi$ rút gọn mất $k^2$), nhưng phép afin tổng quát thì không. Diện tích bằng $10$ chỉ bất biến dưới $\\mathscr{D}^2$.'
      }
    },
    {
      id: '2.8-u3',
      title: 'Nhận diện phương trình đồng dạng & Bẫy k với $k^2$',
      coachGuide: 'Trong mục tiêu trực chuẩn, dấu hiệu nhận biết $[x\'] = B[x] + [b]$ là phép đồng dạng cực nhanh: các cột của $B$ phải <strong>đôi một trực giao</strong> VÀ <strong>cùng độ dài $k > 0$</strong> (tức $B^*B = k^2 I$). Thiếu một trong hai điều kiện là loại ngay!',
      blockIndices: [3],
      visualId: 'vis-2.8-u3',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Kiểm tra phép đồng dạng & tìm tỉ số k',
        prompt: 'Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), xét $f: \\begin{cases} x\'_1 = 3x_1 - 4x_2 + 2 \\\\ x\'_2 = 4x_1 + 3x_2 - 5 \\end{cases}$. Chứng minh $f$ là phép đồng dạng và tìm tỉ số $k$.',
        steps: [
          {
            math: 'Lập ma trận $B = \\begin{pmatrix} 3 & -4 \\\\ 4 & 3 \\end{pmatrix}$ với hai cột $\\vec{c}_1 = (3, 4)$ và $\\vec{c}_2 = (-4, 3)$.',
            why: 'Ta kiểm tra trực tiếp điều kiện $B^*B = k^2 I_2$ thông qua độ dài và tích vô hướng các cột.'
          },
          {
            math: 'Kiểm tra: $\\vec{c}_1 \\cdot \\vec{c}_2 = 3(-4) + 4(3) = 0$ (trực giao) và $|\\vec{c}_1|^2 = |\\vec{c}_2|^2 = 3^2 + 4^2 = 25 \\Rightarrow B^*B = 25 I_2$.',
            why: 'Hai cột vừa trực giao vừa có cùng độ dài nên $f$ chắc chắn là phép đồng dạng.'
          },
          {
            math: 'Từ $k^2 = 25$ ($k > 0$), suy ra tỉ số đồng dạng là $k = \\sqrt{25} = 5$ (KHÔNG phải $25$!).',
            why: 'Bẫy phổ biến nhất là quên lấy căn bậc hai của hệ số trước $I_2$ trong $B^*B = k^2 I_2$.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Trong $\\mathbf{E}^2$ với mục tiêu trực chuẩn, phép biến đổi $\\begin{cases} x\'_1 = 2x_1 + 1 \\\\ x\'_2 = 3x_2 - 2 \\end{cases}$ là một phép đồng dạng vì hai cột của ma trận $B = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$ trực giao với nhau.',
        isTrue: false,
        hint: 'Phép đồng dạng đòi hỏi các cột của $B$ thỏa mãn MẤY điều kiện?',
        explain: 'Mệnh đề SAI! Hai cột của $B$ tuy trực giao nhưng có độ dài <strong>khác nhau</strong> ($2 \\neq 3$), nên $B^*B = \\operatorname{diag}(4, 9) \\neq k^2 I_2$. Phép này co giãn lệch theo hai trục nên không bảo toàn góc!'
      }
    }
  ],
  quizTip: 'Ghi nhớ 3 ý chốt §2.8: (1) $\\mathscr{D}^n \\subset \\mathscr{S}^n \\subset \\mathscr{A}^n \\iff$ Hình học afin $\\subset$ Hình học đồng dạng $\\subset$ Hình học Ơclit; (2) Góc, vuông góc, đường tròn, tam giác đều, tỉ số đoạn thẳng thuộc Hình học đồng dạng; độ dài, diện tích, bán kính $R$ cố định thuộc Hình học Ơclit; (3) Kiểm tra phương trình đồng dạng: cột của $B$ trực giao và cùng độ dài $k$ ($B^*B = k^2 I$, nhớ lấy căn $\\sqrt{k^2} = k$!).'
};

window.AfinApp.SELF_STUDY['2.9'] = {
  goal: 'Hiểu 3 dạng chính tắc Ơclit của siêu mặt bậc hai, xác định nhanh phương chính và siêu phẳng kính chính từ ma trận đối xứng A, và nắm chắc quy trình chéo hóa trực giao trong $\\mathbf{E}^3$.',
  estMinutes: 7,
  units: [
    {
      id: '2.9-u1',
      title: '3 dạng chính tắc Ơclit của siêu mặt bậc hai',
      coachGuide: 'Khác với phân loại afin ở Chương I (hệ số chỉ còn $\\pm 1$), trong $\\mathbf{E}^n$ ta chỉ được dùng phép đổi mục tiêu <strong>trực chuẩn</strong> (không được co giãn trục!) nên các giá trị riêng $\\lambda_i$ khác $0$ giữ nguyên giá trị số. Do đó hai siêu mặt bậc hai chỉ <strong>bằng nhau</strong> khi bộ hệ số chính tắc Ơclit trùng khớp hoàn toàn!',
      blockIndices: [0],
      visualId: 'vis-2.9-u1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Tương đương afin nhưng KHÔNG bằng nhau trong $\\mathbf{E}^2$',
        prompt: 'Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), xét hai elip $(C_1): 4x_1^2 + 9x_2^2 = 36$ và $(C_2): x_1^2 + 9x_2^2 = 9$. Hỏi $(C_1)$ và $(C_2)$ có bằng nhau (tương đương Ơclit) không?',
        steps: [
          {
            math: 'Đưa $(C_1)$ về Dạng (I) ($\\sum \\lambda_i X_i^2 = 1$): chia cho $36$ được $\\frac{1}{9}x_1^2 + \\frac{1}{4}x_2^2 = 1$ (hai bán trục $a = 3, b = 2$).',
            why: 'Vế phải của Dạng (I) được chuẩn hóa bằng $1$ để so sánh trực tiếp các hệ số.'
          },
          {
            math: 'Đưa $(C_2)$ về Dạng (I): chia cho $9$ được $\\frac{1}{9}x_1^2 + 1 \\cdot x_2^2 = 1$ (hai bán trục $a = 3, b = 1$).',
            why: 'Hai đường bậc hai đều thuộc Dạng (I) với hai hệ số dương (đều là elip).'
          },
          {
            math: 'Vì bộ hệ số chính tắc $\\{\\frac{1}{9}, \\frac{1}{4}\\} \\neq \\{\\frac{1}{9}, 1\\}$ nên $(C_1)$ và $(C_2)$ <strong>không bằng nhau</strong> trong $\\mathbf{E}^2$ (dù tương đương afin!).',
            why: 'Phép dời hình bảo toàn độ dài bán trục, nên hai elip chỉ bằng nhau khi hai cặp bán trục trùng nhau.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^n$, hai siêu mặt bậc hai $(S_1)$ và $(S_2)$ <strong>bằng nhau</strong> (tương đương qua nhóm dời $\\mathscr{D}^n$) khi và chỉ khi:',
        options: [
          'Chúng có cùng hạng $r$ và cùng chỉ số quán tính dương',
          'Chúng có cùng phương trình chính tắc Ơclit (sau khi đổi thứ tự trục và chuẩn hóa)',
          'Cả hai đều có phương trình thuộc Dạng (I)',
          'Ma trận bậc hai của chúng có cùng định thức $\\det A$'
        ],
        answerIndex: 1,
        hint: 'Đáp án A chỉ là tiêu chuẩn tương đương afin; trong hình học Ơclit có giữ lại giá trị cụ thể của các giá trị riêng $\\lambda_i$ không?',
        explain: 'Hệ quả định lí phân loại Ơclit khẳng định: hai siêu mặt bậc hai bằng nhau khi và chỉ khi phương trình chính tắc Ơclit của chúng trùng nhau (các hệ số $\\lambda_i$ hoặc tỉ lệ $b_i, m$ khớp nhau sau chuẩn hóa).'
      }
    },
    {
      id: '2.9-u2',
      title: 'Phương chính & Siêu phẳng kính chính',
      coachGuide: 'Hiểu bản chất đại số cực ngắn gọn: <strong>phương chính</strong> chính là <strong>vectơ riêng</strong> của ma trận đối xứng $A$ ($A[c] = \\lambda [c]$). Hãy kéo thanh góc xoay $\\theta$ đến $45^\\circ$ ở mô phỏng bên dưới để thấy ngay: xoay trục trùng vào hai phương chính thì số hạng chữ nhật $XY$ biến mất hoàn toàn!',
      blockIndices: [1],
      visualId: 'vis-2.9',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Tìm phương chính & đường kính chính của elip xoay nghiêng',
        prompt: 'Trong $\\mathbf{E}^2$ (mục tiêu trực chuẩn), tìm các phương chính và đường kính chính của $(E): 5x_1^2 + 6x_1x_2 + 5x_2^2 - 8 = 0$.',
        steps: [
          {
            math: 'Lập ma trận bậc hai $A = \\begin{pmatrix} 5 & 3 \\\\ 3 & 5 \\end{pmatrix}$ (chú ý $a_{12} = \\frac{6}{2} = 3$) và $[a] = \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}$.',
            why: 'Luôn chia đôi hệ số của số hạng chữ nhật $2a_{12}x_1x_2$ khi viết ma trận đối xứng $A$!'
          },
          {
            math: 'Giải $\\det(A - \\lambda I) = (5 - \\lambda)^2 - 9 = 0 \\iff \\lambda_1 = 8,\\; \\lambda_2 = 2$. Vectơ riêng ứng với $\\lambda_1 = 8$ là $\\vec{c}_1 = (1, 1)$; ứng với $\\lambda_2 = 2$ là $\\vec{c}_2 = (-1, 1)$.',
            why: 'Các phương chính là vectơ riêng của $A$; vì $\\lambda_1 \\neq \\lambda_2$ nên $\\vec{c}_1 \\perp \\vec{c}_2$ tự động.'
          },
          {
            math: 'Vì $\\lambda_1, \\lambda_2 \\neq 0$, hai đường kính chính có PT $[c_i]^*(A[x] + [a]) = \\lambda_i[c_i]^*[x] = 0$: lần lượt là $x_1 + x_2 = 0$ (vuông góc $\\vec{c}_1$) và $-x_1 + x_2 = 0$ (vuông góc $\\vec{c}_2$).',
            why: 'Siêu phẳng kính chính chính là các trục/mặt phẳng đối xứng vuông góc của $(E)$, đưa $(E)$ về $8X_1^2 + 2X_2^2 = 8$.'
          }
        ]
      },
      check: {
        type: 'tf',
        question: 'Trong $\\mathbf{E}^n$, nếu $\\vec{c} \\neq \\vec{0}$ là phương chính của siêu mặt bậc hai $(S)$ ứng với giá trị riêng $\\lambda \\neq 0$, thì siêu phẳng kính liên hợp với $\\vec{c}$ luôn <strong>vuông góc</strong> với $\\vec{c}$.',
        isTrue: true,
        hint: 'Thay $A[c] = \\lambda[c]$ vào phương trình siêu phẳng kính $[c]^*(A[x] + [a]) = 0$ và đọc vectơ pháp tuyến.',
        explain: 'Mệnh đề ĐÚNG! Vì $A$ đối xứng và $A[c] = \\lambda[c]$ nên $[c]^*A[x] = (A[c])^*[x] = \\lambda[c]^*[x]$, phương trình siêu phẳng kính trở thành $\\lambda[c]^*[x] + [c]^*[a] = 0$, có vectơ pháp tuyến $\\lambda\\vec{c}$ cùng phương $\\vec{c}$!'
      }
    },
    {
      id: '2.9-u3',
      title: 'Chéo hóa trực giao trong $\\mathbf{E}^3$ & Bẫy thi',
      coachGuide: 'Hãy bấm từng bước ví dụ chéo hóa mặt trụ parabolic trong SGK bên dưới để nắm trình tự 5 bước chuẩn mực. Cẩn thận nhất ở tình huống có <strong>giá trị riêng bội</strong> (như $\\lambda = 0$ bội 2): hai vectơ riêng cùng một giá trị riêng KHÔNG tự động vuông góc, bạn bắt buộc phải chọn sao cho chúng trực giao rồi mới chuẩn hóa!',
      blockIndices: [2, 3],
      visualId: 'vis-2.9-u3',
      check: {
        type: 'mcq',
        question: 'Khi chéo hóa trực giao ma trận đối xứng $A$ cấp $3$ có giá trị riêng bội hai $\\lambda_1 = \\lambda_2 = 0$, ta tìm được hai vectơ riêng độc lập tuyến tính $\\vec{a}_1, \\vec{a}_2$ ứng với $\\lambda = 0$. Bước <strong>bắt buộc</strong> phải làm trước khi chuẩn hóa chúng thành các cột của ma trận trực giao $B$ là gì?',
        options: [
          'Chia mỗi vectơ cho $\\det A$',
          'Đảm bảo $\\vec{a}_1 \\perp \\vec{a}_2$ (trực giao hóa nếu $\\vec{a}_1 \\cdot \\vec{a}_2 \\neq 0$)',
          'Đổi dấu cả hai vectơ để tích vô hướng của chúng dương',
          'Không cần kiểm tra gì vì mọi vectơ riêng của ma trận đối xứng luôn tự động vuông góc nhau'
        ],
        answerIndex: 1,
        hint: 'Vectơ riêng ứng với các giá trị riêng <strong>khác nhau</strong> mới tự động trực giao; còn trong cùng một không gian riêng 2 chiều thì sao?',
        explain: 'Chỉ vectơ riêng ứng với các giá trị riêng phân biệt mới tự động trực giao! Với giá trị riêng bội 2, phải chọn hoặc trực giao hóa (Gram-Schmidt) để $\\vec{a}_1 \\perp \\vec{a}_2$ trước khi chia cho độ dài, nếu không $B$ sẽ không trực giao.'
      }
    }
  ],
  quizTip: 'Ghi nhớ 3 chìa khóa §2.9: (1) Chia đôi hệ số $x_ix_j$ khi lập ma trận đối xứng $A$; (2) Phương chính = vectơ riêng của $A$ ($A[c] = \\lambda[c]$), không phải phương tiệm cận $\\iff \\lambda \\neq 0$; (3) Khi chéo hóa trực giao có giá trị riêng bội, BẮT BUỘC trực giao hóa các vectơ riêng trong cùng không gian riêng trước khi chuẩn hóa!'
};

window.AfinApp.SELF_STUDY['2.10'] = {
  goal: 'Thành thạo phân loại siêu cầu tổng quát (thực/điểm/ảo), tính phương tích qua định lí cát tuyến, lập siêu phẳng đẳng phương và tránh tuyệt đối bẫy quên chuẩn hóa hệ số bậc hai.',
  estMinutes: 7,
  units: [
    {
      id: '2.10-u1',
      title: 'Siêu cầu thực, tổng quát & Siêu tiếp diện',
      coachGuide: 'Từ phương trình chuẩn hóa $\\sum x_i^2 + 2\\sum a_i x_i + a_0 = 0$, nhớ ngay công thức tâm $I(-a_1, \\dots, -a_n)$ (đổi dấu và chia đôi hệ số bậc nhất!) và đại lượng $R^2 = \\sum a_i^2 - a_0$: dương là <strong>siêu cầu thực</strong>, bằng $0$ là <strong>siêu cầu điểm</strong>, âm là <strong>siêu cầu ảo</strong>.',
      blockIndices: [0],
      visualId: 'vis-2.10-u1',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Tìm tâm, bán kính & viết PT tiếp diện mặt cầu',
        prompt: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho $(S): x_1^2 + x_2^2 + x_3^2 - 4x_1 + 2x_2 - 4x_3 = 0$. Xác định tâm $I$, bán kính $r$ và viết PT mặt phẳng tiếp diện của $(S)$ tại $M_0(4, 1, 3) \\in (S)$.',
        steps: [
          {
            math: 'Đọc $a_1 = -2,\\; a_2 = 1,\\; a_3 = -2,\\; a_0 = 0 \\Rightarrow$ tâm $I(-a_1, -a_2, -a_3) = (2, -1, 2)$.',
            why: 'Lấy hệ số bậc nhất chia cho $-2$ để đọc tâm siêu cầu trong 1 giây.'
          },
          {
            math: 'Tính $R^2 = (-2)^2 + 1^2 + (-2)^2 - 0 = 9 > 0 \\Rightarrow (S)$ là siêu cầu thực có bán kính $r = \\sqrt{9} = 3$.',
            why: 'Luôn kiểm tra dấu của $R^2 = \\sum a_i^2 - a_0$ để phân loại thực / điểm / ảo.'
          },
          {
            math: 'Kiểm tra $M_0(4, 1, 3) \\in (S)$ đúng; vectơ pháp tuyến của tiếp diện là $\\overrightarrow{IM_0} = (2, 2, 1)$. PT tiếp diện: $2(x_1 - 4) + 2(x_2 - 1) + 1(x_3 - 3) = 0 \\iff 2x_1 + 2x_2 + x_3 - 13 = 0$.',
            why: 'Siêu tiếp diện tại $M_0 \\in (S)$ luôn vuông góc với bán kính $\\overrightarrow{IM_0}$.'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), phương trình $x_1^2 + x_2^2 + x_3^2 + 2x_1 - 4x_2 + 6x_3 + 15 = 0$ biểu diễn đối tượng nào?',
        options: [
          'Siêu cầu thực tâm $(-1, 2, -3)$, bán kính $r = 1$',
          'Siêu cầu điểm duy nhất $(-1, 2, -3)$',
          'Siêu cầu ảo (tập rỗng trong $\\mathbf{E}^3$)',
          'Siêu cầu thực tâm $(1, -2, 3)$, bán kính $r = \\sqrt{15}$'
        ],
        answerIndex: 2,
        hint: 'Tính $a_1 = 1, a_2 = -2, a_3 = 3, a_0 = 15$ rồi kiểm tra dấu của $R^2 = a_1^2 + a_2^2 + a_3^2 - a_0$.',
        explain: 'Ta có $R^2 = 1^2 + (-2)^2 + 3^2 - 15 = 14 - 15 = -1 < 0$. Do tổng bình phương bằng $-1$ vô nghiệm trên $\\mathbf{R}$, đây là <strong>siêu cầu ảo</strong>!'
      }
    },
    {
      id: '2.10-u2',
      title: 'Phương tích & Định lí cát tuyến',
      coachGuide: 'Phương tích $\\mathscr{P}(M_0)/(S) = d^2(M_0, I) - r^2$ cho ta biết ngay vị trí tương đối của $M_0$ so với $(S)$ và bằng luôn tích vô hướng $\\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2}$ trên mọi cát tuyến qua $M_0$! Trượt điểm $M_0$ ở hình minh họa bên dưới để thấy dấu phương tích đổi từ âm ($< 0$ miền trong) sang $0$ (trên mặt cầu) rồi dương ($> 0$ miền ngoài).',
      blockIndices: [1],
      visualId: 'vis-2.10',
      workedExample: {
        title: 'Ví dụ minh họa chi tiết: Tính phương tích & áp dụng Định lí cát tuyến',
        prompt: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho mặt cầu $(S): x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 - 4 = 0$ và điểm $M_0(4, -2, 4)$. Tính $\\mathscr{P}(M_0)/(S)$ và tính $M_0M_2$ nếu một cát tuyến qua $M_0$ cắt $(S)$ tại $M_1, M_2$ với $M_0M_1 = 2$.',
        steps: [
          {
            math: 'Hệ số bậc hai đã bằng $1$. Thế $M_0(4, -2, 4)$ vào vế trái: $\\mathscr{P}(M_0)/(S) = 4^2 + (-2)^2 + 4^2 - 2(4) + 4(-2) - 4 = 16$.',
            why: 'Thế trực tiếp vào phương trình chuẩn hóa luôn nhanh hơn tính tâm và bán kính.'
          },
          {
            math: 'Vì $\\mathscr{P}(M_0)/(S) = 16 > 0$ nên $M_0$ nằm ở <strong>miền ngoài</strong> của $(S)$ (tâm $I(1, -2, 0), r = 3, d(M_0, I) = 5 > 3$).',
            why: 'Dấu của phương tích quyết định vị trí: $> 0$ ngoài, $= 0$ trên, $< 0$ trong.'
          },
          {
            math: 'Do $M_0$ ở miền ngoài nên $\\overrightarrow{M_0M_1}, \\overrightarrow{M_0M_2}$ cùng chiều: $M_0M_1 \\cdot M_0M_2 = \\mathscr{P}(M_0)/(S) = 16 \\Rightarrow M_0M_2 = \\frac{16}{2} = 8$.',
            why: 'Định lí cát tuyến giúp tìm nhanh độ dài đoạn giao mà không cần biết phương cát tuyến!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Nếu điểm $M_0$ nằm ở <strong>miền trong</strong> siêu cầu thực $S(I, r)$ và một đường thẳng bất kỳ qua $M_0$ cắt $S(I, r)$ tại hai điểm $M_1, M_2$, thì tích vô hướng $\\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2}$ thỏa mãn điều nào?',
        options: [
          'Luôn dương ($> 0$)',
          'Luôn âm ($< 0$) và không phụ thuộc vào phương đường thẳng qua $M_0$',
          'Luôn bằng $0$',
          'Có thể dương hoặc âm tùy theo phương của cát tuyến'
        ],
        answerIndex: 1,
        hint: 'Nhớ công thức $\\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2} = \\mathscr{P}(M_0)/(S) = d^2(M_0, I) - r^2$ và vị trí của $M_0$ giữa $M_1, M_2$.',
        explain: 'Khi $M_0$ nằm ở miền trong thì $d(M_0, I) < r$ nên $\\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2} = d^2(M_0, I) - r^2 < 0$ (hai vectơ ngược chiều) và là hằng số không phụ thuộc cát tuyến.'
      }
    },
    {
      id: '2.10-u3',
      title: 'Siêu phẳng đẳng phương & Ví dụ tổng hợp $\\mathbf{E}^3$',
      coachGuide: 'Muốn viết phương trình siêu phẳng đẳng phương của hai siêu cầu không đồng tâm, chỉ cần lấy hiệu $(S_1) - (S_2) = 0$ sau khi đã đưa hệ số bậc hai của cả hai về $1$ để triệt tiêu toàn bộ $\\sum x_i^2$. Hãy bấm từng bước ví dụ SGK trong $\\mathbf{E}^3$ bên dưới để luyện trọn bộ 4 thao tác thi hay hỏi nhất!',
      blockIndices: [2, 3],
      visualId: 'vis-2.10-u3',
      check: {
        type: 'tf',
        question: 'Siêu phẳng đẳng phương của hai siêu cầu không đồng tâm $(S_1)$ và $(S_2)$ luôn vuông góc với đường thẳng nối hai tâm $I_1 I_2$.',
        isTrue: true,
        hint: 'Hãy đọc vectơ pháp tuyến từ phương trình $2([a] - [b])^*[x] + a_0 - b_0 = 0$ và so sánh với $\\overrightarrow{I_1I_2}$.',
        explain: 'Mệnh đề ĐÚNG! Tâm $I_1 = (-a_1, \\dots, -a_n)$ và $I_2 = (-b_1, \\dots, -b_n)$ nên $\\overrightarrow{I_1I_2} = (a_1 - b_1, \\dots, a_n - b_n)$ chính là vectơ pháp tuyến của siêu phẳng đẳng phương!'
      }
    },
    {
      id: '2.10-u4',
      title: 'Bẫy chuẩn hóa hệ số bậc hai khi tính phương tích',
      coachGuide: 'Đây là chiếc bẫy "dễ dính nhất toàn chương": đề cố tình nhân phương trình siêu cầu với $2$ hoặc $3$ (như $2x_1^2 + 2x_2^2 + 2x_3^2 + \\dots = 0$). Nếu quên chia cả phương trình để hệ số bậc hai bằng $1$, giá trị phương tích sẽ bị nhân sai theo và hiệu $(S_1) - (S_2)$ sẽ không triệt tiêu hết bậc hai!',
      blockIndices: [4],
      visualId: 'vis-2.10-u4',
      workedExample: {
        title: 'Ví dụ phá bẫy: Chuẩn hóa trước khi tính phương tích & mặt phẳng đẳng phương',
        prompt: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho $(S_1): x_1^2 + x_2^2 + x_3^2 - 2x_1 - 8 = 0$ và $(S_2): 3x_1^2 + 3x_2^2 + 3x_3^2 - 12x_2 - 15 = 0$. Tính $\\mathscr{P}(O)/(S_2)$ với $O(0, 0, 0)$ và lập PT mặt phẳng đẳng phương của $(S_1), (S_2)$.',
        steps: [
          {
            math: 'Chuẩn hóa $(S_2)$ bằng cách chia hai vế cho $3$: $(S_2): x_1^2 + x_2^2 + x_3^2 - 4x_2 - 5 = 0$.',
            why: 'Bắt buộc phải đưa hệ số của $x_1^2 + x_2^2 + x_3^2$ về đúng bằng $1$ trước mọi phép tính!'
          },
          {
            math: 'Thế $O(0, 0, 0)$ vào PT đã chuẩn hóa của $(S_2)$: $\\mathscr{P}(O)/(S_2) = 0 + 0 + 0 - 0 - 5 = -5$.',
            why: 'Nếu quên chia $3$ sẽ ra đáp án sai $-15$ (gấp $3$ lần phương tích thật!).'
          },
          {
            math: 'Trừ hai PT đã chuẩn hóa $(S_1) - (S_2) = 0$: $(-2x_1 - 8) - (-4x_2 - 5) = 0 \\iff 2x_1 - 4x_2 + 3 = 0$.',
            why: 'Kiểm tra nhanh: $I_1(1, 0, 0), I_2(0, 2, 0) \\Rightarrow \\overrightarrow{I_1I_2} = (-1, 2, 0)$ cùng phương pháp tuyến $(2, -4, 0)$, đúng vuông góc $I_1I_2$!'
          }
        ]
      },
      check: {
        type: 'mcq',
        question: 'Trong $\\mathbf{E}^3$ (mục tiêu trực chuẩn), cho mặt cầu $(S): 2x_1^2 + 2x_2^2 + 2x_3^2 - 4x_1 + 8x_2 - 10 = 0$. Phương tích của gốc tọa độ $O(0, 0, 0)$ đối với $(S)$ bằng bao nhiêu?',
        options: ['$-10$', '$-5$', '$5$', '$-20$'],
        answerIndex: 1,
        hint: 'Đừng thế ngay $O(0,0,0)$ vào PT đề cho! Hãy kiểm tra hệ số của $x_1^2, x_2^2, x_3^2$ trước.',
        explain: 'Chia cả phương trình cho $2$ để chuẩn hóa: $x_1^2 + x_2^2 + x_3^2 - 2x_1 + 4x_2 - 5 = 0$. Thế $O(0, 0, 0)$ vào được $\\mathscr{P}(O)/(S) = -5$ (kiểm tra: $I(1, -2, 0), r^2 = 10 \\Rightarrow d^2(O, I) - r^2 = 5 - 10 = -5$).'
      }
    }
  ],
  quizTip: 'Ghi nhớ 3 quy tắc thép §2.10: (1) LUÔN chia hệ số bậc hai về đúng $1$ trước khi đọc tâm/bán kính, tính phương tích hay trừ lấy siêu phẳng đẳng phương; (2) Phân loại siêu cầu theo dấu $R^2 = \\sum a_i^2 - a_0$; (3) Phương tích $\\mathscr{P}(M_0)/(S) = d^2(M_0, I) - r^2 = \\overrightarrow{M_0M_1} \\cdot \\overrightarrow{M_0M_2}$ và siêu phẳng đẳng phương luôn vuông góc $I_1I_2$!'
};
