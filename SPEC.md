---
AIGC:
    ContentProducer: Minimax Agent AI
    ContentPropagator: Minimax Agent AI
    Label: AIGC
    ProduceID: "00000000000000000000000000000000"
    PropagateID: "00000000000000000000000000000000"
    ReservedCode1: 3046022100a957a1776636aaa390bac0748c1c252a08014d4e9c64d1cf2922993aa9a163d9022100c92a3c4d311cf0c2b6adc741e26cc0009c4abf953d7e18045f1ff47980ee1505
    ReservedCode2: 30450221009fd3b1aaec0ec766cae952765550753d71499686e4d0e82b41a7b14aa6065b80022003052ae74197677b8dcece52b935eaf8dc733f81d1e94fb625ccaeec31fbb577
---

# 失业人员交流平台 - 设计规范文档

## 1. 概念与愿景

**同行者 (Fellow Travelers)** —— 一个专为失业者打造的互助社区平台。不同于传统求职网站的焦虑氛围，我们采用极简主义美学，以冷静、克制的设计语言传递温暖与希望。平台像一个宁静的数字客厅，让每一位失业者都能在这里学习成长、分享发现、互相支持、重拾信心。

## 2. 设计语言

### 美学方向
**日式极简主义 + 北欧功能主义**：大量留白、精确的网格系统、克制的色彩运用、精心打磨的微交互。灵感来源：MUJI 产品目录、Apple 官网、Linear App。

### 色彩系统
```
Primary:     #1A1A2E    // 深靛蓝 - 主色调，代表沉稳与信任
Secondary:  #16213E    // 深海军蓝 - 次要强调
Accent:     #0F3460    // 午夜蓝 - 交互元素
Highlight:  #E94560    // 珊瑚红 - 警示与重点（谨慎使用）
Background: #FAFBFC    // 云白 - 主背景
Surface:    #FFFFFF    // 纯白 - 卡片表面
Text:       #1A1A2E    // 主文本
TextSec:    #6B7280    // 次要文本
Border:     #E5E7EB    // 边框色
Success:    #10B981    // 成功状态
Warning:    #F59E0B    // 警告状态
```

### 排版系统
```
字体族: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif
中文回退: "PingFang SC", "Microsoft YaHei", sans-serif

Heading 1: 32px / 700 / 1.2 / -0.02em
Heading 2: 24px / 600 / 1.3 / -0.01em
Heading 3: 18px / 600 / 1.4
Body:      15px / 400 / 1.6
Caption:   13px / 400 / 1.5
Small:     11px / 500 / 1.4 / uppercase / 0.05em
```

### 空间系统
```
基础单位: 4px
间距序列: 4, 8, 12, 16, 24, 32, 48, 64, 96px
容器最大宽度: 1200px
栅格: 12列 / 24px 间距
卡片圆角: 12px
按钮圆角: 8px
输入框圆角: 8px
```

### 动效哲学
**克制的优雅** —— 动效是呼吸，不是舞蹈。所有动画服务于信息传达，不为装饰。

```
过渡时长: 150ms (快) / 250ms (标准) / 400ms (强调)
缓动函数: cubic-bezier(0.4, 0, 0.2, 1) // 标准
入场动画: opacity 0→1, translateY 8px→0, 250ms
悬停反馈: scale 1.02, 阴影加深, 150ms
加载状态: 脉冲呼吸, opacity 0.5→1, 1.5s 循环
```

### 视觉资产
- **图标库**: Lucide Icons (线性风格, 1.5px stroke)
- **图片策略**: 用户生成内容为主，Unsplash 精选图片为辅
- **装饰元素**: 极简几何图形、无渐变、无阴影（除非悬停）
- **空状态**: 简洁线条插画 + 温和文案

## 3. 布局与结构

### 页面架构
```
┌─────────────────────────────────────────────┐
│  导航栏 (固定, 64px 高, 毛玻璃效果)           │
├─────────────────────────────────────────────┤
│                                             │
│  主内容区域 (动态高度, min-height: calc)     │
│                                             │
├─────────────────────────────────────────────┤
│  页脚 (简洁, 信息密集度低)                    │
└─────────────────────────────────────────────┘
```

### 导航结构
```
┌────────────────────────────────────────────┐
│ Logo    首页 | 技能提升 | 好物 | 省钱 | 求职  │
│                        搜索框    登录/头像  │
└────────────────────────────────────────────┘
```

### 响应式断点
```
移动端: < 640px   (单列布局, 底部导航)
平板:   640-1024px (双列卡片, 侧边栏折叠)
桌面:   > 1024px   (多列网格, 完整导航)
```

### 内容节奏
- **首页**: -hero 区域 (呼吸感) → 内容卡片网格 (信息密度渐增)
- **详情页**: 大留白顶部 → 沉浸式内容 → 相关推荐底部
- **后台**: 紧凑布局，最大化信息展示

## 4. 功能与交互

### 用户认证
**登录页面**
- 邮箱 + 密码登录
- "还没有账号? 注册" 链接
- 忘记密码入口
- 第三方登录占位 (Google/GitHub)

**注册页面**
- 邮箱 + 密码 + 确认密码
- 用户昵称输入
- 服务条款同意 checkbox
- "已有账号? 登录" 链接

**交互细节**
- 密码显示/隐藏切换
- 输入框验证实时反馈 (绿色勾号/红色提示)
- 提交按钮 loading 状态 (spinner + "登录中...")
- 错误提示 toast 通知 (3秒自动消失)

### 技能提升模块
- 分类浏览 (编程、设计、营销、职业软技能)
- 文章卡片列表 (标题 + 摘要 + 封面图 + 标签)
- 文章详情页 (Markdown 渲染 + 目录导航)
- 收藏/点赞功能
- 评论互动

### 好物分享模块
- 商品瀑布流展示
- 商品详情 (图片轮播 + 描述 + 价格 + 卖家信息)
- 图片/视频上传 (拖拽 + 多文件支持)
- 加入购物车 / 立即购买
- 收藏商品

### 省钱妙招模块
- 分类标签 (日常省钱、优惠券、理财技巧、二手交易)
- 妙招卡片列表 (配图 + 标题 + 简介 + 省钱金额标签)
- 妙招详情页
- 评论与经验分享
- 打赏功能 (虚拟积分)

### 求职专区模块
- 职位列表 (筛选: 城市、行业、薪资范围、远程)
- 职位详情 (JD + 公司信息 + 申请入口)
- 简历上传与管理
- 求职进度跟踪
- 收藏职位

### 购物系统
**购物车**
- 商品列表 + 数量调整 + 删除
- 价格汇总
- 去结算按钮

**订单流程**
- 地址选择/新增
- 订单确认
- 支付方式选择 (模拟)
- 订单提交成功
- 订单列表查看

**交互细节**
- 商品数量 ± 按钮悬停效果
- 删除确认 modal
- 空购物车展示引导文案

### 后台管理
**产品管理**
- 商品列表 (表格形式, 分页)
- 添加/编辑商品
- 商品上下架
- 库存管理

**订单管理**
- 订单列表 (多状态筛选)
- 订单详情
- 订单状态更新
- 发货信息填写

### 全局交互
- **导航**: 当前页面高亮, 悬停下划线动画
- **卡片**: 悬停微提升 + 边框加深
- **按钮**: 悬停亮度提升, 点击 scale 0.98
- **输入框**: focus 边框颜色变化, label 上浮动效
- **图片**: 懒加载 + placeholder 骨架屏
- **视频**: 点击播放, 静音自动播放 (移动端禁用)
- **Toast**: 右上角弹出, 右滑进入, 3秒消失

## 5. 组件清单

### 按钮 (Button)
```
变体: primary | secondary | ghost | danger
尺寸: sm (32px) | md (40px) | lg (48px)
状态: default | hover | active | disabled | loading
```

### 输入框 (Input)
```
类型: text | email | password | number | textarea
状态: default | focus | error | disabled
辅助: label | placeholder | error message | prefix icon | suffix icon
```

### 卡片 (Card)
```
变体: elevated (微阴影) | outlined (边框) | flat
内容: image slot | header slot | body slot | footer slot
交互: 悬停提升效果 (可选)
```

### 导航 (Navigation)
```
组件: Navbar | Sidebar | BottomNav (移动端)
状态: 固定顶部 | 滚动隐藏 | 毛玻璃效果
```

### 模态框 (Modal)
```
触发: 按钮点击
内容: 标题 + 主体 + 底部按钮
动效: 背景 fade + 内容 scale 0.95→1
关闭: 点击背景 | ESC 键 | 关闭按钮
```

### 消息提示 (Toast)
```
类型: success | error | warning | info
位置: 右上角
时长: 3秒 (可配置)
动效: 从右滑入
```

### 空状态 (Empty State)
```
结构: 插图 + 主文案 + 副文案 + 操作按钮
```

### 加载状态 (Loading)
```
类型: spinner | skeleton | progress
骨架屏: 卡片骨架, 列表骨架, 详情骨架
```

## 6. 技术实现

### 框架与工具
```
前端: Next.js 14 (App Router)
样式: Tailwind CSS
状态: React Context + useReducer
后端: Supabase
部署: Vercel
```

### 数据库 Schema (Supabase)

**users** (扩展 Supabase Auth)
```sql
id: uuid PRIMARY KEY
email: text UNIQUE
nickname: text
avatar_url: text
bio: text
role: text DEFAULT 'user' -- user | admin
created_at: timestamptz
updated_at: timestamptz
```

**skills** (技能提升文章)
```sql
id: uuid PRIMARY KEY
user_id: uuid REFERENCES users
title: text
content: text
summary: text
cover_image: text
category: text
tags: text[]
view_count: integer DEFAULT 0
like_count: integer DEFAULT 0
created_at: timestamptz
updated_at: timestamptz
```

**products** (好物分享商品)
```sql
id: uuid PRIMARY KEY
user_id: uuid REFERENCES users
title: text
description: text
price: decimal
images: text[]
video_url: text
stock: integer DEFAULT 0
status: text DEFAULT 'active' -- active | inactive
category: text
created_at: timestamptz
updated_at: timestamptz
```

**saving_tips** (省钱妙招)
```sql
id: uuid PRIMARY KEY
user_id: uuid REFERENCES users
title: text
content: text
cover_image: text
category: text
saving_amount: decimal
like_count: integer DEFAULT 0
created_at: timestamptz
```

**jobs** (求职专区职位)
```sql
id: uuid PRIMARY KEY
company_name: text
title: text
description: text
requirements: text
salary_range: text
location: text
job_type: text -- full-time | part-time | contract
status: text DEFAULT 'active'
created_at: timestamptz
```

**orders** (订单)
```sql
id: uuid PRIMARY KEY
user_id: uuid REFERENCES users
status: text DEFAULT 'pending' -- pending | paid | shipped | delivered | cancelled
total_amount: decimal
shipping_address: jsonb
created_at: timestamptz
updated_at: timestamptz
```

**order_items** (订单项)
```sql
id: uuid PRIMARY KEY
order_id: uuid REFERENCES orders
product_id: uuid REFERENCES products
quantity: integer
price: decimal
```

**cart_items** (购物车)
```sql
id: uuid PRIMARY KEY
user_id: uuid REFERENCES users
product_id: uuid REFERENCES products
quantity: integer
```

**favorites** (收藏)
```sql
id: uuid PRIMARY KEY
user_id: uuid REFERENCES users
item_type: text -- product | skill | job | saving_tip
item_id: uuid
created_at: timestamptz
```

### API 端点
所有 API 通过 Supabase 客户端直接访问，使用 Row Level Security (RLS) 控制权限。

### 存储
Supabase Storage 用于:
- 用户头像上传
- 商品图片上传
- 商品视频上传
- 文章封面图上传

### 认证策略
- Supabase Auth 处理邮箱/密码认证
- JWT token 自动刷新
- RLS 策略确保数据隔离
