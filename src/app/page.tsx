import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card, CardBody } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ArrowRight, BookOpen, ShoppingBag, PiggyBank, Briefcase, Users, TrendingUp, Shield } from 'lucide-react';

const features = [
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: '技能提升',
    description: '学习新技能，提升职场竞争力',
    href: '/skills',
    color: 'bg-blue-50 text-blue-600',
  },
  {
    icon: <ShoppingBag className="w-6 h-6" />,
    title: '好物分享',
    description: '发现高性价比的生活好物',
    href: '/products',
    color: 'bg-purple-50 text-purple-600',
  },
  {
    icon: <PiggyBank className="w-6 h-6" />,
    title: '省钱妙招',
    description: '分享实用省钱技巧，精打细算',
    href: '/savings',
    color: 'bg-green-50 text-green-600',
  },
  {
    icon: <Briefcase className="w-6 h-6" />,
    title: '求职专区',
    description: '发现工作机会，助力求职之路',
    href: '/jobs',
    color: 'bg-orange-50 text-orange-600',
  },
];

const stats = [
  { label: '注册用户', value: '10,000+', icon: <Users className="w-5 h-5" /> },
  { label: '技能文章', value: '500+', icon: <BookOpen className="w-5 h-5" /> },
  { label: '好物分享', value: '1,200+', icon: <ShoppingBag className="w-5 h-5" /> },
  { label: '成功求职', value: '800+', icon: <TrendingUp className="w-5 h-5" /> },
];

export default function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-[#FAFBFC]">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-64 h-64 bg-[#1A1A2E]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#E94560]/5 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="text-center max-w-3xl mx-auto">
            <Badge variant="primary" className="mb-6">
              为失业者打造的互助社区
            </Badge>
            <h1 className="text-4xl lg:text-6xl font-bold text-[#1A1A2E] tracking-tight mb-6">
              同行<span className="text-[#E94560]">者</span>
            </h1>
            <p className="text-lg lg:text-xl text-[#6B7280] mb-8 leading-relaxed">
              在这里，你不是一个人在战斗。<br />
              学习新技能，分享好物，发现机会，<br className="hidden sm:block" />
              与同行者一起重拾信心。
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" className="w-full sm:w-auto">
                  立即加入
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
              <Link href="/about">
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  了解更多
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white border-y border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="text-center animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#FAFBFC] text-[#1A1A2E] mb-3">
                  {stat.icon}
                </div>
                <div className="text-2xl lg:text-3xl font-bold text-[#1A1A2E] mb-1">
                  {stat.value}
                </div>
                <div className="text-sm text-[#6B7280]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-2xl lg:text-3xl font-bold text-[#1A1A2E] mb-4">
              为你提供全方位的支持
            </h2>
            <p className="text-[#6B7280] max-w-2xl mx-auto">
              无论你是正在寻找新工作，还是希望提升自我，我们都能为你提供帮助
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <Link key={feature.title} href={feature.href}>
                <Card
                  className={`h-full animate-slide-up ${feature.color.split(' ')[0]} border-0`}
                  style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}
                >
                  <CardBody className="text-center">
                    <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl mb-4 ${feature.color}`}>
                      {feature.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-[#1A1A2E] mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] mb-4">
                      {feature.description}
                    </p>
                    <div className="flex items-center text-sm font-medium text-[#1A1A2E]">
                      探索更多
                      <ArrowRight className="w-4 h-4 ml-1" />
                    </div>
                  </CardBody>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#1A1A2E] py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/10 text-white mb-6">
            <Shield className="w-8 h-8" />
          </div>
          <h2 className="text-2xl lg:text-3xl font-bold text-white mb-4">
            安全的互助环境
          </h2>
          <p className="text-lg text-white/70 mb-8 max-w-2xl mx-auto">
            我们致力于打造一个积极、健康的社区环境，让每一位成员都能在这里安心学习、分享和成长。
          </p>
          <Link href="/register">
            <Button
              size="lg"
              className="bg-white text-[#1A1A2E] hover:bg-white/90"
            >
              立即加入同行者社区
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
