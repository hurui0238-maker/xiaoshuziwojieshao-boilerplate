import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="container mx-auto px-4 py-16 sm:py-24">
        <main className="max-w-4xl mx-auto">
          {/* 头像和标题部分 */}
          <div className="text-center mb-16 opacity-0 animate-float-up" style={{ animationDelay: '0.1s' }}>
            <div className="relative w-40 h-40 mx-auto mb-8 group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-lg opacity-50 group-hover:opacity-75 transition-opacity duration-300 animate-glow-pulse"></div>
              <Image
                src="/avatar.jpg"
                alt="小树的AI笔记"
                width={160}
                height={160}
                className="relative rounded-full border-4 border-white dark:border-gray-700 shadow-2xl object-cover transition-transform duration-300 group-hover:scale-105"
                priority
              />
            </div>
            <h1 className="text-5xl sm:text-6xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-4 font-[var(--font-orbitron)] tracking-tight drop-shadow-[0_2px_4px_rgba(59,130,246,0.3)]">
              小树的AI笔记
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-medium font-[var(--font-space-mono)]">
              影响更多普通人勇敢表达自己
            </p>
          </div>

          {/* 个人简介卡片 */}
          <div
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 sm:p-12 mb-8 transform transition-all duration-300 border-2 border-transparent hover:border-blue-400 hover:shadow-[0_0_30px_rgba(59,130,246,0.6),0_0_60px_rgba(147,51,234,0.4)] opacity-0 animate-float-up"
            style={{ animationDelay: '0.3s' }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-6 flex items-center font-[var(--font-orbitron)]">
              <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mr-4"></span>
              关于我
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed mb-6 font-[var(--font-space-mono)]">
              你好！我是小树，一个热爱分享AI知识和技术的创作者。我致力于用简单易懂的方式，帮助更多普通人了解和使用AI技术，让每个人都能勇敢地表达自己的想法和创意。
            </p>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed font-[var(--font-space-mono)]">
              通过我的内容，我希望能够激励和帮助更多人拥抱AI时代，发现属于自己的声音。
            </p>
          </div>

          {/* 联系方式卡片 */}
          <div
            className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-3xl shadow-xl p-8 sm:p-12 mb-12 transition-all duration-300 border-2 border-transparent hover:border-purple-400 hover:shadow-[0_0_30px_rgba(147,51,234,0.6),0_0_60px_rgba(59,130,246,0.4)] opacity-0 animate-float-up"
            style={{ animationDelay: '0.5s' }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 dark:text-white mb-8 flex items-center font-[var(--font-orbitron)]">
              <span className="w-2 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full mr-4"></span>
              联系方式
            </h2>

            <div className="grid gap-6">
              {/* 邮箱 */}
              <div className="flex items-center p-4 rounded-xl bg-gradient-to-r from-blue-50 to-blue-100 dark:from-gray-700 dark:to-gray-600 hover:shadow-md transition-all duration-300 border-2 border-transparent hover:border-blue-300 hover:shadow-[0_0_15px_rgba(59,130,246,0.4)]">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-[var(--font-space-mono)]">邮箱</p>
                  <p className="text-gray-800 dark:text-white font-medium font-[var(--font-space-mono)]">——（可填写你的邮箱）</p>
                </div>
              </div>

              {/* 小红书/抖音 */}
              <div className="flex items-center p-4 rounded-xl bg-gradient-to-r from-pink-50 to-pink-100 dark:from-gray-700 dark:to-gray-600 hover:shadow-md transition-all duration-300 border-2 border-transparent hover:border-pink-300 hover:shadow-[0_0_15px_rgba(236,72,153,0.4)]">
                <div className="w-12 h-12 bg-pink-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-[var(--font-space-mono)]">小红书 / 抖音</p>
                  <p className="text-gray-800 dark:text-white font-medium font-[var(--font-space-mono)]">@小树的AI笔记</p>
                </div>
              </div>

              {/* 公众号 */}
              <div className="flex items-center p-4 rounded-xl bg-gradient-to-r from-green-50 to-green-100 dark:from-gray-700 dark:to-gray-600 hover:shadow-md transition-all duration-300 border-2 border-transparent hover:border-green-300 hover:shadow-[0_0_15px_rgba(34,197,94,0.4)]">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mr-4 flex-shrink-0 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400 font-[var(--font-space-mono)]">公众号</p>
                  <p className="text-gray-800 dark:text-white font-medium font-[var(--font-space-mono)]">小树AI拆解</p>
                </div>
              </div>
            </div>
          </div>

          {/* 底部标语按钮 */}
          <div className="text-center opacity-0 animate-float-up" style={{ animationDelay: '0.7s' }}>
            <button className="relative inline-block bg-gradient-to-r from-blue-500 via-purple-500 to-blue-500 text-white px-10 py-5 rounded-full shadow-lg font-bold text-lg font-[var(--font-orbitron)] tracking-wide overflow-hidden group cursor-pointer transition-all duration-300 hover:scale-105 bg-[length:200%_100%] hover:bg-right animate-glow-pulse">
              <span className="relative z-10 flex items-center gap-3">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                让我们一起，用AI改变世界！
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
            </button>
          </div>
        </main>
      </div>
    </div>
  );
}
