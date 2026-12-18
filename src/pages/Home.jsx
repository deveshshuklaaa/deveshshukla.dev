import { featuredProjects, moreProjects } from '../content/projects.js'
import IntroTile from '../tiles/IntroTile.jsx'
import PoseTile from '../tiles/PoseTile.jsx'
import StockBillTile from '../tiles/StockBillTile.jsx'
import SmartSprayTile from '../tiles/SmartSprayTile.jsx'
import CyberLabXTile from '../tiles/CyberLabXTile.jsx'
import ToolkitTile from '../tiles/ToolkitTile.jsx'
import ProjectTile from '../tiles/ProjectTile.jsx'
import ExperienceTile from '../tiles/ExperienceTile.jsx'
import GitHubTile from '../tiles/GitHubTile.jsx'
import ContactTile from '../tiles/ContactTile.jsx'
import styles from './Home.module.css'

function bySlug(list, slug) {
  return list.find((p) => p.slug === slug)
}

export default function Home() {
  const hemophysio = bySlug(featuredProjects, 'hemophysio')
  const stockbill = bySlug(featuredProjects, 'stockbill')
  const smartspray = bySlug(featuredProjects, 'smartspray')
  const cyberlabx = bySlug(featuredProjects, 'cyberlabx')

  return (
    <main id="content" tabIndex={-1}>
      <div id="work" className={styles.grid}>
      <div className={`${styles.item} ${styles.s6}`}><IntroTile /></div>
      <div className={`${styles.item} ${styles.s6}`}><PoseTile project={hemophysio} /></div>

      <div className={`${styles.item} ${styles.s4}`}><StockBillTile project={stockbill} /></div>
      <div className={`${styles.item} ${styles.s4}`}><SmartSprayTile project={smartspray} /></div>
      <div className={`${styles.item} ${styles.s4} ${styles.t6}`}><CyberLabXTile project={cyberlabx} /></div>

      <h2 className={styles.eyebrow}>MORE PROJECTS</h2>
      {moreProjects.map((project) => {
        const wide = project.slug === 'pura-air'
        return (
          <div key={project.slug} className={`${styles.item} ${wide ? styles.s6 : styles.s3}`}>
            <ProjectTile project={project} wide={wide} />
          </div>
        )
      })}

      <div className={`${styles.item} ${styles.s4}`}><ExperienceTile /></div>
      <div className={`${styles.item} ${styles.s4}`}><ToolkitTile /></div>
      <div className={`${styles.item} ${styles.s4} ${styles.t6}`}><GitHubTile /></div>
      <div className={`${styles.item} ${styles.s12}`}><ContactTile /></div>
      </div>
    </main>
  )
}
