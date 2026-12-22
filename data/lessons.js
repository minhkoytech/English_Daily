// Grammar lessons, reading passages, interview questions and proverbs.
// In every question the FIRST option is the right answer; the app shuffles them on screen.
(function (root) {
  const GRAMMAR = [
    {
      id: 'present',
      title: 'Hiện tại đơn và hiện tại tiếp diễn',
      points: [
        'Hiện tại đơn: thói quen, sự thật, lịch cố định. Hay đi với always, usually, every day.',
        'Hiện tại tiếp diễn (am/is/are + V-ing): việc đang diễn ra hoặc tạm thời. Hay đi với now, at the moment, this week.',
        'Động từ chỉ trạng thái như know, want, need, believe, own thường không dùng thì tiếp diễn.',
      ],
      examples: [
        ['The pipeline runs every hour.', 'Luồng xử lý chạy mỗi giờ.'],
        ['The team is fixing the bug at the moment.', 'Nhóm đang sửa lỗi ngay lúc này.'],
      ],
      questions: [
        { q: 'Mr. Tan usually ___ to the office by bus.', o: ['goes', 'is going', 'go', 'going'], why: 'Có "usually" nên dùng hiện tại đơn, chủ ngữ số ít thêm -es.' },
        { q: 'Please be quiet. The manager ___ to a client right now.', o: ['is talking', 'talks', 'talk', 'has talked'], why: '"Right now" cho biết việc đang diễn ra.' },
        { q: 'I ___ the answer, but I cannot explain it.', o: ['know', 'am knowing', 'knows', 'am known'], why: '"Know" chỉ trạng thái nên không chia tiếp diễn.' },
        { q: 'We ___ from home this week because the office is being repaired.', o: ['are working', 'work', 'works', 'worked'], why: 'Việc tạm thời trong tuần này nên dùng hiện tại tiếp diễn.' },
        { q: 'The train to Da Nang ___ at 7 a.m. every day.', o: ['leaves', 'is leaving', 'leave', 'leaving'], why: 'Lịch cố định dùng hiện tại đơn.' },
      ],
    },
    {
      id: 'past-perfect-simple',
      title: 'Quá khứ đơn và hiện tại hoàn thành',
      points: [
        'Quá khứ đơn: việc đã xong tại một thời điểm rõ ràng như yesterday, last week, in 2024, two days ago.',
        'Hiện tại hoàn thành (have/has + V3): việc đã xảy ra nhưng không nói rõ lúc nào, hoặc kéo dài đến nay. Hay đi với since, for, already, yet, ever, so far.',
        '"Since" + mốc thời gian; "for" + khoảng thời gian.',
      ],
      examples: [
        ['I joined the company last year.', 'Tôi vào công ty năm ngoái.'],
        ['I have worked here for a year.', 'Tôi làm ở đây được một năm rồi.'],
      ],
      questions: [
        { q: 'She ___ her report yesterday afternoon.', o: ['submitted', 'has submitted', 'submits', 'have submitted'], why: '"Yesterday afternoon" là thời điểm rõ ràng trong quá khứ.' },
        { q: 'We ___ in this building since 2020.', o: ['have worked', 'worked', 'work', 'are working'], why: '"Since 2020" nghĩa là kéo dài đến nay.' },
        { q: 'Have you finished the test ___?', o: ['yet', 'already done', 'since', 'ago'], why: '"Yet" đứng cuối câu hỏi hoặc câu phủ định.' },
        { q: 'He has lived in Hue ___ ten years.', o: ['for', 'since', 'during', 'from'], why: '"For" đi với khoảng thời gian.' },
        { q: 'The company ___ its first store in 2015.', o: ['opened', 'has opened', 'opens', 'was opening'], why: '"In 2015" là mốc đã kết thúc nên dùng quá khứ đơn.' },
      ],
    },
    {
      id: 'future',
      title: 'Nói về tương lai: will, be going to, hiện tại tiếp diễn',
      points: [
        '"Will" + V: quyết định ngay lúc nói, lời hứa, dự đoán chung.',
        '"Be going to" + V: dự định đã có từ trước, hoặc dự đoán có dấu hiệu rõ.',
        'Hiện tại tiếp diễn: lịch hẹn đã chốt. Sau when, after, before, until, as soon as thì dùng hiện tại đơn, không dùng will.',
      ],
      examples: [
        ['I will send you the file now.', 'Tôi gửi tệp cho bạn ngay đây.'],
        ['I will call you when I arrive.', 'Tôi sẽ gọi bạn khi tôi đến nơi.'],
      ],
      questions: [
        { q: 'I will email you as soon as I ___ the results.', o: ['get', 'will get', 'got', 'am going to get'], why: 'Sau "as soon as" dùng hiện tại đơn dù nói về tương lai.' },
        { q: 'The phone is ringing. I ___ it.', o: ['will answer', 'answer', 'am going to answered', 'answered'], why: 'Quyết định ngay lúc nói dùng "will".' },
        { q: 'We ___ the client at 3 p.m. tomorrow. It is already on the calendar.', o: ['are meeting', 'meet', 'met', 'have met'], why: 'Lịch hẹn đã chốt dùng hiện tại tiếp diễn.' },
        { q: 'Look at those clouds. It ___.', o: ['is going to rain', 'rains', 'rained', 'has rained'], why: 'Dự đoán có dấu hiệu trước mắt dùng "be going to".' },
        { q: 'Please wait here until the manager ___.', o: ['comes back', 'will come back', 'came back', 'is going to come back'], why: 'Sau "until" không dùng "will".' },
      ],
    },
    {
      id: 'agreement',
      title: 'Hòa hợp chủ ngữ và động từ',
      points: [
        'Tìm danh từ chính, bỏ qua cụm giới từ chen giữa: The list of items is long.',
        'Each, every, everyone, nobody đi với động từ số ít.',
        '"The number of" + danh từ số nhiều + động từ số ít; "a number of" + danh từ số nhiều + động từ số nhiều.',
        'Information, equipment, advice, furniture, news không đếm được nên chia số ít.',
      ],
      examples: [
        ['The number of users is growing.', 'Số người dùng đang tăng.'],
        ['A number of users are complaining.', 'Một số người dùng đang phàn nàn.'],
      ],
      questions: [
        { q: 'The quality of these products ___ excellent.', o: ['is', 'are', 'were', 'have been'], why: 'Chủ ngữ chính là "quality", số ít.' },
        { q: 'Everyone in the team ___ to join the call.', o: ['needs', 'need', 'are needing', 'have needed'], why: '"Everyone" đi với động từ số ít.' },
        { q: 'The new equipment ___ very expensive.', o: ['was', 'were', 'are', 'have been'], why: '"Equipment" không đếm được, chia số ít.' },
        { q: 'A number of employees ___ working overtime.', o: ['are', 'is', 'was', 'has been'], why: '"A number of" nghĩa là "một số", đi với số nhiều.' },
        { q: 'The number of complaints ___ decreased this month.', o: ['has', 'have', 'are', 'were'], why: '"The number of" chia số ít.' },
      ],
    },
    {
      id: 'word-form',
      title: 'Chọn đúng từ loại',
      points: [
        'Tính từ đứng trước danh từ hoặc sau be, become, seem, look: a careful plan, it looks good.',
        'Trạng từ bổ nghĩa cho động từ, tính từ, trạng từ khác: work carefully, highly qualified.',
        'Danh từ đứng sau a/an/the, my/his, giới từ: the decision, after careful consideration.',
        'Đuôi hay gặp: -tion, -ment, -ness là danh từ; -ive, -ful, -able là tính từ; -ly thường là trạng từ.',
      ],
      examples: [
        ['She made a quick decision.', 'Cô ấy ra một quyết định nhanh.'],
        ['She decided quickly.', 'Cô ấy quyết định nhanh chóng.'],
      ],
      questions: [
        { q: 'Please read the instructions ___ before you begin.', o: ['carefully', 'careful', 'care', 'carefulness'], why: 'Bổ nghĩa cho động từ "read" nên cần trạng từ.' },
        { q: 'The company announced the ___ of a new office.', o: ['construction', 'construct', 'constructive', 'constructively'], why: 'Sau "the" và trước "of" cần danh từ.' },
        { q: 'We are looking for a ___ solution to this problem.', o: ['creative', 'create', 'creation', 'creatively'], why: 'Trước danh từ "solution" cần tính từ.' },
        { q: 'Sales have increased ___ since last month.', o: ['significantly', 'significant', 'significance', 'signify'], why: 'Bổ nghĩa cho động từ "increased" nên cần trạng từ.' },
        { q: 'His ___ to detail impressed the interviewer.', o: ['attention', 'attentive', 'attentively', 'attend'], why: 'Sau "his" cần danh từ.' },
      ],
    },
    {
      id: 'gerund',
      title: 'V-ing hay to V',
      points: [
        'Đi với V-ing: enjoy, avoid, finish, consider, suggest, recommend, mind, keep.',
        'Đi với to V: want, decide, plan, hope, agree, refuse, manage, afford, offer.',
        'Sau giới từ luôn là V-ing: interested in working, before leaving. Cả "look forward to" cũng vậy.',
      ],
      examples: [
        ['We decided to postpone the launch.', 'Chúng tôi quyết định hoãn việc ra mắt.'],
        ['I look forward to working with you.', 'Tôi mong được làm việc với bạn.'],
      ],
      questions: [
        { q: 'They decided ___ a new supplier.', o: ['to find', 'finding', 'find', 'found'], why: '"Decide" đi với to V.' },
        { q: 'Would you mind ___ the window?', o: ['opening', 'to open', 'open', 'opened'], why: '"Mind" đi với V-ing.' },
        { q: 'I look forward to ___ you next week.', o: ['meeting', 'meet', 'met', 'be meeting'], why: '"To" ở đây là giới từ nên theo sau là V-ing.' },
        { q: 'She is interested in ___ about cloud computing.', o: ['learning', 'learn', 'to learn', 'learned'], why: 'Sau giới từ "in" dùng V-ing.' },
        { q: 'We cannot afford ___ this customer.', o: ['to lose', 'losing', 'lose', 'lost'], why: '"Afford" đi với to V.' },
      ],
    },
    {
      id: 'prepositions',
      title: 'Giới từ chỉ thời gian: at, on, in, by, until',
      points: [
        '"At" + giờ (at 9 a.m.); "on" + ngày, thứ (on Monday, on May 5); "in" + tháng, năm, buổi (in June, in the morning).',
        '"By" + thời điểm: chậm nhất là lúc đó. "Until": kéo dài liên tục đến lúc đó.',
        '"During" + danh từ (during the meeting); "for" + khoảng thời gian (for two hours).',
      ],
      examples: [
        ['Please finish the report by Friday.', 'Vui lòng hoàn thành báo cáo chậm nhất là thứ Sáu.'],
        ['The store is open until 10 p.m.', 'Cửa hàng mở đến 10 giờ tối.'],
      ],
      questions: [
        { q: 'All applications must be received ___ June 30.', o: ['by', 'until', 'in', 'during'], why: 'Hạn chót dùng "by".' },
        { q: 'The interview is ___ Tuesday morning.', o: ['on', 'in', 'at', 'by'], why: 'Có thứ cụ thể (Tuesday morning) nên dùng "on".' },
        { q: 'The museum will be closed ___ next month for repairs.', o: ['until', 'by', 'at', 'on'], why: 'Tình trạng kéo dài đến lúc đó dùng "until".' },
        { q: 'Please turn off your phone ___ the presentation.', o: ['during', 'for', 'while', 'since'], why: '"During" + danh từ; "while" cần mệnh đề theo sau.' },
        { q: 'The company was founded ___ 1998.', o: ['in', 'on', 'at', 'for'], why: 'Năm đi với "in".' },
      ],
    },
    {
      id: 'articles',
      title: 'Mạo từ: a, an, the và không mạo từ',
      points: [
        '"A/an": danh từ đếm được số ít, nhắc đến lần đầu. Chọn theo âm: an hour, a university.',
        '"The": cả hai người nói đều biết là cái nào, hoặc chỉ có một: the sun, the best option.',
        'Không mạo từ: nói chung với danh từ số nhiều hoặc không đếm được: Data is valuable.',
      ],
      examples: [
        ['I found a bug. The bug is in the login page.', 'Tôi tìm thấy một lỗi. Lỗi đó nằm ở trang đăng nhập.'],
        ['She is an honest person.', 'Cô ấy là một người trung thực.'],
      ],
      questions: [
        { q: 'It took me ___ hour to fix the error.', o: ['an', 'a', 'the', '(không cần)'], why: '"Hour" có h câm, bắt đầu bằng nguyên âm nên dùng "an".' },
        { q: 'He studied at ___ university in Australia.', o: ['a', 'an', '(không cần)', 'some'], why: '"University" bắt đầu bằng âm /j/ nên dùng "a".' },
        { q: 'This is ___ best restaurant in the city.', o: ['the', 'a', 'an', '(không cần)'], why: 'So sánh nhất đi với "the".' },
        { q: '___ water is necessary for life.', o: ['(không cần)', 'A', 'The', 'An'], why: 'Nói về nước nói chung, không đếm được nên không cần mạo từ.' },
        { q: 'I sent you an email. Did you read ___ email?', o: ['the', 'an', 'a', '(không cần)'], why: 'Email đã được nhắc đến, người nghe biết là cái nào.' },
      ],
    },
    {
      id: 'comparison',
      title: 'So sánh hơn, so sánh nhất, so sánh bằng',
      points: [
        'Tính từ ngắn: faster, the fastest. Tính từ dài: more reliable, the most reliable.',
        'So sánh bằng: as + tính từ + as. Bất quy tắc: good, better, best; bad, worse, worst.',
        'Nhấn mạnh so sánh hơn bằng much, far, a lot, slightly; không dùng "very".',
      ],
      examples: [
        ['The new query is much faster than the old one.', 'Câu truy vấn mới nhanh hơn câu cũ nhiều.'],
        ['This option is not as cheap as it looks.', 'Lựa chọn này không rẻ như vẻ ngoài.'],
      ],
      questions: [
        { q: 'This laptop is ___ than my old one.', o: ['lighter', 'more light', 'lightest', 'as light'], why: 'Tính từ ngắn thêm -er khi so sánh hơn.' },
        { q: 'It was the ___ meeting of the year.', o: ['most important', 'more important', 'importantest', 'as important'], why: 'Có "the" và "of the year" nên là so sánh nhất.' },
        { q: 'The second version is ___ better than the first.', o: ['much', 'very', 'more', 'most'], why: 'Nhấn mạnh so sánh hơn dùng "much".' },
        { q: 'Our service is as ___ as theirs.', o: ['good', 'better', 'best', 'well'], why: 'Giữa "as ... as" là tính từ nguyên mẫu.' },
        { q: 'Traffic today is ___ than yesterday.', o: ['worse', 'badder', 'worst', 'more bad'], why: '"Bad" có dạng so sánh hơn là "worse".' },
      ],
    },
    {
      id: 'passive',
      title: 'Câu bị động',
      points: [
        'Cấu trúc: be + V3. Chia thì ở động từ "be": is made, was made, has been made, will be made.',
        'Dùng khi người làm không quan trọng hoặc không biết. Cần nêu thì thêm "by".',
        'Với động từ khuyết thiếu: must be done, can be used.',
      ],
      examples: [
        ['The report was sent this morning.', 'Báo cáo đã được gửi sáng nay.'],
        ['The data must be checked every day.', 'Dữ liệu phải được kiểm tra mỗi ngày.'],
      ],
      questions: [
        { q: 'The new policy ___ announced last Monday.', o: ['was', 'is', 'has', 'were'], why: '"Last Monday" là quá khứ, chủ ngữ số ít nên dùng "was".' },
        { q: 'All forms must ___ before Friday.', o: ['be submitted', 'submit', 'submitted', 'be submitting'], why: 'Sau "must" trong câu bị động là be + V3.' },
        { q: 'The machine has not ___ repaired yet.', o: ['been', 'be', 'being', 'was'], why: 'Hiện tại hoàn thành bị động: has been + V3.' },
        { q: 'This software ___ by thousands of companies.', o: ['is used', 'uses', 'is using', 'used'], why: 'Phần mềm "được dùng" nên cần bị động.' },
        { q: 'The winner will ___ next week.', o: ['be chosen', 'choose', 'chosen', 'be choosing'], why: 'Tương lai bị động: will be + V3.' },
      ],
    },
    {
      id: 'relative',
      title: 'Mệnh đề quan hệ: who, which, that, whose, where',
      points: [
        '"Who" chỉ người, "which" chỉ vật, "that" dùng cho cả hai (không dùng sau dấu phẩy).',
        '"Whose" chỉ sở hữu, đứng ngay trước danh từ: a man whose car was stolen.',
        '"Where" + mệnh đề đủ chủ ngữ và vị ngữ: the office where I work.',
      ],
      examples: [
        ['The engineer who fixed the bug is on leave.', 'Kỹ sư đã sửa lỗi đang nghỉ phép.'],
        ['The city where I grew up has changed a lot.', 'Thành phố nơi tôi lớn lên đã thay đổi nhiều.'],
      ],
      questions: [
        { q: 'The woman ___ called this morning is our supplier.', o: ['who', 'which', 'whose', 'where'], why: 'Thay cho người, làm chủ ngữ của "called".' },
        { q: 'This is the hotel ___ we stayed last summer.', o: ['where', 'which', 'who', 'whose'], why: 'Sau chỗ trống là mệnh đề đủ "we stayed" nên dùng "where".' },
        { q: 'Employees ___ contracts end in May should contact HR.', o: ['whose', 'who', 'which', 'that'], why: 'Hợp đồng "của" nhân viên nên dùng "whose".' },
        { q: 'The report, ___ was published today, contains an error.', o: ['which', 'that', 'who', 'where'], why: 'Sau dấu phẩy không dùng "that".' },
        { q: 'The tool ___ we use every day is free.', o: ['that', 'who', 'whose', 'where'], why: 'Thay cho vật, làm tân ngữ của "use".' },
      ],
    },
    {
      id: 'conditionals',
      title: 'Câu điều kiện loại 1, 2, 3',
      points: [
        'Loại 1, có thể xảy ra: If + hiện tại đơn, will + V.',
        'Loại 2, trái với hiện tại: If + quá khứ đơn, would + V. Viết trang trọng thì dùng "were" cho mọi ngôi.',
        'Loại 3, trái với quá khứ: If + had + V3, would have + V3.',
      ],
      examples: [
        ['If the test fails, we will roll back.', 'Nếu kiểm thử thất bại, chúng tôi sẽ quay lại bản cũ.'],
        ['If I had more time, I would learn French.', 'Nếu có nhiều thời gian hơn, tôi sẽ học tiếng Pháp.'],
      ],
      questions: [
        { q: 'If you ___ any questions, please contact us.', o: ['have', 'will have', 'had had', 'would have'], why: 'Điều kiện có thể xảy ra, mệnh đề "if" dùng hiện tại đơn.' },
        { q: 'If I ___ you, I would accept the offer.', o: ['were', 'am', 'will be', 'have been'], why: 'Giả định trái với hiện tại dùng "were".' },
        { q: 'If we had left earlier, we ___ the train.', o: ['would have caught', 'will catch', 'would catch', 'caught'], why: 'Trái với quá khứ: would have + V3.' },
        { q: 'We will cancel the event if it ___ tomorrow.', o: ['rains', 'will rain', 'rained', 'would rain'], why: 'Mệnh đề "if" loại 1 không dùng "will".' },
        { q: 'If she spoke Japanese, she ___ for that company.', o: ['would work', 'will work', 'works', 'worked'], why: 'Mệnh đề "if" ở quá khứ đơn nên vế sau dùng would + V.' },
      ],
    },
    {
      id: 'linkers',
      title: 'Although, despite, because, because of, however',
      points: [
        '"Although" và "because" + mệnh đề (có chủ ngữ và động từ).',
        '"Despite", "in spite of", "because of", "due to" + danh từ hoặc V-ing.',
        '"However" và "therefore" nối hai câu riêng, theo sau là dấu phẩy.',
      ],
      examples: [
        ['Although it was late, we continued working.', 'Dù đã muộn, chúng tôi vẫn làm tiếp.'],
        ['The flight was canceled because of the storm.', 'Chuyến bay bị hủy vì bão.'],
      ],
      questions: [
        { q: '___ the high price, the phone sold very well.', o: ['Despite', 'Although', 'Because', 'However'], why: 'Theo sau là danh từ "the high price".' },
        { q: '___ the office was closed, he went to work.', o: ['Although', 'Despite', 'Due to', 'Because of'], why: 'Theo sau là mệnh đề đủ và ý tương phản.' },
        { q: 'The meeting was moved ___ a schedule conflict.', o: ['because of', 'because', 'although', 'so'], why: 'Theo sau là cụm danh từ.' },
        { q: 'The plan is good. ___, it is too expensive.', o: ['However', 'Although', 'Despite', 'Because'], why: 'Nối hai câu tương phản và có dấu phẩy theo sau.' },
        { q: 'We were late ___ the train broke down.', o: ['because', 'because of', 'due to', 'despite'], why: 'Theo sau là mệnh đề "the train broke down".' },
      ],
    },
    {
      id: 'participles',
      title: 'Tính từ đuôi -ed và -ing',
      points: [
        '-ed: cảm xúc của người: I am interested, she is confused.',
        '-ing: tính chất của sự vật gây ra cảm xúc: an interesting book, a confusing error.',
        'Rút gọn mệnh đề: V-ing mang nghĩa chủ động, V3 mang nghĩa bị động: the man standing there, the products made in Vietnam.',
      ],
      examples: [
        ['The instructions are confusing.', 'Hướng dẫn gây khó hiểu.'],
        ['I am confused by the instructions.', 'Tôi thấy rối vì phần hướng dẫn.'],
      ],
      questions: [
        { q: 'The results were very ___. We expected more.', o: ['disappointing', 'disappointed', 'disappoint', 'disappointment'], why: 'Kết quả gây ra cảm giác thất vọng nên dùng -ing.' },
        { q: 'Are you ___ in joining our team?', o: ['interested', 'interesting', 'interest', 'interests'], why: 'Cảm xúc của người dùng -ed.' },
        { q: 'The documents ___ in this folder are private.', o: ['stored', 'storing', 'store', 'stores'], why: 'Tài liệu "được lưu" nên dùng V3.' },
        { q: 'Anyone ___ to leave early must tell the manager.', o: ['wanting', 'wanted', 'wants', 'want'], why: 'Rút gọn của "who wants", nghĩa chủ động nên dùng V-ing.' },
        { q: 'It was a ___ day, so I went to bed early.', o: ['tiring', 'tired', 'tire', 'tires'], why: 'Ngày dài gây ra mệt mỏi nên dùng -ing.' },
      ],
    },
    {
      id: 'quantifiers',
      title: 'Much, many, few, little, each, every',
      points: [
        '"Many", "few", "a few" + danh từ đếm được số nhiều; "much", "little", "a little" + không đếm được.',
        '"A few", "a little" nghĩa là có một ít; "few", "little" nghĩa là hầu như không có.',
        '"Each", "every" + danh từ số ít. "Most" + danh từ; "most of" + the/my + danh từ.',
      ],
      examples: [
        ['We have a little time before the call.', 'Chúng ta còn một chút thời gian trước cuộc gọi.'],
        ['Few people understood the question.', 'Hầu như không ai hiểu câu hỏi.'],
      ],
      questions: [
        { q: 'How ___ information do you need?', o: ['much', 'many', 'few', 'a few'], why: '"Information" không đếm được.' },
        { q: 'I have ___ questions about the contract.', o: ['a few', 'a little', 'much', 'every'], why: '"Questions" là danh từ đếm được số nhiều.' },
        { q: '___ employee receives a laptop on the first day.', o: ['Every', 'All', 'Most', 'Few'], why: 'Danh từ "employee" số ít nên dùng "every".' },
        { q: 'There is ___ water left, so we need to buy more.', o: ['little', 'few', 'many', 'a few'], why: '"Water" không đếm được, ý là gần như hết.' },
        { q: 'Most of ___ work was done by one person.', o: ['the', 'a', '(không cần)', 'every'], why: 'Sau "most of" cần the, my, this...' },
      ],
    },
    {
      id: 'polite',
      title: 'Yêu cầu lịch sự trong email và cuộc họp',
      points: [
        'Nhờ ai làm gì: Could you + V...? hoặc Would you mind + V-ing...?',
        'Muốn biết điều gì: I was wondering if... hoặc Could you tell me + câu trần thuật (không đảo trợ động từ).',
        'Đề nghị cứng thành mềm: I want... thành I would like...; You must... thành Please could you...',
      ],
      examples: [
        ['Could you tell me when the meeting starts?', 'Bạn cho tôi biết khi nào cuộc họp bắt đầu được không?'],
        ['I was wondering if you could review my code.', 'Không biết bạn có thể xem giúp mã của tôi không.'],
      ],
      questions: [
        { q: 'Could you tell me where ___?', o: ['the meeting room is', 'is the meeting room', 'the meeting room', 'does the meeting room be'], why: 'Câu hỏi gián tiếp giữ trật tự chủ ngữ + động từ.' },
        { q: 'Would you mind ___ me the file again?', o: ['sending', 'to send', 'send', 'sent'], why: '"Would you mind" + V-ing.' },
        { q: 'I would like ___ an appointment for Monday.', o: ['to make', 'making', 'make', 'made'], why: '"Would like" + to V.' },
        { q: 'I was wondering ___ you could help me.', o: ['if', 'that', 'what', 'unless'], why: 'Mẫu cố định: "I was wondering if..."' },
        { q: 'Câu nào lịch sự nhất khi nhờ đồng nghiệp?', o: ['Could you please check this when you have a moment?', 'Check this now.', 'You must check this.', 'I want you to check this.'], why: '"Could you please..." kèm "when you have a moment" cho người nghe quyền chọn thời điểm.' },
      ],
    },
  ];

  const READING = [
    {
      id: 'maintenance',
      kind: 'Email',
      title: 'Scheduled system maintenance',
      text: [
        'To: All staff. From: IT Department.',
        'Please note that our payment system will be unavailable this Saturday from 11 p.m. to 3 a.m. During this time, we will move the database to a new server. The change will make the system faster and more reliable.',
        'You do not need to do anything before the maintenance begins. However, any report that is running at 11 p.m. will be stopped, so please finish your work before then. If you still have problems on Sunday morning, contact the support team at extension 205.',
      ],
      vi: 'Phòng IT báo hệ thống thanh toán ngừng từ 11 giờ đêm thứ Bảy đến 3 giờ sáng để chuyển cơ sở dữ liệu sang máy chủ mới. Báo cáo nào còn chạy lúc 11 giờ đêm sẽ bị dừng. Sáng Chủ nhật còn lỗi thì gọi máy lẻ 205.',
      questions: [
        { q: 'Why will the system be unavailable?', o: ['The database is being moved.', 'The company is changing banks.', 'The office will be closed.', 'A new report is being written.'], why: '"We will move the database to a new server."' },
        { q: 'What should staff do before 11 p.m.?', o: ['Finish any running reports', 'Call the support team', 'Turn off their computers', 'Save a copy of the database'], why: 'Báo cáo đang chạy lúc 11 giờ đêm sẽ bị dừng.' },
        { q: 'The word "unavailable" is closest in meaning to', o: ['not working', 'expensive', 'crowded', 'private'], why: 'Unavailable: không dùng được.' },
      ],
    },
    {
      id: 'trainee',
      kind: 'Tin tuyển dụng',
      title: 'Trainee data engineer wanted',
      text: [
        'Lotus Pay is looking for two trainees to join its data team in Ho Chi Minh City. The six-month program starts in March and may lead to a permanent job.',
        'Trainees will help build data pipelines, check data quality and write clear documentation. Applicants should be in their final year of university and know SQL and one programming language. Experience with cloud tools is helpful but not required.',
        'To apply, send your resume and a short cover letter to jobs@lotuspay.example by January 31. Only selected candidates will be invited to an interview.',
      ],
      vi: 'Lotus Pay (công ty hư cấu) tuyển hai thực tập sinh dữ liệu, chương trình sáu tháng từ tháng Ba, có thể được nhận chính thức. Cần là sinh viên năm cuối, biết SQL và một ngôn ngữ lập trình. Nộp trước 31 tháng Một.',
      questions: [
        { q: 'What is required for this position?', o: ['Knowledge of SQL', 'Experience with cloud tools', 'A university degree', 'Two years of work'], why: 'SQL là yêu cầu; kinh nghiệm cloud chỉ "helpful but not required".' },
        { q: 'What may happen after six months?', o: ['Trainees may get a permanent job.', 'Trainees must return to university.', 'The program will move to another city.', 'All trainees will become managers.'], why: '"May lead to a permanent job."' },
        { q: 'Who will be invited to an interview?', o: ['Only some of the applicants', 'Everyone who applies', 'Students in their first year', 'People who call the office'], why: '"Only selected candidates will be invited."' },
      ],
    },
    {
      id: 'duplicate-orders',
      kind: 'Báo cáo sự cố',
      title: 'Why some orders were counted twice',
      text: [
        'On Monday morning, the sales dashboard showed revenue that was 18 percent higher than expected. At first, the team thought a campaign had been very successful. Then an analyst noticed that many orders appeared twice.',
        'The cause was simple. On Sunday night, the network failed while a job was loading data. The job started again by itself and loaded the same file a second time. Because the table did not check for duplicate order numbers, both copies were kept.',
        'The team removed the extra rows by noon. They also changed the job so that it replaces the data for each day and never adds to it. Running it twice now gives the same result.',
      ],
      vi: 'Doanh thu trên bảng theo dõi cao hơn 18% vì mạng lỗi giữa chừng, tác vụ tự chạy lại và nạp cùng một tệp hai lần. Nhóm xóa dòng thừa và sửa để tác vụ ghi đè dữ liệu từng ngày, chạy lại vẫn ra cùng kết quả.',
      questions: [
        { q: 'What was wrong with the dashboard?', o: ['It counted some orders twice.', 'It showed no data on Monday.', 'It was missing a campaign.', 'It used the wrong currency.'], why: '"Many orders appeared twice."' },
        { q: 'Why did the job load the file again?', o: ['It restarted after a network failure.', 'An analyst ran it by mistake.', 'The file had new orders.', 'The table was empty.'], why: 'Mạng lỗi, tác vụ tự khởi động lại.' },
        { q: 'How does the job work now?', o: ['It replaces the data for each day.', 'It runs only on Mondays.', 'It asks a person before loading.', 'It adds new rows at the end.'], why: '"It replaces the data for each day and never adds to it."' },
      ],
    },
    {
      id: 'hotel-review',
      kind: 'Đánh giá',
      title: 'Three nights at the Garden Hotel',
      text: [
        'I stayed at the Garden Hotel for three nights during a business trip. The location is perfect. It is only five minutes on foot from the conference center, and there are plenty of cheap places to eat nearby.',
        'The room was small but clean, and the bed was comfortable. Unfortunately, the internet was so slow that I could not join a video call. When I complained, the receptionist apologized and let me use a meeting room with a better connection at no extra charge.',
        'I would stay here again, but only if I did not need to work from my room.',
      ],
      vi: 'Khách khen vị trí gần trung tâm hội nghị, phòng nhỏ mà sạch, nhưng mạng quá chậm. Lễ tân xin lỗi và cho dùng phòng họp miễn phí. Người viết sẽ quay lại nếu không phải làm việc trong phòng.',
      questions: [
        { q: 'What did the guest like most about the hotel?', o: ['Its location', 'Its internet', 'Its large rooms', 'Its restaurant'], why: '"The location is perfect."' },
        { q: 'How did the hotel solve the problem?', o: ['It offered a meeting room for free.', 'It gave the money back.', 'It moved the guest to another hotel.', 'It repaired the internet.'], why: 'Được dùng phòng họp "at no extra charge".' },
        { q: 'What does the guest suggest?', o: ['The hotel is not good for remote work.', 'The hotel is too far from the center.', 'The staff were rude.', 'The room was dirty.'], why: 'Chỉ quay lại nếu không cần làm việc trong phòng.' },
      ],
    },
    {
      id: 'sleep',
      kind: 'Bài viết',
      title: 'Learning while you sleep',
      text: [
        'Many students study late into the night before an exam. This may feel productive, but it often has the opposite effect. While we sleep, the brain goes through what we learned during the day and makes those memories stronger.',
        'People who sleep well after studying usually remember more than people who stay awake. Short study sessions spread over several days also work better than one long session, even when the total time is the same.',
        'So if you want to remember new words, review them for a few minutes each day, and then go to bed on time.',
      ],
      vi: 'Thức khuya học trước kỳ thi thường phản tác dụng, vì khi ngủ não củng cố những gì đã học. Học ngắn, rải ra nhiều ngày hiệu quả hơn học dồn một lần. Muốn nhớ từ mới thì ôn vài phút mỗi ngày rồi ngủ đúng giờ.',
      questions: [
        { q: 'What happens during sleep?', o: ['The brain strengthens memories.', 'The brain stops working.', 'We forget most new words.', 'We learn new information.'], why: '"Makes those memories stronger."' },
        { q: 'Which study plan does the writer recommend?', o: ['A few minutes every day', 'One long session a week', 'Studying all night', 'Studying only in the morning'], why: '"Review them for a few minutes each day."' },
        { q: 'The phrase "the opposite effect" suggests that studying late', o: ['can make results worse', 'saves time', 'is more relaxing', 'improves memory'], why: 'Tưởng hiệu quả nhưng thực ra ngược lại.' },
      ],
    },
    {
      id: 'order-problem',
      kind: 'Email',
      title: 'A problem with order 4471',
      text: [
        'Dear Ms. Hoa, thank you for contacting us about order 4471. I am sorry that two of the six chairs arrived damaged.',
        'We will send two new chairs today, and they should reach you by Thursday. You will not be charged for the delivery. Our driver will also collect the damaged chairs at the same time, so please keep them in their original boxes.',
        'As an apology, I have added a 15 percent discount to your account. You can use it on any order before the end of April. Please let me know if there is anything else I can do. Kind regards, David Pham, Customer Service.',
      ],
      vi: 'Hai trong sáu chiếc ghế bị hỏng khi giao. Cửa hàng gửi bù hai ghế, dự kiến đến trước thứ Năm, miễn phí giao và thu lại ghế hỏng. Khách được giảm 15% cho đơn bất kỳ đến hết tháng Tư.',
      questions: [
        { q: 'How many chairs were damaged?', o: ['Two', 'Four', 'Six', 'Fifteen'], why: '"Two of the six chairs arrived damaged."' },
        { q: 'What is Ms. Hoa asked to do?', o: ['Keep the damaged chairs in their boxes', 'Pay for the delivery', 'Take the chairs back to the store', 'Send photos of the chairs'], why: '"Please keep them in their original boxes."' },
        { q: 'When does the discount end?', o: ['At the end of April', 'On Thursday', 'In fifteen days', 'At the end of the year'], why: '"Before the end of April."' },
      ],
    },
    {
      id: 'remote-meeting',
      kind: 'Hướng dẫn',
      title: 'Better online meetings',
      text: [
        'Online meetings can waste a lot of time. Before you invite people, ask yourself whether an email would be enough. If you do need a meeting, send the agenda at least one day in advance so that everyone can prepare.',
        'Start on time, even if some people are missing. Give each topic a time limit, and choose one person to take notes. When someone has not spoken, ask for their opinion directly.',
        'Finally, end the meeting by repeating the decisions. Everyone should leave knowing who will do what, and by when.',
      ],
      vi: 'Trước khi mời họp, hãy hỏi liệu một email có đủ không. Gửi chương trình trước ít nhất một ngày, bắt đầu đúng giờ, giới hạn thời gian từng mục, cử người ghi chép. Kết thúc bằng việc nhắc lại ai làm gì và khi nào xong.',
      questions: [
        { q: 'What should you do first?', o: ['Decide if the meeting is necessary', 'Invite the whole company', 'Choose a note taker', 'Wait for everyone to join'], why: 'Tự hỏi liệu một email có đủ không.' },
        { q: 'When should the agenda be sent?', o: ['At least a day before', 'During the meeting', 'After the meeting', 'One hour before'], why: '"At least one day in advance."' },
        { q: 'How should a meeting end?', o: ['With a summary of decisions', 'With a short break', 'With new topics', 'With an apology'], why: '"End the meeting by repeating the decisions."' },
      ],
    },
    {
      id: 'air-quality',
      kind: 'Bài viết',
      title: 'Small sensors, big picture',
      text: [
        'A few years ago, most cities measured air quality at only one or two official stations. These stations are accurate, but they are expensive, and they cannot show how pollution changes from street to street.',
        'Today, volunteers in many cities install small sensors on their balconies. Each sensor costs far less than a station and sends a reading every few minutes. The readings are less accurate, especially in humid weather, so scientists compare them with official data and correct them.',
        'Together, the two sources give a clearer picture than either one could alone.',
      ],
      vi: 'Trạm quan trắc chính thức chính xác nhưng đắt và ít. Tình nguyện viên lắp cảm biến nhỏ ở ban công, rẻ hơn nhiều nhưng kém chính xác, nhất là khi trời ẩm, nên phải hiệu chỉnh theo dữ liệu chính thức. Kết hợp hai nguồn cho bức tranh rõ hơn.',
      questions: [
        { q: 'What is a weakness of official stations?', o: ['They are expensive and few.', 'They are not accurate.', 'They only work in summer.', 'They are run by volunteers.'], why: '"They are expensive" và mỗi thành phố chỉ có một hai trạm.' },
        { q: 'When are small sensors less accurate?', o: ['When the air is humid', 'When it is windy', 'At night', 'In small cities'], why: '"Especially in humid weather."' },
        { q: 'What is the main idea of the article?', o: ['Using both sources gives better information.', 'Small sensors should replace stations.', 'Air quality is getting worse.', 'Volunteers need more training.'], why: 'Câu cuối: hai nguồn cùng nhau cho bức tranh rõ hơn.' },
      ],
    },
    {
      id: 'gym-notice',
      kind: 'Thông báo',
      title: 'Changes at Riverside Gym',
      text: [
        'Starting May 1, Riverside Gym will open one hour earlier, at 5 a.m., from Monday to Friday. Weekend hours will remain the same.',
        'We are also adding two evening yoga classes. The classes are free for members, but space is limited to twenty people, so please register online in advance. Guests may join for a small fee if there are places left.',
        'The swimming pool will be closed from May 10 to May 20 for cleaning. We apologize for any inconvenience. Members who mainly use the pool can ask at the front desk to extend their membership by ten days.',
      ],
      vi: 'Từ 1 tháng Năm phòng gym mở lúc 5 giờ sáng từ thứ Hai đến thứ Sáu, cuối tuần không đổi. Thêm hai lớp yoga buổi tối, miễn phí cho hội viên, tối đa 20 người. Hồ bơi đóng từ 10 đến 20 tháng Năm; hội viên hay bơi có thể xin gia hạn thêm mười ngày.',
      questions: [
        { q: 'What will change on weekdays?', o: ['The gym will open earlier.', 'The gym will close earlier.', 'The price will go up.', 'The pool will be free.'], why: '"Open one hour earlier, at 5 a.m."' },
        { q: 'When can guests join a yoga class?', o: ['When there are places left', 'Only on weekends', 'After May 20', 'When a member invites them'], why: '"If there are places left."' },
        { q: 'What can people who use the pool ask for?', o: ['Ten more days of membership', 'A refund', 'A free yoga class', 'A different gym'], why: '"Extend their membership by ten days."' },
      ],
    },
    {
      id: 'first-week',
      kind: 'Tin nhắn nhóm',
      title: 'Linh’s first week',
      text: [
        'Linh (9:02): Good morning, everyone. I have access to the repository now, but I still cannot open the data warehouse. Who should I ask?',
        'Mark (9:05): That would be Sara. She approves all database requests. It usually takes a few hours.',
        'Sara (9:20): Hi Linh, I have just approved it. Please sign out and sign in again. By the way, you will only see test data for now. New staff get access to customer data after the security training on Thursday.',
        'Linh (9:24): It works. Thank you, Sara! I will start with the documentation and write down anything that is unclear.',
        'Mark (9:26): Great idea. Fresh eyes always find the gaps.',
      ],
      vi: 'Linh, nhân viên mới, chưa mở được kho dữ liệu. Sara duyệt quyền và nhắc đăng xuất rồi đăng nhập lại; trước buổi đào tạo bảo mật thứ Năm chỉ xem được dữ liệu thử. Linh sẽ đọc tài liệu và ghi lại chỗ chưa rõ.',
      questions: [
        { q: 'What problem does Linh have?', o: ['She cannot open the data warehouse.', 'She lost her password.', 'She missed the training.', 'She cannot find the office.'], why: '"I still cannot open the data warehouse."' },
        { q: 'When will Linh be able to see customer data?', o: ['After the security training', 'After she signs in again', 'Before 9:30', 'When Mark approves it'], why: 'Nhân viên mới được cấp quyền sau buổi đào tạo thứ Năm.' },
        { q: 'What does Mark mean by "Fresh eyes always find the gaps"?', o: ['New people notice missing information.', 'Linh should get more sleep.', 'The documentation is perfect.', 'The team needs a new office.'], why: '"Fresh eyes": người mới nhìn vào dễ thấy chỗ thiếu.' },
      ],
    },
  ];

  const INTERVIEW = [
    { id: 'intro', q: 'Tell me about yourself.', vi: 'Hãy giới thiệu về bản thân.', tip: 'Hiện tại bạn là ai, bạn đã làm gì liên quan, vì sao bạn ở đây. Khoảng một phút.', a: 'I am a final-year student in Ho Chi Minh City. Over the past year, I have built several data projects on my own. The one I am most proud of loads public data every hour and checks its quality automatically. I am now looking for a role where I can learn how data teams work in a real company.' },
    { id: 'why-role', q: 'Why do you want to be a data engineer?', vi: 'Vì sao bạn muốn làm kỹ sư dữ liệu?', tip: 'Kể một khoảnh khắc cụ thể khiến bạn thích công việc này.', a: 'I started with data analysis, but I spent most of my time fixing broken data. I realized that I enjoyed that part the most. I like building systems that other people can trust, so data engineering is a natural choice for me.' },
    { id: 'why-us', q: 'Why do you want to work for this company?', vi: 'Vì sao bạn muốn làm việc ở công ty này?', tip: 'Nêu một điều có thật về công ty, rồi nối với điều bạn muốn học.', a: 'I use your app almost every day, so I know how important correct data is to your customers. I also read that your team is moving to a new data platform. I would like to learn from people who solve problems at that scale.' },
    { id: 'project', q: 'Can you walk me through one of your projects?', vi: 'Bạn có thể trình bày một dự án của mình không?', tip: 'Vấn đề, cách làm, kết quả. Nói rõ phần nào là bạn tự làm.', a: 'I wanted to follow air quality in Vietnam, but the data came from different sources. I built a pipeline that collects the readings, removes duplicates and stores them in clean tables. The hardest part was dealing with missing values. The site now updates by itself every day.' },
    { id: 'strength', q: 'What is your greatest strength?', vi: 'Điểm mạnh lớn nhất của bạn là gì?', tip: 'Một điểm mạnh và một ví dụ chứng minh.', a: 'I am careful with details. In my last project, I compared the final numbers with the source every day. That is how I found a mistake that had been hidden for two weeks.' },
    { id: 'weakness', q: 'What is your biggest weakness?', vi: 'Điểm yếu lớn nhất của bạn là gì?', tip: 'Điểm yếu thật nhưng không chí mạng, kèm việc bạn đang làm để cải thiện.', a: 'I sometimes spend too long trying to solve a problem alone. Now I set a time limit. If I am still stuck after one hour, I write down what I have tried and ask for help.' },
    { id: 'hard-problem', q: 'Tell me about a difficult problem you solved.', vi: 'Hãy kể về một vấn đề khó bạn đã giải quyết.', tip: 'Tình huống, nhiệm vụ, hành động, kết quả.', a: 'One of my jobs became slower every week. I checked the logs and saw that it was reading all the old data each time. I changed it to read only the new files. After that, it finished in two minutes instead of twenty.' },
    { id: 'mistake', q: 'Tell me about a mistake you made.', vi: 'Hãy kể về một sai lầm của bạn.', tip: 'Nhận lỗi, cách sửa, và điều bạn thay đổi sau đó.', a: 'I once built a prediction model that looked too good. Later I found that I was using information from the future. I corrected it and explained the change in the report. Since then, I always check where every input comes from.' },
    { id: 'conflict', q: 'How do you handle disagreement in a team?', vi: 'Bạn xử lý bất đồng trong nhóm thế nào?', tip: 'Lắng nghe trước, dựa vào dữ kiện, và tôn trọng quyết định chung.', a: 'First, I try to understand the other person’s reason. Then we compare both ideas using facts, such as a small test. If the team chooses the other option, I support it fully.' },
    { id: 'deadline', q: 'What do you do when you cannot meet a deadline?', vi: 'Bạn làm gì khi không kịp hạn chót?', tip: 'Báo sớm và đưa ra lựa chọn.', a: 'I tell my manager as early as possible. I explain what is finished, what is left, and why it is taking longer. Then I suggest options, for example, delivering the most important part first.' },
    { id: 'learn', q: 'How do you learn a new technology?', vi: 'Bạn học một công nghệ mới như thế nào?', tip: 'Nêu các bước thật của bạn, kèm một ví dụ.', a: 'I read the official guide first, and then I build something small. When it breaks, I try to understand why. Finally, I write down what I learned so that I can explain it to someone else.' },
    { id: 'pipeline-fails', q: 'A pipeline fails at night. What do you do?', vi: 'Luồng xử lý bị lỗi lúc nửa đêm. Bạn làm gì?', tip: 'Đánh giá ảnh hưởng, khôi phục, tìm nguyên nhân gốc, ngăn lặp lại.', a: 'First, I check who is affected and tell them about the delay. Next, I read the logs to find the cause. If it is safe, I run the job again. The next day, I fix the root cause and add an alert so that we can catch it earlier.' },
    { id: 'five-years', q: 'Where do you see yourself in five years?', vi: 'Bạn thấy mình ở đâu sau năm năm nữa?', tip: 'Hướng đi rõ ràng, gắn với công việc này, đừng hứa quá.', a: 'I hope to be an engineer that others can rely on. I would like to design systems, not only write code for them. I also want to help new team members, because I know how useful that support is.' },
    { id: 'questions', q: 'Do you have any questions for us?', vi: 'Bạn có câu hỏi nào cho chúng tôi không?', tip: 'Luôn chuẩn bị ít nhất hai câu.', a: 'Yes, I have two. What does a normal week look like for a trainee on this team? And what would you expect me to be able to do after the first three months?' },
  ];

  // One for each day of the month.
  const PROVERBS = [
    ['Practice makes perfect.', 'Có công mài sắt, có ngày nên kim.'],
    ['Slow and steady wins the race.', 'Chậm mà chắc.'],
    ['Better late than never.', 'Muộn còn hơn không.'],
    ['Actions speak louder than words.', 'Hành động có giá trị hơn lời nói.'],
    ['Where there is a will, there is a way.', 'Có chí thì nên.'],
    ['The early bird catches the worm.', 'Trâu chậm uống nước đục.'],
    ['Rome was not built in a day.', 'Việc lớn không thể xong trong một ngày.'],
    ['Many hands make light work.', 'Một cây làm chẳng nên non, ba cây chụm lại nên hòn núi cao.'],
    ['Look before you leap.', 'Ăn có nhai, nói có nghĩ.'],
    ['No pain, no gain.', 'Có làm thì mới có ăn.'],
    ['Do not judge a book by its cover.', 'Đừng trông mặt mà bắt hình dong.'],
    ['You reap what you sow.', 'Gieo gì gặt nấy.'],
    ['A friend in need is a friend indeed.', 'Hoạn nạn mới biết bạn hiền.'],
    ['Better safe than sorry.', 'Cẩn tắc vô áy náy.'],
    ['It is never too late to learn.', 'Học không bao giờ là muộn.'],
    ['When in Rome, do as the Romans do.', 'Nhập gia tùy tục.'],
    ['Every cloud has a silver lining.', 'Trong cái rủi có cái may.'],
    ['Two heads are better than one.', 'Hai cái đầu tốt hơn một cái đầu.'],
    ['Honesty is the best policy.', 'Thật thà là thượng sách.'],
    ['A journey of a thousand miles begins with a single step.', 'Hành trình vạn dặm bắt đầu từ một bước chân.'],
    ['Do not put all your eggs in one basket.', 'Đừng bỏ hết trứng vào một giỏ.'],
    ['Little by little, the bird builds its nest.', 'Kiến tha lâu cũng đầy tổ.'],
    ['Experience is the best teacher.', 'Đi một ngày đàng, học một sàng khôn.'],
    ['Time is money.', 'Thời gian là vàng bạc.'],
    ['If at first you do not succeed, try, try again.', 'Thất bại là mẹ thành công.'],
    ['Health is better than wealth.', 'Sức khỏe quý hơn vàng.'],
    ['There is no place like home.', 'Không đâu bằng nhà mình.'],
    ['Strike while the iron is hot.', 'Cờ đến tay ai người ấy phất.'],
    ['Think before you speak.', 'Uốn lưỡi bảy lần trước khi nói.'],
    ['What is done cannot be undone.', 'Việc đã rồi không thể quay lại.'],
    ['All is well that ends well.', 'Kết thúc tốt đẹp là mọi sự tốt đẹp.'],
  ];

  const out = { GRAMMAR, READING, INTERVIEW, PROVERBS };
  if (typeof module !== 'undefined') module.exports = out;
  else Object.assign(root, out);
})(this);
