import Link from 'next/link'
import rawFixtures from '../../../data/generated/mfalujo23-synthetic-properties.json'
import ListingsExplorer from '../../components/ListingsExplorer'
import styles from '../../components/listings.module.css'
import { validatePropertyCollection } from '../../schemas/property'

export default function ListingsPage() {
  // Treat imported/generated JSON as untrusted data at the rendering boundary.
  const result = validatePropertyCollection(rawFixtures)

  return (
    <main className={styles.page}>
      <a href="#listing-results" className={styles.skipLink}>Skip to listing results</a>
      <header className={styles.intro}>
        <Link href="/">Back to BarrioList</Link>
        <h1>Explore sample homes</h1>
        <p>These sample homes and sponsors are fictional. They are not real offers or recommendations.</p>
      </header>
      {result.success ? (
        <ListingsExplorer properties={result.data} />
      ) : (
        <section id="listing-results" aria-labelledby="listing-error-heading" className={styles.error}>
          <h2 id="listing-error-heading">Listings unavailable</h2>
          <p>The sample listings are unavailable right now.</p>
        </section>
      )}
    </main>
  )
}
