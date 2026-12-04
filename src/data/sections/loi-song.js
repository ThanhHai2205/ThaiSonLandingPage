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
        p("Sợi bún ngon, thắm tình quê Việt", "/soi-bun-ngon-tham-tinh-que-viet/", "2019/04/Sua-Bap-Thai-Son-Soi-Bun-Ngon-Tham-Tinh-Que-Viet-01.jpg", "Để làm ra những sợi bún ngon, trắng ngần là cả một nghệ thuật bởi nhiều công đoạn khác nhau luôn đòi hỏi sự khéo léo, kiên nhẫn từ việc chọn gạo, ngâm, xay cho đến ủ bột, lọc bỏ nước chua rồi vắt, trụng, hong khô từng con bún. Chung một cái tên, ấy vậy mà")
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
        p("Hương sen đất Việt", "/huong-sen-dat-viet/", "2019/12/03.jpg", "Được sinh ra và lớn lên trên dải đất Việt, mấy ai lại không biết đến Sen. Một loài hoa tuy bình dị, đơn sơ nhưng luôn ẩn chứa một vẻ đẹp thanh cao, thuần khiết. Dưới cái nắng hè chói chan đến cháy bỏng vậy mà Sen vẫn vươn mình lớn nhanh với những chiếc lá non")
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
        p("Ngọt ngào như lòng mẹ thiên nhiên", "/ngot-ngao-nhu-long-me-thien-nhien/", "2026/01/08.png", "Tình mẹ thương con chắc hẳn là điều huyền diệu nhất thế gian. Có ai không đau đáu nỗi lòng cho những đứa con mình rứt ruột đẻ ra, có bà mẹ nào mà không dõi theo từng bước chân trẻ đi dù xa xôi tới góc bể chân trời hay vẫn sống cận kề sớm trưa. Có thể sau hàng")
      ]
    }
  ]
};
