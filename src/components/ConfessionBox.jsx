import React, { useState, useEffect } from 'react';
import { sampleConfessions } from '../data/projectData';
import { HeartHandshake, Send, ShieldCheck, Heart, MessageCircle, Filter, CheckCircle2, Sparkles, UserX, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ConfessionBox() {
  const [confessions, setConfessions] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState('Tất cả');

  // Form states
  const [isAnonymous, setIsAnonymous] = useState(true);
  const [authorName, setAuthorName] = useState('');
  const [major, setMajor] = useState('NN&VH Anh');
  const [topic, setTopic] = useState('Áp lực học tập');
  const [content, setContent] = useState('');
  const [allowBroadcast, setAllowBroadcast] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Load confessions from localStorage or default samples
  useEffect(() => {
    const saved = localStorage.getItem('ulis_connect_confessions');
    if (saved) {
      try {
        setConfessions(JSON.parse(saved));
      } catch (e) {
        setConfessions(sampleConfessions);
      }
    } else {
      setConfessions(sampleConfessions);
    }
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    const newConfession = {
      id: `cf-${Date.now()}`,
      author: isAnonymous 
        ? `Sinh viên ẩn danh (${major || 'Khoa giấu tên'})` 
        : `${authorName.trim() || 'Sinh viên'} (${major})`,
      date: new Date().toLocaleDateString('vi-VN'),
      topic: topic,
      content: content.trim(),
      reply: "Cảm ơn bạn đã can đảm trải lòng cùng ULIS Connect. Nhóm 14 và các thầy cô tư vấn tâm lý UPC đã ghi nhận tâm tư của bạn và sẽ đồng hành cùng bạn trong các số podcast sắp tới!",
      likes: 1
    };

    const updated = [newConfession, ...confessions];
    setConfessions(updated);
    localStorage.setItem('ulis_connect_confessions', JSON.stringify(updated));

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 }
      });
    } catch (err) {}

    setIsSubmitted(true);
    setContent('');
    setTimeout(() => {
      setIsSubmitted(false);
    }, 5000);
  };

  const handleLike = (id) => {
    const updated = confessions.map(c => {
      if (c.id === id) {
        return { ...c, likes: c.likes + 1 };
      }
      return c;
    });
    setConfessions(updated);
    localStorage.setItem('ulis_connect_confessions', JSON.stringify(updated));
  };

  const topicsList = [
    'Tất cả',
    'Áp lực học tập',
    'Định hướng tương lai',
    'Tình bạn & Mối quan hệ',
    'Cảm xúc bản thân',
    'Tài chính sinh viên'
  ];

  const filteredConfessions = selectedTopic === 'Tất cả'
    ? confessions
    : confessions.filter(c => c.topic === selectedTopic);

  return (
    <section id="confession" className="py-20 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-3 border border-rose-200">
            <HeartHandshake className="w-3.5 h-3.5 text-rose-500" />
            <span>Hòm Thư Tâm Sự Trực Tuyến (Online Safe Box)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-brand-dark tracking-tight">
            Nơi Trút Bỏ Muộn Phiền - Bảo Mật & Đồng Cảm
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Bạn đang chịu áp lực học tập, băn khoăn về định hướng hay trăn trở trong các mối quan hệ? Hãy gửi tâm sự về cho U-Podcast. Mọi thông tin của bạn được cam kết <strong>bảo mật và ẩn danh 100%</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Confession Submission Form (Col 5) */}
          <div className="lg:col-span-5 bg-[#F8FBFC] border border-teal-100 rounded-3xl p-6 sm:p-8 shadow-lg relative">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-200 mb-6">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-brand-teal" />
                <h3 className="text-base font-bold text-brand-dark">Gửi tâm tư đến ULIS Connect</h3>
              </div>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                <ShieldCheck className="w-3 h-3" />
                An toàn 100%
              </span>
            </div>

            {isSubmitted && (
              <div className="mb-6 p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-start gap-3 animate-fadeIn">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold">Gửi thư thành công!</strong>
                  Tâm sự của bạn đã được chuyển tới Hòm thư U-Podcast và xuất hiện trên Bức tường sẻ chia. Cảm ơn bạn vì đã tin tưởng!
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Anonymous Toggle */}
              <div className="p-3.5 rounded-2xl bg-white border border-slate-200 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <UserX className="w-4 h-4 text-brand-teal" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Chế độ Ẩn Danh Hoàn Toàn</span>
                    <span className="text-[11px] text-slate-500">Giấu tên và thông tin cá nhân của bạn</span>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-10 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-teal"></div>
                </label>
              </div>

              {/* Author name (if not anonymous) */}
              {!isAnonymous && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Họ tên hoặc Bút danh của bạn:</label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="VD: Thu Hà, Tuấn Minh..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal bg-white"
                  />
                </div>
              )}

              {/* Major Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Ngành học / Khoa tại ULIS:</label>
                <select
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                >
                  <option value="NN&VH Anh">Khoa NN&VH Anh</option>
                  <option value="NN&VH Đức">Khoa NN&VH Đức</option>
                  <option value="NN&VH Nhật Bản">Khoa NN&VH Nhật Bản</option>
                  <option value="NN&VH Trung">Khoa NN&VH Trung</option>
                  <option value="NN&VH Hàn Quốc">Khoa NN&VH Hàn Quốc</option>
                  <option value="NN&VH Pháp">Khoa NN&VH Pháp</option>
                  <option value="NN&VH Nga">Khoa NN&VH Nga</option>
                  <option value="CNTT-TT">Lớp CNTT và Truyền thông</option>
                  <option value="Khác">Khoa / Chương trình khác</option>
                </select>
              </div>

              {/* Topic */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Chủ đề tâm sự:</label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal bg-white"
                >
                  <option value="Áp lực học tập">Áp lực học tập & Thi cử</option>
                  <option value="Định hướng tương lai">Định hướng tương lai & Đi làm sớm</option>
                  <option value="Tình bạn & Mối quan hệ">Tình bạn & Các mối quan hệ</option>
                  <option value="Cảm xúc bản thân">Cảm xúc bản thân & Áp lực đồng trang lứa</option>
                  <option value="Tài chính sinh viên">Tài chính sinh viên & Đời sống xa nhà</option>
                </select>
              </div>

              {/* Content Textarea */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700">Nội dung chia sẻ:</label>
                  <span className="text-[10px] text-slate-400">{content.length} ký tự</span>
                </div>
                <textarea
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Hãy viết ra tất cả những điều đang khiến bạn bận lòng, hoang mang hay mệt mỏi. Không ai phán xét bạn ở đây..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-xs text-slate-800 focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal bg-white leading-relaxed resize-none"
                />
              </div>

              {/* Broadcast consent */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="consent"
                  checked={allowBroadcast}
                  onChange={(e) => setAllowBroadcast(e.target.checked)}
                  className="mt-0.5 rounded border-slate-300 text-brand-teal focus:ring-brand-teal"
                />
                <label htmlFor="consent" className="text-[11px] text-slate-500 leading-tight">
                  Đồng ý để nhóm biên tập đọc câu chuyện ẩn danh của bạn trên số Podcast tới để lan tỏa sự đồng cảm đến các bạn sinh viên khác.
                </label>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-brand-dark to-brand-teal hover:opacity-95 shadow-md flex items-center justify-center gap-2 active:scale-98 transition-all"
              >
                <Send className="w-4 h-4" />
                <span>Gửi tâm sự vào hòm thư an toàn</span>
              </button>

            </form>

          </div>

          {/* Wall of Voices / Display of confessions (Col 7) */}
          <div className="lg:col-span-7 space-y-5">
            
            {/* Filter tags */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wider">
                <MessageCircle className="w-4 h-4 text-brand-teal" />
                <span>Bức Tường Sẻ Chia ({filteredConfessions.length} Lời nhắn)</span>
              </div>
            </div>

            {/* Filter pills */}
            <div className="flex flex-wrap gap-1.5 pb-2">
              {topicsList.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTopic(t)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                    selectedTopic === t
                      ? 'bg-brand-dark text-white font-semibold shadow-sm'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Confession Cards list */}
            <div className="space-y-4 max-h-[620px] overflow-y-auto pr-1">
              {filteredConfessions.map((item) => (
                <div
                  key={item.id}
                  className="rounded-2xl bg-white border border-slate-200/90 p-5 shadow-sm hover:shadow-md transition-all space-y-3.5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded-full bg-teal-100 text-brand-teal font-bold flex items-center justify-center text-xs">
                        ✍️
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-slate-900">{item.author}</h4>
                        <span className="text-[10px] text-slate-400">{item.date}</span>
                      </div>
                    </div>

                    <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-teal-50 text-brand-teal border border-teal-200">
                      {item.topic}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic bg-slate-50/70 p-3.5 rounded-xl border border-slate-100">
                    "{item.content}"
                  </p>

                  {/* Team / Counselor Reply */}
                  {item.reply && (
                    <div className="p-3 rounded-xl bg-teal-50/70 border border-teal-200/60 text-xs text-brand-dark flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-brand-teal shrink-0 mt-0.5" />
                      <div className="leading-relaxed">
                        <strong className="font-semibold block text-[11px] text-brand-teal">
                          Phản hồi từ U-Podcast & Cố vấn UPC:
                        </strong>
                        {item.reply}
                      </div>
                    </div>
                  )}

                  {/* Like Button */}
                  <div className="flex items-center justify-end pt-1">
                    <button
                      onClick={() => handleLike(item.id)}
                      className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-rose-600 transition-colors px-2 py-1 rounded-lg hover:bg-rose-50"
                    >
                      <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                      <span>{item.likes} bạn cùng đồng cảm</span>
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
