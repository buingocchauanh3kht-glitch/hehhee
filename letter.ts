export type StationeryStyle = 'silk-pink' | 'cream-lace' | 'floral-postcard';

export type WaxSealType = 'bow' | 'heart' | 'letter' | 'flower';

export interface Letter {
  id: string;
  recipient: string;
  senderAlias: string;
  content: string;
  stationery: StationeryStyle;
  seal: WaxSealType;
  hearts: number;
  createdAt: string;
  isLikedByMe?: boolean;
}

export const STATIONERY_OPTIONS: {
  id: StationeryStyle;
  name: string;
  subtitle: string;
  previewBg: string;
}[] = [
  {
    id: 'silk-pink',
    name: 'Giấy hồng nơ lụa',
    subtitle: 'Hồng phấn mềm cùng dòng kẻ mảnh',
    previewBg: 'bg-[#FCE4EC]',
  },
  {
    id: 'cream-lace',
    name: 'Giấy kem viền ren',
    subtitle: 'Trắng ngà cổ điển viền ren tinh khôi',
    previewBg: 'bg-white',
  },
  {
    id: 'floral-postcard',
    name: 'Giấy bưu thiếp hoa nhí',
    subtitle: 'Kem hồng dịu điểm cành hoa nhỏ',
    previewBg: 'bg-[#FFF6F8]',
  },
];

export const WAX_SEAL_OPTIONS: {
  id: WaxSealType;
  label: string;
}[] = [
  { id: 'bow', label: 'Nơ hồng' },
  { id: 'heart', label: 'Trái tim' },
  { id: 'letter', label: 'Bức thư' },
  { id: 'flower', label: 'Bông hoa' },
];

export const RANDOM_WISHES: string[] = [
  'Chiều nay trời dịu nắng, mong lòng cậu cũng thật êm như tách trà hoa cúc ấm trên bàn gỗ. Nếu mệt rồi, cứ tựa nhẹ vào một bản nhạc chậm và nhớ rằng luôn có người thương cậu từ xa.',
  'Có những điều mình chưa từng kịp nói thành lời vào ngày hôm ấy, chỉ đành gói lại trong một dải ruy băng hồng nhạt. Mong những tháng ngày sắp tới của cậu đều rạng rỡ và dịu dàng.',
  'Cảm ơn cậu vì đã xuất hiện như một vệt nắng sớm ghé qua khung cửa sổ mùa thu. Dù chúng ta đang đi trên hai con đường khác nhau, tớ vẫn luôn chúc cậu bình an.',
  'Đêm muộn rồi, đừng thức quá khuya nữa nhé. Hãy để những muộn phiền hôm nay ngủ yên dưới lớp giấy thư này, sáng mai thức dậy chỉ còn nụ cười nhẹ tênh thôi.',
  'Tớ vẫn giữ thói quen nhìn ngắm những bông hoa nhỏ bên hiên mỗi lần nhớ đến giọng cười của cậu. Mong cuộc đời sẽ đối xử với cậu thật nhẹ nhàng, như cách cậu đã từng với thế giới.',
  'Gửi tới người chưa từng biết tên tớ: hôm nay cậu đã làm rất tốt rồi. Tặng cậu một chiếc nơ lụa hồng thay cho cái ôm thật khẽ giữa ngày nhiều gió.',
  'Giá như thời gian trôi chậm lại một nhịp ở buổi chiều mưa năm ấy, để tớ kịp đưa cho cậu chiếc ô và nói rằng: tớ rất thích nụ cười khi cậu ngẩng nhìn bầu trời.',
  'Tháng mười hai gió se lạnh, nhớ khoác thêm chiếc áo len mỏng khi ra ngoài nhé. Ở một góc phố nào đó, vẫn có ánh mắt dõi theo và thầm mong cậu luôn ấm áp.',
];

export const SEED_LETTERS: Letter[] = [
  {
    id: 'wr-seed-1',
    recipient: 'Chàng trai bàn cuối',
    senderAlias: 'Cô gái cài nơ trắng',
    content:
      'Suốt ba mùa phượng nở, trang vở của tớ luôn có vài dòng viết vội về bóng lưng cậu dưới nắng sân trường. Nay lễ bế giảng đã qua rồi, tớ chỉ muốn gửi chiếc nơ nhỏ này thay lời tạm biệt thật dịu dàng.',
    stationery: 'silk-pink',
    seal: 'bow',
    hearts: 28,
    createdAt: '2026-12-08T14:20:00.000Z',
  },
  {
    id: 'wr-seed-2',
    recipient: 'Em của những ngày mưa',
    senderAlias: 'Người giữ chiếc ô xanh',
    content:
      'Đừng tự trách mình vì những điều chưa trọn vẹn nữa nhé. Mỗi cơn mưa rào rồi cũng để lại bầu trời trong veo, và em xứng đáng được yêu thương bằng tất cả sự kiên nhẫn trên đời.',
    stationery: 'cream-lace',
    seal: 'heart',
    hearts: 42,
    createdAt: '2026-12-08T18:45:00.000Z',
  },
  {
    id: 'wr-seed-3',
    recipient: 'Tiệm hoa góc phố nhỏ',
    senderAlias: 'Vị khách quen mỗi sáng thứ Bảy',
    content:
      'Cảm ơn vì tuần nào cũng gói cho tớ bó cúc họa mi bằng giấy kraft và ruy băng hồng nhạt. Nhờ hương hoa dịu nhẹ ấy mà cả tuần làm việc bận rộn của tớ bỗng trở nên thơ mộng hơn hẳn.',
    stationery: 'floral-postcard',
    seal: 'flower',
    hearts: 19,
    createdAt: '2026-12-09T07:15:00.000Z',
  },
  {
    id: 'wr-seed-4',
    recipient: 'Cậu — người tớ từng thương rất nhiều',
    senderAlias: 'Một trang nhật ký cũ',
    content:
      'Tớ đã cất chiếc vé xem phim ngày đầu tiên vào ngăn kéo gỗ, không còn buồn như trước nữa, chỉ thấy lòng mình mỉm cười khi nhớ lại. Mong ở nơi xa ấy, cậu luôn tìm thấy niềm vui bên tách cà phê sáng.',
    stationery: 'cream-lace',
    seal: 'letter',
    hearts: 54,
    createdAt: '2026-12-09T10:30:00.000Z',
  },
  {
    id: 'wr-seed-5',
    recipient: 'Một người đặc biệt',
    senderAlias: 'Người bí mật',
    content:
      'Hôm nay bạn đã vất vả rồi! Nếu ngoài kia có hơi ồn ào quá, hãy ghé lại góc nhỏ này một chút, đọc vài dòng thư ấm áp rồi hít một hơi thật sâu nhé. Ngày mai nhất định sẽ dịu dàng hơn.',
    stationery: 'silk-pink',
    seal: 'heart',
    hearts: 36,
    createdAt: '2026-12-09T15:10:00.000Z',
  },
  {
    id: 'wr-seed-6',
    recipient: 'Cô bạn thân ở thành phố sương mù',
    senderAlias: 'Nàng thơ mùa hạ',
    content:
      'Mùa đông trên đó chắc lạnh lắm nhỉ? Nhớ mang tất len và uống sữa ấm mỗi tối nhé. Cuối năm nay tớ nhất định sẽ bắt chuyến xe sớm lên thăm cậu, mang theo cả hộp bánh quy bơ cậu thích nhất.',
    stationery: 'floral-postcard',
    seal: 'bow',
    hearts: 31,
    createdAt: '2026-12-09T18:05:00.000Z',
  },
];

export function formatVietnameseDate(isoDate: string): string {
  try {
    const d = new Date(isoDate);
    return new Intl.DateTimeFormat('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }).format(d);
  } catch {
    return 'Hôm nay';
  }
}
