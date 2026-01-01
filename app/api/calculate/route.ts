import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST() {
  try {
    // 1. 读取所有工资数据
    const { data: salaries, error: salariesError } = await supabase
      .from('salaries')
      .select('*')

    if (salariesError) {
      return NextResponse.json(
        { error: '读取工资数据失败: ' + salariesError.message },
        { status: 500 }
      )
    }

    if (!salaries || salaries.length === 0) {
      return NextResponse.json(
        { error: '没有找到工资数据' },
        { status: 400 }
      )
    }

    // 2. 按员工分组计算年度月平均工资
    const employeeGroups = salaries.reduce((acc: Record<string, number[]>, salary) => {
      if (!acc[salary.employee_name]) {
        acc[salary.employee_name] = []
      }
      acc[salary.employee_name].push(salary.salary_amount)
      return acc
    }, {})

    const avgSalaries: Record<string, number> = {}
    for (const [name, amounts] of Object.entries(employeeGroups)) {
      const sum = amounts.reduce((a, b) => a + b, 0)
      avgSalaries[name] = sum / amounts.length
    }

    // 3. 获取佛山的城市标准
    const { data: cities, error: citiesError } = await supabase
      .from('cities')
      .select('*')
      .ilike('city_name', '%佛山%')
      .limit(1)

    if (citiesError) {
      return NextResponse.json(
        { error: '读取城市标准失败: ' + citiesError.message },
        { status: 500 }
      )
    }

    if (!cities || cities.length === 0) {
      return NextResponse.json(
        { error: '未找到佛山的社保标准，请先上传城市数据' },
        { status: 400 }
      )
    }

    const cityStandard = cities[0]
    const { base_min, base_max, rate } = cityStandard

    // 4. 计算每位员工的缴费基数和公司缴纳金额
    const results = Object.entries(avgSalaries).map(([name, avgSalary], index) => {
      // 确定缴费基数
      let contributionBase: number
      if (avgSalary < base_min) {
        contributionBase = base_min
      } else if (avgSalary > base_max) {
        contributionBase = base_max
      } else {
        contributionBase = avgSalary
      }

      // 计算公司缴纳金额
      const companyFee = contributionBase * rate

      return {
        id: index + 1,  // 添加 id 字段
        employee_name: name,
        avg_salary: avgSalary,
        contribution_base: contributionBase,
        company_fee: companyFee,
      }
    })

    // 5. 清空现有结果表
    const { error: deleteError } = await supabase
      .from('results')
      .delete()
      .neq('id', 0)

    if (deleteError) {
      return NextResponse.json(
        { error: '清空结果表失败: ' + deleteError.message },
        { status: 500 }
      )
    }

    // 6. 插入新结果
    const { error: insertError } = await supabase
      .from('results')
      .insert(results)

    if (insertError) {
      return NextResponse.json(
        { error: '插入结果失败: ' + insertError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `成功计算 ${results.length} 位员工的数据`,
      data: results,
    })
  } catch (error) {
    console.error('计算错误:', error)
    return NextResponse.json(
      { error: '计算过程中发生错误' },
      { status: 500 }
    )
  }
}
