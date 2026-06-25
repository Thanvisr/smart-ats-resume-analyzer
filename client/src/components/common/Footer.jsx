
export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.04] mt-16" role="contentinfo">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 flex flex-col items-center gap-5 sm:gap-6">
        {/* Branding button */}
        

        {/* Attribution */}
        <div className="flex flex-col items-center gap-1 sm:gap-1.5 text-center">
          <p className="text-sm font-medium text-gray-300">
            Thanvi SR
          </p>
          <p className="text-xs text-gray-500 break-all sm:break-normal">
            thanvigowda02@gmail.com
          </p>
        </div>

        {/* Copyright */}
        <p className="text-xs text-gray-600 text-center">
          ©  Resume ATS Checker. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
