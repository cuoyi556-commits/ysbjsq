-- 五险一金计算器 - Supabase 数据库建表脚本
-- 请在 Supabase SQL Editor 中执行以下脚本

-- 1. 创建城市标准表
CREATE TABLE IF NOT EXISTS cities (
  id INTEGER PRIMARY KEY,
  city_name TEXT NOT NULL,
  year TEXT NOT NULL,
  base_min INTEGER NOT NULL,
  base_max INTEGER NOT NULL,
  rate FLOAT NOT NULL
);

-- 2. 创建员工工资表
CREATE TABLE IF NOT EXISTS salaries (
  id INTEGER PRIMARY KEY,
  employee_id TEXT NOT NULL,
  employee_name TEXT NOT NULL,
  month TEXT NOT NULL,
  salary_amount INTEGER NOT NULL
);

-- 3. 创建计算结果表
CREATE TABLE IF NOT EXISTS results (
  id INTEGER PRIMARY KEY,
  employee_name TEXT NOT NULL,
  avg_salary FLOAT NOT NULL,
  contribution_base FLOAT NOT NULL,
  company_fee FLOAT NOT NULL
);

-- 可选: 启用 Row Level Security (RLS)
-- ALTER TABLE cities ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE salaries ENABLE ROW LEVEL SECURITY;
-- ALTER TABLE results ENABLE ROW LEVEL SECURITY;

-- 可选: 允许所有操作 (开发环境)
-- CREATE POLICY "Allow all access on cities" ON cities FOR ALL USING (true) WITH CHECK (true);
-- CREATE POLICY "Allow all access on salaries" ON salaries FOR ALL USING (true) WITH CHECK (true);
-- CREATE POLICY "Allow all access on results" ON results FOR ALL USING (true) WITH CHECK (true);
