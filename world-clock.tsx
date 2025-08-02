"use client"

import { useState, useEffect } from "react"
import { Clock, Globe, Moon, Sun } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useTheme } from "next-themes"

interface TimeZone {
  city: string
  country: string
  timezone: string
  flag: string
}

const timeZones: TimeZone[] = [
  { city: "Jakarta", country: "Indonesia", timezone: "Asia/Jakarta", flag: "🇮🇩" },
  { city: "London", country: "United Kingdom", timezone: "Europe/London", flag: "🇬🇧" },
  { city: "New York", country: "United States", timezone: "America/New_York", flag: "🇺🇸" },
  { city: "Tokyo", country: "Japan", timezone: "Asia/Tokyo", flag: "🇯🇵" },
  { city: "Sydney", country: "Australia", timezone: "Australia/Sydney", flag: "🇦🇺" },
  { city: "Dubai", country: "UAE", timezone: "Asia/Dubai", flag: "🇦🇪" },
  { city: "Paris", country: "France", timezone: "Europe/Paris", flag: "🇫🇷" },
  { city: "Singapore", country: "Singapore", timezone: "Asia/Singapore", flag: "🇸🇬" },
  { city: "Los Angeles", country: "United States", timezone: "America/Los_Angeles", flag: "🇺🇸" },
  { city: "Mumbai", country: "India", timezone: "Asia/Kolkata", flag: "🇮🇳" },
  { city: "Berlin", country: "Germany", timezone: "Europe/Berlin", flag: "🇩🇪" },
  { city: "São Paulo", country: "Brazil", timezone: "America/Sao_Paulo", flag: "🇧🇷" },
]

function formatTime(timezone: string) {
  const now = new Date()
  const timeFormatter = new Intl.DateTimeFormat("id-ID", {
    timeZone: timezone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  })

  const dateFormatter = new Intl.DateTimeFormat("id-ID", {
    timeZone: timezone,
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  })

  return {
    time: timeFormatter.format(now),
    date: dateFormatter.format(now),
  }
}

function TimeCard({ timezone }: { timezone: TimeZone }) {
  const [currentTime, setCurrentTime] = useState(formatTime(timezone.timezone))

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(formatTime(timezone.timezone))
    }, 1000)

    return () => clearInterval(interval)
  }, [timezone.timezone])

  return (
    <Card className="hover:shadow-lg transition-all duration-300 hover:scale-105 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute top-0 right-0 opacity-5">
        <img src="/placeholder.svg?height=60&width=60" alt="Clock Animation" className="w-15 h-15" />
      </div>

      <CardHeader className="pb-3 relative z-10">
        <CardTitle className="flex items-center justify-between text-lg">
          <div className="flex items-center gap-2">
            <span className="text-2xl animate-bounce">{timezone.flag}</span>
            <div>
              <div className="font-semibold">{timezone.city}</div>
              <div className="text-sm text-muted-foreground font-normal">{timezone.country}</div>
            </div>
          </div>
          <div className="relative">
            <Clock className="h-5 w-5 text-muted-foreground animate-pulse" />
            <div className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full animate-ping"></div>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="relative z-10">
        <div className="space-y-2">
          <div className="text-3xl font-mono font-bold text-primary transition-all duration-500 hover:scale-110">
            {currentTime.time}
          </div>
          <div className="text-sm text-muted-foreground">{currentTime.date}</div>
        </div>
      </CardContent>
    </Card>
  )
}

function ThemeToggle() {
  const { theme, setTheme } = useTheme()

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      className="fixed top-4 right-4 z-50"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  )
}

export default function WorldClock() {
  const [currentDateTime, setCurrentDateTime] = useState(new Date())

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentDateTime(new Date())
    }, 1000)

    return () => clearInterval(interval)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 p-4 relative">
      <ThemeToggle />

      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 relative">
          {/* Animated GIF Background */}
          <div className="absolute inset-0 flex justify-center items-center opacity-10 pointer-events-none">
            <img
              src="/placeholder.svg?height=200&width=200"
              alt="Animated Globe"
              className="w-48 h-48 object-contain"
            />
          </div>

          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="relative">
                <Globe className="h-8 w-8 text-primary animate-pulse" />
                <div className="absolute -top-1 -right-1">
                  <img src="/placeholder.svg?height=20&width=20" alt="Ticking Clock" className="w-5 h-5" />
                </div>
              </div>
              <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Jam Dunia</h1>
              <div className="ml-2">
                <img src="/placeholder.svg?height=32&width=32" alt="Time Zones" className="w-8 h-8" />
              </div>
            </div>
            <p className="text-lg text-muted-foreground">Waktu real-time dari berbagai zona waktu di seluruh dunia</p>
            <div className="mt-4 text-sm text-muted-foreground flex items-center justify-center gap-2">
              <img src="/placeholder.svg?height=16&width=16" alt="Loading" className="w-4 h-4" />
              Terakhir diperbarui: {currentDateTime.toLocaleString("id-ID")}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {timeZones.map((timezone) => (
            <TimeCard key={`${timezone.city}-${timezone.timezone}`} timezone={timezone} />
          ))}
        </div>

        <div className="mt-12 text-center">
          <Card className="max-w-md mx-auto relative overflow-hidden">
            {/* Animated background for local time */}
            <div className="absolute inset-0 flex justify-center items-center opacity-5">
              <img src="/placeholder.svg?height=100&width=100" alt="Digital Clock" className="w-24 h-24" />
            </div>

            <CardContent className="pt-6 relative z-10">
              <div className="flex items-center justify-center gap-2 mb-2">
                <div className="relative">
                  <Clock className="h-5 w-5 text-primary animate-spin" style={{ animationDuration: "60s" }} />
                  <div className="absolute inset-0">
                    <img src="/placeholder.svg?height=20&width=20" alt="Second Hand" className="w-5 h-5" />
                  </div>
                </div>
                <span className="font-semibold">Waktu Lokal Anda</span>
              </div>
              <div className="text-2xl font-mono font-bold text-primary animate-pulse">
                {currentDateTime.toLocaleTimeString("id-ID")}
              </div>
              <div className="text-sm text-muted-foreground mt-1">
                {currentDateTime.toLocaleDateString("id-ID", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
