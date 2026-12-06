/**
 * Personal Profile, Journey & Interests Configuration
 * Chỉnh sửa file này để cập nhật thông tin cá nhân, hành trình hoặc sở thích.
 */

export const PROFILE = {
  brand: 'BERLIN',
  fullName: 'Hoàng Minh Đức',
  shortName: 'Đức',
  birthDate: '21/05/2003',
  hometown: 'Phường Hoành Sơn, tỉnh Hà Tĩnh, Việt Nam',
  university: 'Trường Đại học Khoa học, Đại học Huế',
  major: 'Công nghệ thông tin',
  universityPeriod: '2022–2026',
  currentRole: 'Làm việc tự do (Freelancer)',
  taglineEn: 'A little story about me, my world and everything I love.',
  heroIntroVi:
    'Xin chào, mình là Đức. Một người trẻ yêu công nghệ, bóng đá, âm nhạc và những điều thú vị của cuộc sống. Đây là góc nhỏ lưu giữ câu chuyện, hành trình và thế giới của mình.',
  aboutEditorial: [
    'Sinh năm 2003 tại vùng đất Hoành Sơn, Hà Tĩnh, mình lớn lên cùng nhịp sống chân thành của miền Trung và mang theo sự tò mò tự nhiên với thế giới công nghệ.',
    'Quãng thời gian theo học ngành Công nghệ thông tin tại Trường Đại học Khoa học, Đại học Huế (2022–2026) là bước chuyển mình quan trọng — nơi tư duy kỹ thuật gặp gỡ góc nhìn sáng tạo.',
    'Hiện tại, mình làm việc tự do (Freelancer), giữ cho cuộc sống cân bằng giữa những dòng code, những trận cầu đầy cảm xúc, giai điệu Rap phóng khoáng và những khoảnh khắc đời thường đáng nhớ.'
  ],
  aboutQuote:
    'Sống chậm lại một nhịp để quan sát, học hỏi và lưu giữ những điều khiến mình thực sự rung động.',
};

export const JOURNEY = [
  {
    index: '01',
    stage: 'Khởi đầu',
    school: 'Trường Tiểu học Kỳ Lợi',
    period: 'Tiểu học',
    location: 'Kỳ Lợi, Hà Tĩnh',
    summary:
      'Những trang vở đầu tiên bên bờ biển quê nhà — nơi gieo mầm cho sự hồn nhiên, tính kỷ luật và những ước mơ tuổi thơ.',
  },
  {
    index: '02',
    stage: 'Nền tảng',
    school: 'Trường Trung học cơ sở Kỳ Phương',
    period: 'THCS',
    location: 'Kỳ Phương, Hà Tĩnh',
    summary:
      'Giai đoạn bắt đầu mở rộng thế giới quan, nuôi dưỡng niềm say mê khám phá và tìm thấy những sở thích gắn bó dài lâu.',
  },
  {
    index: '03',
    stage: 'Định hướng',
    school: 'Trường THPT Lê Quảng Chí',
    period: 'THPT',
    location: 'Hà Tĩnh',
    summary:
      'Những năm tháng thanh xuân rực rỡ, rèn luyện sự tự lập và xác định rõ con đường gắn bó với Công nghệ thông tin.',
  },
  {
    index: '04',
    stage: 'Chuyên ngành',
    school: 'Trường Đại học Khoa học, Đại học Huế',
    period: '2022–2026',
    location: 'Huế',
    summary:
      'Theo học chuyên ngành Công nghệ thông tin — hành trình tiếp cận tư duy hệ thống, sản phẩm số và nhịp sống trầm mặc nhưng sâu sắc của Cố đô.',
  },
  {
    index: '05',
    stage: 'Hiện tại',
    school: 'Làm việc tự do (Freelancer)',
    period: '2026 — Nay',
    location: 'Độc lập & Linh hoạt',
    summary:
      'Tập trung vào công việc tự do, không ngừng trau dồi kỹ năng công nghệ, tận hưởng bóng đá, âm nhạc và xây dựng thế giới riêng mang dấu ấn BERLIN.',
  },
];

export const INTERESTS = [
  {
    id: 'football',
    index: '01',
    title: 'Football',
    subtitle: 'Bóng đá & Cảm hứng từ Lionel Messi',
    badge: 'No. 10 Admiration',
    description:
      'Bóng đá không chỉ là một môn thể thao mà là thứ ngôn ngữ cảm xúc thuần khiết nhất. Với mình, sự điềm tĩnh, tài hoa và hành trình bền bỉ của Lionel Messi luôn là nguồn cảm hứng lớn về đam mê và sự tận hiến.',
    note: 'Góc nhìn cá nhân của một người hâm mộ yêu cái đẹp trên sân cỏ.',
    imageKey: 'football-messi.jpg',
    tags: ['Bóng đá', 'Lionel Messi Fan', 'Cảm xúc sân cỏ'],
  },
  {
    id: 'rap-music',
    index: '02',
    title: 'Rap & Music',
    subtitle: 'Nhịp điệu, ca từ và không gian âm nhạc',
    badge: 'Sonic Mood',
    description:
      'Nhạc Rap mang đến năng lượng chân thật, góc nhìn thẳng thắn và chiều sâu nhịp điệu. Đeo tai nghe lên vào những buổi tối yên tĩnh là cách mình tái tạo cảm hứng và kết nối với chính mình.',
    note: 'Underground spirit — tinh tế, trầm ấm và giàu nhịp điệu.',
    imageKey: 'rap-music.jpg',
    tags: ['Nhạc Rap', 'Flow & Rhythm', 'Headphone Sessions'],
  },
  {
    id: 'technology',
    index: '03',
    title: 'Technology',
    subtitle: 'Công nghệ thông tin & Cuộc sống số',
    badge: 'Digital Craft',
    description:
      'Xuất phát từ nền tảng Công nghệ thông tin tại Đại học Khoa học Huế, mình yêu thích việc tìm hiểu cách công nghệ định hình trải nghiệm con người — nơi logic gọn gàng hòa quyện cùng thẩm mỹ tinh tế.',
    note: 'Học hỏi liên tục, làm việc tự do và khám phá những điều mới mẻ.',
    imageKey: 'tech-craft.jpg',
    tags: ['Công nghệ thông tin', 'Freelancer', 'Cuộc sống số'],
  },
];
