import styles from './ScreenTitle.module.scss'

type ScreenTitle = {
    title: string;
}

const ScreenTitle = ({ title = 'Your notes' }: ScreenTitle) => {
  return (
    <div className={styles.screenTitle}>{title}</div>
  )
}

export default ScreenTitle