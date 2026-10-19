import React from 'react'
import Link from 'next/link'
import { Home, Search, ArrowRight, Layers } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-6">
      <div className="w-12 h-12 rounded-xl bg-secondary border border-border text-foreground flex items-center justify-center mx-auto">
        <Layers className="w-5 h-5" />
      </div>

      <span className="text-xs font-mono font-medium uppercase tracking-wider text-muted-foreground block">
        404 • Page Not Found
      </span>

      <h1 className="text-3xl sm:text-4xl font-bold text-foreground tracking-tight">
        The tool or page you requested does not exist.
      </h1>

      <p className="text-xs sm:text-sm text-muted-foreground max-w-md mx-auto leading-relaxed">
        It may have been moved, renamed, or you may have followed an outdated link. Try searching our directory or head back to the homepage.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
        <Button asChild size="default">
          <Link href="/">
            <Home className="w-4 h-4 mr-2" /> Go to Homepage
          </Link>
        </Button>
        <Button asChild variant="outline" size="default">
          <Link href="/tools">
            <Search className="w-4 h-4 mr-2" /> Browse All Tools
          </Link>
        </Button>
      </div>
    </div>
  )
}
