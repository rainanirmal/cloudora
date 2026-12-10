
import { SignUp } from '@clerk/nextjs'
import { Suspense } from 'react'

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f8f9fc] px-4 py-10">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900">
            Create your account
          </h1>
          <p className="mt-2 text-gray-500">
            Join Cludora and start sharing your videos
          </p>
        </div>

        <Suspense>
          <SignUp
            appearance={{
              elements: {
                card: 'shadow-xl shadow-gray-200/50 border border-gray-100 rounded-2xl',
                headerTitle: 'hidden',
                headerSubtitle: 'hidden',
                socialButtonsBlockButton:
                  'border-gray-200 hover:bg-gray-50 rounded-lg',
                formButtonPrimary:
                  'bg-violet-600 hover:bg-violet-700 rounded-lg shadow-none',
                formFieldInput:
                  'rounded-lg border-gray-200 focus:ring-violet-500',
                footerActionLink:
                  'text-violet-600 hover:text-violet-700',
              },
            }}
          />
        </Suspense>
      </div>
    </div>
  )
}
