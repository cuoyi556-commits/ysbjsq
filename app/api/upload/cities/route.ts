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

    // 处理数据：修复列名问题（去掉空格）
    const processedData = data.map((row: any) => {
      // 获取城市名，处理可能的空格问题
      let cityName = ''
      if (row.city_name) cityName = row.city_name
      else if (row['city_name ']) cityName = row['city_name ']  // 有尾部空格
      else if (row.city_namte) cityName = row.city_namte  // 拼写错误
      else if (row['city_namte ']) cityName = row['city_namte ']  // 拼写错误+空格
      
      return {
        id: row.id,
        city_name: cityName.trim(),
        year: String(row.year),
        base_min: Number(row.base_min),
        base_max: Number(row.base_max),
        rate: Number(row.rate),
      }
    })

    // 检查是否有空的城市名
    const emptyNames = processedData.filter(d => !d.city_name)
    if (emptyNames.length > 0) {
      return NextResponse.json(
        { error: `发现 ${emptyNames.length} 条记录的城市名称为空，请检查Excel文件` },
        { status: 400 }
      )
    }

    // 清空现有数据
    const { error: deleteError } = await supabase
      .from('cities')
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
      .from('cities')
      .insert(processedData)

    if (insertError) {
      return NextResponse.json(
        { error: '插入数据失败: ' + insertError.message },
        { status: 500 }
      )
    }

    return NextResponse.json({
      success: true,
      message: `成功导入 ${processedData.length} 条城市数据`,
    })
  } catch (error) {
    console.error('上传城市数据错误:', error)
    return NextResponse.json(
      { error: '上传过程中发生错误: ' + (error as Error).message },
      { status: 500 }
    )
  }
}
