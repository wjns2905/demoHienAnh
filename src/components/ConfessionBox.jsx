import React, { useState } from 'react';
import { sampleConfessions } from '../data/projectData';
import { HeartHandshake, Send, ShieldCheck, Heart, MessageCircle, Sparkles, Filter, CheckCircle2, Quote, User, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ConfessionBox() {
  const [confessions, setConfessions] = useState(sampleConfessions);
  const [formData, setFormData] = useState({
    faculty: 'Khoa NN&VH Anh',
    topic: 'Áp lực học tập & Thi cử',
    content: '',
    isAnonymous: true,
    consentShare: true
  });
  const [activeCategory, setActiveCategory] = useState('all');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [likedConfessions, setLikedConfessions] = useState({});
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // VOXEN Testimonials
  const testimonials = [
    {
      name: "Minh Thư",
      role: "Sinh viên K57 - Khoa NN&VH Anh",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
      quote: "Lắng nghe tập 01 về Tân sinh viên giúp mình nhận ra cảm giác lạc lõng tuần đầu đại học là hoàn toàn bình thường. Không gian ấm áp của ULIS Connect đã trở thành nơi trú ẩn tinh thần của mình sau những giờ học căng thẳng."
    },
    {
      name: "Đức Trọng",
      role: "Sinh viên K56 - Khoa NN&VH Đức",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
      quote: "Tập Podcast 02 phân tích bẫy so sánh trên mạng xã hội cực kỳ thuyết phục và khoa học. Mình đã học được cách định vị giá trị của riêng mình mà không cần phải chạy đua điểm số mù quáng."
    },
    {
      name: "Hải Yến",
      role: "Sinh viên K55 - Khoa NN&VH Nhật Bản",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
      quote: "Những lời khuyên về ma trận ưu tiên và cân bằng việc làm thêm trong tập 04 như một chiếc phao cứu sinh cho mình giữa mùa thi cử và deadline công ty dồn dập."
    },
    {
      name: "ThS. Nguyễn Hoàng Nam",
      role: "Cố vấn học tập - Khoa Tâm lý",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
      quote: "Một đề án sinh viên xuất sắc! Sự kết hợp giữa công nghệ truyền thông hiện đại và tư vấn tâm lý học đường đã mở ra kênh kết nối thực chất, thấu cảm và chuyên nghiệp."
    },
    {
      name: "Thảo Vy",
      role: "Sinh viên K58 - Khoa NN&VH Trung",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
      quote: "Hòm thư tâm sự ẩn danh kết nối trực tiếp với các số phát sóng tạo cảm giác an toàn tuyệt đối. Mình thấy tiếng nói của mình được lắng nghe và tôn trọng."
    }
  ];

  const handleLike = (id) => {
    setLikedConfessions(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
    setConfessions(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          likes: likedConfessions[id] ? item.likes - 1 : item.likes + 1
        };
      }
      return item;
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.content.trim()) return;

    const newConfession = {
      id: `cf-${Date.now()}`,
      author: formData.isAnonymous ? `Sinh viên ẩn danh (${formData.faculty})` : `Bạn sinh viên (${formData.faculty})`,
      date: 'Vừa xong',
      topic: formData.topic,
      content: formData.content,
      reply: 'Cảm ơn bạn đã can đảm chia sẻ. Ban biên tập U-Podcast và cố vấn tâm lý UPC đã ghi nhận câu chuyện của bạn để chuẩn bị cho các số phát sóng tiếp theo!',
      likes: 1
    };

    setConfessions([newConfession, ...confessions]);
    setIsSubmitted(true);
    setFormData({
      ...formData,
      content: ''
    });

    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (err) {}

    setTimeout(() => setIsSubmitted(false), 5000);
  };

  const filteredConfessions = activeCategory === 'all' 
    ? confessions 
    : confessions.filter(c => c.topic.toLowerCase().includes(activeCategory.toLowerCase()));

  return (
    <section id="confession" className="py-24 bg-gradient-to-b from-[#FFFFFF] via-[#FFF5F8] to-[#FFFFFF] relative overflow-hidden border-t border-rose-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* ========================================================================= */}
        {/* VOXEN SIGNATURE: "HEAR FROM OUR AUDIENCE" (Testimonial Architecture)      */}
        {/* ========================================================================= */}
        <div className="mb-24 pb-16 border-b border-rose-200/60">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold text-rose-600 uppercase tracking-widest block mb-2">
              ✦ TESTIMONIALS
            </span>
            <h2 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-slate-900 uppercase">
              HEAR FROM OUR AUDIENCE
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-3 font-sans">
              Cảm nhận và phản hồi thực tế từ các thính giả sinh viên và giảng viên đồng hành cùng ULIS Connect.
            </p>
          </div>

          {/* VOXEN Split Testimonial Layout (Photo Left + Big Quote Right) in White-Pink */}
          <div className="rounded-3xl p-6 sm:p-10 border border-rose-200/80 bg-white shadow-elevated grid md:grid-cols-12 gap-8 items-center">
            
            {/* Listener Photo (Col 5) */}
            <div className="md:col-span-5 relative rounded-2xl overflow-hidden aspect-square max-h-[380px] bg-rose-50 border border-rose-100">
              <img 
                src={testimonials[activeTestimonial].avatar} 
                alt={testimonials[activeTestimonial].name} 
                className="w-full h-full object-cover transition-all duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-5">
                <h4 className="font-heading font-bold text-lg text-white uppercase tracking-tight">
                  {testimonials[activeTestimonial].name}
                </h4>
                <p className="text-xs font-mono text-rose-200 font-semibold">
                  {testimonials[activeTestimonial].role}
                </p>
              </div>
            </div>

            {/* Quote Details (Col 7) */}
            <div className="md:col-span-7 space-y-6">
              <Quote className="w-12 h-12 text-rose-400/40" />

              <blockquote className="font-heading text-lg sm:text-2xl font-medium text-slate-900 leading-relaxed tracking-tight">
                “{testimonials[activeTestimonial].quote}”
              </blockquote>

              <div className="pt-4 border-t border-rose-100 flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs font-mono text-slate-500">
                  <span className="text-rose-600 font-bold">{activeTestimonial + 1}</span> / {testimonials.length}
                </div>

                {/* Avatar Switcher */}
                <div className="flex items-center gap-2">
                  {testimonials.map((t, idx) => (
                    <button
                      key={idx}
                      onClick={() => setActiveTestimonial(idx)}
                      className={`w-9 h-9 rounded-full overflow-hidden border-2 transition-all ${
                        activeTestimonial === idx 
                          ? 'border-rose-500 scale-110 shadow-pink-glow' 
                          : 'border-slate-200 opacity-60 hover:opacity-100'
                      }`}
                      title={t.name}
                    >
                      <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ========================================================================= */}
        {/* CONFESSION BOX & WALL OF VOICES (Student Safe Space)                      */}
        {/* ========================================================================= */}
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Form (Col 5) */}
          <div className="lg:col-span-5 rounded-3xl p-6 sm:p-8 border border-rose-200/80 bg-white shadow-clean">
            
            <div className="flex items-center justify-between pb-4 border-b border-rose-100 mb-6">
              <div className="flex items-center gap-2.5">
                <HeartHandshake className="w-5 h-5 text-rose-500" />
                <h3 className="font-heading font-bold text-base text-slate-900 uppercase tracking-tight">
                  Gửi Tâm Sự Ẩn Danh
                </h3>
              </div>
              <span className="text-[10px] font-mono text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full flex items-center gap-1 font-semibold">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                BẢO MẬT 100%
              </span>
            </div>

            {isSubmitted ? (
              <div className="p-6 rounded-2xl bg-rose-50 border border-rose-200 text-center space-y-3 animate-fadeIn">
                <Sparkles className="w-8 h-8 text-rose-500 mx-auto" />
                <h4 className="font-heading font-bold text-base text-slate-900 uppercase">Tâm sự đã được gửi an toàn!</h4>
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Cảm ơn bạn đã tin tưởng chia sẻ cùng ULIS Connect. Câu chuyện của bạn sẽ được bảo mật tuyệt đối và xuất hiện trên Bức tường sẻ chia.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                
                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1">
                    Khoa / Khóa học của bạn
                  </label>
                  <select
                    value={formData.faculty}
                    onChange={(e) => setFormData({ ...formData, faculty: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white focus:outline-none"
                  >
                    <option value="Khoa NN&VH Anh">Khoa NN&VH Anh</option>
                    <option value="Khoa NN&VH Trung Quốc">Khoa NN&VH Trung Quốc</option>
                    <option value="Khoa NN&VH Nhật Bản">Khoa NN&VH Nhật Bản</option>
                    <option value="Khoa NN&VH Hàn Quốc">Khoa NN&VH Hàn Quốc</option>
                    <option value="Khoa NN&VH Đức">Khoa NN&VH Đức</option>
                    <option value="Khoa NN&VH Pháp">Khoa NN&VH Pháp</option>
                    <option value="Khoa NN&VH Nga">Khoa NN&VH Nga</option>
                    <option value="Bộ môn NN&VH Ả Rập">Bộ môn NN&VH Ả Rập</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1">
                    Chủ đề tâm sự
                  </label>
                  <select
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white focus:outline-none"
                  >
                    <option value="Áp lực học tập & Thi cử">Áp lực học tập & Thi cử</option>
                    <option value="Định hướng tương lai & Việc làm">Định hướng tương lai & Việc làm</option>
                    <option value="Tình bạn & Các mối quan hệ">Tình bạn & Các mối quan hệ</option>
                    <option value="Cảm xúc cá nhân & Trầm lắng">Cảm xúc cá nhân & Trầm lắng</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono font-semibold text-slate-700 mb-1">
                    Nội dung chia sẻ *
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Hãy viết ra tất cả những điều đang khiến bạn bận lòng..."
                    value={formData.content}
                    onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs focus:border-rose-500 focus:bg-white focus:outline-none resize-none font-sans"
                  />
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="anon-check"
                    checked={formData.isAnonymous}
                    onChange={(e) => setFormData({ ...formData, isAnonymous: e.target.checked })}
                    className="rounded accent-rose-500 cursor-pointer"
                  />
                  <label htmlFor="anon-check" className="text-xs text-slate-600 cursor-pointer font-sans">
                    Giữ danh tính ẩn danh hoàn toàn
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-full text-xs font-bold text-white bg-gradient-to-r from-rose-500 via-pink-500 to-rose-400 hover:opacity-95 transition-all shadow-pink-glow uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Gửi tâm sự an toàn</span>
                </button>
              </form>
            )}

          </div>

          {/* Right: Wall of Voices (Col 7) */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-rose-100">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-rose-500" />
                <h3 className="font-heading font-bold text-base text-slate-900 uppercase tracking-tight">
                  Bức Tường Sẻ Chia ({confessions.length})
                </h3>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                {['all', 'học tập', 'tương lai', 'quan hệ'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3 py-1 rounded-full uppercase transition-all font-semibold ${
                      activeCategory === cat
                        ? 'bg-rose-500 text-white shadow-xs'
                        : 'bg-rose-50 text-rose-800 hover:bg-rose-100 hover:text-rose-950 border border-rose-100'
                    }`}
                  >
                    {cat === 'all' ? 'Tất cả' : cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Confession Cards */}
            <div className="space-y-4 max-h-[560px] overflow-y-auto pr-1">
              {filteredConfessions.map((cf) => (
                <div key={cf.id} className="p-5 rounded-2xl border border-rose-100 bg-white shadow-minimal hover:shadow-clean hover:border-rose-300 transition-all space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono text-rose-700 font-bold text-[10px] uppercase tracking-wider bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                      {cf.topic}
                    </span>
                    <span className="text-slate-400 font-mono text-[11px]">{cf.date}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed font-sans italic">
                    "{cf.content}"
                  </p>

                  <div className="p-3.5 rounded-xl bg-rose-50/60 border border-rose-100 text-xs space-y-1">
                    <span className="font-mono text-[10px] text-rose-700 font-bold block uppercase">
                      ✦ Phản hồi từ U-Podcast & Cố vấn UPC:
                    </span>
                    <p className="text-slate-600 font-sans leading-relaxed text-[11px]">
                      {cf.reply}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-rose-100/70 text-xs">
                    <span className="text-slate-500 font-mono text-[11px] font-medium">{cf.author}</span>
                    <button
                      onClick={() => handleLike(cf.id)}
                      className={`inline-flex items-center gap-1.5 text-xs font-mono transition-colors ${
                        likedConfessions[cf.id] ? 'text-rose-600 font-bold' : 'text-slate-500 hover:text-rose-600'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${likedConfessions[cf.id] ? 'fill-rose-500 text-rose-500' : ''}`} />
                      <span>{cf.likes}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
