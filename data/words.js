// Word bank. One word per line:
//   word | part of speech | US IPA | Vietnamese meaning | example | translation
// The *starred* part of the example is what gets blanked out in fill-in reviews.
// The word itself is the key that saved progress hangs on: fix a meaning freely,
// but renaming a word makes the app treat it as a new one.
(function (root) {
  const TOPICS = [];
  const WORDS = [];

  function addTopics(list) {
    for (const { words, ...topic } of list) {
      TOPICS.push(topic);
      for (const line of words.trim().split('\n')) {
        const [w, pos, ipa, vi, ex, exVi] = line.split('|');
        WORDS.push({ id: w, w, pos, ipa, vi, ex, exVi, topic: topic.id });
      }
    }
  }

  addTopics([
    {
      id: 'toeic',
      name: 'Công sở và TOEIC',
      words: `
agenda|n|/əˈdʒendə/|chương trình họp|The first item on the *agenda* is the new budget.|Mục đầu tiên trong chương trình họp là ngân sách mới.
deadline|n|/ˈdedlaɪn/|hạn chót|We worked all weekend to meet the *deadline*.|Chúng tôi làm việc cả cuối tuần để kịp hạn chót.
postpone|v|/poʊstˈpoʊn/|hoãn lại|They decided to *postpone* the meeting until Monday.|Họ quyết định hoãn cuộc họp đến thứ Hai.
attend|v|/əˈtend/|tham dự|All managers must *attend* the training session.|Tất cả quản lý phải tham dự buổi đào tạo.
invoice|n|/ˈɪnvɔɪs/|hóa đơn (yêu cầu thanh toán)|Please send the *invoice* to our accounting team.|Vui lòng gửi hóa đơn cho bộ phận kế toán của chúng tôi.
receipt|n|/rɪˈsiːt/|biên lai|Keep your *receipt* in case you want to return the item.|Hãy giữ biên lai phòng khi bạn muốn trả hàng.
refund|n|/ˈriːfʌnd/|tiền hoàn lại|You will receive a full *refund* within five days.|Bạn sẽ được hoàn tiền đầy đủ trong vòng năm ngày.
purchase|v|/ˈpɜːrtʃəs/|mua|Customers can *purchase* tickets on our website.|Khách hàng có thể mua vé trên trang web của chúng tôi.
shipment|n|/ˈʃɪpmənt/|lô hàng|The *shipment* arrived two days late.|Lô hàng đến trễ hai ngày.
deliver|v|/dɪˈlɪvər/|giao hàng; thực hiện|We *deliver* fresh food to your door every morning.|Chúng tôi giao thực phẩm tươi đến tận cửa mỗi sáng.
warehouse|n|/ˈwerhaʊs/|kho hàng|The *warehouse* is located near the airport.|Kho hàng nằm gần sân bay.
inventory|n|/ˈɪnvəntɔːri/|hàng tồn kho|The store checks its *inventory* every month.|Cửa hàng kiểm kê hàng tồn kho mỗi tháng.
supplier|n|/səˈplaɪər/|nhà cung cấp|We are looking for a cheaper *supplier*.|Chúng tôi đang tìm một nhà cung cấp rẻ hơn.
contract|n|/ˈkɑːntrækt/|hợp đồng|Read the *contract* carefully before you sign it.|Hãy đọc kỹ hợp đồng trước khi ký.
negotiate|v|/nɪˈɡoʊʃieɪt/|đàm phán|She was able to *negotiate* a better price.|Cô ấy đã đàm phán được mức giá tốt hơn.
agreement|n|/əˈɡriːmənt/|thỏa thuận|Both companies reached an *agreement* last week.|Hai công ty đã đạt được thỏa thuận tuần trước.
branch|n|/bræntʃ/|chi nhánh|The bank is opening a new *branch* in Da Nang.|Ngân hàng sắp mở một chi nhánh mới ở Đà Nẵng.
headquarters|n|/ˈhedkwɔːrtərz/|trụ sở chính|Our *headquarters* moved to Singapore last year.|Trụ sở chính của chúng tôi chuyển sang Singapore năm ngoái.
department|n|/dɪˈpɑːrtmənt/|phòng ban|He works in the marketing *department*.|Anh ấy làm ở phòng marketing.
colleague|n|/ˈkɑːliːɡ/|đồng nghiệp|A *colleague* helped me finish the report.|Một đồng nghiệp đã giúp tôi hoàn thành báo cáo.
supervisor|n|/ˈsuːpərvaɪzər/|người giám sát, cấp trên trực tiếp|Ask your *supervisor* before you change the schedule.|Hãy hỏi cấp trên trước khi bạn đổi lịch.
recruit|v|/rɪˈkruːt/|tuyển dụng|The company plans to *recruit* twenty engineers.|Công ty dự định tuyển hai mươi kỹ sư.
applicant|n|/ˈæplɪkənt/|người nộp đơn, ứng viên|Every *applicant* must take an English test.|Mọi ứng viên đều phải làm bài kiểm tra tiếng Anh.
qualified|adj|/ˈkwɑːlɪfaɪd/|đủ năng lực, đủ điều kiện|She is highly *qualified* for this position.|Cô ấy rất đủ năng lực cho vị trí này.
resign|v|/rɪˈzaɪn/|từ chức, xin nghỉ việc|He decided to *resign* after ten years.|Anh ấy quyết định nghỉ việc sau mười năm.
retire|v|/rɪˈtaɪər/|nghỉ hưu|My father will *retire* next spring.|Bố tôi sẽ nghỉ hưu vào mùa xuân tới.
promote|v|/prəˈmoʊt/|thăng chức; quảng bá|They will *promote* her to team leader.|Họ sẽ thăng chức cho cô ấy lên trưởng nhóm.
bonus|n|/ˈboʊnəs/|tiền thưởng|Employees receive a *bonus* at the end of the year.|Nhân viên nhận tiền thưởng vào cuối năm.
overtime|n|/ˈoʊvərtaɪm/|giờ làm thêm|We had to work *overtime* to finish the project.|Chúng tôi phải làm thêm giờ để hoàn thành dự án.
shift|n|/ʃɪft/|ca làm việc|The night *shift* starts at ten.|Ca đêm bắt đầu lúc mười giờ.
payroll|n|/ˈpeɪroʊl/|bảng lương|The *payroll* system had a problem this month.|Hệ thống tính lương gặp trục trặc tháng này.
budget|n|/ˈbʌdʒɪt/|ngân sách|The project is already over *budget*.|Dự án đã vượt ngân sách.
expense|n|/ɪkˈspens/|chi phí|Travel is our biggest *expense* this quarter.|Đi lại là khoản chi lớn nhất của chúng tôi quý này.
revenue|n|/ˈrevənuː/|doanh thu|Online sales increased our *revenue* by ten percent.|Bán hàng trực tuyến giúp doanh thu của chúng tôi tăng mười phần trăm.
profit|n|/ˈprɑːfɪt/|lợi nhuận|The company made a small *profit* last year.|Công ty có một khoản lợi nhuận nhỏ năm ngoái.
forecast|n|/ˈfɔːrkæst/|dự báo|The sales *forecast* for next month looks good.|Dự báo doanh số tháng tới có vẻ khả quan.
estimate|v|/ˈestɪmeɪt/|ước tính|We *estimate* that the work will take three weeks.|Chúng tôi ước tính công việc sẽ mất ba tuần.
quarter|n|/ˈkwɔːrtər/|quý (ba tháng)|Profits fell in the second *quarter*.|Lợi nhuận giảm trong quý hai.
annual|adj|/ˈænjuəl/|hằng năm|The *annual* report will be published in March.|Báo cáo thường niên sẽ được công bố vào tháng Ba.
launch|v|/lɔːntʃ/|ra mắt|They plan to *launch* the new app in June.|Họ dự định ra mắt ứng dụng mới vào tháng Sáu.
campaign|n|/kæmˈpeɪn/|chiến dịch|The advertising *campaign* was a great success.|Chiến dịch quảng cáo đã rất thành công.
client|n|/ˈklaɪənt/|khách hàng (dùng dịch vụ)|I am meeting an important *client* this afternoon.|Chiều nay tôi gặp một khách hàng quan trọng.
complaint|n|/kəmˈpleɪnt/|lời phàn nàn, khiếu nại|We received a *complaint* about the slow service.|Chúng tôi nhận được một khiếu nại về dịch vụ chậm.
survey|n|/ˈsɜːrveɪ/|cuộc khảo sát|Please take a few minutes to complete this *survey*.|Vui lòng dành vài phút để hoàn thành khảo sát này.
satisfied|adj|/ˈsætɪsfaɪd/|hài lòng|Most customers are *satisfied* with our service.|Đa số khách hàng hài lòng với dịch vụ của chúng tôi.
warranty|n|/ˈwɔːrənti/|bảo hành|This laptop comes with a two-year *warranty*.|Chiếc laptop này được bảo hành hai năm.
defective|adj|/dɪˈfektɪv/|bị lỗi (sản phẩm)|You can return *defective* products within thirty days.|Bạn có thể trả sản phẩm lỗi trong vòng ba mươi ngày.
replace|v|/rɪˈpleɪs/|thay thế|We need to *replace* the old printer.|Chúng ta cần thay cái máy in cũ.
maintenance|n|/ˈmeɪntənəns/|bảo trì|The elevator is closed for *maintenance*.|Thang máy đóng để bảo trì.
equipment|n|/ɪˈkwɪpmənt/|thiết bị|All office *equipment* must be turned off at night.|Mọi thiết bị văn phòng phải được tắt vào ban đêm.
facility|n|/fəˈsɪləti/|cơ sở, cơ sở vật chất|The new *facility* has a gym and a cafeteria.|Cơ sở mới có phòng gym và căng tin.
renovate|v|/ˈrenəveɪt/|cải tạo, sửa sang|The hotel will *renovate* its lobby this summer.|Khách sạn sẽ cải tạo sảnh vào mùa hè này.
lease|n|/liːs/|hợp đồng thuê|Our office *lease* ends in December.|Hợp đồng thuê văn phòng của chúng tôi hết hạn vào tháng Mười Hai.
venue|n|/ˈvenjuː/|địa điểm tổ chức|We need a larger *venue* for the event.|Chúng ta cần một địa điểm lớn hơn cho sự kiện.
conference|n|/ˈkɑːnfərəns/|hội nghị|She gave a talk at the *conference* in Hanoi.|Cô ấy có bài nói tại hội nghị ở Hà Nội.
register|v|/ˈredʒɪstər/|đăng ký|You must *register* before Friday to join the course.|Bạn phải đăng ký trước thứ Sáu để tham gia khóa học.
reserve|v|/rɪˈzɜːrv/|đặt trước|I would like to *reserve* a table for four.|Tôi muốn đặt một bàn cho bốn người.
itinerary|n|/aɪˈtɪnəreri/|lịch trình chuyến đi|Your travel *itinerary* is attached to this email.|Lịch trình chuyến đi của bạn được đính kèm trong email này.
accommodation|n|/əˌkɑːməˈdeɪʃn/|chỗ ở|The company pays for flights and *accommodation*.|Công ty chi trả vé máy bay và chỗ ở.
departure|n|/dɪˈpɑːrtʃər/|sự khởi hành|Please arrive two hours before your *departure*.|Vui lòng đến trước giờ khởi hành hai tiếng.
delay|n|/dɪˈleɪ/|sự chậm trễ|We apologize for the *delay* in our reply.|Chúng tôi xin lỗi vì phản hồi chậm trễ.
cancel|v|/ˈkænsl/|hủy|You can *cancel* your booking at any time.|Bạn có thể hủy đặt chỗ bất cứ lúc nào.
confirm|v|/kənˈfɜːrm/|xác nhận|Please *confirm* your attendance by email.|Vui lòng xác nhận tham dự qua email.
available|adj|/əˈveɪləbl/|có sẵn; rảnh|Are you *available* for a call tomorrow morning?|Sáng mai bạn có rảnh để gọi điện không?
convenient|adj|/kənˈviːniənt/|thuận tiện|Which time is more *convenient* for you?|Thời gian nào thuận tiện hơn cho bạn?
approve|v|/əˈpruːv/|phê duyệt|The director must *approve* every payment.|Giám đốc phải phê duyệt mọi khoản thanh toán.
authorize|v|/ˈɔːθəraɪz/|ủy quyền, cho phép|Only the manager can *authorize* a refund.|Chỉ quản lý mới có thể cho phép hoàn tiền.
policy|n|/ˈpɑːləsi/|chính sách|The company changed its remote work *policy*.|Công ty đã thay đổi chính sách làm việc từ xa.
comply|v|/kəmˈplaɪ/|tuân thủ (+ with)|All stores must *comply* with the safety rules.|Tất cả cửa hàng phải tuân thủ quy định an toàn.
regulation|n|/ˌreɡjəˈleɪʃn/|quy định|The new *regulation* affects all banks.|Quy định mới ảnh hưởng đến tất cả ngân hàng.
submit|v|/səbˈmɪt/|nộp|Please *submit* your application before noon.|Vui lòng nộp đơn trước buổi trưa.
attach|v|/əˈtætʃ/|đính kèm|I forgot to *attach* the file to the email.|Tôi quên đính kèm tệp vào email.
enclose|v|/ɪnˈkloʊz/|gửi kèm (trong thư, gói hàng)|Please *enclose* a copy of your receipt.|Vui lòng gửi kèm một bản sao biên lai.
respond|v|/rɪˈspɑːnd/|phản hồi (+ to)|We *respond* to all questions within one day.|Chúng tôi phản hồi mọi câu hỏi trong vòng một ngày.
inquire|v|/ɪnˈkwaɪər/|hỏi thông tin (+ about)|I am writing to *inquire* about the open position.|Tôi viết thư để hỏi về vị trí đang tuyển.
remind|v|/rɪˈmaɪnd/|nhắc nhở|Please *remind* me to call the bank.|Hãy nhắc tôi gọi cho ngân hàng.
notify|v|/ˈnoʊtɪfaɪ/|thông báo cho|We will *notify* you when your order is ready.|Chúng tôi sẽ báo cho bạn khi đơn hàng sẵn sàng.
announce|v|/əˈnaʊns/|công bố|The company will *announce* the results tomorrow.|Công ty sẽ công bố kết quả vào ngày mai.
brochure|n|/broʊˈʃʊr/|tờ giới thiệu, tập quảng cáo|The *brochure* describes all of our services.|Tập giới thiệu mô tả tất cả dịch vụ của chúng tôi.
advertise|v|/ˈædvərtaɪz/|quảng cáo|They *advertise* their products on social media.|Họ quảng cáo sản phẩm trên mạng xã hội.
competitive|adj|/kəmˈpetətɪv/|cạnh tranh|We offer high quality at a *competitive* price.|Chúng tôi cung cấp chất lượng cao với giá cạnh tranh.
reasonable|adj|/ˈriːznəbl/|hợp lý|The restaurant has good food at *reasonable* prices.|Nhà hàng có đồ ăn ngon với giá hợp lý.
affordable|adj|/əˈfɔːrdəbl/|vừa túi tiền|It is hard to find *affordable* housing in the city.|Thật khó tìm nhà ở vừa túi tiền trong thành phố.
discount|n|/ˈdɪskaʊnt/|giảm giá|Students get a *discount* on all books.|Sinh viên được giảm giá cho mọi cuốn sách.
valid|adj|/ˈvælɪd/|có hiệu lực, hợp lệ|This ticket is *valid* for one month.|Vé này có hiệu lực trong một tháng.
expire|v|/ɪkˈspaɪər/|hết hạn|Your password will *expire* in three days.|Mật khẩu của bạn sẽ hết hạn sau ba ngày.
renew|v|/rɪˈnuː/|gia hạn|Do you want to *renew* your membership?|Bạn có muốn gia hạn thẻ thành viên không?
subscribe|v|/səbˈskraɪb/|đăng ký theo dõi (+ to)|Many people *subscribe* to our newsletter.|Nhiều người đăng ký nhận bản tin của chúng tôi.
upgrade|v|/ˌʌpˈɡreɪd/|nâng cấp|We should *upgrade* our computers this year.|Chúng ta nên nâng cấp máy tính trong năm nay.
efficient|adj|/ɪˈfɪʃnt/|hiệu quả (ít tốn công sức)|The new process is faster and more *efficient*.|Quy trình mới nhanh hơn và hiệu quả hơn.
productive|adj|/prəˈdʌktɪv/|năng suất|I am most *productive* in the morning.|Tôi làm việc năng suất nhất vào buổi sáng.
reliable|adj|/rɪˈlaɪəbl/|đáng tin cậy|We need a *reliable* internet connection.|Chúng tôi cần một kết nối mạng ổn định.
temporary|adj|/ˈtempəreri/|tạm thời|This is only a *temporary* solution.|Đây chỉ là giải pháp tạm thời.
permanent|adj|/ˈpɜːrmənənt/|lâu dài, cố định|She was offered a *permanent* job after six months.|Cô ấy được mời làm việc chính thức sau sáu tháng.
mandatory|adj|/ˈmændətɔːri/|bắt buộc|The safety training is *mandatory* for new staff.|Khóa đào tạo an toàn là bắt buộc với nhân viên mới.
eligible|adj|/ˈelɪdʒəbl/|đủ điều kiện (+ for)|You are *eligible* for a free upgrade.|Bạn đủ điều kiện được nâng cấp miễn phí.
reimburse|v|/ˌriːɪmˈbɜːrs/|hoàn trả chi phí|The company will *reimburse* your travel costs.|Công ty sẽ hoàn lại chi phí đi lại của bạn.
allocate|v|/ˈæləkeɪt/|phân bổ|We need to *allocate* more time to testing.|Chúng ta cần phân bổ thêm thời gian cho việc kiểm thử.
coordinate|v|/koʊˈɔːrdɪneɪt/|điều phối|She will *coordinate* the work of three teams.|Cô ấy sẽ điều phối công việc của ba nhóm.
delegate|v|/ˈdelɪɡeɪt/|giao việc, ủy thác|A good manager knows how to *delegate* tasks.|Một quản lý giỏi biết cách giao việc.
evaluate|v|/ɪˈvæljueɪt/|đánh giá|We *evaluate* every supplier once a year.|Chúng tôi đánh giá mọi nhà cung cấp mỗi năm một lần.
outcome|n|/ˈaʊtkʌm/|kết quả|Nobody could predict the *outcome* of the vote.|Không ai đoán được kết quả cuộc bỏ phiếu.
proposal|n|/prəˈpoʊzl/|đề xuất|The board accepted our *proposal* without changes.|Ban giám đốc chấp nhận đề xuất của chúng tôi mà không sửa gì.
merger|n|/ˈmɜːrdʒər/|sự sáp nhập|The *merger* created the largest bank in the country.|Vụ sáp nhập tạo ra ngân hàng lớn nhất nước.
acquire|v|/əˈkwaɪər/|mua lại; đạt được|The group plans to *acquire* a small software company.|Tập đoàn dự định mua lại một công ty phần mềm nhỏ.
transaction|n|/trænˈzækʃn/|giao dịch|Each *transaction* is recorded in the system.|Mỗi giao dịch đều được ghi lại trong hệ thống.
representative|n|/ˌreprɪˈzentətɪv/|người đại diện|A sales *representative* will contact you soon.|Một đại diện bán hàng sẽ sớm liên hệ với bạn.
extend|v|/ɪkˈstend/|kéo dài, gia hạn|Could you *extend* the deadline by two days?|Bạn có thể gia hạn thêm hai ngày không?
exceed|v|/ɪkˈsiːd/|vượt quá|Sales are expected to *exceed* our target.|Doanh số dự kiến sẽ vượt mục tiêu của chúng tôi.
commission|n|/kəˈmɪʃn/|tiền hoa hồng|Sales staff earn a *commission* on every order.|Nhân viên bán hàng được hưởng hoa hồng trên mỗi đơn hàng.
`,
    },
    {
      id: 'data',
      name: 'Dữ liệu và công nghệ',
      words: `
pipeline|n|/ˈpaɪplaɪn/|luồng xử lý dữ liệu|The *pipeline* runs every hour and loads new orders.|Luồng xử lý chạy mỗi giờ và nạp các đơn hàng mới.
query|n|/ˈkwɪri/|câu truy vấn|This *query* takes ten minutes to finish.|Câu truy vấn này mất mười phút để chạy xong.
schema|n|/ˈskiːmə/|lược đồ, cấu trúc dữ liệu|The source team changed the *schema* without telling us.|Nhóm nguồn đã đổi cấu trúc dữ liệu mà không báo cho chúng tôi.
ingest|v|/ɪnˈdʒest/|thu nạp dữ liệu|We *ingest* millions of events every day.|Chúng tôi thu nạp hàng triệu sự kiện mỗi ngày.
batch|n|/bætʃ/|lô, mẻ|The files are processed in one *batch* at midnight.|Các tệp được xử lý trong một lô lúc nửa đêm.
latency|n|/ˈleɪtnsi/|độ trễ|Users complained about the high *latency*.|Người dùng phàn nàn về độ trễ cao.
throughput|n|/ˈθruːpʊt/|thông lượng|Adding more workers improved the *throughput*.|Thêm máy xử lý đã cải thiện thông lượng.
scalable|adj|/ˈskeɪləbl/|có khả năng mở rộng|We need a *scalable* design for next year.|Chúng ta cần một thiết kế có thể mở rộng cho năm tới.
deploy|v|/dɪˈplɔɪ/|triển khai|We never *deploy* on Friday afternoon.|Chúng tôi không bao giờ triển khai vào chiều thứ Sáu.
roll back|phr|/roʊl bæk/|quay lại phiên bản trước|We had to *roll back* the last release.|Chúng tôi phải quay lại bản trước bản phát hành vừa rồi.
outage|n|/ˈaʊtɪdʒ/|sự cố ngừng dịch vụ|The *outage* lasted for almost two hours.|Sự cố ngừng dịch vụ kéo dài gần hai tiếng.
downtime|n|/ˈdaʊntaɪm/|thời gian hệ thống ngừng chạy|The update can be done without any *downtime*.|Bản cập nhật có thể làm mà không cần ngừng hệ thống.
bottleneck|n|/ˈbɑːtlnek/|điểm nghẽn|The database is the *bottleneck* in our system.|Cơ sở dữ liệu là điểm nghẽn trong hệ thống của chúng tôi.
redundant|adj|/rɪˈdʌndənt/|dư thừa; dự phòng|We removed the *redundant* columns from the table.|Chúng tôi đã xóa các cột dư thừa khỏi bảng.
restore|v|/rɪˈstɔːr/|khôi phục|It took an hour to *restore* the data from the backup.|Mất một tiếng để khôi phục dữ liệu từ bản sao lưu.
migrate|v|/ˈmaɪɡreɪt/|di chuyển, chuyển đổi hệ thống|They plan to *migrate* everything to the cloud.|Họ dự định chuyển mọi thứ lên đám mây.
partition|n|/pɑːrˈtɪʃn/|phân vùng|Each *partition* holds the data for one day.|Mỗi phân vùng chứa dữ liệu của một ngày.
duplicate|adj|/ˈduːplɪkət/|trùng lặp|The report was wrong because of *duplicate* rows.|Báo cáo sai vì có các dòng trùng lặp.
consistent|adj|/kənˈsɪstənt/|nhất quán|The numbers must be *consistent* across all reports.|Các con số phải nhất quán giữa mọi báo cáo.
integrity|n|/ɪnˈteɡrəti/|tính toàn vẹn; sự chính trực|These checks protect the *integrity* of our data.|Các bước kiểm tra này bảo vệ tính toàn vẹn của dữ liệu.
reconcile|v|/ˈrekənsaɪl/|đối soát|We *reconcile* the payments with the bank every night.|Chúng tôi đối soát các khoản thanh toán với ngân hàng mỗi tối.
validate|v|/ˈvælɪdeɪt/|kiểm tra tính hợp lệ|Always *validate* the input before you save it.|Luôn kiểm tra dữ liệu đầu vào trước khi lưu.
transform|v|/trænsˈfɔːrm/|biến đổi|We *transform* the raw data into clean tables.|Chúng tôi biến dữ liệu thô thành các bảng sạch.
aggregate|v|/ˈæɡrɪɡeɪt/|tổng hợp|The job will *aggregate* sales by city and month.|Tác vụ sẽ tổng hợp doanh số theo thành phố và tháng.
constraint|n|/kənˈstreɪnt/|ràng buộc, giới hạn|Time is our biggest *constraint* on this project.|Thời gian là giới hạn lớn nhất của chúng tôi trong dự án này.
dependency|n|/dɪˈpendənsi/|sự phụ thuộc; thành phần phụ thuộc|This task has a *dependency* on the previous one.|Tác vụ này phụ thuộc vào tác vụ trước đó.
trigger|v|/ˈtrɪɡər/|kích hoạt|A new file will *trigger* the next job.|Một tệp mới sẽ kích hoạt tác vụ kế tiếp.
monitor|v|/ˈmɑːnɪtər/|theo dõi, giám sát|We *monitor* the system day and night.|Chúng tôi giám sát hệ thống ngày đêm.
alert|n|/əˈlɜːrt/|cảnh báo|I got an *alert* at three in the morning.|Tôi nhận được cảnh báo lúc ba giờ sáng.
threshold|n|/ˈθreʃhoʊld/|ngưỡng|Send a warning when the error rate passes the *threshold*.|Gửi cảnh báo khi tỷ lệ lỗi vượt ngưỡng.
troubleshoot|v|/ˈtrʌblʃuːt/|tìm và xử lý sự cố|She showed me how to *troubleshoot* network problems.|Cô ấy chỉ tôi cách tìm và xử lý sự cố mạng.
root cause|n|/ruːt kɔːz/|nguyên nhân gốc rễ|We still do not know the *root cause* of the failure.|Chúng tôi vẫn chưa biết nguyên nhân gốc của lỗi.
workaround|n|/ˈwɜːrkəraʊnd/|cách xử lý tạm|There is a simple *workaround* for this bug.|Có một cách xử lý tạm đơn giản cho lỗi này.
refactor|v|/ˌriːˈfæktər/|cấu trúc lại mã nguồn|We should *refactor* this code before adding features.|Chúng ta nên cấu trúc lại đoạn mã này trước khi thêm tính năng.
documentation|n|/ˌdɑːkjumenˈteɪʃn/|tài liệu hướng dẫn|Good *documentation* saves everyone a lot of time.|Tài liệu tốt giúp mọi người tiết kiệm nhiều thời gian.
repository|n|/rɪˈpɑːzətɔːri/|kho mã nguồn|You can find the code in our public *repository*.|Bạn có thể tìm thấy mã trong kho công khai của chúng tôi.
release|n|/rɪˈliːs/|bản phát hành|The next *release* will fix this problem.|Bản phát hành tiếp theo sẽ sửa lỗi này.
configure|v|/kənˈfɪɡjər/|cấu hình|You need to *configure* the server before you start.|Bạn cần cấu hình máy chủ trước khi bắt đầu.
credentials|n|/krəˈdenʃlz/|thông tin đăng nhập|Never store your *credentials* in the code.|Đừng bao giờ lưu thông tin đăng nhập trong mã nguồn.
encrypt|v|/ɪnˈkrɪpt/|mã hóa|We *encrypt* all personal data before we store it.|Chúng tôi mã hóa mọi dữ liệu cá nhân trước khi lưu.
permission|n|/pərˈmɪʃn/|quyền; sự cho phép|You do not have *permission* to open this file.|Bạn không có quyền mở tệp này.
sensitive|adj|/ˈsensətɪv/|nhạy cảm|Phone numbers are *sensitive* information.|Số điện thoại là thông tin nhạy cảm.
retention|n|/rɪˈtenʃn/|sự lưu giữ|Our data *retention* period is ninety days.|Thời hạn lưu giữ dữ liệu của chúng tôi là chín mươi ngày.
compress|v|/kəmˈpres/|nén|We *compress* old files to save space.|Chúng tôi nén các tệp cũ để tiết kiệm dung lượng.
cost-effective|adj|/ˌkɔːst ɪˈfektɪv/|tiết kiệm chi phí|This is the most *cost-effective* option for a small team.|Đây là lựa chọn tiết kiệm nhất cho một nhóm nhỏ.
trade-off|n|/ˈtreɪd ɔːf/|sự đánh đổi|There is a *trade-off* between speed and cost.|Có sự đánh đổi giữa tốc độ và chi phí.
optimize|v|/ˈɑːptɪmaɪz/|tối ưu|I learned how to *optimize* slow queries.|Tôi đã học cách tối ưu các câu truy vấn chậm.
overhead|n|/ˈoʊvərhed/|chi phí phụ trội|Too many small files create extra *overhead*.|Quá nhiều tệp nhỏ tạo ra chi phí phụ trội.
concurrent|adj|/kənˈkɜːrənt/|đồng thời|The system supports a thousand *concurrent* users.|Hệ thống hỗ trợ một nghìn người dùng đồng thời.
fault-tolerant|adj|/ˈfɔːlt ˌtɑːlərənt/|chịu lỗi|A *fault-tolerant* system keeps running when one part fails.|Hệ thống chịu lỗi vẫn chạy khi một phần bị hỏng.
real-time|adj|/ˈriːəl taɪm/|theo thời gian thực|The team built a *real-time* dashboard for drivers.|Nhóm đã xây một bảng theo dõi thời gian thực cho tài xế.
legacy|adj|/ˈleɡəsi/|cũ, kế thừa (hệ thống)|Nobody wants to touch the *legacy* system.|Không ai muốn đụng vào hệ thống cũ.
integrate|v|/ˈɪntɪɡreɪt/|tích hợp|It is easy to *integrate* this tool with our platform.|Tích hợp công cụ này với nền tảng của chúng tôi rất dễ.
stakeholder|n|/ˈsteɪkhoʊldər/|bên liên quan|Every *stakeholder* wants a different report.|Mỗi bên liên quan lại muốn một báo cáo khác nhau.
requirement|n|/rɪˈkwaɪərmənt/|yêu cầu|The main *requirement* is that the data is correct.|Yêu cầu chính là dữ liệu phải đúng.
insight|n|/ˈɪnsaɪt/|hiểu biết sâu rút ra từ dữ liệu|The report gave us an *insight* into customer behavior.|Báo cáo giúp chúng tôi hiểu sâu hơn về hành vi khách hàng.
metric|n|/ˈmetrɪk/|chỉ số đo lường|The most important *metric* is the number of active users.|Chỉ số quan trọng nhất là số người dùng hoạt động.
anomaly|n|/əˈnɑːməli/|điểm bất thường|The system found an *anomaly* in the payment data.|Hệ thống phát hiện một điểm bất thường trong dữ liệu thanh toán.
trend|n|/trend/|xu hướng|The chart shows a clear upward *trend*.|Biểu đồ cho thấy xu hướng tăng rõ rệt.
correlation|n|/ˌkɔːrəˈleɪʃn/|sự tương quan|There is a strong *correlation* between price and demand.|Có sự tương quan mạnh giữa giá và nhu cầu.
assumption|n|/əˈsʌmpʃn/|giả định|Our plan was based on a wrong *assumption*.|Kế hoạch của chúng tôi dựa trên một giả định sai.
accurate|adj|/ˈækjərət/|chính xác|We need *accurate* data to make good decisions.|Chúng tôi cần dữ liệu chính xác để ra quyết định tốt.
data warehouse|n|/ˈdeɪtə ˌwerhaʊs/|kho dữ liệu|Analysts use the *data warehouse* to build reports.|Các nhà phân tích dùng kho dữ liệu để làm báo cáo.
idempotent|adj|/ˌaɪdemˈpoʊtənt/|chạy lại nhiều lần vẫn cho cùng kết quả|The job is *idempotent*, so you can safely run it again.|Tác vụ chạy lại vẫn cho cùng kết quả, nên bạn có thể chạy lại an toàn.
backfill|v|/ˈbækfɪl/|nạp bù dữ liệu cũ|We need to *backfill* the data for last week.|Chúng ta cần nạp bù dữ liệu của tuần trước.
incremental|adj|/ˌɪŋkrəˈmentl/|tăng dần, theo từng phần|An *incremental* load only reads the new rows.|Nạp tăng dần chỉ đọc các dòng mới.
snapshot|n|/ˈsnæpʃɑːt/|bản chụp tại một thời điểm|We keep a daily *snapshot* of the table.|Chúng tôi giữ một bản chụp hằng ngày của bảng.
lineage|n|/ˈlɪniɪdʒ/|nguồn gốc và đường đi của dữ liệu|Data *lineage* shows where each number comes from.|Nguồn gốc dữ liệu cho biết mỗi con số đến từ đâu.
implement|v|/ˈɪmplɪment/|hiện thực hóa, triển khai|It took two weeks to *implement* the new feature.|Mất hai tuần để làm xong tính năng mới.
handle|v|/ˈhændl/|xử lý|This server can *handle* a lot of traffic.|Máy chủ này có thể xử lý nhiều lưu lượng truy cập.
failure|n|/ˈfeɪljər/|lỗi, sự thất bại|A disk *failure* caused the problem last night.|Hỏng ổ đĩa đã gây ra sự cố tối qua.
recover|v|/rɪˈkʌvər/|phục hồi|The service will *recover* by itself in a few minutes.|Dịch vụ sẽ tự phục hồi sau vài phút.
execute|v|/ˈeksɪkjuːt/|thực thi|The system will *execute* the tasks in order.|Hệ thống sẽ thực thi các tác vụ theo thứ tự.
capacity|n|/kəˈpæsəti/|sức chứa, công suất|The cluster is running at full *capacity*.|Cụm máy đang chạy hết công suất.
robust|adj|/roʊˈbʌst/|vững chắc, bền bỉ|We need a more *robust* way to handle errors.|Chúng ta cần một cách xử lý lỗi vững chắc hơn.
feature|n|/ˈfiːtʃər/|tính năng|Users asked for this *feature* many times.|Người dùng đã yêu cầu tính năng này nhiều lần.
issue|n|/ˈɪʃuː/|vấn đề|Please report any *issue* to the support team.|Vui lòng báo mọi vấn đề cho nhóm hỗ trợ.
scope|n|/skoʊp/|phạm vi (dự án)|This feature is outside the *scope* of the project.|Tính năng này nằm ngoài phạm vi của dự án.
break down|phr|/breɪk daʊn/|chia nhỏ; hỏng|Let us *break down* the project into small tasks.|Hãy chia dự án thành các việc nhỏ.
access|n|/ˈækses/|quyền truy cập|I need *access* to the production database.|Tôi cần quyền truy cập cơ sở dữ liệu vận hành thật.
`,
    },
    {
      id: 'interview',
      name: 'Phỏng vấn xin việc',
      words: `
strength|n|/streŋθ/|điểm mạnh|My greatest *strength* is solving problems calmly.|Điểm mạnh lớn nhất của tôi là bình tĩnh giải quyết vấn đề.
weakness|n|/ˈwiːknəs/|điểm yếu|Public speaking used to be my main *weakness*.|Nói trước đám đông từng là điểm yếu chính của tôi.
background|n|/ˈbækɡraʊnd/|nền tảng, xuất thân|I have a *background* in computer science.|Tôi có nền tảng về khoa học máy tính.
achievement|n|/əˈtʃiːvmənt/|thành tựu|What is your proudest *achievement* so far?|Thành tựu bạn tự hào nhất đến nay là gì?
accomplish|v|/əˈkɑːmplɪʃ/|hoàn thành, đạt được|What do you want to *accomplish* in your first year?|Bạn muốn đạt được điều gì trong năm đầu tiên?
challenge|n|/ˈtʃælɪndʒ/|thử thách|The biggest *challenge* was working with messy data.|Thử thách lớn nhất là làm việc với dữ liệu lộn xộn.
responsible for|phr|/rɪˈspɑːnsəbl fɔːr/|chịu trách nhiệm về|I was *responsible for* the data quality checks.|Tôi chịu trách nhiệm về các bước kiểm tra chất lượng dữ liệu.
initiative|n|/ɪˈnɪʃətɪv/|sự chủ động|She took the *initiative* and fixed the problem herself.|Cô ấy chủ động tự sửa lỗi.
proactive|adj|/ˌproʊˈæktɪv/|chủ động|They want someone who is *proactive* and curious.|Họ muốn một người chủ động và ham học hỏi.
motivated|adj|/ˈmoʊtɪveɪtɪd/|có động lực|I stay *motivated* by setting small goals.|Tôi giữ động lực bằng cách đặt các mục tiêu nhỏ.
passionate about|phr|/ˈpæʃənət əˈbaʊt/|đam mê về|I am *passionate about* building useful products.|Tôi đam mê xây dựng các sản phẩm hữu ích.
eager|adj|/ˈiːɡər/|háo hức, sẵn lòng|I am *eager* to learn from experienced engineers.|Tôi rất muốn học hỏi từ các kỹ sư giàu kinh nghiệm.
adapt|v|/əˈdæpt/|thích nghi (+ to)|I can *adapt* quickly to new tools.|Tôi có thể thích nghi nhanh với công cụ mới.
flexible|adj|/ˈfleksəbl/|linh hoạt|My schedule is *flexible* in the afternoon.|Lịch của tôi linh hoạt vào buổi chiều.
detail-oriented|adj|/ˈdiːteɪl ˌɔːrientɪd/|chú ý đến chi tiết|This job needs a *detail-oriented* person.|Công việc này cần một người chú ý đến chi tiết.
self-taught|adj|/ˌself ˈtɔːt/|tự học|He is a *self-taught* programmer.|Anh ấy là một lập trình viên tự học.
hands-on|adj|/ˌhændz ˈɑːn/|thực hành, thực tế|I want more *hands-on* experience with big data.|Tôi muốn có thêm kinh nghiệm thực tế với dữ liệu lớn.
internship|n|/ˈɪntɜːrnʃɪp/|kỳ thực tập|I am looking for a six-month *internship*.|Tôi đang tìm một kỳ thực tập sáu tháng.
graduate|v|/ˈɡrædʒueɪt/|tốt nghiệp (+ from)|I will *graduate* from university next year.|Tôi sẽ tốt nghiệp đại học vào năm tới.
major|n|/ˈmeɪdʒər/|chuyên ngành|My *major* at university is data science.|Chuyên ngành của tôi ở đại học là khoa học dữ liệu.
certificate|n|/sərˈtɪfɪkət/|chứng chỉ|Do you have an English *certificate*?|Bạn có chứng chỉ tiếng Anh không?
relevant|adj|/ˈreləvənt/|liên quan, phù hợp|Tell me about your *relevant* experience.|Hãy kể về kinh nghiệm liên quan của bạn.
expertise|n|/ˌekspɜːrˈtiːz/|chuyên môn|She has *expertise* in cloud technology.|Cô ấy có chuyên môn về công nghệ đám mây.
fundamental|adj|/ˌfʌndəˈmentl/|nền tảng, cơ bản|You need a *fundamental* knowledge of databases.|Bạn cần kiến thức nền tảng về cơ sở dữ liệu.
familiar with|phr|/fəˈmɪliər wɪð/|quen thuộc với|Are you *familiar with* this programming language?|Bạn có quen với ngôn ngữ lập trình này không?
proficient in|phr|/prəˈfɪʃnt ɪn/|thành thạo|She is *proficient in* both English and French.|Cô ấy thành thạo cả tiếng Anh lẫn tiếng Pháp.
collaborate|v|/kəˈlæbəreɪt/|cộng tác (+ with)|I often *collaborate* with the design team.|Tôi thường cộng tác với nhóm thiết kế.
contribute|v|/kənˈtrɪbjuːt/|đóng góp (+ to)|I hope to *contribute* to your success.|Tôi hy vọng đóng góp vào thành công của công ty.
mentor|n|/ˈmentɔːr/|người hướng dẫn|My *mentor* taught me how to review code.|Người hướng dẫn dạy tôi cách đánh giá mã nguồn.
resolve|v|/rɪˈzɑːlv/|giải quyết|We managed to *resolve* the issue in one hour.|Chúng tôi đã giải quyết được vấn đề trong một giờ.
conflict|n|/ˈkɑːnflɪkt/|mâu thuẫn|How do you deal with *conflict* in a team?|Bạn xử lý mâu thuẫn trong nhóm thế nào?
under pressure|phr|/ˈʌndər ˈpreʃər/|dưới áp lực|He makes good decisions *under pressure*.|Anh ấy ra quyết định tốt dưới áp lực.
prioritize|v|/praɪˈɔːrətaɪz/|ưu tiên|I *prioritize* the tasks that affect customers.|Tôi ưu tiên những việc ảnh hưởng đến khách hàng.
long-term|adj|/ˌlɔːŋ ˈtɜːrm/|dài hạn|What is your *long-term* career goal?|Mục tiêu nghề nghiệp dài hạn của bạn là gì?
opportunity|n|/ˌɑːpərˈtuːnəti/|cơ hội|Thank you for the *opportunity* to talk with you.|Cảm ơn vì cơ hội được trò chuyện với anh chị.
career path|n|/kəˈrɪr pæθ/|lộ trình nghề nghiệp|What does the *career path* look like for this role?|Lộ trình nghề nghiệp của vị trí này ra sao?
expectation|n|/ˌekspekˈteɪʃn/|kỳ vọng|What is your salary *expectation*?|Mức lương kỳ vọng của bạn là bao nhiêu?
salary|n|/ˈsæləri/|lương|The *salary* depends on your experience.|Mức lương phụ thuộc vào kinh nghiệm của bạn.
benefits|n|/ˈbenɪfɪts/|phúc lợi|The *benefits* include health insurance and free lunch.|Phúc lợi gồm bảo hiểm sức khỏe và bữa trưa miễn phí.
probation|n|/proʊˈbeɪʃn/|thử việc|The *probation* period lasts two months.|Thời gian thử việc kéo dài hai tháng.
onboarding|n|/ˈɑːnbɔːrdɪŋ/|quá trình hội nhập nhân viên mới|The *onboarding* process takes about one week.|Quá trình hội nhập nhân viên mới mất khoảng một tuần.
follow up|phr|/ˈfɑːloʊ ʌp/|liên hệ lại, theo dõi tiếp|I will *follow up* with an email tomorrow.|Tôi sẽ liên hệ lại bằng email vào ngày mai.
look forward to|phr|/lʊk ˈfɔːrwərd tuː/|mong chờ (+ V-ing)|I *look forward to* hearing from you.|Tôi mong nhận được phản hồi từ anh chị.
reference|n|/ˈrefrəns/|người giới thiệu, thư giới thiệu|My professor agreed to be my *reference*.|Giáo sư của tôi đồng ý làm người giới thiệu cho tôi.
learning curve|n|/ˈlɜːrnɪŋ kɜːrv/|quá trình học lúc đầu (dễ hay khó)|This tool has a steep *learning curve*.|Công cụ này lúc đầu khá khó học.
figure out|phr|/ˈfɪɡjər aʊt/|tìm ra, hiểu ra|It took me a day to *figure out* the problem.|Tôi mất một ngày để tìm ra vấn đề.
impact|n|/ˈɪmpækt/|tác động|I want my work to have a real *impact*.|Tôi muốn công việc của mình tạo ra tác động thật sự.
candidate|n|/ˈkændɪdət/|ứng viên|She was the best *candidate* for the job.|Cô ấy là ứng viên tốt nhất cho công việc.
apply for|phr|/əˈplaɪ fɔːr/|nộp đơn ứng tuyển|I would like to *apply for* the trainee position.|Tôi muốn ứng tuyển vị trí thực tập sinh.
teamwork|n|/ˈtiːmwɜːrk/|làm việc nhóm|Good *teamwork* made the project successful.|Làm việc nhóm tốt đã giúp dự án thành công.
`,
    },
    {
      id: 'daily',
      name: 'Giao tiếp và IELTS',
      words: `
commute|n|/kəˈmjuːt/|quãng đường đi làm, đi học|My daily *commute* takes about forty minutes.|Mỗi ngày tôi mất khoảng bốn mươi phút đi làm.
neighborhood|n|/ˈneɪbərhʊd/|khu phố|I live in a quiet *neighborhood* near the river.|Tôi sống ở một khu phố yên tĩnh gần sông.
traffic jam|n|/ˈtræfɪk dʒæm/|kẹt xe|I was late because of a *traffic jam*.|Tôi đến trễ vì kẹt xe.
pollution|n|/pəˈluːʃn/|ô nhiễm|Air *pollution* is worse in the winter.|Ô nhiễm không khí nặng hơn vào mùa đông.
environment|n|/ɪnˈvaɪrənmənt/|môi trường|Plastic bags are bad for the *environment*.|Túi nhựa có hại cho môi trường.
sustainable|adj|/səˈsteɪnəbl/|bền vững|Cities need *sustainable* public transport.|Các thành phố cần giao thông công cộng bền vững.
consume|v|/kənˈsuːm/|tiêu thụ|Large cars *consume* more fuel.|Xe lớn tiêu thụ nhiều nhiên liệu hơn.
habit|n|/ˈhæbɪt/|thói quen|Reading before bed is a good *habit*.|Đọc sách trước khi ngủ là một thói quen tốt.
balance|n|/ˈbæləns/|sự cân bằng|It is hard to find a *balance* between work and life.|Thật khó tìm được sự cân bằng giữa công việc và cuộc sống.
exhausted|adj|/ɪɡˈzɔːstɪd/|kiệt sức|I was *exhausted* after the long flight.|Tôi kiệt sức sau chuyến bay dài.
concentrate|v|/ˈkɑːnsntreɪt/|tập trung (+ on)|I cannot *concentrate* when the music is loud.|Tôi không thể tập trung khi nhạc quá to.
distract|v|/dɪˈstrækt/|làm xao nhãng|My phone can easily *distract* me from studying.|Điện thoại dễ làm tôi xao nhãng việc học.
procrastinate|v|/proʊˈkræstɪneɪt/|trì hoãn|I often *procrastinate* when a task is boring.|Tôi hay trì hoãn khi công việc nhàm chán.
gradually|adv|/ˈɡrædʒuəli/|dần dần|My English is *gradually* getting better.|Tiếng Anh của tôi đang dần tốt hơn.
significant|adj|/sɪɡˈnɪfɪkənt/|đáng kể|There was a *significant* rise in prices.|Giá cả đã tăng đáng kể.
decline|v|/dɪˈklaɪn/|giảm; từ chối|The number of visitors began to *decline* in May.|Số du khách bắt đầu giảm vào tháng Năm.
fluctuate|v|/ˈflʌktʃueɪt/|dao động|Oil prices *fluctuate* from week to week.|Giá dầu dao động từ tuần này sang tuần khác.
remain|v|/rɪˈmeɪn/|vẫn, duy trì|The price will *remain* the same this year.|Giá sẽ vẫn giữ nguyên trong năm nay.
approximately|adv|/əˈprɑːksɪmətli/|xấp xỉ|The trip takes *approximately* three hours.|Chuyến đi mất xấp xỉ ba tiếng.
majority|n|/məˈdʒɔːrəti/|đa số|The *majority* of students live near campus.|Đa số sinh viên sống gần trường.
compare|v|/kəmˈper/|so sánh|Always *compare* prices before you buy.|Luôn so sánh giá trước khi mua.
despite|prep|/dɪˈspaɪt/|mặc dù (+ danh từ, V-ing)|We went out *despite* the heavy rain.|Chúng tôi vẫn ra ngoài dù trời mưa to.
consequence|n|/ˈkɑːnsəkwens/|hậu quả|Poor sleep has a serious *consequence* for your health.|Ngủ kém gây hậu quả nghiêm trọng cho sức khỏe.
drawback|n|/ˈdrɔːbæk/|nhược điểm|The only *drawback* of the house is its size.|Nhược điểm duy nhất của ngôi nhà là diện tích.
argue|v|/ˈɑːrɡjuː/|tranh luận, lập luận|Some people *argue* that homework is useless.|Một số người cho rằng bài tập về nhà là vô ích.
evidence|n|/ˈevɪdəns/|bằng chứng|There is no *evidence* that this medicine works.|Không có bằng chứng cho thấy thuốc này hiệu quả.
perspective|n|/pərˈspektɪv/|góc nhìn|Living abroad changed my *perspective* on life.|Sống ở nước ngoài đã thay đổi góc nhìn của tôi về cuộc sống.
influence|v|/ˈɪnfluəns/|ảnh hưởng đến|Friends strongly *influence* the way we think.|Bạn bè ảnh hưởng mạnh đến cách chúng ta suy nghĩ.
affect|v|/əˈfekt/|tác động đến|The weather can *affect* your mood.|Thời tiết có thể tác động đến tâm trạng của bạn.
prevent|v|/prɪˈvent/|ngăn ngừa|Washing your hands helps *prevent* illness.|Rửa tay giúp ngăn ngừa bệnh tật.
encourage|v|/ɪnˈkɜːrɪdʒ/|khuyến khích|My parents *encourage* me to travel more.|Bố mẹ khuyến khích tôi đi du lịch nhiều hơn.
avoid|v|/əˈvɔɪd/|tránh (+ V-ing)|Try to *avoid* drinking coffee at night.|Cố gắng tránh uống cà phê vào ban đêm.
afford|v|/əˈfɔːrd/|đủ tiền, đủ khả năng (+ to V)|I cannot *afford* to buy a new phone.|Tôi không đủ tiền mua điện thoại mới.
tend to|phr|/tend tuː/|có xu hướng|People *tend to* eat more when they are stressed.|Mọi người có xu hướng ăn nhiều hơn khi căng thẳng.
get used to|phr|/ɡet ˈjuːst tuː/|quen dần với (+ V-ing)|You will *get used to* the cold weather.|Bạn sẽ quen dần với thời tiết lạnh.
run out of|phr|/rʌn aʊt əv/|hết, cạn|We are about to *run out of* milk.|Nhà mình sắp hết sữa.
put off|phr|/pʊt ɔːf/|trì hoãn|Do not *put off* your work until the last minute.|Đừng trì hoãn công việc đến phút cuối.
give up|phr|/ɡɪv ʌp/|từ bỏ|Never *give up* on your dreams.|Đừng bao giờ từ bỏ ước mơ.
keep up with|phr|/kiːp ʌp wɪð/|theo kịp|It is difficult to *keep up with* new technology.|Thật khó để theo kịp công nghệ mới.
turn down|phr|/tɜːrn daʊn/|từ chối; vặn nhỏ|She had to *turn down* the job offer.|Cô ấy phải từ chối lời mời làm việc.
come up with|phr|/kʌm ʌp wɪð/|nghĩ ra (ý tưởng)|We need to *come up with* a better plan.|Chúng ta cần nghĩ ra kế hoạch tốt hơn.
look into|phr|/lʊk ˈɪntuː/|xem xét, tìm hiểu|The police will *look into* the matter.|Cảnh sát sẽ xem xét vụ việc.
carry out|phr|/ˈkæri aʊt/|tiến hành|Scientists will *carry out* more tests this month.|Các nhà khoa học sẽ tiến hành thêm thử nghiệm trong tháng này.
take part in|phr|/teɪk pɑːrt ɪn/|tham gia|Over fifty students will *take part in* the contest.|Hơn năm mươi sinh viên sẽ tham gia cuộc thi.
depend on|phr|/dɪˈpend ɑːn/|phụ thuộc vào|Our plans *depend on* the weather.|Kế hoạch của chúng tôi phụ thuộc vào thời tiết.
pay attention to|phr|/peɪ əˈtenʃn tuː/|chú ý đến|Please *pay attention to* the small details.|Hãy chú ý đến các chi tiết nhỏ.
make sense|phr|/meɪk sens/|có lý, hợp lý|Your explanation does not *make sense* to me.|Tôi thấy lời giải thích của bạn không hợp lý.
in advance|phr|/ɪn ədˈvæns/|trước, sớm|You should book your tickets *in advance*.|Bạn nên đặt vé trước.
on purpose|phr|/ɑːn ˈpɜːrpəs/|cố ý|I am sorry, I did not do it *on purpose*.|Tôi xin lỗi, tôi không cố ý làm vậy.
apparently|adv|/əˈpærəntli/|nghe nói, có vẻ như|*Apparently*, the store is closed on Sundays.|Nghe nói cửa hàng đóng cửa vào Chủ nhật.
hardly|adv|/ˈhɑːrdli/|hầu như không|I could *hardly* hear what she said.|Tôi hầu như không nghe được cô ấy nói gì.
worth|adj|/wɜːrθ/|đáng (+ V-ing, danh từ)|This museum is *worth* visiting twice.|Bảo tàng này đáng để ghé thăm hai lần.
curious|adj|/ˈkjʊriəs/|tò mò|Children are naturally *curious* about the world.|Trẻ em vốn tò mò về thế giới.
grateful|adj|/ˈɡreɪtfl/|biết ơn|I am very *grateful* for your help.|Tôi rất biết ơn sự giúp đỡ của bạn.
disappointed|adj|/ˌdɪsəˈpɔɪntɪd/|thất vọng|She was *disappointed* with her exam results.|Cô ấy thất vọng với kết quả thi.
embarrassed|adj|/ɪmˈbærəst/|ngượng, xấu hổ|I felt *embarrassed* when I forgot his name.|Tôi thấy ngượng khi quên tên anh ấy.
confident|adj|/ˈkɑːnfɪdənt/|tự tin|Practice will make you more *confident*.|Luyện tập sẽ giúp bạn tự tin hơn.
recommend|v|/ˌrekəˈmend/|giới thiệu, khuyên (+ V-ing)|Can you *recommend* a good place to eat?|Bạn có thể giới thiệu một chỗ ăn ngon không?
apologize|v|/əˈpɑːlədʒaɪz/|xin lỗi (+ for)|He called to *apologize* for being late.|Anh ấy gọi để xin lỗi vì đến muộn.
appreciate|v|/əˈpriːʃieɪt/|trân trọng, cảm kích|I really *appreciate* your quick reply.|Tôi rất cảm kích vì bạn trả lời nhanh.
achieve|v|/əˈtʃiːv/|đạt được|You can *achieve* a lot in one year.|Bạn có thể đạt được nhiều điều trong một năm.
admit|v|/ədˈmɪt/|thừa nhận|He *admitted* that he was wrong.|Anh ấy thừa nhận mình đã sai.
advantage|n|/ədˈvæntɪdʒ/|lợi thế, ưu điểm|Speaking two languages is a big *advantage*.|Nói được hai thứ tiếng là một lợi thế lớn.
advice|n|/ədˈvaɪs/|lời khuyên|Can I ask you for some *advice*?|Tôi xin bạn vài lời khuyên được không?
ancient|adj|/ˈeɪnʃənt/|cổ xưa|We visited an *ancient* temple.|Chúng tôi thăm một ngôi đền cổ.
annoying|adj|/əˈnɔɪɪŋ/|gây khó chịu|The noise from the street is *annoying*.|Tiếng ồn ngoài đường thật khó chịu.
arrange|v|/əˈreɪndʒ/|sắp xếp|I will *arrange* a meeting for next week.|Tôi sẽ sắp xếp một cuộc họp vào tuần tới.
attempt|n|/əˈtempt/|sự cố gắng, lần thử|She passed the test on her second *attempt*.|Cô ấy đậu bài thi ở lần thử thứ hai.
attract|v|/əˈtrækt/|thu hút|The beach *attracts* many tourists.|Bãi biển thu hút nhiều du khách.
average|adj|/ˈævərɪdʒ/|trung bình|The *average* age of the team is thirty.|Tuổi trung bình của nhóm là ba mươi.
blame|v|/bleɪm/|đổ lỗi (+ for)|Do not *blame* yourself for the accident.|Đừng tự trách mình về vụ tai nạn.
brief|adj|/briːf/|ngắn gọn|Please keep your answer *brief*.|Hãy trả lời ngắn gọn.
capable|adj|/ˈkeɪpəbl/|có khả năng (+ of)|She is *capable* of leading the team.|Cô ấy có khả năng dẫn dắt nhóm.
complain|v|/kəmˈpleɪn/|phàn nàn (+ about)|He always *complains* about the weather.|Anh ấy luôn phàn nàn về thời tiết.
connect|v|/kəˈnekt/|kết nối|The bridge *connects* the two villages.|Cây cầu nối hai ngôi làng.
consider|v|/kənˈsɪdər/|cân nhắc (+ V-ing)|Have you *considered* changing jobs?|Bạn đã cân nhắc đổi việc chưa?
contain|v|/kənˈteɪn/|chứa|This drink *contains* a lot of sugar.|Đồ uống này chứa nhiều đường.
damage|n|/ˈdæmɪdʒ/|thiệt hại, hư hỏng|The fire caused serious *damage*.|Vụ cháy gây thiệt hại nghiêm trọng.
destroy|v|/dɪˈstrɔɪ/|phá hủy|The storm *destroyed* hundreds of homes.|Cơn bão phá hủy hàng trăm ngôi nhà.
develop|v|/dɪˈveləp/|phát triển|They want to *develop* a new product.|Họ muốn phát triển một sản phẩm mới.
direction|n|/dəˈrekʃn/|hướng; chỉ dẫn|We are going in the wrong *direction*.|Chúng ta đang đi sai hướng.
disappear|v|/ˌdɪsəˈpɪr/|biến mất|My keys have *disappeared* again.|Chìa khóa của tôi lại biến mất rồi.
disease|n|/dɪˈziːz/|bệnh|The *disease* spreads through dirty water.|Căn bệnh lây qua nước bẩn.
divide|v|/dɪˈvaɪd/|chia|*Divide* the cake into eight pieces.|Chia cái bánh thành tám phần.
effect|n|/ɪˈfekt/|tác dụng, hiệu ứng|The medicine had no *effect* on me.|Thuốc không có tác dụng với tôi.
enormous|adj|/ɪˈnɔːrməs/|khổng lồ|They live in an *enormous* house.|Họ sống trong một ngôi nhà khổng lồ.
escape|v|/ɪˈskeɪp/|trốn thoát|The bird *escaped* from its cage.|Con chim thoát khỏi lồng.
exist|v|/ɪɡˈzɪst/|tồn tại|Do you believe that ghosts *exist*?|Bạn có tin là ma tồn tại không?
expect|v|/ɪkˈspekt/|mong đợi, dự kiến|I did not *expect* to see you here.|Tôi không nghĩ sẽ gặp bạn ở đây.
extremely|adv|/ɪkˈstriːmli/|cực kỳ|The exam was *extremely* difficult.|Bài thi cực kỳ khó.
forgive|v|/fərˈɡɪv/|tha thứ|Please *forgive* me for being late.|Xin hãy tha thứ vì tôi đến muộn.
ignore|v|/ɪɡˈnɔːr/|phớt lờ|Do not *ignore* the warning signs.|Đừng phớt lờ các dấu hiệu cảnh báo.
imagine|v|/ɪˈmædʒɪn/|tưởng tượng|*Imagine* a world without the internet.|Hãy tưởng tượng một thế giới không có internet.
improve|v|/ɪmˈpruːv/|cải thiện|I want to *improve* my pronunciation.|Tôi muốn cải thiện phát âm.
include|v|/ɪnˈkluːd/|bao gồm|The price *includes* breakfast.|Giá đã bao gồm bữa sáng.
intend|v|/ɪnˈtend/|có ý định (+ to V)|I *intend* to finish this today.|Tôi định làm xong việc này hôm nay.
introduce|v|/ˌɪntrəˈduːs/|giới thiệu|Let me *introduce* my wife.|Để tôi giới thiệu vợ tôi.
invent|v|/ɪnˈvent/|phát minh|Who *invented* the telephone?|Ai đã phát minh ra điện thoại?
manage|v|/ˈmænɪdʒ/|quản lý; xoay xở được (+ to V)|She *manages* a team of ten people.|Cô ấy quản lý một nhóm mười người.
mention|v|/ˈmenʃn/|nhắc đến|He did not *mention* the problem.|Anh ấy không nhắc đến vấn đề đó.
necessary|adj|/ˈnesəseri/|cần thiết|It is not *necessary* to book a table.|Không cần thiết phải đặt bàn.
notice|v|/ˈnoʊtɪs/|để ý thấy|Did you *notice* anything strange?|Bạn có để ý thấy gì lạ không?
offer|v|/ˈɔːfər/|đề nghị, mời|They *offered* me a job in Hanoi.|Họ mời tôi một công việc ở Hà Nội.
perform|v|/pərˈfɔːrm/|biểu diễn; thực hiện|The band will *perform* tonight.|Ban nhạc sẽ biểu diễn tối nay.
prefer|v|/prɪˈfɜːr/|thích hơn|I *prefer* reading to watching TV.|Tôi thích đọc sách hơn xem TV.
prepare|v|/prɪˈper/|chuẩn bị|We need to *prepare* for the meeting.|Chúng ta cần chuẩn bị cho cuộc họp.
pretend|v|/prɪˈtend/|giả vờ|He *pretended* to be asleep.|Anh ấy giả vờ ngủ.
protect|v|/prəˈtekt/|bảo vệ|This cream *protects* your skin from the sun.|Kem này bảo vệ da khỏi nắng.
provide|v|/prəˈvaɪd/|cung cấp|The hotel *provides* free towels.|Khách sạn cung cấp khăn miễn phí.
realize|v|/ˈriːəlaɪz/|nhận ra|I did not *realize* it was so late.|Tôi không nhận ra đã muộn thế.
recognize|v|/ˈrekəɡnaɪz/|nhận ra (ai, cái gì đã biết)|I hardly *recognized* you with short hair.|Bạn để tóc ngắn làm tôi suýt không nhận ra.
refuse|v|/rɪˈfjuːz/|từ chối (+ to V)|The driver *refused* to wait for us.|Tài xế từ chối đợi chúng tôi.
regret|v|/rɪˈɡret/|hối tiếc (+ V-ing)|I *regret* saying that to her.|Tôi hối tiếc vì đã nói điều đó với cô ấy.
rescue|v|/ˈreskjuː/|giải cứu|Firefighters *rescued* a cat from the roof.|Lính cứu hỏa cứu một con mèo khỏi mái nhà.
solve|v|/sɑːlv/|giải (bài toán, vấn đề)|Can you *solve* this puzzle?|Bạn giải được câu đố này không?
suffer|v|/ˈsʌfər/|chịu đựng, mắc (bệnh) (+ from)|She *suffers* from back pain.|Cô ấy bị đau lưng.
suggest|v|/səˈdʒest/|gợi ý (+ V-ing)|I *suggest* taking the early train.|Tôi gợi ý đi chuyến tàu sớm.
`,
    },
  ]);

  const out = { TOPICS, WORDS, addTopics };
  if (typeof module !== 'undefined') module.exports = out;
  else Object.assign(root, out);
})(this);
