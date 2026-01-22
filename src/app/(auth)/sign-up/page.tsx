import SignUpForm from "@/features/auth/sign-up/presentation/components/SignUpForm"
import Link from "next/link"

export default function SignUp() {
  return (
    <div className="w-full py-8 px-2">
      <h2 className="font-semibold text-4xl text-center mb-8">
        <span className="tracking-zero">OO</span> LINK
      </h2>
      <SignUpForm />
      <div className="mx-auto max-w-lg px-2 py-4">
        <Link
          className="hover:underline hover:font-semibold"
          href={"/sign-in"}
        >
          &lt; サインインはこちら
        </Link>
      </div>
    </div>
  )
}