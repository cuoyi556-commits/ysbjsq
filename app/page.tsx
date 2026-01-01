import Link from 'next/link'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 头部 */}
      <header className="bg-primary-900 text-white py-8 shadow-lg">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl font-bold text-center">五险一金计算器</h1>
          <p className="text-center text-primary-200 mt-2">企业社保公积金计算工具</p>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          {/* 说明文字 */}
          <div className="text-center mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">欢迎使用</h2>
            <p className="text-gray-600">
              请选择您需要的功能模块，开始进行社保公积金计算
            </p>
          </div>

          {/* 功能卡片 */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* 数据上传卡片 */}
            <Link href="/upload" className="group">
              <div className="card p-8 h-full cursor-pointer hover:-translate-y-1 transition-transform duration-200">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                    <svg
                      className="w-8 h-8 text-primary-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">数据上传</h3>
                  <p className="text-gray-600">
                    上传城市标准和员工工资数据，为计算做准备
                  </p>
                  <div className="mt-4 text-primary-700 font-medium group-hover:text-primary-800">
                    点击进入 →
                  </div>
                </div>
              </div>
            </Link>

            {/* 结果查询卡片 */}
            <Link href="/results" className="group">
              <div className="card p-8 h-full cursor-pointer hover:-translate-y-1 transition-transform duration-200">
                <div className="flex flex-col items-center text-center">
                  <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mb-4 group-hover:bg-primary-200 transition-colors">
                    <svg
                      className="w-8 h-8 text-primary-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">结果查询</h3>
                  <p className="text-gray-600">
                    查看已计算完成的社保公积金缴纳结果
                  </p>
                  <div className="mt-4 text-primary-700 font-medium group-hover:text-primary-800">
                    点击进入 →
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-gray-800 text-gray-400 py-6 mt-16">
        <div className="container mx-auto px-4 text-center">
          <p>五险一金计算器 © 2024</p>
        </div>
      </footer>
    </div>
  )
}
