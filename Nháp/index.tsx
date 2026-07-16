import React from "react";

const miloGreen = "#256b41";
const miloLightGreen = "#16ba5b";
const miloYellow = "#d5b430";
const miloBg = "#fafbfa";
const miloText = "#222";

const productAssets = [
  {
    img: "https://www.nestlemilo.com.vn/sites/default/files/2024-04/MILO-bot-goi-1kg.png",
    name: "MILO BỘT GÓI 1KG",
    desc: "Tiết kiệm, phù hợp pha chế chuyên nghiệp hoặc gia đình."
  },
  {
    img: "https://www.nestlemilo.com.vn/sites/default/files/2024-04/MILO-bot-hu-nhua-400gr.png",
    name: "MILO BỘT HŨ NHỰA",
    desc: "Nguyên chất, tiện dụng, thơm ngon cho trẻ mỗi ngày."
  },
  {
    img: "https://www.nestlemilo.com.vn/sites/default/files/2024-04/MILO-hop-uong-lien.png",
    name: "MILO HỘP GIẤY",
    desc: "Giải pháp nhanh gọn tiện lợi mỗi ngày cho bé."
  },
];

const Header = () => (
  <header className="sticky top-0 z-30 w-full bg-[#256b41] shadow-lg shadow-black/10 border-b border-green-900/20 text-white backdrop-blur-sm">
    <div className="max-w-7xl mx-auto flex items-center justify-between px-3 md:px-8 h-20 relative">
      <a href="/" className="flex items-center gap-2 py-1">
        <img src="https://ext.same-assets.com/3834568128/3367481177.svg" alt="Milo logo" className="w-14" />
      </a>
      <nav className="gap-1 md:gap-6 text-xs md:text-base hidden md:flex h-full">
        <a href="#" className="px-2 py-2 rounded hover:bg-[#16ba5b]/10 duration-150 font-semibold">GIA ĐÌNH MILO</a>
        <a href="#" className="px-2 py-2 rounded hover:bg-[#16ba5b]/10 duration-150 font-semibold">DINH DƯỠNG</a>
        <a href="#" className="px-2 py-2 rounded hover:bg-[#16ba5b]/10 duration-150 font-semibold">CÔNG THỨC MILO</a>
        <a href="#" className="px-2 py-2 rounded hover:bg-[#16ba5b]/10 duration-150 font-semibold">NĂNG LƯỢNG</a>
        <a href="#" className="px-2 py-2 rounded hover:bg-[#16ba5b]/10 duration-150 font-semibold">SPORTIFY</a>
      </nav>
      <button className="rounded bg-[#d5b430] px-4 py-2 font-bold text-[#256b41] shadow hover:bg-yellow-400 duration-300">Mua Ngay</button>
      <button className="md:hidden px-3 py-2 focus:outline-none" aria-label="menu"><svg width="26" height="26" viewBox="0 0 20 20" fill="none"><rect y="3" width="20" height="2" rx="1" fill="#fff"/><rect y="9" width="20" height="2" rx="1" fill="#fff"/><rect y="15" width="20" height="2" rx="1" fill="#fff"/></svg></button>
    </div>
  </header>
);

const Hero = () => (
  <section className="w-full bg-gradient-to-br from-[#fafbfa] via-[#e7ffe6] to-[#fafbfa] pt-6 pb-8 md:py-12 border-b border-[#e2f2e7]">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center px-3 md:px-8 gap-10 md:gap-16">
      <div className="flex-shrink-0 relative min-w-[240px] drop-shadow-xl">
        <img alt="MILO hộp giấy 180ml" src="https://www.nestlemilo.com.vn/sites/default/files/2024-04/MILO-hop-uong-lien.png" className="w-60 h-auto mx-auto block rounded-xl border-4 border-[#d5b430]/10 bg-white relative z-10" />
      </div>
      <div className="flex-1 flex flex-col items-start">
        <h1 className="text-[2.6rem] sm:text-5xl md:text-[3.3rem] leading-tight font-black mb-2 relative">
          <span className="block text-5xl md:text-6xl font-black tracking-wider text-[#e1e1e1] drop-shadow outline-text absolute left-0 -top-8 opacity-60 select-none pointer-events-none w-full" style={{WebkitTextStroke:'1.5px #256b41'}}>
            MILO
          </span>
          <span className="relative z-10 block pt-10" style={{textShadow:'2px 2px 0 #16ba5b'}}>HỘP UỐNG LIỀN</span>
        </h1>
        <div className="flex flex-wrap gap-2 mb-4">
          <span className="bg-[#d5b430] px-3 py-1 text-green-900 text-xs font-bold rounded-full shadow ring-1 ring-inset ring-[#256b41]/30">BỔ SUNG NĂNG LƯỢNG</span>
          <span className="bg-[#16ba5b] px-3 py-1 text-white text-xs font-bold rounded-full shadow ring-1 ring-inset ring-[#256b41]/30">DÙNG NGAY</span>
        </div>
        <p className="mb-4 text-lg text-gray-700 max-w-xl drop-shadow">MILO hộp giấy uống liền 180ml được chứng minh khoa học bởi Viện Dinh Dưỡng, giúp trẻ bền bỉ suốt ngày dài. Vị ngon MILO đặc trưng, dạng hộp giấy tiện lợi, thích hợp dùng mọi lúc mọi nơi.</p>
        <button className="bg-[#d5b430] hover:bg-yellow-400 rounded-full px-7 py-2 font-bold text-[#256b41] shadow-lg transition-all">Mua ngay</button>
      </div>
    </div>
  </section>
);

const Ingredients = () => (
  <section className="relative bg-[#256b41] py-14 md:py-20 w-full overflow-hidden after:absolute after:w-full after:h-full after:inset-0 after:bg-green-950/20 after:blur-xl after:z-0">
    <div className="relative z-10 max-w-4xl mx-auto px-3 text-center">
      <h2 className="text-2xl md:text-4xl font-black text-white mb-2 tracking-wider drop-shadow" style={{textShadow:'2px 2px 0 #16ba5b'}}>3 THÀNH PHẦN TỰ NHIÊN <span className="block md:inline">CHÍNH</span></h2>
      <div className="mb-8 text-[#e1d79f] text-xl md:text-2xl tracking-widest font-extrabold drop-shadow">CỦA MILO</div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="flex flex-col items-center">
          <img src="https://ext.same-assets.com/3834568128/3156058304.svg" className="w-12 mb-3" alt="icon mầm lúa mạch" />
          <div className="text-lg font-bold text-[#16ba5b] mb-1">MẦM LÚA MẠCH NGUYÊN CÁM</div>
          <div className="text-white text-sm font-light">Cung cấp năng lượng bền bỉ, hỗ trợ vận động, học tập.</div>
        </div>
        <div className="flex flex-col items-center">
          <img src="https://ext.same-assets.com/3834568128/2288211918.svg" className="w-12 mb-3" alt="icon bột sữa" />
          <div className="text-lg font-bold text-[#f3e48f] mb-1">BỘT SỮA</div>
          <div className="text-white text-sm font-light">Bổ sung protein, vitamin, khoáng chất thiết yếu. Hương kem mịn đặc trưng.</div>
        </div>
        <div className="flex flex-col items-center">
          <img src="https://ext.same-assets.com/3834568128/2331982555.svg" className="w-12 mb-3" alt="icon bột cacao" />
          <div className="text-lg font-bold text-[#af9675] mb-1">BỘT CACAO</div>
          <div className="text-white text-sm font-light">Công nghệ rang men tiên tiến giữ trọn vị cacao tự nhiên, đậm đà hấp dẫn.</div>
        </div>
      </div>
      <button className="mt-10 bg-[#d5b430] hover:bg-yellow-400 text-[#256b41] px-7 py-2 rounded-full font-bold shadow-lg">Tìm hiểu thêm</button>
    </div>
  </section>
);

const DidYouKnow = () => (
  <section className="bg-[#16ba5b] py-10 px-3 w-full text-center flex flex-col items-center rounded-b-[3rem] md:rounded-b-[4.5rem] shadow-md mb-10">
    <div className="flex items-center justify-center gap-3 mb-2">
      <img src="https://ext.same-assets.com/3834568128/3601902397.svg" className="w-8 md:w-10" alt="icon đèn sáng" />
      <div className="text-white text-2xl md:text-3xl font-black tracking-tight">MẸ CÓ BIẾT?</div>
    </div>
    <div className="text-white mb-4 max-w-2xl text-base md:text-lg">
      Bữa sáng đủ chất giúp bé phát triển trí não và thể chất vượt trội; kĩ năng xã hội – giao tiếp cũng tốt hơn, con học tập hiệu quả.
    </div>
    <button className="bg-[#d5b430] hover:bg-yellow-400 text-[#256b41] font-bold px-7 py-2 rounded-full shadow-lg">Tìm hiểu thêm</button>
  </section>
);

const ProductCard = ({ img, name, desc }: { img: string; name: string; desc: string }) => (
  <div className="bg-white rounded-xl shadow-md border border-[#e1f2e7] p-5 flex flex-col items-center text-center hover:scale-[1.03] hover:shadow-lg transition min-h-[260px]">
    <img src={img} alt={name} className="max-w-[100px] h-auto mb-4 scale-110 drop-shadow" />
    <div className="font-bold mb-2 text-[#256b41] text-base uppercase tracking-wide leading-5">{name}</div>
    <div className="text-gray-600 text-sm md:text-xs">{desc}</div>
  </div>
);

const FeaturedProducts = () => (
  <section className="bg-[#fafbfa] py-12 px-3">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-xl md:text-2xl font-black text-center mb-2 tracking-widest outline-text" style={{WebkitTextStroke: '1.5px #16ba5b'}}>BÍ KÍP GIÚP CON <span className="text-[#256b41]">NĂNG ĐỘNG CẢ NGÀY</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mt-8">
        {productAssets.map((p) => (
          <ProductCard key={p.name} {...p} />
        ))}
      </div>
      <div className="text-center mt-6">
        <button className="text-[#16ba5b] underline font-semibold hover:text-[#256b41] text-base">Xem ngay</button>
      </div>
    </div>
  </section>
);

const TipsAndNews = () => (
  <section className="bg-white py-14 px-3">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-[2rem] font-black text-[#e1e1e1] text-center mb-1 tracking-wider outline-text" style={{WebkitTextStroke: '1.5px #256b41'}}>TUYỆT CHIÊU CẢI THIỆN CHIỀU CAO</h2>
      <div className="text-lg font-bold text-center mb-6 text-[#256b41] tracking-wide">CHO CON MẸ NÊN BIẾT!</div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <ProductCard img="https://www.nestlemilo.com.vn/sites/default/files/2024-04/ba-sang-7-ngay.jpg" name="Thực đơn bữa sáng trong 7 ngày cho trẻ" desc="Bữa sáng dinh dưỡng rất quan trọng giúp cung cấp năng lượng hoạt động cả ngày." />
        <ProductCard img="https://www.nestlemilo.com.vn/sites/default/files/2024-04/sua-lua-chon-ba-phu.jpg" name="Sữa là lựa chọn hoàn hảo cho bữa phụ cho bé tại trường" desc="Bổ sung năng lượng giúp trẻ học tập và vận động hiệu quả." />
      </div>
      <div className="text-center mt-6">
        <button className="text-[#16ba5b] underline font-semibold hover:text-[#256b41] text-base">Xem ngay</button>
      </div>
    </div>
  </section>
);

const FamilyProducts = () => (
  <section className="bg-[#fafbfa] py-12 px-3">
    <div className="max-w-6xl mx-auto">
      <h2 className="text-xl md:text-2xl font-black text-center mb-2 tracking-widest outline-text">THÀNH VIÊN <span className="text-[#256b41]">GIA ĐÌNH MILO</span></h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6 mt-8">
        {productAssets.map((p) => (
          <ProductCard key={p.name+"-family"} {...p} />
        ))}
      </div>
      <div className="text-center mt-6">
        <button className="text-[#16ba5b] underline font-semibold hover:text-[#256b41] text-base">Xem ngay</button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-[#256b41] text-white pt-10 pb-6 px-3 mt-10 text-xs md:text-sm border-t-4 border-[#16ba5b]/60">
    <div className="max-w-6xl mx-auto flex flex-col gap-8 md:flex-row md:justify-between md:items-start">
      <div>
        <img src="https://ext.same-assets.com/3834568128/3367481177.svg" className="w-24 mb-1" alt="Nestle Milo logo" />
        <div>Thành viên Gia đình Milo • Dinh dưỡng trong MILO • Công thức pha Milo ngon như ý • Năng động mỗi ngày • MILO SPORTIFY</div>
      </div>
      <div>
        <div className="mb-2">Câu chuyện MILO • TIN TỨC MỚI • CÂU HỎI THƯỜNG GẶP</div>
        <div>+84 123 456789 &nbsp;|&nbsp; milo@nestle.com.vn</div>
        <div className="flex gap-3 mt-2">
          <a href="https://www.facebook.com/milovietnam/" rel="noopener noreferrer" target="_blank"><img src="https://ext.same-assets.com/3834568128/3636338170.svg" alt="Facebook" className="w-6" /></a>
          <a href="https://www.youtube.com/channel/UCJ7zNfSPWv4GY8THKbxc36Q" rel="noopener noreferrer" target="_blank"><img src="https://ext.same-assets.com/3834568128/3601902397.svg" alt="YouTube" className="w-6" /></a>
          <a href="https://www.instagram.com/milo_vietnam/" rel="noopener noreferrer" target="_blank"><img src="https://ext.same-assets.com/3834568128/570473474.svg" alt="Instagram" className="w-6" /></a>
        </div>
      </div>
    </div>
    <div className="text-xs text-white/80 mt-7 border-t border-white/30 pt-4 leading-5 w-full">Copyright 2021 Nestlé. All rights reserved. Thực phẩm bổ sung của Nestlé Milo phù hợp quy chuẩn của Bộ Y tế Việt Nam.<br/>Công ty TNHH Nestlé Việt Nam, Số 7, đường 17A, Khu công nghiệp Biên Hòa 2, P. An Bình, TP. Biên Hòa, T. Đồng Nai.</div>
  </footer>
);

function App() {
  return (
    <div style={{ background: miloBg, color: miloText, fontFamily: 'Arial, Helvetica, sans-serif' }}>
      <Header />
      <Hero />
      <Ingredients />
      <DidYouKnow />
      <FeaturedProducts />
      <TipsAndNews />
      <FamilyProducts />
      <Footer />
    </div>
  );
}

export default App;
