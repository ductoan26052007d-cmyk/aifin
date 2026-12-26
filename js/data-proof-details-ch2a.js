window.AfinApp = window.AfinApp || {};
window.AfinApp.SELF_STUDY_PROOFS = window.AfinApp.SELF_STUDY_PROOFS || {};
(function () {
  var d = {
    '2.1-u1': {
      stepDetails: [
        '<p>Nếu $\\vec{b} = \\vec{0}$, dùng tính thuần nhất ở biến thứ hai của tích vô hướng: $\\vec{a} \\cdot \\vec{0} = \\vec{a} \\cdot (0\\vec{0}) = 0(\\vec{a} \\cdot \\vec{0}) = 0$ và $|\\vec{0}| = \\sqrt{\\vec{0} \\cdot \\vec{0}} = 0$.</p>' +
        '<p>Do đó $|\\vec{a} \\cdot \\vec{0}| = 0 = |\\vec{a}|\\,|\\vec{0}|$, bất đẳng thức đúng với dấu bằng. Từ đây xét $\\vec{b} \\neq \\vec{0}$; theo tiên đề xác định dương ta có $|\\vec{b}|^2 = \\vec{b} \\cdot \\vec{b} > 0$, bảo đảm hệ số bậc hai của tam thức $f(t)$ dương chặt.</p>',

        '<p>Với mọi $t \\in \\mathbf{R}$, theo tiên đề xác định dương ta có $f(t) = (\\vec{a} + t\\vec{b}) \\cdot (\\vec{a} + t\\vec{b}) \\ge 0$. Khai triển bằng tính phân phối, thuần nhất và đối xứng ($\\vec{b} \\cdot \\vec{a} = \\vec{a} \\cdot \\vec{b}$):</p>' +
        '$$\\begin{aligned} f(t) &= \\vec{a}\\cdot\\vec{a} + \\vec{a}\\cdot(t\\vec{b}) + (t\\vec{b})\\cdot\\vec{a} + (t\\vec{b})\\cdot(t\\vec{b}) \\\\ &= |\\vec{a}|^2 + t(\\vec{a}\\cdot\\vec{b}) + t(\\vec{b}\\cdot\\vec{a}) + t^2(\\vec{b}\\cdot\\vec{b}) \\\\ &= |\\vec{b}|^2 t^2 + 2(\\vec{a}\\cdot\\vec{b})t + |\\vec{a}|^2 \\ge 0. \\end{aligned}$$',

        '<p>Đặt $A = |\\vec{b}|^2 > 0$, $B = \\vec{a}\\cdot\\vec{b}$, $C = |\\vec{a}|^2$. Tách bình phương hoàn chỉnh theo $t$:</p>' +
        '$$f(t) = A\\left(t + \\frac{B}{A}\\right)^2 + \\frac{AC - B^2}{A}.$$' +
        '<p>Thay $t = t_0 = -\\frac{B}{A} = -\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2} \\in \\mathbf{R}$, điều kiện $f(t_0) \\ge 0$ cho $\\frac{AC - B^2}{A} \\ge 0$. Vì $A = |\\vec{b}|^2 > 0$, suy ra $\\Delta\' = B^2 - AC = (\\vec{a}\\cdot\\vec{b})^2 - |\\vec{a}|^2|\\vec{b}|^2 \\le 0$, tức $(\\vec{a}\\cdot\\vec{b})^2 \\le |\\vec{a}|^2|\\vec{b}|^2$. Khai căn hai vế không âm thu được $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|$.</p>',

        '<p><strong>Chiều thuận ($\\Rightarrow$):</strong> Nếu $\\vec{b} = \\vec{0}$ thì $\\{\\vec{a}, \\vec{b}\\}$ hiển nhiên phụ thuộc tuyến tính. Nếu $\\vec{b} \\neq \\vec{0}$ và $|\\vec{a}\\cdot\\vec{b}| = |\\vec{a}|\\,|\\vec{b}|$, thì $\\Delta\' = 0$, nên tại $t_0 = -\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}$ ta có $f(t_0) = |\\vec{a} + t_0\\vec{b}|^2 = 0$. Theo tính xác định dương, $\\vec{a} + t_0\\vec{b} = \\vec{0}$ (tức $\\vec{a} = -t_0\\vec{b}$), nên $\\vec{a}, \\vec{b}$ phụ thuộc tuyến tính.</p>' +
        '<p><strong>Chiều đảo ($\\Leftarrow$):</strong> Nếu $\\vec{a} = \\lambda\\vec{b}$ ($\\lambda \\in \\mathbf{R}$) thì $|\\vec{a}\\cdot\\vec{b}| = |\\lambda\\vec{b}\\cdot\\vec{b}| = |\\lambda|\\,|\\vec{b}|^2 = |\\lambda\\vec{b}|\\,|\\vec{b}| = |\\vec{a}|\\,|\\vec{b}|$.</p>',

        '<p>Khai triển bình phương độ dài của tổng $\\vec{a} + \\vec{b}$ bằng tính song tuyến tính đối xứng:</p>' +
        '$$|\\vec{a} + \\vec{b}|^2 = (\\vec{a} + \\vec{b})\\cdot(\\vec{a} + \\vec{b}) = |\\vec{a}|^2 + 2(\\vec{a}\\cdot\\vec{b}) + |\\vec{b}|^2.$$' +
        '<p>Áp dụng $\\vec{a}\\cdot\\vec{b} \\le |\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|$, ta được:</p>' +
        '$$|\\vec{a} + \\vec{b}|^2 \\le |\\vec{a}|^2 + 2|\\vec{a}|\\,|\\vec{b}| + |\\vec{b}|^2 = (|\\vec{a}| + |\\vec{b}|)^2.$$' +
        '<p>Vì $|\\vec{a} + \\vec{b}| \\ge 0$ và $|\\vec{a}| + |\\vec{b}| \\ge 0$, lấy căn hai vế cho $|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$. Dấu bằng xảy ra $\\iff \\vec{a}\\cdot\\vec{b} = |\\vec{a}|\\,|\\vec{b}|$ (tức $\\vec{a} = \\vec{0}$, hoặc $\\vec{b} = \\vec{0}$, hoặc $\\vec{a} = k\\vec{b}$ với $k > 0$).</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trước hết ta chứng minh bất đẳng thức Cauchy–Schwarz $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|$ với mọi $\\vec{a}, \\vec{b} \\in \\mathbf{V}_E^n$.</p>' +
        '<p>Nếu $\\vec{b} = \\vec{0}$ thì $\\vec{a}\\cdot\\vec{0} = 0$ và $|\\vec{0}| = 0$, nên cả hai vế đều bằng $0$, bất đẳng thức hiển nhiên đúng (với dấu bằng). Xét trường hợp $\\vec{b} \\neq \\vec{0}$, khi đó $|\\vec{b}|^2 = \\vec{b}\\cdot\\vec{b} > 0$. Với mọi $t \\in \\mathbf{R}$, theo tiên đề xác định dương và tính song tuyến tính đối xứng của tích vô hướng, ta xét tam thức bậc hai:</p>' +
        '$$f(t) = (\\vec{a} + t\\vec{b})\\cdot(\\vec{a} + t\\vec{b}) = |\\vec{b}|^2 t^2 + 2(\\vec{a}\\cdot\\vec{b})t + |\\vec{a}|^2 \\ge 0.$$' +
        '<p>Viết lại dưới dạng bình phương hoàn chỉnh với $t_0 = -\\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{b}|^2}$, ta có $f(t_0) = \\frac{|\\vec{a}|^2|\\vec{b}|^2 - (\\vec{a}\\cdot\\vec{b})^2}{|\\vec{b}|^2} \\ge 0$. Do $|\\vec{b}|^2 > 0$ nên biệt thức thu gọn thỏa $\\Delta\' = (\\vec{a}\\cdot\\vec{b})^2 - |\\vec{a}|^2|\\vec{b}|^2 \\le 0$, hay $(\\vec{a}\\cdot\\vec{b})^2 \\le |\\vec{a}|^2|\\vec{b}|^2$. Lấy căn bậc hai hai vế không âm, suy ra $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|$. Hơn nữa, với $\\vec{b} \\neq \\vec{0}$, dấu bằng xảy ra $\\iff \\Delta\' = 0 \\iff f(t_0) = |\\vec{a} + t_0\\vec{b}|^2 = 0 \\iff \\vec{a} = -t_0\\vec{b}$; kết hợp trường hợp $\\vec{b} = \\vec{0}$, dấu bằng xảy ra khi và chỉ khi $\\vec{a}, \\vec{b}$ phụ thuộc tuyến tính.</p>' +
        '<p>Tiếp theo, áp dụng $\\vec{a}\\cdot\\vec{b} \\le |\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|$ vào khai triển bình phương độ dài của $\\vec{a} + \\vec{b}$:</p>' +
        '$$|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2(\\vec{a}\\cdot\\vec{b}) + |\\vec{b}|^2 \\le |\\vec{a}|^2 + 2|\\vec{a}|\\,|\\vec{b}| + |\\vec{b}|^2 = (|\\vec{a}| + |\\vec{b}|)^2.$$' +
        '<p>Vì hai vế đều không âm, lấy căn bậc hai ta nhận được bất đẳng thức tam giác $|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$. $\\blacksquare$</p>'
    },

    '2.1-u2': {
      stepDetails: [
        '<p>Chọn cơ sở trực chuẩn thuận $\\{\\vec{i}, \\vec{j}, \\vec{k}\\}$ của $\\mathbf{V}_E^3$, thỏa $\\vec{i}\\wedge\\vec{i} = \\vec{j}\\wedge\\vec{j} = \\vec{k}\\wedge\\vec{k} = \\vec{0}$ và $\\vec{i}\\wedge\\vec{j} = -\\vec{j}\\wedge\\vec{i} = \\vec{k}$, $\\vec{j}\\wedge\\vec{k} = -\\vec{k}\\wedge\\vec{j} = \\vec{i}$, $\\vec{k}\\wedge\\vec{i} = -\\vec{i}\\wedge\\vec{k} = \\vec{j}$.</p>' +
        '<p>Viết $\\vec{a} = a_1\\vec{i} + a_2\\vec{j} + a_3\\vec{k}$ và $\\vec{b} = b_1\\vec{i} + b_2\\vec{j} + b_3\\vec{k}$. Khai triển song tuyến tính tích có hướng:</p>' +
        '$$\\vec{a} \\wedge \\vec{b} = (a_2b_3 - a_3b_2)\\vec{i} + (a_3b_1 - a_1b_3)\\vec{j} + (a_1b_2 - a_2b_1)\\vec{k}.$$',

        '<p>Trong cơ sở trực chuẩn, khai triển tường minh từng bình phương của $|\\vec{a} \\wedge \\vec{b}|^2$ và $(\\vec{a} \\cdot \\vec{b})^2$:</p>' +
        '$$\\begin{aligned} |\\vec{a} \\wedge \\vec{b}|^2 &= (a_2b_3 - a_3b_2)^2 + (a_3b_1 - a_1b_3)^2 + (a_1b_2 - a_2b_1)^2 \\\\ &= (a_2^2b_3^2 + a_3^2b_2^2 + a_3^2b_1^2 + a_1^2b_3^2 + a_1^2b_2^2 + a_2^2b_1^2) \\\\ &\\quad - 2a_2a_3b_2b_3 - 2a_3a_1b_3b_1 - 2a_1a_2b_1b_2, \\end{aligned}$$' +
        '$$\\begin{aligned} (\\vec{a} \\cdot \\vec{b})^2 &= (a_1b_1 + a_2b_2 + a_3b_3)^2 \\\\ &= (a_1^2b_1^2 + a_2^2b_2^2 + a_3^2b_3^2) + 2a_1a_2b_1b_2 + 2a_2a_3b_2b_3 + 2a_3a_1b_3b_1. \\end{aligned}$$' +
        '<p>Cộng vế theo vế hai đẳng thức trên, ba cặp số hạng chéo triệt tiêu hoàn toàn từng đôi một, chỉ còn lại đúng $9$ số hạng dạng $a_i^2 b_j^2$ ($1 \\le i, j \\le 3$).</p>',

        '<p>Nhóm $9$ số hạng còn lại theo từng bình phương $a_1^2, a_2^2, a_3^2$:</p>' +
        '$$\\begin{aligned} |\\vec{a} \\wedge \\vec{b}|^2 + (\\vec{a} \\cdot \\vec{b})^2 &= a_1^2(b_1^2 + b_2^2 + b_3^2) + a_2^2(b_1^2 + b_2^2 + b_3^2) + a_3^2(b_1^2 + b_2^2 + b_3^2) \\\\ &= (a_1^2 + a_2^2 + a_3^2)(b_1^2 + b_2^2 + b_3^2) = |\\vec{a}|^2 |\\vec{b}|^2. \\end{aligned}$$' +
        '<p>Chuyển vế ta thu được đồng nhất thức Lagrange: $|\\vec{a} \\wedge \\vec{b}|^2 = |\\vec{a}|^2 |\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2$.</p>',

        '<p>Với $\\vec{c} = (c_1, c_2, c_3)$ trong cùng cơ sở trực chuẩn thuận, tính tích vô hướng $(\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c}$ và viết các hiệu dạng định thức cấp $2$:</p>' +
        '$$\\begin{aligned} (\\vec{a}, \\vec{b}, \\vec{c}) &= (a_2b_3 - a_3b_2)c_1 + (a_3b_1 - a_1b_3)c_2 + (a_1b_2 - a_2b_1)c_3 \\\\ &= c_1\\begin{vmatrix} a_2 & a_3 \\\\ b_2 & b_3 \\end{vmatrix} - c_2\\begin{vmatrix} a_1 & a_3 \\\\ b_1 & b_3 \\end{vmatrix} + c_3\\begin{vmatrix} a_1 & a_2 \\\\ b_1 & b_2 \\end{vmatrix} = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}. \\end{aligned}$$' +
        '<p>Đây chính là công thức khai triển Laplace theo dòng $3$ với dấu phần bù đại số $(-1)^{3+1} = +1$, $(-1)^{3+2} = -1$, $(-1)^{3+3} = +1$.</p>',

        '<p>Vì định thức đổi dấu khi đổi chỗ hai dòng bất kỳ, hoán vị hai vectơ bất kỳ trong bộ $(\\vec{a}, \\vec{b}, \\vec{c})$ làm tích hỗn hợp đổi dấu:</p>' +
        '$$(\\vec{b}, \\vec{a}, \\vec{c}) = -(\\vec{a}, \\vec{b}, \\vec{c}), \\quad (\\vec{a}, \\vec{c}, \\vec{b}) = -(\\vec{a}, \\vec{b}, \\vec{c}), \\quad (\\vec{c}, \\vec{b}, \\vec{a}) = -(\\vec{a}, \\vec{b}, \\vec{c}).$$' +
        '<p>Hoán vị vòng quanh thực hiện đúng hai phép đổi chỗ liên tiếp nên nhân với $(-1)^2 = +1$:</p>' +
        '$$(\\vec{a}, \\vec{b}, \\vec{c}) = -(\\vec{b}, \\vec{a}, \\vec{c}) = (\\vec{b}, \\vec{c}, \\vec{a}) = -(\\vec{c}, \\vec{b}, \\vec{a}) = (\\vec{c}, \\vec{a}, \\vec{b}).$$' +
        '<p>Đặc biệt, $(\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c} = (\\vec{b}, \\vec{c}, \\vec{a}) = (\\vec{b} \\wedge \\vec{c}) \\cdot \\vec{a} = \\vec{a} \\cdot (\\vec{b} \\wedge \\vec{c})$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Chọn một cơ sở trực chuẩn thuận $\\{\\vec{i}, \\vec{j}, \\vec{k}\\}$ của $\\mathbf{V}_E^3$. Trong cơ sở này, giả sử $\\vec{a} = (a_1, a_2, a_3)$, $\\vec{b} = (b_1, b_2, b_3)$ và $\\vec{c} = (c_1, c_2, c_3)$. Khi đó:</p>' +
        '$$\\vec{a} \\wedge \\vec{b} = (a_2b_3 - a_3b_2,\\; a_3b_1 - a_1b_3,\\; a_1b_2 - a_2b_1), \\qquad \\vec{a}\\cdot\\vec{b} = a_1b_1 + a_2b_2 + a_3b_3.$$' +
        '<p><strong>(1) Đồng nhất thức Lagrange.</strong> Tính tổng bình phương:</p>' +
        '$$\\begin{aligned} |\\vec{a} \\wedge \\vec{b}|^2 + (\\vec{a}\\cdot\\vec{b})^2 &= (a_2b_3 - a_3b_2)^2 + (a_3b_1 - a_1b_3)^2 + (a_1b_2 - a_2b_1)^2 + (a_1b_1 + a_2b_2 + a_3b_3)^2 \\\\ &= (a_2^2b_3^2 + a_3^2b_2^2 + a_3^2b_1^2 + a_1^2b_3^2 + a_1^2b_2^2 + a_2^2b_1^2) - 2(a_2a_3b_2b_3 + a_3a_1b_3b_1 + a_1a_2b_1b_2) \\\\ &\\quad + (a_1^2b_1^2 + a_2^2b_2^2 + a_3^2b_3^2) + 2(a_1a_2b_1b_2 + a_2a_3b_2b_3 + a_3a_1b_3b_1) \\\\ &= (a_1^2 + a_2^2 + a_3^2)(b_1^2 + b_2^2 + b_3^2) = |\\vec{a}|^2 |\\vec{b}|^2. \\end{aligned}$$' +
        '<p>Suy ra $|\\vec{a} \\wedge \\vec{b}|^2 = |\\vec{a}|^2 |\\vec{b}|^2 - (\\vec{a} \\cdot \\vec{b})^2$.</p>' +
        '<p><strong>(2) Tính phản đối xứng và bất biến vòng quanh của tích hỗn hợp.</strong> Khai triển theo dòng $3$ cho thấy:</p>' +
        '$$(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{a} \\wedge \\vec{b}) \\cdot \\vec{c} = (a_2b_3 - a_3b_2)c_1 + (a_3b_1 - a_1b_3)c_2 + (a_1b_2 - a_2b_1)c_3 = \\begin{vmatrix} a_1 & a_2 & a_3 \\\\ b_1 & b_2 & b_3 \\\\ c_1 & c_2 & c_3 \\end{vmatrix}.$$' +
        '<p>Theo tính chất định thức, đổi chỗ hai dòng bất kỳ thì định thức đổi dấu, nên hoán vị hai vectơ bất kỳ làm đổi dấu $(\\vec{a}, \\vec{b}, \\vec{c})$. Hoán vị vòng quanh là hợp của hai phép đổi chỗ dòng liên tiếp nên nhân định thức với $(-1)^2 = +1$, do đó $(\\vec{a}, \\vec{b}, \\vec{c}) = (\\vec{b}, \\vec{c}, \\vec{a}) = (\\vec{c}, \\vec{a}, \\vec{b})$. $\\blacksquare$</p>'
    },

    '2.1-u3': {
      stepDetails: [
        '<p>Đặt $\\vec{d} = \\vec{a} - \\vec{b} \\in \\mathbf{V}_E^3$. Sử dụng tính phân phối và thuần nhất ở biến thứ nhất của tích có hướng:</p>' +
        '$$\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c} \\iff \\vec{a} \\wedge \\vec{c} - \\vec{b} \\wedge \\vec{c} = \\vec{0} \\iff (\\vec{a} - \\vec{b}) \\wedge \\vec{c} = \\vec{0} \\iff \\vec{d} \\wedge \\vec{c} = \\vec{0}.$$',

        '<p>Theo tính xác định dương của độ dài trong $\\mathbf{V}_E^3$, một vectơ bằng $\\vec{0}$ khi và chỉ khi bình phương độ dài của nó bằng $0$. Kết hợp đồng nhất thức Lagrange (mục 2.1-u2):</p>' +
        '$$\\vec{d} \\wedge \\vec{c} = \\vec{0} \\iff |\\vec{d} \\wedge \\vec{c}|^2 = 0 \\iff |\\vec{d}|^2 |\\vec{c}|^2 - (\\vec{d} \\cdot \\vec{c})^2 = 0 \\iff (\\vec{d} \\cdot \\vec{c})^2 = |\\vec{d}|^2 |\\vec{c}|^2.$$' +
        '<p>Khai căn hai vế không âm, điều kiện trên tương đương chính xác với dấu bằng Cauchy–Schwarz: $|\\vec{d} \\cdot \\vec{c}| = |\\vec{d}|\\,|\\vec{c}|$.</p>',

        '<p>Theo điều kiện xảy ra dấu bằng ở bất đẳng thức Cauchy–Schwarz (mục 2.1-u1), $|\\vec{d} \\cdot \\vec{c}| = |\\vec{d}|\\,|\\vec{c}| \\iff \\{\\vec{d}, \\vec{c}\\}$ phụ thuộc tuyến tính. Do giả thiết $\\vec{c} \\neq \\vec{0}$, điều này tương đương tồn tại $t \\in \\mathbf{R}$ sao cho $\\vec{d} = t\\vec{c}$ (cụ thể $t = \\frac{\\vec{d}\\cdot\\vec{c}}{|\\vec{c}|^2}$), hay $\\vec{a} = \\vec{b} + t\\vec{c}$.</p>' +
        '<p>Kiểm tra trực tiếp: với mọi $t \\in \\mathbf{R}$, $(\\vec{b} + t\\vec{c}) \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c} + t(\\vec{c} \\wedge \\vec{c}) = \\vec{b} \\wedge \\vec{c}$. Khi $t \\neq 0$ ta có $\\vec{a} \\neq \\vec{b}$, chứng tỏ không thể giản ước $\\vec{c}$ từ một mình phương trình tích có hướng.</p>',

        '<p>Giả sử có thêm $\\vec{a} \\cdot \\vec{c} = \\vec{b} \\cdot \\vec{c}$, tức $\\vec{d} \\cdot \\vec{c} = (\\vec{a} - \\vec{b}) \\cdot \\vec{c} = 0$. Thay đồng thời $\\vec{d} \\wedge \\vec{c} = \\vec{0}$ và $\\vec{d} \\cdot \\vec{c} = 0$ vào đồng nhất thức Lagrange:</p>' +
        '$$|\\vec{d}|^2 |\\vec{c}|^2 = |\\vec{d} \\wedge \\vec{c}|^2 + (\\vec{d} \\cdot \\vec{c})^2 = 0 + 0 = 0.$$' +
        '<p>Vì $\\vec{c} \\neq \\vec{0}$ nên $|\\vec{c}|^2 > 0$, chia hai vế cho $|\\vec{c}|^2$ được $|\\vec{d}|^2 = 0 \\implies \\vec{d} = \\vec{0} \\implies \\vec{a} = \\vec{b}$ (cách khác: từ $\\vec{d} = t\\vec{c}$ nhân vô hướng với $\\vec{c}$ cho $0 = t|\\vec{c}|^2 \\implies t = 0$).</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Đặt $\\vec{d} = \\vec{a} - \\vec{b}$. Nhờ tính phân phối của tích có hướng, ta có:</p>' +
        '$$\\vec{a} \\wedge \\vec{c} = \\vec{b} \\wedge \\vec{c} \\iff (\\vec{a} - \\vec{b}) \\wedge \\vec{c} = \\vec{0} \\iff \\vec{d} \\wedge \\vec{c} = \\vec{0}.$$' +
        '<p>Dùng tính xác định dương của độ dài và đồng nhất thức Lagrange $|\\vec{d} \\wedge \\vec{c}|^2 = |\\vec{d}|^2|\\vec{c}|^2 - (\\vec{d}\\cdot\\vec{c})^2$, điều kiện trên tương đương với:</p>' +
        '$$|\\vec{d} \\wedge \\vec{c}|^2 = 0 \\iff (\\vec{d}\\cdot\\vec{c})^2 = |\\vec{d}|^2|\\vec{c}|^2 \\iff |\\vec{d}\\cdot\\vec{c}| = |\\vec{d}|\\,|\\vec{c}|.$$' +
        '<p>Theo điều kiện dấu bằng của bất đẳng thức Cauchy–Schwarz, đẳng thức xảy ra khi và chỉ khi $\\vec{d}$ và $\\vec{c}$ phụ thuộc tuyến tính. Vì $\\vec{c} \\neq \\vec{0}$, điều đó tương đương với tồn tại $t \\in \\mathbf{R}$ sao cho $\\vec{d} = t\\vec{c}$, tức $\\vec{a} - \\vec{b} \\parallel \\vec{c}$ hay $\\vec{a} = \\vec{b} + t\\vec{c}$. Vì $t \\in \\mathbf{R}$ tùy ý đều thỏa $(\\vec{b} + t\\vec{c})\\wedge\\vec{c} = \\vec{b}\\wedge\\vec{c}$, phép giản ước $\\vec{c}$ nói chung sai.</p>' +
        '<p>Nếu bổ sung điều kiện $\\vec{a}\\cdot\\vec{c} = \\vec{b}\\cdot\\vec{c}$ thì $\\vec{d}\\cdot\\vec{c} = 0$. Thay vào đồng nhất thức Lagrange ta có $|\\vec{d}|^2|\\vec{c}|^2 = |\\vec{d}\\wedge\\vec{c}|^2 + (\\vec{d}\\cdot\\vec{c})^2 = 0$. Do $|\\vec{c}|^2 > 0$ nên $|\\vec{d}|^2 = 0$, kéo theo $\\vec{d} = \\vec{0}$, hay $\\vec{a} = \\vec{b}$. $\\blacksquare$</p>'
    },

    '2.2-u1': {
      stepDetails: [
        '<p>Với mọi $M, N \\in \\mathbf{E}^n$, ta có $\\overrightarrow{MN} \\in \\mathbf{V}_E^n$. Theo tiên đề xác định dương của tích vô hướng, $\\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle \\ge 0$, nên căn bậc hai không âm $d(M, N) = \\sqrt{\\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle} \\ge 0$ luôn xác định thực.</p>' +
        '<p>Hơn nữa, kết hợp tính xác định dương của tích vô hướng với tiên đề không gian afin ($\\overrightarrow{MN} = \\vec{0} \\iff M = N$):</p>' +
        '$$d(M, N) = 0 \\iff \\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle = 0 \\iff \\overrightarrow{MN} = \\vec{0} \\iff M = N.$$',

        '<p>Trong không gian afin $\\mathbf{E}^n$, từ hệ thức Chasles $\\overrightarrow{MN} + \\overrightarrow{NM} = \\overrightarrow{MM} = \\vec{0}$ suy ra $\\overrightarrow{NM} = (-1)\\overrightarrow{MN}$. Dùng tính thuần nhất ở cả hai biến của dạng song tuyến tính $\\langle \\cdot, \\cdot \\rangle$:</p>' +
        '$$\\langle \\overrightarrow{NM}, \\overrightarrow{NM} \\rangle = \\langle (-1)\\overrightarrow{MN}, (-1)\\overrightarrow{MN} \\rangle = (-1)(-1)\\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle = \\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle.$$' +
        '<p>Khai căn hai vế không âm ta được $d(N, M) = d(M, N)$ với mọi $M, N \\in \\mathbf{E}^n$.</p>',

        '<p>Với ba điểm bất kỳ $M, N, P \\in \\mathbf{E}^n$, đặt $\\vec{a} = \\overrightarrow{MN}$ và $\\vec{b} = \\overrightarrow{NP}$ trong $\\mathbf{V}_E^n$. Theo hệ thức Chasles của không gian afin, $\\overrightarrow{MP} = \\overrightarrow{MN} + \\overrightarrow{NP} = \\vec{a} + \\vec{b}$.</p>' +
        '<p>Do đó $d(M, P) = |\\vec{a} + \\vec{b}|$, $d(M, N) = |\\vec{a}|$ và $d(N, P) = |\\vec{b}|$, đưa bất đẳng thức tam giác cho $3$ điểm về bất đẳng thức tam giác cho $2$ vectơ trong $\\mathbf{V}_E^n$.</p>',

        '<p>Áp dụng bất đẳng thức tam giác vectơ (mục 2.1-u1): $|\\vec{a} + \\vec{b}|^2 = |\\vec{a}|^2 + 2\\langle\\vec{a}, \\vec{b}\\rangle + |\\vec{b}|^2 \\le |\\vec{a}|^2 + 2|\\vec{a}|\\,|\\vec{b}| + |\\vec{b}|^2 = (|\\vec{a}| + |\\vec{b}|)^2$, suy ra $|\\vec{a} + \\vec{b}| \\le |\\vec{a}| + |\\vec{b}|$. Thay $\\vec{a} = \\overrightarrow{MN}$, $\\vec{b} = \\overrightarrow{NP}$:</p>' +
        '$$d(M, P) = |\\overrightarrow{MN} + \\overrightarrow{NP}| \\le |\\overrightarrow{MN}| + |\\overrightarrow{NP}| = d(M, N) + d(N, P).$$' +
        '<p>Cả $3$ tiên đề mêtric đều thỏa mãn, nên $(\\mathbf{E}^n, d)$ là một không gian mêtric.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Ta kiểm tra trực tiếp ba tiên đề mêtric cho hàm $d(M, N) = |\\overrightarrow{MN}| = \\sqrt{\\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle}$ với mọi $M, N, P \\in \\mathbf{E}^n$:</p>' +
        '<p><strong>(1) Tính xác định dương:</strong> Vì $\\langle \\cdot, \\cdot \\rangle$ xác định dương trên $\\mathbf{V}_E^n$ nên $\\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle \\ge 0$, do đó $d(M, N) \\in [0, +\\infty)$ hoàn toàn xác định. Hơn nữa, kết hợp tính xác định dương và tiên đề không gian afin:</p>' +
        '$$d(M, N) = 0 \\iff \\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle = 0 \\iff \\overrightarrow{MN} = \\vec{0} \\iff M = N.$$' +
        '<p><strong>(2) Tính đối xứng:</strong> Do $\\overrightarrow{NM} = -\\overrightarrow{MN}$ và tính song tuyến tính của $\\langle \\cdot, \\cdot \\rangle$, ta có:</p>' +
        '$$d(N, M) = \\sqrt{\\langle -\\overrightarrow{MN}, -\\overrightarrow{MN} \\rangle} = \\sqrt{(-1)^2 \\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle} = \\sqrt{\\langle \\overrightarrow{MN}, \\overrightarrow{MN} \\rangle} = d(M, N).$$' +
        '<p><strong>(3) Bất đẳng thức tam giác:</strong> Theo hệ thức Chasles, $\\overrightarrow{MP} = \\overrightarrow{MN} + \\overrightarrow{NP}$. Áp dụng bất đẳng thức tam giác cho hai vectơ trong $\\mathbf{V}_E^n$ (mục 2.1-u1), ta được:</p>' +
        '$$d(M, P) = |\\overrightarrow{MN} + \\overrightarrow{NP}| \\le |\\overrightarrow{MN}| + |\\overrightarrow{NP}| = d(M, N) + d(N, P).$$' +
        '<p>Vậy $d$ là một mêtric trên $\\mathbf{E}^n$ (gọi là mêtric Ơclit). $\\blacksquare$</p>'
    },

    '2.2-u2': {
      stepDetails: [
        '<p>Theo Chương I, $m$-phẳng $\\alpha = A + \\vec{\\alpha} = \\{M \\in \\mathbf{E}^n : \\overrightarrow{AM} \\in \\vec{\\alpha}\\}$ là một không gian afin thực $m$-chiều có không gian vectơ liên kết là không gian con $\\vec{\\alpha} \\subseteq \\overline{\\mathbf{E}^n}$ với $\\dim \\vec{\\alpha} = m$.</p>' +
        '<p>Thật vậy, với mọi $M, N \\in \\alpha$, ta có $\\overrightarrow{MN} = \\overrightarrow{AN} - \\overrightarrow{AM} \\in \\vec{\\alpha}$, nên tác động afin của $\\mathbf{E}^n$ thu hẹp tốt xuống cặp $(\\alpha, \\vec{\\alpha})$.</p>',

        '<p>Xét ánh xạ thu hẹp $g = \\langle \\cdot, \\cdot \\rangle|_{\\vec{\\alpha} \\times \\vec{\\alpha}} : \\vec{\\alpha} \\times \\vec{\\alpha} \\to \\mathbf{R}$ xác định bởi:</p>' +
        '$$g(\\vec{u}, \\vec{v}) = \\langle \\vec{u}, \\vec{v} \\rangle = \\vec{u} \\cdot \\vec{v} \\qquad (\\forall \\vec{u}, \\vec{v} \\in \\vec{\\alpha}).$$' +
        '<p>Do $\\vec{\\alpha} \\times \\vec{\\alpha} \\subseteq \\overline{\\mathbf{E}^n} \\times \\overline{\\mathbf{E}^n}$, ánh xạ $g$ hoàn toàn xác định và nhận giá trị thực.</p>',

        '<p>Vì $\\vec{\\alpha}$ là không gian vectơ con nên $\\vec{u}, \\vec{v}, \\vec{w} \\in \\vec{\\alpha}$ và $\\lambda \\in \\mathbf{R}$ kéo theo $\\vec{u} + \\vec{v} \\in \\vec{\\alpha}$ và $\\lambda\\vec{u} \\in \\vec{\\alpha}$. Kiểm tra trực tiếp $3$ tiên đề song tuyến tính đối xứng cho $g$:</p>' +
        '<ul>' +
        '<li><strong>Đối xứng:</strong> $g(\\vec{u}, \\vec{v}) = \\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u} = g(\\vec{v}, \\vec{u})$.</li>' +
        '<li><strong>Cộng tính:</strong> $g(\\vec{u} + \\vec{v}, \\vec{w}) = (\\vec{u} + \\vec{v})\\cdot\\vec{w} = \\vec{u}\\cdot\\vec{w} + \\vec{v}\\cdot\\vec{w} = g(\\vec{u}, \\vec{w}) + g(\\vec{v}, \\vec{w})$.</li>' +
        '<li><strong>Thuần nhất:</strong> $g(\\lambda\\vec{u}, \\vec{v}) = (\\lambda\\vec{u})\\cdot\\vec{v} = \\lambda(\\vec{u}\\cdot\\vec{v}) = \\lambda g(\\vec{u}, \\vec{v})$ (và tuyến tính theo biến thứ hai suy từ tính đối xứng).</li>' +
        '</ul>',

        '<p><strong>Xác định dương:</strong> Với mọi $\\vec{u} \\in \\vec{\\alpha} \\subseteq \\overline{\\mathbf{E}^n}$, ta có $g(\\vec{u}, \\vec{u}) = \\vec{u} \\cdot \\vec{u} \\ge 0$. Hơn nữa:</p>' +
        '$$g(\\vec{u}, \\vec{u}) = 0 \\iff \\vec{u} \\cdot \\vec{u} = 0 \\iff \\vec{u} = \\vec{0}_{\\overline{\\mathbf{E}^n}} = \\vec{0}_{\\vec{\\alpha}}$$' +
        '<p>(do vectơ không của không gian con trùng với vectơ không của không gian mẹ). Vậy $(\\vec{\\alpha}, g)$ là không gian vectơ Ơclit $\\mathbf{V}_E^m$, kéo theo $\\alpha$ là không gian Ơclit $\\mathbf{E}^m$ với khoảng cách cảm sinh $d_\\alpha(M, N) = \\sqrt{g(\\overrightarrow{MN}, \\overrightarrow{MN})} = d_{\\mathbf{E}^n}(M, N)$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Theo lý thuyết không gian afin, mỗi $m$-phẳng $\\alpha = A + \\vec{\\alpha}$ trong $\\mathbf{E}^n$ đã là một không gian afin thực $m$-chiều liên kết với không gian vectơ con $\\vec{\\alpha} \\subseteq \\overline{\\mathbf{E}^n}$ ($\\dim \\vec{\\alpha} = m$). Xét phép thu hẹp của tích vô hướng trên $\\overline{\\mathbf{E}^n}$ xuống $\\vec{\\alpha}$:</p>' +
        '$$g: \\vec{\\alpha} \\times \\vec{\\alpha} \\to \\mathbf{R}, \\qquad g(\\vec{u}, \\vec{v}) = \\vec{u} \\cdot \\vec{v} \\quad (\\forall \\vec{u}, \\vec{v} \\in \\vec{\\alpha}).$$' +
        '<p>Vì $\\vec{\\alpha}$ là không gian vectơ con nên đóng với phép cộng và nhân vô hướng. Với mọi $\\vec{u}, \\vec{v}, \\vec{w} \\in \\vec{\\alpha}$ và $\\lambda \\in \\mathbf{R}$, do các tiên đề tích vô hướng đúng trên toàn $\\overline{\\mathbf{E}^n}$, ta lần lượt có:</p>' +
        '$$g(\\vec{u}, \\vec{v}) = \\vec{u}\\cdot\\vec{v} = \\vec{v}\\cdot\\vec{u} = g(\\vec{v}, \\vec{u}),$$' +
        '$$g(\\vec{u} + \\vec{v}, \\vec{w}) = (\\vec{u} + \\vec{v})\\cdot\\vec{w} = g(\\vec{u}, \\vec{w}) + g(\\vec{v}, \\vec{w}), \\qquad g(\\lambda\\vec{u}, \\vec{v}) = (\\lambda\\vec{u})\\cdot\\vec{v} = \\lambda g(\\vec{u}, \\vec{v}).$$' +
        '<p>Cuối cùng, với mọi $\\vec{u} \\in \\vec{\\alpha} \\subseteq \\overline{\\mathbf{E}^n}$, ta có $g(\\vec{u}, \\vec{u}) = \\vec{u}\\cdot\\vec{u} \\ge 0$; và $g(\\vec{u}, \\vec{u}) = 0 \\iff \\vec{u}\\cdot\\vec{u} = 0 \\iff \\vec{u} = \\vec{0}$ (vectơ không của $\\vec{\\alpha}$ trùng với vectơ không của $\\overline{\\mathbf{E}^n}$). Như vậy $g$ là một tích vô hướng trên $\\vec{\\alpha}$, biến $(\\vec{\\alpha}, g)$ thành $\\mathbf{V}_E^m$ và biến $m$-phẳng $\\alpha$ thành một không gian Ơclit $\\mathbf{E}^m$ có khoảng cách cảm sinh trùng với khoảng cách trong $\\mathbf{E}^n$. $\\blacksquare$</p>'
    },

    '2.2-u3': {
      stepDetails: [
        '<p>Trong mục tiêu trực chuẩn chính tắc $\\{O; \\vec{e}_1, \\vec{e}_2\\}$ của $\\mathbf{E}^2 \\equiv \\mathbf{R}^2$, xét phép trượt ngang $f(x, y) = (x + y, y)$. Biểu diễn tọa độ dạng cột $[x\'] = S[x] + [b]$:</p>' +
        '$$\\begin{pmatrix} x\' \\\\ y\' \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} + \\begin{pmatrix} 0 \\\\ 0 \\end{pmatrix}, \\qquad S = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}.$$' +
        '<p>Ánh xạ tuyến tính liên kết $\\varphi: \\mathbf{R}^2 \\to \\mathbf{R}^2$ có cùng ma trận $S$, tức $\\varphi(u, v) = (u + v, v)$.</p>',

        '<p>Vì biểu thức tọa độ của $f$ là bậc nhất (với phần tịnh tiến $[b] = [0]$) nên $f$ là ánh xạ afin. Tính định thức ma trận $S$:</p>' +
        '$$\\det S = 1 \\cdot 1 - 1 \\cdot 0 = 1 \\neq 0.$$' +
        '<p>Do đó $S$ khả nghịch với $S^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix}$, suy ra $f$ có ánh xạ ngược $f^{-1}(x\', y\') = (x\' - y\', y\')$. Vậy $f$ là một song ánh afin, tức $f \\in \\mathscr{A}^2$.</p>',

        '<p><strong>Kiểm chứng độ dài không bất biến:</strong> Lấy hai điểm $O(0, 0)$ và $B(0, 1)$, ta có $\\overrightarrow{OB} = (0, 1)$ nên $d(O, B) = \\sqrt{0^2 + 1^2} = 1$.</p>' +
        '<p>Ảnh của chúng qua $f$ là $O\' = f(0, 0) = (0, 0)$ và $B\' = f(0, 1) = (0 + 1, 1) = (1, 1)$, có $\\overrightarrow{O\'B\'} = (1, 1)$ nên:</p>' +
        '$$d(O\', B\') = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\neq 1 = d(O, B).$$' +
        '<p>Vì tồn tại $f \\in \\mathscr{A}^2$ làm thay đổi độ dài đoạn thẳng, độ dài không phải bất biến afin.</p>',

        '<p><strong>Kiểm chứng trực giao không bất biến:</strong> Lấy $\\vec{e}_1 = (1, 0)$ và $\\vec{e}_2 = (0, 1)$; ta có $\\vec{e}_1 \\cdot \\vec{e}_2 = 1\\cdot 0 + 0\\cdot 1 = 0$, nên $\\vec{e}_1 \\perp \\vec{e}_2$ (góc $90^\\circ$).</p>' +
        '<p>Qua ánh xạ tuyến tính liên kết $\\varphi$: $\\varphi(\\vec{e}_1) = (1, 0)$ và $\\varphi(\\vec{e}_2) = (1, 1)$. Tính tích vô hướng và côsin góc giữa hai ảnh:</p>' +
        '$$\\varphi(\\vec{e}_1) \\cdot \\varphi(\\vec{e}_2) = 1\\cdot 1 + 0\\cdot 1 = 1 \\neq 0, \\qquad \\cos(\\widehat{\\varphi(\\vec{e}_1), \\varphi(\\vec{e}_2)}) = \\frac{1}{1 \\cdot \\sqrt{2}} = \\frac{\\sqrt{2}}{2} \\; (\\text{góc } 45^\\circ).$$' +
        '<p>Do đó cả quan hệ vuông góc lẫn số đo góc đều bị phá vỡ bởi $f \\in \\mathscr{A}^2$, nên không phải bất biến afin.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trong mục tiêu trực chuẩn chính tắc của $\\mathbf{E}^2$, xét ánh xạ $f: \\mathbf{R}^2 \\to \\mathbf{R}^2$ xác định bởi $f(x, y) = (x + y, y)$, có dạng ma trận $[x\'] = S[x]$ với $S = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$.</p>' +
        '<p>Vì $f$ là ánh xạ tuyến tính (nên là ánh xạ afin với vectơ tịnh tiến $\\vec{0}$) và $\\det S = 1 \\cdot 1 - 1 \\cdot 0 = 1 \\neq 0$, ma trận $S$ khả nghịch với $S^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix}$, nên $f$ là một phép biến đổi afin song ánh ($f \\in \\mathscr{A}^2$).</p>' +
        '<p>Thứ nhất, xét hai điểm $O(0, 0)$ và $B(0, 1)$ có khoảng cách $OB = \\sqrt{0^2 + 1^2} = 1$. Ảnh của chúng là $O\' = f(O) = (0, 0)$ và $B\' = f(B) = (1, 1)$, có khoảng cách $O\'B\' = \\sqrt{1^2 + 1^2} = \\sqrt{2} \\neq 1 = OB$. Vậy độ dài không được bảo toàn qua $\\mathscr{A}^2$.</p>' +
        '<p>Thứ hai, xét hai vectơ trực giao $\\vec{e}_1 = (1, 0)$ và $\\vec{e}_2 = (0, 1)$ ($\\vec{e}_1 \\cdot \\vec{e}_2 = 0$). Dưới ánh xạ tuyến tính liên kết $\\varphi(x, y) = (x + y, y)$, ta có $\\varphi(\\vec{e}_1) = (1, 0)$ và $\\varphi(\\vec{e}_2) = (1, 1)$, suy ra $\\varphi(\\vec{e}_1) \\cdot \\varphi(\\vec{e}_2) = 1 \\cdot 1 + 0 \\cdot 1 = 1 \\neq 0$ (hai ảnh hợp nhau góc $45^\\circ$). Vậy tính vuông góc và số đo góc không phải bất biến afin, do đó không tồn tại nội tại trong không gian afin thuần túy $\\mathbf{A}^n$. $\\blacksquare$</p>'
    },

    '2.3-u1': {
      stepDetails: [
        '<p>Theo quy ước theo hàng của giáo trình, vì $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ là cơ sở của $\\mathbf{V}_E^n$, mỗi vectơ $\\vec{e}\'_i$ ($i = 1, \\dots, n$) biểu diễn duy nhất dưới dạng:</p>' +
        '$$\\vec{e}\'_i = \\sum_{j=1}^n c_{ij}\\vec{e}_j \\qquad (i = 1, \\dots, n),$$' +
        '<p>trong đó $(c_{i1}, c_{i2}, \\dots, c_{in})$ chính là hàng thứ $i$ của ma trận chuyển cơ sở $C = (c_{ij})_{n \\times n}$.</p>',

        '<p>Dùng ký hiệu Kronecker $\\delta_{pq} = \\begin{cases} 1 & \\text{nếu } p = q \\\\ 0 & \\text{nếu } p \\neq q \\end{cases}$. Do cả hai cơ sở $\\{\\vec{e}_j\\}$ và $\\{\\vec{e}\'_i\\}$ đều trực chuẩn nên:</p>' +
        '$$\\vec{e}_j \\cdot \\vec{e}_l = \\delta_{jl} \\quad (\\forall j, l = 1, \\dots, n), \\qquad \\vec{e}\'_i \\cdot \\vec{e}\'_k = \\delta_{ik} \\quad (\\forall i, k = 1, \\dots, n).$$',

        '<p>Với $i, k \\in \\{1, \\dots, n\\}$ bất kỳ, thay biểu diễn của $\\vec{e}\'_i, \\vec{e}\'_k$ và khai triển bằng tính song tuyến tính:</p>' +
        '$$\\begin{aligned} \\delta_{ik} &= \\vec{e}\'_i \\cdot \\vec{e}\'_k = \\left(\\sum_{j=1}^n c_{ij}\\vec{e}_j\\right) \\cdot \\left(\\sum_{l=1}^n c_{kl}\\vec{e}_l\\right) \\\\ &= \\sum_{j=1}^n \\sum_{l=1}^n c_{ij} c_{kl} (\\vec{e}_j \\cdot \\vec{e}_l) = \\sum_{j=1}^n \\sum_{l=1}^n c_{ij} c_{kl} \\delta_{jl}. \\end{aligned}$$' +
        '<p>Với mỗi chỉ số $j$ cố định, khi $l$ chạy từ $1$ đến $n$ thì mọi số hạng $l \\neq j$ đều bằng $0$ (vì $\\delta_{jl} = 0$), chỉ còn duy nhất số hạng ứng với $l = j$ ($\\delta_{jj} = 1$). Tổng kép sụp xuống còn một tổng đơn:</p>' +
        '$$\\delta_{ik} = \\sum_{j=1}^n c_{ij} c_{kj} = \\sum_{j=1}^n c_{ij} (C^T)_{jk} = (CC^T)_{ik}.$$',

        '<p>Đẳng thức $(CC^T)_{ik} = \\delta_{ik} = (I_n)_{ik}$ đúng với mọi $1 \\le i, k \\le n$, suy ra $CC^T = I_n$. Vì $C$ là ma trận vuông cấp $n$, đẳng thức này kéo theo $C$ khả nghịch với $C^{-1} = C^T$ (nên cũng có $C^TC = I_n$), tức $C$ là ma trận trực giao.</p>' +
        '<p>Lấy định thức hai vế của $CC^T = I_n$, dùng $\\det(AB) = \\det A \\cdot \\det B$ và $\\det(C^T) = \\det C$:</p>' +
        '$$(\\det C)^2 = \\det(C)\\det(C^T) = \\det(CC^T) = \\det(I_n) = 1 \\implies \\det C = \\pm 1.$$'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Theo quy ước của giáo trình, ma trận chuyển $C = (c_{ij})_{n \\times n}$ từ cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ sang cơ sở trực chuẩn $\\{\\vec{e}\'_1, \\dots, \\vec{e}\'_n\\}$ có hàng thứ $i$ là tọa độ của $\\vec{e}\'_i$:</p>' +
        '$$\\vec{e}\'_i = \\sum_{j=1}^n c_{ij}\\vec{e}_j \\qquad (i = 1, \\dots, n).$$' +
        '<p>Do cả hai cơ sở đều trực chuẩn nên $\\vec{e}_j \\cdot \\vec{e}_l = \\delta_{jl}$ và $\\vec{e}\'_i \\cdot \\vec{e}\'_k = \\delta_{ik}$ với mọi $i, j, k, l \\in \\{1, \\dots, n\\}$. Tính tích vô hướng $\\vec{e}\'_i \\cdot \\vec{e}\'_k$ bằng tính song tuyến tính:</p>' +
        '$$\\delta_{ik} = \\vec{e}\'_i \\cdot \\vec{e}\'_k = \\left(\\sum_{j=1}^n c_{ij}\\vec{e}_j\\right)\\cdot\\left(\\sum_{l=1}^n c_{kl}\\vec{e}_l\\right) = \\sum_{j=1}^n \\sum_{l=1}^n c_{ij} c_{kl} \\delta_{jl} = \\sum_{j=1}^n c_{ij} c_{kj} = \\sum_{j=1}^n c_{ij} (C^T)_{jk} = (CC^T)_{ik}.$$' +
        '<p>Vì $(CC^T)_{ik} = (I_n)_{ik}$ với mọi $i, k$ nên $CC^T = I_n$, kéo theo $C^{-1} = C^T$ (và $C^TC = I_n$), tức $C$ là ma trận trực giao. Lấy định thức hai vế ta có $(\\det C)^2 = \\det(C)\\det(C^T) = \\det(CC^T) = \\det(I_n) = 1$, suy ra $\\det C = \\pm 1$. $\\blacksquare$</p>'
    },

    '2.3-u2': {
      stepDetails: [
        '<p>Theo định nghĩa tọa độ điểm trong mục tiêu $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$, hai vectơ định vị là $\\overrightarrow{OM} = \\sum_{i=1}^n x_i\\vec{e}_i$ và $\\overrightarrow{ON} = \\sum_{i=1}^n y_i\\vec{e}_i$. Áp dụng hệ thức Chasles $\\overrightarrow{OM} + \\overrightarrow{MN} = \\overrightarrow{ON}$:</p>' +
        '$$\\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM} = \\sum_{i=1}^n y_i\\vec{e}_i - \\sum_{i=1}^n x_i\\vec{e}_i = \\sum_{i=1}^n (y_i - x_i)\\vec{e}_i.$$',

        '<p>Theo định nghĩa mêtric Ơclit, $d^2(M, N) = |\\overrightarrow{MN}|^2 = \\overrightarrow{MN} \\cdot \\overrightarrow{MN}$. Dùng hai biến chỉ số độc lập $i, j$ khi khai triển song tuyến tính để không bỏ sót các số hạng chéo:</p>' +
        '$$\\begin{aligned} d^2(M, N) &= \\left(\\sum_{i=1}^n (y_i - x_i)\\vec{e}_i\\right) \\cdot \\left(\\sum_{j=1}^n (y_j - x_j)\\vec{e}_j\\right) \\\\ &= \\sum_{i=1}^n \\sum_{j=1}^n (y_i - x_i)(y_j - x_j)(\\vec{e}_i \\cdot \\vec{e}_j). \\end{aligned}$$',

        '<p>Do mục tiêu trực chuẩn nên $\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$ (bằng $1$ khi $i = j$ và bằng $0$ khi $i \\neq j$). Tách tổng kép thành phần đường chéo ($i = j$) và phần ngoài đường chéo ($i \\neq j$):</p>' +
        '$$\\begin{aligned} d^2(M, N) &= \\sum_{i=1}^n (y_i - x_i)^2 (\\vec{e}_i \\cdot \\vec{e}_i) + \\sum_{1 \\le i \\neq j \\le n} (y_i - x_i)(y_j - x_j)(\\vec{e}_i \\cdot \\vec{e}_j) \\\\ &= \\sum_{i=1}^n (y_i - x_i)^2 \\cdot 1 + 0 = \\sum_{i=1}^n (y_i - x_i)^2. \\end{aligned}$$',

        '<p>Vì $d(M, N) \\ge 0$ và mỗi bình phương $(y_i - x_i)^2 \\ge 0$, khai căn bậc hai hai vế ta nhận được:</p>' +
        '$$d(M, N) = \\sqrt{\\sum_{i=1}^n (y_i - x_i)^2}.$$' +
        '<p>Biểu thức này bất biến khi đổi sang mục tiêu trực chuẩn khác vì cột tọa độ mới thỏa $[MN\'] = C[MN]$ với $C^TC = I_n$, nên $[MN\']^T[MN\'] = [MN]^T(C^TC)[MN] = [MN]^T[MN]$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trong mục tiêu trực chuẩn $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ của $\\mathbf{E}^n$, từ $\\overrightarrow{OM} = \\sum_{i=1}^n x_i\\vec{e}_i$ và $\\overrightarrow{ON} = \\sum_{i=1}^n y_i\\vec{e}_i$, theo hệ thức Chasles ta có:</p>' +
        '$$\\overrightarrow{MN} = \\overrightarrow{ON} - \\overrightarrow{OM} = \\sum_{i=1}^n (y_i - x_i)\\vec{e}_i.$$' +
        '<p>Bình phương khoảng cách $d(M, N) = |\\overrightarrow{MN}|$ và khai triển bằng tính song tuyến tính của tích vô hướng:</p>' +
        '$$d^2(M, N) = \\overrightarrow{MN} \\cdot \\overrightarrow{MN} = \\left(\\sum_{i=1}^n (y_i - x_i)\\vec{e}_i\\right)\\cdot\\left(\\sum_{j=1}^n (y_j - x_j)\\vec{e}_j\\right) = \\sum_{i=1}^n \\sum_{j=1}^n (y_i - x_i)(y_j - x_j)(\\vec{e}_i \\cdot \\vec{e}_j).$$' +
        '<p>Vì cơ sở $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ trực chuẩn nên $\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$: mọi số hạng ứng với $i \\neq j$ đều triệt tiêu, còn các số hạng $i = j$ có hệ số $\\delta_{ii} = 1$. Do đó:</p>' +
        '$$d^2(M, N) = \\sum_{i=1}^n (y_i - x_i)^2.$$' +
        '<p>Do $d(M, N) \\ge 0$, lấy căn bậc hai hai vế suy ra $d(M, N) = \\sqrt{\\sum_{i=1}^n (y_i - x_i)^2}$. $\\blacksquare$</p>'
    },

    '2.3-u3': {
      stepDetails: [
        '<p>Trong cơ sở afin bất kỳ $\\{\\vec{e}_1, \\dots, \\vec{e}_n\\}$ của $\\overline{\\mathbf{E}^n}$ (không đòi hỏi trực giao hay đơn vị), mỗi cặp vectơ $\\vec{x}, \\vec{y} \\in \\overline{\\mathbf{E}^n}$ khai triển duy nhất thành:</p>' +
        '$$\\vec{x} = \\sum_{i=1}^n x_i\\vec{e}_i, \\qquad \\vec{y} = \\sum_{j=1}^n y_j\\vec{e}_j,$$' +
        '<p>với các ma trận tọa độ cột cỡ $n \\times 1$ là $[x] = (x_1, \\dots, x_n)^T$ và $[y] = (y_1, \\dots, y_n)^T$.</p>',

        '<p>Khai triển tích vô hướng $\\vec{x} \\cdot \\vec{y}$ bằng tính song tuyến tính và thay $g_{ij} = \\vec{e}_i \\cdot \\vec{e}_j$ (giữ nguyên mọi số hạng chéo $i \\neq j$):</p>' +
        '$$\\vec{x} \\cdot \\vec{y} = \\left(\\sum_{i=1}^n x_i\\vec{e}_i\\right) \\cdot \\left(\\sum_{j=1}^n y_j\\vec{e}_j\\right) = \\sum_{i=1}^n \\sum_{j=1}^n x_i y_j (\\vec{e}_i \\cdot \\vec{e}_j) = \\sum_{i=1}^n x_i \\left(\\sum_{j=1}^n g_{ij} y_j\\right).$$' +
        '<p>Do tính đối xứng của tích vô hướng, $g_{ij} = \\vec{e}_i \\cdot \\vec{e}_j = \\vec{e}_j \\cdot \\vec{e}_i = g_{ji}$, nên ma trận Gram $G = (g_{ij})_{n \\times n}$ đối xứng ($G^T = G$).</p>',

        '<p>Nhận thấy $\\sum_{j=1}^n g_{ij} y_j = (G[y])_i$ là phần tử thứ $i$ của cột $G[y]$ cỡ $n \\times 1$. Khi nhân bên trái với vectơ hàng $[x]^T = (x_1, \\dots, x_n)$ cỡ $1 \\times n$, ta được đúng ma trận cỡ $1 \\times 1$ (đồng nhất với số thực):</p>' +
        '$$[x]^T G [y] = [x]^T(G[y]) = \\sum_{i=1}^n x_i (G[y])_i = \\sum_{i=1}^n \\sum_{j=1}^n x_i g_{ij} y_j = \\vec{x} \\cdot \\vec{y}.$$' +
        '<p>Hơn nữa, với mọi $[x] \\neq [0]$ thì $\\vec{x} \\neq \\vec{0}$, nên $[x]^T G [x] = |\\vec{x}|^2 > 0$: $G$ là ma trận đối xứng xác định dương, đặc biệt $\\det G > 0$.</p>',

        '<p>Với $M(x_1, \\dots, x_n)$ và $N(y_1, \\dots, y_n)$ trong mục tiêu afin $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$, vectơ $\\overrightarrow{MN} = \\sum_{i=1}^n (y_i - x_i)\\vec{e}_i$ có cột tọa độ $[MN] = [y_N] - [x_M]$. Áp dụng công thức vừa chứng minh cho $\\vec{x} = \\vec{y} = \\overrightarrow{MN}$:</p>' +
        '$$d^2(M, N) = \\overrightarrow{MN} \\cdot \\overrightarrow{MN} = [MN]^T G [MN] = \\sum_{i=1}^n \\sum_{j=1}^n g_{ij}(y_i - x_i)(y_j - x_j).$$' +
        '<p>Khi mục tiêu trực chuẩn, $g_{ij} = \\delta_{ij}$ nên $G = I_n$ và công thức thu gọn về $d^2(M, N) = [MN]^T[MN] = \\sum_{i=1}^n (y_i - x_i)^2$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Xét mục tiêu afin $\\{O; \\vec{e}_1, \\dots, \\vec{e}_n\\}$ của $\\mathbf{E}^n$ với ma trận Gram $G = (g_{ij})_{n \\times n}$, trong đó $g_{ij} = \\vec{e}_i \\cdot \\vec{e}_j = g_{ji}$. Với hai vectơ bất kỳ $\\vec{x} = \\sum_{i=1}^n x_i\\vec{e}_i$ và $\\vec{y} = \\sum_{j=1}^n y_j\\vec{e}_j$ có cột tọa độ $[x] = (x_1, \\dots, x_n)^T$, $[y] = (y_1, \\dots, y_n)^T$, áp dụng tính song tuyến tính của tích vô hướng ta có:</p>' +
        '$$\\vec{x} \\cdot \\vec{y} = \\left(\\sum_{i=1}^n x_i\\vec{e}_i\\right)\\cdot\\left(\\sum_{j=1}^n y_j\\vec{e}_j\\right) = \\sum_{i=1}^n \\sum_{j=1}^n x_i y_j (\\vec{e}_i \\cdot \\vec{e}_j) = \\sum_{i=1}^n x_i \\left(\\sum_{j=1}^n g_{ij} y_j\\right).$$' +
        '<p>Vì $\\sum_{j=1}^n g_{ij} y_j$ chính là tọa độ thứ $i$ của cột $G[y]$, tổng ngoài cùng trùng với tích ma trận $[x]^T(G[y])$, do đó:</p>' +
        '$$\\vec{x} \\cdot \\vec{y} = [x]^T G [y].$$' +
        '<p>Thay $\\vec{x} = \\vec{y} = \\overrightarrow{MN}$, với cột tọa độ $[MN] = [y_N] - [x_M] = (y_1 - x_1, \\dots, y_n - x_n)^T$, ta thu được công thức bình phương khoảng cách trong mục tiêu afin tổng quát:</p>' +
        '$$d^2(M, N) = \\overrightarrow{MN} \\cdot \\overrightarrow{MN} = [MN]^T G [MN].$$' +
        '<p>Đặc biệt, khi mục tiêu trực chuẩn thì $G = I_n$ và ta thu lại công thức $d^2(M, N) = \\sum_{i=1}^n (y_i - x_i)^2$. $\\blacksquare$</p>'
    },

    '2.4-u1': {
      stepDetails: [
        '<p>Nhắc lại $\\vec{\\alpha}^\\perp = \\{\\vec{w} \\in \\mathbf{V}_E^n : \\vec{w}\\cdot\\vec{a} = 0,\\; \\forall \\vec{a} \\in \\vec{\\alpha}\\}$ là một không gian vectơ con của $\\mathbf{V}_E^n$ (nhờ tính tuyến tính của tích vô hướng). Rõ ràng $\\vec{0} \\in \\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp$.</p>' +
        '<p>Lấy $\\vec{u} \\in \\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp$ bất kỳ. Vì $\\vec{u} \\in \\vec{\\alpha}^\\perp$ và đồng thời $\\vec{u} \\in \\vec{\\alpha}$, ta suy ra $\\vec{u} \\cdot \\vec{u} = 0$. Theo tiên đề xác định dương, $\\vec{u} = \\vec{0}$. Vậy $\\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp = \\{\\vec{0}\\}$.</p>',

        '<p>Đặt $m = \\dim\\vec{\\alpha}$. Nếu $m = 0$ thì $\\vec{\\alpha} = \\{\\vec{0}\\}$ và $\\vec{\\alpha}^\\perp = \\mathbf{V}_E^n$, phân tích hiển nhiên đúng.</p>' +
        '<p>Nếu $m \\ge 1$, từ một cơ sở bất kỳ của $\\vec{\\alpha}$, áp dụng thuật toán trực chuẩn hóa Gram–Schmidt để thu được một cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_m\\}$ của $\\vec{\\alpha}$ (thỏa $\\vec{e}_i \\cdot \\vec{e}_j = \\delta_{ij}$). Với mọi $\\vec{v} \\in \\mathbf{V}_E^n$, đặt:</p>' +
        '$$\\vec{v}_1 = \\sum_{i=1}^m (\\vec{v} \\cdot \\vec{e}_i)\\vec{e}_i \\in \\vec{\\alpha}, \\qquad \\vec{v}_2 = \\vec{v} - \\vec{v}_1 \\implies \\vec{v} = \\vec{v}_1 + \\vec{v}_2.$$',

        '<p>Kiểm tra $\\vec{v}_2 \\in \\vec{\\alpha}^\\perp$ bằng cách nhân vô hướng với từng vectơ cơ sở $\\vec{e}_j$ ($j = 1, \\dots, m$):</p>' +
        '$$\\begin{aligned} \\vec{v}_2 \\cdot \\vec{e}_j &= \\left(\\vec{v} - \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)\\vec{e}_i\\right)\\cdot\\vec{e}_j = \\vec{v}\\cdot\\vec{e}_j - \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)(\\vec{e}_i\\cdot\\vec{e}_j) \\\\ &= \\vec{v}\\cdot\\vec{e}_j - \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)\\delta_{ij} = \\vec{v}\\cdot\\vec{e}_j - \\vec{v}\\cdot\\vec{e}_j = 0. \\end{aligned}$$' +
        '<p>Với mọi $\\vec{a} = \\sum_{j=1}^m \\lambda_j\\vec{e}_j \\in \\vec{\\alpha}$, ta có $\\vec{v}_2 \\cdot \\vec{a} = \\sum_{j=1}^m \\lambda_j(\\vec{v}_2 \\cdot \\vec{e}_j) = 0$, nên $\\vec{v}_2 \\in \\vec{\\alpha}^\\perp$. Vậy $\\mathbf{V}_E^n = \\vec{\\alpha} + \\vec{\\alpha}^\\perp$; kết hợp $\\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp = \\{\\vec{0}\\}$ suy ra $\\mathbf{V}_E^n = \\vec{\\alpha} \\oplus \\vec{\\alpha}^\\perp$ và $\\dim\\vec{\\alpha}^\\perp = n - \\dim\\vec{\\alpha}$.</p>',

        '<p>Do $\\mathbf{V}_E^n = \\vec{\\alpha} \\oplus \\vec{\\alpha}^\\perp$, vectơ $\\overrightarrow{AA_0}$ phân tích duy nhất thành $\\overrightarrow{AA_0} = \\vec{w}_1 + \\vec{w}_2$ với $\\vec{w}_1 \\in \\vec{\\alpha}$ và $\\vec{w}_2 \\in \\vec{\\alpha}^\\perp$. Gọi $H$ là điểm duy nhất thỏa $\\overrightarrow{A_0H} = -\\vec{w}_1$.</p>' +
        '<p>Vì $-\\vec{w}_1 \\in \\vec{\\alpha}$ nên $H \\in A_0 + \\vec{\\alpha} = \\alpha$. Theo hệ thức Chasles:</p>' +
        '$$\\overrightarrow{AH} = \\overrightarrow{AA_0} + \\overrightarrow{A_0H} = (\\vec{w}_1 + \\vec{w}_2) - \\vec{w}_1 = \\vec{w}_2 \\in \\vec{\\alpha}^\\perp.$$' +
        '<p>(Nếu $H\' \\in \\alpha$ cũng thỏa $\\overrightarrow{AH\'} \\in \\vec{\\alpha}^\\perp$ thì $\\overrightarrow{HH\'} = \\overrightarrow{AH\'} - \\overrightarrow{AH} \\in \\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp = \\{\\vec{0}\\}$, nên $H\' = H$: hình chiếu vuông góc $H$ tồn tại và duy nhất.)</p>',

        '<p>Lấy $M \\in \\alpha$ bất kỳ. Khi đó $\\overrightarrow{HM} \\in \\vec{\\alpha}$ còn $\\overrightarrow{AH} \\in \\vec{\\alpha}^\\perp$, nên $\\overrightarrow{AH} \\cdot \\overrightarrow{HM} = 0$. Thay $\\overrightarrow{AM} = \\overrightarrow{AH} + \\overrightarrow{HM}$ vào bình phương độ dài:</p>' +
        '$$\\begin{aligned} d^2(A, M) &= |\\overrightarrow{AH} + \\overrightarrow{HM}|^2 = (\\overrightarrow{AH} + \\overrightarrow{HM})\\cdot(\\overrightarrow{AH} + \\overrightarrow{HM}) \\\\ &= |\\overrightarrow{AH}|^2 + 2(\\overrightarrow{AH}\\cdot\\overrightarrow{HM}) + |\\overrightarrow{HM}|^2 = d^2(A, H) + d^2(H, M) \\ge d^2(A, H). \\end{aligned}$$' +
        '<p>Lấy căn hai vế không âm được $d(A, M) \\ge d(A, H)$, và dấu bằng xảy ra $\\iff d^2(H, M) = 0 \\iff M = H$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> <strong>(1) Phân tích tổng trực tiếp $\\mathbf{V}_E^n = \\vec{\\alpha} \\oplus \\vec{\\alpha}^\\perp$.</strong> Với mọi $\\vec{u} \\in \\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp$, ta có $\\vec{u}\\cdot\\vec{u} = 0$, nên theo tính xác định dương $\\vec{u} = \\vec{0}$; do đó $\\vec{\\alpha} \\cap \\vec{\\alpha}^\\perp = \\{\\vec{0}\\}$.</p>' +
        '<p>Đặt $m = \\dim\\vec{\\alpha}$. Nếu $m = 0$ thì $\\vec{\\alpha}^\\perp = \\mathbf{V}_E^n$ và khẳng định hiển nhiên đúng. Nếu $m \\ge 1$, bằng quá trình trực chuẩn hóa Gram–Schmidt ta chọn được một cơ sở trực chuẩn $\\{\\vec{e}_1, \\dots, \\vec{e}_m\\}$ của $\\vec{\\alpha}$. Với mọi $\\vec{v} \\in \\mathbf{V}_E^n$, đặt $\\vec{v}_1 = \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)\\vec{e}_i \\in \\vec{\\alpha}$ và $\\vec{v}_2 = \\vec{v} - \\vec{v}_1$. Với mỗi $j = 1, \\dots, m$:</p>' +
        '$$\\vec{v}_2 \\cdot \\vec{e}_j = \\vec{v}\\cdot\\vec{e}_j - \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)(\\vec{e}_i\\cdot\\vec{e}_j) = \\vec{v}\\cdot\\vec{e}_j - \\sum_{i=1}^m (\\vec{v}\\cdot\\vec{e}_i)\\delta_{ij} = 0.$$' +
        '<p>Vì $\\{\\vec{e}_1, \\dots, \\vec{e}_m\\}$ sinh $\\vec{\\alpha}$, suy ra $\\vec{v}_2 \\cdot \\vec{a} = 0$ với mọi $\\vec{a} \\in \\vec{\\alpha}$, tức $\\vec{v}_2 \\in \\vec{\\alpha}^\\perp$. Vậy $\\mathbf{V}_E^n = \\vec{\\alpha} \\oplus \\vec{\\alpha}^\\perp$, kéo theo $\\dim\\vec{\\alpha}^\\perp = n - \\dim\\vec{\\alpha}$.</p>' +
        '<p><strong>(2) Tính cực tiểu của hình chiếu vuông góc.</strong> Phân tích duy nhất $\\overrightarrow{AA_0} = \\vec{w}_1 + \\vec{w}_2$ với $\\vec{w}_1 \\in \\vec{\\alpha}, \\vec{w}_2 \\in \\vec{\\alpha}^\\perp$, và chọn $H \\in \\alpha$ thỏa $\\overrightarrow{A_0H} = -\\vec{w}_1$. Khi đó $\\overrightarrow{AH} = \\overrightarrow{AA_0} + \\overrightarrow{A_0H} = \\vec{w}_2 \\in \\vec{\\alpha}^\\perp$, nên $H$ là hình chiếu vuông góc duy nhất của $A$ lên $\\alpha$. Với mọi $M \\in \\alpha$, ta có $\\overrightarrow{HM} \\in \\vec{\\alpha}$ nên $\\overrightarrow{AH} \\cdot \\overrightarrow{HM} = 0$; khai triển bình phương độ dài theo định lí Pitago:</p>' +
        '$$d^2(A, M) = |\\overrightarrow{AH} + \\overrightarrow{HM}|^2 = |\\overrightarrow{AH}|^2 + 2(\\overrightarrow{AH}\\cdot\\overrightarrow{HM}) + |\\overrightarrow{HM}|^2 = d^2(A, H) + d^2(H, M) \\ge d^2(A, H).$$' +
        '<p>Suy ra $d(A, H) \\le d(A, M)$ với mọi $M \\in \\alpha$, dấu bằng xảy ra khi và chỉ khi $M = H$. $\\blacksquare$</p>'
    },

    '2.4-u2': {
      stepDetails: [
        '<p>Đặt $\\vec{\\sigma} = \\vec{\\alpha} + \\vec{\\beta}$ và $\\vec{\\gamma} = \\vec{\\sigma}^\\perp = (\\vec{\\alpha} + \\vec{\\beta})^\\perp$. Theo mục 2.4-u1, ta có tổng trực tiếp $\\mathbf{V}_E^n = \\vec{\\sigma} \\oplus \\vec{\\gamma} = (\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\vec{\\gamma}$.</p>' +
        '<p>Vì giả thiết hai phẳng chéo nhau hoàn toàn cho $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$, nên tổng $\\vec{\\alpha} + \\vec{\\beta}$ chính là tổng trực tiếp $\\vec{\\alpha} \\oplus \\vec{\\beta}$. Do đó:</p>' +
        '$$\\mathbf{V}_E^n = \\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\vec{\\gamma},$$' +
        '<p>tức mọi vectơ trong $\\mathbf{V}_E^n$ đều phân tích duy nhất thành tổng ba vectơ thuộc $\\vec{\\alpha}, \\vec{\\beta}, \\vec{\\gamma}$.</p>',

        '<p>Áp dụng phân tích tổng trực tiếp cho vectơ $\\overrightarrow{M_1M_2}$: tồn tại duy nhất $\\vec{u} \\in \\vec{\\alpha}$, $\\vec{v} \\in \\vec{\\beta}$, $\\vec{w} \\in \\vec{\\gamma}$ sao cho $\\overrightarrow{M_1M_2} = \\vec{u} + \\vec{v} + \\vec{w}$.</p>' +
        '<p>Chứng minh $\\vec{w} \\neq \\vec{0}$ bằng phản chứng: giả sử $\\vec{w} = \\vec{0}$, khi đó $\\overrightarrow{M_1M_2} = \\vec{u} + \\vec{v}$. Gọi $P$ là điểm thỏa $\\overrightarrow{M_1P} = \\vec{u} \\in \\vec{\\alpha}$ (nên $P \\in \\alpha$); lúc này $\\overrightarrow{M_2P} = \\overrightarrow{M_1P} - \\overrightarrow{M_1M_2} = \\vec{u} - (\\vec{u} + \\vec{v}) = -\\vec{v} \\in \\vec{\\beta}$, kéo theo $P \\in \\beta$ — mâu thuẫn với $\\alpha \\cap \\beta = \\varnothing$. Vậy bắt buộc $\\vec{w} \\neq \\vec{0}$.</p>',

        '<p><strong>Chứng minh tồn tại:</strong> Lấy điểm duy nhất $I \\in \\alpha$ thỏa $\\overrightarrow{M_1I} = \\vec{u} \\in \\vec{\\alpha}$ và điểm duy nhất $J \\in \\beta$ thỏa $\\overrightarrow{M_2J} = -\\vec{v} \\in \\vec{\\beta}$. Theo hệ thức Chasles:</p>' +
        '$$\\overrightarrow{IJ} = \\overrightarrow{IM_1} + \\overrightarrow{M_1M_2} + \\overrightarrow{M_2J} = (-\\vec{u}) + (\\vec{u} + \\vec{v} + \\vec{w}) + (-\\vec{v}) = \\vec{w}.$$' +
        '<p>Vì $\\vec{w} \\neq \\vec{0}$ nên $I \\neq J$, xác định đường thẳng $\\Delta = IJ$ cắt $\\alpha$ tại $I$ và cắt $\\beta$ tại $J$. Hơn nữa $\\overrightarrow{IJ} = \\vec{w} \\in (\\vec{\\alpha} + \\vec{\\beta})^\\perp$, nên $\\overrightarrow{IJ} \\perp \\vec{\\alpha}$ và $\\overrightarrow{IJ} \\perp \\vec{\\beta}$, tức $\\Delta$ là một đường vuông góc chung của $\\alpha$ và $\\beta$.</p>',

        '<p><strong>Chứng minh duy nhất:</strong> Giả sử đường thẳng $\\Delta\'$ cũng vuông góc chung với $\\alpha, \\beta$, cắt $\\alpha$ tại $I\'$ và cắt $\\beta$ tại $J\'$. Khi đó $\\vec{u}\' = \\overrightarrow{M_1I\'} \\in \\vec{\\alpha}$, $\\vec{v}\' = \\overrightarrow{J\'M_2} = -\\overrightarrow{M_2J\'} \\in \\vec{\\beta}$, và $\\vec{w}\' = \\overrightarrow{I\'J\'} \\in (\\vec{\\alpha} + \\vec{\\beta})^\\perp = \\vec{\\gamma}$.</p>' +
        '<p>Theo hệ thức Chasles, $\\overrightarrow{M_1M_2} = \\overrightarrow{M_1I\'} + \\overrightarrow{I\'J\'} + \\overrightarrow{J\'M_2} = \\vec{u}\' + \\vec{v}\' + \\vec{w}\'$. Do tính duy nhất của phân tích trong tổng trực tiếp $\\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\vec{\\gamma}$, ta có $\\vec{u}\' = \\vec{u}$, $\\vec{v}\' = \\vec{v}$, $\\vec{w}\' = \\vec{w}$, suy ra $\\overrightarrow{M_1I\'} = \\overrightarrow{M_1I}$ và $\\overrightarrow{M_2J\'} = \\overrightarrow{M_2J}$, tức $I\' = I$, $J\' = J$ và $\\Delta\' = \\Delta$.</p>',

        '<p>Với mọi $M \\in \\alpha$ và $N \\in \\beta$, tách $\\overrightarrow{MN} = \\overrightarrow{MI} + \\overrightarrow{IJ} + \\overrightarrow{JN} = \\overrightarrow{IJ} + (\\overrightarrow{MI} + \\overrightarrow{JN})$. Ta có $\\overrightarrow{MI} \\in \\vec{\\alpha}$ và $\\overrightarrow{JN} \\in \\vec{\\beta}$, nên $\\overrightarrow{MI} + \\overrightarrow{JN} \\in \\vec{\\alpha} + \\vec{\\beta}$; trong khi $\\overrightarrow{IJ} = \\vec{w} \\in (\\vec{\\alpha} + \\vec{\\beta})^\\perp$, dẫn tới $\\overrightarrow{IJ} \\cdot (\\overrightarrow{MI} + \\overrightarrow{JN}) = 0$.</p>' +
        '<p>Khai triển bình phương độ dài theo định lí Pitago:</p>' +
        '$$d^2(M, N) = |\\overrightarrow{IJ} + (\\overrightarrow{MI} + \\overrightarrow{JN})|^2 = |\\overrightarrow{IJ}|^2 + |\\overrightarrow{MI} + \\overrightarrow{JN}|^2 = d^2(I, J) + |\\overrightarrow{MI} + \\overrightarrow{JN}|^2 \\ge d^2(I, J).$$' +
        '<p>Dấu bằng xảy ra $\\iff \\overrightarrow{MI} + \\overrightarrow{JN} = \\vec{0} \\iff \\overrightarrow{MI} = -\\overrightarrow{JN} \\in \\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\} \\iff M = I$ và $N = J$. Vậy $d(\\alpha, \\beta) = \\min_{M \\in \\alpha, N \\in \\beta} d(M, N) = d(I, J)$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Đặt $\\vec{\\gamma} = (\\vec{\\alpha} + \\vec{\\beta})^\\perp$. Theo mục 2.4-u1 kết hợp giả thiết $\\vec{\\alpha} \\cap \\vec{\\beta} = \\{\\vec{0}\\}$, ta có phân tích tổng trực tiếp:</p>' +
        '$$\\mathbf{V}_E^n = (\\vec{\\alpha} + \\vec{\\beta}) \\oplus \\vec{\\gamma} = \\vec{\\alpha} \\oplus \\vec{\\beta} \\oplus \\vec{\\gamma}.$$' +
        '<p>Do đó tồn tại duy nhất bộ ba $\\vec{u} \\in \\vec{\\alpha}$, $\\vec{v} \\in \\vec{\\beta}$, $\\vec{w} \\in \\vec{\\gamma}$ thỏa $\\overrightarrow{M_1M_2} = \\vec{u} + \\vec{v} + \\vec{w}$. Nếu $\\vec{w} = \\vec{0}$ thì điểm $P$ xác định bởi $\\overrightarrow{M_1P} = \\vec{u}$ thuộc cả $\\alpha$ lẫn $\\beta$ (vì $\\overrightarrow{M_2P} = -\\vec{v} \\in \\vec{\\beta}$), trái với $\\alpha \\cap \\beta = \\varnothing$; suy ra $\\vec{w} \\neq \\vec{0}$.</p>' +
        '<p><strong>Tồn tại:</strong> Chọn $I \\in \\alpha$ sao cho $\\overrightarrow{M_1I} = \\vec{u}$ và $J \\in \\beta$ sao cho $\\overrightarrow{M_2J} = -\\vec{v}$. Theo hệ thức Chasles:</p>' +
        '$$\\overrightarrow{IJ} = \\overrightarrow{IM_1} + \\overrightarrow{M_1M_2} + \\overrightarrow{M_2J} = -\\vec{u} + (\\vec{u} + \\vec{v} + \\vec{w}) - \\vec{v} = \\vec{w} \\in \\vec{\\gamma} \\setminus \\{\\vec{0}\\}.$$' +
        '<p>Vì $\\vec{w} \\neq \\vec{0}$ và $\\vec{w} \\perp (\\vec{\\alpha} + \\vec{\\beta})$, đường thẳng $\\Delta = IJ$ cắt và vuông góc với cả $\\alpha$ lẫn $\\beta$.</p>' +
        '<p><strong>Duy nhất:</strong> Nếu $I\' \\in \\alpha, J\' \\in \\beta$ cũng tạo thành đường vuông góc chung thì $\\overrightarrow{M_1I\'} \\in \\vec{\\alpha}$, $\\overrightarrow{J\'M_2} \\in \\vec{\\beta}$, $\\overrightarrow{I\'J\'} \\in \\vec{\\gamma}$ và $\\overrightarrow{M_1M_2} = \\overrightarrow{M_1I\'} + \\overrightarrow{J\'M_2} + \\overrightarrow{I\'J\'}$. Tính duy nhất của tổng trực tiếp ép $\\overrightarrow{M_1I\'} = \\vec{u} = \\overrightarrow{M_1I}$ và $\\overrightarrow{M_2J\'} = -\\vec{v} = \\overrightarrow{M_2J}$, nên $I\' = I, J\' = J$.</p>' +
        '<p><strong>Khoảng cách nhỏ nhất:</strong> Với mọi $M \\in \\alpha, N \\in \\beta$, ta có $\\overrightarrow{MI} + \\overrightarrow{JN} \\in \\vec{\\alpha} + \\vec{\\beta} \\perp \\overrightarrow{IJ}$, nên theo Pitago:</p>' +
        '$$d^2(M, N) = |\\overrightarrow{IJ} + (\\overrightarrow{MI} + \\overrightarrow{JN})|^2 = d^2(I, J) + |\\overrightarrow{MI} + \\overrightarrow{JN}|^2 \\ge d^2(I, J).$$' +
        '<p>Dấu bằng đạt được duy nhất tại $M = I, N = J$. Vậy $d(\\alpha, \\beta) = d(I, J)$. $\\blacksquare$</p>'
    },

    '2.4-u3': {
      stepDetails: [
        '<p>Chọn một điểm cố định $Y_0(y_1^0, \\dots, y_n^0) \\in H$ (luôn tồn tại vì $\\vec{n} = (a_1, \\dots, a_n) \\neq \\vec{0}$). Một vectơ $\\vec{v} = (v_1, \\dots, v_n)$ thuộc phương $\\vec{H}$ khi và chỉ khi $Y_0 + \\vec{v} \\in H$:</p>' +
        '$$\\sum_{i=1}^n a_i(y_i^0 + v_i) + b = 0 \\iff \\left(\\sum_{i=1}^n a_i y_i^0 + b\\right) + \\sum_{i=1}^n a_i v_i = 0 \\iff \\sum_{i=1}^n a_i v_i = 0.$$' +
        '<p>Nhờ mục tiêu trực chuẩn, $\\sum_{i=1}^n a_i v_i = \\vec{n} \\cdot \\vec{v}$, nên $\\vec{H} = (\\operatorname{span}\\{\\vec{n}\\})^\\perp$. Vì $\\dim\\vec{H}^\\perp = n - (n - 1) = 1$ và $\\vec{n} \\in \\vec{H}^\\perp \\setminus \\{\\vec{0}\\}$, suy ra $\\vec{H}^\\perp = \\operatorname{span}\\{\\vec{n}\\}$.</p>',

        '<p>Theo mục 2.4-u1, $M$ có duy nhất hình chiếu vuông góc $H_0(y_1, \\dots, y_n)$ lên $H$, được đặc trưng bởi $H_0 \\in H$ và $\\overrightarrow{H_0M} \\in \\vec{H}^\\perp = \\operatorname{span}\\{\\vec{n}\\}$.</p>' +
        '<p>Do đó tồn tại duy nhất $t \\in \\mathbf{R}$ sao cho $\\overrightarrow{H_0M} = t\\vec{n}$. Viết theo từng tọa độ $i = 1, \\dots, n$:</p>' +
        '$$x_i - y_i = t a_i \\iff y_i = x_i - t a_i \\qquad (i = 1, \\dots, n).$$',

        '<p>Vì $H_0 \\in H$, thế $y_i = x_i - t a_i$ vào phương trình của siêu phẳng $H$ rồi tách tổng theo tính tuyến tính:</p>' +
        '$$\\sum_{i=1}^n a_i(x_i - t a_i) + b = 0 \\iff \\left(\\sum_{i=1}^n a_i x_i + b\\right) - t\\sum_{i=1}^n a_i^2 = 0.$$' +
        '<p>Trong mục tiêu trực chuẩn, $\\sum_{i=1}^n a_i^2 = |\\vec{n}|^2 > 0$ (vì $\\vec{n} \\neq \\vec{0}$), nên phương trình bậc nhất theo $t$ giải được duy nhất.</p>',

        '<p>Từ bước trên rút ra $t = \\frac{\\sum_{i=1}^n a_i x_i + b}{|\\vec{n}|^2}$. Theo tính cực tiểu của hình chiếu vuông góc (mục 2.4-u1), $d(M, H) = d(M, H_0) = |\\overrightarrow{H_0M}| = |t\\vec{n}| = |t|\\,|\\vec{n}|$. Thay $t$ và rút gọn $|\\vec{n}|$:</p>' +
        '$$d(M, H) = \\frac{\\left|\\sum_{i=1}^n a_i x_i + b\\right|}{|\\vec{n}|^2} \\cdot |\\vec{n}| = \\frac{\\left|\\sum_{i=1}^n a_i x_i + b\\right|}{|\\vec{n}|} = \\frac{\\left|\\sum_{i=1}^n a_i x_i + b\\right|}{\\sqrt{\\sum_{i=1}^n a_i^2}}.$$'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Trong mục tiêu trực chuẩn của $\\mathbf{E}^n$, đặt $\\vec{n} = (a_1, \\dots, a_n) \\neq \\vec{0}$. Lấy $Y_0(y_1^0, \\dots, y_n^0) \\in H$; một vectơ $\\vec{v} = (v_1, \\dots, v_n)$ thuộc phương $\\vec{H}$ khi và chỉ khi $\\sum_{i=1}^n a_i(y_i^0 + v_i) + b = 0 \\iff \\sum_{i=1}^n a_i v_i = 0 \\iff \\vec{n}\\cdot\\vec{v} = 0$. Do đó $\\vec{H} = (\\operatorname{span}\\{\\vec{n}\\})^\\perp$, kéo theo bù vuông góc $\\vec{H}^\\perp = \\operatorname{span}\\{\\vec{n}\\}$.</p>' +
        '<p>Gọi $H_0(y_1, \\dots, y_n)$ là hình chiếu vuông góc của $M$ lên $H$. Khi đó $H_0 \\in H$ và $\\overrightarrow{H_0M} \\in \\vec{H}^\\perp$, nên tồn tại duy nhất $t \\in \\mathbf{R}$ sao cho $\\overrightarrow{H_0M} = t\\vec{n}$, tức $y_i = x_i - t a_i$ với mọi $i = 1, \\dots, n$. Thay vào phương trình của $H$:</p>' +
        '$$\\sum_{i=1}^n a_i(x_i - t a_i) + b = 0 \\iff t\\sum_{i=1}^n a_i^2 = \\sum_{i=1}^n a_i x_i + b.$$' +
        '<p>Vì $\\sum_{i=1}^n a_i^2 = |\\vec{n}|^2 > 0$, ta giải được $t = \\frac{\\sum_{i=1}^n a_i x_i + b}{|\\vec{n}|^2}$. Theo mục 2.4-u1:</p>' +
        '$$d(M, H) = d(M, H_0) = |\\overrightarrow{H_0M}| = |t|\\,|\\vec{n}| = \\frac{\\left|\\sum_{i=1}^n a_i x_i + b\\right|}{|\\vec{n}|^2} \\cdot |\\vec{n}| = \\frac{\\left|\\sum_{i=1}^n a_i x_i + b\\right|}{\\sqrt{\\sum_{i=1}^n a_i^2}}.$$' +
        '<p>Vậy công thức khoảng cách từ điểm $M$ đến siêu phẳng $H$ được chứng minh. $\\blacksquare$</p>'
    },

    '2.4-u4': {
      stepDetails: [
        '<p>Ký hiệu ma trận Gram $G = G(\\vec{u}_1, \\dots, \\vec{u}_m) = (\\vec{u}_i \\cdot \\vec{u}_j)_{m \\times m}$ và định thức Gram $\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) = \\det G$. Vì $\\{\\vec{u}_1, \\dots, \\vec{u}_m\\}$ là cơ sở của $\\vec{\\alpha}$ nên độc lập tuyến tính; nếu $P$ là ma trận chuyển từ một cơ sở trực chuẩn của $\\vec{\\alpha}$ sang $\\{\\vec{u}_i\\}$ (theo hàng) thì $\\det P \\neq 0$ và $G = PP^T$.</p>' +
        '<p>Suy ra $\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) = \\det(PP^T) = (\\det P)^2 > 0$, nên mẫu số dương chặt và phép chia lẫn khai căn sau cùng hoàn toàn xác định.</p>',

        '<p>Gọi $H$ là hình chiếu vuông góc của $M$ lên $\\alpha$ (tồn tại và duy nhất theo mục 2.4-u1). Vì $A, H \\in \\alpha$ nên $\\overrightarrow{AH} \\in \\vec{\\alpha} = \\operatorname{span}\\{\\vec{u}_1, \\dots, \\vec{u}_m\\}$, do đó tồn tại duy nhất $c_1, \\dots, c_m \\in \\mathbf{R}$ sao cho $\\overrightarrow{AH} = \\sum_{k=1}^m c_k\\vec{u}_k$.</p>' +
        '<p>Theo hệ thức Chasles, $\\overrightarrow{HM} = \\overrightarrow{AM} - \\overrightarrow{AH} = \\overrightarrow{AM} - \\sum_{k=1}^m c_k\\vec{u}_k$. Vì $\\overrightarrow{HM} \\in \\vec{\\alpha}^\\perp$, ta có:</p>' +
        '$$\\vec{u}_i \\cdot \\overrightarrow{HM} = \\overrightarrow{HM} \\cdot \\vec{u}_i = 0 \\qquad (\\forall i = 1, \\dots, m).$$',

        '<p>Xét ma trận Gram cấp $(m+1)$ là $G\' = G(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM})$ có hàng $i$ ($1 \\le i \\le m$) gồm $(\\vec{u}_i\\cdot\\vec{u}_1, \\dots, \\vec{u}_i\\cdot\\vec{u}_m, \\vec{u}_i\\cdot\\overrightarrow{AM})$ và hàng $m+1$ gồm $(\\overrightarrow{AM}\\cdot\\vec{u}_1, \\dots, \\overrightarrow{AM}\\cdot\\vec{u}_m, \\overrightarrow{AM}\\cdot\\overrightarrow{AM})$.</p>' +
        '<ul>' +
        '<li><strong>Phép biến đổi hàng</strong> $R_{m+1} \\leftarrow R_{m+1} - \\sum_{k=1}^m c_k R_k$: nhờ tính tuyến tính ở biến thứ nhất, phần tử $(m+1, j)$ ($1 \\le j \\le m$) trở thành $\\left(\\overrightarrow{AM} - \\sum_{k=1}^m c_k\\vec{u}_k\\right)\\cdot\\vec{u}_j = \\overrightarrow{HM}\\cdot\\vec{u}_j$, còn phần tử $(m+1, m+1)$ trở thành $\\overrightarrow{HM}\\cdot\\overrightarrow{AM}$.</li>' +
        '<li><strong>Phép biến đổi cột</strong> $C_{m+1} \\leftarrow C_{m+1} - \\sum_{k=1}^m c_k C_k$: nhờ tính tuyến tính ở biến thứ hai, phần tử $(i, m+1)$ ($1 \\le i \\le m$) trở thành $\\vec{u}_i\\cdot\\overrightarrow{HM}$, còn phần tử $(m+1, m+1)$ trở thành $\\overrightarrow{HM}\\cdot\\left(\\overrightarrow{AM} - \\sum_{k=1}^m c_k\\vec{u}_k\\right) = \\overrightarrow{HM}\\cdot\\overrightarrow{HM}$.</li>' +
        '</ul>' +
        '<p>Cả hai phép biến đổi sơ cấp loại $3$ này đều giữ nguyên định thức và không đụng tới khối $m \\times m$ góc trên trái.</p>',

        '<p>Thay các điều kiện trực giao $\\vec{u}_i \\cdot \\overrightarrow{HM} = \\overrightarrow{HM} \\cdot \\vec{u}_j = 0$ ($1 \\le i, j \\le m$) và $\\overrightarrow{HM}\\cdot\\overrightarrow{HM} = |\\overrightarrow{HM}|^2$ vào ma trận $G\'\'$ thu được sau hai phép biến đổi:</p>' +
        '$$G\'\' = \\begin{pmatrix} \\vec{u}_1\\cdot\\vec{u}_1 & \\cdots & \\vec{u}_1\\cdot\\vec{u}_m & 0 \\\\ \\vdots & \\ddots & \\vdots & \\vdots \\\\ \\vec{u}_m\\cdot\\vec{u}_1 & \\cdots & \\vec{u}_m\\cdot\\vec{u}_m & 0 \\\\ 0 & \\cdots & 0 & |\\overrightarrow{HM}|^2 \\end{pmatrix} = \\begin{pmatrix} G(\\vec{u}_1, \\dots, \\vec{u}_m) & \\mathbf{0} \\\\ \\mathbf{0}^T & |\\overrightarrow{HM}|^2 \\end{pmatrix}.$$',

        '<p>Khai triển định thức của ma trận khối đường chéo $G\'\'$ theo hàng cuối (chỉ có duy nhất phần tử góc $(m+1, m+1)$ khác $0$, với dấu $(-1)^{2(m+1)} = +1$):</p>' +
        '$$\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM}) = \\det G\' = \\det G\'\' = \\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) \\cdot |\\overrightarrow{HM}|^2.$$' +
        '<p>Chia hai vế cho $\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) > 0$ và lấy căn bậc hai không âm (vì $d(M, \\alpha) = d(M, H) = |\\overrightarrow{HM}| \\ge 0$):</p>' +
        '$$d(M, \\alpha) = |\\overrightarrow{HM}| = \\sqrt{\\frac{\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM})}{\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m)}}.$$'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Vì $\\{\\vec{u}_1, \\dots, \\vec{u}_m\\}$ là cơ sở của $\\vec{\\alpha}$ nên độc lập tuyến tính, do đó ma trận Gram $G(\\vec{u}_1, \\dots, \\vec{u}_m) = (\\vec{u}_i \\cdot \\vec{u}_j)_{m \\times m}$ xác định dương và có định thức $\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) > 0$.</p>' +
        '<p>Gọi $H$ là hình chiếu vuông góc của $M$ lên $\\alpha$. Khi đó $\\overrightarrow{AH} \\in \\vec{\\alpha}$ nên tồn tại duy nhất $c_1, \\dots, c_m \\in \\mathbf{R}$ sao cho $\\overrightarrow{AH} = \\sum_{k=1}^m c_k\\vec{u}_k$, và vectơ $\\overrightarrow{HM} = \\overrightarrow{AM} - \\sum_{k=1}^m c_k\\vec{u}_k$ thuộc $\\vec{\\alpha}^\\perp$, tức $\\vec{u}_i \\cdot \\overrightarrow{HM} = \\overrightarrow{HM} \\cdot \\vec{u}_i = 0$ với mọi $i = 1, \\dots, m$.</p>' +
        '<p>Trên ma trận Gram cấp $m+1$ là $G\' = G(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM})$, thực hiện lần lượt phép biến đổi hàng $R_{m+1} \\leftarrow R_{m+1} - \\sum_{k=1}^m c_k R_k$ rồi phép biến đổi cột $C_{m+1} \\leftarrow C_{m+1} - \\sum_{k=1}^m c_k C_k$. Hai phép biến đổi này giữ nguyên định thức và nhờ tính song tuyến tính của tích vô hướng, thay thế vectơ $\\overrightarrow{AM}$ bằng $\\overrightarrow{AM} - \\sum_{k=1}^m c_k\\vec{u}_k = \\overrightarrow{HM}$. Do $\\overrightarrow{HM} \\perp \\vec{u}_i$ ($\\forall i$), ma trận thu được có dạng khối đường chéo:</p>' +
        '$$G\'\' = \\begin{pmatrix} G(\\vec{u}_1, \\dots, \\vec{u}_m) & \\mathbf{0} \\\\ \\mathbf{0}^T & |\\overrightarrow{HM}|^2 \\end{pmatrix}.$$' +
        '<p>Khai triển định thức theo hàng cuối, ta được:</p>' +
        '$$\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM}) = \\det G\' = \\det G\'\' = \\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) \\cdot |\\overrightarrow{HM}|^2.$$' +
        '<p>Chia hai vế cho $\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m) > 0$ và lấy căn bậc hai hai vế không âm, kết hợp $d(M, \\alpha) = |\\overrightarrow{HM}|$ (mục 2.4-u1), suy ra $d(M, \\alpha) = \\sqrt{\\frac{\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m, \\overrightarrow{AM})}{\\Gamma(\\vec{u}_1, \\dots, \\vec{u}_m)}}$. $\\blacksquare$</p>'
    },

    '2.5-u1': {
      stepDetails: [
        '<p>Vì $\\vec{a} \\neq \\vec{0}$ và $\\vec{b} \\neq \\vec{0}$, tiên đề xác định dương cho $|\\vec{a}| > 0$ và $|\\vec{b}| > 0$, nên $|\\vec{a}|\\,|\\vec{b}| > 0$. Áp dụng bất đẳng thức Cauchy–Schwarz (mục 2.1-u1): $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|$, tức $-|\\vec{a}|\\,|\\vec{b}| \\le \\vec{a}\\cdot\\vec{b} \\le |\\vec{a}|\\,|\\vec{b}|$.</p>' +
        '<p>Chia cả ba vế cho số dương $|\\vec{a}|\\,|\\vec{b}|$ ta được chặn chặt:</p>' +
        '$$-1 \\le \\frac{\\vec{a} \\cdot \\vec{b}}{|\\vec{a}|\\,|\\vec{b}|} \\le 1.$$',

        '<p>Xét hàm $h(\\varphi) = \\cos\\varphi$ trên đoạn $[0, \\pi]$: $h$ liên tục trên $[0, \\pi]$ và có đạo hàm $h\'(\\varphi) = -\\sin\\varphi < 0$ trên $(0, \\pi)$, nên $h$ nghịch biến chặt từ $h(0) = 1$ xuống $h(\\pi) = -1$.</p>' +
        '<p>Do đó $\\cos: [0, \\pi] \\to [-1, 1]$ là một song ánh. Vì $r = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\,|\\vec{b}|} \\in [-1, 1]$, tồn tại duy nhất $\\varphi = \\arccos r \\in [0, \\pi]$ thỏa $\\cos\\varphi = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\,|\\vec{b}|}$.</p>',

        '<p>Mọi vectơ chỉ phương khác của $\\Delta_1, \\Delta_2$ đều có dạng $\\vec{a}\' = \\lambda\\vec{a}$, $\\vec{b}\' = \\mu\\vec{b}$ với $\\lambda, \\mu \\in \\mathbf{R} \\setminus \\{0\\}$. Tính lại tỉ số côsin cho cặp đại diện mới:</p>' +
        '$$\\frac{\\vec{a}\' \\cdot \\vec{b}\'}{|\\vec{a}\'|\\,|\\vec{b}\'|} = \\frac{(\\lambda\\vec{a}) \\cdot (\\mu\\vec{b})}{|\\lambda\\vec{a}|\\,|\\mu\\vec{b}|} = \\frac{\\lambda\\mu(\\vec{a}\\cdot\\vec{b})}{|\\lambda|\\,|\\vec{a}|\\,|\\mu|\\,|\\vec{b}|} = \\frac{\\lambda\\mu}{|\\lambda\\mu|} \\cdot \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\,|\\vec{b}|} = \\operatorname{sgn}(\\lambda\\mu)\\cos\\varphi.$$' +
        '<p>Nếu chọn $\\lambda\\mu < 0$ thì tỉ số đổi thành $-\\cos\\varphi = \\cos(\\pi - \\varphi)$, biến góc từ $\\varphi$ sang $\\pi - \\varphi$ (khác $\\varphi$ khi $\\varphi \\neq \\frac{\\pi}{2}$); do đó công thức không trị tuyệt đối không xác định tốt trên tập hai đường thẳng.</p>',

        '<p>Lấy giá trị tuyệt đối ở tử số để triệt tiêu hệ số dấu $|\\operatorname{sgn}(\\lambda\\mu)| = |\\pm 1| = 1$:</p>' +
        '$$\\frac{|\\vec{a}\' \\cdot \\vec{b}\'|}{|\\vec{a}\'|\\,|\\vec{b}\'|} = \\left|\\operatorname{sgn}(\\lambda\\mu) \\cdot \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\,|\\vec{b}|}\\right| = \\frac{|\\vec{a} \\cdot \\vec{b}|}{|\\vec{a}|\\,|\\vec{b}|} \\in [0, 1].$$' +
        '<p>Vì $\\cos: [0, \\frac{\\pi}{2}] \\to [0, 1]$ là song ánh nghịch biến chặt, tồn tại duy nhất $\\theta \\in [0, \\frac{\\pi}{2}]$ thỏa $\\cos\\theta = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}|\\,|\\vec{b}|}$, hoàn toàn độc lập với cách chọn VTCP. Cụ thể, nếu $\\varphi \\le \\frac{\\pi}{2}$ thì $\\theta = \\varphi$, còn nếu $\\varphi > \\frac{\\pi}{2}$ thì $\\cos(\\pi - \\varphi) = -\\cos\\varphi = |\\cos\\varphi|$ nên $\\theta = \\pi - \\varphi = \\min(\\varphi, \\pi - \\varphi)$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> <strong>(1) Góc giữa hai vectơ.</strong> Với $\\vec{a}, \\vec{b} \\neq \\vec{0}$, ta có $|\\vec{a}|\\,|\\vec{b}| > 0$. Theo bất đẳng thức Cauchy–Schwarz (mục 2.1-u1), $|\\vec{a}\\cdot\\vec{b}| \\le |\\vec{a}|\\,|\\vec{b}|$, suy ra:</p>' +
        '$$-1 \\le \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\,|\\vec{b}|} \\le 1.$$' +
        '<p>Vì hàm $\\cos: [0, \\pi] \\to [-1, 1]$ liên tục và nghịch biến chặt nên là một song ánh. Do đó tồn tại duy nhất $\\varphi \\in [0, \\pi]$ thỏa $\\cos\\varphi = \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\,|\\vec{b}|}$, gọi là góc giữa hai vectơ $\\vec{a}, \\vec{b}$.</p>' +
        '<p><strong>(2) Góc giữa hai đường thẳng.</strong> Một cặp vectơ chỉ phương bất kỳ khác của $\\Delta_1, \\Delta_2$ có dạng $\\vec{a}\' = \\lambda\\vec{a}$, $\\vec{b}\' = \\mu\\vec{b}$ ($\\lambda, \\mu \\in \\mathbf{R}\\setminus\\{0\\}$). Ta tính được:</p>' +
        '$$\\frac{\\vec{a}\'\\cdot\\vec{b}\'}{|\\vec{a}\'|\\,|\\vec{b}\'|} = \\frac{\\lambda\\mu}{|\\lambda\\mu|} \\cdot \\frac{\\vec{a}\\cdot\\vec{b}}{|\\vec{a}|\\,|\\vec{b}|} = \\pm \\cos\\varphi.$$' +
        '<p>Khi $\\lambda\\mu < 0$, góc đổi từ $\\varphi$ sang góc bù $\\pi - \\varphi$ nên công thức không trị tuyệt đối phụ thuộc cách chọn đại diện. Lấy giá trị tuyệt đối ta khử được dấu $\\pm 1$:</p>' +
        '$$\\frac{|\\vec{a}\'\\cdot\\vec{b}\'|}{|\\vec{a}\'|\\,|\\vec{b}\'|} = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}|\\,|\\vec{b}|} \\in [0, 1].$$' +
        '<p>Vì $\\cos: [0, \\frac{\\pi}{2}] \\to [0, 1]$ là song ánh, tồn tại duy nhất $\\theta = \\min(\\varphi, \\pi - \\varphi) \\in [0, \\frac{\\pi}{2}]$ thỏa $\\cos\\theta = \\frac{|\\vec{a}\\cdot\\vec{b}|}{|\\vec{a}|\\,|\\vec{b}|}$, không phụ thuộc việc chọn vectơ chỉ phương của $\\Delta_1, \\Delta_2$. $\\blacksquare$</p>'
    },

    '2.5-u2': {
      stepDetails: [
        '<p>Vì $H$ là siêu phẳng có pháp tuyến $\\vec{n} \\neq \\vec{0}$, ta có $\\vec{H} = (\\operatorname{span}\\{\\vec{n}\\})^\\perp$ và theo mục 2.4-u1: $\\mathbf{V}_E^n = \\vec{H} \\oplus \\operatorname{span}\\{\\vec{n}\\}$. Do đó $\\vec{u}$ phân tích duy nhất thành $\\vec{u} = \\vec{u}_H + \\vec{u}_n$ với $\\vec{u}_H \\in \\vec{H}$ và $\\vec{u}_n = \\lambda\\vec{n}$.</p>' +
        '<p>Nhân vô hướng hai vế với $\\vec{n}$ (dùng $\\vec{u}_H \\cdot \\vec{n} = 0$): $\\vec{u}\\cdot\\vec{n} = \\lambda|\\vec{n}|^2 \\implies \\lambda = \\frac{\\vec{u}\\cdot\\vec{n}}{|\\vec{n}|^2}$. Suy ra:</p>' +
        '$$\\vec{u}_n = \\frac{\\vec{u}\\cdot\\vec{n}}{|\\vec{n}|^2}\\vec{n}, \\qquad |\\vec{u}_n| = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{n}|^2}|\\vec{n}| = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{n}|}.$$',

        '<p><strong>Trường hợp 1:</strong> $\\vec{u}_H = \\vec{0}$. Khi đó $\\vec{u} = \\vec{u}_n = \\lambda\\vec{n}$ với $\\lambda \\neq 0$ (vì $\\vec{u} \\neq \\vec{0}$), tức $d \\perp H$ và hình chiếu vuông góc của $d$ lên $H$ suy biến thành một điểm. Theo định nghĩa, $\\varphi = \\frac{\\pi}{2}$ nên $\\sin\\varphi = 1$.</p>' +
        '<p>Kiểm tra vế phải:</p>' +
        '$$\\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|} = \\frac{|\\lambda\\vec{n} \\cdot \\vec{n}|}{|\\lambda\\vec{n}|\\,|\\vec{n}|} = \\frac{|\\lambda|\\,|\\vec{n}|^2}{|\\lambda|\\,|\\vec{n}|^2} = 1 = \\sin\\frac{\\pi}{2}.$$' +
        '<p>Vậy công thức đúng trong trường hợp $d \\perp H$.</p>',

        '<p><strong>Trường hợp 2:</strong> $\\vec{u}_H \\neq \\vec{0}$. Khi đó hình chiếu vuông góc của $d$ lên $H$ là đường thẳng $d\'$ có vectơ chỉ phương $\\vec{u}_H$, và theo định nghĩa $\\varphi = (\\widehat{d, d\'}) \\in [0, \\frac{\\pi}{2}]$.</p>' +
        '<p>Áp dụng công thức góc giữa hai đường thẳng (mục 2.5-u1) và khai triển với $\\vec{u}_n \\cdot \\vec{u}_H = 0$:</p>' +
        '$$\\cos\\varphi = \\frac{|\\vec{u} \\cdot \\vec{u}_H|}{|\\vec{u}|\\,|\\vec{u}_H|} = \\frac{|(\\vec{u}_H + \\vec{u}_n) \\cdot \\vec{u}_H|}{|\\vec{u}|\\,|\\vec{u}_H|} = \\frac{|\\vec{u}_H \\cdot \\vec{u}_H + 0|}{|\\vec{u}|\\,|\\vec{u}_H|} = \\frac{|\\vec{u}_H|^2}{|\\vec{u}|\\,|\\vec{u}_H|} = \\frac{|\\vec{u}_H|}{|\\vec{u}|}.$$',

        '<p>Vì $\\vec{u}_H \\perp \\vec{u}_n$, theo định lí Pitago ta có $|\\vec{u}|^2 = |\\vec{u}_H + \\vec{u}_n|^2 = |\\vec{u}_H|^2 + |\\vec{u}_n|^2$, suy ra $|\\vec{u}|^2 - |\\vec{u}_H|^2 = |\\vec{u}_n|^2$. Do $\\varphi \\in [0, \\frac{\\pi}{2}]$ nên $\\sin\\varphi \\ge 0$:</p>' +
        '$$\\sin\\varphi = \\sqrt{1 - \\cos^2\\varphi} = \\sqrt{1 - \\frac{|\\vec{u}_H|^2}{|\\vec{u}|^2}} = \\sqrt{\\frac{|\\vec{u}|^2 - |\\vec{u}_H|^2}{|\\vec{u}|^2}} = \\frac{|\\vec{u}_n|}{|\\vec{u}|} = \\frac{|\\vec{u} \\cdot \\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}.$$' +
        '<p>Hơn nữa $\\cos\\left(\\frac{\\pi}{2} - \\varphi\\right) = \\sin\\varphi$, khớp với việc $\\frac{\\pi}{2} - \\varphi$ chính là góc giữa $d$ và đường thẳng pháp tuyến của $H$.</p>'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Vì $\\vec{H} = (\\operatorname{span}\\{\\vec{n}\\})^\\perp$, theo phân tích trực giao $\\mathbf{V}_E^n = \\vec{H} \\oplus \\operatorname{span}\\{\\vec{n}\\}$ (mục 2.4-u1), vectơ chỉ phương $\\vec{u}$ của $d$ phân tích duy nhất thành $\\vec{u} = \\vec{u}_H + \\vec{u}_n$, trong đó $\\vec{u}_H \\in \\vec{H}$ và $\\vec{u}_n = \\lambda\\vec{n}$. Nhân vô hướng hai vế với $\\vec{n}$ (với $\\vec{u}_H \\cdot \\vec{n} = 0$) cho $\\lambda = \\frac{\\vec{u}\\cdot\\vec{n}}{|\\vec{n}|^2}$, suy ra $\\vec{u}_n = \\frac{\\vec{u}\\cdot\\vec{n}}{|\\vec{n}|^2}\\vec{n}$ và $|\\vec{u}_n| = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{n}|}$.</p>' +
        '<p>Nếu $\\vec{u}_H = \\vec{0}$ thì $\\vec{u} = \\lambda\\vec{n}$ ($\\lambda \\neq 0$), tức $d \\perp H$. Khi đó theo định nghĩa $\\varphi = \\frac{\\pi}{2}$, và ta có $\\sin\\varphi = 1 = \\frac{|\\lambda|\\,|\\vec{n}|^2}{|\\lambda|\\,|\\vec{n}|^2} = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}$.</p>' +
        '<p>Nếu $\\vec{u}_H \\neq \\vec{0}$ thì hình chiếu vuông góc của $d$ lên $H$ là đường thẳng $d\'$ có vectơ chỉ phương $\\vec{u}_H$, và $\\varphi = (\\widehat{d, d\'}) \\in [0, \\frac{\\pi}{2}]$. Nhờ $\\vec{u}_n \\cdot \\vec{u}_H = 0$, công thức góc hai đường thẳng cho:</p>' +
        '$$\\cos\\varphi = \\frac{|\\vec{u}\\cdot\\vec{u}_H|}{|\\vec{u}|\\,|\\vec{u}_H|} = \\frac{|(\\vec{u}_H + \\vec{u}_n)\\cdot\\vec{u}_H|}{|\\vec{u}|\\,|\\vec{u}_H|} = \\frac{|\\vec{u}_H|^2}{|\\vec{u}|\\,|\\vec{u}_H|} = \\frac{|\\vec{u}_H|}{|\\vec{u}|}.$$' +
        '<p>Do $\\vec{u}_H \\perp \\vec{u}_n$, theo định lí Pitago $|\\vec{u}|^2 = |\\vec{u}_H|^2 + |\\vec{u}_n|^2$. Vì $\\varphi \\in [0, \\frac{\\pi}{2}]$ nên $\\sin\\varphi \\ge 0$, suy ra:</p>' +
        '$$\\sin\\varphi = \\cos\\left(\\frac{\\pi}{2} - \\varphi\\right) = \\sqrt{1 - \\cos^2\\varphi} = \\sqrt{\\frac{|\\vec{u}|^2 - |\\vec{u}_H|^2}{|\\vec{u}|^2}} = \\frac{|\\vec{u}_n|}{|\\vec{u}|} = \\frac{|\\vec{u}\\cdot\\vec{n}|}{|\\vec{u}|\\,|\\vec{n}|}.$$' +
        '<p>Trong cả hai trường hợp, công thức tính $\\sin\\varphi$ cho góc giữa đường thẳng $d$ và siêu phẳng $H$ đều đúng. $\\blacksquare$</p>'
    },

    '2.5-u3': {
      stepDetails: [
        '<p><strong>Trường hợp 1:</strong> $H_1 \\parallel H_2$ (hoặc $H_1 = H_2$). Khi đó $\\vec{H}_1 = \\vec{H}_2$, nên bù vuông góc một chiều của chúng trùng nhau: $\\operatorname{span}\\{\\vec{n}_1\\} = \\operatorname{span}\\{\\vec{n}_2\\}$, tức $\\vec{n}_2 = \\lambda\\vec{n}_1$ ($\\lambda \\neq 0$). Theo định nghĩa $\\varphi = 0$, và:</p>' +
        '$$\\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|} = \\frac{|\\lambda|\\,|\\vec{n}_1|^2}{|\\vec{n}_1|\\,|\\lambda|\\,|\\vec{n}_1|} = 1 = \\cos 0.$$' +
        '<p><strong>Trường hợp 2:</strong> $H_1, H_2$ không song song (cắt nhau), khi đó $\\vec{H}_1 \\neq \\vec{H}_2$ nên $\\vec{n}_1, \\vec{n}_2$ độc lập tuyến tính.</p>',

        '<p>Gọi $L = H_1 \\cap H_2 \\neq \\varnothing$. Phương của giao tuyến $L$ là giao của hai không gian phương:</p>' +
        '$$\\vec{L} = \\vec{H}_1 \\cap \\vec{H}_2 = \\{\\vec{v} \\in \\mathbf{V}_E^n : \\vec{v} \\cdot \\vec{n}_1 = 0 \\text{ và } \\vec{v} \\cdot \\vec{n}_2 = 0\\} = (\\operatorname{span}\\{\\vec{n}_1, \\vec{n}_2\\})^\\perp.$$' +
        '<p>Đặt $\\vec{\\Pi} = \\operatorname{span}\\{\\vec{n}_1, \\vec{n}_2\\}$. Vì $\\vec{n}_1, \\vec{n}_2$ độc lập tuyến tính nên $\\dim\\vec{\\Pi} = 2$. Theo mục 2.4-u1, $\\mathbf{V}_E^n = \\vec{\\Pi} \\oplus \\vec{L}$, suy ra $\\dim\\vec{L} = n - 2$ (vậy $L$ là $(n-2)$-phẳng) và $\\vec{L}^\\perp = \\vec{\\Pi}$.</p>',

        '<p>Chọn một điểm $P \\in L = H_1 \\cap H_2$ và xét $2$-phẳng $\\Pi = P + \\vec{\\Pi}$ bù vuông góc với $L$. Vì $P \\in H_i \\cap \\Pi$ ($i = 1, 2$), các giao $d_i = H_i \\cap \\Pi$ là các phẳng khác rỗng qua $P$ có phương:</p>' +
        '$$\\vec{d}_i = \\vec{H}_i \\cap \\vec{\\Pi} = \\{\\vec{v} \\in \\vec{\\Pi} : \\vec{v} \\cdot \\vec{n}_i = 0\\} \\qquad (i = 1, 2).$$' +
        '<p>Trong không gian $2$-chiều $\\vec{\\Pi}$ với $\\vec{n}_i \\in \\vec{\\Pi} \\setminus \\{\\vec{0}\\}$, mỗi $\\vec{d}_i$ là không gian con $1$-chiều vuông góc với $\\vec{n}_i$. Do đó $d_1, d_2$ là hai đường thẳng qua $P$ nằm trong $\\Pi$ thỏa $d_1 \\perp \\vec{n}_1$, $d_2 \\perp \\vec{n}_2$, và theo định nghĩa $\\varphi = \\angle(H_1, H_2) = \\angle(d_1, d_2)$.</p>',

        '<p>Theo mục 2.2-u2, $\\Pi$ là một mặt phẳng Ơclit $\\mathbf{E}^2$. Chọn cơ sở trực chuẩn $\\{\\vec{e}_1, \\vec{e}_2\\}$ của $\\vec{\\Pi}$ và xét phép quay $90^\\circ$ tuyến tính $r: \\vec{\\Pi} \\to \\vec{\\Pi}$ cho bởi $r(x\\vec{e}_1 + y\\vec{e}_2) = -y\\vec{e}_1 + x\\vec{e}_2$. Kiểm tra trực tiếp với mọi $\\vec{u} = (u_1, u_2)$, $\\vec{v} = (v_1, v_2)$ trong $\\vec{\\Pi}$:</p>' +
        '$$r(\\vec{u}) \\cdot \\vec{u} = (-u_2)u_1 + u_1 u_2 = 0, \\qquad r(\\vec{u}) \\cdot r(\\vec{v}) = (-u_2)(-v_2) + u_1 v_1 = \\vec{u} \\cdot \\vec{v}.$$' +
        '<p>Đặt $\\vec{v}_1 = r(\\vec{n}_1)$ và $\\vec{v}_2 = r(\\vec{n}_2)$; vì $\\vec{v}_i \\in \\vec{\\Pi} \\setminus \\{\\vec{0}\\}$ và $\\vec{v}_i \\perp \\vec{n}_i$ nên $\\vec{v}_1, \\vec{v}_2$ chính là vectơ chỉ phương của $d_1, d_2$. Do $r$ bảo toàn tích vô hướng và độ dài, công thức góc hai đường thẳng (mục 2.5-u1) cho:</p>' +
        '$$\\cos\\varphi = \\cos\\angle(d_1, d_2) = \\frac{|\\vec{v}_1 \\cdot \\vec{v}_2|}{|\\vec{v}_1|\\,|\\vec{v}_2|} = \\frac{|r(\\vec{n}_1) \\cdot r(\\vec{n}_2)|}{|r(\\vec{n}_1)|\\,|r(\\vec{n}_2)|} = \\frac{|\\vec{n}_1 \\cdot \\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}.$$'
      ],
      fullProof:
        '<p><strong>Chứng minh.</strong> Nếu $H_1 \\parallel H_2$ (hoặc $H_1 = H_2$) thì $\\vec{n}_1, \\vec{n}_2$ cùng phương ($\\vec{n}_2 = \\lambda\\vec{n}_1$, $\\lambda \\neq 0$); theo định nghĩa $\\varphi = 0$ và $\\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|} = 1 = \\cos 0$, công thức đúng.</p>' +
        '<p>Xét trường hợp $H_1, H_2$ cắt nhau, khi đó $\\vec{n}_1, \\vec{n}_2$ độc lập tuyến tính nên $\\vec{\\Pi} = \\operatorname{span}\\{\\vec{n}_1, \\vec{n}_2\\}$ có số chiều bằng $2$. Giao tuyến $L = H_1 \\cap H_2$ có không gian phương là:</p>' +
        '$$\\vec{L} = \\vec{H}_1 \\cap \\vec{H}_2 = \\{\\vec{v} \\in \\mathbf{V}_E^n : \\vec{v}\\cdot\\vec{n}_1 = 0,\\; \\vec{v}\\cdot\\vec{n}_2 = 0\\} = \\vec{\\Pi}^\\perp.$$' +
        '<p>Theo mục 2.4-u1, $\\mathbf{V}_E^n = \\vec{\\Pi} \\oplus \\vec{L}$, nên $L$ là $(n-2)$-phẳng có bù vuông góc là $\\vec{\\Pi}$. Lấy $P \\in L$ và xét $2$-phẳng Ơclit $\\Pi = P + \\vec{\\Pi}$ (mục 2.2-u2). Giao $d_i = H_i \\cap \\Pi$ ($i = 1, 2$) là đường thẳng qua $P$ nằm trong $\\Pi$ có phương $\\vec{d}_i = \\{\\vec{v} \\in \\vec{\\Pi} : \\vec{v}\\cdot\\vec{n}_i = 0\\}$ (tức $d_i \\perp \\vec{n}_i$), và theo định nghĩa $\\varphi = \\angle(H_1, H_2) = \\angle(d_1, d_2)$.</p>' +
        '<p>Trong cơ sở trực chuẩn $\\{\\vec{e}_1, \\vec{e}_2\\}$ của $\\vec{\\Pi}$, xét phép quay $90^\\circ$ tuyến tính $r(x\\vec{e}_1 + y\\vec{e}_2) = -y\\vec{e}_1 + x\\vec{e}_2$. Ta kiểm tra trực tiếp được $r(\\vec{u}) \\perp \\vec{u}$ và $r(\\vec{u})\\cdot r(\\vec{v}) = \\vec{u}\\cdot\\vec{v}$ với mọi $\\vec{u}, \\vec{v} \\in \\vec{\\Pi}$. Do đó $\\vec{v}_1 = r(\\vec{n}_1)$ và $\\vec{v}_2 = r(\\vec{n}_2)$ lần lượt là vectơ chỉ phương của $d_1$ và $d_2$, suy ra:</p>' +
        '$$\\cos\\varphi = \\cos\\angle(d_1, d_2) = \\frac{|r(\\vec{n}_1)\\cdot r(\\vec{n}_2)|}{|r(\\vec{n}_1)|\\,|r(\\vec{n}_2)|} = \\frac{|\\vec{n}_1\\cdot\\vec{n}_2|}{|\\vec{n}_1|\\,|\\vec{n}_2|}.$$' +
        '<p>Vậy góc giữa hai siêu phẳng bằng góc giữa hai đường thẳng pháp tuyến của chúng. $\\blacksquare$</p>'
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
