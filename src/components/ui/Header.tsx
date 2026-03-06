/**
 * Header Component
 * Feature: 008-i18n-support / US1
 *
 * Application header with language switcher
 */

'use client';

import { LanguageSwitcher } from './LanguageSwitcher';
import Link from "next/link";

/**
 * Header Component
 *
 * Renders application header with language switcher
 */
export function Header() {
  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <div className="text-lg font-semibold text-gray-900">ウソホントゲーム</div>
        <div className="grid grid-cols-3 gap-x-7">
          <LanguageSwitcher />
          <button className="rounded px-1 py-1.5 text-sm font-medium transition-colors hover:bg-gray-100" >
            <Link href="/games">
              ゲーム管理
            </Link>
          </button>
          <button className="rounded px-1 py-1.5 text-sm font-medium transition-colors hover:bg-gray-100">
            <Link href="/">
              参加者TOP
            </Link>
          </button>
        </div>
      </div>
    </header>
  );
}
