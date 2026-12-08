import type {ReactNode} from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import Translate from '@docusaurus/Translate';

import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  // forcePrependBaseUrl: with baseUrl "/docs/", "/docs/intro" would otherwise be treated as already prefixed
  const docsUrl = useBaseUrl('/docs/intro', {forcePrependBaseUrl: true});
  return (
    <header className={styles.heroBanner}>
      <div className="container">
        <img
          className={styles.heroLogo}
          src={useBaseUrl('/img/logo.svg')}
          alt="openSenseMap Logo"
        />
        <Heading as="h1" className={styles.heroTitle}>
          <span className={styles.open}>open</span>
          <span className={styles.senseMap}>SenseMap</span> Docs
        </Heading>
        <p className={styles.heroSubtitle}>{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link className="button button--primary button--lg" to={docsUrl}>
            <Translate id="homepage.getStarted">Los geht's</Translate>
          </Link>
          <Link
            className={clsx('button button--lg', styles.buttonGreen)}
            href="https://opensensemap.org">
            <Translate id="homepage.openMap">Zur Karte</Translate>
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageHeader />
    </Layout>
  );
}
