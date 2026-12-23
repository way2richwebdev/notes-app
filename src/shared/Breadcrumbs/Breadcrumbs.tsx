import styles from './Breadcrumbs.module.scss'

type Breadcrumbs = {
  breadcrumbs: string[]
}

const Breadcrumbs = ({ breadcrumbs }: Breadcrumbs) => {
  return (
    <div className={styles.breadcrumbs}>
      {breadcrumbs.map((el) => (
        <div key={el} className={styles.breadcrumbsItem}>{el}</div>
      ))}
    </div>
  )
}

export default Breadcrumbs