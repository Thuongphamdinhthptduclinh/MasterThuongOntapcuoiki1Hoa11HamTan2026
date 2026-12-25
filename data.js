const EXAMS = [
  {
    "id": "de-minh-hoa-1",
    "title": "ĐỀ MINH HOẠ SỐ 1",
    "subtitle": "12 câu TN • 2 câu Đ/S (có hình) • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Dung dịch nào dẫn điện được?",
        "options": [
          "NaCl",
          "C<sub>2</sub>H<sub>5</sub>OH",
          "HCHO",
          "C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>"
        ],
        "answer": 0,
        "explain": "NaCl là chất điện li mạnh, phân li ra ion Na<sup>+</sup> và Cl<sup>–</sup> trong nước."
      },
      {
        "q": "Dãy chất nào dưới đây chỉ gồm những chất tan và điện li mạnh?",
        "options": [
          "HNO<sub>3</sub>, Cu(NO<sub>3</sub>)<sub>2</sub>, Ca<sub>3</sub>(PO<sub>4</sub>)<sub>2</sub>, H<sub>3</sub>PO<sub>4</sub>",
          "H<sub>2</sub>SO<sub>4</sub>, NaCl, KNO<sub>3</sub>, Ba(NO<sub>3</sub>)<sub>2</sub>",
          "CaCl<sub>2</sub>, CuSO<sub>4</sub>, CaSO<sub>4</sub>, HNO<sub>3</sub>",
          "KCl, H<sub>2</sub>SO<sub>4</sub>, H<sub>2</sub>O, CaCl<sub>2</sub>"
        ],
        "answer": 1,
        "explain": "Cả 4 chất đều tan tốt và điện li mạnh."
      },
      {
        "q": "Chất X có công thức phân tử C<sub>6</sub>H<sub>10</sub>O<sub>4</sub>. Công thức nào sau đây là công thức đơn giản nhất của X?",
        "options": [
          "C<sub>3</sub>H<sub>5</sub>O<sub>2</sub>.",
          "C<sub>6</sub>H<sub>10</sub>O<sub>4</sub>.",
          "C<sub>3</sub>H<sub>10</sub>O<sub>2</sub>.",
          "C<sub>12</sub>H<sub>20</sub>O<sub>8</sub>."
        ],
        "answer": 0,
        "explain": "Chia chỉ số 6:10:4 cho 2 được 3:5:2 → C<sub>3</sub>H<sub>5</sub>O<sub>2</sub>."
      },
      {
        "q": "Hiện tượng “dung nham xanh” ở núi lửa: chất X bị đốt nóng tạo ngọn lửa lớn màu xanh, giải phóng khí độc. Ở điều kiện thường X là chất rắn màu vàng. Chất X là:",
        "options": [
          "Sulfur.",
          "Sulfur dioxide.",
          "Sulfuric acid.",
          "Sodium sulfate."
        ],
        "answer": 0,
        "explain": "Sulfur (S) là chất rắn màu vàng, cháy tạo ngọn lửa xanh và khí SO<sub>2</sub>."
      },
      {
        "q": "Khi có tia lửa điện trong cơn mưa, nitrogen tác dụng oxygen tạo khí X. Khí X là:",
        "options": [
          "NO.",
          "N<sub>2</sub>O.",
          "NO<sub>2</sub>.",
          "N<sub>2</sub>."
        ],
        "answer": 0,
        "explain": "N<sub>2</sub> + O<sub>2</sub> ⇌ 2NO (điều kiện tia lửa điện / nhiệt độ cao)."
      },
      {
        "q": "Để tách các chất lỏng ra khỏi hỗn hợp các chất có nhiệt độ sôi khác nhau, ta dùng phương pháp nào?",
        "options": [
          "Phương pháp chưng cất.",
          "Phương pháp chiết.",
          "Phương pháp kết tinh.",
          "Sắc kí cột."
        ],
        "answer": 0,
        "explain": "Chưng cất dựa trên sự khác nhau về nhiệt độ sôi."
      },
      {
        "q": "Cho các phát biểu: (a) Sulfur có 2 dạng thù hình tà phương, đơn tà; (b) Số oxi hoá phổ biến của S là –2, +4, +6; (c) SO<sub>2</sub> và NO<sub>2</sub> gây mưa acid; (d) Sulfuric acid gây bỏng nặng; (e) H<sub>2</sub>SO<sub>4</sub> đặc làm đường hoá than. Số phát biểu đúng là:",
        "options": [
          "5.",
          "4.",
          "3.",
          "2."
        ],
        "answer": 0,
        "explain": "Cả 5 phát biểu đều đúng."
      },
      {
        "q": "Sản xuất ammonia: N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>; Δ<sub>r</sub>H<sup>0</sup><sub>298</sub> = –91,8 kJ. Yếu tố nào không làm dịch chuyển cân bằng?",
        "options": [
          "Giảm nhiệt độ.",
          "Giảm áp suất.",
          "Thêm NH<sub>3</sub>.",
          "Thêm xúc tác."
        ],
        "answer": 3,
        "explain": "Chất xúc tác chỉ làm tăng tốc độ phản ứng, không làm dịch chuyển cân bằng."
      },
      {
        "q": "Thu muối ăn từ nước biển bằng sức nóng mặt trời trên ruộng muối gọi là phương pháp:",
        "options": [
          "lôi cuốn hơi nước.",
          "chiết.",
          "kết tinh.",
          "lắng đọng."
        ],
        "answer": 2,
        "explain": "Làm bay hơi nước để muối ăn kết tinh."
      },
      {
        "q": "Hydrocarbon X ở thể khí có tỉ khối hơi so với hydrogen là 15. CTPT của X là:",
        "options": [
          "C<sub>2</sub>H<sub>6</sub>.",
          "CH<sub>4</sub>.",
          "C<sub>2</sub>H<sub>4</sub>.",
          "C<sub>2</sub>H<sub>2</sub>."
        ],
        "answer": 0,
        "explain": "M = 15 × 2 = 30 → C<sub>2</sub>H<sub>6</sub>."
      },
      {
        "q": "Hợp chất hữu cơ là:",
        "options": [
          "hợp chất của carbon (bao gồm CO, CO<sub>2</sub>, carbonate, cyanide, carbide...).",
          "hợp chất của carbon với các phi kim khác.",
          "hợp chất của carbon (trừ CO, CO<sub>2</sub>, muối carbonate, cyanide, carbide...).",
          "hợp chất của carbon với kim loại."
        ],
        "answer": 2,
        "explain": "Định nghĩa chuẩn trong SGK Hoá 11."
      },
      {
        "q": "Đặc điểm chung của hợp chất hữu cơ: (1) thường chứa C; (2) có thể chứa Cl, N, P, O; (3) liên kết chủ yếu cộng hoá trị; (4) liên kết chủ yếu ion; (5) khó bay hơi, khó cháy; (6) phản ứng xảy ra nhanh; (7) t°<sub>nc</sub>, t°<sub>s</sub> thấp. Các phát biểu đúng là:",
        "options": [
          "4, 5, 6, 7.",
          "2, 3, 7.",
          "1, 2, 3, 6.",
          "1, 2, 3, 7."
        ],
        "answer": 3,
        "explain": "Các phát biểu đúng: (1), (2), (3), (7)."
      }
    ],
    "part2": [
      {
        "q": "Cho PTHH của phản ứng: SO<sub>2</sub> + KMnO<sub>4</sub> + H<sub>2</sub>O → K<sub>2</sub>SO<sub>4</sub> + H<sub>2</sub>SO<sub>4</sub> + MnSO<sub>4</sub>",
        "items": [
          {
            "text": "SO<sub>2</sub> được dùng để tẩy trắng tinh bột, dầu ăn...",
            "answer": true
          },
          {
            "text": "Trong phản ứng, SO<sub>2</sub> là chất bị oxi hoá.",
            "answer": true
          },
          {
            "text": "Tỉ lệ mol giữa chất bị oxi hoá và chất bị khử là 5 : 2.",
            "answer": true
          },
          {
            "text": "Để hấp thụ hết 2,479 lít SO<sub>2</sub> (đkc) cần 40 mL dung dịch KMnO<sub>4</sub> 1M.",
            "answer": true
          }
        ],
        "explain": "n(SO<sub>2</sub>) = 0,1 mol → n(KMnO<sub>4</sub>) = 0,04 mol → V = 0,04 L = 40 mL."
      },
      {
        "q": "Quá trình nấu rượu gạo thủ công (đun nóng hỗn hợp nước, ethanol, bã rượu; hơi đi qua thùng nước lạnh rồi chảy vào bình hứng như hình):",
        "figure": "<svg viewBox=\"0 0 380 140\" width=\"350\" height=\"128\" font-family=\"Arial, sans-serif\" font-size=\"11\" fill=\"#1e293b\">\n  <rect x=\"20\" y=\"65\" width=\"70\" height=\"55\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n  <text x=\"55\" y=\"90\" text-anchor=\"middle\" font-weight=\"bold\">Nồi đun</text>\n  <text x=\"55\" y=\"106\" text-anchor=\"middle\" font-size=\"10\">(rượu + H₂O)</text>\n  <path d=\"M55,65 L55,35 L155,35 L155,95 L235,95\" fill=\"none\" stroke=\"#1e293b\" stroke-width=\"2.5\"/>\n  <rect x=\"130\" y=\"45\" width=\"90\" height=\"68\" rx=\"6\" fill=\"#bae6fd\" stroke=\"#0284c7\" stroke-width=\"1.8\" opacity=\"0.85\"/>\n  <text x=\"175\" y=\"66\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#0369a1\">Thùng nước lạnh</text>\n  <text x=\"175\" y=\"82\" text-anchor=\"middle\" font-size=\"10\" fill=\"#0369a1\">(làm lạnh, ngưng tụ)</text>\n  <path d=\"M235,95 L270,95 L270,115\" fill=\"none\" stroke=\"#1d4ed8\" stroke-width=\"2.5\"/>\n  <path d=\"M250,90 L250,122 Q250,128 256,128 L294,128 Q300,128 300,122 L300,90\" fill=\"#e0f2fe\" stroke=\"#1e293b\" stroke-width=\"2\"/>\n  <text x=\"275\" y=\"116\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"bold\">Bình hứng</text>\n  <text x=\"55\" y=\"25\" text-anchor=\"middle\" fill=\"#dc2626\" font-weight=\"bold\">Hơi ethanol bay ra</text>\n</svg>",
        "caption": "Hình: Sơ đồ chưng cất rượu gạo thủ công",
        "items": [
          {
            "text": "Trong nấu rượu thủ công có sử dụng phương pháp chưng cất.",
            "answer": true
          },
          {
            "text": "Ethanol có nhiệt độ sôi thấp hơn nước sẽ bay hơi ra sau rồi ngưng tụ.",
            "answer": false
          },
          {
            "text": "Vai trò của thùng nước lạnh là để ngưng tụ ethanol.",
            "answer": true
          },
          {
            "text": "Trong quá trình chưng cất, tỉ lệ ethanol/nước tăng dần đến điểm đẳng phí.",
            "answer": true
          }
        ],
        "explain": "Ethanol có nhiệt độ sôi thấp hơn nước (78,3°C) nên bay hơi ra TRƯỚC."
      }
    ],
    "part3": [
      {
        "q": "Trong các chất: CH<sub>4</sub>, CO<sub>2</sub>, Na<sub>2</sub>CO<sub>3</sub>, C<sub>2</sub>H<sub>5</sub>OH, CaC<sub>2</sub>, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, có bao nhiêu chất là hợp chất hữu cơ?",
        "answers": [
          "3"
        ],
        "explain": "CH<sub>4</sub>, C<sub>2</sub>H<sub>5</sub>OH, C<sub>6</sub>H<sub>12</sub>O<sub>6</sub> (3 chất)."
      },
      {
        "q": "Trong các chất: HCl, NaOH, HF, CaO, KCl, NH<sub>4</sub>Cl, HNO<sub>3</sub>, Fe(OH)<sub>2</sub>, có bao nhiêu chất là chất điện li mạnh?",
        "answers": [
          "5"
        ],
        "explain": "HCl, NaOH, KCl, NH<sub>4</sub>Cl, HNO<sub>3</sub> (5 chất)."
      },
      {
        "q": "Hoà tan hoàn toàn m gam Cu bằng dung dịch HNO<sub>3</sub> vừa đủ, thu được 7,437 lít NO<sub>2</sub> (đkc, sản phẩm khử duy nhất). Giá trị của m là?",
        "answers": [
          "9.6",
          "9,6"
        ],
        "explain": "n(NO<sub>2</sub>)=0,3 mol → n(Cu)=0,15 mol → m = 0,15 × 64 = 9,6 g."
      },
      {
        "q": "Trong các quá trình: làm muối ăn từ nước biển, nấu rượu sau khi ủ men, tách tinh dầu sả nổi trên nước, làm trứng muối. Có bao nhiêu phương pháp là chưng cất?",
        "answers": [
          "1"
        ],
        "explain": "Chỉ có nấu rượu sau khi ủ men."
      }
    ],
    "part4": [
      {
        "q": "a) Viết PTHH giữa Mg và H<sub>2</sub>SO<sub>4</sub> loãng.\nb) Viết PTHH giữa Fe và H<sub>2</sub>SO<sub>4</sub> đặc, nóng. Xác định chất oxi hoá, chất khử.",
        "solution": "a) Mg + H<sub>2</sub>SO<sub>4</sub> (loãng) → MgSO<sub>4</sub> + H<sub>2</sub>↑\nb) 2Fe + 6H<sub>2</sub>SO<sub>4</sub> (đặc, t°) → Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3SO<sub>2</sub>↑ + 6H<sub>2</sub>O\nChất khử: Fe (0 → +3). Chất oxi hoá: H<sub>2</sub>SO<sub>4</sub> (S từ +6 → +4)."
      },
      {
        "q": "Phân tích nguyên tố anethol (X) được kết quả như bảng dưới đây:\na) Xác định CTĐGN của X.\nb) Xác định CTPT của X.",
        "figure": "<table class=\"data-table\">\n  <tr><th>%C</th><th>%H</th><th>%O</th><th>Giá trị m/z của peak ion phân tử [M<sup>+</sup>]</th></tr>\n  <tr><td>81,08%</td><td>8,1%</td><td>còn lại</td><td>148</td></tr>\n</table>",
        "solution": "%O = 100% – 81,08% – 8,1% = 10,82%.\nTỉ lệ C : H : O = 81,08/12 : 8,1/1 : 10,82/16 ≈ 6,757 : 8,1 : 0,676 ≈ 10 : 12 : 1.\n→ a) CTĐGN: C<sub>10</sub>H<sub>12</sub>O (M = 148).\n→ b) M<sub>X</sub> = 148 → CTPT: C<sub>10</sub>H<sub>12</sub>O."
      },
      {
        "q": "Một mẫu oleum nặng 40,0 g chứa 20,0% SO<sub>3</sub>, còn lại là H<sub>2</sub>SO<sub>4</sub>. Thêm nước để thu được dung dịch H<sub>2</sub>SO<sub>4</sub> 98,0%.\na) Viết PTHH của SO<sub>3</sub> với nước.\nb) Tính khối lượng nước cần bổ sung.",
        "solution": "a) SO<sub>3</sub> + H<sub>2</sub>O → H<sub>2</sub>SO<sub>4</sub>\nb) m(SO<sub>3</sub>) = 8 g (0,1 mol) → tạo thêm 9,8 g H<sub>2</sub>SO<sub>4</sub>.\nTổng m(H<sub>2</sub>SO<sub>4</sub>) = 32 + 9,8 = 41,8 g.\nm(dd 98%) = 41,8 / 0,98 ≈ 42,653 g → m(H<sub>2</sub>O) cần thêm ≈ 42,653 – 40,0 = 2,653 g."
      }
    ]
  },
  {
    "id": "de-minh-hoa-2",
    "title": "ĐỀ MINH HOẠ SỐ 2",
    "subtitle": "12 câu TN • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Phát biểu nào sau đây về phản ứng thuận nghịch tại trạng thái cân bằng là sai?",
        "options": [
          "Tốc độ phản ứng thuận bằng tốc độ phản ứng nghịch.",
          "Nồng độ tất cả các chất không đổi.",
          "Nồng độ mol chất phản ứng luôn bằng nồng độ mol chất sản phẩm.",
          "Phản ứng thuận và nghịch vẫn diễn ra."
        ],
        "answer": 2,
        "explain": "Nồng độ các chất KHÔNG ĐỔI, không nhất thiết phải bằng nhau."
      },
      {
        "q": "Cân bằng: 2SO<sub>2</sub>(g) + O<sub>2</sub>(g) ⇌ 2SO<sub>3</sub>(g); Δ<sub>r</sub>H°<sub>298</sub> &lt; 0. Phát biểu đúng là:",
        "options": [
          "Chuyển dịch thuận khi tăng nhiệt độ.",
          "Chuyển dịch nghịch khi giảm nồng độ O<sub>2</sub>.",
          "Chuyển dịch thuận khi giảm áp suất.",
          "Chuyển dịch nghịch khi giảm nồng độ SO<sub>3</sub>."
        ],
        "answer": 1,
        "explain": "Giảm nồng độ chất phản ứng (O<sub>2</sub>) → chuyển dịch nghịch."
      },
      {
        "q": "Chuẩn độ 10 mL dung dịch H<sub>2</sub>SO<sub>4</sub> cần 12 mL dung dịch KOH 0,2 M. Nồng độ H<sub>2</sub>SO<sub>4</sub> là:",
        "options": [
          "0,15.",
          "0,13.",
          "0,12.",
          "0,14."
        ],
        "answer": 2,
        "explain": "C<sub>M</sub> = (12 × 0,2) / (2 × 10) = 0,12 M."
      },
      {
        "q": "Số cặp electron tự do (không tham gia liên kết) trong phân tử nitrogen (N<sub>2</sub>) là:",
        "options": [
          "2.",
          "3.",
          "4.",
          "5."
        ],
        "answer": 0,
        "explain": "N≡N có 2 cặp electron chưa liên kết (mỗi N có 1 cặp)."
      },
      {
        "q": "Để khử mùi khai của ammonia còn lưu lại trên tã lót trẻ em, nên dùng:",
        "options": [
          "Phèn chua.",
          "Giấm ăn.",
          "Muối ăn.",
          "Nước gừng tươi."
        ],
        "answer": 1,
        "explain": "Giấm ăn (acid) trung hoà ammonia (base)."
      },
      {
        "q": "Khí cười (laughing gas) có công thức hoá học là:",
        "options": [
          "NO<sub>2</sub>.",
          "CO.",
          "NO.",
          "N<sub>2</sub>O."
        ],
        "answer": 3,
        "explain": "Dinitrogen monoxide (N<sub>2</sub>O)."
      },
      {
        "q": "Trong các chất: CH<sub>4</sub>, CCl<sub>4</sub>, CH<sub>3</sub>OH, HCOOH, C<sub>2</sub>H<sub>2</sub>, C<sub>8</sub>H<sub>18</sub>, CH<sub>3</sub>NH<sub>2</sub>, số dẫn xuất hydrocarbon là:",
        "options": [
          "3.",
          "4.",
          "5.",
          "6."
        ],
        "answer": 1,
        "explain": "CCl<sub>4</sub>, CH<sub>3</sub>OH, HCOOH, CH<sub>3</sub>NH<sub>2</sub> (4 chất)."
      },
      {
        "q": "Nhỏ dung dịch H<sub>2</sub>SO<sub>4</sub> 98% vào cốc đựng đường saccharose thì thấy hiện tượng:",
        "options": [
          "Đường bay hơi.",
          "Đường hoá màu đen.",
          "Đường hoá màu vàng.",
          "Đường bị vón cục."
        ],
        "answer": 1,
        "explain": "Tính háo nước làm than hoá đường."
      },
      {
        "q": "Phản ứng nào dưới đây không đúng?",
        "options": [
          "H<sub>2</sub>SO<sub>4</sub> đặc + FeO → FeSO<sub>4</sub> + H<sub>2</sub>O.",
          "H<sub>2</sub>SO<sub>4</sub> đặc + 2HI → I<sub>2</sub> + SO<sub>2</sub> + 2H<sub>2</sub>O.",
          "2H<sub>2</sub>SO<sub>4</sub> đặc + C → CO<sub>2</sub> + 2SO<sub>2</sub> + 2H<sub>2</sub>O.",
          "6H<sub>2</sub>SO<sub>4</sub> đặc + 2Fe → Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3SO<sub>2</sub> + 6H<sub>2</sub>O."
        ],
        "answer": 0,
        "explain": "FeO + H<sub>2</sub>SO<sub>4</sub> đặc nóng tạo muối sắt (III): Fe<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + SO<sub>2</sub> + H<sub>2</sub>O."
      },
      {
        "q": "Công thức đơn giản nhất của glucose (C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>) là:",
        "options": [
          "C<sub>1,5</sub>H<sub>3</sub>O<sub>1,5</sub>.",
          "CH<sub>2</sub>O.",
          "C<sub>3</sub>H<sub>4</sub>O<sub>3</sub>.",
          "CHO<sub>2</sub>."
        ],
        "answer": 1,
        "explain": "CH<sub>2</sub>O."
      },
      {
        "q": "Chất nào sau đây là dẫn xuất của hydrocarbon?",
        "options": [
          "CaC<sub>2</sub>.",
          "C<sub>6</sub>H<sub>6</sub>.",
          "C<sub>2</sub>H<sub>5</sub>Cl.",
          "CH<sub>4</sub>."
        ],
        "answer": 2,
        "explain": "Chứa nguyên tố Cl."
      },
      {
        "q": "Để tách tinh dầu sả trong công nghiệp hương liệu, người ta dùng phương pháp:",
        "options": [
          "Chưng cất bằng hơi nước và chiết tinh dầu ra khỏi hỗn hợp sản phẩm.",
          "Chưng cất hơi nước và chiết bằng nước lạnh.",
          "Chiết tinh dầu sả sau đó chưng cất hơi nước.",
          "Kết tinh dầu sả trong nước."
        ],
        "answer": 0,
        "explain": "Chưng cất lôi cuốn hơi nước rồi chiết."
      }
    ],
    "part2": [
      {
        "q": "Sản xuất ammonia: N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g); Δ<sub>r</sub>H°<sub>298</sub> = –92 kJ.",
        "items": [
          {
            "text": "Phản ứng tổng hợp NH<sub>3</sub> là phản ứng toả nhiệt.",
            "answer": true
          },
          {
            "text": "NH<sub>3</sub> là chất khí màu nâu, mùi khai, làm xanh quỳ tím ẩm.",
            "answer": false
          },
          {
            "text": "Để tách NH<sub>3</sub> ra khỏi hỗn hợp, người ta nén và làm lạnh để hoá lỏng NH<sub>3</sub>.",
            "answer": true
          },
          {
            "text": "Để tăng hiệu suất tổng hợp phải tăng nhiệt độ và giảm áp suất.",
            "answer": false
          }
        ],
        "explain": "NH<sub>3</sub> là khí KHÔNG màu; tăng hiệu suất cần tăng áp suất, giảm nhiệt độ."
      },
      {
        "q": "Phát biểu về muối sulfate:",
        "items": [
          {
            "text": "Nhiều muối sulfate tan tốt, một số như CaSO<sub>4</sub>, BaSO<sub>4</sub> rất ít tan.",
            "answer": true
          },
          {
            "text": "Magnesium sulfate dùng làm thuốc điều trị bệnh liên quan hồng cầu, hút mồ hôi tay.",
            "answer": true
          },
          {
            "text": "Calcium sulfate là thành phần chính của các loại thạch cao.",
            "answer": true
          },
          {
            "text": "Barium sulfate màu trắng, hầu như không tan, dùng tạo màu trắng cho giấy cao cấp.",
            "answer": true
          }
        ],
        "explain": "Cả 4 phát biểu đều đúng."
      }
    ],
    "part3": [
      {
        "q": "Tổng hệ số nguyên, tối giản của các chất sau khi cân bằng: P + H<sub>2</sub>SO<sub>4</sub> đặc → H<sub>3</sub>PO<sub>4</sub> + SO<sub>2</sub> + H<sub>2</sub>O là?",
        "answers": [
          "16"
        ],
        "explain": "2P + 5H<sub>2</sub>SO<sub>4</sub> → 2H<sub>3</sub>PO<sub>4</sub> + 5SO<sub>2</sub> + 2H<sub>2</sub>O → tổng = 2+5+2+5+2 = 16."
      },
      {
        "q": "Trong các chất: CCl<sub>4</sub>, HCN, CH<sub>2</sub>=CH<sub>2</sub>, CH<sub>3</sub>CH=O, Na<sub>2</sub>CO<sub>3</sub>, CH<sub>3</sub>COONa, H<sub>2</sub>NCH<sub>2</sub>COOH, Al<sub>4</sub>C<sub>3</sub>, số hợp chất hữu cơ là?",
        "answers": [
          "5"
        ],
        "explain": "CCl<sub>4</sub>, CH<sub>2</sub>=CH<sub>2</sub>, CH<sub>3</sub>CH=O, CH<sub>3</sub>COONa, H<sub>2</sub>NCH<sub>2</sub>COOH (5 chất)."
      },
      {
        "q": "Hỗn hợp X (SO<sub>2</sub>, O<sub>2</sub>) có d/H<sub>2</sub> = 28. Cho 4,958 L X (đkc) qua V<sub>2</sub>O<sub>5</sub>, t° được Y. Cho Y vào Ba(OH)<sub>2</sub> dư được 33,51 g kết tủa. Hiệu suất oxi hoá SO<sub>2</sub> là (%)?",
        "answers": [
          "25",
          "25%"
        ],
        "explain": "n(X) = 0,2 mol → n(SO<sub>2</sub>)=0,15; n(O<sub>2</sub>)=0,05. Kết tủa gồm BaSO<sub>3</sub> và BaSO<sub>4</sub> → hiệu suất = 25%."
      },
      {
        "q": "Tính khối lượng H<sub>2</sub>SO<sub>4</sub> (tấn) thu được từ 1,6 tấn quặng pyrite chứa 40% tạp chất, H = 80%.",
        "answers": [
          "1.25",
          "1,25",
          "1.2544",
          "1,2544"
        ],
        "explain": "m(FeS<sub>2</sub>) = 0,96 tấn (8 kmol) → n(H<sub>2</sub>SO<sub>4</sub>) = 12,8 kmol → m ≈ 1,25 tấn."
      }
    ],
    "part4": [
      {
        "q": "a) Viết PTHH giữa Al và H<sub>2</sub>SO<sub>4</sub> loãng.\nb) Viết PTHH giữa Mg và H<sub>2</sub>SO<sub>4</sub> đặc, nóng; nêu sự thay đổi số oxi hoá và xác định chất oxi hoá, chất khử.",
        "solution": "a) 2Al + 3H<sub>2</sub>SO<sub>4</sub> → Al<sub>2</sub>(SO<sub>4</sub>)<sub>3</sub> + 3H<sub>2</sub>↑\nb) Mg + 2H<sub>2</sub>SO<sub>4</sub> (đặc, t°) → MgSO<sub>4</sub> + SO<sub>2</sub>↑ + 2H<sub>2</sub>O (hoặc tạo H<sub>2</sub>S/S).\nMg (0 → +2): chất khử; H<sub>2</sub>SO<sub>4</sub> (S: +6 → +4): chất oxi hoá."
      },
      {
        "q": "Camphor: 78,94% C; 10,53% H; 10,53% O; peak [M<sup>+</sup>] m/z = 152.\na) Tìm CTĐGN.\nb) Tìm CTPT.",
        "solution": "a) CTĐGN: C<sub>10</sub>H<sub>16</sub>O (M = 152).\nb) CTPT: C<sub>10</sub>H<sub>16</sub>O."
      },
      {
        "q": "Mẫu oleum 60,0 g chứa 15,0% SO<sub>3</sub>, còn lại là H<sub>2</sub>SO<sub>4</sub>. Thêm nước để thu được H<sub>2</sub>SO<sub>4</sub> 98,0%.\na) Viết PTHH.\nb) Tính khối lượng nước cần thêm.",
        "solution": "a) SO<sub>3</sub> + H<sub>2</sub>O → H<sub>2</sub>SO<sub>4</sub>\nb) m(SO<sub>3</sub>)=9 g (0,1125 mol) → m(H<sub>2</sub>SO<sub>4</sub> thêm)=11,025 g → tổng m(H<sub>2</sub>SO<sub>4</sub>)=62,025 g → m(dd 98%)=63,29 g → m(H<sub>2</sub>O) ≈ 3,29 g."
      }
    ]
  },
  {
    "id": "de-minh-hoa-3",
    "title": "ĐỀ MINH HOẠ SỐ 3",
    "subtitle": "12 câu TN (có phổ MS) • 2 câu Đ/S • 4 câu trả lời ngắn • 3 câu tự luận",
    "part1": [
      {
        "q": "Phản ứng thuận nghịch là phản ứng:",
        "options": [
          "xảy ra theo hai chiều ngược nhau trong cùng điều kiện.",
          "chỉ xảy ra theo một chiều nhất định.",
          "biểu diễn bằng mũi tên một chiều.",
          "xảy ra giữa hai chất khí."
        ],
        "answer": 0,
        "explain": "Định nghĩa phản ứng thuận nghịch."
      },
      {
        "q": "Cân bằng: H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g); Δ<sub>r</sub>H°<sub>298</sub> &gt; 0. Cân bằng không bị chuyển dịch khi:",
        "options": [
          "tăng nhiệt độ.",
          "giảm nồng độ HI.",
          "tăng nồng độ H<sub>2</sub>.",
          "giảm áp suất chung của hệ."
        ],
        "answer": 3,
        "explain": "Số mol khí 2 vế bằng nhau (2 = 2) nên áp suất không ảnh hưởng."
      },
      {
        "q": "Dung dịch chất nào sau đây có pH &gt; 7?",
        "options": [
          "NaNO<sub>3</sub>.",
          "KCl.",
          "H<sub>2</sub>SO<sub>4</sub>.",
          "KOH."
        ],
        "answer": 3,
        "explain": "KOH là base mạnh."
      },
      {
        "q": "Cho phổ khối lượng của hợp chất hữu cơ A như hình vẽ. Hợp chất hữu cơ A có thể là:",
        "figure": "<svg viewBox=\"0 0 420 175\" width=\"400\" height=\"166\" font-family=\"Arial, sans-serif\" font-size=\"10\" fill=\"#1e293b\">\n  <line x1=\"42\" y1=\"138\" x2=\"405\" y2=\"138\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <line x1=\"42\" y1=\"15\" x2=\"42\" y2=\"138\" stroke=\"#1e293b\" stroke-width=\"1.5\"/>\n  <text x=\"34\" y=\"141\" text-anchor=\"end\">0</text>\n  <text x=\"34\" y=\"116\" text-anchor=\"end\">20</text>\n  <text x=\"34\" y=\"92\" text-anchor=\"end\">40</text>\n  <text x=\"34\" y=\"67\" text-anchor=\"end\">60</text>\n  <text x=\"34\" y=\"42\" text-anchor=\"end\">80</text>\n  <text x=\"34\" y=\"19\" text-anchor=\"end\">100</text>\n  <!-- m/z ticks: 10..150 mapped to x = 42 + val * 2.4 -->\n  <text x=\"66\" y=\"152\" text-anchor=\"middle\">10</text>\n  <text x=\"90\" y=\"152\" text-anchor=\"middle\">20</text>\n  <text x=\"114\" y=\"152\" text-anchor=\"middle\">30</text>\n  <text x=\"138\" y=\"152\" text-anchor=\"middle\">40</text>\n  <text x=\"162\" y=\"152\" text-anchor=\"middle\">50</text>\n  <text x=\"186\" y=\"152\" text-anchor=\"middle\">60</text>\n  <text x=\"210\" y=\"152\" text-anchor=\"middle\">70</text>\n  <text x=\"234\" y=\"152\" text-anchor=\"middle\">80</text>\n  <text x=\"258\" y=\"152\" text-anchor=\"middle\">90</text>\n  <text x=\"282\" y=\"152\" text-anchor=\"middle\">100</text>\n  <text x=\"306\" y=\"152\" text-anchor=\"middle\">110</text>\n  <text x=\"330\" y=\"152\" text-anchor=\"middle\">120</text>\n  <text x=\"354\" y=\"152\" text-anchor=\"middle\">130</text>\n  <text x=\"378\" y=\"152\" text-anchor=\"middle\">140</text>\n  <text x=\"402\" y=\"152\" text-anchor=\"middle\">150</text>\n  <!-- Peaks -->\n  <line x1=\"109\" y1=\"138\" x2=\"109\" y2=\"100\" stroke=\"#0ea5e9\" stroke-width=\"2\"/>\n  <line x1=\"112\" y1=\"138\" x2=\"112\" y2=\"16\" stroke=\"#0ea5e9\" stroke-width=\"2.5\"/>\n  <line x1=\"179\" y1=\"138\" x2=\"179\" y2=\"16\" stroke=\"#0ea5e9\" stroke-width=\"2.5\"/>\n  <line x1=\"248\" y1=\"138\" x2=\"248\" y2=\"116\" stroke=\"#dc2626\" stroke-width=\"2.5\"/>\n  <text x=\"248\" y=\"109\" text-anchor=\"middle\" font-weight=\"bold\" fill=\"#dc2626\" font-size=\"11\">86</text>\n  <text x=\"220\" y=\"169\" text-anchor=\"middle\" font-size=\"11\">m/z</text>\n  <text x=\"12\" y=\"76\" text-anchor=\"middle\" transform=\"rotate(-90 12 76)\" font-size=\"10\">Cường độ tương đối (%)</text>\n</svg>",
        "caption": "Hình: Phổ khối lượng (MS) của hợp chất hữu cơ A",
        "options": [
          "C<sub>4</sub>H<sub>6</sub>O<sub>2</sub>.",
          "C<sub>7</sub>H<sub>8</sub>.",
          "C<sub>4</sub>H<sub>8</sub>O<sub>2</sub>.",
          "CH<sub>2</sub>Cl<sub>2</sub>."
        ],
        "answer": 0,
        "explain": "Peak [M<sup>+</sup>] có m/z = 86 → C<sub>4</sub>H<sub>6</sub>O<sub>2</sub> (M = 86)."
      },
      {
        "q": "Vai trò của NH<sub>3</sub> trong phản ứng: 4NH<sub>3</sub> + 5O<sub>2</sub> → 4NO + 6H<sub>2</sub>O (t°, Pt) là:",
        "options": [
          "chất khử.",
          "acid.",
          "chất oxi hoá.",
          "base."
        ],
        "answer": 0,
        "explain": "N tăng số oxi hoá từ –3 lên +2."
      },
      {
        "q": "Cách xử lí thuỷ ngân khi nhiệt kế thuỷ ngân không may bị vỡ là:",
        "options": [
          "rắc bột sulfur lên thuỷ ngân rồi gom lại.",
          "rắc muối ăn.",
          "rắc đường.",
          "rắc bột sắt."
        ],
        "answer": 0,
        "explain": "Hg + S → HgS (rắn, ít bay hơi)."
      },
      {
        "q": "Nguồn phát thải SO<sub>2</sub>: (1) Núi lửa; (2) Nhà máy điện hoá thạch; (3) Giao thông; (4) Quang hợp.",
        "options": [
          "chỉ (3).",
          "(1), (2), (3).",
          "(2), (3).",
          "(2), (3), (4)."
        ],
        "answer": 1,
        "explain": "Quang hợp không phát thải SO<sub>2</sub>."
      },
      {
        "q": "Bước sơ cứu đầu tiên cần làm ngay khi bị bỏng sulfuric acid là:",
        "options": [
          "rửa với nước lạnh nhiều lần.",
          "trung hoà bằng NaHCO<sub>3</sub>.",
          "băng bó tạm thời.",
          "đưa đến cơ sở y tế."
        ],
        "answer": 0,
        "explain": "Rửa ngay bằng nhiều nước lạnh."
      },
      {
        "q": "Muối X không tan, dùng làm chất cản quang trong chụp X-quang đường tiêu hoá là:",
        "options": [
          "BaSO<sub>4</sub>.",
          "Na<sub>2</sub>SO<sub>4</sub>.",
          "K<sub>2</sub>SO<sub>4</sub>.",
          "MgSO<sub>4</sub>."
        ],
        "answer": 0,
        "explain": "Barium sulfate (BaSO<sub>4</sub>)."
      },
      {
        "q": "SO<sub>3</sub> hấp thụ vào H<sub>2</sub>SO<sub>4</sub> đặc tạo hợp chất có công thức chung là:",
        "options": [
          "H<sub>2</sub>S<sub>2</sub>O<sub>7</sub>.",
          "H<sub>2</sub>SO<sub>4</sub>.",
          "H<sub>2</sub>SO<sub>4</sub>·nSO<sub>3</sub>.",
          "(SO<sub>3</sub>)<sub>n</sub>."
        ],
        "answer": 2,
        "explain": "Oleum: H<sub>2</sub>SO<sub>4</sub>·nSO<sub>3</sub>."
      },
      {
        "q": "Hợp chất hữu cơ là các hợp chất của ___ (trừ các oxide của carbon, muối carbonate, cyanide, carbide...).",
        "options": [
          "carbon.",
          "hydrogen.",
          "oxygen.",
          "nitrogen."
        ],
        "answer": 0,
        "explain": "Điền từ: carbon."
      },
      {
        "q": "Tách muối ăn ra khỏi hỗn hợp nước muối bằng phương pháp:",
        "options": [
          "Lọc.",
          "Chiết.",
          "Kết tinh.",
          "Dùng nam châm."
        ],
        "answer": 2,
        "explain": "Kết tinh."
      }
    ],
    "part2": [
      {
        "q": "Tính, xác định phân tử khối của hợp chất hữu cơ:",
        "items": [
          {
            "text": "X gồm C, H; tỉ khối hơi so với H<sub>2</sub> là 21 → CTPT C<sub>3</sub>H<sub>6</sub>.",
            "answer": true
          },
          {
            "text": "CTĐGN của vitamin A (C<sub>20</sub>H<sub>30</sub>O) là C<sub>2</sub>H<sub>3</sub>O.",
            "answer": false
          },
          {
            "text": "Acetic acid (C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>) có công thức thực nghiệm là (CH<sub>2</sub>O)<sub>2</sub>, M = 60.",
            "answer": true
          },
          {
            "text": "Phổ MS của benzene có ion phân tử [C<sub>6</sub>H<sub>6</sub><sup>+</sup>] m/z = 78 → M = 78.",
            "answer": true
          }
        ],
        "explain": "Vitamin A đã tối giản (chỉ số O là 1)."
      },
      {
        "q": "Sơ đồ điều chế H<sub>2</sub>SO<sub>4</sub> từ quặng pyrite: FeS<sub>2</sub> → SO<sub>2</sub> → SO<sub>3</sub> → H<sub>2</sub>SO<sub>4</sub>.",
        "items": [
          {
            "text": "Có thể thay thế quặng pyrite bằng khoáng vật sulfide.",
            "answer": true
          },
          {
            "text": "Quy trình trên gọi là phương pháp tiếp xúc.",
            "answer": true
          },
          {
            "text": "Ở giai đoạn 3, dùng nước hấp thụ SO<sub>3</sub> tạo sản phẩm gọi là oleum.",
            "answer": false
          },
          {
            "text": "Quặng 96% FeS<sub>2</sub>, H = 90%, sản xuất 100 tấn H<sub>2</sub>SO<sub>4</sub> 98% cần 68,44 tấn quặng.",
            "answer": false
          }
        ],
        "explain": "GĐ3 dùng H<sub>2</sub>SO<sub>4</sub> đặc 98%, không dùng nước. Khối lượng quặng cần ≈ 69,44 tấn."
      }
    ],
    "part3": [
      {
        "q": "Trong các chất: C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>, CaC<sub>2</sub>, HCN, CO<sub>2</sub>, C<sub>2</sub>H<sub>6</sub>, số chất hữu cơ là?",
        "answers": [
          "3"
        ],
        "explain": "C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>, C<sub>12</sub>H<sub>22</sub>O<sub>11</sub>, C<sub>2</sub>H<sub>6</sub> (3 chất)."
      },
      {
        "q": "Trong các khí: H<sub>2</sub>S, NO, NO<sub>2</sub>, O<sub>2</sub>, SO<sub>2</sub>, số khí gây ô nhiễm môi trường là?",
        "answers": [
          "4"
        ],
        "explain": "H<sub>2</sub>S, NO, NO<sub>2</sub>, SO<sub>2</sub> (4 khí)."
      },
      {
        "q": "Trộn V mL NaOH 0,01 M với V mL HCl 0,03 M thu được 2V mL dung dịch Y. Tính pH của Y.",
        "answers": [
          "2"
        ],
        "explain": "[H<sup>+</sup>] dư = (0,03–0,01)/2 = 0,01 M → pH = 2."
      },
      {
        "q": "Trong các quá trình: ngâm hoa quả làm siro, làm đường từ mía, nấu rượu uống, thu muối ăn từ nước biển. Có bao nhiêu phương pháp là kết tinh?",
        "answers": [
          "2"
        ],
        "explain": "Làm đường từ mía và thu muối ăn từ nước biển."
      }
    ],
    "part4": [
      {
        "q": "a) Viết PTHH giữa H<sub>2</sub>SO<sub>4</sub> loãng và zinc.\nb) Viết PTHH giữa H<sub>2</sub>SO<sub>4</sub> đặc, nóng và copper. Xác định chất bị oxi hoá, chất bị khử.",
        "solution": "a) Zn + H<sub>2</sub>SO<sub>4</sub> → ZnSO<sub>4</sub> + H<sub>2</sub>↑\nb) Cu + 2H<sub>2</sub>SO<sub>4</sub> (đặc, t°) → CuSO<sub>4</sub> + SO<sub>2</sub>↑ + 2H<sub>2</sub>O\nChất bị oxi hoá: Cu. Chất bị khử: H<sub>2</sub>SO<sub>4</sub>."
      },
      {
        "q": "Hợp chất hữu cơ X: 40,00% C; 6,67% H; 53,33% O; M = 60.\na) Xác định CTĐGN.\nb) Xác định CTPT.",
        "solution": "a) CTĐGN: CH<sub>2</sub>O (M = 30).\nb) CTPT: C<sub>2</sub>H<sub>4</sub>O<sub>2</sub>."
      },
      {
        "q": "Mẫu oleum 50,0 g chứa 25,0% SO<sub>3</sub>, còn lại H<sub>2</sub>SO<sub>4</sub>. Thêm nước thu được H<sub>2</sub>SO<sub>4</sub> 98,0%.\na) Viết PTHH.\nb) Tính khối lượng nước cần thêm.",
        "solution": "a) SO<sub>3</sub> + H<sub>2</sub>O → H<sub>2</sub>SO<sub>4</sub>\nb) m(SO<sub>3</sub>) = 12,5 g (0,15625 mol) → m(H<sub>2</sub>SO<sub>4</sub> tạo thêm) = 15,3125 g → tổng m(H<sub>2</sub>SO<sub>4</sub>) = 52,8125 g → m(dd 98%) ≈ 53,89 g → m(H<sub>2</sub>O) ≈ 3,89 g."
      }
    ]
  }
];
