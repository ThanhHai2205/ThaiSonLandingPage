/* Chuyên mục "Trải nghiệm" */
import { SITE, UP } from "../constants.js";
import { p } from "../helpers.js";

export default {
  id: "trai-nghiem",
  name: "Trải nghiệm",
  url: SITE + "/trai-nghiem/",
  lead: "Những trải nghiệm thú vị luôn cần những người bạn đồng hành tuyệt vời.",
  groups: [
    {
      name: "Ven đường",
      url: SITE + "/category/trainghiem/",
      desc: "Những miếng cà chua đỏ tươi, màu xanh nõn của rau ghém tô điểm cho miếng cá trắng ngần, đặt cạnh chén nước mắm có lát ớt đỏ ở giữa mâm càng khiến bữa ăn thêm ấm cúng.",
      posts: [
        p("Nơi bình yên giữa phố Hội", "/noi-binh-yen-giua-pho-hoi/", "2020/03/Nha-Dam-Thai-Son-–-Noi-Binh-Yen-Giua-Pho-Hoi-01.jpg", "Có một nơi vốn dĩ luôn yên bình như tách biệt khỏi những náo nhiệt của phố Hội với những luống rau xanh, lũy tre, con đò. Đó là làng rau Trà Quế, địa danh từng được nhật báo Le Fiago của Pháp đưa vào đầu danh sách 10 điểm không thể bỏ qua khi du lịch Việt Nam."),
        p("Xuân về miền sơn cước", "/xuan-ve-mien-son-cuoc/", "2020/01/Sua-Bap-Nep-Thai-Son-Xuan-Ve-Tren-Mien-Son-Cuoc-01.jpg", "Không rõ khi cố nhạc sĩ Văn Cao sáng tác “Thiên Thai”, rồi Tô Hải viết bài hát “Nụ cười sơn cước”, các ông đã có một mối tình nào thật sự vấn vương khiến hồn ông như tan chảy vào những ca từ tuyệt đẹp đó hay không. Nhưng chắc chắn khi Vũ Bằng viết nên tuyệt"),
        p("Rau rừng về phố", "/rau-rung-ve-pho/", "2018/06/Nha-Dam-Mu-Trom-Thai-Son_Rau-Rung-Ve-Pho_01.jpg", "Có lẽ chưa bao giờ cái thú hưởng thụ những cơn thống khoái của rau rừng lại dồi dào, dồn dập và phiêu linh đến thế. Ở miệt quê xa tận Gia Lai, Tây Ninh, những thứ rau rừng quê mùa, mộc mạc, xưng tên cả trăm lần vẫn khó nhớ, vậy mà lại chễm chệ ngự lên yến"),
        p("Gia vị trăm miền", "/gia-vi-tram-mien/", "2018/05/Nha-Dam-Thai-Son-Gia-Vi-Tram-Mien-01-1.jpg", "Dù không tới mức tôn sùng tới mức cuồng nhiệt như ở Mexico có hẳn những lễ hội ớt, nhưng tại Việt Nam, có nơi nào mà con người không dùng ớt trong bữa ăn. Từ địa đầu Móng Cái tới Mũi Cà Mau, nơi đâu con người cũng có thói quen nhấm nháp chút ớt khi"),
        p("Từ vùng chiêm trũng ngày xưa", "/tu-vung-chiem-trung-ngay-xua/", "2018/03/Sua-Bap-Thai-Son_Tu-Vung-Chiem-Trung-Ngay-Xua_01.jpg", "Hầu hết du khách khi đã tới Hà Nội thường chẳng thể bỏ qua chương trình đi xem rối nước, điều này quen thuộc tới mức giới hướng dẫn viên vẫn có câu cửa miệng nói chuyện với nhau: “Ăn tối rối nước”. Điều đó có nghĩa lịch trình của khách ngày hôm đó sẽ"),
        p("Hương sen Đồng Tháp", "/huong-sen-dong-thap/", "2018/03/Nha-Dam-Mu-Trom-Thai-Son_Huong-Sen-Dong-Thap_01.jpg", "Miền Tây có ai lạ gì hình ảnh những cánh đồng nước mênh mông nơi thì gieo lúa xạ, nơi mọc toàn cỏ năn cỏ lác, vùng nước lợ thì tràm, đước, bần mọc chen chúc không biết đâu là bờ. Những cánh đồng đã được nhà văn Nguyễn Ngọc Tư thổi hồn vào trang")
      ]
    },
    {
      name: "Nét xưa",
      url: SITE + "/category/trainghiem/netxua/",
      desc: "Chẳng cần tới những gì cầu kỳ như các món tiến Vua ngày xưa, cũng không phải nhất thiết là những mâm cao cỗ đầy, chính những món ăn chế biến từ sản vật quê nhà mới làm nên hồn phách Việt.",
      posts: [
        p("Đêm hội trăng rằm", "/dem-hoi-trang-ram/", "2019/09/banh-trung-thu-thuong-hieu-givral-a.jpg", "Là người lớn hay trẻ nhỏ, sống ở thành thị hay nông thôn, ai chẳng có những kỷ niệm tươi đẹp về rằm trung thu đầy thơ mộng. Đã từng có trong ký ức những đêm trăng sáng vằng vặc, người lớn sẽ truyền lại cho thế hệ con em những ấn tượng huyền diệu đó để tới"),
        p("Đôi đũa mộc mạc tình quê", "/doi-dua-trong-van-hoa-am-thuc-viet/", "2019/04/Sua-Bap-Thai-Son-–-Doi-Dua-Trong-Van-Hoa-Am-Thuc-Viet-01-2-1.jpg", "Đã là người Việt thì từ làng quê cho đến phố thị, có mấy ai lại chưa từng biết đến những đôi đũa tre mộc mạc, thân thương. Đôi đũa tre dường như đã trở thành nét đặc trưng của văn hóa Việt Nam bên cạnh chiếc nón lá bài thơ, tà áo dài duyên dáng hay món canh"),
        p("Đời đẹp tươi dưới nắng thu vàng", "/doi-dep-tuoi-duoi-nang-thu-vang/", "2018/10/Nha-Dam-Thai-Son-–-Doi-Dep-Tuoi-Duoi-Nang-Thu-Vang_01.jpg", "Trong các nhạc phẩm về mùa thu, có lẽ chỉ với bản nhạc Thu quyến rũ (Đoàn Chuẩn – Từ Linh) người ta mới thấy trọn vẹn vẻ đẹp của một mùa được mong chờ nhất trong năm, mùa của “trời đất kia ngả màu xanh lơ” để “dìu thế nhân dần vào chốn thiên thai”. Trong tiết"),
        p("Duyên dáng những vạt áo xưa", "/duyen-dang-nhung-vat-ao-xua/", "2018/10/Nha-Dam-Thai-Son-Duyen-Dang-Nhung-Vat-Ao-Xua-01.jpg", "Ngày nay thì chẳng còn gặp trên phố những vạt áo mớ ba mớ bảy, có chăng chỉ còn trong những chương trình biểu diễn ca múa nhạc truyền thống, những dáng áo thướt tha, vành nón quai thao tròn xoe đã đi vào thơ ca, in vào tâm hồn người Bắc qua hàng nghìn năm nay"),
        p("Nhanh tay thưởng thức lộc trời", "/nhanh-tay-thuong-thuc-loc-troi/", "2018/08/anh-bia-1620x800-logo-ben-phai-NHANH-TAY-TT-LOC-TROI-a.jpg", "Có phải vì có mối sống đâu đó ở gần mà sinh ra nấm mối hay không, cái này thì ít người dám chắc. Có vị nào đức cao vọng trọng, học thông viết thạo đã nói về loài vi khuẩn nào đó sống trong ruột con mối, vì loài vi khuẩn này tiết ra"),
        p("Thơm ngát hương quê", "/thom-ngat-huong-que/", "2018/06/Nha-Dam-Thai-Son-Thom-Ngat-Huong-Que-01.jpg", "Một trong các sản vật được coi là món thời trân mà người Hà Nội vẫn gửi tới bằng hữu phương xa là cốm, món quà vừa ngon lành, vừa có ý nghĩa tinh thần. Sở dĩ gọi là món thời trân – món trân quý của mùa, bởi xưa kia cốm chỉ xuất hiện"),
        p("Góc ấm trong nhà", "/goc-am-trong-nha/", "2018/02/P-124-a.jpg", "Trong mỗi căn nhà Việt Nam, nơi thiêng liêng nhất là gian thờ tự, bình an nhất là phòng ngủ và bếp là nơi ấm cúng nhất, lẽ ấy không bao giờ thay đổi dù cơ cấu tổ chức gia đình ngày nay đã khác xưa. Thật khó để bắt gặp trong đời sống hiện")
      ]
    },
    {
      name: "Làng nghề",
      url: SITE + "/category/trainghiem/langnghe/",
      desc: "Sau hàng trăm năm tồn tại và phát triển, hồn phách của làng gốm Phù Lãng vẫn đậm thắm như xưa, vẫn những vật dụng của đời thôn dã...",
      posts: [
        p("Rực rỡ sắc màu làng cổ", "/ruc-ro-sac-mau-lang-co-lang-lua-van-phuc/", "2023/01/cover-lua.jpg", "Đã tới Hà Nội, du khách nhất thiết không thể bỏ qua hành trình thăm làng lụa Vạn Phúc, bởi ngôi làng cổ này được công nhận là nơi khởi sinh của nghề dệt lụa trên cả nước. Người miền Nam xưa tự hào với lãnh Mỹ Á, dải đất miền Trung nắng nóng mưa nhiều hào hứng"),
        p("Nơi khởi lên cơn gió tình thương", "/noi-khoi-len-con-gio-tinh-thuong/", "2019/12/Nha-Dam-Thai-Son-–-Noi-Khoi-Len-Ngon-Gio-Tinh-Thuong-01.jpg", "Có ai trên đất nước này không từng biết tới những chiếc quạt tay, ngay cả trong thời hiện đại, khi mà máy lạnh ngự trị khắp nơi thì đâu đó, trên hẻm thành phố, trong làng mạc xa, trên những con thuyền bập bềnh sông nước vẫn thấp thoáng những chiếc quạt, vật"),
        p("Nơi đất nở thành hoa", "/noi-dat-no-thanh-hoa/", "2019/08/Sua-Bap-Nep-Thai-Son-Noi-Dat-No-Thanh-Hoa-01-1.jpg", "Cách thành phố Phan Rang 10 km về phía Nam trên quốc lộ 1, Bàu Trúc được mệnh danh làng nghề gốm cổ nhất Đông Nam Á, không chỉ bởi những sản phẩm thủ công độc đáo mà còn là một bảo tàng sống động về nền văn hóa Chăm Pa."),
        p("Làm nên tiếng vọng nghìn xưa", "/lam-nen-tieng-vong-nghin-xua/", "2018/09/Nha-Dam-Mu-Trom-Thai-Son-Lam-Nen-Tieng-Vong-Ngan-Xua-01.jpg", "Cùng với chiêng, khánh, trống có lẽ là nhạc cụ cổ xưa nhất của dân tộc. Lễ hội nào mà không vang tiếng trống. Buổi tế thần nào mà không có những bậc trưởng lão trang trọng gõ vào mặt trống để gửi lên bầu trời tiếng gọi thần linh. Đọc sử cũ người ta luôn thấy"),
        p("Nghệ nhân phường Đúc", "/nghe-nhan-phuong-duc/", "2018/03/Sua-Bap-Thai-Son-Nghe-Nhan-Phuong-Duc-03.jpg", "Cửu vị thần công, cửu đỉnh, vạc đồng Đại Nội… với tuổi đời đã hơn 2 – 3 thế kỷ tồn tại, là những kiệt tác trong kho tàng di sản của đất Huế xưa và cũng là Quốc Bảo Việt Nam hôm nay. Câu chuyện làm nên những tác phẩm danh tiếng ấy gắn"),
        p("Một làng nghề đẹp như cổ tích", "/mot-lang-nghe-dep-nhu-co-tich/", "2018/03/Sua-Bap-Nep-Thai-Son-Mot-Lang-Nghe-Dep-Nhu-Co-Tich-002.jpg", "Bên dòng sông Cầu thơ mộng, thuộc huyện Quế Võ, tỉnh Bắc Ninh, cách Hà Nội hơn một giờ xe chạy, làng gốm Phù Lãng đã từ lâu là điểm đến thú vị của giới nhiếp ảnh, họa sĩ, cũng là bối cảnh quen thuộc để các đạo diễn phim truyền hình, phim ca nhạc")
      ]
    },
    {
      name: "Du lịch",
      url: SITE + "/category/trainghiem/thai-son-foods/",
      desc: "",
      posts: [
        p("Phố núi cùng những mùa hoa", "/pho-nui-cung-nhung-mua-hoa/", "2021/01/Sua-Bap-Nep-Thai-Son-Pho-Nui-Cung-Nhung-Mua-Hoa-01.png", "Những mùa hoa đẹp giữa đất trời Cao Nguyên như nối tiếp nhau khoác cho Đà Lạt những chiếc áo hoa muôn màu, muôn vẻ suốt bốn mùa xuân, hạ, thu, đông. Dù tinh tế, sang trọng hay bình dị, đơn sơ, mỗi mùa hoa đều mang những nét đẹp rất riêng, độc đáo…"),
        p("Trong nắng miền cao, mùa vàng đã đến!", "/trong-nang-mien-cao-mua-vang-da-den/", "2020/09/Sua-Bap-Thai-Son-–-Trong-Nang-Mien-Cao-Mua-Vang-Da-Den-01-2.jpg", "Nói tới Hà Giang, người ta nhớ ngay tới cao nguyên đá, nơi đá trập trùng, đá bao bọc thân phận con người, rồi những cánh đồng hoa tam giác mạch rải rác bên sườn núi. Cảnh sắc đó là ở Đồng Văn, nhưng ít ai biết tới một vùng trời đất hoang sơ, một miền cao"),
        p("Thăm xứ hoa vàng với cỏ xanh", "/tham-xu-hoa-vang-voi-co-xanh/", "2020/09/Nha-Dam-Thai-Son-Tham-Xu-Hoa-Vang-Voi-Co-Xanh-01.jpg", "Nằm trên cung đường ven biển được đánh giá đẹp nhất Việt Nam, vùng đất Phú Yên được thiên nhiên ưu đãi với những cảnh quan hùng vĩ và danh thắng độc đáo. Thật thú vị khi không ít người ví von Phú Yên như hình ảnh thu nhỏ của non sông Việt Nam bởi sự đa dạng"),
        p("Về miền nắng gió thân thương", "/ve-mien-nang-gio-than-thuong/", "2020/03/Nha-Dam-Thai-Son-–-Ve-Mien-Nang-Gio-Than-Thuong-01.jpg", "Quảng Bình không chỉ được biết đến với hệ thống hang động kỳ vĩ mà còn nhiều điểm đến khác không kém phần thú vị, thích hợp cho những hành trình chinh phục thử thách, trải nghiệm cùng thiên nhiên. Thời điểm lý tưởng để đến với vùng đất này thường từ tháng 4"),
        p("Lên non thử thách sức mình", "/len-non-thu-thach-suc-minh/", "2019/08/Sua-Bap-Thai-Son-Len-Non-Thu-Thach-Suc-Minh-01-1.jpg", "Với địa hình đa dạng cùng khí hậu khác biệt, con đường nối liền giữa vùng đất cao nguyên và duyên hải miền Trung được mệnh danh cung đường trekking (loại hình thể thao đi bộ đường dài) đẹp nhất Việt Nam. Lúc ban đầu đây vốn là con đường mòn đi lại của người"),
        p("Chu du đỉnh Chiêu Lầu Thi", "/chu-du-dinh-chieu-lau-thi/", "2019/06/Sua-Bap-Thai-Son-Ha-Giang-Chu-Du-Tren-Dinh-Chieu-Lau-Thi_04.jpg", "Một đỉnh Chiêu Lầu Thi mây mù che phủ, một dòng Nho Quế như dải lụa dệt vào không gian, một vùng đá ngát hoa ở Đồng Văn với những Đào, Mận, Mơ hay Tam giác mạch mỗi mùa đua chen nở"),
        p("Rong chơi trên đất Bắc", "/rong-choi-tren-dat-bac/", "2019/06/Sua-Bap-Thai-Son-Rong-Choi-Tren-Dat-Bac-01.jpg", "Chỉ cách Hà Nội chưa đầy một giờ xe chạy nhưng Bắc Ninh vẫn còn giữ gần như nguyên vẹn những nếp xưa ngày cũ. Chả phải vô cớ mà miền đất này còn có cái tên đầy kiêu hãnh Kinh Bắc. Xưa đây là nơi từng hiện hữu thành Luy Lâu, là thủ phủ"),
        p("Về miền đất võ, trời văn", "/ve-mien-dat-vo-troi-van/", "2019/05/Sua-Bap-Thai-Son-Ve-dat-vo-troi-van-1.jpg", "Bình Định là một trong những cái nôi của võ cổ truyền Việt Nam nên được mệnh danh là miền đất võ. Có thể nói thời Tây Sơn là giai đoạn hưng thịnh và phát triển rực rỡ nhất của võ cổ truyền Bình Định, gắn liền với tên tuổi các thủ lĩnh phong trào"),
        p("Nào cùng lên đường", "/nao-cung-len-duong/", "2019/01/Nha-Dam-Thai-Son-Nao-Cung-Len-Duong-01.jpg", "Không biết tự khi nào, hai chữ “đi phượt” bỗng hóa thành một từ bao hàm nhiều ý nghĩa, đặc biệt hấp dẫn giới trẻ Việt Nam. Đi cùng bạn bè thân, lên facebook kêu gọi thành viên cho một chuyến đi, những hình thái kết bạn để lên đường ngày nay đã trở nên"),
        p("Lên núi vào hang", "/len-nui-vao-hang/", "2018/07/Nha-Dam-Thai-Son-Len-Nui-Vao-Hang-01.jpg", "Một cánh rừng, một rặng núi, một dòng sông, và cả chuỗi hang động đầy bí ẩn… miền hoang vu, xa xôi ấy tận Minh Hoá, Quảng Bình, đang là điểm hẹn hấp dẫn cho người yêu thiên nhiên, ưa khám phá. Từ Phong Nha ngược lên hướng Tây Bắc khoảng 70km với hơn một"),
        p("Thử thách trên xứ ngàn hoa", "/thu-thach-tren-xu-ngan-hoa/", "2018/03/Nha-Dam-Thai-Son_Thu-Thach-Tren-Xu-Ngan-Hoa_01-1.jpg", "Đà Lạt đâu chỉ là nơi tìm về của những người yêu hoa, cũng không chỉ là điểm đến của những trái tim lãng mạn. Từ nhiều năm nay, giới du lịch mạo hiểm trên thế giới vẫn tới đây để được sống trong khung cảnh núi rừng hùng vĩ, trải nghiệm các bộ môn")
      ]
    }
  ]
};
