-- 允许所有操作 (开发环境)
-- 在 Supabase SQL Editor 中执行此脚本

-- 为 cities 表创建策略
CREATE POLICY "Allow all access on cities"
ON cities FOR ALL
USING (true)
WITH CHECK (true);

-- 为 salaries 表创建策略
CREATE POLICY "Allow all access on salaries"
ON salaries FOR ALL
USING (true)
WITH CHECK (true);

-- 为 results 表创建策略
CREATE POLICY "Allow all access on results"
ON results FOR ALL
USING (true)
WITH CHECK (true);
