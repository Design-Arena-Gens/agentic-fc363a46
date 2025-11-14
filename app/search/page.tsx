'use client'

import { useEffect, useState, Suspense } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import styles from './search.module.css'

function SearchContent() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const q = searchParams.get('q') || ''
    setQuery(q)
    if (q) {
      fetchResults(q)
    }
  }, [searchParams])

  const fetchResults = async (searchQuery: string) => {
    setLoading(true)
    // Simulated search results - in a real app, this would call an API
    setTimeout(() => {
      const mockResults = [
        {
          title: `${searchQuery} - Wikipedia`,
          url: `https://en.wikipedia.org/wiki/${searchQuery.replace(/ /g, '_')}`,
          description: `${searchQuery} is a topic that covers various aspects including history, usage, and significance. Learn more about ${searchQuery} and its impact on society and culture.`
        },
        {
          title: `${searchQuery}: Everything You Need to Know`,
          url: `https://example.com/${searchQuery.toLowerCase().replace(/ /g, '-')}`,
          description: `Comprehensive guide to ${searchQuery}. Discover tips, tricks, and best practices for understanding and working with ${searchQuery}.`
        },
        {
          title: `Official ${searchQuery} Website`,
          url: `https://${searchQuery.toLowerCase().replace(/ /g, '')}.com`,
          description: `The official website for ${searchQuery}. Get the latest news, updates, and information directly from the source.`
        },
        {
          title: `${searchQuery} Tutorial for Beginners`,
          url: `https://tutorial.com/${searchQuery.toLowerCase()}`,
          description: `Learn ${searchQuery} from scratch with our step-by-step tutorial. Perfect for beginners and intermediate learners.`
        },
        {
          title: `Best ${searchQuery} Resources in 2025`,
          url: `https://resources.com/${searchQuery}`,
          description: `A curated list of the best resources for ${searchQuery}. Includes tools, guides, and community recommendations.`
        },
        {
          title: `${searchQuery} Discussion Forum`,
          url: `https://reddit.com/r/${searchQuery}`,
          description: `Join the community discussion about ${searchQuery}. Share your experiences and learn from others.`
        },
        {
          title: `How to Master ${searchQuery}`,
          url: `https://masterclass.com/${searchQuery}`,
          description: `Expert insights and techniques to master ${searchQuery}. Advanced strategies and real-world applications.`
        },
        {
          title: `${searchQuery} News and Updates`,
          url: `https://news.com/${searchQuery}`,
          description: `Stay updated with the latest news about ${searchQuery}. Breaking stories and trending topics.`
        }
      ]
      setResults(mockResults)
      setLoading(false)
    }, 300)
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query)}`)
    }
  }

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.topBar}>
          <div className={styles.logoSection}>
            <a href="/" className={styles.logoLink}>
              <img
                src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png"
                alt="Google"
                className={styles.logo}
              />
            </a>
            <form onSubmit={handleSearch} className={styles.searchForm}>
              <div className={styles.searchBox}>
                <svg className={styles.searchIcon} focusable="false" viewBox="0 0 24 24">
                  <path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"></path>
                </svg>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  className={styles.searchInput}
                />
                <svg className={styles.micIcon} focusable="false" viewBox="0 0 24 24">
                  <path d="m12 15c1.66 0 3-1.31 3-2.97v-7.02c0-1.66-1.34-3.01-3-3.01s-3 1.34-3 3.01v7.02c0 1.66 1.34 2.97 3 2.97z" fill="#4285f4"></path>
                  <path d="m11 18.08h2v3.92h-2z" fill="#34a853"></path>
                  <path d="m7.05 16.87c-1.27-1.33-2.05-2.83-2.05-4.87h2c0 1.45 0.56 2.42 1.47 3.38v0.32l-1.15 1.18z" fill="#f4b400"></path>
                  <path d="m12 16.93a4.97 5.25 0 0 1 -3.54 -1.55l-1.41 1.49c1.26 1.34 3.02 2.13 4.95 2.13 3.87 0 6.99-2.92 6.99-7h-1.99c0 2.92-2.24 4.93-5 4.93z" fill="#ea4335"></path>
                </svg>
                <svg className={styles.cameraIcon} focusable="false" viewBox="0 0 192 192">
                  <rect fill="none" height="192" width="192"></rect>
                  <g>
                    <circle fill="#34a853" cx="144.07" cy="144" r="16"></circle>
                    <circle fill="#4285f4" cx="96.07" cy="104" r="24"></circle>
                    <path fill="#ea4335" d="M24,135.2c0,18.11,14.69,32.8,32.8,32.8H96v-16l-40.1-0.1c-8.8,0-15.9-8.19-15.9-17.9v-18H24V135.2z"></path>
                    <path fill="#fbbc04" d="M168,72.8c0-18.11-14.69-32.8-32.8-32.8H116l20,16c8.8,0,16,8.29,16,18v30h16V72.8z"></path>
                    <path fill="#4285f4" d="M112,24l-32,0L68,40H56.8C38.69,40,24,54.69,24,72.8V92h16V74c0-9.71,7.2-18,16-18h80L112,24z"></path>
                  </g>
                </svg>
              </div>
            </form>
          </div>
          <div className={styles.rightSection}>
            <svg className={styles.appsIcon} focusable="false" viewBox="0 0 24 24">
              <path d="M6,8c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM12,20c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM6,20c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM6,14c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM12,14c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM16,6c0,1.1 0.9,2 2,2s2,-0.9 2,-2 -0.9,-2 -2,-2 -2,0.9 -2,2zM12,8c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM18,14c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2zM18,20c1.1,0 2,-0.9 2,-2s-0.9,-2 -2,-2 -2,0.9 -2,2 0.9,2 2,2z"></path>
            </svg>
            <button className={styles.signInBtn}>Sign in</button>
          </div>
        </div>
        <nav className={styles.nav}>
          <a href="#" className={styles.navLink + ' ' + styles.active}>
            <svg focusable="false" viewBox="0 0 24 24"><path d="M10 2v2a6 6 0 0 1 6 6h2a8 8 0 0 0-8-8"></path><path d="M10 4V2a8 8 0 0 0-8 8h2c0-3.3 2.7-6 6-6"></path><circle cx="10" cy="10" r="4"></circle></svg>
            All
          </a>
          <a href="#" className={styles.navLink}>
            <svg focusable="false" viewBox="0 0 24 24"><path d="M14 13l4 5H6l4-4 1.79 1.78L14 13zm-6.01-2.99A2 2 0 0 0 8 6a2 2 0 0 0-.01 4.01zM22 5v14a3 3 0 0 1-3 2.99H5c-1.64 0-3-1.36-3-3V5c0-1.64 1.36-3 3-3h14c1.65 0 3 1.36 3 3zm-2.01 0a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h7v-.01h7a1 1 0 0 0 1-1V5"></path></svg>
            Images
          </a>
          <a href="#" className={styles.navLink}>
            <svg focusable="false" viewBox="0 0 24 24"><path d="M12 11h6v2h-6v-2zm-6 6h12v-2H6v2zm0-4h4V7H6v6zm16-7.22v12.44c0 1.54-1.34 2.78-3 2.78H5c-1.64 0-3-1.25-3-2.78V5.78C2 4.26 3.36 3 5 3h14c1.64 0 3 1.25 3 2.78zM19.99 12V5.78c0-.42-.46-.78-1-.78H5c-.54 0-1 .36-1 .78v12.44c0 .42.46.78 1 .78h14c.54 0 1-.36 1-.78V12zM12 9h6V7h-6v2"></path></svg>
            News
          </a>
          <a href="#" className={styles.navLink}>
            <svg focusable="false" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg>
            Videos
          </a>
          <a href="#" className={styles.navLink}>
            <svg focusable="false" viewBox="0 0 24 24"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"></path></svg>
            More
          </a>
          <div className={styles.navDivider}></div>
          <a href="#" className={styles.navLink}>Tools</a>
        </nav>
      </header>

      <main className={styles.main}>
        <div className={styles.results}>
          <div className={styles.stats}>
            About {(Math.random() * 1000000000).toFixed(0).replace(/\B(?=(\d{3})+(?!\d))/g, ',')} results ({(Math.random() * 0.5 + 0.3).toFixed(2)} seconds)
          </div>

          {loading ? (
            <div className={styles.loading}>Searching...</div>
          ) : (
            results.map((result, index) => (
              <div key={index} className={styles.result}>
                <div className={styles.resultUrl}>
                  <cite>{result.url}</cite>
                </div>
                <a href={result.url} className={styles.resultTitle}>
                  <h3>{result.title}</h3>
                </a>
                <div className={styles.resultDescription}>
                  {result.description}
                </div>
              </div>
            ))
          )}

          <div className={styles.pagination}>
            <div className={styles.paginationInner}>
              <a href="#" className={styles.pageLink}>
                <svg focusable="false" viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"></path></svg>
              </a>
              <a href="#" className={styles.pageLink + ' ' + styles.active}>1</a>
              <a href="#" className={styles.pageLink}>2</a>
              <a href="#" className={styles.pageLink}>3</a>
              <a href="#" className={styles.pageLink}>4</a>
              <a href="#" className={styles.pageLink}>5</a>
              <a href="#" className={styles.pageLink}>6</a>
              <a href="#" className={styles.pageLink}>7</a>
              <a href="#" className={styles.pageLink}>8</a>
              <a href="#" className={styles.pageLink}>9</a>
              <a href="#" className={styles.pageLink}>10</a>
              <a href="#" className={styles.pageLink}>
                <svg focusable="false" viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"></path></svg>
              </a>
            </div>
          </div>
        </div>
      </main>

      <footer className={styles.footer}>
        <div className={styles.footerLinks}>
          <a href="#">Help</a>
          <a href="#">Send feedback</a>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
        </div>
      </footer>
    </div>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchContent />
    </Suspense>
  )
}
