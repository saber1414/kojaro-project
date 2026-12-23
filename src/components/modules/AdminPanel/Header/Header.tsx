"use client"
import Link from 'next/link'
import { useState } from 'react'
import MenuMobile from '../MenuMobile/MenuMobile';
import useDarkMode from '@/hooks/useDarkMode';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { theme, toggleDarkMode } = useDarkMode()

  return (
    <>
      <div className='header flex items-center justify-between bg-gray-50 dark:bg-dark border-b border-b-gray-200'>
        <button type="button" onClick={() => setIsMenuOpen(true)} className='cursor-pointer block lg:hidden'>
          <svg
            width='20'
            height='20'
            fill='currentColor'
            className='bi bi-list'
            viewBox='0 0 16 16'
          >
            <path
              fillRule='evenodd'
              d='M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5'
            ></path>
          </svg>
        </button>
        <div className="hidden lg:block">
          <h3 className="text-[14px] font-IRANYekan-Light">مدیر گرامی به پنل مدیریت خوش آمدید</h3>
        </div>
        <div className="flex items-center gap-x-8 flex-row-reverse">
          <div className="flex items-center gap-x-6 flex-row-reverse">
            <Link href="/adminPanel/profile">
              <svg width="20" height="20" fill="currentColor" className="bi bi-person-fill fill-gray-icon dark:fill-white" viewBox="0 0 16 16">
                <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6" />
              </svg>
            </Link>
            <button
              type="button"
              onClick={toggleDarkMode}
              className='cursor-pointer'
            >
              {theme === "dark" ? (
                <svg width='16' height='16' fill='currentColor' className='bi bi-brightness-high-fill' viewBox='0 0 16 16'>
                  <path d='M12 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0m0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13m8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5M3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8m10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0m-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0m9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707M4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708'></path>
                </svg>
              ) : (
                <svg width='16' height='16' fill='currentColor' className='bi bi-moon-fill fill-gray-icon dark:fill-white' viewBox='0 0 16 16'>
                  <path d='M6 .278a.77.77 0 0 1 .08.858 7.2 7.2 0 0 0-.878 3.46c0 4.021 3.278 7.277 7.318 7.277q.792-.001 1.533-.16a.79.79 0 0 1 .81.316.73.73 0 0 1-.031.893A8.35 8.35 0 0 1 8.344 16C3.734 16 0 12.286 0 7.71 0 4.266 2.114 1.312 5.124.06A.75.75 0 0 1 6 .278'></path>
                </svg>
              )}
            </button>
            <Link href="/adminPanel/notifications">
              <svg width="16" height="16" fill="currentColor" className="bi bi-bell-fill fill-gray-icon dark:fill-white" viewBox="0 0 16 16">
                <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2m.995-14.901a1 1 0 1 0-1.99 0A5 5 0 0 0 3 6c0 1.098-.5 6-2 7h14c-1.5-1-2-5.902-2-7 0-2.42-1.72-4.44-4.005-4.901" />
              </svg>
            </Link>
          </div>
          <div className="w-60 h-10 rounded-lg bg-white dark:bg-dark2 md:flex items-center gap-x-4 px-2 hidden">
            <button type="button" className='cursor-pointer'>
              <svg width="16" height="16" fill="currentColor" className="bi bi-search fill-gray-icon dark:fill-gray-200" viewBox="0 0 16 16">
                <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001q.044.06.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1 1 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0" />
              </svg>
            </button>
            <input type="text" className='text-[13px] placeholder:text-[13px] dark:text-white text-gray-icon placeholder:text-gray-icon' placeholder='جستوجو' />
          </div>
        </div>
      </div>
      <MenuMobile
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />
      <div
        onClick={() => setIsMenuOpen(false)}
        className={`fixed top-0 bottom-0 right-0 left-0 bg-overview z-20 transition-all duration-300 ease-in-out ${isMenuOpen ? "block" : "hidden"}`}></div>
    </>
  )
}

export default Header;