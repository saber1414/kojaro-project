import Navbar from '@/components/modules/Header/Navbar'
import SignInBox from '@/components/templates/SignIn/SignIn'

const SignIn = () => {
  return (
    <>
      <div className="w-full pt-4 pb-2 sticky top-0 z-20 bg-white dark:bg-dark hidden lg:hidden">
        <Navbar/>
      </div>
      <SignInBox />
    </>
  )
}

export default SignIn