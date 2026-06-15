export type Vehicle = {
  slug: string;
  name: string;
  shortName: string;
  segment: string;
  price: number;
  range: string;
  warranty: string;
  description: string;
  image: string;
  exterior: string;
  type: "passenger" | "service";
  seats: string;
  battery: string;
  power: string;
  colors: string[];
};

export const hotline = "0985 97 83 97";
export const hotlineRaw = "0985978397";
export const email = "vunguyenaht303@gmail.com";
export const address = "VinFast HTA Hai Bà Trưng, Hà Nội";

export const vehicles: Vehicle[] = [
  {
    slug: "vinfast-vf3",
    name: "VINFAST VF3",
    shortName: "VF3",
    segment: "MINI-SUV",
    price: 283880000,
    range: "215 km",
    warranty: "7 năm",
    description:
      "VinFast VF3 - mẫu mini SUV điện nhỏ gọn, cá tính, dễ xoay trở trong đô thị và phù hợp cho khách hàng mua xe điện lần đầu.",
    image: "/assets/cars/vf3.jpeg",
    exterior: "/assets/cars/vf3-exterior.webp",
    type: "passenger",
    seats: "4 chỗ",
    battery: "18,64 kWh",
    power: "32 kW",
    colors: ["#e9ecef", "#111827", "#c1121f", "#0f766e"]
  },
  {
    slug: "vinfast-vf5",
    name: "VINFAST VF5",
    shortName: "VF5",
    segment: "A-SUV",
    price: 497260000,
    range: "326 km",
    warranty: "10 năm",
    description:
      "VinFast VF5 là SUV điện đô thị hiện đại, thiết kế cá tính, trang bị thông minh, vận hành tiết kiệm.",
    image: "/assets/cars/vf5.jpeg",
    exterior: "/assets/cars/vf5-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "37,23 kWh",
    power: "100 kW",
    colors: ["#f8fafc", "#0f172a", "#ef4444", "#2563eb"]
  },
  {
    slug: "vinfast-vf5-plus",
    name: "VINFAST VF5 PLUS",
    shortName: "VF5 Plus",
    segment: "A-SUV",
    price: 529000000,
    range: "326 km",
    warranty: "10 năm",
    description:
      "Phiên bản Plus bổ sung tiện nghi và gói hỗ trợ lái phù hợp khách hàng muốn cấu hình đầy đủ hơn.",
    image: "/assets/cars/vf5.jpeg",
    exterior: "/assets/cars/vf5-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "37,23 kWh",
    power: "100 kW",
    colors: ["#f8fafc", "#111827", "#b91c1c", "#0284c7"]
  },
  {
    slug: "vinfast-vf6",
    name: "VINFAST VF6",
    shortName: "VF6",
    segment: "B-SUV",
    price: 647660000,
    range: "480 km",
    warranty: "10 năm",
    description:
      "VinFast VF6 là SUV điện thông minh cỡ B, thiết kế trẻ trung, nội thất rộng và trang bị an toàn vượt trội.",
    image: "/assets/cars/vf6.jpeg",
    exterior: "/assets/cars/vf6-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "59,6 kWh",
    power: "130 kW",
    colors: ["#ffffff", "#111827", "#64748b", "#dc2626"]
  },
  {
    slug: "vinfast-vf6-plus",
    name: "VINFAST VF6 PLUS",
    shortName: "VF6 Plus",
    segment: "B-SUV",
    price: 727000000,
    range: "460 km",
    warranty: "10 năm",
    description:
      "VF6 Plus nâng cấp công suất, tiện nghi và công nghệ hỗ trợ lái cho gia đình hiện đại.",
    image: "/assets/cars/vf6.jpeg",
    exterior: "/assets/cars/vf6-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "59,6 kWh",
    power: "150 kW",
    colors: ["#ffffff", "#111827", "#475569", "#b91c1c"]
  },
  {
    slug: "vinfast-vf7",
    name: "VINFAST VF7",
    shortName: "VF7",
    segment: "C-SUV",
    price: 741660000,
    range: "498 km",
    warranty: "10 năm",
    description:
      "VinFast VF7 là SUV điện cỡ C với thiết kế thể thao, nội thất cao cấp và hiệu suất mạnh mẽ.",
    image: "/assets/cars/vf7.png",
    exterior: "/assets/cars/vf7-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "75,3 kWh",
    power: "130 kW",
    colors: ["#f8fafc", "#0f172a", "#dc2626", "#334155"]
  },
  {
    slug: "vinfast-vf7-plus",
    name: "VINFAST VF7 PLUS",
    shortName: "VF7 Plus",
    segment: "C-SUV",
    price: 969000000,
    range: "496 km",
    warranty: "10 năm",
    description:
      "VF7 Plus tối ưu trải nghiệm lái với cấu hình mạnh, nhiều công nghệ và phong cách đậm chất thể thao.",
    image: "/assets/cars/vf7.png",
    exterior: "/assets/cars/vf7-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "75,3 kWh",
    power: "260 kW",
    colors: ["#f8fafc", "#0f172a", "#dc2626", "#334155"]
  },
  {
    slug: "vinfast-vf8",
    name: "VINFAST VF8",
    shortName: "VF8",
    segment: "D-SUV",
    price: 917100000,
    range: "562 km",
    warranty: "10 năm",
    description:
      "VinFast VF8 là SUV điện 5 chỗ hiện đại, công nghệ thông minh, vận hành mạnh mẽ và bảo hành 10 năm.",
    image: "/assets/cars/vf8.png",
    exterior: "/assets/cars/vf8-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "87,7 kWh",
    power: "260 kW",
    colors: ["#f8fafc", "#111827", "#991b1b", "#1d4ed8"]
  },
  {
    slug: "vinfast-vf8-plus",
    name: "VINFAST VF8 PLUS",
    shortName: "VF8 Plus",
    segment: "D-SUV",
    price: 1090100000,
    range: "510 km",
    warranty: "10 năm",
    description:
      "VF8 Plus thêm hiệu năng, nội thất cao cấp và các công nghệ hỗ trợ lái cho hành trình dài.",
    image: "/assets/cars/vf8.png",
    exterior: "/assets/cars/vf8-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "87,7 kWh",
    power: "300 kW",
    colors: ["#f8fafc", "#111827", "#991b1b", "#1d4ed8"]
  },
  {
    slug: "vinfast-vf9",
    name: "VINFAST VF9",
    shortName: "VF9",
    segment: "D-SUV",
    price: 1349100000,
    range: "626 km",
    warranty: "10 năm",
    description:
      "VinFast VF9 là SUV điện 7 chỗ cao cấp, thiết kế sang trọng, công nghệ an toàn hiện đại.",
    image: "/assets/cars/vf9.png",
    exterior: "/assets/cars/vf9-exterior.webp",
    type: "passenger",
    seats: "7 chỗ",
    battery: "123 kWh",
    power: "300 kW",
    colors: ["#ffffff", "#111827", "#334155", "#9ca3af"]
  },
  {
    slug: "vinfast-vf8-all-new",
    name: "VINFAST VF8 ALL-NEW",
    shortName: "VF8 All-New",
    segment: "D-SUV",
    price: 899100000,
    range: "500 km",
    warranty: "10 năm",
    description:
      "VinFast VF8 All-New là SUV điện 5 chỗ hiện đại, tối ưu trang bị và vận hành cho nhu cầu gia đình.",
    image: "/assets/cars/vf8-all-new.jpeg",
    exterior: "/assets/cars/vf8-all-new-exterior.webp",
    type: "passenger",
    seats: "5 chỗ",
    battery: "87,7 kWh",
    power: "260 kW",
    colors: ["#b91c1c", "#ffffff", "#111827", "#334155"]
  },
  {
    slug: "vin-fast-mpv-7",
    name: "VINFAST MPV7",
    shortName: "MPV7",
    segment: "MPV",
    price: 769860000,
    range: "450 km",
    warranty: "7 năm",
    description:
      "VinFast MPV7 hướng tới gia đình và dịch vụ, khoang xe rộng rãi cùng chi phí vận hành tối ưu.",
    image: "/assets/cars/mpv7.jpeg",
    exterior: "/assets/cars/mpv7-exterior.webp",
    type: "service",
    seats: "7 chỗ",
    battery: "Đang cập nhật",
    power: "Đang cập nhật",
    colors: ["#b91c1c", "#ffffff", "#111827"]
  },
  {
    slug: "vin-fast-vf-wild",
    name: "VINFAST VF WILD",
    shortName: "VF Wild",
    segment: "PICKUP",
    price: 0,
    range: "Đang cập nhật",
    warranty: "8 năm",
    description: "Mẫu bán tải điện VinFast VF Wild đang được cập nhật thông tin tại đại lý.",
    image: "/assets/cars/coming-soon-car.svg",
    exterior: "/assets/cars/coming-soon-car.svg",
    type: "service",
    seats: "Đang cập nhật",
    battery: "Đang cập nhật",
    power: "Đang cập nhật",
    colors: ["#ffffff", "#111827"]
  },
  {
    slug: "ec-van",
    name: "EC VAN",
    shortName: "EC Van",
    segment: "COMMERCIAL",
    price: 285000000,
    range: "Đang cập nhật",
    warranty: "7 năm",
    description: "Dòng xe điện thương mại nhỏ gọn cho vận tải đô thị và doanh nghiệp.",
    image: "/assets/cars/coming-soon-car.svg",
    exterior: "/assets/cars/coming-soon-car.svg",
    type: "service",
    seats: "2 chỗ",
    battery: "Đang cập nhật",
    power: "Đang cập nhật",
    colors: ["#ffffff", "#111827"]
  },
  {
    slug: "vinfast-minio-green",
    name: "VINFAST MINIO GREEN",
    shortName: "Minio Green",
    segment: "GREEN",
    price: 269000000,
    range: "Đang cập nhật",
    warranty: "7 năm",
    description: "Mẫu xe điện đô thị trong dải Green, tối ưu chi phí sử dụng hằng ngày.",
    image: "/assets/cars/coming-soon-car.svg",
    exterior: "/assets/cars/coming-soon-car.svg",
    type: "service",
    seats: "4 chỗ",
    battery: "Đang cập nhật",
    power: "Đang cập nhật",
    colors: ["#ffffff", "#111827", "#16a34a"]
  },
  {
    slug: "vinfast-herio-green",
    name: "VINFAST HERIO GREEN",
    shortName: "Herio Green",
    segment: "GREEN",
    price: 499000000,
    range: "Đang cập nhật",
    warranty: "7 năm",
    description: "Dòng Green dành cho khách hàng dịch vụ và cá nhân cần vận hành tiết kiệm.",
    image: "/assets/cars/coming-soon-car.svg",
    exterior: "/assets/cars/coming-soon-car.svg",
    type: "service",
    seats: "5 chỗ",
    battery: "Đang cập nhật",
    power: "Đang cập nhật",
    colors: ["#ffffff", "#111827", "#16a34a"]
  },
  {
    slug: "vinfast-nerio-green",
    name: "VINFAST NERIO GREEN",
    shortName: "Nerio Green",
    segment: "GREEN",
    price: 668000000,
    range: "Đang cập nhật",
    warranty: "7 năm",
    description: "Mẫu xe Green cỡ lớn hơn, phù hợp kinh doanh vận tải xanh và gia đình.",
    image: "/assets/cars/coming-soon-car.svg",
    exterior: "/assets/cars/coming-soon-car.svg",
    type: "service",
    seats: "5 chỗ",
    battery: "Đang cập nhật",
    power: "Đang cập nhật",
    colors: ["#ffffff", "#111827", "#16a34a"]
  },
  {
    slug: "vinfast-limo-green",
    name: "VINFAST LIMO GREEN",
    shortName: "Limo Green",
    segment: "GREEN",
    price: 749000000,
    range: "Đang cập nhật",
    warranty: "7 năm",
    description: "Dòng xe điện dịch vụ rộng rãi, hướng tới taxi, shuttle và đội xe doanh nghiệp.",
    image: "/assets/cars/coming-soon-car.svg",
    exterior: "/assets/cars/coming-soon-car.svg",
    type: "service",
    seats: "7 chỗ",
    battery: "Đang cập nhật",
    power: "Đang cập nhật",
    colors: ["#ffffff", "#111827", "#16a34a"]
  }
];

export const mainVehicles = vehicles.filter((car) =>
  [
    "vinfast-vf3",
    "vinfast-vf5",
    "vinfast-vf6",
    "vinfast-vf7",
    "vinfast-vf8",
    "vinfast-vf9",
    "vinfast-vf8-all-new",
    "vin-fast-mpv-7",
    "vin-fast-vf-wild"
  ].includes(car.slug)
);

export const formatPrice = (value: number) =>
  value > 0 ? `${new Intl.NumberFormat("vi-VN").format(value)} ₫` : "Đang cập nhật";

export const news = [
  {
    slug: "nen-mua-vinfast-vf3-hay-khong",
    title: "Nên mua VinFast VF3 hay không? Lý do khách hàng chọn VF3 tại VinFast Phạm Văn Đồng",
    category: "Tư vấn mua xe",
    date: "12/06/2026",
    excerpt:
      "VF3 phù hợp người cần xe điện đô thị nhỏ gọn, chi phí thấp, dễ sạc và có bảo hành chính hãng.",
    image: "/assets/cars/vf3.jpeg"
  },
  {
    slug: "so-sanh-vinfast-vf3-va-wuling-mini-ev",
    title: "So sánh VinFast VF3 và Wuling Mini EV: Nên chọn mẫu xe điện nào tại Hà Nội?",
    category: "So sánh xe",
    date: "08/06/2026",
    excerpt:
      "So sánh nhanh về kích thước, vận hành, hệ sinh thái sạc và chính sách bảo hành khi mua xe điện cỡ nhỏ.",
    image: "/assets/cars/vf3-exterior.webp"
  },
  {
    slug: "vinfast-vf3-gia-lan-banh-tai-ha-noi",
    title: "VinFast VF3 Giá Lăn Bánh Tại Hà Nội - Cập Nhật Mới Nhất",
    category: "Bảng giá",
    date: "01/06/2026",
    excerpt:
      "Cập nhật giá xe, chi phí đăng ký, bảo hiểm và các ưu đãi đang áp dụng tại đại lý.",
    image: "/assets/cars/vf3.jpeg"
  },
  {
    slug: "xu-huong-thi-truong-xe-dien-va-xe-xanh",
    title: "Xu Hướng Thị Trường Xe Điện Và Xe Xanh Năm 2025",
    category: "Thị trường",
    date: "22/05/2026",
    excerpt:
      "Xe điện tiếp tục tăng trưởng nhờ chi phí vận hành thấp, hạ tầng sạc mở rộng và nhiều lựa chọn mới.",
    image: "/assets/showroom/showroom.jpg"
  },
  {
    slug: "vinfast-tai-an-do-nha-may-tamil-nadu",
    title: "VinFast tại Ấn Độ: Khai trương nhà máy Tamil Nadu 2025",
    category: "VinFast toàn cầu",
    date: "18/05/2026",
    excerpt:
      "Một bước tiến trong chiến lược mở rộng quốc tế của VinFast, tăng hiện diện xe điện tại châu Á.",
    image: "/assets/cars/vf8-all-new.jpeg"
  }
];

export const promotions = [
  {
    title: "Ưu đãi lệ phí trước bạ",
    tag: "Áp dụng theo chương trình",
    detail: "Hỗ trợ khách hàng hoàn tất chi phí lăn bánh nhanh, minh bạch tại Hà Nội."
  },
  {
    title: "Gói trả góp lên tới 85%",
    tag: "Ngân hàng đối tác",
    detail: "Tư vấn hồ sơ trong ngày, mock frontend mô phỏng khoản vay và số tiền trả hàng tháng."
  },
  {
    title: "Lái thử miễn phí tận nhà",
    tag: "Theo lịch đặt trước",
    detail: "Đăng ký lịch lái thử VF3, VF5, VF6, VF7, VF8, VF9 cùng tư vấn viên đại lý."
  }
];
