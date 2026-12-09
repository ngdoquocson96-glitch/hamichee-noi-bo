/* HAMICHEE — Ngân hàng tình huống cho "Học & Thi" (thi.html)
 * Nguồn: SOP trong Bộ não/01 Vận hành cửa hàng/SOP + quy trình thu ngân dán ở POS (04/10/2026).
 * Sửa câu hỏi: chỉ sửa file này.
 * Dạng câu:
 *   pick  : chọn cách xử lý — a[0] là đáp án ĐÚNG (game tự xáo)
 *   say   : chọn câu nói chuẩn — a[0] đúng
 *   tf    : "Chuẩn hay Lỗi?" — ok:true nếu làm vậy là ĐÚNG quy trình
 *   order : xếp thứ tự — a đúng thứ tự
 *   spot  : bắt lỗi — dòng có dấu * ở đầu là dòng SAI (đúng 1 dòng)
 *   change: tính tiền thối (game tự sinh số)
 * who: nhân vật xuất hiện (emoji + tên), src: mã SOP để tra lại.
 */
window.HMC_THI = {
  depts: [
  /* ======================= PHỤC VỤ ======================= */
  { id:'pv', name:'Phục vụ', emoji:'🛎️', color:'#0a9a55', badge:'Phục vụ chính hiệu',
    intro:'Đón khách, ra món, chăm khách, tiễn khách và mở/đóng ca đúng giờ.',
    chapters: [
    { id:'moca', name:'Mở ca sáng', emoji:'🌅', sub:'8h00 → 15h00: dọn, lò than, nghi thức, bưng hàng',
      learn:[
        '8h00 — Mở nhạc Thần Tài; quét nhà, lau nhà, lau bàn; thay nước; setup bàn ghế đúng vị trí.',
        '8h40 — Đổ tro cũ ra chảo; bưng lò than lên quầy; bưng chè từ bếp lên quầy.',
        '9h00 — Mở cửa; lên than; bưng bàn cúng Ông Địa ra đúng chỗ; quay bạc, rải muối.',
        '9h30–10h — Đem topping chè và trà lên cửa hàng.',
        '11h50 — Cúng cháo (bếp + cửa hàng); lên than lần 2.',
        '12h–13h — Kiểm tra đơn ship, đóng gói, giao đúng địa chỉ, đúng giờ.',
        '14h–15h — Bưng đồ (chè, nguyên liệu) lên quầy sẵn cho ca chiều.',
        'Nghi thức cúng phải đúng giờ: không tự dời giờ, không bỏ qua dù quán đông khách.'],
      q:[
        {t:'order', q:'Sắp xếp việc buổi sáng theo đúng giờ:', a:['Mở nhạc, quét lau, setup bàn ghế (8h00)','Đổ tro, bưng lò than và chè lên quầy (8h40)','Mở cửa, lên than, cúng Ông Địa (9h00)','Đem topping, trà lên quầy (9h30–10h)','Cúng cháo, lên than lần 2 (11h50)'], why:'Thứ tự mở ca phục vụ: 8h00 → 8h40 → 9h00 → 9h30 → 11h50.', src:'A3.02'},
        {t:'pick', who:'🧑‍🍳 Bạn pha chế', q:'11h50 quán đang đông khách, bạn pha chế bảo: "Đông quá, cúng cháo để 1h chiều rảnh rồi làm". Em làm sao?', a:['Vẫn cúng cháo đúng 11h50 rồi quay lại phục vụ','Dời qua 1h chiều cho đỡ bận','Bỏ cúng hôm nay vì quán đông'], why:'Nghi thức cúng phải đúng khung giờ — không tự dời giờ, không bỏ qua khi quán bận khách.', src:'A3.02 lưu ý'},
        {t:'tf', q:'Mở cửa lúc 9h00 thì lên than, bưng bàn cúng Ông Địa ra vị trí quy định, quay bạc, rải muối.', ok:true, why:'Đúng Bước 3 mở ca phục vụ (9h00).', src:'A3.02 B3'},
        {t:'tf', q:'Lò than mang lên quầy luôn, tro cũ để đó cuối ngày đổ một lần.', ok:false, why:'8h40 phải đổ tro cũ ra chảo rồi mới bưng lò than lên quầy.', src:'A3.02 B2'},
        {t:'pick', q:'Việc đầu tiên lúc 8h00 khi vào ca sáng là gì?', a:['Mở nhạc Thần Tài, quét lau nhà, lau bàn, thay nước, setup bàn ghế','Bưng chè từ bếp lên quầy','Rải muối trước cửa'], why:'Bước 1 (8h00): mở nhạc Thần Tài, vệ sinh và setup bàn ghế.', src:'A3.02 B1'},
        {t:'pick', q:'Khoảng 12h–13h phục vụ ca sáng cần để ý việc gì?', a:['Kiểm tra đơn ship, đóng gói và giao đúng địa chỉ, đúng giờ','Đi ăn trưa vì quán vắng','Bắt đầu dọn quầy chè nóng'], why:'Bước 6: giao hàng ship trong khung cao điểm trưa.', src:'A3.02 B6'},
        {t:'tf', q:'14h–15h bưng chè và nguyên liệu lên quầy để ca chiều bán liên tục.', ok:true, why:'Bước 7: bàn giao ca chiều — quầy đủ hàng, không gián đoạn.', src:'A3.02 B7'},
        {t:'spot', q:'Ca sáng của bạn Tèo. Bước nào SAI?', a:['8h00 mở nhạc, lau nhà, setup bàn ghế','8h40 đổ tro, bưng lò và chè lên quầy','*9h00 mở cửa nhưng để 10h mới cúng Ông Địa cho đỡ vội','11h50 cúng cháo, lên than lần 2'], why:'Nghi thức đầu ngày làm lúc 9h00 khi mở cửa, không tự dời giờ.', src:'A3.02'},
        {t:'pick', who:'🧑‍💼 Ca trưởng', q:'Ai là người giám sát và chịu trách nhiệm cuối cùng về việc mở ca phục vụ?', a:['Cửa hàng trưởng / Cửa hàng phó (CHT/CHP)','Bạn pha chế','Khách quen'], why:'Phục vụ là người làm (R), CHT/CHP chịu trách nhiệm cuối (A).', src:'A3.02 RACI'},
        {t:'tf', q:'Đi làm phải có mặt trước ca 10 phút để thay đồng phục, đeo tạp dề, tóc gọn (nữ cột cao), móng tay cắt ngắn.', ok:true, why:'Quy định check-in đầu ca.', src:'Quản lý ca B2'}
      ]},
    { id:'donkhach', name:'Đón khách & ra món', emoji:'🍧', sub:'Chào, xếp chỗ, khách đoàn, ra món đúng bàn',
      learn:[
        'Khách bước vào → chào ngay: "HAMICHEE xin chào ạ!"',
        'Khách lẻ/gia đình: xếp chỗ, đưa menu, mời khách ra quầy order và thanh toán.',
        'Khách đoàn (từ 15 người): hỏi đi mấy người, xếp chỗ, đưa menu + giấy ghi order, mời ra quầy, có thể order giúp. Xác nhận lại số người và giấy order trước khi khách ra quầy.',
        'Ra món: kiểm tra hóa đơn, số lượng, đúng món TRƯỚC khi mang ra; đối chiếu đúng số bàn.',
        'Đặt chè nhẹ nhàng, đọc tên từng món cho khách xác nhận; gợi ý: "Chè bên em làm ít ngọt, anh/chị dùng thử trước khi thêm đá"; chúc ngon miệng.',
        'Đủ món thì thu lại thẻ số bàn. Tuyệt đối không giao nhầm bàn.',
        'Quầy đông khách xếp hàng: phục vụ đưa menu cho khách đang chờ xem trước.'],
      q:[
        {t:'say', who:'👩 Khách vừa bước vào', q:'Khách vừa bước qua cửa. Em nói gì?', a:['"HAMICHEE xin chào ạ!"','"Chị mua gì?"','(Gật đầu, tiếp tục lau bàn)'], why:'Bước 1: chào khách NGAY khi bước vào.', src:'A3.04 B1'},
        {t:'pick', who:'👨‍👩‍👧‍👦 Đoàn 18 người', q:'Một đoàn 18 người vừa tới. Em làm gì?', a:['Hỏi đi mấy người, xếp chỗ, đưa menu + giấy ghi order, mời ra quầy (có thể order giúp)','Để từng người tự ra quầy gọi lần lượt','Bảo đoàn đợi quán vắng rồi vào'], why:'Khách đoàn (TH2, từ 15 người): thêm giấy ghi order, có thể hỗ trợ order giúp.', src:'A3.04 B2'},
        {t:'tf', q:'Với khách đoàn, trước khi khách ra quầy thanh toán phải xác nhận lại số người và giấy ghi order.', ok:true, why:'Tránh nhầm lẫn, thiếu món khi đoàn đông.', src:'A3.04 lưu ý'},
        {t:'pick', q:'Pha chế vừa đặt khay chè lên quầy. TRƯỚC khi bưng ra em phải làm gì?', a:['Kiểm tra hóa đơn, số lượng và đúng món','Bưng ra ngay cho nóng','Hỏi to cả quán: "Ai chè đậu đen?"'], why:'Bước 3: kiểm tra hóa đơn, số lượng, đúng món trước khi mang ra.', src:'A3.04 B3'},
        {t:'say', who:'👵 Cô khách bàn 4', q:'Em đặt 2 ly chè xuống bàn 4. Em nói gì?', a:['"Dạ em gửi cô chè đậu đen và chè hạt đác ạ, chè bên em làm ít ngọt, cô dùng thử trước khi thêm đá nha. Chúc cô ngon miệng ạ!"','"Chè nè cô."','(Đặt xuống rồi đi luôn cho nhanh)'], why:'Giới thiệu từng món, gợi ý dùng thử trước khi thêm đá, chúc ngon miệng.', src:'A3.04 B3'},
        {t:'pick', q:'Bàn 7 đã nhận đủ món. Còn việc gì với thẻ số bàn?', a:['Thu lại thẻ số bàn và mời khách dùng ngon miệng','Để thẻ trên bàn tới lúc khách về','Đưa thẻ cho bàn khác dùng luôn'], why:'Đủ món thì thu lại thẻ số bàn.', src:'Phục vụ phối hợp B4'},
        {t:'tf', q:'Đặt khay xuống góc bàn trống rồi bưng từng ly đặt nhẹ trước mặt khách.', ok:true, why:'Không đặt đồ mạnh tay gây tiếng động lớn.', src:'Phục vụ phối hợp B4'},
        {t:'pick', who:'🧍🧍🧍 Hàng chờ ở quầy', q:'Quầy thu ngân đang có 5 khách xếp hàng. Phục vụ nên làm gì?', a:['Đưa menu cho khách đang xếp hàng xem trước để gọi món nhanh hơn','Đứng chờ bưng chè','Bảo khách lát quay lại'], why:'Tình huống quầy quá tải: phục vụ chủ động đưa menu cho khách đang chờ.', src:'Phục vụ phối hợp'},
        {t:'spot', q:'Bạn Na ra món cho bàn 3. Bước nào SAI?', a:['Nhìn thẻ số bàn để tìm đúng khách','*Không thấy thẻ nên đưa luôn cho bàn gần nhất đang chờ','Đọc tên món cho khách xác nhận','Đủ món thì thu thẻ số bàn'], why:'Phải đối chiếu đúng số bàn/số hóa đơn — tuyệt đối không giao nhầm bàn.', src:'Phục vụ phối hợp B4'},
        {t:'pick', who:'👩 Khách hỏi', q:'"Chè này có đậu phộng không em? Chị dị ứng nặng." Em chưa chắc công thức. Em trả lời sao?', a:['"Dạ em xin lỗi, để em kiểm tra lại công thức và hỏi bạn pha chế ngay cho chắc ạ."','"Chắc không có đâu chị."','Gợi ý khách món khác để né câu hỏi'], why:'Dị ứng là lỗi "sống còn": không đoán, phải kiểm tra công thức.', src:'Lộ trình 30 ngày PV'},
        {t:'pick', q:'Khách bước vào đúng lúc em đang cầm túi rác. Em làm sao?', a:['Đặt rác xuống, rửa tay, cười chào khách trong vòng 5 giây','Chạy đi đổ rác xong mới chào','Làm lơ vì đang bận'], why:'Khách luôn được chào ngay, nhưng phải rửa tay trước khi phục vụ.', src:'Lộ trình 30 ngày PV'},
        {t:'tf', q:'Khách lẻ thì phục vụ xếp chỗ, đưa menu rồi mời khách ra quầy order và thanh toán.', ok:true, why:'Trường hợp 1 (khách lẻ/gia đình).', src:'A3.04 B2'}
      ]},
    { id:'chamkhach', name:'Chăm khách & tiễn khách', emoji:'🙏', sub:'Fill nước, dọn bàn, khiếu nại nhẹ, dắt xe',
      learn:[
        'Chủ động lấy nước cho khách, fill kịp thời; hỗ trợ lấy thêm dụng cụ.',
        'Dọn bớt ly chén trống, khăn giấy bẩn để bàn luôn thoáng.',
        'Khách đứng dậy: hỏi cảm nhận "Anh/chị ăn chè hôm nay có ngon không ạ?", cảm ơn "HAMICHEE xin cảm ơn quý khách ạ".',
        'Chạy ra trước dắt xe, quay đầu xe ra đường: "Dạ em gửi xe, anh/chị đi đường cẩn thận nhé ạ!"',
        'Khách phàn nàn (L.A.S.T): Lắng nghe — Xin lỗi — Giải quyết — Cảm ơn. Không cãi, không đổ lỗi.',
        'Chè ngọt/nhạt: xin lỗi, xin phép bưng vào, nhờ pha chế chỉnh hoặc múc ly mới.',
        'Vật thể lạ (tóc, kiến…): xin lỗi, bê ly vào trong NGAY và báo CHT/CHP ra xử lý.'],
      q:[
        {t:'pick', who:'👨 Khách bàn 2', q:'Ly nước của bàn 2 đã cạn, khách vẫn đang ngồi nói chuyện. Em làm gì?', a:['Chủ động rót thêm nước, dọn bớt ly chén trống','Đợi khách gọi mới rót','Dọn hết đồ để khách hiểu ý mà về'], why:'Bước 4–5: chủ động lấy nước, dọn bớt ly trống để bàn thoáng.', src:'A3.04 B4'},
        {t:'say', who:'👩‍🦱 Khách đứng dậy ra về', q:'Khách đứng dậy ra về. Em nói gì?', a:['"Anh/chị ăn chè hôm nay có ngon không ạ? HAMICHEE xin cảm ơn quý khách ạ!"','"Tính tiền chưa anh chị?"','(Im lặng dọn bàn)'], why:'Bước 5: hỏi cảm nhận và cảm ơn khách.', src:'A3.04 B5'},
        {t:'pick', who:'🛵 Xe khách đỗ ngoài sân', q:'Trời đang nắng, khách đi ra sân lấy xe. Em làm gì?', a:['Chạy ra trước dắt xe, quay đầu xe sẵn ra đường, chúc khách đi đường cẩn thận','Chào từ trong quầy','Để khách tự dắt cho nhanh'], why:'Tuyệt đối không để khách tự xoay xở dắt xe giữa trời nắng/mưa.', src:'Quy trình tiễn khách'},
        {t:'order', q:'Khách phàn nàn. Xếp đúng thứ tự L.A.S.T:', a:['Lắng nghe, không ngắt lời','Xin lỗi thay mặt quán','Đưa giải pháp ngay','Cảm ơn khách đã góp ý'], why:'L.A.S.T = Listen – Apologize – Solve – Thank.', src:'A3.08'},
        {t:'pick', who:'👩 Khách bàn 6', q:'"Em ơi chè này ngọt quá chị ăn không nổi." Em làm gì?', a:['Xin lỗi khách, xin phép bưng ly vào nhờ pha chế chỉnh lại hoặc múc ly mới','Nói "Bên em nấu trước giờ vẫn vậy chị"','Đưa thêm ly đá cho khách tự pha'], why:'Tình huống 1: phục vụ xin lỗi, bưng vào; pha chế chỉnh vị hoặc múc ly mới.', src:'A3.08 TH1'},
        {t:'pick', who:'😧 Khách bàn 9', q:'Khách phát hiện có sợi tóc trong ly chè. Việc ĐẦU TIÊN của em là gì?', a:['Xin lỗi, bê ngay ly chè vào trong và báo CHT/CHP ra bàn','Vớt sợi tóc ra rồi đưa lại khách','Cãi là tóc của khách rơi vào'], why:'Tình huống 2 (vật thể lạ) là lỗi nghiêm trọng: bê ly vào ngay, CHT/CHP xử lý.', src:'A3.08 TH2'},
        {t:'tf', q:'Khi khách phàn nàn, được phép giải thích "Do anh/chị không nói trước" để khách hiểu.', ok:false, why:'Câu này bị CẤM. Không cãi lý, không đổ lỗi cho khách.', src:'A3.08 B2'},
        {t:'say', q:'Xử lý xong phàn nàn, câu chốt chuẩn là:', a:['"HAMICHEE cảm ơn anh/chị đã góp ý giúp quán ạ. Lần sau anh/chị ghé, tụi em sẽ chú ý làm kỹ hơn nhé ạ!"','"Lần sau chị nói trước giùm em nha."','"Dạ vậy thôi chị thông cảm."'], why:'Bước Thank: cảm ơn khách đã góp ý thẳng thắn.', src:'A3.08 B5'},
        {t:'tf', q:'Đang có khách mà đứng lướt điện thoại trong giờ làm.', ok:false, why:'Dùng điện thoại khi đang có khách: phạt 100.000đ/lần.', src:'Quy chế thưởng phạt'},
        {t:'spot', q:'Bạn Bin tiễn khách. Bước nào SAI?', a:['Dọn bớt khay, ly chén bẩn khi khách nán lại','Cả quán chào cảm ơn, hẹn gặp lại','*Đứng trong quầy vẫy tay, để khách tự dắt xe','Chúc khách đi đường cẩn thận'], why:'Phục vụ phải chạy ra dắt xe, quay đầu xe cho khách.', src:'Quy trình tiễn khách'}
      ]},
    { id:'dongca', name:'Đóng ca tối', emoji:'🌙', sub:'Từ 22h00: dọn, xả cống, báo cáo ảnh, khóa cửa',
      learn:[
        '22h00 — Dọn ghế trong quán về đúng vị trí; quét rác trong quán.',
        '22h30–23h45 — Dọn bàn ghế và rác khu ngoài quán.',
        'Xả nước cống, dọn rác đọng.',
        'Úp chén ly cho ráo; dọn gọn quầy chè nóng, đưa nồi chè dư về chỗ bảo quản.',
        'Chụp ảnh toàn bộ khu vực đã dọn, gửi báo cáo vệ sinh cho CHT/CHP xác nhận.',
        'CUỐI CÙNG mới tắt đèn, tắt quạt, khóa cửa — sau khi đã gửi báo cáo vệ sinh.',
        'Quên khóa cửa/tắt thiết bị: phạt 200.000đ, chia đều cả ca đóng cửa.'],
      q:[
        {t:'order', q:'Xếp đúng thứ tự đóng ca phục vụ:', a:['Dọn ghế, rác trong quán','Dọn bàn, rác ngoài quán','Xả nước cống','Úp chén ly, dọn quầy chè nóng','Chụp ảnh báo cáo vệ sinh','Tắt đèn quạt, khóa cửa'], why:'6 bước đóng ca: trong → ngoài → cống → chén ly → báo cáo → khóa cửa.', src:'A3.03'},
        {t:'tf', q:'Tắt đèn, khóa cửa xong rồi mới chụp ảnh báo cáo vệ sinh gửi CHT/CHP.', ok:false, why:'Báo cáo vệ sinh (Bước 5) làm TRƯỚC; tắt đèn khóa cửa là bước cuối cùng.', src:'A3.03 lưu ý'},
        {t:'pick', q:'Vì sao phải chụp ảnh gửi CHT/CHP sau khi dọn xong?', a:['Để CHT/CHP xác nhận vệ sinh dù không có mặt trực tiếp','Để đăng lên Facebook','Cho vui'], why:'Báo cáo vệ sinh là bằng chứng để CHT/CHP kiểm soát từ xa.', src:'A3.03 B5'},
        {t:'pick', q:'Ca tối quên khóa cửa, để quạt chạy qua đêm. Hình thức xử lý?', a:['Phạt 200.000đ, chia đều cho cả ca đóng cửa','Không sao, sáng mai tắt','Chỉ người về sau cùng bị nhắc nhở'], why:'Quy chế: quên khóa cửa/tắt thiết bị phạt 200.000đ/lần chia đều ca đóng cửa.', src:'Quy chế thưởng phạt'},
        {t:'tf', q:'Úp chén ly cho ráo nước và dọn gọn quầy chè nóng để sẵn sàng cho ca sau.', ok:true, why:'Bước 4 đóng ca.', src:'A3.03 B4'},
        {t:'spot', q:'Đêm qua bạn Tí đóng ca. Việc nào SAI?', a:['22h dọn ghế, quét rác trong quán','Dọn bàn ghế, rác ngoài quán','*Bỏ qua xả cống vì hôm nay vắng khách','Chụp ảnh báo cáo rồi mới khóa cửa'], why:'Xả nước cống là bước bắt buộc, cống phải thông thoáng không đọng rác gây mùi.', src:'A3.03 B3'},
        {t:'pick', q:'Bàn giao ca chiều (15h) phục vụ ca sáng cần làm gì với thẻ số bàn?', a:['Đếm đủ bộ thẻ số bàn từ số 1 đến số cuối','Để ca tối tự tìm','Không cần quan tâm'], why:'Phục vụ bàn giao: đếm thẻ số bàn đủ bộ, ly chén sạch úp gọn trên kệ.', src:'Kiểm kê bàn giao ca'},
        {t:'tf', q:'Trước khi bàn giao, phục vụ ca sáng phải lau sạch bàn ghế của lượt khách cuối, sàn không có rác hay nước đổ.', ok:true, why:'Bước 1 bàn giao vị trí phục vụ.', src:'Kiểm kê bàn giao ca'}
      ]}
    ]},

  /* ======================= THU NGÂN ======================= */
  { id:'tn', name:'Thu ngân', emoji:'💰', color:'#f59e1b', badge:'Thu ngân chính hiệu', practice:{ href:'ca-thu-ngan.html', label:'Tập đứng quầy (Ca Thu Ngân)' },
    intro:'Két 680k, quy trình B1–B8 tại quầy, luật tiền, kết ca và hủy món.',
    chapters: [
    { id:'moca', name:'Mở ca', emoji:'🌅', sub:'Sổ giao ca, đếm két 680k, kiểm thiết bị',
      learn:[
        'Bước 1: Đọc sổ giao ca — ca trước có lỗi gì không, nhận thông tin bàn giao.',
        'Bước 2: Đếm tiền đầu ca, đủ tiền lẻ; ghi sổ: Ngày / Ca / Tiền đầu ca. Két chuẩn 680.000đ.',
        'Bước 3: Kiểm tra máy POS chạy, máy in bill còn giấy, mã QR chuyển khoản hoạt động.',
        'Nguyên tắc "4 mắt": đếm tiền bàn giao luôn có cả người giao và người nhận chứng kiến.'],
      q:[
        {t:'order', q:'Xếp đúng 3 bước mở ca thu ngân:', a:['Đọc sổ giao ca','Đếm tiền đầu ca, ghi sổ','Kiểm tra POS, máy in, mã QR'], why:'A3.05: Sổ giao ca → Đếm tiền → Kiểm thiết bị.', src:'A3.05'},
        {t:'pick', q:'Tiền két chuẩn đầu ca của HAMICHEE là bao nhiêu?', a:['680.000đ','500.000đ','1.000.000đ'], why:'Tiền nền chuẩn để lại trong két: 680.000đ.', src:'Kiểm kê bàn giao ca'},
        {t:'tf', q:'Đếm tiền đầu ca xong chỉ cần nhớ trong đầu, không cần ghi sổ.', ok:false, why:'Phải ghi vào sổ: Ngày / Ca / Tiền đầu ca.', src:'A3.05 B2'},
        {t:'pick', q:'Máy in bill sắp hết giấy lúc mở ca. Em làm gì?', a:['Thay giấy ngay trước khi nhận khách','Để hết hẳn rồi tính','Bỏ in bill hôm nay'], why:'Bước 3: thiết bị phải sẵn sàng — máy in còn giấy, không gián đoạn giao dịch.', src:'A3.05 B3'},
        {t:'tf', q:'Mở ca phải thử mã QR chuyển khoản còn hoạt động.', ok:true, why:'Bước 3 mở ca thu ngân.', src:'A3.05 B3'},
        {t:'pick', q:'Sổ giao ca ghi: "Ca tối qua lệch thiếu 30k, đã báo QL". Em nên làm gì?', a:['Nắm thông tin, để ý kiểm kỹ két ca mình và báo QL nếu có điều bất thường','Bỏ qua vì không phải ca mình','Tự bỏ 30k vào két cho khớp'], why:'Đọc sổ giao ca để biết ca trước có lỗi gì. Không tự ý bù tiền.', src:'A3.05 B1'},
        {t:'pick', q:'Đếm két đầu ca thấy đủ 680k nhưng toàn tờ 200k, 500k. Em làm gì?', a:['Báo CHT/CHP để đổi đủ tiền lẻ trước khi bán','Cứ bán, khách đưa lẻ thì thôi','Lấy tiền túi mình đổi tạm'], why:'Bước 2: tiền đầu ca phải chính xác VÀ đủ tiền lẻ. Không trộn tiền cá nhân vào tiền quán.', src:'A3.05 B2'}
      ]},
    { id:'quay', name:'Tại quầy B1–B8', emoji:'🧾', sub:'Chào, tư vấn, thẻ thành viên, thu tiền, gửi bill',
      learn:[
        'B1 Cười thật tươi: "HAMICHEE xin chào".',
        'B2 Hỏi: "Anh/chị dùng ở đây hay mang về ạ?"',
        'B3 Khách chưa biết chọn → tư vấn, gợi ý món ★ trên menu.',
        'B4 Nhắc lại đơn + báo tổng tiền: "Dạ tổng 45.000 ạ".',
        'B5 Thẻ thành viên — hỏi 100% khách. Có thẻ: giảm 5%, đúng sinh nhật giảm 15%. Chưa có: làm thẻ miễn phí, giảm 5% từ lần 2 ghé, xin ngày sinh để được giảm 15% dịp sinh nhật.',
        'B6 Hỏi: "Anh/chị thanh toán tiền mặt hay chuyển khoản ạ?"',
        'B7 Nói rõ: "Em nhận 100.000" — "Em gửi lại 55.000". Chuyển khoản: chỉ xác nhận khi máy báo tiền về, "bên em đã nhận đủ". KHÔNG nhận ảnh chụp màn hình.',
        'B8 Gửi bill kèm số bàn (mang về: số mang về riêng) + "HAMICHEE xin cảm ơn".'],
      q:[
        {t:'order', q:'Xếp đúng 8 bước tại quầy:', a:['Chào "HAMICHEE xin chào"','Hỏi dùng ở đây hay mang về','Tư vấn món (nếu khách chưa chọn)','Nhắc lại đơn + báo tiền','Hỏi thẻ thành viên','Hỏi tiền mặt hay chuyển khoản','Nói rõ đã nhận bao nhiêu','Gửi bill + số bàn, cảm ơn'], why:'Quy trình thu ngân dán ở POS: B1 → B8.', src:'POS B1–B8'},
        {t:'say', who:'🧑 Khách tới quầy', q:'Khách tới quầy. Câu ĐẦU TIÊN của em?', a:['"HAMICHEE xin chào ạ, anh dùng ở đây hay mang về ạ?"','"Anh order gì?"','"Đợi em xíu."'], why:'B1 chào + B2 hỏi hình thức dùng ngay từ đầu.', src:'POS B1–B2'},
        {t:'pick', who:'🙋‍♀️ Khách phân vân', q:'"Quán có gì ngon em?" Em làm gì?', a:['Tư vấn, gợi ý món ★ trên menu','"Món nào cũng ngon chị"','Đưa menu rồi quay đi làm việc khác'], why:'B3: khách chưa biết chọn thì tư vấn món ★.', src:'POS B3'},
        {t:'pick', who:'🧑 Khách có thẻ thành viên', q:'Khách đưa thẻ thành viên, hôm nay KHÔNG phải sinh nhật. Giảm bao nhiêu?', a:['5%','15%','Không giảm'], why:'Có thẻ: giảm 5%; đúng ngày sinh nhật mới 15%.', src:'POS B5'},
        {t:'pick', who:'🎂 Khách có thẻ, đúng sinh nhật', q:'Khách có thẻ và hôm nay đúng sinh nhật. Giảm bao nhiêu?', a:['15%','5%','20%'], why:'Thẻ thành viên đúng sinh nhật: giảm 15%.', src:'POS B5'},
        {t:'pick', who:'🧑 Khách chưa có thẻ', q:'Khách chưa có thẻ. Em nói gì?', a:['Mời làm thẻ miễn phí: giảm 5% từ lần 2 ghé, cho em xin ngày sinh để được giảm 15% dịp sinh nhật','Giảm luôn 5% hôm nay','Không hỏi vì khách mới'], why:'B5: hỏi 100% khách; khách mới làm thẻ miễn phí, giảm từ lần 2.', src:'POS B5'},
        {t:'tf', q:'Khách vừa làm thẻ mới, hôm nay trùng sinh nhật → giảm 15% luôn.', ok:false, why:'Chủ quán chốt: thẻ mới đúng sinh nhật CHƯA giảm ngay.', src:'Chốt 04/10'},
        {t:'tf', q:'Quán đông thì được bỏ qua bước hỏi thẻ thành viên cho nhanh.', ok:false, why:'B5: hỏi thẻ thành viên 100% khách.', src:'POS B5'},
        {t:'pick', who:'📱 Khách chuyển khoản', q:'Khách giơ điện thoại: "Chị chuyển rồi nè em, màn hình báo thành công". Máy quán chưa báo tiền về. Em làm gì?', a:['Lịch sự nhờ khách chờ chút, chỉ xác nhận khi máy quán báo tiền về','Tin khách, cho qua','Chụp lại màn hình của khách làm bằng chứng'], why:'Chỉ xác nhận khi có thông báo từ ngân hàng — KHÔNG nhận ảnh chụp màn hình.', src:'A3.07 B8'},
        {t:'say', who:'💵 Khách đưa 100.000đ', q:'Đơn 45.000đ, khách đưa tờ 100.000đ. Em nói gì?', a:['"Em nhận 100.000 ạ" … "Em gửi lại anh 55.000 ạ"','"Dạ" rồi thối tiền','Thối tiền, không nói gì cho nhanh'], why:'B7: nói rõ số tiền nhận và số tiền thối.', src:'A3.07 B8'},
        {t:'change'},
        {t:'change'},
        {t:'pick', who:'🛍️ Khách mang về', q:'Khách mua mang về. Thu tiền xong em làm gì?', a:['Đưa bill có số mang về riêng, mời khách qua quầy chờ món','Đưa thẻ số bàn như khách ngồi tại quán','Bảo khách đứng đâu cũng được'], why:'Mang về có số mang về riêng; tại chỗ thì gửi thẻ bàn.', src:'A3.07 B10'},
        {t:'tf', q:'Mọi đơn phải nhập POS trước khi làm món: "Không nhập = không làm".', ok:true, why:'Bước 6 trong ca thu ngân.', src:'A3.07 B6'}
      ]},
    { id:'luat', name:'Luật tiền & két', emoji:'🔐', sub:'Cấm gì, bắt buộc gì, lệch quỹ xử lý ra sao',
      learn:[
        'CẤM: không nhập bill khi có giao dịch; giữ tiền ngoài két; tự ý giảm giá ngoài hệ thống; nhận tiền mà không ghi vào hệ thống.',
        'BẮT BUỘC: mỗi đơn = 1 bill; thu tiền trước khi làm/giao món; cuối ca tiền thực tế khớp file.',
        'Lệch quỹ ≤ 20.000đ: nhắc nhở. Lệch > 50.000đ: trừ tiền. Tái phạm nhiều lần: xem xét cho nghỉ.',
        'Gian lận (thu tiền không bấm bill, sửa báo cáo): sa thải ngay, phạt gấp 10 lần giá trị gian lận.',
        'Không tự ý bù tiền khi lệch, không mượn quỹ, không gộp tiền cá nhân vào tiền quán.'],
      q:[
        {t:'pick', who:'😎 Khách quen', q:'Khách quen: "Bớt cho anh 5 nghìn đi em, khỏi bấm máy." Em làm gì?', a:['Từ chối khéo: giảm giá chỉ áp được chương trình có trên hệ thống','Bớt luôn cho vui lòng khách','Bớt rồi bỏ 5k túi mình vào két'], why:'Cấm tự ý giảm giá không qua hệ thống, không được phê duyệt.', src:'HMC.QD.A3.01'},
        {t:'tf', q:'Đơn nhỏ 15.000đ khách đưa đúng tiền thì không cần in bill.', ok:false, why:'Bắt buộc: mỗi đơn hàng = 1 bill.', src:'HMC.QD.A3.01'},
        {t:'tf', q:'Thu tiền trước rồi mới làm/giao món.', ok:true, why:'Bắt buộc: thu tiền trước khi thực hiện / giao món.', src:'HMC.QD.A3.01'},
        {t:'pick', q:'Cuối ca két lệch thiếu 15.000đ (≤ 20k). Hình thức xử lý?', a:['Nhắc nhở','Trừ tiền','Cho nghỉ việc'], why:'Lệch ≤ 20.000đ: nhắc nhở.', src:'HMC.QD.A3.01'},
        {t:'pick', q:'Cuối ca két lệch thiếu 70.000đ, không rõ lý do. Hình thức?', a:['Trừ tiền','Nhắc nhở','Bỏ qua'], why:'Lệch > 50.000đ: trừ tiền.', src:'HMC.QD.A3.01'},
        {t:'pick', q:'Thu ngân thu tiền mặt của khách mà không bấm bill để giữ riêng. Mức xử lý?', a:['Sa thải ngay, phạt gấp 10 lần giá trị gian lận','Nhắc nhở lần đầu','Trừ 50.000đ'], why:'Gian lận tài chính: sa thải ngay lập tức, phạt gấp 10 lần.', src:'Quy chế thưởng phạt'},
        {t:'tf', q:'Bỏ tạm tiền thối ở túi tạp dề cho nhanh, cuối ca mới cất vào két.', ok:false, why:'Cấm giữ tiền ngoài két.', src:'HMC.QD.A3.01'},
        {t:'spot', q:'Ca của bạn Mơ. Việc nào SAI?', a:['Mỗi đơn in 1 bill','Chuyển khoản chờ máy báo tiền về mới xác nhận','*Két thiếu 10k, lấy tiền túi bỏ vào cho khớp','Báo tổng tiền trước khi thu'], why:'Lệch tiền: báo quản lý, không tự ý bù.', src:'Nộp tiền ngân hàng'},
        {t:'tf', q:'Áp khuyến mãi phải nhập đúng chương trình trên POS, không tự áp ngoài hệ thống.', ok:true, why:'Bước 9 trong ca thu ngân.', src:'A3.07 B9'}
      ]},
    { id:'ketca', name:'Kết ca & hủy món', emoji:'🌙', sub:'B11–B17, đếm 2 lần, xử lý lệch, bill lỗi',
      learn:[
        'B11 Ngưng nhận đơn mới, chốt đơn cuối. B12 Tổng hợp số liệu POS + ghi chú (tiền chi, điều chỉnh).',
        'B13 Nhập file chốt ca: tiền mặt, chuyển khoản, tiền chi, số bill, doanh thu POS.',
        'B14 Lấy toàn bộ tiền trong két, đếm 2 LẦN, nhập "Tiền thực tế". B15 File tự so: OK hay LỆCH.',
        'B16 Lệch → kiểm lần lượt: tiền thối, bill thiếu, tiền chi, lỗi nhập liệu (đơn CK bấm nhầm tiền mặt…). Không bỏ sót.',
        'B17 Ghi sổ, ký bàn giao hai bên. Để lại 680k trong két, phần dư cho vào túi niêm phong.',
        'Hủy món: thu ngân/phục vụ KHÔNG tự hủy. Hỏi pha chế đã làm chưa → báo Quản lý duyệt hủy bằng tài khoản quản lý.',
        'Món đã làm rồi: ghi vào danh sách Hủy bỏ, KHÔNG đổ ngược lại nồi. Giữ bill lỗi, ghi lý do mặt sau, có chữ ký pha chế + quản lý, kẹp nộp cuối ca.'],
      q:[
        {t:'order', q:'Xếp thứ tự kết ca thu ngân:', a:['Ngưng nhận đơn, chốt đơn cuối','Tổng hợp số liệu POS + ghi chú','Nhập file chốt ca','Đếm tiền 2 lần, nhập tiền thực tế','File so: OK hay LỆCH','Xử lý lệch (nếu có)','Ghi sổ, ký bàn giao'], why:'A3.06: Bước 11 → 17.', src:'A3.06'},
        {t:'pick', q:'Đếm tiền két cuối ca bao nhiêu lần?', a:['2 lần','1 lần','Không cần đếm, xem máy là đủ'], why:'Bước 14: đếm 2 lần để chắc chắn.', src:'A3.06 B14'},
        {t:'pick', q:'File báo LỆCH thiếu 45.000đ. Việc đầu tiên nên kiểm?', a:['Rà lần lượt: tiền thối, bill thiếu, tiền chi, lỗi nhập liệu','Bỏ qua, ghi "lệch" rồi về','Lấy tiền túi bù vào'], why:'B16: kiểm lần lượt từng nguyên nhân, không bỏ qua trường hợp nào.', src:'A3.06 B16'},
        {t:'tf', q:'Một nguyên nhân hay gặp: đơn thanh toán chuyển khoản nhưng bấm nhầm thành tiền mặt.', ok:true, why:'Khi lệch phải kiểm lại hóa đơn CK bị bấm nhầm thành tiền mặt.', src:'Kiểm kê bàn giao ca'},
        {t:'pick', who:'🙋 Khách vừa trả tiền', q:'Khách đã trả tiền xong muốn đổi món khác. Em làm gì TRƯỚC TIÊN?', a:['Hỏi pha chế món đó đã làm chưa','Tự bấm hủy món trên máy','Từ chối luôn'], why:'Bắt buộc xác minh tình trạng sản phẩm với pha chế trước khi làm gì trên máy.', src:'Kiểm soát hủy món B2'},
        {t:'pick', q:'Pha chế chưa làm món đó. Ai được bấm hủy món trên máy?', a:['Quản lý — dùng tài khoản quản lý sau khi kiểm tra lý do','Thu ngân tự hủy','Phục vụ'], why:'Thu ngân và phục vụ KHÔNG có quyền hủy món/xóa hóa đơn sau khi in hoặc đã thu tiền.', src:'Kiểm soát hủy món'},
        {t:'tf', q:'Ly chè đã làm xong mà khách đổi món thì đổ ngược lại nồi để đỡ phí.', ok:false, why:'Không đổ ngược lại nồi (vệ sinh HACCP) — ghi vào danh sách Hủy bỏ.', src:'Kiểm soát hủy món B2'},
        {t:'spot', q:'Bạn Kem xử lý bill bấm nhầm. Bước nào SAI?', a:['Hỏi pha chế đã làm chưa','Báo quản lý, quản lý duyệt hủy','*Xé bỏ bill lỗi cho gọn quầy','In bill mới đúng cho khách'], why:'Phải GIỮ bill lỗi, ghi lý do mặt sau, có chữ ký pha chế + quản lý, kẹp nộp cuối ca.', src:'Kiểm soát hủy món B4'},
        {t:'pick', q:'Kết ca xong, tiền trong két xử lý sao?', a:['Để lại đúng 680k cho ca sau, phần dư cho vào túi niêm phong nộp quản lý','Mang hết về nhà giữ giùm','Để nguyên trong két'], why:'Tách tiền nền 680k, phần doanh thu dư cho vào túi niêm phong.', src:'Kiểm kê bàn giao ca'},
        {t:'tf', q:'Chốt ca xong rồi phát hiện nhập sai, tự sửa số liệu trong file cho khớp.', ok:false, why:'Không chỉnh số liệu sau khi chốt ca — báo quản lý.', src:'Nộp tiền ngân hàng'}
      ]}
    ]},

  /* ======================= CA TRƯỞNG / CA PHÓ ======================= */
  { id:'ct', name:'Ca trưởng · Ca phó', emoji:'⭐', color:'#7a4cc2', badge:'Ca trưởng chính hiệu',
    intro:'Nhận và giao ca, điều phối người, xử lý khiếu nại, kiểm soát tiền và sự cố.',
    chapters: [
    { id:'giaoca', name:'Nhận & giao ca', emoji:'🤝', sub:'Nguyên tắc 4 mắt, két 680k, lệch số liệu',
      learn:[
        'Giao ca 15h–15h30, nguyên tắc "4 mắt": mọi việc đếm tiền, kiểm kho đều có người giao và người nhận cùng chứng kiến.',
        'Đã ký bàn giao: thất thoát xảy ra trong ca nào, ca đó chịu 100%.',
        'Thu ngân: chốt số liệu máy → cùng đếm tiền → để lại 680k → phần dư vào túi niêm phong → hai bên ký sổ (ghi tiền nền, số bill lỗi).',
        'Pha chế: kiểm nguyên liệu giá trị cao (hạt đác, sầu riêng, cốt dừa, thạch, trái cây), đối chiếu với lượng bán, ghi món cần nấu thêm, hạn dùng.',
        'Phục vụ: sảnh sạch, đủ bộ thẻ số bàn, ly chén sạch úp gọn, dặn việc tồn.',
        'Phát hiện lệch: DỪNG, không ký → đếm lại lần 2, kiểm đơn CK bấm nhầm → vẫn lệch thì chụp màn hình gửi nhóm Zalo báo quản lý. Ca thiếu không giải trình được thì đền trong ngày.'],
      q:[
        {t:'pick', q:'Nguyên tắc "4 mắt" khi bàn giao ca là gì?', a:['Đếm tiền, kiểm kho đều có người giao và người nhận cùng chứng kiến','Có 4 người cùng làm ca','Kiểm tra 4 lần'], why:'Mọi hoạt động đếm tiền, kiểm kho bàn giao phải có cả 2 người chứng kiến.', src:'Kiểm kê bàn giao ca'},
        {t:'pick', who:'🧑‍💼 Thu ngân ca tối', q:'Lúc giao ca, thu ngân ca tối đếm thấy thiếu 60k so với máy. Ca trưởng chỉ đạo sao?', a:['Dừng, chưa ký sổ; đếm lại lần 2, kiểm đơn CK bấm nhầm; vẫn lệch thì chụp màn hình báo quản lý','Ký cho xong, để cuối ngày tính','Cho ca tối bù rồi ký'], why:'Lệch số liệu: tuyệt đối không ký → rà soát → báo quản lý.', src:'Kiểm kê bàn giao ca III'},
        {t:'tf', q:'Ký sổ bàn giao xong, ca tối phát hiện thiếu hạt đác — ca sáng vẫn phải chịu.', ok:false, why:'Đã ký bàn giao thì thất thoát trong ca nào, ca đó chịu 100%. Vì vậy phải kiểm kỹ TRƯỚC khi ký.', src:'Kiểm kê bàn giao ca'},
        {t:'pick', q:'Pha chế bàn giao: tại sao phải đối chiếu lượng topping còn lại với số ly đã bán trên máy?', a:['Để phát hiện múc chè bán chui không bấm máy','Để biết món nào ngon','Không cần đối chiếu'], why:'Lượng topping còn lại phải logic với số bát đã bán trên phần mềm.', src:'Kiểm kê bàn giao ca'},
        {t:'order', q:'Xếp đúng thứ tự bàn giao tiền thu ngân:', a:['Chốt số liệu trên máy','Hai người cùng đếm tiền trong két','Để lại 680k, phần dư vào túi niêm phong','Hai bên ký sổ bàn giao'], why:'4 bước bàn giao vị trí thu ngân.', src:'Kiểm kê bàn giao ca'},
        {t:'tf', q:'Ca thiếu tiền mà không giải trình được lý do chính đáng thì nhân viên ca đó tự đền ngay trong ngày.', ok:true, why:'Chế tài lệch tiền khi bàn giao.', src:'Kiểm kê bàn giao ca III'},
        {t:'spot', q:'Ca trưởng Lan nhận ca tối. Việc nào SAI?', a:['Đọc sổ giao ca xem ca trước có lỗi gì','Cùng thu ngân ca sáng đếm két','*Để thu ngân ca sáng tự đếm một mình rồi ký thay','Kiểm đủ bộ thẻ số bàn'], why:'Nguyên tắc 4 mắt: phải có cả người giao và người nhận chứng kiến.', src:'Kiểm kê bàn giao ca'},
        {t:'pick', q:'Sổ bàn giao ca của thu ngân cần ghi rõ những gì?', a:['Số tiền nền bàn giao và số bill lỗi kẹp kèm','Chỉ chữ ký','Tên khách quen trong ca'], why:'Bước 4: ký xác nhận, ghi tiền nền bàn giao và số bill lỗi.', src:'Kiểm kê bàn giao ca'}
      ]},
    { id:'dieuphoi', name:'Điều phối ca & nhân sự', emoji:'🧭', sub:'Lịch ca, đổi ca, đi trễ, giờ cao điểm',
      learn:[
        'Lịch tuần sau phải công bố TRƯỚC thứ 6; nhân viên gửi lịch bận thứ 2–thứ 5.',
        'Mỗi ca luôn có ít nhất 1 nhân viên cứng làm "Key". Khung giao thoa 15h–17h phải đủ người.',
        'Đổi ca: tự tìm người thay, nhắn nhóm Zalo trước ít nhất 24 tiếng, quản lý duyệt mới có hiệu lực. Đổi ca "bí mật": phạt cả 2 (hủy công).',
        'Đi trễ dưới 15 phút: 20.000đ; 15–30 phút: 50.000đ; quá 30 phút không lý do: cắt công, điều người thay.',
        'Quán vắng: cho dọn vệ sinh sâu (WC, tủ mát), kiểm kho. Quán quá tải: phục vụ phụ pha chế múc đá, lấy ly; thu ngân tập trung bấm máy; phục vụ đưa thẻ số, xếp bàn.',
        'Làm quá giờ vì đông khách: ghi nhận OT cho nhân viên.',
        'Cuối ca: mỗi người review 2 phút — "Hôm nay mình làm tốt điều gì?" và "Lỗi nào mai cần cải tiến?"'],
      q:[
        {t:'pick', q:'Lịch làm việc tuần sau phải công bố muộn nhất khi nào?', a:['Trước thứ 6 tuần này','Chủ nhật','Sáng thứ 2 tuần sau'], why:'Quản lý hoàn thành và công bố lịch trước thứ 6 hằng tuần.', src:'Quản lý ca B1'},
        {t:'pick', who:'🙋‍♂️ Nhân viên', q:'Tối nay bạn Huy nhắn riêng: "Mai em nhờ bạn Tú làm thay rồi nha anh". Ca trưởng xử lý?', a:['Nhắc Huy gửi yêu cầu lên nhóm Zalo đúng cú pháp, trước 24 tiếng, chờ quản lý duyệt','OK luôn','Lờ đi'], why:'Đổi ca chuẩn: tự tìm người thay + nhắn nhóm trước 24h + quản lý duyệt.', src:'Quản lý ca IV'},
        {t:'tf', q:'Hai nhân viên tự đổi ca với nhau không báo ai thì chỉ người vắng bị phạt.', ok:false, why:'Đổi ca bí mật: phạt nặng CẢ người đổi và người nhận ca (hủy công).', src:'Quản lý ca IV'},
        {t:'pick', q:'Nhân viên đi trễ 20 phút, không báo trước. Phạt bao nhiêu?', a:['50.000đ','20.000đ','Cắt công cả ca'], why:'Trễ 15–30 phút: 50.000đ/lần.', src:'Quy chế thưởng phạt'},
        {t:'pick', q:'Nhân viên trễ 40 phút, không xin phép. Ca trưởng làm gì?', a:['Tính là bỏ ca/cắt công ca đó, điều người thay thế','Phạt 20.000đ','Bỏ qua lần này'], why:'Trễ quá 30 phút không lý do: cắt công ca đó, điều người thay.', src:'Quy chế thưởng phạt'},
        {t:'pick', who:'🔥 7h tối, khách ùn ùn', q:'Quán quá tải, pha chế làm không kịp. Ca trưởng điều phối sao?', a:['Phục vụ vào phụ pha chế múc đá, lấy ly; thu ngân tập trung bấm máy; phục vụ đưa thẻ số, xếp bàn','Cho tạm ngưng nhận khách','Ca trưởng đứng nhìn cho mọi người tự lo'], why:'Giờ cao điểm: linh hoạt luân chuyển vị trí.', src:'Quản lý ca B3'},
        {t:'pick', q:'3h chiều quán vắng hoe, nhân viên đứng chơi. Nên làm gì?', a:['Điều phối vệ sinh sâu (WC, tủ mát), kiểm kho','Cho về sớm hết','Cho ngồi lướt điện thoại'], why:'Khi vắng khách: dọn vệ sinh sâu, hỗ trợ kiểm kê kho.', src:'Quản lý ca B3'},
        {t:'tf', q:'Mỗi ca phải có ít nhất 1 nhân viên cứng (full-time hoặc part-time lâu năm) làm Key.', ok:true, why:'Nguyên tắc xếp lịch.', src:'Quản lý ca B1'},
        {t:'tf', q:'Khách đông làm quá giờ, ca trưởng ghi nhận giờ OT cho nhân viên.', ok:true, why:'OT được ghi nhận để nhân hệ số lương thưởng.', src:'Quản lý ca B3'},
        {t:'spot', q:'Lịch tuần ca trưởng Minh xếp. Điểm nào SAI?', a:['Công bố lịch tối thứ 5','Ca nào cũng có 1 bạn làm lâu năm','*Khung 15h–17h chỉ để 1 người cho đỡ tốn lương','Gửi lịch lên nhóm Zalo'], why:'Khung giao thoa 15h–17h bắt buộc đông đủ để bàn giao và chuẩn bị cao điểm tối.', src:'Quản lý ca B1'}
      ]},
    { id:'khieunai', name:'Xử lý khiếu nại', emoji:'🧯', sub:'L.A.S.T và 4 tình huống thật',
      learn:[
        'L.A.S.T: Lắng nghe (không ngắt lời, không cãi) → Xin lỗi thay mặt quán (dù lỗi thuộc về ai) → Giải quyết ngay → Cảm ơn.',
        'Ngọt/nhạt (lỗi pha chế): phục vụ xử lý, pha chế chỉnh vị hoặc múc ly mới.',
        'Vật thể lạ (tóc, kiến, bụi): CHT/CHP ra tận bàn xin lỗi; đổi ly mới + tặng quà nhỏ + miễn phí ly lỗi; báo bếp kiểm tra khay topping, nồi chè.',
        'Đợi quá lâu: kiểm tra đơn trên máy, báo pha chế ưu tiên làm gấp, xin lỗi và hẹn thời gian.',
        'Xước xe / nhân viên cọc cằn: CHT/CHP mời khách vào chỗ mát nói chuyện, lắng nghe; nhân viên sai ra xin lỗi trực tiếp; xe xước thật do quán thì đề xuất đền bù hợp lý.',
        'Khiếu nại về chất lượng sản phẩm hoặc thái độ nhân viên: CHT/CHP BẮT BUỘC báo nhóm Zalo để cả team rút kinh nghiệm.'],
      q:[
        {t:'order', q:'Xếp đúng L.A.S.T:', a:['Listen — Lắng nghe','Apologize — Xin lỗi','Solve — Giải quyết','Thank — Cảm ơn'], why:'Công thức L.A.S.T.', src:'A3.08'},
        {t:'pick', who:'😡 Khách bàn 5', q:'Khách thấy con kiến trong ly chè, đang lớn tiếng. Ca trưởng làm gì?', a:['Ra tận bàn xin lỗi; đổi ly mới + tặng quà nhỏ + miễn phí ly lỗi; báo bếp kiểm tra khay, nồi','Bảo phục vụ vớt con kiến ra','Giải thích quán rất sạch, chắc kiến từ bàn bò lên'], why:'Tình huống 2 (vật thể lạ) — CHT/CHP xử lý trực tiếp.', src:'A3.08 TH2'},
        {t:'pick', q:'Sau vụ con kiến, còn việc gì phải làm với nồi chè và khay topping?', a:['Báo bếp kiểm tra toàn bộ, nhiễm bẩn thì hủy ngay','Không cần, chỉ 1 ly','Đậy lại tiếp tục bán'], why:'Kiểm tra nhiễm bẩn hàng loạt để hủy ngay.', src:'A3.08 TH2'},
        {t:'pick', who:'⏳ Khách bàn 1', q:'"Chờ 20 phút chưa thấy chè đâu!" Ca trưởng làm gì đầu tiên?', a:['Kiểm tra đơn đang ở bước nào trên máy, báo pha chế ưu tiên làm gấp','Bảo khách chờ thêm','Hoàn tiền rồi mời khách về'], why:'Tình huống 3: kiểm tra đơn, báo pha chế ưu tiên, xin lỗi khách.', src:'A3.08 TH3'},
        {t:'pick', who:'🛵 Khách bức xúc', q:'Khách nói phục vụ dắt xe làm xước xe. Ca trưởng làm gì?', a:['Mời khách vào chỗ mát, lắng nghe; nếu xước thật do quán thì đề xuất đền bù hợp lý','Nói xe xước từ trước rồi','Đẩy cho nhân viên tự giải quyết'], why:'Tình huống 4: CHT/CHP trực tiếp xử lý.', src:'A3.08 TH4'},
        {t:'tf', q:'Khiếu nại về thái độ nhân viên không cần báo nhóm Zalo nếu đã xử lý êm.', ok:false, why:'Mọi khiếu nại về chất lượng sản phẩm hoặc thái độ nhân viên đều phải báo nhóm.', src:'A3.08 B7'},
        {t:'tf', q:'Xin lỗi khách thay mặt quán kể cả khi chưa rõ lỗi thuộc về ai.', ok:true, why:'Apologize: xin lỗi dù lỗi thuộc về ai, thể hiện sự cầu thị.', src:'A3.08 B2'},
        {t:'say', q:'Câu nào bị CẤM khi khách phàn nàn?', a:['"Bên em nấu trước giờ vẫn vậy"','"Dạ em xin ghi nhận ý kiến của anh/chị ạ"','"Dạ thay mặt quán em xin lỗi anh/chị"'], why:'Không tự ý tranh cãi — "Bên em nấu trước giờ vẫn vậy" là câu cấm.', src:'A3.08'},
        {t:'spot', q:'Ca phó Đào xử lý vụ nhân viên cọc cằn. Bước nào SAI?', a:['Mời khách vào khu mát để nói chuyện','Lắng nghe khách kể lại','*Bênh nhân viên trước mặt khách cho nhân viên đỡ quê','Yêu cầu nhân viên ra xin lỗi trực tiếp'], why:'Nhân viên sai thì CHT/CHP xin lỗi và yêu cầu nhân viên ra xin lỗi khách.', src:'A3.08 TH4'}
      ]},
    { id:'tien', name:'Tiền, hủy món & nộp tiền', emoji:'🏦', sub:'Duyệt hủy, niêm phong, nộp ngân hàng',
      learn:[
        'Chỉ Quản lý mới được duyệt hủy món/hủy hóa đơn trên máy bằng tài khoản của mình.',
        'Bill lỗi: giữ lại, ghi lý do mặt sau, chữ ký pha chế + quản lý, báo nhóm Zalo theo mẫu [BÁO CÁO HỦY MÓN].',
        'Sai chủ quan (bấm sai mà pha chế đã làm): lần 1–2 trong tháng nhắc nhở; từ lần 3 nhân viên mua lại ly đó.',
        'Nộp tiền: 1 lần/ngày hoặc khi tiền mặt ở quán > 5 triệu; ưu tiên trước 11h sáng hôm sau.',
        'Túi tiền niêm phong ghi: ngày, ca, tổng tiền, người chốt, người kiểm; ký thu ngân + ca trưởng, chụp ảnh xác nhận.',
        'Đi nộp số tiền lớn: ít nhất 2 người, không nói to số tiền, không ghé nơi khác. Nộp xong chụp biên lai gửi nhóm [NỘP TIỀN NGÀY DD/MM].',
        'Không tự ý bù lệch, không mượn quỹ, không gộp tiền cá nhân, không chỉnh số sau khi chốt.'],
      q:[
        {t:'pick', q:'Tiền mặt trong quán đang 6 triệu lúc 4h chiều. Ca trưởng làm gì?', a:['Tổ chức nộp tiền vì tiền mặt đã vượt 5 triệu','Chờ cuối ngày','Cất két, mai nộp'], why:'Nộp tiền 1 ngày/lần HOẶC khi tiền mặt tại quán > 5 triệu.', src:'Nộp tiền ngân hàng'},
        {t:'pick', q:'Túi tiền niêm phong phải ghi những gì?', a:['Ngày, ca, tổng tiền, người chốt, người kiểm tra','Chỉ tổng tiền','Không cần ghi, chụp ảnh là đủ'], why:'Bước 3 niêm phong.', src:'Nộp tiền ngân hàng'},
        {t:'tf', q:'Đi nộp số tiền lớn thì đi ít nhất 2 người, không ghé nơi khác trước khi nộp.', ok:true, why:'Quy định khi đi nộp tiền.', src:'Nộp tiền ngân hàng'},
        {t:'tf', q:'Tiện đường, ca trưởng mượn tạm quỹ 200k đổ xăng, mai trả.', ok:false, why:'Không tự ý mượn quỹ.', src:'Nộp tiền ngân hàng'},
        {t:'pick', q:'Nộp tiền xong phải làm gì?', a:['Chụp biên lai/giao dịch thành công, gửi nhóm theo mẫu [NỘP TIỀN NGÀY DD/MM]','Giữ biên lai trong túi','Nhắn riêng cho bạn thân'], why:'Sau khi nộp: chụp biên lai và gửi nhóm.', src:'Nộp tiền ngân hàng'},
        {t:'pick', who:'🧑‍💻 Thu ngân', q:'Thu ngân báo: "Em bấm nhầm 2 ly thành 20 ly, khách đã trả tiền". Ca trưởng/quản lý làm gì?', a:['Hỏi pha chế đã làm chưa → quản lý kiểm tra lý do, dùng tài khoản quản lý duyệt hủy → in bill đúng','Cho thu ngân tự hủy','Bỏ qua, cuối ngày tính'], why:'Chỉ quản lý được duyệt hủy món trên hệ thống.', src:'Kiểm soát hủy món B3'},
        {t:'pick', q:'Tháng này thu ngân bấm sai lần thứ 3, pha chế đã làm xong ly đó. Xử lý?', a:['Nhân viên mua lại ly chè đó (trừ lương cuối tháng)','Nhắc nhở','Không xử lý'], why:'Sai chủ quan từ lần thứ 3 trong tháng: nhân viên mua lại ly chè.', src:'Kiểm soát hủy món IV'},
        {t:'order', q:'Xếp thứ tự chốt tiền cuối ngày:', a:['Chốt POS','Đếm tiền mặt, đối chiếu doanh thu','Tách quỹ thối','Niêm phong túi tiền, ký xác nhận','Nộp ngân hàng','Gửi biên lai vào nhóm'], why:'Checklist nộp tiền cuối ngày.', src:'Nộp tiền ngân hàng'},
        {t:'pick', who:'🕵️ Phát hiện', q:'Ca trưởng phát hiện thu ngân thu tiền khách mà không bấm bill. Mức xử lý theo quy chế?', a:['Sa thải ngay, phạt gấp 10 lần giá trị gian lận, báo quản lý','Nhắc nhở lần đầu','Cho bù tiền là xong'], why:'Gian lận tài chính: sa thải ngay, phạt gấp 10 lần.', src:'Quy chế thưởng phạt'}
      ]},
    { id:'suco', name:'Sự cố & an toàn', emoji:'🛠️', sub:'POS treo, mất mạng, thiết bị hỏng, đóng cửa an toàn',
      learn:[
        'Phát hiện thiết bị bất thường: NGỪNG dùng ngay, báo CHT/CHP.',
        'Khẩn cấp (POS treo, mất mạng thanh toán): chuyển ngay phương án dự phòng — ghi tay hóa đơn, QR dự phòng.',
        'Tự khắc phục được (reset máy, kiểm cầu dao, dây nguồn) thì làm; không được thì gọi bảo trì/nhà cung cấp. Không tự sửa quá khả năng.',
        'Ghi Sổ theo dõi thiết bị: ngày, loại sự cố, cách xử lý, đơn vị sửa. Nghiệm thu chạy ổn mới dùng lại.',
        'Người về cuối cùng kiểm tra thiết bị điện và khóa cửa chính.',
        'Không che đậy khay topping, để cốt dừa hỏng không tự hủy: phạt 100.000đ người phụ trách ca.'],
      q:[
        {t:'pick', who:'🖥️ Máy POS', q:'Máy POS treo cứng giữa giờ đông. Ca trưởng làm gì NGAY?', a:['Chuyển phương án dự phòng: ghi tay hóa đơn, dùng QR dự phòng, rồi xử lý máy','Ngưng bán tới khi máy chạy','Bán không ghi gì, lát nhập bù theo trí nhớ'], why:'Sự cố khẩn cấp: chuyển ngay phương án dự phòng để không gián đoạn bán hàng.', src:'A3.10 B2'},
        {t:'pick', q:'Tủ mát kêu to bất thường, có mùi khét. Nhân viên phát hiện nên làm gì?', a:['Ngừng dùng thiết bị ngay và báo CHT/CHP','Cứ để chạy tới cuối ca','Tự tháo ra xem'], why:'Bước 1: ngừng sử dụng ngay khi bất thường, báo CHT/CHP.', src:'A3.10 B1'},
        {t:'tf', q:'Thiết bị hỏng mà ca trưởng không tự khắc phục được thì liên hệ bảo trì/nhà cung cấp, không cố sửa.', ok:true, why:'Tránh tự ý sửa ngoài khả năng gây hư hỏng nặng hơn.', src:'A3.10 B3'},
        {t:'tf', q:'Thợ sửa xong máy là dùng luôn, không cần kiểm tra lại.', ok:false, why:'Bước 5: nghiệm thu, kiểm tra hoạt động trước khi dùng lại.', src:'A3.10 B5'},
        {t:'pick', q:'Mỗi lần thiết bị hỏng, ca trưởng ghi gì vào Sổ theo dõi thiết bị?', a:['Ngày, loại sự cố, cách xử lý, đơn vị sửa','Chỉ ghi "hư"','Không cần ghi'], why:'Để theo dõi tần suất hỏng, lên kế hoạch bảo trì.', src:'A3.10 B4'},
        {t:'order', q:'Xếp thứ tự xử lý sự cố thiết bị:', a:['Ngừng dùng, báo CHT/CHP','Phân loại khẩn cấp, xử lý tạm','Tự khắc phục hoặc gọi bảo trì','Theo dõi, ghi sổ thiết bị','Nghiệm thu rồi mới dùng lại'], why:'5 bước A3.10.', src:'A3.10'},
        {t:'pick', q:'Cuối ca thấy khay topping để trần không đậy, cốt dừa có mùi chua. Ca trưởng làm gì?', a:['Hủy cốt dừa hỏng, ghi sổ hao hụt, nhắc người phụ trách (theo quy chế phạt 100k)','Đậy lại bán tiếp mai','Pha thêm đường cho đỡ chua'], why:'Không che đậy khay topping, để cốt dừa hỏng không tự hủy: phạt 100.000đ người phụ trách ca.', src:'Quy chế thưởng phạt'},
        {t:'tf', q:'Người về cuối cùng chịu trách nhiệm kiểm tra thiết bị điện và khóa cửa chính.', ok:true, why:'Quy định chung đóng cửa.', src:'Mở ca–đóng ca IV'}
      ]}
    ]}
  ]
};
