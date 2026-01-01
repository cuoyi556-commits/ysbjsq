'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase, type Result } from '@/lib/supabase'

export default function ResultsPage() {
  const [results, setResults] = useState<Result[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchResults()
  }, [])

  const fetchResults = async () => {
    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('results')
        .select('*')
        .order('employee_name')

      if (error) {
        setError('获取结果失败: ' + error.message)
      } else {
        setResults(data || [])
      }
    } catch (err) {
      setError('获取结果过程中发生错误')
    } finally {
      setLoading(false)
    }
  }

  // 格式化数字
  const formatNumber = (num: number) => {
    return new Intl.NumberFormat('zh-CN', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(num)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 头部 */}
      <header className="bg-primary-900 text-white py-6 shadow-lg">
        <div className="container mx-auto px-4">
          <Link href="/" className="inline-flex items-center text-primary-200 hover:text-white mb-2">
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            返回首页
          </Link>
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">计算结果</h1>
            <button
              onClick={fetchResults}
              className="px-4 py-2 bg-primary-700 hover:bg-primary-800 rounded-lg transition-colors flex items-center"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              刷新数据
            </button>
          </div>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="container mx-auto px-4 py-12">
        <div className="max-w-6xl mx-auto">
          {/* 加载状态 */}
          {loading && (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <svg className="animate-spin h-8 w-8 text-primary-700 mx-auto mb-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <p className="text-gray-600">加载数据中...</p>
              </div>
            </div>
          )}

          {/* 错误状态 */}
          {!loading && error && (
            <div className="bg-red-50 text-red-800 p-6 rounded-lg border border-red-200">
              <div className="flex items-center">
                <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {error}
              </div>
              <button
                onClick={fetchResults}
                className="mt-4 px-4 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition-colors"
              >
                重试
              </button>
            </div>
          )}

          {/* 空数据状态 */}
          {!loading && !error && results.length === 0 && (
            <div className="text-center py-12">
              <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">暂无计算结果</h3>
              <p className="text-gray-500 mb-6">请先上传数据并执行计算</p>
              <Link href="/upload" className="btn-primary inline-block">
                前往上传页面
              </Link>
            </div>
          )}

          {/* 数据表格 */}
          {!loading && !error && results.length > 0 && (
            <div className="card overflow-hidden">
              <div className="p-6 bg-primary-50 border-b border-primary-200">
                <h2 className="text-lg font-semibold text-primary-900">
                  计算结果明细 ({results.length} 条记录)
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-primary-900 text-white">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">序号</th>
                      <th className="px-6 py-4 text-left font-semibold">员工姓名</th>
                      <th className="px-6 py-4 text-right font-semibold">年度月平均工资</th>
                      <th className="px-6 py-4 text-right font-semibold">缴费基数</th>
                      <th className="px-6 py-4 text-right font-semibold">公司缴纳金额</th>
                    </tr>
                  </thead>
                  <tbody>
                    {results.map((result, index) => (
                      <tr
                        key={result.id}
                        className={`border-b border-gray-200 ${
                          index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                        } hover:bg-primary-50 transition-colors`}
                      >
                        <td className="px-6 py-4 text-gray-700">{index + 1}</td>
                        <td className="px-6 py-4 font-medium text-gray-900">{result.employee_name}</td>
                        <td className="px-6 py-4 text-right text-gray-700">
                          ¥ {formatNumber(result.avg_salary)}
                        </td>
                        <td className="px-6 py-4 text-right text-gray-700">
                          ¥ {formatNumber(result.contribution_base)}
                        </td>
                        <td className="px-6 py-4 text-right font-semibold text-primary-700">
                          ¥ {formatNumber(result.company_fee)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                  <tfoot className="bg-gray-100 font-semibold">
                    <tr>
                      <td colSpan={4} className="px-6 py-4 text-right">
                        合计公司缴纳:
                      </td>
                      <td className="px-6 py-4 text-right text-primary-700">
                        ¥ {formatNumber(results.reduce((sum, r) => sum + r.company_fee, 0))}
                      </td>
                    </tr>
                  </tfoot>
                </table>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
