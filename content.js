// Nội dung khóa học Rubix: các chương (unit) → bài (lesson) → thẻ học + bài tập.
// Dạng bài tập: mc (chọn đáp án), tf (đúng/sai), build (xếp công thức),
// match (nối cặp). img: { kind:'net'|'iso'|'top', setup: công thức tạo trạng thái, mode:'oll'|'pll' }
(function (root) {
  const mc = (q, opts, a, explain, img) => ({ t: 'mc', q, opts, a, explain, img });
  const tf = (q, a, explain, img) => ({ t: 'tf', q, a, explain, img });
  const build = (q, answer, extra, explain) => ({ t: 'build', q, answer, extra, explain });
  const match = (q, pairs) => ({ t: 'match', q, pairs });
  // trạng thái "ca" = áp dụng công thức ngược lên khối đã giải → công thức đó sẽ giải được ca này
  const caseOf = (alg, mode) => ({ kind: 'top', setup: 'INV:' + alg, mode });
  const iso = (setup) => ({ kind: 'iso', setup });
  const net = (setup) => ({ kind: 'net', setup });

  const A = {
    sexy: "R U R' U'",
    midR: "U R U' R' U' F' U F", midL: "U' L' U L U F U' F'",
    ycross: "F R U R' U' F'", yedge: "R U R' U R U2 R' U",
    ycorner: "U R U' L' U R' U' L", twist: "R' D' R D",
    line: "F R U R' U' F'", lshape: "f R U R' U' f'", dot: "F R U R' U' F' f R U R' U' f'",
    sune: "R U R' U R U2 R'", anti: "R U2 R' U' R U' R'", H: "R U R' U R U' R' U R U2 R'",
    pi: "R U2 R2 U' R2 U' R2 U2 R", head: "R2 D R' U2 R D' R' U2 R'", T: "r U R' U' r' F R F'",
    bow: "F' r U R' U' r' F R",
    tperm: "R U R' U' R' F R2 U' R' U' R U R' F'", yperm: "F R U' R' U' R U R' F' R U R' U' R' F R F'",
    ua: "R U' R U R U R U' R' U' R2", ub: "R2 U R U R' U' R' U' R' U R'",
    hperm: "M2 U M2 U2 M2 U M2", zperm: "M' U M2 U M2 U M' U2 M2 U'"
  };

  const units = [
    {
      id: 'u1', title: 'Làm quen rubik', color: '#00a651', desc: 'Cấu tạo cục rubik và màu sắc',
      lessons: [
        {
          id: 'u1l1', title: 'Cục rubik có gì?',
          teach: [
            { pose: 'point', title: 'Ba loại mảnh', text: 'Rubik 3x3 có <b>6 ô giữa</b> (1 màu), <b>12 ô cạnh</b> (2 màu) và <b>8 ô góc</b> (3 màu).', img: iso('') },
            { pose: 'think', title: 'Ô giữa không bao giờ đổi chỗ', text: 'Ô giữa màu gì thì cả mặt đó là màu đó. Đây là "la bàn" khi giải!' }
          ],
          ex: [
            mc('Ô góc có mấy màu?', ['1 màu', '2 màu', '3 màu', '4 màu'], 2, 'Ô góc nằm ở góc nên chạm 3 mặt → 3 màu.'),
            mc('Rubik 3x3 có bao nhiêu ô cạnh?', ['6', '8', '12', '24'], 2, '12 ô cạnh, mỗi ô 2 màu.'),
            tf('Ô giữa có thể di chuyển sang mặt khác.', false, 'Ô giữa luôn đứng yên, chỉ xoay tại chỗ.'),
            mc('Có bao nhiêu ô góc?', ['4', '6', '8', '12'], 2, '8 góc: 4 ở tầng trên, 4 ở tầng dưới.'),
            match('Nối loại mảnh với số màu', [['Ô giữa', '1 màu'], ['Ô cạnh', '2 màu'], ['Ô góc', '3 màu']]),
            tf('Muốn biết mặt nào là mặt đỏ, nhìn vào ô giữa.', true, 'Đúng! Ô giữa quyết định màu của mặt.')
          ]
        },
        {
          id: 'u1l2', title: 'Màu đối diện',
          teach: [
            { pose: 'read', title: 'Các cặp màu đối nhau', text: '<b>Trắng ↔ Vàng</b>, <b>Đỏ ↔ Cam</b>, <b>Xanh lá ↔ Xanh dương</b>. Hai màu này không bao giờ nằm cạnh nhau trên một mảnh.' }
          ],
          ex: [
            mc('Mặt đối diện mặt trắng là màu gì?', ['Đỏ', 'Vàng', 'Xanh lá', 'Cam'], 1, 'Trắng đối diện vàng.'),
            mc('Mặt đối diện mặt đỏ là màu gì?', ['Cam', 'Vàng', 'Xanh dương', 'Trắng'], 0, 'Đỏ đối diện cam.'),
            tf('Có ô cạnh mang 2 màu trắng và vàng.', false, 'Trắng và vàng đối nhau nên không bao giờ nằm chung một mảnh.'),
            match('Nối các cặp màu đối diện', [['Trắng', 'Vàng'], ['Đỏ', 'Cam'], ['Xanh lá', 'Xanh dương']]),
            mc('Mảnh nào KHÔNG thể có?', ['Cạnh đỏ–trắng', 'Cạnh xanh lá–cam', 'Cạnh đỏ–cam', 'Góc trắng–đỏ–xanh lá'], 2, 'Đỏ và cam đối nhau.')
          ]
        }
      ]
    },
    {
      id: 'u2', title: 'Ký hiệu xoay', color: '#0a5cff', desc: 'R, L, U, D, F và dấu phẩy',
      lessons: [
        {
          id: 'u2l1', title: 'Tên các mặt',
          teach: [
            { pose: 'point', title: 'Mỗi mặt một chữ cái', text: '<b>F</b> trước · <b>R</b> phải · <b>L</b> trái · <b>U</b> trên · <b>D</b> dưới · <b>B</b> sau. Luôn cầm cục nhìn thẳng vào mặt trước.' }
          ],
          ex: [
            mc('Chữ U là mặt nào?', ['Mặt dưới', 'Mặt trên', 'Mặt trái', 'Mặt sau'], 1, 'U = Up = mặt trên.'),
            mc('Mặt trước ký hiệu là gì?', ['B', 'D', 'F', 'R'], 2, 'F = Front.'),
            match('Nối ký hiệu với mặt', [['R', 'Phải'], ['L', 'Trái'], ['D', 'Dưới'], ['B', 'Sau']]),
            tf('B là mặt dưới.', false, 'B = Back = mặt sau. Mặt dưới là D.'),
            mc('Chữ R viết tắt của từ nào?', ['Red', 'Right', 'Round', 'Rotate'], 1, 'R = Right (phải).')
          ]
        },
        {
          id: 'u2l2', title: 'Xoay theo chiều',
          teach: [
            { pose: 'spin', title: 'Một chữ = xoay 90°', text: '<b>R</b>: cột phải đẩy <b>lên</b>. <b>L</b>: cột trái kéo <b>xuống</b>. <b>U</b>: hàng trên gạt sang <b>trái</b>. <b>D</b>: hàng dưới gạt sang <b>phải</b>.', img: net('R') },
            { pose: 'wink', title: 'Dấu phẩy và số 2', text: '<b>R\'</b> = xoay ngược lại (cột phải kéo xuống). <b>U2</b> = xoay 2 lần.' }
          ],
          ex: [
            mc('R\' nghĩa là gì?', ['Cột phải đẩy lên', 'Cột phải kéo xuống', 'Hàng trên sang trái', 'Xoay R hai lần'], 1, 'Dấu \' là xoay ngược chiều.'),
            mc('U làm hàng trên đi hướng nào?', ['Sang trái', 'Sang phải', 'Lên trên', 'Xuống dưới'], 0, 'U: hàng trên gạt sang trái.'),
            mc('Sơ đồ này là sau khi xoay một lần từ khối đã giải. Đó là bước nào?', ['U', 'R', 'F', 'L'], 1, 'Cột phải thay đổi màu → R.', net('R')),
            mc('Sau một bước xoay, khối trông như này. Bước nào?', ['U', 'D', 'R\'', 'F'], 0, 'Hàng trên của các mặt bên đã dịch chuyển → U.', net('U')),
            tf('U2 nghĩa là xoay mặt trên 2 lần.', true, 'Số 2 = xoay 180°.'),
            match('Nối ký hiệu với cách xoay', [["R", 'Cột phải lên'], ["R'", 'Cột phải xuống'], ['U', 'Hàng trên sang trái'], ["U'", 'Hàng trên sang phải']])
          ]
        },
        {
          id: 'u2l3', title: 'Đọc công thức',
          teach: [
            { pose: 'read', title: 'Công thức là chuỗi bước', text: 'Đọc từ trái sang phải. <b>R U R\' U\'</b> nghĩa là: R, rồi U, rồi R\', rồi U\'. Làm 6 lần liền thì cục tự trở về như cũ!' }
          ],
          ex: [
            build('Xếp lại công thức "R, U, R ngược, U ngược"', A.sexy, ['L', 'F']),
            mc('Làm R U R\' U\' mấy lần thì cục trở về như cũ?', ['2', '4', '6', '8'], 2, 'Sau 6 lần, mọi thứ quay về chỗ cũ.'),
            tf('Công thức làm rối phần đã giải rồi sẽ trả lại nếu làm đúng.', true, 'Đúng! Đó là bí mật của mọi công thức rubik.'),
            mc('Ngược lại của "R U" là gì?', ["R' U'", "U' R'", 'U R', "R U'"], 1, 'Đảo thứ tự và đổi chiều từng bước: U\' R\'.'),
            build('Xếp công thức ngược của R U R\' U\'', "U R U' R'", ['L', "F'"])
          ]
        }
      ]
    },
    {
      id: 'u3', title: 'Tầng 1', color: '#ff7a00', desc: 'Dấu cộng trắng và góc trắng',
      lessons: [
        {
          id: 'u3l1', title: 'Dấu cộng trắng',
          teach: [
            { pose: 'point', title: 'Mục tiêu', text: 'Đưa 4 ô cạnh trắng quanh ô giữa trắng. Màu còn lại của mỗi cạnh phải <b>khớp ô giữa</b> mặt bên.' },
            { pose: 'think', title: 'Mẹo', text: 'Đưa cạnh xuống tầng dưới, xoay D cho nó nằm dưới mặt cùng màu, rồi xoay mặt đó 2 lần (ví dụ F2) để đưa lên.' }
          ],
          ex: [
            tf('Dấu cộng trắng cần công thức dài.', false, 'Bước này tự suy luận, không cần công thức.'),
            mc('Cạnh trắng–đỏ phải nằm sát mặt nào?', ['Mặt cam', 'Mặt đỏ', 'Mặt xanh lá', 'Mặt bất kỳ'], 1, 'Màu thứ hai phải khớp ô giữa mặt bên.'),
            mc('Cạnh ở tầng dưới, nằm ngay dưới mặt cùng màu. Làm gì tiếp?', ['Xoay U', 'Xoay mặt đó 2 lần', 'Xoay D 2 lần', 'Làm R U R\' U\''], 1, 'Xoay mặt đó 2 lần (F2, R2…) để đưa cạnh lên trên.'),
            tf('Có dấu cộng trắng nhưng màu mặt bên không khớp ô giữa vẫn coi là đúng.', false, 'Phải khớp màu mặt bên mới đúng.'),
            mc('Ô giữa nào được chọn làm tâm dấu cộng?', ['Vàng', 'Trắng', 'Đỏ', 'Xanh'], 1, 'Theo giáo án ta bắt đầu từ màu trắng.')
          ]
        },
        {
          id: 'u3l2', title: 'Góc trắng',
          teach: [
            { pose: 'spin', title: 'Công thức thần thánh', text: 'Đặt góc ngay trên chỗ của nó, ở vị trí <b>trước–phải</b>. Lặp <b>R U R\' U\'</b> đến khi góc vào đúng chỗ, đúng màu (tối đa 6 lần).' }
          ],
          ex: [
            build('Xếp công thức đưa góc trắng vào', A.sexy, ['D', "L'"]),
            mc('Khi làm góc trắng, mặt trắng nằm ở đâu?', ['Trên', 'Dưới', 'Trước', 'Phải'], 1, 'Lật mặt trắng xuống dưới để góc rơi vào chỗ.'),
            mc('Phải lặp R U R\' U\' tối đa mấy lần?', ['2', '4', '6', '10'], 2, 'Tối đa 6 lần, góc sẽ vào đúng.'),
            tf('Đang làm góc thì dấu cộng trắng bị rối tạm thời là bình thường.', true, 'Làm đủ lần thì nó trở về.'),
            mc('Góc cần đặt ở vị trí nào trước khi làm công thức?', ['Trước–trái', 'Trước–phải', 'Sau–phải', 'Bất kỳ'], 1, 'Luôn đặt ở trước–phải, ngay trên chỗ của nó.')
          ]
        }
      ]
    },
    {
      id: 'u4', title: 'Tầng giữa', color: '#e6261f', desc: 'Đưa 4 cạnh vào tầng 2',
      lessons: [
        {
          id: 'u4l1', title: 'Cạnh sang phải',
          teach: [
            { pose: 'point', title: 'Chuẩn bị', text: 'Mặt trắng ở dưới. Tìm cạnh tầng trên <b>không có màu vàng</b>. Xoay U cho màu mặt trước của nó khớp ô giữa mặt trước.' },
            { pose: 'spin', title: 'Đưa sang phải', text: '<b>U R U\' R\' U\' F\' U F</b>', img: iso('INV:' + A.midR) }
          ],
          ex: [
            build('Xếp công thức đưa cạnh sang phải', A.midR, ['L', "D'"]),
            mc('Tìm cạnh nào ở tầng trên để đưa xuống?', ['Cạnh có màu vàng', 'Cạnh không có màu vàng', 'Cạnh có màu trắng', 'Góc bất kỳ'], 1, 'Cạnh có màu vàng thuộc tầng trên, không thuộc tầng giữa.'),
            mc('Công thức đưa cạnh sang phải bắt đầu bằng?', ['U\'', 'U', 'R', 'F'], 1, 'U R U\' R\' U\' F\' U F.'),
            tf('Công thức tầng giữa làm hỏng tầng 1 vĩnh viễn.', false, 'Tầng 1 sẽ trở về khi làm xong công thức.')
          ]
        },
        {
          id: 'u4l2', title: 'Cạnh sang trái',
          teach: [
            { pose: 'spin', title: 'Đưa sang trái', text: '<b>U\' L\' U L U F U\' F\'</b> — giống bên phải nhưng soi gương.' },
            { pose: 'think', title: 'Cạnh bị kẹt?', text: 'Nếu cạnh nằm sai ở tầng giữa, làm 1 công thức bất kỳ để đẩy nó lên rồi làm lại.' }
          ],
          ex: [
            build('Xếp công thức đưa cạnh sang trái', A.midL, ['R', "B'"]),
            mc('Cạnh nằm sai chỗ ở tầng giữa, làm gì?', ['Bỏ qua', 'Làm 1 công thức để đẩy nó lên', 'Giải lại từ đầu', 'Xoay D'], 1, 'Đẩy lên tầng trên rồi đưa lại đúng chỗ.'),
            match('Nối hướng với bước đầu tiên', [['Sang phải', 'U'], ['Sang trái', "U'"]]),
            mc('Công thức sang trái kết thúc bằng?', ['F', "F'", 'L', 'U'], 1, "...U F U' F'."),
            tf('Xong tầng giữa là xong 2 tầng đầu.', true, 'Tầng 1 + tầng giữa = 2 tầng!')
          ]
        }
      ]
    },
    {
      id: 'u5', title: 'Tầng cuối cơ bản', color: '#ffb400', desc: 'Dấu cộng vàng và khớp cạnh',
      lessons: [
        {
          id: 'u5l1', title: 'Dấu cộng vàng',
          teach: [
            { pose: 'point', title: 'Ba hình dạng', text: '<b>Chấm</b> → <b>chữ L</b> → <b>đường thẳng</b> → <b>dấu cộng</b>. Mỗi lần dùng <b>F R U R\' U\' F\'</b>.', img: caseOf(A.line, 'oll') },
            { pose: 'think', title: 'Cầm đúng hướng', text: 'Chữ L đặt ở góc <b>sau–trái</b>. Đường thẳng đặt <b>nằm ngang</b>.' }
          ],
          ex: [
            build('Xếp công thức dấu cộng vàng', A.ycross, ['D', 'L']),
            mc('Mặt trên hiện đường thẳng. Đặt thế nào trước khi làm?', ['Dọc', 'Nằm ngang', 'Chéo', 'Sao cũng được'], 1, 'Đường thẳng nằm ngang.', caseOf(A.line, 'oll')),
            mc('Chữ L cần đặt ở góc nào?', ['Trước–phải', 'Sau–trái', 'Trước–trái', 'Sau–phải'], 1, 'Sau–trái.'),
            mc('Chỉ có chấm giữa, làm công thức mấy lần là ra dấu cộng?', ['1', '2', '3', '4'], 2, 'Chấm → L → thẳng → cộng: 3 lần.')
          ]
        },
        {
          id: 'u5l2', title: 'Khớp cạnh vàng',
          teach: [
            { pose: 'spin', title: 'Công thức', text: '<b>R U R\' U R U2 R\' U</b>. Xoay U đến khi có 2 cạnh khớp màu mặt bên.' },
            { pose: 'point', title: 'Cầm thế nào', text: '2 cạnh khớp <b>kề nhau</b>: đặt ở mặt sau và mặt phải. <b>Đối diện</b>: làm 1 lần bất kỳ rồi làm lại.' }
          ],
          ex: [
            build('Xếp công thức khớp cạnh vàng', A.yedge, ['L', "F'"]),
            mc('2 cạnh khớp kề nhau đặt ở đâu?', ['Trước và phải', 'Sau và phải', 'Trước và trái', 'Trái và phải'], 1, 'Mặt sau và mặt phải.'),
            tf('2 cạnh khớp nằm đối diện thì làm công thức 1 lần ở hướng bất kỳ.', true, 'Sau đó sẽ thành kề nhau.'),
            mc('Công thức này giống công thức OLL nào (thêm U)?', ['Sune', 'T', 'Pi', 'H'], 0, 'R U R\' U R U2 R\' chính là Sune!')
          ]
        }
      ]
    },
    {
      id: 'u6', title: 'Hoàn thành cục', color: '#8e44ad', desc: 'Góc vàng — giải xong lần đầu!',
      lessons: [
        {
          id: 'u6l1', title: 'Góc vàng về đúng chỗ',
          teach: [
            { pose: 'point', title: 'Đúng chỗ là gì?', text: 'Góc có đủ 3 màu của 3 mặt quanh nó, chưa cần đúng hướng. Công thức: <b>U R U\' L\' U R\' U\' L</b>.' }
          ],
          ex: [
            build('Xếp công thức đưa góc về chỗ', A.ycorner, ['D', "F'"]),
            mc('Có 1 góc đúng chỗ thì đặt nó ở đâu?', ['Trước–trái', 'Trước–phải', 'Sau–trái', 'Sau–phải'], 1, 'Trước–phải, rồi làm 1–2 lần.'),
            tf('Không góc nào đúng chỗ thì không giải được.', false, 'Làm công thức 1 lần ở hướng bất kỳ sẽ có 1 góc đúng.')
          ]
        },
        {
          id: 'u6l2', title: 'Xoay góc vàng',
          teach: [
            { pose: 'spin', title: 'R\' D\' R D', text: 'Mặt vàng ở trên, góc chưa đúng ở <b>trước–phải</b>. Lặp đến khi vàng hướng lên (2 hoặc 4 lần).' },
            { pose: 'surprised', title: 'Đừng hoảng!', text: 'Giữa chừng cục trông rối tung. Chỉ xoay <b>U</b> để đổi góc, <b>không</b> xoay cả cục.' }
          ],
          ex: [
            build('Xếp công thức xoay góc', A.twist, ['U', 'L']),
            mc('Muốn chuyển sang góc tiếp theo, xoay gì?', ['Cả cục', 'U', 'D', 'R'], 1, 'Chỉ xoay U.'),
            mc('Mỗi góc cần lặp R\' D\' R D bao nhiêu lần?', ['1 hoặc 3', '2 hoặc 4', 'Đúng 6', 'Đúng 1'], 1, '2 hoặc 4 lần.'),
            tf('Giữa bước này tầng dưới bị rối là do làm sai.', false, 'Bình thường thôi, xong 4 góc mọi thứ trở về.'),
            match('Ôn lại: nối bước với công thức', [['Góc trắng', "R U R' U'"], ['Dấu cộng vàng', "F R U R' U' F'"], ['Xoay góc vàng', "R' D' R D"]])
          ]
        }
      ]
    },
    {
      id: 'u7', title: 'CFOP: Cross & F2L', color: '#00a651', desc: 'Giải nhanh 2 tầng đầu',
      lessons: [
        {
          id: 'u7l1', title: 'Cross dưới đáy',
          teach: [
            { pose: 'think', title: 'CFOP là gì?', text: '<b>C</b>ross → <b>F</b>2L → <b>O</b>LL → <b>P</b>LL. Cách giải nhanh phổ biến nhất thế giới.' },
            { pose: 'point', title: 'Cross dưới đáy', text: 'Làm dấu cộng trắng ở <b>mặt dưới</b>. Lên kế hoạch trước, mục tiêu ≤ 8 lần xoay.' }
          ],
          ex: [
            match('Nối chữ cái CFOP', [['C', 'Cross'], ['F', 'F2L'], ['O', 'OLL'], ['P', 'PLL']]),
            mc('Trong CFOP, dấu cộng trắng làm ở đâu?', ['Mặt trên', 'Mặt dưới', 'Mặt trước', 'Mặt phải'], 1, 'Ở đáy để khỏi lật cục sau đó.'),
            mc('Cross tốt thường cần khoảng bao nhiêu lần xoay?', ['≤ 8', '15–20', '30', '50'], 0, 'Dân chuyên làm trong 8 lần.'),
            tf('Nên xoay ngay rồi mới nghĩ.', false, 'Nhìn và lên kế hoạch trước khi xoay.')
          ]
        },
        {
          id: 'u7l2', title: 'F2L cơ bản',
          teach: [
            { pose: 'read', title: 'Ghép cặp', text: 'Ghép <b>1 góc trắng + 1 cạnh tầng giữa</b> thành cặp, rồi đưa vào ô. 4 cặp = xong 2 tầng.' },
            { pose: 'spin', title: 'Cặp đã ghép sẵn', text: 'Chèn bên phải: <b>U R U\' R\'</b>. Bên trái: <b>U\' L\' U L</b>.', img: iso("INV:U R U' R'") }
          ],
          ex: [
            build('Xếp công thức chèn cặp bên phải', "U R U' R'", ['L', 'F']),
            build('Xếp công thức chèn cặp bên trái', "U' L' U L", ['R', "F'"]),
            mc('F2L ghép góc trắng với gì?', ['Cạnh vàng', 'Cạnh tầng giữa', 'Ô giữa', 'Góc khác'], 1, 'Góc trắng + cạnh tầng giữa = 1 cặp.'),
            mc('F2L có bao nhiêu cặp?', ['2', '3', '4', '8'], 2, '4 ô ở 4 góc của 2 tầng đầu.'),
            tf('F2L thay cho cả tầng 1 (góc) và tầng giữa.', true, 'Đó là lý do CFOP nhanh hơn.')
          ]
        }
      ]
    },
    {
      id: 'u8', title: '2-look OLL', color: '#ffd500', desc: 'Làm vàng cả mặt trên',
      lessons: [
        {
          id: 'u8l1', title: 'Cộng vàng nhanh',
          teach: [
            { pose: 'point', title: 'Ba ca', text: 'Đường thẳng: <b>F R U R\' U\' F\'</b>. Chữ L: <b>f R U R\' U\' f\'</b> (f = xoay 2 lớp trước). Chấm: làm cả hai nối nhau.', img: caseOf(A.lshape, 'oll') }
          ],
          ex: [
            mc('Ca này dùng công thức nào?', ["F R U R' U' F'", "f R U R' U' f'", "R U R' U R U2 R'"], 0, 'Đường thẳng ngang → F R U R\' U\' F\'.', caseOf(A.line, 'oll')),
            mc('Ca này dùng công thức nào?', ["F R U R' U' F'", "f R U R' U' f'", "R U2 R' U' R U' R'"], 1, 'Chữ L → f R U R\' U\' f\'.', caseOf(A.lshape, 'oll')),
            build('Xếp công thức chữ L', A.lshape, ['F', 'L']),
            mc('Chữ f (thường) nghĩa là?', ['Xoay mặt trước 2 lần', 'Xoay 2 lớp trước cùng lúc', 'Xoay ngược F', 'Xoay mặt sau'], 1, 'Chữ thường = 2 lớp.')
          ]
        },
        {
          id: 'u8l2', title: 'Sune & Antisune',
          teach: [
            { pose: 'dance', title: 'Sune', text: '<b>R U R\' U R U2 R\'</b> — 1 góc vàng hướng lên, đặt ở trước–trái.', img: caseOf(A.sune, 'oll') },
            { pose: 'dance', title: 'Antisune', text: '<b>R U2 R\' U\' R U\' R\'</b> — Sune chạy ngược.', img: caseOf(A.anti, 'oll') }
          ],
          ex: [
            mc('Ca nào đây?', ['Sune', 'Antisune', 'H', 'Pi'], 0, 'Đây là Sune.', caseOf(A.sune, 'oll')),
            mc('Ca nào đây?', ['Sune', 'Antisune', 'T', 'L'], 1, 'Đây là Antisune.', caseOf(A.anti, 'oll')),
            build('Xếp công thức Sune', A.sune, ["L'", 'F']),
            build('Xếp công thức Antisune', A.anti, ['D', "F'"]),
            tf('Sune và Antisune đều có đúng 1 góc vàng hướng lên.', true, 'Đúng, khác nhau ở hướng các góc còn lại.')
          ]
        },
        {
          id: 'u8l3', title: 'H, Pi, Headlights',
          teach: [
            { pose: 'read', title: 'Không góc nào hướng lên', text: 'H: <b>R U R\' U R U\' R\' U R U2 R\'</b><br>Pi: <b>R U2 R2 U\' R2 U\' R2 U2 R</b>', img: caseOf(A.pi, 'oll') },
            { pose: 'point', title: 'Headlights', text: '2 góc vàng hướng lên cạnh nhau: <b>R2 D R\' U2 R D\' R\' U2 R\'</b>', img: caseOf(A.head, 'oll') }
          ],
          ex: [
            mc('Ca nào đây?', ['H', 'Pi', 'Sune', 'T'], 1, 'Pi.', caseOf(A.pi, 'oll')),
            mc('Ca nào đây?', ['H', 'Pi', 'Headlights', 'Antisune'], 0, 'H: 2 cặp vàng đối diện ở 2 bên.', caseOf(A.H, 'oll')),
            mc('Ca nào đây?', ['Sune', 'Headlights', 'Pi', 'L'], 1, 'Headlights.', caseOf(A.head, 'oll')),
            build('Xếp công thức Pi', A.pi, ['F', "L'"])
          ]
        },
        {
          id: 'u8l4', title: 'T và L',
          teach: [
            { pose: 'point', title: 'Ca T', text: '<b>r U R\' U\' r\' F R F\'</b>', img: caseOf(A.T, 'oll') },
            { pose: 'point', title: 'Ca L (Bowtie)', text: '<b>F\' r U R\' U\' r\' F R</b>', img: caseOf(A.bow, 'oll') }
          ],
          ex: [
            mc('Ca nào đây?', ['T', 'L', 'H', 'Pi'], 0, 'T.', caseOf(A.T, 'oll')),
            mc('Ca nào đây?', ['T', 'L', 'Sune', 'Headlights'], 1, 'L (Bowtie): 2 góc vàng chéo nhau.', caseOf(A.bow, 'oll')),
            build('Xếp công thức T', A.T, ['L', 'D']),
            match('Ôn OLL: nối ca với công thức', [['Sune', "R U R' U R U2 R'"], ['Antisune', "R U2 R' U' R U' R'"], ['T', "r U R' U' r' F R F'"]])
          ]
        }
      ]
    },
    {
      id: 'u9', title: '2-look PLL', color: '#0a5cff', desc: 'Sắp xếp tầng trên — xong cục!',
      lessons: [
        {
          id: 'u9l1', title: 'Đổi góc',
          teach: [
            { pose: 'point', title: 'Headlights → T-perm', text: '2 góc cùng màu ở 1 mặt bên. Đặt chúng bên <b>trái</b>, làm <b>R U R\' U\' R\' F R2 U\' R\' U\' R U R\' F\'</b>.', img: caseOf(A.tperm, 'pll') },
            { pose: 'think', title: 'Không có headlights → Y-perm', text: '<b>F R U\' R\' U\' R U R\' F\' R U R\' U\' R\' F R F\'</b>' }
          ],
          ex: [
            mc('Mặt nào có "headlights" thì đặt ở đâu trước khi làm T-perm?', ['Trước', 'Sau', 'Trái', 'Phải'], 2, 'Bên trái.'),
            mc('Ca này cần công thức nào?', ['T-perm', 'Y-perm', 'Ua', 'H-perm'], 0, 'Có headlights → T-perm.', caseOf(A.tperm, 'pll')),
            mc('Ca này cần công thức nào?', ['T-perm', 'Y-perm', 'Ub', 'Z-perm'], 1, 'Không mặt nào có headlights → Y-perm.', caseOf(A.yperm, 'pll')),
            build('Xếp công thức T-perm', A.tperm, ['L', 'D'])
          ]
        },
        {
          id: 'u9l2', title: 'Đổi cạnh',
          teach: [
            { pose: 'dance', title: 'Ua & Ub', text: '3 cạnh xoay vòng. Ua: <b>R U\' R U R U R U\' R\' U\' R2</b>. Ub: <b>R2 U R U R\' U\' R\' U\' R\' U R\'</b>.', img: caseOf(A.ua, 'pll') },
            { pose: 'wink', title: 'H & Z', text: 'H (đổi đối diện): <b>M2 U M2 U2 M2 U M2</b>. Z (đổi kề nhau): <b>M\' U M2 U M2 U M\' U2 M2 U\'</b>. M = lớp giữa dọc, xoay như L.' }
          ],
          ex: [
            mc('Ca này là gì?', ['Ua', 'H-perm', 'Z-perm', 'T-perm'], 1, 'Đổi 2 cặp cạnh đối diện → H.', caseOf(A.hperm, 'pll')),
            mc('Ca này là gì?', ['Ua / Ub', 'H-perm', 'Y-perm', 'T-perm'], 0, '3 cạnh xoay vòng → U-perm.', caseOf(A.ub, 'pll')),
            build('Xếp công thức H-perm', A.hperm, ['R', 'L']),
            mc('M xoay cùng chiều với mặt nào?', ['R', 'L', 'U', 'F'], 1, 'M xoay như L.'),
            tf('Xong PLL là giải xong cả cục.', true, 'Chúc mừng! Chỉ cần xoay U cho khớp.')
          ]
        }
      ]
    },
    {
      id: 'u10', title: 'Luyện tốc độ', color: '#ff7a00', desc: 'Tiến tới dưới 30 giây',
      lessons: [
        {
          id: 'u10l1', title: 'Bí kíp nhanh hơn',
          teach: [
            { pose: 'fire', title: 'Finger tricks', text: 'Xoay U bằng ngón trỏ, R bằng cổ tay. Ít đổi tay, ít xoay cả cục.' },
            { pose: 'think', title: 'Look-ahead', text: 'Vừa xoay cặp này vừa tìm cặp tiếp theo. Xoay chậm mà không dừng còn nhanh hơn xoay vội rồi khựng.' },
            { pose: 'thumbs', title: 'Ao5', text: 'Bấm giờ 5 lần, bỏ nhanh nhất và chậm nhất, lấy trung bình 3 lần còn lại.' }
          ],
          ex: [
            mc('Ao5 là gì?', ['Lần nhanh nhất', 'Trung bình 5 lần, bỏ nhanh & chậm nhất', 'Tổng 5 lần', 'Lần cuối'], 1, 'Average of 5.'),
            tf('Xoay đều tay không dừng thường nhanh hơn xoay vội rồi khựng.', true, 'Đều tay mới nhanh.'),
            mc('Look-ahead là?', ['Nhìn đồng hồ', 'Vừa xoay vừa tìm bước tiếp', 'Học thuộc OLL', 'Nhìn mặt sau'], 1, 'Nhìn trước bước tiếp theo.'),
            mc('Nên học tiếp gì trước để nhanh lên rõ rệt?', ['Full PLL (21)', 'Rubik 7x7', 'Giải bịt mắt', 'Megaminx'], 0, 'PLL ít công thức mà giúp nhanh nhiều.'),
            tf('Phần chiếm nhiều thời gian nhất trong CFOP thường là F2L.', true, 'Tập F2L kỹ sẽ nhanh lên nhiều nhất.')
          ]
        }
      ]
    }
  ];

  const api = { units, A };
  if (typeof module !== 'undefined') module.exports = api; else root.Course = api;
})(typeof window !== 'undefined' ? window : globalThis);
