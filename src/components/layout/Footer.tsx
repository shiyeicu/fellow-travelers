import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-[#FAFBFC] border-t border-[#E5E7EB] mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#1A1A2E] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">同</span>
              </div>
              <span className="text-lg font-semibold text-[#1A1A2E]">同行者</span>
            </div>
            <p className="text-sm text-[#6B7280]">
              为失业者打造的互助社区，在这里学习成长、分享发现、互相支持。
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-[#1A1A2E] mb-4">快速链接</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/skills" className="text-sm text-[#6B7280] hover:text-[#1A1A2E] transition-colors">
                  技能提升
                </Link>
              </li>
              <li>
                <Link href="/products" className="text-sm text-[#6B7280] hover:text-[#1A1A2E] transition-colors">
                  好物分享
                </Link>
              </li>
              <li>
                <Link href="/savings" className="text-sm text-[#6B7280] hover:text-[#1A1A2E] transition-colors">
                  省钱妙招
                </Link>
              </li>
              <li>
                <Link href="/jobs" className="text-sm text-[#6B7280] hover:text-[#1A1A2E] transition-colors">
                  求职专区
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold text-[#1A1A2E] mb-4">支持</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/help" className="text-sm text-[#6B7280] hover:text-[#1A1A2E] transition-colors">
                  帮助中心
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-sm text-[#6B7280] hover:text-[#1A1A2E] transition-colors">
                  关于我们
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-sm text-[#6B7280] hover:text-[#1A1A2E] transition-colors">
                  联系我们
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-sm text-[#6B7280] hover:text-[#1A1A2E] transition-colors">
                  隐私政策
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-[#1A1A2E] mb-4">联系方式</h3>
            <ul className="space-y-2">
              <li className="text-sm text-[#6B7280]">邮箱: hello@fellowtravelers.com</li>
              <li className="text-sm text-[#6B7280]">地址: 北京市朝阳区</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-[#E5E7EB] text-center">
          <p className="text-sm text-[#6B7280]">
            © {new Date().getFullYear()} 同行者. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
