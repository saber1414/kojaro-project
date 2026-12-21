const NavbarSkeleton = () => {
    return (
        <div className='lg:flex hidden items-center justify-center gap-x-8 text-[14.5px] animate-pulse mt-8'>
            {
                Array.from({ length: 5 }).map((_, i) => (
                    <ul key={i} className='flex gap-x-8 '>
                        <li className='flex flex-col items-center'>
                            <span className='block w-8 h-8 bg-gray-200 dark:bg-dark2 '></span>
                            <p className='w-10 h-2 rounded-full bg-gray-200 dark:bg-dark2 mt-2'></p>
                        </li>
                    </ul>
                ))
            }
        </div>
    )
}

export default NavbarSkeleton;