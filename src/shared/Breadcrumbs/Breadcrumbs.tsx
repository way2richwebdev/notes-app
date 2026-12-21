import styles from './Breadcrumbs.module.scss'

const Breadcrumbs = () => {
  return (
    <div className={styles.breadcrumbs}>
      <div className={styles.breadcrumbsItem}>Workspace</div>
      <div className={styles.breadcrumbsItem}>All notes</div>
    </div>
  )
}

export default Breadcrumbs