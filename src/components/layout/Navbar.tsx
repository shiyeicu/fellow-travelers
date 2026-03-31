'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { useCart } from '@/contexts/CartContext';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Search, ShoppingCart, Menu, X, LogOut, Settings, LayoutDashboard, User } from 'lucide-react';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/skills', label: '技能提升' },
  { href: '/products', label: '好物分享' },
  { href: '/savings', label: '省钱妙招' },
  { href: '/jobs', label: '求职专区' },
];

export function Navbar() {
  const pathname = usePathname();
  const { user, signOut, loading } = useAuth();
  const { totalItems } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery)}`;
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#E5E7EB]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#1A1A2E] rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">同</span>
            </div>
            <span className="text-lg font-semibold text-[#1A1A2E] hidden sm:block">同行者</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors relative py-1',
                  pathname === link.href || pathname.startsWith(link.href + '/')
                    ? 'text-[#1A1A2E]'
                    : 'text-[#6B7280] hover:text-[#1A1A2E]'
                )}
              >
                {link.label}
                {(pathname === link.href || pathname.startsWith(link.href + '/')) && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#1A1A2E] rounded-full" />
                )}
              </Link>
            ))}
          </nav>

          {/* Search Bar - Desktop */}
          <form onSubmit={handleSearch} className="hidden lg:flex items-center flex-1 max-w-sm mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
              <input
                type="text"
                placeholder="搜索..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full h-9 pl-9 pr-4 bg-gray-50 border border-[#E5E7EB] rounded-lg text-sm placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1A1A2E] focus:ring-1 focus:ring-[#1A1A2E] transition-colors"
              />
            </div>
          </form>

          {/* Right Side */}
          <div className="flex items-center gap-4">
            {/* Cart */}
            <Link
              href="/cart"
              className="relative p-2 text-[#6B7280] hover:text-[#1A1A2E] transition-colors"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#E94560] text-white text-xs font-medium rounded-full flex items-center justify-center">
                  {totalItems > 9 ? '9+' : totalItems}
                </span>
              )}
            </Link>

            {/* User Menu */}
            {!loading && (
              <>
                {user ? (
                  <div className="relative">
                    <button
                      onClick={() => setUserMenuOpen(!userMenuOpen)}
                      className="flex items-center gap-2 p-1 rounded-full hover:bg-gray-100 transition-colors"
                    >
                      <Avatar src={user.avatar_url} alt={user.nickname} size="sm" />
                    </button>

                    {userMenuOpen && (
                      <>
                        <div
                          className="fixed inset-0 z-10"
                          onClick={() => setUserMenuOpen(false)}
                        />
                        <div className="absolute right-0 mt-2 w-56 bg-white rounded-xl border border-[#E5E7EB] shadow-lg z-20 py-2 animate-fade-in">
                          <div className="px-4 py-2 border-b border-[#E5E7EB]">
                            <p className="text-sm font-medium text-[#1A1A2E]">{user.nickname}</p>
                            <p className="text-xs text-[#6B7280] truncate">{user.email}</p>
                            {user.role === 'admin' && (
                              <Badge variant="primary" className="mt-1">管理员</Badge>
                            )}
                          </div>
                          <div className="py-1">
                            <Link
                              href="/profile"
                              className="flex items-center gap-3 px-4 py-2 text-sm text-[#6B7280] hover:text-[#1A1A2E] hover:bg-gray-50 transition-colors"
                              onClick={() => setUserMenuOpen(false)}
                            >
                              <User className="w-4 h-4" />
                              个人资料
                            </Link>
                            <Link
                              href="/orders"
                              className="flex items-center gap-3 px-4 py-2 text-sm text-[#6B7280] hover:text-[#1A1A2E] hover:bg-gray-50 transition-colors"
                              onClick={() => setUserMenuOpen(false)}
                            >
                              <ShoppingCart className="w-4 h-4" />
                              我的订单
                            </Link>
                            {user.role === 'admin' && (
                              <Link
                                href="/admin"
                                className="flex items-center gap-3 px-4 py-2 text-sm text-[#6B7280] hover:text-[#1A1A2E] hover:bg-gray-50 transition-colors"
                                onClick={() => setUserMenuOpen(false)}
                              >
                                <LayoutDashboard className="w-4 h-4" />
                                管理后台
                              </Link>
                            )}
                          </div>
                          <div className="border-t border-[#E5E7EB] pt-1">
                            <button
                              onClick={() => {
                                signOut();
                                setUserMenuOpen(false);
                              }}
                              className="flex items-center gap-3 w-full px-4 py-2 text-sm text-[#E94560] hover:bg-gray-50 transition-colors"
                            >
                              <LogOut className="w-4 h-4" />
                              退出登录
                            </button>
                          </div>
                        </div>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Link href="/login">
                      <Button variant="ghost" size="sm">登录</Button>
                    </Link>
                    <Link href="/register">
                      <Button size="sm">注册</Button>
                    </Link>
                  </div>
                )}
              </>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-[#6B7280] hover:text-[#1A1A2E] transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#E5E7EB] animate-fade-in">
            <form onSubmit={handleSearch} className="mb-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9CA3AF]" />
                <input
                  type="text"
                  placeholder="搜索..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full h-10 pl-9 pr-4 bg-gray-50 border border-[#E5E7EB] rounded-lg text-sm placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#1A1A2E] focus:ring-1 focus:ring-[#1A1A2E] transition-colors"
                />
              </div>
            </form>
            <nav className="space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    'block px-4 py-2 text-sm font-medium rounded-lg transition-colors',
                    pathname === link.href || pathname.startsWith(link.href + '/')
                      ? 'bg-gray-100 text-[#1A1A2E]'
                      : 'text-[#6B7280] hover:bg-gray-50 hover:text-[#1A1A2E]'
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
