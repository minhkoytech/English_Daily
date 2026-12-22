// More words, same line format as words.js: money and academic English.
(function (root) {
  const bank = typeof module !== 'undefined' ? require('./words.js') : root;
  bank.addTopics([
    {
      id: 'money',
      name: 'Tiền bạc và kinh doanh',
      words: `
account|n|/əˈkaʊnt/|tài khoản|I opened a bank *account* last week.|Tôi mở tài khoản ngân hàng tuần trước.
deposit|n|/dɪˈpɑːzɪt/|tiền gửi; tiền đặt cọc|You need to pay a small *deposit* first.|Bạn cần trả trước một khoản đặt cọc nhỏ.
withdraw|v|/wɪðˈdrɔː/|rút tiền; rút lui|I need to *withdraw* some cash.|Tôi cần rút một ít tiền mặt.
loan|n|/loʊn/|khoản vay|They took out a *loan* to buy a house.|Họ vay tiền để mua nhà.
debt|n|/det/|nợ|He finally paid off his *debt*.|Cuối cùng anh ấy đã trả hết nợ.
borrow|v|/ˈbɑːroʊ/|vay, mượn|Can I *borrow* your pen for a minute?|Tôi mượn bút của bạn một phút được không?
lend|v|/lend/|cho vay, cho mượn|Could you *lend* me your umbrella?|Bạn cho tôi mượn ô được không?
owe|v|/oʊ/|nợ (ai tiền)|I still *owe* my brother some money.|Tôi vẫn còn nợ anh trai một ít tiền.
interest rate|n|/ˈɪntrəst reɪt/|lãi suất|The *interest rate* went up again this year.|Lãi suất lại tăng trong năm nay.
cash|n|/kæʃ/|tiền mặt|Do you want to pay in *cash* or by card?|Bạn muốn trả bằng tiền mặt hay thẻ?
currency|n|/ˈkɜːrənsi/|tiền tệ|The dong is the *currency* of Vietnam.|Đồng là đơn vị tiền tệ của Việt Nam.
exchange rate|n|/ɪksˈtʃeɪndʒ reɪt/|tỷ giá|Check the *exchange rate* before you travel.|Hãy xem tỷ giá trước khi đi du lịch.
transfer|v|/trænsˈfɜːr/|chuyển khoản; chuyển giao|You can *transfer* money with your phone.|Bạn có thể chuyển tiền bằng điện thoại.
savings|n|/ˈseɪvɪŋz/|tiền tiết kiệm|She spent all her *savings* on the trip.|Cô ấy tiêu hết tiền tiết kiệm cho chuyến đi.
invest|v|/ɪnˈvest/|đầu tư (+ in)|They want to *invest* in new technology.|Họ muốn đầu tư vào công nghệ mới.
investor|n|/ɪnˈvestər/|nhà đầu tư|The startup is looking for an *investor*.|Công ty khởi nghiệp đang tìm nhà đầu tư.
stock market|n|/stɑːk ˈmɑːrkɪt/|thị trường chứng khoán|The *stock market* fell sharply on Monday.|Thị trường chứng khoán giảm mạnh hôm thứ Hai.
asset|n|/ˈæset/|tài sản|Good staff are our most valuable *asset*.|Nhân viên giỏi là tài sản quý nhất của chúng tôi.
bankrupt|adj|/ˈbæŋkrʌpt/|phá sản|The airline went *bankrupt* last winter.|Hãng hàng không phá sản mùa đông năm ngoái.
insurance|n|/ɪnˈʃʊrəns/|bảo hiểm|Everyone should have health *insurance*.|Mọi người nên có bảo hiểm y tế.
claim|v|/kleɪm/|yêu cầu bồi thường; khẳng định|You can *claim* the cost of repairs.|Bạn có thể yêu cầu bồi thường chi phí sửa chữa.
fee|n|/fiː/|phí dịch vụ|There is a small *fee* for each transfer.|Mỗi lần chuyển khoản có một khoản phí nhỏ.
charge|v|/tʃɑːrdʒ/|tính tiền; sạc pin|They *charge* extra for large bags.|Họ tính thêm tiền cho hành lý lớn.
fine|n|/faɪn/|tiền phạt|He had to pay a *fine* for parking there.|Anh ấy phải nộp phạt vì đỗ xe ở đó.
tax|n|/tæks/|thuế|The price does not include *tax*.|Giá chưa bao gồm thuế.
income|n|/ˈɪnkʌm/|thu nhập|Her main *income* comes from teaching.|Thu nhập chính của cô ấy đến từ việc dạy học.
wage|n|/weɪdʒ/|tiền công|The minimum *wage* will rise in July.|Lương tối thiểu sẽ tăng vào tháng Bảy.
pension|n|/ˈpenʃn/|lương hưu|My grandfather lives on his *pension*.|Ông tôi sống bằng lương hưu.
mortgage|n|/ˈmɔːrɡɪdʒ/|khoản vay mua nhà thế chấp|They pay the *mortgage* every month.|Họ trả tiền vay mua nhà hằng tháng.
rent|n|/rent/|tiền thuê|The *rent* includes water and electricity.|Tiền thuê đã gồm điện nước.
bill|n|/bɪl/|hóa đơn (tiền điện, nhà hàng)|Could we have the *bill*, please?|Cho chúng tôi xin hóa đơn ạ.
installment|n|/ɪnˈstɔːlmənt/|kỳ trả góp|I pay for my phone in monthly *installments*.|Tôi trả góp điện thoại hằng tháng.
overdue|adj|/ˌoʊvərˈduː/|quá hạn|Your payment is two weeks *overdue*.|Khoản thanh toán của bạn đã quá hạn hai tuần.
fraud|n|/frɔːd/|gian lận, lừa đảo|The bank called me about possible *fraud*.|Ngân hàng gọi cho tôi về khả năng có gian lận.
scam|n|/skæm/|trò lừa đảo|That message is a *scam*, so delete it.|Tin nhắn đó là lừa đảo, hãy xóa đi.
audit|n|/ˈɔːdɪt/|kiểm toán|The company passed its yearly *audit*.|Công ty đã vượt qua kỳ kiểm toán hằng năm.
accountant|n|/əˈkaʊntənt/|kế toán viên|Our *accountant* found a small mistake.|Kế toán của chúng tôi tìm thấy một lỗi nhỏ.
financial|adj|/faɪˈnænʃl/|thuộc tài chính|They gave us good *financial* advice.|Họ cho chúng tôi lời khuyên tài chính hữu ích.
economy|n|/ɪˈkɑːnəmi/|nền kinh tế|Tourism is important to the local *economy*.|Du lịch quan trọng với kinh tế địa phương.
economical|adj|/ˌiːkəˈnɑːmɪkl/|tiết kiệm|A small car is more *economical* to run.|Xe nhỏ thì chạy tiết kiệm hơn.
inflation|n|/ɪnˈfleɪʃn/|lạm phát|High *inflation* makes food more expensive.|Lạm phát cao làm thực phẩm đắt hơn.
recession|n|/rɪˈseʃn/|suy thoái kinh tế|Many people lost their jobs in the *recession*.|Nhiều người mất việc trong đợt suy thoái.
growth|n|/ɡroʊθ/|sự tăng trưởng|The company reported strong *growth* this year.|Công ty báo cáo tăng trưởng mạnh năm nay.
demand|n|/dɪˈmænd/|nhu cầu|There is a high *demand* for nurses.|Nhu cầu về y tá rất cao.
supply|n|/səˈplaɪ/|nguồn cung|The city has a clean water *supply*.|Thành phố có nguồn cung nước sạch.
trade|n|/treɪd/|thương mại|*Trade* between the two countries is growing.|Thương mại giữa hai nước đang tăng.
import|v|/ɪmˈpɔːrt/|nhập khẩu|We *import* most of our coffee machines.|Chúng tôi nhập khẩu phần lớn máy pha cà phê.
export|v|/ɪkˈspɔːrt/|xuất khẩu|Vietnam *exports* rice to many countries.|Việt Nam xuất khẩu gạo sang nhiều nước.
wholesale|adj|/ˈhoʊlseɪl/|bán buôn, bán sỉ|Shops buy these at *wholesale* prices.|Các cửa hàng mua hàng này với giá sỉ.
retail|n|/ˈriːteɪl/|bán lẻ|She has worked in *retail* for five years.|Cô ấy làm trong ngành bán lẻ năm năm rồi.
merchant|n|/ˈmɜːrtʃənt/|người bán, đơn vị chấp nhận thanh toán|Each *merchant* pays a fee to the app.|Mỗi người bán trả phí cho ứng dụng.
vendor|n|/ˈvendər/|người bán hàng; nhà cung cấp|I bought it from a street *vendor*.|Tôi mua nó từ một người bán hàng rong.
bargain|n|/ˈbɑːrɡən/|món hời|This jacket was a real *bargain*.|Cái áo khoác này đúng là món hời.
consumer|n|/kənˈsuːmər/|người tiêu dùng|The law protects the *consumer*.|Luật bảo vệ người tiêu dùng.
brand|n|/brænd/|thương hiệu|Which *brand* of shoes do you like?|Bạn thích thương hiệu giày nào?
goods|n|/ɡʊdz/|hàng hóa|The *goods* were damaged on the way.|Hàng hóa bị hỏng trên đường vận chuyển.
luxury|n|/ˈlʌkʃəri/|sự xa xỉ, đồ xa xỉ|A long holiday is a *luxury* for me.|Kỳ nghỉ dài là điều xa xỉ với tôi.
quantity|n|/ˈkwɑːntəti/|số lượng|We ordered a large *quantity* of paper.|Chúng tôi đặt một số lượng lớn giấy.
package|n|/ˈpækɪdʒ/|gói hàng; trọn gói|A *package* arrived for you this morning.|Sáng nay có một gói hàng gửi cho bạn.
cashier|n|/kæˈʃɪr/|thu ngân|Please pay the *cashier* on your way out.|Vui lòng thanh toán ở quầy thu ngân khi ra.
wallet|n|/ˈwɑːlɪt/|ví tiền|I left my *wallet* at home.|Tôi để quên ví ở nhà.
statement|n|/ˈsteɪtmənt/|sao kê; tuyên bố|Your bank *statement* shows every payment.|Sao kê ngân hàng cho thấy mọi khoản thanh toán.
verify|v|/ˈverɪfaɪ/|xác minh|Please *verify* your phone number.|Vui lòng xác minh số điện thoại.
identity|n|/aɪˈdentəti/|danh tính|You must prove your *identity* first.|Bạn phải chứng minh danh tính trước.
security|n|/sɪˈkjʊrəti/|an ninh, bảo mật|The airport increased its *security*.|Sân bay đã tăng cường an ninh.
risk|n|/rɪsk/|rủi ro|Every investment carries some *risk*.|Khoản đầu tư nào cũng có rủi ro.
guarantee|v|/ˌɡærənˈtiː/|bảo đảm|We cannot *guarantee* a fixed price.|Chúng tôi không thể bảo đảm giá cố định.
sponsor|n|/ˈspɑːnsər/|nhà tài trợ|A local bank is the *sponsor* of the race.|Một ngân hàng địa phương là nhà tài trợ cuộc đua.
fund|v|/fʌnd/|cấp vốn, tài trợ|The government will *fund* the new school.|Chính phủ sẽ cấp vốn cho ngôi trường mới.
donate|v|/ˈdoʊneɪt/|quyên góp, hiến tặng|Many people *donate* clothes in winter.|Nhiều người quyên góp quần áo vào mùa đông.
charity|n|/ˈtʃærəti/|tổ chức từ thiện, việc từ thiện|All the money goes to *charity*.|Toàn bộ số tiền được dùng làm từ thiện.
wealthy|adj|/ˈwelθi/|giàu có|He comes from a *wealthy* family.|Anh ấy xuất thân từ một gia đình giàu có.
poverty|n|/ˈpɑːvərti/|sự nghèo đói|Education helps people escape *poverty*.|Giáo dục giúp con người thoát nghèo.
surplus|n|/ˈsɜːrpləs/|phần dư, thặng dư|The farm sells its *surplus* vegetables.|Trang trại bán phần rau dư.
shortage|n|/ˈʃɔːrtɪdʒ/|sự thiếu hụt|There is a *shortage* of skilled workers.|Đang thiếu hụt lao động có tay nghề.
turnover|n|/ˈtɜːrnoʊvər/|doanh số; tỷ lệ nghỉ việc|Low pay leads to high staff *turnover*.|Lương thấp dẫn đến tỷ lệ nghỉ việc cao.
partnership|n|/ˈpɑːrtnərʃɪp/|quan hệ đối tác|The two banks formed a *partnership*.|Hai ngân hàng đã lập quan hệ đối tác.
startup|n|/ˈstɑːrtʌp/|công ty khởi nghiệp|She works for a small *startup*.|Cô ấy làm cho một công ty khởi nghiệp nhỏ.
entrepreneur|n|/ˌɑːntrəprəˈnɜːr/|doanh nhân khởi nghiệp|The young *entrepreneur* sold his first company.|Doanh nhân trẻ đã bán công ty đầu tiên của mình.
enterprise|n|/ˈentərpraɪz/|doanh nghiệp|It began as a small family *enterprise*.|Nó khởi đầu là một doanh nghiệp gia đình nhỏ.
founder|n|/ˈfaʊndər/|người sáng lập|The *founder* still works here every day.|Người sáng lập vẫn làm việc ở đây mỗi ngày.
shareholder|n|/ˈʃerhoʊldər/|cổ đông|Every *shareholder* received a letter.|Mỗi cổ đông đều nhận được một lá thư.
valuable|adj|/ˈvæljuəbl/|có giá trị, quý giá|Thank you for your *valuable* advice.|Cảm ơn lời khuyên quý giá của bạn.
payment|n|/ˈpeɪmənt/|khoản thanh toán|Your *payment* was successful.|Thanh toán của bạn đã thành công.
settle|v|/ˈsetl/|thanh toán, giải quyết; định cư|They *settled* the bill before leaving.|Họ thanh toán hóa đơn trước khi rời đi.
rival|n|/ˈraɪvl/|đối thủ|Our main *rival* just cut its prices.|Đối thủ chính của chúng tôi vừa giảm giá.
industry|n|/ˈɪndəstri/|ngành công nghiệp|The fashion *industry* changes very fast.|Ngành thời trang thay đổi rất nhanh.
manufacture|v|/ˌmænjuˈfæktʃər/|sản xuất|They *manufacture* parts for airplanes.|Họ sản xuất linh kiện máy bay.
factory|n|/ˈfæktri/|nhà máy|The *factory* employs two hundred people.|Nhà máy có hai trăm nhân công.
labor|n|/ˈleɪbər/|lao động|The cost of *labor* is rising.|Chi phí lao động đang tăng.
hire|v|/ˈhaɪər/|thuê, tuyển|We plan to *hire* two more designers.|Chúng tôi định tuyển thêm hai nhà thiết kế.
dismiss|v|/dɪsˈmɪs/|sa thải; bác bỏ|The manager had to *dismiss* him.|Quản lý buộc phải sa thải anh ta.
unemployed|adj|/ˌʌnɪmˈplɔɪd/|thất nghiệp|He was *unemployed* for six months.|Anh ấy thất nghiệp sáu tháng.
strike|n|/straɪk/|cuộc đình công|The bus drivers are on *strike* today.|Tài xế xe buýt hôm nay đình công.
union|n|/ˈjuːniən/|công đoàn, liên minh|The *union* asked for better pay.|Công đoàn yêu cầu mức lương tốt hơn.
paperwork|n|/ˈpeɪpərwɜːrk/|giấy tờ, thủ tục|There is a lot of *paperwork* to finish.|Có rất nhiều giấy tờ phải làm cho xong.
signature|n|/ˈsɪɡnətʃər/|chữ ký|We need your *signature* on this page.|Chúng tôi cần chữ ký của bạn ở trang này.
folder|n|/ˈfoʊldər/|thư mục, bìa hồ sơ|Save the photos in a new *folder*.|Lưu ảnh vào một thư mục mới.
stationery|n|/ˈsteɪʃəneri/|văn phòng phẩm|We order *stationery* once a month.|Chúng tôi đặt văn phòng phẩm mỗi tháng một lần.
workload|n|/ˈwɜːrkloʊd/|khối lượng công việc|My *workload* is heavier this week.|Tuần này khối lượng công việc của tôi nặng hơn.
assistant|n|/əˈsɪstənt/|trợ lý|Please leave a message with my *assistant*.|Vui lòng để lại lời nhắn cho trợ lý của tôi.
executive|n|/ɪɡˈzekjətɪv/|giám đốc điều hành, lãnh đạo|A senior *executive* will visit us tomorrow.|Một lãnh đạo cấp cao sẽ đến thăm chúng ta ngày mai.
board|n|/bɔːrd/|hội đồng quản trị; bảng|The *board* meets four times a year.|Hội đồng quản trị họp bốn lần một năm.
minutes|n|/ˈmɪnɪts/|biên bản cuộc họp|Who is taking the *minutes* today?|Hôm nay ai ghi biên bản?
`,
    },
    {
      id: 'academic',
      name: 'Từ học thuật',
      words: `
analyze|v|/ˈænəlaɪz/|phân tích|We need time to *analyze* the results.|Chúng tôi cần thời gian để phân tích kết quả.
approach|n|/əˈproʊtʃ/|cách tiếp cận|Let us try a different *approach*.|Hãy thử một cách tiếp cận khác.
aspect|n|/ˈæspekt/|khía cạnh|Cost is only one *aspect* of the problem.|Chi phí chỉ là một khía cạnh của vấn đề.
assess|v|/əˈses/|đánh giá, định giá|Teachers *assess* students every month.|Giáo viên đánh giá học sinh mỗi tháng.
assign|v|/əˈsaɪn/|phân công, giao|The teacher will *assign* a new topic.|Giáo viên sẽ giao một đề tài mới.
assist|v|/əˈsɪst/|hỗ trợ|Our staff will *assist* you with your bags.|Nhân viên sẽ hỗ trợ bạn mang hành lý.
assume|v|/əˈsuːm/|cho rằng, giả định|I *assume* you have already met him.|Tôi cho rằng bạn đã gặp anh ấy rồi.
attitude|n|/ˈætɪtuːd/|thái độ|She has a positive *attitude* to work.|Cô ấy có thái độ tích cực với công việc.
aware|adj|/əˈwer/|nhận thức được (+ of)|Are you *aware* of the danger?|Bạn có nhận thức được mối nguy không?
category|n|/ˈkætəɡɔːri/|hạng mục, loại|Each book belongs to one *category*.|Mỗi cuốn sách thuộc một hạng mục.
circumstance|n|/ˈsɜːrkəmstæns/|hoàn cảnh|I would never lie under any *circumstances*.|Tôi không bao giờ nói dối trong bất kỳ hoàn cảnh nào.
clarify|v|/ˈklærəfaɪ/|làm rõ|Could you *clarify* the last point?|Bạn có thể làm rõ ý cuối không?
complex|adj|/kəmˈpleks/|phức tạp|This is a *complex* question.|Đây là một câu hỏi phức tạp.
component|n|/kəmˈpoʊnənt/|thành phần|Trust is a key *component* of teamwork.|Niềm tin là thành phần chính của làm việc nhóm.
comprehensive|adj|/ˌkɑːmprɪˈhensɪv/|toàn diện|The guide gives a *comprehensive* list of hotels.|Cẩm nang có danh sách khách sạn đầy đủ.
concept|n|/ˈkɑːnsept/|khái niệm|The *concept* is simple but powerful.|Khái niệm này đơn giản nhưng mạnh mẽ.
conclude|v|/kənˈkluːd/|kết luận|The report *concludes* that prices will fall.|Báo cáo kết luận rằng giá sẽ giảm.
conduct|v|/kənˈdʌkt/|tiến hành, thực hiện|They will *conduct* a study next month.|Họ sẽ tiến hành một nghiên cứu vào tháng tới.
considerable|adj|/kənˈsɪdərəbl/|đáng kể|The storm caused *considerable* damage.|Cơn bão gây thiệt hại đáng kể.
constant|adj|/ˈkɑːnstənt/|liên tục, không đổi|I cannot work with this *constant* noise.|Tôi không thể làm việc với tiếng ồn liên tục này.
construct|v|/kənˈstrʌkt/|xây dựng|They plan to *construct* a new bridge.|Họ dự định xây một cây cầu mới.
context|n|/ˈkɑːntekst/|ngữ cảnh, bối cảnh|You can guess the word from the *context*.|Bạn có thể đoán từ dựa vào ngữ cảnh.
contrast|n|/ˈkɑːntræst/|sự tương phản|The *contrast* between the two cities is clear.|Sự tương phản giữa hai thành phố rất rõ.
controversial|adj|/ˌkɑːntrəˈvɜːrʃl/|gây tranh cãi|The new law is highly *controversial*.|Luật mới gây rất nhiều tranh cãi.
convert|v|/kənˈvɜːrt/|chuyển đổi|This tool *converts* images into text.|Công cụ này chuyển hình ảnh thành văn bản.
convince|v|/kənˈvɪns/|thuyết phục|I tried to *convince* her to stay.|Tôi cố thuyết phục cô ấy ở lại.
criterion|n|/kraɪˈtɪriən/|tiêu chí|Price is not the only *criterion*.|Giá không phải là tiêu chí duy nhất.
crucial|adj|/ˈkruːʃl/|cực kỳ quan trọng|Sleep is *crucial* for good health.|Giấc ngủ cực kỳ quan trọng với sức khỏe.
debate|n|/dɪˈbeɪt/|cuộc tranh luận|There was a long *debate* about the plan.|Đã có một cuộc tranh luận dài về kế hoạch.
decade|n|/ˈdekeɪd/|thập kỷ|The city has changed a lot in the last *decade*.|Thành phố thay đổi nhiều trong thập kỷ qua.
define|v|/dɪˈfaɪn/|định nghĩa, xác định|How do you *define* success?|Bạn định nghĩa thành công thế nào?
demonstrate|v|/ˈdemənstreɪt/|chứng minh; minh họa cách làm|Let me *demonstrate* how it works.|Để tôi minh họa cách nó hoạt động.
deny|v|/dɪˈnaɪ/|phủ nhận|He *denied* breaking the window.|Anh ấy phủ nhận việc làm vỡ cửa sổ.
detect|v|/dɪˈtekt/|phát hiện|The camera can *detect* movement.|Máy quay có thể phát hiện chuyển động.
determine|v|/dɪˈtɜːrmɪn/|xác định, quyết định|Your score will *determine* your class.|Điểm số sẽ quyết định lớp học của bạn.
device|n|/dɪˈvaɪs/|thiết bị (nhỏ)|This *device* measures your heart rate.|Thiết bị này đo nhịp tim của bạn.
discover|v|/dɪˈskʌvər/|khám phá, phát hiện ra|Scientists *discovered* a new planet.|Các nhà khoa học đã khám phá một hành tinh mới.
display|v|/dɪˈspleɪ/|trưng bày, hiển thị|The screen *displays* the arrival times.|Màn hình hiển thị giờ đến.
distinguish|v|/dɪˈstɪŋɡwɪʃ/|phân biệt|It is hard to *distinguish* the twins.|Thật khó phân biệt cặp song sinh.
distribute|v|/dɪˈstrɪbjuːt/|phân phát, phân phối|Volunteers *distribute* food to the poor.|Tình nguyện viên phân phát thức ăn cho người nghèo.
diverse|adj|/daɪˈvɜːrs/|đa dạng|Our team is young and *diverse*.|Nhóm chúng tôi trẻ và đa dạng.
dominate|v|/ˈdɑːmɪneɪt/|thống trị, chi phối|A few big companies *dominate* the market.|Vài công ty lớn thống trị thị trường.
dramatic|adj|/drəˈmætɪk/|mạnh mẽ, đột ngột|We saw a *dramatic* rise in sales.|Chúng tôi thấy doanh số tăng mạnh.
draft|n|/dræft/|bản nháp|This is only the first *draft*.|Đây chỉ là bản nháp đầu tiên.
duration|n|/duˈreɪʃn/|khoảng thời gian kéo dài|The *duration* of the course is six weeks.|Khóa học kéo dài sáu tuần.
eliminate|v|/ɪˈlɪmɪneɪt/|loại bỏ|We want to *eliminate* unnecessary steps.|Chúng tôi muốn loại bỏ các bước không cần thiết.
emerge|v|/iˈmɜːrdʒ/|xuất hiện, nổi lên|New problems began to *emerge*.|Những vấn đề mới bắt đầu xuất hiện.
emphasize|v|/ˈemfəsaɪz/|nhấn mạnh|I want to *emphasize* this point.|Tôi muốn nhấn mạnh điểm này.
enable|v|/ɪˈneɪbl/|giúp có thể, cho phép|The app *enables* people to work anywhere.|Ứng dụng giúp mọi người làm việc ở bất cứ đâu.
enhance|v|/ɪnˈhæns/|nâng cao|Good lighting will *enhance* your photos.|Ánh sáng tốt sẽ làm ảnh đẹp hơn.
ensure|v|/ɪnˈʃʊr/|đảm bảo|Please *ensure* that the door is locked.|Vui lòng đảm bảo cửa đã khóa.
entire|adj|/ɪnˈtaɪər/|toàn bộ|He read the *entire* book in one day.|Anh ấy đọc toàn bộ cuốn sách trong một ngày.
equivalent|adj|/ɪˈkwɪvələnt/|tương đương (+ to)|One mile is *equivalent* to about two thousand steps.|Một dặm tương đương khoảng hai nghìn bước chân.
establish|v|/ɪˈstæblɪʃ/|thành lập, thiết lập|They *established* the school a century ago.|Họ thành lập ngôi trường cách đây một thế kỷ.
ethical|adj|/ˈeθɪkl/|có đạo đức, thuộc đạo đức|Is it *ethical* to test products on animals?|Thử sản phẩm trên động vật có hợp đạo đức không?
eventually|adv|/ɪˈventʃuəli/|cuối cùng thì|She *eventually* found a better job.|Cuối cùng cô ấy cũng tìm được việc tốt hơn.
evolve|v|/ɪˈvɑːlv/|tiến hóa, phát triển dần|Languages *evolve* over time.|Ngôn ngữ phát triển dần theo thời gian.
examine|v|/ɪɡˈzæmɪn/|kiểm tra, xem xét kỹ|The doctor will *examine* your knee.|Bác sĩ sẽ kiểm tra đầu gối của bạn.
exclude|v|/ɪkˈskluːd/|loại trừ, không gồm|These prices *exclude* delivery.|Giá này không gồm phí giao hàng.
expand|v|/ɪkˈspænd/|mở rộng|They hope to *expand* into Asia.|Họ hy vọng mở rộng sang châu Á.
experiment|n|/ɪkˈsperɪmənt/|thí nghiệm|The *experiment* failed twice.|Thí nghiệm đã thất bại hai lần.
explicit|adj|/ɪkˈsplɪsɪt/|rõ ràng, tường minh|She gave us *explicit* instructions.|Cô ấy đưa chỉ dẫn rất rõ ràng.
explore|v|/ɪkˈsplɔːr/|khám phá, tìm hiểu|We spent the day *exploring* the old town.|Chúng tôi dành cả ngày khám phá phố cổ.
expose|v|/ɪkˈspoʊz/|để lộ, cho tiếp xúc (+ to)|Do not *expose* the battery to heat.|Đừng để pin tiếp xúc với nhiệt.
external|adj|/ɪkˈstɜːrnl/|bên ngoài|Save a copy on an *external* drive.|Lưu một bản sao trên ổ cứng ngoài.
extract|v|/ɪkˈstrækt/|trích xuất, chiết xuất|They *extract* oil from the seeds.|Họ chiết xuất dầu từ hạt.
factor|n|/ˈfæktər/|yếu tố|Luck was an important *factor*.|May mắn là một yếu tố quan trọng.
flaw|n|/flɔː/|lỗi, khuyết điểm|There is a serious *flaw* in the design.|Có một lỗi nghiêm trọng trong thiết kế.
foundation|n|/faʊnˈdeɪʃn/|nền tảng, nền móng|Trust is the *foundation* of friendship.|Niềm tin là nền tảng của tình bạn.
framework|n|/ˈfreɪmwɜːrk/|khuôn khổ, bộ khung|We need a clear *framework* for decisions.|Chúng ta cần một khuôn khổ rõ ràng để ra quyết định.
frequently|adv|/ˈfriːkwəntli/|thường xuyên|Buses run *frequently* during the day.|Xe buýt chạy thường xuyên vào ban ngày.
function|n|/ˈfʌŋkʃn/|chức năng|What is the *function* of this button?|Chức năng của nút này là gì?
generate|v|/ˈdʒenəreɪt/|tạo ra|Wind farms *generate* clean energy.|Các trang trại gió tạo ra năng lượng sạch.
genuine|adj|/ˈdʒenjuɪn/|thật, chân thật|Is this bag made of *genuine* leather?|Túi này làm bằng da thật à?
global|adj|/ˈɡloʊbl/|toàn cầu|Climate change is a *global* problem.|Biến đổi khí hậu là vấn đề toàn cầu.
hypothesis|n|/haɪˈpɑːθəsɪs/|giả thuyết|The data did not support our *hypothesis*.|Dữ liệu không ủng hộ giả thuyết của chúng tôi.
identical|adj|/aɪˈdentɪkl/|giống hệt nhau|The two houses look *identical*.|Hai ngôi nhà trông giống hệt nhau.
identify|v|/aɪˈdentɪfaɪ/|xác định, nhận ra|Can you *identify* the man in this photo?|Bạn có nhận ra người trong ảnh này không?
illustrate|v|/ˈɪləstreɪt/|minh họa|This example *illustrates* my point.|Ví dụ này minh họa ý của tôi.
imply|v|/ɪmˈplaɪ/|ngụ ý|Are you *implying* that I am wrong?|Bạn đang ngụ ý là tôi sai à?
incentive|n|/ɪnˈsentɪv/|động lực, ưu đãi khuyến khích|The bonus is an *incentive* to work harder.|Tiền thưởng là động lực để làm việc chăm hơn.
incident|n|/ˈɪnsɪdənt/|sự việc, sự cố|Nobody was hurt in the *incident*.|Không ai bị thương trong sự việc.
indicate|v|/ˈɪndɪkeɪt/|cho thấy, chỉ ra|The results *indicate* a clear improvement.|Kết quả cho thấy sự cải thiện rõ rệt.
individual|n|/ˌɪndɪˈvɪdʒuəl/|cá nhân|Every *individual* learns differently.|Mỗi cá nhân học theo cách khác nhau.
inevitable|adj|/ɪnˈevɪtəbl/|không thể tránh khỏi|Some mistakes are *inevitable*.|Một số sai lầm là không thể tránh khỏi.
infrastructure|n|/ˈɪnfrəstrʌktʃər/|cơ sở hạ tầng|The country is improving its *infrastructure*.|Đất nước đang cải thiện cơ sở hạ tầng.
initial|adj|/ɪˈnɪʃl/|ban đầu|My *initial* reaction was surprise.|Phản ứng ban đầu của tôi là ngạc nhiên.
innovation|n|/ˌɪnəˈveɪʃn/|sự đổi mới, sáng tạo|The company is famous for *innovation*.|Công ty nổi tiếng về đổi mới sáng tạo.
inspect|v|/ɪnˈspekt/|kiểm tra, thanh tra|Workers *inspect* every product by hand.|Công nhân kiểm tra từng sản phẩm bằng tay.
institution|n|/ˌɪnstɪˈtuːʃn/|tổ chức, cơ quan|The university is a respected *institution*.|Trường đại học là một tổ chức có uy tín.
interpret|v|/ɪnˈtɜːrprɪt/|diễn giải; phiên dịch|How do you *interpret* this chart?|Bạn diễn giải biểu đồ này thế nào?
investigate|v|/ɪnˈvestɪɡeɪt/|điều tra|The police are *investigating* the accident.|Cảnh sát đang điều tra vụ tai nạn.
involve|v|/ɪnˈvɑːlv/|bao gồm, liên quan đến|My job *involves* a lot of travel.|Công việc của tôi phải đi lại nhiều.
isolated|adj|/ˈaɪsəleɪtɪd/|bị cô lập, hẻo lánh|They live in an *isolated* village.|Họ sống ở một ngôi làng hẻo lánh.
justify|v|/ˈdʒʌstɪfaɪ/|biện minh, lý giải|How can you *justify* the extra cost?|Bạn lý giải khoản chi thêm này thế nào?
lack|n|/læk/|sự thiếu|The plan failed for *lack* of money.|Kế hoạch thất bại vì thiếu tiền.
limitation|n|/ˌlɪmɪˈteɪʃn/|hạn chế|Every method has at least one *limitation*.|Phương pháp nào cũng có ít nhất một hạn chế.
logical|adj|/ˈlɑːdʒɪkl/|hợp logic|There must be a *logical* explanation.|Chắc hẳn phải có một lời giải thích hợp logic.
maintain|v|/meɪnˈteɪn/|duy trì; bảo dưỡng|It is hard to *maintain* a healthy weight.|Thật khó duy trì cân nặng khỏe mạnh.
measure|v|/ˈmeʒər/|đo lường|We *measure* the temperature every hour.|Chúng tôi đo nhiệt độ mỗi giờ.
method|n|/ˈmeθəd/|phương pháp|This *method* works well for beginners.|Phương pháp này hiệu quả với người mới.
minimum|n|/ˈmɪnɪməm/|mức tối thiểu|You need a *minimum* of three years.|Bạn cần tối thiểu ba năm.
minor|adj|/ˈmaɪnər/|nhỏ, không nghiêm trọng|There are only a few *minor* errors.|Chỉ có vài lỗi nhỏ.
misleading|adj|/ˌmɪsˈliːdɪŋ/|gây hiểu lầm|The title of the article is *misleading*.|Tiêu đề bài báo gây hiểu lầm.
moderate|adj|/ˈmɑːdərət/|vừa phải|Doctors recommend *moderate* exercise.|Bác sĩ khuyên nên tập thể dục vừa phải.
modify|v|/ˈmɑːdɪfaɪ/|điều chỉnh, sửa đổi|We had to *modify* our original plan.|Chúng tôi phải điều chỉnh kế hoạch ban đầu.
moreover|adv|/mɔːrˈoʊvər/|hơn nữa|The house is small. *Moreover*, it is noisy.|Ngôi nhà nhỏ. Hơn nữa, nó còn ồn.
mutual|adj|/ˈmjuːtʃuəl/|lẫn nhau, chung|Good teams need *mutual* respect.|Nhóm tốt cần sự tôn trọng lẫn nhau.
nevertheless|adv|/ˌnevərðəˈles/|tuy nhiên, dù vậy|It was raining. *Nevertheless*, we went out.|Trời mưa. Dù vậy, chúng tôi vẫn ra ngoài.
numerous|adj|/ˈnuːmərəs/|nhiều, đông đảo|She has won *numerous* prizes.|Cô ấy đã giành được nhiều giải thưởng.
objective|n|/əbˈdʒektɪv/|mục tiêu|Our main *objective* is to save time.|Mục tiêu chính của chúng tôi là tiết kiệm thời gian.
observe|v|/əbˈzɜːrv/|quan sát|New teachers *observe* several classes first.|Giáo viên mới dự và quan sát vài lớp trước.
obtain|v|/əbˈteɪn/|có được, lấy được|You must *obtain* a visa before you travel.|Bạn phải có thị thực trước khi đi.
obvious|adj|/ˈɑːbviəs/|hiển nhiên|The answer was *obvious* to everyone.|Câu trả lời hiển nhiên với mọi người.
occur|v|/əˈkɜːr/|xảy ra|Most accidents *occur* at home.|Phần lớn tai nạn xảy ra ở nhà.
ongoing|adj|/ˈɑːnɡoʊɪŋ/|đang tiếp diễn|The investigation is still *ongoing*.|Cuộc điều tra vẫn đang tiếp diễn.
origin|n|/ˈɔːrɪdʒɪn/|nguồn gốc|Nobody knows the *origin* of the name.|Không ai biết nguồn gốc của cái tên.
overall|adj|/ˌoʊvərˈɔːl/|tổng thể|The *overall* cost was lower than expected.|Chi phí tổng thể thấp hơn dự kiến.
overcome|v|/ˌoʊvərˈkʌm/|vượt qua|She *overcame* her fear of flying.|Cô ấy đã vượt qua nỗi sợ đi máy bay.
overlap|v|/ˌoʊvərˈlæp/|chồng lên nhau, trùng nhau|Our lunch breaks *overlap* by ten minutes.|Giờ nghỉ trưa của chúng tôi trùng nhau mười phút.
participate|v|/pɑːrˈtɪsɪpeɪt/|tham gia (+ in)|Everyone should *participate* in the discussion.|Mọi người nên tham gia thảo luận.
particular|adj|/pərˈtɪkjələr/|cụ thể, đặc biệt|Are you looking for a *particular* color?|Bạn đang tìm một màu cụ thể nào không?
perceive|v|/pərˈsiːv/|nhận thức, cảm nhận|People *perceive* colors differently.|Mọi người cảm nhận màu sắc khác nhau.
percentage|n|/pərˈsentɪdʒ/|tỷ lệ phần trăm|What *percentage* of users pay?|Bao nhiêu phần trăm người dùng trả tiền?
phenomenon|n|/fəˈnɑːmɪnən/|hiện tượng|Lightning is a natural *phenomenon*.|Sét là một hiện tượng tự nhiên.
potential|adj|/pəˈtenʃl/|tiềm năng, có thể xảy ra|We talked to several *potential* buyers.|Chúng tôi đã nói chuyện với vài người mua tiềm năng.
precise|adj|/prɪˈsaɪs/|chính xác, tỉ mỉ|Can you give me a *precise* time?|Bạn cho tôi thời gian chính xác được không?
predict|v|/prɪˈdɪkt/|dự đoán|Nobody can *predict* the future.|Không ai có thể dự đoán tương lai.
previous|adj|/ˈpriːviəs/|trước đó|Do you have any *previous* experience?|Bạn có kinh nghiệm nào trước đó không?
primary|adj|/ˈpraɪmeri/|chính, chủ yếu|Safety is our *primary* concern.|An toàn là mối quan tâm chính của chúng tôi.
principle|n|/ˈprɪnsəpl/|nguyên tắc|Honesty is an important *principle* for me.|Trung thực là nguyên tắc quan trọng với tôi.
priority|n|/praɪˈɔːrəti/|sự ưu tiên|Customer service is our top *priority*.|Dịch vụ khách hàng là ưu tiên hàng đầu.
procedure|n|/prəˈsiːdʒər/|thủ tục, quy trình|Follow the correct *procedure* in an emergency.|Hãy làm đúng quy trình khi khẩn cấp.
prohibit|v|/prəˈhɪbɪt/|cấm|The rules *prohibit* smoking indoors.|Nội quy cấm hút thuốc trong nhà.
promising|adj|/ˈprɑːmɪsɪŋ/|đầy hứa hẹn|The first results look *promising*.|Kết quả đầu tiên có vẻ hứa hẹn.
proportion|n|/prəˈpɔːrʃn/|tỷ lệ, phần|A large *proportion* of water is wasted.|Một phần lớn nước bị lãng phí.
prove|v|/pruːv/|chứng minh|Can you *prove* that you were at home?|Bạn có thể chứng minh mình ở nhà không?
publish|v|/ˈpʌblɪʃ/|xuất bản, công bố|She *published* her first book at twenty.|Cô ấy xuất bản cuốn sách đầu tiên năm hai mươi tuổi.
pursue|v|/pərˈsuː/|theo đuổi|He moved to Hanoi to *pursue* his dream.|Anh ấy chuyển ra Hà Nội để theo đuổi ước mơ.
range|n|/reɪndʒ/|phạm vi, dải|We sell a wide *range* of products.|Chúng tôi bán nhiều loại sản phẩm.
rapid|adj|/ˈræpɪd/|nhanh chóng|The city has seen *rapid* change.|Thành phố đã thay đổi nhanh chóng.
rarely|adv|/ˈrerli/|hiếm khi|I *rarely* eat fast food.|Tôi hiếm khi ăn đồ ăn nhanh.
reduce|v|/rɪˈduːs/|giảm|We must *reduce* the use of plastic.|Chúng ta phải giảm dùng đồ nhựa.
reflect|v|/rɪˈflekt/|phản ánh; suy ngẫm (+ on)|The price *reflects* the quality.|Giá cả phản ánh chất lượng.
reinforce|v|/ˌriːɪnˈfɔːrs/|củng cố|Practice will *reinforce* what you learn.|Luyện tập sẽ củng cố những gì bạn học.
reject|v|/rɪˈdʒekt/|bác bỏ, từ chối|The bank *rejected* his application.|Ngân hàng đã từ chối đơn của anh ấy.
relatively|adv|/ˈrelətɪvli/|tương đối|The test was *relatively* easy.|Bài kiểm tra tương đối dễ.
reluctant|adj|/rɪˈlʌktənt/|miễn cưỡng, ngần ngại|She was *reluctant* to ask for help.|Cô ấy ngần ngại nhờ giúp đỡ.
remarkable|adj|/rɪˈmɑːrkəbl/|đáng chú ý, phi thường|He made a *remarkable* recovery.|Anh ấy hồi phục một cách phi thường.
represent|v|/ˌreprɪˈzent/|đại diện, thể hiện|Each color *represents* a different team.|Mỗi màu đại diện cho một đội.
resource|n|/ˈriːsɔːrs/|nguồn lực, tài nguyên|Water is a limited *resource*.|Nước là tài nguyên có hạn.
restrict|v|/rɪˈstrɪkt/|hạn chế|The school *restricts* phone use in class.|Trường hạn chế dùng điện thoại trong lớp.
retain|v|/rɪˈteɪn/|giữ lại|Please *retain* this copy for your records.|Vui lòng giữ lại bản sao này để lưu hồ sơ.
reveal|v|/rɪˈviːl/|tiết lộ, cho thấy|The survey *revealed* a big problem.|Khảo sát cho thấy một vấn đề lớn.
scenario|n|/səˈnærioʊ/|kịch bản, tình huống|What is the worst *scenario*?|Tình huống xấu nhất là gì?
sequence|n|/ˈsiːkwəns/|trình tự, chuỗi|Put the pictures in the right *sequence*.|Xếp các bức tranh theo đúng trình tự.
severe|adj|/sɪˈvɪr/|nghiêm trọng, khắc nghiệt|The area had a *severe* storm.|Khu vực này hứng một cơn bão dữ dội.
similar|adj|/ˈsɪmələr/|tương tự (+ to)|Your phone is *similar* to mine.|Điện thoại của bạn tương tự của tôi.
simultaneously|adv|/ˌsaɪmlˈteɪniəsli/|đồng thời, cùng lúc|The two alarms rang *simultaneously*.|Hai chuông báo reo cùng lúc.
specific|adj|/spəˈsɪfɪk/|cụ thể|Please be more *specific*.|Vui lòng nói cụ thể hơn.
stable|adj|/ˈsteɪbl/|ổn định|She wants a *stable* job near home.|Cô ấy muốn một công việc ổn định gần nhà.
statistics|n|/stəˈtɪstɪks/|số liệu thống kê|The *statistics* show a drop in crime.|Số liệu thống kê cho thấy tội phạm giảm.
steady|adj|/ˈstedi/|đều đặn, vững|We are making *steady* progress.|Chúng tôi đang tiến bộ đều đặn.
strategy|n|/ˈstrætədʒi/|chiến lược|We need a new marketing *strategy*.|Chúng ta cần một chiến lược tiếp thị mới.
stimulate|v|/ˈstɪmjuleɪt/|kích thích|Games can *stimulate* the brain.|Trò chơi có thể kích thích não bộ.
structure|n|/ˈstrʌktʃər/|cấu trúc|The essay has a clear *structure*.|Bài luận có cấu trúc rõ ràng.
subsequent|adj|/ˈsʌbsɪkwənt/|tiếp theo sau|The mistake was fixed in *subsequent* versions.|Lỗi được sửa ở các phiên bản tiếp theo.
substantial|adj|/səbˈstænʃl/|lớn, đáng kể|They offered him a *substantial* amount of money.|Họ đề nghị trả anh ấy một số tiền lớn.
substitute|n|/ˈsʌbstɪtuːt/|vật thay thế, người thay thế|You can use honey as a *substitute* for sugar.|Bạn có thể dùng mật ong thay cho đường.
sufficient|adj|/səˈfɪʃnt/|đủ|Do we have *sufficient* time?|Chúng ta có đủ thời gian không?
summarize|v|/ˈsʌməraɪz/|tóm tắt|Can you *summarize* the article for me?|Bạn tóm tắt bài báo cho tôi được không?
survive|v|/sərˈvaɪv/|sống sót, tồn tại|Few plants can *survive* in the desert.|Ít loài cây sống được trong sa mạc.
suspend|v|/səˈspend/|tạm ngừng, đình chỉ|The airline *suspended* all flights.|Hãng hàng không tạm ngừng mọi chuyến bay.
technique|n|/tekˈniːk/|kỹ thuật|This *technique* takes years to learn.|Kỹ thuật này mất nhiều năm để học.
theory|n|/ˈθɪri/|lý thuyết|It works in *theory* but not in practice.|Nó đúng trên lý thuyết nhưng không đúng trong thực tế.
therefore|adv|/ˈðerfɔːr/|do đó|He was ill and *therefore* could not come.|Anh ấy bị ốm và do đó không đến được.
thorough|adj|/ˈθɜːroʊ/|kỹ lưỡng|The police made a *thorough* search.|Cảnh sát đã lục soát kỹ lưỡng.
transition|n|/trænˈzɪʃn/|sự chuyển tiếp|The *transition* to the new system was smooth.|Việc chuyển sang hệ thống mới diễn ra suôn sẻ.
transparent|adj|/trænsˈpærənt/|minh bạch; trong suốt|We want the process to be *transparent*.|Chúng tôi muốn quy trình minh bạch.
ultimately|adv|/ˈʌltɪmətli/|rốt cuộc, suy cho cùng|*Ultimately*, the decision is yours.|Suy cho cùng, quyết định là của bạn.
undergo|v|/ˌʌndərˈɡoʊ/|trải qua|She will *undergo* surgery next week.|Cô ấy sẽ trải qua phẫu thuật tuần tới.
unique|adj|/juˈniːk/|độc nhất, độc đáo|Everyone has a *unique* voice.|Mỗi người có một giọng nói riêng.
urban|adj|/ˈɜːrbən/|thuộc đô thị|*Urban* areas are growing quickly.|Các khu đô thị đang phát triển nhanh.
rural|adj|/ˈrʊrəl/|thuộc nông thôn|She grew up in a *rural* area.|Cô ấy lớn lên ở vùng nông thôn.
urgent|adj|/ˈɜːrdʒənt/|khẩn cấp|I have an *urgent* message for you.|Tôi có tin nhắn khẩn cho bạn.
vary|v|/ˈveri/|thay đổi, khác nhau|Prices *vary* from shop to shop.|Giá cả khác nhau giữa các cửa hàng.
vast|adj|/væst/|rộng lớn, bao la|The desert covers a *vast* area.|Sa mạc trải trên một vùng rộng lớn.
visible|adj|/ˈvɪzəbl/|nhìn thấy được|The tower is *visible* from my window.|Từ cửa sổ của tôi nhìn thấy được tòa tháp.
vital|adj|/ˈvaɪtl/|thiết yếu, sống còn|Water is *vital* for all living things.|Nước là thiết yếu với mọi sinh vật.
volunteer|n|/ˌvɑːlənˈtɪr/|tình nguyện viên|She works as a *volunteer* at the hospital.|Cô ấy làm tình nguyện viên ở bệnh viện.
vulnerable|adj|/ˈvʌlnərəbl/|dễ bị tổn thương|Old people are *vulnerable* to the cold.|Người già dễ bị ảnh hưởng bởi cái lạnh.
whereas|conj|/ˌwerˈæz/|trong khi, còn|He likes tea, *whereas* I prefer coffee.|Anh ấy thích trà, còn tôi thích cà phê hơn.
widespread|adj|/ˈwaɪdspred/|lan rộng, phổ biến|The storm caused *widespread* damage.|Cơn bão gây thiệt hại trên diện rộng.
`,
    },
  ]);
  if (typeof module !== 'undefined') module.exports = bank;
})(this);
