/* ===== Dữ liệu dịch vụ dùng chung cho trang chi-tiet-dich-vu.html =====
   Muốn thêm 1 mục: copy một khối trong "muc", đổi id/ten/anh/... và gắn "loai" cho đúng lĩnh vực.
   Ảnh để trong thư mục assets/ (chỉ ghi tên file). Trang chi tiết tự hiện, không cần tạo thêm trang. */
window.DICH_VU = {
  loai: {
    'an-uong':   { ten: 'Ăn uống',    icon: '🍜', mota: 'Ẩm thực và đặc sản địa phương',   anchor: 'anuong' },
    'di-chuyen': { ten: 'Di chuyển',  icon: '🏍️', mota: 'Thuê xe và dịch vụ đưa đón',      anchor: 'dichuyen' },
    'nghi-ngoi': { ten: 'Nghỉ ngơi',  icon: '🏡', mota: 'Homestay và nhà nghỉ',             anchor: 'nghingoi' },
    'goi':       { ten: 'Gói du lịch', icon: '🧭', mota: 'Hành trình trọn gói do hộ dân đồng hành', anchor: 'goidulich' }
  },
  muc: [
    /* ---------- ĂN UỐNG ---------- */
    { id: 'bun-nuoc-leo', loai: 'an-uong', ten: 'Bún nước lèo Trà Vinh', anh: '3.jpg',
      tomTat: 'Món ăn đặc sản với nước lèo thơm ngon, ăn kèm rau sống và các loại topping.',
      moTa: ['Bún nước lèo là món ăn gắn liền với đời sống của người dân Trà Vinh, mang đậm dấu ấn ẩm thực Khmer. Nước lèo được nấu theo cách truyền thống, có vị đậm đà đặc trưng khó lẫn với các món bún khác.',
             'Một tô bún thường được ăn kèm nhiều loại rau sống và topping tùy quán, phù hợp cho bữa sáng hoặc bữa trưa khi đến tham quan.'],
      diaDiem: 'Trà Vinh', gia: '30.000 – 50.000đ / tô',
      thongTin: [['Phù hợp', 'Bữa sáng, bữa trưa'], ['Khẩu phần', '1 người / tô']],
      noiBat: ['Nước lèo đậm đà theo công thức truyền thống', 'Ăn kèm rau sống tươi', 'Giá bình dân, dễ thưởng thức', 'Món đặc trưng để cảm nhận văn hóa ẩm thực địa phương'],
      luuY: ['Hương vị nước lèo khá đặc trưng, lần đầu ăn có thể dặn quán điều chỉnh cho vừa miệng', 'Giá tham khảo, có thể thay đổi tùy quán và loại topping'] },

    { id: 'banh-tet-tra-cuon', loai: 'an-uong', ten: 'Bánh tét Trà Cuôn', anh: 'banhtet.jpg',
      tomTat: 'Đặc sản truyền thống nổi tiếng với hương vị thơm ngon và nhân bánh phong phú.',
      moTa: ['Bánh tét Trà Cuôn là đặc sản được nhiều người biết đến của Trà Vinh. Bánh được gói thủ công, nấu chín trong nhiều giờ nên có hương thơm của gạo nếp và lá gói.',
             'Du khách có thể mua bánh làm quà hoặc đăng ký với hộ dân để tận mắt xem và tham gia các công đoạn làm bánh.'],
      diaDiem: 'Trà Cuôn, Trà Vinh', gia: 'Liên hệ hộ dân',
      thongTin: [['Hình thức', 'Mua làm quà / trải nghiệm làm bánh'], ['Nên đặt trước', 'Có, đặc biệt với nhóm đông']],
      noiBat: ['Làm thủ công, nhân bánh phong phú', 'Có thể trải nghiệm gói bánh cùng người dân', 'Là món quà đặc sản phù hợp mang về'],
      luuY: ['Liên hệ hộ dân để biết giá theo loại bánh và số lượng', 'Nên báo trước nếu muốn tham gia trải nghiệm làm bánh'] },

    { id: 'banh-canh-dua-sap', loai: 'an-uong', ten: 'Bánh canh dừa sáp', anh: 'duasap.jpg',
      tomTat: 'Món ăn độc đáo và mới lạ, được sáng tạo bởi đội ngũ tại Bảo tàng Dừa sáp Trà Vinh.',
      moTa: ['Dừa sáp là đặc sản nổi tiếng của vùng Cầu Kè. Món bánh canh dừa sáp là sự sáng tạo mới của đội ngũ tại Bảo tàng Dừa sáp, mang đến hương vị lạ miệng cho du khách.',
             'Du khách có thể kết hợp tham quan bảo tàng, tìm hiểu về dừa sáp rồi thưởng thức món ăn ngay tại chỗ.'],
      diaDiem: 'Cầu Kè, Trà Vinh', gia: '130.000 – 140.000 đồng / kg',
      thongTin: [['Kết hợp tham quan', 'Bảo tàng Dừa sáp'], ['Nên đặt trước', 'Nên liên hệ trước khi đến']],
      noiBat: ['Nguyên liệu từ dừa sáp – đặc sản Cầu Kè', 'Món sáng tạo, chỉ có ở địa phương', 'Kết hợp tham quan và tìm hiểu văn hóa dừa sáp'],
      luuY: ['Giá tính theo khối lượng, liên hệ để biết khẩu phần phù hợp với nhóm của bạn'] },

    /* ---------- DI CHUYỂN ---------- */
    { id: 'dua-don-xe-may', loai: 'di-chuyen', ten: 'Đưa đón xe máy', anh: '12.jpg',
      tomTat: 'Dịch vụ đưa đón giúp du khách tham quan đi lại thuận tiện.',
      moTa: ['Dịch vụ xe máy đưa đón phù hợp cho khách đi lẻ hoặc nhóm nhỏ muốn di chuyển linh hoạt giữa các điểm tham quan trong khu vực Trà Vinh.',
             'Người lái là người địa phương nên có thể gợi ý đường đi, điểm dừng chân và quán ăn phù hợp.'],
      diaDiem: 'Khu vực Trà Vinh', gia: 'Tùy quãng đường và dịch vụ sử dụng',
      thongTin: [['Phù hợp', 'Khách đi lẻ, nhóm nhỏ'], ['Cách tính giá', 'Theo quãng đường / thời gian']],
      noiBat: ['Linh hoạt, đến được cả đường nhỏ', 'Người địa phương gợi ý điểm đến', 'Chi phí tiết kiệm'],
      luuY: ['Nên báo trước điểm đi, điểm đến và thời gian để được báo giá', 'Mang theo áo mưa/mũ nón khi thời tiết thay đổi'] },

    { id: 'di-chuyen-o-to', loai: 'di-chuyen', ten: 'Dịch vụ di chuyển bằng ô tô', anh: '13.jpg',
      tomTat: 'Dịch vụ đưa đón giúp du khách tham quan và đi lại thuận tiện.',
      moTa: ['Ô tô phù hợp cho gia đình, nhóm bạn hoặc đoàn khách muốn di chuyển thoải mái giữa nhiều điểm tham quan trong ngày.',
             'Có thể kết hợp với các gói du lịch để được sắp xếp lịch trình trọn gói.'],
      diaDiem: 'Trà Vinh', gia: 'Liên hệ hộ dân',
      thongTin: [['Phù hợp', 'Gia đình, đoàn khách'], ['Cách tính giá', 'Theo lịch trình / số km']],
      noiBat: ['Thoải mái, có mái che, phù hợp đi xa', 'Đi nhiều điểm trong một ngày', 'Có thể kết hợp gói du lịch'],
      luuY: ['Cho biết trước số người và lịch trình để được báo giá chính xác'] },

    { id: 'thue-xe-dap', loai: 'di-chuyen', ten: 'Thuê xe đạp tham quan', anh: '11.jpg',
      tomTat: 'Trải nghiệm đạp xe, khám phá cảnh quan và đời sống người dân địa phương.',
      moTa: ['Đạp xe là cách chậm rãi để ngắm cảnh, ghé thăm vườn cây và trò chuyện cùng người dân ven đường.',
             'Dịch vụ phù hợp với khách muốn trải nghiệm không khí miền quê và vận động nhẹ nhàng.'],
      diaDiem: 'Cồn Chim', gia: 'Liên hệ điểm du lịch',
      thongTin: [['Phù hợp', 'Mọi lứa tuổi, đi dạo nhẹ nhàng'], ['Khu vực', 'Cồn Chim và vùng lân cận']],
      noiBat: ['Thân thiện với môi trường', 'Ngắm cảnh và đời sống địa phương', 'Phù hợp gia đình'],
      luuY: ['Nên đi vào buổi sáng hoặc chiều mát', 'Kiểm tra xe và mũ bảo hiểm trước khi nhận'] },

    /* ---------- NGHỈ NGƠI ---------- */
    { id: 'homestay-cong-dong', loai: 'nghi-ngoi', ten: 'Homestay cộng đồng', anh: '14.jpg',
      tomTat: 'Trải nghiệm cuộc sống cùng người dân, tìm hiểu văn hóa và phong tục địa phương.',
      moTa: ['Homestay cộng đồng là cách nghỉ ngơi gần gũi với thiên nhiên và đời sống của người dân. Du khách ở trong không gian của hộ dân, ăn những bữa cơm quê và nghe kể chuyện địa phương.',
             'Đây là lựa chọn phù hợp nếu bạn muốn trải nghiệm du lịch cộng đồng đúng nghĩa.'],
      diaDiem: 'Cồn Chim', gia: 'Liên hệ hộ dân',
      thongTin: [['Loại hình', 'Lưu trú tại nhà dân'], ['Phù hợp', 'Gia đình, nhóm bạn']],
      noiBat: ['Không gian xanh, yên tĩnh bên mặt nước', 'Ăn uống và sinh hoạt cùng chủ nhà', 'Hỗ trợ trải nghiệm hoạt động địa phương'],
      luuY: ['Nên đặt trước, số phòng của mỗi hộ có hạn', 'Tôn trọng nội quy và sinh hoạt của gia đình chủ nhà'] },

    { id: 'khach-san', loai: 'nghi-ngoi', ten: 'Khách sạn', anh: '15.jpg',
      tomTat: 'Phòng nghỉ tiện nghi, phù hợp với gia đình và nhóm khách du lịch.',
      moTa: ['Khách sạn phù hợp với du khách cần không gian riêng tư, tiện nghi đầy đủ và dễ di chuyển đến trung tâm.',
             'Mỗi loại phòng có mức giá và tiện ích khác nhau, bạn có thể chọn theo số lượng người đi cùng.'],
      diaDiem: 'Khu vực Trà Vinh', gia: 'Theo loại phòng',
      thongTin: [['Loại hình', 'Lưu trú tiêu chuẩn'], ['Phù hợp', 'Gia đình, nhóm khách']],
      noiBat: ['Phòng tiện nghi, riêng tư', 'Thuận tiện di chuyển', 'Nhiều lựa chọn loại phòng'],
      luuY: ['Hỏi rõ giờ nhận/trả phòng và các dịch vụ đi kèm khi đặt'] },

    { id: 'nha-nghi-binh-dan', loai: 'nghi-ngoi', ten: 'Nhà nghỉ bình dân', anh: '16.jpg',
      tomTat: 'Cung cấp chỗ nghỉ phù hợp với du khách muốn tiết kiệm chi phí.',
      moTa: ['Nhà nghỉ bình dân là lựa chọn gọn gàng, chi phí hợp lý cho khách đi tự túc hoặc ở lại một đêm trên hành trình.',
             'Phù hợp với du khách ưu tiên tiết kiệm và chỉ cần nơi nghỉ ngơi sạch sẽ.'],
      diaDiem: 'Khu vực Trà Vinh', gia: 'Liên hệ cơ sở',
      thongTin: [['Loại hình', 'Lưu trú giá tiết kiệm'], ['Phù hợp', 'Khách đi tự túc']],
      noiBat: ['Chi phí hợp lý', 'Nhiều lựa chọn ở khu vực trung tâm', 'Đặt phòng nhanh gọn'],
      luuY: ['Nên xem phòng và hỏi giá trước khi quyết định', 'Vào dịp lễ, cuối tuần nên đặt trước'] },

    /* ---------- GÓI DU LỊCH ---------- */
    { id: 'goi-thanh-pho-tra-vinh', loai: 'goi', ten: 'Gói 1: Khám phá thành phố Trà Vinh', anh: '3.jpg',
      tomTat: 'Tham quan các công trình văn hóa, tìm hiểu đời sống và kiến trúc đặc trưng của người Khmer.',
      moTa: ['Hành trình trong ngày đưa bạn đến những điểm văn hóa nổi bật của thành phố Trà Vinh, tìm hiểu kiến trúc chùa Khmer và không gian xanh quanh khu vực.'],
      diaDiem: 'Thành phố Trà Vinh', gia: 'Liên hệ hộ dân', thoiGian: '1 ngày',
      thongTin: [['Thời gian', '1 ngày'], ['Phù hợp', 'Người lần đầu đến Trà Vinh']],
      diemThamQuan: ['Ao Bà Om', 'Chùa Âng', 'Bảo tàng Văn hóa Khmer', 'Chùa Hang'],
      noiBat: ['Tập trung các điểm văn hóa trong cùng một khu vực', 'Dễ sắp xếp, ít di chuyển xa'],
      luuY: ['Mặc trang phục lịch sự khi vào chùa', 'Hỏi hộ dân về lịch tham quan để phù hợp thời gian mở cửa'] },

    { id: 'goi-duyen-hai', loai: 'goi', ten: 'Gói 2: Khám phá vùng biển Duyên Hải', anh: '12.jpg',
      tomTat: 'Trải nghiệm không khí biển, ngắm cảnh thiên nhiên và thưởng thức các món hải sản địa phương.',
      moTa: ['Hành trình hướng ra biển Duyên Hải với không gian thoáng đãng, cảnh điện gió ven biển và các quán hải sản địa phương.'],
      diaDiem: 'Duyên Hải, Trà Vinh', gia: 'Liên hệ hộ dân', thoiGian: '1 ngày',
      thongTin: [['Thời gian', '1 ngày'], ['Phù hợp', 'Gia đình, nhóm bạn thích biển']],
      diemThamQuan: ['Biển Ba Động', 'Khu vực điện gió Duyên Hải', 'Khu vực ven biển Long Hữu', 'Các điểm ăn uống hải sản địa phương'],
      noiBat: ['Cảnh biển và điện gió đẹp lúc sáng sớm, hoàng hôn', 'Kết hợp ẩm thực hải sản địa phương'],
      luuY: ['Mang theo mũ nón, kem chống nắng', 'Theo dõi thời tiết và thủy triều trước khi đi'] },

    { id: 'goi-cau-ke', loai: 'goi', ten: 'Gói 3: Trải nghiệm miệt vườn Cầu Kè', anh: 'duasap.jpg',
      tomTat: 'Khám phá vườn cây ăn trái, tìm hiểu đặc sản dừa sáp và trải nghiệm cuộc sống miền quê.',
      moTa: ['Hành trình miệt vườn giúp bạn đến gần hơn với đời sống nông thôn, thăm vườn cây, tìm hiểu dừa sáp và thưởng thức món ăn do hộ dân chuẩn bị.'],
      diaDiem: 'Cầu Kè, Trà Vinh', gia: 'Liên hệ hộ dân', thoiGian: '1 ngày',
      thongTin: [['Thời gian', '1 ngày'], ['Phù hợp', 'Gia đình, người thích trải nghiệm']],
      diemThamQuan: ['Cồn Tân Quy', 'Vườn cây ăn trái tại Cầu Kè', 'Các hộ dân trồng dừa sáp', 'Trải nghiệm ẩm thực địa phương'],
      noiBat: ['Tiếp xúc trực tiếp với người dân và nghề nông', 'Thưởng thức đặc sản tại chỗ'],
      luuY: ['Mang giày dép thoải mái khi đi vườn', 'Nên báo trước nếu có người ăn chay hoặc dị ứng thực phẩm'] },

    { id: 'goi-ket-hop', loai: 'goi', ten: 'Gói 4: Hành trình Trà Vinh – Duyên Hải – Cầu Kè', anh: '14.jpg',
      tomTat: 'Hành trình kết hợp tham quan văn hóa, khám phá biển và trải nghiệm du lịch miệt vườn.',
      moTa: ['Gói kết hợp ba vùng trong 2 ngày 1 đêm: văn hóa ở Trà Vinh, biển Duyên Hải và miệt vườn Cầu Kè – phù hợp với khách muốn có cái nhìn trọn vẹn về địa phương.'],
      diaDiem: 'Trà Vinh – Duyên Hải – Cầu Kè', gia: 'Liên hệ hộ dân', thoiGian: '2 ngày 1 đêm',
      thongTin: [['Thời gian', '2 ngày 1 đêm'], ['Phù hợp', 'Nhóm bạn, gia đình muốn đi sâu']],
      diemThamQuan: ['Ao Bà Om – Trà Vinh', 'Biển Ba Động – Duyên Hải', 'Cồn Tân Quy – Cầu Kè', 'Thưởng thức đặc sản địa phương'],
      noiBat: ['Đi trọn ba khu vực đặc sắc', 'Có chỗ nghỉ đêm, lịch trình được sắp xếp sẵn'],
      luuY: ['Đặt trước ít nhất vài ngày để hộ dân chuẩn bị lưu trú và di chuyển'] }
  ]
};
