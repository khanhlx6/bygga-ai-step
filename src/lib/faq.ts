import type { StepKind } from "./types";

/**
 * The quick answers in the help sheet. Every line is written twice, English and
 * Vietnamese, side by side, because these are the words read while kneeling on
 * the floor with a screwdriver in hand: the language has to be the one the
 * person chose, never a mix.
 */
export interface Faq {
  q: string;
  a: string;
}

/** One question and answer in both languages: [English, Tiếng Việt]. */
interface Pair {
  q: [string, string];
  a: [string, string];
}

const COMMON: Pair[] = [
  {
    q: ["A part is missing or broken", "Thiếu hoặc hỏng một chi tiết"],
    a: [
      "Note the number printed on the panel or the bag. IKEA stores and customer service usually replace small fittings for free, and you can keep building the steps that don't need it.",
      "Ghi lại số in trên tấm ván hoặc trên túi. Cửa hàng IKEA và bộ phận chăm sóc khách hàng thường thay phụ kiện nhỏ miễn phí, và bạn vẫn lắp tiếp được những bước không cần chi tiết đó.",
    ],
  },
  {
    q: ["I think I did an earlier step wrong", "Hình như tôi làm sai một bước trước đó"],
    a: [
      "Open the overview, jump back to that step and watch it again. Most fittings come out easily if you haven't locked the cams yet.",
      "Mở phần tổng quan, quay lại bước đó và xem lại. Hầu hết phụ kiện tháo ra khá dễ nếu bạn chưa khóa cam.",
    ],
  },
];

export const FAQ: Partial<Record<StepKind, Pair[]>> = {
  dowels: [
    {
      q: ["The dowel won't go in", "Chốt gỗ không vào được"],
      a: [
        "Twist it while pushing, or tap it gently with a hammer. Don't force it sideways. If the hole has sawdust in it, blow it out first.",
        "Vừa ấn vừa xoay, hoặc gõ nhẹ bằng búa. Đừng ấn lệch sang ngang. Nếu trong lỗ có mùn cưa, thổi sạch trước đã.",
      ],
    },
    {
      q: ["How far should dowels go in?", "Chốt gỗ phải đóng vào sâu bao nhiêu?"],
      a: ["About halfway. The other half goes into the next panel.", "Khoảng một nửa. Nửa còn lại sẽ vào tấm ván tiếp theo."],
    },
    {
      q: ["Do I need glue?", "Có cần dùng keo không?"],
      a: [
        "No. The fit is tight on purpose. Glue makes it impossible to take apart later.",
        "Không. Mối lắp vốn đã chặt có chủ đích. Dùng keo sẽ khiến sau này không tháo ra được nữa.",
      ],
    },
  ],
  bolts: [
    {
      q: ["How tight should the bolts be?", "Vặn bu lông chặt đến đâu?"],
      a: [
        "Snug, then a little more. If the step says don't tighten fully yet, leave a few turns so the parts can still line up.",
        "Vừa khít rồi siết thêm một chút. Nếu bước đó dặn chưa siết hết, cứ để lỏng vài vòng cho các tấm còn xê dịch được.",
      ],
    },
    {
      q: ["The bolt spins without tightening", "Bu lông quay mà không siết được"],
      a: [
        "The thread may have stripped. Try the spare from the bag, or move the bolt slightly and turn it in slowly.",
        "Có thể ren đã bị trờn. Thử con dự phòng trong túi, hoặc xê dịch bu lông một chút rồi xoay vào chậm rãi.",
      ],
    },
  ],
  cams: [
    {
      q: ["The cam lock won't turn", "Cam khóa không xoay"],
      a: [
        "Check the arrow on the cam points at the bolt hole before you turn. The bolt head must sit inside the cam's opening.",
        "Trước khi xoay, kiểm tra mũi tên trên cam đang chỉ vào lỗ bu lông. Đầu bu lông phải nằm gọn trong khe của cam.",
      ],
    },
    {
      q: ["Which way do I turn it?", "Xoay theo chiều nào?"],
      a: [
        "Clockwise, about half a turn, until you feel it pull the panels together. Stop when it feels firm.",
        "Theo chiều kim đồng hồ, khoảng nửa vòng, đến khi thấy nó kéo hai tấm ván lại gần nhau. Thấy chắc tay thì dừng.",
      ],
    },
    {
      q: ["The panels still have a gap", "Hai tấm ván vẫn còn hở"],
      a: [
        "Push the panels together by hand while you turn the cam. If it still gaps, the bolt may not be screwed in far enough.",
        "Vừa xoay cam vừa ép hai tấm ván vào nhau bằng tay. Nếu vẫn hở, có thể bu lông chưa được vặn vào đủ sâu.",
      ],
    },
  ],
  nails: [
    {
      q: ["The nail keeps bending", "Đinh cứ bị cong"],
      a: [
        "Hold it straight with a pair of pliers or a folded piece of cardboard, and use lighter taps.",
        "Giữ đinh thẳng bằng kìm hoặc một miếng bìa gấp lại, và gõ nhẹ hơn.",
      ],
    },
    {
      q: ["How many nails do I use?", "Dùng bao nhiêu đinh?"],
      a: [
        "Space them about every 15 cm along each edge. Start at the corners so the back stays square.",
        "Cách nhau khoảng 15 cm dọc mỗi cạnh. Đóng từ các góc trước để tấm lưng không bị xô lệch.",
      ],
    },
  ],
  square: [
    {
      q: ["The diagonals don't match", "Hai đường chéo không bằng nhau"],
      a: [
        "Push gently on the corner of the longer diagonal until both measurements are equal. Then nail the back on straight away.",
        "Đẩy nhẹ vào góc của đường chéo dài hơn cho đến khi hai số đo bằng nhau. Rồi đóng tấm lưng vào ngay.",
      ],
    },
    {
      q: ["No tape measure?", "Không có thước dây?"],
      a: [
        "Use a piece of string. Hold it corner to corner, pinch it, and compare with the other diagonal.",
        "Dùng một sợi dây. Căng từ góc này sang góc kia, bấm giữ chỗ đo rồi so với đường chéo còn lại.",
      ],
    },
  ],
  flip: [
    {
      q: ["How do I turn it without breaking it?", "Lật sao cho khỏi hỏng?"],
      a: [
        "Keep it flat and lift by the sides, not the top. For anything tall, do this with a second person.",
        "Giữ cho nó phẳng và nâng ở hai bên hông, đừng nâng ở mặt trên. Với món cao, nhờ thêm một người cùng lật.",
      ],
    },
  ],
  standup: [
    {
      q: ["It feels wobbly once standing", "Dựng lên thì thấy lung lay"],
      a: [
        "That's normal before it's against the wall. Check the floor is level and the back panel is fully nailed.",
        "Chuyện bình thường khi chưa áp sát tường. Kiểm tra nền có phẳng không và tấm lưng đã được đóng đinh đủ chưa.",
      ],
    },
  ],
  shelves: [
    {
      q: ["The shelf rocks", "Tấm kệ bị chao"],
      a: [
        "One of the pins is in a different row. Count the holes from the top on each corner and match them.",
        "Có một chốt nằm lệch hàng. Đếm số lỗ từ trên xuống ở từng góc rồi cho chúng khớp nhau.",
      ],
    },
    {
      q: ["Can I change shelf heights later?", "Sau này đổi độ cao kệ được không?"],
      a: [
        "Yes. Lift the shelf out, move the four pins, and drop it back in.",
        "Được. Nhấc tấm kệ ra, chuyển bốn chốt, rồi đặt lại vào.",
      ],
    },
  ],
  anchor: [
    {
      q: ["Do I really need to fix it to the wall?", "Có nhất thiết phải bắt vào tường không?"],
      a: [
        "Yes for anything tall or with drawers. It stops it from tipping over, especially around children.",
        "Cần, với mọi món cao hoặc có ngăn kéo. Nó giúp món đồ không bị đổ, nhất là khi có trẻ nhỏ.",
      ],
    },
    {
      q: ["Which screws should I use?", "Nên dùng loại vít nào?"],
      a: [
        "It depends on your wall. Plasterboard, brick and wood all need different plugs. A hardware store can match them if you bring the bracket.",
        "Tùy vào tường nhà bạn. Tường thạch cao, tường gạch và tường gỗ cần loại tắc kê khác nhau. Mang cái giá đỡ ra cửa hàng đồ kim khí là họ chọn giúp được.",
      ],
    },
    {
      q: ["I rent and can't drill", "Tôi thuê nhà, không được khoan"],
      a: [
        "Ask your landlord: most allow anchoring for safety. Some walls take adhesive anchors, but screws are always safer.",
        "Hỏi chủ nhà: phần lớn đều đồng ý vì lý do an toàn. Một số loại tường dùng được tắc kê dán, nhưng vít thì luôn an toàn hơn.",
      ],
    },
  ],
  drawer: [
    {
      q: ["The drawer bottom won't slide in", "Đáy ngăn kéo không trượt vào được"],
      a: [
        "Make sure the grooves line up on both sides. The bottom goes in shiny side up and slides along until it stops.",
        "Xem hai rãnh hai bên đã thẳng hàng chưa. Đáy ngăn kéo vào với mặt bóng hướng lên, trượt dọc đến hết.",
      ],
    },
    {
      q: ["The drawer sticks or won't close", "Ngăn kéo bị kẹt hoặc không đóng được"],
      a: [
        "Check the runners on both sides are at the same height and the open end faces the front.",
        "Kiểm tra thanh ray hai bên có cùng độ cao và đầu hở có quay ra phía trước không.",
      ],
    },
  ],
  runners: [
    {
      q: ["Which way round do the runners go?", "Thanh ray lắp hướng nào?"],
      a: [
        "The wheel or open end goes to the front. Left and right are mirror images, so check the marks on each one.",
        "Đầu có bánh xe hoặc đầu hở quay ra phía trước. Trái và phải là hai bản đối xứng, nên xem dấu trên từng thanh.",
      ],
    },
  ],
  legs: [
    {
      q: ["The table wobbles", "Cái bàn bị chao"],
      a: [
        "Loosen the wobbly leg a quarter turn, press the table down, then tighten again. Check the floor is level.",
        "Nới chân bàn bị chao một phần tư vòng, ấn mặt bàn xuống rồi siết lại. Kiểm tra nền có phẳng không.",
      ],
    },
    {
      q: ["The leg won't screw in straight", "Chân bàn vặn vào cứ bị xiên"],
      a: [
        "Back it out, line it up straight above the hole, and start turning gently. Don't force it if it catches.",
        "Tháo ra, đặt thẳng phía trên lỗ rồi xoay vào nhẹ nhàng. Nếu thấy sượng thì đừng cố ấn.",
      ],
    },
  ],
  doors: [
    {
      q: ["The door gap is uneven", "Khe cửa không đều"],
      a: [
        "Each hinge has small adjustment screws. The front one moves the door sideways, the back one moves it in and out.",
        "Mỗi bản lề có vít chỉnh nhỏ. Vít phía trước đưa cánh cửa sang ngang, vít phía sau đưa ra vào.",
      ],
    },
    {
      q: ["The door won't stay closed", "Cửa không giữ được ở trạng thái đóng"],
      a: [
        "Check both hinge arms clicked onto their plates. Press firmly until you hear the click.",
        "Xem hai tay bản lề đã khớp vào đế chưa. Ấn chắc cho đến khi nghe tiếng tách.",
      ],
    },
  ],
  hinges: [
    {
      q: ["The hinge doesn't sit flat", "Bản lề không áp phẳng"],
      a: [
        "Press the cup fully into the round hole before putting the screws in.",
        "Ấn phần chén bản lề vào hết lỗ tròn trước khi bắt vít.",
      ],
    },
  ],
  slats: [
    {
      q: ["There are slats left over", "Còn thừa thanh giát giường"],
      a: [
        "Check the spacing: they should be spread evenly. Some beds include a spare.",
        "Xem lại khoảng cách: các thanh phải rải đều. Một số mẫu giường có sẵn một thanh dự phòng.",
      ],
    },
  ],
  join: [
    {
      q: ["The panels don't line up", "Các tấm ván không khớp nhau"],
      a: [
        "Check the holes face each other and the finished edge points to the front.",
        "Xem các lỗ có đối diện nhau không và cạnh đã hoàn thiện có quay ra phía trước không.",
      ],
    },
    {
      q: ["It's hard to hold everything", "Khó giữ mọi thứ cùng lúc"],
      a: [
        "Lean the panels against a wall or ask someone to hold them for a minute.",
        "Dựng các tấm ván vào tường hoặc nhờ ai đó giữ giúp một lát.",
      ],
    },
  ],
  screws: [
    {
      q: ["The screw won't bite", "Vít không ăn vào"],
      a: [
        "Push firmly while turning slowly. If it spins freely, the hole may be stripped: try the spare screw.",
        "Vừa ấn chắc vừa xoay chậm. Nếu vít quay trơn, có thể lỗ đã trờn: thử con vít dự phòng.",
      ],
    },
    {
      q: ["Can I use a drill?", "Dùng máy khoan được không?"],
      a: [
        "Only on the lowest setting, and finish by hand. Power tools strip the soft board easily.",
        "Chỉ ở mức yếu nhất, và siết nốt bằng tay. Máy khoan rất dễ làm trờn ván mềm.",
      ],
    },
  ],
};

/** The questions for one kind of step, then the two every build shares, in the chosen language. */
export function faqFor(kind: StepKind, lang: "en" | "vi" = "en"): Faq[] {
  const pick = (p: Pair): Faq => ({ q: p.q[lang === "vi" ? 1 : 0], a: p.a[lang === "vi" ? 1 : 0] });
  return [...(FAQ[kind] ?? []), ...COMMON].map(pick);
}
