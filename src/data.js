/* Nội dung lấy nguyên văn từ https://thaisonfoods.vn — ảnh dùng trực tiếp từ máy chủ thaisonfoods.vn */
import DATES from "./post-dates.js";

const SITE = "https://thaisonfoods.vn";
const UP = SITE + "/wp-content/uploads/";

/* Ảnh bài lấy từ máy (src/assets) thay cho ảnh trên thaisonfoods.vn */
const LOCAL_IMG = {
  "ngon-mai-mon-qua-que": new URL("./assets/HomePage/web/sp13.jpg", import.meta.url).href,
};

function p(title, slug, img, excerpt) {
  const id = slug.split("/").filter(Boolean).join("/");
  return { title, slug: id, url: `#/bai/${id}`, src: SITE + slug, img: LOCAL_IMG[id] || UP + img, localImg: LOCAL_IMG[id], excerpt, date: DATES[id] || "" };
}

const TS = {
    shop: "https://shop.thaisonfoods.vn/",
    products: {
      "loi-song": {
        slides: [
          /* Ảnh slider lấy từ máy (src/assets) thay cho ảnh trên thaisonfoods.vn */
          { img: new URL("./assets/HomePage/03/ảnh 2.png", import.meta.url).href, url: "#/bai/cung-co-hoa-thay-mau-ao-moi", alt: "Cùng cỏ hoa thay màu áo mới" },
          { img: new URL("./assets/LoiSong/sl-hs.jpg", import.meta.url).href, url: "#/bai/huong-sen-dat-viet", alt: "Hương sen đất Việt" }
        ],
        w: 1620, h: 800, tone: ["#E98DA8", "#8CC152"]
      },
      /* Đầu mục Món ngon quê Việt: Sữa Bắp Nếp (ảnh riêng trong src/assets/images) */
      "mon-ngon-que-viet": { img: new URL("./assets/images/sua-bap-nep-1100x440.jpg", import.meta.url).href, alt: "Sữa Bắp Nếp Thái Sơn", url: "https://shop.thaisonfoods.vn/", w: 1100, h: 440, tone: ["#F2C230", "#8CC63F"] },
      /* Đầu trang chuyên mục Trải nghiệm: video YouTube */
      "trai-nghiem": { video: "Pv2ftquzcp0", alt: "Video Thái Sơn", w: 16, h: 9, tone: ["#F2B544", "#7CC242"] },
      /* Cuối mục Trải nghiệm: Sữa Hạt Sen (ảnh riêng trong src/assets/images) */
      "yoo": { img: new URL("./assets/images/sua-hat-sen-1100x440.jpg", import.meta.url).href, alt: "Sữa Hạt Sen Thái Sơn", url: "https://shop.thaisonfoods.vn/", w: 1100, h: 440, tone: ["#7CC242", "#E98DA8"] }
    },
    logo: UP + "2018/12/logo_Th%E1%BB%B1c-ph%E1%BA%A9m-Th%C3%A1i-S%C6%A1n-_01.png",
    heroes: {
      /* Đồng lúa vàng, ảnh gốc 2000×988 nét hơn (bài "Nơi bình yên giữa phố Hội") */
      field: UP + "2020/03/Nha-Dam-Thai-Son-–-Noi-Binh-Yen-Giua-Pho-Hoi-01.jpg",
      food: UP + "2022/05/bunchahanoi-2.jpg",
      road: UP + "2021/01/Sua-Bap-Nep-Thai-Son-Pho-Nui-Cung-Nhung-Mua-Hoa-01.png",
      travel: UP + "2026/02/Banner-trai-nghiem.jpg"
    },
    intro: "Đất nước mến yêu là nơi hiện hữu muôn ngàn giá trị tinh túy của nền ẩm thực cổ truyền. Cùng bạn khám phá những vẻ đẹp thuần khiết đó, Thái Sơn mong chia sẻ niềm hạnh phúc đích thực đến mọi gia đình Việt Nam.",
    connect: "Thái Sơn mong muốn chia sẻ những trải nghiệm và đó là cách chúng tôi muốn bạn cùng đi qua những nẻo đường trên quê hương Việt Nam xinh đẹp. Hãy đến, bạn sẽ hiểu được những định hướng và sản phẩm của chúng tôi.",
    contact: {
      address: "2C Phổ Quang, Phường Tân Sơn Hòa, TP. Hồ Chí Minh",
      email: "sbnts.htkd@tsf.com.vn",
      hotline: "19006725",
      policy: "#/chinh-sach"
    },
    social: {
      facebook: "https://www.facebook.com/suabapnepthaison",
      instagram: "https://instagram.com/suabapnepthaison",
      pinterest: "https://www.pinterest.com/suabapnepthaison/",
      youtube: "https://www.youtube.com/channel/UCiyHE1-nGSmHRaFb-OgZfMA"
    },

    sections: [
      {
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
      },
      {
        id: "mon-ngon-que-viet",
        name: "Món ngon quê Việt",
        url: SITE + "/mon-ngon-que-viet/",
        lead: "",
        groups: [
          {
            name: "Miền Bắc",
            url: SITE + "/category/monngonqueviet/mienbac/",
            desc: "Mỗi món ăn, từng phần, từng miếng cứ hòa quyện vào nhau, nâng đỡ nhau như chính bản giao hòa của trời đất, thơm ngát như làn gió thổi nhẹ qua cánh đồng nồng nàn hương lúa nếp, dịu ngọt như ánh trăng rằm soi xuống mặt nước giếng khơi…",
            posts: [
              p("Liệu ai đó có thể cầm lòng?", "/lieu-ai-do-co-cam-long/", "2022/05/bunchahanoi-2.jpg", "Trên những đường phố quen thuộc, có một điều dường như hơi sai so với tiêu chuẩn sống hiện đại nhưng chẳng ai phàn nàn, thậm chí còn thích thú, đó là làn khói thơm nức tỏa ra từ những chiếc bếp than kê bên vỉa hè. Rất khác với làn khói xe ngột ngạt, khác với"),
              p("Món ngon giữa chốn Hà Thành", "/mon-ngon-giua-chon-ha-thanh/", "2019/05/Mon-Ngon-Giua-Chon-Ha-Thanh-Mon-Ngon-Que-Viet-001.jpg", "Vốn dĩ là một món ngon có tiếng từ xưa, thưởng thức bánh cuốn Thanh Trì không chỉ là thói quen ẩm thực với người Hà Nội mà còn phổ biến ngay cả với du khách gần xa mỗi dịp ghé qua:"),
              p("Món ngon ngày Tết", "/mon-ngon-ngay-tet/", "2019/01/Sua-Bap-Nep-Thai-Son-Mon-Ngon-Ngay-Tet-001-1.jpg", "Trong suốt những ngày dài đằng đẵng của đời người, Tết chắc chắn là khoảng thời gian được mong chờ nhất và cũng để hồi tưởng nhiều nhất. Khi vòng quay của trời đất dần chạm tới khoảnh khắc giao thừa để chuyển tiếp giữa Đông và Xuân, khi tờ lịch mỏng manh báo"),
              p("Món ăn huyền thoại", "/mon-an-huyen-thoai/", "2018/10/Sua-Bap-Thai-Son_Mon-Ngon-Que-Viet_01-2.jpg", "Chắc chắn rồi, chỉ có phở mới xứng được gọi là quốc hồn quốc túy, là món ăn đã vượt khỏi phạm trù ẩm thực thông thường để trở thành một định nghĩa về văn hóa, tinh thần. Khởi sinh từ đâu ít ai dám chắc, có lẽ là từ Nam Định vào thế kỷ 19, cũng có nhà"),
              p("Hương thanh cho ngày thêm mát", "/huong-thanh-cho-ngay-them-mat/", "2018/06/Sua-Bap-Nep-Thai-Son_Huong-Thanh-Cho-Ngay-Them-Mat_01-4.jpg", "Từ xa xưa đã có một mặc định trong cộng đồng, đó là đậu phụ chỉ dành cho các gia đình thích món ăn thanh đạm. So với thịt cá, tôm ghẹ thì lẽ dĩ nhiên là như thế, nhưng thực tế trong bữa ăn hàng ngày của người Bắc, có khi nào vắng món"),
              p("Ngọt bùi như tình mẹ", "/ngot-bui-nhu-tinh-me/", "2018/03/Nha-Dam-Thai-Son-Ngot-Bui-Nhu-Tinh-Me-01-2.jpg", "Xưa cố nhà văn Vũ Bằng đã từng làm xao xuyến hàng triệu trái tim khi biên những dòng văn tuyệt hay trong cuốn Món lạ miền Nam. Trong đó, người tha hương nhận thấy tấm lòng thơm thảo của người vợ tảo tần nấu cho chồng tô canh cá Hầu mong người thương có"),
              p("Hạt nếp dẻo thơm", "/hat-nep-deo-thom/", "2018/03/Bia-web-1600x800-8.png", "Đã lớn lên ở miền Bắc hay đã có dịp dạo chơi đất Bắc, có mấy ai không từng thấy lòng mình rung động nhẹ nhàng khi cầm trên tay nắm xôi nếp dẻo thơm? Nhất là ngày xưa, khi những quán phở, bún… chưa nhiều như bây giờ thì xôi nếp là món ăn")
            ]
          },
          {
            name: "Miền Trung",
            url: SITE + "/category/monngonqueviet/mientrung/",
            desc: "Ẩm thực Huế, chỉ ba từ ấy thôi mà gợi nên biết bao liên tưởng. Cố Đô, thành phố mộng mơ, nơi đó có những món ăn có gốc gác từ cung đình truyền ra dân gian, cũng có những món thuần túy đời thường nhưng đã nếm một lần chẳng thể nào quên.",
            posts: [
              p("Bún chả cá Quy Nhơn", "/bun-cha-ca-quy-nhon/", "2021/11/Mon-Ngon-Que-Viet-Bun-Cha-Ca-Quy-Nhon-01.jpg", "Quy Nhơn tuy không sầm uất như nhiều thành phố biển khác nhưng lại luôn thu hút du khách gần xa bởi vẻ đẹp bình dị, tự nhiên cùng nhiều đặc sản nổi tiếng như: nem, tré chợ Huyện, rượu Bàu Đá, bánh tráng nước cốt dừa, bánh ít lá gai… và đặc biệt là bún chả cá"),
              p("Hương Tết miền thương", "/huong-tet-mien-thuong/", "2020/01/Mon-Ngon-Que-Viet-–-Huong-Tet-Mien-Thuong-01.jpg", "Khi làn gió lạnh mùa đông đã ngừng thổi qua Kỳ Đài và dòng sông Hương bừng lên màu xanh ngắt dưới nắng mùa xuân, cũng là lúc người Huế dâng lên ban thờ cúng kính Trời Đất, tổ tiên những món ăn được chuẩn bị cả tháng trời trước Tết. Trước là dâng cúng, sau là"),
              p("Ẩm thực xứ Huế", "/am-thuc-xu-hue/", "2019/11/Mon-Ngon-Que-Viet-Am-Thuc-Xu-Hue-01-1-1.png", "Từng trải qua mấy trăm là trung tâm của Đàng Trong thời các chúa Nguyễn, đến thế kỷ 19, Huế trở thành kinh đô nước Việt trong một thời gian dài, là nơi quy tụ biết những tầng lớp quý tộc, thượng lưu, quan lại, nho sĩ…Vì lẽ đó ẩm thực nơi đây không chỉ được"),
              p("Món ngon xứ Quảng", "/mon-ngon-xu-quang/", "2019/02/Mon-Ngon-Que-Viet-Mon-Ngon-Xu-Quang-01.jpg", "Đến miền nắng cháy mưa nhiều, vùng đất của rượu hồng đào sóng sánh trong thi ca có biết bao điều khiến bước chân khách lãng du ngập ngừng không muốn quay về. Có phải chăng chỉ vì cảnh sắc nên thơ hay vì nụ cười của em gái xứ Quảng tươi như nắng sớm sau vành"),
              p("Sợi nhớ sợi thương", "/soi-nho-soi-thuong/", "2018/03/Sua-Bap-Nep-Thai-Son-Soi-Nho-Soi-Thuong-02-1.jpg", "Giữa trăm ngàn món ngon quê Việt, thật khó để bình bầu ra một món gì có thể coi là tiêu biểu cho vùng miền, bởi dù ở Hà Nội người ta chuộng và tôn thờ phở bò thì vẫn hiện hữu hàng trăm món tương đồng, nào bún thang, bún riêu cua, miến gà,"),
              p("Hạt muối huyền thoại", "/hat-muoi-huyen-thoai/", "2018/03/Sua-bap-thai-son-hat-muoi-huyen-thoai-2.jpg", "Giới yêu văn và thích tìm hiểu văn hóa tới giờ vẫn còn kể cho nhau lại một tích, không rõ thật hay hư cấu, đó là lúc còn nhỏ, cố nhà văn Nguyễn Tuân đã từng được ông cụ thân sinh dẫn vào Huế thăm một người phụ nữ. Nhà hết tiền, người đàn"),
              p("Hương sắc Cố đô", "/huong-sac-co-do/", "2018/02/Mon-Ngon-Que-Viet-Huong-Sac-Co-Do-01.jpg", "Ẩm thực Huế, chỉ ba từ ấy thôi mà gợi nên biết bao liên tưởng. Cố Đô, thành phố mộng mơ, nơi đó có những món ăn có gốc gác từ cung đình truyền ra dân gian, cũng có những món thuần túy đời thường nhưng đã nếm một lần chẳng thể nào quên. Phải")
            ]
          },
          {
            name: "Miền Nam",
            url: SITE + "/category/monngonqueviet/miennam/",
            desc: "Có gì thú bằng khi được ngồi trong những tiệm nhỏ ven dòng sông Tiền, sông Hậu, phóng tầm mắt ra mênh mang sông nước, ngắm những con thuyền mảnh mai có dáng người con gái lưng thon đưa đầy mái chèo và thưởng thức những sản vật đặc thù miền Tây.",
            posts: [
              p("Hương vị ngày xuân đất phương Nam", "/huong-vi-ngay-xuan-dat-phuong-nam/", "2021/02/Sua-Bap-Thai-Son-Huong-Vi-Ngay-Xuan-Dat-Phuong-Nam-01.jpg", "Mãi đến ngày nay, các món ăn ngày Tết ở Nam Bộ như vẫn còn dấu ấn của một thời khai hoang, mở cõi từ những lưu dân đầu tiên đặt chân đến đây. Tất cả được sáng tạo từ các nguyên liệu dễ tìm hoặc sẵn có với cách nấu nướng đơn giản, nhanh chóng."),
              p("Độc đáo đặc sản vùng Tây Nguyên", "/doc-dao-dac-san-vung-tay-nguyen/", "2020/10/Mon-Ngon-Que-Viet-Doc-Dao-Dac-San-Vung-Tay-Nguyen-01.jpg", "Vùng đất Tây Nguyên không chỉ thu hút du khách bởi những phong cảnh hùng vĩ mà còn là sự bất ngờ trong văn hóa ẩm thực. Những món ăn nơi đây luôn được sáng tạo, chế biến từ các nguyên liệu thiên nhiên, dân dã, tìm đâu cũng có. Trong số đó, muối kiến vàng có lẽ"),
              p("Đặc sản bên dòng Sa Giang", "/dac-san-ben-dong-sa-giang/", "2019/07/Mon-Ngon-Que-Viet-Dac-San-Ben-Dong-Sa-Giang-01-1.jpg", "Nhắc đến Sa Đéc, không ít người nghĩ ngay đến món hủ tiếu Sa Đéc nổi tiếng khắp nơi bởi hương vị đậm đà, khá đặc trưng. Nơi đó còn có những câu chuyện lý thú liên quan đến món ăn đặc sản này."),
              p("Ngát hương ẩm thực từ sen", "/mon-ngon-tu-sen-tinh-hoa-cua-am-thuc-viet/", "2019/07/Nha-Dam-Mu-Trom-Thai-Son-Ngat-Huong-Am-Thuc-Tu-Sen-01.jpg", "Không chỉ mang đến giá trị thẩm mỹ, sen còn là nguyên liệu để chế biến những Món ngon từ sen thanh khiết, bổ dưỡng, có lợi cho sức khỏe. Đồng thời là biểu trưng cho những tinh hoa của nền văn hóa ẩm thực của một dân tộc, một đất nước Việt Nam."),
              p("Thơm tho màu nắng phương Nam", "/thom-tho-mau-nang-phuong-nam/", "2018/12/Sua-Bap-Thai-Son_Thom-Tho-Mau-Nang-Phuong-Nam_03.jpg", "Trong muôn vàn các loại bánh trái trên đất Việt thân thương, chắc hẳn nói tới bánh xèo thì hẳn ai cũng đã một vài lần thưởng thức trong đời. Ngày xưa thì chỉ có ở miền Nam, sau lan tới khắp mọi vùng miền, bánh xèo quyến rũ mọi thành phần xã hội, đặc"),
              p("Vị đắng thanh tao", "/vi-dang-thanh-tao/", "2018/07/Nha-Dam-Mu-Trom-Thai-Son-Vi-Dang-Thanh-Tao_02-1.jpg", "Đắng lắm, bởi chưng vì đắng nên người Bắc từ khoảng mấy chục năm trước chẳng ai ăn khổ qua. Nhưng từ ngày các cán bộ miền Nam ra tập kết nhiều, mang theo thói quen uống café và ăn trái khổ qua thì người Bắc mới dần quen với món ăn có phần độc"),
              p("Thương nhớ miền Tây", "/thuong-nho-mien-tay/", "2018/06/H-036-copy-a.jpg", "Có khi nào trên bước lãng du từ Sài Gòn hoa lệ cho tới miệt vườn xa ngái, lữ khách bỗng hân hoan nhận ra có biết bao điều dung dị mà đầy thương mến đang chào đón. Miền đất của kênh rạch và vườn cây trái, vùng đất phương Nam ngập nắng gió và"),
              p("Miền Tây gạo trắng nước trong", "/mien-tay-gao-trang-nuoc-trong/", "2018/05/P-028-a.jpg", "Về miền Tây gạo trắng nước trong, khách phương xa thường được bạn bè mời những món ăn mang thương hiệu xứ này, từ lẩu cua gạch tới cá tai tượng chiên xù, tôm xú hấp bia, cá lóc kho tộ…, toàn những món quyến rũ và ngon lành. Nhưng ở nơi nào đó, trong"),
              p("Bánh mì Sài Gòn", "/banh-mi-sai-gon/", "2018/03/Nha-Dam-Thai-Son-Banh-Mi-Sai-Gon-01.jpg", "Bánh mì Sài Gòn mang đặc trưng rất riêng với lớp vỏ vàng ruộm và giòn tan, với cách người bán đặt vào bên trong những miếng chả lụa, dăm bông hoặc xá xíu thịt quay, phết lớp pa tê và bơ mỏng")
            ]
          }
        ]
      },
      {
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
      }
    ]
};

/* Sản phẩm đặt cạnh từng danh mục con, theo các trang chuyên mục trên thaisonfoods.vn */
const side = (img, w, h, alt, url = TS.shop) => ({ img: UP + img, w, h, alt, url });
const SIDES = {
  "loi-song": [
    side("2026/02/hinh-website-doc-sgl-2026.jpg", 625, 958, "Sản phẩm Thái Sơn"),
    side("2026/02/hinh-website-doc-shs-2026.jpg", 625, 958, "Sữa hạt sen Thái Sơn"),
    /* Xu hướng: Sữa Bắp Nếp chụp tự nhiên cạnh hoa vàng (cắt khung 9:10, đủ ba chai) */
    { ...side("2026/12/con-lai-1.jpg", 2000, 800, "Sữa Bắp Nếp Thái Sơn"), crop: { w: 9, h: 10, pos: "61% 50%" } }
  ],
  "mon-ngon-que-viet": [
    side("2026/02/hinh-website-doc-shs-2026.jpg", 625, 958, "Sữa hạt sen Thái Sơn"),
    { ...side("2022/12/MNQV_BANNE-1600x700-SAM-LA-HAN-221202.png", 1600, 700, "Sâm la hán Thái Sơn"), crop: { w: 3, h: 4, pos: "50% 50%" } },
    side("2026/02/hinh-website-doc-sgl-2026.jpg", 625, 958, "Sản phẩm Thái Sơn")
  ],
  "trai-nghiem": [
    /* Ven đường: Sữa gạo lứt trên bàn gỗ giữa đồng lúa (ảnh tự nhiên, cắt khung dọc) */
    { ...side("2026/12/sgl-1100x440-1.jpg", 1100, 440, "Sữa gạo lứt Mekong Xanh"), crop: { w: 4, h: 5, pos: "54% 50%" }, tone: "#A9B83A" },
    { ...side("2023/10/Logo-Thai-Son-Group-NEW.png", 1181, 1181, "Thái Sơn Group", null), logo: true, tone: "#1E9BD7" },
    { ...side("2026/02/hinh-website-doc-sgl-2026-1.jpg", 625, 958, "Sản phẩm Thái Sơn"), tone: "#E08AA4" },
    /* Du lịch: Nha đam mủ trôm trên nền lá xanh (ảnh tự nhiên, cắt khung dọc) */
    { ...side("2026/12/md-1100-x-440-1.jpg", 2000, 800, "Nha đam mủ trôm Thái Sơn"), crop: { w: 4, h: 5, pos: "59% 50%" }, tone: "#5BAF3C" }
  ]
};
TS.sections.forEach((s) => s.groups.forEach((g, i) => { g.product = SIDES[s.id]?.[i] || null; }));

/* Đường dẫn nội bộ cho chuyên mục và danh mục con (thay vì mở thaisonfoods.vn) */
export const slugify = (str) => str.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
TS.sections.forEach((s) => {
  s.src = s.url;
  s.url = `#/chuyen-muc/${s.id}`;
  s.groups.forEach((g) => {
    g.src = g.url;
    g.slug = slugify(g.name);
    g.url = `#/chuyen-muc/${s.id}/${g.slug}`;
  });
});

/* Tìm chuyên mục / danh mục con chứa một bài viết */
export function findPost(slug) {
  for (const s of TS.sections) for (const g of s.groups) {
    const i = g.posts.findIndex((p) => p.slug === slug);
    if (i >= 0) return { section: s, group: g, post: g.posts[i], index: i };
  }
  return null;
}

export default TS;
