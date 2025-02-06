import Link from 'next/link'

export function Footer() {
  return (
    <footer className="border-t border-dark-200 dark:border-dark-800">
      <div className="md:container mx-auto px-8 py-16">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-16">
            <div>
              <h3 className="font-medium mb-6">Agency</h3>
              <ul className="space-y-4">
                <li>
                  <Link
            prefetch={true} href="/about" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    About
                  </Link>
                </li>
                <li>
                  <Link
            prefetch={true} href="/careers" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link
            prefetch={true} href="/contact" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-6">Services</h3>
              <ul className="space-y-4">
                <li>
                  <Link
            prefetch={true} href="/services/design" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Design
                  </Link>
                </li>
                <li>
                  <Link
            prefetch={true} href="/services/development" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Development
                  </Link>
                </li>
                <li>
                  <Link
            prefetch={true} href="/services/strategy" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Strategy
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-6">Connect</h3>
              <ul className="space-y-4">
                <li>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Twitter
                  </a>
                </li>
                <li>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-medium mb-6">Legal</h3>
              <ul className="space-y-4">
                <li>
                  <Link
            prefetch={true} href="/privacy" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Privacy
                  </Link>
                </li>
                <li>
                  <Link
            prefetch={true} href="/terms" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                    Terms
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t border-dark-200 dark:border-dark-800">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-sm text-dark-600 dark:text-gray-400">
                © {new Date().getFullYear()} Agency. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <Link
            prefetch={true} href="/privacy" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                  Privacy Policy
                </Link>
                <span className="text-dark-300 dark:text-gray-700">•</span>
                <Link
            prefetch={true} href="/terms" className="text-sm text-dark-600 dark:text-gray-400 hover:text-dark-900 dark:hover:text-white">
                  Terms of Service
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
} 