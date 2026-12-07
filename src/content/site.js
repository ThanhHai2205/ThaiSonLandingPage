/* Nội dung trang: chuyên mục, danh mục con, bài viết, thông tin liên hệ.
   Ảnh bài viết nằm trong public/uploads (đường dẫn tuyệt đối "/uploads/...", để đúng ở mọi trang). */
import DATES from "./post-dates.js";
import { withBase } from "../lib/base.js";

export const UPLOADS = withBase("/uploads/");
export const SHOP = "https://thai-son-foods.vercel.app/";

/* Một bài viết: tiêu đề, slug (= tên file trong content/articles), ảnh thu nhỏ 324×160 */
const p = (title, slug, thumb) => ({ title, slug, url: withBase(`/bai/${slug}`), img: UPLOADS + thumb, date: DATES[slug] || "" });

const TS = {
    shop: SHOP,
    intro: "Đất nước mến yêu là nơi hiện hữu muôn ngàn giá trị tinh túy của nền ẩm thực cổ truyền. Cùng bạn khám phá những vẻ đẹp thuần khiết đó, Thái Sơn mong chia sẻ niềm hạnh phúc đích thực đến mọi gia đình Việt Nam.",
    connect: "Thái Sơn mong muốn chia sẻ những trải nghiệm và đó là cách chúng tôi muốn bạn cùng đi qua những nẻo đường trên quê hương Việt Nam xinh đẹp. Hãy đến, bạn sẽ hiểu được những định hướng và sản phẩm của chúng tôi.",
    contact: {
      address: "2C Phổ Quang, Phường Tân Sơn Hòa, TP. Hồ Chí Minh",
      email: "sbnts.htkd@tsf.com.vn",
      hotline: "19006725",
      policy: withBase("/chinh-sach")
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
        lead: "",
        groups: [
          {
            name: "Cơm nhà",
            desc: "Món ngon quê Việt từ ngàn đời nay luôn hướng tới nét hài hòa, từ cân bằng nóng lạnh của gia vị khi phối cùng nguyên liệu cho tới sự phong phú của món ăn.",
            posts: [
              p("Đặc sắc ẩm thực chay", "dac-sac-am-thuc-chay", "2020/04/Mon-Ngon-Que-Viet-Dac-Sac-Am-Thuc-Chay-01-324x160.webp"),
              p("Hạt gạo làng ta", "hat-gao-lang-ta", "2019/12/Sua-Gao-Lut-Mekong-Xanh-Hat-Gao-Lang-Ta-04-1-324x160.webp"),
              p("Đậm đà vị mắm quê hương", "nho-huong-mam-nhi-da-long-bang-khuang", "2019/04/Sua-Bap-Nep-Thai-Son-Huong-Mam-Nhi-Da-Long-Bang-Khuan-02-324x160.webp"),
              p("Sợi bún ngon, thắm tình quê Việt", "soi-bun-ngon-tham-tinh-que-viet", "2019/04/Sua-Bap-Thai-Son-Soi-Bun-Ngon-Tham-Tinh-Que-Viet-01-324x160.webp"),
              p("Hương xưa ngày cũ", "huong-xua-ngay-cu", "2019/01/Sua-Bap-Nep-Thai-Son-Huong-Xua-Ngay-Cu-01-324x160.webp"),
              p("Mâm cơm miền sơn cước", "mam-com-mien-son-cuoc", "2018/12/Sua-Bap-Thai-Son-Mam-Com-Mien-Son-Cuoc-01-1-324x160.webp"),
              p("Thương sợi muống xanh", "thuong-soi-muong-xanh", "2018/12/2-a-324x160.webp"),
              p("Vị chua thanh mát cho ngày vui", "vi-chua-thanh-mat-cho-ngay-vui", "2018/12/Sua-Bap-Nep-Thai-Son-Vi-Chua-Thanh-Mat-Cho-Ngay-Vui-02-324x160.webp")
            ]
          },
          {
            name: "Nét dân dã",
            desc: "Từng bước chân trên thảm lá vàng để nghe tiếng lao xao, gợi cảm giác như đang được bước chân vào miền cổ tích, ghi dấu thêm một mùa sấu rụng đầy kỷ niệm.",
            posts: [
              p("Hương quê vương vấn níu chân ai", "huong-que-vuong-van-niu-chan-ai", "2026/07/Bia-web-1600x800-1-324x160.webp"),
              p("Vị ngon thanh mát từ thiên nhiên", "vi-ngon-thanh-mat-tu-thien-nhien", "2022/04/nha-dam-thanh-mat-giai-nhiet-ngay-he-tot-cho-suc-khoe-1-324x160.webp"),
              p("Ngọt ngào cây trái miền Tây", "ngot-ngao-cay-trai-mien-tay", "2021/05/Sua-Bap-Nep-Thai-Son-Ngot-Ngao-Cay-Trai-Mien-Tay-01-324x160.webp"),
              p("Hương sen đất Việt", "huong-sen-dat-viet", "2019/12/03.webp"),
              p("Xanh lũy tre làng", "xanh-luy-tre-lang", "2019/10/Nha-Dam-Mu-Trom-Thai-Son-Xanh-Luy-Tre-Lang-02-324x160.webp"),
              p("Niềm vui ngày mùa", "niem-vui-ngay-mua", "2019/07/Sua-Bap-Thai-Son-Mon-Ngon-Que-Viet-03-324x160.webp"),
              p("Ấm no những hạt ngọc trời", "am-no-nhung-hat-ngoc-troi", "2019/06/Sua-Bap-Thai-Son-Am-No-Nhung-Hat-Ngoc-Troi-03-324x160.webp"),
              p("Nồng nàn hương nắng phương Nam", "nong-nan-huong-nang-phuong-nam", "2019/03/Sua-Bap-Thai-Son-Nong-Nan-Huong-Nang-Phuong-Nam-01-1-1-324x160.webp"),
              p("Nét duyên thầm kín", "net-duyen-tham-kin", "2018/12/Sua-Bap-Thai-Son-Net-Duyen-Tham-Kin-01a-324x160.webp"),
              p("Hương sắc quê nhà", "huong-sac-que-nha", "2018/06/Bia-web-1600x800-6-324x160.webp"),
              p("Nhớ lắm sấu ơi", "nho-lam-sau-oi", "2018/05/Mon-Ngon-Que-Viet-Nho-Lam-Sau-Oi-01-1-324x160.webp"),
              p("Nếm quà biển khơi", "nem-qua-bien-khoi", "2018/03/Nha-Dam-Mu-Trom-Thai-Son-Nem-Qua-Bien-Khoi-01-324x160.webp")
            ]
          },
          {
            name: "Xu hướng",
            desc: "",
            posts: [
              p("Ngon mãi món quà quê", "ngon-mai-mon-qua-que", "2026/07/ngon-mai-mon-qua-que-324x160.webp"),
              p("Ngọt lắm tình quê", "ngot-lam-tinh-que", "2026/04/ANH-BAI-VIET-324x160.webp"),
              p("Cùng cỏ hoa thay màu áo mới", "cung-co-hoa-thay-mau-ao-moi", "2026/02/anh-2-2-324x160.webp"),
              p("Ngọt ngào như lòng mẹ thiên nhiên", "ngot-ngao-nhu-long-me-thien-nhien", "2026/01/08-324x160.webp"),
              p("Xuân đoàn viên, Tết sum vầy", "xuan-doan-vien-tet-sum-vay", "2022/01/Mon-Ngon-Que-Viet-Xuan-Doan-Vien-Tet-Sum-Vay-324x160.webp"),
              p("Sắc xuân tươi thắm ba miền", "sac-xuan-tuoi-tham-3-mien", "2020/01/Sua-Bap-Thai-Son-Sac-Xuan-Tuoi-Tham-Ba-Mien-02-324x160.webp"),
              p("Bóng cờ ngũ sắc đón xuân sang", "bong-co-ngu-sac-don-xuan-sang", "2019/02/Sua-Bap-Thai-Son-Bong-Co-Ngu-Sac-Don-Xuan-Sang-01-1-324x160.webp"),
              p("Trở về với giá trị thuần khiết", "tro-ve-voi-gia-tri-thuan-khiet", "2019/01/Bia-web-1600x800-4-324x160.webp"),
              p("Ra đi muôn nẻo đón xuân về", "ra-di-muon-neo-don-xuan-ve", "2019/01/Sua-Bap-Thai-Son-Ra-Di-Muon-Neo-Don-Xuan-Ve-02-324x160.webp"),
              p("Tìm vui một chốn quê", "tim-vui-mot-chon-que", "2018/07/Sua-Bap-Nep-Thai-Son-Tim-Vui-Mot-Chon-Que-01-324x160.webp"),
              p("Rủ nhau đi câu tôm", "ru-nhau-di-cau-tom", "2018/06/1-XH-Ru-Nhau-Di-Cau-Tom-1-A-324x160.webp")
            ]
          }
        ]
      },
      {
        id: "mon-ngon-que-viet",
        name: "Món ngon quê Việt",
        lead: "",
        groups: [
          {
            name: "Miền Bắc",
            desc: "Mỗi món ăn, từng phần, từng miếng cứ hòa quyện vào nhau, nâng đỡ nhau như chính bản giao hòa của trời đất, thơm ngát như làn gió thổi nhẹ qua cánh đồng nồng nàn hương lúa nếp, dịu ngọt như ánh trăng rằm soi xuống mặt nước giếng khơi…",
            posts: [
              p("Liệu ai đó có thể cầm lòng?", "lieu-ai-do-co-cam-long", "2022/05/bunchahanoi-2-324x160.webp"),
              p("Món ngon giữa chốn Hà Thành", "mon-ngon-giua-chon-ha-thanh", "2019/05/Mon-Ngon-Giua-Chon-Ha-Thanh-Mon-Ngon-Que-Viet-001-324x160.webp"),
              p("Món ngon ngày Tết", "mon-ngon-ngay-tet", "2019/01/Sua-Bap-Nep-Thai-Son-Mon-Ngon-Ngay-Tet-001-1-324x160.webp"),
              p("Món ăn huyền thoại", "mon-an-huyen-thoai", "2018/10/Sua-Bap-Thai-Son_Mon-Ngon-Que-Viet_01-2-324x160.webp"),
              p("Hương thanh cho ngày thêm mát", "huong-thanh-cho-ngay-them-mat", "2018/06/Sua-Bap-Nep-Thai-Son_Huong-Thanh-Cho-Ngay-Them-Mat_01-4-324x160.webp"),
              p("Ngọt bùi như tình mẹ", "ngot-bui-nhu-tinh-me", "2018/03/Nha-Dam-Thai-Son-Ngot-Bui-Nhu-Tinh-Me-01-2-324x160.webp"),
              p("Hạt nếp dẻo thơm", "hat-nep-deo-thom", "2018/03/Bia-web-1600x800-8-324x160.webp")
            ]
          },
          {
            name: "Miền Trung",
            desc: "Ẩm thực Huế, chỉ ba từ ấy thôi mà gợi nên biết bao liên tưởng. Cố Đô, thành phố mộng mơ, nơi đó có những món ăn có gốc gác từ cung đình truyền ra dân gian, cũng có những món thuần túy đời thường nhưng đã nếm một lần chẳng thể nào quên.",
            posts: [
              p("Bún chả cá Quy Nhơn", "bun-cha-ca-quy-nhon", "2021/11/Mon-Ngon-Que-Viet-Bun-Cha-Ca-Quy-Nhon-01-324x160.webp"),
              p("Hương Tết miền thương", "huong-tet-mien-thuong", "2020/01/Mon-Ngon-Que-Viet-Huong-Tet-Mien-Thuong-01-324x160.webp"),
              p("Ẩm thực xứ Huế", "am-thuc-xu-hue", "2019/11/Mon-Ngon-Que-Viet-Am-Thuc-Xu-Hue-01-1-1-324x160.webp"),
              p("Món ngon xứ Quảng", "mon-ngon-xu-quang", "2019/02/Mon-Ngon-Que-Viet-Mon-Ngon-Xu-Quang-01-324x160.webp"),
              p("Sợi nhớ sợi thương", "soi-nho-soi-thuong", "2018/03/Sua-Bap-Nep-Thai-Son-Soi-Nho-Soi-Thuong-02-1-324x160.webp"),
              p("Hạt muối huyền thoại", "hat-muoi-huyen-thoai", "2018/03/Sua-bap-thai-son-hat-muoi-huyen-thoai-2-324x160.webp"),
              p("Hương sắc Cố đô", "huong-sac-co-do", "2018/02/Mon-Ngon-Que-Viet-Huong-Sac-Co-Do-01-324x160.webp")
            ]
          },
          {
            name: "Miền Nam",
            desc: "Có gì thú bằng khi được ngồi trong những tiệm nhỏ ven dòng sông Tiền, sông Hậu, phóng tầm mắt ra mênh mang sông nước, ngắm những con thuyền mảnh mai có dáng người con gái lưng thon đưa đầy mái chèo và thưởng thức những sản vật đặc thù miền Tây.",
            posts: [
              p("Hương vị ngày xuân đất phương Nam", "huong-vi-ngay-xuan-dat-phuong-nam", "2021/02/Sua-Bap-Thai-Son-Huong-Vi-Ngay-Xuan-Dat-Phuong-Nam-01-324x160.webp"),
              p("Độc đáo đặc sản vùng Tây Nguyên", "doc-dao-dac-san-vung-tay-nguyen", "2020/10/Mon-Ngon-Que-Viet-Doc-Dao-Dac-San-Vung-Tay-Nguyen-01-324x160.webp"),
              p("Đặc sản bên dòng Sa Giang", "dac-san-ben-dong-sa-giang", "2019/07/Mon-Ngon-Que-Viet-Dac-San-Ben-Dong-Sa-Giang-01-1-324x160.webp"),
              p("Ngát hương ẩm thực từ sen", "mon-ngon-tu-sen-tinh-hoa-cua-am-thuc-viet", "2019/07/Nha-Dam-Mu-Trom-Thai-Son-Ngat-Huong-Am-Thuc-Tu-Sen-01-324x160.webp"),
              p("Thơm tho màu nắng phương Nam", "thom-tho-mau-nang-phuong-nam", "2018/12/Sua-Bap-Thai-Son_Thom-Tho-Mau-Nang-Phuong-Nam_03-324x160.webp"),
              p("Vị đắng thanh tao", "vi-dang-thanh-tao", "2018/07/Nha-Dam-Mu-Trom-Thai-Son-Vi-Dang-Thanh-Tao_02-1-324x160.webp"),
              p("Thương nhớ miền Tây", "thuong-nho-mien-tay", "2018/06/H-036-copy-a-324x160.webp"),
              p("Miền Tây gạo trắng nước trong", "mien-tay-gao-trang-nuoc-trong", "2018/05/P-028-a-324x160.webp"),
              p("Bánh mì Sài Gòn", "banh-mi-sai-gon", "2018/03/Nha-Dam-Thai-Son-Banh-Mi-Sai-Gon-01-324x160.webp")
            ]
          }
        ]
      },
      {
        id: "trai-nghiem",
        name: "Trải nghiệm",
        lead: "Những trải nghiệm thú vị luôn cần những người bạn đồng hành tuyệt vời.",
        groups: [
          {
            name: "Ven đường",
            desc: "Những miếng cà chua đỏ tươi, màu xanh nõn của rau ghém tô điểm cho miếng cá trắng ngần, đặt cạnh chén nước mắm có lát ớt đỏ ở giữa mâm càng khiến bữa ăn thêm ấm cúng.",
            posts: [
              p("Nơi bình yên giữa phố Hội", "noi-binh-yen-giua-pho-hoi", "2020/03/Nha-Dam-Thai-Son-Noi-Binh-Yen-Giua-Pho-Hoi-01-324x160.webp"),
              p("Xuân về miền sơn cước", "xuan-ve-mien-son-cuoc", "2020/01/Sua-Bap-Nep-Thai-Son-Xuan-Ve-Tren-Mien-Son-Cuoc-01-324x160.webp"),
              p("Rau rừng về phố", "rau-rung-ve-pho", "2018/06/Nha-Dam-Mu-Trom-Thai-Son_Rau-Rung-Ve-Pho_01-324x160.webp"),
              p("Gia vị trăm miền", "gia-vi-tram-mien", "2018/05/Nha-Dam-Thai-Son-Gia-Vi-Tram-Mien-01-1-324x160.webp"),
              p("Từ vùng chiêm trũng ngày xưa", "tu-vung-chiem-trung-ngay-xua", "2018/03/Sua-Bap-Thai-Son_Tu-Vung-Chiem-Trung-Ngay-Xua_01-324x160.webp"),
              p("Hương sen Đồng Tháp", "huong-sen-dong-thap", "2018/03/Nha-Dam-Mu-Trom-Thai-Son_Huong-Sen-Dong-Thap_01-324x160.webp")
            ]
          },
          {
            name: "Nét xưa",
            desc: "Chẳng cần tới những gì cầu kỳ như các món tiến Vua ngày xưa, cũng không phải nhất thiết là những mâm cao cỗ đầy, chính những món ăn chế biến từ sản vật quê nhà mới làm nên hồn phách Việt.",
            posts: [
              p("Đêm hội trăng rằm", "dem-hoi-trang-ram", "2019/09/banh-trung-thu-thuong-hieu-givral-a-324x160.webp"),
              p("Đôi đũa mộc mạc tình quê", "doi-dua-trong-van-hoa-am-thuc-viet", "2019/04/Sua-Bap-Thai-Son-Doi-Dua-Trong-Van-Hoa-Am-Thuc-Viet-01-2-1-324x160.webp"),
              p("Đời đẹp tươi dưới nắng thu vàng", "doi-dep-tuoi-duoi-nang-thu-vang", "2018/10/Nha-Dam-Thai-Son-Doi-Dep-Tuoi-Duoi-Nang-Thu-Vang_01-324x160.webp"),
              p("Duyên dáng những vạt áo xưa", "duyen-dang-nhung-vat-ao-xua", "2018/10/Nha-Dam-Thai-Son-Duyen-Dang-Nhung-Vat-Ao-Xua-01-324x160.webp"),
              p("Nhanh tay thưởng thức lộc trời", "nhanh-tay-thuong-thuc-loc-troi", "2018/08/anh-bia-1620x800-logo-ben-phai-NHANH-TAY-TT-LOC-TROI-a-324x160.webp"),
              p("Thơm ngát hương quê", "thom-ngat-huong-que", "2018/06/Nha-Dam-Thai-Son-Thom-Ngat-Huong-Que-01-324x160.webp"),
              p("Góc ấm trong nhà", "goc-am-trong-nha", "2018/02/P-124-a-324x160.webp")
            ]
          },
          {
            name: "Làng nghề",
            desc: "Sau hàng trăm năm tồn tại và phát triển, hồn phách của làng gốm Phù Lãng vẫn đậm thắm như xưa, vẫn những vật dụng của đời thôn dã...",
            posts: [
              p("Rực rỡ sắc màu làng cổ", "ruc-ro-sac-mau-lang-co-lang-lua-van-phuc", "2023/01/cover-lua-324x160.webp"),
              p("Nơi khởi lên cơn gió tình thương", "noi-khoi-len-con-gio-tinh-thuong", "2019/12/Nha-Dam-Thai-Son-Noi-Khoi-Len-Ngon-Gio-Tinh-Thuong-01-324x160.webp"),
              p("Nơi đất nở thành hoa", "noi-dat-no-thanh-hoa", "2019/08/Sua-Bap-Nep-Thai-Son-Noi-Dat-No-Thanh-Hoa-01-1-324x160.webp"),
              p("Làm nên tiếng vọng nghìn xưa", "lam-nen-tieng-vong-nghin-xua", "2018/09/Nha-Dam-Mu-Trom-Thai-Son-Lam-Nen-Tieng-Vong-Ngan-Xua-01-324x160.webp"),
              p("Nghệ nhân phường Đúc", "nghe-nhan-phuong-duc", "2018/03/Sua-Bap-Thai-Son-Nghe-Nhan-Phuong-Duc-03-324x160.webp"),
              p("Một làng nghề đẹp như cổ tích", "mot-lang-nghe-dep-nhu-co-tich", "2018/03/Sua-Bap-Nep-Thai-Son-Mot-Lang-Nghe-Dep-Nhu-Co-Tich-002-324x160.webp")
            ]
          },
          {
            name: "Du lịch",
            desc: "",
            posts: [
              p("Phố núi cùng những mùa hoa", "pho-nui-cung-nhung-mua-hoa", "2021/01/Sua-Bap-Nep-Thai-Son-Pho-Nui-Cung-Nhung-Mua-Hoa-01-324x160.webp"),
              p("Trong nắng miền cao, mùa vàng đã đến!", "trong-nang-mien-cao-mua-vang-da-den", "2020/09/Sua-Bap-Thai-Son-Trong-Nang-Mien-Cao-Mua-Vang-Da-Den-01-2-324x160.webp"),
              p("Thăm xứ hoa vàng với cỏ xanh", "tham-xu-hoa-vang-voi-co-xanh", "2020/09/Nha-Dam-Thai-Son-Tham-Xu-Hoa-Vang-Voi-Co-Xanh-01-324x160.webp"),
              p("Về miền nắng gió thân thương", "ve-mien-nang-gio-than-thuong", "2020/03/Nha-Dam-Thai-Son-Ve-Mien-Nang-Gio-Than-Thuong-01-324x160.webp"),
              p("Lên non thử thách sức mình", "len-non-thu-thach-suc-minh", "2019/08/Sua-Bap-Thai-Son-Len-Non-Thu-Thach-Suc-Minh-01-1-324x160.webp"),
              p("Chu du đỉnh Chiêu Lầu Thi", "chu-du-dinh-chieu-lau-thi", "2019/06/Sua-Bap-Thai-Son-Ha-Giang-Chu-Du-Tren-Dinh-Chieu-Lau-Thi_04-324x160.webp"),
              p("Rong chơi trên đất Bắc", "rong-choi-tren-dat-bac", "2019/06/Sua-Bap-Thai-Son-Rong-Choi-Tren-Dat-Bac-01-324x160.webp"),
              p("Về miền đất võ, trời văn", "ve-mien-dat-vo-troi-van", "2019/05/Sua-Bap-Thai-Son-Ve-dat-vo-troi-van-1-324x160.webp"),
              p("Nào cùng lên đường", "nao-cung-len-duong", "2019/01/Nha-Dam-Thai-Son-Nao-Cung-Len-Duong-01-324x160.webp"),
              p("Lên núi vào hang", "len-nui-vao-hang", "2018/07/Nha-Dam-Thai-Son-Len-Nui-Vao-Hang-01-324x160.webp"),
              p("Thử thách trên xứ ngàn hoa", "thu-thach-tren-xu-ngan-hoa", "2018/03/Nha-Dam-Thai-Son_Thu-Thach-Tren-Xu-Ngan-Hoa_01-1-324x160.webp")
            ]
          }
        ]
      }
    ]
};


/* Đường dẫn nội bộ cho chuyên mục và danh mục con */
export const slugify = (str) => str.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
TS.sections.forEach((s) => {
  s.url = withBase(`/chuyen-muc/${s.id}`);
  s.groups.forEach((g) => {
    g.slug = slugify(g.name);
    g.url = withBase(`/chuyen-muc/${s.id}/${g.slug}`);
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
