'use client'

import { useRouter } from 'next/navigation'
import { useAuth } from '@/app/providers'
import { Button } from '@/components/ui/button'
import { LogOut, User, Bell } from 'lucide-react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

/**
 * Header Component
 * 
 * Top navigation bar featuring:
 * - Notifications button (placeholder)
 * - User profile dropdown
 * - Logout functionality
 * - Responsive design
 */
export function Header() {
  const router = useRouter()
  const { user, logout } = useAuth()

  /**
   * Handles user logout
   * Clears authentication state and redirects to login page
   */
  const handleLogout = () => {
    logout()
    router.push('/')
  }

  return (
    <header className="h-16 border-b border-border bg-card flex items-center justify-between px-4 md:px-6 lg:px-8">
      {/* Left Section - Empty for now */}
      <div />

      {/* Right Section - Notifications and User Menu */}
      <div className="flex items-center gap-4">
        {/* Notifications Button */}
        <button className="p-2 hover:bg-secondary rounded-lg transition-colors text-muted-foreground hover:text-foreground relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
        </button>

        {/* User Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-secondary transition-colors">
              {/* Avatar */}
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center flex-shrink-0">
                <User className="w-5 h-5 text-primary-foreground" />
              </div>

              {/* User Email - Hidden on small screens */}
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-foreground">{user?.email}</p>
                <p className="text-xs text-muted-foreground">Administrator</p>
              </div>
            </button>
          </DropdownMenuTrigger>

          <DropdownMenuContent align="end" className="w-56 bg-card border-border">
            <DropdownMenuLabel className="text-foreground">My Account</DropdownMenuLabel>
            <DropdownMenuSeparator className="bg-border" />

            <DropdownMenuItem className="text-foreground focus:bg-secondary focus:text-foreground cursor-pointer">
              <User className="w-4 h-4 mr-2" />
              <span>Profile Settings</span>
            </DropdownMenuItem>

            <DropdownMenuItem className="text-foreground focus:bg-secondary focus:text-foreground cursor-pointer">
              <Bell className="w-4 h-4 mr-2" />
              <span>Notifications</span>
            </DropdownMenuItem>

            <DropdownMenuSeparator className="bg-border" />

            <DropdownMenuItem
              onClick={handleLogout}
              className="text-destructive focus:bg-destructive/10 focus:text-destructive cursor-pointer"
            >
              <LogOut className="w-4 h-4 mr-2" />
              <span>Logout</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
