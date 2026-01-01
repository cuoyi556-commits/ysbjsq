import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import * as xlsx from 'xlsx'

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File

    if (!file) {
      return NextResponse.json({ error: '未找到文件' }, { status: 400 })
    }

    // 读取 Excel 文件
    const buffer = await file.arrayBuffer()
    const workbook = xlsx.read(buffer, { type: 'array' })
    const sheetName = workbook.SheetNames[0]
    const sheet = workbook.Sheets[sheetName]
    const data = xlsx.utils.sheet_to_json(sheet)

    if (!data || data.length === 0) {
      return NextResponse.json({ error: 'Excel 文件为空' }, { status: 400 })
    }

    // 处理数据
    const processedData = data.map((row: any) => ({
      id: row.id,
      employee_id: String(row.employee_id),
      employee_name: row.employee_name,
      month: String(row.month),
      salary_amount: Number(row.salary_amount),
    }))

    // 清空现有数据
    const { error: deleteError } = await supabase
      .from('salaries')
      .delete()
      .neq('id', 0)

    if (deleteError) {
      return NextResponse.json(
        { error: '清空现有数据失败: ' + deleteError.message },
        { status: 500 }
      )
    }

    // 插入新数据
    const { error: insertError } = await supabase
      .from('salaries')
      .insert(processedData)

    if (insertError) {
      return NextResponse.json(
        { error: '插入数据失败: ' + insertError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `成功导入 ${processedData.length} 条工资数据`,
    })
  } catch (error) {
    console.error('上传工资数据错误:', error)
    return NextResponse.json(
      { error: '上传过程中发生错误: ' + (error as Error).message },
      { status: 500 }
    )
  }
}
