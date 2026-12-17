// ===== DỮ LIỆU MẪU BAN ĐẦU =====
const DEFAULT_DATA = {
 "services": [
  {
   "id": "kham-tong-quat",
   "icon": "🩺",
   "name": "Khám tổng quát",
   "desc": "Kiểm tra sức khỏe định kỳ, phát hiện sớm nguy cơ bệnh lý.",
   "image": "images/departments/noi.jpg",
   "departmentId": "noi",
   "duration": "2 – 3 giờ",
   "content": [
    "Khám tổng quát giúp đánh giá toàn diện tình trạng sức khỏe, phát hiện sớm các bệnh lý tiềm ẩn như tăng huyết áp, rối loạn mỡ máu, đái tháo đường, bệnh gan thận… khi chưa có biểu hiện rõ ràng.",
    "Người bệnh được bác sĩ khám lâm sàng, thực hiện các xét nghiệm và chẩn đoán hình ảnh cần thiết theo từng gói, sau đó nhận kết quả kèm tư vấn chi tiết về chế độ ăn uống, vận động và lịch tái khám."
   ],
   "steps": [
    "Đăng ký khám trực tuyến hoặc tại quầy tiếp đón, nhận mã đăng ký.",
    "Làm thủ tục, đo chỉ số sinh tồn: cân nặng, chiều cao, huyết áp, mạch.",
    "Khám lâm sàng với bác sĩ khoa Nội.",
    "Thực hiện xét nghiệm máu, nước tiểu, điện tim, siêu âm theo gói đã chọn.",
    "Bác sĩ tổng hợp kết quả, tư vấn và hẹn tái khám nếu cần."
   ],
   "prices": [
    {
     "name": "Gói cơ bản",
     "price": "450.000"
    },
    {
     "name": "Gói nâng cao",
     "price": "1.250.000"
    },
    {
     "name": "Gói người trên 50 tuổi",
     "price": "1.680.000"
    },
    {
     "name": "Khám sức khỏe lái xe",
     "price": "300.000"
    }
   ],
   "notes": [
    "Nhịn ăn 6–8 giờ trước khi lấy máu xét nghiệm.",
    "Mang theo giấy tờ tùy thân, thẻ bảo hiểm y tế và kết quả khám cũ (nếu có)."
   ]
  },
  {
   "id": "xet-nghiem",
   "icon": "🧪",
   "name": "Xét nghiệm",
   "desc": "Xét nghiệm máu, nước tiểu, sinh hóa với kết quả nhanh, chính xác.",
   "image": "images/banner/lab.jpg",
   "departmentId": "noi",
   "duration": "30 phút – 2 giờ",
   "content": [
    "Khu xét nghiệm được trang bị máy phân tích huyết học, sinh hóa tự động, thực hiện đa dạng xét nghiệm phục vụ chẩn đoán và theo dõi điều trị.",
    "Mẫu bệnh phẩm được định danh bằng mã vạch, xử lý theo quy trình kiểm soát chất lượng nghiêm ngặt. Kết quả được gửi trực tiếp cho bác sĩ điều trị."
   ],
   "steps": [
    "Nhận chỉ định xét nghiệm từ bác sĩ hoặc đăng ký xét nghiệm theo yêu cầu.",
    "Thanh toán và nhận phiếu, mã số mẫu.",
    "Lấy mẫu máu, nước tiểu hoặc dịch theo hướng dẫn của kỹ thuật viên.",
    "Chờ xử lý mẫu và nhận kết quả tại quầy hoặc qua bác sĩ điều trị."
   ],
   "prices": [
    {
     "name": "Tổng phân tích tế bào máu",
     "price": "90.000"
    },
    {
     "name": "Đường huyết lúc đói",
     "price": "50.000"
    },
    {
     "name": "Bộ mỡ máu (4 chỉ số)",
     "price": "180.000"
    },
    {
     "name": "Chức năng gan – thận",
     "price": "220.000"
    },
    {
     "name": "Tổng phân tích nước tiểu",
     "price": "60.000"
    }
   ],
   "notes": [
    "Một số xét nghiệm yêu cầu nhịn ăn, hãy hỏi nhân viên khi đăng ký.",
    "Thời gian trả kết quả thông thường từ 30 phút đến 2 giờ."
   ]
  },
  {
   "id": "chan-doan-hinh-anh",
   "icon": "🖥️",
   "name": "Chẩn đoán hình ảnh",
   "desc": "X-quang, siêu âm, chụp cắt lớp vi tính với thiết bị hiện đại.",
   "image": "images/departments/cdha.jpg",
   "departmentId": "cdha",
   "duration": "15 – 45 phút",
   "content": [
    "Dịch vụ chẩn đoán hình ảnh gồm X-quang kỹ thuật số, siêu âm tổng quát – tim – sản phụ khoa và chụp cắt lớp vi tính, hỗ trợ bác sĩ chẩn đoán chính xác và theo dõi điều trị.",
    "Khu vực chụp được thiết kế bảo đảm an toàn bức xạ, kết quả hình ảnh được lưu trữ điện tử và gửi tới bác sĩ điều trị."
   ],
   "steps": [
    "Nhận chỉ định chụp từ bác sĩ hoặc đăng ký trực tiếp.",
    "Làm thủ tục tại quầy khoa Chẩn đoán hình ảnh.",
    "Thay trang phục, tháo bỏ đồ kim loại và thực hiện chụp theo hướng dẫn.",
    "Bác sĩ chẩn đoán hình ảnh đọc kết quả và trả cho người bệnh."
   ],
   "prices": [
    {
     "name": "X-quang ngực thẳng",
     "price": "150.000"
    },
    {
     "name": "Siêu âm ổ bụng tổng quát",
     "price": "200.000"
    },
    {
     "name": "Siêu âm tim",
     "price": "350.000"
    },
    {
     "name": "Chụp cắt lớp vi tính (CT)",
     "price": "1.400.000"
    }
   ],
   "notes": [
    "Thông báo cho nhân viên nếu đang mang thai trước khi chụp X-quang hoặc CT.",
    "Một số thủ thuật cần nhịn ăn hoặc uống nhiều nước, nhân viên sẽ hướng dẫn cụ thể."
   ]
  },
  {
   "id": "cap-cuu",
   "icon": "🚑",
   "name": "Cấp cứu",
   "desc": "Tiếp nhận và xử trí khẩn cấp người bệnh 24/7.",
   "image": "images/departments/ngoai.jpg",
   "departmentId": "ngoai",
   "duration": "Theo tình trạng",
   "content": [
    "Đơn nguyên cấp cứu tiếp nhận người bệnh 24 giờ mỗi ngày, ưu tiên xử trí các trường hợp nguy kịch như tai nạn, đột quỵ, đau ngực, khó thở.",
    "Đội ngũ y bác sĩ cấp cứu phối hợp với các khoa chuyên môn để chẩn đoán nhanh, ổn định người bệnh và chuyển điều trị phù hợp."
   ],
   "steps": [
    "Gọi đường dây cấp cứu hoặc đưa người bệnh đến bệnh viện.",
    "Phân loại mức độ khẩn cấp và xử trí ban đầu.",
    "Thực hiện xét nghiệm, chẩn đoán hình ảnh cần thiết.",
    "Điều trị cấp cứu, theo dõi và chuyển khoa phù hợp."
   ],
   "prices": [
    {
     "name": "Khám và xử trí cấp cứu ban đầu",
     "price": "Theo mức độ, từ 300.000"
    },
    {
     "name": "Khâu vết thương nhỏ",
     "price": "từ 250.000"
    },
    {
     "name": "Thở oxy, theo dõi monitor (mỗi giờ)",
     "price": "120.000"
    }
   ],
   "notes": [
    "Trường hợp nguy kịch: gọi ngay đường dây cấp cứu hoặc 115.",
    "Người nhà mang theo giấy tờ và thông tin bệnh sử của người bệnh."
   ]
  },
  {
   "id": "tiem-chung",
   "icon": "💉",
   "name": "Tiêm chủng",
   "desc": "Tư vấn và tiêm vắc xin cho trẻ em và người lớn.",
   "image": "images/departments/nhi.jpg",
   "departmentId": "nhi",
   "duration": "30 – 45 phút",
   "content": [
    "Dịch vụ tiêm chủng cung cấp các loại vắc xin theo lịch tiêm chủng cho trẻ em và vắc xin phòng bệnh cho người lớn, thực hiện trong phòng tiêm đạt chuẩn.",
    "Trước khi tiêm, người bệnh được bác sĩ khám sàng lọc và tư vấn; sau tiêm được theo dõi tại chỗ 30 phút để bảo đảm an toàn."
   ],
   "steps": [
    "Đăng ký lịch tiêm và nhận mã đăng ký.",
    "Khám sàng lọc và tư vấn với bác sĩ.",
    "Thanh toán, nhận vắc xin và thực hiện tiêm.",
    "Theo dõi sau tiêm 30 phút, nhận sổ tiêm và lịch hẹn mũi tiếp theo."
   ],
   "prices": [
    {
     "name": "Khám sàng lọc trước tiêm",
     "price": "50.000"
    },
    {
     "name": "Vắc xin cúm mùa (1 liều)",
     "price": "320.000"
    },
    {
     "name": "Vắc xin phòng viêm gan B (1 liều)",
     "price": "260.000"
    },
    {
     "name": "Vắc xin 6 trong 1 (1 liều)",
     "price": "1.050.000"
    }
   ],
   "notes": [
    "Mang theo sổ tiêm chủng hoặc giấy tờ tiêm cũ.",
    "Trẻ đang sốt hoặc mắc bệnh cấp tính cần hoãn tiêm theo chỉ định bác sĩ."
   ]
  },
  {
   "id": "kham-thai",
   "icon": "🤰",
   "name": "Khám thai",
   "desc": "Theo dõi thai kỳ định kỳ, siêu âm và sàng lọc trước sinh.",
   "image": "images/departments/san.jpg",
   "departmentId": "san",
   "duration": "45 – 60 phút",
   "content": [
    "Dịch vụ khám thai đồng hành cùng mẹ suốt thai kỳ với lịch khám định kỳ, siêu âm theo dõi sự phát triển của thai nhi và tư vấn dinh dưỡng, vận động phù hợp.",
    "Các xét nghiệm sàng lọc trước sinh và tầm soát nguy cơ được thực hiện đúng thời điểm để bảo vệ sức khỏe mẹ và bé."
   ],
   "steps": [
    "Đăng ký lịch khám thai trực tuyến hoặc tại quầy.",
    "Đo huyết áp, cân nặng và ghi nhận thông tin thai kỳ.",
    "Khám và siêu âm với bác sĩ khoa Sản.",
    "Thực hiện xét nghiệm theo chỉ định, nhận tư vấn và hẹn lịch khám kế tiếp."
   ],
   "prices": [
    {
     "name": "Khám thai định kỳ",
     "price": "200.000"
    },
    {
     "name": "Siêu âm thai 2D",
     "price": "220.000"
    },
    {
     "name": "Siêu âm thai 4D",
     "price": "450.000"
    },
    {
     "name": "Gói sàng lọc trước sinh",
     "price": "1.800.000"
    }
   ],
   "notes": [
    "Mang theo sổ khám thai và kết quả siêu âm, xét nghiệm trước đó.",
    "Nên đến sớm 15 phút để làm thủ tục."
   ]
  }
 ],
 "departments": [
  {
   "id": "noi",
   "code": "NOI",
   "name": "Khoa Nội",
   "desc": "Khám, chẩn đoán và điều trị các bệnh lý nội khoa người lớn.",
   "image": "images/departments/noi.jpg",
   "location": "Tầng 2, Khu A",
   "phone": "Máy lẻ 2201",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 40,
   "rooms": 8,
   "general": "Khoa Nội là một trong những khoa lâm sàng nền tảng của bệnh viện, tiếp nhận người bệnh trưởng thành mắc các bệnh lý nội khoa cấp tính và mạn tính. Khoa kết hợp khám ngoại trú, điều trị nội trú và quản lý bệnh mạn tính lâu dài, ưu tiên cá thể hóa phác đồ theo tình trạng từng người bệnh.",
   "functions": [
    "Khám, tư vấn và điều trị nội trú, ngoại trú các bệnh lý nội khoa.",
    "Quản lý và theo dõi người bệnh mạn tính như tăng huyết áp, đái tháo đường.",
    "Phối hợp với các khoa cận lâm sàng để chẩn đoán chính xác, kịp thời.",
    "Tổ chức khám sức khỏe tổng quát và sàng lọc bệnh không lây nhiễm.",
    "Đào tạo, bồi dưỡng chuyên môn và nghiên cứu khoa học cho đội ngũ y bác sĩ."
   ],
   "specialties": [
    "Tiêu hóa – Gan mật",
    "Nội tiết – Đái tháo đường",
    "Hô hấp",
    "Thận – Tiết niệu",
    "Cơ xương khớp",
    "Nội tổng quát"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Xây dựng đề án chuyên môn và quy hoạch mặt bằng khoa."
    },
    {
     "year": "2026",
     "text": "Hoàn thiện trang thiết bị, tuyển dụng và đào tạo đội ngũ."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Đưa vào hoạt động khu khám ngoại trú và điều trị nội trú."
    }
   ],
   "doctorHead": "NOI-01",
   "photos": [
    "images/departments/noi.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "ngoai",
   "code": "NGOAI",
   "name": "Khoa Ngoại",
   "desc": "Phẫu thuật, tiểu phẫu và điều trị các bệnh lý ngoại khoa.",
   "image": "images/departments/ngoai.jpg",
   "location": "Tầng 3, Khu A",
   "phone": "Máy lẻ 2301",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 35,
   "rooms": 6,
   "general": "Khoa Ngoại đảm nhiệm khám, chỉ định và thực hiện các phẫu thuật, thủ thuật ngoại khoa với quy trình vô khuẩn nghiêm ngặt. Khoa phối hợp chặt chẽ với khoa Chẩn đoán hình ảnh và khoa Gây mê hồi sức để lập kế hoạch điều trị an toàn, rút ngắn thời gian hồi phục cho người bệnh.",
   "functions": [
    "Khám và chỉ định điều trị ngoại khoa cho người bệnh.",
    "Thực hiện phẫu thuật theo kế hoạch và cấp cứu ngoại khoa.",
    "Tiểu phẫu, thay băng, chăm sóc vết thương sau phẫu thuật.",
    "Theo dõi, chăm sóc hậu phẫu và hướng dẫn phục hồi chức năng.",
    "Phối hợp hội chẩn liên khoa các ca bệnh phức tạp."
   ],
   "specialties": [
    "Phẫu thuật tiêu hóa – gan mật",
    "Phẫu thuật chấn thương chỉnh hình",
    "Tiết niệu – Nam khoa",
    "Phẫu thuật nội soi",
    "Phẫu thuật mạch máu – bướu cổ",
    "Tiểu phẫu và chăm sóc vết thương"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Lập đề án phát triển kỹ thuật phẫu thuật và thiết kế khu phòng mổ."
    },
    {
     "year": "2026",
     "text": "Lắp đặt hệ thống phòng mổ, trang bị phẫu thuật nội soi."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Đưa vào hoạt động khu phẫu thuật và hậu phẫu."
    }
   ],
   "doctorHead": "NGOAI-01",
   "photos": [
    "images/departments/ngoai.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "nhi",
   "code": "NHI",
   "name": "Khoa Nhi",
   "desc": "Chăm sóc sức khỏe và điều trị bệnh cho trẻ em.",
   "image": "images/departments/nhi.jpg",
   "location": "Tầng 2, Khu B",
   "phone": "Máy lẻ 2202",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 30,
   "rooms": 6,
   "general": "Khoa Nhi được thiết kế thân thiện với trẻ em, với không gian khám màu sắc và đội ngũ bác sĩ, điều dưỡng được đào tạo chuyên sâu về nhi khoa. Khoa chăm sóc trẻ từ sơ sinh đến dưới 16 tuổi, kết hợp điều trị bệnh, theo dõi tăng trưởng và tư vấn dinh dưỡng, tiêm chủng.",
   "functions": [
    "Khám và điều trị các bệnh lý thường gặp ở trẻ em và trẻ sơ sinh.",
    "Theo dõi tăng trưởng, phát triển thể chất và tinh thần của trẻ.",
    "Tư vấn dinh dưỡng, phòng bệnh và tiêm chủng.",
    "Cấp cứu và điều trị nội trú cho trẻ có bệnh lý nặng.",
    "Hướng dẫn gia đình chăm sóc trẻ tại nhà."
   ],
   "specialties": [
    "Hô hấp nhi",
    "Tiêu hóa – Dinh dưỡng nhi",
    "Sơ sinh",
    "Nhiễm khuẩn – Tiêm chủng",
    "Thần kinh nhi",
    "Khám nhi tổng quát"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Xây dựng mô hình khoa Nhi thân thiện và quy trình chăm sóc trẻ."
    },
    {
     "year": "2026",
     "text": "Hoàn thiện khu khám, khu tiêm chủng và phòng điều trị nội trú."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Đón những bệnh nhi đầu tiên đến khám và điều trị."
    }
   ],
   "doctorHead": "NHI-01",
   "photos": [
    "images/departments/nhi.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "san",
   "code": "SAN",
   "name": "Khoa Sản",
   "desc": "Theo dõi thai kỳ, chăm sóc sức khỏe sinh sản và phụ nữ.",
   "image": "images/departments/san.jpg",
   "location": "Tầng 3, Khu B",
   "phone": "Máy lẻ 2302",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 30,
   "rooms": 6,
   "general": "Khoa Sản đồng hành cùng người phụ nữ ở mọi giai đoạn: tiền hôn nhân, mang thai, sinh nở và sau sinh. Khoa chú trọng theo dõi thai kỳ định kỳ, sàng lọc trước sinh và chăm sóc mẹ – bé sau sinh trong không gian riêng tư, an toàn.",
   "functions": [
    "Khám thai định kỳ, siêu âm và sàng lọc trước sinh.",
    "Quản lý thai kỳ nguy cơ cao.",
    "Đỡ đẻ, mổ lấy thai và chăm sóc sau sinh.",
    "Khám, điều trị bệnh phụ khoa và kế hoạch hóa gia đình.",
    "Tư vấn tiền hôn nhân, sức khỏe sinh sản."
   ],
   "specialties": [
    "Theo dõi thai kỳ",
    "Siêu âm sản phụ khoa",
    "Phụ khoa",
    "Hiếm muộn – Kế hoạch hóa gia đình",
    "Chăm sóc sau sinh",
    "Sàng lọc trước sinh"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Xây dựng đề án khoa Sản và thiết kế phòng sinh, phòng khám."
    },
    {
     "year": "2026",
     "text": "Trang bị máy siêu âm, monitor sản khoa và tuyển dụng nữ hộ sinh."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Chính thức tiếp nhận khám thai và chăm sóc sản phụ."
    }
   ],
   "doctorHead": "SAN-01",
   "photos": [
    "images/departments/san.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "mat",
   "code": "MAT",
   "name": "Khoa Mắt",
   "desc": "Khám, điều trị bệnh về mắt và chăm sóc thị lực.",
   "image": "images/departments/mat.jpg",
   "location": "Tầng 1, Khu B",
   "phone": "Máy lẻ 1201",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 10,
   "rooms": 5,
   "general": "Khoa Mắt cung cấp dịch vụ khám mắt toàn diện từ đo thị lực, khám đáy mắt đến điều trị các bệnh lý khúc xạ, giác mạc, võng mạc. Khoa ứng dụng các thiết bị chẩn đoán hình ảnh chuyên sâu giúp phát hiện sớm bệnh về mắt ở người lớn và trẻ em.",
   "functions": [
    "Khám mắt, đo thị lực, đo khúc xạ và cấp đơn kính.",
    "Điều trị các bệnh lý viêm nhiễm, giác mạc, kết mạc.",
    "Khám sàng lọc bệnh võng mạc đái tháo đường, glôcôm.",
    "Tiểu phẫu và phẫu thuật mắt theo chỉ định.",
    "Tư vấn phòng ngừa tật khúc xạ học đường."
   ],
   "specialties": [
    "Tật khúc xạ",
    "Bệnh võng mạc – Dịch kính",
    "Glôcôm",
    "Đục thể thủy tinh",
    "Bệnh giác mạc – Kết mạc",
    "Nhãn khoa trẻ em"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Lập quy hoạch khu khám mắt và danh mục thiết bị nhãn khoa."
    },
    {
     "year": "2026",
     "text": "Lắp đặt hệ thống đo khúc xạ, đèn khe, máy chụp đáy mắt."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Mở phòng khám mắt đón người bệnh."
    }
   ],
   "doctorHead": "MAT-01",
   "photos": [
    "images/departments/mat.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "tmh",
   "code": "TMH",
   "name": "Khoa Tai Mũi Họng",
   "desc": "Khám và điều trị bệnh lý tai, mũi, họng và vùng đầu cổ.",
   "image": "images/departments/tmh.jpg",
   "location": "Tầng 1, Khu A",
   "phone": "Máy lẻ 1202",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 15,
   "rooms": 5,
   "general": "Khoa Tai Mũi Họng khám và điều trị các bệnh lý thường gặp về tai, mũi, họng cho cả người lớn và trẻ em. Hệ thống nội soi tai mũi họng giúp quan sát trực tiếp, chẩn đoán chính xác và thực hiện nhiều thủ thuật nhỏ ngay tại phòng khám.",
   "functions": [
    "Khám, nội soi tai mũi họng chẩn đoán bệnh.",
    "Điều trị viêm mũi xoang, viêm họng, viêm tai giữa.",
    "Thực hiện các thủ thuật và phẫu thuật tai mũi họng.",
    "Kiểm tra thính lực và tư vấn phục hồi nghe.",
    "Tư vấn phòng bệnh hô hấp trên."
   ],
   "specialties": [
    "Viêm mũi xoang",
    "Bệnh lý tai – Thính học",
    "Amidan – Họng – Thanh quản",
    "Nội soi tai mũi họng",
    "Tai mũi họng trẻ em",
    "Dị ứng mũi"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Quy hoạch phòng nội soi và khu thủ thuật tai mũi họng."
    },
    {
     "year": "2026",
     "text": "Trang bị hệ thống nội soi, máy đo thính lực."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Chính thức khám và điều trị ngoại trú."
    }
   ],
   "doctorHead": "TMH-01",
   "photos": [
    "images/departments/tmh.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "tim",
   "code": "TIM",
   "name": "Khoa Tim mạch",
   "desc": "Chẩn đoán, điều trị và phòng ngừa các bệnh lý tim mạch.",
   "image": "images/departments/tim.jpg",
   "location": "Tầng 2, Khu C",
   "phone": "Máy lẻ 2203",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 25,
   "rooms": 6,
   "general": "Khoa Tim mạch chăm sóc toàn diện người bệnh có bệnh lý tim và mạch máu, từ tăng huyết áp, bệnh mạch vành đến suy tim, rối loạn nhịp. Khoa ứng dụng điện tim, siêu âm tim và theo dõi huyết áp lưu động để chẩn đoán sớm và quản lý lâu dài.",
   "functions": [
    "Khám, chẩn đoán và điều trị bệnh tim mạch.",
    "Thực hiện điện tâm đồ, siêu âm tim, Holter huyết áp, Holter điện tim.",
    "Theo dõi, điều trị người bệnh tăng huyết áp, bệnh mạch vành, suy tim.",
    "Cấp cứu ban đầu các biến cố tim mạch cấp.",
    "Tư vấn lối sống, dự phòng nguy cơ tim mạch."
   ],
   "specialties": [
    "Tăng huyết áp",
    "Bệnh mạch vành",
    "Suy tim",
    "Rối loạn nhịp tim",
    "Siêu âm tim",
    "Phòng ngừa tim mạch"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Lập đề án khoa Tim mạch và danh mục thiết bị thăm dò tim."
    },
    {
     "year": "2026",
     "text": "Lắp đặt máy điện tim, siêu âm tim, hệ thống theo dõi bệnh nhân."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Mở phòng khám tim mạch và thăm dò chức năng."
    }
   ],
   "doctorHead": "TIM-01",
   "photos": [
    "images/departments/tim.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "rhm",
   "code": "RHM",
   "name": "Khoa Răng Hàm Mặt",
   "desc": "Khám, điều trị và chăm sóc răng miệng, hàm mặt.",
   "image": "images/departments/rhm.jpg",
   "location": "Tầng 1, Khu C",
   "phone": "Máy lẻ 1203",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 8,
   "rooms": 6,
   "general": "Khoa Răng Hàm Mặt cung cấp dịch vụ nha khoa tổng quát và chuyên sâu trong môi trường vô khuẩn, từ khám răng định kỳ, điều trị sâu răng, nội nha đến nhổ răng, phục hình. Khoa chú trọng giảm đau và hướng dẫn chăm sóc răng miệng cho trẻ em và người lớn.",
   "functions": [
    "Khám, tư vấn và điều trị bệnh răng miệng.",
    "Trám răng, điều trị tủy, lấy cao răng.",
    "Nhổ răng, tiểu phẫu vùng hàm mặt.",
    "Phục hình răng và chỉnh nha cơ bản.",
    "Hướng dẫn vệ sinh răng miệng, phòng sâu răng cho trẻ."
   ],
   "specialties": [
    "Nha khoa tổng quát",
    "Điều trị tủy – Nội nha",
    "Nhổ răng – Tiểu phẫu",
    "Phục hình răng",
    "Chỉnh nha",
    "Nha khoa trẻ em"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Thiết kế khu ghế nha khoa và hệ thống xử lý dụng cụ vô khuẩn."
    },
    {
     "year": "2026",
     "text": "Trang bị ghế răng, máy X-quang răng và thiết bị nội nha."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Mở phòng khám nha khoa tiếp nhận người bệnh."
    }
   ],
   "doctorHead": "RHM-01",
   "photos": [
    "images/departments/rhm.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "dalieu",
   "code": "DL",
   "name": "Khoa Da liễu",
   "desc": "Khám và điều trị bệnh về da, tóc, móng và thẩm mỹ da.",
   "image": "images/departments/dalieu.jpg",
   "location": "Tầng 2, Khu C",
   "phone": "Máy lẻ 2204",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 8,
   "rooms": 5,
   "general": "Khoa Da liễu khám, điều trị các bệnh lý da thường gặp như viêm da, mụn, nấm, dị ứng, bệnh da mạn tính và tư vấn chăm sóc da. Khoa sử dụng soi da và các thủ thuật nhẹ nhàng, an toàn, phù hợp với nhiều lứa tuổi.",
   "functions": [
    "Khám, chẩn đoán và điều trị bệnh da liễu.",
    "Soi da, lấy mẫu xét nghiệm nấm, vi khuẩn trên da.",
    "Điều trị mụn, viêm da cơ địa, vảy nến, dị ứng.",
    "Thực hiện thủ thuật da liễu nhỏ.",
    "Tư vấn chăm sóc da và phòng bệnh da."
   ],
   "specialties": [
    "Viêm da – Dị ứng",
    "Mụn và rối loạn sắc tố",
    "Bệnh da nhiễm trùng – Nấm",
    "Bệnh da mạn tính",
    "Bệnh lý tóc – móng",
    "Tư vấn chăm sóc da"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Quy hoạch phòng khám và phòng thủ thuật da liễu."
    },
    {
     "year": "2026",
     "text": "Trang bị máy soi da và thiết bị điều trị."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Đón người bệnh đầu tiên đến khám."
    }
   ],
   "doctorHead": "DL-01",
   "photos": [
    "images/departments/dalieu.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "cdha",
   "code": "CDHA",
   "name": "Khoa Chẩn đoán hình ảnh",
   "desc": "Chụp X-quang, siêu âm, CT và các kỹ thuật chẩn đoán hình ảnh.",
   "image": "images/departments/cdha.jpg",
   "location": "Tầng 1, Khu A",
   "phone": "Máy lẻ 1204",
   "hours": "Thứ 2 - Thứ 7: 07:00 - 17:00",
   "beds": 0,
   "rooms": 7,
   "general": "Khoa Chẩn đoán hình ảnh cung cấp các kỹ thuật cận lâm sàng hiện đại gồm X-quang kỹ thuật số, siêu âm, chụp cắt lớp vi tính (CT). Kết quả được lưu trữ và truyền tải trực tiếp tới bác sĩ điều trị, giúp rút ngắn thời gian chẩn đoán và hạn chế đi lại cho người bệnh.",
   "functions": [
    "Thực hiện chụp X-quang, siêu âm, CT theo chỉ định.",
    "Đọc, phân tích và trả kết quả chẩn đoán hình ảnh.",
    "Hỗ trợ can thiệp dưới hướng dẫn siêu âm.",
    "Lưu trữ hình ảnh và kết quả theo quy định.",
    "Bảo đảm an toàn bức xạ cho người bệnh và nhân viên."
   ],
   "specialties": [
    "X-quang kỹ thuật số",
    "Siêu âm tổng quát",
    "Siêu âm tim – mạch máu",
    "Chụp cắt lớp vi tính (CT)",
    "Siêu âm sản – phụ khoa",
    "Siêu âm can thiệp"
   ],
   "history": [
    {
     "year": "2025",
     "text": "Thiết kế khu chẩn đoán hình ảnh đạt chuẩn an toàn bức xạ."
    },
    {
     "year": "2026",
     "text": "Lắp đặt hệ thống X-quang kỹ thuật số, máy siêu âm, máy CT."
    },
    {
     "year": "Tháng 12/2026",
     "text": "Đưa vào hoạt động, kết nối kết quả với các khoa lâm sàng."
    }
   ],
   "doctorHead": "CDHA-01",
   "photos": [
    "images/departments/cdha.jpg",
    "images/banner/sanh-ngoai.jpg",
    "images/banner/don-tiep-1.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  }
 ],
 "doctors": [
  {
   "id": "NOI-01",
   "code": "NOI-01",
   "name": "Phạm Quang Minh",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "noi",
   "image": "images/doctors/NOI-01.jpg",
   "specialty": "Tiêu hóa – Gan mật",
   "years": 26,
   "bio": "Tiến sĩ, Bác sĩ Phạm Quang Minh công tác tại Khoa Nội với 26 năm kinh nghiệm, có thế mạnh về tiêu hóa – gan mật. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1993–1999",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2002–2004",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành nội – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2007–2010",
     "text": "Tiến sĩ Y học, chuyên ngành nội."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về tiêu hóa – gan mật."
    }
   ],
   "career": [
    {
     "year": "2000–2008",
     "text": "Bác sĩ, Khoa Nội, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2008–2025",
     "text": "Bác sĩ điều trị chuyên sâu về tiêu hóa – gan mật, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Nội, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị tiêu hóa – gan mật.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "26 năm kinh nghiệm lâm sàng trong lĩnh vực nội.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về tiêu hóa – gan mật.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NOI-02",
   "code": "NOI-02",
   "name": "Vũ Thị Thu Hà",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "noi",
   "image": "images/doctors/NOI-02.jpg",
   "specialty": "Nội tiết – Đái tháo đường",
   "years": 21,
   "bio": "Bác sĩ chuyên khoa II Vũ Thị Thu Hà công tác tại Khoa Nội với 21 năm kinh nghiệm, có thế mạnh về nội tiết – đái tháo đường.",
   "education": [
    {
     "year": "1998–2004",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2007–2009",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành nội – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2013–2015",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành nội."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về nội tiết – đái tháo đường."
    }
   ],
   "career": [
    {
     "year": "2005–2012",
     "text": "Bác sĩ, Khoa Nội, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2012–2025",
     "text": "Bác sĩ điều trị chuyên sâu về nội tiết – đái tháo đường, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nội, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị nội tiết – đái tháo đường.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "21 năm kinh nghiệm lâm sàng trong lĩnh vực nội.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về nội tiết – đái tháo đường.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NOI-03",
   "code": "NOI-03",
   "name": "Đỗ Thị Ngọc Mai",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "noi",
   "image": "images/doctors/NOI-03.jpg",
   "specialty": "Hô hấp",
   "years": 14,
   "bio": "Thạc sĩ, Bác sĩ Đỗ Thị Ngọc Mai công tác tại Khoa Nội với 14 năm kinh nghiệm, có thế mạnh về hô hấp.",
   "education": [
    {
     "year": "2005–2011",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2013–2015",
     "text": "Thạc sĩ Y học, chuyên ngành nội – Học viện Quân y."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về hô hấp."
    }
   ],
   "career": [
    {
     "year": "2012–2016",
     "text": "Bác sĩ, Khoa Nội, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2016–2025",
     "text": "Bác sĩ điều trị chuyên sâu về hô hấp, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nội, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị hô hấp.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "14 năm kinh nghiệm lâm sàng trong lĩnh vực nội.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về hô hấp.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NOI-04",
   "code": "NOI-04",
   "name": "Nguyễn Văn Hùng",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "noi",
   "image": "images/doctors/NOI-04.jpg",
   "specialty": "Thận – Tiết niệu",
   "years": 11,
   "bio": "Bác sĩ chuyên khoa I Nguyễn Văn Hùng công tác tại Khoa Nội với 11 năm kinh nghiệm, có thế mạnh về thận – tiết niệu.",
   "education": [
    {
     "year": "2009–2015",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2018–2020",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành nội – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về thận – tiết niệu."
    }
   ],
   "career": [
    {
     "year": "2015–2018",
     "text": "Bác sĩ, Khoa Nội, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về thận – tiết niệu, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nội, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị thận – tiết niệu.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "11 năm kinh nghiệm lâm sàng trong lĩnh vực nội.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về thận – tiết niệu.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NOI-05",
   "code": "NOI-05",
   "name": "Lê Thị Bích Hạnh",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "noi",
   "image": "images/doctors/NOI-05.jpg",
   "specialty": "Cơ xương khớp",
   "years": 9,
   "bio": "Thạc sĩ, Bác sĩ Lê Thị Bích Hạnh công tác tại Khoa Nội với 9 năm kinh nghiệm, có thế mạnh về cơ xương khớp.",
   "education": [
    {
     "year": "2011–2017",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2019–2021",
     "text": "Thạc sĩ Y học, chuyên ngành nội – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về cơ xương khớp."
    }
   ],
   "career": [
    {
     "year": "2017–2020",
     "text": "Bác sĩ, Khoa Nội, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2020–2025",
     "text": "Bác sĩ điều trị chuyên sâu về cơ xương khớp, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nội, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị cơ xương khớp.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "9 năm kinh nghiệm lâm sàng trong lĩnh vực nội.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về cơ xương khớp.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NOI-06",
   "code": "NOI-06",
   "name": "Hoàng Anh Tuấn",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "noi",
   "image": "images/doctors/NOI-06.jpg",
   "specialty": "Nội tổng quát",
   "years": 6,
   "bio": "Bác sĩ Hoàng Anh Tuấn công tác tại Khoa Nội với 6 năm kinh nghiệm, có thế mạnh về nội tổng quát.",
   "education": [
    {
     "year": "2014–2020",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về nội tổng quát."
    }
   ],
   "career": [
    {
     "year": "2020–2023",
     "text": "Bác sĩ, Khoa Nội, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2023–2025",
     "text": "Bác sĩ điều trị chuyên sâu về nội tổng quát, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nội, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị nội tổng quát.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "6 năm kinh nghiệm lâm sàng trong lĩnh vực nội.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về nội tổng quát.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NGOAI-01",
   "code": "NGOAI-01",
   "name": "Trần Thị Hồng Nhung",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "ngoai",
   "image": "images/doctors/NGOAI-01.jpg",
   "specialty": "Phẫu thuật tiêu hóa – gan mật",
   "years": 27,
   "bio": "Tiến sĩ, Bác sĩ Trần Thị Hồng Nhung công tác tại Khoa Ngoại với 27 năm kinh nghiệm, có thế mạnh về phẫu thuật tiêu hóa – gan mật. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1992–1998",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2001–2003",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành ngoại – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2006–2009",
     "text": "Tiến sĩ Y học, chuyên ngành ngoại."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về phẫu thuật tiêu hóa – gan mật."
    }
   ],
   "career": [
    {
     "year": "1999–2008",
     "text": "Bác sĩ, Khoa Ngoại, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2008–2025",
     "text": "Bác sĩ điều trị chuyên sâu về phẫu thuật tiêu hóa – gan mật, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Ngoại, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị phẫu thuật tiêu hóa – gan mật.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "27 năm kinh nghiệm lâm sàng trong lĩnh vực ngoại.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về phẫu thuật tiêu hóa – gan mật.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NGOAI-02",
   "code": "NGOAI-02",
   "name": "Bùi Đức Long",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "ngoai",
   "image": "images/doctors/NGOAI-02.jpg",
   "specialty": "Phẫu thuật chấn thương chỉnh hình",
   "years": 22,
   "bio": "Bác sĩ chuyên khoa II Bùi Đức Long công tác tại Khoa Ngoại với 22 năm kinh nghiệm, có thế mạnh về phẫu thuật chấn thương chỉnh hình.",
   "education": [
    {
     "year": "1997–2003",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2006–2008",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành ngoại – Học viện Quân y."
    },
    {
     "year": "2012–2014",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành ngoại."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về phẫu thuật chấn thương chỉnh hình."
    }
   ],
   "career": [
    {
     "year": "2004–2011",
     "text": "Bác sĩ, Khoa Ngoại, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2011–2025",
     "text": "Bác sĩ điều trị chuyên sâu về phẫu thuật chấn thương chỉnh hình, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Ngoại, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị phẫu thuật chấn thương chỉnh hình.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "22 năm kinh nghiệm lâm sàng trong lĩnh vực ngoại.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về phẫu thuật chấn thương chỉnh hình.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NGOAI-03",
   "code": "NGOAI-03",
   "name": "Trần Thị Lan",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "ngoai",
   "image": "images/doctors/NGOAI-03.jpg",
   "specialty": "Tiết niệu – Nam khoa",
   "years": 15,
   "bio": "Thạc sĩ, Bác sĩ Trần Thị Lan công tác tại Khoa Ngoại với 15 năm kinh nghiệm, có thế mạnh về tiết niệu – nam khoa.",
   "education": [
    {
     "year": "2004–2010",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2012–2014",
     "text": "Thạc sĩ Y học, chuyên ngành ngoại – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về tiết niệu – nam khoa."
    }
   ],
   "career": [
    {
     "year": "2011–2016",
     "text": "Bác sĩ, Khoa Ngoại, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2016–2025",
     "text": "Bác sĩ điều trị chuyên sâu về tiết niệu – nam khoa, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Ngoại, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị tiết niệu – nam khoa.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "15 năm kinh nghiệm lâm sàng trong lĩnh vực ngoại.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về tiết niệu – nam khoa.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NGOAI-04",
   "code": "NGOAI-04",
   "name": "Nguyễn Đình Khoa",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "ngoai",
   "image": "images/doctors/NGOAI-04.jpg",
   "specialty": "Phẫu thuật nội soi",
   "years": 12,
   "bio": "Bác sĩ chuyên khoa I Nguyễn Đình Khoa công tác tại Khoa Ngoại với 12 năm kinh nghiệm, có thế mạnh về phẫu thuật nội soi.",
   "education": [
    {
     "year": "2008–2014",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2017–2019",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành ngoại – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về phẫu thuật nội soi."
    }
   ],
   "career": [
    {
     "year": "2014–2018",
     "text": "Bác sĩ, Khoa Ngoại, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về phẫu thuật nội soi, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Ngoại, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị phẫu thuật nội soi.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "12 năm kinh nghiệm lâm sàng trong lĩnh vực ngoại.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về phẫu thuật nội soi.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NGOAI-05",
   "code": "NGOAI-05",
   "name": "Phạm Thị Thanh Vân",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "ngoai",
   "image": "images/doctors/NGOAI-05.jpg",
   "specialty": "Phẫu thuật mạch máu – bướu cổ",
   "years": 10,
   "bio": "Thạc sĩ, Bác sĩ Phạm Thị Thanh Vân công tác tại Khoa Ngoại với 10 năm kinh nghiệm, có thế mạnh về phẫu thuật mạch máu – bướu cổ.",
   "education": [
    {
     "year": "2010–2016",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2018–2020",
     "text": "Thạc sĩ Y học, chuyên ngành ngoại – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về phẫu thuật mạch máu – bướu cổ."
    }
   ],
   "career": [
    {
     "year": "2016–2019",
     "text": "Bác sĩ, Khoa Ngoại, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2019–2025",
     "text": "Bác sĩ điều trị chuyên sâu về phẫu thuật mạch máu – bướu cổ, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Ngoại, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị phẫu thuật mạch máu – bướu cổ.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "10 năm kinh nghiệm lâm sàng trong lĩnh vực ngoại.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về phẫu thuật mạch máu – bướu cổ.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NGOAI-06",
   "code": "NGOAI-06",
   "name": "Đặng Văn Thành",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "ngoai",
   "image": "images/doctors/NGOAI-06.jpg",
   "specialty": "Tiểu phẫu và chăm sóc vết thương",
   "years": 7,
   "bio": "Bác sĩ Đặng Văn Thành công tác tại Khoa Ngoại với 7 năm kinh nghiệm, có thế mạnh về tiểu phẫu và chăm sóc vết thương.",
   "education": [
    {
     "year": "2013–2019",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về tiểu phẫu và chăm sóc vết thương."
    }
   ],
   "career": [
    {
     "year": "2019–2022",
     "text": "Bác sĩ, Khoa Ngoại, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2022–2025",
     "text": "Bác sĩ điều trị chuyên sâu về tiểu phẫu và chăm sóc vết thương, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Ngoại, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị tiểu phẫu và chăm sóc vết thương.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "7 năm kinh nghiệm lâm sàng trong lĩnh vực ngoại.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về tiểu phẫu và chăm sóc vết thương.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NHI-01",
   "code": "NHI-01",
   "name": "Lê Quốc Trung",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "nhi",
   "image": "images/doctors/NHI-01.jpg",
   "specialty": "Hô hấp nhi",
   "years": 28,
   "bio": "Tiến sĩ, Bác sĩ Lê Quốc Trung công tác tại Khoa Nhi với 28 năm kinh nghiệm, có thế mạnh về hô hấp nhi. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1991–1997",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2000–2002",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành nhi – Học viện Quân y."
    },
    {
     "year": "2005–2008",
     "text": "Tiến sĩ Y học, chuyên ngành nhi."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về hô hấp nhi."
    }
   ],
   "career": [
    {
     "year": "1998–2007",
     "text": "Bác sĩ, Khoa Nhi, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2007–2025",
     "text": "Bác sĩ điều trị chuyên sâu về hô hấp nhi, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Nhi, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị hô hấp nhi.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "28 năm kinh nghiệm lâm sàng trong lĩnh vực nhi.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về hô hấp nhi.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NHI-02",
   "code": "NHI-02",
   "name": "Đinh Công Danh",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "nhi",
   "image": "images/doctors/NHI-02.jpg",
   "specialty": "Tiêu hóa – Dinh dưỡng nhi",
   "years": 23,
   "bio": "Bác sĩ chuyên khoa II Đinh Công Danh công tác tại Khoa Nhi với 23 năm kinh nghiệm, có thế mạnh về tiêu hóa – dinh dưỡng nhi.",
   "education": [
    {
     "year": "1996–2002",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2005–2007",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành nhi – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2011–2013",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành nhi."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về tiêu hóa – dinh dưỡng nhi."
    }
   ],
   "career": [
    {
     "year": "2003–2010",
     "text": "Bác sĩ, Khoa Nhi, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2010–2025",
     "text": "Bác sĩ điều trị chuyên sâu về tiêu hóa – dinh dưỡng nhi, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nhi, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị tiêu hóa – dinh dưỡng nhi.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "23 năm kinh nghiệm lâm sàng trong lĩnh vực nhi.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về tiêu hóa – dinh dưỡng nhi.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NHI-03",
   "code": "NHI-03",
   "name": "Ngô Thị Hải Yến",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "nhi",
   "image": "images/doctors/NHI-03.jpg",
   "specialty": "Sơ sinh",
   "years": 16,
   "bio": "Thạc sĩ, Bác sĩ Ngô Thị Hải Yến công tác tại Khoa Nhi với 16 năm kinh nghiệm, có thế mạnh về sơ sinh.",
   "education": [
    {
     "year": "2003–2009",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2011–2013",
     "text": "Thạc sĩ Y học, chuyên ngành nhi – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về sơ sinh."
    }
   ],
   "career": [
    {
     "year": "2010–2015",
     "text": "Bác sĩ, Khoa Nhi, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2015–2025",
     "text": "Bác sĩ điều trị chuyên sâu về sơ sinh, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nhi, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị sơ sinh.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "16 năm kinh nghiệm lâm sàng trong lĩnh vực nhi.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về sơ sinh.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NHI-04",
   "code": "NHI-04",
   "name": "Lê Minh Tuấn",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "nhi",
   "image": "images/doctors/NHI-04.jpg",
   "specialty": "Nhiễm khuẩn – Tiêm chủng",
   "years": 13,
   "bio": "Bác sĩ chuyên khoa I Lê Minh Tuấn công tác tại Khoa Nhi với 13 năm kinh nghiệm, có thế mạnh về nhiễm khuẩn – tiêm chủng.",
   "education": [
    {
     "year": "2007–2013",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2016–2018",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành nhi – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về nhiễm khuẩn – tiêm chủng."
    }
   ],
   "career": [
    {
     "year": "2013–2017",
     "text": "Bác sĩ, Khoa Nhi, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2017–2025",
     "text": "Bác sĩ điều trị chuyên sâu về nhiễm khuẩn – tiêm chủng, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nhi, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị nhiễm khuẩn – tiêm chủng.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "13 năm kinh nghiệm lâm sàng trong lĩnh vực nhi.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về nhiễm khuẩn – tiêm chủng.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NHI-05",
   "code": "NHI-05",
   "name": "Vũ Hoàng Nam",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "nhi",
   "image": "images/doctors/NHI-05.jpg",
   "specialty": "Thần kinh nhi",
   "years": 11,
   "bio": "Thạc sĩ, Bác sĩ Vũ Hoàng Nam công tác tại Khoa Nhi với 11 năm kinh nghiệm, có thế mạnh về thần kinh nhi.",
   "education": [
    {
     "year": "2009–2015",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2017–2019",
     "text": "Thạc sĩ Y học, chuyên ngành nhi – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về thần kinh nhi."
    }
   ],
   "career": [
    {
     "year": "2015–2018",
     "text": "Bác sĩ, Khoa Nhi, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về thần kinh nhi, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nhi, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị thần kinh nhi.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "11 năm kinh nghiệm lâm sàng trong lĩnh vực nhi.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về thần kinh nhi.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "NHI-06",
   "code": "NHI-06",
   "name": "Phan Văn Sơn",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "nhi",
   "image": "images/doctors/NHI-06.jpg",
   "specialty": "Khám nhi tổng quát",
   "years": 8,
   "bio": "Bác sĩ Phan Văn Sơn công tác tại Khoa Nhi với 8 năm kinh nghiệm, có thế mạnh về khám nhi tổng quát.",
   "education": [
    {
     "year": "2012–2018",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về khám nhi tổng quát."
    }
   ],
   "career": [
    {
     "year": "2018–2021",
     "text": "Bác sĩ, Khoa Nhi, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2021–2025",
     "text": "Bác sĩ điều trị chuyên sâu về khám nhi tổng quát, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Nhi, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị khám nhi tổng quát.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "8 năm kinh nghiệm lâm sàng trong lĩnh vực nhi.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về khám nhi tổng quát.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "SAN-01",
   "code": "SAN-01",
   "name": "Nguyễn Hữu Phước",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "san",
   "image": "images/doctors/SAN-01.jpg",
   "specialty": "Theo dõi thai kỳ",
   "years": 26,
   "bio": "Tiến sĩ, Bác sĩ Nguyễn Hữu Phước công tác tại Khoa Sản với 26 năm kinh nghiệm, có thế mạnh về theo dõi thai kỳ. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1993–1999",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2002–2004",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành sản – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2007–2010",
     "text": "Tiến sĩ Y học, chuyên ngành sản."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về theo dõi thai kỳ."
    }
   ],
   "career": [
    {
     "year": "2000–2008",
     "text": "Bác sĩ, Khoa Sản, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2008–2025",
     "text": "Bác sĩ điều trị chuyên sâu về theo dõi thai kỳ, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Sản, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị theo dõi thai kỳ.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "26 năm kinh nghiệm lâm sàng trong lĩnh vực sản.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về theo dõi thai kỳ.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "SAN-02",
   "code": "SAN-02",
   "name": "Trần Thị Thu Hương",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "san",
   "image": "images/doctors/SAN-02.jpg",
   "specialty": "Siêu âm sản phụ khoa",
   "years": 21,
   "bio": "Bác sĩ chuyên khoa II Trần Thị Thu Hương công tác tại Khoa Sản với 21 năm kinh nghiệm, có thế mạnh về siêu âm sản phụ khoa.",
   "education": [
    {
     "year": "1998–2004",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2007–2009",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành sản – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2013–2015",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành sản."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về siêu âm sản phụ khoa."
    }
   ],
   "career": [
    {
     "year": "2005–2012",
     "text": "Bác sĩ, Khoa Sản, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2012–2025",
     "text": "Bác sĩ điều trị chuyên sâu về siêu âm sản phụ khoa, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Sản, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị siêu âm sản phụ khoa.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "21 năm kinh nghiệm lâm sàng trong lĩnh vực sản.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về siêu âm sản phụ khoa.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "SAN-03",
   "code": "SAN-03",
   "name": "Trần Thị Lan",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "san",
   "image": "images/doctors/SAN-03.jpg",
   "specialty": "Phụ khoa",
   "years": 14,
   "bio": "Thạc sĩ, Bác sĩ Trần Thị Lan công tác tại Khoa Sản với 14 năm kinh nghiệm, có thế mạnh về phụ khoa.",
   "education": [
    {
     "year": "2005–2011",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2013–2015",
     "text": "Thạc sĩ Y học, chuyên ngành sản – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về phụ khoa."
    }
   ],
   "career": [
    {
     "year": "2012–2016",
     "text": "Bác sĩ, Khoa Sản, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2016–2025",
     "text": "Bác sĩ điều trị chuyên sâu về phụ khoa, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Sản, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị phụ khoa.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "14 năm kinh nghiệm lâm sàng trong lĩnh vực sản.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về phụ khoa.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "SAN-04",
   "code": "SAN-04",
   "name": "Hà Thị Minh Châu",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "san",
   "image": "images/doctors/SAN-04.jpg",
   "specialty": "Hiếm muộn – Kế hoạch hóa gia đình",
   "years": 11,
   "bio": "Bác sĩ chuyên khoa I Hà Thị Minh Châu công tác tại Khoa Sản với 11 năm kinh nghiệm, có thế mạnh về hiếm muộn – kế hoạch hóa gia đình.",
   "education": [
    {
     "year": "2009–2015",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2018–2020",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành sản – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về hiếm muộn – kế hoạch hóa gia đình."
    }
   ],
   "career": [
    {
     "year": "2015–2018",
     "text": "Bác sĩ, Khoa Sản, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về hiếm muộn – kế hoạch hóa gia đình, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Sản, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị hiếm muộn – kế hoạch hóa gia đình.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "11 năm kinh nghiệm lâm sàng trong lĩnh vực sản.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về hiếm muộn – kế hoạch hóa gia đình.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "SAN-05",
   "code": "SAN-05",
   "name": "Đoàn Văn Kiên",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "san",
   "image": "images/doctors/SAN-05.jpg",
   "specialty": "Chăm sóc sau sinh",
   "years": 9,
   "bio": "Thạc sĩ, Bác sĩ Đoàn Văn Kiên công tác tại Khoa Sản với 9 năm kinh nghiệm, có thế mạnh về chăm sóc sau sinh.",
   "education": [
    {
     "year": "2011–2017",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2019–2021",
     "text": "Thạc sĩ Y học, chuyên ngành sản – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về chăm sóc sau sinh."
    }
   ],
   "career": [
    {
     "year": "2017–2020",
     "text": "Bác sĩ, Khoa Sản, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2020–2025",
     "text": "Bác sĩ điều trị chuyên sâu về chăm sóc sau sinh, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Sản, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị chăm sóc sau sinh.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "9 năm kinh nghiệm lâm sàng trong lĩnh vực sản.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về chăm sóc sau sinh.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "SAN-06",
   "code": "SAN-06",
   "name": "Lương Thị Diệu Linh",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "san",
   "image": "images/doctors/SAN-06.jpg",
   "specialty": "Sàng lọc trước sinh",
   "years": 6,
   "bio": "Bác sĩ Lương Thị Diệu Linh công tác tại Khoa Sản với 6 năm kinh nghiệm, có thế mạnh về sàng lọc trước sinh.",
   "education": [
    {
     "year": "2014–2020",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về sàng lọc trước sinh."
    }
   ],
   "career": [
    {
     "year": "2020–2023",
     "text": "Bác sĩ, Khoa Sản, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2023–2025",
     "text": "Bác sĩ điều trị chuyên sâu về sàng lọc trước sinh, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Sản, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị sàng lọc trước sinh.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "6 năm kinh nghiệm lâm sàng trong lĩnh vực sản.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về sàng lọc trước sinh.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "MAT-01",
   "code": "MAT-01",
   "name": "Phan Thị Kim Oanh",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "mat",
   "image": "images/doctors/MAT-01.jpg",
   "specialty": "Tật khúc xạ",
   "years": 27,
   "bio": "Tiến sĩ, Bác sĩ Phan Thị Kim Oanh công tác tại Khoa Mắt với 27 năm kinh nghiệm, có thế mạnh về tật khúc xạ. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1992–1998",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2001–2003",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành mắt – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2006–2009",
     "text": "Tiến sĩ Y học, chuyên ngành mắt."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về tật khúc xạ."
    }
   ],
   "career": [
    {
     "year": "1999–2008",
     "text": "Bác sĩ, Khoa Mắt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2008–2025",
     "text": "Bác sĩ điều trị chuyên sâu về tật khúc xạ, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Mắt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị tật khúc xạ.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "27 năm kinh nghiệm lâm sàng trong lĩnh vực mắt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về tật khúc xạ.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "MAT-02",
   "code": "MAT-02",
   "name": "Cao Xuân Bách",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "mat",
   "image": "images/doctors/MAT-02.jpg",
   "specialty": "Bệnh võng mạc – Dịch kính",
   "years": 22,
   "bio": "Bác sĩ chuyên khoa II Cao Xuân Bách công tác tại Khoa Mắt với 22 năm kinh nghiệm, có thế mạnh về bệnh võng mạc – dịch kính.",
   "education": [
    {
     "year": "1997–2003",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2006–2008",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành mắt – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2012–2014",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành mắt."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về bệnh võng mạc – dịch kính."
    }
   ],
   "career": [
    {
     "year": "2004–2011",
     "text": "Bác sĩ, Khoa Mắt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2011–2025",
     "text": "Bác sĩ điều trị chuyên sâu về bệnh võng mạc – dịch kính, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Mắt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị bệnh võng mạc – dịch kính.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "22 năm kinh nghiệm lâm sàng trong lĩnh vực mắt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về bệnh võng mạc – dịch kính.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "MAT-03",
   "code": "MAT-03",
   "name": "Phạm Thu Hà",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "mat",
   "image": "images/doctors/MAT-03.jpg",
   "specialty": "Glôcôm",
   "years": 15,
   "bio": "Thạc sĩ, Bác sĩ Phạm Thu Hà công tác tại Khoa Mắt với 15 năm kinh nghiệm, có thế mạnh về glôcôm.",
   "education": [
    {
     "year": "2004–2010",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2012–2014",
     "text": "Thạc sĩ Y học, chuyên ngành mắt – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về glôcôm."
    }
   ],
   "career": [
    {
     "year": "2011–2016",
     "text": "Bác sĩ, Khoa Mắt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2016–2025",
     "text": "Bác sĩ điều trị chuyên sâu về glôcôm, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Mắt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị glôcôm.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "15 năm kinh nghiệm lâm sàng trong lĩnh vực mắt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về glôcôm.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "MAT-04",
   "code": "MAT-04",
   "name": "Trịnh Văn Đạt",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "mat",
   "image": "images/doctors/MAT-04.jpg",
   "specialty": "Đục thể thủy tinh",
   "years": 12,
   "bio": "Bác sĩ chuyên khoa I Trịnh Văn Đạt công tác tại Khoa Mắt với 12 năm kinh nghiệm, có thế mạnh về đục thể thủy tinh.",
   "education": [
    {
     "year": "2008–2014",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2017–2019",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành mắt – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về đục thể thủy tinh."
    }
   ],
   "career": [
    {
     "year": "2014–2018",
     "text": "Bác sĩ, Khoa Mắt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về đục thể thủy tinh, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Mắt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị đục thể thủy tinh.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "12 năm kinh nghiệm lâm sàng trong lĩnh vực mắt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về đục thể thủy tinh.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "MAT-05",
   "code": "MAT-05",
   "name": "Nguyễn Thị Hoài Thu",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "mat",
   "image": "images/doctors/MAT-05.jpg",
   "specialty": "Bệnh giác mạc – Kết mạc",
   "years": 10,
   "bio": "Thạc sĩ, Bác sĩ Nguyễn Thị Hoài Thu công tác tại Khoa Mắt với 10 năm kinh nghiệm, có thế mạnh về bệnh giác mạc – kết mạc.",
   "education": [
    {
     "year": "2010–2016",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2018–2020",
     "text": "Thạc sĩ Y học, chuyên ngành mắt – Học viện Quân y."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về bệnh giác mạc – kết mạc."
    }
   ],
   "career": [
    {
     "year": "2016–2019",
     "text": "Bác sĩ, Khoa Mắt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2019–2025",
     "text": "Bác sĩ điều trị chuyên sâu về bệnh giác mạc – kết mạc, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Mắt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị bệnh giác mạc – kết mạc.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "10 năm kinh nghiệm lâm sàng trong lĩnh vực mắt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về bệnh giác mạc – kết mạc.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "MAT-06",
   "code": "MAT-06",
   "name": "Đào Quang Huy",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "mat",
   "image": "images/doctors/MAT-06.jpg",
   "specialty": "Nhãn khoa trẻ em",
   "years": 7,
   "bio": "Bác sĩ Đào Quang Huy công tác tại Khoa Mắt với 7 năm kinh nghiệm, có thế mạnh về nhãn khoa trẻ em.",
   "education": [
    {
     "year": "2013–2019",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về nhãn khoa trẻ em."
    }
   ],
   "career": [
    {
     "year": "2019–2022",
     "text": "Bác sĩ, Khoa Mắt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2022–2025",
     "text": "Bác sĩ điều trị chuyên sâu về nhãn khoa trẻ em, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Mắt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị nhãn khoa trẻ em.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "7 năm kinh nghiệm lâm sàng trong lĩnh vực mắt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về nhãn khoa trẻ em.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TMH-01",
   "code": "TMH-01",
   "name": "Vũ Thị Thanh Mai",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "tmh",
   "image": "images/doctors/TMH-01.jpg",
   "specialty": "Viêm mũi xoang",
   "years": 28,
   "bio": "Tiến sĩ, Bác sĩ Vũ Thị Thanh Mai công tác tại Khoa Tai Mũi Họng với 28 năm kinh nghiệm, có thế mạnh về viêm mũi xoang. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1991–1997",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2000–2002",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành tai mũi họng – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2005–2008",
     "text": "Tiến sĩ Y học, chuyên ngành tai mũi họng."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về viêm mũi xoang."
    }
   ],
   "career": [
    {
     "year": "1998–2007",
     "text": "Bác sĩ, Khoa Tai Mũi Họng, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2007–2025",
     "text": "Bác sĩ điều trị chuyên sâu về viêm mũi xoang, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Tai Mũi Họng, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị viêm mũi xoang.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "28 năm kinh nghiệm lâm sàng trong lĩnh vực tai mũi họng.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về viêm mũi xoang.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TMH-02",
   "code": "TMH-02",
   "name": "Hồ Thị Ngọc Anh",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "tmh",
   "image": "images/doctors/TMH-02.jpg",
   "specialty": "Bệnh lý tai – Thính học",
   "years": 23,
   "bio": "Bác sĩ chuyên khoa II Hồ Thị Ngọc Anh công tác tại Khoa Tai Mũi Họng với 23 năm kinh nghiệm, có thế mạnh về bệnh lý tai – thính học.",
   "education": [
    {
     "year": "1996–2002",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2005–2007",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành tai mũi họng – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2011–2013",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành tai mũi họng."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về bệnh lý tai – thính học."
    }
   ],
   "career": [
    {
     "year": "2003–2010",
     "text": "Bác sĩ, Khoa Tai Mũi Họng, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2010–2025",
     "text": "Bác sĩ điều trị chuyên sâu về bệnh lý tai – thính học, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tai Mũi Họng, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị bệnh lý tai – thính học.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "23 năm kinh nghiệm lâm sàng trong lĩnh vực tai mũi họng.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về bệnh lý tai – thính học.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TMH-03",
   "code": "TMH-03",
   "name": "Lê Minh Tuấn",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "tmh",
   "image": "images/doctors/TMH-03.jpg",
   "specialty": "Amidan – Họng – Thanh quản",
   "years": 16,
   "bio": "Thạc sĩ, Bác sĩ Lê Minh Tuấn công tác tại Khoa Tai Mũi Họng với 16 năm kinh nghiệm, có thế mạnh về amidan – họng – thanh quản.",
   "education": [
    {
     "year": "2003–2009",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2011–2013",
     "text": "Thạc sĩ Y học, chuyên ngành tai mũi họng – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về amidan – họng – thanh quản."
    }
   ],
   "career": [
    {
     "year": "2010–2015",
     "text": "Bác sĩ, Khoa Tai Mũi Họng, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2015–2025",
     "text": "Bác sĩ điều trị chuyên sâu về amidan – họng – thanh quản, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tai Mũi Họng, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị amidan – họng – thanh quản.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "16 năm kinh nghiệm lâm sàng trong lĩnh vực tai mũi họng.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về amidan – họng – thanh quản.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TMH-04",
   "code": "TMH-04",
   "name": "Phạm Thu Hà",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "tmh",
   "image": "images/doctors/TMH-04.jpg",
   "specialty": "Nội soi tai mũi họng",
   "years": 13,
   "bio": "Bác sĩ chuyên khoa I Phạm Thu Hà công tác tại Khoa Tai Mũi Họng với 13 năm kinh nghiệm, có thế mạnh về nội soi tai mũi họng.",
   "education": [
    {
     "year": "2007–2013",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2016–2018",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành tai mũi họng – Học viện Quân y."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về nội soi tai mũi họng."
    }
   ],
   "career": [
    {
     "year": "2013–2017",
     "text": "Bác sĩ, Khoa Tai Mũi Họng, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2017–2025",
     "text": "Bác sĩ điều trị chuyên sâu về nội soi tai mũi họng, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tai Mũi Họng, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị nội soi tai mũi họng.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "13 năm kinh nghiệm lâm sàng trong lĩnh vực tai mũi họng.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về nội soi tai mũi họng.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TMH-05",
   "code": "TMH-05",
   "name": "Nguyễn Tiến Dũng",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "tmh",
   "image": "images/doctors/TMH-05.jpg",
   "specialty": "Tai mũi họng trẻ em",
   "years": 11,
   "bio": "Thạc sĩ, Bác sĩ Nguyễn Tiến Dũng công tác tại Khoa Tai Mũi Họng với 11 năm kinh nghiệm, có thế mạnh về tai mũi họng trẻ em.",
   "education": [
    {
     "year": "2009–2015",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2017–2019",
     "text": "Thạc sĩ Y học, chuyên ngành tai mũi họng – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về tai mũi họng trẻ em."
    }
   ],
   "career": [
    {
     "year": "2015–2018",
     "text": "Bác sĩ, Khoa Tai Mũi Họng, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về tai mũi họng trẻ em, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tai Mũi Họng, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị tai mũi họng trẻ em.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "11 năm kinh nghiệm lâm sàng trong lĩnh vực tai mũi họng.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về tai mũi họng trẻ em.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TMH-06",
   "code": "TMH-06",
   "name": "Bùi Văn Cường",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "tmh",
   "image": "images/doctors/TMH-06.jpg",
   "specialty": "Dị ứng mũi",
   "years": 8,
   "bio": "Bác sĩ Bùi Văn Cường công tác tại Khoa Tai Mũi Họng với 8 năm kinh nghiệm, có thế mạnh về dị ứng mũi.",
   "education": [
    {
     "year": "2012–2018",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về dị ứng mũi."
    }
   ],
   "career": [
    {
     "year": "2018–2021",
     "text": "Bác sĩ, Khoa Tai Mũi Họng, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2021–2025",
     "text": "Bác sĩ điều trị chuyên sâu về dị ứng mũi, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tai Mũi Họng, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị dị ứng mũi.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "8 năm kinh nghiệm lâm sàng trong lĩnh vực tai mũi họng.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về dị ứng mũi.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TIM-01",
   "code": "TIM-01",
   "name": "Đỗ Thị Phương Thảo",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "tim",
   "image": "images/doctors/TIM-01.jpg",
   "specialty": "Tăng huyết áp",
   "years": 26,
   "bio": "Tiến sĩ, Bác sĩ Đỗ Thị Phương Thảo công tác tại Khoa Tim mạch với 26 năm kinh nghiệm, có thế mạnh về tăng huyết áp. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1993–1999",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2002–2004",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành tim mạch – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2007–2010",
     "text": "Tiến sĩ Y học, chuyên ngành tim mạch."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về tăng huyết áp."
    }
   ],
   "career": [
    {
     "year": "2000–2008",
     "text": "Bác sĩ, Khoa Tim mạch, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2008–2025",
     "text": "Bác sĩ điều trị chuyên sâu về tăng huyết áp, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Tim mạch, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị tăng huyết áp.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "26 năm kinh nghiệm lâm sàng trong lĩnh vực tim mạch.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về tăng huyết áp.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TIM-02",
   "code": "TIM-02",
   "name": "Nguyễn Văn Hùng",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "tim",
   "image": "images/doctors/TIM-02.jpg",
   "specialty": "Bệnh mạch vành",
   "years": 21,
   "bio": "Bác sĩ chuyên khoa II Nguyễn Văn Hùng công tác tại Khoa Tim mạch với 21 năm kinh nghiệm, có thế mạnh về bệnh mạch vành.",
   "education": [
    {
     "year": "1998–2004",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2007–2009",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành tim mạch – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2013–2015",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành tim mạch."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về bệnh mạch vành."
    }
   ],
   "career": [
    {
     "year": "2005–2012",
     "text": "Bác sĩ, Khoa Tim mạch, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2012–2025",
     "text": "Bác sĩ điều trị chuyên sâu về bệnh mạch vành, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tim mạch, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị bệnh mạch vành.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "21 năm kinh nghiệm lâm sàng trong lĩnh vực tim mạch.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về bệnh mạch vành.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TIM-03",
   "code": "TIM-03",
   "name": "Lương Thị Kim Chi",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "tim",
   "image": "images/doctors/TIM-03.jpg",
   "specialty": "Suy tim",
   "years": 14,
   "bio": "Thạc sĩ, Bác sĩ Lương Thị Kim Chi công tác tại Khoa Tim mạch với 14 năm kinh nghiệm, có thế mạnh về suy tim.",
   "education": [
    {
     "year": "2005–2011",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2013–2015",
     "text": "Thạc sĩ Y học, chuyên ngành tim mạch – Học viện Quân y."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về suy tim."
    }
   ],
   "career": [
    {
     "year": "2012–2016",
     "text": "Bác sĩ, Khoa Tim mạch, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2016–2025",
     "text": "Bác sĩ điều trị chuyên sâu về suy tim, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tim mạch, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị suy tim.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "14 năm kinh nghiệm lâm sàng trong lĩnh vực tim mạch.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về suy tim.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TIM-04",
   "code": "TIM-04",
   "name": "Vũ Đình Phong",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "tim",
   "image": "images/doctors/TIM-04.jpg",
   "specialty": "Rối loạn nhịp tim",
   "years": 11,
   "bio": "Bác sĩ chuyên khoa I Vũ Đình Phong công tác tại Khoa Tim mạch với 11 năm kinh nghiệm, có thế mạnh về rối loạn nhịp tim.",
   "education": [
    {
     "year": "2009–2015",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2018–2020",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành tim mạch – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về rối loạn nhịp tim."
    }
   ],
   "career": [
    {
     "year": "2015–2018",
     "text": "Bác sĩ, Khoa Tim mạch, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về rối loạn nhịp tim, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tim mạch, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị rối loạn nhịp tim.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "11 năm kinh nghiệm lâm sàng trong lĩnh vực tim mạch.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về rối loạn nhịp tim.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TIM-05",
   "code": "TIM-05",
   "name": "Nguyễn Thị Thanh Tâm",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "tim",
   "image": "images/doctors/TIM-05.jpg",
   "specialty": "Siêu âm tim",
   "years": 9,
   "bio": "Thạc sĩ, Bác sĩ Nguyễn Thị Thanh Tâm công tác tại Khoa Tim mạch với 9 năm kinh nghiệm, có thế mạnh về siêu âm tim.",
   "education": [
    {
     "year": "2011–2017",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2019–2021",
     "text": "Thạc sĩ Y học, chuyên ngành tim mạch – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về siêu âm tim."
    }
   ],
   "career": [
    {
     "year": "2017–2020",
     "text": "Bác sĩ, Khoa Tim mạch, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2020–2025",
     "text": "Bác sĩ điều trị chuyên sâu về siêu âm tim, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tim mạch, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị siêu âm tim.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "9 năm kinh nghiệm lâm sàng trong lĩnh vực tim mạch.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về siêu âm tim.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "TIM-06",
   "code": "TIM-06",
   "name": "Trần Đức Anh",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "tim",
   "image": "images/doctors/TIM-06.jpg",
   "specialty": "Phòng ngừa tim mạch",
   "years": 6,
   "bio": "Bác sĩ Trần Đức Anh công tác tại Khoa Tim mạch với 6 năm kinh nghiệm, có thế mạnh về phòng ngừa tim mạch.",
   "education": [
    {
     "year": "2014–2020",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về phòng ngừa tim mạch."
    }
   ],
   "career": [
    {
     "year": "2020–2023",
     "text": "Bác sĩ, Khoa Tim mạch, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2023–2025",
     "text": "Bác sĩ điều trị chuyên sâu về phòng ngừa tim mạch, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Tim mạch, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị phòng ngừa tim mạch.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "6 năm kinh nghiệm lâm sàng trong lĩnh vực tim mạch.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về phòng ngừa tim mạch.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "RHM-01",
   "code": "RHM-01",
   "name": "Nguyễn Văn Hùng",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "rhm",
   "image": "images/doctors/RHM-01.jpg",
   "specialty": "Nha khoa tổng quát",
   "years": 27,
   "bio": "Tiến sĩ, Bác sĩ Nguyễn Văn Hùng công tác tại Khoa Răng Hàm Mặt với 27 năm kinh nghiệm, có thế mạnh về nha khoa tổng quát. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1992–1998",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2001–2003",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành răng hàm mặt – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2006–2009",
     "text": "Tiến sĩ Y học, chuyên ngành răng hàm mặt."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về nha khoa tổng quát."
    }
   ],
   "career": [
    {
     "year": "1999–2008",
     "text": "Bác sĩ, Khoa Răng Hàm Mặt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2008–2025",
     "text": "Bác sĩ điều trị chuyên sâu về nha khoa tổng quát, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Răng Hàm Mặt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị nha khoa tổng quát.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "27 năm kinh nghiệm lâm sàng trong lĩnh vực răng hàm mặt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về nha khoa tổng quát.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "RHM-02",
   "code": "RHM-02",
   "name": "Lê Thị Thu Hiền",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "rhm",
   "image": "images/doctors/RHM-02.jpg",
   "specialty": "Điều trị tủy – Nội nha",
   "years": 22,
   "bio": "Bác sĩ chuyên khoa II Lê Thị Thu Hiền công tác tại Khoa Răng Hàm Mặt với 22 năm kinh nghiệm, có thế mạnh về điều trị tủy – nội nha.",
   "education": [
    {
     "year": "1997–2003",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2006–2008",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành răng hàm mặt – Học viện Quân y."
    },
    {
     "year": "2012–2014",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành răng hàm mặt."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về điều trị tủy – nội nha."
    }
   ],
   "career": [
    {
     "year": "2004–2011",
     "text": "Bác sĩ, Khoa Răng Hàm Mặt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2011–2025",
     "text": "Bác sĩ điều trị chuyên sâu về điều trị tủy – nội nha, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Răng Hàm Mặt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị điều trị tủy – nội nha.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "22 năm kinh nghiệm lâm sàng trong lĩnh vực răng hàm mặt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về điều trị tủy – nội nha.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "RHM-03",
   "code": "RHM-03",
   "name": "Mai Văn Toàn",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "rhm",
   "image": "images/doctors/RHM-03.jpg",
   "specialty": "Nhổ răng – Tiểu phẫu",
   "years": 15,
   "bio": "Thạc sĩ, Bác sĩ Mai Văn Toàn công tác tại Khoa Răng Hàm Mặt với 15 năm kinh nghiệm, có thế mạnh về nhổ răng – tiểu phẫu.",
   "education": [
    {
     "year": "2004–2010",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2012–2014",
     "text": "Thạc sĩ Y học, chuyên ngành răng hàm mặt – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về nhổ răng – tiểu phẫu."
    }
   ],
   "career": [
    {
     "year": "2011–2016",
     "text": "Bác sĩ, Khoa Răng Hàm Mặt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2016–2025",
     "text": "Bác sĩ điều trị chuyên sâu về nhổ răng – tiểu phẫu, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Răng Hàm Mặt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị nhổ răng – tiểu phẫu.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "15 năm kinh nghiệm lâm sàng trong lĩnh vực răng hàm mặt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về nhổ răng – tiểu phẫu.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "RHM-04",
   "code": "RHM-04",
   "name": "Ngô Thị Lan Anh",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "rhm",
   "image": "images/doctors/RHM-04.jpg",
   "specialty": "Phục hình răng",
   "years": 12,
   "bio": "Bác sĩ chuyên khoa I Ngô Thị Lan Anh công tác tại Khoa Răng Hàm Mặt với 12 năm kinh nghiệm, có thế mạnh về phục hình răng.",
   "education": [
    {
     "year": "2008–2014",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2017–2019",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành răng hàm mặt – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về phục hình răng."
    }
   ],
   "career": [
    {
     "year": "2014–2018",
     "text": "Bác sĩ, Khoa Răng Hàm Mặt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về phục hình răng, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Răng Hàm Mặt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị phục hình răng.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "12 năm kinh nghiệm lâm sàng trong lĩnh vực răng hàm mặt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về phục hình răng.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "RHM-05",
   "code": "RHM-05",
   "name": "Phạm Xuân Hiếu",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "rhm",
   "image": "images/doctors/RHM-05.jpg",
   "specialty": "Chỉnh nha",
   "years": 10,
   "bio": "Thạc sĩ, Bác sĩ Phạm Xuân Hiếu công tác tại Khoa Răng Hàm Mặt với 10 năm kinh nghiệm, có thế mạnh về chỉnh nha.",
   "education": [
    {
     "year": "2010–2016",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2018–2020",
     "text": "Thạc sĩ Y học, chuyên ngành răng hàm mặt – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về chỉnh nha."
    }
   ],
   "career": [
    {
     "year": "2016–2019",
     "text": "Bác sĩ, Khoa Răng Hàm Mặt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2019–2025",
     "text": "Bác sĩ điều trị chuyên sâu về chỉnh nha, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Răng Hàm Mặt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị chỉnh nha.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "10 năm kinh nghiệm lâm sàng trong lĩnh vực răng hàm mặt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về chỉnh nha.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "RHM-06",
   "code": "RHM-06",
   "name": "Trần Thị Bích Ngọc",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "rhm",
   "image": "images/doctors/RHM-06.jpg",
   "specialty": "Nha khoa trẻ em",
   "years": 7,
   "bio": "Bác sĩ Trần Thị Bích Ngọc công tác tại Khoa Răng Hàm Mặt với 7 năm kinh nghiệm, có thế mạnh về nha khoa trẻ em.",
   "education": [
    {
     "year": "2013–2019",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về nha khoa trẻ em."
    }
   ],
   "career": [
    {
     "year": "2019–2022",
     "text": "Bác sĩ, Khoa Răng Hàm Mặt, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2022–2025",
     "text": "Bác sĩ điều trị chuyên sâu về nha khoa trẻ em, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Răng Hàm Mặt, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị nha khoa trẻ em.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "7 năm kinh nghiệm lâm sàng trong lĩnh vực răng hàm mặt.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về nha khoa trẻ em.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "DL-01",
   "code": "DL-01",
   "name": "Hoàng Minh Đức",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "dalieu",
   "image": "images/doctors/DL-01.jpg",
   "specialty": "Viêm da – Dị ứng",
   "years": 28,
   "bio": "Tiến sĩ, Bác sĩ Hoàng Minh Đức công tác tại Khoa Da liễu với 28 năm kinh nghiệm, có thế mạnh về viêm da – dị ứng. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1991–1997",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2000–2002",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành da liễu – Học viện Quân y."
    },
    {
     "year": "2005–2008",
     "text": "Tiến sĩ Y học, chuyên ngành da liễu."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về viêm da – dị ứng."
    }
   ],
   "career": [
    {
     "year": "1998–2007",
     "text": "Bác sĩ, Khoa Da liễu, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2007–2025",
     "text": "Bác sĩ điều trị chuyên sâu về viêm da – dị ứng, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Da liễu, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị viêm da – dị ứng.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "28 năm kinh nghiệm lâm sàng trong lĩnh vực da liễu.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về viêm da – dị ứng.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "DL-02",
   "code": "DL-02",
   "name": "Nguyễn Thị Thùy Dung",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "dalieu",
   "image": "images/doctors/DL-02.jpg",
   "specialty": "Mụn và rối loạn sắc tố",
   "years": 23,
   "bio": "Bác sĩ chuyên khoa II Nguyễn Thị Thùy Dung công tác tại Khoa Da liễu với 23 năm kinh nghiệm, có thế mạnh về mụn và rối loạn sắc tố.",
   "education": [
    {
     "year": "1996–2002",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2005–2007",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành da liễu – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2011–2013",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành da liễu."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về mụn và rối loạn sắc tố."
    }
   ],
   "career": [
    {
     "year": "2003–2010",
     "text": "Bác sĩ, Khoa Da liễu, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2010–2025",
     "text": "Bác sĩ điều trị chuyên sâu về mụn và rối loạn sắc tố, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Da liễu, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị mụn và rối loạn sắc tố.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "23 năm kinh nghiệm lâm sàng trong lĩnh vực da liễu.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về mụn và rối loạn sắc tố.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "DL-03",
   "code": "DL-03",
   "name": "Lại Văn Quyết",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "dalieu",
   "image": "images/doctors/DL-03.jpg",
   "specialty": "Bệnh da nhiễm trùng – Nấm",
   "years": 16,
   "bio": "Thạc sĩ, Bác sĩ Lại Văn Quyết công tác tại Khoa Da liễu với 16 năm kinh nghiệm, có thế mạnh về bệnh da nhiễm trùng – nấm.",
   "education": [
    {
     "year": "2003–2009",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2011–2013",
     "text": "Thạc sĩ Y học, chuyên ngành da liễu – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về bệnh da nhiễm trùng – nấm."
    }
   ],
   "career": [
    {
     "year": "2010–2015",
     "text": "Bác sĩ, Khoa Da liễu, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2015–2025",
     "text": "Bác sĩ điều trị chuyên sâu về bệnh da nhiễm trùng – nấm, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Da liễu, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị bệnh da nhiễm trùng – nấm.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "16 năm kinh nghiệm lâm sàng trong lĩnh vực da liễu.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về bệnh da nhiễm trùng – nấm.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "DL-04",
   "code": "DL-04",
   "name": "Đặng Thị Hồng Loan",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "dalieu",
   "image": "images/doctors/DL-04.jpg",
   "specialty": "Bệnh da mạn tính",
   "years": 13,
   "bio": "Bác sĩ chuyên khoa I Đặng Thị Hồng Loan công tác tại Khoa Da liễu với 13 năm kinh nghiệm, có thế mạnh về bệnh da mạn tính.",
   "education": [
    {
     "year": "2007–2013",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2016–2018",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành da liễu – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về bệnh da mạn tính."
    }
   ],
   "career": [
    {
     "year": "2013–2017",
     "text": "Bác sĩ, Khoa Da liễu, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2017–2025",
     "text": "Bác sĩ điều trị chuyên sâu về bệnh da mạn tính, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Da liễu, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị bệnh da mạn tính.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "13 năm kinh nghiệm lâm sàng trong lĩnh vực da liễu.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về bệnh da mạn tính.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "DL-05",
   "code": "DL-05",
   "name": "Trương Quốc Việt",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "dalieu",
   "image": "images/doctors/DL-05.jpg",
   "specialty": "Bệnh lý tóc – móng",
   "years": 11,
   "bio": "Thạc sĩ, Bác sĩ Trương Quốc Việt công tác tại Khoa Da liễu với 11 năm kinh nghiệm, có thế mạnh về bệnh lý tóc – móng.",
   "education": [
    {
     "year": "2009–2015",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2017–2019",
     "text": "Thạc sĩ Y học, chuyên ngành da liễu – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về bệnh lý tóc – móng."
    }
   ],
   "career": [
    {
     "year": "2015–2018",
     "text": "Bác sĩ, Khoa Da liễu, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về bệnh lý tóc – móng, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Da liễu, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị bệnh lý tóc – móng.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "11 năm kinh nghiệm lâm sàng trong lĩnh vực da liễu.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về bệnh lý tóc – móng.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "DL-06",
   "code": "DL-06",
   "name": "Phạm Thị Hải Yến",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "dalieu",
   "image": "images/doctors/DL-06.jpg",
   "specialty": "Tư vấn chăm sóc da",
   "years": 8,
   "bio": "Bác sĩ Phạm Thị Hải Yến công tác tại Khoa Da liễu với 8 năm kinh nghiệm, có thế mạnh về tư vấn chăm sóc da.",
   "education": [
    {
     "year": "2012–2018",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về tư vấn chăm sóc da."
    }
   ],
   "career": [
    {
     "year": "2018–2021",
     "text": "Bác sĩ, Khoa Da liễu, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2021–2025",
     "text": "Bác sĩ điều trị chuyên sâu về tư vấn chăm sóc da, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Da liễu, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị tư vấn chăm sóc da.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "8 năm kinh nghiệm lâm sàng trong lĩnh vực da liễu.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về tư vấn chăm sóc da.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "CDHA-01",
   "code": "CDHA-01",
   "name": "Nguyễn Trọng Nghĩa",
   "degree": "Tiến sĩ, Bác sĩ",
   "degreeShort": "TS.BS",
   "position": "Trưởng khoa",
   "departmentId": "cdha",
   "image": "images/doctors/CDHA-01.jpg",
   "specialty": "X-quang kỹ thuật số",
   "years": 26,
   "bio": "Tiến sĩ, Bác sĩ Nguyễn Trọng Nghĩa công tác tại Khoa Chẩn đoán hình ảnh với 26 năm kinh nghiệm, có thế mạnh về x-quang kỹ thuật số. Hiện giữ chức vụ Trưởng khoa, phụ trách chuyên môn của khoa.",
   "education": [
    {
     "year": "1993–1999",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2002–2004",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành chẩn đoán hình ảnh – Trường Đại học Y Dược – Đại học Huế."
    },
    {
     "year": "2007–2010",
     "text": "Tiến sĩ Y học, chuyên ngành chẩn đoán hình ảnh."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về x-quang kỹ thuật số."
    }
   ],
   "career": [
    {
     "year": "2000–2008",
     "text": "Bác sĩ, Khoa Chẩn đoán hình ảnh, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2008–2025",
     "text": "Bác sĩ điều trị chuyên sâu về x-quang kỹ thuật số, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Trưởng khoa Khoa Chẩn đoán hình ảnh, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị x-quang kỹ thuật số.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Xây dựng phác đồ, điều phối chuyên môn của khoa."
   ],
   "experience": [
    "26 năm kinh nghiệm lâm sàng trong lĩnh vực chẩn đoán hình ảnh.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về x-quang kỹ thuật số.",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "CDHA-02",
   "code": "CDHA-02",
   "name": "Lê Thị Mỹ Linh",
   "degree": "Bác sĩ chuyên khoa II",
   "degreeShort": "BSCKII",
   "position": "Bác sĩ điều trị",
   "departmentId": "cdha",
   "image": "images/doctors/CDHA-02.jpg",
   "specialty": "Siêu âm tổng quát",
   "years": 21,
   "bio": "Bác sĩ chuyên khoa II Lê Thị Mỹ Linh công tác tại Khoa Chẩn đoán hình ảnh với 21 năm kinh nghiệm, có thế mạnh về siêu âm tổng quát.",
   "education": [
    {
     "year": "1998–2004",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2007–2009",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành chẩn đoán hình ảnh – Trường Đại học Y Dược Thái Bình."
    },
    {
     "year": "2013–2015",
     "text": "Bác sĩ chuyên khoa II, chuyên ngành chẩn đoán hình ảnh."
    },
    {
     "year": "2019",
     "text": "Chứng chỉ đào tạo liên tục về siêu âm tổng quát."
    }
   ],
   "career": [
    {
     "year": "2005–2012",
     "text": "Bác sĩ, Khoa Chẩn đoán hình ảnh, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2012–2025",
     "text": "Bác sĩ điều trị chuyên sâu về siêu âm tổng quát, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Chẩn đoán hình ảnh, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị siêu âm tổng quát.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "21 năm kinh nghiệm lâm sàng trong lĩnh vực chẩn đoán hình ảnh.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về siêu âm tổng quát.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "CDHA-03",
   "code": "CDHA-03",
   "name": "Lê Minh Tuấn",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "cdha",
   "image": "images/doctors/CDHA-03.jpg",
   "specialty": "Siêu âm tim – mạch máu",
   "years": 14,
   "bio": "Thạc sĩ, Bác sĩ Lê Minh Tuấn công tác tại Khoa Chẩn đoán hình ảnh với 14 năm kinh nghiệm, có thế mạnh về siêu âm tim – mạch máu.",
   "education": [
    {
     "year": "2005–2011",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2013–2015",
     "text": "Thạc sĩ Y học, chuyên ngành chẩn đoán hình ảnh – Trường Đại học Y Dược – Đại học Quốc gia Hà Nội."
    },
    {
     "year": "2020",
     "text": "Chứng chỉ đào tạo liên tục về siêu âm tim – mạch máu."
    }
   ],
   "career": [
    {
     "year": "2012–2016",
     "text": "Bác sĩ, Khoa Chẩn đoán hình ảnh, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2016–2025",
     "text": "Bác sĩ điều trị chuyên sâu về siêu âm tim – mạch máu, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Chẩn đoán hình ảnh, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị siêu âm tim – mạch máu.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "14 năm kinh nghiệm lâm sàng trong lĩnh vực chẩn đoán hình ảnh.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về siêu âm tim – mạch máu.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "CDHA-04",
   "code": "CDHA-04",
   "name": "Vũ Thị Ánh Tuyết",
   "degree": "Bác sĩ chuyên khoa I",
   "degreeShort": "BSCKI",
   "position": "Bác sĩ điều trị",
   "departmentId": "cdha",
   "image": "images/doctors/CDHA-04.jpg",
   "specialty": "Chụp cắt lớp vi tính (CT)",
   "years": 11,
   "bio": "Bác sĩ chuyên khoa I Vũ Thị Ánh Tuyết công tác tại Khoa Chẩn đoán hình ảnh với 11 năm kinh nghiệm, có thế mạnh về chụp cắt lớp vi tính (ct).",
   "education": [
    {
     "year": "2009–2015",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2018–2020",
     "text": "Bác sĩ chuyên khoa I, chuyên ngành chẩn đoán hình ảnh – Trường Đại học Y Dược Hải Phòng."
    },
    {
     "year": "2021",
     "text": "Chứng chỉ đào tạo liên tục về chụp cắt lớp vi tính (ct)."
    }
   ],
   "career": [
    {
     "year": "2015–2018",
     "text": "Bác sĩ, Khoa Chẩn đoán hình ảnh, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2018–2025",
     "text": "Bác sĩ điều trị chuyên sâu về chụp cắt lớp vi tính (ct), bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Chẩn đoán hình ảnh, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị chụp cắt lớp vi tính (ct).",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "11 năm kinh nghiệm lâm sàng trong lĩnh vực chẩn đoán hình ảnh.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về chụp cắt lớp vi tính (ct).",
    "Tham gia 3 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  },
  {
   "id": "CDHA-05",
   "code": "CDHA-05",
   "name": "Chu Văn Long",
   "degree": "Thạc sĩ, Bác sĩ",
   "degreeShort": "ThS.BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "cdha",
   "image": "images/doctors/CDHA-05.jpg",
   "specialty": "Siêu âm sản – phụ khoa",
   "years": 9,
   "bio": "Thạc sĩ, Bác sĩ Chu Văn Long công tác tại Khoa Chẩn đoán hình ảnh với 9 năm kinh nghiệm, có thế mạnh về siêu âm sản – phụ khoa.",
   "education": [
    {
     "year": "2011–2017",
     "text": "Bác sĩ đa khoa – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2019–2021",
     "text": "Thạc sĩ Y học, chuyên ngành chẩn đoán hình ảnh – Trường Đại học Y Hà Nội."
    },
    {
     "year": "2022",
     "text": "Chứng chỉ đào tạo liên tục về siêu âm sản – phụ khoa."
    }
   ],
   "career": [
    {
     "year": "2017–2020",
     "text": "Bác sĩ, Khoa Chẩn đoán hình ảnh, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2020–2025",
     "text": "Bác sĩ điều trị chuyên sâu về siêu âm sản – phụ khoa, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Chẩn đoán hình ảnh, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị siêu âm sản – phụ khoa.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "9 năm kinh nghiệm lâm sàng trong lĩnh vực chẩn đoán hình ảnh.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về siêu âm sản – phụ khoa.",
    "Tham gia 4 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 3, Thứ 5, Thứ 7 (sáng 07:30 – 11:30)"
  },
  {
   "id": "CDHA-06",
   "code": "CDHA-06",
   "name": "Bùi Thị Thu Trang",
   "degree": "Bác sĩ",
   "degreeShort": "BS",
   "position": "Bác sĩ điều trị",
   "departmentId": "cdha",
   "image": "images/doctors/CDHA-06.jpg",
   "specialty": "Siêu âm can thiệp",
   "years": 6,
   "bio": "Bác sĩ Bùi Thị Thu Trang công tác tại Khoa Chẩn đoán hình ảnh với 6 năm kinh nghiệm, có thế mạnh về siêu âm can thiệp.",
   "education": [
    {
     "year": "2014–2020",
     "text": "Bác sĩ đa khoa – Học viện Quân y."
    },
    {
     "year": "2018",
     "text": "Chứng chỉ đào tạo liên tục về siêu âm can thiệp."
    }
   ],
   "career": [
    {
     "year": "2020–2023",
     "text": "Bác sĩ, Khoa Chẩn đoán hình ảnh, bệnh viện tuyến tỉnh."
    },
    {
     "year": "2023–2025",
     "text": "Bác sĩ điều trị chuyên sâu về siêu âm can thiệp, bệnh viện chuyên khoa tuyến trung ương."
    },
    {
     "year": "2026–nay",
     "text": "Bác sĩ điều trị, Khoa Chẩn đoán hình ảnh, Bệnh viện Đa khoa Quốc tế An Lão."
    }
   ],
   "strengths": [
    "Khám, chẩn đoán và điều trị siêu âm can thiệp.",
    "Tư vấn cá thể hóa kế hoạch điều trị và theo dõi lâu dài.",
    "Phối hợp liên khoa trong các ca bệnh cần hội chẩn."
   ],
   "experience": [
    "6 năm kinh nghiệm lâm sàng trong lĩnh vực chẩn đoán hình ảnh.",
    "Đã trực tiếp thăm khám và điều trị hàng nghìn lượt người bệnh về siêu âm can thiệp.",
    "Tham gia 5 đề tài, sáng kiến cải tiến chất lượng khám chữa bệnh."
   ],
   "schedule": "Thứ 2, Thứ 4, Thứ 6 (sáng 07:30 – 11:30)"
  }
 ],
 "news": [
  {
   "id": "t1",
   "title": "Nội soi tai mũi họng ống mềm: thêm lựa chọn mới cho người bệnh",
   "date": "2026-12-14",
   "summary": "Ống soi siêu nhỏ, mềm dẻo, hạn chế khó chịu, phù hợp cả trẻ em.",
   "content": "Nội soi tai mũi họng ống mềm sử dụng ống soi có đường kính nhỏ, uốn cong linh hoạt theo cấu trúc tự nhiên của mũi họng, giúp quan sát rõ tổn thương mà ít gây đau, buồn nôn hay chảy máu.\nHình ảnh được ghi nhận bằng camera độ nét cao, hỗ trợ bác sĩ phát hiện sớm các tổn thương nhỏ.\nPhương pháp phù hợp với cả trẻ em và người nhạy cảm. Hãy đặt lịch khám tại Khoa Tai Mũi Họng để được bác sĩ tư vấn.\n## Vì sao nội soi ống mềm được ưu tiên\nSo với ống soi cứng truyền thống, ống soi mềm có đường kính nhỏ, đầu ống có thể uốn cong linh hoạt theo cấu trúc mũi, họng, thanh quản. Nhờ vậy người bệnh ít đau, ít buồn nôn và thời gian thực hiện chỉ vài phút.\n## Khi nào cần nội soi tai mũi họng\nNgạt mũi kéo dài, chảy mũi sau, chảy máu mũi tái phát, khàn tiếng trên 2 tuần, nuốt vướng, đau họng kéo dài hoặc nghi ngờ viêm xoang, polyp, u vùng họng thanh quản.\n## Quy trình thực hiện\nBác sĩ khám và tư vấn, gây tê tại chỗ nếu cần, đưa ống soi qua mũi để quan sát, ghi hình và giải thích kết quả ngay tại buổi khám. Người bệnh có thể sinh hoạt bình thường sau khi soi.\n## Lưu ý trước khi soi\nThông báo cho bác sĩ nếu đang dùng thuốc chống đông hoặc có tiền sử dị ứng thuốc tê. Trẻ em nên có người thân đi cùng.",
   "image": "images/news/noi-soi-tmh.jpg",
   "images": [
    "images/news/noi-soi-tmh.jpg",
    "images/banner/don-tiep-1.jpg"
   ]
  },
  {
   "id": "t2",
   "title": "Xử lý nôn ói trong 3 tháng đầu thai kỳ",
   "date": "2026-12-12",
   "summary": "Những lời khuyên giúp mẹ bầu giảm ốm nghén an toàn.",
   "content": "Chia nhỏ bữa ăn thành 5–6 bữa mỗi ngày, ăn nhẹ trước khi rời giường, uống đủ nước và trà gừng ấm giữa các bữa.\nTránh thực phẩm dầu mỡ, cay, tránh các mùi gây khó chịu và nghỉ ngơi đầy đủ.\nHãy đến khám bác sĩ ngay nếu nôn ói liên tục, không thể ăn uống, sụt cân nhanh, mệt lả, chóng mặt hoặc đi tiểu rất ít.\n## Vì sao thai kỳ hay buồn nôn\nNôn ói là biểu hiện thường gặp trong 3 tháng đầu, liên quan đến sự thay đổi nội tiết tố. Phần lớn các trường hợp nhẹ và giảm dần sau tuần thứ 14.\n## Những cách giúp dễ chịu hơn\nChia nhỏ bữa ăn, ăn nhẹ trước khi ngồi dậy buổi sáng, uống nước từng ngụm nhỏ, tránh mùi gây khó chịu và nghỉ ngơi đầy đủ. Gừng và các món thanh đạm có thể giúp một số người.\n## Khi nào cần đi khám ngay\nNôn nhiều lần trong ngày không giữ được nước và thức ăn, sụt cân, chóng mặt, nước tiểu sẫm màu hoặc ít, đau bụng, ra máu âm đạo. Đây có thể là dấu hiệu cần được bác sĩ theo dõi và điều trị.\n## Đừng tự ý dùng thuốc\nMọi loại thuốc trong thai kỳ cần có chỉ định của bác sĩ Sản khoa.",
   "image": "images/news/non-oi-thai-ky.jpg",
   "images": [
    "images/news/non-oi-thai-ky.jpg",
    "images/banner/don-tiep-2.jpg"
   ]
  },
  {
   "id": "t3",
   "title": "Phòng bệnh cúm mùa cho trẻ em",
   "date": "2026-12-10",
   "summary": "Giữ ấm, vệ sinh tay và tiêm vắc xin giúp trẻ phòng cúm mùa.",
   "content": "Cúm mùa thường gặp khi thời tiết thay đổi. Trẻ có thể sốt cao, ho, đau họng, mệt mỏi.\nPhụ huynh nên giữ ấm cho trẻ, rửa tay thường xuyên, hạn chế đưa trẻ đến nơi đông người và tiêm vắc xin cúm hằng năm theo tư vấn của bác sĩ.\nNếu trẻ sốt cao liên tục, thở nhanh, li bì hoặc bỏ bú, cần đưa trẻ đi khám ngay.\n## Dấu hiệu nhận biết\nSốt đột ngột, ho, đau họng, nghẹt hoặc sổ mũi, đau mỏi người, mệt. Trẻ nhỏ, người cao tuổi, phụ nữ có thai và người có bệnh nền dễ diễn biến nặng hơn.\n## Cách phòng ngừa\nTiêm vắc xin cúm hằng năm, rửa tay thường xuyên, đeo khẩu trang nơi đông người, giữ ấm và hạn chế tiếp xúc với người đang bị bệnh.\n## Khi nào cần đến cơ sở y tế\nSốt cao kéo dài trên 3 ngày, khó thở, tức ngực, li bì, bỏ ăn hoặc uống kém ở trẻ. Người bệnh nên đến khám sớm để được bác sĩ đánh giá và hướng dẫn điều trị.\n## Tiêm chủng tại bệnh viện\nQuý khách có thể đặt lịch tiêm chủng trực tuyến trên website hoặc gọi hotline để được tư vấn lịch tiêm phù hợp.",
   "image": "images/news/cum-mua.jpg",
   "images": [
    "images/news/cum-mua.jpg",
    "images/banner/toa-nha.jpg"
   ]
  },
  {
   "id": "t4",
   "title": "Chủ động phòng bệnh tay chân miệng ở trẻ nhỏ",
   "date": "2026-12-08",
   "summary": "Vệ sinh sạch sẽ, cách ly trẻ bệnh và theo dõi dấu hiệu nặng.",
   "content": "Bệnh tay chân miệng lây qua đường tiếp xúc, thường gặp ở trẻ dưới 5 tuổi. Biểu hiện gồm sốt, loét miệng, phát ban ở lòng bàn tay, bàn chân.\nPhòng bệnh bằng cách rửa tay bằng xà phòng, vệ sinh đồ chơi, vật dụng và cho trẻ bị bệnh nghỉ học để tránh lây lan.\nCần đưa trẻ đi khám ngay khi sốt cao, giật mình, run chân tay, nôn nhiều hoặc li bì.\n## Bệnh lây qua đường nào\nBệnh lây qua tiếp xúc trực tiếp với dịch tiết từ mũi họng, bọng nước, phân của người bệnh, hoặc qua đồ chơi, vật dụng bị nhiễm mầm bệnh. Trẻ dưới 5 tuổi là nhóm có nguy cơ cao.\n## Dấu hiệu cần chú ý\nSốt, đau họng, biếng ăn, nốt phỏng nước ở lòng bàn tay, bàn chân, miệng, đôi khi ở mông và đầu gối.\n## Dấu hiệu nặng cần đưa trẻ đi khám ngay\nSốt cao trên 39°C, giật mình, run chi, ngủ gà, nôn nhiều, đi loạng choạng hoặc thở nhanh.\n## Phòng bệnh\nRửa tay bằng xà phòng cho trẻ và người chăm sóc, vệ sinh đồ chơi, bề mặt thường xuyên, cho trẻ nghỉ học khi mắc bệnh và theo dõi sát tại nhà.",
   "image": "images/news/tay-chan-mieng.jpg",
   "images": [
    "images/news/tay-chan-mieng.jpg",
    "images/banner/sanh-ngoai.jpg"
   ]
  },
  {
   "id": "t5",
   "title": "Đặt lịch khám trực tuyến, chọn đúng bác sĩ và khung giờ",
   "date": "2026-12-06",
   "summary": "Người bệnh chủ động chọn khoa, bác sĩ, giờ khám ngay trên website.",
   "content": "Từ nay người bệnh có thể đặt lịch khám trực tuyến, chọn đúng bác sĩ và khung giờ mong muốn.\nSau khi đăng ký, bạn nhận mã đăng ký để tra cứu trạng thái lịch hẹn bất cứ lúc nào, đồng thời được nhắc đến sớm 15 phút để làm thủ tục.\n## Các bước đặt lịch\nChọn khoa hoặc dịch vụ, chọn bác sĩ, chọn ngày và khung giờ còn trống, điền họ tên, số điện thoại rồi gửi. Hệ thống trả về mã lịch hẹn để quý khách lưu lại.\n## Theo dõi lịch hẹn\nQuý khách nhập mã tại trang Tra cứu lịch hẹn để xem tình trạng: chờ xác nhận, đã xác nhận hoặc đã hủy. Nhân viên bệnh viện sẽ duyệt lịch trong thời gian sớm nhất.\n## Lợi ích\nTiết kiệm thời gian chờ, chủ động chọn bác sĩ và giờ khám, giảm tiếp xúc tại khu vực đông người.\n## Cần hỗ trợ?\nQuý khách có thể nhắn tin tư vấn trực tuyến hoặc gọi hotline của bệnh viện.",
   "image": "images/banner/don-tiep-2.jpg",
   "images": [
    "images/banner/don-tiep-2.jpg",
    "images/banner/don-tiep-1.jpg"
   ]
  },
  {
   "id": "t6",
   "title": "Tư vấn sức khỏe trực tuyến và đường dây nóng",
   "date": "2026-12-04",
   "summary": "Kênh tư vấn trực tuyến hoạt động ngay trên website mỗi ngày.",
   "content": "Bệnh viện mở kênh tư vấn trực tuyến ngay trên website và đường dây nóng để giải đáp thắc mắc về lịch khám, dịch vụ và quy trình khám bệnh.\nLưu ý: tư vấn trực tuyến không thay thế việc thăm khám trực tiếp, trường hợp cấp cứu hãy gọi ngay đường dây cấp cứu hoặc 115.\n## Tư vấn trực tuyến hoạt động thế nào\nBấm nút Tư vấn trực tuyến ở góc phải màn hình, nhập họ tên và gửi câu hỏi. Nhân viên bệnh viện phản hồi trực tiếp trong khung trò chuyện, cuộc trò chuyện được lưu lại để quý khách xem lại.\n## Có thể hỏi những gì\nThông tin dịch vụ, giờ làm việc, quy trình khám, chi phí tham khảo và hướng dẫn đặt lịch.\n## Lưu ý\nTư vấn trực tuyến không thay thế việc thăm khám. Trường hợp khẩn cấp, quý khách hãy gọi trực tiếp đường dây nóng hoặc đến ngay cơ sở y tế gần nhất. Không gửi thông tin giấy tờ cá nhân hay hồ sơ bệnh án nhạy cảm qua khung chat.",
   "image": "images/banner/don-tiep-1.jpg",
   "images": [
    "images/banner/toa-nha-2.jpg",
    "images/banner/hero.jpg"
   ]
  }
 ],
 "equipment": [
  {
   "id": "tb1",
   "name": "Hệ thống chụp cắt lớp vi tính (CT)",
   "category": "Chẩn đoán hình ảnh",
   "desc": "Chụp cắt lớp nhiều lát cắt, thời gian chụp ngắn, hình ảnh sắc nét hỗ trợ chẩn đoán nhiều bệnh lý.",
   "image": "images/equipment/ct.jpg"
  },
  {
   "id": "tb2",
   "name": "Hệ thống cộng hưởng từ (MRI) 1.5 Tesla",
   "category": "Chẩn đoán hình ảnh",
   "desc": "Cho hình ảnh mô mềm chi tiết, không sử dụng tia X, phù hợp thăm khám thần kinh, cơ xương khớp, ổ bụng.",
   "image": "images/equipment/mri.jpg"
  },
  {
   "id": "tb3",
   "name": "Hệ thống X-quang kỹ thuật số",
   "category": "Chẩn đoán hình ảnh",
   "desc": "Chụp X-quang số hóa, giảm liều bức xạ, cho kết quả nhanh và lưu trữ hình ảnh điện tử.",
   "image": "images/equipment/x-quang.jpg"
  },
  {
   "id": "tb4",
   "name": "Hệ thống nội soi",
   "category": "Nội soi",
   "desc": "Quan sát trực tiếp lòng cơ quan, hỗ trợ chẩn đoán sớm và thực hiện các thủ thuật nội soi.",
   "image": "images/equipment/noi-soi.jpg"
  },
  {
   "id": "tb5",
   "name": "Hệ thống xét nghiệm tự động",
   "category": "Xét nghiệm",
   "desc": "Phân tích đồng thời nhiều chỉ số xét nghiệm với độ chính xác cao, rút ngắn thời gian trả kết quả.",
   "image": "images/equipment/xet-nghiem-1.jpg"
  },
  {
   "id": "tb6",
   "name": "Hệ thống chuyển mẫu tự động",
   "category": "Xét nghiệm",
   "desc": "Vận chuyển mẫu bệnh phẩm tự động đến khu xét nghiệm, giảm sai sót và thời gian chờ đợi.",
   "image": "images/equipment/xet-nghiem-2.jpg"
  },
  {
   "id": "tb7",
   "name": "Hệ thống máy phân tích xét nghiệm",
   "category": "Xét nghiệm",
   "desc": "Dây chuyền máy phân tích hiện đại phục vụ xét nghiệm sinh hóa và miễn dịch.",
   "image": "images/equipment/xet-nghiem-3.jpg"
  },
  {
   "id": "tb8",
   "name": "Hệ thống thận nhân tạo",
   "category": "Hồi sức – Thận",
   "desc": "Máy chạy thận nhân tạo và giường điều trị đáp ứng nhu cầu lọc máu cho người bệnh thận.",
   "image": "images/equipment/than-nhan-tao.jpg"
  },
  {
   "id": "tb9",
   "name": "Bàn khám sản phụ khoa, đèn treo trần",
   "category": "Sản phụ khoa",
   "desc": "Bàn khám đa tư thế kèm đèn treo trần giúp khám và thực hiện thủ thuật thoải mái, an toàn.",
   "image": "images/equipment/ban-san-phu-khoa.jpg"
  },
  {
   "id": "tb10",
   "name": "Giường bệnh đa năng",
   "category": "Nội trú",
   "desc": "Giường điều chỉnh nhiều tư thế, thiết kế an toàn và thoải mái cho người bệnh nội trú.",
   "image": "images/equipment/giuong-benh.jpg"
  }
 ],
 "leaders": [
  {
   "id": "gd-nga",
   "name": "Lê Thị Thúy Nga",
   "degreeShort": "ThS.BS CKI",
   "position": "Giám đốc điều hành",
   "image": "images/about/le-thi-thuy-nga.jpg",
   "summary": "Quản trị, điều hành toàn diện hoạt động khám chữa bệnh của bệnh viện.",
   "highlights": [],
   "career": []
  },
  {
   "id": "gd-tran-huu-vinh",
   "name": "Trần Hữu Vinh",
   "degreeShort": "PGS.TS.TTƯT.BSCC",
   "position": "Giám đốc chuyên môn Hệ Ngoại",
   "image": "images/about/tran-huu-vinh.jpg",
   "summary": "Hơn 40 năm học tập, nghiên cứu và thực hành Ngoại khoa; phụ trách chuyên môn Hệ Ngoại – Ngoại Tổng hợp.",
   "highlights": [
    {
     "year": "40+ năm",
     "text": "Kinh nghiệm học tập, nghiên cứu và thực hành Ngoại khoa."
    },
    {
     "year": "2006",
     "text": "Được phong tặng danh hiệu Thầy thuốc Ưu tú (TTƯT)."
    },
    {
     "year": "2015",
     "text": "Được công nhận chức danh Phó Giáo sư (PGS)."
    }
   ],
   "career": []
  },
  {
   "id": "gd-nguyen-quang-vinh",
   "name": "Nguyễn Quang Vinh",
   "degreeShort": "ThS.BS",
   "position": "Giám đốc chuyên môn Hệ Nội",
   "image": "images/about/nguyen-quang-vinh.jpg",
   "summary": "Gần 30 năm gắn bó với ngành Y, giàu kinh nghiệm Nội khoa, nội soi tiêu hóa chẩn đoán và can thiệp, đặc biệt là chẩn đoán sớm ung thư đường tiêu hóa.",
   "highlights": [
    {
     "year": "30 năm",
     "text": "Kinh nghiệm khám chữa bệnh Nội khoa."
    },
    {
     "year": "25 năm",
     "text": "Nội soi tiêu hóa chẩn đoán và can thiệp."
    },
    {
     "year": "Đại học Oita",
     "text": "Đào tạo chẩn đoán ung thư sớm đường tiêu hóa tại Nhật Bản."
    }
   ],
   "career": [
    "Nguyên Trưởng khoa Nội – Bệnh viện Đa khoa Đống Đa, Hà Nội.",
    "Nguyên giảng viên thỉnh giảng tại Đại học Y Hà Nội, Đại học Hòa Bình và Học viện Y Dược học cổ truyền Việt Nam.",
    "Ủy viên Ban Chấp hành Hội Khoa học Tiêu hóa Việt Nam.",
    "Ủy viên BCH Liên chi hội Nội soi tiêu hóa Việt Nam nhiệm kỳ I và II."
   ]
  }
 ],
 "hospital": [
  {
   "id": "info",
   "intro": "Bệnh viện Đa khoa Quốc tế An Lão (AN LAO INTERNATIONAL HOSPITAL) được đầu tư xây dựng theo mô hình bệnh viện – khách sạn hiện đại quy mô 18 tầng, kế thừa nền tảng từ Phòng khám Quốc tế Quang Thanh, mang đến dịch vụ khám chữa bệnh đa khoa chuyên sâu với hệ thống trang thiết bị đồng bộ và đội ngũ bác sĩ giàu kinh nghiệm.",
   "history": "Là đơn vị tiên phong xã hội hóa y tế tại thành phố Hải Phòng, Tổng Công ty Hàng Kênh – CTCP đã xây dựng chuỗi bệnh viện và phòng khám đa khoa – chuyên khoa liên hoàn. Sau giai đoạn đặt nền móng bằng Phòng khám Quốc tế Quang Thanh từ năm 2019, Bệnh viện Đa khoa Quốc tế An Lão chính thức hoàn thiện hạ tầng 18 tầng tại Thôn Câu Hạ A, xã An Quang, TP. Hải Phòng để người dân khu vực An Lão và vùng lân cận tiếp cận dịch vụ y tế chuyên sâu ngay tại địa phương, góp phần giảm tải cho các bệnh viện tuyến trung tâm.",
   "stats": [
    {
     "year": "120",
     "text": "giường bệnh – quy mô điều trị nội trú"
    },
    {
     "year": "21.829,2 m²",
     "text": "tổng diện tích sàn sử dụng (khối chính 18 tầng)"
    },
    {
     "year": "298",
     "text": "nhân sự – 181 người hành nghề, 71 bác sĩ"
    },
    {
     "year": "3.420",
     "text": "kỹ thuật chuyên môn thuộc 25 chuyên khoa"
    },
    {
     "year": "20",
     "text": "khoa, phòng chức năng"
    },
    {
     "year": "04",
     "text": "xe cứu thương đạt chuẩn"
    }
   ],
   "partners": [
    "Bệnh viện Hữu nghị Việt Tiệp",
    "Bệnh viện Đa khoa Quốc tế Hải Phòng",
    "Bệnh viện Quốc tế Sản Nhi Hải Phòng",
    "Bệnh viện Mắt Hải Phòng",
    "Bệnh viện Sức khỏe Tâm thần Hải Phòng",
    "Trung tâm Cấp cứu 115 Hải Phòng"
   ],
   "chain": [
    "Bệnh viện Đa khoa Quốc tế Hải Phòng – cơ sở trọng điểm 23 tầng tại 124 Nguyễn Đức Cảnh",
    "Bệnh viện Quốc tế Sản Nhi Hải Phòng – chuyên sâu Sản – Phụ khoa và Nhi khoa",
    "Bệnh viện Đa khoa Quốc tế Hải Phòng – Vĩnh Bảo",
    "Bệnh viện Đa khoa Quốc tế An Lão"
   ],
   "legal": [
    {
     "year": "Giấy chứng nhận đăng ký hoạt động chi nhánh",
     "text": "Sở Tài chính TP. Hải Phòng · 17/06/2026"
    },
    {
     "year": "Giấy phép xây dựng công trình cấp II (18 tầng)",
     "text": "Sở Xây dựng TP. Hải Phòng · 09/06/2025"
    },
    {
     "year": "Thông báo nghiệm thu hoàn thành xây dựng công trình",
     "text": "Sở Xây dựng TP. Hải Phòng · 08/09/2026"
    },
    {
     "year": "Chấp thuận kết quả nghiệm thu về Phòng cháy chữa cháy",
     "text": "Phòng Cảnh sát PCCC&CNCH, Công an TP. Hải Phòng · 24/06/2026"
    },
    {
     "year": "Giấy phép môi trường và vận hành xử lý nước thải",
     "text": "UBND huyện An Lão · 29/04/2025"
    },
    {
     "year": "Giấy phép tiến hành công việc bức xạ (05 thiết bị X-quang)",
     "text": "Sở Khoa học và Công nghệ TP. Hải Phòng · 13/11/2026"
    }
   ]
  }
 ]
};
