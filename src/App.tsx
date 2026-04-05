import { motion } from 'motion/react';
import { Instagram, Mail, Sparkles, Image as ImageIcon, MessageSquare, Zap } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-orange-200">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="font-black text-xl tracking-tighter text-orange-600 flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            AI__PLAY
          </div>
          <div className="hidden md:flex gap-6 text-sm font-medium text-slate-600">
            <a href="#about" className="hover:text-orange-600 transition-colors">나는 누구인가</a>
            <a href="#services" className="hover:text-orange-600 transition-colors">제공하는 것들</a>
            <a href="#contact" className="hover:text-orange-600 transition-colors">연락처</a>
          </div>
          <a 
            href="https://instagram.com" 
            target="_blank" 
            rel="noreferrer"
            className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-full text-sm font-semibold hover:bg-slate-800 transition-colors"
          >
            <Instagram className="w-4 h-4" />
            <span className="hidden sm:inline">Instagram</span>
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-orange-100 via-transparent to-transparent opacity-60"></div>
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-orange-100 text-orange-700 text-sm font-bold tracking-wide mb-6">
              ✨ AI CREATOR
            </span>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
              AI 정보를 <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">놀이처럼</span><br />
              쉽고 재미있게!
            </h1>
            <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
              어렵고 복잡한 인공지능 기술, 이제 스트레스 받지 마세요. <br className="hidden md:block" />
              AI__PLAY와 함께라면 누구나 AI 마스터가 될 수 있습니다.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-amber-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-lg hover:shadow-orange-500/30 transition-all hover:-translate-y-1 w-full sm:w-auto"
              >
                <Instagram className="w-5 h-5" />
                인스타그램 구경하기
              </a>
              <a 
                href="#about" 
                className="flex items-center justify-center gap-2 bg-white text-slate-700 px-8 py-4 rounded-full text-lg font-bold border border-slate-200 hover:bg-slate-50 transition-colors w-full sm:w-auto"
              >
                더 알아보기
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2 relative"
            >
              <div className="aspect-square rounded-3xl overflow-hidden bg-orange-50 relative">
                <img 
                  src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop" 
                  alt="AI Creator" 
                  className="w-full h-full object-cover mix-blend-overlay opacity-80"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-orange-500/20 to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-xl">
                  <p className="font-bold text-xl text-slate-800 mb-1">AI__PLAY</p>
                  <p className="text-orange-600 font-medium">@ai__play</p>
                </div>
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-rose-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-orange-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="w-full md:w-1/2"
            >
              <h2 className="text-4xl font-black mb-6">나는 누구인가요?</h2>
              <div className="space-y-6 text-lg text-slate-600 leading-relaxed">
                <p>
                  안녕하세요! 저는 <strong>어려운 AI 기술을 장난감처럼 가지고 놀 수 있도록</strong> 도와주는 크리에이터, <span className="text-orange-600 font-bold">AI__PLAY</span>입니다.
                </p>
                <p>
                  매일 쏟아지는 새로운 AI 소식들에 피로감을 느끼시나요? 
                  전문 용어로 가득한 설명 대신, 우리 일상에 바로 적용할 수 있는 
                  쉽고 직관적인 활용법을 연구하고 공유합니다.
                </p>
                <ul className="space-y-3 mt-6">
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-slate-800">어려운 개념은 빼고 핵심만 쏙쏙</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-slate-800">따라하기만 하면 완성되는 실전 튜토리얼</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-orange-100 flex items-center justify-center text-orange-600 shrink-0">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <span className="font-medium text-slate-800">트렌드를 놓치지 않는 발빠른 정보</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-6 bg-slate-50">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black mb-4">어떤 것들을 알려주나요?</h2>
            <p className="text-xl text-slate-600">AI__PLAY 채널에서 만날 수 있는 흥미로운 콘텐츠들</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-orange-100 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center text-orange-500 mb-6 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">챗GPT 100% 활용법</h3>
              <p className="text-slate-600 leading-relaxed">
                단순한 질문을 넘어, 내 업무를 대신해주는 똑똑한 비서로 만드는 마법의 프롬프트 엔지니어링 비법을 공개합니다.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-orange-100 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-amber-50 flex items-center justify-center text-amber-500 mb-6 group-hover:scale-110 transition-transform">
                <ImageIcon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">AI 이미지 & 영상 제작</h3>
              <p className="text-slate-600 leading-relaxed">
                미드저니, 스테이블 디퓨전 등 텍스트만으로 상상 속 이미지를 현실로 만들어내는 놀라운 크리에이티브 툴을 소개합니다.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-xl hover:border-orange-100 transition-all group"
            >
              <div className="w-14 h-14 rounded-2xl bg-rose-50 flex items-center justify-center text-rose-500 mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold mb-3">최신 AI 툴 리뷰</h3>
              <p className="text-slate-600 leading-relaxed">
                하루가 다르게 쏟아지는 수많은 AI 서비스들 중, 진짜 유용하고 쓸모있는 툴만 엄선하여 직접 써보고 리뷰합니다.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-6 bg-white">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-orange-50 rounded-[3rem] p-12 md:p-20 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-orange-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-50 -translate-x-1/2 translate-y-1/2"></div>
            
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-black mb-6">함께 놀아볼까요?</h2>
              <p className="text-xl text-slate-600 mb-10">
                강연, 협업, 비즈니스 문의 등 재미있는 제안은 언제나 환영합니다.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a 
                  href="mailto:hello@aiplay.com" 
                  className="flex items-center justify-center gap-2 bg-white text-slate-800 px-8 py-4 rounded-full text-lg font-bold hover:shadow-md transition-all w-full sm:w-auto"
                >
                  <Mail className="w-5 h-5 text-orange-500" />
                  hello@aiplay.com
                </a>
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-slate-900 text-white px-8 py-4 rounded-full text-lg font-bold hover:bg-slate-800 transition-all w-full sm:w-auto"
                >
                  <Instagram className="w-5 h-5" />
                  DM 보내기
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-slate-400 text-sm bg-white border-t border-slate-100">
        <p>© {new Date().getFullYear()} AI__PLAY. All rights reserved.</p>
      </footer>
    </div>
  );
}

