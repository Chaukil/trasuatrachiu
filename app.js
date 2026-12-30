// Giá trong bảng Trần Ân tính theo nghìn đồng. Các giá sau giá đầu là lựa chọn dung tích.
const tranAnMenu = [
  ["Chè ngon", [
    ["che-thai", "Chè Thái Sầu Riêng", 30],
    ["che-khuc-bach-mix", "Chè Khúc Bạch Mix Topping", 30],
    ["che-khuc-bach-dua", "Chè Khúc Bạch Cốt Dừa", 25],
    ["che-khuc-bach", "Chè Khúc Bạch", 25],
    ["che-khoai-deo", "Chè Khoai Dẻo", 30],
  ]],
  ["Trà sữa", [
    ["tra-sua-truyen-thong", "Trà Sữa Truyền Thống", 27, 45, 59],
    ["tra-sua-khoai-mon", "Trà Sữa Khoai Môn", 27, 45, 59],
    ["tra-sua-thai-xanh", "Trà Sữa Thái Xanh", 27, 45, 59],
    ["tra-sua-thai-do", "Trà Sữa Thái Đỏ", 27, 45, 59],
    ["tra-sua-olong", "Trà Sữa Olong", 27, 45, 59],
    ["tra-sua-kem-trung", "Trà Sữa Kem Trứng", 27],
    ["tra-sua-pho-mai-deo", "Trà Sữa Kem Phô Mai Dẻo", 27],
    ["tra-sua-kem-cheese", "Trà Sữa Kem Cheese", 27],
    ["tra-sua-mon-tuoi", "Trà Sữa Sốt Môn Tươi", 30],
    ["tra-sua-sieu-pho-mai", "Trà Sữa Siêu Phô Mai", 35],
    ["tra-sua-com-non", "Trà Sữa Cốm Non", 30],
    ["olong-sen-kem-nhan", "Olong Sen Kem Nhãn", 40],
  ]],
  ["Tàu hũ", [
    ["tau-hu-mix-sau", "Tàu Hũ Đặc Biệt Mix Sầu", 30],
    ["tau-hu-dac-biet", "Tàu Hũ Đặc Biệt", 25],
    ["tau-hu-sau-rieng", "Tàu Hũ Mix Sầu Riêng", 25],
    ["tau-hu-mix", "Tàu Hũ Mix", 20],
    ["tau-hu-dau-do", "Tàu Hũ Trân Châu Đậu Đỏ", 20],
    ["tau-hu-khoai-mon", "Tàu Hũ Trân Châu Khoai Môn", 20],
  ]],
  ["Latte", [
    ["matcha-latte", "Matcha Latte", 25],
    ["khoai-mon-latte", "Khoai Môn Latte", 25],
    ["cacao-latte", "Cacao Latte Việt Quất", 25],
    ["sua-tuoi-duong-den", "Sữa Tươi Trân Châu Đường Đen", 25],
  ]],
  ["Sữa chua", [
    ["sua-chua-dau", "Sữa Chua Dâu Tây", 25],
    ["sua-chua-viet-quat", "Sữa Chua Việt Quất", 25],
    ["sua-chua-dau-tam", "Sữa Chua Dâu Tằm", 25],
    ["milo-dam", "Milo Dầm", 25],
  ]],
  ["Sinh tố theo mùa", [
    ["sinh-to-dau", "Sinh Tố Dâu", 25],
    ["sinh-to-mang-cau", "Sinh Tố Mãng Cầu", 25],
    ["sinh-to-xoai", "Sinh Tố Xoài", 25],
    ["sinh-to-bo", "Sinh Tố Bơ", 25],
    ["sinh-to-sapo", "Sinh Tố Sapo", 25],
  ]],
  ["Trà trái cây", [
    ["tra-sen-vang", "Trà Sen Vàng", 28],
    ["tra-mang-cau", "Trà Mãng Cầu", 25, 35],
    ["tra-nhiet-doi", "Trà Trái Cây Nhiệt Đới", 25, 35],
    ["tra-dau-tay", "Trà Dâu Tây", 25, 35],
    ["tra-dao", "Trà Đào", 23, 33],
    ["tra-dau-tam", "Trà Dâu Tằm", 23, 33],
    ["tra-dua-luoi", "Trà Dưa Lưới", 23, 33],
  ]],
  ["Nước dừa", [
    ["dua-nguyen-chat", "Nước Dừa Nguyên Chất", 20],
    ["dua-topping", "Dừa Size Đại Topping", 25],
    ["dua-khuc-bach", "Dừa Size Đại Khúc Bạch", 30],
    ["dua-hat-sen", "Dừa Hạt Sen", 25],
  ]],
  ["Nước ép", [
    ["ep-tao", "Nước Ép Táo", 25],
    ["ep-tao-thom", "Nước Ép Táo Thơm", 25],
    ["ep-thom", "Nước Ép Thơm", 23],
    ["ep-dua-hau", "Nước Ép Dưa Hấu", 20],
    ["ep-ca-rot", "Nước Ép Cà Rốt", 20],
    ["ep-cam", "Nước Ép Cam", 20],
  ]],
];

// Giá tính theo nghìn đồng. Cà phê có hai cột: pha phin và pha máy.
const myCoffeeMenu = [
  ["Trà", [
    ["tra-tac", "Trà Tắc", 15],
    ["tra-tac-thai-xanh", "Trà Tắc Thái Xanh", 15],
    ["tra-chanh", "Trà Chanh", 15],
    ["tra-sua-dai-loan", "Trà Sữa Đài Loan", 25],
    ["tra-sen-vang", "Trà Sen Vàng", 25],
    ["tra-dao", "Trà Đào", 20],
    ["tra-dau-tam-dac-rim", "Trà Dâu Tằm Đác Rim", 25],
    ["sua-tuoi-tran-chau-duong-den", "Sữa Tươi Trân Châu Đường Đen", 25],
  ]],
  ["Cacao", [
    ["cacao-sua-da", "Cacao Sữa Đá", 17],
    ["cacao-sua-nong", "Cacao Sữa Nóng", 20],
    ["cacao-kem-muoi", "Cacao Kem Muối", 17],
    ["cacao-suong-sao", "Cacao Sương Sáo", 25],
    ["cacao-banh-plan", "Cacao Bánh Plan", 25],
    ["cacao-sua-gau", "Cacao Sữa Gấu", 30],
  ]],
  ["Cà phê", [
    ["ca-phe-den", "Cà Phê Đen", 15, 15],
    ["ca-phe-sua", "Cà Phê Sữa", 16, 18],
    ["ca-phe-muoi", "Cà Phê Muối", 17, 20],
    ["bac-xiu", "Bạc Xỉu", 17, 20],
    ["bac-xiu-muoi", "Bạc Xỉu Muối", 20, 25],
    ["ca-phe-sua-tuoi-suong-sao", "Cà Phê Sữa Tươi Sương Sáo", 20, 25],
    ["ca-phe-sua-gau", "Cà Phê Sữa Gấu", 30, 30],
    ["phindi-hanh-nhan", "Phindi Hạnh Nhân", 27, null],
  ]],
  ["Matcha", [
    ["matcha-latte", "Matcha Latte", 20],
    ["matcha-kem-muoi", "Matcha Kem Muối", 20],
    ["matcha-sua-gau", "Matcha Sữa Gấu", 30],
    ["matcha-sua-chuoi", "Matcha Sữa Chuối", 30],
  ]],
  ["Rau má / Dừa", [
    ["rau-ma-duong", "Rau Má Đường", 15],
    ["rau-ma-sua", "Rau Má Sữa", 15],
    ["dua-nguyen-chat", "Dừa Nguyên Chất", 20],
    ["dua-tac", "Dừa Tắc", 20],
    ["dua-hat-sen", "Dừa Hạt Sen", 20],
    ["dua-hat-dac-rim-thom", "Dừa Hạt Đác Rim Thơm", 20],
    ["rau-ma-dau-xanh", "Rau Má Đậu Xanh", 20],
    ["rau-ma-dau-xanh-sua", "Rau Má Đậu Xanh Sữa", 20],
  ]],
  ["Sữa chua", [
    ["sua-chua-da", "Sữa Chua Đá", 20],
    ["sua-chua-hat-dac", "Sữa Chua Hạt Đác", 25],
    ["sua-chua-sot-dao", "Sữa Chua Sốt Đào", 25],
    ["sua-chua-sot-xoai", "Sữa Chua Sốt Xoài", 25],
    ["sua-chua-dau-tam", "Sữa Chua Dâu Tằm", 25],
  ]],
  ["Nước ép", [
    ["cam-ep", "Cam Ép", 15],
    ["ep-cam-sua", "Ép Cam Sữa", 20],
    ["ep-thom", "Ép Thơm", 25],
    ["ep-tao", "Ép Táo", 25],
    ["ep-oi", "Ép Ổi", 20],
    ["ep-ca-rot", "Ép Cà Rốt", 20],
  ]],
];

const myCoffeeToppings = [
  ["tran-chau-den", "Trân Châu Đen", 5],
  ["tran-chau-trang", "Trân Châu Trắng", 5],
  ["banh-plan", "Bánh Plan", 5],
  ["hat-dac-rim-thom", "Hạt Đác Rim Thơm", 5],
  ["suong-sao", "Sương Sáo", 5],
  ["hat-sen", "Hạt Sen", 5],
  ["dao-mieng", "Đào Miếng", 5],
].map(([id, name, price]) => ({ id, name, price: price * 1000, image: "./image/my-coffee/" + id + ".jpg" }));

// Giá Trà Sữa Ròm tính theo nghìn đồng. Đơn vị mặc định lấy theo nhóm món.
const romMenu = [
  ["Sữa chua", "Size M", [
    ["sua-chua-dac-khom-chanh-day", "Sữa Chua Đác Rim Khóm Chanh Dây", 33],
    ["sua-chua-dac-dau-tam", "Sữa Chua Đác Rim Dâu Tằm", 28],
    ["sua-chua-thot-not-dau-tay", "Sữa Chua Thốt Nốt Rim Dâu Tây", 33],
    ["sua-chua-dac-dau-tay", "Sữa Chua Đác Rim Dâu Tây", 33],
    ["sua-chua-dau-say", "Sữa Chua Dâu Sấy Thăng Hoa", 33],
    ["sua-chua-viet-quat", "Sữa Chua Việt Quất", 28],
    ["sua-chua-bich", "Sữa Chua Bịch", 6, [["1 bịch", 6], ["1 chục (10 bịch)", 55]]],
  ]],
  ["Cà phê", "Size XS", [
    ["ca-phe-da", "Cà Phê Đá", 14],
    ["ca-phe-sua-da", "Cà Phê Sữa Đá", 17],
    ["bac-xiu", "Bạc Xỉu", 20],
  ]],
  ["Sữa tươi", "", [
    ["sua-tuoi-duong-den", "Sữa Tươi Trân Châu Đường Đen", 28, [["Size M", 28], ["Size L", 33]]],
    ["sua-tuoi-duong-den-full", "Sữa Tươi Trân Châu Đường Đen Full Topping", 33, [["Size M", 33], ["Size L", 38]]],
    ["matcha-latte", "Matcha Latte", 25],
    ["sua-dau-kem-pho-mai", "Sữa Dâu Kem Phô Mai", 35],
  ]],
  ["Kem", "Size XS", [
    ["kem-bo", "Kem Bơ", 35],
  ]],
  ["Soda", "", [
    ["soda-dau", "Soda Dâu", 22],
    ["soda-viet-quat", "Soda Việt Quất", 22],
    ["soda-kiwi", "Soda Kiwi", 22],
    ["soda-bac-ha", "Soda Bạc Hà", 22],
    ["soda-blue", "Soda Blue", 22],
  ]],
  ["Sinh tố", "Size S", [
    ["sinh-to-dau", "Sinh Tố Dâu Tây", 27],
    ["sinh-to-bo", "Sinh Tố Bơ", 27],
    ["sinh-to-mang-cau", "Sinh Tố Mãng Cầu", 27],
    ["sinh-to-sapoche", "Sinh Tố Sapoche", 27],
    ["bo-gia-dua-non", "Bơ Già Dừa Non", 35],
  ]],
  ["Chè", "Size S", [
    ["che-bo", "Chè Bơ", 23],
    ["che-thai-sau-rieng", "Chè Thái Sầu Riêng", 28],
    ["che-thot-not-cu-nang", "Chè Thốt Nốt Dầm Củ Năng", 28],
    ["che-dua-nuoc-cu-nang", "Chè Dừa Nước Dầm Củ Năng", 28],
  ]],
  ["Ăn vặt", "1 phần", [
    ["banh-flan", "Bánh Flan", 5, [], "1 hũ"],
    ["banh-flan-ca-phe-sua", "Bánh Flan Có Cà Phê + Sữa", 12],
    ["banh-trang-tron", "Bánh Tráng Trộn", 22],
    ["banh-trang-cuon-cam", "Bánh Tráng Cuộn Cam", 22],
    ["banh-trang-cuon-trang", "Bánh Tráng Cuộn Trắng", 22],
    ["banh-trang-phoi-suong-top-mo", "Bánh Tráng Phơi Sương Trộn Tóp Mỡ", 27],
    ["banh-trang-cuon-top-mo", "Bánh Tráng Cuộn Trộn Tóp Mỡ", 27],
    ["banh-trang-xi-ke", "Bánh Tráng Xì Ke", 10, [], "1 bịch"],
    ["banh-trang-tac", "Bánh Tráng Tắc", 7, [], "1 bịch"],
  ]],
];

const romMilkTea = [
  ["tra-sua-truyen-thong", "Trà Sữa Truyền Thống", 23, 28, 33, 48],
  ["tra-sua-thai-xanh", "Trà Sữa Thái Xanh", 23, 28, 33, 48],
  ["tra-sua-socola", "Trà Sữa Socola", 28, 33, 38, 53],
  ["tra-sua-socola-bac-ha", "Trà Sữa Socola Bạc Hà", null, 33],
  ["tra-sua-khoai-mon", "Trà Sữa Khoai Môn", 28, 33, 38, 53],
  ["tra-sua-huong-dau", "Trà Sữa Hương Dâu", 23, 28, 33, 48],
  ["tra-sua-huong-viet-quat", "Trà Sữa Hương Việt Quất", 23, 28, 33, 48],
  ["tra-sua-huong-bac-ha", "Trà Sữa Hương Bạc Hà", 23, 28, 33, 48],
  ["tra-sua-huong-dua-luoi", "Trà Sữa Hương Dưa Lưới", 23, 28, 33, 48],
  ["tra-sua-huong-kiwi", "Trà Sữa Hương Kiwi", 23, 28, 33, 48],
  ["tra-sua-kem-trung-dua-nuong", "Trà Sữa Kem Trứng Dừa Nướng", 28, 33, 38, 53],
  ["tra-sua-khoai-lang-tim", "Trà Sữa Khoai Lang Tím", 23, 28, 33, 48],
  ["tra-sua-sot-mon-cot-truyen-thong", "Trà Sữa Sốt Khoai Môn Tươi (Cốt Truyền Thống)", 28, 33],
  ["tra-sua-sot-mon-cot-khoai-mon", "Trà Sữa Sốt Khoai Môn Tươi (Cốt Khoai Môn)", 33, 38],
  ["milo-dam", "Milo Dầm", null, 28],
];

const romMenuAdditions = [
  ["Trà sữa full topping", "", [
    ...romMilkTea.map(([id, name, ...prices]) => {
      const sizes = ["Size M", "Size L", "Xô 700 ml", "Xô 1 lít"];
      const variants = prices.flatMap((price, index) => price == null ? [] : [[sizes[index], price]]);
      const [serving, price] = variants[0];
      return [id, name, price, variants.length === 1 ? [] : variants, serving];
    }),
    ["tra-sua-gao-rang", "Trà Sữa Gạo Rang", 25, [
      ["Size M", 25], ["Size L", 30], ["Ly vuông", 32], ["Xô 700 ml", 35], ["Xô 1 lít", 50],
    ]],
  ]],
  ["Trà trái cây tươi", "Size L", [
    ["tra-dau-tam", "Trà Dâu Tằm", 27],
    ["tra-dau-tam-dac-rim", "Trà Dâu Tằm Đác Rim", 32],
    ["tra-dau-tay", "Trà Dâu Tây", 32],
    ["tra-dau-tay-dac-rim", "Trà Dâu Tây Đác Rim", 37],
    ["tra-mang-cau", "Trà Mãng Cầu", 27],
    ["tra-dau-thot-not", "Trà Dâu Thốt Nốt", 32],
    ["cam-ep", "Cam Ép", 17],
  ]],
  ["Trà trái cây", "Size L", [
    ["tra-dao", "Trà Đào", 22],
    ["tra-vai", "Trà Vải", 22],
    ["tra-chanh-thai-xanh", "Trà Chanh Thái Xanh", 22],
    ["tra-chanh-thai-do", "Trà Chanh Thái Đỏ", 22],
    ["da-me", "Đá Me", 17],
    ["nuoc-dua", "Nước Dừa", 20],
    ["rau-ma", "Rau Má", 12],
    ["rau-ma-dau-xanh", "Rau Má Đậu Xanh", 17],
    ["dua-nuoc-ly", "Dừa Nước Ly", 22],
    ["dua-nuoc-dam-sua", "Dừa Nước Dầm Sữa", 22],
    ["dua-tac", "Dừa Tắc", 25],
  ]],
  ["Trái cây ngâm", "", [
    ["me-thai-ngam", "Me Thái Ngâm", 60, [["500 g", 60], ["1 kg", 110]]],
    ["trai-cay-mix", "Trái Cây Mix", 55, [], "Hũ 500 g"],
    ["ca-na-ngam", "Cà Na Ngâm", 35, [["500 g", 35], ["1 kg", 65]]],
    ["coc-ngam", "Cóc Ngâm", 35, [["500 g", 35], ["1 kg", 60]]],
    ["xoai-ngam", "Xoài Ngâm", 45, [["500 g", 45], ["1 kg", 80]]],
    ["sot-cham-tom-kho", "Sốt Chấm Tôm Khô", 55, [], "Hũ 300 g"],
  ]],
  ["Trà", "", [
    ["olong-kem-bap", "Olong Kem Bắp", 40],
    ["tra-bi-dao-suong-sao-hat-chia", "Trà Bí Đao Sương Sáo Hạt Chia", 20, [], "Ly 900 ml"],
    ["tra-tac", "Trà Tắc", 10, [], "Ly 700 ml"],
    ["tra-chanh", "Trà Chanh", 10, [], "Ly 700 ml"],
  ]],
  ["Sinh tố", "", [
    ["sinh-to-sau-rieng", "Sinh Tố Sầu Riêng", 40],
    ["sinh-to-bo-sau-rieng", "Sinh Tố Bơ Sầu Riêng", 40],
  ]],
];

const romFullTopping = { id: "full-topping", name: "Full Topping", price: 5000,
  image: "./image/tra-sua-rom/tra-sua-truyen-thong.jpg" };
const romFlan = { id: "banh-flan", name: "Bánh Flan", price: 5000, image: "./image/tra-sua-rom/banh-flan.jpg" };

const shops = [
  {
    id: "tran-an",
    name: "Trà Sữa Trần Ân",
    drinks: tranAnMenu.flatMap(([category, drinks]) => drinks.map(([id, name, ...prices]) => {
      const sizes = category === "Trà sữa"
        ? ["Size L · 700 ml", "Combo 1 · 1.000 ml", "Combo 2 · 1.300 ml"]
        : ["Size L", "Upsize · 1,3 lít"];
      return {
        id, name, category, price: prices[0] * 1000, image: "./image/tran-an/" + id + ".jpg",
        variants: prices.length > 1 ? prices.map((price, index) => ({
          name: sizes[index], price: price * 1000,
        })) : [],
      };
    })),
  },
  {
    id: "my-coffee",
    name: "MY Coffee",
    toppings: myCoffeeToppings,
    drinks: myCoffeeMenu.flatMap(([category, drinks]) => drinks.map(([id, name, price, machinePrice]) => ({
      id, name, category, price: price * 1000, image: "./image/my-coffee/" + id + ".jpg",
      variants: category === "Cà phê" ? [
        { name: "Pha phin", price: price * 1000 },
        // Menu ghi “999” cho Phindi pha máy. Chờ quán xác nhận giá.
        { name: "Pha máy", price: machinePrice === null ? null : machinePrice * 1000 },
      ] : [],
    }))),
  },
  {
    id: "tra-sua-rom",
    name: "Trà Sữa Ròm",
    promotion: "Theo menu: mua 10 ly, tặng 1 lon nước ngọt. Đổi ly sang xô +5.000 ₫ theo quán.",
    drinks: [...romMenu, ...romMenuAdditions].flatMap(([category, defaultServing, drinks]) => drinks.map(([id, name, price, variants = [], serving = defaultServing]) => ({
      id, name, category, price: price * 1000, image: "./image/tra-sua-rom/" + id + ".jpg",
      serving: variants.length ? "" : serving,
      variants: variants.map(([name, price]) => ({ name, price: price * 1000 })),
      toppings: id === "tra-sua-gao-rang" ? [romFlan] : category === "Trà trái cây" ? [romFullTopping] : [],
    }))),
  },
];

async function connect(initial, receive, fail) {
  const [
    { initializeApp },
    { getAuth, signInAnonymously },
    { getFirestore, doc, onSnapshot, runTransaction, collection, addDoc, deleteDoc, query, orderBy, limit, serverTimestamp },
  ] = await Promise.all([
    import("https://www.gstatic.com/firebasejs/12.7.0/firebase-app.js"),
    import("https://www.gstatic.com/firebasejs/12.7.0/firebase-auth.js"),
    import("https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js"),
  ]);
  const app = initializeApp({
    apiKey: "AIzaSyBw_Boa0WHaI-w1vjC0SUyaP2M0dzN0QAg",
    authDomain: "trasuatrachiu.firebaseapp.com",
    projectId: "trasuatrachiu",
    storageBucket: "trasuatrachiu.firebasestorage.app",
    messagingSenderId: "768249740284",
    appId: "1:768249740284:web:fc7219ce53fbe7e6a89079",
    measurementId: "G-P8BGNRD8EJ",
  });


  const auth = getAuth(app);
  await auth.authStateReady();
  const user = auth.currentUser ?? (await signInAnonymously(auth)).user;
  const db = getFirestore(app);
  const ref = doc(db, "drinkRooms", "office");
  const photoCollection = collection(ref, "photos");
  onSnapshot(ref, { includeMetadataChanges: true }, snapshot => {
    receive(snapshot.data() ?? initial, !snapshot.metadata.fromCache);
  }, fail);
  return {
    userId: user.uid,
    watchPhotos(count, receivePhotos, photoError) {
      return onSnapshot(query(photoCollection, orderBy("createdAt", "desc"), limit(count)), snapshot => {
        receivePhotos(snapshot.docs.map(photo => ({ ...photo.data(), id: photo.id })));
      }, photoError);
    },
    postPhoto(photo) {
      return addDoc(photoCollection, { ...photo, uid: user.uid, createdAt: serverTimestamp() });
    },
    deletePhoto(id) {
      return deleteDoc(doc(photoCollection, id));
    },
    update(change) {
      return runTransaction(db, async transaction => {
        const snapshot = await transaction.get(ref);
        transaction.set(ref, change(snapshot.data() ?? initial));
      });
    },
  };
}

const $ = id => document.getElementById(id);
const initial = { shopId: "", round: "", capacity: 6, closed: false, entries: {} };
const url = new URL(location.href);
const demo = url.searchParams.get("demo") === "1";
if (url.searchParams.has("room") || url.searchParams.has("setup")) {
  url.searchParams.delete("room");
  url.searchParams.delete("setup");
  history.replaceState(null, "", url);
}
const demoKey = "drink-demo-order";
const demoPhotosKey = "drink-demo-photos";
const money = new Intl.NumberFormat("vi-VN", { style: "currency", currency: "VND" });
let order = initial;
let store;
let online = false;
let busy = false;
let displayedMenu;
let category = "";
const photoOrders = new WeakMap();
let menuGesture;
const trayArrivals = new Map();
let noticeTimer;
let slotNoticeTimer;
let alertSlot;
let photoLimit = 12;
let galleryPhotos = [];
let stopPhotoListener;
let galleryReady = false;
let postingPhoto = false;
let selectedPhoto;
let previewUrl;
let photoSelection = 0;
const supportedPhotos = ["image/jpeg", "image/png", "image/webp", "image/avif"];
const pasteHelp = "Sao chép ảnh, rồi bấm Dán ảnh hoặc nhấn Ctrl+V / ⌘V khi đang ở khu này.";
const activeShop = () => shops.find(shop => shop.id === order.shopId);
const items = state => Object.values(state.entries);
const notice = (message, kind = "success") => {
  $("notice").dataset.kind = kind;
  $("notice-icon").textContent = kind === "error" ? "!" : "✓";
  $("notice-text").textContent = message;
  $("notice").hidden = false;
  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => { $("notice").hidden = true; }, 5000);
};
function element(tag, value, className) {
  const node = document.createElement(tag);
  if (value !== undefined) node.textContent = value;
  if (className) node.className = className;
  return node;
}
const itemToppings = item => item.toppings ?? [];
const toppingPrice = toppings => toppings.reduce((sum, topping) => sum + topping.price, 0);
const itemPrice = item => item.price + toppingPrice(itemToppings(item));
const toppingLabel = item => itemToppings(item).map(topping => topping.name).join(", ");
const toppingKey = item => JSON.stringify(itemToppings(item).map(topping => [topping.id, topping.price]).sort());
let billMode = "group";
let shownDiscount;
let shownDelivery;
const deliveryFields = ["address", "phone", "time"];
const deliveryKey = delivery => JSON.stringify(deliveryFields.map(field => delivery?.[field] ?? ""));
const billTitles = { group: "Bill chia nhóm", shop: "Bill gửi quán" };
const personKey = name => name.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase("vi");
function receiptGroups(state, mode, linePrices) {
  const groups = new Map();
  const byPerson = mode === "group";
  for (const item of items(state)) {
    const name = byPerson ? item.person.trim() : item.drinkName;
    const groupKey = byPerson ? personKey(name) : item.drinkId;
    if (!groups.has(groupKey)) groups.set(groupKey, { name, drinks: new Map() });
    const { drinks } = groups.get(groupKey);
    const note = (item.note ?? "").normalize("NFC").trim();
    const key = JSON.stringify([item.drinkId, item.drinkName, item.price, note, toppingKey(item)]);
    if (!drinks.has(key)) drinks.set(key, { ...item, note, quantity: 0, lineTotal: 0 });
    const line = drinks.get(key);
    line.quantity++;
    line.lineTotal += linePrices.get(item) ?? itemPrice(item);
  }
  return [...groups.values()].sort((a, b) => a.name.localeCompare(b.name, "vi")).map(group => ({
    heading: byPerson ? group.name : "",
    total: [...group.drinks.values()].reduce((sum, item) => sum + item.lineTotal, 0),
    drinks: [...group.drinks.values()].sort((a, b) =>
      a.drinkName.localeCompare(b.drinkName, "vi") || a.note.localeCompare(b.note, "vi")),
  }));
}
function renderReceipt(shop) {
  const pricing = receiptPricing(order);
  const groups = receiptGroups(order, billMode, pricing.linePrices);
  const count = items(order).length;
  $("receipt-title").textContent = billTitles[billMode];
  $("group-bill").setAttribute("aria-pressed", String(billMode === "group"));
  $("shop-bill").setAttribute("aria-pressed", String(billMode === "shop"));
  $("receipt-status").textContent = order.closed ? "Phòng đã đóng" : "Phòng đang mở";
  $("receipt-status").dataset.closed = String(order.closed);
  $("receipt-shop").textContent = shop?.name ?? order.shopId;
  $("receipt-shop").hidden = !order.shopId;
  $("receipt-columns").hidden = !count;
  $("receipt-columns").dataset.mode = billMode;
  $("receipt-person-column").hidden = billMode !== "group";
  $("delivery-details").hidden = billMode !== "shop";
  $("receipt-count").textContent = count + " phần";
  $("receipt-items").replaceChildren(...(count ? groups.map(group => {
    const section = element("section", undefined, group.heading ? "receipt-person" : "receipt-drink");
    if (group.heading) {
      const heading = element("h3", undefined, "receipt-row");
      heading.append(element("span", group.heading, "receipt-person-name"));
      section.append(heading, element("strong", money.format(group.total), "receipt-person-total"));
    }
    for (const item of group.drinks) {
      const row = element("div", undefined, "receipt-row");
      const title = element("div", item.drinkName, "receipt-item");
      if (itemToppings(item).length) title.append(element("small", "+ " + toppingLabel(item)));
      if (item.note) title.append(element("small", item.note));
      row.append(title, element("span", String(item.quantity)),
        element("strong", money.format(item.lineTotal), "receipt-price"));
      section.append(row);
    }
    return section;
  }) : [element("p", "Khay chưa có món.", "receipt-empty")]));
  $("receipt-total-label").textContent = pricing.discount ? "Tổng sau giảm" : "Tổng tiền món";
  $("total").textContent = money.format(pricing.due);
  alignPersonTotals();
}
function alignPersonTotals() {
  for (const group of $("receipt-items").querySelectorAll(".receipt-person")) {
    const prices = group.querySelectorAll(".receipt-price");
    const first = prices[0].getBoundingClientRect();
    const last = prices[prices.length - 1].getBoundingClientRect();
    const midpoint = (first.top + first.bottom + last.top + last.bottom) / 4;
    group.querySelector(".receipt-person-total").style.top =
      midpoint - group.getBoundingClientRect().top + "px";
  }
}
new ResizeObserver(alignPersonTotals).observe($("receipt-items"));
function splitDiscount(values, amount, price) {
  let remaining = amount;
  const sorted = [...values].sort((a, b) => price(a) - price(b));
  return sorted.map((value, index) => {
    const share = Math.min(price(value), Math.floor(remaining / (sorted.length - index)));
    remaining -= share;
    return [value, share];
  });
}
function receiptPricing(state) {
  const drinks = items(state);
  const subtotal = drinks.reduce((sum, item) => sum + itemPrice(item), 0);
  const setting = state.discount;
  const requested = setting?.kind === "percent"
    ? Math.round(subtotal * setting.value / 100) : setting?.value ?? 0;
  const discount = Math.min(requested, subtotal);
  const linePrices = new Map();
  if (discount) {
    for (const [item, reduction] of splitDiscount(drinks, discount, itemPrice)) {
      linePrices.set(item, itemPrice(item) - reduction);
    }
  }
  return { discount, due: subtotal - discount, linePrices };
}

function updateDiscountInput() {
  const kind = $("discount-type").value;
  const input = $("discount-value");
  $("discount-save").hidden = !kind;
  input.hidden = !kind;
  input.required = Boolean(kind);
  input.min = kind === "percent" ? "0.01" : "1";
  input.step = kind === "percent" ? "0.01" : "1";
  input.max = kind === "percent" ? "100" : "1000000000";
}

async function receiptImage(state, shopName, mode, sharedPhoto, delivery = []) {
  const pricing = receiptPricing(state);
  const byPerson = mode === "group";
  const itemWidth = byPerson ? 350 : 460;
  const quantityX = byPerson ? 415 : 535;
  const priceX = byPerson ? 555 : 744;
  const canvas = document.createElement("canvas");
  canvas.width = 780;
  const context = canvas.getContext("2d");
  const font = (size, bold = false) => (bold ? "700 " : "400 ") + size + 'px "Be Vietnam Pro", Arial, sans-serif';
  function wrap(value, width, style) {
    context.font = style;
    const lines = [];
    let line = "";
    for (const word of value.trim().split(/\s+/)) {
      const next = line ? line + " " + word : word;
      if (line && context.measureText(next).width > width) {
        lines.push(line);
        line = "";
      }
      if (context.measureText(word).width > width) {
        for (const character of word) {
          if (line && context.measureText(line + character).width > width) {
            lines.push(line);
            line = "";
          }
          line += character;
        }
      } else {
        line = line ? line + " " + word : word;
      }
    }
    if (line) lines.push(line);
    return lines;
  }
  const groups = receiptGroups(state, mode, pricing.linePrices).map(group => ({
    name: group.heading ? wrap(group.heading, 545, font(20, true)) : [],
    total: money.format(group.total),
    rows: group.drinks.map(item => ({
      label: wrap(item.drinkName, itemWidth, font(21)),
      detail: [
        ...(itemToppings(item).length ? wrap("+ " + toppingLabel(item), itemWidth, font(17)) : []),
        ...(item.note ? wrap("Ghi chú: " + item.note, itemWidth, font(17)) : []),
      ],
      quantity: item.quantity,
      price: money.format(item.lineTotal),
    })),
  }));
  const deliveryRows = delivery.map(([label, value]) => ({
    label, lines: wrap(value, 526, font(19)),
  }));
  const deliveryHeight = deliveryRows.length
    ? 53 + deliveryRows.reduce((sum, row) => sum + 7 + row.lines.length * 24, 0) : 0;
  let attachment;
  if (sharedPhoto) {
    const photo = new Image();
    photo.src = sharedPhoto.image;
    await photo.decode();
    const scale = Math.min(708 / photo.naturalWidth, 760 / photo.naturalHeight, 1.5);
    const caption = sharedPhoto.message ? wrap(sharedPhoto.message, 708, font(18)) : [];
    attachment = { photo, width: Math.round(photo.naturalWidth * scale),
      height: Math.round(photo.naturalHeight * scale), caption };
  }
  canvas.height = 270 + deliveryHeight + groups.reduce((height, group) => height +
    (group.name.length ? 18 + 24 * group.name.length : 1) +
    group.rows.reduce((sum, row) => sum + 18 + 25 * row.label.length + 21 * row.detail.length, 0), 0) +
    (attachment ? 76 + attachment.height + 24 * attachment.caption.length : 0);
  context.textBaseline = "top";
  function fill(color, y, height) {
    context.fillStyle = color;
    context.fillRect(0, y, canvas.width, height);
  }
  function text(value, x, y, style, color = "#203e31", align = "left") {
    context.font = style;
    context.textAlign = align;
    context.fillStyle = color;
    context.fillText(value, x, y);
  }
  fill("#fffdf5", 0, canvas.height);
  fill("#174535", 0, 150);
  text("TRẠM NƯỚC", 36, 24, font(16, true), "#e0eacd");
  text(billTitles[mode], 36, 52, "750 40px Fraunces, Georgia, serif", "#ffffff");
  text(shopName, 36, 109, font(23), "#ffffff");
  text(state.closed ? "ĐÃ CHỐT" : "ĐANG NHẬN MÓN", 744, 29, font(16, true), "#e0eacd", "right");
  if (deliveryHeight) {
    fill("#f6f8ef", 150, deliveryHeight);
    text("Thông tin giao nước", 36, 165, font(22, true));
    let deliveryY = 191;
    for (const row of deliveryRows) {
      text(row.label, 36, deliveryY, font(17, true), "#516456");
      for (const line of row.lines) {
        text(line, 216, deliveryY, font(19));
        deliveryY += 24;
      }
      deliveryY += 7;
    }
  }
  const columnTop = 150 + deliveryHeight;
  fill("#e7eddb", columnTop, 42);
  text("Món", 36, columnTop + 11, font(18, true));
  text("SL", quantityX, columnTop + 11, font(18, true), "#203e31", "center");
  text("Thành tiền", priceX, columnTop + 11, font(18, true), "#203e31", "right");
  if (byPerson) text("Tổng theo người", 660, columnTop + 11, font(18, true), "#203e31", "center");
  let y = columnTop + 42;
  for (const group of groups) {
    let firstPriceY;
    let lastPriceY;
    if (group.name.length) {
      fill("#f0f3e7", y, 18 + 24 * group.name.length);
      y += 9;
      for (const line of group.name) {
        text(line, 36, y, font(20, true));
        y += 24;
      }
      y += 9;
    } else {
      fill("#ced8c3", y++, 1);
    }
    for (const row of group.rows) {
      y += 9;
      firstPriceY ??= y;
      lastPriceY = y;
      text(String(row.quantity), quantityX, y, font(20), "#203e31", "center");
      text(row.price, priceX, y, font(20, true), "#203e31", "right");
      for (const line of row.label) {
        text(line, 36, y, font(21));
        y += 25;
      }
      for (const line of row.detail) {
        text(line, 36, y, font(17), "#71502d");
        y += 21;
      }
      y += 9;
    }
    if (group.name.length) text(group.total, 660, (firstPriceY + lastPriceY) / 2, font(20, true), "#203e31", "center");
  }
  fill("#e7eddb", y, 78);
  text((pricing.discount ? "Tổng sau giảm" : "Tổng tiền") + " · " + items(state).length + " phần", 36, y + 26, font(21));
  text(money.format(pricing.due), 744, y + 22, font(29, true), "#203e31", "right");
  if (attachment) {
    y += 98;
    text("Ảnh chung", 36, y, font(21, true));
    y += 36;
    context.drawImage(attachment.photo, Math.round((canvas.width - attachment.width) / 2), y,
      attachment.width, attachment.height);
    y += attachment.height + 7;
    for (const line of attachment.caption) {
      text(line, canvas.width / 2, y, font(18), "#516456", "center");
      y += 24;
    }
  }
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error("Không tạo được ảnh bill.")), "image/png");
  });
}

async function copyReceiptImage(sharedPhoto) {
  const state = order;
  if (!items(state).length) return;
  const shopName = activeShop()?.name ?? state.shopId;
  const mode = billMode;
  const delivery = mode === "shop" ? [
    ["Địa chỉ nhận", $("delivery-address").value.trim()],
    ["Số điện thoại", $("delivery-phone").value.trim()],
    ["Giờ giao", $("delivery-time").value],
  ].filter(([, value]) => value) : [];
  const image = Promise.resolve().then(() => document.fonts?.ready)
    .then(() => receiptImage(state, shopName, mode, sharedPhoto, delivery));
  try {
    await navigator.clipboard.write([new ClipboardItem({ "image/png": image })]);
    notice("Đã sao chép ảnh bill. Bạn có thể dán vào nhóm chat.");
  } catch {
    try {
      const imageUrl = URL.createObjectURL(await image);
      const download = element("a");
      download.href = imageUrl;
      download.download = mode === "shop" ? "bill-gui-quan.png" : "bill-chia-nhom.png";
      download.click();
      setTimeout(() => URL.revokeObjectURL(imageUrl), 30000);
      notice("Đã tải ảnh bill. Bạn có thể gửi tệp PNG vào nhóm chat.");
    } catch {
      notice("Chưa tạo được ảnh bill. Hãy thử lại.", "error");
    }
  }
}
function showMenu(shop) {
  const shopId = shop?.id ?? "";
  if (shopId !== displayedMenu) {
    category = "";
    displayedMenu = shopId;
    const categories = [...new Set((shop?.drinks ?? []).map(drink => drink.category).filter(Boolean))];
    $("categories").hidden = !categories.length;
    $("categories").replaceChildren(...["", ...categories].map(name => {
      const button = element("button", name || "Tất cả", "outline");
      button.type = "button";
      button.onclick = () => {
        if (category === name) return;
        category = name;
        showDrinks(shop);
        render();
      };
      return button;
    }));
    showDrinks(shop);
  }
}
function showDrinks(shop) {
  $("drinks").dataset.shop = shop?.id ?? "";
  $("menu-title").textContent = shop ? "Menu " + shop.name : "Menu xem trước";
  $("menu-promotion").textContent = shop?.promotion ?? "";
  $("menu-promotion").hidden = !shop?.promotion;
  $("menu-photo").hidden = !shop?.menuPhoto;
  if (shop?.menuPhoto) $("menu-photo").href = shop.menuPhoto;
  for (const button of $("categories").children) {
    button.setAttribute("aria-pressed", String(button.textContent === (category || "Tất cả")));
  }
  const drinks = (shop?.drinks ?? []).filter(drink => !category || drink.category === category);
  $("drinks").replaceChildren(...drinks.map(drink => {
    const card = element("article", undefined, "drink");
    const photo = element("img", undefined, "photo");
    photo.draggable = false;
    photo.src = drink.image;
    photo.alt = drink.name;
    photo.loading = "lazy";
    const body = element("div", undefined, "drink-body");
    const label = element("div");
    const price = element("span", money.format(drink.price) + (drink.serving ? " · " + drink.serving : ""));
    label.append(element("strong", drink.name), price);
    let selectedDrink = drink.serving ? { ...drink, name: drink.name + " · " + drink.serving } : drink;
    const add = element("button", "+", "add");
    add.setAttribute("aria-label", "Đặt " + drink.name);
    add.onclick = () => addDrink(selectedDrink, shop.id, order.round);
    photoOrders.set(photo, () => ({ drink: selectedDrink, shopId: shop.id, round: order.round }));
    body.append(label, add);
    const frame = element("div", undefined, "drink-photo-frame");
    frame.append(photo);
    card.append(frame, body);
    if (drink.variants?.length) {
      const sizes = element("select", undefined, "drink-size");
      sizes.setAttribute("aria-label", "Lựa chọn cho " + drink.name);
      sizes.append(...drink.variants.map((variant, index) => {
        const option = new Option(variant.price === null ? variant.name + " · Chờ báo giá" : variant.name, index);
        option.disabled = variant.price === null;
        return option;
      }));
      const selectSize = () => {
        const variant = drink.variants[Number(sizes.value)];
        selectedDrink = { ...drink, name: drink.name + " · " + variant.name, price: variant.price };
        price.textContent = money.format(variant.price);
      };
      sizes.onchange = selectSize;
      selectSize();
      card.append(sizes);
    }
    return card;
  }));
  $("drinks").scrollLeft = 0;
}
const snackCategories = new Set(["Ăn vặt", "Trái cây ngâm", "Chè", "Chè ngon", "Tàu hũ", "Kem"]);
const trayKind = drink => snackCategories.has(drink?.category) ? "snack" : "drink";
function emptyTrayKind(index, capacity, hasSnacks) {
  return hasSnacks && capacity > 1 && index >= capacity - Math.max(1, Math.floor(capacity / 4)) ? "snack" : "drink";
}

function trayDrinkImage(drink, category = drink.category) {
  const id = drink.drinkId ?? drink.id;
  if (id.startsWith("banh-trang")) {
    return "./image/tray/" + (id.includes("cuon") ? "rice-rolls" : "rice-paper") + ".png";
  }
  if (id.startsWith("banh-flan")) return "./image/tray/flan.png";
  const profiles = [
    [/ngam|trai-cay-mix|sot-cham/, "jar"],
    [/soda-blue/, "blue"],
    [/matcha|thai-xanh.*sua|tra-sua-thai-xanh|com-non/, "matcha"],
    [/rau-ma|kiwi|dua-luoi|bac-ha/, "green"],
    [/cacao|socola|milo/, "cocoa"],
    [/ca-phe-den|ca-phe-da$/, "coffee"],
    [/ca-phe|bac-xiu|phindi/, "milk-coffee"],
    [/khoai-mon|khoai-lang-tim|viet-quat/, "taro"],
    [/sinh-to-dau|sua-dau|sua-chua.*dau-tay|tra-sua-huong-dau|sua-chua-dau-say/, "pink"],
    [/dau-tam|dau-tay|tra-dau$|soda-dau|ep-dua-hau/, "berry"],
    [/dua-nguyen-chat|nuoc-dua|^dua-(tac|hat|size|khuc-bach|topping)|^dua-nuoc-ly/, "coconut"],
    [/cam-ep|^ep-|kem-bap|sinh-to-xoai/, "gold"],
    [/truyen-thong|milk-tea|tra-sua|tran-chau|duong-den/, "boba"],
  ];
  const categoryProfile = {
    "Sữa chua": "pink", "Sinh tố": "cream", "Sữa tươi": "cream", "Rau má / Dừa": "coconut",
    "Chè": "dessert", "Chè ngon": "dessert", "Tàu hũ": "dessert", "Kem": "dessert", "Ăn vặt": "dessert",
  };
  const dessert = ["Chè", "Chè ngon", "Tàu hũ", "Kem", "Ăn vặt"].includes(category);
  const profile = dessert ? "dessert"
    : profiles.find(([pattern]) => pattern.test(id))?.[1] ?? categoryProfile[category] ?? "tea";
  return "./image/tray/" + profile + ".png";
}

function render() {
  const shop = activeShop();
  const canWrite = Boolean(store && online && !busy);
  const delivery = deliveryKey(order.delivery);
  if (shownDelivery !== delivery) {
    shownDelivery = delivery;
    for (const field of deliveryFields) $("delivery-" + field).value = order.delivery?.[field] ?? "";
  }
  $("save-delivery").disabled = !canWrite || !order.shopId;
  const canAdd = canWrite && shop && !order.closed && items(order).length < order.capacity;
  showMenu(shop ?? shops.find(candidate => candidate.id === $("shop").value) ?? shops[0]);
  $("connection").textContent = demo ? "Chế độ thử" : online ? "Đã đồng bộ" : "Chưa đồng bộ";
  $("share").disabled = demo;
  $("shop").disabled = order.closed;
  $("choose").textContent = order.shopId ? "Đổi quán" : "Chốt quán";
  $("choose").disabled = !canWrite || order.closed || $("shop").value === order.shopId;
  $("shop-status").textContent = !order.shopId ? "Chốt quán để cả team cùng đặt."
    : shop ? shop.name + (order.closed ? " · Phòng đã đóng" : " · Phòng đang mở")
      : "Quán cũ đã được gỡ. Chọn quán mới để tiếp tục.";
  if (document.activeElement !== $("capacity")) $("capacity").value = order.capacity;
  $("save-capacity").disabled = !canWrite || order.closed;
  const discount = JSON.stringify(order.discount ?? null);
  if (shownDiscount !== discount) {
    shownDiscount = discount;
    $("discount-type").value = order.discount?.kind ?? "";
    $("discount-value").value = order.discount?.value ?? "";
    updateDiscountInput();
  }
  for (const id of ["discount-type", "discount-value", "discount-save"]) {
    $(id).disabled = !canWrite || order.closed || !shop;
  }
  $("close-order").textContent = order.closed ? "Mở đơn mới" : "Chốt đơn";
  $("close-order").disabled = !canWrite || !shop || !items(order).length;
  $("copy-bill").disabled = !items(order).length;
  $("drinks").querySelectorAll(".add").forEach(button => { button.disabled = !canAdd; });
  $("drinks").classList.toggle("can-order", Boolean(canAdd));
  const hasSnacks = shop?.drinks.some(drink => trayKind(drink) === "snack") ?? false;
  const slots = { drink: [], snack: [] };
  for (let index = 0; index < order.capacity; index++) {
    const item = order.entries[index];
    const currentDrink = item && shop?.drinks.find(drink => drink.id === item.drinkId);
    const kind = item ? trayKind(currentDrink) : emptyTrayKind(index, order.capacity, hasSnacks);
    const slot = element("div", undefined, item ? "slot filled" : "slot");
    slot.dataset.slot = index;
    slots[kind].push(slot);
    const scene = element("div", undefined, "slot-scene");
    const well = element("span", undefined, "slot-well");
    scene.setAttribute("aria-hidden", "true");
    scene.append(well);
    slot.append(scene);
    if (!item) {
      slot.append(element("small", "Ô " + (index + 1), "slot-number"));
      continue;
    }
    const image = element("img", undefined, "slot-drink");
    image.src = trayDrinkImage(item, currentDrink?.category);
    image.alt = "";
    image.draggable = false;
    const arrival = trayArrivals.get(item.id);
    if (arrival !== undefined) {
      const elapsed = performance.now() - arrival;
      if (elapsed < 400) {
        image.classList.add("slot-drink-arriving");
        image.style.animationDelay = -elapsed + "ms";
      }
    }
    scene.append(image);
    slot.append(element("small", item.drinkName, "slot-drink-name"), element("strong", item.person));
    if (item.note) slot.append(element("small", item.note, "slot-note-text"));
    if (itemToppings(item).length) slot.append(element("small", "+ " + toppingLabel(item), "slot-note-text"));
    if (item.uid === store?.userId && !order.closed) {
      const actions = element("div", undefined, "slot-actions");
      const note = element("button", "Ghi chú", "outline slot-note" + (item.note ? " has-note" : ""));
      note.disabled = !canWrite;
      note.setAttribute("aria-label", "Ghi chú cho " + item.drinkName);
      note.onclick = () => openNote(index, item);
      actions.append(note);
      const toppings = currentDrink?.toppings ?? (currentDrink ? shop.toppings : undefined);
      if (toppings?.length) {
        const count = itemToppings(item).length;
        const topping = element("button", count ? "Topping (" + count + ")" : "Topping",
          "outline slot-note" + (count ? " has-note" : ""));
        topping.disabled = !canWrite;
        topping.setAttribute("aria-label", "Topping cho " + item.drinkName);
        topping.onclick = () => openToppings(index, item, toppings);
        actions.append(topping);
      }
      const remove = element("button", "×", "slot-remove");
      remove.disabled = !canWrite;
      remove.setAttribute("aria-label", "Bỏ " + item.drinkName);
      remove.onclick = () => {
        const round = order.round;
        return update(state => {
          if (state.round !== round || state.closed || state.entries[index]?.id !== item.id) {
            throw new Error("Món này đã thay đổi. Vui lòng kiểm tra lại khay.");
          }
          const entries = { ...state.entries };
          delete entries[index];
          return { ...state, entries };
        }, "Đã bỏ món.");
      };
      slot.append(actions, remove);
    }
  }
  $("tray").dataset.split = String(hasSnacks);
  $("snack-tray-wrap").hidden = !hasSnacks;
  for (const kind of ["drink", "snack"]) {
    $(kind + "-tray").replaceChildren(...(slots[kind].length ? slots[kind] : [
      element("p", "Thả món vào đây", "tray-empty"),
    ]));
  }
  positionSlotAlert();
  renderReceipt(shop);
}
function positionSlotAlert() {
  const alert = $("slot-alert");
  if (alert.hidden) return;
  const slot = $("tray").querySelector('[data-slot="' + alertSlot + '"]');
  if (!slot) {
    alert.hidden = true;
    return;
  }
  const rect = slot.getBoundingClientRect();
  const { offsetWidth: width, offsetHeight: height } = alert;
  const gap = 8;
  const left = rect.left + (rect.width - width) / 2;
  const top = rect.top - height - gap >= gap ? rect.top - height - gap : rect.bottom + gap;
  alert.style.left = Math.max(gap, Math.min(left, window.innerWidth - width - gap)) + "px";
  alert.style.top = Math.max(gap, Math.min(top, window.innerHeight - height - gap)) + "px";
}
window.addEventListener("scroll", positionSlotAlert, { passive: true });
window.addEventListener("resize", positionSlotAlert);
async function update(change, success) {
  if (!store || !online || busy) return;
  busy = true;
  render();
  try {
    await store.update(change);
    notice(success);
    return true;
  } catch (error) {
    if (error.slotConflict !== undefined) {
      alertSlot = error.slotConflict;
      $("slot-alert-message").textContent = error.message;
      $("slot-alert").hidden = false;
      clearTimeout(slotNoticeTimer);
      slotNoticeTimer = setTimeout(() => {
        $("slot-alert").hidden = true;
      }, 5000);
    } else {
      notice(error.code ? "Không lưu được đơn. Kiểm tra kết nối và quyền Firebase rồi thử lại." : error.message, "error");
    }
    return false;
  } finally {
    busy = false;
    render();
  }
}
const occupiedSlotMessages = [
  "Không thấy có người rồi hả? Dịch qua ô trống giùm nha 😏",
  "Ô này có chủ rồi. Ly bạn kiếm nhà khác nha 🏠",
  "Cốc đến sau, ô có chủ. Dời qua ô kế bên nha 🧋",
  "Một ô một ly, đừng bắt hai ly ở ghép 😆 Chọn ô trống nha!",
  "Chỗ này có người giữ ghế rồi. Mời bạn qua ô khác 🪑",
  "Hụt chỗ rồi! Nhanh tay kiếm ô trống khác nào 👀",
];

function addDrink(drink, shopId, round, index) {
  const person = $("person").value.trim();
  if (!person) {
    notice("Nhập tên của bạn trước khi đặt món.", "error");
    $("person").focus();
    return;
  }
  localStorage.setItem("drink-person", person);
  const item = { id: crypto.randomUUID(), uid: store.userId, person, drinkId: drink.id,
    drinkName: drink.name, price: drink.price, image: drink.image };
  return update(state => {
    if (state.round !== round || state.shopId !== shopId || state.closed) {
      throw new Error("Đơn đã đổi quán hoặc đã chốt. Vui lòng xem lại menu.");
    }
    const hasSnacks = shops.find(shop => shop.id === shopId)?.drinks.some(menuItem => trayKind(menuItem) === "snack");
    const blanks = Array.from({ length: state.capacity }, (_, position) => position)
      .filter(position => !state.entries[position]);
    const slot = index ?? blanks.find(position => emptyTrayKind(position, state.capacity, hasSnacks) === trayKind(drink))
      ?? blanks[0];
    if (slot === undefined) throw new Error("Khay đã đầy.");
    if (slot >= state.capacity) throw new Error("Số ô trong khay vừa thay đổi. Hãy chọn ô trống khác.");
    if (state.entries[slot]) {
      const message = occupiedSlotMessages[Math.floor(Math.random() * occupiedSlotMessages.length)];
      throw Object.assign(new Error(message), { slotConflict: slot });
    }
    return { ...state, entries: { ...state.entries, [slot]: item } };
  }, "Đã đặt " + drink.name + " cho " + person + ".");
}
function resetOrder(shopId, expected) {
  const round = crypto.randomUUID();
  return update(state => {
    if (state.round !== expected.round || state.closed !== expected.closed ||
        JSON.stringify(items(state).map(item => item.id).sort()) !==
        JSON.stringify(items(expected).map(item => item.id).sort())) {
      throw new Error("Đơn vừa thay đổi. Hãy kiểm tra khay và xác nhận lại.");
    }
    return { ...state, shopId, round, closed: false, entries: {}, discount: null };
  }, "Đã mở đơn cho " + shops.find(shop => shop.id === shopId).name + ".");
}
async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    notice("Đã sao chép.");
  } catch {
    $("copy-text").value = value;
    $("copy-dialog").showModal();
    $("copy-text").select();
  }
}
function confirmAction(title, message, action) {
  const dialog = $("confirm-dialog");
  $("confirm-title").textContent = title;
  $("confirm-message").textContent = message;
  $("confirm-action").textContent = action;
  dialog.returnValue = "";
  return new Promise(resolve => {
    dialog.addEventListener("close", () => resolve(dialog.returnValue === "confirm"), { once: true });
    dialog.showModal();
  });
}
function openNote(index, item) {
  const round = order.round;
  $("note-drink").textContent = item.drinkName + " · " + item.person;
  $("note-input").value = item.note ?? "";
  $("note-form").onsubmit = event => {
    if (event.submitter.value === "cancel") return;
    event.preventDefault();
    const note = $("note-input").value.trim();
    $("note-dialog").close();
    return update(state => {
      const current = state.entries[index];
      if (state.round !== round || state.closed || current?.id !== item.id ||
          current.uid !== store.userId || (current.note ?? "") !== (item.note ?? "")) {
        throw new Error("Món hoặc ghi chú vừa thay đổi. Hãy mở lại ô trong khay.");
      }
      return { ...state, entries: { ...state.entries, [index]: { ...current, note } } };
    }, note ? "Đã lưu ghi chú." : "Đã xóa ghi chú.");
  };
  $("note-dialog").showModal();
  $("note-input").focus();
}
function openToppings(index, item, toppings) {
  const round = order.round;
  const selected = new Set(itemToppings(item).map(topping => topping.id));
  const options = $("topping-options");
  $("topping-drink").textContent = item.drinkName + " · " + item.person;
  const updatePrice = () => {
    $("topping-total").textContent = money.format(toppingPrice(toppings.filter(topping => selected.has(topping.id))));
  };
  options.replaceChildren(element("legend", "Chọn topping cho món này"), ...toppings.map(topping => {
    const label = element("label", undefined, "topping-option");
    const checkbox = element("input");
    checkbox.type = "checkbox";
    checkbox.checked = selected.has(topping.id);
    checkbox.onchange = () => {
      if (checkbox.checked) selected.add(topping.id);
      else selected.delete(topping.id);
      updatePrice();
    };
    const image = element("img");
    image.src = topping.image;
    image.alt = "";
    label.append(checkbox, image, element("span", topping.name), element("strong", money.format(topping.price)));
    return label;
  }));
  updatePrice();
  $("topping-form").onsubmit = event => {
    if (event.submitter.value === "cancel") return;
    event.preventDefault();
    $("topping-dialog").close();
    return update(state => {
      const current = state.entries[index];
      if (state.round !== round || state.closed || current?.id !== item.id ||
          current.uid !== store.userId || toppingKey(current) !== toppingKey(item)) {
        throw new Error("Món hoặc topping vừa thay đổi. Hãy mở lại ô trong khay.");
      }
      const nextToppings = toppings.filter(topping => selected.has(topping.id));
      return { ...state, entries: { ...state.entries, [index]: { ...current, toppings: nextToppings } } };
    }, "Đã lưu topping.");
  };
  $("topping-dialog").showModal();
}
$("shop").append(...shops.map(shop => new Option(shop.name, shop.id)));
$("person").value = localStorage.getItem("drink-person") ?? "";
$("shop").onchange = render;
$("shop-form").onsubmit = async event => {
  event.preventDefault();
  const newShop = $("shop").value;
  if (order.closed || newShop === order.shopId) return;
  const expected = order;
  const count = items(expected).length;
  if (count && !await confirmAction("Đổi quán?", "Thao tác này sẽ hủy " + count + " phần trong đơn hiện tại.", "Đổi quán")) {
    $("shop").value = order.shopId;
    render();
    return;
  }
  return resetOrder(newShop, expected);
};
$("discount-type").onchange = async () => {
  $("discount-value").value = "";
  updateDiscountInput();
  if (!$("discount-type").value && order.discount && !await saveDiscount(null)) {
    shownDiscount = undefined;
    render();
  }
};
$("save-delivery").onclick = () => {
  const delivery = Object.fromEntries(deliveryFields.map(field => [
    field, $("delivery-" + field).value.trim(),
  ]));
  const expectedRound = order.round;
  const expectedDelivery = deliveryKey(order.delivery);
  return update(state => {
    if (state.round !== expectedRound || !state.shopId || deliveryKey(state.delivery) !== expectedDelivery) {
      throw new Error("Đơn hoặc thông tin giao vừa thay đổi. Hãy kiểm tra lại trước khi lưu.");
    }
    return { ...state, delivery: Object.values(delivery).some(Boolean) ? delivery : null };
  }, "Đã lưu thông tin giao nước.");
};
$("discount-form").onsubmit = event => {
  event.preventDefault();
  const kind = $("discount-type").value;
  const value = $("discount-value").valueAsNumber;
  if (!kind || !$("discount-value").checkValidity()) return;
  return saveDiscount({ kind, value });
};
function saveDiscount(discount) {
  const round = order.round;
  return update(state => {
    if (state.closed || state.round !== round || !state.shopId) {
      throw new Error("Đơn đã thay đổi. Vui lòng kiểm tra lại trước khi lưu giảm giá.");
    }
    return { ...state, discount };
  }, discount ? "Đã lưu giảm giá." : "Đã bỏ giảm giá.");
}
$("capacity-form").onsubmit = event => {
  event.preventDefault();
  const capacity = $("capacity").valueAsNumber;
  const round = order.round;
  update(state => {
    if (state.closed || state.round !== round) throw new Error("Đơn đã thay đổi.");
    if (Object.keys(state.entries).some(index => Number(index) >= capacity)) {
      throw new Error("Có món ở các ô sẽ bị cắt. Hãy bỏ các món ở cuối khay trước.");
    }
    return { ...state, capacity };
  }, "Đã lưu số ô.");
};
$("close-order").onclick = async () => {
  const round = order.round;
  if (order.closed) {
    const expected = order;
    if (await confirmAction("Mở đơn mới?", "Bill hiện tại sẽ được xóa khỏi khay. Hãy sao chép bill trước nếu cần gửi quán.", "Mở đơn mới")) {
      return resetOrder(expected.shopId, expected);
    }
    return;
  }
  update(state => {
    if (state.round !== round || state.closed || !items(state).length) {
      throw new Error("Đơn đã thay đổi. Vui lòng kiểm tra lại khay.");
    }
    return { ...state, closed: true };
  }, "Đã chốt đơn. Bạn có thể sao chép bill gửi quán.");
};
$("copy-bill").onclick = () => {
  if (billMode !== "group" || !galleryPhotos.length) return copyReceiptImage();
  const dialog = $("bill-photo-dialog");
  const withPhoto = $("bill-with-photo");
  let selected;
  withPhoto.disabled = true;
  $("bill-photo-options").replaceChildren(...galleryPhotos.map((photo, index) => {
    const label = element("label", undefined, "bill-photo-option");
    const input = element("input");
    input.type = "radio";
    input.name = "bill-photo";
    input.onchange = () => {
      selected = photo;
      withPhoto.disabled = false;
    };
    const description = photo.message || "Ảnh " + (index + 1);
    const thumbnail = element("img");
    thumbnail.src = photo.image;
    thumbnail.alt = "";
    label.append(thumbnail, input, element("span", description));
    return label;
  }));
  $("bill-photo-form").onsubmit = event => {
    if (event.submitter.value === "cancel") return;
    event.preventDefault();
    dialog.close();
    return copyReceiptImage(event.submitter.value === "photo" ? selected : undefined);
  };
  dialog.showModal();
};
for (const mode of ["group", "shop"]) {
  $(mode + "-bill").onclick = () => {
    billMode = mode;
    renderReceipt(activeShop());
  };
}
$("share").onclick = () => copy(url.href);
$("prev").onclick = () => $("drinks").scrollBy({ left: -330, behavior: "smooth" });
$("next").onclick = () => $("drinks").scrollBy({ left: 330, behavior: "smooth" });
const drinkMenu = $("drinks");
function trayTarget(x, y) {
  const target = document.elementFromPoint(x, y);
  if (!$("tray").contains(target)) return null;
  return target.closest(".slot") ?? target.closest("[data-tray-kind]");
}
function refreshDrinkDrag(gesture) {
  gesture.ghost.style.transform = "translate(" + gesture.x + "px, " + gesture.y + "px) translate(-50%, -50%)";
  let target = trayTarget(gesture.x, gesture.y);
  const kind = trayKind(gesture.selection.drink);
  if (target && target.closest("[data-tray-kind]").dataset.trayKind !== kind) {
    target = $(kind + "-tray");
  }
  if (target !== gesture.target) {
    gesture.target?.classList.remove("over");
    target?.classList.add("over");
    gesture.target = target;
  }
}
function scrollDuringDrinkDrag() {
  const gesture = menuGesture;
  if (gesture?.mode !== "order") return;
  const edge = 74;
  const distance = gesture.y - (window.innerHeight - edge);
  if (distance > 0) window.scrollBy(0, Math.min(22, distance / 4));
  else if (gesture.y < edge) window.scrollBy(0, -Math.min(22, (edge - gesture.y) / 4));
  refreshDrinkDrag(gesture);
  gesture.frame = requestAnimationFrame(scrollDuringDrinkDrag);
}
drinkMenu.onpointerdown = event => {
  if (!event.isPrimary || event.button !== 0 || menuGesture ||
      event.target.closest("button, select, input, a") ||
      event.clientY > drinkMenu.getBoundingClientRect().top + drinkMenu.clientTop + drinkMenu.clientHeight) return;
  const photo = event.target.closest(".photo");
  menuGesture = {
    id: event.pointerId, startX: event.clientX, startY: event.clientY,
    x: event.clientX, y: event.clientY, scroll: drinkMenu.scrollLeft,
    pageY: window.scrollY, photo, mode: "", touch: event.pointerType === "touch",
  };
};
window.addEventListener("pointermove", event => {
  const gesture = menuGesture;
  if (gesture?.id !== event.pointerId) return;
  gesture.x = event.clientX;
  gesture.y = event.clientY;
  const dx = gesture.x - gesture.startX;
  const dy = gesture.y - gesture.startY;
  if (!gesture.mode) {
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 9) return;
    if (Math.abs(dx) >= Math.abs(dy)) {
      gesture.mode = "scroll";
      drinkMenu.classList.add("is-scrolling");
    } else if (dy > 0 && photoOrders.has(gesture.photo) && drinkMenu.classList.contains("can-order")) {
      gesture.mode = "order";
      gesture.selection = photoOrders.get(gesture.photo)();
      gesture.ghost = element("img", undefined, "drink-ghost");
      gesture.ghost.src = trayDrinkImage(gesture.selection.drink);
      gesture.ghost.alt = "";
      document.body.append(gesture.ghost);
      scrollDuringDrinkDrag();
    } else {
      gesture.mode = "page";
    }
    drinkMenu.setPointerCapture(event.pointerId);
  }
  if (gesture.mode === "scroll") drinkMenu.scrollLeft = gesture.scroll - dx;
  if (gesture.mode === "order") refreshDrinkDrag(gesture);
  if (gesture.mode === "page" && gesture.touch) window.scrollTo(0, gesture.pageY - dy);
});
function finishMenuGesture(event, released) {
  const gesture = menuGesture;
  if (gesture?.id !== event.pointerId) return;
  menuGesture = undefined;
  drinkMenu.classList.remove("is-scrolling");
  if (gesture.mode !== "order") return;
  cancelAnimationFrame(gesture.frame);
  gesture.ghost.remove();
  gesture.target?.classList.remove("over");
  if (!released) return;
  const target = trayTarget(event.clientX, event.clientY);
  if (!target) return;
  const { drink, shopId, round } = gesture.selection;
  const sameTray = target.closest("[data-tray-kind]").dataset.trayKind === trayKind(drink);
  const index = sameTray && target.dataset.slot !== undefined ? Number(target.dataset.slot) : undefined;
  addDrink(drink, shopId, round, index);
}
window.addEventListener("pointerup", event => finishMenuGesture(event, true));
window.addEventListener("pointercancel", event => finishMenuGesture(event, false));
drinkMenu.addEventListener("lostpointercapture", event => finishMenuGesture(event, false));
function receive(state, connected) {
  if (state.shopId !== order.shopId && shops.some(shop => shop.id === state.shopId)) {
    $("shop").value = state.shopId;
  }
  const now = performance.now();
  for (const [id, time] of trayArrivals) {
    if (state.round !== order.round || now - time >= 400) trayArrivals.delete(id);
  }
  if (state.round === order.round) {
    for (const [slot, item] of Object.entries(state.entries)) {
      if (order.entries[slot]?.id !== item.id) trayArrivals.set(item.id, now);
    }
  }
  order = state;
  online = connected;
  render();
}
function fail(error) {
  online = false;
  render();
  notice("Firebase: " + (error.code ?? error.message) + ". Xem hướng dẫn thiết lập hoặc mở chế độ thử.");
}

function renderPhotos(photos) {
  galleryPhotos = photos.slice(0, photoLimit);
  galleryReady = true;
  syncPhotoForm();
  $("gallery-status").textContent = photos.length ? "" : "Chưa có ảnh nào trong phòng.";
  $("gallery-more").hidden = photos.length <= photoLimit;
  $("gallery-items").replaceChildren(...galleryPhotos.map(photo => {
    const card = element("figure", undefined, "gallery-card");
    const open = element("button");
    open.type = "button";
    open.setAttribute("aria-label", photo.message ? "Xem ảnh: " + photo.message : "Xem ảnh chia sẻ");
    const image = element("img");
    image.loading = "lazy";
    image.src = photo.image;
    image.alt = "";
    open.append(image);
    open.onclick = () => {
      $("large-photo").src = photo.image;
      $("large-message").textContent = photo.message;
      $("large-message").hidden = !photo.message;
      $("photo-dialog").showModal();
    };
    card.append(open);
    if (photo.message) card.append(element("figcaption", photo.message));
    if (photo.id || demo) {
      const remove = element("button", "Xóa ảnh", "gallery-delete");
      remove.type = "button";
      remove.onclick = async () => {
        if (!await confirmAction("Xóa ảnh chung?", "Ảnh và lời nhắn sẽ biến mất khỏi Ảnh chung.", "Xóa ảnh")) return;
        remove.disabled = true;
        try {
          if (demo) {
            await navigator.locks.request(demoPhotosKey, () => {
              const photos = readDemoPhotos();
              const index = photos.findIndex(saved => photo.id ? saved.id === photo.id
                : !saved.id && saved.image === photo.image && saved.message === photo.message);
              if (index >= 0) {
                photos.splice(index, 1);
                localStorage.setItem(demoPhotosKey, JSON.stringify(photos));
              }
            });
            watchGallery();
          } else {
            await store.deletePhoto(photo.id);
          }
          notice("Đã xóa ảnh chung.");
        } catch {
          notice("Chưa xóa được ảnh. Hãy thử lại.", "error");
        } finally {
          remove.disabled = false;
        }
      };
      card.append(remove);
    }
    return card;
  }));
}

const readDemoPhotos = () => JSON.parse(localStorage.getItem(demoPhotosKey) ?? "[]");
function watchGallery() {
  stopPhotoListener?.();
  if (demo) {
    renderPhotos(readDemoPhotos());
    return;
  }
  stopPhotoListener = store.watchPhotos(photoLimit + 1, renderPhotos, error => {
    galleryReady = false;
    $("upload-photo").disabled = true;
    $("gallery-status").textContent = "Không tải được ảnh (" + error.code + "). Kiểm tra kết nối và rules Firestore.";
  });
}

async function preparePhoto(file) {
  let bitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error("Không đọc được ảnh này. Hãy chọn tệp ảnh khác.");
  }
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  try {
    for (const size of [1000, 800, 600, 400, 200]) {
      const scale = Math.min(1, size / Math.max(bitmap.width, bitmap.height));
      canvas.width = Math.max(1, Math.round(bitmap.width * scale));
      canvas.height = Math.max(1, Math.round(bitmap.height * scale));
      context.fillStyle = "#fff";
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const image = canvas.toDataURL("image/jpeg", .76);
      if (image.length <= 180000 && image.startsWith("data:image/jpeg;base64,")) return image;
    }
    throw new Error("Không thể thu nhỏ ảnh. Hãy chọn tệp ảnh khác.");
  } finally {
    bitmap.close();
  }
}

function syncPhotoForm() {
  $("upload-photo").disabled = !selectedPhoto || !galleryReady || postingPhoto;
  for (const id of ["photo-file", "paste-photo", "clear-photo"]) $(id).disabled = postingPhoto;
}

function selectPhoto(file) {
  if (postingPhoto) return;
  if (file && (!supportedPhotos.includes(file.type) || file.size > 15 * 1024 * 1024)) {
    $("paste-help").textContent = "Chọn ảnh JPG, PNG, WebP hoặc AVIF tối đa 15 MB.";
    return;
  }
  photoSelection++;
  selectedPhoto = file;
  $("photo-file").value = "";
  if (previewUrl) URL.revokeObjectURL(previewUrl);
  previewUrl = file ? URL.createObjectURL(file) : undefined;
  if (previewUrl) $("preview-image").src = previewUrl;
  else $("preview-image").removeAttribute("src");
  $("photo-preview").hidden = !file;
  $("paste-help").textContent = file ? "Ảnh đã sẵn sàng. Bạn có thể thêm lời nhắn rồi đăng." : pasteHelp;
  syncPhotoForm();
}

$("photo-file").onchange = () => {
  const file = $("photo-file").files[0];
  if (file) selectPhoto(file);
};
$("clear-photo").onclick = () => selectPhoto();
$("gallery").onpaste = event => {
  if (postingPhoto) return;
  const files = Array.from(event.clipboardData?.files ?? []);
  const item = Array.from(event.clipboardData?.items ?? [])
    .find(item => item.kind === "file" && item.type.startsWith("image/"));
  const image = files.find(file => file.type.startsWith("image/")) ?? item?.getAsFile();
  if (!image) return;
  event.preventDefault();
  selectPhoto(image);
};
$("paste-photo").onclick = async () => {
  const selection = ++photoSelection;
  try {
    const items = await navigator.clipboard.read();
    for (const item of items) {
      const type = item.types.find(type => supportedPhotos.includes(type));
      if (!type) continue;
      const image = await item.getType(type);
      if (selection === photoSelection && !postingPhoto) selectPhoto(image);
      return;
    }
    if (selection === photoSelection) $("paste-help").textContent = "Chưa tìm thấy ảnh đã sao chép. Hãy sao chép ảnh rồi thử lại.";
  } catch {
    if (selection === photoSelection) $("paste-help").textContent = "Nhấn Ctrl+V / ⌘V ngay tại đây để dán ảnh.";
  }
};

$("photo-form").onsubmit = async event => {
  event.preventDefault();
  const file = selectedPhoto;
  if (!file || postingPhoto || !galleryReady) return;
  postingPhoto = true;
  syncPhotoForm();
  const message = $("photo-message").value.trim();
  try {
    const photo = { image: await preparePhoto(file), message };
    if (demo) {
      await navigator.locks.request(demoPhotosKey, () => {
        const ownedPhoto = { ...photo, id: crypto.randomUUID(), uid: store.userId };
        localStorage.setItem(demoPhotosKey, JSON.stringify([ownedPhoto, ...readDemoPhotos()].slice(0, 20)));
      });
      watchGallery();
    } else {
      await store.postPhoto(photo);
    }
    $("photo-form").reset();
    postingPhoto = false;
    selectPhoto();
    notice("Đã đăng ảnh.");
  } catch (error) {
    notice(error.code ? "Chưa đăng được ảnh. Kiểm tra kết nối hoặc quyền Firebase." : error.message);
  } finally {
    postingPhoto = false;
    syncPhotoForm();
  }
};
$("gallery-more").onclick = () => {
  photoLimit += 12;
  watchGallery();
};
render();
if (demo) {
  const readDemo = () => JSON.parse(localStorage.getItem(demoKey) ?? "null") ?? initial;
  store = {
    userId: "demo",
    async update(change) {
      await navigator.locks.request(demoKey, () => {
        const next = change(readDemo());
        localStorage.setItem(demoKey, JSON.stringify(next));
        receive(next, true);
      });
    },
  };
  window.addEventListener("storage", event => {
    if (event.key === demoKey) receive(readDemo(), true);
    if (event.key === demoPhotosKey) watchGallery();
  });
  receive(readDemo(), true);
  watchGallery();
} else {
  try {
    store = await connect(initial, receive, fail);
    render();
    watchGallery();
  } catch (error) {
    fail(error);
    $("gallery-status").textContent = "Chưa kết nối được Firebase.";
  }
}
