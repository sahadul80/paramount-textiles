// components/TopBarEnhanced.tsx
'use client'

import { JSX, useState } from 'react'
import {
  FiMail,
  FiPhone,
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiSearch,
  FiX,
} from 'react-icons/fi'

interface SocialLink {
  name: string
  href: string
  icon: JSX.Element
  label: string
}

interface TopBarProps {
  email?: string
  phoneNumbers?: string
  showSearch?: boolean
  onSearchSubmit?: (query: string) => void
}

const TopBar: React.FC<TopBarProps> = ({
  email = 'info@paramountgroupbd.com',
  phoneNumbers = '+880 1XX XXXX XXXX | +880 1XX XXXX XXXX | +880 1XX XXXX XXXX',
  showSearch = true,
  onSearchSubmit,
}) => {
  const [isSearchOpen, setIsSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const socialLinks: SocialLink[] = [
    {
      name: 'facebook',
      href: 'https://www.facebook.com/ParamountTextilePLC/',
      icon: <FiFacebook className="w-4 h-4" />,
      label: 'Facebook',
    },
    {
      name: 'twitter',
      href: 'https://x.com/paramountbd',
      icon: <FiTwitter className="w-4 h-4" />,
      label: 'Twitter',
    },
    {
      name: 'linkedin',
      href: 'https://www.linkedin.com/company/paramount-textile-plc',
      icon: <FiLinkedin className="w-4 h-4" />,
      label: 'LinkedIn',
    },
  ]

  const handleSearchToggle = () => setIsSearchOpen(!isSearchOpen)

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      onSearchSubmit?.(searchQuery)
    }
  }

  const handleSearchClose = () => {
    setIsSearchOpen(false)
    setSearchQuery('')
  }

  return (
    <>
      {/* Search Overlay */}
      {isSearchOpen && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-3xl z-50 flex items-center justify-center p-4">
          <div className="bg-background rounded-lg max-w-2xl w-full relative border-2">
            <button
              onClick={handleSearchClose}
              className="absolute top-2 right-2 text-secondary hover:text-secondary text-2xl border hover:cursor-pointer"
              aria-label="Close search"
            >
              <FiX />
            </button>

            <div className="text-center p-4">
              <h3 className="text-2xl font-bold text-secondary">
                Hi, How Can We Help You?
              </h3>
            </div>

            <form onSubmit={handleSearchSubmit} className="flex p-4">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type what you're looking for..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
              <button
                type="submit"
                className="p-4 bg-primary text-base rounded-lg hover:bg-foreground transition-colors duration-200 hover:cursor-pointer"
              >
                Search
              </button>
            </form>
          </div>
        </div>
      )}

      {/*Top Bar */}
      <div className="hidden sm:flex bg-black/50 backdrop-blur-3xl text-base p-2 text-sm z-50 ">
            <div className="container flex flex-row justify-between items-center gap-2 mx-auto">
                    {/*Contact Info */}
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
                        <div className="flex items-center gap-2">
                            <FiMail className="text-primary text-sm" />
                            <a
                                href={`mailto:${email}`}
                                className="hover:text-primary transition-colors duration-200"
                            >
                                {email}
                            </a>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <FiPhone className="text-primary text-sm" />
                        <a href={`tel:${phoneNumbers.split('|')}`}>
                            <span>{phoneNumbers.split('|')}</span>
                        </a>
                    </div>

                    {/* Socials + Search */}
                    <div className="flex items-center gap-4">
                        {/* Social Icons */}
                        <div className="flex items-center gap-2 bg-transparent">
                            {socialLinks.map((social) => (
                            <a
                                key={social.name}
                                target="_blank"
                                rel="noopener noreferrer"
                                href={social.href}
                                className="w-8 h-8 rounded-full bg-background hover:bg-foreground flex items-center justify-center transition-colors duration-200 border-2"
                                aria-label={social.label}
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>

                    {/* Search Button */}
                    {showSearch && (
                    <button
                        onClick={handleSearchToggle}
                        className="w-8 h-8 rounded-full bg-secondary hover:bg-foreground flex items-center justify-center transition-colors duration-200"
                        aria-label="Open search"
                    >
                        <FiSearch className="w-4 h-4" />
                    </button>
                    )}
                </div>
          </div>
      </div>
    </>
  )
}

export default TopBar
