import { LocalImages } from '../../assets/images';

export interface GuideStep {
  title: string;
  text: string;
  mascot: keyof typeof LocalImages;
  isPill?: boolean;
}

export interface LumiGuideConfig {
  id: string;
  title: string;
  steps: GuideStep[];
}

export const HOME_GUIDE: LumiGuideConfig = {
  id: 'home',
  title: 'Trang chủ',
  steps: [
    {
      title: 'Bắt đầu chuyến đi mới',
      text: 'Chạm Chọn điểm đến để chọn thành phố, ngày đi, số người và ngân sách, rồi để AI Lumi tự động sắp xếp lịch trình từng ngày cho bạn.',
      mascot: 'mascotNonla',
      isPill: true,
    },
    {
      title: 'Tìm chỗ ở & Bản đồ ảnh',
      text: 'Tìm chỗ ở mở nhanh bộ sưu tập khách sạn theo ngân sách. Bản đồ ảnh giúp bạn xem lại toàn bộ ảnh kỷ niệm đã ghim theo từng nơi từng đi.',
      mascot: 'mascotMap',
    },
    {
      title: 'Tiếp tục kế hoạch đang có',
      text: 'Chạm vào thẻ chuyến đi đang mở để vào thẳng lịch hôm nay, chỉnh sửa lịch từng ngày, ghi chi tiêu hoặc dùng công cụ đi nhóm.',
      mascot: 'mascotTour',
    },
    {
      title: 'Cộng đồng & Gợi ý điểm đến',
      text: 'Cuộn xuống để đọc chia sẻ thực tế từ cộng đồng TravAly và khám phá nhanh các điểm đến nổi bật theo mùa.',
      mascot: 'mascotIdea',
    },
    {
      title: 'Xem lại hướng dẫn bất cứ lúc nào',
      text: 'Chạm nút dấu hỏi (?) ở góc trên bên phải mỗi màn hình để mở lại hướng dẫn từng tính năng bất cứ khi nào bạn cần.',
      mascot: 'mascotAnnounce',
      isPill: true,
    },
  ],
};

export const EXPLORE_GUIDE: LumiGuideConfig = {
  id: 'explore',
  title: 'Khám phá',
  steps: [
    {
      title: 'Bản đồ tương tác & Đã lưu',
      text: 'Chạm Bản đồ để xem vị trí các địa điểm trực quan trên bản đồ, hoặc mở biểu tượng Đánh dấu để xem danh sách địa điểm bạn đã lưu.',
      mascot: 'mascotPin',
    },
    {
      title: 'Tìm kiếm điểm đến & món ngon',
      text: 'Nhập tên thành phố, quán ăn, quán cà phê hoặc điểm tham quan để tìm kiếm nhanh nơi đúng gu của bạn.',
      mascot: 'mascotMap',
    },
    {
      title: 'Lọc theo danh mục',
      text: 'Chạm các thẻ danh mục như Khách sạn, Ăn uống, Cà phê, Biển, Núi hoặc Check-in để lọc nhanh kết quả phù hợp.',
      mascot: 'mascotSafari',
    },
  ],
};

export const TRIPS_GUIDE: LumiGuideConfig = {
  id: 'trips',
  title: 'Chuyến đi',
  steps: [
    {
      title: 'Tạo mới hoặc tham gia nhóm',
      text: 'Chạm Tạo chuyến mới để AI Lumi lên lịch trình tự động, hoặc chạm Nhập mã nhóm (ví dụ: TRAV123) để tham gia chuyến đi cùng bạn bè.',
      mascot: 'mascotHiking',
    },
    {
      title: 'Lọc theo trạng thái chuyến đi',
      text: 'Chuyển nhanh giữa Tất cả, Sắp đi, Đang đi và Đã kết thúc để dễ dàng theo dõi và quản lý từng hành trình.',
      mascot: 'mascotReading',
    },
    {
      title: 'Mở không gian chuyến đi',
      text: 'Chạm vào thẻ chuyến đi bên dưới để mở tổng quan, xem lịch từng ngày, bản đồ lộ trình, ví giấy tờ và sổ chi tiêu.',
      mascot: 'mascotTour',
    },
  ],
};

export const PROFILE_GUIDE: LumiGuideConfig = {
  id: 'profile',
  title: 'Tài khoản',
  steps: [
    {
      title: 'Hồ sơ & Tên hiển thị',
      text: 'Chạm biểu tượng bút chì cạnh tên để cập nhật tên hiển thị cá nhân hóa lời chào và lịch trình cùng Lumi.',
      mascot: 'mascotWaving',
    },
    {
      title: 'DNA Du lịch cá nhân',
      text: 'Mở mục DNA Du lịch để xem lại sở thích, nhịp độ di chuyển và giúp AI Lumi gợi ý lịch trình sát gu của bạn hơn.',
      mascot: 'mascotIdea',
    },
    {
      title: 'Quản lý gói & Ví giấy tờ',
      text: 'Theo dõi gói chuyến đi, số lượt tạo lịch AI còn lại hoặc mở Ví giấy tờ để lưu vé, đặt phòng và giấy tờ tùy thân.',
      mascot: 'mascotLaptop',
    },
  ],
};

export const WIZARD_DESTINATION_GUIDE: LumiGuideConfig = {
  id: 'wizard-destination',
  title: 'Lên kế hoạch',
  steps: [
    {
      title: 'Chọn thành phố muốn đến',
      text: 'Tìm kiếm hoặc chạm vào thành phố bạn muốn khám phá để chọn làm điểm đến chính cho chuyến đi.',
      mascot: 'mascotPin',
    },
    {
      title: 'Chọn ngày đi & ngày về',
      text: 'Chạm ngày khởi hành rồi chạm ngày kết thúc trên lịch bên dưới, sau đó nhấn Tiếp tục để chọn địa điểm yêu thích.',
      mascot: 'mascotLaptop',
    },
  ],
};

export const TRIP_OVERVIEW_GUIDE: LumiGuideConfig = {
  id: 'trip-overview',
  title: 'Tổng quan',
  steps: [
    {
      title: 'Lối tắt khi đang đi du lịch',
      text: 'Mở nhanh Hôm nay để xem điểm đến tiếp theo theo giờ thực, Chi tiêu để ghi và chia tiền nhóm, hoặc Camera để chụp check-in.',
      mascot: 'mascotCamera',
    },
    {
      title: 'Theo dõi lịch từng ngày',
      text: 'Chọn từng ngày trong chuyến đi để xem danh sách hoạt động, giờ ghé dự kiến và điều chỉnh lịch trình linh hoạt.',
      mascot: 'mascotReading',
    },
  ],
};
