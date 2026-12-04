/* Chuyên mục "Lối sống" */
import { SITE, UP } from "../constants.js";
import { p } from "../helpers.js";

export default {
  id: "loi-song",
  name: "Lối sống",
  url: SITE + "/loi-song/",
  lead: "",
  groups: [
    {
      name: "Cơm nhà",
      url: SITE + "/category/loisong/comnha/",
      desc: "Món ngon quê Việt từ ngàn đời nay luôn hướng tới nét hài hòa, từ cân bằng nóng lạnh của gia vị khi phối cùng nguyên liệu cho tới sự phong phú của món ăn.",
      posts: [
        p("Đặc sắc ẩm thực chay", "/dac-sac-am-thuc-chay/", "2020/04/Mon-Ngon-Que-Viet-–-Dac-Sac-Am-Thuc-Chay-01.png", "Rải rác trên phố phường Sài Gòn và các thành phố khác, thỉnh thoảng ta lại bắt gặp những tiệm cơm chay. Dù lớn dù nhỏ, gần chùa hay trong cụm dân cư, những tiệm cơm chay thường gợi nên cảm xúc nhẹ nhàng, bởi trong đó tất nhiên các món đều thuần rau củ và từ"),
        p("Hạt gạo làng ta", "/hat-gao-lang-ta/", "2019/12/Sua-Gao-Lut-Mekong-Xanh-Hat-Gao-Lang-Ta-04-1.jpg", "Ai lớn lên mà không nhớ tới câu thơ đẹp như đồng dao của Trần Đăng Khoa: “Hạt gạo làng ta, có vị phù sa của sông Kinh Thầy…”. Những câu đồng dao đẹp như cổ tích đó đã vụt đưa ông trở thành nhà thơ sáng giá nhất trong những năm đất nước còn chìm trong lửa đạn,"),
        p("Đậm đà vị mắm quê hương", "/nho-huong-mam-nhi-da-long-bang-khuang/", "2019/04/Sua-Bap-Nep-Thai-Son-Huong-Mam-Nhi-Da-Long-Bang-Khuan-02.jpg", "Từ xa xưa, nước mắm đã được biết đến như một món ăn quan trọng, không thể thiếu từ những buổi yến tiệc của vua quan chốn cung đình cho đến những bữa cơm rau dân dã. Cuốn sách đầu tiên đề cập đến nước mắm, có lẽ là cuốn Đại Việt sử ký toàn thư, với nội dung"),
        p("Sợi bún ngon, thắm tình quê Việt", "/soi-bun-ngon-tham-tinh-que-viet/", "2019/04/Sua-Bap-Thai-Son-Soi-Bun-Ngon-Tham-Tinh-Que-Viet-01.jpg", "Để làm ra những sợi bún ngon, trắng ngần là cả một nghệ thuật bởi nhiều công đoạn khác nhau luôn đòi hỏi sự khéo léo, kiên nhẫn từ việc chọn gạo, ngâm, xay cho đến ủ bột, lọc bỏ nước chua rồi vắt, trụng, hong khô từng con bún. Chung một cái tên, ấy vậy mà"),
        p("Hương xưa ngày cũ", "/huong-xua-ngay-cu/", "2019/01/Sua-Bap-Nep-Thai-Son-Huong-Xua-Ngay-Cu-01.jpg", "Đành rằng kỷ niệm xưa bao giờ cũng đẹp, nhưng có lúc nào lòng người bỗng chợt nhận ra trong đời mình đã để lại phía sau biết bao điều thân thương. Không cứ gì người lớn tuổi đã trải qua nhiều thập kỷ đổi thay, ngay cả người trẻ bây giờ khi nhìn lại"),
        p("Mâm cơm miền sơn cước", "/mam-com-mien-son-cuoc/", "2018/12/Sua-Bap-Thai-Son-Mam-Com-Mien-Son-Cuoc-01-1.jpg", "Trên những cung đường du ngoạn, khi lên rừng, khi xuống biển, có lúc nào những khách lãng du chợt thấy mình đang lạc tới một bản làng miền cao nơi xa khuất phố phường. Dù ở miền nào, Đông Bắc hay Tây Bắc, dù trên cao nguyên trung phần hay giữa một khoảnh rừng"),
        p("Thương sợi muống xanh", "/thuong-soi-muong-xanh/", "2018/12/2-a.jpg", "Nói gì thì nói, chắc hẳn trên cả đất nước thân yêu này, quen thuộc vào bậc nhất của các bữa cơm nhà, dù gia cảnh giàu hay nghèo, sang cả hoặc bần hàn vẫn là rau muống. Thứ rau thật lạ, mọc cả trên đất và dưới nước, chẳng biết xuất hiện từ bao"),
        p("Vị chua thanh mát cho ngày vui", "/vi-chua-thanh-mat-cho-ngay-vui/", "2018/12/Sua-Bap-Nep-Thai-Son-Vi-Chua-Thanh-Mat-Cho-Ngay-Vui-02.jpg", "Một trong các đặc trưng nổi bật của những bữa cơm Việt là món canh. Mùa nào thức ấy, người xưa để lại cho hậu thế một kho tàng ẩm thực phong phú, chỉ dùng nguyên liệu quanh vùng để sáng tạo ra những món canh ngon lành, thơm mát. Những buổi trưa hè nóng")
      ]
    },
    {
      name: "Nét dân dã",
      url: SITE + "/category/loisong/",
      desc: "Từng bước chân trên thảm lá vàng để nghe tiếng lao xao, gợi cảm giác như đang được bước chân vào miền cổ tích, ghi dấu thêm một mùa sấu rụng đầy kỷ niệm.",
      posts: [
        p("Hương quê vương vấn níu chân ai", "/huong-que-vuong-van-niu-chan-ai/", "2026/07/Bia-web-1600x800-1.png", "Thời gian hình như ngày càng chảy nhanh hơn và thời cuộc thì cứ biến đổi từng giờ, từng phút. Bạn có nghĩ vậy không khi mỗi ngày hòa vào dòng người hối hả trên đường, lúc nào cũng thấy sự đổi thay của nơi mình sống và làm việc. Những con đường buôn bán"),
        p("Vị ngon thanh mát từ thiên nhiên", "/vi-ngon-thanh-mat-tu-thien-nhien/", "2022/04/nha-dam-thanh-mat-giai-nhiet-ngay-he-tot-cho-suc-khoe-1.jpg", "Nha Đam là một loại cây dân dã, dễ trồng nhưng lại chứa nhiều thành phần có lợi cho sức khỏe. Cho đến hôm nay nhân loại vẫn không ngừng nghiên cứu, khám phá tác dụng của thứ cây này trong nhiều lĩnh vực như dược liệu, mỹ phẩm, ẩm thực…"),
        p("Ngọt ngào cây trái miền Tây", "/ngot-ngao-cay-trai-mien-tay/", "2021/05/Sua-Bap-Nep-Thai-Son-Ngot-Ngao-Cay-Trai-Mien-Tay-01.png", "Trái ngon, quả ngọt ở miền Tây lúc nào cũng có. Tuy nhiên từ cuối tháng 5 cho đến tháng 9 mới là thời điểm chín rộ của nhiều loại cây ăn trái như lời hẹn ước với du khách gần xa:"),
        p("Hương sen đất Việt", "/huong-sen-dat-viet/", "2019/12/03.jpg", "Được sinh ra và lớn lên trên dải đất Việt, mấy ai lại không biết đến Sen. Một loài hoa tuy bình dị, đơn sơ nhưng luôn ẩn chứa một vẻ đẹp thanh cao, thuần khiết. Dưới cái nắng hè chói chan đến cháy bỏng vậy mà Sen vẫn vươn mình lớn nhanh với những chiếc lá non"),
        p("Xanh lũy tre làng", "/xanh-luy-tre-lang/", "2019/10/Nha-Dam-Mu-Trom-Thai-Son-Xanh-Luy-Tre-Lang-02.jpg", "Từ Nam chí Bắc, đâu đâu cũng có bóng dáng những lũy tre xanh tươi suốt bốn mùa. Nơi vùng cao, tre trúc bạt ngàn trên núi đồi, đèo dốc. Miệt đồng bằng luôn có những lũy tre nơi đầu làng, dọc theo triền đê gìn giữ đất đai, bảo vệ thôn xóm. Bao đời"),
        p("Niềm vui ngày mùa", "/niem-vui-ngay-mua/", "2019/07/Sua-Bap-Thai-Son-Mon-Ngon-Que-Viet-03.jpg", "Niềm vui ngày mùa luôn là những ký ức đẹp khi người nông dân thu hoạch những trái bắp căng tròn, chắc mẩy sau những ngày tháng nhọc công vun xới. Đó còn là câu chuyện lý thú về hành trình của những hạt bắp đầu tiên đến được nước Nam cách đây hơn 400"),
        p("Ấm no những hạt ngọc trời", "/am-no-nhung-hat-ngoc-troi/", "2019/06/Sua-Bap-Thai-Son-Am-No-Nhung-Hat-Ngoc-Troi-03.jpg", "Có lẽ không gì gần gũi với người Việt hơn hình ảnh chén cơm, hạt gạo. Gắn bó đến mức khi nói đến bữa ăn thì quen miệng gọi là bữa cơm. Thật là vậy, chỉ trừ những ngày đám tiệc, còn lại quanh năm suốt tháng dù có đi đâu, làm gì cũng không"),
        p("Nồng nàn hương nắng phương Nam", "/nong-nan-huong-nang-phuong-nam/", "2019/03/Sua-Bap-Thai-Son-–-Nong-Nan-Huong-Nang-Phuong-Nam-01-1-1.jpg", "Chỉ có thể dùng một câu để miêu tả về những ngày đầu năm nơi “dưới sông cá lội trên trời chim bay” này, đó là: “Trời đất ơi, vui quá xá!”. Mà không vui sao được khi Tết đến Xuân về, nhà nhà lại rục rịch chuẩn bị đồ ăn, đồ cúng, trang hoàng"),
        p("Nét duyên thầm kín", "/net-duyen-tham-kin/", "2018/12/Sua-Bap-Thai-Son-–-Net-Duyen-Tham-Kin-01a.jpg", "Nói về vẻ đẹp của người phụ nữ Việt Nam, tất nhiên ai cũng sẽ nghĩ ngay tới tà áo dài thướt tha và vành nón lá dịu dàng. Nón, vật dụng bất ly thân của người phụ nữ xưa, ngày nay đã phần nào vắng bóng khỏi đời sống chốn phồn hoa nhưng vẫn"),
        p("Hương sắc quê nhà", "/huong-sac-que-nha/", "2018/06/Bia-web-1600x800-6.png", "Khi cánh đồng cuối năm chỉ còn những gốc rạ đứng trong gió bấc, khi lòng người xa quê đã trào nên nỗi thắc thỏm ngóng chờ, thì cũng là lúc dưới các mái nhà của vùng nông thôn đã thấy rậm rịch âm thanh đặc trưng của ngày Tết. Đây là khoảng thời gian"),
        p("Nhớ lắm sấu ơi", "/nho-lam-sau-oi/", "2018/05/Mon-Ngon-Que-Viet-Nho-Lam-Sau-Oi-01-1.jpg", "Cái lạnh tê tái của mùa đông khắc nghiệt đang tràn về Hà Nội, cũng có nghĩa là đến giờ khắc chia tay thêm một mùa Sấu chín. Hiếm thứ trái cây nào ở Việt Nam lại có khả năng… gợi tình như Sấu. Thứ quả chua lét, tròn lẳn như viên bi, vẻ chẳng"),
        p("Nếm quà biển khơi", "/nem-qua-bien-khoi/", "2018/03/Nha-Dam-Mu-Trom-Thai-Son-Nem-Qua-Bien-Khoi-01.jpg", "Đi du lịch thì biển vẫn là lựa chọn hàng đầu của mùa hè và trên khắp cả nước này đâu chẳng có những bờ cát đẹp. Đất nước từ Bắc tới Nam mỗi mùa hè lại chứng kiến hàng triệu du khách tìm về các bờ biển cát trắng để vẫy vùng trong sóng")
      ]
    },
    {
      name: "Xu hướng",
      url: SITE + "/category/loisong/",
      desc: "",
      posts: [
        p("Ngon mãi món quà quê", "/ngon-mai-mon-qua-que/", "2026/07/1920x909-TRANG-CHU-TSG-1-1.png", "Bạn có thấy lòng mình dịu lại khi bắt gặp hình ảnh một đóa sen đá tỏa cánh tròn đều trên góc bàn làm việc, giữa văn phòng máy lạnh bọc kính? Trong tầng lớp bê tông đô thị, đôi khi chỉ một nhánh cây cảnh, một đóa hoa nhỏ cũng khiến tâm trí được mềm đi đôi chút,"),
        p("Ngọt lắm tình quê", "/ngot-lam-tinh-que/", "2026/04/ANH-BAI-VIET.png", "Mỗi khi mùa hè đến, những cơn gió nóng bắt đầu thổi qua phố thị khiến lòng người dù sống ở đâu đôi khi cũng chợt thấy nao nao. Người thành phố, kẻ miền quê, cuộc sống dù có khác nhau ra sao nhưng mỗi khi nghe tiếng ve ngân hay thấy nắng chang chang trên tán"),
        p("Cùng cỏ hoa thay màu áo mới", "/cung-co-hoa-thay-mau-ao-moi/", "2026/02/anh-2-2.png", "Khi những tờ lịch cuối cùng dần khẽ rơi, lòng người Việt lại thấy rộn ràng nao nức chờ mong. Dù biết rõ vòng thời gian của năm cứ đều đặn 365 ngày lặp lại, nhưng đã sinh sống trên dải đất này, ai chẳng mong ngóng Tết về. Bởi không chỉ là một dấu mốc thời gian"),
        p("Ngọt ngào như lòng mẹ thiên nhiên", "/ngot-ngao-nhu-long-me-thien-nhien/", "2026/01/08.png", "Tình mẹ thương con chắc hẳn là điều huyền diệu nhất thế gian. Có ai không đau đáu nỗi lòng cho những đứa con mình rứt ruột đẻ ra, có bà mẹ nào mà không dõi theo từng bước chân trẻ đi dù xa xôi tới góc bể chân trời hay vẫn sống cận kề sớm trưa. Có thể sau hàng"),
        p("Xuân đoàn viên, Tết sum vầy", "/xuan-doan-vien-tet-sum-vay/", "2022/01/Mon-Ngon-Que-Viet-–-Xuan-Doan-Vien-Tet-Sum-Vay.jpg", "Từ bao đời nay, trong tâm thức người Việt, Tết Nguyên đán luôn là niềm mong đợi, là thời gian thích hợp trong năm để mọi người quay về với gia đình để cùng sum họp, đoàn viên…"),
        p("Sắc xuân tươi thắm ba miền", "/sac-xuan-tuoi-tham-3-mien/", "2020/01/Sua-Bap-Thai-Son-Sac-Xuan-Tuoi-Tham-Ba-Mien-02.jpg", "Tết Nguyên Đán luôn là lễ hội lớn và quan trọng nhất trong năm đối với người Việt. Chính những khác biệt về khí hậu, thổ nhưỡng lẫn phong tục tập quán ở từng vùng miền đã làm nên những nét văn hóa độc đáo khắp nơi mỗi độ Xuân về. Tết trên đất Bắc"),
        p("Bóng cờ ngũ sắc đón xuân sang", "/bong-co-ngu-sac-don-xuan-sang/", "2019/02/Sua-Bap-Thai-Son-–-Bong-Co-Ngu-Sac-Don-Xuan-Sang-01-1.jpg", "Những ngày Tết dù đã qua nhanh, cuộc sống lại vào guồng quay đều đặn như thường có, nhưng dư âm Tết, hương vị của mùa xuân sẽ còn lại lâu lắm với mỗi gia đình. Sau Tết là khoảng thời gian nô nức nhất của năm, bởi đây là thời gian người ta dành"),
        p("Trở về với giá trị thuần khiết", "/tro-ve-voi-gia-tri-thuan-khiet/", "2019/01/Bia-web-1600x800-4.png", "Dường như các dân tộc trên thế giới đều có những câu chuyện cổ tích mang giá trị nhân bản, hướng lòng người trở về với cội nguồn sâu thẳm, khám phá lại vẻ đẹp và giá trị của những điều tưởng như quá đỗi giản đơn. Nhất là trong đời sống ẩm thực, lĩnh"),
        p("Ra đi muôn nẻo đón xuân về", "/ra-di-muon-neo-don-xuan-ve/", "2019/01/Sua-Bap-Thai-Son-Ra-Di-Muon-Neo-Don-Xuan-Ve-02.jpg", "Không biết từ bao giờ mà trong đời sống người Việt có một tục lệ thật đẹp: du xuân. Khi những đóa hoa đào, hoa mai cùng hé nụ chào đón ánh nắng mùa xuân, khi trên các nẻo đường nồng nàn mùi khói hương lan tỏa thì cũng là lúc các gia đình, bạn"),
        p("Tìm vui một chốn quê", "/tim-vui-mot-chon-que/", "2018/07/Sua-Bap-Nep-Thai-Son-Tim-Vui-Mot-Chon-Que-01.jpg", "Từ thị thành, cuối tuần lặn lội miệt quê xa, không chỉ là một chuyến đi chơi mà còn là du hành về cả khung trời thơ mơ ước. Hái cọng rau dại ven đường, đuổi con gà mái bở hơi tai, ra đìa tát cá, với tay hái trái chuối chín cây… toàn những"),
        p("Rủ nhau đi câu tôm", "/ru-nhau-di-cau-tom/", "2018/06/1-XH-Ru-Nhau-Di-Cau-Tom-1-A-.jpg", "Cái phao bé tẹo đang lấp lửng bỗng chao nhẹ, lắc lư vài nhịp rồi hụt khỏi mặt nước, cần thủ mỉm cười khoái trá, ngóc cần câu, gẩy cổ tay nhẹ tựa cú bạt phải môn bóng bàn, lại thêm một chú tôm càng xanh vào rọ. Không cầu kỳ, phức tạp như câu")
      ]
    }
  ]
};
