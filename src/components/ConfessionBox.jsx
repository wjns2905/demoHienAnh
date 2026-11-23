import React, { useState, useEffect } from 'react';
import { sampleConfessions } from '../data/projectData';
import { HeartHandshake, Send, ShieldCheck, Heart, MessageCircle, CheckCircle2, UserX, Lock, Sparkles, Inbox } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function ConfessionBox() {
  const [confessions, setConfessions] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState('Tất cả');

  const [isAnonymous, setIsAnonymous] = useState(true);
  const [authorName, setAuthorName] = useState('');
  const [major, setMajor] = useState('NN&VH Anh');
  const [topic, setTopic] = useState('Áp lực học tập');
  const [content, setContent] = useState('');
  const [allowBroadcast, setAllowBroadcast] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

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
    if (!content.trim()) {
      setErrorMessage('Vui lòng nhập nội dung tâm sự trước khi gửi.');
      return;
    }
    if (content.trim().length < 10) {
      setErrorMessage('Nội dung quá ngắn (tối thiểu 10 ký tự) để chúng mình thấu hiểu bạn.');
      return;
    }
    setErrorMessage('');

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

    try {
      confetti({
        particleCount: 70,
        spread: 50,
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
    <section id="confession" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-xs font-semibold uppercase tracking-wider mb-3 border border-rose-200/80">
            <HeartHandshake className="w-3.5 h-3.5 text-brand-pink" />
            <span>Hòm thư an toàn (Safe Confession Box)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Nơi Trút Bỏ Muộn Phiền & Đồng Cảm
          </h2>
          <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
            Bạn đang chịu áp lực học tập, định hướng nghề nghiệp hay trăn trở trong mối quan hệ? Mọi chia sẻ của bạn được cam kết <strong className="text-brand-rose">bảo mật và ẩn danh 100%</strong>.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          
          {/* Confession Submission Form (Col 5) */}
          <div className="lg:col-span-5 bg-rose-50/40 border border-rose-100/90 rounded-3xl p-6 sm:p-8 shadow-minimal relative">
            
            <div className="flex items-center justify-between pb-4 border-b border-rose-100 mb-5">
              <div className="flex items-center gap-2">
                <Lock className="w-4 h-4 text-brand-pink" />
                <h3 className="text-sm font-bold text-slate-900">Gửi tâm tư đến ULIS Connect</h3>
              </div>
              <span className="flex items-center gap-1 text-[11px] font-semibold text-rose-800 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200/80">
                <ShieldCheck className="w-3 h-3 text-brand-pink" />
                Bảo mật 100%
              </span>
            </div>

            {isSubmitted && (
              <div className="mb-5 p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-900 text-xs flex items-start gap-3 animate-fadeIn">
                <CheckCircle2 className="w-4 h-4 text-brand-pink shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-bold">Gửi thư thành công!</strong>
                  Tâm sự của bạn đã được chuyển tới Hòm thư U-Podcast và xuất hiện trên Bức tường sẻ chia.
                </div>
              </div>
            )}

            {errorMessage && (
              <div className="mb-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs">
                {errorMessage}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Anonymous Toggle Pill */}
              <div className="p-3.5 rounded-2xl bg-white border border-rose-100 flex items-center justify-between shadow-minimal">
                <div className="flex items-center gap-2.5">
                  <UserX className="w-4 h-4 text-brand-pink" />
                  <div>
                    <span className="text-xs font-bold text-slate-800 block">Chế độ Ẩn Danh Hoàn Toàn</span>
                    <span className="text-[10px] text-slate-500">Bảo vệ tuyệt đối danh tính cá nhân</span>
                  </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={isAnonymous}
                    onChange={(e) => setIsAnonymous(e.target.checked)}
                    className="sr-only peer"
                  />
                  <div className="w-9 h-5 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-rose"></div>
                </label>
              </div>

              {!isAnonymous && (
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Họ tên hoặc Bút danh:</label>
                  <input
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="VD: Thu Hà, Tuấn Minh..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-rose-100 text-xs text-slate-800 focus:outline-none focus:border-brand-pink bg-white"
                  />
                </div>
              )}

              {/* Major Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Khoa / Ngành học:</label>
                <select
                  value={major}
                  onChange={(e) => setMajor(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rose-100 text-xs text-slate-800 focus:outline-none focus:border-brand-pink bg-white"
                >
                  <option value="NN&VH Anh">Khoa NN&VH Anh</option>
                  <option value="NN&VH Đức">Khoa NN&VH Đức</option>
                  <option value="NN&VH Nhật Bản">Khoa NN&VH Nhật Bản</option>
                  <option value="NN&VH Trung">Khoa NN&VH Trung</option>
                  <option value="NN&VH Hàn Quốc">Khoa NN&VH Hàn Quốc</option>
                  <option value="NN&VH Pháp">Khoa NN&VH Pháp</option>
                  <option value="NN&VH Nga">Khoa NN&VH Nga</option>
                  <option value="CNTT-TT">Lớp CNTT và Truyền thông</option>
                  <option value="Khác">Khoa khác</option>
                </select>
              </div>

              {/* Topic Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Chủ đề tâm sự:</label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-rose-100 text-xs text-slate-800 focus:outline-none focus:border-brand-pink bg-white"
                >
                  <option value="Áp lực học tập">Áp lực học tập & Thi cử</option>
                  <option value="Định hướng tương lai">Định hướng tương lai & Việc làm sớm</option>
                  <option value="Tình bạn & Mối quan hệ">Tình bạn & Các mối quan hệ</option>
                  <option value="Cảm xúc bản thân">Cảm xúc bản thân & Peer pressure</option>
                  <option value="Tài chính sinh viên">Tài chính sinh viên & Cuộc sống trọ</option>
                </select>
              </div>

              {/* Textarea */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold text-slate-700">Nội dung chia sẻ:</label>
                  <span className={`text-[10px] font-mono ${content.length > 500 ? 'text-brand-rose font-bold' : 'text-slate-400'}`}>
                    {content.length} ký tự
                  </span>
                </div>
                <textarea
                  rows={5}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Hãy viết ra tất cả những điều đang khiến bạn bận lòng, hoang mang hay mệt mỏi. Không ai phán xét bạn ở đây..."
                  required
                  className="w-full px-3.5 py-2.5 rounded-2xl border border-rose-100 text-xs text-slate-800 focus:outline-none focus:border-brand-pink bg-white leading-relaxed resize-none shadow-minimal"
                />
              </div>

              {/* Consent */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="consent"
                  checked={allowBroadcast}
                  onChange={(e) => setAllowBroadcast(e.target.checked)}
                  className="mt-0.5 rounded border-rose-300 text-brand-rose focus:ring-brand-pink"
                />
                <label htmlFor="consent" className="text-[11px] text-slate-500 leading-tight">
                  Đồng ý để nhóm biên tập đọc câu chuyện ẩn danh của bạn trên số Podcast tới để lan tỏa sự đồng cảm.
                </label>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 px-4 rounded-full text-xs font-bold text-white bg-gradient-to-r from-brand-rose via-brand-pink to-brand-blush hover:opacity-95 shadow-clean flex items-center justify-center gap-2 active:scale-98 transition-all"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Gửi tâm sự an toàn</span>
              </button>

            </form>

          </div>

          {/* Wall of Voices (Col 7) */}
          <div className="lg:col-span-7 space-y-4">
            
            <div className="flex items-center justify-between pb-3 border-b border-rose-100">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-800 uppercase tracking-wider font-mono">
                <MessageCircle className="w-4 h-4 text-brand-pink" />
                <span>BỨC TƯỜNG SẺ CHIA ({filteredConfessions.length})</span>
              </div>
            </div>

            {/* Topic Filter Pills */}
            <div className="flex flex-wrap gap-1.5 pb-1">
              {topicsList.map((t) => (
                <button
                  key={t}
                  onClick={() => setSelectedTopic(t)}
                  className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    selectedTopic === t
                      ? 'bg-gradient-to-r from-brand-rose to-brand-pink text-white shadow-minimal'
                      : 'bg-rose-50/70 text-slate-600 hover:bg-rose-100/60 border border-rose-100/70'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* Confession Cards / Empty State */}
            {filteredConfessions.length === 0 ? (
              <div className="p-8 rounded-2xl bg-white border border-rose-100 text-center space-y-2">
                <div className="w-12 h-12 rounded-full bg-rose-50 text-brand-pink flex items-center justify-center mx-auto text-xl">
                  💌
                </div>
                <h4 className="text-xs font-bold text-slate-800">Chưa có tâm sự nào thuộc chủ đề này</h4>
                <p className="text-[11px] text-slate-500">Hãy là người đầu tiên giãi bày và nhận sự sẻ chia từ cộng đồng sinh viên ULIS!</p>
              </div>
            ) : (
              <div className="space-y-3.5 max-h-[620px] overflow-y-auto pr-1">
                {filteredConfessions.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl bg-white border border-rose-100/90 p-5 shadow-minimal hover:shadow-clean transition-all space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-rose-50 text-brand-rose flex items-center justify-center text-xs">
                          ✍️
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-slate-900">{item.author}</h4>
                          <span className="text-[10px] text-slate-400 font-mono">{item.date}</span>
                        </div>
                      </div>

                      <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-800 border border-rose-200/70 uppercase tracking-wider">
                        {item.topic}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic bg-rose-50/30 p-3.5 rounded-xl border border-rose-100/60">
                      "{item.content}"
                    </p>

                    {item.reply && (
                      <div className="p-3 rounded-xl bg-rose-50/70 border border-rose-200/70 text-xs text-brand-berry flex items-start gap-2.5">
                        <Sparkles className="w-3.5 h-3.5 text-brand-pink shrink-0 mt-0.5" />
                        <div className="leading-relaxed">
                          <strong className="font-semibold block text-[11px] text-brand-rose">
                            Phản hồi từ U-Podcast & Cố vấn UPC:
                          </strong>
                          {item.reply}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-end pt-1">
                      <button
                        onClick={() => handleLike(item.id)}
                        className="inline-flex items-center gap-1.5 text-xs text-slate-500 hover:text-rose-600 transition-colors px-2 py-1 rounded-lg hover:bg-rose-50 active:scale-95"
                      >
                        <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                        <span className="font-mono text-xs">{item.likes} bạn đồng cảm</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
